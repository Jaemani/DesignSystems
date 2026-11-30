/* @ds-bundle: {"format":4,"namespace":"JaemanSPagesDesignSystem_1cc71b","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Kbd","sourcePath":"components/core/Kbd.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Chart","sourcePath":"components/data/Chart.jsx"},{"name":"ChartLegend","sourcePath":"components/data/ChartLegend.jsx"},{"name":"Donut","sourcePath":"components/data/Donut.jsx"},{"name":"Heatmap","sourcePath":"components/data/Heatmap.jsx"},{"name":"Scatter","sourcePath":"components/data/Scatter.jsx"},{"name":"StatCard","sourcePath":"components/data/StatCard.jsx"},{"name":"Table","sourcePath":"components/data/Table.jsx"},{"name":"Callout","sourcePath":"components/feedback/Callout.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Skeleton","sourcePath":"components/feedback/Skeleton.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Field","sourcePath":"components/forms/Field.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Collection","sourcePath":"components/layout/Collection.jsx"},{"name":"EmptyState","sourcePath":"components/layout/EmptyState.jsx"},{"name":"Figure","sourcePath":"components/layout/Figure.jsx"},{"name":"PageHeader","sourcePath":"components/layout/PageHeader.jsx"},{"name":"Pagination","sourcePath":"components/layout/Pagination.jsx"},{"name":"Section","sourcePath":"components/layout/Section.jsx"},{"name":"Breadcrumb","sourcePath":"components/navigation/Breadcrumb.jsx"},{"name":"SideNav","sourcePath":"components/navigation/SideNav.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"assets/theme.js":"948af9fb781e","components/core/Badge.jsx":"16b25ff3dd21","components/core/Button.jsx":"57017922ff29","components/core/Card.jsx":"7ff673aa290f","components/core/Icon.jsx":"ac9e5b4f280b","components/core/IconButton.jsx":"03ebb17b066a","components/core/Kbd.jsx":"061515e3dcc6","components/core/Tag.jsx":"cbfc15f46f65","components/data/Chart.jsx":"8314d95211a9","components/data/ChartLegend.jsx":"795d8c4b7a40","components/data/Donut.jsx":"05986aeebf7b","components/data/Heatmap.jsx":"3c09db18d16a","components/data/Scatter.jsx":"4f12dfc3d6fe","components/data/StatCard.jsx":"09b8aa3253b5","components/data/Table.jsx":"16a920f44e73","components/feedback/Callout.jsx":"b6a2ce494b40","components/feedback/Dialog.jsx":"27714b413d0e","components/feedback/Skeleton.jsx":"dbba8e196663","components/feedback/Toast.jsx":"cbae15314cc9","components/feedback/Tooltip.jsx":"b64a28545851","components/forms/Checkbox.jsx":"f22c4903a9ac","components/forms/Field.jsx":"5671bd686cf3","components/forms/Input.jsx":"3d456e714587","components/forms/Radio.jsx":"51578bf7f32a","components/forms/Select.jsx":"bb04d010d66d","components/forms/Switch.jsx":"65ddbc29a8d4","components/layout/Collection.jsx":"c60f73737f14","components/layout/EmptyState.jsx":"484f3642dfee","components/layout/Figure.jsx":"ac2b68252309","components/layout/PageHeader.jsx":"46aa2b3fbbda","components/layout/Pagination.jsx":"9918b004d52e","components/layout/Section.jsx":"76706729ecad","components/navigation/Breadcrumb.jsx":"00cdb5c70d5e","components/navigation/SideNav.jsx":"5b808b6436c6","components/navigation/Tabs.jsx":"8b8f17a17891","integrations/jekyll/assets/shared/site.js":"90a41f08fc3c","integrations/tailwind/pages-preset.js":"6b962c6da08f","scripts/check.cjs":"4a5b967fd1aa","ui_kits/case-study/CaseStudyPage.jsx":"3f7655e87f71","ui_kits/case-study/SiteChrome.jsx":"5642d437f7bc","ui_kits/console-dashboard/AppShell.jsx":"fffa0a5593e7","ui_kits/console-dashboard/MobileBar.jsx":"1a3cac95b84a","ui_kits/console-dashboard/OverviewScreen.jsx":"55c248585a5b","ui_kits/console-dashboard/ServicesScreen.jsx":"4d1fa701e262","ui_kits/console-dashboard/SettingsScreen.jsx":"5207940bf59d","ui_kits/docs/DocsArticle.jsx":"6c4ccae48bbe","ui_kits/docs/DocsShell.jsx":"94264b69ee06","ui_kits/site/IndexScreens.jsx":"b5377f77852a"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.JaemanSPagesDesignSystem_1cc71b = window.JaemanSPagesDesignSystem_1cc71b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// assets/theme.js
try { (() => {
/* Theme boot + toggle. Load this SYNCHRONOUSLY in <head>, before any stylesheet paints,
   or the page flashes the wrong theme.

     <script src="/assets/theme.js"></script>

   Resolution order: saved choice → system preference → dark.
   Modes are separate: set data-mode="editorial" on <html> yourself, per page. */
(function () {
  var KEY = 'jp-theme';
  var root = document.documentElement;
  function system() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  function saved() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }
  function apply(theme, persist) {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    if (persist) {
      try {
        localStorage.setItem(KEY, theme);
      } catch (e) {}
    }
    root.dispatchEvent(new CustomEvent('jp:themechange', {
      detail: {
        theme: theme
      }
    }));
  }
  apply(saved() || system(), false);
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', function (e) {
      if (!saved()) apply(e.matches ? 'light' : 'dark', false);
    });
  }
  window.jpTheme = {
    get: function () {
      return root.getAttribute('data-theme');
    },
    set: function (t) {
      apply(t, true);
    },
    toggle: function () {
      apply(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    },
    /** Forget the manual choice and follow the OS again. */
    clear: function () {
      try {
        localStorage.removeItem(KEY);
      } catch (e) {}
      apply(system(), false);
    }
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "assets/theme.js", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Badge({
  tone = 'neutral',
  variant = 'solid',
  dot = false,
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ['jp-badge', className].filter(Boolean).join(' '),
    "data-tone": tone,
    "data-variant": variant
  }, rest), dot && /*#__PURE__*/React.createElement("i", {
    className: "jp-dot"
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Button({
  variant = 'secondary',
  size = 'md',
  full = false,
  loading = false,
  iconLeft,
  iconRight,
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    className: ['jp-btn', className].filter(Boolean).join(' '),
    "data-variant": variant,
    "data-size": size,
    "data-full": full || undefined,
    disabled: rest.disabled || loading
  }, rest), loading ? /*#__PURE__*/React.createElement("span", {
    className: "jp-btn-spinner",
    "aria-hidden": "true"
  }) : iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  variant = 'solid',
  pad = false,
  interactive = false,
  title,
  action,
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['jp-card', className].filter(Boolean).join(' '),
    "data-variant": variant,
    "data-pad": pad || undefined,
    "data-interactive": interactive || undefined
  }, rest), title && /*#__PURE__*/React.createElement("div", {
    className: "jp-card-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "jp-card-title"
  }, title), action && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: 'var(--space-1)'
    }
  }, action)), title ? /*#__PURE__*/React.createElement("div", {
    className: "jp-card-body"
  }, children) : children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Lucide, loaded from CDN by the host page:
   <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script> */
function Icon({
  name,
  size = 16,
  strokeWidth = 1.5,
  className = '',
  style,
  ...rest
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    let timer;
    const draw = () => {
      const el = ref.current;
      if (!el || !window.lucide || !window.lucide.createIcons) return false;
      el.innerHTML = '<i data-lucide="' + name + '"></i>';
      window.lucide.createIcons({
        attrs: {
          width: size,
          height: size,
          'stroke-width': strokeWidth
        }
      });
      return true;
    };
    if (!draw()) timer = setInterval(() => {
      if (draw()) clearInterval(timer);
    }, 120);
    return () => clearInterval(timer);
  }, [name, size, strokeWidth]);
  return /*#__PURE__*/React.createElement("span", _extends({
    ref: ref,
    className: ['jp-icon', className].filter(Boolean).join(' '),
    style: {
      width: size,
      height: size,
      ...style
    },
    "aria-hidden": "true"
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  label,
  size = 'md',
  variant = 'ghost',
  active = false,
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    className: ['jp-iconbtn', className].filter(Boolean).join(' '),
    "data-size": size,
    "data-variant": variant,
    "data-active": active || undefined,
    "aria-label": label,
    title: label
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Kbd.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Kbd({
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("kbd", _extends({
    className: ['jp-kbd', className].filter(Boolean).join(' ')
  }, rest), children);
}
Object.assign(__ds_scope, { Kbd });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Kbd.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tag({
  selected = false,
  interactive = false,
  onRemove,
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ['jp-tag', className].filter(Boolean).join(' '),
    "data-selected": selected || undefined,
    "data-interactive": interactive || Boolean(rest.onClick) || undefined
  }, rest), children, onRemove && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: e => {
      e.stopPropagation();
      onRemove(e);
    },
    "aria-label": "Remove"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 12 12",
    width: "9",
    height: "9",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 2l8 8M10 2l-8 8"
  }))));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/data/Chart.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Chart — line · area · bar · stacked · sparkline.
   One geometry, one set of rules: hairline grid at 0/50/100%, mono labels, no chart
   chrome beyond that. Multi-series accepts `series: [{ name, values, color? }]`;
   colours default to --chart-1…5 in order. Hover shows a single readout — the
   system's only tooltip shape for data. */

const PAD = {
  top: 8,
  right: 4,
  bottom: 4,
  left: 4
};
function norm(data, series) {
  if (series && series.length) return series.map((s, i) => ({
    name: s.name,
    values: s.values,
    color: s.color || `var(--chart-${i % 5 + 1})`
  }));
  return [{
    name: '',
    values: data.map(d => typeof d === 'number' ? d : d.value),
    color: null
  }];
}
function Chart({
  data = [],
  series,
  type = 'line',
  height = 160,
  labels,
  color = 'var(--chart-1)',
  fill = true,
  grid = true,
  showAxis = true,
  format = v => String(v),
  className = '',
  ...rest
}) {
  const width = 600;
  const S = norm(data, series);
  if (S[0].color == null) S[0].color = color;
  const n = Math.max(...S.map(s => s.values.length), 1);
  const stacked = type === 'stacked';
  const isSpark = type === 'sparkline';
  const totals = Array.from({
    length: n
  }, (_, i) => S.reduce((a, s) => a + (s.values[i] || 0), 0));
  const all = stacked ? totals : S.flatMap(s => s.values);
  const max = Math.max(...all, 0),
    min = Math.min(...all, 0),
    span = max - min || 1;
  const pad = isSpark || !showAxis ? {
    top: 2,
    right: 2,
    bottom: 2,
    left: 2
  } : PAD;
  const w = width - pad.left - pad.right,
    h = height - pad.top - pad.bottom;
  const x = i => pad.left + (n === 1 ? w / 2 : i / (n - 1) * w);
  const y = v => pad.top + h - (v - min) / span * h;
  const base = pad.top + h;
  const uid = React.useId().replace(/:/g, '');
  const [hover, setHover] = React.useState(null);
  const ref = React.useRef(null);
  const onMove = e => {
    if (isSpark) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width * width;
    const bars = type === 'bar' || stacked;
    const i = bars ? Math.floor((px - pad.left) / w * n) : Math.round((px - pad.left) / w * (n - 1));
    setHover(i >= 0 && i < n ? i : null);
  };
  const path = vals => vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
  const bw = w / n;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['jp-chart', className].filter(Boolean).join(' '),
    "data-type": type
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "jp-chart-plot",
    onMouseMove: onMove,
    onMouseLeave: () => setHover(null)
  }, /*#__PURE__*/React.createElement("svg", {
    ref: ref,
    viewBox: `0 0 ${width} ${height}`,
    width: "100%",
    height: height,
    preserveAspectRatio: "none",
    role: "img",
    "aria-hidden": "true"
  }, grid && !isSpark && [0, 0.5, 1].map(g => /*#__PURE__*/React.createElement("line", {
    key: g,
    x1: pad.left,
    x2: width - pad.right,
    y1: pad.top + h * g,
    y2: pad.top + h * g,
    stroke: "var(--border-subtle)",
    strokeWidth: "1",
    vectorEffect: "non-scaling-stroke"
  })), type === 'bar' && S.map((s, si) => s.values.map((v, i) => {
    const gw = bw * 0.64 / S.length;
    const bx = pad.left + i * bw + bw * 0.18 + si * gw;
    return /*#__PURE__*/React.createElement("rect", {
      key: si + '-' + i,
      x: bx,
      y: y(v),
      width: Math.max(gw - (S.length > 1 ? 1 : 0), 1),
      height: Math.max(base - y(v), 1),
      fill: s.color,
      rx: "1",
      opacity: hover == null || hover === i ? 1 : 0.45
    });
  })), stacked && Array.from({
    length: n
  }, (_, i) => {
    let acc = 0;
    return S.map((s, si) => {
      const v = s.values[i] || 0;
      const y0 = y(acc),
        y1 = y(acc + v);
      acc += v;
      return /*#__PURE__*/React.createElement("rect", {
        key: si + '-' + i,
        x: pad.left + i * bw + bw * 0.18,
        y: y1,
        width: bw * 0.64,
        height: Math.max(y0 - y1 - 1, 0),
        fill: s.color,
        opacity: hover == null || hover === i ? 1 : 0.45
      });
    });
  }), (type === 'line' || type === 'area' || isSpark) && S.map((s, si) => {
    const d = path(s.values);
    const showFill = type === 'area' || fill && type === 'line' && S.length === 1;
    return /*#__PURE__*/React.createElement("g", {
      key: si
    }, showFill && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: `g${uid}${si}`,
      x1: "0",
      y1: "0",
      x2: "0",
      y2: "1"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: s.color,
      stopOpacity: type === 'area' ? 0.22 : 0.16
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: s.color,
      stopOpacity: "0"
    }))), /*#__PURE__*/React.createElement("path", {
      d: `${d} L${x(s.values.length - 1).toFixed(1)} ${base} L${x(0).toFixed(1)} ${base} Z`,
      fill: `url(#g${uid}${si})`
    })), /*#__PURE__*/React.createElement("path", {
      d: d,
      fill: "none",
      stroke: s.color,
      strokeWidth: "1.5",
      strokeLinejoin: "round",
      strokeLinecap: "round",
      vectorEffect: "non-scaling-stroke"
    }));
  }), hover != null && (type === 'line' || type === 'area') && /*#__PURE__*/React.createElement("line", {
    x1: x(hover),
    x2: x(hover),
    y1: pad.top,
    y2: base,
    stroke: "var(--border-strong)",
    strokeWidth: "1",
    vectorEffect: "non-scaling-stroke"
  })), hover != null && /*#__PURE__*/React.createElement("div", {
    className: "jp-chart-readout",
    style: {
      left: `${(type === 'bar' || stacked ? pad.left + (hover + 0.5) * bw : x(hover)) / width * 100}%`
    }
  }, labels && labels.length === n && /*#__PURE__*/React.createElement("span", {
    className: "jp-chart-readout-k"
  }, labels[hover]), S.map(s => /*#__PURE__*/React.createElement("span", {
    key: s.name || 'v',
    className: "jp-chart-readout-row"
  }, S.length > 1 && /*#__PURE__*/React.createElement("i", {
    style: {
      background: s.color
    }
  }), s.name && /*#__PURE__*/React.createElement("span", null, s.name), /*#__PURE__*/React.createElement("b", null, format(s.values[hover])))), stacked && S.length > 1 && /*#__PURE__*/React.createElement("span", {
    className: "jp-chart-readout-row",
    "data-total": "true"
  }, /*#__PURE__*/React.createElement("span", null, "Total"), /*#__PURE__*/React.createElement("b", null, format(totals[hover]))))), labels && !isSpark && showAxis && /*#__PURE__*/React.createElement("div", {
    className: "jp-chart-labels"
  }, (labels.length === n && n > 2 ? [labels[0], labels[n - 1]] : labels).map(l => /*#__PURE__*/React.createElement("span", {
    key: l
  }, l))));
}
Object.assign(__ds_scope, { Chart });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Chart.jsx", error: String((e && e.message) || e) }); }

// components/data/ChartLegend.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Legend. Swatch + name, optional value. Above the plot, never inside it.
   A single-series chart has no legend — its title already names the series. */
function ChartLegend({
  items = [],
  shape = 'square',
  layout = 'row',
  format = v => String(v),
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['jp-legend', className].filter(Boolean).join(' '),
    "data-layout": layout
  }, rest), items.map((it, i) => /*#__PURE__*/React.createElement("span", {
    key: it.name,
    className: "jp-legend-item",
    "data-shape": shape
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      background: it.color || `var(--chart-${i % 5 + 1})`
    }
  }), /*#__PURE__*/React.createElement("span", null, it.name), it.value != null && /*#__PURE__*/React.createElement("b", null, format(it.value)))));
}
Object.assign(__ds_scope, { ChartLegend });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ChartLegend.jsx", error: String((e && e.message) || e) }); }

// components/data/Donut.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Donut — parts of one whole, at most five slices. A 1px canvas gap separates
   slices instead of a stroke colour. The centre carries the total, not a label. */
function Donut({
  data = [],
  size = 128,
  thickness = 14,
  total,
  centerLabel = 'Total',
  format = v => String(v),
  legend = true,
  className = '',
  ...rest
}) {
  const sum = data.reduce((a, d) => a + d.value, 0) || 1;
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const [hover, setHover] = React.useState(null);
  let acc = 0;
  const items = data.map((d, i) => ({
    ...d,
    color: d.color || `var(--chart-${i % 5 + 1})`
  }));
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['jp-donut', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "jp-donut-ring",
    style: {
      width: size,
      height: size
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: `0 0 ${size} ${size}`,
    role: "img",
    "aria-hidden": "true",
    style: {
      transform: 'rotate(-90deg)'
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: "var(--surface-2)",
    strokeWidth: thickness
  }), items.map((d, i) => {
    const len = d.value / sum * c;
    const gap = items.length > 1 ? Math.min(2, len / 3) : 0;
    const el = /*#__PURE__*/React.createElement("circle", {
      key: d.name,
      cx: size / 2,
      cy: size / 2,
      r: r,
      fill: "none",
      stroke: d.color,
      strokeWidth: thickness,
      strokeDasharray: `${Math.max(len - gap, 0)} ${c}`,
      strokeDashoffset: -acc,
      opacity: hover == null || hover === i ? 1 : 0.4,
      onMouseEnter: () => setHover(i),
      onMouseLeave: () => setHover(null),
      style: {
        transition: 'opacity var(--duration-fast) var(--ease-out)'
      }
    });
    acc += len;
    return el;
  })), /*#__PURE__*/React.createElement("div", {
    className: "jp-donut-center"
  }, /*#__PURE__*/React.createElement("b", null, format(hover != null ? items[hover].value : total ?? sum)), /*#__PURE__*/React.createElement("span", null, hover != null ? items[hover].name : centerLabel))), legend && /*#__PURE__*/React.createElement(__ds_scope.ChartLegend, {
    items: items,
    layout: "stack",
    format: format
  }));
}
Object.assign(__ds_scope, { Donut });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Donut.jsx", error: String((e && e.message) || e) }); }

// components/data/Heatmap.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Heatmap — a grid of intensities, single hue. Steps mix --chart-1 into --surface-2
   so the ramp follows theme, mode and brand with no extra tokens. Zero is surface-2,
   not empty — a gap would read as missing data. */
const STEPS = [0, 22, 45, 70, 100];
function Heatmap({
  rows = [],
  columns,
  rowLabels,
  color = 'var(--chart-1)',
  max,
  format = v => String(v),
  scale = true,
  className = '',
  ...rest
}) {
  const flat = rows.flat();
  const top = max ?? Math.max(...flat, 1);
  const cols = columns || (rows[0] ? rows[0].length : 0);
  const step = v => v <= 0 ? 0 : STEPS[Math.min(STEPS.length - 1, Math.ceil(v / top * (STEPS.length - 1)))];
  const bg = p => p === 0 ? 'var(--surface-2)' : `color-mix(in oklab, ${color} ${p}%, var(--surface-2))`;
  const [hover, setHover] = React.useState(null);
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['jp-chart', className].filter(Boolean).join(' '),
    "data-type": "heatmap"
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "jp-chart-plot"
  }, /*#__PURE__*/React.createElement("div", {
    className: "jp-heatmap",
    style: {
      gridTemplateColumns: `${rowLabels ? 'auto ' : ''}repeat(${cols}, minmax(0,1fr))`
    }
  }, rows.map((r, ri) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: ri
  }, rowLabels && /*#__PURE__*/React.createElement("span", {
    className: "jp-heatmap-rowlabel"
  }, rowLabels[ri]), r.map((v, ci) => /*#__PURE__*/React.createElement("span", {
    key: ci,
    className: "jp-heatmap-cell",
    style: {
      background: bg(step(v)),
      outline: hover && hover.ri === ri && hover.ci === ci ? '1px solid var(--text-primary)' : 'none'
    },
    onMouseEnter: () => setHover({
      ri,
      ci,
      v
    }),
    onMouseLeave: () => setHover(null)
  }))))), hover && /*#__PURE__*/React.createElement("div", {
    className: "jp-chart-readout",
    style: {
      left: `${(hover.ci + 0.5) / cols * 100}%`,
      top: `${hover.ri / rows.length * 100}%`
    }
  }, rowLabels && /*#__PURE__*/React.createElement("span", {
    className: "jp-chart-readout-k"
  }, rowLabels[hover.ri], " \xB7 ", hover.ci + 1), /*#__PURE__*/React.createElement("span", {
    className: "jp-chart-readout-row"
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      marginLeft: 0,
      paddingLeft: 0
    }
  }, format(hover.v))))), scale && /*#__PURE__*/React.createElement("div", {
    className: "jp-heatmap-scale"
  }, /*#__PURE__*/React.createElement("span", null, "Less"), STEPS.map(p => /*#__PURE__*/React.createElement("i", {
    key: p,
    style: {
      background: bg(p)
    }
  })), /*#__PURE__*/React.createElement("span", null, "More")));
}
Object.assign(__ds_scope, { Heatmap });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Heatmap.jsx", error: String((e && e.message) || e) }); }

// components/data/Scatter.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Scatter — two measures per item. Points are 5px, filled at 70% so overlaps read
   as density. Same hairline grid, same readout, same mono axis as Chart. */
function Scatter({
  series = [],
  height = 200,
  xLabel,
  yLabel,
  format = v => String(v),
  className = '',
  ...rest
}) {
  const width = 600;
  const pad = {
    top: 8,
    right: 8,
    bottom: 8,
    left: 8
  };
  const pts = series.flatMap(s => s.points);
  const xs = pts.map(p => p.x),
    ys = pts.map(p => p.y);
  const x0 = Math.min(...xs, 0),
    x1 = Math.max(...xs, 1),
    y0 = Math.min(...ys, 0),
    y1 = Math.max(...ys, 1);
  const w = width - pad.left - pad.right,
    h = height - pad.top - pad.bottom;
  const X = v => pad.left + (v - x0) / (x1 - x0 || 1) * w;
  const Y = v => pad.top + h - (v - y0) / (y1 - y0 || 1) * h;
  const [hover, setHover] = React.useState(null);
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['jp-chart', className].filter(Boolean).join(' '),
    "data-type": "scatter"
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "jp-chart-plot"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${width} ${height}`,
    width: "100%",
    height: height,
    preserveAspectRatio: "none",
    role: "img",
    "aria-hidden": "true"
  }, [0, 0.5, 1].map(g => /*#__PURE__*/React.createElement("line", {
    key: 'h' + g,
    x1: pad.left,
    x2: width - pad.right,
    y1: pad.top + h * g,
    y2: pad.top + h * g,
    stroke: "var(--border-subtle)",
    strokeWidth: "1",
    vectorEffect: "non-scaling-stroke"
  }))), series.map((s, si) => s.points.map((p, pi) => {
    const on = hover && hover.si === si && hover.pi === pi;
    return /*#__PURE__*/React.createElement("span", {
      key: si + '-' + pi,
      className: "jp-scatter-dot",
      "data-on": on ? 'true' : undefined,
      style: {
        left: `${X(p.x) / width * 100}%`,
        top: `${Y(p.y) / height * 100}%`,
        background: s.color || `var(--chart-${si % 5 + 1})`
      },
      onMouseEnter: () => setHover({
        si,
        pi
      }),
      onMouseLeave: () => setHover(null)
    });
  })), hover && (() => {
    const s = series[hover.si],
      p = s.points[hover.pi];
    return /*#__PURE__*/React.createElement("div", {
      className: "jp-chart-readout",
      style: {
        left: `${X(p.x) / width * 100}%`,
        top: `${Y(p.y) / height * 100}%`
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "jp-chart-readout-k"
    }, p.label || s.name), /*#__PURE__*/React.createElement("span", {
      className: "jp-chart-readout-row"
    }, /*#__PURE__*/React.createElement("span", null, xLabel || 'x'), /*#__PURE__*/React.createElement("b", null, format(p.x))), /*#__PURE__*/React.createElement("span", {
      className: "jp-chart-readout-row"
    }, /*#__PURE__*/React.createElement("span", null, yLabel || 'y'), /*#__PURE__*/React.createElement("b", null, format(p.y))));
  })()), (xLabel || yLabel) && /*#__PURE__*/React.createElement("div", {
    className: "jp-chart-labels"
  }, /*#__PURE__*/React.createElement("span", null, yLabel ? '↑ ' + yLabel : ''), /*#__PURE__*/React.createElement("span", null, xLabel ? xLabel + ' →' : '')));
}
Object.assign(__ds_scope, { Scatter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Scatter.jsx", error: String((e && e.message) || e) }); }

// components/data/StatCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function StatCard({
  label,
  value,
  unit,
  delta,
  trend,
  foot,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['jp-stat', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "jp-stat-label"
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "jp-stat-value"
  }, value, unit && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-md)',
      color: 'var(--text-muted)'
    }
  }, unit), delta && /*#__PURE__*/React.createElement("span", {
    className: "jp-stat-delta",
    "data-trend": trend
  }, delta)), foot && /*#__PURE__*/React.createElement("span", {
    className: "jp-stat-foot"
  }, foot));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/data/Table.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Table({
  columns = [],
  rows = [],
  density = 'compact',
  empty = 'Nothing here yet.',
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "jp-table-wrap"
  }, /*#__PURE__*/React.createElement("table", _extends({
    className: ['jp-table', className].filter(Boolean).join(' '),
    "data-density": density
  }, rest), /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map(c => /*#__PURE__*/React.createElement("th", {
    key: c.key,
    style: {
      width: c.width,
      textAlign: c.numeric ? 'right' : undefined
    }
  }, c.label)))), /*#__PURE__*/React.createElement("tbody", null, rows.length === 0 && /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: columns.length,
    style: {
      color: 'var(--text-muted)',
      padding: 'var(--space-8) var(--space-3)',
      textAlign: 'center'
    }
  }, empty)), rows.map((row, i) => /*#__PURE__*/React.createElement("tr", {
    key: row.id ?? i
  }, columns.map(c => /*#__PURE__*/React.createElement("td", {
    key: c.key,
    "data-numeric": c.numeric || undefined
  }, c.render ? c.render(row) : row[c.key])))))));
}
Object.assign(__ds_scope, { Table });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Table.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Callout.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Callout({
  tone = 'accent',
  title,
  icon,
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['jp-callout', className].filter(Boolean).join(' '),
    "data-tone": tone
  }, rest), icon && /*#__PURE__*/React.createElement("span", {
    className: "jp-callout-icon"
  }, icon), /*#__PURE__*/React.createElement("div", null, title && /*#__PURE__*/React.createElement("div", {
    className: "jp-callout-title"
  }, title), children));
}
Object.assign(__ds_scope, { Callout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Callout.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/* Modal dialog. Guarantees, not suggestions:
   - labelled: aria-labelledby → title, aria-describedby → description (auto ids)
   - initial focus: first element marked [data-autofocus], else the first focusable, else the panel
   - focus trapped: Tab / Shift+Tab cycle inside the panel
   - focus restored: to whatever had focus before it opened
   - Esc and overlay click call onClose (dismissible={false} disables both)
   - body scroll locked while open */
function Dialog({
  open = true,
  title,
  description,
  footer,
  onClose,
  dismissible = true,
  width = 440,
  children,
  className = '',
  ...rest
}) {
  const panel = React.useRef(null);
  /* onClose lives in a ref: consumers pass inline arrows, and re-running the focus effect on
     every parent render would restore-then-steal focus on each keystroke in a form dialog. */
  const closeRef = React.useRef(onClose);
  closeRef.current = onClose;
  const uid = React.useId().replace(/:/g, '');
  const titleId = `jp-dlg-t-${uid}`,
    descId = `jp-dlg-d-${uid}`;
  React.useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    const el = panel.current;
    const first = el && (el.querySelector('[data-autofocus]') || el.querySelector(FOCUSABLE));
    (first || el)?.focus({
      preventScroll: true
    });
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = e => {
      if (e.key === 'Escape' && dismissible && closeRef.current) {
        e.stopPropagation();
        closeRef.current();
        return;
      }
      if (e.key !== 'Tab' || !el) return;
      const items = [...el.querySelectorAll(FOCUSABLE)].filter(n => n.offsetParent !== null);
      if (!items.length) {
        e.preventDefault();
        el.focus();
        return;
      }
      const a = items[0],
        z = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === a || document.activeElement === el)) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    };
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      document.body.style.overflow = overflow;
      if (prev && typeof prev.focus === 'function' && document.contains(prev)) prev.focus({
        preventScroll: true
      });
    };
  }, [open, dismissible]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "jp-overlay",
    onMouseDown: e => {
      if (e.target === e.currentTarget && dismissible && closeRef.current) closeRef.current();
    },
    role: "presentation"
  }, /*#__PURE__*/React.createElement("div", _extends({
    ref: panel,
    tabIndex: -1,
    className: ['jp-dialog', className].filter(Boolean).join(' '),
    style: {
      maxWidth: width
    },
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": title ? titleId : undefined,
    "aria-describedby": description ? descId : undefined
  }, rest), (title || description) && /*#__PURE__*/React.createElement("div", {
    className: "jp-dialog-head"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, title && /*#__PURE__*/React.createElement("h2", {
    id: titleId,
    className: "jp-dialog-title"
  }, title), description && /*#__PURE__*/React.createElement("p", {
    id: descId,
    className: "jp-dialog-desc"
  }, description))), children && /*#__PURE__*/React.createElement("div", {
    className: "jp-dialog-body"
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    className: "jp-dialog-foot"
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Skeleton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Skeleton({
  variant = 'line',
  width,
  height,
  lines = 1,
  className = '',
  style,
  ...rest
}) {
  if (variant === 'text' && lines > 1) {
    return /*#__PURE__*/React.createElement("div", _extends({
      className: ['jp-skeleton-stack', className].filter(Boolean).join(' '),
      style: style
    }, rest), Array.from({
      length: lines
    }).map((_, i) => /*#__PURE__*/React.createElement("span", {
      key: i,
      className: "jp-skeleton",
      "data-variant": "line",
      style: {
        width: i === lines - 1 ? '62%' : '100%'
      }
    })));
  }
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ['jp-skeleton', className].filter(Boolean).join(' '),
    "data-variant": variant,
    style: {
      width,
      height,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Skeleton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Skeleton.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ICONS = {
  neutral: 'info',
  success: 'circle-check',
  warning: 'triangle-alert',
  danger: 'circle-x'
};
function Toast({
  tone = 'neutral',
  title,
  description,
  icon,
  action,
  onClose,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['jp-toast', className].filter(Boolean).join(' '),
    "data-tone": tone,
    role: "status"
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "jp-toast-icon",
    "data-lucide-name": ICONS[tone]
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "jp-toast-title"
  }, title), description && /*#__PURE__*/React.createElement("div", {
    className: "jp-toast-desc"
  }, description)), action, onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Dismiss",
    style: {
      border: 0,
      background: 'none',
      color: 'var(--text-muted)',
      cursor: 'pointer',
      padding: 0,
      marginTop: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 12 12",
    width: "11",
    height: "11",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 2l8 8M10 2l-8 8"
  }))));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tooltip({
  content,
  side = 'top',
  children,
  className = '',
  ...rest
}) {
  const [show, setShow] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ['jp-tooltip-wrap', className].filter(Boolean).join(' '),
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false),
    onFocus: () => setShow(true),
    onBlur: () => setShow(false)
  }, rest), children, show && /*#__PURE__*/React.createElement("span", {
    className: "jp-tooltip",
    "data-side": side,
    role: "tooltip"
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Checkbox({
  label,
  description,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: ['jp-check', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox"
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "jp-box"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 12 12",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2.5 6.2l2.3 2.3L9.5 3.8"
  }))), /*#__PURE__*/React.createElement("span", {
    className: "jp-check-label"
  }, label, description && /*#__PURE__*/React.createElement("span", {
    className: "jp-check-desc"
  }, description)));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Field({
  label,
  hint,
  error,
  htmlFor,
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['jp-field', className].filter(Boolean).join(' ')
  }, rest), label && /*#__PURE__*/React.createElement("label", {
    className: "jp-field-label",
    htmlFor: htmlFor
  }, label), children, error ? /*#__PURE__*/React.createElement("span", {
    className: "jp-field-error"
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    className: "jp-field-hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  size = 'md',
  invalid = false,
  icon,
  trailing,
  multiline = false,
  className = '',
  ...rest
}) {
  const cls = ['jp-input', className].filter(Boolean).join(' ');
  const control = multiline ? /*#__PURE__*/React.createElement("textarea", _extends({
    className: cls,
    "data-size": size,
    "data-invalid": invalid || undefined
  }, rest)) : /*#__PURE__*/React.createElement("input", _extends({
    className: cls,
    "data-size": size,
    "data-invalid": invalid || undefined
  }, rest));
  if (!icon && !trailing) return control;
  return /*#__PURE__*/React.createElement("span", {
    className: "jp-input-wrap"
  }, icon && /*#__PURE__*/React.createElement("span", {
    className: "jp-input-icon"
  }, icon), control, trailing && /*#__PURE__*/React.createElement("span", {
    className: "jp-input-trail"
  }, trailing));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Radio({
  label,
  description,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: ['jp-check', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "radio"
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "jp-box",
    "data-shape": "round"
  }, /*#__PURE__*/React.createElement("span", {
    className: "jp-radio-dot"
  })), /*#__PURE__*/React.createElement("span", {
    className: "jp-check-label"
  }, label, description && /*#__PURE__*/React.createElement("span", {
    className: "jp-check-desc"
  }, description)));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Select({
  options = [],
  size = 'md',
  invalid = false,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: ['jp-select', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("select", _extends({
    className: "jp-input",
    "data-size": size,
    "data-invalid": invalid || undefined
  }, rest), options.map(o => {
    const opt = typeof o === 'string' ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement("option", {
      key: opt.value,
      value: opt.value
    }, opt.label);
  })), /*#__PURE__*/React.createElement("span", {
    className: "jp-select-caret"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 12 12",
    width: "11",
    height: "11",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 4.5L6 7.5L9 4.5"
  }))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Switch({
  label,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: ['jp-switch', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch"
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "jp-track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "jp-thumb"
  })), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/layout/EmptyState.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function EmptyState({
  icon,
  title,
  children,
  actions,
  variant = 'solid',
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['jp-empty', className].filter(Boolean).join(' '),
    "data-variant": variant
  }, rest), icon && /*#__PURE__*/React.createElement("span", {
    className: "jp-empty-icon"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    className: "jp-empty-title"
  }, title), children && /*#__PURE__*/React.createElement("p", {
    className: "jp-empty-body"
  }, children), actions && /*#__PURE__*/React.createElement("div", {
    className: "jp-empty-actions"
  }, actions));
}
Object.assign(__ds_scope, { EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/layout/Figure.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Figure({
  src,
  alt = '',
  ratio = '16 / 9',
  caption,
  label = 'Image',
  bleed = false,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("figure", _extends({
    className: ['jp-figure', className].filter(Boolean).join(' '),
    "data-bleed": bleed || undefined
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "jp-figure-frame",
    style: {
      aspectRatio: ratio
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt
  }) :
  /*#__PURE__*/
  // jp-allow bare-img — this IS the figure
  React.createElement("div", {
    className: "jp-figure-empty"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "image",
    size: 18
  }), label, " \xB7 ", String(ratio).replace(/\s/g, '')))), caption && /*#__PURE__*/React.createElement("figcaption", null, caption));
}
Object.assign(__ds_scope, { Figure });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Figure.jsx", error: String((e && e.message) || e) }); }

// components/layout/Collection.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function groupBy(items, key) {
  const out = [];
  items.forEach(it => {
    const k = it[key] ?? '';
    const g = out.find(x => x.key === k);
    if (g) g.items.push(it);else out.push({
      key: k,
      items: [it]
    });
  });
  return out;
}
function Collection({
  items = [],
  layout = 'ledger',
  groupKey = 'group',
  density = 'default',
  columns = 2,
  meta,
  className = '',
  ...rest
}) {
  const cls = ['jp-collection', className].filter(Boolean).join(' ');
  const head = meta && meta.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "jp-collection-meta"
  }, meta.map((m, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("i", null, "\xB7"), /*#__PURE__*/React.createElement("span", null, m))));
  if (layout === 'plates') {
    return /*#__PURE__*/React.createElement("div", _extends({
      className: cls,
      "data-layout": "plates"
    }, rest), head, /*#__PURE__*/React.createElement("div", {
      className: "jp-plates",
      style: {
        '--plate-cols': columns
      }
    }, items.map((it, i) => /*#__PURE__*/React.createElement("a", {
      className: "jp-plate",
      key: it.id ?? i,
      href: it.href || '#'
    }, /*#__PURE__*/React.createElement(__ds_scope.Figure, {
      ratio: it.ratio || '4 / 3',
      src: it.image,
      label: it.imageLabel || 'Image'
    }), /*#__PURE__*/React.createElement("div", {
      className: "jp-plate-head"
    }, /*#__PURE__*/React.createElement("span", {
      className: "jp-plate-title"
    }, it.title), it.group && /*#__PURE__*/React.createElement("span", {
      className: "jp-plate-key"
    }, it.group)), it.description && /*#__PURE__*/React.createElement("p", {
      className: "jp-plate-desc"
    }, it.description), /*#__PURE__*/React.createElement("div", {
      className: "jp-plate-foot"
    }, it.status && /*#__PURE__*/React.createElement(__ds_scope.Badge, {
      tone: it.tone || 'neutral'
    }, it.status), it.kind && /*#__PURE__*/React.createElement("span", {
      className: "jp-ledger-kind"
    }, it.kind))))));
  }
  if (layout === 'deck') {
    return /*#__PURE__*/React.createElement("div", _extends({
      className: cls,
      "data-layout": "deck"
    }, rest), head, /*#__PURE__*/React.createElement("div", {
      className: "jp-deck"
    }, items.map((it, i) => /*#__PURE__*/React.createElement("a", {
      className: "jp-deck-item",
      key: it.id ?? i,
      href: it.href || '#'
    }, /*#__PURE__*/React.createElement("div", {
      className: "jp-deck-head"
    }, /*#__PURE__*/React.createElement("span", {
      className: "jp-deck-index"
    }, it.index || String(i + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("span", {
      className: "jp-deck-title"
    }, it.title), /*#__PURE__*/React.createElement("span", {
      className: "jp-deck-key"
    }, [it.group, it.kind].filter(Boolean).join(' · '))), it.description && /*#__PURE__*/React.createElement("p", {
      className: "jp-deck-desc"
    }, it.description), i === 0 && it.tags && /*#__PURE__*/React.createElement("div", {
      className: "jp-deck-foot"
    }, it.tags.map(t => /*#__PURE__*/React.createElement(__ds_scope.Tag, {
      key: t
    }, t)), it.cta && /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto',
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        fontSize: 'var(--text-sm)',
        color: 'var(--accent-text)'
      }
    }, it.cta, " ", /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "arrow-right",
      size: 14
    })))))));
  }
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    "data-layout": "ledger",
    "data-density": density
  }, rest), head, groupBy(items, groupKey).map(g => /*#__PURE__*/React.createElement("div", {
    className: "jp-ledger-group",
    key: g.key
  }, /*#__PURE__*/React.createElement("div", {
    className: "jp-ledger-key"
  }, g.key), /*#__PURE__*/React.createElement("div", null, g.items.map((it, i) => /*#__PURE__*/React.createElement("a", {
    className: "jp-ledger-item",
    key: it.id ?? i,
    href: it.href || '#'
  }, /*#__PURE__*/React.createElement("span", {
    className: "jp-ledger-date"
  }, it.date), /*#__PURE__*/React.createElement("span", {
    className: "jp-ledger-title"
  }, it.title), /*#__PURE__*/React.createElement("span", {
    className: "jp-ledger-kind"
  }, it.kind), /*#__PURE__*/React.createElement("span", {
    className: "jp-ledger-meta"
  }, it.meta)))))));
}
Object.assign(__ds_scope, { Collection });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Collection.jsx", error: String((e && e.message) || e) }); }

// components/layout/PageHeader.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function PageHeader({
  eyebrow,
  title,
  lede,
  meta,
  actions,
  size = 'md',
  divider = false,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({
    className: ['jp-pagehead', className].filter(Boolean).join(' '),
    "data-size": size,
    "data-divider": divider || undefined
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "jp-pagehead-main"
  }, eyebrow && /*#__PURE__*/React.createElement("div", {
    className: "jp-pagehead-eyebrow"
  }, eyebrow), /*#__PURE__*/React.createElement("h1", {
    className: "jp-pagehead-title"
  }, title), lede && /*#__PURE__*/React.createElement("p", {
    className: "jp-pagehead-lede"
  }, lede), meta && meta.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "jp-pagehead-meta"
  }, meta.map((m, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("i", null, "\xB7"), /*#__PURE__*/React.createElement("span", null, m))))), actions && /*#__PURE__*/React.createElement("div", {
    className: "jp-pagehead-aside"
  }, actions));
}
Object.assign(__ds_scope, { PageHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/PageHeader.jsx", error: String((e && e.message) || e) }); }

// components/layout/Pagination.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Pagination({
  status,
  onMore,
  moreLabel = 'Load more',
  prev,
  next,
  align = 'center',
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    className: ['jp-pagination', className].filter(Boolean).join(' '),
    "data-align": align
  }, rest), prev, status && /*#__PURE__*/React.createElement("span", {
    className: "jp-pagination-status"
  }, status), onMore && /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    onClick: onMore
  }, moreLabel), next);
}
Object.assign(__ds_scope, { Pagination });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Pagination.jsx", error: String((e && e.message) || e) }); }

// components/layout/Section.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Section({
  index,
  title,
  lede,
  actions,
  size = 'md',
  rule = false,
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("section", _extends({
    className: ['jp-section', className].filter(Boolean).join(' '),
    "data-size": size,
    "data-rule": rule || undefined
  }, rest), (title || actions) && /*#__PURE__*/React.createElement("div", {
    className: "jp-section-head"
  }, index && /*#__PURE__*/React.createElement("span", {
    className: "jp-section-index"
  }, index), title && /*#__PURE__*/React.createElement("h2", {
    className: "jp-section-title"
  }, title), actions && /*#__PURE__*/React.createElement("div", {
    className: "jp-section-aside"
  }, actions)), lede && /*#__PURE__*/React.createElement("p", {
    className: "jp-section-lede"
  }, lede), children);
}
Object.assign(__ds_scope, { Section });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Section.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Breadcrumb.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Breadcrumb({
  items = [],
  separator = '/',
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    className: ['jp-crumbs', className].filter(Boolean).join(' '),
    "aria-label": "Breadcrumb"
  }, rest), items.map((it, i) => {
    const item = typeof it === 'string' ? {
      label: it
    } : it;
    const last = i === items.length - 1;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, i > 0 && /*#__PURE__*/React.createElement("span", {
      className: "jp-crumb-sep"
    }, separator), last || !item.href ? /*#__PURE__*/React.createElement("span", {
      "aria-current": last ? 'page' : undefined
    }, item.label) : /*#__PURE__*/React.createElement("a", {
      href: item.href
    }, item.label));
  }));
}
Object.assign(__ds_scope, { Breadcrumb });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Breadcrumb.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SideNav.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function SideNav({
  sections = [],
  value,
  onChange,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    className: ['jp-sidenav', className].filter(Boolean).join(' ')
  }, rest), sections.map((section, si) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: si
  }, section.label && /*#__PURE__*/React.createElement("div", {
    className: "jp-sidenav-group"
  }, section.label), (section.items || []).map(it => /*#__PURE__*/React.createElement("button", {
    key: it.value,
    className: "jp-navitem",
    "data-active": value === it.value || undefined,
    onClick: () => onChange && onChange(it.value)
  }, it.icon, /*#__PURE__*/React.createElement("span", null, it.label), it.trailing !== undefined && /*#__PURE__*/React.createElement("span", {
    className: "jp-navitem-trail"
  }, it.trailing))))));
}
Object.assign(__ds_scope, { SideNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SideNav.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tabs({
  items = [],
  value,
  onChange,
  variant = 'underline',
  className = '',
  ...rest
}) {
  const [internal, setInternal] = React.useState(value ?? (items[0] && (items[0].value ?? items[0])));
  const active = value !== undefined ? value : internal;
  const pick = v => {
    setInternal(v);
    if (onChange) onChange(v);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['jp-tabs', className].filter(Boolean).join(' '),
    "data-variant": variant,
    role: "tablist"
  }, rest), items.map(it => {
    const item = typeof it === 'string' ? {
      value: it,
      label: it
    } : it;
    return /*#__PURE__*/React.createElement("button", {
      key: item.value,
      className: "jp-tab",
      role: "tab",
      "aria-selected": active === item.value,
      "data-active": active === item.value || undefined,
      onClick: () => pick(item.value)
    }, item.label, item.count !== undefined && /*#__PURE__*/React.createElement("span", {
      className: "jp-tab-count"
    }, item.count));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// integrations/jekyll/assets/shared/site.js
try { (() => {
const root = document.documentElement;
const toggle = document.querySelector("[data-theme-toggle]");
const cookieName = "jaeman_pages_theme";

// The landing's paper-tear transition embeds this page and paints the wordmark
// itself; ?embedded=1 hides our copy so the two never double-print.
if (new URLSearchParams(window.location.search).has("embedded")) {
  root.dataset.embed = "1";
}
function readTheme() {
  const cookie = document.cookie.split("; ").find(entry => entry.startsWith(`${cookieName}=`));
  return cookie?.split("=")[1] === "light" ? "light" : "dark";
}
function applyTheme(theme) {
  root.dataset.theme = theme;
  if (!toggle) return;
  const nextTheme = theme === "dark" ? "light" : "dark";
  toggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
  toggle.setAttribute("title", `Switch to ${nextTheme} theme`);
}
applyTheme(readTheme());
toggle?.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  document.cookie = `${cookieName}=${nextTheme}; Max-Age=31536000; Path=/; Domain=.jaemani.com; SameSite=Lax; Secure`;
  applyTheme(nextTheme);
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "integrations/jekyll/assets/shared/site.js", error: String((e && e.message) || e) }); }

// integrations/tailwind/pages-preset.js
try { (() => {
/* Tailwind preset for the Pages design system.

   Every value points at the CSS custom property rather than a literal, so a theme,
   mode or brand switch at runtime moves the utilities with it — `bg-surface-1` is
   correct in dark, light, Editorial and every brand without a rebuild.

     // tailwind.config.js
     module.exports = { presets: [require('./integrations/tailwind/pages-preset')] };

   Link styles.css as normal; this preset does not replace it. The preset gives you
   utilities that speak the system's names; styles.css gives you the tokens they read
   and the .jp-* component classes.

   darkMode is 'class' here because tokens/semantic.css carries a .light alias
   alongside [data-theme]. If your app sets the attribute instead, change this to
   ['selector', '[data-theme="light"]'] and drop the class. */

module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: 'var(--canvas)',
        'canvas-inset': 'var(--canvas-inset)',
        'surface-1': 'var(--surface-1)',
        'surface-2': 'var(--surface-2)',
        'surface-3': 'var(--surface-3)',
        border: {
          DEFAULT: 'var(--border)',
          subtle: 'var(--border-subtle)',
          strong: 'var(--border-strong)'
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
          faint: 'var(--text-faint)',
          inverse: 'var(--text-inverse)',
          'on-accent': 'var(--text-on-accent)'
        },
        accent: {
          DEFAULT: 'var(--accent)',
          hover: 'var(--accent-hover)',
          active: 'var(--accent-active)',
          text: 'var(--accent-text)',
          quiet: 'var(--accent-quiet)',
          border: 'var(--accent-border)',
          emphasis: 'var(--accent-emphasis)'
        },
        success: {
          DEFAULT: 'var(--success)',
          text: 'var(--success-text)',
          quiet: 'var(--success-quiet)'
        },
        warning: {
          DEFAULT: 'var(--warning)',
          text: 'var(--warning-text)',
          quiet: 'var(--warning-quiet)'
        },
        danger: {
          DEFAULT: 'var(--danger)',
          text: 'var(--danger-text)',
          quiet: 'var(--danger-quiet)'
        },
        info: {
          DEFAULT: 'var(--info)',
          text: 'var(--info-text)',
          quiet: 'var(--info-quiet)'
        },
        neutral: {
          quiet: 'var(--neutral-quiet)'
        },
        chart: {
          1: 'var(--chart-1)',
          2: 'var(--chart-2)',
          3: 'var(--chart-3)',
          4: 'var(--chart-4)',
          5: 'var(--chart-5)'
        },
        code: {
          bg: 'var(--code-bg)',
          text: 'var(--code-text)'
        }
      },
      fontFamily: {
        sans: 'var(--font-sans)',
        serif: 'var(--font-serif)',
        mono: 'var(--font-mono)',
        display: 'var(--font-display)',
        label: 'var(--font-label)'
      },
      fontSize: {
        '2xs': 'var(--text-2xs)',
        xs: 'var(--text-xs)',
        sm: 'var(--text-sm)',
        base: 'var(--text-base)',
        md: 'var(--text-md)',
        lg: 'var(--text-lg)',
        xl: 'var(--text-xl)',
        '2xl': 'var(--text-2xl)',
        '3xl': 'var(--text-3xl)',
        '4xl': 'var(--text-4xl)',
        '5xl': 'var(--text-5xl)',
        '6xl': 'var(--text-6xl)'
      },
      spacing: {
        0.5: 'var(--space-0-5)',
        1: 'var(--space-1)',
        1.5: 'var(--space-1-5)',
        2: 'var(--space-2)',
        2.5: 'var(--space-2-5)',
        3: 'var(--space-3)',
        3.5: 'var(--space-3-5)',
        4: 'var(--space-4)',
        5: 'var(--space-5)',
        6: 'var(--space-6)',
        7: 'var(--space-7)',
        8: 'var(--space-8)',
        10: 'var(--space-10)',
        12: 'var(--space-12)',
        14: 'var(--space-14)',
        16: 'var(--space-16)',
        20: 'var(--space-20)',
        24: 'var(--space-24)',
        'card-pad': 'var(--card-pad)',
        'page-x': 'var(--page-pad-x)',
        'page-y': 'var(--page-pad-y)',
        section: 'var(--section-gap)',
        stack: 'var(--stack)'
      },
      borderRadius: {
        none: 'var(--radius-none)',
        chip: 'var(--radius-chip)',
        field: 'var(--radius-field)',
        control: 'var(--radius-control)',
        card: 'var(--radius-card)',
        media: 'var(--radius-media)',
        pill: 'var(--radius-pill)'
      },
      boxShadow: {
        1: 'var(--shadow-1)',
        2: 'var(--shadow-2)',
        3: 'var(--shadow-3)',
        lip: 'var(--shadow-lip)'
      },
      maxWidth: {
        prose: 'var(--prose-max)',
        content: 'var(--content-max)',
        measure: 'var(--measure-prose)',
        narrow: 'var(--measure-narrow)',
        caption: 'var(--measure-caption)'
      },
      transitionTimingFunction: {
        out: 'var(--ease-out)',
        'in-out': 'var(--ease-in-out)'
      },
      transitionDuration: {
        instant: 'var(--duration-instant)',
        fast: 'var(--duration-fast)',
        base: 'var(--duration-base)',
        slow: 'var(--duration-slow)'
      },
      screens: {
        sm: '480px',
        md: '720px',
        lg: '1024px',
        xl: '1280px'
      },
      minHeight: {
        tap: 'var(--tap-min)'
      }
    }
  }
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "integrations/tailwind/pages-preset.js", error: String((e && e.message) || e) }); }

// scripts/check.cjs
try { (() => {
/* Jaeman's Pages — offline adherence check.

   Zero dependencies. Run from anywhere:
     node path/to/design-system/scripts/check.cjs <dir-or-file> [...more]
     node scripts/check.cjs src --strict        # warnings fail too

   It checks the rules a reviewer would otherwise have to remember — the ones that
   drifted most during the system's own build. Errors exit 1. Warnings print but pass
   unless --strict. Suppress one line with a trailing comment containing:  jp-allow <rule-id>

   It is a text scanner, not a parser: fast, dumb, and deliberately conservative.
   A false positive costs a jp-allow comment; a false negative costs a drifted product. */

const {
  readFileSync,
  readdirSync,
  statSync
} = require('fs');
const {
  join,
  extname,
  relative,
  sep
} = require('path');
const args = process.argv.slice(2);
const strict = args.includes('--strict');
const targets = args.filter(a => !a.startsWith('--'));
if (!targets.length) {
  console.log('usage: node scripts/check.cjs <dir-or-file> [...] [--strict]');
  process.exit(2);
}
const EXT = new Set(['.css', '.scss', '.jsx', '.tsx', '.js', '.ts', '.html', '.vue', '.svelte', '.astro', '.md', '.mdx', '.liquid', '.njk']);
const SKIP_DIR = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.nuxt', '.svelte-kit', 'coverage', '_site', '.astro', 'vendor']);
/* Token source files are where raw values are SUPPOSED to live. */
const TOKEN_FILE = p => /(^|[\\/])tokens[\\/].+\.css$/.test(p) || /(^|[\\/])(_ds_bundle|tokens)\.(js|json)$/.test(p);
const RULES = [{
  id: 'raw-color',
  level: 'error',
  why: 'Colours come from tokens. A raw value will not follow theme, mode or brand.',
  /* Only in a styling position — a hex string shown as content (a token table, "build #482") is data. */
  test: (line, ctx) => !ctx.token && !ctx.md && /(color|background|fill|stroke|border|shadow|outline|stopColor|stop-color|caret)[\w-]*['"]?\s*[:=]\s*[^;,}]*?((?<![\w-])#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b|\brgba?\(\s*\d|\bhsla?\(\s*\d|\boklch\(\s*[\d.])/i.test(stripUrls(line))
}, {
  id: 'raw-font-size',
  level: 'error',
  why: 'Use --text-* — raw px also bypasses the mobile type floor.',
  test: (line, ctx) => !ctx.token && (/font-size\s*:\s*\d+(\.\d+)?(px|rem|em)\b/i.test(line) || /fontSize\s*:\s*['"]?\d+(\.\d+)?(px)?['"]?\s*[,}]/.test(line))
}, {
  id: 'raw-font-family',
  level: 'error',
  why: 'Use --font-sans / -serif / -mono / -display / -label.',
  test: (line, ctx) => !ctx.token && /font-family\s*:\s*(?!\s*var\(|\s*inherit|\s*unset)/i.test(line) || !ctx.token && /fontFamily\s*:\s*['"](?!var\()/.test(line)
}, {
  id: 'raw-radius',
  level: 'error',
  why: 'Use a --radius-* role (chip, field, control, card, media, pill).',
  /* 1–2px is mark-scale (swatches, bars) and deliberately below the role scale. */
  test: (line, ctx) => !ctx.token && (/border-radius\s*:\s*([3-9]|\d{2,})px/i.test(line) || /borderRadius\s*:\s*['"]?([3-9]|\d{2,})(px)?['"]?\s*[,}]/.test(line))
}, {
  id: 'raw-shadow',
  level: 'error',
  why: 'Use --shadow-1/2/3 or --shadow-lip. Elevation is a scale, not a value.',
  /* A shadow built from a token colour (focus rings, hairline insets) is fine. */
  test: (line, ctx) => !ctx.token && (/box-shadow\s*:\s*(?!none)[^;}]*$/i.test(line.replace(/box-shadow\s*:[^;}]*var\(--[^;}]*/gi, '')) || /boxShadow\s*:\s*['"](?!none)[^'"]*['"]/.test(line.replace(/boxShadow\s*:\s*['"][^'"]*var\(--[^'"]*['"]/g, '')))
}, {
  id: 'foreign-icons',
  level: 'error',
  why: 'Lucide only, at stroke 1.5. One verb, one glyph.',
  test: line => /from\s+['"](react-icons|@heroicons|@fortawesome|@mui\/icons|phosphor-react|@phosphor-icons|@tabler\/icons|feather-icons|bootstrap-icons|@radix-ui\/react-icons)/.test(line) || /class=["'][^"']*\b(fa|fas|far|material-icons|bi|ti)\s+(fa|bi|ti)-/.test(line)
}, {
  id: 'tailwind-palette',
  level: 'error',
  why: 'Tailwind default colours are not system colours. Use the preset: bg-surface-1, text-text-muted, …',
  test: line => /\b(bg|text|border|ring|fill|stroke|from|to|via|divide|outline|decoration|shadow)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/.test(line)
}, {
  id: 'emoji',
  level: 'error',
  why: 'No emoji in UI. Use a Lucide glyph, or nothing.',
  test: (line, ctx) => !ctx.md && /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}]/u.test(line.replace(/[↑↓←→↵⌘⌥⇧⌃✓✕·—–…]/g, ''))
}, {
  id: 'faint-text',
  level: 'warn',
  why: '--text-faint is for hairlines, separators, placeholders, field icons and empty-Figure labels only. If a reader parses it, use --text-muted.',
  /* Separators and field icons are the legitimate uses; skip lines that are plainly one of those. */
  test: line => /color\s*:\s*['"]?var\(--text-faint\)/.test(line) && !/>\s*[·/|—]\s*</.test(line) && !/<Icon\b|data-lucide|placeholder/.test(line)
}, {
  id: 'bare-1fr',
  level: 'warn',
  why: 'A bare 1fr keeps its min-content floor; one long word pushes the column past the edge. Write minmax(0,1fr).',
  test: line => /grid-?[tT]emplate-?[cC]olumns\s*:\s*[^;}\n]*(?<!minmax\(0,\s?)(?<![\w(,])1fr/.test(line) && !/minmax\(0,\s?1fr\)/.test(line.replace(/repeat\(\d+,\s*minmax\(0,\s?1fr\)\)/g, ''))
}, {
  id: 'inline-flex-nowrap',
  level: 'warn',
  why: 'An inline flex row without flex-wrap lays children past the edge on a phone — and no width check can see it.',
  /* Only wide rows (gap ≥ 12) — a tight gap is an icon+label cluster that never wraps. */
  test: (line, ctx) => ctx.jsx && /display\s*:\s*['"]flex['"]/.test(line) && !/flexWrap|flexDirection\s*:\s*['"]column/.test(line) && /gap\s*:\s*(1[2-9]|[2-9]\d|['"]var\(--space-([4-9]|1\d))/.test(line)
}, {
  id: 'bare-img',
  level: 'warn',
  why: 'Images go in a Figure / .jp-figure — it owns the radius, border, caption measure and placeholder.',
  test: (line, ctx) => !ctx.md && /<img\b/i.test(line) && !/jp-figure|jp-avatar|alt=["']["']|aria-hidden/.test(line)
}, {
  id: 'raw-duration',
  level: 'warn',
  why: 'Use --duration-* and --ease-*. Motion is a scale.',
  test: (line, ctx) => !ctx.token && /transition\s*:\s*[^;]*\b\d{2,4}ms\b/.test(line) && !/var\(--duration/.test(line)
}, {
  id: 'second-tooltip',
  level: 'warn',
  why: 'Charts have one readout (.jp-chart-readout) and one legend (ChartLegend / .jp-legend). Do not write another.',
  test: line => /from\s+['"](recharts|chart\.js|react-chartjs-2|victory|@nivo|apexcharts|echarts|highcharts)/.test(line)
}];
function stripUrls(line) {
  return line.replace(/url\([^)]*\)/g, '').replace(/https?:\/\/\S+/g, '').replace(/&#x?[0-9a-f]+;/gi, '');
}
function walk(p, out) {
  let st;
  try {
    st = statSync(p);
  } catch (e) {
    return;
  }
  if (st.isDirectory()) {
    const base = p.split(sep).pop();
    if (SKIP_DIR.has(base)) return;
    for (const f of readdirSync(p)) walk(join(p, f), out);
  } else if (EXT.has(extname(p))) out.push(p);
}
const files = [];
for (const t of targets) walk(t, files);
const hits = [];
for (const f of files) {
  const ext = extname(f);
  const ctx = {
    token: TOKEN_FILE(f),
    md: ext === '.md' || ext === '.mdx',
    jsx: ['.jsx', '.tsx', '.js', '.ts'].includes(ext)
  };
  if (/\.min\.|_ds_bundle|_adherence|check\.mjs$/.test(f)) continue;
  const src = readFileSync(f, 'utf8');
  let inComment = false,
    inFence = false;
  src.split('\n').forEach((line, i) => {
    if (ctx.md) {
      if (/^\s*```/.test(line)) inFence = !inFence;
      if (!inFence) return;
    }
    const t = line.trim();
    if (inComment) {
      if (t.includes('*/')) inComment = false;
      return;
    }
    if (t.startsWith('/*') && !t.includes('*/')) {
      inComment = true;
      return;
    }
    if (t.startsWith('//') || t.startsWith('*') || t.startsWith('<!--')) return;
    for (const r of RULES) {
      if (line.includes('jp-allow ' + r.id) || line.includes('jp-allow all')) continue;
      if (r.test(line, ctx)) hits.push({
        f,
        n: i + 1,
        r,
        line: t.slice(0, 110)
      });
    }
  });
}
const errs = hits.filter(h => h.r.level === 'error');
const warns = hits.filter(h => h.r.level === 'warn');
const byRule = {};
for (const h of hits) (byRule[h.r.id] = byRule[h.r.id] || []).push(h);
const cwd = process.cwd();
for (const [id, list] of Object.entries(byRule)) {
  const r = list[0].r;
  console.log(`\n${r.level === 'error' ? '✕' : '!'} ${id}  (${list.length})  — ${r.why}`);
  for (const h of list.slice(0, 25)) console.log(`   ${relative(cwd, h.f)}:${h.n}   ${h.line}`);
  if (list.length > 25) console.log(`   … ${list.length - 25} more`);
}
console.log(`\n${files.length} files · ${errs.length} errors · ${warns.length} warnings${strict ? ' (strict)' : ''}`);
if (!hits.length) console.log('Clean.');
process.exit(errs.length || strict && warns.length ? 1 : 0);
})(); } catch (e) { __ds_ns.__errors.push({ path: "scripts/check.cjs", error: String((e && e.message) || e) }); }

// ui_kits/case-study/CaseStudyPage.jsx
try { (() => {
const {
  Tag,
  Badge,
  Button,
  Icon,
  Table,
  Card
} = window.JaemanSPagesDesignSystem_1cc71b;
function MetaRow() {
  const items = [['Role', 'Design & engineering'], ['Year', '2025 — 2026'], ['Stack', 'TypeScript · Rust · Postgres'], ['Team', 'Three people']];
  return /*#__PURE__*/React.createElement("div", {
    className: "jp-cols",
    "data-cols": "4",
    "data-gap": "lg",
    style: {
      padding: '24px 0',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)'
    }
  }, items.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k
  }, /*#__PURE__*/React.createElement("div", {
    className: "jp-sidenav-group",
    style: {
      margin: '0 0 8px',
      padding: 0
    }
  }, k), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-primary)'
    }
  }, v))));
}
function Section({
  n,
  title,
  children
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "jp-cs-section"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      color: 'var(--accent-text)',
      paddingTop: 6
    }
  }, n), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--text-2xl)',
      marginBottom: 16
    }
  }, title), children));
}
function P({
  children
}) {
  return /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-md)',
      lineHeight: 1.75,
      color: 'var(--text-secondary)',
      maxWidth: '60ch',
      marginBottom: 18
    }
  }, children);
}
function CaseStudyPage() {
  return /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 1080,
      margin: '0 auto',
      padding: 'var(--page-pad-y) var(--page-pad-x) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 22,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "jp-sidenav-group",
    style: {
      margin: 0,
      padding: 0
    }
  }, "Case study"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-faint)'
    }
  }, "\u2014"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, "Infrastructure"), /*#__PURE__*/React.createElement(Badge, {
    variant: "outline",
    style: {
      marginLeft: 'auto'
    }
  }, "Shipped")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--text-5xl)',
      lineHeight: 1.05,
      maxWidth: '18ch'
    }
  }, "A sync engine that never asks you to ", /*#__PURE__*/React.createElement("em", {
    style: {
      fontWeight: 400,
      color: 'var(--accent-text)'
    }
  }, "wait")), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 20,
      fontSize: 'var(--text-lg)',
      lineHeight: 1.6,
      color: 'var(--text-secondary)',
      maxWidth: '52ch'
    }
  }, "Conflict-free replicated state across web, mobile and CLI clients \u2014 designed so the interface never shows a spinner it could have avoided."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      margin: '26px 0 36px',
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Tag, null, "Distributed systems"), /*#__PURE__*/React.createElement(Tag, null, "Design engineering"), /*#__PURE__*/React.createElement(Tag, null, "Developer tools"), /*#__PURE__*/React.createElement(Button, {
    variant: "link",
    style: {
      marginLeft: 'auto'
    },
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-up-right",
      size: 14
    })
  }, "Live product")), /*#__PURE__*/React.createElement(Figure, {
    ratio: "16 / 7",
    label: "Hero \xB7 16:7",
    caption: "Drop the product shot here \u2014 full-bleed within the 1080px measure, no rounded corners in Editorial mode."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 40
    }
  }), /*#__PURE__*/React.createElement(MetaRow, null), /*#__PURE__*/React.createElement(Section, {
    n: "01",
    title: "The problem"
  }, /*#__PURE__*/React.createElement(P, null, "Every collaborative tool eventually meets the same wall: two people edit the same thing at the same time, and one of them loses. The usual answer is a lock, a spinner, or a merge dialog \u2014 three ways of telling a person that the system's convenience matters more than theirs."), /*#__PURE__*/React.createElement(P, null, "We started from the opposite constraint. Writes are local and instant; reconciliation is the system's problem, not the user's. That decision shaped the schema, the transport and \u2014 most visibly \u2014 the interface.")), /*#__PURE__*/React.createElement(Section, {
    n: "02",
    title: "What we built"
  }, /*#__PURE__*/React.createElement(P, null, "A CRDT core in Rust, a thin TypeScript client, and a console for watching replication in real time. The interface work was mostly subtraction: removing every state that existed only because the backend needed a moment."), /*#__PURE__*/React.createElement("div", {
    className: "jp-cols",
    "data-cols": "2",
    style: {
      margin: '28px 0'
    }
  }, /*#__PURE__*/React.createElement(Figure, {
    ratio: "4 / 3",
    label: "Detail \xB7 4:3"
  }), /*#__PURE__*/React.createElement(Figure, {
    ratio: "4 / 3",
    label: "Detail \xB7 4:3"
  })), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: '32px 0',
      paddingLeft: 24,
      borderLeft: '2px solid var(--accent)',
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-2xl)',
      fontWeight: 400,
      lineHeight: 1.4,
      color: 'var(--text-primary)',
      maxWidth: '26ch'
    }
  }, "Treat the loading state as a first-class screen, not an apology."), /*#__PURE__*/React.createElement(P, null, "The console became the reference implementation of the Console mode in this design system: dense tables, mono numerals, a single accent reserved for state.")), /*#__PURE__*/React.createElement(Section, {
    n: "03",
    title: "Results"
  }, /*#__PURE__*/React.createElement("div", {
    className: "jp-cs-results"
  }, [['p95 sync', '84ms', 'down from 1.4s'], ['Conflicts surfaced', '0', 'across 4M writes'], ['Client bundle', '19kb', 'gzipped']].map(([k, v, d], i) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      padding: '20px 22px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "jp-sidenav-group",
    style: {
      margin: '0 0 10px',
      padding: 0
    }
  }, k), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-3xl)',
      fontWeight: 500,
      letterSpacing: '-.015em'
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, d)))), /*#__PURE__*/React.createElement(P, null, "Shipped to production in March 2026. The engine now backs three internal products and the public API.")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 16,
      marginTop: 72,
      paddingTop: 28,
      borderTop: '1px solid var(--border)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      flex: 1,
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "jp-sidenav-group",
    style: {
      margin: '0 0 8px',
      padding: 0
    }
  }, "Previous"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-xl)',
      color: 'var(--text-primary)'
    }
  }, "Edge cache rewrite")), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      flex: 1,
      display: 'block',
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "jp-sidenav-group",
    style: {
      margin: '0 0 8px',
      padding: 0
    }
  }, "Next"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-xl)',
      color: 'var(--text-primary)'
    }
  }, "The deployment console"))));
}
Object.assign(window, {
  CaseStudyPage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/case-study/CaseStudyPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/case-study/SiteChrome.jsx
try { (() => {
const {
  Icon,
  IconButton,
  Tooltip,
  Tag
} = window.JaemanSPagesDesignSystem_1cc71b;
function SiteHeader({
  theme,
  onTheme
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "jp-site-head"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-xl)',
      fontWeight: 500,
      letterSpacing: '-.012em',
      color: 'var(--text-primary)'
    }
  }, "Jaeman\u2019s Pages"), /*#__PURE__*/React.createElement("nav", {
    className: "jp-site-nav"
  }, [['Work', true], ['Writing', false], ['Notes', false], ['About', false]].map(([n, on]) => /*#__PURE__*/React.createElement("a", {
    key: n,
    href: "#",
    style: {
      color: on ? 'var(--text-primary)' : 'var(--text-muted)',
      paddingBottom: 3,
      borderBottom: on ? '1px solid var(--accent)' : '1px solid transparent'
    }
  }, n))), /*#__PURE__*/React.createElement(Tooltip, {
    content: theme === 'dark' ? 'Light' : 'Dark',
    side: "bottom"
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: "Theme",
    onClick: onTheme
  }, /*#__PURE__*/React.createElement(Icon, {
    name: theme === 'dark' ? 'sun' : 'moon',
    size: 15
  }))));
}
function Figure({
  ratio = '16 / 9',
  caption,
  label = 'Image'
}) {
  return /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: ratio,
      background: 'var(--surface-3)',
      border: '1px solid var(--border-subtle)',
      display: 'grid',
      placeItems: 'center',
      color: 'var(--text-faint)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      justifyItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "image",
    size: 20
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      letterSpacing: '.14em',
      textTransform: 'uppercase'
    }
  }, label))), caption && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      marginTop: 10,
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)',
      lineHeight: 1.55
    }
  }, caption));
}
function SiteFooter() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      borderTop: '1px solid var(--border-subtle)',
      marginTop: 80,
      padding: 'var(--space-10) var(--page-pad-x) var(--space-14)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "jp-site-foot-inner"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-xl)',
      fontWeight: 500
    }
  }, "Jaeman\u2019s Pages"), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 10,
      fontSize: 'var(--text-sm)',
      color: 'var(--text-muted)',
      maxWidth: '34ch',
      lineHeight: 1.65
    }
  }, "Full-stack and design engineering. Currently building infrastructure tools in Seoul.")), [['Work', ['Realtime sync', 'Edge cache', 'Console']], ['Writing', ['Essays', 'Notes', 'RSS']], ['Elsewhere', ['GitHub', 'Are.na', 'Email']]].map(([h, links]) => /*#__PURE__*/React.createElement("div", {
    key: h,
    className: "jp-site-foot-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "jp-sidenav-group",
    style: {
      margin: '0 0 12px',
      padding: 0
    }
  }, h), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 9
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-secondary)'
    }
  }, l)))))), /*#__PURE__*/React.createElement("div", {
    className: "jp-site-foot-legal",
    style: {
      display: 'flex',
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Jaeman"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto'
    }
  }, "Built with the Pages design system")));
}
Object.assign(window, {
  SiteHeader,
  Figure,
  SiteFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/case-study/SiteChrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console-dashboard/AppShell.jsx
try { (() => {
const {
  Icon,
  IconButton,
  Tooltip,
  Kbd,
  SideNav,
  Breadcrumb,
  Input,
  Badge
} = window.JaemanSPagesDesignSystem_1cc71b;
function Wordmark() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      fontSize: 'var(--text-md)',
      fontWeight: 500,
      letterSpacing: '-.03em'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      display: 'grid',
      placeItems: 'center',
      border: '1px solid var(--accent-border)',
      borderRadius: 'var(--radius-sm)',
      color: 'var(--accent-text)',
      fontSize: 'var(--text-2xs)'
    }
  }, "J"), /*#__PURE__*/React.createElement("span", null, "Jaeman", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent-text)'
    }
  }, "."), "Pages"));
}
function TopBar({
  crumbs,
  theme,
  onTheme,
  onCommand
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "jp-topbar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "jp-topbar-crumbs"
  }, /*#__PURE__*/React.createElement(Breadcrumb, {
    items: crumbs
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "jp-input jp-topbar-search",
    onClick: onCommand,
    style: {
      cursor: 'pointer',
      color: 'var(--text-faint)',
      justifyContent: 'flex-start',
      height: 30
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 14
  }), " Search", /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement(Kbd, null, "\u2318"), /*#__PURE__*/React.createElement(Kbd, null, "K"))), /*#__PURE__*/React.createElement(Tooltip, {
    content: theme === 'dark' ? 'Light theme' : 'Dark theme',
    side: "bottom"
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: "Theme",
    onClick: onTheme
  }, /*#__PURE__*/React.createElement(Icon, {
    name: theme === 'dark' ? 'sun' : 'moon',
    size: 15
  }))), /*#__PURE__*/React.createElement(Tooltip, {
    content: "Notifications",
    side: "bottom"
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: "Notifications"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bell",
    size: 15
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 26,
      height: 26,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--accent-quiet)',
      color: 'var(--accent-text)',
      display: 'grid',
      placeItems: 'center',
      fontSize: 'var(--text-2xs)',
      fontFamily: 'var(--font-mono)',
      marginLeft: 4
    }
  }, "JM")));
}
function Sidebar({
  view,
  onView
}) {
  const ic = n => /*#__PURE__*/React.createElement(Icon, {
    name: n,
    size: 15
  });
  return /*#__PURE__*/React.createElement("aside", {
    className: "jp-app-rail"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 8px 18px'
    }
  }, /*#__PURE__*/React.createElement(Wordmark, null)), /*#__PURE__*/React.createElement(SideNav, {
    value: view,
    onChange: onView,
    sections: [{
      label: 'Workspace',
      items: [{
        value: 'overview',
        label: 'Overview',
        icon: ic('layout-grid')
      }, {
        value: 'services',
        label: 'Services',
        icon: ic('boxes'),
        trailing: '6'
      }, {
        value: 'deployments',
        label: 'Deployments',
        icon: ic('git-branch')
      }, {
        value: 'logs',
        label: 'Logs',
        icon: ic('scroll-text')
      }]
    }, {
      label: 'Content',
      items: [{
        value: 'writing',
        label: 'Writing',
        icon: ic('pen-line'),
        trailing: '128'
      }, {
        value: 'projects',
        label: 'Projects',
        icon: ic('folder-open')
      }]
    }, {
      label: 'Account',
      items: [{
        value: 'settings',
        label: 'Settings',
        icon: ic('settings')
      }]
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      padding: '12px 10px 4px',
      borderTop: '1px solid var(--border-subtle)',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "success",
    dot: true
  }, "All systems"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      color: 'var(--text-muted)',
      marginLeft: 'auto'
    }
  }, "icn1")));
}
function PageHeader({
  title,
  meta,
  actions
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 16,
      marginBottom: 'var(--space-6)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--text-2xl)'
    }
  }, title), meta && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 7,
      display: 'flex',
      gap: 14,
      alignItems: 'center',
      flexWrap: 'wrap',
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, meta)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: 8
    }
  }, actions));
}
function CommandPalette({
  open,
  onClose
}) {
  const {
    Icon: I
  } = window.JaemanSPagesDesignSystem_1cc71b;
  if (!open) return null;
  const items = [['Deploy edge-cache', 'rocket', '⌘⇧D'], ['Open logs', 'scroll-text', 'L'], ['New project', 'plus', 'N'], ['Toggle theme', 'sun', '⌘⇧T'], ['Invite teammate', 'user-plus', '']];
  return /*#__PURE__*/React.createElement("div", {
    className: "jp-overlay",
    style: {
      alignItems: 'flex-start',
      paddingTop: 120
    },
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "jp-dialog",
    style: {
      maxWidth: 520
    },
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '13px 16px',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement(I, {
    name: "search",
    size: 15
  }), /*#__PURE__*/React.createElement("input", {
    autoFocus: true,
    placeholder: "Type a command or search\u2026",
    style: {
      flex: 1,
      border: 0,
      background: 'none',
      outline: 'none',
      fontSize: 'var(--text-base)',
      color: 'var(--text-primary)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      color: 'var(--text-muted)'
    }
  }, "esc")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 8
    }
  }, items.map(([label, icon, key]) => /*#__PURE__*/React.createElement("div", {
    key: label,
    className: "jp-navitem",
    style: {
      height: 34
    }
  }, /*#__PURE__*/React.createElement(I, {
    name: icon,
    size: 15
  }), /*#__PURE__*/React.createElement("span", null, label), key && /*#__PURE__*/React.createElement("span", {
    className: "jp-navitem-trail"
  }, key))))));
}
Object.assign(window, {
  Wordmark,
  TopBar,
  Sidebar,
  PageHeader,
  CommandPalette
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console-dashboard/AppShell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console-dashboard/MobileBar.jsx
try { (() => {
const {
  Icon
} = window.JaemanSPagesDesignSystem_1cc71b;

/* Below 720px the sidebar rail is hidden by .jp-app-shell, so navigation has to come
   from somewhere. This is the .jp-mobilebar pattern the system documents: four
   destinations, 44px targets, safe-area padding handled by the class. */
const ITEMS = [{
  view: 'overview',
  label: 'Overview',
  icon: 'layout-dashboard'
}, {
  view: 'services',
  label: 'Services',
  icon: 'box'
}, {
  view: 'deployments',
  label: 'Deploys',
  icon: 'git-branch'
}, {
  view: 'settings',
  label: 'Settings',
  icon: 'settings'
}];
function MobileBar({
  view,
  onView
}) {
  return /*#__PURE__*/React.createElement("nav", {
    className: "jp-mobilebar",
    "aria-label": "Sections"
  }, /*#__PURE__*/React.createElement("div", {
    className: "jp-mobilebar-inner"
  }, ITEMS.map(it => /*#__PURE__*/React.createElement("a", {
    key: it.view,
    href: "#",
    "aria-current": view === it.view ? 'page' : undefined,
    onClick: e => {
      e.preventDefault();
      onView(it.view);
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: it.icon,
    size: 17
  }), it.label))));
}
Object.assign(window, {
  MobileBar
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console-dashboard/MobileBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console-dashboard/OverviewScreen.jsx
try { (() => {
const {
  StatCard,
  Card,
  Table,
  Badge,
  Button,
  Icon,
  IconButton,
  Tabs,
  Chart,
  PageHeader
} = window.JaemanSPagesDesignSystem_1cc71b;
const SERIES = [34, 41, 38, 52, 47, 61, 55, 68, 59, 72, 64, 81, 74, 88, 79, 93, 84, 76, 90, 97, 88, 102, 94, 110];
function TrafficChart({
  range
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--card-pad)'
    }
  }, /*#__PURE__*/React.createElement(Chart, {
    type: "bar",
    data: SERIES,
    height: 132,
    color: "var(--chart-1)",
    labels: range === '24h' ? ['00:00', 'now'] : range === '7d' ? ['Mon', 'Sun'] : ['1', '30']
  }));
}
const SERVICES = [{
  id: 1,
  name: 'api-gateway',
  env: 'production',
  status: 'Live',
  p95: '84ms',
  req: '1.9M',
  dep: '2m ago'
}, {
  id: 2,
  name: 'worker-pool',
  env: 'production',
  status: 'Live',
  p95: '126ms',
  req: '840K',
  dep: '14m ago'
}, {
  id: 3,
  name: 'edge-cache',
  env: 'preview',
  status: 'Building',
  p95: '—',
  req: '—',
  dep: '1h ago'
}, {
  id: 4,
  name: 'search-index',
  env: 'production',
  status: 'Live',
  p95: '212ms',
  req: '410K',
  dep: '3h ago'
}, {
  id: 5,
  name: 'image-proxy',
  env: 'production',
  status: 'Degraded',
  p95: '740ms',
  req: '260K',
  dep: '1d ago'
}, {
  id: 6,
  name: 'mail-relay',
  env: 'production',
  status: 'Live',
  p95: '96ms',
  req: '38K',
  dep: '2d ago'
}];
const TONE = {
  Live: 'success',
  Building: 'warning',
  Degraded: 'warning',
  Failed: 'danger'
};
const ACTIVITY = [['rocket', 'Deployed', 'api-gateway to production', '2m'], ['git-commit-horizontal', 'Pushed', '3 commits to main', '18m'], ['triangle-alert', 'Alerted', 'image-proxy p95 over budget', '52m'], ['pen-line', 'Published', '"Latency is a design material"', '4h'], ['user-plus', 'Invited', 'seo@jaeman.pages', '1d']];
function OverviewScreen({
  onDeploy
}) {
  const [range, setRange] = React.useState('24h');
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
    title: "Overview",
    meta: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", null, "6 services"), /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--text-faint)'
      }
    }, "\xB7"), /*#__PURE__*/React.createElement("span", null, "icn1 \xB7 Seoul"), /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--text-faint)'
      }
    }, "\xB7"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)'
      }
    }, "v2.4.0")),
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "refresh-cw",
        size: 14
      })
    }, "Refresh"), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "rocket",
        size: 14
      }),
      onClick: onDeploy
    }, "Deploy"))
  }), /*#__PURE__*/React.createElement("div", {
    className: "jp-cols",
    "data-cols": "4",
    style: {
      marginBottom: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    label: "Requests",
    value: "4.2M",
    delta: "+12%",
    trend: "up",
    foot: "vs. previous 24h"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "p95 latency",
    value: "84",
    unit: "ms",
    delta: "\u22129%",
    trend: "up",
    foot: "budget 200ms"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Error rate",
    value: "0.02",
    unit: "%",
    delta: "+0.4%",
    trend: "down",
    foot: "12 errors / 4.2M"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Build time",
    value: "38",
    unit: "s",
    delta: "\u22124s",
    trend: "up",
    foot: "median, 7 days"
  })), /*#__PURE__*/React.createElement("div", {
    className: "jp-split",
    "data-side": "narrow",
    style: {
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "Requests",
    action: /*#__PURE__*/React.createElement(Tabs, {
      variant: "pill",
      items: ['24h', '7d', '30d'],
      value: range,
      onChange: setRange
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      margin: 'calc(var(--card-pad) * -1)'
    }
  }, /*#__PURE__*/React.createElement(TrafficChart, {
    range: range
  }))), /*#__PURE__*/React.createElement(Card, {
    title: "Services",
    action: /*#__PURE__*/React.createElement(IconButton, {
      label: "Filter",
      size: "sm"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "sliders-horizontal",
      size: 14
    }))
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      margin: 'calc(var(--card-pad) * -1)',
      padding: '4px var(--space-2) var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement(Table, {
    columns: [{
      key: 'name',
      label: 'Service'
    }, {
      key: 'env',
      label: 'Environment',
      render: r => /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)'
        }
      }, r.env)
    }, {
      key: 'status',
      label: 'Status',
      render: r => /*#__PURE__*/React.createElement(Badge, {
        tone: TONE[r.status],
        dot: true
      }, r.status)
    }, {
      key: 'req',
      label: 'Requests',
      numeric: true
    }, {
      key: 'p95',
      label: 'p95',
      numeric: true
    }, {
      key: 'dep',
      label: 'Deployed',
      numeric: true
    }],
    rows: SERVICES
  })))), /*#__PURE__*/React.createElement(Card, {
    title: "Activity"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 2,
      margin: 'calc(var(--space-2) * -1)'
    }
  }, ACTIVITY.map(([icon, verb, what, when]) => /*#__PURE__*/React.createElement("div", {
    key: what,
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start',
      padding: '9px 8px',
      borderRadius: 'var(--radius-sm)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-faint)',
      marginTop: 1
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 'var(--text-sm)',
      lineHeight: 1.45
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-primary)'
    }
  }, verb), ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)'
    }
  }, what)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      color: 'var(--text-muted)'
    }
  }, when)))))));
}
Object.assign(window, {
  OverviewScreen,
  SERVICES,
  TONE
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console-dashboard/OverviewScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console-dashboard/ServicesScreen.jsx
try { (() => {
const {
  Card,
  Table,
  Badge,
  Button,
  Icon,
  IconButton,
  Tabs,
  Tag,
  Input,
  Tooltip
} = window.JaemanSPagesDesignSystem_1cc71b;
function ServicesScreen({
  onDeploy
}) {
  const [tab, setTab] = React.useState('all');
  const [filter, setFilter] = React.useState('');
  const rows = window.SERVICES.filter(r => (tab === 'all' || r.env === tab) && r.name.includes(filter));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
    title: "Services",
    meta: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", null, rows.length, " of ", window.SERVICES.length, " shown"), /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--text-faint)'
      }
    }, "\xB7"), /*#__PURE__*/React.createElement("span", null, "auto-deploy on push")),
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "download",
        size: 14
      })
    }, "Export"), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "plus",
        size: 14
      }),
      onClick: onDeploy
    }, "New service"))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    items: [{
      value: 'all',
      label: 'All',
      count: 6
    }, {
      value: 'production',
      label: 'Production',
      count: 5
    }, {
      value: 'preview',
      label: 'Preview',
      count: 1
    }],
    value: tab,
    onChange: setTab,
    style: {
      flex: 1
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 240,
      maxWidth: '100%'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    size: "sm",
    placeholder: "Filter services\u2026",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 13
    }),
    value: filter,
    onChange: e => setFilter(e.target.value)
  })), /*#__PURE__*/React.createElement(Tag, {
    interactive: true,
    selected: true
  }, "region: icn1"), /*#__PURE__*/React.createElement(Tag, {
    interactive: true
  }, "runtime: node 22"), /*#__PURE__*/React.createElement(Tag, {
    interactive: true
  }, "owner: jaeman"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Tooltip, {
    content: "Table density"
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: "Density",
    variant: "outline",
    size: "sm"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "rows-3",
    size: 14
  }))), /*#__PURE__*/React.createElement(Tooltip, {
    content: "Columns"
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: "Columns",
    variant: "outline",
    size: "sm"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "columns-3",
    size: 14
  }))))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-4) var(--space-2) var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement(Table, {
    columns: [{
      key: 'name',
      label: 'Service',
      width: 180,
      render: r => /*#__PURE__*/React.createElement("span", {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 8
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "box",
        size: 14
      }), r.name)
    }, {
      key: 'env',
      label: 'Environment',
      render: r => /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)'
        }
      }, r.env)
    }, {
      key: 'status',
      label: 'Status',
      render: r => /*#__PURE__*/React.createElement(Badge, {
        tone: window.TONE[r.status],
        dot: true
      }, r.status)
    }, {
      key: 'req',
      label: 'Requests',
      numeric: true
    }, {
      key: 'p95',
      label: 'p95',
      numeric: true
    }, {
      key: 'dep',
      label: 'Deployed',
      numeric: true
    }, {
      key: 'act',
      label: '',
      width: 40,
      render: () => /*#__PURE__*/React.createElement(IconButton, {
        label: "Actions",
        size: "sm"
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "ellipsis",
        size: 14
      }))
    }],
    rows: rows,
    empty: "No services match that filter."
  }))));
}
Object.assign(window, {
  ServicesScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console-dashboard/ServicesScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console-dashboard/SettingsScreen.jsx
try { (() => {
const {
  Card,
  Field,
  Input,
  Select,
  Checkbox,
  Radio,
  Switch,
  Button,
  Icon,
  Callout,
  Badge,
  Tabs
} = window.JaemanSPagesDesignSystem_1cc71b;
function Row({
  label,
  hint,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "jp-setting-row",
    style: {
      padding: 'var(--space-5) 0',
      borderTop: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-sm)',
      fontWeight: 500
    }
  }, label), hint && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 5,
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)',
      lineHeight: 1.55
    }
  }, hint)), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 420
    }
  }, children));
}
function SettingsScreen({
  onSaved
}) {
  const [tab, setTab] = React.useState('general');
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
    title: "Settings",
    meta: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", null, "edge-cache"), /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--text-faint)'
      }
    }, "\xB7"), /*#__PURE__*/React.createElement(Badge, {
      variant: "outline"
    }, "preview")),
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, null, "Discard"), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      onClick: onSaved
    }, "Save changes"))
  }), /*#__PURE__*/React.createElement(Tabs, {
    items: [{
      value: 'general',
      label: 'General'
    }, {
      value: 'domains',
      label: 'Domains'
    }, {
      value: 'env',
      label: 'Environment'
    }, {
      value: 'access',
      label: 'Access'
    }],
    value: tab,
    onChange: setTab,
    style: {
      marginBottom: 'var(--space-6)'
    }
  }), /*#__PURE__*/React.createElement(Card, {
    pad: true,
    style: {
      maxWidth: 860
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-md)',
      fontWeight: 500,
      letterSpacing: '-.01em'
    }
  }, "General"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 5,
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, "Applies to every environment of this service.")), /*#__PURE__*/React.createElement(Row, {
    label: "Service name",
    hint: "Lowercase, hyphens, no spaces."
  }, /*#__PURE__*/React.createElement(Input, {
    defaultValue: "edge-cache"
  })), /*#__PURE__*/React.createElement(Row, {
    label: "Region",
    hint: "Where instances run. Moving regions triggers a full redeploy."
  }, /*#__PURE__*/React.createElement(Select, {
    options: ['icn1 · Seoul', 'sfo1 · San Francisco', 'fra1 · Frankfurt'],
    defaultValue: "icn1 \xB7 Seoul"
  })), /*#__PURE__*/React.createElement(Row, {
    label: "Deploy trigger"
  }, /*#__PURE__*/React.createElement(Radio, {
    name: "trg",
    label: "Every push to main",
    description: "Builds start within 10 seconds.",
    defaultChecked: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 10
    }
  }), /*#__PURE__*/React.createElement(Radio, {
    name: "trg",
    label: "Manual only"
  })), /*#__PURE__*/React.createElement(Row, {
    label: "Protection",
    hint: "Guards for anything that reaches production traffic."
  }, /*#__PURE__*/React.createElement(Checkbox, {
    label: "Require review before promote",
    defaultChecked: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 10
    }
  }), /*#__PURE__*/React.createElement(Checkbox, {
    label: "Block deploys with failing checks",
    description: "Type errors, tests and lint all count.",
    defaultChecked: true
  })), /*#__PURE__*/React.createElement(Row, {
    label: "Notifications"
  }, /*#__PURE__*/React.createElement(Switch, {
    label: "Email me on failed builds",
    defaultChecked: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 10
    }
  }), /*#__PURE__*/React.createElement(Switch, {
    label: "Weekly performance digest"
  })), /*#__PURE__*/React.createElement(Row, {
    label: "Danger zone",
    hint: "These actions cannot be undone."
  }, /*#__PURE__*/React.createElement(Callout, {
    tone: "danger",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "triangle-alert",
      size: 16
    }),
    title: "Delete this service"
  }, "Removes the service, its 3 environments and 128 deployments.", /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "danger",
    size: "sm"
  }, "Delete edge-cache"))))));
}
Object.assign(window, {
  SettingsScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console-dashboard/SettingsScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/docs/DocsArticle.jsx
try { (() => {
const {
  Callout,
  Icon,
  Table,
  Tabs,
  Button,
  Badge,
  Card,
  Breadcrumb,
  Kbd
} = window.JaemanSPagesDesignSystem_1cc71b;
const TOKENS = [{
  id: 1,
  token: '--canvas',
  dark: '#0E1621',
  light: '#F4F7F9',
  use: 'Page background'
}, {
  id: 2,
  token: '--surface-1',
  dark: '#16212E',
  light: '#FFFFFF',
  use: 'Cards, panels'
}, {
  id: 3,
  token: '--surface-3',
  dark: '#121C28',
  light: '#F4F7F9',
  use: 'Inputs, wells'
}, {
  id: 4,
  token: '--border',
  dark: '11% white',
  light: '12% navy',
  use: 'Controls, dividers'
}, {
  id: 5,
  token: '--accent',
  dark: '#5497B1',
  light: '#2C6C86',
  use: 'Interactive, one per view'
}];
function CodeBlock({
  tab,
  onTab
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-card)',
      overflow: 'hidden',
      background: 'var(--code-bg)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '8px 10px 8px 14px',
      borderBottom: '1px solid var(--border-subtle)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    variant: "pill",
    items: ['CSS', 'React'],
    value: tab,
    onChange: onTab
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      color: 'var(--text-muted)'
    }
  }, "styles.css"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "copy",
      size: 13
    })
  }, "Copy")), /*#__PURE__*/React.createElement("pre", {
    style: {
      borderRadius: 0,
      fontSize: 'var(--text-xs)',
      padding: '14px 16px'
    }
  }, tab === 'CSS' ? '@import url("./tokens/semantic.css");\n\n.panel {\n  background: var(--surface-1);\n  border: 1px solid var(--border-subtle);\n  border-radius: var(--radius-card);\n  box-shadow: var(--shadow-1);\n}' : 'import { Card, Button } from "@jaeman/pages";\n\nexport function Panel() {\n  return (\n    <Card title="Deployments">\n      <Button variant="primary">Deploy</Button>\n    </Card>\n  );\n}'));
}
function DocsArticle() {
  const [tab, setTab] = React.useState('CSS');
  return /*#__PURE__*/React.createElement("article", {
    style: {
      flex: 1,
      minWidth: 0,
      maxWidth: 720,
      padding: 'var(--page-pad-y) var(--page-pad-x) 80px'
    }
  }, /*#__PURE__*/React.createElement(Breadcrumb, {
    items: [{
      label: 'Docs',
      href: '#'
    }, {
      label: 'Getting started',
      href: '#'
    }, {
      label: 'Design tokens'
    }]
  }), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--text-3xl)',
      margin: '16px 0 12px'
    }
  }, "Design tokens"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-md)',
      lineHeight: 1.7,
      color: 'var(--text-secondary)'
    }
  }, "Every colour, size and duration in the system is a CSS custom property. Components read tokens; they never hold values. Change the token and every surface follows \u2014 that is the whole contract."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      margin: '20px 0 28px',
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "outline"
  }, "v2.4.0"), /*#__PURE__*/React.createElement(Badge, {
    tone: "accent"
  }, "Stable"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, "Updated 3 days ago \xB7 4 min read")), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--text-xl)',
      margin: '0 0 12px'
    }
  }, "Installation"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-md)',
      lineHeight: 1.7,
      color: 'var(--text-secondary)',
      marginBottom: 18
    }
  }, "Link the single stylesheet. It imports the token files and the component layer in the right order."), /*#__PURE__*/React.createElement(CodeBlock, {
    tab: tab,
    onTab: setTab
  }), /*#__PURE__*/React.createElement(Callout, {
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "info",
      size: 16
    }),
    title: "Import order matters",
    style: {
      margin: '22px 0'
    }
  }, "Tokens must load before the component layer, otherwise every ", /*#__PURE__*/React.createElement("code", null, "var()"), " falls back to its initial value."), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--text-xl)',
      margin: '32px 0 12px'
    }
  }, "Core surface tokens"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-md)',
      lineHeight: 1.7,
      color: 'var(--text-secondary)',
      marginBottom: 16
    }
  }, "Five tokens cover most layouts. Reach for the raw palette only when you are defining a new semantic alias."), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-4) var(--space-2) var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement(Table, {
    columns: [{
      key: 'token',
      label: 'Token',
      render: r => /*#__PURE__*/React.createElement("code", {
        style: {
          fontSize: 'var(--text-xs)'
        }
      }, r.token)
    }, {
      key: 'dark',
      label: 'Dark',
      render: r => /*#__PURE__*/React.createElement("span", {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-2xs)'
        }
      }, /*#__PURE__*/React.createElement("i", {
        style: {
          width: 11,
          height: 11,
          borderRadius: 'var(--radius-chip)',
          background: r.dark.startsWith('#') ? r.dark : 'var(--border-strong)',
          border: '1px solid var(--border)'
        }
      }), r.dark)
    }, {
      key: 'light',
      label: 'Light',
      render: r => /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-2xs)'
        }
      }, r.light)
    }, {
      key: 'use',
      label: 'Use for'
    }],
    rows: TOKENS
  }))), /*#__PURE__*/React.createElement(Callout, {
    tone: "warning",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "triangle-alert",
      size: 16
    }),
    title: "Do not hard-code hex values",
    style: {
      margin: '22px 0'
    }
  }, "A literal colour breaks the light theme and both density modes at once. If a value is missing, add a token rather than an exception."), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--text-xl)',
      margin: '32px 0 12px'
    }
  }, "Switching theme and mode"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-md)',
      lineHeight: 1.7,
      color: 'var(--text-secondary)',
      marginBottom: 16
    }
  }, "Two attributes control everything: ", /*#__PURE__*/React.createElement("code", null, "data-theme"), " for light and dark, ", /*#__PURE__*/React.createElement("code", null, "data-mode"), " for Console and Editorial. They compose, and either can be set on any container \u2014 not just the root."), /*#__PURE__*/React.createElement("pre", {
    style: {
      fontSize: 'var(--text-xs)'
    }
  }, '<html data-theme="light">\n  <article data-mode="editorial"> … </article>\n</html>'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 40,
      paddingTop: 22,
      borderTop: '1px solid var(--border-subtle)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-left",
      size: 14
    })
  }, "Installation"), /*#__PURE__*/React.createElement(Button, {
    style: {
      marginLeft: 'auto'
    },
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 14
    })
  }, "Themes & modes")));
}
Object.assign(window, {
  DocsArticle
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/docs/DocsArticle.jsx", error: String((e && e.message) || e) }); }

// ui_kits/docs/DocsShell.jsx
try { (() => {
const {
  Icon,
  IconButton,
  Tooltip,
  Kbd,
  SideNav,
  Breadcrumb,
  Badge,
  Select,
  Input
} = window.JaemanSPagesDesignSystem_1cc71b;
function DocsHeader({
  theme,
  onTheme,
  onSearch
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "jp-docs-head"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      fontSize: 'var(--text-md)',
      fontWeight: 500,
      letterSpacing: '-.03em'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Jaeman", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent-text)'
    }
  }, "."), "Pages"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-faint)',
      fontWeight: 400
    }
  }, "/"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-secondary)',
      fontWeight: 400
    }
  }, "Docs")), /*#__PURE__*/React.createElement("nav", {
    className: "jp-docs-head-nav",
    style: {
      marginLeft: 20
    }
  }, ['Guides', 'Reference', 'Changelog'].map((n, i) => /*#__PURE__*/React.createElement("a", {
    key: n,
    href: "#",
    style: {
      color: i === 0 ? 'var(--text-primary)' : 'var(--text-muted)'
    }
  }, n))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "jp-input",
    onClick: onSearch,
    style: {
      maxWidth: 200,
      height: 30,
      cursor: 'pointer',
      color: 'var(--text-faint)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 14
  }), " Search docs", /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement(Kbd, null, "/"))), /*#__PURE__*/React.createElement("span", {
    className: "jp-docs-version"
  }, /*#__PURE__*/React.createElement(Select, {
    size: "sm",
    options: ['v2 · latest', 'v1 · legacy']
  })), /*#__PURE__*/React.createElement(Tooltip, {
    content: theme === 'dark' ? 'Light theme' : 'Dark theme',
    side: "bottom"
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: "Theme",
    onClick: onTheme
  }, /*#__PURE__*/React.createElement(Icon, {
    name: theme === 'dark' ? 'sun' : 'moon',
    size: 15
  }))), /*#__PURE__*/React.createElement(Tooltip, {
    content: "Source",
    side: "bottom"
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: "Source"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "code-xml",
    size: 15
  })))));
}
const NAV = [{
  label: 'Getting started',
  items: [{
    value: 'install',
    label: 'Installation'
  }, {
    value: 'tokens',
    label: 'Design tokens'
  }, {
    value: 'themes',
    label: 'Themes & modes'
  }]
}, {
  label: 'Components',
  items: [{
    value: 'button',
    label: 'Button'
  }, {
    value: 'form',
    label: 'Form controls'
  }, {
    value: 'table',
    label: 'Table'
  }, {
    value: 'dialog',
    label: 'Dialog'
  }]
}, {
  label: 'Guides',
  items: [{
    value: 'density',
    label: 'Density & modes'
  }, {
    value: 'motion',
    label: 'Motion'
  }, {
    value: 'a11y',
    label: 'Accessibility'
  }]
}];
function DocsNav({
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("aside", {
    className: "jp-docs-rail"
  }, /*#__PURE__*/React.createElement(SideNav, {
    value: value,
    onChange: onChange,
    sections: NAV
  }));
}
function Toc({
  items,
  active
}) {
  return /*#__PURE__*/React.createElement("aside", {
    className: "jp-docs-toc-rail"
  }, /*#__PURE__*/React.createElement("div", {
    className: "jp-sidenav-group",
    style: {
      padding: 0,
      marginBottom: 12
    }
  }, "On this page"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 9,
      borderLeft: '1px solid var(--border-subtle)'
    }
  }, items.map(t => /*#__PURE__*/React.createElement("a", {
    key: t,
    href: "#",
    style: {
      fontSize: 'var(--text-xs)',
      lineHeight: 1.45,
      paddingLeft: 12,
      marginLeft: -1,
      color: t === active ? 'var(--accent-text)' : 'var(--text-muted)',
      borderLeft: t === active ? '1px solid var(--accent)' : '1px solid transparent'
    }
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22,
      paddingTop: 16,
      borderTop: '1px solid var(--border-subtle)',
      display: 'grid',
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)',
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "pencil",
    size: 12
  }), " Edit this page"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)',
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "message-square",
    size: 12
  }), " Report an issue")));
}
function SearchDialog({
  open,
  onClose
}) {
  if (!open) return null;
  const results = [['Design tokens', 'Getting started', 'Every value in the system is a CSS custom property…'], ['Themes & modes', 'Getting started', 'data-theme flips light and dark; data-mode flips Console…'], ['Table', 'Components', 'Dense record list. Hairline rules, mono uppercase headers…']];
  return /*#__PURE__*/React.createElement("div", {
    className: "jp-overlay",
    style: {
      alignItems: 'flex-start',
      paddingTop: 110
    },
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "jp-dialog",
    style: {
      maxWidth: 560
    },
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '13px 16px',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 15
  }), /*#__PURE__*/React.createElement("input", {
    autoFocus: true,
    defaultValue: "token",
    style: {
      flex: 1,
      border: 0,
      background: 'none',
      outline: 'none',
      fontSize: 'var(--text-base)',
      color: 'var(--text-primary)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      color: 'var(--text-muted)'
    }
  }, "esc")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 8
    }
  }, results.map(([title, section, snip]) => /*#__PURE__*/React.createElement("div", {
    key: title,
    className: "jp-navitem",
    style: {
      height: 'auto',
      padding: '10px',
      alignItems: 'flex-start',
      flexDirection: 'column',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center',
      color: 'var(--text-primary)'
    }
  }, title, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-2xs)',
      color: 'var(--text-muted)',
      fontFamily: 'var(--font-mono)'
    }
  }, section)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, snip))))));
}
Object.assign(window, {
  DocsHeader,
  DocsNav,
  Toc,
  SearchDialog,
  NAV
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/docs/DocsShell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/site/IndexScreens.jsx
try { (() => {
const {
  PageHeader,
  Collection,
  Pagination,
  Button
} = window.JaemanSPagesDesignSystem_1cc71b;
const PROJECTS = [{
  title: 'Realtime sync engine',
  group: '2026',
  description: 'A CRDT core in Rust with a 19kb client. Zero conflicts across four million writes.',
  status: 'Shipped',
  tone: 'success',
  kind: 'Rust · TypeScript',
  imageLabel: 'Screenshot'
}, {
  title: 'Deployment console',
  group: '2025',
  description: 'The dashboard this design system was extracted from. Dense tables, one accent, no spinners.',
  status: 'Shipped',
  tone: 'success',
  kind: 'React · Go',
  imageLabel: 'Screenshot'
}, {
  title: 'Edge cache rewrite',
  group: '2025',
  description: 'Cut p95 from 1.4s to 84ms by moving invalidation to the write path.',
  status: 'Shipped',
  tone: 'success',
  kind: 'Go · Redis',
  imageLabel: 'Diagram'
}, {
  title: 'Type-safe RPC',
  group: '2024',
  description: 'Deriving clients from the server’s type graph. Archived, still useful.',
  status: 'Archive',
  tone: 'neutral',
  kind: 'TypeScript',
  imageLabel: 'Screenshot'
}];
const NOTES = [{
  group: '2026',
  date: '03 · 14',
  title: 'Latency is a design material',
  kind: 'Essay',
  meta: '12 min'
}, {
  group: '2026',
  date: '02 · 28',
  title: 'On type in dense interfaces',
  kind: 'Note',
  meta: '6 min'
}, {
  group: '2026',
  date: '01 · 09',
  title: 'Tokens that survive a redesign',
  kind: 'Essay',
  meta: '9 min'
}, {
  group: '2025',
  date: '11 · 22',
  title: 'The case against the spinner',
  kind: 'Note',
  meta: '4 min'
}, {
  group: '2025',
  date: '09 · 03',
  title: 'Reading Postgres query plans',
  kind: 'Note',
  meta: '11 min'
}];
const LAB = [{
  title: 'Streaming diff viewer',
  group: '2026',
  kind: 'Web',
  description: 'Rendering a 200k-line diff without a virtual list, using content-visibility and nothing else.',
  tags: ['Experiment', 'Open source'],
  cta: 'Read the write-up'
}, {
  title: 'Terminal in the browser',
  group: '2026',
  kind: 'Rust · Web',
  description: 'A pty bridge over WebTransport. Fast enough to forget it is remote.'
}, {
  title: 'Type-directed forms',
  group: '2025',
  kind: 'TypeScript',
  description: 'Generating a whole settings screen from a Zod schema, then throwing away the generator.'
}];
const ARCHIVES = [{
  group: '2023',
  date: '01',
  title: 'Static site generator',
  kind: 'Go',
  meta: 'Retired'
}, {
  group: '2023',
  date: '02',
  title: 'Screenshot service',
  kind: 'Node',
  meta: 'Retired'
}, {
  group: '2023',
  date: '03',
  title: 'Colour contrast CLI',
  kind: 'Rust',
  meta: 'Superseded'
}, {
  group: '2022',
  date: '01',
  title: 'Markdown notebook',
  kind: 'TypeScript',
  meta: 'Retired'
}, {
  group: '2022',
  date: '02',
  title: 'Feed reader',
  kind: 'Elixir',
  meta: 'Retired'
}, {
  group: '2021',
  date: '01',
  title: 'Portfolio v1',
  kind: 'HTML',
  meta: 'Superseded'
}];
function Filters({
  items
}) {
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 20,
      fontSize: 'var(--text-sm)',
      flexWrap: 'wrap'
    }
  }, items.map((t, i) => /*#__PURE__*/React.createElement("a", {
    key: t,
    href: "#",
    style: {
      color: i === 0 ? 'var(--text-primary)' : 'var(--text-muted)',
      paddingBottom: 3,
      borderBottom: i === 0 ? '1px solid var(--accent)' : '1px solid transparent'
    }
  }, t)));
}
function ProjectsIndex() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
    size: "lg",
    eyebrow: "Index",
    title: "Projects",
    lede: "Eighteen things built between 2019 and 2026. Four shown; the rest live in the archive.",
    actions: /*#__PURE__*/React.createElement(Filters, {
      items: ['All', 'Shipped', 'Lab', 'Archive']
    })
  }), /*#__PURE__*/React.createElement(Collection, {
    layout: "plates",
    items: PROJECTS,
    meta: ['18 projects', '4 shown', '2019 — 2026']
  }), /*#__PURE__*/React.createElement(Pagination, {
    status: "4 of 18",
    onMore: () => {},
    moreLabel: "Load 14 more"
  }));
}
function NotesIndex() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
    size: "lg",
    eyebrow: "Index",
    title: "Notes",
    lede: "Essays when an idea earns the length, notes when it does not.",
    actions: /*#__PURE__*/React.createElement(Filters, {
      items: ['All', 'Essays', 'Notes', 'RSS']
    })
  }), /*#__PURE__*/React.createElement(Collection, {
    layout: "ledger",
    items: NOTES,
    meta: ['128 entries', '5 shown', '2019 — 2026']
  }), /*#__PURE__*/React.createElement(Pagination, {
    status: "5 of 128",
    onMore: () => {},
    moreLabel: "Load 123 more"
  }));
}
function LabIndex() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
    size: "lg",
    eyebrow: "Index",
    title: "Lab",
    lede: "Unfinished on purpose. Each of these answers one question and stops.",
    actions: /*#__PURE__*/React.createElement(Filters, {
      items: ['All', 'Web', 'Systems']
    })
  }), /*#__PURE__*/React.createElement(Collection, {
    layout: "deck",
    items: LAB
  }));
}
function ArchivesIndex() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
    size: "lg",
    eyebrow: "Index",
    title: "Archives",
    lede: "Finished, retired or superseded. Kept because the reasoning still holds.",
    actions: /*#__PURE__*/React.createElement(Filters, {
      items: ['All', 'Retired', 'Superseded']
    })
  }), /*#__PURE__*/React.createElement(Collection, {
    layout: "ledger",
    density: "dense",
    items: ARCHIVES,
    meta: ['31 archived', '2019 — 2023']
  }));
}
Object.assign(window, {
  ProjectsIndex,
  NotesIndex,
  LabIndex,
  ArchivesIndex
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/site/IndexScreens.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Kbd = __ds_scope.Kbd;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Chart = __ds_scope.Chart;

__ds_ns.ChartLegend = __ds_scope.ChartLegend;

__ds_ns.Donut = __ds_scope.Donut;

__ds_ns.Heatmap = __ds_scope.Heatmap;

__ds_ns.Scatter = __ds_scope.Scatter;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.Table = __ds_scope.Table;

__ds_ns.Callout = __ds_scope.Callout;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Skeleton = __ds_scope.Skeleton;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Collection = __ds_scope.Collection;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.Figure = __ds_scope.Figure;

__ds_ns.PageHeader = __ds_scope.PageHeader;

__ds_ns.Pagination = __ds_scope.Pagination;

__ds_ns.Section = __ds_scope.Section;

__ds_ns.Breadcrumb = __ds_scope.Breadcrumb;

__ds_ns.SideNav = __ds_scope.SideNav;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
