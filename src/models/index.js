const Sequelize = require('sequelize');
const sequelize = require('../config/db');

const User = require('./user.model')(sequelize);
const Item = require('./item.model')(sequelize);

User.hasMany(Item, { foreignKey: 'user_id', as: 'items' });
Item.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = {
  sequelize,
  Sequelize,
  User,
  Item
};
