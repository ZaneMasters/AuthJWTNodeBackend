const { User } = require('../models');
const bcrypt = require('bcryptjs');

const findByEmail = async (email) => {
  return await User.findOne({ where: { email } });
};

const createUser = async ({ nombre, email, password }) => {
  const salt = await bcrypt.genSalt(10);
  const hashed = await bcrypt.hash(password, salt);
  const user = await User.create({ nombre, email, password: hashed });
  return user;
};

const validatePassword = async (plain, hashed) => {
  return await bcrypt.compare(plain, hashed);
};

module.exports = {
  findByEmail,
  createUser,
  validatePassword
};
