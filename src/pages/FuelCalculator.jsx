
import { useState } from "react";

function FuelCalculator() {
    const [fuelType, setFuelType] = useState("Jayyid");
    const [currency, setCurrency] = useState("BHD");
    const [liters, setLiters] = useState("");
    const [amount, setAmount] = useState("");


    const fuelPrices = {
        Jayyid: 0.218,
        Premium: 0.238,
        Super: 0.378,
        Diesel: 0.245
    };
      const currencyMultiplier = {
        BHD: 1,
        SAR: 9.95,
        AED: 9.74,
        KWD: 0.815,
        QAR: 9.66,
        OMR: 1.021
    };
    
   const totalLiters = (Number(amount) / currencyMultiplier[currency]) / fuelPrices[fuelType];

const totalCost = Number(liters) * fuelPrices[fuelType] * currencyMultiplier[currency];

    return (
        <div>
             <img src="/public/css/images/calculator.png" className="service-icon"></img>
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
                        <br />

            <label>Currency:</label>
           
            <select
                value={currency}
                onChange={(event) => setCurrency(event.target.value)}
            >
                 
                <option value="BHD">BHD</option>
                <option value="SAR">SAR</option>
                <option value="AED">AED</option>
                <option value="KWD">KWD</option>
                <option value="QAR">QAR</option>
                <option value="OMR">OMR</option>
            </select>
             <img src="/public/css/images/exchange.png" className="service-icon"></img>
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
             <img src="/public/css/images/liters.png" className="service-icon"></img>
            <h2>
                Total Cost: {Number(liters) > 0
                    ? totalCost.toFixed(3) + " " + currency
                    : "0.000 " + currency}
            </h2>
            <hr />

            <label>Amount (currency):</label>
            <input
                type="number"
                min="0"
                step="any"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                 placeholder={`Enter amount in ${currency}`}
            />

            <h2>
                Total Liters: {Number(amount) > 0
                    ? totalLiters.toFixed(2) + " Liters"
                    : "0.00 Liters"}
            </h2>

        </div>
    );
}

export default FuelCalculator;
