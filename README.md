# Product CRUD API

A simple product CRUD REST API built with **Express.js** using **in-memory storage**.

## Task Requirements

Develop a product CRUD API using Express.js that supports:

- Create a product
- Get a product by ID
- Get all products
- Update a product
- Delete a product
- Use in-memory storage

## Setup & Run

```bash
npm install
node server.js
```

The server runs at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/products` | Create a new product |
| `GET` | `/products` | Get all products |
| `GET` | `/products/:id` | Get a product by ID |
| `PUT` | `/products/:id` | Update a product by ID |
| `DELETE` | `/products/:id` | Delete a product by ID |

### Sample Request Body (`POST` / `PUT`)

Set `Content-Type: application/json` (in Postman: **Body** → **raw** → **JSON**):

```json
{
  "name": "Pillow",
  "price": 5000,
  "description": "Soft pillow"
}
```

- `name` must be a non-empty string.
- `price` must be a non-negative number.
- `description` is optional (defaults to `""`).

## Notes

- Data is stored in memory in `server.js`, so any changes reset when the server restarts.
