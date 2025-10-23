#!/usr/bin/env python3
"""
Example 8: Data Analysis and Statistics

This example shows how to collect and analyze simulated data
to understand patterns and generate statistics.

What you'll learn:
- How to collect data over time
- How to calculate statistics (mean, min, max, variance)
- How to detect patterns in data
- How to visualize data trends
"""

import sys
import os
import time
import statistics
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from run_client_opcua import QNetLinksOpcClient, QdsNodeId

class DataAnalyzer:
    """Class to analyze OPC UA data"""
    
    def __init__(self):
        self.data_history = {
            "DateTime": [],
            "BooleanVector": [],
            "IntegerVector": [],
            "FloatVector": []
        }
        self.start_time = time.time()
    
    def add_data(self, data_type, value):
        """Add new data point to history"""
        timestamp = time.time() - self.start_time
        self.data_history[data_type].append({
            'timestamp': timestamp,
            'value': value
        })
    
    def analyze_data(self):
        """Analyze collected data and generate statistics"""
        print("\n=== Data Analysis Results ===")
        
        for data_type, history in self.data_history.items():
            if not history:
                print(f"\n[ANALYSIS] {data_type}: No data collected")
                continue
                
            print(f"\n[ANALYSIS] {data_type}:")
            print(f"   [STAT] Total samples: {len(history)}")
            print(f"   [STAT] Collection time: {history[-1]['timestamp']:.1f} seconds")
            print(f"   [STAT] Sample rate: {len(history)/history[-1]['timestamp']:.2f} samples/second")
            
            # Analyze the latest value
            latest = history[-1]['value']
            print(f"   [DATA] Latest value: {latest}")
            
            # If it's numeric data, calculate statistics
            if isinstance(latest, (int, float)):
                values = [entry['value'] for entry in history]
                print(f"   [STAT] Min: {min(values):.3f}")
                print(f"   [STAT] Max: {max(values):.3f}")
                print(f"   [STAT] Mean: {statistics.mean(values):.3f}")
                if len(values) > 1:
                    print(f"   [STAT] Std Dev: {statistics.stdev(values):.3f}")
            
            # If it's an array, analyze array statistics
            elif hasattr(latest, '__len__') and len(latest) > 0:
                print(f"   [STAT] Array length: {len(latest)}")
                if isinstance(latest[0], (int, float)):
                    all_values = []
                    for entry in history:
                        if hasattr(entry['value'], '__len__'):
                            all_values.extend(entry['value'])
                    
                    if all_values:
                        print(f"   [STAT] All values - Min: {min(all_values):.3f}, Max: {max(all_values):.3f}")
                        print(f"   [STAT] All values - Mean: {statistics.mean(all_values):.3f}")
                        if len(all_values) > 1:
                            print(f"   [STAT] All values - Std Dev: {statistics.stdev(all_values):.3f}")

def main():
    print("=== Example 8: Data Analysis and Statistics ===")
    print("This example shows how to analyze simulated data")
    print()
    
    # Create the client and analyzer
    client = QNetLinksOpcClient()
    analyzer = DataAnalyzer()
    
    def create_analyzer_handler(data_type):
        """Create a handler that analyzes data"""
        def handler(node, value, data):
            analyzer.add_data(data_type, value)
            print(f"   [DATA] {data_type}: {value}")
        return handler
    
    try:
        print("1. Connecting to OPC UA server...")
        client.start()
        print("   [OK] Connected successfully!")
        
        print("\n2. Setting up data collection...")
        
        # Subscribe to DateTime
        try:
            client.subscribe("ns=1;s=Qds.DateTime", create_analyzer_handler("DateTime"))
            print("   [OK] Subscribed to DateTime")
        except Exception as e:
            print(f"   [WARN] DateTime subscription failed: {e}")
        
        # Subscribe to Boolean Vector
        try:
            client.subscribe("ns=1;s=Qdv.BooleanVector", create_analyzer_handler("BooleanVector"))
            print("   [OK] Subscribed to BooleanVector")
        except Exception as e:
            print(f"   [WARN] BooleanVector subscription failed: {e}")
        
        # Subscribe to Integer Vector
        try:
            client.subscribe("ns=1;s=Qdv.IntegerVector", create_analyzer_handler("IntegerVector"))
            print("   [OK] Subscribed to IntegerVector")
        except Exception as e:
            print(f"   [WARN] IntegerVector subscription failed: {e}")
        
        # Subscribe to Float Vector
        try:
            client.subscribe("ns=1;s=Qdv.FloatVector", create_analyzer_handler("FloatVector"))
            print("   [OK] Subscribed to FloatVector")
        except Exception as e:
            print(f"   [WARN] FloatVector subscription failed: {e}")
        
        print("\n3. Collecting data for 20 seconds...")
        print("   [INFO] Collecting data for analysis...")
        
        # Collect data for 20 seconds
        time.sleep(20)
        
        print("\n4. Analyzing collected data...")
        analyzer.analyze_data()
        
    except KeyboardInterrupt:
        print("\n   [STOP] Stopped by user")
        print("\n4. Analyzing collected data...")
        analyzer.analyze_data()
        
    except Exception as e:
        print(f"   [ERROR] Error: {e}")
        print("   [TIP] Make sure the OPC UA server is running!")
        
    finally:
        print("\n5. Disconnecting...")
        client.disconnect()
        print("   [OK] Disconnected")

if __name__ == "__main__":
    main()
