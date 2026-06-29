require('dotenv').config();
const mongoose = require('mongoose');
const Role = require('../models/roleModel');

const defaultRoles = [
    { name: 'staff', permissions: [] },
    { name: 'manager', permissions: ['dashboard', 'products.view', 'products.add', 'products.edit', 'products.category', 'sale.pos', 'sale.view', 'people.view'] },
    { name: 'admin', permissions: ['dashboard', 'products.view', 'products.add', 'products.edit', 'products.category', 'sale.pos', 'sale.view', 'people.view'] }
];

const seedRoles = async () => {
    try {
        const mongoUri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.xgyce0q.mongodb.net/pos-server?retryWrites=true&w=majority`;
        await mongoose.connect(mongoUri);
        
        for (const roleData of defaultRoles) {
            const existingRole = await Role.findOne({ name: roleData.name });
            if (!existingRole) {
                await Role.create(roleData);
                console.log(`Role '${roleData.name}' created with permissions`);
            } else {
                console.log(`Role '${roleData.name}' already exists`);
            }
        }
        
        console.log('Role seeding completed');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding roles:', error.message);
        process.exit(1);
    }
};

seedRoles();
