#!/usr/bin/env python3
"""
Example 9: Write to Simulated Data

This example shows how to write values to simulated data nodes
and see the effects of your changes.

What you'll learn:
- How to write to array nodes
- How to modify simulated data
- How to see the effects of your writes
- How to handle write permissions
"""

import sys
import os
import time
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient, QdsNodeId

def main():
    print("=== Example 9: Write to Simulated Data ===")
    print("This example shows how to write to simulated data nodes")
    print()
    
    # Create the client
    client = QNetLinksOpcClient()
    
    # Track what we write
    write_attempts = []
    
    def create_write_monitor_handler(data_type):
        """Create a handler that monitors what we write"""
        def handler(node, value, data):
            print(f"   [MONITOR] {data_type} changed to: {value}")
        return handler
    
    try:
        print("1. Connecting to OPC UA server...")
        client.start()
        print("   [OK] Connected successfully!")
        
        print("\n2. Setting up write monitoring...")
        
        # Subscribe to monitor changes
        try:
            client.subscribe("ns=1;s=Qdv.BooleanVector", create_write_monitor_handler("BooleanVector"))
            print("   [OK] Monitoring BooleanVector changes")
        except Exception as e:
            print(f"   [WARN] BooleanVector monitoring failed: {e}")
        
        try:
            client.subscribe("ns=1;s=Qdv.IntegerVector", create_write_monitor_handler("IntegerVector"))
            print("   [OK] Monitoring IntegerVector changes")
        except Exception as e:
            print(f"   [WARN] IntegerVector monitoring failed: {e}")
        
        try:
            client.subscribe("ns=1;s=Qdv.FloatVector", create_write_monitor_handler("FloatVector"))
            print("   [OK] Monitoring FloatVector changes")
        except Exception as e:
            print(f"   [WARN] FloatVector monitoring failed: {e}")
        
        print("\n3. Attempting to write to simulated data...")
        
        # Try to write to Boolean Vector
        try:
            print("   [WRITE] Writing to BooleanVector...")
            new_boolean_array = [True, False, True, False, True]
            client.write_int_array("ns=1;s=Qdv.BooleanVector", new_boolean_array)
            write_attempts.append(("BooleanVector", new_boolean_array))
            print(f"   [OK] Wrote BooleanVector: {new_boolean_array}")
        except Exception as e:
            print(f"   [WARN] BooleanVector write failed: {e}")
        
        time.sleep(2)
        
        # Try to write to Integer Vector
        try:
            print("   [WRITE] Writing to IntegerVector...")
            new_integer_array = [10, 20, 30, 40, 50]
            client.write_int_array("ns=1;s=Qdv.IntegerVector", new_integer_array)
            write_attempts.append(("IntegerVector", new_integer_array))
            print(f"   [OK] Wrote IntegerVector: {new_integer_array}")
        except Exception as e:
            print(f"   [WARN] IntegerVector write failed: {e}")
        
        time.sleep(2)
        
        # Try to write to Float Vector
        try:
            print("   [WRITE] Writing to FloatVector...")
            new_float_array = [1.1, 2.2, 3.3, 4.4, 5.5]
            client.write_int_array("ns=1;s=Qdv.FloatVector", new_float_array)
            write_attempts.append(("FloatVector", new_float_array))
            print(f"   [OK] Wrote FloatVector: {new_float_array}")
        except Exception as e:
            print(f"   [WARN] FloatVector write failed: {e}")
        
        print("\n4. Monitoring for changes...")
        print("   [INFO] Watching for 10 seconds to see if writes took effect...")
        time.sleep(10)
        
        print("\n5. Summary of write attempts:")
        for data_type, values in write_attempts:
            print(f"   [WRITE] {data_type}: {values}")
        
        print("\n6. Reading current values to verify...")
        
        # Read back the current values
        for data_type, node_id in [
            ("BooleanVector", "ns=1;s=Qdv.BooleanVector"),
            ("IntegerVector", "ns=1;s=Qdv.IntegerVector"),
            ("FloatVector", "ns=1;s=Qdv.FloatVector")
        ]:
            try:
                node = client.client.get_node(node_id)
                current_value = node.get_value()
                print(f"   [READ] {data_type}: {current_value}")
            except Exception as e:
                print(f"   [WARN] Could not read {data_type}: {e}")
        
    except Exception as e:
        print(f"   [ERROR] Error: {e}")
        print("   [TIP] Make sure the OPC UA server is running!")
        
    finally:
        print("\n7. Disconnecting...")
        client.disconnect()
        print("   [OK] Disconnected")

if __name__ == "__main__":
    main()
