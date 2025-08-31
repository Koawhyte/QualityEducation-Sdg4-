import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  SortAsc, 
  Calendar, 
  User, 
  BookOpen, 
  Star,
  Clock,
  Download,
  Tag,
  X
} from 'lucide-react';

const SearchAndFilter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [filters, setFilters] = useState({
    type: 'all',
    category: 'all',
    difficulty: 'all',
    rating: 'all',
    duration: 'all'
  });
  const [activeFilters, setActiveFilters] = useState([]);
  const [sortBy, setSortBy] = useState('relevance');
  const [isLoading, setIsLoading] = useState(false);

  const mockDatabase = [
    {
      id: 1,
      title: "Machine Learning Fundamentals",
      type: "video",
      category: "Computer Science",
      author: "Dr. Sarah Chen",
      keywords: ["machine learning", "AI", "algorithms", "neural networks", "data science"],
      rating: 4.8,
      duration: "2h 15m",
      difficulty: "intermediate",
      description: "Comprehensive introduction to machine learning concepts and practical applications.",
      publishDate: "2024-01-15"
    },
    {
      id: 2,
      title: "Sustainable Development Goals Implementation",
      type: "paper",
      category: "Sustainability",
      author: "United Nations Development Programme",
      keywords: ["SDG", "sustainability", "development", "global goals", "education"],
      rating: 4.9,
      pages: 45,
      difficulty: "beginner",
      description: "Official guide to implementing the 17 Sustainable Development Goals.",
      publishDate: "2024-02-20"
    },
    {
      id: 3,
      title: "Advanced Python Programming",
      type: "course",
      category: "Programming",
      author: "Prof. Michael Rodriguez",
      keywords: ["python", "programming", "advanced", "object-oriented", "frameworks"],
      rating: 4.7,
      duration: "8h 30m",
      difficulty: "advanced",
      description: "Master advanced Python concepts including OOP, decorators, and frameworks.",
      publishDate: "2024-01-08"
    },
    {
      id: 4,
      title: "Digital Transformation in Education",
      type: "paper",
      category: "Education Technology",
      author: "Dr. Emily Watson",
      keywords: ["digital transformation", "education", "technology", "online learning", "innovation"],
      rating: 4.6,
      pages: 28,
      difficulty: "intermediate",
      description: "Exploring how digital technologies are reshaping educational institutions.",
      publishDate: "2024-03-10"
    },
    {
      id: 5,
      title: "Climate Science Basics",
      type: "video",
      category: "Environmental Science",
      author: "Climate Education Initiative",
      keywords: ["climate change", "environment", "science", "global warming", "sustainability"],
      rating: 4.5,
      duration: "1h 45m",
      difficulty: "beginner",
      description: "Understanding the fundamentals of climate science and environmental impact.",
      publishDate: "2024-02-28"
    }
  ];

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);
    
    // Simulate search delay
    const searchTimeout = setTimeout(() => {
      const results = mockDatabase.filter(item => {
        const matchesQuery = 
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()));

        const matchesFilters = 
          (filters.type === 'all' || item.type === filters.type) &&
          (filters.category === 'all' || item.category === filters.category) &&
          (filters.difficulty === 'all' || item.difficulty === filters.difficulty) &&
          (filters.rating === 'all' || item.rating >= parseFloat(filters.rating));

        return matchesQuery && matchesFilters;
      });

      // Sort results
      const sortedResults = results.sort((a, b) => {
        switch (sortBy) {
          case 'rating':
            return b.rating - a.rating;
          case 'newest':
            return new Date(b.publishDate) - new Date(a.publishDate);
          case 'title':
            return a.title.localeCompare(b.title);
          default:
            return 0; // relevance (keep original order)
        }
      });

      setSearchResults(sortedResults);
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(searchTimeout);
  }, [searchQuery, filters, sortBy]);

  const handleFilterChange = (filterType, value) => {
    const newFilters = { ...filters, [filterType]: value };
    setFilters(newFilters);
    
    // Update active filters display
    const active = Object.entries(newFilters)
      .filter(([key, val]) => val !== 'all')
      .map(([key, val]) => ({ type: key, value: val }));
    setActiveFilters(active);
  };

  const removeFilter = (filterType) => {
    handleFilterChange(filterType, 'all');
  };

  const clearAllFilters = () => {
    setFilters({
      type: 'all',
      category: 'all',
      difficulty: 'all',
      rating: 'all',
      duration: 'all'
    });
    setActiveFilters([]);
  };

  const SearchResult = ({ result }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              result.type === 'video' ? 'bg-red-100 text-red-800' :
              result.type === 'paper' ? 'bg-blue-100 text-blue-800' :
              'bg-green-100 text-green-800'
            }`}>
              {result.type}
            </span>
            <span className="text-sm text-gray-500">{result.category}</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">{result.title}</h3>
          <p className="text-gray-600 mb-3">{result.description}</p>
          
          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
            <div className="flex items-center space-x-1">
              <User className="h-4 w-4" />
              <span>{result.author}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 text-yellow-500 fill-current" />
              <span>{result.rating}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{result.duration || `${result.pages} pages`}</span>
            </div>
            <span className={`px-2 py-1 rounded text-xs ${
              result.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
              result.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {result.difficulty}
            </span>
          </div>
          
          <div className="flex flex-wrap gap-1 mb-4">
            {result.keywords.slice(0, 4).map((keyword, index) => (
              <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm">
            View Resource
          </button>
          <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm">
            <Download className="h-4 w-4 inline mr-1" />
            Download
          </button>
        </div>
        <span className="text-sm text-gray-500">
          Published: {new Date(result.publishDate).toLocaleDateString()}
        </span>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Search & Filter</h1>
        <p className="text-gray-600 mb-6">Find exactly what you need from our comprehensive resource library</p>
        
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Search by title, author, keywords, or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
          />
        </div>

        {/* Advanced Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <select
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="video">Videos</option>
              <option value="paper">Papers</option>
              <option value="course">Courses</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Categories</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Sustainability">Sustainability</option>
              <option value="Programming">Programming</option>
              <option value="Education Technology">Education Technology</option>
              <option value="Environmental Science">Environmental Science</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
            <select
              value={filters.difficulty}
              onChange={(e) => handleFilterChange('difficulty', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Min Rating</label>
            <select
              value={filters.rating}
              onChange={(e) => handleFilterChange('rating', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Any Rating</option>
              <option value="4.5">4.5+ Stars</option>
              <option value="4.0">4.0+ Stars</option>
              <option value="3.5">3.5+ Stars</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="relevance">Relevance</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest First</option>
              <option value="title">Alphabetical</option>
            </select>
          </div>
        </div>

        {/* Active Filters */}
        {activeFilters.length > 0 && (
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-sm font-medium text-gray-700">Active filters:</span>
            {activeFilters.map((filter, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
              >
                {filter.type}: {filter.value}
                <button
                  onClick={() => removeFilter(filter.type)}
                  className="ml-2 hover:text-blue-600"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            <button
              onClick={clearAllFilters}
              className="text-sm text-red-600 hover:text-red-800 underline"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Search Results */}
      <div className="space-y-4">
        {searchQuery && (
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <p className="text-gray-600">
              {isLoading ? (
                <span className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                  <span>Searching...</span>
                </span>
              ) : (
                `Found ${searchResults.length} results for "${searchQuery}"`
              )}
            </p>
          </div>
        )}

        {searchResults.map(result => (
          <SearchResult key={result.id} result={result} />
        ))}

        {searchQuery && !isLoading && searchResults.length === 0 && (
          <div className="bg-white rounded-xl p-12 text-center shadow-lg">
            <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
            <button
              onClick={clearAllFilters}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchAndFilter;