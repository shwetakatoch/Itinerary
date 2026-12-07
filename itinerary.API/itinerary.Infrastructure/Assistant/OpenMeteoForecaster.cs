using System.Net.Http.Json;
using System.Text.Json.Serialization;
using itinerary.Application.Assistant;

namespace itinerary.Infrastructure.Assistant;

/// <summary>Weather from open-meteo.com: free for non-commercial use, no key.</summary>
internal sealed class OpenMeteoForecaster(HttpClient http) : IWeatherForecaster
{
	public async Task<WeatherForecast?> GetForecastAsync(string place, CancellationToken cancellationToken)
	{
		// The forecast needs coordinates, so first turn the town name into them.
		var search = await http.GetFromJsonAsync<SearchResponse>(
			$"https://geocoding-api.open-meteo.com/v1/search?count=1&countryCode=IN&name={Uri.EscapeDataString(place)}",
			cancellationToken);

		if (search?.Results is not [var town, ..])
		{
			return null;
		}

		var response = await http.GetFromJsonAsync<ForecastResponse>(
			FormattableString.Invariant(
				$"https://api.open-meteo.com/v1/forecast?latitude={town.Latitude}&longitude={town.Longitude}") +
			"&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
			"&timezone=auto&forecast_days=16",
			cancellationToken);

		var daily = response!.Daily;

		return new WeatherForecast(
			$"{town.Name}, {town.State}",
			[.. daily.Time.Select((date, i) => new DailyWeather(
				date,
				Describe(daily.WeatherCode[i]),
				daily.MinTemperature[i],
				daily.MaxTemperature[i],
				daily.RainChance[i]))]);
	}

	/// <summary>WMO weather codes, grouped into words.</summary>
	private static string Describe(int? code) => code switch
	{
		0 => "clear sky",
		1 or 2 => "partly cloudy",
		3 => "overcast",
		45 or 48 => "fog",
		>= 51 and <= 57 => "drizzle",
		>= 61 and <= 67 => "rain",
		>= 71 and <= 77 => "snow",
		>= 80 and <= 82 => "rain showers",
		85 or 86 => "snow showers",
		>= 95 => "thunderstorm",
		_ => "unknown",
	};

	private sealed record SearchResponse(IReadOnlyList<Town>? Results);

	private sealed record Town(
		string Name,
		double Latitude,
		double Longitude,
		[property: JsonPropertyName("admin1")] string? State);

	private sealed record ForecastResponse(DailyValues Daily);

	private sealed record DailyValues(
		IReadOnlyList<DateOnly> Time,
		[property: JsonPropertyName("weather_code")] IReadOnlyList<int?> WeatherCode,
		[property: JsonPropertyName("temperature_2m_max")] IReadOnlyList<double?> MaxTemperature,
		[property: JsonPropertyName("temperature_2m_min")] IReadOnlyList<double?> MinTemperature,
		[property: JsonPropertyName("precipitation_probability_max")] IReadOnlyList<int?> RainChance);
}
