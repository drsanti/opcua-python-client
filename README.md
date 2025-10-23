# OPC-UA Server Docker Project

[![Docker](https://img.shields.io/badge/Docker-Ready-blue?logo=docker)](https://www.docker.com/)
[![Python](https://img.shields.io/badge/Python-3.7+-green?logo=python)](https://www.python.org/)
[![OPC-UA](https://img.shields.io/badge/OPC--UA-Industrial-orange)](https://opcfoundation.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A comprehensive OPC-UA server implementation with Docker containerization and Python client examples for industrial automation and IoT applications.

## 🌟 Features

- **Docker-ready OPC-UA Server** with RESTful API
- **10 Progressive Python Examples** from beginner to advanced
- **Complete Documentation** with tutorials and API reference
- **Real-time Data Simulation** for testing and development
- **Industrial Data Models** with multiple data types

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/drsanti/opcua-python-client.git
cd opcua-python-client
```

### 2. Run the OPC-UA Server
```bash
docker run -d --name opc-server -p 9999:9999 -p 9990:9990 drsanti/qnetlinks-opc-server:latest
```

### 3. Connect with Python Client
```bash
cd opcua-python-client

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows (Command Prompt)
venv\Scripts\activate

# Windows (PowerShell)
venv\Scripts\activate.bat

# macOS/Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run example
python examples/10_complete_simulation_demo.py
```

## 📚 Documentation

### Getting Started
- **[Installation Guide](docs/01-getting-started/installation.md)** - Set up Docker and Python environment
- **[First Connection](docs/01-getting-started/first-connection.md)** - Connect to the server and read your first data
- **[Command-Line Tools](docs/01-getting-started/command-line-tools.md)** - Use built-in OPC-UA tools for testing
- **[Troubleshooting](docs/01-getting-started/troubleshooting.md)** - Solve common problems

### Tutorials
- **[Beginner Tutorials](docs/02-tutorials/beginner/)** - Learn OPC-UA basics step by step
- **[Intermediate Tutorials](docs/02-tutorials/intermediate/)** - Advanced concepts and techniques
- **[Advanced Tutorials](docs/02-tutorials/advanced/)** - Production-ready applications

### API Reference
- **[Client API](docs/03-api-reference/client-api.md)** - Complete client API documentation
- **[Node IDs](docs/03-api-reference/node-ids.md)** - All available node identifiers
- **[Data Types](docs/03-api-reference/data-types.md)** - Data type reference and examples

### Server Guide
- **[Server Architecture](docs/04-server-guide/architecture.md)** - Complete server architecture
- **[Docker Setup](docs/04-server-guide/docker-setup.md)** - Docker deployment and configuration
- **[Data Model](docs/04-server-guide/data-model.md)** - Server data structure
- **[RESTful API](docs/04-server-guide/restful-api.md)** - REST API reference

### Examples
- **[Examples Overview](docs/05-examples/README.md)** - Complete working examples
- **[Examples Guide](docs/05-examples/examples-guide.md)** - How to run and understand examples

### Reference
- **[Glossary](docs/06-reference/glossary.md)** - OPC-UA terminology and definitions
- **[Best Practices](docs/06-reference/best-practices.md)** - Development guidelines
- **[FAQ](docs/06-reference/faq.md)** - Frequently asked questions

## 🎯 Key Features

### Server Capabilities
- **OPC-UA Endpoint**: `opc.tcp://localhost:9999`
- **RESTful API**: `http://localhost:9990`
- **Data Types**: DateTime, BooleanVector, IntegerVector, FloatVector
- **Real-time Simulation**: Automatic data generation and updates
- **Industrial Data Models**: PLC data objects and system status

### Python Client Examples
- **10 Progressive Examples**: From basic connection to production systems
- **Complete Coverage**: All server capabilities demonstrated
- **Learning Path**: Beginner to expert level examples
- **Real-time Monitoring**: Subscription and data analysis examples

## 📊 Available Data Types

| Data Type | Node ID | Description | Example Values |
|-----------|---------|-------------|----------------|
| **DateTime** | `ns=1;s=Qds.DateTime` | Current timestamp | `2025-01-23 15:26:44.938000` |
| **BooleanVector** | `ns=1;s=Qdv.BooleanVector` | Array of 5 boolean values | `[True, False, True, False, True]` |
| **IntegerVector** | `ns=1;s=Qdv.IntegerVector` | Array of 5 Int16 values | `[42, 15, 78, 23, 91]` |
| **FloatVector** | `ns=1;s=Qdv.FloatVector` | Array of 5 Float values | `[0.403, 0.703, 0.942, 0.604, 0.399]` |

## 🎓 Learning Path

### Beginner Level
1. **[Basic Connection](opcua-python-client/examples/01_basic_connection.py)** - Connect and read values
2. **[Subscribe to Data](opcua-python-client/examples/02_subscribe_to_data.py)** - Real-time data monitoring
3. **[Write Values](opcua-python-client/examples/03_write_values.py)** - Write operations

### Intermediate Level
4. **[Monitor Multiple Nodes](opcua-python-client/examples/04_monitor_multiple_nodes.py)** - Multiple node monitoring
5. **[Advanced Usage](opcua-python-client/examples/05_advanced_usage.py)** - Complete client features
6. **[Simulated Data Types](opcua-python-client/examples/06_simulated_data_types.py)** - Work with different data types
7. **[Monitor Simulated Arrays](opcua-python-client/examples/07_monitor_simulated_arrays.py)** - Array data monitoring

### Advanced Level
8. **[Data Analysis](opcua-python-client/examples/08_data_analysis.py)** - Statistical analysis and trends
9. **[Write Simulated Data](opcua-python-client/examples/09_write_simulated_data.py)** - Write operations with monitoring
10. **[Complete Simulation Demo](opcua-python-client/examples/10_complete_simulation_demo.py)** - Production-ready system

## 🔧 Prerequisites

- **Docker Desktop** or Docker Engine
- **Python 3.7+** (for client examples)
- **OPC-UA Client** (optional, for testing connections)

## 🚀 Getting Started

### 1. Start the Server
```bash
docker run -d --name opc-server -p 9999:9999 -p 9990:9990 drsanti/qnetlinks-opc-server:latest
```

### 2. Set Up Python Environment
```bash
cd opcua-python-client

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows (Command Prompt)
venv\Scripts\activate

# Windows (PowerShell)
venv\Scripts\activate.bat

# macOS/Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Run Python Examples
```bash
cd examples
python examples/01_basic_connection.py
```

### 4. Test All Examples
```bash
python examples/test_examples.py
```

## 📁 Project Structure

```
opc-ua-server-docker/
├── docs/                       # Complete documentation
│   ├── 01-getting-started/     # Installation and setup
│   ├── 02-tutorials/           # Hands-on learning guides
│   ├── 03-api-reference/       # API documentation
│   ├── 04-server-guide/        # Server architecture
│   ├── 05-examples/            # Working examples
│   └── 06-reference/           # Glossary and best practices
├── opcua-python-client/        # Python client examples
│   ├── examples/               # 10 progressive examples
│   ├── client.py               # Browser-based client
│   └── run_client_opcua.py     # Main client application
└── README.md                   # This file
```

## 🐛 Troubleshooting

### Common Issues
- **Connection Failed**: Ensure Docker container is running
- **Module Not Found**: Install dependencies with `pip install -r requirements.txt`
- **Permission Denied**: Check node permissions and server configuration

### Debug Commands
```bash
# Check container status
docker ps

# View server logs
docker logs opc-server

# Test connectivity
telnet localhost 9999
```


## 🎉 Success Indicators

When everything is working correctly, you should see:
- ✅ Server running on ports 9999 and 9990
- ✅ Python examples connecting successfully
- ✅ Real-time data updates in subscription examples
- ✅ All 10 examples running without errors

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OPC Foundation](https://opcfoundation.org/) for the OPC-UA standard
- [Python OPC-UA](https://github.com/FreeOpcUa/opcua-asyncio) library
- Docker community for containerization support

---

**⭐ If you find this project helpful, please give it a star!**
