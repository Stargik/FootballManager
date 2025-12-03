using FootballManager.DAL.Models;

namespace FootballManager.DAL.Interfaces;

public interface IPlayersRepository
{
    Task<IEnumerable<PlayerData>> GetPlayersAsync(PlayerFilter filter);
    Task<PlayerDetailData?> GetPlayerByIdAsync(string playerId);
}
