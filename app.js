const express = require("express");
const conversions = require("./config/conversions");

const app = express();
app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.send("Unit Converter API is running");
});

/**
 * Dynamic Route
 * GET /convert/:type/:from/:to/:value
 * 
 * Examples:
 * /convert/length/km/miles/10
 * /convert/weight/kg/lb/5
 * /convert/temperature/c/f/100
 */
app.get("/convert/:type/:from/:to/:value", (req, res) => {
    const { type, from, to, value } = req.params;
    const inputValue = Number(value);

    if (isNaN(inputValue)) {
        return res.status(400).json({
            error: "Value must be a number"
        });
    }

    const key = `${from}_to_${to}`;

    if (!conversions[type] || !conversions[type][key]) {
        return res.status(400).json({
            error: "Unsupported conversion"
        });
    }

    const result = conversions[type][key](inputValue);

    res.json({
        type,
        from,
        to,
        input: inputValue,
        output: Number(result.toFixed(2))
    });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Unit Converter running on port ${PORT}`);
});
