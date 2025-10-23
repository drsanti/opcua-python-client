# Server Architecture

Complete overview of the QNetLinks OPC-UA server architecture and components.

## 🏗️ Architecture Overview

The QNetLinks OPC-UA server is built with a modular architecture that supports both OPC-UA and RESTful interfaces.

```
┌─────────────────────────────────────────────────────────────┐
│                    QNetLinks OPC-UA Server                  │
├─────────────────────────────────────────────────────────────┤
│  OPC-UA Interface          │  RESTful API Interface         │
│  Port: 9999                │  Port: 9990                    │
│  Protocol: OPC-UA          │  Protocol: HTTP/JSON           │
├─────────────────────────────────────────────────────────────┤
│                    Core Server Engine                       │
│  • QNetLinksOpcServer      │  • Session Management          │
│  • Data Management         │  • Connection Handling         │
├─────────────────────────────────────────────────────────────┤
│                    Data Layer                               │
│  • Scalar Variables        │  • Vector Variables            │
│  • Simulation Engine       │  • Data Validation             │
├─────────────────────────────────────────────────────────────┤
│                    Industrial Models                        │
│  • PLC Data Objects        │  • System Status               │
│  • Automation Models       │  • Real-time Simulation        │
└─────────────────────────────────────────────────────────────┘
```

## 🔧 Core Components

### 1. QNetLinksOpcServer

**Purpose**: Main server class handling OPC-UA operations  
**Responsibilities**:
- OPC-UA protocol implementation
- Client connection management
- Data node management
- Session handling

**Key Features**:
- Automatic session creation
- Client description logging
- Connection state monitoring
- Error handling and recovery

### 2. Data Management Layer

**Scalar Variables (Qds.*)**:
- `Qds.DateTime`: Current timestamp
- `Qds.Boolean`: Single boolean value
- `Qds.Int16`: 16-bit integer

**Vector Variables (Qdv.*)**:
- `Qdv.BooleanVector`: Array of 5 booleans
- `Qdv.IntegerVector`: Array of 5 integers
- `Qdv.FloatVector`: Array of 5 floats

### 3. Simulation Engine

**Purpose**: Generate realistic industrial data  
**Features**:
- Real-time data generation
- Configurable update intervals
- Multiple data type support
- Realistic value ranges

**Update Rates**:
- DateTime: 1 second
- Scalar variables: 500ms
- Vector variables: 500ms

## 📊 Data Architecture

### Node Structure

```
Root/
└── Objects/
    └── QNetLinks/
        ├── QNetLinks.scalar/     # Scalar variables
        │   ├── DateTime
        │   ├── Boolean
        │   └── Int16
        └── QNetLinks.vector/     # Vector variables
            ├── BooleanVector
            ├── IntegerVector
            └── FloatVector
```

### Namespace Organization

- **Namespace 0**: OPC-UA standard nodes
- **Namespace 1**: Custom QNetLinks nodes
- **Namespace 2**: Server-specific nodes

## 🔄 Data Flow

### 1. Client Connection

```
Client → OPC-UA Protocol → Server → Session Creation → Data Access
```

### 2. Data Reading

```
Client Request → Node Resolution → Data Retrieval → Value Return
```

### 3. Data Writing

```
Client Write → Validation → Value Update → Confirmation
```

### 4. Subscriptions

```
Client Subscribe → Node Monitoring → Change Detection → Notification
```

## 🛠️ Server Configuration

### Endpoint Configuration

**OPC-UA Endpoint**:
- URL: `opc.tcp://localhost:9999`
- Security Policy: None (development)
- Security Mode: None (development)
- Session Timeout: 60000ms

**RESTful API Endpoint**:
- URL: `http://localhost:9990`
- Content-Type: `application/json`
- Authentication: None (development)

### Data Configuration

**Simulation Settings**:
- Update Interval: 500ms
- Data Types: All supported
- Value Ranges: Realistic industrial values
- Random Generation: Enabled

**Node Configuration**:
- Read Access: All nodes
- Write Access: All nodes
- Subscription Support: All nodes
- Data Validation: Enabled

## 🔒 Security Architecture

### Current Configuration (Development)

- **Security Policy**: None
- **Authentication**: None
- **Encryption**: None
- **Access Control**: Open

### Production Recommendations

- **Security Policy**: Basic256Sha256
- **Authentication**: Username/Password
- **Encryption**: TLS 1.2+
- **Access Control**: Role-based

## 📈 Performance Characteristics

### Connection Limits

- **Concurrent Connections**: 100+ clients
- **Session Timeout**: 60 seconds
- **Connection Pool**: Dynamic sizing
- **Memory Usage**: Optimized for real-time

### Data Throughput

- **Update Rate**: 500ms minimum
- **Data Size**: Optimized for industrial use
- **Network Bandwidth**: Minimal overhead
- **CPU Usage**: Efficient processing

## 🔧 Server Components

### 1. Connection Manager

**Purpose**: Handle client connections  
**Features**:
- Automatic session creation
- Connection state tracking
- Client description logging
- Error handling

### 2. Data Manager

**Purpose**: Manage data nodes and values  
**Features**:
- Node creation and management
- Value storage and retrieval
- Data validation
- Type checking

### 3. Simulation Manager

**Purpose**: Generate realistic data  
**Features**:
- Real-time data generation
- Configurable intervals
- Multiple data types
- Realistic value ranges

### 4. Subscription Manager

**Purpose**: Handle data change notifications  
**Features**:
- Subscription creation
- Change detection
- Notification delivery
- Performance optimization

## 🐛 Troubleshooting

### Common Issues

**Connection Problems**:
- Check port availability
- Verify firewall settings
- Ensure Docker is running
- Check network connectivity

**Data Issues**:
- Verify node IDs
- Check data types
- Validate permissions
- Monitor server logs

**Performance Issues**:
- Monitor resource usage
- Check connection count
- Optimize update intervals
- Review subscription count

### Debug Commands

```bash
# Check server status
docker ps

# View server logs
docker logs opc-server

# Test connectivity
telnet localhost 9999
telnet localhost 9990

# Monitor resources
docker stats opc-server
```

## 📚 Related Documentation

- **[Docker Setup](docker-setup.md)** - Server deployment
- **[Data Model](data-model.md)** - Data structure details
- **[RESTful API](restful-api.md)** - API reference
- **[Tutorials](../02-tutorials/README.md)** - Hands-on guides

---

**Need more details?** Check the [Docker Setup](docker-setup.md) guide for deployment instructions!
