import React from 'react';
import { Icon } from '../core/Icon.jsx';

export function Figure({ src, alt = '', ratio = '16 / 9', caption, label = 'Image', bleed = false, className = '', ...rest }) {
  return (
    <figure className={['jp-figure', className].filter(Boolean).join(' ')} data-bleed={bleed || undefined} {...rest}>
      <div className="jp-figure-frame" style={{ aspectRatio: ratio }}>
        {src ? <img src={src} alt={alt} /> : ( // jp-allow bare-img — this IS the figure
          <div className="jp-figure-empty">
            <span><Icon name="image" size={18} />{label} · {String(ratio).replace(/\s/g, '')}</span>
          </div>
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
