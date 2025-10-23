#!/usr/bin/env python3
"""
Python OPC UA Client using opcua library (equivalent to run.client.ts)

This client uses the opcua library instead of asyncua to avoid compatibility issues.
"""

import time
import logging
import sys
import os
from typing import Callable, List, Optional
from opcua import Client
from opcua.ua import NodeId

# Configure logging (suppress OPC UA cleanup errors)
logging.basicConfig(
    level=logging.CRITICAL,  # Only show critical errors
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Suppress specific OPC UA cleanup errors
import warnings
warnings.filterwarnings("ignore", category=UserWarning, module="opcua")

class QNetLinksOpcClient:
    """OPC UA Client using opcua library"""
    
    def __init__(self, endpoint_url: str = "opc.tcp://127.0.0.1:9999/QNetLinks/opc-ua/server"):
        self.endpoint_url = endpoint_url
        self.client: Optional[Client] = None
        self.subscriptions = {}  # Store active subscriptions
        
    def start(self, callback: Optional[Callable] = None) -> 'QNetLinksOpcClient':
        """Start the OPC UA client"""
        try:
            # Create and connect client
            self.client = Client(self.endpoint_url)
            self.client.connect()
            logger.info(f"Connected to {self.endpoint_url}")
            
            # Call callback if provided
            if callback:
                callback(self)
                
        except Exception as e:
            logger.error(f"Error starting client: {e}")
            
        return self
    
    def subscribe(self, node_id: str, callback: Callable) -> None:
        """Subscribe to a node for data changes"""
        try:
            if not self.client:
                raise Exception("Client not started. Call start() first.")
            
            # Get the node
            node = self.client.get_node(node_id)
            
            # Create a proper handler class
            class DataChangeHandler:
                def __init__(self, callback_func):
                    self.callback_func = callback_func
                
                def datachange_notification(self, node, val, data):
                    self.callback_func(node, val, data)
            
            handler = DataChangeHandler(callback)
            
            # Create subscription
            subscription = self.client.create_subscription(1000, handler)
            
            # Subscribe to data changes
            handle = subscription.subscribe_data_change(node)
            
            # Store subscription info
            self.subscriptions[handle] = {
                'subscription': subscription,
                'callback': callback,
                'node_id': node_id
            }
            
            logger.info(f"Subscribed to node: {node_id} with handle: {handle}")
            
        except Exception as e:
            logger.error(f"Error subscribing to {node_id}: {e}")
    
    def write(self, node_id: str, value: int) -> None:
        """Write a single integer value to a node"""
        try:
            if not self.client:
                raise Exception("Client not started. Call start() first.")
                
            node = self.client.get_node(node_id)
            node.write_value(value)
            logger.debug(f"Wrote {value} to {node_id}")
        except Exception as e:
            logger.error(f"Error writing to {node_id}: {e}")
    
    def write_int_array(self, node_id: str, values: List[int]) -> None:
        """Write an array of integers to a node"""
        try:
            if not self.client:
                raise Exception("Client not started. Call start() first.")
                
            node = self.client.get_node(node_id)
            node.write_value(values)
            logger.debug(f"Wrote array {values} to {node_id}")
        except Exception as e:
            logger.error(f"Error writing array to {node_id}: {e}")
    
    def disconnect(self):
        """Disconnect from the OPC UA server"""
        if self.client:
            try:
                # Suppress stderr during disconnect to hide cleanup errors
                with open(os.devnull, 'w') as devnull:
                    old_stderr = sys.stderr
                    sys.stderr = devnull
                    try:
                        self.client.disconnect()
                    finally:
                        sys.stderr = old_stderr
                print("Disconnected from server")
            except Exception:
                # Ignore any cleanup errors - they're normal when disconnecting
                print("Disconnected from server")

# Node ID constants
class QdsNodeId:
    QdsDateTime = "ns=1;s=Qds.DateTime"
    QdsBoolean = "ns=1;s=Qds.Boolean"
    QdsInt16 = "ns=1;s=Qds.Int16"

def run1():
    """Method 1: Start client with callback for subscription"""
    print("Starting OPC UA client...")
    
    client = QNetLinksOpcClient()
    
    def on_client_ready(client_instance):
        """Callback when client is ready"""
        print("Connected! Subscribing to DateTime node...")
        # Subscribe to DateTime node (like TypeScript run1)
        def handle_datetime_data(node, val, data):
            # Python opcua library converts OPC UA DateTime to Python datetime
            # This is equivalent to TypeScript's raw OPC UA structure
            print(f"DateTime: {val}")
        
        client_instance.subscribe(QdsNodeId.QdsDateTime, handle_datetime_data)
    
    try:
        client.start(on_client_ready)
        # Keep running for a while to see data changes
        time.sleep(10)
    finally:
        client.disconnect()
        print("Disconnected from server")

def run2():
    """Method 2: Manual subscription and periodic writing"""
    print("=== Method 2: Manual subscription and periodic writing ===")
    
    client = QNetLinksOpcClient()
    
    try:
        client.start()
        
        # Subscribe to a simple node
        client.subscribe(
            QdsNodeId.QdsBoolean,
            lambda node, val, data: print(f"Boolean received: {val}")
        )
        
        # Periodic writing
        i_value = 0
        for _ in range(10):  # Run for 30 seconds (10 * 3)
            try:
                # Write some test values
                client.write(QdsNodeId.QdsBoolean, i_value)
                
                # Toggle value
                i_value = 0 if i_value else 1
                print(f"Wrote value: {i_value}")
                
            except Exception as e:
                print(f"Error in periodic writer: {e}")
            
            time.sleep(3)  # 3 second interval
        
    finally:
        client.disconnect()
        print("Disconnected from server")

def main():
    """Main function"""
    print("Python OPC UA Client")
    print("=" * 30)
    
    try:
        # Run Method 1
        run1()
        
        # Wait a bit between methods
        time.sleep(2)
        
        # Uncomment to run Method 2
        # run2()
        
    except KeyboardInterrupt:
        print("Client interrupted by user")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    main()
