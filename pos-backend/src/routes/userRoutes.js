const express = require('express');
const { getAllUsers, createUser, getUserById, updateUser, loginUser } = require('../../src/controllers/userController');
const { isAdmin } = require('../../src/middlewares/roleMiddleware');
const router = express.Router();

router.get('/getUsers', getAllUsers);
router.post('/create', isAdmin, createUser);
router.get('/:id', getUserById);
router.put('/update/:id', isAdmin, updateUser);
router.post('/login', loginUser);

module.exports = router;