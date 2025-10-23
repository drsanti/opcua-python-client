# Examples

Complete working examples for the OPC-UA server and Python client.

## 📚 Available Examples

### Python Client Examples

The `opcua-python-client/examples/` directory contains 10 progressive examples:

1. **[01_basic_connection.py](../../opcua-python-client/examples/01_basic_connection.py)** - Basic connection and reading
2. **[02_subscribe_to_data.py](../../opcua-python-client/examples/02_subscribe_to_data.py)** - Real-time data subscriptions
3. **[03_write_values.py](../../opcua-python-client/examples/03_write_values.py)** - Writing values to nodes
4. **[04_monitor_multiple_nodes.py](../../opcua-python-client/examples/04_monitor_multiple_nodes.py)** - Multiple node monitoring
5. **[05_advanced_usage.py](../../opcua-python-client/examples/05_advanced_usage.py)** - Advanced features and threading
6. **[06_simulated_data_types.py](../../opcua-python-client/examples/06_simulated_data_types.py)** - Working with simulated data types
7. **[07_monitor_simulated_arrays.py](../../opcua-python-client/examples/07_monitor_simulated_arrays.py)** - Array data monitoring
8. **[08_data_analysis.py](../../opcua-python-client/examples/08_data_analysis.py)** - Statistical analysis and trends
9. **[09_write_simulated_data.py](../../opcua-python-client/examples/09_write_simulated_data.py)** - Write operations with monitoring
10. **[10_complete_simulation_demo.py](../../opcua-python-client/examples/10_complete_simulation_demo.py)** - Complete production system

## 🚀 Quick Start

### Prerequisites

1. **Start the OPC-UA server**:
   ```bash
   docker run -d --name opc-server -p 9999:9999 -p 9990:9990 drsanti/qnetlinks-opc-server:latest
   ```

2. **Set up Python environment**:
   ```bash
   cd opcua-python-client
   .\activate.bat  # Windows
   # or
   source venv/bin/activate  # Linux/macOS
   ```

### Running Examples

**Run a specific example**:
```bash
cd opcua-python-client/examples
python 01_basic_connection.py
```

**Run all examples**:
```bash
cd opcua-python-client/examples
python test_examples.py
```

**Use the batch script (Windows)**:
```bash
cd opcua-python-client/examples
run_example.bat 1    # Basic Connection
run_example.bat 2    # Subscribe to Data
# ... and so on
```

## 📖 Learning Path

### Beginner Level (Start Here!)

1. **[Basic Connection](01_basic_connection.py)** - Learn to connect and read values
2. **[Subscribe to Data](02_subscribe_to_data.py)** - Learn real-time data monitoring
3. **[Write Values](03_write_values.py)** - Learn to write values to nodes

### Intermediate Level

4. **[Monitor Multiple Nodes](04_monitor_multiple_nodes.py)** - Learn to monitor multiple nodes
5. **[Advanced Usage](05_advanced_usage.py)** - Learn advanced features and threading
6. **[Simulated Data Types](06_simulated_data_types.py)** - Learn to work with different data types
7. **[Monitor Simulated Arrays](07_monitor_simulated_arrays.py)** - Learn array data monitoring

### Advanced Level

8. **[Data Analysis](08_data_analysis.py)** - Learn statistical analysis and trends
9. **[Write Simulated Data](09_write_simulated_data.py)** - Learn write operations with monitoring
10. **[Complete Simulation Demo](10_complete_simulation_demo.py)** - Learn complete production systems

## 🔧 Example Features

### What Each Example Teaches

| Example | Connection | Reading | Writing | Subscribing | Error Handling | Threading |
|---------|------------|---------|---------|-------------|----------------|-----------|
| 01 | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ |
| 02 | ✅ | ❌ | ❌ | ✅ | ✅ | ❌ |
| 03 | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ |
| 04 | ✅ | ❌ | ❌ | ✅ | ✅ | ❌ |
| 05 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 06 | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ |
| 07 | ✅ | ❌ | ❌ | ✅ | ✅ | ❌ |
| 08 | ✅ | ❌ | ❌ | ✅ | ✅ | ❌ |
| 09 | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| 10 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

### Data Types Covered

| Data Type | Examples | Coverage |
|-----------|----------|----------|
| **DateTime** | 01, 02, 06, 08, 10 | ✅ Complete |
| **BooleanVector** | 06, 07, 08, 09, 10 | ✅ Complete |
| **IntegerVector** | 06, 07, 08, 09, 10 | ✅ Complete |
| **FloatVector** | 06, 07, 08, 09, 10 | ✅ Complete |

## 🐛 Troubleshooting Examples

### Common Issues

**Connection Failed**:
```bash
# Check server is running
docker ps

# Check server logs
docker logs opc-server

# Test connectivity
telnet localhost 9999
```

**Module Not Found**:
```bash
# Activate virtual environment
.\activate.bat  # Windows
source venv/bin/activate  # Linux/macOS

# Install dependencies
pip install -r requirements.txt
```

**Permission Denied**:
```bash
# Check if node is writable
# Some nodes may be read-only
# Try different examples
```

### Debug Mode

```bash
# Set debug environment variable
set OPCUA_DEBUG=1
python 01_basic_connection.py
```

## 📊 Example Outputs

### Example 1: Basic Connection
```
=== Example 1: Basic OPC UA Connection ===
1. Connecting to OPC UA server...
2. Reading DateTime value...
DateTime: 2025-01-23 15:26:44.938000
3. Disconnecting...
✅ Example completed successfully!
```

### Example 2: Subscribe to Data
```
=== Example 2: Subscribe to Data ===
1. Connecting to OPC UA server...
2. Setting up subscription...
3. Monitoring data changes...
📊 Data received: DateTime = 2025-01-23 15:26:45.123000
📊 Data received: DateTime = 2025-01-23 15:26:48.456000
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
