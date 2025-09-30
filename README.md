# 🎉 Giphy Search App

A simple web app to search, view trending, get random, and upload GIFs using the GIPHY API.Made by Obuna Chidimma 

# ✨ Features
- 🔍 Search GIFs by keyword
- 📈 View trending GIFs
- 🎲 Fetch a random GIF
- ⬆️ Upload your own GIFs
- 🖼️ Responsive grid layout for displaying GIFs
- 🛠️ Tech Stack


## 🔧Tools Used
- HTML 
- CSS 
- JavaScript
- Webpack / Vite (for bundling and dev server)
- GIPHY API




# 📂 Project Structure
- src/


├── config.js 

      # Stores API key

├── giphy.js

        # Functions to call - - GIPHY API


├── main.js     

    # Handles DOM + events

├── css/

 └── style.css # App styling

└── index.html      # Entry HTML

# ⚙️ Setup & Installation

Clone this repo:

git clone https://github.com/your-ObunaChidimma/giphy.git
cd giphy-app


Install dependencies:

npm install


Add your API key in src/config.js:

export const GIPHY_API_KEY = "your_api_key_here";


Start the development server:

npm start


Open http://localhost:8080 (or the port shown) in your browser.

### 📌 Example API Endpoints Used
- Search: https://api.giphy.com/v1/gifs/search
- Trending: https://api.giphy.com/v1/gifs/trending
- Random: https://api.giphy.com/v1/gifs/random
- Upload: https://upload.giphy.com/v1/gifs


# 🚀 Future Improvements
- Add pagination / infinite scroll
- Dark mode toggle
Save favorite GIFs locally


# 📜 License

This project is open-source and available under the MIT License.