# Writing Data

Learn how to write values to OPC-UA nodes and understand write operations.

## 🎯 Learning Objectives

- Understand how to write data to OPC-UA nodes
- Learn about write permissions and constraints
- Handle write errors gracefully
- Understand data validation

## 📋 Prerequisites

- Basic understanding of reading data
- Server running and accessible
- Understanding of data types

## ✍️ Understanding Data Writing

### What is Data Writing?

Data writing is the process of sending new values to OPC-UA nodes. This allows you to:
- Update server values
- Control server behavior
- Modify simulation parameters
- Send commands to the server

### Write Permissions

Not all nodes are writable. The server determines:
- **Read-Only Nodes**: Can only be read (e.g., system information)
- **Read-Write Nodes**: Can be read and written (e.g., simulation controls)
- **Write-Only Nodes**: Can only be written (rare)

### Available Writable Nodes

| Node ID | Data Type | Description | Example Values |
|---------|-----------|-------------|----------------|
| `ns=1;s=Qds.Boolean` | Boolean | Single boolean value | `True`, `False` |
| `ns=1;s=Qds.Int16` | Int16 | 16-bit integer | `42`, `-100`, `0` |
| `ns=1;s=Qdv.BooleanVector` | Boolean[] | Array of booleans | `[True, False, True]` |
| `ns=1;s=Qdv.IntegerVector` | Int16[] | Array of integers | `[1, 2, 3, 4, 5]` |
| `ns=1;s=Qdv.FloatVector` | Float[] | Array of floats | `[1.1, 2.2, 3.3]` |

## 🚀 Step-by-Step Tutorial

### Step 1: Connect to Server

```python
from run_client_opcua import QNetLinksOpcClient, QdsNodeId

# Create and connect client
client = QNetLinksOpcClient()
client.start()
```

### Step 2: Write a Single Value

```python
# Write a boolean value
node = client.client.get_node("ns=1;s=Qds.Boolean")
node.write_value(True)
print("✅ Boolean value written successfully")

# Write an integer value
node = client.client.get_node("ns=1;s=Qds.Int16")
node.write_value(42)
print("✅ Integer value written successfully")
```

### Step 3: Write Array Values

```python
# Write boolean array
boolean_array = [True, False, True, False, True]
node = client.client.get_node("ns=1;s=Qdv.BooleanVector")
node.write_value(boolean_array)
print(f"✅ Boolean array written: {boolean_array}")

# Write integer array
integer_array = [10, 20, 30, 40, 50]
node = client.client.get_node("ns=1;s=Qdv.IntegerVector")
node.write_value(integer_array)
print(f"✅ Integer array written: {integer_array}")

# Write float array
float_array = [1.1, 2.2, 3.3, 4.4, 5.5]
node = client.client.get_node("ns=1;s=Qdv.FloatVector")
node.write_value(float_array)
print(f"✅ Float array written: {float_array}")
```

### Step 4: Handle Write Errors

```python
try:
    node = client.client.get_node("ns=1;s=Qds.Boolean")
    node.write_value(True)
    print("✅ Write successful")
except Exception as e:
    print(f"❌ Write failed: {e}")
```

## 💡 Complete Example

```python
#!/usr/bin/env python3
"""
Tutorial: Writing Data to OPC-UA Server
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient, QdsNodeId

def write_single_value(client, node_id, value, name):
    """Write a single value to a node"""
    try:
        node = client.client.get_node(node_id)
        node.write_value(value)
        print(f"✅ {name}: {value} written successfully")
        return True
    except Exception as e:
        print(f"❌ Error writing {name}: {e}")
        return False

def write_array_value(client, node_id, array, name):
    """Write an array value to a node"""
    try:
        node = client.client.get_node(node_id)
        node.write_value(array)
        print(f"✅ {name}: {array} written successfully")
        print(f"   📊 Array length: {len(array)}")
        return True
    except Exception as e:
        print(f"❌ Error writing {name}: {e}")
        return False

def main():
    print("=== Writing Data Tutorial ===")
    print("Learning how to write values to OPC-UA nodes")
    print()
    
    # Create and connect client
    client = QNetLinksOpcClient()
    
    try:
        print("1. Connecting to server...")
        client.start()
        print("   ✅ Connected successfully!")
        
        print("\n2. Writing single values...")
        # Write boolean
        write_single_value(client, "ns=1;s=Qds.Boolean", True, "Boolean")
        
        # Write integer
        write_single_value(client, "ns=1;s=Qds.Int16", 42, "Int16")
        
        print("\n3. Writing array values...")
        # Write boolean array
        boolean_array = [True, False, True, False, True]
        write_array_value(client, "ns=1;s=Qdv.BooleanVector", boolean_array, "BooleanVector")
        
        # Write integer array
        integer_array = [10, 20, 30, 40, 50]
        write_array_value(client, "ns=1;s=Qdv.IntegerVector", integer_array, "IntegerVector")
        
        # Write float array
        float_array = [1.1, 2.2, 3.3, 4.4, 5.5]
        write_array_value(client, "ns=1;s=Qdv.FloatVector", float_array, "FloatVector")
        
        print("\n4. Data writing complete!")
        print("   🎯 You can now write values to the server")
        
    except Exception as e:
        print(f"❌ Error: {e}")
        
    finally:
        client.disconnect()
        print("✅ Disconnected from server")

if __name__ == "__main__":
    main()
```

## 🔧 Advanced Writing Techniques

### Writing with Validation

```python
def safe_write(client, node_id, value, expected_type):
    """Safely write a value with type validation"""
    try:
        # Validate data type
        if not isinstance(value, expected_type):
            print(f"Warning: Expected {expected_type}, got {type(value)}")
            return False
        
        # Write value
        node = client.client.get_node(node_id)
        node.write_value(value)
        print(f"✅ Value written: {value}")
        return True
        
    except Exception as e:
        print(f"❌ Write failed: {e}")
        return False

# Usage
safe_write(client, "ns=1;s=Qds.Boolean", True, bool)
safe_write(client, "ns=1;s=Qds.Int16", 42, int)
```

### Writing Arrays with Size Validation

```python
def write_validated_array(client, node_id, array, expected_length):
    """Write array with length validation"""
    try:
        # Validate array length
        if len(array) != expected_length:
            print(f"Warning: Expected {expected_length} elements, got {len(array)}")
            return False
        
        # Write array
        node = client.client.get_node(node_id)
        node.write_value(array)
        print(f"✅ Array written: {array}")
        return True
        
    except Exception as e:
        print(f"❌ Array write failed: {e}")
        return False

# Usage
boolean_array = [True, False, True, False, True]
write_validated_array(client, "ns=1;s=Qdv.BooleanVector", boolean_array, 5)
```

### Batch Writing

```python
def write_multiple_values(client, writes):
    """Write multiple values in batch"""
    results = {}
    
    for name, (node_id, value) in writes.items():
        try:
            node = client.client.get_node(node_id)
            node.write_value(value)
            results[name] = True
            print(f"✅ {name}: {value} written")
        except Exception as e:
            results[name] = False
            print(f"❌ {name}: Write failed - {e}")
    
    return results

# Usage
writes = {
    "Boolean": ("ns=1;s=Qds.Boolean", True),
    "Int16": ("ns=1;s=Qds.Int16", 42),
    "BooleanVector": ("ns=1;s=Qdv.BooleanVector", [True, False, True, False, True])
}

results = write_multiple_values(client, writes)
```

## 🐛 Common Issues and Solutions

### Permission Denied

**Problem**: `Permission denied for node`
```python
# Error: Permission denied for node
```

**Solutions:**
1. **Check if node is writable**: Some nodes are read-only
2. **Verify node ID**: Ensure correct node identifier
3. **Check server permissions**: Ensure proper access rights

### Data Type Mismatch

**Problem**: `Data type mismatch`
```python
# Error: Data type mismatch
```

**Solutions:**
1. **Check expected data type**: Ensure correct type for the node
2. **Convert data types**: Use appropriate conversions
3. **Validate before writing**: Check data type before writing

### Array Size Mismatch

**Problem**: `Array size mismatch`
```python
# Error: Array size mismatch
```

**Solutions:**
1. **Check array length**: Ensure correct number of elements
2. **Pad or truncate arrays**: Adjust array size as needed
3. **Validate array size**: Check length before writing

## ✅ Best Practices

### 1. Always Validate Data

```python
def validate_and_write(client, node_id, value, expected_type, expected_length=None):
    """Validate data before writing"""
    # Type validation
    if not isinstance(value, expected_type):
        print(f"Type error: Expected {expected_type}, got {type(value)}")
        return False
    
    # Length validation for arrays
    if expected_length and hasattr(value, '__len__'):
        if len(value) != expected_length:
            print(f"Length error: Expected {expected_length}, got {len(value)}")
            return False
    
    # Write value
    try:
        node = client.client.get_node(node_id)
        node.write_value(value)
        return True
    except Exception as e:
        print(f"Write error: {e}")
        return False
```

### 2. Handle Write Errors Gracefully

```python
def safe_write_with_retry(client, node_id, value, max_retries=3):
    """Write with retry logic"""
    for attempt in range(max_retries):
        try:
            node = client.client.get_node(node_id)
            node.write_value(value)
            print(f"✅ Write successful on attempt {attempt + 1}")
            return True
        except Exception as e:
            print(f"❌ Write failed on attempt {attempt + 1}: {e}")
            if attempt < max_retries - 1:
                time.sleep(1)  # Wait before retry
    
    print(f"❌ All {max_retries} attempts failed")
    return False
```

### 3. Use Meaningful Variable Names

```python
# Good
simulation_enabled = True
sensor_values = [1.1, 2.2, 3.3, 4.4, 5.5]
node.write_value(simulation_enabled)

# Avoid
v1 = True
v2 = [1.1, 2.2, 3.3, 4.4, 5.5]
node.write_value(v1)
```

### 4. Document Write Operations

```python
def write_simulation_control(client, enabled):
    """Write simulation control value
    
    Args:
        client: OPC-UA client instance
        enabled: Boolean to enable/disable simulation
    
    Returns:
        bool: True if write successful, False otherwise
    """
    try:
        node = client.client.get_node("ns=1;s=Qds.SimScalar")
        node.write_value(enabled)
        print(f"Simulation control set to: {enabled}")
        return True
    except Exception as e:
        print(f"Failed to set simulation control: {e}")
        return False
```

## 🎯 What You've Learned

- ✅ How to write single values to nodes
- ✅ How to write array values to nodes
- ✅ How to handle write errors gracefully
- ✅ How to validate data before writing
- ✅ Best practices for data writing

## 🚀 Next Steps

Now that you can write data:

1. **[Subscriptions](subscriptions.md)** - Learn to monitor real-time changes
2. **[Working with Arrays](../intermediate/working-with-arrays.md)** - Advanced array handling
3. **[Multiple Nodes](../intermediate/multiple-nodes.md)** - Monitor multiple nodes

## 📚 Related Topics

- **[API Reference](../../03-api-reference/client-api.md)** - Detailed client API
- **[Node IDs](../../03-api-reference/node-ids.md)** - All available node IDs
- **[Data Types](../../03-api-reference/data-types.md)** - Data type reference

---

**Data writing successful?** Great! Move on to [Subscriptions](subscriptions.md) to learn how to monitor real-time data changes!
