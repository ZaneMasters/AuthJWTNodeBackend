const { Item } = require('../models');

const createItem = async ({ title, description, user_id }) => {
  return await Item.create({ title, description, user_id });
};

const getItemsByUser = async (user_id) => {
  return await Item.findAll({ where: { user_id } });
};

const getItemById = async (id, user_id) => {
  return await Item.findOne({ where: { id, user_id } });
};

const updateItem = async (id, user_id, payload) => {
  const item = await getItemById(id, user_id);
  if (!item) return null;
  await item.update(payload);
  return item;
};

const deleteItem = async (id, user_id) => {
  const item = await getItemById(id, user_id);
  if (!item) return false;
  await item.destroy();
  return true;
};

module.exports = {
  createItem,
  getItemsByUser,
  getItemById,
  updateItem,
  deleteItem
};
