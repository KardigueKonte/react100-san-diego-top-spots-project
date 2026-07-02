import "./App.css";

const earthRadius = 3958.8;

function calculateDistance(lat1, long1, lat2, long2) {
  const rlat2 = (lat2 * Math.PI) / 180;
  const rlong2 = (long2 * Math.PI) / 180;

  let distance =
    2 *
    earthRadius *
    Math.asin(
      Math.sqrt(
        Math.sin((rlat2 - lat1) / 2) ** 2 +
          Math.cos(lat1) *
            Math.cos(rlat2) *
            Math.sin((rlong2 - long1) / 2) ** 2
      )
    );

  return Number(distance.toFixed(2));
}

const TopSpot = ({ name, description, userLat, userLong, location }) => {
  const distance =
    userLat && userLong
      ? calculateDistance(userLat, userLong, location[0], location[1])
      : null;

  return (
    <div className="topspot-card" data-testid="topspot">
  <h3 className="topspot-title">{name}</h3>

  <p className="topspot-description">{description}</p>

  {distance && (
    <span className="distance-badge">
      {distance} miles away
    </span>
  )}

  <button
    className="topspot-button"
    onClick={() =>
      window.open(
        `https://maps.google.com/?q=${location[0]},${location[1]}`,
        "_blank"
      )
    }
  >
    View on Map
  </button>
</div>

  );
};

export default TopSpot;
