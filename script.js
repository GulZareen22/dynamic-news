document.addEventListener('DOMContentLoaded', () => {
    const newsContainer = document.getElementById('news-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    let currentCategory = 'general';
    let allArticles = [];

    // Fetch news from the API
    async function fetchNews(category = 'general', searchQuery = '') {
        newsContainer.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> Loading latest news...</div>';
        
        try {
            // In a real implementation, you would use your News API key here
            // For demonstration, we'll use a mock response
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Mock data for demonstration purposes
            const mockData = {
                articles: [
                    {
                        title: "New Breakthrough in Renewable Energy",
                        description: "Scientists have developed a new solar panel technology that increases efficiency by 40%.",
                        urlToImage: "https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                        publishedAt: new Date().toISOString(),
                        source: { name: "Science Daily" },
                        category: "science",
                        url: "#"
                    },
                    {
                        title: "Stock Market Reaches All-Time High",
                        description: "Major indices have surged as economic recovery continues to exceed expectations.",
                        urlToImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                        publishedAt: new Date(Date.now() - 86400000).toISOString(),
                        source: { name: "Financial Times" },
                        category: "business",
                        url: "#"
                    },
                    {
                        title: "Tech Giant Unveils New Smartphone",
                        description: "The latest flagship device features revolutionary camera technology and extended battery life.",
                        urlToImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                        publishedAt: new Date(Date.now() - 172800000).toISOString(),
                        source: { name: "Tech News" },
                        category: "technology",
                        url: "#"
                    },
                    {
                        title: "New Film Breaks Box Office Records",
                        description: "The latest superhero movie has taken the world by storm, earning over $500 million in its opening weekend.",
                        urlToImage: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                        publishedAt: new Date(Date.now() - 259200000).toISOString(),
                        source: { name: "Entertainment Weekly" },
                        category: "entertainment",
                        url: "#"
                    },
                    {
                        title: "Researchers Discover New Health Benefits of Mediterranean Diet",
                        description: "A new study confirms additional benefits of the Mediterranean diet for heart health and longevity.",
                        urlToImage: "https://www.news-medical.net/image-handler/ts/20230222091547/ri/950/src/images/news/ImageForNews_739601_16770753462302844.jpg",
                        publishedAt: new Date(Date.now() - 345600000).toISOString(),
                        source: { name: "Health Journal" },
                        category: "health",
                        url: "#"
                    },
                    {
                        title: "National Team Wins International Championship",
                        description: "In a stunning upset, the underdog team has claimed the world championship title.",
                        urlToImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                        publishedAt: new Date(Date.now() - 432000000).toISOString(),
                        source: { name: "Sports Network" },
                        category: "sports",
                        url: "#"
                    }
                ]
            };

            // Filter by category if needed
            let articles = mockData.articles;
            if (category !== 'general') {
                articles = articles.filter(article => article.category === category);
            }
            
            // Filter by search query if provided
            if (searchQuery) {
                const query = searchQuery.toLowerCase();
                articles = articles.filter(article => 
                    article.title.toLowerCase().includes(query) || 
                    article.description.toLowerCase().includes(query)
                );
            }
            
            allArticles = articles;
            displayNews(articles);
        } catch (error) {
            newsContainer.innerHTML = `
                <div class="error">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>Failed to load news. Please try again later.</p>
                    <p>${error.message}</p>
                </div>
            `;
        }
    }

    // Display news articles
    function displayNews(articles) {
        if (articles.length === 0) {
            newsContainer.innerHTML = '<div class="error">No articles found. Try a different search or category.</div>';
            return;
        }

        newsContainer.innerHTML = '';
        articles.forEach(article => {
            const articleEl = document.createElement('div');
            articleEl.classList.add('news-card');
            
            const date = new Date(article.publishedAt).toLocaleDateString();
            
            articleEl.innerHTML = `
                <img src="${article.urlToImage}" alt="${article.title}" class="news-image">
                <div class="news-content">
                    <div class="news-source">
                        <span class="news-category">${article.category}</span>
                        <span class="news-date">${date}</span>
                    </div>
                    <h3 class="news-title">${article.title}</h3>
                    <p class="news-description">${article.description}</p>
                    <a href="${article.url}" target="_blank" class="read-more">Read More <i class="fas fa-arrow-right"></i></a>
                </div>
            `;
            
            newsContainer.appendChild(articleEl);
        });
    }

    // Event listeners for category filters
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            currentCategory = button.dataset.category;
            fetchNews(currentCategory);
        });
    });

    // Event listener for search
    searchBtn.addEventListener('click', () => {
        fetchNews(currentCategory, searchInput.value);
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            fetchNews(currentCategory, searchInput.value);
        }
    });

    // Initial fetch
    fetchNews();
});