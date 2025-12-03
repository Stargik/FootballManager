using FootballManager.BLL.Models;

namespace FootballManager.BLL.Interfaces;

public interface IPlayersService
{
    Task<IEnumerable<PlayerDto>> GetPlayersAsync(PlayerFilterDto filter);
    Task<PlayerDetailDto?> GetPlayerByIdAsync(string playerId);
}
