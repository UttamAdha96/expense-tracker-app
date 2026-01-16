# Expense Tracker App

A simple and clean **React Native expense tracker** built with **Expo**.  
Track your income and expenses, filter by day/month/year, and manage transactions easily.

---

## 🖥️ Features

- Add income and expense transactions.
- Filter transactions by **day**, **month**, or **year**.
- View **total income, total expense, and balance**.
- Persistent storage using **AsyncStorage**.
- Modern UI with **SafeAreaView**, card-style layout, and circular buttons.
- Back button support and smooth navigation between screens.

---

## 📱 Screens

1. **Home Screen**
   - Shows total balance, income, and expense.
   - List of filtered transactions.
   - Filter buttons (day/month/year).
   - Add button to navigate to Add Transaction screen.
![Screenshot_2026-01-16-10-45-11-84_f73b71075b1de7323614b647fe394240](https://github.com/user-attachments/assets/24afffe6-8a26-4486-a171-a833df5c66db)


2. **Add Transaction Screen**
   - Form to add a new transaction: title, amount, type (income/expense).
   - Modern card-style UI with rounded inputs.
   - Back button to return to Home screen.
   - Save button to persist transaction using AsyncStorage.
![Screenshot_2026-01-16-10-44-02-14_f73b71075b1de7323614b647fe394240](https://github.com/user-attachments/assets/9e497433-9b2b-44ea-a120-cf5638b30d2b)


---

## 🛠️ Tech Stack

- **React Native** (with Expo)
- **TypeScript**
- **React Navigation / Expo Router**
- **@react-native-async-storage/async-storage**
- **@react-native-picker/picker** for selecting transaction type

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 16
- npm or yarn
- Expo CLI installed (local CLI recommended)

### Installation

1. Clone the repo:

```bash
git clone https://github.com/<your-username>/expense-tracker-app.git
cd expense-tracker-app
