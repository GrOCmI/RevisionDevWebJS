import { Router } from "express";
import Article from "../models/article.js";
import authentification from "../middlewares/authentification.js";

const router = new Router();

function gererErreur(error, res) {
  if (error.name === "SequelizeValidationError") {
    return res.status(422).json({
      erreur: error.message
    });
  }

  console.error(error);
  res.sendStatus(500);
}

// Lire les articles avec filtres et tri : accès public
router.get("", async (req, res) => {
  try {
    const { page, itemsPerPage, sort, ...filters } = req.query;

    const otherParams = {};
    if (page) {
      otherParams.offset = (page - 1) * Number(itemsPerPage);
      otherParams.limit = Number(itemsPerPage);
    }

    if (sort) {
      const direction = sort.startsWith("-") ? "DESC" : "ASC";
      const key = sort.startsWith("-") ? sort.slice(1) : sort;

      otherParams.order = [[key, direction]];
    }

    const articles = await Article.findAll({
      where: filters,
      ...otherParams
    });

    res.json(articles);
  } catch (error) {
    gererErreur(error, res);
  }
});

// Créer : le serveur attribue le créateur
router.post("", authentification, async (req, res) => {
  try {
    const { title, content } = req.body ?? {};

    const article = await Article.create({
      title,
      content,
      authorId: req.utilisateur.id
    });

    res.status(201).json(article);
  } catch (error) {
    gererErreur(error, res);
  }
});

// Lire un article : accès public
router.get("/:id", async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);

    if (!article) {
      return res.sendStatus(404);
    }

    res.json(article);
  } catch (error) {
    gererErreur(error, res);
  }
});

// Modifier : uniquement le créateur
router.patch("/:id", authentification, async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);

    if (!article) {
      return res.sendStatus(404);
    }

    if (article.authorId !== req.utilisateur.id) {
      return res.status(403).json({
        erreur: "Seul le créateur peut modifier cet article"
      });
    }

    const modifications = {};
    const donnees = req.body ?? {};

    if (donnees.title !== undefined) {
      modifications.title = donnees.title;
    }

    if (donnees.content !== undefined) {
      modifications.content = donnees.content;
    }

    await article.update(modifications);

    res.json(article);
  } catch (error) {
    gererErreur(error, res);
  }
});

// Supprimer : uniquement le créateur
router.delete("/:id", authentification, async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);

    if (!article) {
      return res.sendStatus(404);
    }

    if (article.authorId !== req.utilisateur.id) {
      return res.status(403).json({
        erreur: "Seul le créateur peut supprimer cet article"
      });
    }

    await article.destroy();

    res.sendStatus(204);
  } catch (error) {
    gererErreur(error, res);
  }
});

export default router;