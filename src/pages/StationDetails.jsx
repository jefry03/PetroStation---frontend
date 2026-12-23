
import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { getStationById, getServicesByStation, getFuelTypesByStation, getReviewsByStation, deleteStation } from "../services/allStationService";
import { getAllReviews, createReview, deleteReview } from "../services/allReviewsService";
import { useAuth } from "../context/AuthContext";
function StationDetails() {
  const [station, setStation] = useState(null);
  const [services, setServices] = useState([]);
  const [fuelTypes, setFuelTypes] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const allServices = [
    "ATM",
    "Repair Workshop",
    "Commercial Shops"
  ];

  const allFuelTypes = [
    "Premium",
    "Jayyid",
    "Diesel",
    "Super",
    "Kerosene",
    "private"
  ];
  const serviceImages = {
    "ATM": "/public/css/images/atm.png",
    "Repair Workshop": "/public/css/images/garage.png",
    "Commercial Shops": "/public/css/images/shop.png",
  };
  const fuelImages = {
    Premium: "/public/css/images/mumtaz.png",
    Jayyid: "/public/css/images/jayyid.png",
    Diesel: "/public/css//images/diesl.png",
    Super: "/public/css/images/super.png",
    Kerosene: "/public/css/images/keresone.png",
    private: "/public/css/images/special.png"
  };
  const { stationId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  async function handleDelete() {
    const confirmDelete = window.confirm("Are you sure you want to delete this station?");
    if (confirmDelete) {
      await deleteStation(stationId);
      navigate("/stations");
    }
  }

  async function handleDeleteReview(reviewId) {
    const confirmDelete = window.confirm("Are you sure you want to delete this review?");

    if (confirmDelete) {
      try {
        await deleteReview(reviewId);
        setReviews(reviews.filter((review) => review._id !== reviewId));
      } catch (err) {
        console.error(err);
        setError("Failed to delete review");
      }
    }
  }

  async function handleCreateReview(event) {
    event.preventDefault();

    try {
      const newReview = await createReview(stationId, {
        rating: Number(rating),
        comment: comment
      });

      setReviews([...reviews, newReview]);
      setRating(0);
      setComment("");
    } catch (err) {
      console.error(err);
      setError("Failed to create review");
    }
  }

  useEffect(() => {
    async function loadStation() {
      try {
        setLoading(true);
        const response = await getStationById(stationId);
        const servicesResponse = await getServicesByStation(stationId);
        const fuelResponse = await getFuelTypesByStation(stationId);
        const reviewsData = await getAllReviews(stationId);
        setReviews(reviewsData);
        setStation(response);
        setServices(servicesResponse);
        setFuelTypes(fuelResponse);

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

      <button onClick={() => navigate("/stations")}>Back to Stations</button>
      {user?.role === "admin" && (
        <>
          <button className="delete-button" onClick={handleDelete}>
            Delete Station
          </button>

          <button className="edit-button" onClick={() => navigate(`/stations/${stationId}/update`)}>
            Edit Station
          </button>
        </>
      )}
      <h1>{station.name}</h1>
      {station.image && (
        <img
          src={`http://localhost:3000${station.image}`}
          alt={station.name}

        />
      )}
      <p>Station Information</p>

      <div className="station-info general-info">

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
      <h2>Station Location</h2>

      {station.latitude != null && station.longitude != null ? (
        <>
          <iframe
            title="Station Location"
            width="100%"
            height="350"
            src={`https://www.google.com/maps?q=${station.latitude},${station.longitude}&z=15&output=embed`}
            allowFullScreen
            loading="lazy"
          />

          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${station.latitude},${station.longitude}`}
            target="_blank"
            rel="noreferrer"
          >
            Get Directions
          </a>
        </>
      ) : (
        <p>Location not available</p>
      )}
      <h2>Services</h2>

      <div className="station-info services-grid">
        {allServices.map((service) => {
          const serviceData = services.find(
            (item) => item.name === service
          );
          const isServiceAvailable = Boolean(serviceData?.available);
          const imageSrc = serviceImages[service] || defaultImage;
          return (

            <div className="info-card" key={service}>
              <img src={imageSrc} alt={service} className="service-icon" />
              <h3>{service}</h3>
              <span className={isServiceAvailable ? "availability available" : "availability unavailable"}>
                {isServiceAvailable ? "✓ Available" : "✕ Unavailable"}
              </span>
            </div>
          );
        })}
      </div>

      <h2>Fuel Types</h2>

      <div className="station-info fuel-grid">
        {allFuelTypes.map((fuel) => {
          const fuelData = fuelTypes.find(
            (item) => item.name === fuel
          );

          const isFuelAvailable = Boolean(fuelData?.available);

          return (
            <div className="info-card service-card" key={fuel}>
              {fuelImages[fuel] && (
                <img
                  src={fuelImages[fuel]}
                  alt={fuel}
                  className="fuel-icon"
                />
              )}

              <h3>
                {fuel === "Premium" ? "Mumtaz (95)" :
                  fuel === "Jayyid" ? "Jayyid (91)" :
                    fuel}
              </h3>

              <span className={isFuelAvailable ? "availability available" : "availability unavailable"}>
                {isFuelAvailable ? "✓ Available" : "✕ Unavailable"}
              </span>
            </div>
          );
        })}
      </div>

      <h2>Reviews</h2>
      <h2>Add Review</h2>

      <form onSubmit={handleCreateReview}>
        <label>Rating:</label>

        <div className="rating-stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => setRating(star)}
              className={star <= rating ? "active" : ""}
            >
              ★
            </span>
          ))}
        </div>

        <label>Comment:</label>

        <textarea
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />

        <button type="submit">Submit Review</button>
      </form>

      <div className="station-info">
        {reviews.length > 0 ? (
          reviews.map((review) => (
            <div className="info-card" key={review._id}>
              <h3>{review.user?.username || "Unknown User"}</h3>

              <div className="rating-stars">
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </div>

              <p>{review.comment || "No comment"}</p>
              {review.user?._id === user?._id && (
                <>
                  <button
                    onClick={() => navigate(`/reviews/${review._id}/edit`)}
                  >
                    Edit
                  </button>
                  <button onClick={() => handleDeleteReview(review._id)}>
                    Delete
                  </button>
                </>
              )}
            </div>
          ))
        ) : (
          <p>No reviews available</p>
        )}
      </div>
    </main>
  );
}

export default StationDetails;