# Tarpaulin Store API

Base URL: `http://localhost:8080/api`

## Products

`GET /products`

Returns product cards with images, colors, GSM values, sizes, specs, and base price.

`GET /products/{id}`

Returns one product.

## Catalog

`GET /gsm-options`

Returns active GSM options and their current price per square foot.

`GET /colors`

Returns active colors with hex codes.

## Pricing

`POST /pricing/quote`

Request:

```json
{
  "length": 12,
  "width": 18,
  "gsm": 150,
  "quantity": 1
}
```

Response:

```json
{
  "areaSqFt": 216,
  "pricePerSqFt": 11,
  "totalPrice": 2376
}
```

## Inquiries

`POST /inquiries`

Stores the order inquiry before the frontend opens WhatsApp.

```json
{
  "productName": "Custom Size Tarpaulin",
  "gsm": 150,
  "color": "Royal Blue",
  "length": 12,
  "width": 18,
  "quantity": 2,
  "calculatedPrice": 4752,
  "customerName": "Optional",
  "customerPhone": "Optional"
}
```

`GET /inquiries`

Lists inquiries for admin operations.

## Admin

`POST /admin/products`

Creates a product.

`PUT /admin/products/{id}`

Updates a product.

Production hardening should add JWT authentication, image object storage, role authorization, and password hashing before exposing admin routes publicly.

