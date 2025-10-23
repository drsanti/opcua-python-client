# QNetLinksOpcClient API Reference

Complete reference for the QNetLinksOpcClient class and all its methods.

## 📋 Class Overview

```python
class QNetLinksOpcClient:
    """OPC UA Client using opcua library"""
    
    def __init__(self, endpoint_url: str = "opc.tcp://127.0.0.1:9999/QNetLinks/opc-ua/server"):
        """Initialize the OPC-UA client"""
    
    def start(self, callback: Optional[Callable] = None) -> 'QNetLinksOpcClient':
        """Start the OPC UA client"""
    
    def subscribe(self, node_id: str, callback: Callable) -> None:
        """Subscribe to a node for data changes"""
    
    def write(self, node_id: str, value: int) -> None:
        """Write a single integer value to a node"""
    
    def write_int_array(self, node_id: str, values: List[int]) -> None:
        """Write an array of integers to a node"""
    
    def disconnect(self):
        """Disconnect from the OPC UA server"""
```

## 🔧 Constructor

### `__init__(endpoint_url: str)`

Creates a new QNetLinksOpcClient instance.

**Parameters:**
- `endpoint_url` (str): OPC-UA server endpoint URL
  - Default: `"opc.tcp://127.0.0.1:9999/QNetLinks/opc-ua/server"`
  - Format: `opc.tcp://host:port/path`

**Example:**
```python
# Default endpoint
client = QNetLinksOpcClient()

# Custom endpoint
client = QNetLinksOpcClient("opc.tcp://192.168.1.100:9999")

# Custom endpoint with path
client = QNetLinksOpcClient("opc.tcp://localhost:9999/custom/path")
```

**Returns:** `QNetLinksOpcClient` instance

## 🚀 Connection Methods

### `start(callback: Optional[Callable] = None) -> QNetLinksOpcClient`

Establishes connection to the OPC-UA server.

**Parameters:**
- `callback` (Optional[Callable]): Function to call when connection is established
  - Signature: `callback(client_instance)`
  - Optional: Can be None

**Example:**
```python
# Basic connection
client.start()

# Connection with callback
def on_connected(client_instance):
    print("Connected!")
    # Do something when connected

client.start(on_connected)
```

**Returns:** `QNetLinksOpcClient` (self) for method chaining

**Raises:**
- `Exception`: If connection fails

**Example:**
```python
try:
    client.start()
    print("✅ Connected successfully")
except Exception as e:
    print(f"❌ Connection failed: {e}")
```

## 📡 Subscription Methods

### `subscribe(node_id: str, callback: Callable) -> None`

Subscribe to data changes on a specific node.

**Parameters:**
- `node_id` (str): OPC-UA node identifier
  - Format: `ns=1;s=NodeName`
  - Examples: `"ns=1;s=Qds.DateTime"`, `"ns=1;s=Qdv.BooleanVector"`
- `callback` (Callable): Function to call when data changes
  - Signature: `callback(node, value, data)`
  - `node`: OPC-UA node object
  - `value`: New value from the node
  - `data`: Additional data information

**Example:**
```python
def on_datetime_change(node, value, data):
    print(f"DateTime changed: {value}")

def on_array_change(node, value, data):
    print(f"Array changed: {value}")
    print(f"Array length: {len(value)}")

# Subscribe to DateTime
client.subscribe("ns=1;s=Qds.DateTime", on_datetime_change)

# Subscribe to BooleanVector
client.subscribe("ns=1;s=Qdv.BooleanVector", on_array_change)
```

**Raises:**
- `Exception`: If subscription fails

**Example:**
```python
try:
    client.subscribe("ns=1;s=Qds.DateTime", on_datetime_change)
    print("✅ Subscription created")
except Exception as e:
    print(f"❌ Subscription failed: {e}")
```

## ✍️ Write Methods

### `write(node_id: str, value: int) -> None`

Write a single integer value to a node.

**Parameters:**
- `node_id` (str): OPC-UA node identifier
- `value` (int): Integer value to write

**Example:**
```python
# Write boolean value
client.write("ns=1;s=Qds.Boolean", 1)  # True
client.write("ns=1;s=Qds.Boolean", 0)  # False

# Write integer value
client.write("ns=1;s=Qds.Int16", 42)
```

**Raises:**
- `Exception`: If write operation fails

**Example:**
```python
try:
    client.write("ns=1;s=Qds.Int16", 42)
    print("✅ Value written successfully")
except Exception as e:
    print(f"❌ Write failed: {e}")
```

### `write_int_array(node_id: str, values: List[int]) -> None`

Write an array of integers to a node.

**Parameters:**
- `node_id` (str): OPC-UA node identifier
- `values` (List[int]): List of integer values to write

**Example:**
```python
# Write integer array
integer_array = [10, 20, 30, 40, 50]
client.write_int_array("ns=1;s=Qdv.IntegerVector", integer_array)

# Write boolean array (as integers)
boolean_array = [1, 0, 1, 0, 1]  # True, False, True, False, True
client.write_int_array("ns=1;s=Qdv.BooleanVector", boolean_array)
```

**Raises:**
- `Exception`: If write operation fails

**Example:**
```python
try:
    values = [1, 2, 3, 4, 5]
    client.write_int_array("ns=1;s=Qdv.IntegerVector", values)
    print("✅ Array written successfully")
except Exception as e:
    print(f"❌ Array write failed: {e}")
```

## 🔌 Disconnection Methods

### `disconnect() -> None`

Disconnect from the OPC-UA server.

**Example:**
```python
# Disconnect from server
client.disconnect()
print("Disconnected from server")
```

**Note:** Always call `disconnect()` when done to clean up resources.

## 📊 Properties

### `endpoint_url: str`

The OPC-UA server endpoint URL.

**Example:**
```python
print(f"Connected to: {client.endpoint_url}")
```

### `client: Optional[Client]`

The underlying OPC-UA client instance.

**Example:**
```python
if client.client:
    print("Client is connected")
else:
    print("Client is not connected")
```

### `subscriptions: dict`

Dictionary of active subscriptions.

**Example:**
```python
print(f"Active subscriptions: {len(client.subscriptions)}")
```

## 🔧 Advanced Usage

### Method Chaining

```python
# Chain methods for fluent API
client = QNetLinksOpcClient() \
    .start() \
    .subscribe("ns=1;s=Qds.DateTime", on_datetime_change) \
    .subscribe("ns=1;s=Qdv.BooleanVector", on_array_change)
```

### Error Handling

```python
def safe_operation(client, operation, *args, **kwargs):
    """Safely perform an operation with error handling"""
    try:
        return operation(*args, **kwargs)
    except Exception as e:
        print(f"Operation failed: {e}")
        return None

# Usage
safe_operation(client, client.write, "ns=1;s=Qds.Int16", 42)
safe_operation(client, client.subscribe, "ns=1;s=Qds.DateTime", on_datetime_change)
```

### Connection State Management

```python
def is_connected(client):
    """Check if client is connected"""
    return client.client is not None

def ensure_connected(client):
    """Ensure client is connected"""
    if not is_connected(client):
        client.start()
        return True
    return False

# Usage
if ensure_connected(client):
    print("Client is connected")
else:
    print("Failed to connect")
```

## 🐛 Common Issues

### Connection Issues

**Problem**: `Connection failed`
```python
# Error: Could not connect to OPC UA server
```

**Solutions:**
1. Check server is running
2. Verify endpoint URL
3. Check network connectivity
4. Verify firewall settings

### Subscription Issues

**Problem**: `Subscription failed`
```python
# Error: Subscription failed
```

**Solutions:**
1. Check node ID format
2. Verify node exists
3. Check permissions
4. Ensure client is connected

### Write Issues

**Problem**: `Write failed`
```python
# Error: Write failed
```

**Solutions:**
1. Check node is writable
2. Verify data type
3. Check permissions
4. Validate data format

## ✅ Best Practices

### 1. Always Handle Errors

```python
try:
    client.start()
    # Do your work
except Exception as e:
    print(f"Error: {e}")
finally:
    client.disconnect()
```

### 2. Check Connection State

```python
if client.client:
    # Safe to perform operations
    pass
else:
    print("Not connected!")
```

### 3. Use Appropriate Data Types

```python
# Good - correct data types
client.write("ns=1;s=Qds.Int16", 42)  # Integer
client.write_int_array("ns=1;s=Qdv.IntegerVector", [1, 2, 3, 4, 5])  # Integer array

# Avoid - wrong data types
client.write("ns=1;s=Qds.Int16", "42")  # String instead of integer
```

### 4. Clean Up Resources

```python
def cleanup_client(client):
    """Clean up client resources"""
    try:
        # Remove all subscriptions
        for handle in client.subscriptions:
            client.subscriptions[handle]['subscription'].delete()
        
        # Disconnect
        client.disconnect()
        print("✅ Client cleaned up")
        
    except Exception as e:
        print(f"❌ Cleanup error: {e}")
```

## 📚 Related Documentation

- **[Node IDs](node-ids.md)** - All available node identifiers
- **[Data Types](data-types.md)** - Data type reference
- **[Tutorials](../02-tutorials/README.md)** - Hands-on learning guides
- **[Examples](../05-examples/README.md)** - Complete working examples

---

**Need more details?** Check the [Node IDs](node-ids.md) and [Data Types](data-types.md) references for complete information!
