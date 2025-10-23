# Working with Arrays

Learn how to work with vector data types and array operations in OPC-UA.

## 🎯 Learning Objectives

- Understand vector data types and array operations
- Learn to read, write, and monitor array data
- Handle array validation and processing
- Understand array-specific subscription patterns

## 📋 Prerequisites

- Basic understanding of OPC-UA connections
- Understanding of subscriptions
- Knowledge of Python list operations

## 📊 Understanding Vector Data Types

### What are Vector Data Types?

Vector data types are arrays of values that represent multiple related data points. In our OPC-UA server, we have:

| Data Type | Node ID | Array Size | Description |
|-----------|---------|------------|-------------|
| **BooleanVector** | `ns=1;s=Qdv.BooleanVector` | 5 elements | Array of boolean values |
| **IntegerVector** | `ns=1;s=Qdv.IntegerVector` | 5 elements | Array of 16-bit integers |
| **FloatVector** | `ns=1;s=Qdv.FloatVector` | 5 elements | Array of float values |

### Array Characteristics

- **Fixed Size**: All vectors have exactly 5 elements
- **Dynamic Content**: Values change automatically (simulated)
- **Real-time Updates**: Arrays update every 500ms
- **Type Safety**: Each vector has a specific data type

## 🚀 Step-by-Step Tutorial

### Step 1: Connect and Read Arrays

```python
from run_client_opcua import QNetLinksOpcClient

client = QNetLinksOpcClient()
client.start()

# Read BooleanVector
boolean_node = client.client.get_node("ns=1;s=Qdv.BooleanVector")
boolean_array = boolean_node.get_value()
print(f"BooleanVector: {boolean_array}")
print(f"Array length: {len(boolean_array)}")
print(f"Data type: {type(boolean_array[0])}")

# Read IntegerVector
integer_node = client.client.get_node("ns=1;s=Qdv.IntegerVector")
integer_array = integer_node.get_value()
print(f"IntegerVector: {integer_array}")
print(f"Array length: {len(integer_array)}")
print(f"Data type: {type(integer_array[0])}")

# Read FloatVector
float_node = client.client.get_node("ns=1;s=Qdv.FloatVector")
float_array = float_node.get_value()
print(f"FloatVector: {float_array}")
print(f"Array length: {len(float_array)}")
print(f"Data type: {type(float_array[0])}")
```

### Step 2: Write Array Data

```python
# Write BooleanVector
boolean_data = [True, False, True, False, True]
boolean_node.write_value(boolean_data)
print(f"✅ Written BooleanVector: {boolean_data}")

# Write IntegerVector
integer_data = [10, 20, 30, 40, 50]
integer_node.write_value(integer_data)
print(f"✅ Written IntegerVector: {integer_data}")

# Write FloatVector
float_data = [1.1, 2.2, 3.3, 4.4, 5.5]
float_node.write_value(float_data)
print(f"✅ Written FloatVector: {float_data}")
```

### Step 3: Monitor Array Changes

```python
def on_boolean_vector_change(node, value, data):
    """Handle BooleanVector changes"""
    print(f"🔘 BooleanVector changed: {value}")
    print(f"   📊 Array length: {len(value)}")
    print(f"   📊 True count: {sum(value)}")
    print(f"   📊 False count: {len(value) - sum(value)}")

def on_integer_vector_change(node, value, data):
    """Handle IntegerVector changes"""
    print(f"🔢 IntegerVector changed: {value}")
    print(f"   📊 Array length: {len(value)}")
    print(f"   📊 Sum: {sum(value)}")
    print(f"   📊 Average: {sum(value) / len(value):.2f}")
    print(f"   📊 Min: {min(value)}, Max: {max(value)}")

def on_float_vector_change(node, value, data):
    """Handle FloatVector changes"""
    print(f"🔢 FloatVector changed: {value}")
    print(f"   📊 Array length: {len(value)}")
    print(f"   📊 Sum: {sum(value):.2f}")
    print(f"   📊 Average: {sum(value) / len(value):.2f}")
    print(f"   📊 Min: {min(value):.2f}, Max: {max(value):.2f}")

# Subscribe to array changes
client.subscribe("ns=1;s=Qdv.BooleanVector", on_boolean_vector_change)
client.subscribe("ns=1;s=Qdv.IntegerVector", on_integer_vector_change)
client.subscribe("ns=1;s=Qdv.FloatVector", on_float_vector_change)
```

## 💡 Complete Example

```python
#!/usr/bin/env python3
"""
Tutorial: Working with Arrays
"""

import sys
import os
import time
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient

class ArrayProcessor:
    """Process and analyze array data"""
    
    def __init__(self):
        self.client = QNetLinksOpcClient()
        self.array_history = {
            "BooleanVector": [],
            "IntegerVector": [],
            "FloatVector": []
        }
    
    def analyze_boolean_array(self, array):
        """Analyze boolean array"""
        true_count = sum(array)
        false_count = len(array) - true_count
        return {
            "true_count": true_count,
            "false_count": false_count,
            "true_percentage": (true_count / len(array)) * 100
        }
    
    def analyze_integer_array(self, array):
        """Analyze integer array"""
        return {
            "sum": sum(array),
            "average": sum(array) / len(array),
            "min": min(array),
            "max": max(array),
            "range": max(array) - min(array)
        }
    
    def analyze_float_array(self, array):
        """Analyze float array"""
        return {
            "sum": sum(array),
            "average": sum(array) / len(array),
            "min": min(array),
            "max": max(array),
            "range": max(array) - min(array)
        }
    
    def on_boolean_vector_change(self, node, value, data):
        """Handle BooleanVector changes"""
        print(f"🔘 BooleanVector changed: {value}")
        analysis = self.analyze_boolean_array(value)
        print(f"   📊 True: {analysis['true_count']}, False: {analysis['false_count']}")
        print(f"   📊 True percentage: {analysis['true_percentage']:.1f}%")
        
        # Store in history
        self.array_history["BooleanVector"].append(value)
    
    def on_integer_vector_change(self, node, value, data):
        """Handle IntegerVector changes"""
        print(f"🔢 IntegerVector changed: {value}")
        analysis = self.analyze_integer_array(value)
        print(f"   📊 Sum: {analysis['sum']}, Average: {analysis['average']:.2f}")
        print(f"   📊 Range: {analysis['min']} to {analysis['max']}")
        
        # Store in history
        self.array_history["IntegerVector"].append(value)
    
    def on_float_vector_change(self, node, value, data):
        """Handle FloatVector changes"""
        print(f"🔢 FloatVector changed: {value}")
        analysis = self.analyze_float_array(value)
        print(f"   📊 Sum: {analysis['sum']:.2f}, Average: {analysis['average']:.2f}")
        print(f"   📊 Range: {analysis['min']:.2f} to {analysis['max']:.2f}")
        
        # Store in history
        self.array_history["FloatVector"].append(value)
    
    def start_monitoring(self):
        """Start monitoring array changes"""
        print("=== Working with Arrays Tutorial ===")
        print("Learning how to work with vector data types")
        print()
        
        try:
            print("1. Connecting to server...")
            self.client.start()
            print("   ✅ Connected successfully!")
            
            print("\n2. Reading initial array values...")
            # Read initial values
            boolean_node = self.client.client.get_node("ns=1;s=Qdv.BooleanVector")
            integer_node = self.client.client.get_node("ns=1;s=Qdv.IntegerVector")
            float_node = self.client.client.get_node("ns=1;s=Qdv.FloatVector")
            
            boolean_array = boolean_node.get_value()
            integer_array = integer_node.get_value()
            float_array = float_node.get_value()
            
            print(f"   🔘 BooleanVector: {boolean_array}")
            print(f"   🔢 IntegerVector: {integer_array}")
            print(f"   🔢 FloatVector: {float_array}")
            
            print("\n3. Setting up array subscriptions...")
            # Subscribe to array changes
            self.client.subscribe("ns=1;s=Qdv.BooleanVector", self.on_boolean_vector_change)
            self.client.subscribe("ns=1;s=Qdv.IntegerVector", self.on_integer_vector_change)
            self.client.subscribe("ns=1;s=Qdv.FloatVector", self.on_float_vector_change)
            
            print("   ✅ Subscribed to all array changes")
            
            print("\n4. Monitoring array changes...")
            print("   📡 Waiting for array changes...")
            print("   ⏹️  Press Ctrl+C to stop monitoring")
            
            # Keep monitoring
            while True:
                time.sleep(1)
                
        except KeyboardInterrupt:
            print("\n5. Stopping monitoring...")
            print("   ✅ Monitoring stopped")
            
        except Exception as e:
            print(f"❌ Error: {e}")
            
        finally:
            self.client.disconnect()
            print("✅ Disconnected from server")

def main():
    processor = ArrayProcessor()
    processor.start_monitoring()

if __name__ == "__main__":
    main()
```

## 🔧 Advanced Array Techniques

### Array Validation

```python
def validate_array(array, expected_type, expected_length):
    """Validate array before processing"""
    # Check type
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
try:
    validate_array(boolean_array, bool, 5)
    print("✅ BooleanVector is valid")
except (TypeError, ValueError) as e:
    print(f"❌ Validation error: {e}")
```

### Array Processing

```python
def process_boolean_array(array):
    """Process boolean array with statistics"""
    if not validate_array(array, bool, 5):
        return None
    
    return {
        "true_count": sum(array),
        "false_count": len(array) - sum(array),
        "true_percentage": (sum(array) / len(array)) * 100,
        "pattern": "".join("1" if x else "0" for x in array)
    }

def process_integer_array(array):
    """Process integer array with statistics"""
    if not validate_array(array, int, 5):
        return None
    
    return {
        "sum": sum(array),
        "average": sum(array) / len(array),
        "min": min(array),
        "max": max(array),
        "range": max(array) - min(array),
        "sorted": sorted(array)
    }

def process_float_array(array):
    """Process float array with statistics"""
    if not validate_array(array, float, 5):
        return None
    
    return {
        "sum": sum(array),
        "average": sum(array) / len(array),
        "min": min(array),
        "max": max(array),
        "range": max(array) - min(array),
        "sorted": sorted(array)
    }
```

### Array History Tracking

```python
class ArrayHistoryTracker:
    """Track array changes over time"""
    
    def __init__(self, max_history=100):
        self.max_history = max_history
        self.history = {
            "BooleanVector": [],
            "IntegerVector": [],
            "FloatVector": []
        }
    
    def add_change(self, array_type, array):
        """Add array change to history"""
        if array_type not in self.history:
            self.history[array_type] = []
        
        self.history[array_type].append({
            "array": array.copy(),
            "timestamp": time.time()
        })
        
        # Keep only recent history
        if len(self.history[array_type]) > self.max_history:
            self.history[array_type] = self.history[array_type][-self.max_history:]
    
    def get_trends(self, array_type):
        """Get trends for an array type"""
        if array_type not in self.history or len(self.history[array_type]) < 2:
            return None
        
        history = self.history[array_type]
        
        if array_type == "BooleanVector":
            # Analyze boolean trends
            true_counts = [sum(entry["array"]) for entry in history]
            return {
                "true_count_trend": true_counts,
                "average_true_count": sum(true_counts) / len(true_counts)
            }
        
        elif array_type == "IntegerVector":
            # Analyze integer trends
            sums = [sum(entry["array"]) for entry in history]
            return {
                "sum_trend": sums,
                "average_sum": sum(sums) / len(sums)
            }
        
        elif array_type == "FloatVector":
            # Analyze float trends
            sums = [sum(entry["array"]) for entry in history]
            return {
                "sum_trend": sums,
                "average_sum": sum(sums) / len(sums)
            }
        
        return None
```

## 🐛 Common Issues and Solutions

### Array Size Mismatch

**Problem**: `Array size mismatch`
```python
# Error: Array size mismatch
```

**Solutions:**
1. **Check array length**: Ensure exactly 5 elements
2. **Pad arrays**: Add elements if too short
3. **Truncate arrays**: Remove elements if too long

### Type Mismatch

**Problem**: `Type mismatch`
```python
# Error: Type mismatch
```

**Solutions:**
1. **Check element types**: Ensure correct data types
2. **Convert types**: Use appropriate conversions
3. **Validate before writing**: Check types first

### Performance Issues

**Problem**: Slow array processing
```python
# Arrays processing slowly
```

**Solutions:**
1. **Limit history size**: Keep only recent changes
2. **Use efficient algorithms**: Optimize processing
3. **Batch operations**: Process multiple arrays together

## ✅ Best Practices

### 1. Validate Arrays

```python
def safe_array_operation(array, operation):
    """Safely perform array operation"""
    try:
        # Validate array
        if not isinstance(array, list) or len(array) != 5:
            print(f"Invalid array: {array}")
            return None
        
        # Perform operation
        return operation(array)
        
    except Exception as e:
        print(f"Array operation error: {e}")
        return None
```

### 2. Use Appropriate Data Types

```python
# Good - explicit type checking
if all(isinstance(x, bool) for x in boolean_array):
    # Process boolean array
    pass

# Avoid - assuming types
# boolean_array[0]  # Might not be boolean
```

### 3. Handle Array Changes Efficiently

```python
def efficient_array_callback(node, value, data):
    """Efficient array change handling"""
    # Only process if array actually changed
    if hasattr(efficient_array_callback, 'last_value'):
        if efficient_array_callback.last_value == value:
            return  # No change
    
    efficient_array_callback.last_value = value
    
    # Process the change
    print(f"Array changed: {value}")
```

### 4. Monitor Array Performance

```python
def monitor_array_performance():
    """Monitor array processing performance"""
    start_time = time.time()
    
    # Process arrays
    # ... array processing code ...
    
    end_time = time.time()
    processing_time = end_time - start_time
    
    if processing_time > 1.0:  # More than 1 second
        print(f"⚠️  Slow array processing: {processing_time:.2f}s")
    else:
        print(f"✅ Fast array processing: {processing_time:.2f}s")
```

## 🎯 What You've Learned

- ✅ How to work with vector data types
- ✅ How to read, write, and monitor array data
- ✅ How to validate and process arrays
- ✅ How to analyze array statistics
- ✅ Best practices for array operations

## 🚀 Next Steps

Now that you understand arrays:

1. **[Multiple Nodes](multiple-nodes.md)** - Monitor multiple nodes simultaneously
2. **[Data Types](data-types.md)** - Understand all available data types
3. **[Data Analysis](../advanced/data-analysis.md)** - Statistical analysis

## 📚 Related Topics

- **[API Reference](../../03-api-reference/client-api.md)** - Detailed client API
- **[Node IDs](../../03-api-reference/node-ids.md)** - All available node IDs
- **[Data Types](../../03-api-reference/data-types.md)** - Data type reference

---

**Arrays working?** Great! Move on to [Multiple Nodes](multiple-nodes.md) to learn how to monitor multiple nodes simultaneously!
