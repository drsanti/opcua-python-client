#!/usr/bin/env python3
"""
Example 4: Monitor Multiple Nodes

This example shows how to subscribe to multiple nodes at the same time
and handle different types of data.

What you'll learn:
- How to subscribe to multiple nodes
- How to handle different data types
- How to organize multiple subscriptions
"""

import sys
import os
import time
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient, QdsNodeId

def main():
    print("=== Example 4: Monitor Multiple Nodes ===")
    print("This example shows how to monitor multiple nodes simultaneously")
    print()
    
    # Create the client
    client = QNetLinksOpcClient()
    
    # Track data from different nodes
    node_data = {
        'DateTime': [],
        'Boolean': [],
        'Int16': []
    }
    
    def create_data_handler(node_name):
        """Create a data handler for a specific node"""
        def handler(node, value, data):
            node_data[node_name].append(value)
            print(f"   [DATA] {node_name}: {value}")
        return handler
    
    try:
        print("1. Connecting to OPC UA server...")
        client.start()
        print("   [OK] Connected successfully!")
        
        print("\n2. Setting up multiple subscriptions...")
        
        # Subscribe to DateTime node
        print("   [SUB] Subscribing to DateTime...")
        client.subscribe(QdsNodeId.QdsDateTime, create_data_handler('DateTime'))
        
        # Subscribe to Boolean node
        print("   [SUB] Subscribing to Boolean...")
        client.subscribe(QdsNodeId.QdsBoolean, create_data_handler('Boolean'))
        
        # Subscribe to Int16 node
        print("   [SUB] Subscribing to Int16...")
        client.subscribe(QdsNodeId.QdsInt16, create_data_handler('Int16'))
        
        print("   [OK] All subscriptions active!")
        
        print("\n3. Monitoring data for 15 seconds...")
        print("   (You'll see updates from all nodes)")
        
        # Monitor for 15 seconds
        time.sleep(15)
        
        print("\n4. Summary of received data:")
        for node_name, data in node_data.items():
            print(f"   [STAT] {node_name}: {len(data)} updates")
            if data:
                print(f"      Latest value: {data[-1]}")
        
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
