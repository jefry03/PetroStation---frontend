
import api from "./api";

export async function createReview(StationId, reviewData) {
    const response = await api.post(`/review/${StationId}`, reviewData);
    return response.data;
}

export async function getAllReviews(StationId) {
    const response = await api.get(`/review/station/${StationId}`);
    return response.data;
}

export async function getReviewById(ReviewId) {
    const response = await api.get(`/review/${ReviewId}`);
    return response.data;
}

export async function updateReview(ReviewId, reviewData) {
    const response = await api.put(`/review/${ReviewId}`, reviewData);
    return response.data;
}

export async function deleteReview(ReviewId) {
    const response = await api.delete(`/review/${ReviewId}`);
    return response.data;
}
