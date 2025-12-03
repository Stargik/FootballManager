namespace FootballManager.BLL.Models;

public class PlayerDetailDto
{
    public string? Name { get; set; }
    public string? WikidataUrl { get; set; }
    public string? Country { get; set; }
    public string? Position { get; set; }
    public int? Age { get; set; }
    public DateTime? DateOfBirth { get; set; }
    public DateTime? DateOfDeath { get; set; }
    public bool IsAlive { get; set; }
    public string? ImageUrl { get; set; }
    public string? TransfermarktUrl { get; set; }
    public string? PlaceOfBirth { get; set; }
    public int? Height { get; set; }
    public List<ClubHistoryDto> ClubHistory { get; set; } = new();
}
