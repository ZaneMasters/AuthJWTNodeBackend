const itemService = require('../services/item.service');

const create = async (req, res) => {
  try {
    const userId = req.userId;
    const { title, description } = req.body;
    const item = await itemService.createItem({ title, description, user_id: userId });
    res.status(201).json(item);
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Error del servidor' });
  }
};

const list = async (req, res) => {
  try {
    const userId = req.userId;
    const items = await itemService.getItemsByUser(userId);
    res.json(items);
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Error del servidor' });
  }
};

const getOne = async (req, res) => {
  try {
    const userId = req.userId;
    const id = req.params.id;
    const item = await itemService.getItemById(id, userId);
    if (!item) return res.status(404).json({ message: 'Item no encontrado' });
    res.json(item);
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Error del servidor' });
  }
};

const update = async (req, res) => {
  try {
    const userId = req.userId;
    const id = req.params.id;
    const updated = await itemService.updateItem(id, userId, req.body);
    if (!updated) return res.status(404).json({ message: 'Item no encontrado' });
    res.json(updated);
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Error del servidor' });
  }
};

const remove = async (req, res) => {
  try {
    const userId = req.userId;
    const id = req.params.id;
    const deleted = await itemService.deleteItem(id, userId);
    if (!deleted) return res.status(404).json({ message: 'Item no encontrado' });
    res.json({ message: 'Eliminado' });
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Error del servidor' });
  }
};

module.exports = { create, list, getOne, update, remove };
