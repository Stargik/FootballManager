namespace FootballManager.DAL.Models;

public class PlayerDetailData
{
    public string? PlayerLabel { get; set; }
    public string? PlayerId { get; set; }
    public string? CountryLabel { get; set; }
    public string? PositionLabel { get; set; }
    public DateTime? DateOfBirth { get; set; }
    public DateTime? DateOfDeath { get; set; }
    public string? ImageUrl { get; set; }
    public string? TransfermarktId { get; set; }
    public string? PlaceOfBirthLabel { get; set; }
    public int? Height { get; set; }
    public List<ClubHistoryData> ClubHistory { get; set; } = new();
}
