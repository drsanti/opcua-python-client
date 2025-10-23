# Data Model

Complete guide to the QNetLinks server data model and structure.

## 📊 Data Model Overview

The QNetLinks server implements a hierarchical data model with scalar and vector data types organized under the `QNetLinks` namespace.

```
Root/
└── Objects/
    └── QNetLinks/
        ├── QNetLinks.scalar/     # Scalar variables
        │   ├── DateTime
        │   ├── Boolean
        │   └── Int16
        └── QNetLinks.vector/     # Vector variables
            ├── BooleanVector
            ├── IntegerVector
            └── FloatVector
```

## 🔢 Scalar Data Types

### DateTime

**Node ID**: `ns=1;s=Qds.DateTime`  
**Data Type**: DateTime  
**Description**: Current timestamp with high precision  
**Access**: Read/Write  
**Update Rate**: 1 second  

**Features**:
- High precision timestamps
- Automatic time updates
- Timezone-aware (UTC)
- Microsecond precision

**Example Values**:
```
2025-01-23 15:26:44.938000
2025-01-23 15:26:45.123000
2025-01-23 15:26:46.456000
```

### Boolean

**Node ID**: `ns=1;s=Qds.Boolean`  
**Data Type**: Boolean  
**Description**: Single boolean value  
**Access**: Read/Write  
**Update Rate**: 500ms  

**Features**:
- True/False values
- Boolean operations
- Logical comparisons
- State management

**Example Values**:
```
True
False
True
False
```

### Int16

**Node ID**: `ns=1;s=Qds.Int16`  
**Data Type**: Int16  
**Description**: 16-bit signed integer  
**Access**: Read/Write  
**Update Rate**: 500ms  
**Range**: -32,768 to 32,767  

**Features**:
- 16-bit signed integers
- Range validation
- Arithmetic operations
- Overflow protection

**Example Values**:
```
42
-100
0
255
```

## 📊 Vector Data Types

### BooleanVector

**Node ID**: `ns=1;s=Qdv.BooleanVector`  
**Data Type**: Boolean[]  
**Description**: Array of 5 boolean values  
**Access**: Read/Write  
**Update Rate**: 500ms  
**Array Size**: 5 elements  

**Features**:
- Fixed size array (5 elements)
- Boolean operations on arrays
- Array indexing
- List comprehensions

**Example Values**:
```
[True, False, True, False, True]
[False, True, False, True, False]
[True, True, False, False, True]
```

### IntegerVector

**Node ID**: `ns=1;s=Qdv.IntegerVector`  
**Data Type**: Int16[]  
**Description**: Array of 5 16-bit integers  
**Access**: Read/Write  
**Update Rate**: 500ms  
**Array Size**: 5 elements  

**Features**:
- Fixed size array (5 elements)
- Integer arithmetic on arrays
- Statistical operations
- Range validation

**Example Values**:
```
[42, 15, 78, 23, 91]
[10, 20, 30, 40, 50]
[100, 200, 300, 400, 500]
```

### FloatVector

**Node ID**: `ns=1;s=Qdv.FloatVector`  
**Data Type**: Float[]  
**Description**: Array of 5 float values  
**Access**: Read/Write  
**Update Rate**: 500ms  
**Array Size**: 5 elements  

**Features**:
- Fixed size array (5 elements)
- Float arithmetic on arrays
- Statistical operations
- Precision handling

**Example Values**:
```
[0.403, 0.703, 0.942, 0.604, 0.399]
[1.1, 2.2, 3.3, 4.4, 5.5]
[10.5, 20.5, 30.5, 40.5, 50.5]
```

## 🏗️ Data Organization

### Namespace Structure

- **Namespace 0**: OPC-UA standard nodes
- **Namespace 1**: Custom QNetLinks nodes
- **Namespace 2**: Server-specific nodes

### Node Naming Convention

**Scalar Nodes (Qds.*)**:
- `Qds.DateTime`: DateTime values
- `Qds.Boolean`: Boolean values
- `Qds.Int16`: Integer values

**Vector Nodes (Qdv.*)**:
- `Qdv.BooleanVector`: Boolean arrays
- `Qdv.IntegerVector`: Integer arrays
- `Qdv.FloatVector`: Float arrays

### Node ID Format

All node IDs follow the OPC-UA standard format:
```
ns=1;s=NodeName
```

Where:
- `ns=1`: Namespace index 1 (custom namespace)
- `s=`: String identifier
- `NodeName`: The actual node name

## 🔄 Data Flow

### 1. Data Generation

```
Simulation Engine → Data Generation → Value Updates → Node Updates
```

### 2. Data Reading

```
Client Request → Node Resolution → Data Retrieval → Value Return
```

### 3. Data Writing

```
Client Write → Validation → Value Update → Confirmation
```

### 4. Data Monitoring

```
Client Subscribe → Node Monitoring → Change Detection → Notification
```

## 📊 Data Characteristics

### Update Rates

| Data Type | Update Rate | Description |
|-----------|-------------|-------------|
| DateTime | 1 second | High precision timestamps |
| Scalar | 500ms | Single values |
| Vector | 500ms | Array values |

### Data Validation

**Type Validation**:
- Boolean: True/False only
- Int16: -32,768 to 32,767
- Float: IEEE 754 standard
- Arrays: Fixed size (5 elements)

**Range Validation**:
- Int16: Signed 16-bit range
- Float: Standard float range
- Boolean: True/False only

### Data Persistence

**Memory Storage**:
- In-memory data storage
- Real-time updates
- No persistent storage
- Session-based data

## 🔧 Data Operations

### Reading Data

```python
# Read scalar value
node = client.client.get_node("ns=1;s=Qds.DateTime")
value = node.get_value()

# Read array value
array_node = client.client.get_node("ns=1;s=Qdv.BooleanVector")
array = array_node.get_value()
```

### Writing Data

```python
# Write scalar value
node = client.client.get_node("ns=1;s=Qds.Boolean")
node.write_value(True)

# Write array value
array_node = client.client.get_node("ns=1;s=Qdv.IntegerVector")
array_node.write_value([1, 2, 3, 4, 5])
```

### Subscribing to Changes

```python
def on_data_change(node, value, data):
    print(f"Data changed: {value}")

# Subscribe to changes
client.subscribe("ns=1;s=Qds.DateTime", on_data_change)
```

## 🐛 Data Model Issues

### Common Problems

**Type Mismatch**:
- Ensure correct data types
- Validate before writing
- Handle type conversions

**Array Size Issues**:
- Check array length
- Validate element count
- Handle size mismatches

**Permission Issues**:
- Check node permissions
- Verify access rights
- Handle read-only nodes

### Solutions

**Type Validation**:
```python
def validate_data_type(value, expected_type):
    if not isinstance(value, expected_type):
        raise TypeError(f"Expected {expected_type}, got {type(value)}")
    return True
```

**Array Validation**:
```python
def validate_array(array, expected_length):
    if len(array) != expected_length:
        raise ValueError(f"Expected {expected_length} elements, got {len(array)}")
    return True
```

## ✅ Best Practices

### 1. Use Appropriate Data Types

```python
# Good - use correct types
boolean_value = True
integer_value = 42
float_value = 3.14

# Avoid - mixed types
mixed_value = "42"  # String instead of integer
```

### 2. Validate Data

```python
def safe_write(node, value, expected_type):
    """Safely write value with validation"""
    try:
        # Validate type
        if not isinstance(value, expected_type):
            raise TypeError(f"Expected {expected_type}, got {type(value)}")
        
        # Write value
        node.write_value(value)
        return True
        
    except Exception as e:
        print(f"Write error: {e}")
        return False
```

### 3. Handle Array Operations

```python
def process_array(array, operation):
    """Process array with error handling"""
    try:
        # Validate array
        if not isinstance(array, list):
            raise TypeError("Expected list")
        
        # Process array
        return operation(array)
        
    except Exception as e:
        print(f"Array processing error: {e}")
        return None
```

### 4. Monitor Data Changes

```python
def monitor_data_changes(client, node_id, callback):
    """Monitor data changes with error handling"""
    try:
        client.subscribe(node_id, callback)
        print(f"Monitoring {node_id}")
        return True
        
    except Exception as e:
        print(f"Monitoring failed: {e}")
        return False
```

## 📚 Related Documentation

- **[Server Architecture](architecture.md)** - Server architecture details
- **[Docker Setup](docker-setup.md)** - Deployment guide
- **[RESTful API](restful-api.md)** - API reference
- **[Tutorials](../02-tutorials/README.md)** - Hands-on guides

---

**Need more details?** Check the [Server Architecture](architecture.md) guide for technical details!
