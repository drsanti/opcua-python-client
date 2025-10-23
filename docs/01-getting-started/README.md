# Getting Started

Welcome to the OPC-UA Server Docker project! This section will help you get up and running quickly with our OPC-UA server and Python client examples.

## 🚀 Quick Start

### 1. Run the OPC-UA Server
```bash
docker run -d --name opc-server -p 9999:9999 -p 9990:9990 drsanti/qnetlinks-opc-server:latest
```

### 2. Connect with Python Client
```bash
cd opcua-python-client
.\activate.bat  # Windows
python examples/01_basic_connection.py
```

## 📚 What You'll Learn

- How to set up the OPC-UA server with Docker
- How to install and configure the Python client environment
- How to make your first connection to the server
- How to troubleshoot common issues

## 📖 Documentation Path

1. **[Installation Guide](installation.md)** - Set up Docker and Python environment
2. **[First Connection](first-connection.md)** - Connect to the server and read your first data
3. **[Command-Line Tools](command-line-tools.md)** - Use built-in OPC-UA tools for testing
4. **[Troubleshooting](troubleshooting.md)** - Solve common problems

## 🎯 Next Steps

After completing the getting started guide:
- Move to **[Tutorials](../02-tutorials/README.md)** for hands-on learning
- Check the **[API Reference](../03-api-reference/README.md)** for detailed documentation
- Explore **[Examples](../05-examples/README.md)** for real-world scenarios

## 🆘 Need Help?

- Check the [Troubleshooting Guide](troubleshooting.md) for common issues
- Visit the [FAQ](../06-reference/faq.md) for frequently asked questions
- Review the [Best Practices](../06-reference/best-practices.md) for development guidelines

---

**Ready to start?** Begin with the [Installation Guide](installation.md) to set up your environment!
