import React, { useState } from 'react';
import { 
  GraduationCap, 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  Globe,
  CheckCircle,
  Star,
  Shield,
  CreditCard
} from 'lucide-react';

const AuthSystem = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    university: '',
    major: '',
    subscriptionPlan: 'basic'
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock authentication
    const userData = {
      id: Date.now(),
      name: formData.name || 'John Doe',
      email: formData.email || 'john.doe@university.edu',
      university: formData.university || 'Global University',
      major: formData.major || 'Computer Science',
      subscription: formData.subscriptionPlan || 'basic',
      joinDate: new Date().toISOString().split('T')[0],
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name || 'John Doe')}&background=3b82f6&color=fff`
    };
    
    onLogin(userData);
  };

  const subscriptionPlans = [
    {
      id: 'basic',
      name: 'Basic',
      price: 'Free',
      features: [
        'Access to 100+ resources',
        'Basic community forum',
        'Limited AI recommendations',
        '5 quiz attempts per day'
      ],
      color: 'bg-gray-100 text-gray-800',
      popular: false
    },
    {
      id: 'student',
      name: 'Student',
      price: '$9.99/month',
      features: [
        'Access to 1000+ resources',
        'Full community access',
        'Advanced AI recommendations',
        'Unlimited quizzes',
        'Lens feature (10 uses/day)',
        'Offline downloads'
      ],
      color: 'bg-blue-100 text-blue-800',
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$19.99/month',
      features: [
        'Access to all resources',
        'Priority community support',
        'Personalized learning paths',
        'Unlimited everything',
        'Advanced analytics',
        'One-on-one tutoring sessions'
      ],
      color: 'bg-purple-100 text-purple-800',
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        {/* Left Side - Branding */}
        <div className="text-center lg:text-left space-y-8">
          <div className="flex items-center justify-center lg:justify-start space-x-4">
            <div className="bg-gradient-to-r from-blue-600 to-green-600 p-4 rounded-2xl">
              <GraduationCap className="h-12 w-12 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">EduAccess</h1>
              <p className="text-lg text-gray-600">SDG 4: Quality Education</p>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-white bg-opacity-60 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <Globe className="h-8 w-8 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">Supporting Global Education</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                Join thousands of students worldwide in achieving Sustainable Development Goal 4: 
                Quality Education. Access comprehensive learning resources, connect with peers, 
                and accelerate your academic journey with AI-powered tools.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-xl text-center">
                <div className="text-3xl font-bold text-blue-600">50K+</div>
                <div className="text-blue-800 font-medium">Active Students</div>
              </div>
              <div className="bg-green-50 p-4 rounded-xl text-center">
                <div className="text-3xl font-bold text-green-600">10K+</div>
                <div className="text-green-800 font-medium">Resources</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Auth Form */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md mx-auto w-full">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {isLogin ? 'Welcome Back!' : 'Join EduAccess'}
            </h2>
            <p className="text-gray-600">
              {isLogin 
                ? 'Continue your learning journey' 
                : 'Start your educational transformation'
              }
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your full name"
                      required={!isLogin}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">University</label>
                    <input
                      type="text"
                      name="university"
                      value={formData.university}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your university"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Major</label>
                    <input
                      type="text"
                      name="major"
                      value={formData.major}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your major"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Confirm your password"
                      required={!isLogin}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">Choose Your Plan</label>
                  <div className="space-y-3">
                    {subscriptionPlans.map((plan) => (
                      <div
                        key={plan.id}
                        className={`relative border-2 rounded-lg p-4 cursor-pointer transition-all ${
                          formData.subscriptionPlan === plan.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setFormData({ ...formData, subscriptionPlan: plan.id })}
                      >
                        {plan.popular && (
                          <div className="absolute -top-2 left-4">
                            <span className="bg-blue-500 text-white px-3 py-1 text-xs font-medium rounded-full">
                              Most Popular
                            </span>
                          </div>
                        )}
                        
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className={`w-4 h-4 rounded-full border-2 ${
                              formData.subscriptionPlan === plan.id
                                ? 'border-blue-500 bg-blue-500'
                                : 'border-gray-300'
                            }`}>
                              {formData.subscriptionPlan === plan.id && (
                                <CheckCircle className="h-3 w-3 text-white" />
                              )}
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                              <p className="text-sm font-medium text-blue-600">{plan.price}</p>
                            </div>
                          </div>
                        </div>
                        
                        <ul className="text-sm text-gray-600 space-y-1">
                          {plan.features.slice(0, 3).map((feature, index) => (
                            <li key={index} className="flex items-center space-x-2">
                              <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                          {plan.features.length > 3 && (
                            <li className="text-blue-600 font-medium">
                              +{plan.features.length - 3} more features
                            </li>
                          )}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-3 px-4 rounded-lg hover:from-blue-600 hover:to-green-600 transition-all transform hover:scale-105 font-medium text-lg"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>

          {/* Security Notice */}
          <div className="mt-6 bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Shield className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-gray-900">Secure & Private</span>
            </div>
            <p className="text-xs text-gray-600">
              Your data is encrypted and protected. We comply with international privacy standards 
              and never share your information with third parties.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthSystem;