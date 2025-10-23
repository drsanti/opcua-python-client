@echo off
REM OPC UA Client Examples Runner
REM Usage: run_example.bat [example_number]
REM Example: run_example.bat 1

echo OPC UA Client Examples Runner
echo =============================

if "%1"=="" (
    echo Usage: run_example.bat [example_number]
    echo.
    echo Available examples:
    echo   1 - Basic Connection
    echo   2 - Subscribe to Data
    echo   3 - Write Values
    echo   4 - Monitor Multiple Nodes
    echo   5 - Advanced Usage
    echo   6 - Simulated Data Types
    echo   7 - Monitor Simulated Arrays
    echo   8 - Data Analysis
    echo   9 - Write Simulated Data
    echo  10 - Complete Simulation Demo
    echo.
    echo Example: run_example.bat 1
    goto :end
)

if "%1"=="1" (
    echo Running Example 1: Basic Connection...
    python 01_basic_connection.py
) else if "%1"=="2" (
    echo Running Example 2: Subscribe to Data...
    python 02_subscribe_to_data.py
) else if "%1"=="3" (
    echo Running Example 3: Write Values...
    python 03_write_values.py
) else if "%1"=="4" (
    echo Running Example 4: Monitor Multiple Nodes...
    python 04_monitor_multiple_nodes.py
) else if "%1"=="5" (
    echo Running Example 5: Advanced Usage...
    python 05_advanced_usage.py
) else if "%1"=="6" (
    echo Running Example 6: Simulated Data Types...
    python 06_simulated_data_types.py
) else if "%1"=="7" (
    echo Running Example 7: Monitor Simulated Arrays...
    python 07_monitor_simulated_arrays.py
) else if "%1"=="8" (
    echo Running Example 8: Data Analysis...
    python 08_data_analysis.py
) else if "%1"=="9" (
    echo Running Example 9: Write Simulated Data...
    python 09_write_simulated_data.py
) else if "%1"=="10" (
    echo Running Example 10: Complete Simulation Demo...
    python 10_complete_simulation_demo.py
) else (
    echo Invalid example number: %1
    echo Use 1, 2, 3, 4, 5, 6, 7, 8, 9, or 10
)

:end
pause
