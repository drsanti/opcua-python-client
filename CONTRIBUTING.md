# Contributing to OPC-UA Server Docker Project

Thank you for your interest in contributing to this project! We welcome contributions from the community and appreciate your help in making this project better.

## 🤝 How to Contribute

### Reporting Issues

If you find a bug or have a feature request, please:

1. Check if the issue already exists in the [Issues](https://github.com/drsanti/opcua-python-client/issues) section
2. Create a new issue with a clear title and description
3. Include steps to reproduce the problem (for bugs)
4. Add relevant labels if possible

### Submitting Pull Requests

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/opcua-python-client.git
   cd opcua-python-client
   ```
3. **Create a new branch** for your feature/fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```
4. **Make your changes** following our coding standards
5. **Test your changes** thoroughly
6. **Commit your changes** with a clear message:
   ```bash
   git commit -m "Add: brief description of your changes"
   ```
7. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```
8. **Create a Pull Request** on GitHub

## 📋 Development Guidelines

### Code Style

- Follow Python PEP 8 style guidelines
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Documentation

- Update README.md if you add new features
- Add docstrings to new functions and classes
- Update examples if you modify the API
- Keep documentation up-to-date with code changes

### Testing

- Test your changes with the existing examples
- Add new test cases if you add new functionality
- Ensure all examples still work after your changes
- Test on different operating systems if possible

## 🐛 Bug Reports

When reporting bugs, please include:

- **OS and version** (Windows 10, macOS 12, Ubuntu 20.04, etc.)
- **Python version** (`python --version`)
- **Docker version** (`docker --version`)
- **Steps to reproduce** the issue
- **Expected behavior** vs **actual behavior**
- **Error messages** (if any)
- **Screenshots** (if applicable)

## ✨ Feature Requests

When requesting features, please include:

- **Use case** - Why is this feature needed?
- **Proposed solution** - How should it work?
- **Alternatives considered** - What other options exist?
- **Additional context** - Any other relevant information

## 🏗️ Project Structure

```
opcua-python-client/
├── docs/                    # Documentation
├── opcua-python-client/    # Python client code
│   ├── examples/           # Example scripts
│   └── requirements.txt    # Dependencies
├── README.md              # Main documentation
├── LICENSE                # MIT License
└── CONTRIBUTING.md        # This file
```

## 🔧 Development Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/drsanti/opcua-python-client.git
   cd opcua-python-client
   ```

2. **Set up Python environment**:
   ```bash
   cd opcua-python-client
   python -m venv venv
   
   # Windows
   venv\Scripts\activate
   
   # macOS/Linux
   source venv/bin/activate
   
   pip install -r requirements.txt
   ```

3. **Start the OPC-UA server**:
   ```bash
   docker run -d --name opc-server -p 9999:9999 -p 9990:9990 drsanti/qnetlinks-opc-server:latest
   ```

4. **Test the examples**:
   ```bash
   python examples/01_basic_connection.py
   ```

## 📝 Commit Message Format

Use clear, descriptive commit messages:

- **Add**: New features
- **Fix**: Bug fixes
- **Update**: Updates to existing features
- **Remove**: Removal of features
- **Docs**: Documentation changes
- **Style**: Code style changes
- **Refactor**: Code refactoring
- **Test**: Adding or updating tests

Examples:
- `Add: new data type support for OPC-UA server`
- `Fix: connection timeout issue in client examples`
- `Update: README with new installation instructions`
- `Docs: add troubleshooting section`

## 🎯 Areas for Contribution

We especially welcome contributions in these areas:

- **New Examples**: Additional Python client examples
- **Documentation**: Improving guides and tutorials
- **Testing**: Adding more comprehensive tests
- **Performance**: Optimizing client connections
- **Error Handling**: Better error messages and recovery
- **Cross-platform**: Ensuring compatibility across OS
- **Docker**: Improving containerization
- **CI/CD**: Setting up automated testing

## 📞 Getting Help

If you need help or have questions:

1. Check the [documentation](docs/) first
2. Look through existing [Issues](https://github.com/drsanti/opcua-python-client/issues)
3. Create a new issue with the "question" label
4. Join discussions in the [Discussions](https://github.com/drsanti/opcua-python-client/discussions) section

## 🏆 Recognition

Contributors will be recognized in:

- README.md contributors section
- Release notes
- Project documentation

Thank you for contributing to the OPC-UA Server Docker Project! 🚀
