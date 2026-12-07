using itinerary.Domain.Common;
using itinerary.Domain.Trips;

namespace itinerary.UnitTests.Trips;

public sealed class TripTests
{
	private static readonly DateOnly Start = new(2027, 4, 2);

	[Fact]
	public void Create_trims_text()
	{
		var trip = Trip.Create("  Spring break ", " Kyoto ", Start, Start, DateTimeOffset.UnixEpoch);

		Assert.Equal("Spring break", trip.Title);
		Assert.Equal("Kyoto", trip.Destination);
	}

	[Fact]
	public void Create_rejects_end_before_start() =>
		Assert.Throws<DomainException>(
			() => Trip.Create("Trip", "Kyoto", Start, Start.AddDays(-1), DateTimeOffset.UnixEpoch));
}
