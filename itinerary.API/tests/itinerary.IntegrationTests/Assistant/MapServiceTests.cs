using System.Net;
using System.Text;
using itinerary.Application.Assistant;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;

namespace itinerary.IntegrationTests.Assistant;

public sealed class MapServiceTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
	[Fact]
	public async Task Reads_the_map_answers_and_asks_each_question_only_once()
	{
		var token = TestContext.Current.CancellationToken;
		var server = new FakeMapServer();
		using var app = factory.WithWebHostBuilder(builder => builder.ConfigureTestServices(services =>
			services.ConfigureHttpClientDefaults(http => http.ConfigurePrimaryHttpMessageHandler(() => server))));
		using var scope = app.Services.CreateScope();
		var maps = scope.ServiceProvider.GetRequiredService<IMapService>();

		var place = await maps.FindAsync("Amber Fort, Jaipur", token);
		await maps.FindAsync("Amber Fort, Jaipur", token);
		var route = await maps.RouteAsync(place!, place!, TravelMode.Walk, token);

		Assert.Equal(26.98, place!.Latitude);
		Assert.Equal(14.4, route!.DistanceKm);
		Assert.Equal(18, route.Minutes);
		Assert.Equal(["Start on MI Road for 1.5 km", "Go left for 80 m", "Arrive"], route.Steps);
		Assert.Contains("engine=fossgis_osrm_foot&route=26.98,75.85", route.MapLink);
		Assert.Equal(2, server.Requests); // one search (then cached) and one route
	}

	private sealed class FakeMapServer : HttpMessageHandler
	{
		public int Requests { get; private set; }

		protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
		{
			Requests++;
			var json = request.RequestUri!.AbsolutePath.StartsWith("/routed-", StringComparison.Ordinal)
				? """
				{"routes":[{"distance":14380,"duration":1075,"legs":[{"steps":[
				{"distance":1500,"name":"MI Road","maneuver":{"type":"depart"}},
				{"distance":80,"name":"","maneuver":{"type":"turn","modifier":"left"}},
				{"distance":0,"name":"","maneuver":{"type":"arrive"}}]}]}]}
				"""
				: """[{"display_name":"Amber Fort, Jaipur","lat":"26.98","lon":"75.85"}]""";

			return Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK)
			{
				Content = new StringContent(json, Encoding.UTF8, "application/json"),
			});
		}
	}
}
