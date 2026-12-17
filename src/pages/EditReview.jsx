
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import {getReviewById,updateReview} from "../services/allReviewsService";

function EditReview() {
    const [formData, setFormData] = useState({
        rating: 5,
        comment: ""
    });

    const navigate = useNavigate();
    const { ReviewId } = useParams();

    useEffect(() => {
        async function loadReview() {
            const response = await getReviewById(ReviewId);

            setFormData({
                rating: response.rating,
                comment: response.comment || ""
            });
        }

        loadReview();
    }, [ReviewId]);

    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const reviewData = {
            rating: Number(formData.rating),
            comment: formData.comment
        };

        const response = await getReviewById(ReviewId);

        await updateReview(ReviewId, reviewData);

        navigate(`/stations/${response.station}`);
    }

    return (
        <div>
            <h1>Edit Review</h1>

            <form onSubmit={handleSubmit}>
                <label htmlFor="rating">Rating:</label>

                <select
                    id="rating"
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                >
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                </select>

                <label htmlFor="comment">Comment:</label>

                <textarea
                    id="comment"
                    name="comment"
                    value={formData.comment}
                    onChange={handleChange}
                />

                <button type="submit">Update Review</button>
            </form>
        </div>
    );
}

export default EditReview;
