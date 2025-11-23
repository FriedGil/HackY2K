# Setting Up a Virtual Environment and Installing Pygame

Follow these steps to create a Python virtual environment and install **Pygame**.

## 1. Create a Virtual Environment

Run the following in your terminal inside your project directory:

```bash
python3 -m venv venv
```

This will create a folder named `venv`.

## 2. Activate the Virtual Environment

### macOS / Linux

```bash
source venv/bin/activate
```

### Windows (PowerShell)

```powershell
.\venv\Scripts\Activate
```

## 3. Upgrade pip (recommended)

```bash
pip install --upgrade pip
```

## 4. Install Pygame

```bash
pip install pygame
```

## 5. Verify Installation

```bash
python -c "import pygame; print(pygame.__version__)"
```

You should see the installed version number printed.

You're ready to start building with Pygame!
