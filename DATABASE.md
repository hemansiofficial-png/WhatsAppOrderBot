# OrderBot - Database Schema Documentation

## Overview

OrderBot uses PostgreSQL with Prisma ORM. The database is designed for a multi-tenant SaaS platform where each restaurant has isolated data.

---

## 📊 Entity Relationship Diagram (ERD)

```
┌─────────────┐
│ Restaurants │ (1)
└──────┬──────┘
       │
       ├─────(1:N)─────────────┬─────────────┬──────────────┐
       │                       │             │              │
  ┌────▼──────────┐    ┌──────▼─────┐  ┌──▼──────────┐  ┌─▼───────────┐
  │ MenuCategories│    │ Orders    │  │ Customers  │  │ DailyAnalytic│
  └────┬──────────┘    └──────┬─────┘  └────────────┘  └───────────────┘
       │                      │
   (1:N)│                      │ (1:N)
       │                      │
  ┌────▼──────────┐    ┌──────▼─────┐
  │  MenuItems   │    │ OrderItems │
  └──────────────┘    └─────┬──────┘
       │                    │ (N:1)
       │ (N:1)              │
       └────────────────────┘
```

---

## 🗄️ Table Details

### Restaurants

Represents each restaurant in the SaaS platform.

**Table Name**: `restaurants`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, cuid() | Unique restaurant ID |
| name | String | NOT NULL | Restaurant name |
| email | String | NOT NULL, UNIQUE | Restaurant email |
| passwordHash | String | NOT NULL | BCrypt hashed password |
| phone | String | NOT NULL | Restaurant phone number |
| address | String | NOT NULL | Physical address |
| plan | Enum | DEFAULT STARTER | Plan type (STARTER, PRO, ENTERPRISE) |
| logo | String | OPTIONAL | Restaurant logo URL |
| whatsappPhoneId | String | OPTIONAL | WhatsApp business phone ID |
| whatsappActive | Boolean | DEFAULT false | Is WhatsApp integration active |
| createdAt | DateTime | DEFAULT now() | Account creation timestamp |
| updatedAt | DateTime | auto | Last update timestamp |

**Relationships**:
- Has many MenuCategories
- Has many MenuItems
- Has many Orders
- Has many Customers
- Has many DailyAnalytics

---

### MenuCategories

Organizes menu items into categories (e.g., Pizzas, Drinks, Desserts).

**Table Name**: `menu_categories`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, cuid() | Unique category ID |
| restaurantId | String | FK, NOT NULL | Reference to restaurant |
| name | String | NOT NULL | Category name (e.g., "Pizzas") |
| description | String | OPTIONAL | Category description |
| order | Int | DEFAULT 0 | Display order in menu |
| createdAt | DateTime | DEFAULT now() | Creation timestamp |
| updatedAt | DateTime | auto | Last update timestamp |

**Unique Constraint**: (restaurantId, name) - Can't have duplicate category names per restaurant

**Relationships**:
- Belongs to Restaurant
- Has many MenuItems

---

### MenuItems

Individual menu items (dishes/products).

**Table Name**: `menu_items`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, cuid() | Unique item ID |
| restaurantId | String | FK, NOT NULL | Reference to restaurant |
| categoryId | String | FK, NOT NULL | Reference to category |
| name | String | NOT NULL | Item name |
| description | String | NOT NULL | Item description |
| price | Float | NOT NULL | Item price in USD |
| image | String | OPTIONAL | Item image URL |
| available | Boolean | DEFAULT true | Is item available to order |
| createdAt | DateTime | DEFAULT now() | Creation timestamp |
| updatedAt | DateTime | auto | Last update timestamp |

**Indexes**:
- restaurantId: For fast restaurant queries
- categoryId: For fast category queries

**Relationships**:
- Belongs to Restaurant
- Belongs to MenuCategory
- Has many OrderItems

---

### Customers

Customers who have placed orders.

**Table Name**: `customers`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, cuid() | Unique customer ID |
| restaurantId | String | FK, NOT NULL | Reference to restaurant |
| phone | String | NOT NULL | Customer phone number |
| name | String | OPTIONAL | Customer name |
| totalOrders | Int | DEFAULT 0 | Total orders placed |
| lastOrderAt | DateTime | OPTIONAL | Timestamp of last order |
| createdAt | DateTime | DEFAULT now() | When customer was added |
| updatedAt | DateTime | auto | Last update timestamp |

**Unique Constraint**: (restaurantId, phone) - Unique phone per restaurant

**Index**:
- restaurantId: For fast restaurant queries

**Relationships**:
- Belongs to Restaurant
- Has many Orders

**Use Case**: Track customer preferences, offer loyalty rewards, send promotions

---

### Orders

Individual orders placed by customers.

**Table Name**: `orders`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, cuid() | Unique order ID |
| restaurantId | String | FK, NOT NULL | Reference to restaurant |
| customerId | String | FK, OPTIONAL | Reference to customer |
| customerPhone | String | NOT NULL | Phone number (including non-registered customers) |
| status | Enum | DEFAULT PENDING | Order status |
| totalPrice | Float | NOT NULL | Total order amount in USD |
| notes | String | OPTIONAL | Special instructions (no onions, etc.) |
| createdAt | DateTime | DEFAULT now() | Order placement time |
| updatedAt | DateTime | auto | Last status update |

**Status Values**:
- PENDING: Just received
- CONFIRMED: Restaurant confirmed
- PREPARING: Being prepared
- READY: Ready for pickup/delivery
- DELIVERED: Completed
- CANCELLED: Order cancelled

**Indexes**:
- restaurantId: For fast filtering by restaurant
- customerId: For fast customer order history
- status: For filtering by status
- createdAt: For chronological sorting

**Relationships**:
- Belongs to Restaurant
- Belongs to Customer (nullable)
- Has many OrderItems

---

### OrderItems

Individual items within an order.

**Table Name**: `order_items`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, cuid() | Unique line item ID |
| orderId | String | FK, NOT NULL | Reference to order |
| menuItemId | String | FK, NOT NULL | Reference to menu item |
| quantity | Int | NOT NULL | Quantity ordered |
| price | Float | NOT NULL | Price at time of order (historical) |
| createdAt | DateTime | DEFAULT now() | When item was added |

**Indexes**:
- orderId: For fast order details lookup
- menuItemId: For analytics queries

**Relationships**:
- Belongs to Order (cascade delete)
- Belongs to MenuItem

**Note**: `price` is stored to preserve what the customer paid at order time, even if menu price changes later.

---

### DailyAnalytics

Pre-aggregated daily sales data for analytics.

**Table Name**: `daily_analytics`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, cuid() | Unique analytics record ID |
| restaurantId | String | FK, NOT NULL | Reference to restaurant |
| date | DateTime | NOT NULL | Date of analytics (UTC, 00:00:00) |
| totalOrders | Int | DEFAULT 0 | Total orders that day |
| totalRevenue | Float | DEFAULT 0 | Total revenue in USD |
| createdAt | DateTime | DEFAULT now() | Record creation time |
| updatedAt | DateTime | auto | Last update time |

**Unique Constraint**: (restaurantId, date) - One record per restaurant per day

**Index**:
- restaurantId: For fast restaurant queries

**Relationships**:
- Belongs to Restaurant

**Purpose**: 
- Fast analytics queries for charts
- No need to scan entire orders table
- Calculated after each order placement

---

## 🔑 Key Design Decisions

### 1. Multi-Tenancy
- **restaurantId** on every table
- Each restaurant can only access their own data
- No data leakage between restaurants

### 2. Order Item Prices
- Prices stored in **OrderItems** table
- Preserves historical pricing
- Menu price changes don't affect past orders

### 3. Customer Auto-Creation
- **Customers** table auto-populates from orders
- **customerId** is nullable (can be NULL for first-time customers)
- Tracks customer history and preferences

### 4. Daily Analytics
- Pre-aggregated for performance
- Updated after each order
- Enables fast chart rendering

### 5. Soft vs Hard Deletes
- Hard deletes used (simple for MVP)
- Consider soft deletes in production for audit trails

---

## 📈 Query Examples

### Get Restaurant's Menu with Categories
```sql
SELECT mc.*, COUNT(mi.id) as item_count
FROM menu_categories mc
LEFT JOIN menu_items mi ON mc.id = mi.category_id
WHERE mc.restaurant_id = 'rest_123'
GROUP BY mc.id
ORDER BY mc.order ASC;
```

### Get Order with Items
```sql
SELECT o.*, json_agg(
  json_build_object(
    'name', mi.name,
    'quantity', oi.quantity,
    'price', oi.price
  )
) as items
FROM orders o
LEFT JOIN order_items oi ON o.id = oi.order_id
LEFT JOIN menu_items mi ON oi.menu_item_id = mi.id
WHERE o.id = 'order_123'
GROUP BY o.id;
```

### Top Selling Items
```sql
SELECT mi.name, COUNT(*) as quantity, SUM(oi.quantity * oi.price) as total_revenue
FROM order_items oi
JOIN menu_items mi ON oi.menu_item_id = mi.id
JOIN orders o ON oi.order_id = o.id
WHERE o.restaurant_id = 'rest_123'
  AND o.created_at >= NOW() - INTERVAL '30 days'
GROUP BY mi.id, mi.name
ORDER BY quantity DESC
LIMIT 10;
```

### Daily Revenue Trend
```sql
SELECT date, total_revenue, total_orders
FROM daily_analytics
WHERE restaurant_id = 'rest_123'
  AND date >= NOW()::date - INTERVAL '30 days'
ORDER BY date ASC;
```

### Customer Lifetime Value
```sql
SELECT c.*, COUNT(o.id) as total_orders, SUM(o.total_price) as lifetime_value
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
WHERE c.restaurant_id = 'rest_123'
GROUP BY c.id
ORDER BY lifetime_value DESC;
```

---

## 🔐 Security Considerations

### Row-Level Security (Not Implemented Yet)
Consider PostgreSQL RLS for production:
```sql
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY restaurants_isolation ON orders
  USING (restaurant_id = current_user_id);
```

### Data Encryption
- Passwords: BCrypt (already implemented)
- Future: Encrypt sensitive fields at rest

### Access Control
- Validate restaurant_id in every query
- JWT tokens contain restaurant_id
- Backend middleware enforces isolation

---

## 📊 Performance Optimization

### Indexes Strategy
```
Orders:
- restaurant_id: Filter by restaurant
- customer_id: Customer history
- status: Filter by status
- created_at: Chronological queries

MenuItems:
- restaurant_id: Get menu
- category_id: Category menu

Customers:
- restaurant_id: Restaurant customers
```

### Query Optimization Tips
1. Always filter by `restaurant_id` first
2. Use `created_at` for date range queries
3. Pre-aggregate in `DailyAnalytics` table
4. Use indexes for sorting

---

## 🔄 Data Flow

### Creating an Order
```
1. Parse incoming WhatsApp message
2. Check/create customer record
3. Create order with PENDING status
4. Create order_items for each menu_item
5. Update customer.totalOrders
6. Create/update daily_analytics
7. Send confirmation to customer
```

### Database Transactions
Currently using Prisma's atomic operations. For critical operations, wrap in transactions:

```javascript
const result = await prisma.$transaction(async (tx) => {
  // Create order
  const order = await tx.order.create({...});
  // Update customer
  await tx.customer.update({...});
  // Update analytics
  await tx.dailyAnalytic.upsert({...});
  return order;
});
```

---

## 📝 Schema Versioning

Current schema version: **1.0** (Initial)

### Migration History
1. **migrate_001**: Initial schema with all tables
2. **migrate_002**: Add WhatsApp fields (future)
3. **migrate_003**: Add soft deletes (future)

---

## 🚀 Scaling Considerations

### For High Volume
1. **Partition orders table** by restaurantId
2. **Archive old orders** to separate table
3. **Replicate DailyAnalytics** to separate analytics DB
4. **Add caching layer** (Redis) for menu queries

### Database Optimization
- Add materialized views for analytics
- Implement read replicas
- Use connection pooling (PgBouncer)
- Archive orders older than 1 year

---

## 📋 Database Checklist

- [x] Schema designed
- [x] Relationships defined
- [x] Indexes created
- [x] Constraints added
- [x] Multi-tenancy implemented
- [x] Migration scripts ready
- [x] Seed data added
- [ ] Row-level security (future)
- [ ] Encryption (future)
- [ ] Audit logging (future)

---

## 🔗 Related Documents

- **README.md** - Project overview
- **INSTALLATION.md** - Setup guide
- **API.md** - API documentation
- **prisma/schema.prisma** - Actual Prisma schema file

---

For questions about the database design, refer to the Prisma schema file at `backend/prisma/schema.prisma`.

Last Updated: January 2024
