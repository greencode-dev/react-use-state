import { useState } from 'react';
import languages from './data/languages.js';
import LanguageButton from './components/LanguageButton';
import LanguageDetail from './components/LanguageDetail';

function App() {
  const [selectedLang, setSelectedLang] = useState(null);

  return (
    <div className="container">
      <h1>Linguaggi</h1>
      <div className="list">
        {languages.map((lang) => (
          <LanguageButton key={lang.id} lang={lang} isActive={selectedLang === lang.id} onClick={() => setSelectedLang(lang.id)} />
        ))}
      </div>
      <LanguageDetail languages={languages} selectedLang={selectedLang} />
    </div>
  );
}

export default App;
