using System.Net;
using System.Text;
using itinerary.Application.Assistant;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;

namespace itinerary.IntegrationTests.Assistant;

public sealed class WeatherForecasterTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
	[Fact]
	public async Task Reads_the_open_meteo_answers()
	{
		var token = TestContext.Current.CancellationToken;
		using var app = factory.WithWebHostBuilder(builder => builder.ConfigureTestServices(services =>
			services.ConfigureHttpClientDefaults(http => http.ConfigurePrimaryHttpMessageHandler(() => new FakeOpenMeteo()))));
		using var scope = app.Services.CreateScope();

		var forecast = await scope.ServiceProvider.GetRequiredService<IWeatherForecaster>()
			.GetForecastAsync("Munnar", token);

		Assert.Equal("Munnar, Kerala", forecast!.Place);
		var day = Assert.Single(forecast.Days);
		Assert.Equal(new DailyWeather(new(2026, 12, 7), "drizzle", 12.4, 23.8, 63), day);
	}

	/// <summary>Replies like the real service, without using the network.</summary>
	private sealed class FakeOpenMeteo : HttpMessageHandler
	{
		protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
		{
			var json = request.RequestUri!.Host.StartsWith("geocoding", StringComparison.Ordinal)
				? """{"results":[{"name":"Munnar","latitude":10.08,"longitude":77.06,"admin1":"Kerala"}]}"""
				: """
				{"daily":{"time":["2026-12-07"],"weather_code":[51],"temperature_2m_max":[23.8],
				"temperature_2m_min":[12.4],"precipitation_probability_max":[63]}}
				""";

			return Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK)
			{
				Content = new StringContent(json, Encoding.UTF8, "application/json"),
			});
		}
	}
}
