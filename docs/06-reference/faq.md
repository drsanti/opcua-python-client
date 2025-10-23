# Frequently Asked Questions

Common questions and answers about the OPC-UA server and client development.

## 🚀 Getting Started

### Q: How do I start the OPC-UA server?

**A**: Use Docker to run the server:
```bash
docker run -d --name opc-server -p 9999:9999 -p 9990:9990 drsanti/qnetlinks-opc-server:latest
```

### Q: How do I connect to the server?

**A**: The server provides two endpoints:
- **OPC-UA**: `opc.tcp://localhost:9999`
- **REST API**: `http://localhost:9990`

### Q: What ports does the server use?

**A**: The server uses two ports:
- **Port 9999**: OPC-UA server endpoint
- **Port 9990**: RESTful API endpoint

## 🔧 Python Client

### Q: How do I set up the Python environment?

**A**: Follow these steps:
```bash
cd opcua-python-client
.\activate.bat  # Windows
# or
source venv/bin/activate  # Linux/macOS
pip install -r requirements.txt
```

### Q: How do I run the examples?

**A**: Navigate to the examples directory and run:
```bash
cd opcua-python-client/examples
python 01_basic_connection.py
```

### Q: What Python version do I need?

**A**: Python 3.7 or higher is required.

## 📊 Data Types

### Q: What data types are available?

**A**: The server provides:
- **DateTime**: Current timestamp
- **Boolean**: Single boolean value
- **Int16**: 16-bit integer
- **BooleanVector**: Array of 5 booleans
- **IntegerVector**: Array of 5 integers
- **FloatVector**: Array of 5 floats

### Q: How do I read data from the server?

**A**: Use the client to read node values:
```python
node = client.client.get_node("ns=1;s=Qds.DateTime")
value = node.get_value()
```

### Q: How do I write data to the server?

**A**: Use the client to write node values:
```python
node = client.client.get_node("ns=1;s=Qds.Boolean")
node.write_value(True)
```

## 🔄 Subscriptions

### Q: How do I subscribe to data changes?

**A**: Use the subscribe method:
```python
def on_data_change(node, value, data):
    print(f"Data changed: {value}")

client.subscribe("ns=1;s=Qds.DateTime", on_data_change)
```

### Q: How often does data update?

**A**: Data updates at different rates:
- **DateTime**: 1 second
- **Scalar variables**: 500ms
- **Vector variables**: 500ms

### Q: Can I subscribe to multiple nodes?

**A**: Yes, you can subscribe to multiple nodes:
```python
client.subscribe("ns=1;s=Qds.DateTime", on_datetime_change)
client.subscribe("ns=1;s=Qdv.BooleanVector", on_boolean_change)
```

## 🐛 Troubleshooting

### Q: Why can't I connect to the server?

**A**: Check these common issues:
1. **Server not running**: `docker ps`
2. **Port in use**: `netstat -an | grep :9999`
3. **Firewall blocking**: Check firewall settings
4. **Network issues**: Test connectivity

### Q: Why am I getting "Module not found" errors?

**A**: This usually means the virtual environment isn't activated:
```bash
.\activate.bat  # Windows
source venv/bin/activate  # Linux/macOS
```

### Q: Why am I getting "Permission denied" errors?

**A**: Some nodes may be read-only. Try different nodes or check server permissions.

### Q: Why is my subscription not receiving data?

**A**: Check these issues:
1. **Server simulation**: Ensure server is generating data
2. **Subscription setup**: Verify subscription parameters
3. **Wait for changes**: Some data may not change frequently

## 🔧 Advanced Usage

### Q: How do I handle errors gracefully?

**A**: Use try-catch blocks:
```python
try:
    client.start()
    # Do your work
except Exception as e:
    print(f"Error: {e}")
finally:
    client.disconnect()
```

### Q: How do I monitor multiple nodes efficiently?

**A**: Use batch operations and efficient callbacks:
```python
def efficient_callback(node, value, data):
    # Only process if value changed
    if hasattr(efficient_callback, 'last_values'):
        if efficient_callback.last_values.get(node, None) == value:
            return
    efficient_callback.last_values[node] = value
    # Process the change
```

### Q: How do I optimize performance?

**A**: Follow these best practices:
1. **Reuse connections**: Don't create new connections for each operation
2. **Cache node references**: Store node references for reuse
3. **Use appropriate intervals**: Don't subscribe too frequently
4. **Limit data history**: Keep only recent data

## 🔒 Security

### Q: Is the server secure?

**A**: The current setup is for development only:
- No security policies
- No authentication
- No encryption
- Open access

### Q: How do I secure the server for production?

**A**: For production, you should:
1. **Enable security policies**: Use Basic256Sha256
2. **Implement authentication**: Username/password
3. **Use encrypted connections**: TLS 1.2+
4. **Configure access controls**: Role-based permissions

### Q: Can I use the server over the network?

**A**: Yes, but be aware of security implications:
- Change the endpoint URL to your server's IP
- Configure firewall rules
- Consider security policies for production

## 📈 Performance

### Q: How many clients can connect?

**A**: The server supports 100+ concurrent connections, but performance depends on:
- Server resources
- Network bandwidth
- Client behavior
- Subscription count

### Q: How do I monitor server performance?

**A**: Use these commands:
```bash
# Check container stats
docker stats opc-server

# Check server logs
docker logs opc-server

# Check resource usage
docker exec opc-server top
```

### Q: How do I optimize client performance?

**A**: Follow these guidelines:
1. **Limit subscriptions**: Only subscribe to necessary nodes
2. **Use appropriate intervals**: Don't subscribe too frequently
3. **Batch operations**: Group multiple operations together
4. **Clean up resources**: Remove unused subscriptions

## 🔧 Development

### Q: How do I add new data types?

**A**: The server architecture supports adding new variables through the `QNetScalarVariable` and `QNetArrayVariable` classes.

### Q: How do I customize the server?

**A**: You can modify the server configuration by:
1. **Changing ports**: Use different port mappings
2. **Adding nodes**: Extend the data model
3. **Modifying simulation**: Change data generation behavior

### Q: How do I debug issues?

**A**: Use these debugging techniques:
1. **Check logs**: `docker logs opc-server`
2. **Test connectivity**: `telnet localhost 9999`
3. **Monitor resources**: `docker stats opc-server`
4. **Use debug mode**: Set `OPCUA_DEBUG=1`

## 📚 Related Documentation

- **[Glossary](glossary.md)** - OPC-UA terminology
- **[Best Practices](best-practices.md)** - Development guidelines
- **[Tutorials](../02-tutorials/README.md)** - Hands-on learning guides
- **[API Reference](../03-api-reference/README.md)** - Complete API documentation

---

**Still have questions?** Check the [Tutorials](../02-tutorials/README.md) for hands-on learning or the [API Reference](../03-api-reference/README.md) for detailed documentation!
