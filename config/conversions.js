// config/conversions.js

const conversions = {
    length: {
        km_to_miles: (v) => v * 0.621371,
        miles_to_km: (v) => v / 0.621371
    },
    weight: {
        kg_to_lb: (v) => v * 2.20462,
        lb_to_kg: (v) => v / 2.20462
    },
    temperature: {
        c_to_f: (v) => (v * 9) / 5 + 32,
        f_to_c: (v) => ((v - 32) * 5) / 9
    }
};

module.exports = conversions;
