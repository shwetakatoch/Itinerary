using itinerary.Domain.Trips;
using Microsoft.EntityFrameworkCore;

namespace itinerary.Infrastructure.Persistence;

public sealed class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
	public DbSet<Trip> Trips => Set<Trip>();

	protected override void OnModelCreating(ModelBuilder modelBuilder) =>
		modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
}
