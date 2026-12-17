import React from 'react';

export default function PageIntro({ kicker, title, subtitle, actions, tone = 'paper' }) {
  return (
    <header className={`page-intro page-intro--${tone}`}>
      <div className="page-intro__text">
        {kicker && <p className="kicker">{kicker}</p>}
        <h1>{title}</h1>
        {subtitle && <p className="page-intro__sub">{subtitle}</p>}
      </div>
      {actions && <div className="page-intro__actions">{actions}</div>}
    </header>
  );
}
