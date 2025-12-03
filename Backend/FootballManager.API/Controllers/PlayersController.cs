using FootballManager.BLL.Interfaces;
using FootballManager.BLL.Models;
using Microsoft.AspNetCore.Mvc;

namespace FootballManager.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PlayersController : ControllerBase
{
    private readonly IPlayersService _playersService;

    public PlayersController(IPlayersService playersService)
    {
        _playersService = playersService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<PlayerDto>>> GetPlayers(
        [FromQuery] string? country = null,
        [FromQuery] string? position = null,
        [FromQuery] int? minAge = null,
        [FromQuery] int? maxAge = null,
        [FromQuery] int offset = 0,
        [FromQuery] int limit = 100)
    {
        var filter = new PlayerFilterDto
        {
            Country = country,
            Position = position,
            MinAge = minAge,
            MaxAge = maxAge,
            Offset = offset,
            Limit = limit
        };

        var players = await _playersService.GetPlayersAsync(filter);
        return Ok(players);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<PlayerDetailDto>> GetPlayerById(string id)
    {
        var player = await _playersService.GetPlayerByIdAsync(id);
        
        if (player == null)
        {
            return NotFound();
        }

        return Ok(player);
    }
}
