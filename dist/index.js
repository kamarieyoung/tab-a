'use strict';

var react = require('react');
var jsxRuntime = require('react/jsx-runtime');

// components/tabA/index.tsx
var TabA = () => {
  const [count, setCount] = react.useState(0);
  const handleClick = () => {
    setCount(count + 1);
  };
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntime.jsx("button", { onClick: handleClick, children: "Click me" }),
    /* @__PURE__ */ jsxRuntime.jsxs("p", { children: [
      "Count: ",
      count
    ] })
  ] });
};
var tabA_default = TabA;
var TabB = () => {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { children: "TabB" });
};
var tabB_default = TabB;

exports.TabA = tabA_default;
exports.TabB = tabB_default;
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map