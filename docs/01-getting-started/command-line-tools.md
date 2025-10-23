# Command-Line Tools

Learn how to use the built-in OPC-UA command-line tools for testing and interacting with the server.

## 🛠️ Available Tools

The Python OPC-UA library includes several command-line tools in the `venv/Scripts/` directory:

| Tool | Description | Usage |
|------|-------------|-------|
| **uabrowse.exe** | Browse server node structure | `uabrowse opc.tcp://localhost:9999` |
| **uaread.exe** | Read values from nodes | `uaread opc.tcp://localhost:9999 ns=1;s=Qds.DateTime` |
| **uawrite.exe** | Write values to nodes | `uawrite opc.tcp://localhost:9999 ns=1;s=Qds.Boolean True` |
| **uasubscribe.exe** | Subscribe to data changes | `uasubscribe opc.tcp://localhost:9999 ns=1;s=Qds.DateTime` |
| **uaclient.exe** | Interactive OPC-UA client | `uaclient opc.tcp://localhost:9999` |
| **uadiscover.exe** | Discover OPC-UA servers | `uadiscover` |
| **uahistoryread.exe** | Read historical data | `uahistoryread opc.tcp://localhost:9999` |
| **uacall.exe** | Call OPC-UA methods | `uacall opc.tcp://localhost:9999` |
| **uals.exe** | List server endpoints | `uals opc.tcp://localhost:9999` |
| **uaserver.exe** | Start OPC-UA server | `uaserver` |

## 🚀 Quick Start

### 1. Create and Activate Virtual Environment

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

## 📚 Related Documentation

- **[First Connection](first-connection.md)** - Python client connection
- **[Tutorials](../02-tutorials/README.md)** - Hands-on learning guides
- **[API Reference](../03-api-reference/README.md)** - Complete API documentation
- **[Examples](../05-examples/README.md)** - Working examples

## 🆘 Need Help?

- **Tool Issues**: Check the [Troubleshooting Guide](troubleshooting.md)
- **Learning Questions**: Visit the [Tutorials](../02-tutorials/README.md) section
- **API Questions**: Check the [API Reference](../03-api-reference/README.md)
- **General Help**: Visit the [FAQ](../06-reference/faq.md)

---
