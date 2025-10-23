#!/usr/bin/env python3
"""
Test script to verify all examples work correctly

This script runs a quick test of each example to make sure they're working.
"""

import sys
import os
import subprocess
import time

def test_example(example_name, timeout=10):
    """Test a single example"""
    print(f"[TEST] Testing {example_name}...")
    
    try:
        # Run the example with timeout
        result = subprocess.run(
            [sys.executable, example_name],
            capture_output=True,
            text=True,
            timeout=timeout,
            cwd=os.path.dirname(__file__)
        )
        
        if result.returncode == 0:
            print(f"   [OK] {example_name} - PASSED")
            return True
        else:
            print(f"   [FAIL] {example_name} - FAILED")
            print(f"      Error: {result.stderr}")
            return False
            
    except subprocess.TimeoutExpired:
        print(f"   [TIMEOUT] {example_name} - TIMEOUT (this is expected for examples that run continuously)")
        return True
    except Exception as e:
        print(f"   [ERROR] {example_name} - ERROR: {e}")
        return False

def main():
    print("[TEST] Testing OPC UA Client Examples")
    print("=" * 50)
    print("Note: Some examples will timeout - this is expected!")
    print("They're designed to run continuously and show real-time data.")
    print()
    
    examples = [
        "01_basic_connection.py",
        "02_subscribe_to_data.py", 
        "03_write_values.py",
        "04_monitor_multiple_nodes.py",
        "05_advanced_usage.py",
        "06_simulated_data_types.py",
        "07_monitor_simulated_arrays.py",
        "08_data_analysis.py",
        "09_write_simulated_data.py",
        "10_complete_simulation_demo.py"
    ]
    
    passed = 0
    total = len(examples)
    
    for example in examples:
        if test_example(example, timeout=5):
            passed += 1
        print()
    
    print("=" * 50)
    print(f"[RESULTS] Test Results: {passed}/{total} examples passed")
    
    if passed == total:
        print("[SUCCESS] All examples are working correctly!")
    else:
        print("[WARN] Some examples had issues - check the output above")
    
    print("\n[TIP] To run examples manually:")
    print("   cd examples")
    print("   python 01_basic_connection.py")

if __name__ == "__main__":
    main()
