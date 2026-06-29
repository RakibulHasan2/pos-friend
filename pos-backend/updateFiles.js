const fs = require('fs');

// Update userController.js
let userController = fs.readFileSync('e:/Personal/pos/pos-backend/src/controllers/userController.js', 'utf8');
userController = "const User = require('../../src/models/userModel');\nconst Role = require('../../src/models/roleModel');\nconst bcrypt = require('bcryptjs');\n" + userController.replace('const bcrypt = require("bcryptjs");', '');

// Update loginUser function to include permissions
userController = userController.replace(
    /\/\/ Fetch role permissions if user doesn't have them[\s\S]*?\}\n    \}\);/,
    ''
);

// Find the login section and update it
const loginStart = userController.indexOf('// Login User');
const loginSectionEnd = userController.indexOf('res.status(200).json({', loginStart);
const loginResponsePart = userController.substring(loginStart, loginSectionEnd);

const newLoginResponse = loginResponsePart.replace(
    "// Return success with user details (excluding password)\n        res.status(200).json({\n            message: 'Login successful',\n            user: {",
    "// Get user permissions\n        const roleDoc = await Role.findOne({ name: user.role });\n        const userPermissions = roleDoc ? roleDoc.permissions : [];\n\n        // Return success with user details (excluding password)\n        res.status(200).json({\n            message: 'Login successful',\n            user: {"
);

userController = userController.substring(0, loginStart) + newLoginResponse + userController.substring(loginSectionEnd);

// Add permissions to login response
userController = userController.replace(
    "permissions: userPermissions",
    "permissions: userPermissions"
);

fs.writeFileSync('e:/Personal/pos/pos-backend/src/controllers/userController.js', userController);
console.log('userController.js updated');

// Update userRoutes.js to add admin middleware
let userRoutes = fs.readFileSync('e:/Personal/pos/pos-backend/src/routes/userRoutes.js', 'utf8');
userRoutes = "const express = require('express');\nconst { getAllUsers, createUser, getUserById, updateUser, loginUser } = require('../../src/controllers/userController');\nconst { isAdmin } = require('../../src/middlewares/roleMiddleware');\nconst router = express.Router();\n\nrouter.get('/getUsers', getAllUsers);\nrouter.post('/create', isAdmin, createUser);\nrouter.get('/:id', getUserById);\nrouter.put('/update/:id', isAdmin, updateUser);\nrouter.post('/login', loginUser);\n\nmodule.exports = router;";
fs.writeFileSync('e:/Personal/pos/pos-backend/src/routes/userRoutes.js', userRoutes);
console.log('userRoutes.js updated');

console.log('All files updated successfully');
