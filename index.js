document.addEventListener("DOMContentLoaded", () => {
  
  const categories = ["business", "entertainment", "health", "science", "sports", "technology"];
  const apiKey = "your_api_key_here"; // Replace with your NewsAPI key
  const defaultImage = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYiubDRIYRLgixkO2GHknQG9JcFIWJyKY7b0b6UVIS0C7dSAHeTtRG3uutUmtDKqKjPPY&usqp=CAU";

  let currentCategory = "business";
  let currentPage = 1;
  let pageSize = 12;
  let isLoading = false;
  let searchQuery = "";

  
  const navDrawer = document.getElementById("nav-drawer");
  const navBar = document.getElementById("nav-bar");
  const drawerBar = document.getElementById("drawer-bar");
  const toggleButton = document.getElementById("toggle-mode");
  const menuButton = document.getElementById("menu-btn");
  const closeDrawerButton = document.getElementById("close-drawer-btn");
  const errorDiv = document.getElementById("error");
  const newsContainer = document.getElementById("news-container");
  const searchInput = document.getElementById("search-input");

 
  function debounce(fn, delay) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }


  function createCategoryElements(parent) {
    parent.innerHTML = "";
    categories.forEach(category => {
      const navItem = document.createElement("div");
      navItem.classList.add("nav-item");
      navItem.textContent = category.charAt(0).toUpperCase() + category.slice(1);

      navItem.addEventListener("click", () => {
        currentCategory = category;
        searchQuery = "";
        currentPage = 1;
        newsContainer.innerHTML = "";

        document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
        navItem.classList.add("active");

        fetchNews();
        navDrawer.classList.remove("open");
      });

      parent.appendChild(navItem);
    });
  }

  
  async function fetchNews() {
    if (isLoading) return;
    isLoading = true;
    errorDiv.classList.add("hidden");

    try {
      let apiUrl = "";

      if (searchQuery) {
        apiUrl = `https://newsapi.org/v2/everything?q=${encodeURIComponent(searchQuery)}&language=en&sortBy=publishedAt&page=${currentPage}&pageSize=${pageSize}&apiKey=${apiKey}`;
      } else {
        apiUrl = `https://newsapi.org/v2/top-headlines?country=us&category=${currentCategory}&page=${currentPage}&pageSize=${pageSize}&apiKey=${apiKey}`;
      }

      const response = await fetch(apiUrl);
      const data = await response.json();

      if (data.status !== "ok") {
        throw new Error(data.message || "Failed to fetch news. Check API key or quota.");
      }

      if (!data.articles || data.articles.length === 0) {
        if (currentPage === 1) newsContainer.innerHTML = "";
        errorDiv.textContent = "No news found.";
        errorDiv.classList.remove("hidden");
        return;
      }

      if (currentPage === 1) newsContainer.innerHTML = "";
      displayNews(data.articles);
      currentPage++;
    } catch (error) {
      console.error("Error fetching news:", error);
      errorDiv.textContent = error.message || "Failed to load news. Please try again.";
      errorDiv.classList.remove("hidden");
    } finally {
      isLoading = false;
    }
  }

 
  function displayNews(articles) {
    articles.forEach(article => {
      const newsItem = document.createElement("div");
      newsItem.classList.add("news-item");

      const imageUrl = article.urlToImage || defaultImage;

      newsItem.innerHTML = `
        <img src="${imageUrl}" alt="News Image" />
        <div class="content">
          <h2>${article.title}</h2>
          <p>${article.description || "No description available"}</p>
          <a href="${article.url}" target="_blank" rel="noopener noreferrer">Read more</a>
        </div>
      `;

      newsContainer.appendChild(newsItem);
    });
  }

  
  searchInput.addEventListener("input", debounce((e) => {
    searchQuery = e.target.value.trim();
    currentPage = 1;
    newsContainer.innerHTML = "";
    fetchNews();
  }, 500));

  // Infinite scroll
  window.addEventListener("scroll", () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
      fetchNews();
    }
  });

  // Dark mode toggle
  toggleButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    toggleButton.textContent = document.body.classList.contains("dark-mode") ? "☀" : "☾";
  });

  // Mobile drawer toggle
  menuButton.addEventListener("click", () => navDrawer.classList.toggle("open"));
  closeDrawerButton.addEventListener("click", () => navDrawer.classList.remove("open"));

  
  createCategoryElements(navBar);
  createCategoryElements(drawerBar);

  // Highlight default category
  document.querySelectorAll(".nav-item").forEach(item => {
    if (item.textContent.toLowerCase() === currentCategory) item.classList.add("active");
  });

  // Fetch initial news
  fetchNews();
});
