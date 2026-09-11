# 🛒 Shopping Cart Application

[![Python Version](https://img.shields.io/badge/Python-3.8%2B-blue.svg)](https://www.python.org/)
[![UI](https://img.shields.io/badge/UI-Gradio-orange.svg)](https://www.gradio.app/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](#license)

A lightweight, user-friendly shopping cart and billing application tailored for rural and small-scale shops. It offers both an interactive Command-Line Interface (CLI) and a clean web-based graphical user interface (GUI) powered by **Gradio**.

---

## 📌 Overview

Small retail stores and rural shopkeepers often require a hassle-free, lightweight solution to manage customer carts and compute bills without complex, expensive point-of-sale (POS) systems. 

This project provides:
- **Zero-clutter product catalog**: Quick item selection with predefined pricing in INR (₹).
- **Flexible interfaces**: Both terminal/CLI mode for rapid input and a Gradio web UI for mouse/touch-friendly operation.
- **Smart payment calculation**: Built-in payment gateway abstraction supporting UPI (with 10% cashback discount) and Card payments.

---

## ✨ Features

- **Dual-Mode Operation**:
  - **Terminal / CLI**: Quick numeric menu-driven cart billing.
  - **Web GUI (Gradio)**: Visual dropdowns, quantity inputs, real-time cart summary, and instant payment breakdown.
- **Object-Oriented Payment Gateways**:
  - `PaymentGateway` base class.
  - `UPI`: Applies an automatic **10% cashback discount** to incentivize digital payments.
  - `Card`: Processes standard card payments.
- **Dynamic Cart Tracking**:
  - Real-time subtotal and cumulative total calculation.
  - Itemized cart receipts showing quantity and per-item pricing.
- **Minimal Dependencies**: Runs seamlessly on standard Python environments with only `gradio` needed for the web UI.

---

## 📦 Product Catalog

The system comes preloaded with standard computer & electronics accessories:

| Item ID | Product Name | Price (₹) |
| :---: | :--- | :---: |
| 1 | Laptop | ₹50,000 |
| 2 | Mobile | ₹20,000 |
| 3 | Headphones | ₹2,000 |
| 4 | Keyboard | ₹1,500 |
| 5 | Mouse | ₹500 |
| 6 | Monitor | ₹12,000 |
| 7 | USB Drive | ₹800 |
| 8 | Charger | ₹1,000 |
| 9 | Webcam | ₹2,500 |
| 10 | Speaker | ₹3,000 |

---

## 🚀 Getting Started

### Prerequisites

- **Python 3.8+** installed on your system.
- Git (optional, for cloning).

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/GOKUL-V003/Shopping-Cart-.git
   cd Shopping-Cart-
   ```

2. **Install required dependencies:**
   ```bash
   pip install gradio
   ```

---

## 💻 Usage

Run the Python script directly from your terminal:

```bash
python mini_project.py
```

### 1. Terminal / CLI Flow
1. Browse the listed items and their prices in the terminal.
2. Enter the item number and desired quantity. Repeat until all items are added.
3. Enter `0` to finish shopping.
4. Select payment method (`1` for UPI, `2` for Card) to see the final computed amount.

### 2. Gradio Web Interface Flow
After executing the script, Gradio will launch a local web server (usually at `http://127.0.0.1:7860`).

1. Open the URL in your web browser.
2. Select an item from the **Select Item** dropdown and specify the **Quantity**.
3. Click **Add to Cart** to update the cart summary and total price.
4. Select your **Payment Method** (UPI / Card).
5. Click **Pay Now** to generate the final receipt and cashback details.

---

## 🏗️ Architecture & OOP Design

The project utilizes Object-Oriented Programming (OOP) principles to model payments:

```mermaid
classDiagram
    class PaymentGateway {
        +pay(amount)
    }
    class UPI {
        +pay(amount) : 10% Cashback applied
    }
    class Card {
        +pay(amount) : Standard amount
    }

    PaymentGateway <|-- UPI
    PaymentGateway <|-- Card
```

---

## 🔮 Future Improvements

- [ ] Add item removal / quantity modification in the cart.
- [ ] Support custom inventory management (add/edit items and prices dynamically).
- [ ] PDF / Printable bill generation for customers.
- [ ] Multi-language support (Regional languages for rural shopkeepers).
- [ ] Database persistence using SQLite.

---

## 👤 Author

Developed by **[Gokul V](https://github.com/GOKUL-V003)**

Contributions, issues, and feature requests are welcome!
