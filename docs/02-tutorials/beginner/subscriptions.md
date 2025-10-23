# Subscriptions

Learn how to monitor real-time data changes using OPC-UA subscriptions.

## 🎯 Learning Objectives

- Understand how OPC-UA subscriptions work
- Learn to create and manage subscriptions
- Handle real-time data changes
- Understand subscription parameters

## 📋 Prerequisites

- Basic understanding of reading and writing data
- Server running and accessible
- Understanding of callback functions

## 📡 Understanding Subscriptions

### What are Subscriptions?

Subscriptions allow you to monitor data changes in real-time without constantly polling the server. When a value changes, the server automatically notifies your client.

### How Subscriptions Work

1. **Create Subscription**: Tell the server what data to monitor
2. **Set Callback**: Define what happens when data changes
3. **Monitor Changes**: Receive automatic notifications
4. **Clean Up**: Remove subscriptions when done

### Subscription Parameters

- **Publishing Interval**: How often to check for changes (1000ms default)
- **Sampling Interval**: How often to sample the data (1000ms default)
- **Queue Size**: How many changes to buffer (1 default)
- **Discard Oldest**: What to do when queue is full (True default)

## 🚀 Step-by-Step Tutorial

### Step 1: Connect to Server

```python
from run_client_opcua import QNetLinksOpcClient, QdsNodeId

# Create and connect client
client = QNetLinksOpcClient()
client.start()
```

### Step 2: Create a Simple Subscription

```python
def on_datetime_change(node, value, data):
    """Callback function for DateTime changes"""
    print(f"📅 DateTime changed: {value}")

# Subscribe to DateTime changes
client.subscribe(QdsNodeId.QdsDateTime, on_datetime_change)
print("✅ Subscribed to DateTime changes")
```

### Step 3: Create Array Subscriptions

```python
def on_boolean_vector_change(node, value, data):
    """Callback function for BooleanVector changes"""
    print(f"🔘 BooleanVector changed: {value}")
    print(f"   📊 Array length: {len(value)}")

def on_integer_vector_change(node, value, data):
    """Callback function for IntegerVector changes"""
    print(f"🔢 IntegerVector changed: {value}")
    print(f"   📊 Array length: {len(value)}")

# Subscribe to array changes
client.subscribe("ns=1;s=Qdv.BooleanVector", on_boolean_vector_change)
client.subscribe("ns=1;s=Qdv.IntegerVector", on_integer_vector_change)
print("✅ Subscribed to array changes")
```

### Step 4: Monitor Changes

```python
import time

# Keep the program running to receive notifications
print("Monitoring data changes... (Press Ctrl+C to stop)")
try:
    while True:
        time.sleep(1)  # Keep alive
except KeyboardInterrupt:
    print("\nStopping monitoring...")
```

## 💡 Complete Example

```python
#!/usr/bin/env python3
"""
Tutorial: OPC-UA Subscriptions
"""

import sys
import os
import time
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient, QdsNodeId

class SubscriptionMonitor:
    """Monitor OPC-UA data changes with subscriptions"""
    
    def __init__(self):
        self.client = QNetLinksOpcClient()
        self.change_count = 0
    
    def on_datetime_change(self, node, value, data):
        """Handle DateTime changes"""
        self.change_count += 1
        print(f"📅 [{self.change_count}] DateTime: {value}")
    
    def on_boolean_vector_change(self, node, value, data):
        """Handle BooleanVector changes"""
        self.change_count += 1
        print(f"🔘 [{self.change_count}] BooleanVector: {value}")
        print(f"   📊 Array length: {len(value)}")
    
    def on_integer_vector_change(self, node, value, data):
        """Handle IntegerVector changes"""
        self.change_count += 1
        print(f"🔢 [{self.change_count}] IntegerVector: {value}")
        print(f"   📊 Array length: {len(value)}")
    
    def on_float_vector_change(self, node, value, data):
        """Handle FloatVector changes"""
        self.change_count += 1
        print(f"🔢 [{self.change_count}] FloatVector: {value}")
        print(f"   📊 Array length: {len(value)}")
    
    def start_monitoring(self):
        """Start monitoring data changes"""
        print("=== Subscriptions Tutorial ===")
        print("Learning how to monitor real-time data changes")
        print()
        
        try:
            print("1. Connecting to server...")
            self.client.start()
            print("   ✅ Connected successfully!")
            
            print("\n2. Setting up subscriptions...")
            # Subscribe to DateTime
            self.client.subscribe(QdsNodeId.QdsDateTime, self.on_datetime_change)
            print("   ✅ Subscribed to DateTime")
            
            # Subscribe to BooleanVector
            self.client.subscribe("ns=1;s=Qdv.BooleanVector", self.on_boolean_vector_change)
            print("   ✅ Subscribed to BooleanVector")
            
            # Subscribe to IntegerVector
            self.client.subscribe("ns=1;s=Qdv.IntegerVector", self.on_integer_vector_change)
            print("   ✅ Subscribed to IntegerVector")
            
            # Subscribe to FloatVector
            self.client.subscribe("ns=1;s=Qdv.FloatVector", self.on_float_vector_change)
            print("   ✅ Subscribed to FloatVector")
            
            print("\n3. Monitoring data changes...")
            print("   📡 Waiting for data changes...")
            print("   💡 The server will automatically notify us of changes")
            print("   ⏹️  Press Ctrl+C to stop monitoring")
            
            # Keep monitoring
            while True:
                time.sleep(1)
                
        except KeyboardInterrupt:
            print("\n4. Stopping monitoring...")
            print("   ✅ Monitoring stopped")
            
        except Exception as e:
            print(f"❌ Error: {e}")
            
        finally:
            self.client.disconnect()
            print("✅ Disconnected from server")

def main():
    monitor = SubscriptionMonitor()
    monitor.start_monitoring()

if __name__ == "__main__":
    main()
```

## 🔧 Advanced Subscription Techniques

### Custom Subscription Parameters

```python
def create_custom_subscription(client, node_id, callback, publishing_interval=1000):
    """Create subscription with custom parameters"""
    try:
        # Create subscription with custom interval
        subscription = client.client.create_subscription(publishing_interval, callback)
        
        # Get the node
        node = client.client.get_node(node_id)
        
        # Subscribe to data changes
        handle = subscription.subscribe_data_change(node)
        
        print(f"✅ Custom subscription created for {node_id}")
        return subscription, handle
        
    except Exception as e:
        print(f"❌ Custom subscription failed: {e}")
        return None, None
```

### Subscription Management

```python
class SubscriptionManager:
    """Manage multiple subscriptions"""
    
    def __init__(self, client):
        self.client = client
        self.subscriptions = {}
        self.handles = {}
    
    def add_subscription(self, name, node_id, callback):
        """Add a new subscription"""
        try:
            subscription = self.client.client.create_subscription(1000, callback)
            node = self.client.client.get_node(node_id)
            handle = subscription.subscribe_data_change(node)
            
            self.subscriptions[name] = subscription
            self.handles[name] = handle
            
            print(f"✅ Added subscription: {name}")
            return True
            
        except Exception as e:
            print(f"❌ Failed to add subscription {name}: {e}")
            return False
    
    def remove_subscription(self, name):
        """Remove a subscription"""
        try:
            if name in self.subscriptions:
                self.subscriptions[name].delete()
                del self.subscriptions[name]
                del self.handles[name]
                print(f"✅ Removed subscription: {name}")
                return True
            else:
                print(f"❌ Subscription {name} not found")
                return False
                
        except Exception as e:
            print(f"❌ Failed to remove subscription {name}: {e}")
            return False
    
    def list_subscriptions(self):
        """List all active subscriptions"""
        print("Active subscriptions:")
        for name in self.subscriptions.keys():
            print(f"  - {name}")
```

### Data Change Analysis

```python
class DataChangeAnalyzer:
    """Analyze data changes over time"""
    
    def __init__(self):
        self.history = {}
        self.change_times = {}
    
    def analyze_change(self, node_id, value):
        """Analyze a data change"""
        current_time = time.time()
        
        # Store history
        if node_id not in self.history:
            self.history[node_id] = []
        
        self.history[node_id].append({
            'value': value,
            'timestamp': current_time
        })
        
        # Calculate change rate
        if node_id in self.change_times:
            time_diff = current_time - self.change_times[node_id]
            print(f"📊 Change rate: {1/time_diff:.2f} changes/second")
        
        self.change_times[node_id] = current_time
        
        # Keep only last 100 changes
        if len(self.history[node_id]) > 100:
            self.history[node_id] = self.history[node_id][-100:]
    
    def get_statistics(self, node_id):
        """Get statistics for a node"""
        if node_id not in self.history:
            return None
        
        history = self.history[node_id]
        if len(history) < 2:
            return None
        
        # Calculate statistics
        timestamps = [h['timestamp'] for h in history]
        intervals = [timestamps[i+1] - timestamps[i] for i in range(len(timestamps)-1)]
        
        return {
            'total_changes': len(history),
            'average_interval': sum(intervals) / len(intervals),
            'min_interval': min(intervals),
            'max_interval': max(intervals)
        }
```

## 🐛 Common Issues and Solutions

### No Data Changes Received

**Problem**: Subscriptions not receiving data
```python
# No output from subscription callbacks
```

**Solutions:**
1. **Check server simulation**: Ensure server is generating data
2. **Verify subscription setup**: Check subscription parameters
3. **Wait for changes**: Some data may not change frequently

### Subscription Errors

**Problem**: `Subscription failed`
```python
# Error: Subscription failed
```

**Solutions:**
1. **Check node ID**: Ensure correct node identifier
2. **Verify permissions**: Ensure read access to the node
3. **Check server capacity**: Too many subscriptions may cause issues

### Memory Issues

**Problem**: Memory usage increasing
```python
# Memory usage keeps growing
```

**Solutions:**
1. **Limit history size**: Keep only recent changes
2. **Remove old subscriptions**: Clean up unused subscriptions
3. **Use appropriate intervals**: Don't subscribe too frequently

## ✅ Best Practices

### 1. Handle Callback Errors

```python
def safe_callback(node, value, data):
    """Safe callback with error handling"""
    try:
        # Your callback logic here
        print(f"Data changed: {value}")
    except Exception as e:
        print(f"Callback error: {e}")
```

### 2. Use Appropriate Intervals

```python
# Good - reasonable interval
subscription = client.client.create_subscription(1000, callback)  # 1 second

# Avoid - too frequent
subscription = client.client.create_subscription(100, callback)  # 100ms
```

### 3. Clean Up Subscriptions

```python
def cleanup_subscriptions(client):
    """Clean up all subscriptions"""
    try:
        # Remove all subscriptions
        for handle in client.subscriptions:
            client.subscriptions[handle]['subscription'].delete()
        
        client.subscriptions.clear()
        print("✅ All subscriptions cleaned up")
        
    except Exception as e:
        print(f"❌ Cleanup error: {e}")
```

### 4. Monitor Subscription Health

```python
def check_subscription_health(client):
    """Check if subscriptions are working"""
    active_count = len(client.subscriptions)
    print(f"Active subscriptions: {active_count}")
    
    if active_count == 0:
        print("⚠️  No active subscriptions")
    else:
        print("✅ Subscriptions are active")
```

## 🎯 What You've Learned

- ✅ How to create and manage subscriptions
- ✅ How to handle real-time data changes
- ✅ How to work with different data types in subscriptions
- ✅ How to analyze data changes over time
- ✅ Best practices for subscription management

## 🚀 Next Steps

Now that you understand subscriptions:

1. **[Working with Arrays](../intermediate/working-with-arrays.md)** - Advanced array handling
2. **[Multiple Nodes](../intermediate/multiple-nodes.md)** - Monitor multiple nodes
3. **[Data Analysis](../advanced/data-analysis.md)** - Statistical analysis

## 📚 Related Topics

- **[API Reference](../../03-api-reference/client-api.md)** - Detailed client API
- **[Node IDs](../../03-api-reference/node-ids.md)** - All available node IDs
- **[Data Types](../../03-api-reference/data-types.md)** - Data type reference

---

**Subscriptions working?** Great! You've completed the beginner tutorials. Move on to [Working with Arrays](../intermediate/working-with-arrays.md) for intermediate topics!
