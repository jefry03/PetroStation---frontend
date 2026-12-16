
import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { getStationById } from "../services/allStationService";

function StationDetails() {
  const [station, setStation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { stationId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function loadStation() {
      try {
        setLoading(true);
        const response = await getStationById(stationId);
        setStation(response);
      } catch (err) {
        console.error(err);
        setError("Failed to load station details");
      } finally {
        setLoading(false);
      }
    }

    loadStation();
  }, [stationId]);

  if (loading) {
    return <p>Loading station details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!station) {
    return <p>Station not found</p>;
  }

  return (
    <main className="station-details">

      <button onClick={() => navigate("/stations")}>
        Back to Stations
      </button>

      <h1>{station.name}</h1>

      <p>Station Information</p>

      <div className="station-info">

        <div className="info-card">
          <h3>Governorate</h3>
          <p>{station.Governorate}</p>
        </div>

        <div className="info-card">
          <h3>Area</h3>
          <p>{station.area}</p>
        </div>

        <div className="info-card">
          <h3>Street</h3>
          <p>{station.Street}</p>
        </div>

        <div className="info-card">
          <h3>Block</h3>
          <p>{station.block}</p>
        </div>

        <div className="info-card">
          <h3>Opening Hours</h3>
          <p>{station.openingHours}</p>
        </div>

      </div>

    </main>
  );
}

export default StationDetails;
