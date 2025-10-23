#!/usr/bin/env python3
"""
Example 1: Basic OPC UA Connection

This is the simplest example showing how to connect to an OPC UA server
and read a single value.

What you'll learn:
- How to connect to an OPC UA server
- How to read a value from a node
- Basic error handling
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient, QdsNodeId

def main():
    print("=== Example 1: Basic OPC UA Connection ===")
    print("This example shows how to connect and read a single value")
    print()
    
    # Create the client
    client = QNetLinksOpcClient()
    
    try:
        print("1. Connecting to OPC UA server...")
        client.start()
        print("   [OK] Connected successfully!")
        
        print("\n2. Reading DateTime value...")
        # Get the DateTime node
        node = client.client.get_node(QdsNodeId.QdsDateTime)
        value = node.get_value()
        print(f"   [INFO] Current DateTime: {value}")
        
        print("\n3. Reading Int16 value...")
        # Get the Int16 node
        try:
            node = client.client.get_node(QdsNodeId.QdsInt16)
            value = node.get_value()
            print(f"   [INFO] Int16 value: {value}")
        except Exception as e:
            print(f"   [WARN] Int16 node not available: {e}")
            print("   [TIP] Some nodes might not exist on the server")
        
    except Exception as e:
        print(f"   [ERROR] Error: {e}")
        print("   [TIP] Make sure the OPC UA server is running!")
        
    finally:
        print("\n4. Disconnecting...")
        client.disconnect()
        print("   [OK] Disconnected")

if __name__ == "__main__":
    main()
