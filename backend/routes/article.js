import { Router } from "express";
import Article from "../models/article.js";

const router = new Router();

// Lire tous les articles
router.get("", async (req, res) => {
  const articles = await Article.findAll();
  res.json(articles);
});

// Créer un article
router.post("", async (req, res) => {
  try {
    const article = await Article.create(req.body);
    res.status(201).json(article);
  } catch (error) {
    if (error.name === "SequelizeValidationError") {
      res.status(422).json({ erreur: error.message });
    } else {
      console.error(error);
      res.sendStatus(500);
    }
  }
});

// Lire un article
router.get("/:id", async (req, res) => {
  const article = await Article.findByPk(req.params.id);

  if (!article) return res.sendStatus(404);

  res.json(article);
});

// Modifier un article
router.patch("/:id", async (req, res) => {
  try {
    const [, [article]] = await Article.update(req.body, {
      where: { id: req.params.id },
      returning: true
    });

    if (!article) return res.sendStatus(404);

    res.json(article);
  } catch (error) {
    if (error.name === "SequelizeValidationError") {
      res.status(422).json({ erreur: error.message });
    } else {
      console.error(error);
      res.sendStatus(500);
    }
  }
});

// Supprimer un article
router.delete("/:id", async (req, res) => {
  const nbDeleted = await Article.destroy({
    where: { id: req.params.id }
  });

  if (!nbDeleted) return res.sendStatus(404);

  res.sendStatus(204);
});

export default router;