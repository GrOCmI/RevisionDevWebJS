import { Router } from "express";
import User from "../models/user.js";

const router = new Router();

function utilisateurPublic(user) {
  return {
    id: user.id,
    username: user.username,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
  };
}

// Lire tous les utilisateurs
router.get("", async (req, res) => {
  const users = await User.findAll();
  res.json(users.map(utilisateurPublic));
});

// Créer un utilisateur
router.post("", async (req, res) => {
  try {
    const user = await User.create({
      username: req.body.username,
      password: req.body.password
    });

    res.status(201).json(utilisateurPublic(user));
  } catch (error) {
    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(409).json({
        erreur: "Ce nom d’utilisateur existe déjà"
      });
    }

    if (error.name === "SequelizeValidationError") {
      return res.status(422).json({
        erreur: "Données utilisateur invalides"
      });
    }

    console.error(error);
    res.sendStatus(500);
  }
});

// Lire un utilisateur
router.get("/:id", async (req, res) => {
  const user = await User.findByPk(req.params.id);

  if (!user) return res.sendStatus(404);

  res.json(utilisateurPublic(user));
});

// Modifier un utilisateur
router.patch("/:id", async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) return res.sendStatus(404);

    const modifications = {};

    if (req.body.username !== undefined) {
      modifications.username = req.body.username;
    }

    if (req.body.password !== undefined) {
      modifications.password = req.body.password;
    }

    await user.update(modifications);

    res.json(utilisateurPublic(user));
  } catch (error) {
    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(409).json({
        erreur: "Ce nom d’utilisateur existe déjà"
      });
    }

    if (error.name === "SequelizeValidationError") {
      return res.status(422).json({
        erreur: "Données utilisateur invalides"
      });
    }

    console.error(error);
    res.sendStatus(500);
  }
});

// Supprimer un utilisateur
router.delete("/:id", async (req, res) => {
  const nbDeleted = await User.destroy({
    where: { id: req.params.id }
  });

  if (!nbDeleted) return res.sendStatus(404);

  res.sendStatus(204);
});

export default router;