
import api from "./api";

export async function createService(StationId, serviceName) {
    const response = await api.post(`/service/${StationId}`, {
        name: serviceName,
        available: true
    });

    return response.data;
}

export async function getServicesByStation(StationId) {
    const response = await api.get(`/service/${StationId}`);
    return response.data;
}

export async function updateService(serviceId, serviceData) {
    const response = await api.put(`/service/${serviceId}`, serviceData);
    return response.data;
}

export async function deleteService(serviceId) {
    const response = await api.delete(`/service/${serviceId}`);
    return response.data;
}
