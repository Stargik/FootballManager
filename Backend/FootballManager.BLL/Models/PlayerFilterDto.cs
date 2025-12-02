namespace FootballManager.BLL.Models;

public class PlayerFilterDto
{
    public string? Country { get; set; }
    public string? Position { get; set; }
    public int? MinAge { get; set; }
    public int? MaxAge { get; set; }
}
