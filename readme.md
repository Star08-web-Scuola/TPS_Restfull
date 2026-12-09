# API Gestione Biblioteca

API REST realizzata con **Node.js** ed **Express** per la gestione di una piccola biblioteca. Permette di visualizzare, aggiungere, modificare ed eliminare libri attraverso richieste HTTP.

## Tecnologie utilizzate

- Node.js
- Express.js
- JSON

## Avvio del server

### Installazione delle dipendenze

```bash
npm install express
```

### Avvio

```bash
node index.js
```

Il server sarà disponibile all'indirizzo:

```text
http://localhost:3000
```

## Struttura di un libro

Ogni libro è rappresentato da un oggetto JSON con i seguenti attributi:

| Campo | Tipo | Descrizione |
|---|---|---|
| `id` | Number | Identificativo univoco del libro |
| `titolo` | String | Titolo del libro |
| `autore` | String | Autore del libro |
| `anno` | Number | Anno di pubblicazione |
| `disponibile` | Boolean | Indica se il libro è disponibile |

Esempio:

```json
{
  "id": 1,
  "titolo": "Il nome della rosa",
  "autore": "Umberto Eco",
  "anno": 1980,
  "disponibile": true
}
```

## Endpoint disponibili

Tutti gli endpoint utilizzano il prefisso:

```text
/libri
```

### 1. Visualizzare tutti i libri

**GET** `/libri/`

Restituisce l'elenco completo dei libri presenti nella biblioteca.

**Risposta — 200 OK**

```json
[
  {
    "id": 1,
    "titolo": "Il nome della rosa",
    "autore": "Umberto Eco",
    "anno": 1980,
    "disponibile": true
  },
  {
    "id": 2,
    "titolo": "Se questo è un uomo",
    "autore": "Primo Levi",
    "anno": 1947,
    "disponibile": false
  }
]
```

### 2. Visualizzare un singolo libro

**GET** `/libri/:id`

Restituisce le informazioni relative a un libro specifico.

**Parametro URL:**

| Parametro | Tipo | Descrizione |
|---|---|---|
| `id` | Number | Identificativo del libro |

**Esempio:**

```http
GET /libri/1
```

**Risposta — 200 OK**

```json
{
  "id": 1,
  "titolo": "Il nome della rosa",
  "autore": "Umberto Eco",
  "anno": 1980,
  "disponibile": true
}
```

**Risposta — 404 Not Found**

```json
{
  "errore": "Libro non trovato"
}
```

### 3. Aggiungere un libro

**POST** `/libri/`

Aggiunge un nuovo libro alla biblioteca.

**Body — application/json**

| Campo | Tipo | Obbligatorio | Descrizione |
|---|---|---|---|
| `titolo` | String | Sì | Titolo del libro |
| `autore` | String | Sì | Autore del libro |
| `anno` | Number | Sì | Anno di pubblicazione |

**Esempio di richiesta:**

```json
{
  "titolo": "1984",
  "autore": "George Orwell",
  "anno": 1949
}
```

L'identificativo viene assegnato automaticamente. Il campo `disponibile` viene impostato automaticamente a `true`.

**Risposta — 201 Created**

```json
{
  "status": "Ok"
}
```

**Risposta — 400 Bad Request**

```json
{
  "errore": "Parametri errati"
}
```

### 4. Modificare completamente un libro

**PUT** `/libri/:id`

Sostituisce le informazioni di un libro esistente.

**Parametro URL:**

| Parametro | Tipo | Descrizione |
|---|---|---|
| `id` | Number | Identificativo del libro da modificare |

**Body — application/json**

Richiede tutti i seguenti campi:

```json
{
  "titolo": "1984",
  "autore": "George Orwell",
  "anno": 1949,
  "disponibile": true
}
```

**Risposta — 200 OK**

```json
{
  "status": "Ok"
}
```

**Risposta — 400 Bad Request**

```json
{
  "errore": "Parametri errati"
}
```

**Risposta — 404 Not Found**

```json
{
  "errore": "Libro non trovato"
}
```

### 5. Modificare parzialmente un libro

**PATCH** `/libri/:id`

Permette di modificare uno o più attributi di un libro senza doverli specificare tutti.

**Parametro URL:**

| Parametro | Tipo | Descrizione |
|---|---|---|
| `id` | Number | Identificativo del libro da modificare |

**Body — application/json**

È possibile specificare solamente i campi che si desidera modificare.

Esempio:

```json
{
  "disponibile": false
}
```

Oppure:

```json
{
  "titolo": "1984 - Nuova edizione",
  "anno": 1949
}
```

I campi non specificati mantengono il valore precedente.

**Risposta — 200 OK**

```json
{
  "status": "Ok"
}
```

**Risposta — 404 Not Found**

```json
{
  "errore": "Libro non trovato"
}
```

### 6. Eliminare un libro

**DELETE** `/libri/:id`

Elimina un libro dalla biblioteca.

**Parametro URL:**

| Parametro | Tipo | Descrizione |
|---|---|---|
| `id` | Number | Identificativo del libro da eliminare |

**Esempio:**

```http
DELETE /libri/1
```

**Risposta — 204 No Content**

La richiesta è stata completata correttamente. Non viene restituito alcun contenuto nel body della risposta.

**Risposta — 404 Not Found**

```json
{
  "errore": "Libro non trovato"
}
```

---

## Validazione dei dati

Per le operazioni di inserimento e modifica vengono applicati i seguenti controlli:

- Il titolo non può essere vuoto.
- L'autore non può essere vuoto.
- L'anno deve essere maggiore o uguale a 1000.
- L'anno non può essere superiore all'anno corrente.

In caso di dati non validi viene restituito lo stato HTTP `400 Bad Request`.

## Codici di stato HTTP

| Codice | Significato |
|---|---|
| `200 OK` | Operazione completata correttamente |
| `201 Created` | Risorsa creata correttamente |
| `204 No Content` | Risorsa eliminata correttamente |
| `400 Bad Request` | Parametri della richiesta non validi |
| `404 Not Found` | Libro non trovato |

## Note

- I dati vengono conservati esclusivamente in memoria tramite un array JavaScript.
- Al riavvio del server, tutte le modifiche effettuate vengono perse.
- Gli identificativi vengono assegnati progressivamente.
- Le richieste con body devono utilizzare il formato `application/json`.
