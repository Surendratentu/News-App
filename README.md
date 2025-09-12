# 📰 News App

A simple news application built using **HTML, CSS, and JavaScript**.  
It fetches the latest news from [NewsAPI.org](https://newsapi.org) and displays them in a clean card layout.

---

## 🚀 Features
- Fetches **top headlines** in real-time  
- **Search bar** to find news articles by keyword  
- **Category filters** (e.g., Sports, Technology, Business, Health, etc.)  
- **Infinite scroll** – automatically loads more articles when you scroll down  
- **Dark/Light mode toggle** for better reading experience  
- Responsive card layout for news articles  
- Each article includes an image, title, description, and link to the source  

---

## 📂 Project Structure

news-app/
│── index.html # Main HTML file
│── style.css # Styling
│── app.js # JavaScript (API fetch + DOM updates)
│── README.md # Project documentation


---

## 🔑 API Key Setup
1. Go to [NewsAPI.org](https://newsapi.org)  
2. Create a free account  
3. Copy your **API Key**  
4. Open `app.js` and replace:
   ```javascript
   const apiKey = "YOUR_API_KEY";
with your actual key.


▶️ How to Run

Clone or download this repository

Open index.html in your browser

Use the search bar or category buttons to filter news

Scroll down to load more articles (infinite scroll)

Click the toggle button to switch between dark and light mode

⚠️ Notes

Free NewsAPI keys may block requests directly from the browser due to CORS restrictions.

If that happens, you’ll need to set up a simple backend proxy (Node.js/Express) to securely use the key.