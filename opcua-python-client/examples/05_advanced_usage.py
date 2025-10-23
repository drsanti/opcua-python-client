#!/usr/bin/env python3
"""
Example 5: Advanced Usage - Complete OPC UA Client

This example shows a complete OPC UA client with all features:
- Reading values
- Writing values
- Subscribing to changes
- Error handling
- Periodic operations

What you'll learn:
- How to build a complete OPC UA application
- How to handle errors properly
- How to combine reading, writing, and subscribing
"""

import sys
import os
import time
import threading
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient, QdsNodeId

class AdvancedOpcClient:
    """Advanced OPC UA Client with all features"""
    
    def __init__(self):
        self.client = QNetLinksOpcClient()
        self.running = False
        self.data_count = 0
        
    def start(self):
        """Start the advanced client"""
        print("[START] Starting Advanced OPC UA Client...")
        
        try:
            # Connect to server
            self.client.start()
            print("[OK] Connected to OPC UA server")
            
            # Set up data monitoring
            self.setup_monitoring()
            
            # Start periodic operations
            self.start_periodic_operations()
            
            # Keep running
            self.running = True
            print("[RUN] Client is running... (Press Ctrl+C to stop)")
            
            # Wait for user interrupt
            while self.running:
                time.sleep(1)
                
        except KeyboardInterrupt:
            print("\n[STOP] Stopping client...")
            self.running = False
            
        except Exception as e:
            print(f"[ERROR] Error: {e}")
            
        finally:
            self.cleanup()
    
    def setup_monitoring(self):
        """Set up data monitoring for multiple nodes"""
        print("\n[MONITOR] Setting up data monitoring...")
        
        def datetime_handler(node, value, data):
            self.data_count += 1
            print(f"   [DATA] DateTime #{self.data_count}: {value}")
        
        def boolean_handler(node, value, data):
            print(f"   [DATA] Boolean: {value}")
        
        # Subscribe to nodes
        self.client.subscribe(QdsNodeId.QdsDateTime, datetime_handler)
        self.client.subscribe(QdsNodeId.QdsBoolean, boolean_handler)
        
        print("   [OK] Monitoring active")
    
    def start_periodic_operations(self):
        """Start periodic write operations"""
        print("\n[WRITE] Starting periodic write operations...")
        
        def periodic_writer():
            counter = 0
            while self.running:
                try:
                    # Write alternating values
                    value = counter % 2
                    self.client.write(QdsNodeId.QdsBoolean, value)
                    print(f"   [WRITE] Wrote Boolean: {value}")
                    
                    counter += 1
                    time.sleep(3)  # Write every 3 seconds
                    
                except Exception as e:
                    print(f"   [WARN] Write error: {e}")
                    time.sleep(1)
        
        # Start writer in background thread
        writer_thread = threading.Thread(target=periodic_writer, daemon=True)
        writer_thread.start()
        print("   [OK] Periodic writer started")
    
    def cleanup(self):
        """Clean up resources"""
        print("\n[CLEANUP] Cleaning up...")
        self.running = False
        self.client.disconnect()
        print("[OK] Cleanup complete")

def main():
    print("=== Example 5: Advanced OPC UA Client ===")
    print("This example shows a complete OPC UA application")
    print("Features: Reading, Writing, Subscribing, Error Handling")
    print()
    
    # Create and start the advanced client
    advanced_client = AdvancedOpcClient()
    advanced_client.start()

if __name__ == "__main__":
    main()
