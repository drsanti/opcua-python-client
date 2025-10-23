#!/usr/bin/env python3
"""
Example 7: Monitor Simulated Arrays

This example shows how to subscribe to and monitor simulated array data
that changes over time.

What you'll learn:
- How to subscribe to array data
- How to monitor changing array values
- How to analyze array data patterns
"""

import sys
import os
import time
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient, QdsNodeId

def main():
    print("=== Example 7: Monitor Simulated Arrays ===")
    print("This example shows how to monitor simulated array data")
    print()
    
    # Create the client
    client = QNetLinksOpcClient()
    
    # Track received data
    received_data = {
        "BooleanVector": [],
        "IntegerVector": [],
        "FloatVector": []
    }
    
    def create_array_handler(array_name):
        """Create a handler for array data"""
        def handler(node, value, data):
            received_data[array_name].append(value)
            print(f"   [ARRAY] {array_name}: {value}")
            
            # Analyze the array
            if hasattr(value, '__len__'):
                print(f"   [INFO] Length: {len(value)}")
                if len(value) > 0:
                    print(f"   [INFO] First value: {value[0]}, Last value: {value[-1]}")
                    if isinstance(value[0], (int, float)):
                        print(f"   [INFO] Min: {min(value)}, Max: {max(value)}")
        return handler
    
    try:
        print("1. Connecting to OPC UA server...")
        client.start()
        print("   [OK] Connected successfully!")
        
        print("\n2. Setting up array subscriptions...")
        
        # Subscribe to Boolean Vector
        try:
            client.subscribe("ns=1;s=Qdv.BooleanVector", create_array_handler("BooleanVector"))
            print("   [OK] Subscribed to BooleanVector")
        except Exception as e:
            print(f"   [WARN] BooleanVector subscription failed: {e}")
        
        # Subscribe to Integer Vector
        try:
            client.subscribe("ns=1;s=Qdv.IntegerVector", create_array_handler("IntegerVector"))
            print("   [OK] Subscribed to IntegerVector")
        except Exception as e:
            print(f"   [WARN] IntegerVector subscription failed: {e}")
        
        # Subscribe to Float Vector
        try:
            client.subscribe("ns=1;s=Qdv.FloatVector", create_array_handler("FloatVector"))
            print("   [OK] Subscribed to FloatVector")
        except Exception as e:
            print(f"   [WARN] FloatVector subscription failed: {e}")
        
        print("\n3. Monitoring array data for 15 seconds...")
        print("   [INFO] You'll see array updates as they change...")
        
        # Monitor for 15 seconds
        time.sleep(15)
        
        print("\n4. Summary of received array data:")
        for array_name, data in received_data.items():
            print(f"   [STAT] {array_name}: {len(data)} updates received")
            if data:
                print(f"   [INFO] Latest array: {data[-1]}")
        
    except KeyboardInterrupt:
        print("\n   [STOP] Stopped by user")
        
    except Exception as e:
        print(f"   [ERROR] Error: {e}")
        print("   [TIP] Make sure the OPC UA server is running!")
        
    finally:
        print("\n5. Disconnecting...")
        client.disconnect()
        print("   [OK] Disconnected")

if __name__ == "__main__":
    main()
