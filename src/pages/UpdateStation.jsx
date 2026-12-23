
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";

import {
    getStationById,
    updateStation
} from "../services/allStationService";

import {
    getServicesByStation,
    createService,
    deleteService
} from "../services/allServicesService";

import {
    getFuelTypesByStation,
    createFuelType,
    deleteFuelType
} from "../services/allFuelTypesService";

function UpdateStation() {
    const [formData, setFormData] = useState({
        name: "",
        Governorate: "",
        Street: "",
        area: "",
        block: "",
        latitude: "",
        longitude: "",
        openingHours: "",
        image: "",
        services: [],
        fuelTypes: []
    });

    const [oldServices, setOldServices] = useState([]);
    const [oldFuelTypes, setOldFuelTypes] = useState([]);

    const navigate = useNavigate();
    const { stationId } = useParams();

    async function loadStation() {
        const response = await getStationById(stationId);
        const servicesResponse = await getServicesByStation(stationId);
        const fuelResponse = await getFuelTypesByStation(stationId);

        console.log(response);

        setOldServices(servicesResponse);
        setOldFuelTypes(fuelResponse);

        setFormData({
            name: response.name,
            Governorate: response.Governorate,
            Street: response.Street,
            area: response.area,
            block: response.block,
            latitude: response.latitude,
            longitude: response.longitude,
            openingHours: response.openingHours,
            image: response.image,
            services: servicesResponse.map(service => service.name),
            fuelTypes: fuelResponse.map(fuel => fuel.name)
        });
    }

    useEffect(() => {
        loadStation();
    }, []);

    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    }

    function handleCheckbox(event, field) {
        const { value, checked } = event.target;

        setFormData({
            ...formData,
            [field]: checked
                ? [...formData[field], value]
                : formData[field].filter(item => item !== value)
        });
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const stationData = new FormData();
        stationData.append('name', formData.name);
        stationData.append('Governorate', formData.Governorate);
        stationData.append('Street', formData.Street);
        stationData.append('area', formData.area);
        stationData.append('block', Number(formData.block));
        stationData.append('latitude', Number(formData.latitude));
        stationData.append('longitude', Number(formData.longitude));
        stationData.append('openingHours', formData.openingHours);

        if (formData.image instanceof File) {
            stationData.append('image', formData.image);
        }

        await updateStation(stationId, stationData);

        for (const service of oldServices) {
            if (!formData.services.includes(service.name)) {
                await deleteService(service._id);
            }
        }

        for (const service of formData.services) {
            if (!oldServices.some(item => item.name === service)) {
                await createService(stationId, service);
            }
        }

        for (const fuel of oldFuelTypes) {
            if (!formData.fuelTypes.includes(fuel.name)) {
                await deleteFuelType(fuel._id);
            }
        }

        for (const fuel of formData.fuelTypes) {
            if (!oldFuelTypes.some(item => item.name === fuel)) {
                await createFuelType(stationId, fuel);
            }
        }

        navigate("/stations");
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Name:</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <label htmlFor="Governorate">Governorate:</label>
                <input
                    type="text"
                    id="Governorate"
                    name="Governorate"
                    value={formData.Governorate}
                    onChange={handleChange}
                />

                <label htmlFor="Street">Street:</label>
                <input
                    type="text"
                    id="Street"
                    name="Street"
                    value={formData.Street}
                    onChange={handleChange}
                />

                <label htmlFor="area">Area:</label>
                <input
                    type="text"
                    id="area"
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                />

                <label htmlFor="block">Block:</label>
                <input
                    type="number"
                    id="block"
                    name="block"
                    value={formData.block}
                    onChange={handleChange}
                />

                <label htmlFor="latitude">Latitude:</label>
                <input
                    type="number"
                    id="latitude"
                    name="latitude"
                    value={formData.latitude}
                    onChange={handleChange}
                />

                <label htmlFor="longitude">Longitude:</label>
                <input
                    type="number"
                    id="longitude"
                    name="longitude"
                    value={formData.longitude}
                    onChange={handleChange}
                />

                <label htmlFor="openingHours">Opening Hours:</label>
                <input
                    type="text"
                    id="openingHours"
                    name="openingHours"
                    value={formData.openingHours}
                    onChange={handleChange}
                />
                {formData.image && (
                    <img
                        src={
                            typeof formData.image === "string"
                                ? `http://localhost:3000${formData.image}`
                                : URL.createObjectURL(formData.image)
                        }
                        alt={formData.name}
                        width="200"
                    />
                )}

                <label htmlFor="image">Station Image:</label>
                <input
                    type="file"
                    id="image"
                    name="image"
                    accept="image/*"
                    onChange={(event) => {
                        setFormData({
                            ...formData,
                            image: event.target.files[0]
                        })
                    }}
                />

                <h2>Services</h2>

                {["ATM", "Repair Workshop", "Commercial Shops"].map(service => (
                    <label key={service}>
                        <input
                            type="checkbox"
                            value={service}
                            checked={formData.services.includes(service)}
                            onChange={event => handleCheckbox(event, "services")}
                        />
                        {service}
                    </label>
                ))}

                <h2>Fuel Types</h2>

                {["Premium", "Jayyid", "Diesel", "Super", "Kerosene", "Special"].map(fuel => (
                    <label key={fuel}>
                        <input
                            type="checkbox"
                            value={fuel}
                            checked={formData.fuelTypes.includes(fuel)}
                            onChange={event => handleCheckbox(event, "fuelTypes")}
                        />
                        {fuel}
                    </label>
                ))}
                <div className="update-submit">
                    <button type="submit">Update Station</button>
                </div>
            </form>
        </div>
    );
}

export default UpdateStation;
