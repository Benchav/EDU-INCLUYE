import React, { useEffect, useState } from 'react';

export default function InstallPWAButton() {
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  if (!installPrompt) return null;

  const handleInstallClick = async () => {
    await installPrompt.prompt();
    setInstallPrompt(null);
  };

  return (
    <button type="button" className="btn btn--soft btn--sm topbar__install" onClick={handleInstallClick}>
      Instalar app
    </button>
  );
}
