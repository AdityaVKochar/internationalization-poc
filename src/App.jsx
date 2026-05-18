import { useState } from 'react'
import './App.css'
import { useTranslation } from 'react-i18next';

function App() {
  const [lang, setLang] = useState("en");
  const {t, i18n} = useTranslation();

  return (
    <>

      <select id='lang-selection' value={lang} onChange={(e) => {
        const nextLang = e.target.value;
        setLang(nextLang);
        i18n.changeLanguage(nextLang);
      }}>
        <option value="en">English</option>
        <option value="hi">Hindi</option>
      </select>


      <div id='title'>{t('title')}</div>
      <div id='description'>
        {t('description')}  
      </div>
    </>
  )
}

export default App
