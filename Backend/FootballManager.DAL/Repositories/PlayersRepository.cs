using FootballManager.DAL.Interfaces;
using FootballManager.DAL.Models;
using VDS.RDF.Query;
using VDS.RDF;
using System.Globalization;

namespace FootballManager.DAL.Repositories;

public class PlayersRepository : IPlayersRepository
{
    private const string WikidataEndpoint = "https://query.wikidata.org/sparql";
    private readonly HttpClient _httpClient;

    public PlayersRepository(IHttpClientFactory httpClientFactory)
    {
        _httpClient = httpClientFactory.CreateClient("WikidataClient");
    }

    public async Task<IEnumerable<PlayerData>> GetPlayersAsync(PlayerFilter filter)
    {
        var sparqlQuery = BuildSparqlQuery(filter);
        var client = new SparqlQueryClient(_httpClient, new Uri(WikidataEndpoint));

        var results = await client.QueryWithResultSetAsync(sparqlQuery);
        
        return ParseResults(results);
    }

    private string BuildSparqlQuery(PlayerFilter filter)
    {
        int? minBirthYear = filter.MaxAge.HasValue ? DateTime.Now.Year - filter.MaxAge.Value : null;
        int? maxBirthYear = filter.MinAge.HasValue ? DateTime.Now.Year - filter.MinAge.Value : null;

        var query = @"
SELECT DISTINCT ?player ?playerLabel ?country ?countryLabel ?position ?positionLabel ?dateOfBirth ?dateOfDeath ?image ?transfermarkt
WHERE {
  ?player wdt:P106 wd:Q937857.
  ?player wdt:P27 ?country.
  ?player wdt:P413 ?position.
  OPTIONAL { ?player wdt:P569 ?dateOfBirth. }
  OPTIONAL { ?player wdt:P570 ?dateOfDeath. }
  OPTIONAL { ?player wdt:P18 ?image. }
  OPTIONAL { ?player wdt:P2446 ?transfermarkt. }
  ";

        if (!string.IsNullOrEmpty(filter.Country))
        {
            query += $@"
  ?country rdfs:label ""{filter.Country}""@en.
  ";
        }

        if (!string.IsNullOrEmpty(filter.Position))
        {
            query += $@"
  ?position rdfs:label ""{filter.Position}""@en.
  ";
        }

        if (minBirthYear.HasValue || maxBirthYear.HasValue)
        {
            query += @"
  FILTER(BOUND(?dateOfBirth))
  ";
            
            if (minBirthYear.HasValue)
            {
                query += $@"
  FILTER(YEAR(?dateOfBirth) >= {minBirthYear})
  ";
            }

            if (maxBirthYear.HasValue)
            {
                query += $@"
  FILTER(YEAR(?dateOfBirth) <= {maxBirthYear})
  ";
            }
        }

        query += $@"
  SERVICE wikibase:label {{ bd:serviceParam wikibase:language ""en"". }}
}}
ORDER BY ?player
LIMIT {filter.Limit}
OFFSET {filter.Offset}";

        return query;
    }

    private IEnumerable<PlayerData> ParseResults(SparqlResultSet results)
    {
        var players = new List<PlayerData>();

        foreach (SparqlResult result in results)
        {
            var player = new PlayerData
            {
                PlayerId = GetNodeValue(result, "player"),
                PlayerLabel = GetNodeValue(result, "playerLabel"),
                CountryLabel = GetNodeValue(result, "countryLabel"),
                PositionLabel = GetNodeValue(result, "positionLabel"),
                DateOfBirth = ParseDate(GetNodeValue(result, "dateOfBirth")),
                DateOfDeath = ParseDate(GetNodeValue(result, "dateOfDeath")),
                ImageUrl = GetNodeValue(result, "image"),
                TransfermarktId = GetNodeValue(result, "transfermarkt")
            };

            players.Add(player);
        }

        return players;
    }
    private string? GetNodeValue(ISparqlResult result, string variableName)
    {
        if (result.HasValue(variableName))
        {
            var node = result[variableName];
            if (node is ILiteralNode literalNode)
            {
                return literalNode.Value;
            }
            return node?.ToString();
        }
        return null;
    }

    private DateTime? ParseDate(string? dateString)
    {
        if (string.IsNullOrEmpty(dateString))
        {
            return null;
        } 
        if (DateTime.TryParse(dateString, CultureInfo.InvariantCulture, DateTimeStyles.None, out var date))
        {
            return date;
        }
        if (DateTime.TryParseExact(dateString, new[] { "yyyy-MM-dd", "yyyy-MM-ddTHH:mm:ssZ", "yyyy-MM-ddTHH:mm:ss" }, 
            CultureInfo.InvariantCulture, DateTimeStyles.None, out var isoDate))
        {
            return isoDate;
        }
        return null;
    }
    public async Task<PlayerDetailData?> GetPlayerByIdAsync(string playerId)
    {
        var sparqlQuery = BuildPlayerDetailQuery(playerId);
        var client = new SparqlQueryClient(_httpClient, new Uri(WikidataEndpoint));

        var results = await client.QueryWithResultSetAsync(sparqlQuery);
        
        return ParsePlayerDetail(results, playerId);
    }

    private string BuildPlayerDetailQuery(string playerId)
    {
        var query = $@"
SELECT DISTINCT ?player ?playerLabel ?country ?countryLabel ?position ?positionLabel 
       ?dateOfBirth ?dateOfDeath ?image ?transfermarkt ?placeOfBirth ?placeOfBirthLabel ?height
       ?club ?clubLabel ?startTime ?endTime
WHERE {{
  BIND(<{playerId}> AS ?player)
  ?player wdt:P106 wd:Q937857.
  OPTIONAL {{ ?player wdt:P27 ?country. }}
  OPTIONAL {{ ?player wdt:P413 ?position. }}
  OPTIONAL {{ ?player wdt:P569 ?dateOfBirth. }}
  OPTIONAL {{ ?player wdt:P570 ?dateOfDeath. }}
  OPTIONAL {{ ?player wdt:P18 ?image. }}
  OPTIONAL {{ ?player wdt:P2446 ?transfermarkt. }}
  OPTIONAL {{ ?player wdt:P19 ?placeOfBirth. }}
  OPTIONAL {{ ?player wdt:P2048 ?height. }}
  OPTIONAL {{
    ?player p:P54 ?teamStatement.
    ?teamStatement ps:P54 ?club.
    OPTIONAL {{ ?teamStatement pq:P580 ?startTime. }}
    OPTIONAL {{ ?teamStatement pq:P582 ?endTime. }}
  }}
  SERVICE wikibase:label {{ bd:serviceParam wikibase:language ""en"". }}
}}";

        return query;
    }

    private PlayerDetailData? ParsePlayerDetail(SparqlResultSet results, string playerId)
    {
        if (!results.Any())
        {
            return null;
        }

        var firstResult = results.First();
        var playerDetail = new PlayerDetailData
        {
            PlayerId = playerId,
            PlayerLabel = GetNodeValue(firstResult, "playerLabel"),
            CountryLabel = GetNodeValue(firstResult, "countryLabel"),
            PositionLabel = GetNodeValue(firstResult, "positionLabel"),
            DateOfBirth = ParseDate(GetNodeValue(firstResult, "dateOfBirth")),
            DateOfDeath = ParseDate(GetNodeValue(firstResult, "dateOfDeath")),
            ImageUrl = GetNodeValue(firstResult, "image"),
            TransfermarktId = GetNodeValue(firstResult, "transfermarkt"),
            PlaceOfBirthLabel = GetNodeValue(firstResult, "placeOfBirthLabel"),
            Height = ParseHeight(GetNodeValue(firstResult, "height"))
        };

        var clubHistory = new List<ClubHistoryData>();
        foreach (var result in results)
        {
            var clubLabel = GetNodeValue(result, "clubLabel");
            if (!string.IsNullOrEmpty(clubLabel))
            {
                var club = new ClubHistoryData
                {
                    ClubLabel = clubLabel,
                    ClubId = GetNodeValue(result, "club"),
                    StartDate = ParseDate(GetNodeValue(result, "startTime")),
                    EndDate = ParseDate(GetNodeValue(result, "endTime"))
                };
                clubHistory.Add(club);
            }
        }

        playerDetail.ClubHistory = clubHistory
            .GroupBy(c => c.ClubLabel)
            .Select(g => g.OrderByDescending(c => c.StartDate).First())
            .OrderByDescending(c => c.StartDate ?? DateTime.MaxValue)
            .ToList();

        return playerDetail;
    }

    private int? ParseHeight(string? heightString)
    {
        if (string.IsNullOrEmpty(heightString))
        {
            return null;
        }
        if (int.TryParse(heightString, out var height))
        {
            return height;
        }
        return null;
    }
}
