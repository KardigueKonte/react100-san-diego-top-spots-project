import "./App.css";
import TopSpot from "./TopSpot";

const TopSpots = ({ spots, userLat, userLong }) => {
  return (
    <section className="topspots-section" data-testid="topspots">
      <div className="topspots-grid">
        {spots.map((spot, index) => (
          <div
            key={spot.id}
            className="topspot-card-wrapper"
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            <TopSpot
              name={spot.name}
              description={spot.description}
              location={spot.location}
              userLat={userLat}
              userLong={userLong}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopSpots;
