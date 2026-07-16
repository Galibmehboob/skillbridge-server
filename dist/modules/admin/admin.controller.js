import { AdminService } from "./admin.service.js";
const stats = async (req, res) => {
    const result = await AdminService.getStats();
    res.json({
        success: true,
        data: result
    });
};
const users = async (req, res) => {
    const result = await AdminService.getAllUsers();
    res.json({
        success: true,
        data: result
    });
};
const deleteUser = async (req, res) => {
    await AdminService.deleteUser(String(req.params.id));
    res.json({
        success: true
    });
};
const blockUser = async (req, res) => {
    await AdminService.blockUser(String(req.params.id));
    res.json({
        success: true
    });
};
const unblockUser = async (req, res) => {
    await AdminService.unblockUser(String(req.params.id));
    res.json({
        success: true
    });
};
export const AdminController = {
    stats,
    users,
    deleteUser,
    blockUser,
    unblockUser
};
//# sourceMappingURL=admin.controller.js.map