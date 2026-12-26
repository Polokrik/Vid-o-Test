// Les matières : filtres SVG partagés par Pip et par les décors.
import React from 'react';
/** graine : change le grain (argile « sur deux images », croquis qui tremble) */
export const Filtres: React.FC<{ graine?: number }> = ({ graine = 1 }) => (
  <defs>
    <filter id="f-argile" x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.013 0.016" numOctaves={2} seed={graine} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={9} xChannelSelector="R" yChannelSelector="G" result="src0" />
      <feGaussianBlur in="src0" stdDeviation={0.9} result="src" />
      <feGaussianBlur in="src" stdDeviation={10} result="flou" />
      <feTurbulence type="fractalNoise" baseFrequency="0.028 0.075" numOctaves={2} seed={graine + 7} result="doigts" />
      <feColorMatrix in="doigts" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .5 .5 0 0 0" result="relief" />
      <feComposite in="flou" in2="relief" operator="arithmetic" k1={0.09} k2={0.9} k3={0} k4={0} result="h" />
      <feDiffuseLighting in="h" surfaceScale={16} diffuseConstant={1.13} lightingColor="#ffeed8" result="lum"><feDistantLight azimuth={-52} elevation={58} /></feDiffuseLighting>
      <feSpecularLighting in="h" surfaceScale={12} specularConstant={0.42} specularExponent={9} lightingColor="#fff0da" result="spec"><feDistantLight azimuth={-52} elevation={40} /></feSpecularLighting>
      <feComposite in="src" in2="lum" operator="arithmetic" k1={1.0} k2={0.02} k3={0} k4={0} result="c" />
      <feComposite in="c" in2="spec" operator="arithmetic" k1={0} k2={0.97} k3={0.22} k4={0} result="d" />
      <feComposite in="d" in2="src" operator="in" />
    </filter>
    <filter id="f-plastique" x="-6%" y="-6%" width="112%" height="112%" colorInterpolationFilters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation={6} result="b" />
      <feSpecularLighting in="b" surfaceScale={9} specularConstant={1.1} specularExponent={34} lightingColor="#ffffff" result="s"><feDistantLight azimuth={-58} elevation={40} /></feSpecularLighting>
      <feDiffuseLighting in="b" surfaceScale={7} diffuseConstant={1.2} lightingColor="#ffffff" result="l"><feDistantLight azimuth={-58} elevation={54} /></feDiffuseLighting>
      <feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1={0.86} k2={0.08} k3={0} k4={0} result="c" />
      <feComposite in="c" in2="s" operator="arithmetic" k1={0} k2={1} k3={0.75} k4={0} result="d" />
      <feComposite in="d" in2="SourceAlpha" operator="in" />
    </filter>
    <filter id="f-poils" x="-12%" y="-12%" width="124%" height="124%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.16 0.1" numOctaves={2} seed={graine} result="n" />
      <feMorphology in="SourceGraphic" operator="dilate" radius={2.5} result="g" />
      <feDisplacementMap in="g" in2="n" scale={15} xChannelSelector="R" yChannelSelector="G" result="src0" />
      <feGaussianBlur in="src0" stdDeviation={0.7} result="src" />
      <feGaussianBlur in="SourceAlpha" stdDeviation={12} result="dome" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .5 .5 0 0 0" result="r" />
      <feComposite in="dome" in2="r" operator="arithmetic" k1={0.24} k2={0.78} k3={0} k4={0} result="h" />
      <feDiffuseLighting in="h" surfaceScale={9} diffuseConstant={1.14} lightingColor="#fff3fa" result="lum"><feDistantLight azimuth={-56} elevation={60} /></feDiffuseLighting>
      <feComposite in="src" in2="lum" operator="arithmetic" k1={0.9} k2={0.12} k3={0} k4={0} result="c" />
      <feComposite in="c" in2="src" operator="in" />
    </filter>
    <filter id="f-croquis" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves={2} seed={graine} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={9} xChannelSelector="R" yChannelSelector="G" result="d" />
      <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={2} seed={3} result="g" />
      <feColorMatrix in="g" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 2.6 -1.35" result="m" />
      <feComposite in="d" in2="m" operator="arithmetic" k1={0} k2={1} k3={0.34} k4={0} result="e" />
      <feComposite in="e" in2="d" operator="in" />
    </filter>
    <filter id="f-eau" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.004 0.009" numOctaves={2} seed={5} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={16 + 10 * Math.sin(graine * .21)} xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <filter id="f-lueur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={9} result="a" /><feMerge><feMergeNode in="a" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="file" x="-5%" y="0" width="110%" height="100%"><feGaussianBlur stdDeviation="16 0" /></filter><filter id="f-flou6" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={6} /></filter>
    <filter id="f-flou16" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={16} /></filter>
    <filter id="f-flou40" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation={40} /></filter>
    <pattern id="p-hachure" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-52)"><path d="M0 3H11M0 8.6H11" stroke="#4a484c" strokeWidth="1.7" opacity=".62" /></pattern>
    <pattern id="p-hachure2" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 4H9" stroke="#3c3a3f" strokeWidth="1.6" opacity=".6" /></pattern>
    <pattern id="p-balayage" width="8" height="5" patternUnits="userSpaceOnUse"><rect width="8" height="1.6" fill="#000" opacity=".3" /></pattern>
  </defs>
);
