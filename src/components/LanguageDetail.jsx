function LanguageDetail({ languages, selectedLang }) {
  const language = languages.find((lang) => lang.id === selectedLang);

  return (
    <div className="description">
      {language ? (
        <>
          <h2>{language.title}</h2>
          <p>{language.description}</p>
        </>
      ) : (
        'Nessun linguaggio selezionato'
      )}
    </div>
  );
}

export default LanguageDetail;
