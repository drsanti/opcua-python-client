# API Reference

Complete reference documentation for the OPC-UA client API, node IDs, and data types.

## 📚 API Documentation

### Client API
- **[QNetLinksOpcClient API](client-api.md)** - Complete client class documentation
- **[Node IDs](node-ids.md)** - All available node identifiers
- **[Data Types](data-types.md)** - Data type reference and examples

## 🔧 Quick Reference

### Connection
```python
from run_client_opcua import QNetLinksOpcClient

# Create client
client = QNetLinksOpcClient()

# Connect
client.start()

# Disconnect
client.disconnect()
```

### Reading Data
```python
# Read single value
node = client.client.get_node("ns=1;s=Qds.DateTime")
value = node.get_value()

# Read array value
array_node = client.client.get_node("ns=1;s=Qdv.BooleanVector")
array = array_node.get_value()
```

### Writing Data
```python
# Write single value
node = client.client.get_node("ns=1;s=Qds.Boolean")
node.write_value(True)

# Write array value
array_node = client.client.get_node("ns=1;s=Qdv.IntegerVector")
array_node.write_value([1, 2, 3, 4, 5])
```

### Subscriptions
```python
def on_data_change(node, value, data):
    print(f"Data changed: {value}")

# Subscribe to changes
client.subscribe("ns=1;s=Qds.DateTime", on_data_change)
```

## 📊 Available Data Types

| Data Type | Node ID | Description | Example |
|-----------|---------|-------------|---------|
| **DateTime** | `ns=1;s=Qds.DateTime` | Current timestamp | `2025-01-23 15:26:44.938000` |
| **BooleanVector** | `ns=1;s=Qdv.BooleanVector` | Boolean array (5 elements) | `[True, False, True, False, True]` |
| **IntegerVector** | `ns=1;s=Qdv.IntegerVector` | Integer array (5 elements) | `[42, 15, 78, 23, 91]` |
| **FloatVector** | `ns=1;s=Qdv.FloatVector` | Float array (5 elements) | `[0.403, 0.703, 0.942, 0.604, 0.399]` |

## 🔗 Related Documentation

- **[Tutorials](../02-tutorials/README.md)** - Hands-on learning guides
- **[Server Guide](../04-server-guide/README.md)** - Server architecture and setup
- **[Examples](../05-examples/README.md)** - Complete working examples
- **[Reference](../06-reference/README.md)** - Glossary and best practices

## 🆘 Need Help?

- **API Questions**: Check the [Client API](client-api.md) documentation
- **Node Issues**: Review the [Node IDs](node-ids.md) reference
- **Data Type Problems**: See the [Data Types](data-types.md) guide
- **General Help**: Visit the [FAQ](../06-reference/faq.md)

---

**Looking for specific API details?** Check the [Client API](client-api.md) for complete method documentation!
