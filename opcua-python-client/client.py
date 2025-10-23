#!/usr/bin/env python3
"""
OPC UA Client for QNetLinks Server

This client connects to the QNetLinks OPC UA server and browses its structure.
The server should be running on: opc.tcp://127.0.0.1:9999/QNetLinks/opc-ua/server

Usage:
    pip install -r requirements.txt
    python client.py

Prerequisites:
    - The QNetLinks OPC UA server must be running
    - Python 3.11+ environment
"""

import asyncio
import logging
from asyncua import Client, Node
from asyncua.ua import NodeClass
from typing import List, Dict, Any

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

class QNetLinksClient:
    """OPC UA Client for QNetLinks Server"""
    
    def __init__(self, endpoint_url: str = "opc.tcp://127.0.0.1:9999"):
        self.endpoint_url = endpoint_url
        self.client = None
        
    async def connect(self) -> bool:
        """Connect to the OPC UA server"""
        try:
            self.client = Client(url=self.endpoint_url)
            await self.client.connect()
            logger.info(f"Successfully connected to {self.endpoint_url}")
            return True
        except Exception as e:
            logger.error(f"Failed to connect to server: {e}")
            return False
    
    async def disconnect(self):
        """Disconnect from the OPC UA server"""
        if self.client:
            await self.client.disconnect()
            logger.info("Disconnected from server")
    
    async def browse_node(self, node: Node, level: int = 0) -> None:
        """Recursively browse a node and its children"""
        indent = "  " * level
        
        try:
            # Get node information
            node_id = await node.read_node_id()
            browse_name = await node.read_browse_name()
            node_class = await node.read_node_class()
            display_name = await node.read_display_name()
            
            # Display node information
            node_type = "Folder" if node_class == NodeClass.Object else "Variable"
            logger.info(f"{indent}{node_type}: {display_name.Text} (ID: {node_id})")
            
            # If it's an object, browse its children
            if node_class == NodeClass.Object:
                children = await node.get_children()
                for child in children:
                    await self.browse_node(child, level + 1)
                    
        except Exception as e:
            logger.warning(f"{indent}Error browsing node: {e}")
    
    async def browse_server_structure(self) -> None:
        """Browse the entire server structure starting from Objects folder"""
        try:
            # Get the Objects folder
            objects_folder = self.client.get_objects_node()
            logger.info("=== OPC UA Server Structure ===")
            await self.browse_node(objects_folder)
            
        except Exception as e:
            logger.error(f"Error browsing server structure: {e}")
    
    async def find_qnetlinks_folder(self) -> Node:
        """Find and return the QNetLinks folder"""
        try:
            objects_folder = self.client.get_objects_node()
            children = await objects_folder.get_children()
            
            for child in children:
                browse_name = await child.read_browse_name()
                if browse_name.Name == "QNetLinks":
                    logger.info("Found QNetLinks folder")
                    return child
                    
            logger.warning("QNetLinks folder not found")
            return None
            
        except Exception as e:
            logger.error(f"Error finding QNetLinks folder: {e}")
            return None
    
    async def browse_qnetlinks_variables(self) -> None:
        """Browse variables in the QNetLinks folder"""
        try:
            qnetlinks_folder = await self.find_qnetlinks_folder()
            if not qnetlinks_folder:
                return
                
            logger.info("\n=== QNetLinks Variables ===")
            await self.browse_node(qnetlinks_folder)
            
        except Exception as e:
            logger.error(f"Error browsing QNetLinks variables: {e}")
    
    async def get_server_info(self) -> None:
        """Get and display server information"""
        try:
            # Get server node
            server_node = self.client.get_server_node()
            
            # Read server information
            server_array = await server_node.get_child("ServerArray")
            server_namespace_array = await server_node.get_child("NamespaceArray")
            
            logger.info("=== Server Information ===")
            logger.info(f"Server Array: {await server_array.read_value()}")
            logger.info(f"Namespace Array: {await server_namespace_array.read_value()}")
            
        except Exception as e:
            logger.error(f"Error getting server info: {e}")

async def main():
    """Main function to run the OPC UA client"""
    client = QNetLinksClient()
    
    try:
        # Connect to server
        if not await client.connect():
            logger.error("Failed to connect to server. Make sure the QNetLinks server is running.")
            return
        
        # Get server information
        await client.get_server_info()
        
        # Browse server structure
        await client.browse_server_structure()
        
        # Browse QNetLinks specific variables
        await client.browse_qnetlinks_variables()
        
    except KeyboardInterrupt:
        logger.info("Client interrupted by user")
    except Exception as e:
        logger.error(f"Unexpected error: {e}")
    finally:
        # Always disconnect
        await client.disconnect()

if __name__ == "__main__":
    print("QNetLinks OPC UA Client")
    print("=" * 50)
    print("Connecting to server...")
    print("Make sure the QNetLinks server is running on opc.tcp://127.0.0.1:9999/QNetLinks/opc-ua/server")
    print("=" * 50)
    
    asyncio.run(main())
