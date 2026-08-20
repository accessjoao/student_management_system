const { ApiError } = require("../utils");

const handleGlobalError = (err, req, res, next) => {
    console.error(err);
    if (err instanceof ApiError) {
        return res.status(err.statusCode).json({ error: err.message });
    }

    return res.status(500).json({ error: "Internal server error" });
};

const syncConfigHandler = () => {
    // Intentionally no-op: configuration sync is not required for startup.
};

module.exports = { handleGlobalError, syncConfigHandler };
