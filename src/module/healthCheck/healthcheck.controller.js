import ApiResponse from "../../common/utils/api-responses.js";
import ApiError from "../../common/utils/api-errors.js";

const healthCheck = (req, res) => {
    try {
            return ApiResponse.ok(res, "controller is running")

    } catch (error) {
        throw new ApiError(500, "error from controller health check")
    }
}

export default healthCheck;