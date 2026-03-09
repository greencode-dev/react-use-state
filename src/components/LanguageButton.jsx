function LanguageButton({ lang, isActive, onClick }) {
  return (
    <button className={isActive ? 'active' : ''} onClick={onClick}>
      {lang.title}
    </button>
  );
}

export default LanguageButton;
