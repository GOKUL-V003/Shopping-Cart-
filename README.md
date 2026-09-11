# 🛒 Shopping Cart Application

[![Deploy to GitHub Pages](https://github.com/GOKUL-V003/Shopping-Cart-/actions/workflows/deploy.yml/badge.svg)](https://github.com/GOKUL-V003/Shopping-Cart-/actions/workflows/deploy.yml)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-success.svg?style=flat&logo=github)](https://gokul-v003.github.io/Shopping-Cart-/)
[![Python Version](https://img.shields.io/badge/Python-3.8%2B-blue.svg?logo=python)](https://www.python.org/)
[![UI](https://img.shields.io/badge/UI-Gradio%20%26%20Web-orange.svg)](https://gokul-v003.github.io/Shopping-Cart-/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](#license)

> **🚀 Live Web Application**: **[https://gokul-v003.github.io/Shopping-Cart-/](https://gokul-v003.github.io/Shopping-Cart-/)**

A lightweight, user-friendly shopping cart and Point-of-Sale (POS) billing application tailored for rural and small-scale shops. It features a responsive web application hosted on **GitHub Pages**, along with the original interactive Python & Gradio script (`mini_project.py`).

---

## 📌 Overview

Small retail stores and rural shopkeepers often require a hassle-free, lightweight solution to manage customer carts and compute bills without complex, expensive POS systems. 

This project provides:
- **Zero-clutter product catalog**: Quick item selection with predefined pricing in INR (₹).
- **Flexible interfaces**: Both a high-contrast web app for mobile/desktop browsers and a terminal/CLI Python mode.
- **Smart payment calculation**: Built-in payment gateway abstraction supporting **UPI (with 10% instant cashback discount)**, **Card payments**, and **Cash with change calculator**.
- **Printable customer receipts**: Instant invoice generation formatted for small shop billing.

---

## 🌐 Live Web Demo

You can try the live shopping cart interface directly in your browser without installing anything:
👉 **[Open Live Demo on GitHub Pages](https://gokul-v003.github.io/Shopping-Cart-/)**

### Web App Highlights
- 📱 **Mobile & Tablet Friendly**: Designed for shop owners on smartphones or tablets.
- ⚡ **Instant UPI QR & Cashback**: Visual QR code preview with automatic 10% discount deduction.
- 💵 **Cash Calculator**: Enter customer cash and instantly calculate change to return.
- 🖨️ **Printable Invoices**: Single-click printing (`Ctrl+P` / Print button) with clean tabular layout.
- 🔊 **Sound Feedback & Dark Mode**: Subtle audio cues and easy light/dark theme toggling.

---

## ✨ Features

- **Dual-Mode Operation**:
  - **Live Web GUI**: Dynamic catalog, search bar, category tabs, cart slide-over drawer, and instant receipt generator.
  - **Terminal / CLI**: Quick numeric menu-driven cart billing for terminal environments.
- **Object-Oriented Payment Architecture**:
  - `PaymentGateway`: Base class for payment handling.
  - `UPI`: Applies an automatic **10% cashback discount** to incentivize digital payments.
  - `Card`: Standard electronic card payment processing.
  - `Cash`: Cash calculator computing change due to customers.
- **Dynamic Cart Tracking**:
  - Real-time subtotal and cumulative total calculation.
  - Itemized cart receipts showing quantity and per-item pricing.

---

## 📦 Product Catalog

The system comes preloaded with standard computer & electronics accessories:

| Item ID | Product Name | Category | Price (₹) | UPI Cashback Price (10% Off) |
| :---: | :--- | :--- | :---: | :---: |
| 1 | Laptop | Computers | ₹50,000 | **₹45,000** |
| 2 | Mobile | Computers | ₹20,000 | **₹18,000** |
| 3 | Headphones | Audio & Video | ₹2,000 | **₹1,800** |
| 4 | Keyboard | Peripherals | ₹1,500 | **₹1,350** |
| 5 | Mouse | Peripherals | ₹500 | **₹450** |
| 6 | Monitor | Computers | ₹12,000 | **₹10,800** |
| 7 | USB Drive | Accessories | ₹800 | **₹720** |
| 8 | Charger | Accessories | ₹1,000 | **₹900** |
| 9 | Webcam | Audio & Video | ₹2,500 | **₹2,250** |
| 10 | Speaker | Audio & Video | ₹3,000 | **₹2,700** |

---

## 💻 Running the Python Version Locally

If you wish to run the original Python Colab / Gradio application:

### 1. Clone the repository
```bash
git clone https://github.com/GOKUL-V003/Shopping-Cart-.git
cd Shopping-Cart-
```

### 2. Install dependencies
```bash
pip install gradio
```

### 3. Run the script
```bash
python mini_project.py
```

- **Terminal CLI**: Prompts you for item numbers and quantities, followed by UPI/Card payment selection.
- **Gradio Web Interface**: Automatically opens at `http://127.0.0.1:7860` with an interactive web UI.

---

## 🏗️ Architecture & OOP Design

The project utilizes Object-Oriented Programming (OOP) principles to model payments consistently across both Python and JavaScript:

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
    class Cash {
        +pay(amount, cashGiven) : Change calculated
    }

    PaymentGateway <|-- UPI
    PaymentGateway <|-- Card
    PaymentGateway <|-- Cash
```

---

## ⚙️ Deployment Setup

This project uses **GitHub Actions** for continuous deployment to **GitHub Pages**:
- Workflow file: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
- To enable GitHub Pages on your repository:
  1. Go to repository **Settings** → **Pages**.
  2. Under **Build and deployment > Source**, select **GitHub Actions** (or branch `gh-pages` / `main`).
  3. The website will automatically build and publish to `https://<username>.github.io/<repo>/`.

---

## 👤 Author

Developed by **[Gokul V](https://github.com/GOKUL-V003)**

Contributions, issues, and feature requests are welcome!
