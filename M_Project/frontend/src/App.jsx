import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import RestaurantDetails from './pages/RestaurantDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import ProtectedRoute from './components/ProtectedRoute';

// Layouts
import AdminLayout from './layouts/AdminLayout';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import ManageRestaurants from './pages/admin/ManageRestaurants';
import ManageFoods from './pages/admin/ManageFoods';
import AdminOrders from './pages/admin/AdminOrders';

function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-grow">
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/restaurant/:id" element={<RestaurantDetails />} />

                    {/* User Protected Routes */}
                    <Route path="/cart" element={
                        <ProtectedRoute>
                            <Cart />
                        </ProtectedRoute>
                    } />
                    <Route path="/checkout" element={
                        <ProtectedRoute>
                            <Checkout />
                        </ProtectedRoute>
                    } />
                    <Route path="/orders" element={
                        <ProtectedRoute>
                            <Orders />
                        </ProtectedRoute>
                    } />

                    {/* Admin Protected Routes */}
                    <Route path="/admin/*" element={
                        <ProtectedRoute adminOnly>
                            <AdminLayout>
                                <Routes>
                                    <Route path="dashboard" element={<AdminDashboard />} />
                                    <Route path="restaurants" element={<ManageRestaurants />} />
                                    <Route path="restaurants/:id/foods" element={<ManageFoods />} />
                                    <Route path="orders" element={<AdminOrders />} />
                                </Routes>
                            </AdminLayout>
                        </ProtectedRoute>
                    } />
                </Routes>
            </div>
            <footer className="bg-black py-20 mt-24 border-t border-white/5">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col items-center text-center">
                        <div className="text-3xl font-black mb-8">
                            <span className="text-white">Food</span><span className="text-primary">Dash</span>
                        </div>
                        <p className="text-slate-500 max-w-md mb-12 font-medium">
                            The ultimate dining experience, curated for connoisseurs across India. From heritage flavors to modern delights.
                        </p>
                        <div className="h-px w-full max-w-4xl bg-white/5 mb-12"></div>
                        <p className="text-slate-600 text-sm font-bold uppercase tracking-widest">
                            © 2026 FoodDash India. Crafted for Perfection.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
