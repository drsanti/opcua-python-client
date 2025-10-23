# Best Practices

Development guidelines and recommendations for working with the OPC-UA server and client.

## 🔧 Client Development

### 1. Connection Management

**Always use try-catch blocks**:
```python
try:
    client.start()
    # Do your work
except Exception as e:
    print(f"Connection failed: {e}")
finally:
    client.disconnect()
```

**Check connection status**:
```python
if client.client:
    # Safe to perform operations
    pass
else:
    print("Not connected!")
```

### 2. Error Handling

**Handle errors gracefully**:
```python
def safe_operation(operation, *args, **kwargs):
    """Safely perform an operation with error handling"""
    try:
        return operation(*args, **kwargs)
    except Exception as e:
        print(f"Operation failed: {e}")
        return None
```

**Validate data before operations**:
```python
def validate_data(value, expected_type):
    """Validate data before processing"""
    if not isinstance(value, expected_type):
        raise TypeError(f"Expected {expected_type}, got {type(value)}")
    return True
```

### 3. Resource Management

**Always disconnect when done**:
```python
def cleanup_client(client):
    """Clean up client resources"""
    try:
        # Remove subscriptions
        for handle in client.subscriptions:
            client.subscriptions[handle]['subscription'].delete()
        
        # Disconnect
        client.disconnect()
        print("✅ Client cleaned up")
        
    except Exception as e:
        print(f"❌ Cleanup error: {e}")
```

**Use context managers**:
```python
class OPCUAClient:
    def __enter__(self):
        self.client = QNetLinksOpcClient()
        self.client.start()
        return self.client
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        self.client.disconnect()

# Usage
with OPCUAClient() as client:
    # Client automatically connects and disconnects
    pass
```

## 📊 Data Handling

### 1. Data Type Safety

**Use appropriate data types**:
```python
# Good - correct types
boolean_value = True
integer_value = 42
float_value = 3.14

# Avoid - mixed types
mixed_value = "42"  # String instead of integer
```

**Validate data types**:
```python
def safe_write(node, value, expected_type):
    """Safely write value with type validation"""
    try:
        if not isinstance(value, expected_type):
            raise TypeError(f"Expected {expected_type}, got {type(value)}")
        
        node.write_value(value)
        return True
        
    except Exception as e:
        print(f"Write error: {e}")
        return False
```

### 2. Array Operations

**Validate array size**:
```python
def validate_array(array, expected_length):
    """Validate array size before processing"""
    if len(array) != expected_length:
        raise ValueError(f"Expected {expected_length} elements, got {len(array)}")
    return True
```

**Handle array operations safely**:
```python
def safe_array_operation(array, operation):
    """Safely perform array operation"""
    try:
        if not isinstance(array, list):
            raise TypeError("Expected list")
        
        return operation(array)
        
    except Exception as e:
        print(f"Array operation error: {e}")
        return None
```

### 3. Performance Optimization

**Cache node references**:
```python
# Good - cache node references
datetime_node = client.client.get_node("ns=1;s=Qds.DateTime")
for i in range(10):
    value = datetime_node.get_value()  # Reuse node reference

# Avoid - create new node reference each time
for i in range(10):
    value = client.client.get_node("ns=1;s=Qds.DateTime").get_value()  # Inefficient
```

**Use appropriate intervals**:
```python
# Good - reasonable interval
subscription = client.client.create_subscription(1000, callback)  # 1 second

# Avoid - too frequent
subscription = client.client.create_subscription(100, callback)  # 100ms
```

## 🔄 Subscription Management

### 1. Subscription Best Practices

**Handle subscription errors**:
```python
def safe_callback(node, value, data):
    """Safe callback with error handling"""
    try:
        # Your callback logic here
        print(f"Data changed: {value}")
    except Exception as e:
        print(f"Callback error: {e}")
```

**Monitor subscription health**:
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

### 2. Performance Considerations

**Limit subscription count**:
```python
# Good - reasonable number of subscriptions
MAX_SUBSCRIPTIONS = 10
if len(client.subscriptions) >= MAX_SUBSCRIPTIONS:
    print("⚠️  Too many subscriptions")
    return False
```

**Use appropriate intervals**:
```python
# Good - reasonable interval
subscription = client.client.create_subscription(1000, callback)  # 1 second

# Avoid - too frequent
subscription = client.client.create_subscription(100, callback)  # 100ms
```

## 🐛 Error Handling

### 1. Common Error Patterns

**Connection errors**:
```python
def handle_connection_error(e):
    """Handle connection errors"""
    if "Connection refused" in str(e):
        print("❌ Server not running")
    elif "Timeout" in str(e):
        print("❌ Connection timeout")
    else:
        print(f"❌ Connection error: {e}")
```

**Data errors**:
```python
def handle_data_error(e):
    """Handle data errors"""
    if "Node not found" in str(e):
        print("❌ Node does not exist")
    elif "Permission denied" in str(e):
        print("❌ No write permission")
    else:
        print(f"❌ Data error: {e}")
```

### 2. Error Recovery

**Implement retry logic**:
```python
def retry_operation(operation, max_retries=3):
    """Retry operation with exponential backoff"""
    for attempt in range(max_retries):
        try:
            return operation()
        except Exception as e:
            if attempt < max_retries - 1:
                time.sleep(2 ** attempt)  # Exponential backoff
                continue
            else:
                raise e
```

**Handle partial failures**:
```python
def safe_batch_operation(client, operations):
    """Safely perform batch operations"""
    results = {}
    
    for name, operation in operations.items():
        try:
            result = operation(client)
            results[name] = {"success": True, "result": result}
        except Exception as e:
            results[name] = {"success": False, "error": str(e)}
    
    return results
```

## 🔒 Security Considerations

### 1. Development vs Production

**Development mode** (current setup):
- No security policies
- No authentication
- No encryption
- Open access

**Production recommendations**:
- Enable security policies
- Implement authentication
- Use encrypted connections
- Configure access controls

### 2. Network Security

**Firewall configuration**:
```bash
# Allow OPC-UA traffic
ufw allow 9999/tcp
ufw allow 9990/tcp
```

**Network isolation**:
```bash
# Use Docker networks for isolation
docker network create opcua-network
docker run --network opcua-network opc-server
```

## 📈 Performance Optimization

### 1. Connection Optimization

**Reuse connections**:
```python
# Good - reuse connection
client = QNetLinksOpcClient()
client.start()
# ... multiple operations ...
client.disconnect()

# Avoid - create new connection each time
for operation in operations:
    client = QNetLinksOpcClient()
    client.start()
    # ... operation ...
    client.disconnect()
```

**Batch operations**:
```python
# Good - batch operations
def batch_read(client, node_ids):
    """Read multiple nodes in batch"""
    results = {}
    for node_id in node_ids:
        try:
            node = client.client.get_node(node_id)
            results[node_id] = node.get_value()
        except Exception as e:
            results[node_id] = None
    return results
```

### 2. Memory Management

**Limit data history**:
```python
class DataHistory:
    def __init__(self, max_size=100):
        self.max_size = max_size
        self.history = []
    
    def add(self, value):
        """Add value to history"""
        self.history.append(value)
        if len(self.history) > self.max_size:
            self.history = self.history[-self.max_size:]
```

**Clean up resources**:
```python
def cleanup_resources(client):
    """Clean up all resources"""
    try:
        # Remove subscriptions
        for handle in client.subscriptions:
            client.subscriptions[handle]['subscription'].delete()
        
        # Clear history
        client.data_history.clear()
        
        # Disconnect
        client.disconnect()
        
    except Exception as e:
        print(f"Cleanup error: {e}")
```

## 📚 Related Documentation

- **[Glossary](glossary.md)** - OPC-UA terminology
- **[FAQ](faq.md)** - Frequently asked questions
- **[Tutorials](../02-tutorials/README.md)** - Hands-on learning guides
- **[API Reference](../03-api-reference/README.md)** - Complete API documentation

---

**Need more details?** Check the [Glossary](glossary.md) for terminology or the [FAQ](faq.md) for common questions!
