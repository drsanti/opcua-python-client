# Reference

Complete reference materials for the OPC-UA server and client development.

## 📚 Reference Materials

### Documentation
- **[Glossary](glossary.md)** - OPC-UA terminology and definitions
- **[Best Practices](best-practices.md)** - Development guidelines and recommendations
- **[FAQ](faq.md)** - Frequently asked questions and answers

## 🔧 Quick Reference

### OPC-UA Concepts

**OPC-UA**: Open Platform Communications Unified Architecture  
**Node**: A data point in the OPC-UA server  
**Subscription**: Real-time monitoring of data changes  
**Endpoint**: Server connection URL  

### Common Node IDs

| Node ID | Data Type | Description |
|---------|-----------|-------------|
| `ns=1;s=Qds.DateTime` | DateTime | Current timestamp |
| `ns=1;s=Qds.Boolean` | Boolean | Single boolean value |
| `ns=1;s=Qds.Int16` | Int16 | 16-bit integer |
| `ns=1;s=Qdv.BooleanVector` | Boolean[] | Array of 5 booleans |
| `ns=1;s=Qdv.IntegerVector` | Int16[] | Array of 5 integers |
| `ns=1;s=Qdv.FloatVector` | Float[] | Array of 5 floats |

### Common Operations

**Connect to server**:
```python
client = QNetLinksOpcClient()
client.start()
```

**Read a value**:
```python
node = client.client.get_node("ns=1;s=Qds.DateTime")
value = node.get_value()
```

**Write a value**:
```python
node = client.client.get_node("ns=1;s=Qds.Boolean")
node.write_value(True)
```

**Subscribe to changes**:
```python
def on_data_change(node, value, data):
    print(f"Data changed: {value}")

client.subscribe("ns=1;s=Qds.DateTime", on_data_change)
```

## 🔗 Related Documentation

- **[Tutorials](../02-tutorials/README.md)** - Hands-on learning guides
- **[API Reference](../03-api-reference/README.md)** - Complete API documentation
- **[Server Guide](../04-server-guide/README.md)** - Server architecture and setup
- **[Examples](../05-examples/README.md)** - Working examples

## 🆘 Need Help?

- **Terminology**: Check the [Glossary](glossary.md)
- **Development**: Review the [Best Practices](best-practices.md)
- **Questions**: Visit the [FAQ](faq.md)
- **Learning**: Start with the [Tutorials](../02-tutorials/README.md)

---

**Looking for specific information?** Check the [Glossary](glossary.md) for terminology or the [FAQ](faq.md) for common questions!
