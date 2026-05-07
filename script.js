// Car Booking - Dynamic JS Functionality
// Modern ES6+, responsive interactions, localStorage persistence

// Sample Car Data (8 models, diverse types)
const cars = [
    {
        id: 1,
        name: 'Toyota Camry',
        type: 'sedan',
        image: 'https://images.unsplash.com/photo-1604782554675-13198c0fda55?w=400&h=250&fit=crop&auto=format',
        year: 2023,
        seats: 5,
        transmission: 'Automatic',
        fuel: 'Hybrid',
        pricePerDay: 65,
        features: ['AC', 'Bluetooth', 'Backup Camera', 'Apple CarPlay'],
        available: true
    },
    {
        id: 2,
        name: 'Honda CR-V',
        type: 'suv',
        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=250&fit=crop&auto=format',
        year: 2024,
        seats: 5,
        transmission: 'Automatic',
        fuel: 'Gasoline',
        pricePerDay: 85,
        features: ['AC', 'Sunroof', 'Navigation', '4WD'],
        available: true
    },
    {
        id: 3,
        name: 'Mercedes S-Class',
        type: 'luxury',
        image: 'https://images.unsplash.com/photo-1552516572-82619c60f17c?w=400&h=250&fit=crop&auto=format',
        year: 2023,
        seats: 5,
        transmission: 'Automatic',
        fuel: 'Gasoline',
        pricePerDay: 250,
        features: ['Leather Seats', 'Massage Seats', '360 Camera', 'Premium Sound'],
        available: true
    },
    {
        id: 4,
        name: 'BMW M3',
        type: 'sports',
        image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=250&fit=crop&auto=format',
        year: 2023,
        seats: 4,
        transmission: 'Manual',
        fuel: 'Gasoline',
        pricePerDay: 180,
        features: ['Performance Brakes', 'Spoiler', 'Sports Seats', 'Launch Control'],
        available: true
    },
    {
        id: 5,
        name: 'Tesla Model Y',
        type: 'suv',
        image: 'https://images.unsplash.com/photo-1608411375167-367f6a96969b?w=400&h=250&fit=crop&auto=format',
        year: 2024,
        seats: 5,
        transmission: 'Automatic',
        fuel: 'Electric',
        pricePerDay: 150,
        features: ['Autopilot', 'Full Self-Driving', 'Ludicrous Mode', 'OTA Updates'],
        available: false
    },
    {
        id: 6,
        name: 'Ford Mustang',
        type: 'sports',
        image: 'https://images.unsplash.com/photo-1552516572-82619c60f17c?w=400&h=250&fit=crop&auto=format',
        year: 2023,
        seats: 4,
        transmission: 'Automatic',
        fuel: 'Gasoline',
        pricePerDay: 120,
        features: ['V8 Engine', 'Convertible Top', 'Bang & Olufsen Sound', 'MagneRide'],
        available: true
    },
    {
        id: 7,
        name: 'Toyota Prius',
        type: 'sedan',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=250&fit=crop&auto=format',
        year: 2024,
        seats: 5,
        transmission: 'Automatic',
        fuel: 'Hybrid',
        pricePerDay: 45,
        features: ['Fuel Efficient', 'Solar Roof', 'Advanced Safety', 'Wireless Charging'],
        available: true
    },
    {
        id: 8,
        name: 'Range Rover',
        type: 'luxury',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=250&fit=crop&auto=format',
        year: 2023,
        seats: 5,
        transmission: 'Automatic',
        fuel: 'Diesel',
        pricePerDay: 320,
        features: ['Terrain Response', 'Executive Class', 'Meridian Sound', 'Air Suspension'],
        available: true
    }
];

let filteredCars = [...cars];
let currentCar = null;

// DOM Elements
const carsGrid = document.getElementById('carsGrid');
const modal = document.getElementById('bookingModal');
const form = document.getElementById('bookingForm');
const searchInput = document.getElementById('searchInput');
const carTypeFilter = document.getElementById('carType');
const searchBtn = document.getElementById('searchBtn');
const closeBtn = document.querySelector('.close');
const heroBookBtn = document.getElementById('heroBookBtn');
const bookingLink = document.getElementById('bookingLink');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderCars(filteredCars);
    setupEventListeners();
    loadBookings(); // Show previous bookings
});

// Render Cars Grid
function renderCars(carList) {
    carsGrid.innerHTML = carList.map(car => `
        <div class="car-card" data-id="${car.id}">
            <img src="${car.image}" alt="${car.name}" class="car-image" loading="lazy">
            <div class="car-info">
                <h3>${car.name}</h3>
                <div class="car-type">${car.type.toUpperCase()} | ${car.year} | ${car.seats} Seats</div>
                <ul class="car-features">
                    ${car.features.slice(0, 3).map(feat => `<li><i class="fas fa-check"></i> ${feat}</li>`).join('')}
                    ${car.features.length > 3 ? `<li><i class="fas fa-ellipsis-h"></i> +${car.features.length - 3} more</li>` : ''}
                </ul>
                <div class="price">$${car.pricePerDay}/day</div>
                <button class="book-car-btn" ${!car.available ? 'disabled' : ''}>
                    ${car.available ? 'Book Now' : 'Unavailable'}
                </button>
            </div>
        </div>
    `).join('');

    // Add click listeners to new cards
    document.querySelectorAll('.book-car-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.car-card');
            selectCar(parseInt(card.dataset.id));
        });
    });

    document.querySelectorAll('.car-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.book-car-btn')) {
                const id = parseInt(card.dataset.id);
                selectCar(id);
            }
        });
    });
}

// Select Car & Open Modal
function selectCar(carId) {
    currentCar = cars.find(car => car.id === carId);
    if (!currentCar.available) return;
    
    document.getElementById('selectedCar').value = `${currentCar.name} (${currentCar.year})`;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    calculateTotal(); // Initial calc
}

// Close Modal
function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    form.reset();
    currentCar = null;
}

// Search & Filter
function filterCars() {
    const query = searchInput.value.toLowerCase();
    const type = carTypeFilter.value;

    filteredCars = cars.filter(car => {
        const matchesQuery = car.name.toLowerCase().includes(query) ||
                            car.type.toLowerCase().includes(query);
        const matchesType = !type || car.type === type;
        return matchesQuery && matchesType;
    });

    renderCars(filteredCars);
}

// Event Listeners
function setupEventListeners() {
    // Search
    searchInput.addEventListener('input', debounce(filterCars, 300));
    carTypeFilter.addEventListener('change', filterCars);
    searchBtn.addEventListener('click', filterCars);

    // Modal
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Buttons
    heroBookBtn.addEventListener('click', () => document.getElementById('cars').scrollIntoView({ behavior: 'smooth' }));
    bookingLink.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('cars').scrollIntoView({ behavior: 'smooth' });
    });

    // Form Changes
    ['pickupDate', 'dropoffDate', 'driverAge'].forEach(id => {
        document.getElementById(id).addEventListener('change', calculateTotal);
    });
    document.querySelectorAll('.checkbox-group input').forEach(cb => {
        cb.addEventListener('change', calculateTotal);
    });

    // Form Submit
    form.addEventListener('submit', handleBooking);

    // Mobile Nav
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Smooth Scroll for Nav
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Calculate Total Price (Dynamic)
function calculateTotal() {
    if (!currentCar) return;

    const pickup = new Date(document.getElementById('pickupDate').value);
    const dropoff = new Date(document.getElementById('dropoffDate').value);
    const days = dropoff && pickup && dropoff > pickup ? 
        Math.ceil((dropoff - pickup) / (1000 * 60 * 60 * 24)) : 1;

    let extrasCost = 0;
    const extras = Array.from(document.querySelectorAll('.checkbox-group input:checked')).map(cb => cb.value);
    extras.forEach(extra => {
        if (extra === 'gps') extrasCost += 10 * days;
        if (extra === 'insurance') extrasCost += 15 * days;
        if (extra === 'childseat') extrasCost += 5 * days;
    });

    const baseCost = currentCar.pricePerDay * days;
    const ageSurcharge = parseInt(document.getElementById('driverAge').value) < 25 ? 25 : 0;
    
    const total = baseCost + extrasCost + ageSurcharge;
    document.getElementById('totalPrice').textContent = total.toLocaleString();

    // Validate Dates
    if (pickup && dropoff && dropoff <= pickup) {
        document.getElementById('dropoffDate').setCustomValidity('Dropoff must be after pickup');
    } else {
        document.getElementById('dropoffDate').setCustomValidity('');
    }
}

// Handle Booking Submission
async function handleBooking(e) {
    e.preventDefault();

    if (!currentCar) return;

    const booking = {
        id: Date.now(),
        car: currentCar,
        pickupDate: document.getElementById('pickupDate').value,
        dropoffDate: document.getElementById('dropoffDate').value,
        pickupLoc: document.getElementById('pickupLoc').value,
        driverAge: document.getElementById('driverAge').value,
        extras: Array.from(document.querySelectorAll('.checkbox-group input:checked')).map(cb => cb.value),
        total: parseInt(document.getElementById('totalPrice').textContent.replace(/,/g, '')),
        status: 'confirmed',
        timestamp: new Date().toISOString()
    };

    // Save to localStorage
    let bookings = JSON.parse(localStorage.getItem('carBookings') || '[]');
    bookings.unshift(booking);
    localStorage.setItem('carBookings', JSON.stringify(bookings.slice(0, 50))); // Keep last 50

    // Visual Feedback
    alert(`Booking confirmed! Total: $${booking.total}\nCar: ${booking.car.name}\nDates: ${booking.pickupDate} to ${booking.dropoffDate}`);
    
    closeModal();
    // Optional: Mark car as unavailable after booking (demo)
    // currentCar.available = false;
    // filterCars();
}

// Utility: Debounce for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Load Previous Bookings (for dynamic feel)
function loadBookings() {
    const bookings = JSON.parse(localStorage.getItem('carBookings') || '[]');
    console.log(`${bookings.length} previous bookings loaded from localStorage`);
}

// Validate form dates on load
document.addEventListener('change', () => {
    const pickup = document.getElementById('pickupDate').value;
    if (pickup) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        if (new Date(pickup) < tomorrow) {
            document.getElementById('pickupDate').value = tomorrow.toISOString().split('T')[0];
        }
    }
});

