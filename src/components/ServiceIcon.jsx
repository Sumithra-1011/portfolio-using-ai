import { A } from '../data/assets.js';

// Icon glyph inside the purple circle — shared by the service cards and the popup.
export default function ServiceIcon({ name }) {
  if (name === 'brand') {
    return (
      <span className="svc__glyph svc__glyph--sm brand">
        <span><img src={A.iconBrand} alt="" /></span>
      </span>
    );
  }
  const src = { sparkle: A.sparkle, web: A.iconWeb, mobile: A.iconMobile }[name];
  return <img className={`svc__glyph ${name === 'web' ? '' : 'svc__glyph--sm'}`} src={src} alt="" />;
}
