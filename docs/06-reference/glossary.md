# Glossary

Complete glossary of OPC-UA terminology and concepts used in this project.

## A

**Array**: A data structure containing multiple elements of the same type. In OPC-UA, arrays are represented as lists or vectors.

**Authentication**: The process of verifying the identity of a client connecting to the server.

## B

**Boolean**: A data type that can have only two values: `true` or `false`.

**Browse Name**: A human-readable name for an OPC-UA node, used for navigation and identification.

## C

**Client**: A software application that connects to an OPC-UA server to read, write, or monitor data.

**Connection**: A communication channel established between a client and server.

## D

**Data Type**: The format and structure of data stored in an OPC-UA node (e.g., Boolean, Int16, Float, DateTime).

**DateTime**: A data type representing a specific point in time, including date and time information.

**Disconnect**: The process of closing a connection between a client and server.

## E

**Endpoint**: A network address where an OPC-UA server can be reached, typically in the format `opc.tcp://host:port`.

**Error Handling**: The process of detecting and responding to errors that occur during OPC-UA operations.

## F

**Float**: A data type representing decimal numbers with floating-point precision.

**FloatVector**: An array of float values, typically containing 5 elements in this server.

## I

**Int16**: A 16-bit signed integer data type, with values ranging from -32,768 to 32,767.

**IntegerVector**: An array of integer values, typically containing 5 elements in this server.

## N

**Namespace**: A logical grouping of nodes in the OPC-UA address space. Namespace 0 contains standard OPC-UA nodes, while custom namespaces (like namespace 1) contain application-specific nodes.

**Node**: A data point in the OPC-UA server that contains a value, such as a sensor reading or control parameter.

**Node ID**: A unique identifier for an OPC-UA node, typically in the format `ns=1;s=NodeName`.

## O

**OPC-UA**: Open Platform Communications Unified Architecture, a machine-to-machine communication protocol for industrial automation.

## P

**Publishing Interval**: The time interval at which the server checks for data changes and sends notifications to subscribed clients.

## Q

**Qds**: Prefix for scalar data nodes in the QNetLinks server (e.g., `Qds.DateTime`, `Qds.Boolean`).

**Qdv**: Prefix for vector data nodes in the QNetLinks server (e.g., `Qdv.BooleanVector`, `Qdv.IntegerVector`).

## R

**Read**: The operation of retrieving the current value from an OPC-UA node.

**RESTful API**: A web-based API that uses HTTP methods to access OPC-UA data through REST endpoints.

## S

**Scalar**: A single value data type, as opposed to an array or vector.

**Security Policy**: The encryption and authentication method used for OPC-UA connections.

**Server**: The OPC-UA server that provides data and responds to client requests.

**Subscription**: A mechanism for receiving real-time notifications when data values change.

## T

**Timestamp**: A value indicating when data was last updated or created.

## V

**Vector**: An array of values, typically containing multiple elements of the same data type.

## W

**Write**: The operation of setting a new value in an OPC-UA node.

## 📚 Related Documentation

- **[Best Practices](best-practices.md)** - Development guidelines
- **[FAQ](faq.md)** - Frequently asked questions
- **[Tutorials](../02-tutorials/README.md)** - Hands-on learning guides
- **[API Reference](../03-api-reference/README.md)** - Complete API documentation

---

**Need more details?** Check the [Best Practices](best-practices.md) guide for development guidelines!
