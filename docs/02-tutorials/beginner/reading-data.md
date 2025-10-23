# Reading Data

Learn how to read values from OPC-UA nodes and understand different data types.

## 🎯 Learning Objectives

- Understand how to read data from OPC-UA nodes
- Learn about different data types available
- Handle read errors gracefully
- Understand node identification

## 📋 Prerequisites

- Basic understanding of OPC-UA connections
- Server running and accessible
- Python environment set up

## 📊 Understanding Data Reading

### What is Data Reading?

Data reading is the process of retrieving current values from OPC-UA nodes. Each node contains:
- **Value**: The actual data (timestamp, number, string, etc.)
- **Quality**: Data quality indicator
- **Timestamp**: When the value was last updated
- **Source Timestamp**: When the value was created

### Available Data Types

| Data Type | Node ID | Description | Example Value |
|-----------|---------|-------------|---------------|
| **DateTime** | `ns=1;s=Qds.DateTime` | Current timestamp | `2025-01-23 15:26:44.938000` |
| **BooleanVector** | `ns=1;s=Qdv.BooleanVector` | Array of 5 booleans | `[True, False, True, False, True]` |
| **IntegerVector** | `ns=1;s=Qdv.IntegerVector` | Array of 5 integers | `[42, 15, 78, 23, 91]` |
| **FloatVector** | `ns=1;s=Qdv.FloatVector` | Array of 5 floats | `[0.403, 0.703, 0.942, 0.604, 0.399]` |

## 🚀 Step-by-Step Tutorial

### Step 1: Connect to Server

```python
from run_client_opcua import QNetLinksOpcClient, QdsNodeId

# Create and connect client
client = QNetLinksOpcClient()
client.start()
```

### Step 2: Read a Single Value

```python
# Read DateTime value
node = client.client.get_node(QdsNodeId.QdsDateTime)
value = node.get_value()
print(f"Current DateTime: {value}")
```

### Step 3: Read Array Values

```python
# Read BooleanVector
boolean_node = client.client.get_node("ns=1;s=Qdv.BooleanVector")
boolean_array = boolean_node.get_value()
print(f"Boolean Array: {boolean_array}")

# Read IntegerVector
integer_node = client.client.get_node("ns=1;s=Qdv.IntegerVector")
integer_array = integer_node.get_value()
print(f"Integer Array: {integer_array}")

# Read FloatVector
float_node = client.client.get_node("ns=1;s=Qdv.FloatVector")
float_array = float_node.get_value()
print(f"Float Array: {float_array}")
```

### Step 4: Handle Read Errors

```python
try:
    node = client.client.get_node("ns=1;s=Qds.DateTime")
    value = node.get_value()
    print(f"DateTime: {value}")
except Exception as e:
    print(f"Error reading DateTime: {e}")
```

## 💡 Complete Example

```python
#!/usr/bin/env python3
"""
Tutorial: Reading Data from OPC-UA Server
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient, QdsNodeId

def read_single_value(client, node_id, name):
    """Read a single value from a node"""
    try:
        node = client.client.get_node(node_id)
        value = node.get_value()
        print(f"✅ {name}: {value}")
        return value
    except Exception as e:
        print(f"❌ Error reading {name}: {e}")
        return None

def read_array_value(client, node_id, name):
    """Read an array value from a node"""
    try:
        node = client.client.get_node(node_id)
        array = node.get_value()
        print(f"✅ {name}: {array}")
        print(f"   📊 Array length: {len(array)}")
        print(f"   📊 Array type: {type(array[0]) if array else 'Empty'}")
        return array
    except Exception as e:
        print(f"❌ Error reading {name}: {e}")
        return None

def main():
    print("=== Reading Data Tutorial ===")
    print("Learning how to read values from OPC-UA nodes")
    print()
    
    # Create and connect client
    client = QNetLinksOpcClient()
    
    try:
        print("1. Connecting to server...")
        client.start()
        print("   ✅ Connected successfully!")
        
        print("\n2. Reading single values...")
        # Read DateTime
        read_single_value(client, QdsNodeId.QdsDateTime, "DateTime")
        
        print("\n3. Reading array values...")
        # Read BooleanVector
        read_array_value(client, "ns=1;s=Qdv.BooleanVector", "BooleanVector")
        
        # Read IntegerVector
        read_array_value(client, "ns=1;s=Qdv.IntegerVector", "IntegerVector")
        
        # Read FloatVector
        read_array_value(client, "ns=1;s=Qdv.FloatVector", "FloatVector")
        
        print("\n4. Data reading complete!")
        print("   🎯 You can now read any available data from the server")
        
    except Exception as e:
        print(f"❌ Error: {e}")
        
    finally:
        client.disconnect()
        print("✅ Disconnected from server")

if __name__ == "__main__":
    main()
```

## 🔧 Advanced Reading Techniques

### Reading Multiple Values

```python
def read_all_values(client):
    """Read all available values"""
    values = {}
    
    # Define all available nodes
    nodes = {
        "DateTime": QdsNodeId.QdsDateTime,
        "BooleanVector": "ns=1;s=Qdv.BooleanVector",
        "IntegerVector": "ns=1;s=Qdv.IntegerVector",
        "FloatVector": "ns=1;s=Qdv.FloatVector"
    }
    
    for name, node_id in nodes.items():
        try:
            node = client.client.get_node(node_id)
            value = node.get_value()
            values[name] = value
            print(f"✅ {name}: {value}")
        except Exception as e:
            print(f"❌ {name}: Error - {e}")
            values[name] = None
    
    return values
```

### Reading with Error Handling

```python
def safe_read(client, node_id, default_value=None):
    """Safely read a value with error handling"""
    try:
        node = client.client.get_node(node_id)
        return node.get_value()
    except Exception as e:
        print(f"Warning: Could not read {node_id}: {e}")
        return default_value

# Usage
datetime_value = safe_read(client, QdsNodeId.QdsDateTime, "Unknown")
```

### Reading Node Information

```python
def read_node_info(client, node_id):
    """Read detailed node information"""
    try:
        node = client.client.get_node(node_id)
        
        # Get basic info
        value = node.get_value()
        data_type = node.get_data_type()
        browse_name = node.get_browse_name()
        
        print(f"Node: {browse_name}")
        print(f"Value: {value}")
        print(f"Data Type: {data_type}")
        
        return {
            'value': value,
            'data_type': data_type,
            'browse_name': browse_name
        }
    except Exception as e:
        print(f"Error reading node info: {e}")
        return None
```

## 🐛 Common Issues and Solutions

### Node Not Found

**Problem**: `Node not found`
```python
# Error: Node not found
```

**Solutions:**
1. **Check node ID format**: Should be `ns=1;s=NodeName`
2. **Verify server is running**: Ensure container is active
3. **Wait for server initialization**: May take 10-30 seconds

### Permission Denied

**Problem**: `Permission denied`
```python
# Error: Permission denied for node
```

**Solutions:**
1. **Check if node exists**: Some nodes may not be available
2. **Verify server configuration**: Ensure proper permissions
3. **Try different nodes**: Some nodes may be read-only

### Data Type Mismatch

**Problem**: Unexpected data type
```python
# Error: Data type mismatch
```

**Solutions:**
1. **Check expected data type**: Arrays vs single values
2. **Handle different types**: Use type checking
3. **Convert data types**: Use appropriate conversions

## ✅ Best Practices

### 1. Always Handle Errors

```python
try:
    value = node.get_value()
    # Process value
except Exception as e:
    print(f"Read error: {e}")
    # Handle error appropriately
```

### 2. Check Data Types

```python
value = node.get_value()
if isinstance(value, list):
    print(f"Array with {len(value)} elements")
elif isinstance(value, (int, float)):
    print(f"Number: {value}")
else:
    print(f"Other type: {type(value)}")
```

### 3. Use Meaningful Variable Names

```python
# Good
current_time = client.client.get_node(QdsNodeId.QdsDateTime).get_value()
boolean_states = client.client.get_node("ns=1;s=Qdv.BooleanVector").get_value()

# Avoid
v1 = client.client.get_node(QdsNodeId.QdsDateTime).get_value()
v2 = client.client.get_node("ns=1;s=Qdv.BooleanVector").get_value()
```

### 4. Cache Node References

```python
# Good - cache node references
datetime_node = client.client.get_node(QdsNodeId.QdsDateTime)
for i in range(10):
    value = datetime_node.get_value()  # Reuse node reference
    print(f"Time {i}: {value}")

# Avoid - create new node reference each time
for i in range(10):
    value = client.client.get_node(QdsNodeId.QdsDateTime).get_value()  # Inefficient
    print(f"Time {i}: {value}")
```

## 🎯 What You've Learned

- ✅ How to read single values from nodes
- ✅ How to read array values from nodes
- ✅ How to handle read errors gracefully
- ✅ How to work with different data types
- ✅ Best practices for data reading

## 🚀 Next Steps

Now that you can read data:

1. **[Writing Data](writing-data.md)** - Learn to write values to nodes
2. **[Subscriptions](subscriptions.md)** - Learn to monitor real-time changes
3. **[Working with Arrays](../intermediate/working-with-arrays.md)** - Advanced array handling

## 📚 Related Topics

- **[API Reference](../../03-api-reference/client-api.md)** - Detailed client API
- **[Node IDs](../../03-api-reference/node-ids.md)** - All available node IDs
- **[Data Types](../../03-api-reference/data-types.md)** - Data type reference

---

**Data reading successful?** Great! Move on to [Writing Data](writing-data.md) to learn how to write values to the server!
