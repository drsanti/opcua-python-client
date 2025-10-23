# Examples Guide

Detailed guide on how to run and understand all the OPC-UA Python examples.

## 🚀 Quick Start

### 1. Start the Server

```bash
# Run the OPC-UA server
docker run -d --name opc-server -p 9999:9999 -p 9990:9990 drsanti/qnetlinks-opc-server:latest

# Verify server is running
docker ps
```

### 2. Set Up Python Environment

```bash
# Navigate to client directory
cd opcua-python-client

# Activate virtual environment
.\activate.bat  # Windows
# or
source venv/bin/activate  # Linux/macOS

# Install dependencies
pip install -r requirements.txt
```

### 3. Run Examples

```bash
# Navigate to examples directory
cd examples

# Run a specific example
python 01_basic_connection.py

# Run all examples
python test_examples.py
```

## 📚 Example Descriptions

### Beginner Examples

#### 01_basic_connection.py
**What it does**: Connects to the server and reads a single value  
**What you'll learn**: Basic connection, reading values, error handling  
**Difficulty**: ⭐ (Beginner)  
**Run time**: ~5 seconds  

**Key concepts**:
- Creating OPC-UA client
- Connecting to server
- Reading node values
- Basic error handling
- Disconnecting properly

#### 02_subscribe_to_data.py
**What it does**: Subscribes to real-time data changes  
**What you'll learn**: Subscriptions, callbacks, real-time monitoring  
**Difficulty**: ⭐⭐ (Beginner)  
**Run time**: ~10 seconds  

**Key concepts**:
- Creating subscriptions
- Handling data change callbacks
- Real-time data monitoring
- Subscription management

#### 03_write_values.py
**What it does**: Writes values to OPC-UA nodes  
**What you'll learn**: Writing single values, writing arrays, write operations  
**Difficulty**: ⭐⭐ (Beginner)  
**Run time**: ~5 seconds  

**Key concepts**:
- Writing single values
- Writing array values
- Data type validation
- Write error handling

### Intermediate Examples

#### 04_monitor_multiple_nodes.py
**What it does**: Monitors multiple nodes simultaneously  
**What you'll learn**: Multiple subscriptions, data organization, different data types  
**Difficulty**: ⭐⭐⭐ (Intermediate)  
**Run time**: ~15 seconds  

**Key concepts**:
- Multiple node monitoring
- Data correlation
- Performance considerations
- Subscription management

#### 06_simulated_data_types.py
**What it does**: Works with various simulated data types  
**What you'll learn**: Different data types, arrays, data formats  
**Difficulty**: ⭐⭐ (Intermediate)  
**Run time**: ~10 seconds  

**Key concepts**:
- Data type handling
- Array operations
- Data validation
- Type conversions

#### 07_monitor_simulated_arrays.py
**What it does**: Monitors simulated array data that changes over time  
**What you'll learn**: Array subscriptions, changing data, pattern analysis  
**Difficulty**: ⭐⭐⭐ (Intermediate)  
**Run time**: ~20 seconds  

**Key concepts**:
- Array data monitoring
- Pattern analysis
- Statistical operations
- Real-time array updates

### Advanced Examples

#### 05_advanced_usage.py
**What it does**: Complete OPC-UA client with all features  
**What you'll learn**: Complete application, error handling, threading, cleanup  
**Difficulty**: ⭐⭐⭐⭐ (Advanced)  
**Run time**: ~30 seconds  

**Key concepts**:
- Advanced client features
- Threading and concurrency
- Error handling and recovery
- Resource management

#### 08_data_analysis.py
**What it does**: Collects and analyzes simulated data with statistics  
**What you'll learn**: Data collection, statistics, pattern detection  
**Difficulty**: ⭐⭐⭐⭐ (Advanced)  
**Run time**: ~60 seconds  

**Key concepts**:
- Statistical analysis
- Data collection
- Pattern detection
- Performance monitoring

#### 09_write_simulated_data.py
**What it does**: Writes values to simulated data nodes  
**What you'll learn**: Writing to arrays, modifying simulated data, write permissions  
**Difficulty**: ⭐⭐⭐ (Intermediate)  
**Run time**: ~15 seconds  

**Key concepts**:
- Write operations
- Data modification
- Permission handling
- Write validation

#### 10_complete_simulation_demo.py
**What it does**: Complete simulation scenario with all features  
**What you'll learn**: Production-ready client, comprehensive monitoring, real-world scenarios  
**Difficulty**: ⭐⭐⭐⭐⭐ (Expert)  
**Run time**: ~120 seconds  

**Key concepts**:
- Production systems
- Comprehensive monitoring
- Real-world scenarios
- System integration

## 🔧 Running Examples

### Method 1: Direct Python Execution

```bash
# Navigate to examples directory
cd opcua-python-client/examples

# Run any example directly
python 01_basic_connection.py
python 02_subscribe_to_data.py
python 03_write_values.py
# ... and so on
```

### Method 2: Using the Batch Script (Windows)

```bash
# Run a specific example
run_example.bat 1    # Basic Connection
run_example.bat 2    # Subscribe to Data
run_example.bat 3    # Write Values
# ... and so on for examples 4-10

# See all available examples
run_example.bat
```

### Method 3: Test All Examples

```bash
# Run the test script to verify all examples
python test_examples.py
```

## 📊 Example Outputs

### Example 1: Basic Connection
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

### Example 2: Subscribe to Data
```
=== Example 2: Subscribe to Data ===
This example shows how to subscribe to real-time data changes

1. Connecting to OPC UA server...
   [OK] Connected successfully!

2. Setting up subscription...
   [OK] Subscribed to DateTime changes

3. Monitoring data changes...
   📊 Data received: DateTime = 2025-01-23 15:26:45.123000
   📊 Data received: DateTime = 2025-01-23 15:26:48.456000
   📊 Data received: DateTime = 2025-01-23 15:26:51.789000
```

### Example 3: Write Values
```
=== Example 3: Write Values ===
This example shows how to write values to OPC-UA nodes

1. Connecting to OPC UA server...
   [OK] Connected successfully!

2. Writing single values...
   [OK] Boolean value written: True
   [OK] Int16 value written: 42

3. Writing array values...
   [OK] BooleanVector written: [True, False, True, False, True]
   [OK] IntegerVector written: [10, 20, 30, 40, 50]

✅ Example completed successfully!
```

## 🐛 Troubleshooting Examples

### Common Issues

#### Connection Failed
```
Error: Could not connect to OPC UA server
```

**Solutions**:
1. **Check server is running**:
   ```bash
   docker ps | grep opc-server
   ```

2. **Check server logs**:
   ```bash
   docker logs opc-server
   ```

3. **Test connectivity**:
   ```bash
   telnet localhost 9999
   ```

#### Module Not Found
```
ModuleNotFoundError: No module named 'opcua'
```

**Solutions**:
1. **Activate virtual environment**:
   ```bash
   .\activate.bat  # Windows
   source venv/bin/activate  # Linux/macOS
   ```

2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

#### Permission Denied
```
Error: Permission denied for node
```

**Solutions**:
1. **Check if node is writable** (some nodes are read-only)
2. **Try different examples**
3. **Check server permissions**

### Debug Mode

```bash
# Set debug environment variable
set OPCUA_DEBUG=1
python 01_basic_connection.py
```

## 🔧 Advanced Usage

### Custom Configuration

You can modify the server URL in each example by editing the `QNetLinksOpcClient()` initialization:

```python
# Default endpoint
client = QNetLinksOpcClient()

# Custom endpoint
client = QNetLinksOpcClient("opc.tcp://192.168.1.100:9999")
```

### Performance Testing

```bash
# Run the test script to verify all examples
python test_examples.py
```

### Running Multiple Examples

```bash
# Run examples in sequence
for i in {1..10}; do python 0$i_*.py; done
```

## 📚 Related Documentation

- **[Tutorials](../02-tutorials/README.md)** - Hands-on learning guides
- **[API Reference](../03-api-reference/README.md)** - Complete API documentation
- **[Server Guide](../04-server-guide/README.md)** - Server architecture and setup
- **[Reference](../06-reference/README.md)** - Glossary and best practices

## 🆘 Need Help?

- **Example Issues**: Check the [Troubleshooting Guide](../01-getting-started/troubleshooting.md)
- **Learning Questions**: Visit the [Tutorials](../02-tutorials/README.md) section
- **API Questions**: Check the [API Reference](../03-api-reference/README.md)
- **General Help**: Visit the [FAQ](../06-reference/faq.md)

---

**Ready to run examples?** Start with [Example 1: Basic Connection](../../opcua-python-client/examples/01_basic_connection.py)!
