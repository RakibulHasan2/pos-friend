const User = require('../../src/models/userModel');
const Role = require('../../src/models/roleModel');
const bcrypt = require('bcryptjs');

// Create a new user (admin or regular user)
const createUser = async (req, res) => {
    try {
        const { name, email, phone, password, role } = req.body;

        const emailExists = await User.findOne({ email });
        if (emailExists) {
            return res.status(400).json({ message: 'Email is already in use' });
        }

        const phoneExists = await User.findOne({ phone });
        if (phoneExists) {
            return res.status(400).json({ message: 'Phone number is already in use' });
        }

        let permissions = [];
        if (role) {
            const roleDoc = await Role.findOne({ name: role });
            if (roleDoc) {
                permissions = roleDoc.permissions;
            }
        }

        const user = new User({ name, email, phone, password, role, permissions });
        await user.save();

        res.status(201).json({
            message: `${role} created successfully`,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                permissions: user.permissions
            },
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all users
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        if (!users || users.length === 0) {
            return res.status(404).json({ message: 'No users found' });
        }
        res.status(200).json({
            message: 'Users retrieved successfully',
            TotalUser: users.length,
            users
        });
    } catch (error) {
        console.error('Error retrieving users:', error.message);
        res.status(500).json({ message: 'Error retrieving users', error: error.message });
    }
};

// Get a single user by ID
const getUserById = async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({
            message: 'User retrieved successfully',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                permissions: user.permissions
            },
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update a user by ID
const updateUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const { name, email, phone, password, role } = req.body;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (email && email !== user.email) {
            const emailExists = await User.findOne({ email });
            if (emailExists) {
                return res.status(400).json({ message: 'Email is already in use' });
            }
        }

        if (phone && phone !== user.phone) {
            const phoneExists = await User.findOne({ phone });
            if (phoneExists) {
                return res.status(400).json({ message: 'Phone number is already in use' });
            }
        }

        if (name) user.name = name;
        if (email) user.email = email;
        if (phone) user.phone = phone;
        if (password) user.password = password;
        if (role) {
            user.role = role;
            const roleDoc = await Role.findOne({ name: role });
            if (roleDoc) {
                user.permissions = roleDoc.permissions;
            }
        }

        await user.save();

        res.status(200).json({
            message: 'updated successfully',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                permissions: user.permissions
            },
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Login User
const loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email) return res.status(400).json({ message: 'Email is required' });
        if (!password) return res.status(400).json({ message: 'Password is required' });
        if (!role) return res.status(400).json({ message: 'Role is required' });

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Email is incorrect' });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: 'Password is incorrect' });
        }

        if (role && user.role !== role) {
            return res.status(400).json({ message: `User is not an ${role}` });
        }

        let userPermissions = user.permissions;
        if (!userPermissions || userPermissions.length === 0) {
            const roleDoc = await Role.findOne({ name: user.role });
            if (roleDoc) {
                userPermissions = roleDoc.permissions;
            }
        }

        res.status(200).json({
            message: 'Login successful',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                permissions: userPermissions
            },
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createUser, getAllUsers, getUserById, updateUser, loginUser };
