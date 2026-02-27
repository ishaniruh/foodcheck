const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Restaurant = require('./models/Restaurant');
const FoodItem = require('./models/FoodItem');
const User = require('./models/User');

dotenv.config();

const restaurants = [
    {
        name: 'The Delhi Heights',
        description: 'Authentic Mughlai and North Indian cuisine from the heart of the capital. Famous for Juicy Lucy Burger and Butter Chicken.',
        address: 'Connaught Place, New Delhi, Delhi 110001',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Mumbai Coastal Treats',
        description: 'Fresh seafood and Maharashtrian delicacies with a view of the Marine Drive. Try our Vada Pav and Bombil Fry.',
        address: 'Colaba, Mumbai, Maharashtra 400001',
        image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Bangalore Garden Bistro',
        description: 'Trendy organic food and craft beverages in the Garden City. Exotic salads and artisanal pizzas.',
        address: 'Indiranagar, Bangalore, Karnataka 560038',
        image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce7c?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Hyderabadi Nizam Palace',
        description: 'World-famous Dum Biryani and Shahi Tukda. Experience the royal Nizami hospitality.',
        address: 'Banjara Hills, Hyderabad, Telangana 500034',
        image: 'https://images.unsplash.com/photo-1589302168068-1c4982045952?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Kolkata Kathi Junction',
        description: 'Iconic street food. Rolls, Jhalmuri, and authentic Bengali sweets like Rosogolla.',
        address: 'Park Street, Kolkata, West Bengal 700016',
        image: 'https://images.unsplash.com/photo-1606471679032-1694df62e811?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Chennai Spicy Chettinad',
        description: 'Explosive South Indian flavors. Pepper Chicken and flavorful Meen Kozhambu.',
        address: 'T. Nagar, Chennai, Tamil Nadu 600017',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Goan Beach Shack',
        description: 'Relaxed vibes and spicy Vindaloo. Fresh catch of the day served with feni.',
        address: 'Anjuna Beach, Goa 403509',
        image: 'https://images.unsplash.com/photo-1510629572713-90760464f697?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Jaipur Royal Thali',
        description: 'Dine like a King. Traditional Rajasthani Thalis featuring Dal Baati Churma.',
        address: 'Johari Bazar, Jaipur, Rajasthan 302003',
        image: 'https://images.unsplash.com/photo-1585937421612-71100e9f2fbb?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Lucknowi Kebabs & Curries',
        description: 'Aromatic Galouti Kebabs that melt in your mouth. The soul of Awadhi cuisine.',
        address: 'Hazratganj, Lucknow, Uttar Pradesh 226001',
        image: 'https://images.unsplash.com/photo-1599481238640-4c1288750d7a?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Punjab Grill House',
        description: 'Robust flavors of the fields. Sarson da Saag and Makki di Roti.',
        address: 'Amritsar, Punjab 143001',
        image: 'https://images.unsplash.com/photo-1476224483472-38c51ae717b7?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Peshawri Bukhara',
        description: 'The world-famous Dal Bukhara and succulent Tandoori kebabs. A heritage of taste.',
        address: 'ITC Maurya, New Delhi 110021',
        image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Peter Cat Kolkata',
        description: 'Home of the legendary Chelo Kebab and old-school charm from Park Street.',
        address: 'Park Street, Kolkata 700016',
        image: 'https://images.unsplash.com/photo-1626132646529-5470375ec8ca?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Dakshin Authentic',
        description: 'A culinary journey through the four states of South India. Pure authentic delight.',
        address: 'Crowne Plaza, Chennai 600018',
        image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Paradise Biryani',
        description: 'The legendary Hyderabadi Biryani experience. Since 1953.',
        address: 'Secunderabad, Hyderabad 500003',
        image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=800'
    }
];

const foods = [
    {
        name: 'Paneer Tikka',
        price: 250,
        category: 'Starter',
        image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&q=80&w=400'
    },
    {
        name: 'Butter Chicken',
        price: 350,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1603894584113-f938f32a76f2?auto=format&fit=crop&q=80&w=400'
    },
    {
        name: 'Dal Makhani',
        price: 200,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=400'
    },
    {
        name: 'Garlic Naan',
        price: 40,
        category: 'Bread',
        image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce7c?auto=format&fit=crop&q=80&w=400'
    },
    {
        name: 'Chole Bhature',
        price: 120,
        category: 'Breakfast',
        image: 'https://images.unsplash.com/photo-1626132646529-5470375ec8ca?auto=format&fit=crop&q=80&w=400'
    }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to DB for seeding...');

        // Clear existing
        await Restaurant.deleteMany();
        await FoodItem.deleteMany();
        await User.deleteMany();

        // Create Admin
        const admin = await User.create({
            name: 'Admin Aditya',
            email: 'singhaditya2448@gmail.com',
            password: '123456',
            role: 'admin'
        });
        console.log('Created Admin User: singhaditya2448@gmail.com / 123456');

        for (const resData of restaurants) {
            const restaurant = await Restaurant.create(resData);
            console.log(`Created Restaurant: ${restaurant.name}`);

            for (const foodData of foods) {
                await FoodItem.create({
                    ...foodData,
                    restaurant: restaurant._id
                });
            }
        }

        console.log('Seeding completed successfully!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
