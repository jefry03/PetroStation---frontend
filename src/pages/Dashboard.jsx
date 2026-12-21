import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { getAllStations, getReviewsByStation } from "../services/allStationService";

function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [stations, setStations] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true);

        const stationsData = await getAllStations();

        const reviewsData = await Promise.all(
          stationsData.map(async (station) => {
            const stationReviews = await getReviewsByStation(station._id);

            return stationReviews.map((review) => ({
              ...review,
              stationName: station.name,
              stationId: station._id
            }));
          })
        );

        const allReviews = reviewsData.flat();

        setStations(stationsData);
        setReviews(allReviews);

      } catch (err) {
        console.error(err);
        setError("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <main className="dashboard-container">
        <p className="dashboard-message">Loading dashboard...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="dashboard-container">
        <p className="dashboard-message">{error}</p>
      </main>
    );
  }

  const averageRating = reviews.length > 0
    ? (reviews.reduce((total, review) => total + Number(review.rating), 0) / reviews.length).toFixed(1)
    : "0.0";

  const isAdmin = user?.role === "admin";

  const userReviews = reviews.filter(
    (review) => review.user?._id === user?._id
  );

  const userAverageRating = userReviews.length > 0
    ? (userReviews.reduce((total, review) => total + Number(review.rating), 0) / userReviews.length).toFixed(1)
    : "0.0";

  const userStations = new Set(userReviews.map((review) => review.stationId));

  const recentReviews = (isAdmin ? reviews : userReviews)
    .slice()
    .reverse()
    .slice(0, 5);

  const displayedStations = isAdmin
    ? stations.slice(0, 5)
    : stations.filter((station) => userStations.has(station._id));

  return (
    <main className="dashboard-container">

      <section className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">
            {isAdmin ? "ADMIN PANEL" : "MY ACCOUNT"}
          </p>

          <h1>Welcome back, {user?.username}</h1>

          <p>
            {isAdmin
              ? "Manage your petrol stations and monitor platform activity."
              : "Keep track of your station reviews and activity."}
          </p>
        </div>

        {isAdmin && (
          <button onClick={() => navigate("/stations/create")}>
            + Add New Station
          </button>
        )}
      </section>

      <section className="dashboard-stats">

        {isAdmin ? (
          <>
            <div className="dashboard-stat-card">
              <div className="stat-icon">⛽</div>
              <p>Total Stations</p>
              <h2>{stations.length}</h2>
            </div>

            <div className="dashboard-stat-card">
              <div className="stat-icon">💬</div>
              <p>Total Reviews</p>
              <h2>{reviews.length}</h2>
            </div>

            <div className="dashboard-stat-card">
              <div className="stat-icon">⭐</div>
              <p>Average Rating</p>
              <h2>{averageRating}</h2>
            </div>

            <div className="dashboard-stat-card">
              <div className="stat-icon">📍</div>
              <p>Governorates</p>
              <h2>{new Set(stations.map((station) => station.Governorate)).size}</h2>
            </div>
          </>
        ) : (
          <>
            <div className="dashboard-stat-card">
              <div className="stat-icon">💬</div>
              <p>My Reviews</p>
              <h2>{userReviews.length}</h2>
            </div>

            <div className="dashboard-stat-card">
              <div className="stat-icon">⭐</div>
              <p>My Average Rating</p>
              <h2>{userAverageRating}</h2>
            </div>

            <div className="dashboard-stat-card">
              <div className="stat-icon">⛽</div>
              <p>Stations Reviewed</p>
              <h2>{userStations.size}</h2>
            </div>
          </>
        )}

      </section>

      <section className="dashboard-section">

        <div className="dashboard-section-header">
          <div>
            <h2>{isAdmin ? "Recent Stations" : "My Reviewed Stations"}</h2>
            <p>
              {isAdmin
                ? "Recently added petrol stations"
                : "Stations you have reviewed"}
            </p>
          </div>

          <button
            className="dashboard-secondary-button"
            onClick={() => navigate("/stations")}
          >
            View All
          </button>
        </div>

        {displayedStations.length > 0 ? (
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Station</th>
                  <th>Governorate</th>
                  <th>Area</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {displayedStations.map((station) => (
                  <tr key={station._id}>
                    <td>{station.name}</td>
                    <td>{station.Governorate}</td>
                    <td>{station.area}</td>
                    <td>
                      <button
                        className="dashboard-view-button"
                        onClick={() => navigate(`/stations/${station._id}`)}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="dashboard-empty">
            No stations to display yet.
          </p>
        )}

      </section>

      <section className="dashboard-section">

        <div className="dashboard-section-header">
          <div>
            <h2>{isAdmin ? "Recent Reviews" : "My Recent Reviews"}</h2>
            <p>
              {isAdmin
                ? "Latest feedback from station visitors"
                : "Your latest submitted reviews"}
            </p>
          </div>
        </div>

        {recentReviews.length > 0 ? (
          <div className="dashboard-reviews">
            {recentReviews.map((review) => (
              <div className="dashboard-review-card" key={review._id}>
                <div className="dashboard-review-top">
                  <div>
                    <h3>{review.stationName}</h3>
                    <p>
                      {isAdmin
                        ? review.user?.username || "Unknown User"
                        : "Your Review"}
                    </p>
                  </div>

                  <span className="dashboard-review-rating">
                    ★ {review.rating}/5
                  </span>
                </div>

                <p className="dashboard-review-comment">
                  {review.comment || "No comment"}
                </p>

                <button
                  className="dashboard-view-button"
                  onClick={() => navigate(`/stations/${review.stationId}`)}
                >
                  View Station
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="dashboard-empty">
            No reviews available yet.
          </p>
        )}

      </section>

    </main>
  );
}

export default Dashboard;