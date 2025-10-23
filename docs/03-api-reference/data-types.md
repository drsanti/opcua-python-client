# Data Types Reference

Complete reference for all OPC-UA data types available in the QNetLinks server.

## 📊 Available Data Types

### DateTime

**Node ID:** `ns=1;s=Qds.DateTime`  
**Python Type:** `datetime.datetime`  
**Description:** Current timestamp with high precision  
**Access:** Read/Write  
**Update Rate:** 1 second  

**Example:**
```python
# Read DateTime
node = client.client.get_node("ns=1;s=Qds.DateTime")
value = node.get_value()
print(f"Current time: {value}")
print(f"Type: {type(value)}")

# Output:
# Current time: 2025-01-23 15:26:44.938000
# Type: <class 'datetime.datetime'>
```

**Features:**
- High precision timestamps
- Automatic time updates
- Timezone-aware (UTC)
- Microsecond precision

### Boolean

**Node ID:** `ns=1;s=Qds.Boolean`  
**Python Type:** `bool`  
**Description:** Single boolean value  
**Access:** Read/Write  
**Update Rate:** 500ms  

**Example:**
```python
# Read Boolean
node = client.client.get_node("ns=1;s=Qds.Boolean")
value = node.get_value()
print(f"Boolean value: {value}")
print(f"Type: {type(value)}")

# Write Boolean
node.write_value(True)
node.write_value(False)
```

**Features:**
- True/False values
- Boolean operations
- Logical comparisons

### Int16

**Node ID:** `ns=1;s=Qds.Int16`  
**Python Type:** `int`  
**Description:** 16-bit signed integer  
**Access:** Read/Write  
**Update Rate:** 500ms  
**Range:** -32,768 to 32,767  

**Example:**
```python
# Read Int16
node = client.client.get_node("ns=1;s=Qds.Int16")
value = node.get_value()
print(f"Int16 value: {value}")
print(f"Type: {type(value)}")

# Write Int16
node.write_value(42)
node.write_value(-100)
```

**Features:**
- 16-bit signed integers
- Range validation
- Arithmetic operations
- Overflow protection

## 📊 Array Data Types

### BooleanVector

**Node ID:** `ns=1;s=Qdv.BooleanVector`  
**Python Type:** `list[bool]`  
**Description:** Array of 5 boolean values  
**Access:** Read/Write  
**Update Rate:** 500ms  
**Array Size:** 5 elements  

**Example:**
```python
# Read BooleanVector
node = client.client.get_node("ns=1;s=Qdv.BooleanVector")
array = node.get_value()
print(f"Boolean array: {array}")
print(f"Type: {type(array)}")
print(f"Length: {len(array)}")

# Write BooleanVector
boolean_array = [True, False, True, False, True]
node.write_value(boolean_array)
```

**Features:**
- Fixed size array (5 elements)
- Boolean operations on arrays
- Array indexing
- List comprehensions

**Array Operations:**
```python
# Count true values
true_count = sum(array)

# Count false values
false_count = len(array) - sum(array)

# Check if all true
all_true = all(array)

# Check if any true
any_true = any(array)

# Find true indices
true_indices = [i for i, x in enumerate(array) if x]
```

### IntegerVector

**Node ID:** `ns=1;s=Qdv.IntegerVector`  
**Python Type:** `list[int]`  
**Description:** Array of 5 16-bit integers  
**Access:** Read/Write  
**Update Rate:** 500ms  
**Array Size:** 5 elements  

**Example:**
```python
# Read IntegerVector
node = client.client.get_node("ns=1;s=Qdv.IntegerVector")
array = node.get_value()
print(f"Integer array: {array}")
print(f"Type: {type(array)}")
print(f"Length: {len(array)}")

# Write IntegerVector
integer_array = [10, 20, 30, 40, 50]
node.write_value(integer_array)
```

**Features:**
- Fixed size array (5 elements)
- Integer arithmetic on arrays
- Statistical operations
- Range validation

**Array Operations:**
```python
# Sum of array
total = sum(array)

# Average of array
average = sum(array) / len(array)

# Min and max values
min_value = min(array)
max_value = max(array)

# Range
range_value = max_value - min_value

# Sort array
sorted_array = sorted(array)
```

### FloatVector

**Node ID:** `ns=1;s=Qdv.FloatVector`  
**Python Type:** `list[float]`  
**Description:** Array of 5 float values  
**Access:** Read/Write  
**Update Rate:** 500ms  
**Array Size:** 5 elements  

**Example:**
```python
# Read FloatVector
node = client.client.get_node("ns=1;s=Qdv.FloatVector")
array = node.get_value()
print(f"Float array: {array}")
print(f"Type: {type(array)}")
print(f"Length: {len(array)}")

# Write FloatVector
float_array = [1.1, 2.2, 3.3, 4.4, 5.5]
node.write_value(float_array)
```

**Features:**
- Fixed size array (5 elements)
- Float arithmetic on arrays
- Statistical operations
- Precision handling

**Array Operations:**
```python
# Sum of array
total = sum(array)

# Average of array
average = sum(array) / len(array)

# Min and max values
min_value = min(array)
max_value = max(array)

# Range
range_value = max_value - min_value

# Sort array
sorted_array = sorted(array)
```

## 🔧 Data Type Validation

### Type Checking

```python
def validate_data_type(value, expected_type):
    """Validate data type"""
    if not isinstance(value, expected_type):
        raise TypeError(f"Expected {expected_type}, got {type(value)}")
    return True

# Usage
validate_data_type(boolean_array, list)  # Check if it's a list
validate_data_type(boolean_array[0], bool)  # Check if elements are boolean
```

### Array Validation

```python
def validate_array(array, expected_type, expected_length):
    """Validate array data type and length"""
    # Check if it's a list
    if not isinstance(array, list):
        raise TypeError(f"Expected list, got {type(array)}")
    
    # Check length
    if len(array) != expected_length:
        raise ValueError(f"Expected {expected_length} elements, got {len(array)}")
    
    # Check element types
    for i, element in enumerate(array):
        if not isinstance(element, expected_type):
            raise TypeError(f"Element {i} should be {expected_type}, got {type(element)}")
    
    return True

# Usage
validate_array(boolean_array, bool, 5)  # BooleanVector
validate_array(integer_array, int, 5)  # IntegerVector
validate_array(float_array, float, 5)  # FloatVector
```

## 📊 Data Type Conversions

### Converting Between Types

```python
def convert_boolean_to_integer(boolean_array):
    """Convert boolean array to integer array"""
    return [1 if x else 0 for x in boolean_array]

def convert_integer_to_boolean(integer_array):
    """Convert integer array to boolean array"""
    return [bool(x) for x in integer_array]

def convert_float_to_integer(float_array):
    """Convert float array to integer array"""
    return [int(x) for x in float_array]

# Usage
boolean_array = [True, False, True, False, True]
integer_array = convert_boolean_to_integer(boolean_array)
print(f"Boolean: {boolean_array}")
print(f"Integer: {integer_array}")
```

### Type-Safe Operations

```python
def safe_array_operation(array, operation):
    """Safely perform array operation with type checking"""
    try:
        # Validate array
        if not isinstance(array, list):
            raise TypeError("Expected list")
        
        # Perform operation
        return operation(array)
        
    except Exception as e:
        print(f"Array operation error: {e}")
        return None

# Usage
def sum_array(array):
    return sum(array)

result = safe_array_operation(integer_array, sum_array)
```

## 🐛 Common Data Type Issues

### Type Mismatch

**Problem**: `Type mismatch`
```python
# Error: Type mismatch
```

**Solutions:**
1. **Check expected type**: Ensure correct data type
2. **Convert types**: Use appropriate conversions
3. **Validate before writing**: Check types first

### Array Size Mismatch

**Problem**: `Array size mismatch`
```python
# Error: Array size mismatch
```

**Solutions:**
1. **Check array length**: Ensure exactly 5 elements
2. **Pad arrays**: Add elements if too short
3. **Truncate arrays**: Remove elements if too long

### Precision Issues

**Problem**: `Precision loss`
```python
# Error: Precision loss
```

**Solutions:**
1. **Use appropriate types**: Float for decimals, int for whole numbers
2. **Handle rounding**: Use appropriate rounding methods
3. **Validate precision**: Check precision requirements

## ✅ Best Practices

### 1. Use Type Hints

```python
from typing import List, Union

def process_boolean_array(array: List[bool]) -> int:
    """Process boolean array with type hints"""
    return sum(array)

def process_integer_array(array: List[int]) -> float:
    """Process integer array with type hints"""
    return sum(array) / len(array)
```

### 2. Validate Data Before Processing

```python
def safe_process_array(array, expected_type, expected_length):
    """Safely process array with validation"""
    try:
        # Validate array
        validate_array(array, expected_type, expected_length)
        
        # Process array
        return process_array(array)
        
    except (TypeError, ValueError) as e:
        print(f"Array validation error: {e}")
        return None
```

### 3. Use Appropriate Data Types

```python
# Good - use appropriate types
boolean_array = [True, False, True, False, True]
integer_array = [1, 2, 3, 4, 5]
float_array = [1.1, 2.2, 3.3, 4.4, 5.5]

# Avoid - mixed types
mixed_array = [True, 1, 1.1, "string", None]
```

### 4. Handle Type Conversions

```python
def convert_to_boolean(value):
    """Convert value to boolean"""
    if isinstance(value, bool):
        return value
    elif isinstance(value, int):
        return bool(value)
    elif isinstance(value, float):
        return bool(value)
    else:
        raise TypeError(f"Cannot convert {type(value)} to boolean")
```

## 📚 Related Documentation

- **[Client API](client-api.md)** - Complete client API reference
- **[Node IDs](node-ids.md)** - All available node identifiers
- **[Tutorials](../02-tutorials/README.md)** - Hands-on learning guides
- **[Examples](../05-examples/README.md)** - Complete working examples

---

**Need more details?** Check the [Client API](client-api.md) for complete method documentation!
