import { A } from '../data/assets.js';
import useScale from '../hooks/useScale.js';

const W = 514;
const H = 294;

// Positioned box (x, y, w, h) holding an image rotated by `deg`, exactly as laid out in Figma.
function Rot({ x, y, w, h, deg, iw, ih, src, radius, shadow, crop }) {
  const img = { width: iw, height: ih, transform: `rotate(${deg}deg)` };
  return (
    <div className="rot" style={{ left: x, top: y, width: w, height: h }}>
      <div className="rot__img" style={{ ...img, borderRadius: radius, boxShadow: shadow }}>
        {crop ? <img src={src} alt="" style={crop} /> : <img src={src} alt="" className="fill" />}
      </div>
    </div>
  );
}

const DecorTop = () => <Rot x={426.8} y={-59.7} w={144.403} h={158.403} deg={-93.7} iw={150} ih={135} src={A.decoA} />;
const DecorLeft = () => (
  <>
    <Rot x={-83.47} y={116.32} w={176.719} h={181.085} deg={-27.02} iw={128} ih={138} src={A.decoB} />
    <Rot x={-50.9} y={190.52} w={194.955} h={188.406} deg={-27.02} iw={150} ih={135} src={A.decoA} />
  </>
);

const ART = {
  chit: (
    <>
      <DecorTop />
      <DecorLeft />
      <Rot x={13.68} y={18.82} w={219.176} h={296.598} deg={-19.89} iw={136.888} ih={265.888} src={A.phoneA} />
      <Rot x={155.73} y={2.9} w={213.38} h={302.142} deg={-18.91} iw={131.599} ih={274.299} src={A.phoneB} />
      <Rot x={285.94} y={-1} w={230.595} h={309.226} deg={-19.9} iw={145.229} ih={276.292} src={A.phoneC} />
    </>
  ),
  home: (
    <>
      <DecorTop />
      <div className="pixels">
        <img src={A.pixelL} alt="" style={{ width: 139, height: 273 }} />
        <img src={A.pixelC} alt="" style={{ width: 161, height: 350, boxShadow: '0 -5px 11px #0000001a, 2px -19px 19px #00000017' }} />
        <img src={A.pixelR} alt="" style={{ width: 139, height: 272, boxShadow: '0 4px 8px #0000001a, 0 15px 15px #00000017' }} />
      </div>
      <DecorLeft />
    </>
  ),
  finance: (
    <>
      <Rot x={257} y={21} w={254.578} h={409.308} deg={-15.96} iw={155.753} ih={381.171} radius={11} src={A.financeSite}
        crop={{ position: 'absolute', left: 0, width: '100%', height: '170.61%', top: '-70.6%', maxWidth: 'none' }} />
      <Rot x={42} y={15} w={264.358} h={350.516} deg={-15.9} iw={186.182} ih={311.432} radius={9}
        shadow="8px 0 17px #0000001a, 31px 0 31px #00000017" src={A.financeSite}
        crop={{ position: 'absolute', left: 0, width: '100%', height: '249.61%', top: '-0.02%', maxWidth: 'none' }} />
    </>
  ),
  dashboard: (
    <>
      <div className="dither" />
      <img className="dash" src={A.dashboard} alt="" />
    </>
  ),
};

export default function ProjectArt({ variant }) {
  const [ref, scale] = useScale(W);
  return (
    <div className="art" ref={ref} style={{ height: H * scale }}>
      <div className={`art__stage art__stage--${variant}`} style={{ width: W, height: H, transform: `scale(${scale})` }}>
        {ART[variant]}
      </div>
    </div>
  );
}
