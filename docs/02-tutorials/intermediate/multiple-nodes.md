# Multiple Nodes

Learn how to monitor and work with multiple OPC-UA nodes simultaneously.

## 🎯 Learning Objectives

- Understand how to monitor multiple nodes at once
- Learn to organize and manage multiple subscriptions
- Handle different data types from multiple sources
- Understand performance considerations for multiple nodes

## 📋 Prerequisites

- Understanding of single node operations
- Knowledge of subscriptions
- Basic understanding of array operations

## 🔗 Understanding Multiple Node Operations

### Why Monitor Multiple Nodes?

Monitoring multiple nodes allows you to:
- **Correlate Data**: See relationships between different data points
- **System Overview**: Get a complete picture of system state
- **Efficient Monitoring**: Monitor entire systems with one client
- **Data Analysis**: Compare and analyze multiple data sources

### Available Nodes for Monitoring

| Node ID | Data Type | Description | Update Rate |
|---------|-----------|-------------|-------------|
| `ns=1;s=Qds.DateTime` | DateTime | Current timestamp | 1 second |
| `ns=1;s=Qdv.BooleanVector` | Boolean[] | Boolean array | 500ms |
| `ns=1;s=Qdv.IntegerVector` | Int16[] | Integer array | 500ms |
| `ns=1;s=Qdv.FloatVector` | Float[] | Float array | 500ms |

## 🚀 Step-by-Step Tutorial

### Step 1: Set Up Multiple Node Monitoring

```python
from run_client_opcua import QNetLinksOpcClient, QdsNodeId

class MultiNodeMonitor:
    """Monitor multiple OPC-UA nodes simultaneously"""
    
    def __init__(self):
        self.client = QNetLinksOpcClient()
        self.node_data = {}
        self.subscription_count = 0
    
    def on_datetime_change(self, node, value, data):
        """Handle DateTime changes"""
        self.node_data['DateTime'] = value
        self.subscription_count += 1
        print(f"📅 [{self.subscription_count}] DateTime: {value}")
    
    def on_boolean_vector_change(self, node, value, data):
        """Handle BooleanVector changes"""
        self.node_data['BooleanVector'] = value
        self.subscription_count += 1
        print(f"🔘 [{self.subscription_count}] BooleanVector: {value}")
    
    def on_integer_vector_change(self, node, value, data):
        """Handle IntegerVector changes"""
        self.node_data['IntegerVector'] = value
        self.subscription_count += 1
        print(f"🔢 [{self.subscription_count}] IntegerVector: {value}")
    
    def on_float_vector_change(self, node, value, data):
        """Handle FloatVector changes"""
        self.node_data['FloatVector'] = value
        self.subscription_count += 1
        print(f"🔢 [{self.subscription_count}] FloatVector: {value}")
```

### Step 2: Create Multiple Subscriptions

```python
def setup_multiple_subscriptions(self):
    """Set up subscriptions for all nodes"""
    try:
        # Subscribe to DateTime
        self.client.subscribe(QdsNodeId.QdsDateTime, self.on_datetime_change)
        print("✅ Subscribed to DateTime")
        
        # Subscribe to BooleanVector
        self.client.subscribe("ns=1;s=Qdv.BooleanVector", self.on_boolean_vector_change)
        print("✅ Subscribed to BooleanVector")
        
        # Subscribe to IntegerVector
        self.client.subscribe("ns=1;s=Qdv.IntegerVector", self.on_integer_vector_change)
        print("✅ Subscribed to IntegerVector")
        
        # Subscribe to FloatVector
        self.client.subscribe("ns=1;s=Qdv.FloatVector", self.on_float_vector_change)
        print("✅ Subscribed to FloatVector")
        
        print("✅ All subscriptions created successfully")
        
    except Exception as e:
        print(f"❌ Subscription error: {e}")
```

### Step 3: Monitor and Analyze

```python
def analyze_correlated_data(self):
    """Analyze data from multiple nodes"""
    if len(self.node_data) < 2:
        print("⚠️  Not enough data for correlation analysis")
        return
    
    print("\n📊 Correlation Analysis:")
    
    # Analyze BooleanVector
    if 'BooleanVector' in self.node_data:
        boolean_array = self.node_data['BooleanVector']
        true_count = sum(boolean_array)
        print(f"   🔘 BooleanVector: {true_count}/5 true values")
    
    # Analyze IntegerVector
    if 'IntegerVector' in self.node_data:
        integer_array = self.node_data['IntegerVector']
        total = sum(integer_array)
        average = total / len(integer_array)
        print(f"   🔢 IntegerVector: Total={total}, Average={average:.2f}")
    
    # Analyze FloatVector
    if 'FloatVector' in self.node_data:
        float_array = self.node_data['FloatVector']
        total = sum(float_array)
        average = total / len(float_array)
        print(f"   🔢 FloatVector: Total={total:.2f}, Average={average:.2f}")
    
    # Show correlation
    if 'BooleanVector' in self.node_data and 'IntegerVector' in self.node_data:
        boolean_array = self.node_data['BooleanVector']
        integer_array = self.node_data['IntegerVector']
        
        # Check if true booleans correlate with higher integers
        true_indices = [i for i, x in enumerate(boolean_array) if x]
        if true_indices:
            true_integers = [integer_array[i] for i in true_indices]
            false_integers = [integer_array[i] for i in range(len(integer_array)) if not boolean_array[i]]
            
            if true_integers and false_integers:
                true_avg = sum(true_integers) / len(true_integers)
                false_avg = sum(false_integers) / len(false_integers)
                print(f"   📈 Correlation: True positions avg={true_avg:.2f}, False positions avg={false_avg:.2f}")
```

## 💡 Complete Example

```python
#!/usr/bin/env python3
"""
Tutorial: Multiple Nodes Monitoring
"""

import sys
import os
import time
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient, QdsNodeId

class MultiNodeMonitor:
    """Monitor multiple OPC-UA nodes simultaneously"""
    
    def __init__(self):
        self.client = QNetLinksOpcClient()
        self.node_data = {}
        self.subscription_count = 0
        self.start_time = time.time()
    
    def on_datetime_change(self, node, value, data):
        """Handle DateTime changes"""
        self.node_data['DateTime'] = value
        self.subscription_count += 1
        print(f"📅 [{self.subscription_count}] DateTime: {value}")
    
    def on_boolean_vector_change(self, node, value, data):
        """Handle BooleanVector changes"""
        self.node_data['BooleanVector'] = value
        self.subscription_count += 1
        print(f"🔘 [{self.subscription_count}] BooleanVector: {value}")
        self.analyze_boolean_vector(value)
    
    def on_integer_vector_change(self, node, value, data):
        """Handle IntegerVector changes"""
        self.node_data['IntegerVector'] = value
        self.subscription_count += 1
        print(f"🔢 [{self.subscription_count}] IntegerVector: {value}")
        self.analyze_integer_vector(value)
    
    def on_float_vector_change(self, node, value, data):
        """Handle FloatVector changes"""
        self.node_data['FloatVector'] = value
        self.subscription_count += 1
        print(f"🔢 [{self.subscription_count}] FloatVector: {value}")
        self.analyze_float_vector(value)
    
    def analyze_boolean_vector(self, array):
        """Analyze BooleanVector data"""
        true_count = sum(array)
        false_count = len(array) - true_count
        print(f"   📊 Boolean Analysis: {true_count} true, {false_count} false")
    
    def analyze_integer_vector(self, array):
        """Analyze IntegerVector data"""
        total = sum(array)
        average = total / len(array)
        min_val = min(array)
        max_val = max(array)
        print(f"   📊 Integer Analysis: Total={total}, Avg={average:.2f}, Range={min_val}-{max_val}")
    
    def analyze_float_vector(self, array):
        """Analyze FloatVector data"""
        total = sum(array)
        average = total / len(array)
        min_val = min(array)
        max_val = max(array)
        print(f"   📊 Float Analysis: Total={total:.2f}, Avg={average:.2f}, Range={min_val:.2f}-{max_val:.2f}")
    
    def analyze_correlated_data(self):
        """Analyze data from multiple nodes"""
        if len(self.node_data) < 2:
            print("⚠️  Not enough data for correlation analysis")
            return
        
        print("\n📊 Multi-Node Correlation Analysis:")
        
        # Check if we have all data
        has_boolean = 'BooleanVector' in self.node_data
        has_integer = 'IntegerVector' in self.node_data
        has_float = 'FloatVector' in self.node_data
        
        if has_boolean and has_integer:
            boolean_array = self.node_data['BooleanVector']
            integer_array = self.node_data['IntegerVector']
            
            # Analyze correlation between boolean and integer data
            true_indices = [i for i, x in enumerate(boolean_array) if x]
            false_indices = [i for i, x in enumerate(boolean_array) if not x]
            
            if true_indices and false_indices:
                true_integers = [integer_array[i] for i in true_indices]
                false_integers = [integer_array[i] for i in false_indices]
                
                true_avg = sum(true_integers) / len(true_integers)
                false_avg = sum(false_integers) / len(false_integers)
                
                print(f"   📈 Boolean-Integer Correlation:")
                print(f"      True positions: {true_integers} (avg: {true_avg:.2f})")
                print(f"      False positions: {false_integers} (avg: {false_avg:.2f})")
        
        if has_integer and has_float:
            integer_array = self.node_data['IntegerVector']
            float_array = self.node_data['FloatVector']
            
            # Analyze correlation between integer and float data
            integer_total = sum(integer_array)
            float_total = sum(float_array)
            
            print(f"   📈 Integer-Float Correlation:")
            print(f"      Integer total: {integer_total}")
            print(f"      Float total: {float_total:.2f}")
            print(f"      Ratio: {float_total / integer_total if integer_total != 0 else 0:.2f}")
    
    def get_monitoring_stats(self):
        """Get monitoring statistics"""
        current_time = time.time()
        elapsed_time = current_time - self.start_time
        
        return {
            "elapsed_time": elapsed_time,
            "subscription_count": self.subscription_count,
            "nodes_monitored": len(self.node_data),
            "updates_per_second": self.subscription_count / elapsed_time if elapsed_time > 0 else 0
        }
    
    def start_monitoring(self):
        """Start monitoring multiple nodes"""
        print("=== Multiple Nodes Tutorial ===")
        print("Learning how to monitor multiple OPC-UA nodes")
        print()
        
        try:
            print("1. Connecting to server...")
            self.client.start()
            print("   ✅ Connected successfully!")
            
            print("\n2. Setting up multiple subscriptions...")
            # Subscribe to all nodes
            self.client.subscribe(QdsNodeId.QdsDateTime, self.on_datetime_change)
            self.client.subscribe("ns=1;s=Qdv.BooleanVector", self.on_boolean_vector_change)
            self.client.subscribe("ns=1;s=Qdv.IntegerVector", self.on_integer_vector_change)
            self.client.subscribe("ns=1;s=Qdv.FloatVector", self.on_float_vector_change)
            
            print("   ✅ All subscriptions created")
            
            print("\n3. Monitoring multiple nodes...")
            print("   📡 Waiting for data changes from all nodes...")
            print("   ⏹️  Press Ctrl+C to stop monitoring")
            
            # Monitor for a while
            while True:
                time.sleep(5)  # Check every 5 seconds
                
                # Show correlation analysis
                self.analyze_correlated_data()
                
                # Show monitoring stats
                stats = self.get_monitoring_stats()
                print(f"\n📊 Monitoring Stats:")
                print(f"   ⏱️  Elapsed time: {stats['elapsed_time']:.1f}s")
                print(f"   📈 Total updates: {stats['subscription_count']}")
                print(f"   🔢 Nodes monitored: {stats['nodes_monitored']}")
                print(f"   ⚡ Updates/second: {stats['updates_per_second']:.2f}")
                
        except KeyboardInterrupt:
            print("\n4. Stopping monitoring...")
            print("   ✅ Monitoring stopped")
            
        except Exception as e:
            print(f"❌ Error: {e}")
            
        finally:
            self.client.disconnect()
            print("✅ Disconnected from server")

def main():
    monitor = MultiNodeMonitor()
    monitor.start_monitoring()

if __name__ == "__main__":
    main()
```

## 🔧 Advanced Multiple Node Techniques

### Node Group Management

```python
class NodeGroupManager:
    """Manage groups of related nodes"""
    
    def __init__(self, client):
        self.client = client
        self.node_groups = {}
        self.group_callbacks = {}
    
    def create_group(self, group_name, node_ids, callback):
        """Create a group of nodes"""
        self.node_groups[group_name] = node_ids
        self.group_callbacks[group_name] = callback
        
        # Subscribe to all nodes in the group
        for node_id in node_ids:
            self.client.subscribe(node_id, callback)
        
        print(f"✅ Created group '{group_name}' with {len(node_ids)} nodes")
    
    def remove_group(self, group_name):
        """Remove a group of nodes"""
        if group_name in self.node_groups:
            # Note: In a real implementation, you'd need to track subscription handles
            del self.node_groups[group_name]
            del self.group_callbacks[group_name]
            print(f"✅ Removed group '{group_name}'")
    
    def list_groups(self):
        """List all node groups"""
        print("Node Groups:")
        for name, node_ids in self.node_groups.items():
            print(f"  - {name}: {len(node_ids)} nodes")
```

### Performance Monitoring

```python
class PerformanceMonitor:
    """Monitor performance of multiple node operations"""
    
    def __init__(self):
        self.update_times = {}
        self.callback_times = {}
        self.total_updates = 0
    
    def record_update(self, node_id, callback_time):
        """Record update performance"""
        self.total_updates += 1
        
        if node_id not in self.update_times:
            self.update_times[node_id] = []
        
        self.update_times[node_id].append(time.time())
        self.callback_times[node_id] = callback_time
    
    def get_performance_stats(self):
        """Get performance statistics"""
        stats = {}
        
        for node_id, times in self.update_times.items():
            if len(times) > 1:
                intervals = [times[i+1] - times[i] for i in range(len(times)-1)]
                avg_interval = sum(intervals) / len(intervals)
                stats[node_id] = {
                    "update_count": len(times),
                    "average_interval": avg_interval,
                    "callback_time": self.callback_times.get(node_id, 0)
                }
        
        return stats
```

### Data Synchronization

```python
class DataSynchronizer:
    """Synchronize data from multiple nodes"""
    
    def __init__(self):
        self.synchronized_data = {}
        self.data_lock = threading.Lock()
    
    def update_data(self, node_id, value):
        """Update synchronized data"""
        with self.data_lock:
            self.synchronized_data[node_id] = {
                "value": value,
                "timestamp": time.time()
            }
    
    def get_synchronized_snapshot(self):
        """Get a synchronized snapshot of all data"""
        with self.data_lock:
            return self.synchronized_data.copy()
    
    def find_correlations(self):
        """Find correlations between synchronized data"""
        snapshot = self.get_synchronized_snapshot()
        
        if len(snapshot) < 2:
            return None
        
        # Analyze correlations
        correlations = {}
        
        # Example: Boolean-Integer correlation
        if "BooleanVector" in snapshot and "IntegerVector" in snapshot:
            boolean_array = snapshot["BooleanVector"]["value"]
            integer_array = snapshot["IntegerVector"]["value"]
            
            # Calculate correlation
            true_indices = [i for i, x in enumerate(boolean_array) if x]
            if true_indices:
                true_integers = [integer_array[i] for i in true_indices]
                false_integers = [integer_array[i] for i in range(len(integer_array)) if not boolean_array[i]]
                
                if true_integers and false_integers:
                    correlations["boolean_integer"] = {
                        "true_avg": sum(true_integers) / len(true_integers),
                        "false_avg": sum(false_integers) / len(false_integers)
                    }
        
        return correlations
```

## 🐛 Common Issues and Solutions

### Subscription Overload

**Problem**: Too many subscriptions causing performance issues
```python
# Error: Too many subscriptions
```

**Solutions:**
1. **Limit subscriptions**: Only subscribe to necessary nodes
2. **Use appropriate intervals**: Don't subscribe too frequently
3. **Monitor performance**: Track subscription performance

### Data Synchronization Issues

**Problem**: Data from different nodes not synchronized
```python
# Data from different nodes at different times
```

**Solutions:**
1. **Use timestamps**: Track when data was received
2. **Synchronize updates**: Wait for all nodes to update
3. **Handle timing differences**: Account for different update rates

### Memory Issues

**Problem**: Memory usage increasing with multiple nodes
```python
# Memory usage keeps growing
```

**Solutions:**
1. **Limit history**: Keep only recent data
2. **Clean up old data**: Remove old data periodically
3. **Use efficient data structures**: Optimize data storage

## ✅ Best Practices

### 1. Organize Node Groups

```python
# Good - organized by function
sensor_nodes = ["ns=1;s=Qdv.FloatVector", "ns=1;s=Qdv.IntegerVector"]
control_nodes = ["ns=1;s=Qds.Boolean", "ns=1;s=Qds.Int16"]
system_nodes = ["ns=1;s=Qds.DateTime"]

# Avoid - mixed organization
all_nodes = ["ns=1;s=Qds.DateTime", "ns=1;s=Qdv.FloatVector", "ns=1;s=Qds.Boolean"]
```

### 2. Use Efficient Callbacks

```python
def efficient_callback(node, value, data):
    """Efficient callback for multiple nodes"""
    # Only process if value actually changed
    if hasattr(efficient_callback, 'last_values'):
        if efficient_callback.last_values.get(node, None) == value:
            return  # No change
    
    efficient_callback.last_values[node] = value
    
    # Process the change
    print(f"Node {node} changed: {value}")
```

### 3. Monitor Performance

```python
def monitor_performance():
    """Monitor performance of multiple node operations"""
    start_time = time.time()
    
    # Perform operations
    # ... multiple node operations ...
    
    end_time = time.time()
    processing_time = end_time - start_time
    
    if processing_time > 5.0:  # More than 5 seconds
        print(f"⚠️  Slow multiple node processing: {processing_time:.2f}s")
    else:
        print(f"✅ Fast multiple node processing: {processing_time:.2f}s")
```

### 4. Handle Errors Gracefully

```python
def safe_multi_node_operation(client, node_ids, operation):
    """Safely perform operation on multiple nodes"""
    results = {}
    
    for node_id in node_ids:
        try:
            result = operation(client, node_id)
            results[node_id] = {"success": True, "result": result}
        except Exception as e:
            results[node_id] = {"success": False, "error": str(e)}
            print(f"❌ Error with node {node_id}: {e}")
    
    return results
```

## 🎯 What You've Learned

- ✅ How to monitor multiple nodes simultaneously
- ✅ How to organize and manage multiple subscriptions
- ✅ How to analyze correlated data from multiple sources
- ✅ How to handle performance considerations
- ✅ Best practices for multiple node operations

## 🚀 Next Steps

Now that you understand multiple nodes:

1. **[Data Types](data-types.md)** - Understand all available data types
2. **[Data Analysis](../advanced/data-analysis.md)** - Statistical analysis
3. **[Production Systems](../advanced/production-systems.md)** - Real-world applications

## 📚 Related Topics

- **[API Reference](../../03-api-reference/client-api.md)** - Detailed client API
- **[Node IDs](../../03-api-reference/node-ids.md)** - All available node IDs
- **[Data Types](../../03-api-reference/data-types.md)** - Data type reference

---

**Multiple nodes working?** Great! Move on to [Data Types](data-types.md) to understand all available data types!
