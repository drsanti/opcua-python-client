# Your First OPC-UA Connection

This guide will walk you through making your first connection to the OPC-UA server and reading data. Perfect for beginners!

## 🎯 What You'll Learn

- How to start the OPC-UA server
- How to connect with a Python client
- How to read your first data values
- Basic error handling

## 🚀 Step 1: Start the Server

### Start the Docker Container
```bash
docker run -d --name opc-server -p 9999:9999 -p 9990:9990 drsanti/qnetlinks-opc-server:latest
```

**What this does:**
- Downloads and runs the OPC-UA server in a Docker container
- Maps port 9999 for OPC-UA connections
- Maps port 9990 for REST API access
- Names the container "opc-server"

### Verify Server is Running
```bash
# Check if container is running
docker ps

# You should see something like:
# CONTAINER ID   IMAGE                    COMMAND   CREATED   STATUS   PORTS
# abc123def456   drsanti/qnetlinks-opc-server:latest    ...       1 min ago Up 1 min  0.0.0.0:9999->9999/tcp, 0.0.0.0:9990->9990/tcp
```

## 🐍 Step 2: Set Up Python Client

### Navigate to Client Directory
```bash
cd opcua-python-client
```

### Activate Virtual Environment
```bash
# Windows (Command Prompt):
venv\Scripts\activate

# Windows (PowerShell):
venv\Scripts\activate.bat

# macOS/Linux:
source venv/bin/activate
```

### Verify Python Environment
```bash
# Check Python version (should be 3.7+)
python --version

# Check if OPC-UA library is installed
python -c "import opcua; print('OPC-UA library ready!')"
```

## 🔌 Step 3: Make Your First Connection

### Run the Basic Connection Example
```bash
cd examples
python 01_basic_connection.py
```

### Expected Output
```
=== Example 1: Basic OPC UA Connection ===
This example shows how to connect and read a single value

1. Connecting to OPC UA server...
   [OK] Connected successfully!

2. Reading DateTime value...
   [INFO] Current DateTime: 2025-01-23 15:26:44.938000

3. Reading Int16 value...
   [INFO] Int16 value: 42

✅ Example completed successfully!
```

## 📊 Step 4: Understanding the Connection

### What Just Happened?

1. **Connection**: The client connected to `opc.tcp://127.0.0.1:9999`
2. **Authentication**: No security (development mode)
3. **Data Reading**: Retrieved current timestamp and integer value
4. **Disconnection**: Cleanly closed the connection

### Server Endpoints

- **OPC-UA Endpoint**: `opc.tcp://localhost:9999`
- **REST API**: `http://localhost:9990`
- **Security**: None (for development/testing)

## 🔍 Step 5: Explore More Examples

### Try Different Examples
```bash
# Real-time data monitoring
python 02_subscribe_to_data.py

# Writing values to the server
python 03_write_values.py

# Working with arrays
python 06_simulated_data_types.py
```

## 🐛 Troubleshooting Your First Connection

### Common Issues

#### 1. "Connection failed" Error
```
Error: Could not connect to OPC UA server
```

**Solutions:**
- Ensure Docker container is running: `docker ps`
- Check if server is accessible: `telnet localhost 9999`
- Restart the container: `docker restart opc-server`

#### 2. "Module not found" Error
```
ModuleNotFoundError: No module named 'opcua'
```

**Solutions:**
- Activate virtual environment: `.\activate.bat` (Windows) or `source venv/bin/activate` (Linux/macOS)
- Install dependencies: `pip install -r requirements.txt`

#### 3. "Permission denied" Error
```
Error: Permission denied for node
```

**Solutions:**
- This is normal for some nodes - try different examples
- Check if the server is fully initialized (wait a few seconds)

### Debug Commands

```bash
# Check Docker container status
docker ps

# View server logs
docker logs opc-server

# Test port connectivity
telnet localhost 9999  # Should connect
telnet localhost 9990  # Should connect

# Check Python environment
python -c "import sys; print(sys.path)"
```

## ✅ Success Checklist

- [ ] Docker container is running (`docker ps` shows the container)
- [ ] Can connect to port 9999 (`telnet localhost 9999` works)
- [ ] Python virtual environment is activated
- [ ] OPC-UA library imports without errors
- [ ] Basic connection example runs successfully
- [ ] Can read DateTime and other values

## 🎯 Next Steps

Now that you've made your first connection:

1. **[Tutorials](../02-tutorials/README.md)** - Learn OPC-UA concepts step by step
2. **[API Reference](../03-api-reference/README.md)** - Understand the client API
3. **[Examples](../05-examples/README.md)** - Explore all available examples

## 🆘 Still Having Issues?

- Check the [Troubleshooting Guide](troubleshooting.md) for detailed solutions
- Visit the [FAQ](../06-reference/faq.md) for common questions
- Review the [Best Practices](../06-reference/best-practices.md) for development tips

---

**Connection successful?** Great! Move on to the [Tutorials](../02-tutorials/README.md) to learn more about OPC-UA!
