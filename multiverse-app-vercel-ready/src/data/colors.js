export let colorMap = {
  purple: { base: '#7F77DD', dark: '#534AB7', deep: '#3C3489', light: '#EEEDFE' },
  coral: { base: '#D85A30', dark: '#993C1D', deep: '#712B13', light: '#FAECE7' },
  teal: { base: '#1D9E75', dark: '#0F6E56', deep: '#085041', light: '#E1F5EE' },
  pink: { base: '#D4537E', dark: '#993556', deep: '#72243E', light: '#FBEAF0' },
  amber: { base: '#EF9F27', dark: '#854F0B', deep: '#633806', light: '#FAEEDA' },
  blue: { base: '#378ADD', dark: '#185FA5', deep: '#0C447C', light: '#E6F1FB' },
};

export const defaultColorMap = JSON.parse(JSON.stringify(colorMap));

export const accentOptions = ['purple', 'coral', 'teal', 'pink', 'amber', 'blue'];

export function getColor(name, shade = 'base') {
  return (colorMap[name] || colorMap.purple)[shade];
}

export function setColorMap(newMap) {
  colorMap = newMap;
}

// hex -> {base, dark, deep, light} shade generator (simple lighten/darken)
export function generateShades(hex) {
  const clamp = (v) => Math.max(0, Math.min(255, v));
  const toRgb = (h) => {
    const n = h.replace('#', '');
    return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
  };
  const toHex = (rgb) => '#' + rgb.map((v) => clamp(Math.round(v)).toString(16).padStart(2, '0')).join('');
  const mix = (rgb, target, amt) => rgb.map((c, i) => c + (target[i] - c) * amt);

  const base = toRgb(hex);
  const dark = mix(base, [0, 0, 0], 0.28);
  const deep = mix(base, [0, 0, 0], 0.5);
  const light = mix(base, [255, 255, 255], 0.86);

  return {
    base: hex,
    dark: toHex(dark),
    deep: toHex(deep),
    light: toHex(light),
  };
}
