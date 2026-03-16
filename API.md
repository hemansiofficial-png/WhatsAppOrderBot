# OrderBot API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication

All endpoints (except `/auth/register` and `/auth/login`) require JWT authentication via the `Authorization` header:

```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register Restaurant
`POST /auth/register`

Register a new restaurant account.

**Request Body:**
```json
{
  "name": "Pizza Palace",
  "email": "admin@pizza.com",
  "password": "Password123",
  "phone": "+1234567890",
  "address": "123 Main St, City, Country"
}
```

**Response (201):**
```json
{
  "id": "cld123...",
  "name": "Pizza Palace",
  "email": "admin@pizza.com",
  "phone": "+1234567890",
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Validation Rules:**
- Email must be unique
- Password: min 8 chars, must contain uppercase, lowercase, number
- Phone: valid international format

---

### Login
`POST /auth/login`

Authenticate and get access token.

**Request Body:**
```json
{
  "email": "admin@pizza.com",
  "password": "Password123"
}
```

**Response (200):**
```json
{
  "id": "cld123...",
  "name": "Pizza Palace",
  "email": "admin@pizza.com",
  "phone": "+1234567890",
  "plan": "PRO",
  "whatsappActive": true,
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

---

### Get Profile
`GET /auth/profile`

Get authenticated restaurant profile.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "id": "cld123...",
  "name": "Pizza Palace",
  "email": "admin@pizza.com",
  "phone": "+1234567890",
  "address": "123 Main St",
  "plan": "PRO",
  "logo": "https://...",
  "whatsappActive": true,
  "createdAt": "2024-01-15T10:30:00Z"
}
```

---

### Update Profile
`PUT /auth/profile`

Update restaurant profile information.

**Request Body:**
```json
{
  "name": "Pizza Palace",
  "phone": "+1234567890",
  "address": "456 Oak Ave",
  "logo": "https://..."
}
```

**Response (200):** Updated profile object

---

### Change Password
`POST /auth/change-password`

Change password after authentication.

**Request Body:**
```json
{
  "currentPassword": "OldPassword123",
  "newPassword": "NewPassword123"
}
```

**Response (200):**
```json
{
  "message": "Password updated successfully"
}
```

---

## Menu Management

### Get Categories
`GET /menu/categories`

Retrieve all menu categories.

**Response (200):**
```json
[
  {
    "id": "cat123...",
    "restaurantId": "rest123...",
    "name": "Pizzas",
    "description": "Our delicious pizzas",
    "order": 1,
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

---

### Create Category
`POST /menu/categories`

Create a new menu category.

**Request Body:**
```json
{
  "name": "Pizzas",
  "description": "Our delicious pizzas"
}
```

**Response (201):** Created category object

---

### Update Category
`PUT /menu/categories/:id`

Update category details.

**Request Body:**
```json
{
  "name": "Premium Pizzas",
  "description": "High-end pizza selection"
}
```

**Response (200):** Updated category object

---

### Delete Category
`DELETE /menu/categories/:id`

Delete a menu category (also deletes all items in it).

**Response (200):**
```json
{
  "message": "Category deleted"
}
```

---

### Get Menu Items
`GET /menu/items`

Retrieve menu items with optional filtering.

**Query Parameters:**
- `categoryId` (optional) - Filter by category

**Response (200):**
```json
[
  {
    "id": "item123...",
    "restaurantId": "rest123...",
    "categoryId": "cat123...",
    "name": "Margherita Pizza",
    "description": "Classic pizza with tomato, mozzarella, and basil",
    "price": 12.99,
    "image": "https://...",
    "available": true,
    "createdAt": "2024-01-15T10:30:00Z",
    "category": {
      "id": "cat123...",
      "name": "Pizzas"
    }
  }
]
```

---

### Get Full Menu
`GET /menu/full`

Retrieve complete menu organized by categories.

**Response (200):**
```json
[
  {
    "id": "cat123...",
    "name": "Pizzas",
    "menuItems": [
      {
        "id": "item123...",
        "name": "Margherita Pizza",
        "price": 12.99,
        "available": true
      }
    ]
  }
]
```

---

### Create Menu Item
`POST /menu/items`

Create a new menu item.

**Request Body:**
```json
{
  "categoryId": "cat123...",
  "name": "Margherita Pizza",
  "description": "Classic pizza with tomato, mozzarella, and basil",
  "price": 12.99,
  "image": "https://..."
}
```

**Response (201):** Created item object

---

### Update Menu Item
`PUT /menu/items/:id`

Update item details.

**Request Body:**
```json
{
  "name": "Premium Margherita",
  "price": 14.99,
  "available": true
}
```

**Response (200):** Updated item object

---

### Delete Menu Item
`DELETE /menu/items/:id`

Delete a menu item.

**Response (200):**
```json
{
  "message": "Menu item deleted"
}
```

---

### Toggle Item Availability
`PATCH /menu/items/:id/toggle`

Toggle whether an item is available for ordering.

**Response (200):**
```json
{
  "available": false,
  ...
}
```

---

## Orders

### Create Order
`POST /orders`

Create a new order (usually from WhatsApp).

**Request Body:**
```json
{
  "customerPhone": "+1234567890",
  "customerName": "John Doe",
  "items": [
    {
      "menuItemId": "item123...",
      "quantity": 2
    }
  ],
  "notes": "No onions please"
}
```

**Response (201):**
```json
{
  "id": "order123...",
  "restaurantId": "rest123...",
  "customerId": "cust123...",
  "customerPhone": "+1234567890",
  "status": "PENDING",
  "totalPrice": 25.98,
  "notes": "No onions please",
  "createdAt": "2024-01-15T10:30:00Z",
  "orderItems": [
    {
      "id": "oi123...",
      "menuItemId": "item123...",
      "quantity": 2,
      "price": 12.99,
      "menuItem": {
        "id": "item123...",
        "name": "Margherita Pizza"
      }
    }
  ],
  "customer": {
    "id": "cust123...",
    "name": "John Doe",
    "phone": "+1234567890"
  }
}
```

---

### Get Orders
`GET /orders`

Retrieve orders with filtering and pagination.

**Query Parameters:**
- `status` (optional) - Filter by status: PENDING, CONFIRMED, PREPARING, READY, DELIVERED, CANCELLED
- `limit` (optional, default: 50) - Number of orders to return
- `offset` (optional, default: 0) - Offset for pagination

**Response (200):** Array of order objects

---

### Get Order by ID
`GET /orders/:id`

Retrieve a specific order.

**Response (200):** Order object with items and customer

---

### Update Order Status
`PATCH /orders/:id/status`

Update the status of an order.

**Request Body:**
```json
{
  "status": "PREPARING"
}
```

**Valid Statuses:**
- PENDING
- CONFIRMED
- PREPARING
- READY
- DELIVERED
- CANCELLED

**Response (200):** Updated order object

---

### Get Order Stats
`GET /orders/stats`

Get order statistics.

**Query Parameters:**
- `days` (optional, default: 7) - Number of days to analyze

**Response (200):**
```json
{
  "totalOrders": 45,
  "totalRevenue": 1250.50,
  "averageOrderValue": 27.79
}
```

---

## Customers

### Get Customers
`GET /customers`

Retrieve customer list.

**Query Parameters:**
- `limit` (optional, default: 100)
- `offset` (optional, default: 0)

**Response (200):** Array of customer objects

---

### Get Top Customers
`GET /customers/top`

Get most valuable customers.

**Query Parameters:**
- `limit` (optional, default: 10)

**Response (200):**
```json
[
  {
    "id": "cust123...",
    "phone": "+1234567890",
    "name": "John Doe",
    "totalOrders": 15,
    "lastOrderAt": "2024-01-20T15:30:00Z"
  }
]
```

---

### Get Customer by ID
`GET /customers/:id`

Get detailed customer profile.

**Response (200):**
```json
{
  "id": "cust123...",
  "phone": "+1234567890",
  "name": "John Doe",
  "totalOrders": 15,
  "lastOrderAt": "2024-01-20T15:30:00Z",
  "orders": [
    {
      "id": "order123...",
      "totalPrice": 25.98,
      "status": "DELIVERED",
      "createdAt": "2024-01-20T15:30:00Z"
    }
  ]
}
```

---

### Update Customer
`PUT /customers/:id`

Update customer information.

**Request Body:**
```json
{
  "name": "John Smith"
}
```

**Response (200):** Updated customer object

---

## Analytics

### Get Dashboard Stats
`GET /analytics/dashboard`

Get dashboard overview statistics.

**Response (200):**
```json
{
  "today": {
    "revenue": 250.50,
    "orders": 8
  },
  "sevenDays": {
    "revenue": 1850.75,
    "orders": 62
  },
  "totalCustomers": 145,
  "recentOrders": [
    {
      "id": "order123...",
      "customer": {"name": "John Doe"},
      "totalPrice": 25.98,
      "status": "READY",
      "orderItems": [...]
    }
  ]
}
```

---

### Get Daily Analytics
`GET /analytics/daily`

Get daily sales data for charts.

**Query Parameters:**
- `days` (optional, default: 30)

**Response (200):**
```json
[
  {
    "id": "analytics123...",
    "date": "2024-01-15T00:00:00Z",
    "totalOrders": 8,
    "totalRevenue": 250.50
  }
]
```

---

### Get Top Selling Items
`GET /analytics/top-items`

Get best-selling menu items.

**Query Parameters:**
- `limit` (optional, default: 10)

**Response (200):**
```json
[
  {
    "menuItemId": "item123...",
    "name": "Margherita Pizza",
    "quantity": 45
  }
]
```

---

### Get Revenue Stats
`GET /analytics/revenue`

Get revenue statistics.

**Query Parameters:**
- `days` (optional, default: 30)

**Response (200):**
```json
{
  "totalRevenue": 7850.25,
  "totalOrders": 285,
  "averageRevenue": 254.20,
  "totalDays": 30
}
```

---

## WhatsApp

### Get QR Code
`GET /whatsapp/qrcode`

Get WhatsApp ordering QR code.

**Response (200):**
```json
{
  "qrCode": "data:image/png;base64,iVBORw0KGgoDCCG..."
}
```

---

### Get WhatsApp Link
`GET /whatsapp/link`

Get WhatsApp conversation link.

**Response (200):**
```json
{
  "link": "https://wa.me/1234567890?text=Hi%20Pizza%20Palace"
}
```

---

### Activate WhatsApp
`POST /whatsapp/activate`

Activate WhatsApp integration.

**Request Body:**
```json
{
  "phoneId": "your-phone-id"
}
```

**Response (200):**
```json
{
  "message": "WhatsApp activated",
  "restaurant": {
    "whatsappActive": true,
    "whatsappPhoneId": "your-phone-id"
  }
}
```

---

### Webhook (Incoming Messages)
`POST /whatsapp/webhook`

Webhook endpoint for receiving WhatsApp messages.

**Verification (GET)**:
Responds to WhatsApp's webhook verification challenge.

**Message Handling (POST):**
Processes incoming customer messages and auto-creates orders or sends menu.

---

## Error Responses

### 400 - Bad Request
```json
{
  "message": "Invalid email format"
}
```

### 401 - Unauthorized
```json
{
  "message": "Invalid credentials"
}
```

### 404 - Not Found
```json
{
  "message": "Order not found"
}
```

### 500 - Server Error
```json
{
  "message": "Internal server error"
}
```

---

## Rate Limiting (Production)

Consider implementing rate limiting for production:
- 100 requests per minute per IP
- 1000 requests per hour per user

---

## Testing with cURL

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Pizza Place",
    "email": "admin@pizza.com",
    "password": "Password123",
    "phone": "+1234567890",
    "address": "123 Main St"
  }'

# Login
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@pizza.com",
    "password": "Password123"
  }' | jq -r '.token')

# Get categories using token
curl http://localhost:3000/api/menu/categories \
  -H "Authorization: Bearer $TOKEN"
```

---

## Webhook Setup

To receive WhatsApp messages:

1. Get your phone number ID from WhatsApp Business Account
2. Configure verification token in `.env`
3. Set webhook URL in WhatsApp settings:
   ```
   https://yourdomain.com/api/whatsapp/webhook
   ```

---

For more information, visit the [main README](./README.md).
