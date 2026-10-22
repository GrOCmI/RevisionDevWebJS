const express = require('express');
const app = express();
app.use(express.json());
// on appelle ca une fonction callback focntion de rappel

//http://localhost:3000/
app .get('/', function(req, res) { // on ici req pour request et res pour response 
  console.log("bonjour depuis le port /");
  res.send('On peut dire que tout le monde ecoute oeoe');
});

// on peut aussi ecrire la meme chose avec une fonction flechee
// ICI ON A UNE DEUXIEME ROUTE QUI ECOUTE SUR /bonjour
//http://localhost:3000/bonjour
app.get("/bonjour", (req, res) =>{
  console.log("bonjour depuis le port /bonjour");
  res.send("hello depuis le seconde port");
});

//http://localhost:3000/articles/1 ou http://localhost:3000/articles/2 
// et on peut aussi faire http://localhost:3000/articles/3 pour voir l'erreur
const articles = [
  { id: 1, titre: "Introduction", auteur: "Abdul" },
  { id: 2, titre: "Docker", auteur: "Sarah" }
];
app.get("/articles/:id", (req, res) => {
  const id = Number(req.params.id);
  const article = articles.find((element) => element.id === id);

  if (article === undefined) {
    return res.status(404).json({ erreur: "Article introuvable" });
  }

  res.json(article);
});

function creerMessage(prenom) {
  return "Bonjour " + prenom + " !";
}
app.get("/bonjour/:prenom", (req, res) => {
  const message = creerMessage(req.params.prenom);
  res.send(message);
});


// on demarre le serveur sur le port 3000 et grace a app.listen on peut ecouter les requetes
app.listen(3000, function() {
  console.log('le serv ecoute dans le bon comme le crane dayoub');
});




