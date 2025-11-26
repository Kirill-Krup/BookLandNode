const userService = require('../service/user.service');

const getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

const blockUser = async (req, res, next) => {
  try {
    const user = await userService.blockUserById(Number(req.params.id));
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

const unBlockUser = async (req, res, next) => {
  try {
    const user = await userService.unBlockUserById(Number(req.params.id));
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    await userService.deleteUserById(Number(req.params.id));
    res.sendStatus(200);
  } catch (error) {
    next(error);
  }
};

const createNewActivity = async (req, res, next) => {
  try {
    const user = await userService.createNewActivity(req.body);
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  blockUser,
  createNewActivity,
  deleteUser,
  getAllUsers,
  unBlockUser,
};

