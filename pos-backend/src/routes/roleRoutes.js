const express = require('express');
const {
    getAllRoles,
    getRoleByName,
    updateRolePermissions,
    createRole,
    deleteRole
} = require('../../src/controllers/roleController');

const router = express.Router();

// Get all roles
router.get('/getAll', getAllRoles);

// Get role by name
router.get('/:name', getRoleByName);

// Create new role
router.post('/create', createRole);

// Update role permissions
router.put('/update/:name', updateRolePermissions);

// Delete role
router.delete('/delete/:name', deleteRole);

module.exports = router;
