# Connecting to Server

Learn how to establish a connection to the OPC-UA server and understand the connection process.

## 🎯 Learning Objectives

- Understand how OPC-UA connections work
- Learn to establish a connection to the server
- Handle connection errors gracefully
- Understand connection parameters and options

## 📋 Prerequisites

- OPC-UA server running (see [Getting Started](../../01-getting-started/README.md))
- Python environment set up
- Basic understanding of Python

## 🔌 Understanding OPC-UA Connections

### What is an OPC-UA Connection?

An OPC-UA connection is a communication channel between a client (your Python program) and a server (the OPC-UA server). It allows you to:
- Read data from the server
- Write data to the server
- Subscribe to real-time data changes
- Browse the server's data structure

### Connection Parameters

- **Endpoint URL**: `opc.tcp://127.0.0.1:9999/QNetLinks/opc-ua/server`
- **Security Policy**: None (for development)
- **Security Mode**: None (for development)
- **Session Timeout**: 60000ms (1 minute)

## 🚀 Step-by-Step Tutorial

### Step 1: Import Required Libraries

```python
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient
```

### Step 2: Create a Client Instance

```python
# Create the OPC-UA client
client = QNetLinksOpcClient()

# The client is configured with default settings:
# - Endpoint: opc.tcp://127.0.0.1:9999/QNetLinks/opc-ua/server
# - Security: None (for development)
# - Timeout: Default OPC-UA timeout
```

### Step 3: Establish Connection

```python
try:
    print("Connecting to OPC-UA server...")
    client.start()
    print("✅ Connected successfully!")
    
    # Your connection is now active
    # You can read, write, and subscribe to data
    
except Exception as e:
    print(f"❌ Connection failed: {e}")
    # Handle connection errors
```

### Step 4: Verify Connection

```python
# Check if client is connected
if client.client:
    print("✅ Client is connected and ready")
    print(f"Endpoint: {client.endpoint_url}")
else:
    print("❌ Client is not connected")
```

### Step 5: Disconnect Properly

```python
# Always disconnect when done
client.disconnect()
print("Disconnected from server")
```

## 💡 Complete Example

Here's a complete working example:

```python
#!/usr/bin/env python3
"""
Tutorial: Connecting to OPC-UA Server
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient

def main():
    print("=== OPC-UA Connection Tutorial ===")
    print("Learning how to connect to the server")
    print()
    
    # Create client instance
    client = QNetLinksOpcClient()
    
    try:
        # Step 1: Connect to server
        print("1. Connecting to OPC-UA server...")
        client.start()
        print("   ✅ Connected successfully!")
        
        # Step 2: Verify connection
        print("2. Verifying connection...")
        if client.client:
            print("   ✅ Client is connected and ready")
            print(f"   📍 Endpoint: {client.endpoint_url}")
        else:
            print("   ❌ Client is not connected")
            return
        
        # Step 3: Connection is ready for operations
        print("3. Connection established!")
        print("   🎯 Ready to read, write, and subscribe to data")
        
    except Exception as e:
        print(f"   ❌ Connection failed: {e}")
        print("   💡 Check that the server is running")
        print("   💡 Verify Docker container is active")
        
    finally:
        # Step 4: Always disconnect
        print("4. Disconnecting...")
        client.disconnect()
        print("   ✅ Disconnected successfully")

if __name__ == "__main__":
    main()
```

## 🔧 Connection Options

### Custom Endpoint

```python
# Connect to a different server
client = QNetLinksOpcClient("opc.tcp://192.168.1.100:9999")

# Or with custom path
client = QNetLinksOpcClient("opc.tcp://localhost:9999/custom/path")
```

### Connection with Callback

```python
def on_connected(client_instance):
    print("Connection established!")
    # Do something when connected
    pass

client = QNetLinksOpcClient()
client.start(on_connected)
```

## 🐛 Common Issues and Solutions

### Connection Refused

**Problem**: `Connection refused`
```python
# Error: Could not connect to OPC UA server
```

**Solutions:**
1. **Check server is running**:
   ```bash
   docker ps | grep opc-server
   ```

2. **Test port connectivity**:
   ```bash
   telnet localhost 9999
   ```

3. **Restart server**:
   ```bash
   docker restart opc-server
   ```

### Timeout Errors

**Problem**: Connection times out
```python
# Error: Connection timeout
```

**Solutions:**
1. **Check network connectivity**
2. **Verify firewall settings**
3. **Try different endpoint URL**

### Authentication Errors

**Problem**: Authentication failed
```python
# Error: Authentication failed
```

**Solutions:**
1. **Check security settings** (should be None for development)
2. **Verify server configuration**
3. **Check certificate settings**

## ✅ Best Practices

### 1. Always Use Try-Catch

```python
try:
    client.start()
    # Do your work here
except Exception as e:
    print(f"Connection failed: {e}")
finally:
    client.disconnect()
```

### 2. Check Connection Status

```python
if client.client:
    # Safe to perform operations
    pass
else:
    print("Not connected!")
```

### 3. Handle Disconnection Gracefully

```python
def cleanup():
    if client.client:
        client.disconnect()
        print("Disconnected")

# Use in finally block or signal handlers
```

### 4. Use Context Managers (Advanced)

```python
class OPCUAClient:
    def __enter__(self):
        self.client = QNetLinksOpcClient()
        self.client.start()
        return self.client
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        self.client.disconnect()

# Usage:
with OPCUAClient() as client:
    # Client automatically connects and disconnects
    pass
```

## 🎯 What You've Learned

- ✅ How OPC-UA connections work
- ✅ How to establish a connection
- ✅ How to handle connection errors
- ✅ How to verify connection status
- ✅ How to disconnect properly
- ✅ Best practices for connection management

## 🚀 Next Steps

Now that you can connect to the server:

1. **[Reading Data](reading-data.md)** - Learn to read values from nodes
2. **[Writing Data](writing-data.md)** - Learn to write values to nodes
3. **[Subscriptions](subscriptions.md)** - Learn to monitor real-time changes

## 📚 Related Topics

- **[API Reference](../../03-api-reference/client-api.md)** - Detailed client API
- **[Server Guide](../../04-server-guide/README.md)** - Understanding the server
- **[Troubleshooting](../../01-getting-started/troubleshooting.md)** - Common issues

---

**Connection successful?** Great! Move on to [Reading Data](reading-data.md) to learn how to read values from the server!
