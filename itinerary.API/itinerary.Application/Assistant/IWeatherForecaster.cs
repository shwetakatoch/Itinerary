namespace itinerary.Application.Assistant;

public interface IWeatherForecaster
{
	/// <summary>The forecast for an Indian town, or null if no town has that name.</summary>
	Task<WeatherForecast?> GetForecastAsync(string place, CancellationToken cancellationToken);
}

public sealed record WeatherForecast(string Place, IReadOnlyList<DailyWeather> Days);

public sealed record DailyWeather(
	DateOnly Date,
	string Condition,
	double? MinCelsius,
	double? MaxCelsius,
	int? RainChancePercent);
