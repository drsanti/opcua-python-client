#!/usr/bin/env python3
"""
Example 2: Subscribe to Data Changes

This example shows how to subscribe to a node and receive data changes
in real-time, just like the TypeScript version.

What you'll learn:
- How to subscribe to data changes
- How to handle real-time data updates
- How to use callbacks
"""

import sys
import os
import time
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient, QdsNodeId

def main():
    print("=== Example 2: Subscribe to Data Changes ===")
    print("This example shows how to subscribe to real-time data updates")
    print()
    
    # Create the client
    client = QNetLinksOpcClient()
    
    # Counter for received data
    data_count = 0
    
    def on_data_received(node, value, data):
        """This function is called every time the data changes"""
        nonlocal data_count
        data_count += 1
        print(f"   [DATA] Data update #{data_count}: {value}")
    
    try:
        print("1. Connecting to OPC UA server...")
        client.start()
        print("   [OK] Connected successfully!")
        
        print("\n2. Subscribing to DateTime changes...")
        client.subscribe(QdsNodeId.QdsDateTime, on_data_received)
        print("   [OK] Subscribed! You'll see data updates every second...")
        
        print("\n3. Waiting for data updates (10 seconds)...")
        print("   (Press Ctrl+C to stop early)")
        
        # Wait for 10 seconds to see data updates
        time.sleep(10)
        
        print(f"\n   [INFO] Total updates received: {data_count}")
        
    except KeyboardInterrupt:
        print("\n   [STOP] Stopped by user")
        
    except Exception as e:
        print(f"   [ERROR] Error: {e}")
        print("   [TIP] Make sure the OPC UA server is running!")
        
    finally:
        print("\n4. Disconnecting...")
        client.disconnect()
        print("   [OK] Disconnected")

if __name__ == "__main__":
    main()
