#!/usr/bin/env python3
"""
Example 6: Working with Simulated Data Types

This example shows how to work with the various simulated data types
available on the OPC UA server.

What you'll learn:
- How to read different data types (Boolean, Int16, Float, Double, String, DateTime)
- How to work with arrays (BooleanVector, IntegerVector, FloatVector)
- How to handle different data formats
"""

import sys
import os
import time
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient, QdsNodeId

def main():
    print("=== Example 6: Working with Simulated Data Types ===")
    print("This example shows how to work with various simulated data types")
    print()
    
    # Create the client
    client = QNetLinksOpcClient()
    
    # Define the available simulated data nodes
    simulated_nodes = {
        "DateTime": "ns=1;s=Qds.DateTime",
        "BooleanVector": "ns=1;s=Qdv.BooleanVector", 
        "IntegerVector": "ns=1;s=Qdv.IntegerVector",
        "FloatVector": "ns=1;s=Qdv.FloatVector"
    }
    
    try:
        print("1. Connecting to OPC UA server...")
        client.start()
        print("   [OK] Connected successfully!")
        
        print("\n2. Reading simulated data types...")
        
        # Read DateTime (we know this works)
        try:
            node = client.client.get_node(simulated_nodes["DateTime"])
            value = node.get_value()
            print(f"   [DATA] DateTime: {value}")
        except Exception as e:
            print(f"   [WARN] DateTime not available: {e}")
        
        # Read Boolean Vector
        try:
            node = client.client.get_node(simulated_nodes["BooleanVector"])
            value = node.get_value()
            print(f"   [DATA] BooleanVector: {value}")
            print(f"   [INFO] Type: {type(value)}, Length: {len(value) if hasattr(value, '__len__') else 'N/A'}")
        except Exception as e:
            print(f"   [WARN] BooleanVector not available: {e}")
        
        # Read Integer Vector
        try:
            node = client.client.get_node(simulated_nodes["IntegerVector"])
            value = node.get_value()
            print(f"   [DATA] IntegerVector: {value}")
            print(f"   [INFO] Type: {type(value)}, Length: {len(value) if hasattr(value, '__len__') else 'N/A'}")
        except Exception as e:
            print(f"   [WARN] IntegerVector not available: {e}")
        
        # Read Float Vector
        try:
            node = client.client.get_node(simulated_nodes["FloatVector"])
            value = node.get_value()
            print(f"   [DATA] FloatVector: {value}")
            print(f"   [INFO] Type: {type(value)}, Length: {len(value) if hasattr(value, '__len__') else 'N/A'}")
        except Exception as e:
            print(f"   [WARN] FloatVector not available: {e}")
        
        print("\n3. Analyzing data patterns...")
        
        # Try to read multiple times to see if data changes
        print("   [INFO] Reading DateTime multiple times to see changes...")
        for i in range(3):
            try:
                node = client.client.get_node(simulated_nodes["DateTime"])
                value = node.get_value()
                print(f"   [DATA] DateTime #{i+1}: {value}")
                time.sleep(1)
            except Exception as e:
                print(f"   [WARN] Error reading DateTime: {e}")
                break
        
    except Exception as e:
        print(f"   [ERROR] Error: {e}")
        print("   [TIP] Make sure the OPC UA server is running!")
        
    finally:
        print("\n4. Disconnecting...")
        client.disconnect()
        print("   [OK] Disconnected")

if __name__ == "__main__":
    main()
