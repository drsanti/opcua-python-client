# Installation Guide

This guide will help you install and configure everything needed to run the OPC-UA server and Python client examples.

## Prerequisites

- **Docker Desktop** or Docker Engine
- **Python 3.7+** (for client examples)
- **Git** (to clone the repository)

## 🐳 Docker Installation

### Windows
1. Download Docker Desktop from [docker.com](https://www.docker.com/products/docker-desktop/)
2. Run the installer and follow the setup wizard
3. Restart your computer if prompted
4. Verify installation:
   ```bash
   docker --version
   docker run hello-world
   ```

### Linux
```bash
# Ubuntu/Debian
sudo apt-get update
sudo apt-get install docker.io
sudo systemctl start docker
sudo systemctl enable docker

# Add user to docker group
sudo usermod -aG docker $USER
# Log out and back in
```

### macOS
1. Download Docker Desktop from [docker.com](https://www.docker.com/products/docker-desktop/)
2. Install and start Docker Desktop
3. Verify installation:
   ```bash
   docker --version
   ```

## 🐍 Python Environment Setup

### 1. Install Python
- **Windows**: Download from [python.org](https://www.python.org/downloads/)
- **Linux**: `sudo apt-get install python3 python3-pip python3-venv`
- **macOS**: `brew install python3` or download from python.org

### 2. Create Virtual Environment
```bash
# Navigate to the project directory
cd opcua-python-client

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows (Command Prompt):
venv\Scripts\activate
# Windows (PowerShell):
venv\Scripts\activate.bat
# macOS/Linux:
source venv/bin/activate
```

### 3. Install Dependencies
```bash
# Install required packages
pip install -r requirements.txt

# Verify installation
pip list | grep opcua
```

## 🚀 Verify Installation

### Test Docker
```bash
# Check Docker is running
docker ps

# Test Docker with a simple container
docker run hello-world
```

### Test Python Environment
```bash
# Check Python version
python --version

# Check if virtual environment is active (should show venv path)
# Windows:
where python
# macOS/Linux:
which python

# Test OPC-UA library
python -c "import opcua; print('OPC-UA library installed successfully')"
```

## 🔧 Configuration

### Docker Configuration
- **Memory**: Allocate at least 2GB RAM to Docker Desktop
- **Ports**: Ensure ports 9999 and 9990 are available
- **Networking**: Use default Docker networking (no special configuration needed)

### Python Configuration
- **Virtual Environment**: Always activate before running examples
- **Dependencies**: All required packages are in `requirements.txt`
- **Path**: Examples assume you're in the `opcua-python-client` directory

## 🐛 Common Installation Issues

### Docker Issues
**Problem**: Docker command not found
```bash
# Solution: Add Docker to PATH or restart terminal
# Windows: Restart Docker Desktop
# Linux: Add to ~/.bashrc: export PATH=$PATH:/usr/bin
```

**Problem**: Permission denied on Linux
```bash
# Solution: Add user to docker group
sudo usermod -aG docker $USER
# Log out and back in
```

### Python Issues
**Problem**: Module not found errors
```bash
# Solution: Ensure virtual environment is activated
# Check activation:
echo $VIRTUAL_ENV  # Should show path to venv
```

**Problem**: pip install fails
```bash
# Solution: Upgrade pip first
python -m pip install --upgrade pip
pip install -r requirements.txt
```

## ✅ Installation Checklist

- [ ] Docker installed and running
- [ ] Python 3.7+ installed
- [ ] Virtual environment created and activated
- [ ] Dependencies installed (`pip install -r requirements.txt`)
- [ ] Can run `docker --version` successfully
- [ ] Can run `python --version` successfully
- [ ] Can import opcua library without errors

## 🎯 Next Steps

Once installation is complete:
1. **[First Connection](first-connection.md)** - Connect to the server
2. **[Tutorials](../02-tutorials/README.md)** - Start learning OPC-UA
3. **[Examples](../05-examples/README.md)** - Run example code

---

**Installation complete?** Move on to [First Connection](first-connection.md) to connect to your OPC-UA server!
