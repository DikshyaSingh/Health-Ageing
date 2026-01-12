# Quick Start: Using Translations in Your Components

## Step 1: Import the Hook
```javascript
import { useLanguage } from './context/LanguageContext';
```

## Step 2: Use in Component
```javascript
function MyComponent() {
  const { t, language, changeLanguage } = useLanguage();
  
  return (
    <div>
      {/* Use translation keys */}
      <h1>{t.appName}</h1>
      <p>{t.searchTitle}</p>
      
      {/* Access FAQ data */}
      {t.faqs.map(faq => (
        <div key={faq.id}>
          <h3>{faq.question}</h3>
          <p>{faq.answer}</p>
          <span>{faq.category}</span>
        </div>
      ))}
    </div>
  );
}
```

## Example: Update App.jsx Search Section

### Before (Hardcoded):
```javascript
<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
  How can we help you today?
</h2>
<p className="text-gray-600">
  Ask anything about healthy ageing, safety, wellness...
</p>
```

### After (With Translations):
```javascript
const { t } = useLanguage();

<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
  {t.searchTitle}
</h2>
<p className="text-gray-600">
  {t.searchSubtitle}
</p>
```

## Example: Update FAQ Data

### Before:
```javascript
const faqData = [
  {
    id: 1,
    question: "How to prevent falls at home?",
    answer: "To prevent falls at home...",
    category: "Home Safety"
  }
];
```

### After:
```javascript
const { t } = useLanguage();
const faqData = t.faqs; // Now uses translated FAQs!
```

## Common Patterns

### Category Names
```javascript
const { t } = useLanguage();

// Instead of hardcoded:
// { name: "Home Safety", icon: Home }

// Use:
{ name: t.homeSafety, icon: Home }
```

### Button Labels
```javascript
const { t } = useLanguage();

<button>{t.searchButton}</button>
<button>{savedItems.has(id) ? t.saved : t.save}</button>
```

### Section Headings
```javascript
const { t } = useLanguage();

<h3>{t.topQuestions}</h3>
<h3>{t.latestUpdates}</h3>
<h3>{t.mostDiscussed}</h3>
```

## Testing Languages

### In Browser Console:
```javascript
// Get current language
localStorage.getItem('language')

// Change language
localStorage.setItem('language', 'ne')  // Nepali
localStorage.setItem('language', 'bn')  // Bengali
localStorage.setItem('language', 'en')  // English

// Reload page to see changes
location.reload()
```

### Or use the Language Selector in the header!

## Available Translation Keys

See `src/translations/en.js` for the complete list of available keys.

Most commonly used:
- `t.appName`
- `t.tagline`
- `t.searchTitle`
- `t.searchSubtitle`
- `t.searchPlaceholder`
- `t.searchButton`
- `t.browseCategories`
- `t.homeSafety`, `t.digitalSafety`, `t.healthFitness`, etc.
- `t.topQuestions`, `t.latestUpdates`, `t.mostDiscussed`
- `t.save`, `t.saved`, `t.comments`
- `t.viewAll`, `t.questions`
- `t.faqs` (array of FAQ objects)

## Need Help?

See `MULTI_LANGUAGE_GUIDE.md` for complete documentation!
