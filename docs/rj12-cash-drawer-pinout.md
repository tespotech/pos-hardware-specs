# RJ12 (6P6C) Cash Drawer Kick Interface & Voltage Pinout

Most commercial POS terminals and receipt printers use a 6-pin RJ12 (often informally called RJ11) drawer-kick port. **Mismatched pinouts or solenoid voltages are the #1 cause of burnt printer kick circuits on pilot installs.**

## 1. Standard Epson-Compatible Pinout (Most Common Worldwide)

| Pin | Function | Notes |
| :---: | :--- | :--- |
| 1 | Frame Ground (FG) | Chassis ground |
| 2 | Drawer Kick-Out Drive Signal 1 (`DK1-`) | Switched ground via printer MOSFET |
| 3 | Drawer Open/Close Status Switch | Optional micro-switch sense |
| 4 | Power Supply (`+24V DC` or `+12V DC`) | Must match drawer solenoid rating |
| 5 | Drawer Kick-Out Drive Signal 2 (`DK2-`) | Secondary drawer or unused |
| 6 | Signal Ground (SG) | Switch return |

## 2. Voltage Matching Rules

- **24V Printer Kick Port + 12V Drawer**: **DO NOT CONNECT** — over-voltage can burn the 12V solenoid coil or trip the printer power rail.
- **12V POS RJ12 Port + 24V Drawer**: Drawer clicks faintly or fails to open reliably.
- **Recommended Pulse Width**: `50–100 ms` ON (`t1`), `100–200 ms` OFF (`t2`). Never exceed `200 ms` continuous duty.

> Full integration guide: [POS Cash Drawer Cable Compatibility Checklist](https://tespotech.com/pos-cash-drawer-cable-compatibility-checklist/)
