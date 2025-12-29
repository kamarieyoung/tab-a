import { useState } from 'react';
import { jsxs, jsx } from 'react/jsx-runtime';

// components/tabA/index.tsx
var TabA = () => {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
  };
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("button", { onClick: handleClick, children: "Click me" }),
    /* @__PURE__ */ jsxs("p", { children: [
      "Count: ",
      count
    ] })
  ] });
};
var tabA_default = TabA;
var TabB = () => {
  return /* @__PURE__ */ jsx("div", { children: "TabB" });
};
var tabB_default = TabB;

export { tabA_default as TabA, tabB_default as TabB };
//# sourceMappingURL=index.mjs.map
//# sourceMappingURL=index.mjs.map