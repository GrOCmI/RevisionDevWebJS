import jwt from "jsonwebtoken";
import User from "../models/user.js";

const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error("La variable JWT_SECRET est manquante");
}

export default async function authentification(req, res, next) {
  const authorization = req.get("Authorization");

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      erreur: "Connexion nécessaire"
    });
  }

  const token = authorization.slice(7);

  let donnees;

  try {
    donnees = jwt.verify(token, secret, {
      algorithms: ["HS256"]
    });
  } catch {
    return res.status(401).json({
      erreur: "Token invalide ou expiré"
    });
  }

  if (
    typeof donnees !== "object" ||
    typeof donnees.sub !== "string"
  ) {
    return res.status(401).json({
      erreur: "Token invalide"
    });
  }

  try {
    const user = await User.findByPk(donnees.sub);

    if (!user) {
      return res.status(401).json({
        erreur: "Utilisateur introuvable"
      });
    }

    req.utilisateur = user;
    next();
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
}