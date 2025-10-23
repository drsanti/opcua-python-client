# Docker Setup

Complete guide to deploying and configuring the QNetLinks OPC-UA server using Docker.

## 🐳 Docker Deployment

### Quick Start

```bash
# Run the server
docker run -d --name opc-server -p 9999:9999 -p 9990:9990 drsanti/qnetlinks-opc-server:latest

# Check status
docker ps

# View logs
docker logs opc-server
```

### Port Configuration

- **Port 9999**: OPC-UA server endpoint
- **Port 9990**: RESTful API endpoint

## 🔧 Configuration Options

### Basic Configuration

```bash
# Basic run
docker run -d --name opc-server -p 9999:9999 -p 9990:9990 drsanti/qnetlinks-opc-server:latest
```

### Advanced Configuration

```bash
# Custom ports
docker run -d --name opc-server -p 9998:9999 -p 9991:9990 drsanti/qnetlinks-opc-server:latest

# With environment variables
docker run --name opc-server \
  -p 9999:9999 \
  -p 9990:9990 \
  -e OPCUA_PORT=9999 \
  -e REST_PORT=9990 \
  drsanti/qnetlinks-opc-server:latest

# With volume mounting
docker run --name opc-server \
  -p 9999:9999 \
  -p 9990:9990 \
  -v /host/path:/container/path \
  drsanti/qnetlinks-opc-server:latest
```

### Docker Compose

Create a `docker-compose.yml` file:

```yaml
version: '3.8'

services:
  opc-server:
    image: drsanti/qnetlinks-opc-server:latest
    container_name: opc-server
    ports:
      - "9999:9999"
      - "9990:9990"
    environment:
      - OPCUA_PORT=9999
      - REST_PORT=9990
    restart: unless-stopped
    volumes:
      - ./data:/app/data
    networks:
      - opcua-network

networks:
  opcua-network:
    driver: bridge
```

Run with Docker Compose:

```bash
# Start the server
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f

# Stop the server
docker-compose down
```

## 🔧 Container Management

### Starting the Container

```bash
# Start existing container
docker start opc-server

# Start with logs
docker start opc-server && docker logs -f opc-server
```

### Stopping the Container

```bash
# Stop the container
docker stop opc-server

# Force stop
docker kill opc-server
```

### Removing the Container

```bash
# Remove stopped container
docker rm opc-server

# Force remove running container
docker rm -f opc-server
```

### Restarting the Container

```bash
# Restart the container
docker restart opc-server

# Restart with logs
docker restart opc-server && docker logs -f opc-server
```

## 📊 Monitoring and Logs

### Viewing Logs

```bash
# View all logs
docker logs opc-server

# Follow logs in real-time
docker logs -f opc-server

# View last 100 lines
docker logs --tail 100 opc-server

# View logs with timestamps
docker logs -t opc-server
```

### Container Status

```bash
# Check container status
docker ps

# Check all containers (including stopped)
docker ps -a

# Check container details
docker inspect opc-server

# Check container stats
docker stats opc-server
```

### Resource Monitoring

```bash
# Monitor resource usage
docker stats opc-server

# Check container processes
docker top opc-server

# Check container logs
docker logs opc-server
```

## 🔧 Troubleshooting

### Common Issues

#### Container Won't Start

**Problem**: Container exits immediately
```bash
# Check container logs
docker logs opc-server

# Check container status
docker ps -a
```

**Solutions**:
1. **Check port availability**:
   ```bash
   netstat -an | grep :9999
   netstat -an | grep :9990
   ```

2. **Free up ports**:
   ```bash
   # Find process using port
   lsof -i :9999
   # Kill process
   kill -9 <PID>
   ```

3. **Check Docker daemon**:
   ```bash
   docker --version
   docker ps
   ```

#### Connection Refused

**Problem**: Can't connect to server
```bash
# Test connectivity
telnet localhost 9999
telnet localhost 9990
```

**Solutions**:
1. **Check container status**:
   ```bash
   docker ps | grep opc-server
   ```

2. **Check port mapping**:
   ```bash
   docker port opc-server
   ```

3. **Restart container**:
   ```bash
   docker restart opc-server
   ```

#### Port Already in Use

**Problem**: Ports 9999 or 9990 are already in use
```bash
# Check what's using the ports
netstat -an | grep :9999
netstat -an | grep :9990
```

**Solutions**:
1. **Use different ports**:
   ```bash
   docker run -d --name opc-server -p 9998:9999 -p 9991:9990 drsanti/qnetlinks-opc-server:latest
   ```

2. **Kill process using port**:
   ```bash
   # Find process
   lsof -i :9999
   # Kill process
   kill -9 <PID>
   ```

### Debug Commands

```bash
# Check Docker daemon
docker --version
docker info

# Check container logs
docker logs opc-server

# Check container status
docker ps -a

# Check port mapping
docker port opc-server

# Check container details
docker inspect opc-server

# Check container stats
docker stats opc-server
```

## 🔧 Advanced Configuration

### Custom Network

```bash
# Create custom network
docker network create opcua-network

# Run container on custom network
docker run --name opc-server \
  --network opcua-network \
  -p 9999:9999 \
  -p 9990:9990 \
  drsanti/qnetlinks-opc-server:latest
```

### Volume Mounting

```bash
# Mount data directory
docker run --name opc-server \
  -p 9999:9999 \
  -p 9990:9990 \
  -v /host/data:/app/data \
  drsanti/qnetlinks-opc-server:latest
```

### Environment Variables

```bash
# Set custom environment variables
docker run --name opc-server \
  -p 9999:9999 \
  -p 9990:9990 \
  -e OPCUA_PORT=9999 \
  -e REST_PORT=9990 \
  -e LOG_LEVEL=DEBUG \
  drsanti/qnetlinks-opc-server:latest
```

### Resource Limits

```bash
# Set memory and CPU limits
docker run --name opc-server \
  -p 9999:9999 \
  -p 9990:9990 \
  --memory=512m \
  --cpus=1.0 \
  drsanti/qnetlinks-opc-server:latest
```

## 🔧 Production Deployment

### Docker Compose for Production

```yaml
version: '3.8'

services:
  opc-server:
    image: drsanti/qnetlinks-opc-server:latest
    container_name: opc-server
    ports:
      - "9999:9999"
      - "9990:9990"
    environment:
      - OPCUA_PORT=9999
      - REST_PORT=9990
      - LOG_LEVEL=INFO
    restart: unless-stopped
    volumes:
      - ./data:/app/data
      - ./logs:/app/logs
    networks:
      - opcua-network
    deploy:
      resources:
        limits:
          memory: 512M
          cpus: '1.0'
        reservations:
          memory: 256M
          cpus: '0.5'

networks:
  opcua-network:
    driver: bridge
```

### Health Checks

```yaml
version: '3.8'

services:
  opc-server:
    image: drsanti/qnetlinks-opc-server:latest
    container_name: opc-server
    ports:
      - "9999:9999"
      - "9990:9990"
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:9990/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s
    restart: unless-stopped
```

## 📚 Related Documentation

- **[Server Architecture](architecture.md)** - Server architecture details
- **[Data Model](data-model.md)** - Data structure guide
- **[RESTful API](restful-api.md)** - API reference
- **[Tutorials](../02-tutorials/README.md)** - Hands-on guides

---

**Need more details?** Check the [Server Architecture](architecture.md) guide for technical details!
