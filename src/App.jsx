import React, { useState, useEffect } from 'react';
import { Search, ThumbsUp, Bookmark, TrendingUp, Clock, MessageCircle, Home, Smartphone, Heart, Shield, DollarSign, Users, ChevronRight, Star, X } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import Button from './components/Button';
import { useLanguage } from './context/LanguageContext';

const App = () => {
  const { t } = useLanguage(); // Get translations

  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedFaq, setSelectedFaq] = useState(null);
  const [savedItems, setSavedItems] = useState(new Set());
  const [upvotedItems, setUpvotedItems] = useState(new Set());
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTier, setSearchTier] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // Use translated FAQ data
  const faqData = t.faqs;

  // Categories with translated names
  const categories = [
    { name: t.homeSafety, icon: Home, color: "bg-blue-100 text-blue-600" },
    { name: t.digitalSafety, icon: Smartphone, color: "bg-purple-100 text-purple-600" },
    { name: t.healthFitness, icon: Heart, color: "bg-red-100 text-red-600" },
    { name: t.outdoorSafety, icon: Shield, color: "bg-green-100 text-green-600" },
    { name: t.financialWellness, icon: DollarSign, color: "bg-yellow-100 text-yellow-600" },
    { name: t.socialWellness, icon: Users, color: "bg-indigo-100 text-indigo-600" }
  ];

  // Get top, latest, and most commented FAQs
  const topFaqs = [...faqData].sort((a, b) => b.upvotes - a.upvotes).slice(0, 5);
  const latestFaqs = [...faqData].sort((a, b) => {
    const timeMap = { "hours": 1, "day": 24, "days": 48 };
    const aTime = parseInt(a.timestamp) * (timeMap[a.timestamp.split(' ')[1]] || 1);
    const bTime = parseInt(b.timestamp) * (timeMap[b.timestamp.split(' ')[1]] || 1);
    return aTime - bTime;
  }).slice(0, 5);
  const mostCommented = [...faqData].sort((a, b) => b.comments - a.comments).slice(0, 5);

  // Auto-suggest logic
  useEffect(() => {
    if (searchQuery.length > 2) {
      const matches = faqData.filter(faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (faq.tags && faq.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())))
      ).slice(0, 5);
      setSuggestions(matches);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [searchQuery, faqData]);

  const handleSearch = (query = searchQuery) => {
    setIsSearching(true);
    setSearchTier(t.searching + ' FAQ Database');

    setTimeout(() => {
      const result = faqData.find(faq =>
        faq.question.toLowerCase().includes(query.toLowerCase())
      );

      if (result) {
        setSelectedFaq(result);
      } else {
        setSearchTier(t.searching + ' Document Repository');
        setTimeout(() => {
          setSearchTier(t.searching + ' Web Search');
          setTimeout(() => {
            setSelectedFaq({
              id: 999,
              question: query,
              answer: "I couldn't find a specific answer in our knowledge base.",
              category: "General",
              upvotes: 0,
              comments: 0,
              views: 0,
              timestamp: "Just now"
            });
            setIsSearching(false);
          }, 1000);
        }, 1000);
      }
      setIsSearching(false);
    }, 800);

    setShowSuggestions(false);
  };

  const toggleSave = (id) => {
    const newSaved = new Set(savedItems);
    if (newSaved.has(id)) {
      newSaved.delete(id);
    } else {
      newSaved.add(id);
    }
    setSavedItems(newSaved);
  };

  const toggleUpvote = (id) => {
    const newUpvoted = new Set(upvotedItems);
    if (newUpvoted.has(id)) {
      newUpvoted.delete(id);
    } else {
      newUpvoted.add(id);
    }
    setUpvotedItems(newUpvoted);
  };

  const FaqCard = ({ faq, compact = false }) => (
    <div
      className={`bg-white rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer border border-gray-100 ${compact ? 'p-3' : 'p-4'}`}
      onClick={() => setSelectedFaq(faq)}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className={`font-medium text-gray-900 ${compact ? 'text-sm' : 'text-base'} flex-1 line-clamp-2`}>
          {faq.question}
        </h3>
        {!compact && (
          <span className={`px-2 py-1 rounded text-xs ${categories.find(c => c.name === faq.category)?.color || 'bg-gray-100 text-gray-600'}`}>
            {faq.category}
          </span>
        )}
      </div>
      <p className={`text-gray-600 ${compact ? 'text-xs' : 'text-sm'} line-clamp-2 mb-3`}>
        {faq.answer}
      </p>
      <div className="flex items-center gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <ThumbsUp className="w-3 h-3" />
          {faq.upvotes}
        </span>
        <span className="flex items-center gap-1">
          <MessageCircle className="w-3 h-3" />
          {faq.comments}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {faq.timestamp}
        </span>
      </div>
    </div>
  );

  const filteredFaqs = selectedCategory
    ? faqData.filter(faq => faq.category === selectedCategory)
    : faqData;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="mb-12">
          <div className="text-center mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {t.searchTitle}
            </h2>
            <p className="text-gray-600">{t.searchSubtitle}</p>
          </div>

          <div className="max-w-3xl mx-auto relative">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none text-lg shadow-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <button
                onClick={() => handleSearch()}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-shadow"
              >
                {t.searchButton}
              </button>
            </div>

            {/* Auto-suggestions */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute w-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-30">
                {suggestions.map(faq => (
                  <div
                    key={faq.id}
                    className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                    onClick={() => {
                      setSearchQuery(faq.question);
                      handleSearch(faq.question);
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-900">{faq.question}</span>
                      <span className="ml-auto px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded">FAQ</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Search Progress Indicator */}
            {isSearching && (
              <div className="mt-4 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-600"></div>
                  <span className="text-sm text-gray-600">{searchTier}...</span>
                </div>
              </div>
            )}
          </div>

          {/* Selected FAQ Detail View */}
          {selectedFaq && (
            <div className="max-w-5xl mx-auto mt-6 bg-white rounded-2xl shadow-lg p-6 border-2 border-purple-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${categories.find(c => c.name === selectedFaq.category)?.color || 'bg-gray-100 text-gray-600'}`}>
                      {selectedFaq.category}
                    </span>
                    {searchTier && (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        From {searchTier}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">{selectedFaq.question}</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">{selectedFaq.answer}</p>
                </div>
                <button
                  onClick={() => setSelectedFaq(null)}
                  className="ml-4 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <button
                  onClick={() => toggleUpvote(selectedFaq.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${upvotedItems.has(selectedFaq.id)
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    {selectedFaq.upvotes + (upvotedItems.has(selectedFaq.id) ? 1 : 0)}
                  </span>
                </button>
                <button
                  onClick={() => toggleSave(selectedFaq.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${savedItems.has(selectedFaq.id)
                    ? 'bg-purple-100 text-purple-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                >
                  <Bookmark className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    {savedItems.has(selectedFaq.id) ? t.saved : t.save}
                  </span>
                </button>
                <div className="flex items-center gap-2 text-gray-500 text-sm ml-auto">
                  <MessageCircle className="w-4 h-4" />
                  <span>{selectedFaq.comments} {t.comments}</span>
                </div>
              </div>

              {/* Related Questions */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">{t.relatedQuestions}</h4>
                <div className="grid gap-2">
                  {faqData
                    .filter(f => f.id !== selectedFaq.id && f.category === selectedFaq.category)
                    .slice(0, 3)
                    .map(faq => (
                      <button
                        key={faq.id}
                        onClick={() => setSelectedFaq(faq)}
                        className="text-left text-sm text-blue-600 hover:text-blue-800 flex items-center gap-2 p-2 rounded hover:bg-blue-50"
                      >
                        <ChevronRight className="w-4 h-4" />
                        {faq.question}
                      </button>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Category Navigation - 2x3 Grid */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t.browseCategories}</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {categories.map(cat => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name === selectedCategory ? null : cat.name)}
                  className={`p-6 rounded-xl border-2 transition-all ${selectedCategory === cat.name
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                >
                  <div className={`w-12 h-12 rounded-lg ${cat.color} flex items-center justify-center mx-auto mb-3`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium text-gray-900 text-center">{cat.name}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter View */}
        {selectedCategory && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">
                {selectedCategory} ({filteredFaqs.length})
              </h3>
              <Button
                onClick={() => setSelectedCategory(null)}
                variant="secondary"
                className="text-sm"
              >
                {t.viewAll} <X className="w-4 h-4 inline ml-1" />
              </Button>
            </div>
            <div className="space-y-4">
              {filteredFaqs.map(faq => (
                <FaqCard key={faq.id} faq={faq} />
              ))}
            </div>
          </div>
        )}

        {/* Vertical Layout - Single Column */}
        {!selectedCategory && (
          <div className="space-y-12 mb-8">
            {/* Top Questions */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-orange-600" />
                <h3 className="text-lg font-bold text-gray-900">{t.topQuestions}</h3>
              </div>
              <div className="space-y-3">
                {topFaqs.map((faq, idx) => (
                  <div key={faq.id} className="relative">
                    <div className="absolute -left-2 top-3 w-6 h-6 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold z-10">
                      {idx + 1}
                    </div>
                    <div className="ml-6">
                      <FaqCard faq={faq} compact={true} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Latest Updates */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">{t.latestUpdates}</h3>
              </div>
              <div className="space-y-3">
                {latestFaqs.map(faq => (
                  <div key={faq.id} className="relative">
                    <FaqCard faq={faq} compact={true} />
                    <div className="absolute top-2 right-2">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Most Discussed */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <MessageCircle className="w-5 h-5 text-purple-600" />
                <h3 className="text-lg font-bold text-gray-900">{t.mostDiscussed}</h3>
              </div>
              <div className="space-y-3">
                {mostCommented.map(faq => (
                  <FaqCard key={faq.id} faq={faq} compact={true} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* View All Button */}
        {!selectedCategory && (
          <div className="text-center">
            <Button variant="secondary">
              {t.viewAll} {faqData.length} {t.questions} →
            </Button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default App;
