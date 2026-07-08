const userService = require('../services/userService');

const register = async (req, res, next) => {
  try {
    const newUser = await userService.registerUser(req.body);
    
    // Sangat rapi! Tidak perlu menulis struktur objek JSON berulang kali
    return res.success(newUser, 'User registered successfully', 201);
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Panggil fungsi login di service
        const result = await userService.loginUser(email, password);

        return res.status(200).json({
            success: true,
            message: 'Login successful',
            data: result
        });
    } catch (error) {
        // Lempar ke Global Error Handler jika gagal
        next(error);
    }
};

module.exports = { register, login };