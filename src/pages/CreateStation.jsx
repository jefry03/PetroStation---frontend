
import { useState } from "react";
import { useNavigate } from "react-router";
import { createStation } from "../services/allStationService";
import { createService } from "../services/allServicesService";
import { createFuelType } from "../services/allFuelTypesService";

function CreateStation() {
    const [formData, setFormData] = useState({
        name: "",
        Governorate: "",
        Street: "",
        area: "",
        block: "",
        latitude: "",
        longitude: "",
        openingHours: "",
        image: null,
        services: [],
        fuelTypes: []
    });

    const navigate = useNavigate();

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
stationData.append('block', formData.block);
stationData.append('latitude', formData.latitude);
stationData.append('longitude', formData.longitude);
if (formData.image) {
    stationData.append('image', formData.image);
}

        const response = await createStation(stationData);
        const stationId = response._id;

        for (const service of formData.services) {
            await createService(stationId, service);
        }

        for (const fuel of formData.fuelTypes) {
            await createFuelType(stationId, fuel);
        }

        navigate("/stations");
    }

    return (
        <div>
            <h1>Create Station</h1>

            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Name:</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="Governorate">Governorate:</label>
                <input
                    type="text"
                    id="Governorate"
                    name="Governorate"
                    value={formData.Governorate}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="Street">Street:</label>
                <input
                    type="text"
                    id="Street"
                    name="Street"
                    value={formData.Street}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="area">Area:</label>
                <input
                    type="text"
                    id="area"
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                    required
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
                <h2>Services:</h2>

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

                <h2>Fuel Types:</h2>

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
                 <div className="form-actions">
                <button type="submit">Create Station</button>
                </div>
            </form>
        </div>
    );
}

export default CreateStation;
