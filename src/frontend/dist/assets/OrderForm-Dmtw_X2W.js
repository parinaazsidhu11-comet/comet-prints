import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, e as useNavigate, f as useAuth, Z as Zap, g as LoadingSpinner, b as Button, E as ExternalBlob, P as Package } from "./index-Bs-LFfwt.js";
import { u as useListProducts, b as usePlaceOrder } from "./useBackend-Bhg0bYfv.js";
import { M as MotionConfigContext, i as isHTMLElement, u as useConstant, b as PresenceContext, d as usePresence, e as useIsomorphicLayoutEffect, L as LayoutGroupContext, S as SAMPLE_PRODUCTS, m as motion } from "./index-CNKIvc1j.js";
import { U as User, F as FileText } from "./user-Bbn1d9iu.js";
import { C as CircleCheck } from "./circle-check-BwNbeR-b.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
];
const CloudUpload = createLucideIcon("cloud-upload", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup === "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup === "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
class PopChildMeasure extends reactExports.Component {
  getSnapshotBeforeUpdate(prevProps) {
    const element = this.props.childRef.current;
    if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
      const parent = element.offsetParent;
      const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
      const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
      const computedStyle = getComputedStyle(element);
      const size = this.props.sizeRef.current;
      size.height = parseFloat(computedStyle.height);
      size.width = parseFloat(computedStyle.width);
      size.top = element.offsetTop;
      size.left = element.offsetLeft;
      size.right = parentWidth - size.width - size.left;
      size.bottom = parentHeight - size.height - size.top;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
  var _a;
  const id = reactExports.useId();
  const ref = reactExports.useRef(null);
  const size = reactExports.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  });
  const { nonce } = reactExports.useContext(MotionConfigContext);
  const childRef = ((_a = children.props) == null ? void 0 : _a.ref) ?? (children == null ? void 0 : children.ref);
  const composedRef = useComposedRefs(ref, childRef);
  reactExports.useInsertionEffect(() => {
    const { width, height, top, left, right, bottom } = size.current;
    if (isPresent || pop === false || !ref.current || !width || !height)
      return;
    const x = anchorX === "left" ? `left: ${left}` : `right: ${right}`;
    const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
    ref.current.dataset.motionPopId = id;
    const style = document.createElement("style");
    if (nonce)
      style.nonce = nonce;
    const parent = root ?? document.head;
    parent.appendChild(style);
    if (style.sheet) {
      style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
    }
    return () => {
      var _a2;
      (_a2 = ref.current) == null ? void 0 : _a2.removeAttribute("data-motion-pop-id");
      if (parent.contains(style)) {
        parent.removeChild(style);
      }
    };
  }, [isPresent]);
  return jsxRuntimeExports.jsx(PopChildMeasure, { isPresent, childRef: ref, sizeRef: size, pop, children: pop === false ? children : reactExports.cloneElement(children, { ref: composedRef }) });
}
const PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
  const presenceChildren = useConstant(newChildrenMap);
  const id = reactExports.useId();
  let isReusedContext = true;
  let context = reactExports.useMemo(() => {
    isReusedContext = false;
    return {
      id,
      initial,
      isPresent,
      custom,
      onExitComplete: (childId) => {
        presenceChildren.set(childId, true);
        for (const isComplete of presenceChildren.values()) {
          if (!isComplete)
            return;
        }
        onExitComplete && onExitComplete();
      },
      register: (childId) => {
        presenceChildren.set(childId, false);
        return () => presenceChildren.delete(childId);
      }
    };
  }, [isPresent, presenceChildren, onExitComplete]);
  if (presenceAffectsLayout && isReusedContext) {
    context = { ...context };
  }
  reactExports.useMemo(() => {
    presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
  }, [isPresent]);
  reactExports.useEffect(() => {
    !isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
  }, [isPresent]);
  children = jsxRuntimeExports.jsx(PopChild, { pop: mode === "popLayout", isPresent, anchorX, anchorY, root, children });
  return jsxRuntimeExports.jsx(PresenceContext.Provider, { value: context, children });
};
function newChildrenMap() {
  return /* @__PURE__ */ new Map();
}
const getChildKey = (child) => child.key || "";
function onlyElements(children) {
  const filtered = [];
  reactExports.Children.forEach(children, (child) => {
    if (reactExports.isValidElement(child))
      filtered.push(child);
  });
  return filtered;
}
const AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
  const [isParentPresent, safeToRemove] = usePresence(propagate);
  const presentChildren = reactExports.useMemo(() => onlyElements(children), [children]);
  const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
  const isInitialRender = reactExports.useRef(true);
  const pendingPresentChildren = reactExports.useRef(presentChildren);
  const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
  const exitingComponents = reactExports.useRef(/* @__PURE__ */ new Set());
  const [diffedChildren, setDiffedChildren] = reactExports.useState(presentChildren);
  const [renderedChildren, setRenderedChildren] = reactExports.useState(presentChildren);
  useIsomorphicLayoutEffect(() => {
    isInitialRender.current = false;
    pendingPresentChildren.current = presentChildren;
    for (let i = 0; i < renderedChildren.length; i++) {
      const key = getChildKey(renderedChildren[i]);
      if (!presentKeys.includes(key)) {
        if (exitComplete.get(key) !== true) {
          exitComplete.set(key, false);
        }
      } else {
        exitComplete.delete(key);
        exitingComponents.current.delete(key);
      }
    }
  }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
  const exitingChildren = [];
  if (presentChildren !== diffedChildren) {
    let nextChildren = [...presentChildren];
    for (let i = 0; i < renderedChildren.length; i++) {
      const child = renderedChildren[i];
      const key = getChildKey(child);
      if (!presentKeys.includes(key)) {
        nextChildren.splice(i, 0, child);
        exitingChildren.push(child);
      }
    }
    if (mode === "wait" && exitingChildren.length) {
      nextChildren = exitingChildren;
    }
    setRenderedChildren(onlyElements(nextChildren));
    setDiffedChildren(presentChildren);
    return null;
  }
  const { forceRender } = reactExports.useContext(LayoutGroupContext);
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: renderedChildren.map((child) => {
    const key = getChildKey(child);
    const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
    const onExit = () => {
      if (exitingComponents.current.has(key)) {
        return;
      }
      if (exitComplete.has(key)) {
        exitingComponents.current.add(key);
        exitComplete.set(key, true);
      } else {
        return;
      }
      let isEveryExitComplete = true;
      exitComplete.forEach((isExitComplete) => {
        if (!isExitComplete)
          isEveryExitComplete = false;
      });
      if (isEveryExitComplete) {
        forceRender == null ? void 0 : forceRender();
        setRenderedChildren(pendingPresentChildren.current);
        propagate && (safeToRemove == null ? void 0 : safeToRemove());
        onExitComplete && onExitComplete();
      }
    };
    return jsxRuntimeExports.jsx(PresenceChild, { isPresent, initial: !isInitialRender.current || initial ? void 0 : false, custom, presenceAffectsLayout, mode, root, onExitComplete: isPresent ? void 0 : onExit, anchorX, anchorY, children: child }, key);
  }) });
};
const TOTAL_STEPS = 4;
const STEP_LABELS = ["Your Details", "Choose Paper", "Upload & Qty", "Summary"];
function StepIndicator({ currentStep }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-0 mb-10", children: STEP_LABELS.map((label, i) => {
    const step = i + 1;
    const isCompleted = step < currentStep;
    const isActive = step === currentStep;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `h-9 w-9 rounded-full flex items-center justify-center text-sm font-display font-bold transition-smooth ${isCompleted ? "bg-primary text-primary-foreground" : isActive ? "bg-accent text-accent-foreground shadow-premium ring-4 ring-accent/20" : "bg-muted text-muted-foreground"}`,
            "aria-current": isActive ? "step" : void 0,
            children: isCompleted ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }) : step
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-xs font-semibold whitespace-nowrap hidden sm:block ${isActive ? "text-accent" : isCompleted ? "text-primary" : "text-muted-foreground"}`,
            children: label
          }
        )
      ] }),
      i < STEP_LABELS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `h-0.5 w-10 sm:w-14 mx-1 sm:mx-2 mb-5 transition-smooth ${isCompleted ? "bg-primary" : "bg-border"}`
        }
      )
    ] }, label);
  }) });
}
function StepDetails({
  data,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-1", children: "Your Details" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Tell us where to deliver your prints." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          htmlFor: "input-name",
          className: "text-sm font-semibold text-foreground flex items-center gap-1.5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3.5 w-3.5 text-accent" }),
            "Full Name"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "input-name",
          type: "text",
          value: data.name,
          placeholder: "Rahul Sharma",
          onChange: (e) => onChange({ ...data, name: e.target.value }),
          className: "w-full h-11 px-4 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
          "data-ocid": "form-input-name",
          required: true
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          htmlFor: "input-phone",
          className: "text-sm font-semibold text-foreground flex items-center gap-1.5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3.5 w-3.5 text-accent" }),
            "Phone Number"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "input-phone",
          type: "tel",
          value: data.phone,
          placeholder: "+91 98765 43210",
          onChange: (e) => onChange({ ...data, phone: e.target.value }),
          className: "w-full h-11 px-4 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
          "data-ocid": "form-input-phone",
          required: true
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          htmlFor: "input-address",
          className: "text-sm font-semibold text-foreground flex items-center gap-1.5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-3.5 w-3.5 text-accent" }),
            "Delivery Address"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "input-address",
          type: "text",
          value: data.address,
          placeholder: "12 MG Road, Bengaluru, Karnataka 560001",
          onChange: (e) => onChange({ ...data, address: e.target.value }),
          className: "w-full h-11 px-4 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
          "data-ocid": "form-input-address",
          required: true
        }
      )
    ] })
  ] });
}
const CATEGORY_EMOJI = {
  standard: "📄",
  premium: "✨",
  photo: "🖼️",
  specialty: "🎨",
  eco: "🌿"
};
function PaperCard({
  product,
  selected,
  onSelect
}) {
  const catKey = product.category.toString().toLowerCase();
  const emoji = CATEGORY_EMOJI[catKey] ?? "📄";
  const gsm = product.weight;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: onSelect,
      "aria-pressed": selected,
      "data-ocid": `paper-card-${catKey}`,
      className: `relative w-full text-left rounded-2xl p-4 border-2 transition-smooth cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${selected ? "border-accent bg-accent/5 shadow-premium" : "border-border bg-card hover:border-primary/40 hover:shadow-subtle"}`,
      children: [
        selected && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-2.5 right-2.5 h-6 w-6 rounded-full bg-accent flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-accent-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl mb-2", children: emoji }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap mb-0.5 pr-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-foreground", children: product.name }),
          gsm != null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "inline-flex items-center text-xs font-bold px-1.5 py-0.5 rounded-full border leading-none",
              style: {
                background: "oklch(0.72 0.18 70 / 0.15)",
                color: "oklch(0.52 0.2 65)",
                borderColor: "oklch(0.72 0.18 70 / 0.4)"
              },
              children: [
                gsm,
                " GSM"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 mb-2 leading-relaxed", children: product.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-accent text-sm", children: [
          "₹",
          (Number(product.pricePerSheet) / 100).toFixed(0),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-normal text-muted-foreground", children: [
            " ",
            "/ sheet"
          ] })
        ] })
      ]
    }
  );
}
function StepChoosePaper({
  products,
  selectedId,
  onSelect
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-1", children: "Choose Your Paper" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Premium paper for every print need." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[380px] overflow-y-auto pr-1", children: products.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      PaperCard,
      {
        product: p,
        selected: selectedId === p.id,
        onSelect: () => onSelect(p)
      },
      p.id.toString()
    )) })
  ] });
}
function UploadZone({
  file,
  onFile,
  uploadProgress
}) {
  const inputRef = reactExports.useRef(null);
  const [dragging, setDragging] = reactExports.useState(false);
  const handleDrop = reactExports.useCallback(
    (e) => {
      e.preventDefault();
      setDragging(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped) onFile(dropped);
    },
    [onFile]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "label",
    {
      htmlFor: "file-upload",
      className: `flex flex-col items-center justify-center gap-3 w-full h-44 rounded-2xl border-2 border-dashed cursor-pointer transition-smooth ${dragging ? "border-accent bg-accent/10" : file ? "border-primary bg-primary/5" : "border-border bg-muted/30 hover:border-primary/60 hover:bg-muted/50"}`,
      onDragOver: (e) => {
        e.preventDefault();
        setDragging(true);
      },
      onDragLeave: () => setDragging(false),
      onDrop: handleDrop,
      "data-ocid": "file-upload-zone",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "file-upload",
            ref: inputRef,
            type: "file",
            accept: ".pdf,.jpg,.jpeg,.png",
            className: "sr-only",
            onChange: (e) => {
              var _a;
              const f = (_a = e.target.files) == null ? void 0 : _a[0];
              if (f) onFile(f);
            }
          }
        ),
        file ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-10 w-10 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center px-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm truncate max-w-[200px]", children: file.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              (file.size / 1024).toFixed(1),
              " KB · tap to change"
            ] })
          ] }),
          uploadProgress > 0 && uploadProgress < 100 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-[180px] bg-border rounded-full h-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "bg-accent h-1.5 rounded-full transition-smooth",
              style: { width: `${uploadProgress}%` }
            }
          ) })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CloudUpload, { className: "h-10 w-10 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center px-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: "Drop your file here" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "PDF, JPG or PNG · up to 20 MB" })
          ] })
        ] })
      ]
    }
  );
}
function QuantityStepper({
  quantity,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => onChange(Math.max(1, quantity - 1)),
        disabled: quantity <= 1,
        "aria-label": "Decrease quantity",
        "data-ocid": "qty-decrease",
        className: "h-10 w-10 rounded-xl border border-border bg-card flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-40 transition-smooth",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-4 w-4" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "font-display font-bold text-2xl text-foreground min-w-[2.5rem] text-center tabular-nums",
        "data-ocid": "qty-display",
        children: quantity
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => onChange(Math.min(500, quantity + 1)),
        "aria-label": "Increase quantity",
        "data-ocid": "qty-increase",
        className: "h-10 w-10 rounded-xl border border-border bg-card flex items-center justify-center text-foreground hover:bg-muted transition-smooth",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" })
      }
    )
  ] });
}
function StepUpload({
  file,
  onFile,
  quantity,
  onQuantity,
  uploadProgress
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-1", children: "Upload & Quantity" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Upload your file and choose how many copies." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(UploadZone, { file, onFile, uploadProgress }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "space-y-2 border-0 p-0 m-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "text-sm font-semibold text-foreground", children: "Number of Copies" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(QuantityStepper, { quantity, onChange: onQuantity })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-accent/10 border border-accent/30 rounded-2xl px-5 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-5 w-5 text-accent fill-accent flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-sm", children: "Estimated delivery: 15–30 min" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Your order will be printed and delivered lightning-fast." })
      ] })
    ] })
  ] });
}
function SummaryRow({
  label,
  value,
  accent
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-start gap-4 py-2.5 border-b border-border last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground shrink-0", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: `text-sm font-semibold text-right break-words min-w-0 ${accent ? "text-accent font-bold text-base" : "text-foreground"}`,
        children: value
      }
    )
  ] });
}
function StepSummary({
  details,
  product,
  quantity,
  file,
  submitting,
  onSubmit
}) {
  const total = product ? Number(product.pricePerSheet) * quantity : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-1", children: "Order Summary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Review your order before confirming." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-2xl border border-border px-5 py-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { label: "Name", value: details.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { label: "Phone", value: details.phone }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { label: "Deliver to", value: details.address }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { label: "Paper", value: (product == null ? void 0 : product.name) ?? "—" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { label: "File", value: (file == null ? void 0 : file.name) ?? "—" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { label: "Copies", value: `${quantity} sheets` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryRow,
        {
          label: "Total",
          value: `₹${(total / 100).toFixed(2)}`,
          accent: true
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-2xl px-5 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-5 w-5 text-accent fill-accent flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
        "Estimated delivery: ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "15–30 minutes" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "hero",
        size: "lg",
        className: "w-full",
        onClick: onSubmit,
        disabled: submitting,
        loading: submitting,
        "data-ocid": "order-confirm-btn",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4" }),
          "Confirm Order"
        ]
      }
    )
  ] });
}
function LoginPrompt({
  onLogin,
  loading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[60vh] flex items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      className: "text-center max-w-sm",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-8 w-8 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Sign in to continue" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6 leading-relaxed", children: "You need to be signed in to place an order. It only takes a second." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "cta",
            size: "lg",
            className: "w-full",
            onClick: onLogin,
            loading,
            "data-ocid": "login-prompt-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4" }),
              "Sign In with Internet Identity"
            ]
          }
        )
      ]
    }
  ) });
}
function OrderForm() {
  const navigate = useNavigate();
  const { isAuthenticated, isLoggingIn, login } = useAuth();
  const { data: backendProducts, isLoading: productsLoading } = useListProducts();
  const placeOrder = usePlaceOrder();
  const [step, setStep] = reactExports.useState(1);
  const [details, setDetails] = reactExports.useState({
    name: "",
    phone: "",
    address: ""
  });
  const [selectedProduct, setSelectedProduct] = reactExports.useState(null);
  const [file, setFile] = reactExports.useState(null);
  const [quantity, setQuantity] = reactExports.useState(1);
  const [uploadProgress, setUploadProgress] = reactExports.useState(0);
  const [error, setError] = reactExports.useState(null);
  const [submitting, setSubmitting] = reactExports.useState(false);
  const allProducts = backendProducts && backendProducts.length > 0 ? backendProducts : SAMPLE_PRODUCTS.map((p, i) => ({ ...p, id: BigInt(i + 1) }));
  const canAdvance = () => {
    if (step === 1)
      return !!(details.name.trim() && details.phone.trim() && details.address.trim());
    if (step === 2) return selectedProduct !== null;
    if (step === 3) return file !== null;
    return true;
  };
  const handleNext = () => {
    setError(null);
    if (!canAdvance()) {
      if (step === 1) setError("Please fill in all required fields.");
      else if (step === 2) setError("Please select a paper type.");
      else if (step === 3) setError("Please upload your print file.");
      return;
    }
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };
  const handleBack = () => {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  };
  const handleSubmit = async () => {
    if (!selectedProduct || !file) return;
    setError(null);
    setSubmitting(true);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
        setUploadProgress(pct);
      });
      const printFileRef = blob.getDirectURL();
      const result = await placeOrder.mutateAsync({
        customerName: details.name.trim(),
        phone: details.phone.trim(),
        deliveryAddress: details.address.trim(),
        productId: selectedProduct.id,
        quantity: BigInt(quantity),
        printFileRef
      });
      navigate({
        to: "/orders/$id",
        params: { id: result.id.toString() }
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(LoginPrompt, { onLogin: login, loading: isLoggingIn });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "min-h-[calc(100vh-4rem)] bg-background py-10 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35 },
        className: "text-center mb-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-accent/10 text-accent text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-widest", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3 w-3 fill-accent" }),
            "Delivered in minutes"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground tracking-tight", children: "Place Your Order" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2", children: "Premium prints. Lightning speed. Right to your door." })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { currentStep: step }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-3xl border border-border shadow-premium p-6 sm:p-8", children: [
      productsLoading && step === 2 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-48", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, {}) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 28 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -28 },
          transition: { duration: 0.22, ease: [0.4, 0, 0.2, 1] },
          children: [
            step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(StepDetails, { data: details, onChange: setDetails }),
            step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              StepChoosePaper,
              {
                products: allProducts,
                selectedId: (selectedProduct == null ? void 0 : selectedProduct.id) ?? null,
                onSelect: setSelectedProduct
              }
            ),
            step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              StepUpload,
              {
                file,
                onFile: setFile,
                quantity,
                onQuantity: setQuantity,
                uploadProgress
              }
            ),
            step === 4 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              StepSummary,
              {
                details,
                product: selectedProduct,
                quantity,
                file,
                submitting,
                onSubmit: handleSubmit
              }
            )
          ]
        },
        step
      ) }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 6 },
          animate: { opacity: 1, y: 0 },
          className: "mt-4 flex items-start gap-3 bg-destructive/10 border border-destructive/30 text-destructive rounded-xl px-4 py-3 text-sm",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 flex-shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: error })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `mt-8 flex gap-3 ${step === 1 ? "justify-end" : "justify-between"}`,
          children: [
            step > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "md",
                onClick: handleBack,
                disabled: submitting,
                "data-ocid": "form-back-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" }),
                  "Back"
                ]
              }
            ),
            step < TOTAL_STEPS && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "cta",
                size: "md",
                onClick: handleNext,
                "data-ocid": "form-next-btn",
                children: [
                  "Continue",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
                ]
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground mt-5", children: [
      "Step ",
      step,
      " of ",
      TOTAL_STEPS
    ] })
  ] }) });
}
export {
  OrderForm as default
};
