namespace FootballManager.BLL.Models;

public class ClubHistoryDto
{
    public string? ClubName { get; set; }
    public string? WikidataUrl { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public string? Period { get; set; }
}
