# Node IDs Reference

Complete reference for all available OPC-UA node identifiers in the QNetLinks server.

## 📋 Node ID Format

All node IDs follow the OPC-UA standard format:
```
ns=1;s=NodeName
```

Where:
- `ns=1`: Namespace index 1 (custom namespace)
- `s=`: String identifier
- `NodeName`: The actual node name

## 🕒 DateTime Nodes

### `ns=1;s=Qds.DateTime`

**Data Type:** DateTime  
**Description:** Current timestamp with high precision  
**Access:** Read/Write  
**Update Rate:** 1 second  

**Example:**
```python
# Read DateTime
node = client.client.get_node("ns=1;s=Qds.DateTime")
value = node.get_value()
print(f"Current time: {value}")

# Subscribe to DateTime changes
def on_datetime_change(node, value, data):
    print(f"Time changed: {value}")

client.subscribe("ns=1;s=Qds.DateTime", on_datetime_change)
```

**Sample Output:**
```
Current time: 2025-01-23 15:26:44.938000
```

## 🔘 Boolean Nodes

### `ns=1;s=Qds.Boolean`

**Data Type:** Boolean  
**Description:** Single boolean value  
**Access:** Read/Write  
**Update Rate:** 500ms  

**Example:**
```python
# Read boolean value
node = client.client.get_node("ns=1;s=Qds.Boolean")
value = node.get_value()
print(f"Boolean value: {value}")

# Write boolean value
node.write_value(True)
node.write_value(False)
```

### `ns=1;s=Qdv.BooleanVector`

**Data Type:** Boolean[] (Array of 5 booleans)  
**Description:** Array of boolean values  
**Access:** Read/Write  
**Update Rate:** 500ms  
**Array Size:** 5 elements  

**Example:**
```python
# Read BooleanVector
node = client.client.get_node("ns=1;s=Qdv.BooleanVector")
array = node.get_value()
print(f"Boolean array: {array}")
print(f"Array length: {len(array)}")

# Write BooleanVector
boolean_array = [True, False, True, False, True]
node.write_value(boolean_array)
```

**Sample Output:**
```
Boolean array: [True, False, True, False, True]
Array length: 5
```

## 🔢 Integer Nodes

### `ns=1;s=Qds.Int16`

**Data Type:** Int16  
**Description:** 16-bit signed integer  
**Access:** Read/Write  
**Update Rate:** 500ms  
**Range:** -32,768 to 32,767  

**Example:**
```python
# Read Int16 value
node = client.client.get_node("ns=1;s=Qds.Int16")
value = node.get_value()
print(f"Int16 value: {value}")

# Write Int16 value
node.write_value(42)
```

### `ns=1;s=Qdv.IntegerVector`

**Data Type:** Int16[] (Array of 5 integers)  
**Description:** Array of 16-bit integers  
**Access:** Read/Write  
**Update Rate:** 500ms  
**Array Size:** 5 elements  

**Example:**
```python
# Read IntegerVector
node = client.client.get_node("ns=1;s=Qdv.IntegerVector")
array = node.get_value()
print(f"Integer array: {array}")
print(f"Sum: {sum(array)}")
print(f"Average: {sum(array) / len(array)}")

# Write IntegerVector
integer_array = [10, 20, 30, 40, 50]
node.write_value(integer_array)
```

**Sample Output:**
```
Integer array: [42, 15, 78, 23, 91]
Sum: 249
Average: 49.8
```

## 🔢 Float Nodes

### `ns=1;s=Qdv.FloatVector`

**Data Type:** Float[] (Array of 5 floats)  
**Description:** Array of float values  
**Access:** Read/Write  
**Update Rate:** 500ms  
**Array Size:** 5 elements  

**Example:**
```python
# Read FloatVector
node = client.client.get_node("ns=1;s=Qdv.FloatVector")
array = node.get_value()
print(f"Float array: {array}")
print(f"Sum: {sum(array):.2f}")
print(f"Average: {sum(array) / len(array):.2f}")

# Write FloatVector
float_array = [1.1, 2.2, 3.3, 4.4, 5.5]
node.write_value(float_array)
```

**Sample Output:**
```
Float array: [0.403, 0.703, 0.942, 0.604, 0.399]
Sum: 3.05
Average: 0.61
```

## 📊 Node Categories

### Scalar Nodes (Qds.*)

Single value nodes under the `Qds` namespace:

| Node ID | Data Type | Description | Access |
|---------|-----------|-------------|--------|
| `ns=1;s=Qds.DateTime` | DateTime | Current timestamp | Read/Write |
| `ns=1;s=Qds.Boolean` | Boolean | Single boolean | Read/Write |
| `ns=1;s=Qds.Int16` | Int16 | 16-bit integer | Read/Write |

### Vector Nodes (Qdv.*)

Array nodes under the `Qdv` namespace:

| Node ID | Data Type | Description | Access |
|---------|-----------|-------------|--------|
| `ns=1;s=Qdv.BooleanVector` | Boolean[] | Boolean array (5 elements) | Read/Write |
| `ns=1;s=Qdv.IntegerVector` | Int16[] | Integer array (5 elements) | Read/Write |
| `ns=1;s=Qdv.FloatVector` | Float[] | Float array (5 elements) | Read/Write |

## 🔧 Working with Node IDs

### Reading Multiple Nodes

```python
def read_all_nodes(client):
    """Read all available nodes"""
    nodes = {
        "DateTime": "ns=1;s=Qds.DateTime",
        "Boolean": "ns=1;s=Qds.Boolean",
        "Int16": "ns=1;s=Qds.Int16",
        "BooleanVector": "ns=1;s=Qdv.BooleanVector",
        "IntegerVector": "ns=1;s=Qdv.IntegerVector",
        "FloatVector": "ns=1;s=Qdv.FloatVector"
    }
    
    results = {}
    for name, node_id in nodes.items():
        try:
            node = client.client.get_node(node_id)
            value = node.get_value()
            results[name] = value
            print(f"✅ {name}: {value}")
        except Exception as e:
            print(f"❌ {name}: Error - {e}")
            results[name] = None
    
    return results
```

### Writing to Multiple Nodes

```python
def write_all_nodes(client, values):
    """Write values to multiple nodes"""
    nodes = {
        "Boolean": "ns=1;s=Qds.Boolean",
        "Int16": "ns=1;s=Qds.Int16",
        "BooleanVector": "ns=1;s=Qdv.BooleanVector",
        "IntegerVector": "ns=1;s=Qdv.IntegerVector",
        "FloatVector": "ns=1;s=Qdv.FloatVector"
    }
    
    results = {}
    for name, node_id in nodes.items():
        if name in values:
            try:
                node = client.client.get_node(node_id)
                node.write_value(values[name])
                results[name] = True
                print(f"✅ {name}: Written successfully")
            except Exception as e:
                results[name] = False
                print(f"❌ {name}: Write failed - {e}")
    
    return results
```

### Subscribing to Multiple Nodes

```python
def subscribe_to_all_nodes(client):
    """Subscribe to all available nodes"""
    nodes = {
        "DateTime": "ns=1;s=Qds.DateTime",
        "Boolean": "ns=1;s=Qds.Boolean",
        "Int16": "ns=1;s=Qds.Int16",
        "BooleanVector": "ns=1;s=Qdv.BooleanVector",
        "IntegerVector": "ns=1;s=Qdv.IntegerVector",
        "FloatVector": "ns=1;s=Qdv.FloatVector"
    }
    
    def create_callback(name):
        def callback(node, value, data):
            print(f"📊 {name} changed: {value}")
        return callback
    
    for name, node_id in nodes.items():
        try:
            callback = create_callback(name)
            client.subscribe(node_id, callback)
            print(f"✅ Subscribed to {name}")
        except Exception as e:
            print(f"❌ Failed to subscribe to {name}: {e}")
```

## 🐛 Common Node ID Issues

### Invalid Node ID Format

**Problem**: `Node not found`
```python
# Error: Node not found
```

**Solutions:**
1. **Check format**: Ensure `ns=1;s=NodeName` format
2. **Verify namespace**: Use `ns=1` (not `ns=0`)
3. **Check spelling**: Ensure exact node name

### Node Not Available

**Problem**: `Node not available`
```python
# Error: Node not available
```

**Solutions:**
1. **Wait for server**: Server may need time to initialize
2. **Check server status**: Ensure server is running
3. **Verify node exists**: Some nodes may not be available

### Permission Denied

**Problem**: `Permission denied`
```python
# Error: Permission denied for node
```

**Solutions:**
1. **Check access rights**: Some nodes may be read-only
2. **Verify permissions**: Ensure proper access rights
3. **Check server configuration**: Verify server settings

## ✅ Best Practices

### 1. Use Constants for Node IDs

```python
class NodeIDs:
    """Constants for all node IDs"""
    DATETIME = "ns=1;s=Qds.DateTime"
    BOOLEAN = "ns=1;s=Qds.Boolean"
    INT16 = "ns=1;s=Qds.Int16"
    BOOLEAN_VECTOR = "ns=1;s=Qdv.BooleanVector"
    INTEGER_VECTOR = "ns=1;s=Qdv.IntegerVector"
    FLOAT_VECTOR = "ns=1;s=Qdv.FloatVector"

# Usage
node = client.client.get_node(NodeIDs.DATETIME)
```

### 2. Validate Node IDs

```python
def validate_node_id(node_id):
    """Validate node ID format"""
    if not node_id.startswith("ns=1;s="):
        raise ValueError(f"Invalid node ID format: {node_id}")
    return True

# Usage
try:
    validate_node_id("ns=1;s=Qds.DateTime")
    print("✅ Valid node ID")
except ValueError as e:
    print(f"❌ {e}")
```

### 3. Handle Node Errors Gracefully

```python
def safe_node_operation(client, node_id, operation, *args, **kwargs):
    """Safely perform node operation"""
    try:
        node = client.client.get_node(node_id)
        return operation(node, *args, **kwargs)
    except Exception as e:
        print(f"Node operation failed for {node_id}: {e}")
        return None

# Usage
value = safe_node_operation(client, "ns=1;s=Qds.DateTime", lambda n: n.get_value())
```

### 4. Use Meaningful Variable Names

```python
# Good - descriptive names
datetime_node = client.client.get_node("ns=1;s=Qds.DateTime")
boolean_array_node = client.client.get_node("ns=1;s=Qdv.BooleanVector")

# Avoid - generic names
node1 = client.client.get_node("ns=1;s=Qds.DateTime")
node2 = client.client.get_node("ns=1;s=Qdv.BooleanVector")
```

## 📚 Related Documentation

- **[Client API](client-api.md)** - Complete client API reference
- **[Data Types](data-types.md)** - Data type reference
- **[Tutorials](../02-tutorials/README.md)** - Hands-on learning guides
- **[Examples](../05-examples/README.md)** - Complete working examples

---

**Need more details?** Check the [Client API](client-api.md) for complete method documentation!
