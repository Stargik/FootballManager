using FootballManager.BLL.Interfaces;
using FootballManager.BLL.Models;
using FootballManager.DAL.Interfaces;
using FootballManager.DAL.Models;

namespace FootballManager.BLL.Services;

public class PlayersService : IPlayersService
{
    private readonly IPlayersRepository _repository;

    public PlayersService(IPlayersRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<PlayerDto>> GetPlayersAsync(PlayerFilterDto filter)
    {
        var dalFilter = new PlayerFilter
        {
            Country = filter.Country,
            Position = filter.Position,
            MinAge = filter.MinAge,
            MaxAge = filter.MaxAge,
            Offset = filter.Offset,
            Limit = filter.Limit
        };
        var playerData = await _repository.GetPlayersAsync(dalFilter);
        
        return playerData.Select(x => new PlayerDto
        {
            Name = x.PlayerLabel,
            WikidataId = ExtractWikidataId(x.PlayerId),
            WikidataUrl = x.PlayerId,
            Country = x.CountryLabel,
            Position = x.PositionLabel,
            Age = CalculateAge(x.DateOfBirth, x.DateOfDeath),
            DateOfBirth = x.DateOfBirth,
            DateOfDeath = x.DateOfDeath,
            IsAlive = !x.DateOfDeath.HasValue,
            ImageUrl = x.ImageUrl,
            TransfermarktUrl = BuildTransfermarktUrl(x.TransfermarktId)
        });
    }

    private int? CalculateAge(DateTime? dateOfBirth, DateTime? dateOfDeath = null)
    {
        if (!dateOfBirth.HasValue)
        {
            return null;
        }

        var endDate = dateOfDeath ?? DateTime.Today;
        var age = endDate.Year - dateOfBirth.Value.Year;
        
        if (dateOfBirth.Value.Date > endDate.AddYears(-age))
        {
            age--;
        }

        return age;
    }

    private string? BuildTransfermarktUrl(string? transfermarktId)
    {
        if (string.IsNullOrEmpty(transfermarktId))
        {
            return null;
        }
        return $"https://www.transfermarkt.com/player/profil/spieler/{transfermarktId}";
    }

    public async Task<PlayerDetailDto?> GetPlayerByIdAsync(string wikidataId)
    {
        var wikidataUrl = $"http://www.wikidata.org/entity/{wikidataId}";
        
        var playerData = await _repository.GetPlayerByIdAsync(wikidataUrl);
        
        if (playerData == null)
        {
            return null;
        }

        return new PlayerDetailDto
        {
            Name = playerData.PlayerLabel,
            WikidataUrl = playerData.PlayerId,
            Country = playerData.CountryLabel,
            Position = playerData.PositionLabel,
            Age = CalculateAge(playerData.DateOfBirth, playerData.DateOfDeath),
            DateOfBirth = playerData.DateOfBirth,
            DateOfDeath = playerData.DateOfDeath,
            IsAlive = !playerData.DateOfDeath.HasValue,
            ImageUrl = playerData.ImageUrl,
            TransfermarktUrl = BuildTransfermarktUrl(playerData.TransfermarktId),
            PlaceOfBirth = playerData.PlaceOfBirthLabel,
            Height = playerData.Height,
            ClubHistory = playerData.ClubHistory.Select(c => new ClubHistoryDto
            {
                ClubName = c.ClubLabel,
                WikidataUrl = c.ClubId,
                StartDate = c.StartDate,
                EndDate = c.EndDate,
                Period = FormatPeriod(c.StartDate, c.EndDate)
            }).ToList()
        };
    }

    private string FormatPeriod(DateTime? startDate, DateTime? endDate)
    {
        var start = startDate?.Year.ToString() ?? "Unknown";
        var end = endDate?.Year.ToString() ?? "Present";
        return $"{start} - {end}";
    }

    private string? ExtractWikidataId(string? wikidataUrl)
    {
        if (string.IsNullOrEmpty(wikidataUrl))
        {
            return null;
        }
        
        var uri = new Uri(wikidataUrl);
        return uri.Segments.LastOrDefault()?.TrimEnd('/');
    }
}
