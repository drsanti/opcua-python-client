# OPC-UA Tutorials

Welcome to the OPC-UA tutorials! These hands-on guides will teach you everything you need to know about working with OPC-UA servers and clients.

## 🎯 Learning Path

### Beginner Level (Start Here!)
Perfect for those new to OPC-UA. Learn the fundamentals:

1. **[Connecting to Server](beginner/connecting-to-server.md)** - How to establish connections
2. **[Reading Data](beginner/reading-data.md)** - How to read values from nodes
3. **[Writing Data](beginner/writing-data.md)** - How to write values to nodes
4. **[Subscriptions](beginner/subscriptions.md)** - How to monitor real-time data changes

### Intermediate Level
Build on the basics with more advanced concepts:

1. **[Working with Arrays](intermediate/working-with-arrays.md)** - Handle vector data types
2. **[Multiple Nodes](intermediate/multiple-nodes.md)** - Monitor multiple nodes simultaneously
3. **[Data Types](intermediate/data-types.md)** - Understand all available data types

### Advanced Level
Master production-ready OPC-UA applications:

1. **[Data Analysis](advanced/data-analysis.md)** - Statistical analysis and pattern detection
2. **[Production Systems](advanced/production-systems.md)** - Build real-world applications
3. **[Error Handling](advanced/error-handling.md)** - Robust error handling and recovery

## 🚀 Quick Start

### Prerequisites
- OPC-UA server running (see [Getting Started](../01-getting-started/README.md))
- Python environment set up
- Basic Python knowledge

### Your First Tutorial
Start with [Connecting to Server](beginner/connecting-to-server.md) to learn the fundamentals.

## 📚 What You'll Learn

### Core Concepts
- **OPC-UA Protocol**: How OPC-UA works
- **Client-Server Architecture**: Understanding the relationship
- **Node Management**: Working with OPC-UA nodes
- **Data Types**: Understanding different data formats
- **Subscriptions**: Real-time data monitoring

### Practical Skills
- **Connection Management**: Establishing and maintaining connections
- **Data Operations**: Reading, writing, and monitoring data
- **Error Handling**: Dealing with connection and data errors
- **Performance**: Optimizing client applications
- **Production Deployment**: Real-world considerations

## 🎓 Tutorial Structure

Each tutorial includes:
- **Learning Objectives**: What you'll achieve
- **Prerequisites**: What you need to know
- **Step-by-Step Instructions**: Detailed walkthrough
- **Code Examples**: Working code you can run
- **Common Pitfalls**: What to avoid
- **Next Steps**: Where to go from here

## 🔧 Code Examples

All tutorials include working code examples based on the actual Python client:

```python
from run_client_opcua import QNetLinksOpcClient, QdsNodeId

# Create client
client = QNetLinksOpcClient()

# Connect to server
client.start()

# Read data
node = client.client.get_node(QdsNodeId.QdsDateTime)
value = node.get_value()
print(f"DateTime: {value}")

# Disconnect
client.disconnect()
```

## 📖 Related Documentation

- **[API Reference](../03-api-reference/README.md)** - Detailed API documentation
- **[Server Guide](../04-server-guide/README.md)** - Understanding the server
- **[Examples](../05-examples/README.md)** - Complete working examples
- **[Reference](../06-reference/README.md)** - Glossary and best practices

## 🆘 Need Help?

- **Stuck on a tutorial?** Check the [Troubleshooting Guide](../01-getting-started/troubleshooting.md)
- **Need more examples?** Visit the [Examples Section](../05-examples/README.md)
- **Want to understand the API?** Read the [API Reference](../03-api-reference/README.md)
- **Have questions?** Check the [FAQ](../06-reference/faq.md)

---

**Ready to start learning?** Begin with [Connecting to Server](beginner/connecting-to-server.md)!
