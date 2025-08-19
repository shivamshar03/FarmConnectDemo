import React, { useState, useEffect } from 'react';
import { Search, MapPin, Cloud, TrendingUp, Users, ShoppingCart, Bell, Mic, User, Home, BarChart3, MessageSquare, CreditCard, Leaf } from 'lucide-react';

const FarmConnectDemo = () => {
  const [activeTab, setActiveTab] = useState('marketplace');
  const [selectedLanguage, setSelectedLanguage] = useState('english');
  const [cartItems, setCartItems] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [currentWeather, setCurrentWeather] = useState({ temp: 28, condition: 'Sunny', humidity: 65 });
  const [voiceMode, setVoiceMode] = useState(false);

  // Sample data
  const products = [
    { id: 1, name: 'Fresh Tomatoes', farmer: 'Rajesh Kumar', location: 'Indore', price: 45, unit: 'kg', image: '🍅', rating: 4.5, organic: true },
    { id: 2, name: 'Wheat Flour', farmer: 'Priya Sharma', location: 'Dewas', price: 35, unit: 'kg', image: '🌾', rating: 4.8, organic: false },
    { id: 3, name: 'Fresh Onions', farmer: 'Mohan Singh', location: 'Ujjain', price: 25, unit: 'kg', image: '🧅', rating: 4.2, organic: true },
    { id: 4, name: 'Green Chilies', farmer: 'Sunita Patel', location: 'Ratlam', price: 80, unit: 'kg', image: '🌶️', rating: 4.6, organic: true },
    { id: 5, name: 'Fresh Potatoes', farmer: 'Vikram Yadav', location: 'Mandsaur', price: 20, unit: 'kg', image: '🥔', rating: 4.3, organic: false },
    { id: 6, name: 'Organic Carrots', farmer: 'Kavita Jain', location: 'Neemuch', price: 60, unit: 'kg', image: '🥕', rating: 4.7, organic: true }
  ];

  const forumPosts = [
    { id: 1, author: 'Rajesh Kumar', topic: 'गेहूं की बुआई के लिए सबसे अच्छा समय', replies: 12, time: '2 hours ago' },
    { id: 2, author: 'Priya Sharma', topic: 'Organic farming tips for tomatoes', replies: 8, time: '4 hours ago' },
    { id: 3, author: 'Mohan Singh', topic: 'मंडी में प्याज के भाव', replies: 15, time: '6 hours ago' }
  ];

  const marketPrices = [
    { crop: 'Wheat', price: 2100, change: '+2.5%', trend: 'up' },
    { crop: 'Soybean', price: 4200, change: '-1.2%', trend: 'down' },
    { crop: 'Cotton', price: 6800, change: '+3.8%', trend: 'up' },
    { crop: 'Maize', price: 1850, change: '+0.8%', trend: 'up' }
  ];

  const weatherAlerts = [
    { type: 'warning', message: 'Heavy rainfall expected in next 48 hours' },
    { type: 'info', message: 'Ideal conditions for wheat sowing this week' }
  ];

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newNotification = {
          id: Date.now(),
          message: ['New order received!', 'Weather alert: Light rain expected', 'Price update: Tomato ₹48/kg'][Math.floor(Math.random() * 3)],
          time: 'Just now'
        };
        setNotifications(prev => [newNotification, ...prev.slice(0, 4)]);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const getTotalCartItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const translations = {
    english: {
      title: 'FarmConnect',
      marketplace: 'Marketplace',
      dashboard: 'Dashboard',
      forum: 'Forum',
      weather: 'Weather',
      addToCart: 'Add to Cart'
    },
    hindi: {
      title: 'फार्मकनेक्ट',
      marketplace: 'बाज़ार',
      dashboard: 'डैशबोर्ड',
      forum: 'चर्चा',
      weather: 'मौसम',
      addToCart: 'कार्ट में डालें'
    }
  };

  const t = translations[selectedLanguage];

  const MarketplaceTab = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search fresh produce..." 
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setVoiceMode(!voiceMode)}
            className={`p-3 rounded-xl transition-all ${voiceMode ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            <Mic className="w-5 h-5" />
          </button>
          <div className="relative">
            <button className="p-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-all">
              <ShoppingCart className="w-5 h-5" />
              {getTotalCartItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 text-xs flex items-center justify-center">
                  {getTotalCartItems()}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="p-6">
              <div className="text-center mb-4">
                <div className="text-6xl mb-2">{product.image}</div>
                <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
                {product.organic && (
                  <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm mt-2">
                    <Leaf className="w-3 h-3" />
                    Organic
                  </span>
                )}
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <User className="w-4 h-4" />
                  <span className="text-sm">{product.farmer}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{product.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-green-600">₹{product.price}</span>
                  <span className="text-gray-500">per {product.unit}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500">★</span>
                  <span className="text-sm text-gray-600">{product.rating}</span>
                </div>
              </div>
              
              <button 
                onClick={() => addToCart(product)}
                className="w-full bg-green-500 text-white py-3 rounded-xl hover:bg-green-600 transition-all font-semibold"
              >
                {t.addToCart}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const DashboardTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-500" />
          Market Prices (Live)
        </h3>
        <div className="space-y-3">
          {marketPrices.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="font-medium">{item.crop}</span>
              <div className="flex items-center gap-2">
                <span className="font-bold">₹{item.price}/quintal</span>
                <span className={`text-sm px-2 py-1 rounded ${item.trend === 'up' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                  {item.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Cloud className="w-5 h-5 text-blue-500" />
          Weather Forecast
        </h3>
        <div className="text-center mb-4">
          <div className="text-4xl mb-2">☀️</div>
          <div className="text-3xl font-bold text-gray-800">{currentWeather.temp}°C</div>
          <div className="text-gray-600">{currentWeather.condition}</div>
          <div className="text-sm text-gray-500">Humidity: {currentWeather.humidity}%</div>
        </div>
        <div className="space-y-2">
          {weatherAlerts.map((alert, index) => (
            <div key={index} className={`p-3 rounded-lg ${alert.type === 'warning' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
              <div className="text-sm">{alert.message}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">AI Crop Recommendations</h3>
        <div className="space-y-3">
          <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
            <h4 className="font-semibold text-green-800">High Demand Prediction</h4>
            <p className="text-green-700 text-sm">Tomatoes expected to have 25% price increase next month</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
            <h4 className="font-semibold text-blue-800">Diversification Tip</h4>
            <p className="text-blue-700 text-sm">Consider planting green chilies - high local demand</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">IoT Sensor Data</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">72%</div>
            <div className="text-sm text-blue-800">Soil Moisture</div>
          </div>
          <div className="text-center p-3 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">26°C</div>
            <div className="text-sm text-orange-800">Soil Temp</div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">7.2</div>
            <div className="text-sm text-green-800">pH Level</div>
          </div>
          <div className="text-center p-3 bg-red-50 rounded-lg">
            <div className="text-2xl font-bold text-red-600">Low</div>
            <div className="text-sm text-red-800">Pest Risk</div>
          </div>
        </div>
      </div>
    </div>
  );

  const ForumTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-blue-500" />
          Farmer Community Discussions
        </h3>
        <div className="space-y-4">
          {forumPosts.map(post => (
            <div key={post.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all">
              <h4 className="font-semibold text-gray-800 mb-2">{post.topic}</h4>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>By {post.author}</span>
                <div className="flex items-center gap-4">
                  <span>{post.replies} replies</span>
                  <span>{post.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <textarea 
            placeholder="Share your farming tips or ask questions..." 
            className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            rows="3"
          ></textarea>
          <button className="mt-3 bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-all">
            Post Question
          </button>
        </div>
      </div>
    </div>
  );

  const SubscriptionTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Fresh Produce Subscription Boxes</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-2 border-green-500 rounded-xl p-6 bg-green-50">
            <h4 className="text-xl font-bold text-green-800 mb-2">Weekly Box</h4>
            <div className="text-3xl font-bold text-green-600 mb-2">₹499</div>
            <div className="text-sm text-green-700 mb-4">5-7 seasonal vegetables</div>
            <ul className="text-sm text-green-800 space-y-1 mb-4">
              <li>• Fresh seasonal produce</li>
              <li>• Direct from local farmers</li>
              <li>• Free delivery</li>
              <li>• Cancel anytime</li>
            </ul>
            <button className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-all">
              Subscribe Now
            </button>
          </div>

          <div className="border-2 border-blue-500 rounded-xl p-6 bg-blue-50">
            <h4 className="text-xl font-bold text-blue-800 mb-2">Organic Box</h4>
            <div className="text-3xl font-bold text-blue-600 mb-2">₹799</div>
            <div className="text-sm text-blue-700 mb-4">100% organic produce</div>
            <ul className="text-sm text-blue-800 space-y-1 mb-4">
              <li>• Certified organic</li>
              <li>• Premium quality</li>
              <li>• Sustainability report</li>
              <li>• Eco-friendly packaging</li>
            </ul>
            <button className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-all">
              Subscribe Now
            </button>
          </div>

          <div className="border-2 border-purple-500 rounded-xl p-6 bg-purple-50">
            <h4 className="text-xl font-bold text-purple-800 mb-2">Family Box</h4>
            <div className="text-3xl font-bold text-purple-600 mb-2">₹1299</div>
            <div className="text-sm text-purple-700 mb-4">Large family portions</div>
            <ul className="text-sm text-purple-800 space-y-1 mb-4">
              <li>• 15+ kg mixed produce</li>
              <li>• Bulk pricing benefits</li>
              <li>• Monthly delivery</li>
              <li>• Custom preferences</li>
            </ul>
            <button className="w-full bg-purple-500 text-white py-3 rounded-lg hover:bg-purple-600 transition-all">
              Subscribe Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                <span className="text-white text-xl">🌾</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-800">{t.title}</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <select 
                value={selectedLanguage} 
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500"
              >
                <option value="english">English</option>
                <option value="hindi">हिंदी</option>
              </select>
              
              <div className="relative">
                <button className="p-2 text-gray-600 hover:text-gray-800 transition-all">
                  <Bell className="w-6 h-6" />
                  {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                      {notifications.length}
                    </span>
                  )}
                </button>
              </div>
              
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-gray-600" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8 overflow-x-auto">
            {[
              { id: 'marketplace', label: t.marketplace, icon: Home },
              { id: 'dashboard', label: t.dashboard, icon: BarChart3 },
              { id: 'forum', label: t.forum, icon: MessageSquare },
              { id: 'subscriptions', label: 'Subscriptions', icon: CreditCard }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 px-2 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'border-green-500 text-green-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Voice Mode Indicator */}
      {voiceMode && (
        <div className="fixed top-20 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-20 animate-pulse">
          🎤 Voice mode active - Speak in Hindi/Malvi
        </div>
      )}

      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="fixed top-20 left-4 space-y-2 z-20">
          {notifications.slice(0, 3).map(notif => (
            <div key={notif.id} className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg max-w-xs animate-slide-in">
              <div className="text-sm">{notif.message}</div>
              <div className="text-xs opacity-75">{notif.time}</div>
            </div>
          ))}
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'marketplace' && <MarketplaceTab />}
        {activeTab === 'dashboard' && <DashboardTab />}
        {activeTab === 'forum' && <ForumTab />}
        {activeTab === 'subscriptions' && <SubscriptionTab />}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-4">
            <h3 className="text-xl font-bold mb-2">🌾 FarmConnect</h3>
            <p className="text-gray-400">Connecting Farmers & Consumers in Malwa-Nimar</p>
          </div>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <span>📞 Helpline: 1800-123-FARM</span>
            <span>🌐 Multilingual Support</span>
            <span>💳 UPI Payments</span>
            <span>📱 Offline Mode</span>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes slide-in {
          from {
            transform: translateX(-100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default FarmConnectDemo;