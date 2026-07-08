const bcrypt = require('bcrypt');
const { User } = require('../models'); // Memanggil model Sequelize

const registerUser = async (userData) => {
  const { name, email, password } = userData;

  // 1. Logika Bisnis: Cek apakah email sudah terdaftar
  const emailExists = await User.findOne({ where: { email } });
  if (emailExists) {
    const error = new Error('Email already registered');
    error.statusCode = 400; // Custom status code untuk error handler
    throw error;
  }

  // 2. Logika Bisnis: Hash password demi keamanan
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds);

  // 3. Simpan ke Database lewat Model
  const user = await User.create({
    name,
    email,
    password: hashedPassword
  });

  // Jangan kembalikan password ke controller
  const userJson = user.toJSON();
  delete userJson.password;

  return userJson;
};

const loginUser = async (email,password) => {

  const getUser = await User.scope('withPassword').findOne({ where: { email } });
  if (!getUser) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }

  const isPasswordMatct = bcrypt.compare(password, getUser.password)
  if (!isPasswordMatct) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }

  // 3. Login Sukses. Hilangkan password sebelum mengembalikan data user
  const userJson = getUser.toJSON();
  delete userJson.password;

  return userJson;
}

module.exports = { registerUser, loginUser };