# Troubleshooting Guide

This comprehensive guide helps you solve common issues when working with the OPC-UA server and Python client.

## 🐳 Docker Issues

### Container Won't Start

**Problem**: Docker container fails to start or exits immediately
```
Error: Container exited with code 1
```

**Solutions:**
1. **Check Docker is running**:
   ```bash
   docker --version
   docker ps
   ```

2. **Check port availability**:
   ```bash
   # Windows
   netstat -an | findstr :9999
   netstat -an | findstr :9990
   
   # Linux/macOS
   netstat -an | grep :9999
   netstat -an | grep :9990
   ```

3. **Free up ports if needed**:
   ```bash
   # Find process using port 9999
   lsof -i :9999  # Linux/macOS
   netstat -ano | findstr :9999  # Windows
   ```

4. **Restart Docker service**:
   ```bash
   # Windows: Restart Docker Desktop
   # Linux: sudo systemctl restart docker
   # macOS: Restart Docker Desktop
   ```

### Connection Refused

**Problem**: Can't connect to the server
```
Error: Connection refused
```

**Solutions:**
1. **Verify container is running**:
   ```bash
   docker ps
   # Should show opc-server container
   ```

2. **Check container logs**:
   ```bash
   docker logs opc-server
   ```

3. **Test port connectivity**:
   ```bash
   telnet localhost 9999
   # Should connect and show OPC-UA protocol data
   ```

4. **Restart container**:
   ```bash
   docker stop opc-server
   docker rm opc-server
   docker run -d --name opc-server -p 9999:9999 -p 9990:9990 drsanti/qnetlinks-opc-server:latest
   ```

### Port Already in Use

**Problem**: Ports 9999 or 9990 are already in use
```
Error: Port is already allocated
```

**Solutions:**
1. **Find what's using the port**:
   ```bash
   # Windows
   netstat -ano | findstr :9999
   
   # Linux/macOS
   lsof -i :9999
   ```

2. **Kill the process** (if safe to do so):
   ```bash
   # Windows
   taskkill /PID <process_id> /F
   
   # Linux/macOS
   kill -9 <process_id>
   ```

3. **Use different ports**:
   ```bash
   docker run -d --name opc-server -p 9998:9999 -p 9991:9990 drsanti/qnetlinks-opc-server:latest
   # Then update client code to use port 9998
   ```

## 🐍 Python Environment Issues

### Virtual Environment Not Activated

**Problem**: Module not found errors
```
ModuleNotFoundError: No module named 'opcua'
```

**Solutions:**
1. **Activate virtual environment**:
   ```bash
   # Windows
   cd opcua-python-client
   .\activate.bat
   # or
   venv\Scripts\activate
   
   # Linux/macOS
   cd opcua-python-client
   source venv/bin/activate
   ```

2. **Verify activation**:
   ```bash
   # Should show path to venv
   which python  # Linux/macOS
   where python  # Windows
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

### Import Errors

**Problem**: Can't import OPC-UA library
```
ImportError: No module named 'opcua'
```

**Solutions:**
1. **Check Python version** (needs 3.7+):
   ```bash
   python --version
   ```

2. **Reinstall dependencies**:
   ```bash
   pip uninstall opcua
   pip install opcua
   ```

3. **Check virtual environment**:
   ```bash
   pip list | grep opcua
   ```

### Path Issues

**Problem**: Can't find example files
```
FileNotFoundError: [Errno 2] No such file or directory
```

**Solutions:**
1. **Navigate to correct directory**:
   ```bash
   cd opcua-python-client/examples
   ```

2. **Check file exists**:
   ```bash
   ls 01_basic_connection.py  # Linux/macOS
   dir 01_basic_connection.py  # Windows
   ```

## 🔌 OPC-UA Connection Issues

### Server Not Responding

**Problem**: Client can't connect to server
```
Error: Could not connect to OPC UA server
```

**Solutions:**
1. **Check server status**:
   ```bash
   docker ps
   docker logs opc-server
   ```

2. **Test network connectivity**:
   ```bash
   ping localhost
   telnet localhost 9999
   ```

3. **Check firewall settings**:
   - Windows: Check Windows Firewall
   - Linux: Check iptables/ufw
   - macOS: Check System Preferences > Security

### Node Not Found

**Problem**: Can't find specific nodes
```
Error: Node not found
```

**Solutions:**
1. **Wait for server initialization** (may take 10-30 seconds)
2. **Check node ID format**: Should be `ns=1;s=NodeName`
3. **Verify server has the node**:
   ```bash
   python client.py  # Browse server structure
   ```

### Permission Denied

**Problem**: Can't write to nodes
```
Error: Permission denied for node
```

**Solutions:**
1. **Check if node is writable** (some nodes are read-only)
2. **Use correct data type** for the node
3. **Check server permissions** (development mode should allow writes)

## 🔧 Advanced Troubleshooting

### Debug Mode

**Enable detailed logging**:
```python
import logging
logging.basicConfig(level=logging.DEBUG)

# Then run your client code
```

### Network Issues

**Check network configuration**:
```bash
# Check if ports are open
nmap -p 9999,9990 localhost

# Check Docker networking
docker network ls
docker inspect opc-server
```

### Performance Issues

**Monitor resource usage**:
```bash
# Check Docker resource usage
docker stats opc-server

# Check Python memory usage
python -c "import psutil; print(psutil.virtual_memory())"
```

## 🆘 Getting Help

### Before Asking for Help

1. **Check this troubleshooting guide**
2. **Run diagnostic commands**:
   ```bash
   docker ps
   docker logs opc-server
   python --version
   pip list | grep opcua
   ```

3. **Try the basic connection example**:
   ```bash
   cd opcua-python-client/examples
   python 01_basic_connection.py
   ```

### Diagnostic Information to Collect

When reporting issues, include:
- Operating system and version
- Docker version: `docker --version`
- Python version: `python --version`
- OPC-UA library version: `pip show opcua`
- Container logs: `docker logs opc-server`
- Error messages (full traceback)

### Common Solutions Summary

| Problem | Quick Fix |
|---------|-----------|
| Container won't start | `docker restart opc-server` |
| Module not found | Activate virtual environment |
| Connection refused | Check if container is running |
| Permission denied | Try different node or check data type |
| Port in use | Kill process or use different ports |

## ✅ Health Check

Run this to verify everything is working:

```bash
# 1. Check Docker
docker ps | grep opc-server

# 2. Check Python environment
cd opcua-python-client
.\activate.bat  # Windows
python --version

# 3. Test connection
cd examples
python 01_basic_connection.py
```

All three should succeed without errors.

---

**Still having issues?** Check the [FAQ](../06-reference/faq.md) or review the [Best Practices](../06-reference/best-practices.md) for additional guidance.
