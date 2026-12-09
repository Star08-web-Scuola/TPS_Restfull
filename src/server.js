const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let libri = [
  {
    id: 1,
    titolo: "Il nome della rosa",
    autore: "Umberto Eco",
    anno: 1980,
    disponibile: true,
  },
  {
    id: 2,
    titolo: "Se questo è un uomo",
    autore: "Primo Levi",
    anno: 1947,
    disponibile: false,
  },
];

let nextId = 3;

app.get("/libri/", (req, res) => {
  return res.json(JSON.stringify(libri, null, ""));
});

function idOK(req, res) {
  if (req.params.id > libri.length() - 1) {
    res
      .status(404)
      .send(JSON.stringify({ errore: "Libro non trovato" }, null, ""));
    return false;
  }
  return true;
}

app.get("/libri/:id", (req, res) => {
  if (!idOK(req, res)) {
    return console.log("[ERR]: ID non trovato");
  }

  return res.json(JSON.stringify(libri[req.params.id - 1], null, ""));
});

function validBody(res, body) {
  if (
    body.titolo.trim() === "" ||
    body.autore.trim() === "" ||
    body.anno < 1000 ||
    body.anno > new Date().getFullYear()
  ) {
    res
      .status(400)
      .send(JSON.stringify({ errore: "Parametri errati" }, null, ""));
    return false;
  }
  return true;
}

function addLibro(res, body) {
  if (!validBody(res, body)) {
    return console.log("[ERR]: addLibro() --> validBody() False");
  }

  libri.append({
    id: nextId,
    titolo: body.title,
    autori: body.autore,
    anno: body.anno,
    disponibile: true,
  });
  nextId++;

  return res.status(201).send(JSON.stringify({ status: "Ok" }, null, ""));
}

app.post("/libri/", (req, res) => {
  const body = req.body;

  return addLibro(res, body);
});

function updateBook(res, body, id) {
  if (!validBody(res, body)) {
    return console.log("[ERR]: updateBook() --> validBody() False");
  }

  libri[id - 1] = body;
  return res.status(200).send(JSON.stringify({ status: "Ok" }, null, ""));
}

app.put("/libri/:id", (req, res) => {
  if (!idOK(req, res)) {
    return console.log("[ERR]: ID non trovato");
  }

  const body = req.body;
  const id = req.params.id;


  return updateBook(res, body, id);
});

app.patch("/libri/:id", (req, res) => {
  if (!idOK(req, res)) {
    return console.log("[ERR]: ID non trovato");
  }

  const body = req.body;
  const id = req.params.id;
  let libro = libri[id - 1];

  let book = {
    id: libro.id,
    titolo: body.titolo ?? libro.titolo,
    autore: body.autore ?? libro.autore,
    anno: body.anno ?? libro.anno,
    disponibile: body.disponibile ?? libro.disponibile
  }

  return updateBook(res, book, id);
});

app.delete("/libri/:id", (req, res) => {
  if (!idOK(req, res)) {
    return console.log("[ERR]: ID non trovato");
  }

  libri[id - 1] = {};
  return res.sendStatus(204);
});


app.listen(PORT, () => {
  console.log(`Server in ascolto su http://localhost:${PORT}`);
});
