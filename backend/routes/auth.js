import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import authentification from "../middlewares/authentification.js";

const router = new Router();

const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error("La variable JWT_SECRET est manquante");
}

router.post("/login", async (req, res) => {
  const { username, password } = req.body ?? {};

  if (
    typeof username !== "string" ||
    typeof password !== "string" ||
    username.trim() === "" ||
    password === ""
  ) {
    return res.status(400).json({
      erreur: "Nom et mot de passe obligatoires"
    });
  }

  try {
    const user = await User.findOne({
      where: { username }
    });

    if (!user) {
      return res.status(401).json({
        erreur: "Identifiants incorrects"
      });
    }

    const correspond = await bcrypt.compare(
      password,
      user.password
    );

    if (!correspond) {
      return res.status(401).json({
        erreur: "Identifiants incorrects"
      });
    }

    const token = jwt.sign(
      {},
      secret,
      {
        algorithm: "HS256",
        subject: user.id,
        expiresIn: "1h"
      }
    );

    res.json({
      token,
      utilisateur: {
        id: user.id,
        username: user.username
      }
    });
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
});

router.get("/me", authentification, (req, res) => {
  res.json({
    id: req.utilisateur.id,
    username: req.utilisateur.username
  });
});

export default router;