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
            MaxAge = filter.MaxAge
        };
        var playerData = await _repository.GetPlayersAsync(dalFilter);
        
        return playerData.Select(x => new PlayerDto
        {
            Name = x.PlayerLabel,
            WikidataUrl = x.PlayerId,
            Country = x.CountryLabel,
            Position = x.PositionLabel,
            Age = CalculateAge(x.DateOfBirth),
            DateOfBirth = x.DateOfBirth,
            ImageUrl = x.ImageUrl,
            TransfermarktUrl = BuildTransfermarktUrl(x.TransfermarktId)
        });
    }

    private int? CalculateAge(DateTime? dateOfBirth)
    {
        if (!dateOfBirth.HasValue)
        {
            return null;
        }

        var age = DateTime.Today.Year - dateOfBirth.Value.Year;
        
        if (dateOfBirth.Value.Date > DateTime.Today.AddYears(-age))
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
}
