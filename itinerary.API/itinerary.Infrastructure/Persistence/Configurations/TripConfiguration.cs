using itinerary.Domain.Trips;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace itinerary.Infrastructure.Persistence.Configurations;

internal sealed class TripConfiguration : IEntityTypeConfiguration<Trip>
{
	public void Configure(EntityTypeBuilder<Trip> builder)
	{
		builder.Property(trip => trip.Id).ValueGeneratedNever();
		builder.Property(trip => trip.Title).HasMaxLength(Trip.TitleMaxLength);
		builder.Property(trip => trip.Destination).HasMaxLength(Trip.DestinationMaxLength);
		builder.HasIndex(trip => trip.StartDate);
	}
}
