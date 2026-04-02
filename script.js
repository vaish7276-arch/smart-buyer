const products = [
    // --- VEHICLES ---
    { id: 'v1', name: 'Tesla Model 3', category: 'vehicles', type: 'electric', price: 39000, budget: 'mid-range', image: 'assets/v1.png', description: 'Experience the future with this electric sedan. Features cutting-edge Autopilot and a minimalist interior.', specs: ['Range: 272 miles', 'Top Speed: 140 mph', '0-60 mph: 5.8s', 'Interior: Minimalist'] },
    { id: 'v2', name: 'Toyota Corolla Hybrid', category: 'vehicles', type: 'hybrid', price: 24000, budget: 'economy', image: 'assets/v2.png', description: 'Reliability meets efficiency. A perfect choice for daily commuting with exceptional fuel economy.', specs: ['MPG: 50 Combined', 'Safety: TSS 3.0', 'Warranty: 10 yrs Battery', 'Infotainment: 8" Screen'] },
    { id: 'v3', name: 'Porsche Taycan', category: 'vehicles', type: 'luxury electric', price: 90000, budget: 'luxury', image: 'assets/v3.png', description: 'Pure performance. The Taycan combines Porsche DNA with high-performance electric drive.', specs: ['HP: Up to 750', 'Top Speed: 161 mph', 'Charging: 800V System', 'Interior: Premium Leather'] },
    { id: 'v4', name: 'Ford Maverick', category: 'vehicles', type: 'compact truck', price: 23000, budget: 'economy', image: 'assets/v4.png', description: 'The truck for people who never thought they needed a truck. Compact, efficient, and versatile.', specs: ['Payload: 1,500 lbs', 'Towing: 2,000 lbs', 'Hybrid Option: Standard', 'Bed: 4.5 ft'] },
    { id: 'v5', name: 'BMW i4', category: 'vehicles', type: 'electric coupe', price: 52000, budget: 'mid-range', image: 'https://images.unsplash.com/photo-1617469767053-d3b3c940b543?auto=format&fit=crop&q=80&w=800', description: 'Style meets electrification. The i4 offers the driving dynamics BMW is famous for with a zero-emission range.', specs: ['Range: 300 miles', 'HP: 335', 'Acceleration: 5.5s', 'Drive: RWD/AWD'] },
    { id: 'v6', name: 'Honda Civic', category: 'vehicles', type: 'sedan', price: 25000, budget: 'economy', image: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&q=80&w=800', description: 'A perennial favorite for its sharp handling and efficient engines. Built for the long haul.', specs: ['MPG: 33 City / 42 Hwy', 'Engine: 2.0L 4-Cyl', 'Safety: Honda Sensing', 'Cargo: 14.8 cu ft'] },
    { id: 'v7', name: 'Rivian R1S', category: 'vehicles', type: 'electric SUV', price: 78000, budget: 'luxury', image: 'https://images.unsplash.com/photo-1692290640995-133cd64860f5?auto=format&fit=crop&q=80&w=800', description: 'Adventure-ready. This all-electric SUV is built for off-road trails and luxury city driving alike.', specs: ['Range: 400 miles', 'Towing: 7,700 lbs', 'Drive: Quad-Motor AWD', 'Storage: Frunk + Rear'] },
    { id: 'v8', name: 'Hyundai IONIQ 6', category: 'vehicles', type: 'electric sedan', price: 41000, budget: 'mid-range', image: 'https://images.unsplash.com/photo-1662581872147-3bd4812a6fdf?auto=format&fit=crop&q=80&w=800', description: 'Aerodynamic excellence. One of the most efficient EVs on the market with a striking retro-futuristic design.', specs: ['Range: 361 miles', 'Charging: 10% to 80% in 18m', 'HP: 225', 'Tech: Ultra-Fast Charge'] },
    { id: 'v9', name: 'Lucid Air', category: 'vehicles', type: 'luxury electric', price: 77000, budget: 'luxury', image: 'https://images.unsplash.com/photo-1647414774351-4043b8acb123?auto=format&fit=crop&q=80&w=800', description: 'Redefining range. With industry-leading range and performance, the Lucid Air is a masterpiece of engineering.', specs: ['Range: 500+ miles', 'Horsepower: Up to 1200', 'Top Speed: 200 mph', 'Charging: At Home & DC'] },
    { id: 'v10', name: 'Kia EV9', category: 'vehicles', type: 'electric 3-row SUV', price: 54000, budget: 'mid-range', image: 'https://images.unsplash.com/photo-1681285038167-27b0ca9489fc?auto=format&fit=crop&q=80&w=800', description: 'The family EV. Three rows of luxury and utility, making it the perfect upgrade for growing families.', specs: ['Seating: 7 Passengers', 'Range: 300 miles', 'Charging: 800V DC', 'Tech: Fingerprint Auth'] },

    // --- ELECTRONICS ---
    { id: 'e1', name: 'MacBook Pro 14"', category: 'electronics', type: 'laptop', price: 1999, budget: 'high-end', image: 'assets/e1.png', description: 'Supercharged by M3 chips. The ultimate creative machine with a stunning Liquid Retina XDR display.', specs: ['CPU: M3 Pro/Max', 'Display: 120Hz ProMotion', 'Ports: HDMI, SDXC, MagSafe', 'Battery: 22 hrs'] },
    { id: 'e2', name: 'Sony WH-1000XM5', category: 'electronics', type: 'headphones', price: 348, budget: 'accessory', image: 'assets/e2.png', description: 'Industry-leading noise cancellation. Crystal-clear call quality and elegant comfortable design.', specs: ['NC: Auto NC Optimizer', 'Drivers: 30mm', 'Battery: 30 hrs', 'Codec: LDAC'] },
    { id: 'e3', name: 'Samsung Galaxy S24 Ultra', category: 'electronics', type: 'smartphone', price: 1299, budget: 'essential', image: 'assets/e3.png', description: 'AI-infused power. Equipped with a 200MP camera and the integrated S Pen for peak productivity.', specs: ['Camera: 200MP Main', 'Screen: 6.8" 120Hz', 'AI: Galaxy AI', 'Build: Titanium Frame'] },
    { id: 'e4', name: 'Logitech MX Master 3S', category: 'electronics', type: 'mouse', price: 99, budget: 'accessory', image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=800', description: 'The master of precision. An ergonomic flagship mouse designed for supreme comfort and flow.', specs: ['DPI: 8,000', 'Scroll: MagSpeed', 'Buttons: 7 Silent', 'App: Logi Options+'] },
    { id: 'e5', name: 'iPad Pro M4', category: 'electronics', type: 'tablet', price: 999, budget: 'essential', image: 'https://images.unsplash.com/photo-1544244015-0cd4b3ff2f31?auto=format&fit=crop&q=80&w=800', description: 'Thinner than thin. The Tandem OLED display and M4 chip make this the most powerful tablet ever.', specs: ['Display: Tandem OLED', 'CPU: M4 Chip', 'Camera: 12MP Wide', 'Thickness: 5.1mm'] },
    { id: 'e6', name: 'Nvidia RTX 4090', category: 'electronics', type: 'GPU', price: 1599, budget: 'high-end', image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800', description: 'The ultimate gaming beast. Unleash unparalleled 4K performance and ray tracing capabilities.', specs: ['RAM: 24GB G6X', 'Cores: 16384 CUDA', 'TDP: 450W', 'Tech: DLSS 3.5'] },
    { id: 'e7', name: 'Dell UltraSharp 32" 4K', category: 'electronics', type: 'monitor', price: 799, budget: 'essential', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800', description: 'Color accuracy at its best. Perfect for professional designers and video editors needing precise detail.', specs: ['Resolution: 4K UHD', 'HDR: VESA HDR 400', 'Panel: IPS Black', 'Connectivity: USB-C Hub'] },
    { id: 'e8', name: 'Razer Huntsman V3 Pro', category: 'electronics', type: 'keyboard', price: 249, budget: 'accessory', image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800', description: 'Analog optical speed. Customize your actuation point for lightning-fast competitive gaming.', specs: ['Switches: Analog Optical', 'Polling: 8000Hz', 'Keycaps: PBT', 'Dial: Multi-function'] },
    { id: 'e9', name: 'Sony PlayStation 5 Slim', category: 'electronics', type: 'console', price: 499, budget: 'accessory', image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=800', description: 'Play Has No Limits. Experience lightning-fast loading with an ultra-high speed SSD and deeper immersion.', specs: ['SSD: 1TB Custom', 'Resolution: Up to 8K', 'Controllers: DualSense', 'Library: Massive Indiex'] },
    { id: 'e10', name: 'GoPro Hero 12', category: 'electronics', type: 'camera', price: 399, budget: 'accessory', image: 'https://images.unsplash.com/photo-1533221953037-4d4007802874?auto=format&fit=crop&q=80&w=800', description: 'The king of action. With HDR video and incredible stabilization, capture your wildest adventures.', specs: ['Video: 5.3K60', 'Stabilization: HyperSmooth 6.0', 'Waterproof: 33ft', 'Battery: Enduro included'] }
];

const budgetCategories = {
    vehicles: [
        { id: 'economy', label: 'Economy', price: '< $30,000', desc: 'Practical and reliable' },
        { id: 'mid-range', label: 'Mid-range', price: '$30k - $70k', desc: 'Performance and comfort' },
        { id: 'luxury', label: 'Luxury', price: '$70k+', desc: 'Premium excellence' }
    ],
    electronics: [
        { id: 'accessory', label: 'Accessories & Gadgets', price: '< $500', desc: 'Tools and peripherals' },
        { id: 'essential', label: 'Daily Drivers', price: '$500 - $1,500', desc: 'Work and life essentials' },
        { id: 'high-end', label: 'Pro Enthusiast', price: '$1,500+', desc: 'Extreme performance gear' }
    ]
};

// Application State
let selection = {
    category: null,
    budget: null
};

// UI Elements
const hero = document.getElementById('hero');
const budgetStage = document.getElementById('budget-stage');
const resultsStage = document.getElementById('results-stage');
const budgetContainer = document.getElementById('budget-container');
const resultsGrid = document.getElementById('results-grid');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');

// 1. Category Selection
document.querySelectorAll('.choice-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        selection.category = btn.dataset.category;
        showBudgetStage();
    });
});

function showBudgetStage() {
    hero.classList.remove('active-stage');
    budgetStage.classList.add('active-stage');
    
    // Populate budgets
    budgetContainer.innerHTML = '';
    budgetCategories[selection.category].forEach(b => {
        const div = document.createElement('div');
        div.className = 'budget-card';
        div.innerHTML = `
            <h3>${b.label}</h3>
            <p>${b.price}</p>
            <p>${b.desc}</p>
        `;
        div.onclick = () => {
            selection.budget = b.id;
            showResults();
        };
        budgetContainer.appendChild(div);
    });
}

function showResults() {
    budgetStage.classList.remove('active-stage');
    resultsStage.classList.add('active-stage');
    
    const filtered = products.filter(p => p.category === selection.category && p.budget === selection.budget);
    
    resultsGrid.innerHTML = '';
    
    if (filtered.length === 0) {
        resultsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No items found in this range. Try another budget!</p>';
        return;
    }

    filtered.forEach(p => {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `
            <img src="${p.image}" alt="${p.name}">
            <div class="info">
                <span class="price-tag">$${p.price.toLocaleString()}</span>
                <h3>${p.name}</h3>
                <p>${p.description}</p>
            </div>
        `;
        div.onclick = () => showModal(p);
        resultsGrid.appendChild(div);
    });
}

function showModal(product) {
    modalBody.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
            <img src="${product.image}" style="width: 100%; border-radius: 12px;">
            <div>
                <h2 class="gradient-text" style="font-size: 2.5rem; margin-bottom: 1rem;">${product.name}</h2>
                <span class="price-tag" style="font-size: 1.2rem;">Price: $${product.price.toLocaleString()}</span>
                <p style="margin: 1.5rem 0; font-size: 1.1rem; line-height: 1.6;">${product.description}</p>
                <h4 style="margin-bottom: 0.5rem; font-weight: 600;">Key Specifications:</h4>
                <ul style="list-style: square; padding-left: 1.5rem;">
                    ${product.specs.map(spec => `<li style="margin-bottom: 0.25rem;">${spec}</li>`).join('')}
                </ul>
                <button onclick="alert('Proceeding to checkout/details for ' + '${product.name}')" style="background: var(--primary-gradient); border: none; padding: 1rem 2rem; color: white; border-radius: 8px; margin-top: 2rem; cursor: pointer; font-weight: 700;">Buy Now</button>
            </div>
        </div>
    `;
    modal.classList.add('active');
}

// Global Event Listeners
document.querySelectorAll('.back-btn').forEach(btn => {
    btn.onclick = () => {
        if (resultsStage.classList.contains('active-stage')) {
            resultsStage.classList.remove('active-stage');
            budgetStage.classList.add('active-stage');
        } else if (budgetStage.classList.contains('active-stage')) {
            budgetStage.classList.remove('active-stage');
            hero.classList.add('active-stage');
        }
    }
});

document.querySelector('.close-modal').onclick = () => modal.classList.remove('active');
window.onclick = (e) => { if (e.target === modal) modal.classList.remove('active'); };
