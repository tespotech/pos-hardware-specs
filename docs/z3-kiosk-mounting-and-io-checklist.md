# Tesp Z3 Self-Checkout & Self-Ordering Kiosk Mounting & I/O Checklist

Applies to **Tesp Z3** (`Z3W` Windows 10/11 IoT / `Z3A` Android 11–14, `21.5"` / `27"` capacitive touch) in floor-standing, countertop, or wall-mount configurations.

- Product Specs: [Tesp Z3 Self-Checkout Kiosk](https://tespotech.com/hardware/self-checkout-kiosks/z3-self-checkout-kiosk/)
- Full Engineering Guide: [Self-Checkout Kiosk Hardware Buying & Deployment Guide](https://tespotech.com/self-checkout-kiosk-hardware-buying-deployment-guide/)

## 1. Pre-Deployment Mechanical & Site Checks

- [ ] **Mounting format confirmed**: Floor-standing pedestal (anchor-bolted or weighted base), countertop desk mount, or VESA wall mount.
- [ ] **ADA / Equality Act reach height**: Keep primary interactive touch zone and EMV PIN-pad height within `900–1220 mm` from finished floor.
- [ ] **EMV / NFC payment terminal bracket**: Specify exact acquirer terminal model (Ingenico, Verifone, PAX, Castles, Adyen) so Tesp cuts the matching steel bracket and cable pass-through before dispatch.
- [ ] **Printer roll spec**: Confirm **58 mm standard** vs **80 mm optional** built-in thermal receipt printer before production.
- [ ] **2D Barcode / QR scanner mode**: Confirm USB HID vs. Virtual COM (`USB-CDC`) to avoid non-US keyboard layout character corruption on AZERTY / QWERTZ / Cyrillic / Arabic host OSes.
- [ ] **Network & power**: Prefer wired Gigabit Ethernet over store Wi-Fi for payment and KDS reliability; isolate AC line from high-inductance kitchen/refrigeration compressors.
