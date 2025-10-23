#!/usr/bin/env python3
"""
Example 10: Complete Simulation Demo

This example demonstrates a complete simulation scenario using
all available simulated data types and features.

What you'll learn:
- How to work with all simulated data types
- How to create a complete monitoring system
- How to handle real-world scenarios
- How to build a production-ready OPC UA client
"""

import sys
import os
import time
import threading
import statistics
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient, QdsNodeId

class SimulationMonitor:
    """Complete simulation monitoring system"""
    
    def __init__(self):
        self.client = QNetLinksOpcClient()
        self.running = False
        self.data_history = {
            "DateTime": [],
            "BooleanVector": [],
            "IntegerVector": [],
            "FloatVector": []
        }
        self.stats = {
            "total_updates": 0,
            "start_time": None,
            "errors": 0
        }
    
    def start(self):
        """Start the complete simulation monitor"""
        print("=== Example 10: Complete Simulation Demo ===")
        print("This example demonstrates a complete simulation scenario")
        print()
        
        try:
            print("1. Initializing simulation monitor...")
            self.client.start()
            print("   [OK] Connected to OPC UA server")
            
            print("\n2. Setting up comprehensive monitoring...")
            self.setup_monitoring()
            
            print("\n3. Starting data collection...")
            self.running = True
            self.stats["start_time"] = time.time()
            
            # Start background data analysis
            analysis_thread = threading.Thread(target=self.background_analysis, daemon=True)
            analysis_thread.start()
            
            print("\n4. Simulation monitor is running...")
            print("   [INFO] Press Ctrl+C to stop")
            print("   [INFO] You'll see real-time data updates and periodic analysis")
            
            # Keep running until interrupted
            while self.running:
                time.sleep(1)
                
        except KeyboardInterrupt:
            print("\n   [STOP] Stopping simulation monitor...")
            self.running = False
            
        except Exception as e:
            print(f"   [ERROR] Error: {e}")
            self.stats["errors"] += 1
            
        finally:
            self.cleanup()
    
    def setup_monitoring(self):
        """Set up monitoring for all simulated data types"""
        # Monitor DateTime
        try:
            self.client.subscribe("ns=1;s=Qds.DateTime", self.create_handler("DateTime"))
            print("   [OK] Monitoring DateTime")
        except Exception as e:
            print(f"   [WARN] DateTime monitoring failed: {e}")
            self.stats["errors"] += 1
        
        # Monitor Boolean Vector
        try:
            self.client.subscribe("ns=1;s=Qdv.BooleanVector", self.create_handler("BooleanVector"))
            print("   [OK] Monitoring BooleanVector")
        except Exception as e:
            print(f"   [WARN] BooleanVector monitoring failed: {e}")
            self.stats["errors"] += 1
        
        # Monitor Integer Vector
        try:
            self.client.subscribe("ns=1;s=Qdv.IntegerVector", self.create_handler("IntegerVector"))
            print("   [OK] Monitoring IntegerVector")
        except Exception as e:
            print(f"   [WARN] IntegerVector monitoring failed: {e}")
            self.stats["errors"] += 1
        
        # Monitor Float Vector
        try:
            self.client.subscribe("ns=1;s=Qdv.FloatVector", self.create_handler("FloatVector"))
            print("   [OK] Monitoring FloatVector")
        except Exception as e:
            print(f"   [WARN] FloatVector monitoring failed: {e}")
            self.stats["errors"] += 1
    
    def create_handler(self, data_type):
        """Create a data handler for a specific data type"""
        def handler(node, value, data):
            self.stats["total_updates"] += 1
            self.data_history[data_type].append({
                'timestamp': time.time(),
                'value': value
            })
            
            # Show real-time updates
            if data_type == "DateTime":
                print(f"   [TIME] {value}")
            else:
                print(f"   [DATA] {data_type}: {value}")
                
        return handler
    
    def background_analysis(self):
        """Background thread for periodic data analysis"""
        while self.running:
            time.sleep(10)  # Analyze every 10 seconds
            if self.running:
                self.analyze_data()
    
    def analyze_data(self):
        """Analyze collected data"""
        print("\n   [ANALYSIS] === Data Analysis Report ===")
        
        runtime = time.time() - self.stats["start_time"]
        print(f"   [STAT] Runtime: {runtime:.1f} seconds")
        print(f"   [STAT] Total updates: {self.stats['total_updates']}")
        print(f"   [STAT] Update rate: {self.stats['total_updates']/runtime:.2f} updates/second")
        print(f"   [STAT] Errors: {self.stats['errors']}")
        
        for data_type, history in self.data_history.items():
            if history:
                print(f"   [STAT] {data_type}: {len(history)} samples")
                
                # Analyze latest value
                latest = history[-1]['value']
                if hasattr(latest, '__len__') and len(latest) > 0:
                    print(f"   [DATA] {data_type} latest: {latest}")
                    if isinstance(latest[0], (int, float)):
                        print(f"   [STAT] {data_type} range: {min(latest)} to {max(latest)}")
        
        print("   [ANALYSIS] === End Report ===\n")
    
    def cleanup(self):
        """Clean up resources"""
        print("\n5. Final analysis...")
        self.analyze_data()
        
        print("\n6. Disconnecting...")
        self.client.disconnect()
        print("   [OK] Simulation monitor stopped")

def main():
    """Main function"""
    monitor = SimulationMonitor()
    monitor.start()

if __name__ == "__main__":
    main()
