
import { useState } from "react";

function FuelCalculator() {
    const [fuelType, setFuelType] = useState("Jayyid");
    const [liters, setLiters] = useState("");

    const fuelPrices = {
        Jayyid: 0.218,
        Premium: 0.238,
        Super: 0.378,
        Diesel: 0.245
    };

    const totalCost = Number(liters) * fuelPrices[fuelType];

    return (
        <div>
            <h1>Fuel Cost Calculator</h1>

            <label>Fuel Type:</label>
            <select
                value={fuelType}
                onChange={(event) => setFuelType(event.target.value)}
            >
                <option value="Jayyid">Jayyid 91</option>
                <option value="Premium">Mumtaz 95</option>
                <option value="Super">Super 98</option>
                <option value="Diesel">Diesel</option>
            </select>

            <br />

            <label>Liters:</label>
            <input
                type="number"
                min="0"
                step="any"
                value={liters}
                onChange={(event) => setLiters(event.target.value)}
                placeholder="Enter liters"
            />

            <h2>
                Total Cost: {Number(liters) > 0
                    ? totalCost.toFixed(3) + " BHD"
                    : "0.000 BHD"}
            </h2>
        </div>
    );
}

export default FuelCalculator;
