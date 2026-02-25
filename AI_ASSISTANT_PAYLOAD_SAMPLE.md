# SQL Query AI Assistant - Payload Sample

This document provides a comprehensive sample payload for sending database context and SQL query to the AI assistant in Metabase's SQLQueryEditor.

## Complete Payload Structure

```json
{
  "databaseContext": {
    "databaseId": 1,
    "databaseName": "Sample Database",
    "engine": "postgres",
    "tables": [
      {
        "id": 101,
        "name": "users",
        "displayName": "Users",
        "description": "Contains user profile information",
        "fields": [
          {
            "id": 1001,
            "name": "id",
            "displayName": "ID",
            "databaseType": "BIGINT",
            "baseType": "type/BigInteger",
            "semanticType": "type/PK",
            "description": "Unique user identifier",
            "active": true,
            "visibilityType": "normal"
          },
          {
            "id": 1002,
            "name": "email",
            "displayName": "Email",
            "databaseType": "VARCHAR(255)",
            "baseType": "type/Text",
            "semanticType": "type/Email",
            "description": "User email address",
            "active": true,
            "visibilityType": "normal"
          },
          {
            "id": 1003,
            "name": "first_name",
            "displayName": "First Name",
            "databaseType": "VARCHAR(100)",
            "baseType": "type/Text",
            "semanticType": "type/Name",
            "description": "User first name",
            "active": true,
            "visibilityType": "normal"
          },
          {
            "id": 1004,
            "name": "last_name",
            "displayName": "Last Name",
            "databaseType": "VARCHAR(100)",
            "baseType": "type/Text",
            "semanticType": "type/Name",
            "description": "User last name",
            "active": true,
            "visibilityType": "normal"
          },
          {
            "id": 1005,
            "name": "created_at",
            "displayName": "Created At",
            "databaseType": "TIMESTAMP",
            "baseType": "type/DateTime",
            "semanticType": "type/CreationTime",
            "description": "Account creation timestamp",
            "active": true,
            "visibilityType": "normal"
          },
          {
            "id": 1006,
            "name": "status",
            "displayName": "Status",
            "databaseType": "VARCHAR(50)",
            "baseType": "type/Text",
            "semanticType": null,
            "description": "User status (active/inactive/pending)",
            "active": true,
            "visibilityType": "normal"
          }
        ]
      },
      {
        "id": 102,
        "name": "orders",
        "displayName": "Orders",
        "description": "Customer orders and transactions",
        "fields": [
          {
            "id": 2001,
            "name": "id",
            "displayName": "ID",
            "databaseType": "BIGINT",
            "baseType": "type/BigInteger",
            "semanticType": "type/PK",
            "description": "Unique order identifier",
            "active": true,
            "visibilityType": "normal"
          },
          {
            "id": 2002,
            "name": "user_id",
            "displayName": "User ID",
            "databaseType": "BIGINT",
            "baseType": "type/BigInteger",
            "semanticType": "type/FK",
            "description": "Foreign key to users table",
            "active": true,
            "visibilityType": "normal",
            "fkTargetFieldId": 1001,
            "fkTargetTable": "users"
          },
          {
            "id": 2003,
            "name": "order_date",
            "displayName": "Order Date",
            "databaseType": "TIMESTAMP",
            "baseType": "type/DateTime",
            "semanticType": "type/DateTime",
            "description": "When the order was placed",
            "active": true,
            "visibilityType": "normal"
          },
          {
            "id": 2004,
            "name": "total_amount",
            "displayName": "Total Amount",
            "databaseType": "DECIMAL(10,2)",
            "baseType": "type/Decimal",
            "semanticType": "type/Currency",
            "description": "Total order amount",
            "active": true,
            "visibilityType": "normal"
          },
          {
            "id": 2005,
            "name": "status",
            "displayName": "Status",
            "databaseType": "VARCHAR(50)",
            "baseType": "type/Text",
            "semanticType": null,
            "description": "Order status (pending/completed/cancelled)",
            "active": true,
            "visibilityType": "normal"
          },
          {
            "id": 2006,
            "name": "items_count",
            "displayName": "Items Count",
            "databaseType": "INTEGER",
            "baseType": "type/Integer",
            "semanticType": "type/Quantity",
            "description": "Number of items in order",
            "active": true,
            "visibilityType": "normal"
          }
        ]
      },
      {
        "id": 103,
        "name": "products",
        "displayName": "Products",
        "description": "Product catalog",
        "fields": [
          {
            "id": 3001,
            "name": "id",
            "displayName": "ID",
            "databaseType": "BIGINT",
            "baseType": "type/BigInteger",
            "semanticType": "type/PK",
            "description": "Unique product identifier",
            "active": true,
            "visibilityType": "normal"
          },
          {
            "id": 3002,
            "name": "name",
            "displayName": "Name",
            "databaseType": "VARCHAR(255)",
            "baseType": "type/Text",
            "semanticType": "type/Name",
            "description": "Product name",
            "active": true,
            "visibilityType": "normal"
          },
          {
            "id": 3003,
            "name": "category",
            "displayName": "Category",
            "databaseType": "VARCHAR(100)",
            "baseType": "type/Text",
            "semanticType": null,
            "description": "Product category",
            "active": true,
            "visibilityType": "normal"
          },
          {
            "id": 3004,
            "name": "price",
            "displayName": "Price",
            "databaseType": "DECIMAL(10,2)",
            "baseType": "type/Decimal",
            "semanticType": "type/Currency",
            "description": "Product price",
            "active": true,
            "visibilityType": "normal"
          },
          {
            "id": 3005,
            "name": "stock_quantity",
            "displayName": "Stock Quantity",
            "databaseType": "INTEGER",
            "baseType": "type/Integer",
            "semanticType": "type/Quantity",
            "description": "Available stock",
            "active": true,
            "visibilityType": "normal"
          }
        ]
      }
    ]
  },
  "query": {
    "userQuestion": "Show me the total revenue by month for the last year",
    "currentSQL": "SELECT * FROM orders",
    "selectedDatabaseId": 1,
    "selectedModel": "Data-Analyst"
  },
  "metadata": {
    "timestamp": "2025-01-27T10:30:00Z",
    "userId": 1,
    "sessionId": "session-abc123",
    "context": "native-query-editor"
  }
}
```

## Minimal Payload (Lightweight Version)

If you want a simpler version without all field details:

```json
{
  "databaseContext": {
    "databaseId": 1,
    "databaseName": "Sample Database",
    "engine": "postgres",
    "tables": [
      {
        "name": "users",
        "displayName": "Users",
        "description": "User profile information",
        "fields": [
          {
            "name": "id",
            "displayName": "ID",
            "baseType": "type/BigInteger",
            "semanticType": "type/PK"
          },
          {
            "name": "email",
            "displayName": "Email",
            "baseType": "type/Text",
            "semanticType": "type/Email"
          },
          {
            "name": "created_at",
            "displayName": "Created At",
            "baseType": "type/DateTime",
            "semanticType": "type/CreationTime"
          }
        ]
      },
      {
        "name": "orders",
        "displayName": "Orders",
        "description": "Customer orders",
        "fields": [
          {
            "name": "id",
            "displayName": "ID",
            "baseType": "type/BigInteger",
            "semanticType": "type/PK"
          },
          {
            "name": "user_id",
            "displayName": "User ID",
            "baseType": "type/BigInteger",
            "semanticType": "type/FK"
          },
          {
            "name": "order_date",
            "displayName": "Order Date",
            "baseType": "type/DateTime"
          },
          {
            "name": "total_amount",
            "displayName": "Total Amount",
            "baseType": "type/Decimal",
            "semanticType": "type/Currency"
          }
        ]
      }
    ]
  },
  "query": {
    "userQuestion": "Show revenue by month",
    "currentSQL": "SELECT * FROM orders",
    "selectedDatabaseId": 1,
    "selectedModel": "Data-Analyst"
  }
}
```

## Field Type Mapping Reference

### Base Types

- `type/BigInteger` - Large integers
- `type/Integer` - Standard integers
- `type/Decimal` - Decimal/numeric values
- `type/Float` - Floating point numbers
- `type/Text` - Text/string fields
- `type/DateTime` - Date and time fields
- `type/Date` - Date only fields
- `type/Time` - Time only fields
- `type/Boolean` - Boolean/logical fields

### Semantic Types

- `type/PK` - Primary Key
- `type/FK` - Foreign Key
- `type/Email` - Email field
- `type/URL` - URL field
- `type/Currency` - Currency/money field
- `type/Quantity` - Quantity/count field
- `type/Name` - Name field
- `type/Category` - Category/classification field
- `type/CreationTime` - When record was created
- `type/UpdatedTime` - When record was last updated

## Implementation Example

Here's how to prepare this payload in the SQLQueryEditor:

```typescript
// In SQLQueryEditor or AIPanel component
const prepareDatabasePayload = (
  database: Database,
  currentQuery: string,
  selectedModel: string,
) => {
  const payload = {
    databaseContext: {
      databaseId: database.id,
      databaseName: database.name,
      engine: database.engine,
      tables: database.tables.map((table) => ({
        id: table.id,
        name: table.name,
        displayName: table.display_name,
        description: table.description,
        fields: table.fields.map((field) => ({
          id: field.id,
          name: field.name,
          displayName: field.display_name,
          databaseType: field.database_type,
          baseType: field.base_type,
          semanticType: field.semantic_type,
          description: field.description,
          active: field.active,
          visibilityType: field.visibility_type,
          fkTargetFieldId: field.fk_target_field_id,
          fkTargetTable: field.target?.table?.name,
        })),
      })),
    },
    query: {
      userQuestion: userInput, // From chat input
      currentSQL: currentQuery, // Current SQL in editor
      selectedDatabaseId: database.id,
      selectedModel: selectedModel,
    },
    metadata: {
      timestamp: new Date().toISOString(),
      userId: currentUser?.id,
      sessionId: sessionId,
      context: "native-query-editor",
    },
  };

  return payload;
};
```

## How to Use with AI Assistant API

When sending to your AI assistant backend:

```typescript
const sendToAIAssistant = async (payload: AIChatPayload) => {
  const response = await fetch("/api/ai/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${authToken}`,
    },
    body: JSON.stringify({
      ...payload,
      model: payload.query.selectedModel,
      systemPrompt: `You are a SQL expert. Given the database schema, generate SQL queries that accurately answer the user's question.

      Database: ${payload.databaseContext.databaseName} (${payload.databaseContext.engine})

      Available Tables and Fields:
      ${generateSchemaDescription(payload.databaseContext.tables)}`,
    }),
  });

  return response.json();
};

const generateSchemaDescription = (tables: Table[]) => {
  return tables
    .map(
      (table) =>
        `${table.name} (${table.displayName}): ${table.description}
     Fields: ${table.fields
       .map(
         (f) =>
           `${f.name} (${f.baseType}, ${f.semanticType || "no semantic type"})`,
       )
       .join(", ")}`,
    )
    .join("\n\n");
};
```

## Integration Points

### 1. **In SQLChatPanel Component**

```typescript
// Before sending user question
const handleSendMessage = async () => {
  const payload = prepareDatabasePayload(
    currentDatabase,
    currentSQL,
    selectedModel,
  );

  // Send with user message
  const response = await sendToAIAssistant({
    ...payload,
    userMessage: inputValue,
  });

  // Insert generated SQL
  onInsertSQL(response.generatedSQL);
};
```

### 2. **In NativeQueryEditor**

```typescript
// When AI panel is opened
const onToggleAIPanel = () => {
  if (!isShowingAIPanel && database) {
    const databaseContext = prepareDatabaseContext(database);
    // Pass to AI Panel component
    setAIPanelContext(databaseContext);
  }
};
```

## Database Support

The payload structure works with multiple database engines:

- **PostgreSQL** - Full support
- **MySQL** - Full support
- **BigQuery** - Full support
- **Snowflake** - Full support
- **Redshift** - Full support
- **Oracle** - Full support
- **SQLite** - Full support
- **Presto/Trino** - Full support

## Security Considerations

When sending database context to AI assistants:

1. **Sanitize sensitive fields** - Mark sensitive fields as `visibility_type: "hidden"`
2. **Filter by permissions** - Only include tables/fields the user has access to
3. **Limit schema scope** - Consider limiting to first 100 tables for large databases
4. **Use HTTPS** - Always use encrypted connections
5. **Token-based auth** - Use bearer tokens for API authentication
6. **Log requests** - Log all AI assistant calls for audit trails

## Error Handling

```typescript
try {
  const payload = prepareDatabasePayload(database, query, model);
  const response = await sendToAIAssistant(payload);

  if (!response.success) {
    // Handle AI assistant errors
    console.error("AI Assistant Error:", response.error);
    showNotification("Failed to generate SQL: " + response.error);
  }
} catch (error) {
  console.error("Payload preparation error:", error);
  showNotification("Failed to prepare database context");
}
```

---

**For AI Developer**: This payload provides complete database schema context with field-level metadata, allowing the AI model to understand relationships, data types, and business meanings of all available tables and columns for accurate SQL generation.
