# Gripper simulator

Explore UI state transitions in a browser without hardware. Open index.html alongside fake-bridge.js. The canvas and status label show the current position. The page keeps the latest 20 events in memory.

## Test a connection failure

Open the gripper, disconnect and confirm both movement buttons are disabled. Reconnect and close it. Reset clears the event history and returns to the initial connected and closed state. No camera, network, device driver or desktop permissions are required.
