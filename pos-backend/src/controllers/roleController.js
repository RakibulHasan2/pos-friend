const Role = require('../../src/models/roleModel');

// Get all roles with permissions
const getAllRoles = async (req, res) => {
    try {
        const roles = await Role.find();
        res.status(200).json({
            message: 'Roles retrieved successfully',
            roles
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get role by name
const getRoleByName = async (req, res) => {
    try {
        const role = await Role.findOne({ name: req.params.name });
        if (!role) {
            return res.status(404).json({ message: 'Role not found' });
        }
        res.status(200).json({
            message: 'Role retrieved successfully',
            role
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update role permissions (Admin only)
const updateRolePermissions = async (req, res) => {
    try {
        const { permissions } = req.body;
        const role = await Role.findOneAndUpdate(
            { name: req.params.name },
            { permissions },
            { new: true }
        );

        if (!role) {
            return res.status(404).json({ message: 'Role not found' });
        }

        res.status(200).json({
            message: 'Role permissions updated successfully',
            role
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new role (Admin only)
const createRole = async (req, res) => {
    try {
        const { name, permissions } = req.body;
        
        const existingRole = await Role.findOne({ name });
        if (existingRole) {
            return res.status(400).json({ message: 'Role already exists' });
        }

        const role = new Role({ name, permissions });
        await role.save();

        res.status(201).json({
            message: 'Role created successfully',
            role
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete role (Admin only)
const deleteRole = async (req, res) => {
    try {
        const role = await Role.findOneAndDelete({ name: req.params.name });
        if (!role) {
            return res.status(404).json({ message: 'Role not found' });
        }
        res.status(200).json({
            message: 'Role deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllRoles,
    getRoleByName,
    updateRolePermissions,
    createRole,
    deleteRole
};
