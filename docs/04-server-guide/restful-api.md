# RESTful API Reference

Complete reference for the QNetLinks server RESTful API.

## 🌐 API Overview

The QNetLinks server provides a RESTful API on port 9990 for web-based access to OPC-UA data.

**Base URL**: `http://localhost:9990`  
**Content-Type**: `application/json`  
**Authentication**: None (development mode)

## 📊 Available Endpoints

### Server Status

**GET** `/api/status`

Get server status and information.

**Response**:
```json
{
  "status": "running",
  "server": "QNetLinks OPC-UA Server",
  "version": "1.0.0",
  "uptime": "2h 30m 15s",
  "connections": 5,
  "nodes": 6
}
```

### Read Node Value

**GET** `/api/read/{nodeId}`

Read a value from a specific node.

**Parameters**:
- `nodeId` (string): OPC-UA node identifier

**Example**:
```bash
curl http://localhost:9990/api/read/ns=1;s=Qds.DateTime
```

**Response**:
```json
{
  "nodeId": "ns=1;s=Qds.DateTime",
  "value": "2025-01-23 15:26:44.938000",
  "dataType": "DateTime",
  "timestamp": "2025-01-23T15:26:44.938Z"
}
```

### Write Node Value

**POST** `/api/write`

Write a value to a specific node.

**Request Body**:
```json
{
  "nodeId": "ns=1;s=Qds.Boolean",
  "value": true
}
```

**Example**:
```bash
curl -X POST http://localhost:9990/api/write \
  -H "Content-Type: application/json" \
  -d '{"nodeId": "ns=1;s=Qds.Boolean", "value": true}'
```

**Response**:
```json
{
  "success": true,
  "nodeId": "ns=1;s=Qds.Boolean",
  "value": true,
  "timestamp": "2025-01-23T15:26:44.938Z"
}
```

### Read Multiple Nodes

**POST** `/api/read-multiple`

Read values from multiple nodes.

**Request Body**:
```json
{
  "nodeIds": [
    "ns=1;s=Qds.DateTime",
    "ns=1;s=Qds.Boolean",
    "ns=1;s=Qdv.BooleanVector"
  ]
}
```

**Example**:
```bash
curl -X POST http://localhost:9990/api/read-multiple \
  -H "Content-Type: application/json" \
  -d '{"nodeIds": ["ns=1;s=Qds.DateTime", "ns=1;s=Qds.Boolean"]}'
```

**Response**:
```json
{
  "success": true,
  "values": [
    {
      "nodeId": "ns=1;s=Qds.DateTime",
      "value": "2025-01-23 15:26:44.938000",
      "dataType": "DateTime"
    },
    {
      "nodeId": "ns=1;s=Qds.Boolean",
      "value": true,
      "dataType": "Boolean"
    }
  ],
  "timestamp": "2025-01-23T15:26:44.938Z"
}
```

### Write Multiple Nodes

**POST** `/api/write-multiple`

Write values to multiple nodes.

**Request Body**:
```json
{
  "writes": [
    {
      "nodeId": "ns=1;s=Qds.Boolean",
      "value": true
    },
    {
      "nodeId": "ns=1;s=Qds.Int16",
      "value": 42
    }
  ]
}
```

**Example**:
```bash
curl -X POST http://localhost:9990/api/write-multiple \
  -H "Content-Type: application/json" \
  -d '{"writes": [{"nodeId": "ns=1;s=Qds.Boolean", "value": true}]}'
```

**Response**:
```json
{
  "success": true,
  "results": [
    {
      "nodeId": "ns=1;s=Qds.Boolean",
      "success": true,
      "value": true
    }
  ],
  "timestamp": "2025-01-23T15:26:44.938Z"
}
```

## 🔧 Data Types

### Supported Data Types

| Data Type | Description | Example |
|-----------|-------------|---------|
| **DateTime** | Timestamp | `"2025-01-23 15:26:44.938000"` |
| **Boolean** | True/False | `true`, `false` |
| **Int16** | 16-bit integer | `42`, `-100` |
| **Boolean[]** | Boolean array | `[true, false, true]` |
| **Int16[]** | Integer array | `[1, 2, 3, 4, 5]` |
| **Float[]** | Float array | `[1.1, 2.2, 3.3, 4.4, 5.5]` |

### Array Data Types

**BooleanVector**:
```json
{
  "nodeId": "ns=1;s=Qdv.BooleanVector",
  "value": [true, false, true, false, true],
  "dataType": "Boolean[]"
}
```

**IntegerVector**:
```json
{
  "nodeId": "ns=1;s=Qdv.IntegerVector",
  "value": [42, 15, 78, 23, 91],
  "dataType": "Int16[]"
}
```

**FloatVector**:
```json
{
  "nodeId": "ns=1;s=Qdv.FloatVector",
  "value": [0.403, 0.703, 0.942, 0.604, 0.399],
  "dataType": "Float[]"
}
```

## 🐛 Error Handling

### Error Responses

**400 Bad Request**:
```json
{
  "error": "Bad Request",
  "message": "Invalid node ID format",
  "code": 400
}
```

**404 Not Found**:
```json
{
  "error": "Not Found",
  "message": "Node not found",
  "code": 404
}
```

**500 Internal Server Error**:
```json
{
  "error": "Internal Server Error",
  "message": "Server error occurred",
  "code": 500
}
```

### Common Error Codes

| Code | Description | Solution |
|------|-------------|----------|
| 400 | Bad Request | Check request format |
| 404 | Not Found | Verify node ID |
| 500 | Server Error | Check server logs |

## 🔧 Usage Examples

### Python Client

```python
import requests
import json

# Server base URL
base_url = "http://localhost:9990"

# Read DateTime
response = requests.get(f"{base_url}/api/read/ns=1;s=Qds.DateTime")
data = response.json()
print(f"DateTime: {data['value']}")

# Write Boolean
payload = {
    "nodeId": "ns=1;s=Qds.Boolean",
    "value": True
}
response = requests.post(f"{base_url}/api/write", json=payload)
result = response.json()
print(f"Write result: {result['success']}")

# Read multiple nodes
payload = {
    "nodeIds": [
        "ns=1;s=Qds.DateTime",
        "ns=1;s=Qds.Boolean",
        "ns=1;s=Qdv.BooleanVector"
    ]
}
response = requests.post(f"{base_url}/api/read-multiple", json=payload)
data = response.json()
for value in data['values']:
    print(f"{value['nodeId']}: {value['value']}")
```

### JavaScript Client

```javascript
// Server base URL
const baseUrl = "http://localhost:9990";

// Read DateTime
fetch(`${baseUrl}/api/read/ns=1;s=Qds.DateTime`)
  .then(response => response.json())
  .then(data => console.log(`DateTime: ${data.value}`));

// Write Boolean
const payload = {
  nodeId: "ns=1;s=Qds.Boolean",
  value: true
};
fetch(`${baseUrl}/api/write`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(payload)
})
.then(response => response.json())
.then(result => console.log(`Write result: ${result.success}`));
```

### cURL Examples

```bash
# Read DateTime
curl http://localhost:9990/api/read/ns=1;s=Qds.DateTime

# Write Boolean
curl -X POST http://localhost:9990/api/write \
  -H "Content-Type: application/json" \
  -d '{"nodeId": "ns=1;s=Qds.Boolean", "value": true}'

# Read multiple nodes
curl -X POST http://localhost:9990/api/read-multiple \
  -H "Content-Type: application/json" \
  -d '{"nodeIds": ["ns=1;s=Qds.DateTime", "ns=1;s=Qds.Boolean"]}'

# Write multiple nodes
curl -X POST http://localhost:9990/api/write-multiple \
  -H "Content-Type: application/json" \
  -d '{"writes": [{"nodeId": "ns=1;s=Qds.Boolean", "value": true}]}'
```

## 🔧 Advanced Usage

### Custom Headers

```python
import requests

# Custom headers
headers = {
    'Content-Type': 'application/json',
    'User-Agent': 'MyApp/1.0',
    'X-API-Key': 'your-api-key'
}

# Make request with custom headers
response = requests.get(
    "http://localhost:9990/api/status",
    headers=headers
)
```

### Error Handling

```python
import requests

def safe_api_call(url, method='GET', data=None):
    """Safely make API call with error handling"""
    try:
        if method == 'GET':
            response = requests.get(url)
        elif method == 'POST':
            response = requests.post(url, json=data)
        
        response.raise_for_status()
        return response.json()
        
    except requests.exceptions.RequestException as e:
        print(f"API call failed: {e}")
        return None

# Usage
result = safe_api_call("http://localhost:9990/api/status")
if result:
    print(f"Server status: {result['status']}")
```

### Batch Operations

```python
import requests

def batch_read(client, node_ids):
    """Read multiple nodes in batch"""
    payload = {"nodeIds": node_ids}
    response = client.post("/api/read-multiple", json=payload)
    return response.json()

def batch_write(client, writes):
    """Write multiple nodes in batch"""
    payload = {"writes": writes}
    response = client.post("/api/write-multiple", json=payload)
    return response.json()

# Usage
node_ids = [
    "ns=1;s=Qds.DateTime",
    "ns=1;s=Qds.Boolean",
    "ns=1;s=Qdv.BooleanVector"
]

results = batch_read(client, node_ids)
print(f"Read {len(results['values'])} nodes")
```

## 📚 Related Documentation

- **[Server Architecture](architecture.md)** - Server architecture details
- **[Docker Setup](docker-setup.md)** - Deployment guide
- **[Data Model](data-model.md)** - Data structure guide
- **[Tutorials](../02-tutorials/README.md)** - Hands-on guides

---

**Need more details?** Check the [Server Architecture](architecture.md) guide for technical details!
