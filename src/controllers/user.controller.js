import * as userService from "../services/user.service.js";
import ApiResponse from "../utils/ApiResponse.js";

export const getUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    return res.json(new ApiResponse(200, users, "Liste des utilisateurs"));
  } catch (err) {
    next(err);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const existingUser = await userService.getUserByEmail(req.body.email);
    if (existingUser) {
      return next({
        status: 400,
        message: "Cet email est déjà utilisé",
      });
    }
    const user = await userService.createUser(req.body);
    return res.json(new ApiResponse(201, user, "Utilisateur créé"));
  } catch (err) {
    next(err);
  }
};
export const getUser = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) {
      return next({ status: 404, message: "Utilisateur non trouvé" });
    }
    return res.json(new ApiResponse(200, user, "Détails de l'utilisateur"));
  } catch (err) {
    next(err);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const user = await userService.updateUser(req.params.id, req.body);  
    if (!user) {
      return next({ status: 404, message: "Utilisateur non trouvé" });
    }

    return res.json(new ApiResponse(200, user, "Utilisateur mis à jour"));
  } catch (err) {
    next(err);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const user = await userService.deleteUser(req.params.id);
    if (!user) {
      return next({ status: 404, message: "Utilisateur non trouvé" });
    }

    return res.json(new ApiResponse(200, user, "Utilisateur supprimé"));
  } catch (err) {
    next(err);
  }
};
