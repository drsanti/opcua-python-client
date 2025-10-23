# Server Guide

Complete guide to the QNetLinks OPC-UA server architecture, setup, and configuration.

## 📚 Server Documentation

### Architecture
- **[Server Architecture](architecture.md)** - Complete server architecture and components
- **[Docker Setup](docker-setup.md)** - Docker deployment and configuration
- **[Data Model](data-model.md)** - Server data structure and organization
- **[RESTful API](restful-api.md)** - REST API reference and usage

## 🏗️ Server Overview

The QNetLinks OPC-UA server is a comprehensive industrial automation server that provides:

- **OPC-UA Endpoint**: `opc.tcp://localhost:9999`
- **RESTful API**: `http://localhost:9990`
- **Real-time Simulation**: Automatic data generation
- **Multiple Data Types**: Scalar and vector data support
- **Industrial Models**: PLC data objects and system status

## 🔧 Quick Setup

### Docker Deployment
```bash
# Run the server
docker run -d --name opc-server -p 9999:9999 -p 9990:9990 drsanti/qnetlinks-opc-server:latest

# Check status
docker ps

# View logs
docker logs opc-server
```

### Connection Details
- **OPC-UA**: `opc.tcp://localhost:9999`
- **REST API**: `http://localhost:9990`
- **Security**: None (development mode)

## 📊 Available Data

### Scalar Data Types
- **DateTime**: Current timestamp
- **Boolean**: Single boolean value
- **Int16**: 16-bit integer

### Vector Data Types
- **BooleanVector**: Array of 5 booleans
- **IntegerVector**: Array of 5 integers
- **FloatVector**: Array of 5 floats

## 🔗 Related Documentation

- **[Tutorials](../02-tutorials/README.md)** - Hands-on learning guides
- **[API Reference](../03-api-reference/README.md)** - Client API documentation
- **[Examples](../05-examples/README.md)** - Working examples
- **[Reference](../06-reference/README.md)** - Glossary and best practices

## 🆘 Need Help?

- **Setup Issues**: Check the [Docker Setup](docker-setup.md) guide
- **Architecture Questions**: Review the [Server Architecture](architecture.md) documentation
- **Data Model**: See the [Data Model](data-model.md) guide
- **API Usage**: Check the [RESTful API](restful-api.md) reference

---

**Ready to set up the server?** Start with the [Docker Setup](docker-setup.md) guide!
