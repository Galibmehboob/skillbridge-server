import { auth } from "../../config/auth.js";
import { CollaborationService } from "./collaboration.service.js";
const sendRequest = async (req, res) => {
    try {
        const session = await auth.api.getSession({
            headers: new Headers(req.headers),
        });
        if (!session) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        console.log("Sender:", session.user.id);
        console.log("Receiver:", req.body.receiverId);
        await CollaborationService.sendRequest(session.user.id, req.body.receiverId);
        return res.json({
            success: true,
            message: "Request sent",
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong",
        });
    }
};
const getReceivedRequests = async (req, res) => {
    try {
        const session = await auth.api.getSession({
            headers: new Headers(req.headers),
        });
        if (!session) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        const requests = await CollaborationService.getReceivedRequests(session.user.id);
        return res.json({
            success: true,
            data: requests,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong",
        });
    }
};
const updateStatus = async (req, res) => {
    try {
        const id = String(req.params.id);
        const { status } = req.body;
        const result = await CollaborationService.updateStatus(id, status);
        return res.json({
            success: true,
            data: result,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong",
        });
    }
};
export const CollaborationController = {
    sendRequest,
    getReceivedRequests,
    updateStatus,
};
//# sourceMappingURL=collaboration.controller.js.map