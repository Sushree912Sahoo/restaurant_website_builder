// Menu Data
const menuData = {
    "Soup (Veg)": [
        { name: "Sweet Corn Soup", price: 50 },
        { name: "Hot & Sour Soup", price: 50 },
        { name: "Lemon Coriander Soup", price: 60 },
        { name: "Manchow Soup", price: 50 }
    ],
    "Veg Starter": [
        { name: "French Fries", price: 80 },
        { name: "Veg Manchurian", price: 100 },
        { name: "Gobi Pakoda", price: 80 },
        { name: "Gobi Chilly / Manchurian", price: 90 },
        { name: "Crispy Corn", price: 100 },
        { name: "Corn Salt & Pepper", price: 110 },
        { name: "Baby Corn Chilly / Manchurian", price: 110 },
        { name: "Crispy Baby Corn", price: 100 },
        { name: "Paneer Pakoda (10 pcs)", price: 100 },
        { name: "Mushroom Pakoda", price: 90 },
        { name: "Paneer Chilly", price: 120 },
        { name: "Mushroom Chilly", price: 110 },
        { name: "Paneer Majestic", price: 140 },
        { name: "Chilly Potato", price: 100 }
    ],
    "Non-Veg Starter": [
        { name: "Egg Omelet", price: 50 },
        { name: "Egg Boiled / Bhurji", price: 50 },
        { name: "Egg Chilly / Manchurian", price: 100 },
        { name: "Fish Chilly / Manchurian", price: 140 },
        { name: "Fish Crispy / Apollo", price: 140 },
        { name: "Chicken Pakoda", price: 100 },
        { name: "Chicken Chilly", price: 130 },
        { name: "Chicken 65", price: 130 },
        { name: "Chicken Ginger Garlic", price: 150 },
        { name: "Chicken Drumstick (4 pcs)", price: 140 },
        { name: "Chicken Lollipop (4 pcs)", price: 150 },
        { name: "Crispy Chicken", price: 140 },
        { name: "Chicken Salt & Pepper", price: 140 },
        { name: "Crispy Prawn", price: 160 },
        { name: "Prawn Chilly / Manchurian", price: 160 },
        { name: "Salt & Pepper Garlic Prawn", price: 150 },
        { name: "Dragon Chicken", price: 180 },
        { name: "Dry Mushroom Chicken", price: 160 },
        { name: "Chicken Patiala", price: 160 },
        { name: "Chicken Afghani", price: 160 }
    ],
    "Sea Food": [
        { name: "Fish Mustard", price: 50 },
        { name: "Fish Masala", price: 70 },
        { name: "Prawn Masala", price: 130 },
        { name: "Prawn Hyderabadi", price: 140 },
        { name: "Methi Prawn", price: 150 },
        { name: "Schezwan Prawn", price: 180 },
        { name: "Schezwan Fish", price: 200 }
    ],
    "Tandoori": [
        { name: "Paneer Tikka", price: 160 },
        { name: "Chicken Tikka", price: 170 },
        { name: "Malai Chicken Tikka", price: 200 },
        { name: "Tangdi Kabab (2 pcs)", price: 160 },
        { name: "Chicken Tangdi (1 pc)", price: 130 },
        { name: "Full Chicken Tandoori", price: 500 }
    ],
    "Salad & Papad": [
        { name: "Plain Papad", price: 20 },
        { name: "Masala Papad", price: 30 },
        { name: "Green Salad", price: 40 },
        { name: "Plain Curd", price: 20 }
    ],
    "Bread & Roti": [
        { name: "Tawa Roti", price: 10 },
        { name: "Butter Roti", price: 15 },
        { name: "Paratha", price: 20 },
        { name: "Lacha Paratha", price: 30 },
        { name: "Plain Naan", price: 25 },
        { name: "Butter Naan", price: 30 },
        { name: "Masala Naan", price: 40 },
        { name: "Garlic Naan", price: 40 }
    ],
    "Dal": [
        { name: "Plain Dal", price: 20 },
        { name: "Dal Fry", price: 40 },
        { name: "Dal Tadka", price: 50 },
        { name: "Veg Tadka", price: 60 },
        { name: "Egg Tadka", price: 80 }
    ],
    "Indian Veg": [
        { name: "Aloo Jeera", price: 80 },
        { name: "Mix Veg Fry", price: 90 },
        { name: "Mix Veg Masala", price: 100 },
        { name: "Mix Veg Butter Masala", price: 120 },
        { name: "Mix Veg Kadai / Hyderabadi", price: 130 },
        { name: "Mix Veg Kurma", price: 130 },
        { name: "Navratna Kurma", price: 150 },
        { name: "Paneer / Mushroom Masala", price: 80 },
        { name: "Paneer / Mushroom Butter Masala", price: 120 },
        { name: "Paneer / Mushroom Kadai / Do Pyaza", price: 130 },
        { name: "Mutter Paneer", price: 140 },
        { name: "Paneer / Mushroom Punjabi", price: 140 },
        { name: "Kaju / Shahi Paneer", price: 150 },
        { name: "Paneer / Mushroom Kurma", price: 150 },
        { name: "Paneer / Mushroom Lababdar", price: 150 },
        { name: "Paneer Tikka Masala", price: 180 }
    ],
    "Rice & Biryani": [
        { name: "Plain Rice", price: 30 },
        { name: "Jeera Rice", price: 50 },
        { name: "Lemon Rice", price: 60 },
        { name: "Curd Rice", price: 60 },
        { name: "Veg Biryani", price: 130 },
        { name: "Veg Spl Biryani", price: 140 },
        { name: "Egg Biryani", price: 120 },
        { name: "Paneer / Mushroom Biryani", price: 140 },
        { name: "Chicken Biryani", price: 150 },
        { name: "Mutton Biryani", price: 200 },
        { name: "Prawn Biryani", price: 160 },
        { name: "Veg Fried Rice", price: 80 },
        { name: "Mix Veg Fried Rice", price: 100 },
        { name: "Egg Fried Rice", price: 100 },
        { name: "Non-Veg Fried Rice", price: 120 }
    ],
    "Egg Curry": [
        { name: "Egg Masala", price: 60 },
        { name: "Egg Butter Masala", price: 70 }
    ],
    "Chicken Curry": [
        { name: "Chicken Masala", price: 110 },
        { name: "Chicken Butter Masala", price: 130 },
        { name: "Chicken Kadai / Hyderabadi / Do Pyaza", price: 140 },
        { name: "Chicken Mughlai", price: 150 },
        { name: "Chicken Tikka Masala", price: 180 },
        { name: "Chicken Kurma", price: 160 },
        { name: "Chicken Kasa", price: 140 },
        { name: "Chicken Rada / Lababdar", price: 150 }
    ],
    "Mutton Curry": [
        { name: "Mutton Masala", price: 150 },
        { name: "Mutton Kasa", price: 160 },
        { name: "Kadai Mutton", price: 160 },
        { name: "Mutton Rogan Josh", price: 160 },
        { name: "Mutton Mughlai", price: 170 },
        { name: "Mutton Rada", price: 160 },
        { name: "Mutton Hyderabadi / Punjabi / Kadai", price: 170 },
        { name: "Mutton Kurma", price: 200 }
    ]
};

// Initial Reviews
let reviews = [
    { name: "Rajesh Kumar", rating: 5, text: "Absolutely amazing food! The Chicken Biryani was delicious and authentic. The ambiance is royal and the service is excellent.", date: "2026-01-15" },
    { name: "Priya Sharma", rating: 5, text: "Best Indian restaurant in the area. The Paneer Tikka was perfectly cooked and the naans were fresh and soft. Highly recommended!", date: "2026-01-10" },
    { name: "Amit Patel", rating: 4, text: "Great food quality and good portion sizes. The Mutton Rogan Josh was flavorful. A bit crowded during peak hours but worth the wait.", date: "2026-01-08" },
    { name: "Sneha Das", rating: 5, text: "Wonderful dining experience! The staff is friendly and the food is consistently good. Love their Tandoori items especially.", date: "2026-01-05" },
    { name: "Vikram Singh", rating: 5, text: "The Chicken Tikka Masala is to die for! Very authentic taste and the prices are reasonable for the quality you get.", date: "2025-12-28" },
    { name: "Anita Reddy", rating: 4, text: "Good variety of dishes. The Chinese section of the menu is quite impressive. Clean and well-maintained restaurant.", date: "2025-12-20" },
    { name: "Rahul Verma", rating: 5, text: "Perfect place for family dinners. The AC seating is comfortable and food arrives promptly. Their biryani is authentic and delicious.", date: "2025-12-15" },
    { name: "Kavita Joshi", rating: 5, text: "Excellent taste and presentation. The Malai Chicken Tikka melts in your mouth. Will definitely come back again!", date: "2025-12-10" },
    { name: "Sanjay Gupta", rating: 4, text: "Very good food at affordable prices. The tandoor items are exceptional. Service could be a bit faster during rush hours.", date: "2025-12-05" },
    { name: "Meera Iyer", rating: 5, text: "Authentic Indian flavors! The Dal Tadka and Butter Naan combination was perfect. Hygiene is top-notch.", date: "2025-11-30" },
    { name: "Arjun Mehta", rating: 5, text: "Best restaurant near Sum Hospital area. The Prawn Biryani is a must-try. Great ambiance for celebrations too.", date: "2025-11-25" },
    { name: "Divya Nair", rating: 4, text: "Lovely food and wonderful atmosphere. The vegetarian options are extensive and delicious. Good value for money.", date: "2025-11-20" }
];

let selectedRating = 0;

// Page Title Mapping
const pageTitles = {
    'home': 'Home',
    'menu': 'Menu',
    'about': 'About Us',
    'reviews': 'Reviews',
    'gallery': 'Gallery',
    'contact': 'Contact Us'
};

// Render Menu
function renderMenu() {
    const container = document.getElementById('menuContainer');
    container.innerHTML = '';
    
    for (const [category, items] of Object.entries(menuData)) {
        const card = document.createElement('div');
        card.className = 'category-card';
        
        let itemsHTML = items.map(item => `
            <div class="menu-item">
                <span class="item-name">${item.name}</span>
                <span class="item-price">₹${item.price}</span>
            </div>
        `).join('');
        
        card.innerHTML = `
            <h3>${category}</h3>
            ${itemsHTML}
        `;
        
        container.appendChild(card);
    }
}

// Render Reviews
function renderReviews() {
    const container = document.getElementById('reviewsContainer');
    container.innerHTML = '';
    
    reviews.forEach(review => {
        const stars = '⭐'.repeat(review.rating);
        const card = document.createElement('div');
        card.className = 'review-card';
        card.innerHTML = `
            <div class="review-header">
                <span class="reviewer-name">${review.name}</span>
                <span class="review-date">${new Date(review.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div class="stars">${stars}</div>
            <p class="review-text">${review.text}</p>
        `;
        container.appendChild(card);
    });
    
    updateAverageRating();
}

// Update Average Rating
function updateAverageRating() {
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    const avg = (total / reviews.length).toFixed(1);
    document.getElementById('avgRating').textContent = avg;
    document.getElementById('reviewCount').textContent = reviews.length;
}

// Set Rating
function setRating(rating) {
    selectedRating = rating;
    const stars = document.querySelectorAll('#ratingInput span');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

// Submit Review
function submitReview(e) {
    e.preventDefault();
    
    if (selectedRating === 0) {
        alert('Please select a rating');
        return;
    }
    
    const name = document.getElementById('reviewName').value;
    const email = document.getElementById('reviewEmail').value;
    const text = document.getElementById('reviewText').value;
    
    const newReview = {
        name: name,
        rating: selectedRating,
        text: text,
        date: new Date().toISOString().split('T')[0]
    };
    
    reviews.unshift(newReview);
    renderReviews();
    
    e.target.reset();
    setRating(0);
    
    alert('Thank you for your review!');
}

// Submit Contact
function submitContact(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    e.target.reset();
}

// Navigation Function
function navigate(pageName) {
    // Remove active class from all sections
    const allSections = document.querySelectorAll('.page-section');
    allSections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav items
    const allNavItems = document.querySelectorAll('.nav-item');
    allNavItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Add active class to selected section
    const activeSection = document.getElementById(pageName);
    if (activeSection) {
        activeSection.classList.add('active');
    }
    
    // Add active class to selected nav item
    const activeNavItem = document.querySelector(`[data-page="${pageName}"]`);
    if (activeNavItem) {
        activeNavItem.classList.add('active');
    }
    
    // Update page title
    const pageTitle = document.getElementById('pageTitle');
    if (pageTitle && pageTitles[pageName]) {
        pageTitle.textContent = pageTitles[pageName];
    }
    
    // Load content for specific pages
    if (pageName === 'menu') {
        renderMenu();
    } else if (pageName === 'reviews') {
        renderReviews();
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Show home page by default
    navigate('home');
});