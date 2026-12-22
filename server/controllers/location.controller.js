const API_KEY = process.env.GEOAPIFY_API_KEY;

const searchLocations = async (req, res) => {
    try {
        const { q } = req.query;

        if (!q || q.trim().length < 2) {
            return res.status(400).json({
                success: false,
                message: "Enter at least 2 characters",
            });
        }

        if (!API_KEY) {
            return res.status(500).json({
                success: false,
                message: "Geoapify API key is not configured",
            });
        }

        const params = new URLSearchParams({
            text: q.trim(),
            format: "json",
            limit: "7",
            filter: "countrycode:in",
            apiKey: API_KEY,
        });

        const response = await fetch(`https://api.geoapify.com/v1/geocode/autocomplete?${params}`);
        const data = await response.json();

        if (!response.ok) {
            console.error("location Search Error:", data);
            return res.status(response.status).json({
                success: false,
                message: "Location search failed",
            });
        }

        const locations = (data.results || []).map((item) => ({
            id: item.place_id,
            name: item.address_line1 || item.name || item.formatted,
            address: item.address_line2 || item.formatted,
            lat: item.lat,
            lng: item.lon,
        }));

        return res.status(200).json({
            success: true,
            locations,
        });

    } catch (error) {
        console.error("Location Search Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const reverseGeocode = async (req, res) => {
    try {
        const { lat, lng } = req.query;

        if (
            lat === undefined ||
            lng === undefined ||
            !Number.isFinite(Number(lat)) ||
            !Number.isFinite(Number(lng)) ||
            Number(lat) < -90 ||
            Number(lat) > 90 ||
            Number(lng) < -180 ||
            Number(lng) > 180
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid latitude and longitude are required",
            });
        }

        if (!API_KEY) {
            return res.status(500).json({
                success: false,
                message: "Geoapify API key is not configured",
            });
        }

        const params = new URLSearchParams({
            lat: String(lat),
            lon: String(lng),
            format: "json",
            apiKey: API_KEY,
        });

        const response = await fetch(
            `https://api.geoapify.com/v1/geocode/reverse?${params}`
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("Geoapify Reverse Error:", data);

            return res.status(response.status).json({
                success: false,
                message: "Unable to detect address",
            });
        }

        const item = data.results?.[0];

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "No address found for these coordinates",
            });
        }

        return res.status(200).json({
            success: true,
            location: {
                id: item.place_id,
                name: item.address_line1 || item.name || item.formatted,
                address: item.address_line2 || item.formatted,
                formatted: item.formatted,
                lat: item.lat,
                lng: item.lon,
                city: item.city || item.town || item.village || "",
                state: item.state || "",
                postcode: item.postcode || "",
                country: item.country || "",
            },
        });

    } catch (error) {
        console.error("Reverse Geocoding Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

module.exports = {
    searchLocations,
    reverseGeocode,
};
