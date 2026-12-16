
import api from "./api";

export async function createFuelType(StationId, fuelName) {
    const response = await api.post(`/FuelTypes/${StationId}`, {
        name: fuelName,
        available: true
    });

    return response.data;
}

export async function getFuelTypesByStation(StationId) {
    const response = await api.get(`/FuelTypes/${StationId}`);
    return response.data;
}

export async function updateFuelType(FuelTypesId, fuelData) {
    const response = await api.put(`/FuelTypes/${FuelTypesId}`, fuelData);
    return response.data;
}

export async function deleteFuelType(FuelTypesId) {
    const response = await api.delete(`/FuelTypes/${FuelTypesId}`);
    return response.data;
}
