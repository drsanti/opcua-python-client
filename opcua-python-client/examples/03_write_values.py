#!/usr/bin/env python3
"""
Example 3: Write Values to OPC UA Server

This example shows how to write values to OPC UA nodes.

What you'll learn:
- How to write single values
- How to write arrays
- How to handle write operations
"""

import sys
import os
import time
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient, QdsNodeId

def main():
    print("=== Example 3: Write Values to OPC UA Server ===")
    print("This example shows how to write values to OPC UA nodes")
    print()
    
    # Create the client
    client = QNetLinksOpcClient()
    
    try:
        print("1. Connecting to OPC UA server...")
        client.start()
        print("   [OK] Connected successfully!")
        
        print("\n2. Writing single values...")
        
        # Write different values to Boolean node
        values_to_write = [0, 1, 0, 1]
        for i, value in enumerate(values_to_write):
            print(f"   [WRITE] Writing {value} to Boolean node...")
            client.write(QdsNodeId.QdsBoolean, value)
            time.sleep(1)  # Wait 1 second between writes
            print(f"   [OK] Written: {value}")
        
        print("\n3. Writing array values...")
        
        # Write array to Int16 node (if it supports arrays)
        try:
            array_values = [10, 20, 30, 40, 50]
            print(f"   [WRITE] Writing array {array_values} to Int16 node...")
            client.write_int_array(QdsNodeId.QdsInt16, array_values)
            print(f"   [OK] Array written: {array_values}")
        except Exception as e:
            print(f"   [WARN] Array write not supported: {e}")
        
        print("\n4. Reading back the values...")
        
        # Read the Boolean value back
        try:
            node = client.client.get_node(QdsNodeId.QdsBoolean)
            current_value = node.get_value()
            print(f"   [READ] Current Boolean value: {current_value}")
        except Exception as e:
            print(f"   [WARN] Could not read Boolean value: {e}")
            print("   [TIP] The Boolean node might not exist on this server")
        
    except Exception as e:
        print(f"   [ERROR] Error: {e}")
        print("   [TIP] Make sure the OPC UA server is running and supports writing!")
        
    finally:
        print("\n5. Disconnecting...")
        client.disconnect()
        print("   [OK] Disconnected")

if __name__ == "__main__":
    main()
