/* Pixelkade engine 3.77 — engine pack for the Pixelkade Launcher */
var PixelkadeEngine=(()=>{var Ve=Object.create;var B=Object.defineProperty;var ze=Object.getOwnPropertyDescriptor;var Be=Object.getOwnPropertyNames;var Xe=Object.getPrototypeOf,Ge=Object.prototype.hasOwnProperty;var ce=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Ye=(e,t)=>{for(var i in t)B(e,i,{get:t[i],enumerable:!0})},de=(e,t,i,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Be(t))!Ge.call(e,s)&&s!==i&&B(e,s,{get:()=>t[s],enumerable:!(r=ze(t,s))||r.enumerable});return e};var Ue=(e,t,i)=>(i=e!=null?Ve(Xe(e)):{},de(t||!e||!e.__esModule?B(i,"default",{value:e,enumerable:!0}):i,e)),Ke=e=>de(B({},"__esModule",{value:!0}),e);var Re=ce(v=>{"use strict";var z=Symbol.for("react.element"),at=Symbol.for("react.portal"),it=Symbol.for("react.fragment"),nt=Symbol.for("react.strict_mode"),ot=Symbol.for("react.profiler"),st=Symbol.for("react.provider"),lt=Symbol.for("react.context"),ct=Symbol.for("react.forward_ref"),dt=Symbol.for("react.suspense"),ft=Symbol.for("react.memo"),ut=Symbol.for("react.lazy"),be=Symbol.iterator;function ht(e){return e===null||typeof e!="object"?null:(e=be&&e[be]||e["@@iterator"],typeof e=="function"?e:null)}var Ee={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Me=Object.assign,_e={};function F(e,t,i){this.props=e,this.context=t,this.refs=_e,this.updater=i||Ee}F.prototype.isReactComponent={};F.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};F.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Oe(){}Oe.prototype=F.prototype;function ee(e,t,i){this.props=e,this.context=t,this.refs=_e,this.updater=i||Ee}var te=ee.prototype=new Oe;te.constructor=ee;Me(te,F.prototype);te.isPureReactComponent=!0;var ke=Array.isArray,Ae=Object.prototype.hasOwnProperty,re={current:null},Te={key:!0,ref:!0,__self:!0,__source:!0};function Ce(e,t,i){var r,s={},n=null,d=null;if(t!=null)for(r in t.ref!==void 0&&(d=t.ref),t.key!==void 0&&(n=""+t.key),t)Ae.call(t,r)&&!Te.hasOwnProperty(r)&&(s[r]=t[r]);var l=arguments.length-2;if(l===1)s.children=i;else if(1<l){for(var u=Array(l),m=0;m<l;m++)u[m]=arguments[m+2];s.children=u}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)s[r]===void 0&&(s[r]=l[r]);return{$$typeof:z,type:e,key:n,ref:d,props:s,_owner:re.current}}function pt(e,t){return{$$typeof:z,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function ae(e){return typeof e=="object"&&e!==null&&e.$$typeof===z}function mt(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(i){return t[i]})}var Se=/\/+/g;function Z(e,t){return typeof e=="object"&&e!==null&&e.key!=null?mt(""+e.key):t.toString(36)}function Y(e,t,i,r,s){var n=typeof e;(n==="undefined"||n==="boolean")&&(e=null);var d=!1;if(e===null)d=!0;else switch(n){case"string":case"number":d=!0;break;case"object":switch(e.$$typeof){case z:case at:d=!0}}if(d)return d=e,s=s(d),e=r===""?"."+Z(d,0):r,ke(s)?(i="",e!=null&&(i=e.replace(Se,"$&/")+"/"),Y(s,t,i,"",function(m){return m})):s!=null&&(ae(s)&&(s=pt(s,i+(!s.key||d&&d.key===s.key?"":(""+s.key).replace(Se,"$&/")+"/")+e)),t.push(s)),1;if(d=0,r=r===""?".":r+":",ke(e))for(var l=0;l<e.length;l++){n=e[l];var u=r+Z(n,l);d+=Y(n,t,i,u,s)}else if(u=ht(e),typeof u=="function")for(e=u.call(e),l=0;!(n=e.next()).done;)n=n.value,u=r+Z(n,l++),d+=Y(n,t,i,u,s);else if(n==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return d}function G(e,t,i){if(e==null)return e;var r=[],s=0;return Y(e,r,"","",function(n){return t.call(i,n,s++)}),r}function gt(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i)},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var R={current:null},U={transition:null},vt={ReactCurrentDispatcher:R,ReactCurrentBatchConfig:U,ReactCurrentOwner:re};function Pe(){throw Error("act(...) is not supported in production builds of React.")}v.Children={map:G,forEach:function(e,t,i){G(e,function(){t.apply(this,arguments)},i)},count:function(e){var t=0;return G(e,function(){t++}),t},toArray:function(e){return G(e,function(t){return t})||[]},only:function(e){if(!ae(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};v.Component=F;v.Fragment=it;v.Profiler=ot;v.PureComponent=ee;v.StrictMode=nt;v.Suspense=dt;v.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vt;v.act=Pe;v.cloneElement=function(e,t,i){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Me({},e.props),s=e.key,n=e.ref,d=e._owner;if(t!=null){if(t.ref!==void 0&&(n=t.ref,d=re.current),t.key!==void 0&&(s=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(u in t)Ae.call(t,u)&&!Te.hasOwnProperty(u)&&(r[u]=t[u]===void 0&&l!==void 0?l[u]:t[u])}var u=arguments.length-2;if(u===1)r.children=i;else if(1<u){l=Array(u);for(var m=0;m<u;m++)l[m]=arguments[m+2];r.children=l}return{$$typeof:z,type:e.type,key:s,ref:n,props:r,_owner:d}};v.createContext=function(e){return e={$$typeof:lt,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:st,_context:e},e.Consumer=e};v.createElement=Ce;v.createFactory=function(e){var t=Ce.bind(null,e);return t.type=e,t};v.createRef=function(){return{current:null}};v.forwardRef=function(e){return{$$typeof:ct,render:e}};v.isValidElement=ae;v.lazy=function(e){return{$$typeof:ut,_payload:{_status:-1,_result:e},_init:gt}};v.memo=function(e,t){return{$$typeof:ft,type:e,compare:t===void 0?null:t}};v.startTransition=function(e){var t=U.transition;U.transition={};try{e()}finally{U.transition=t}};v.unstable_act=Pe;v.useCallback=function(e,t){return R.current.useCallback(e,t)};v.useContext=function(e){return R.current.useContext(e)};v.useDebugValue=function(){};v.useDeferredValue=function(e){return R.current.useDeferredValue(e)};v.useEffect=function(e,t){return R.current.useEffect(e,t)};v.useId=function(){return R.current.useId()};v.useImperativeHandle=function(e,t,i){return R.current.useImperativeHandle(e,t,i)};v.useInsertionEffect=function(e,t){return R.current.useInsertionEffect(e,t)};v.useLayoutEffect=function(e,t){return R.current.useLayoutEffect(e,t)};v.useMemo=function(e,t){return R.current.useMemo(e,t)};v.useReducer=function(e,t,i){return R.current.useReducer(e,t,i)};v.useRef=function(e){return R.current.useRef(e)};v.useState=function(e){return R.current.useState(e)};v.useSyncExternalStore=function(e,t,i){return R.current.useSyncExternalStore(e,t,i)};v.useTransition=function(){return R.current.useTransition()};v.version="18.3.1"});var De=ce((Xt,Ie)=>{"use strict";Ie.exports=Re()});var Tt={};Ye(Tt,{PROJECT_FORMAT_VERSION:()=>ie,buildGameHTML:()=>V,engineCheck:()=>oe,hostApi:()=>At,optionValues:()=>ne,parseOptions:()=>K,projectFileToHTML:()=>He,readProjectFile:()=>se,version:()=>Ot});var X="3.77",J="legacy";function fe(e){let t=/^v?(\d+)\.(\d+)/.exec(String(e||"").trim());return t?[parseInt(t[1],10),parseInt(t[2],10)]:null}function ue(e,t){let i=fe(e),r=fe(t);return!i||!r?!1:i[0]!==r[0]?i[0]>r[0]:i[1]>=r[1]}var he=String.raw`
(function () {
  "use strict";

  // Is the world a loop (screen.setWorldWrap)? Then x distances go the short way round.
  function dxBetween(fromX, toX) {
    var s = window.screen;
    return (s && typeof s.wrapDX === "function") ? s.wrapDX(fromX, toX) : toX - fromX;
  }

  // Move value towards target by at most step (never past it).
  function approach(value, target, step) {
    if (value < target) return Math.min(value + step, target);
    if (value > target) return Math.max(value - step, target);
    return value;
  }

  function limit(value, max) {
    if (max === undefined || max === null) return value;
    return Math.max(-max, Math.min(max, value));
  }

  // Make a body. Every option is optional; anything else you pass is kept too
  // (a name, a sprite, a state ...), so a body can be your game object itself.
  function body(opts) {
    var b = {
      x: 0, y: 0,            // position (top-left), pixels
      vx: 0, vy: 0,          // velocity: pixels moved each step
      ax: 0, ay: 0,          // acceleration: added to the velocity each step (your "push")
      gravity: 0,            // added to vy each step (positive = down)
      dragX: 0, dragY: 0,    // slow-down each step while there is no push on that axis
      maxSpeedX: null, maxSpeedY: null, // speed limits (null = none)
      bounce: 0,             // at a bound: 0 = stop dead, 1 = full bounce, 0.5 = half
      bounds: null,          // { left, right, top, bottom } the body's x/y must stay inside
      wrap: true,            // follow screen.setWorldWrap when the world is a loop
      blocked: { left: false, right: false, up: false, down: false } // set by step()
    };
    for (var k in opts) b[k] = opts[k];
    return b;
  }

  // One step of movement. Call it once per game tick for each body.
  function step(b) {
    // 1. speed up: the push plus gravity
    b.vx += b.ax;
    b.vy += b.ay + b.gravity;

    // 2. slow down: drag works only while nothing pushes on that axis
    if (b.ax === 0 && b.dragX) b.vx = approach(b.vx, 0, b.dragX);
    if (b.ay === 0 && b.dragY && !b.gravity) b.vy = approach(b.vy, 0, b.dragY);

    // 3. speed limits
    b.vx = limit(b.vx, b.maxSpeedX);
    b.vy = limit(b.vy, b.maxSpeedY);

    // 4. move
    b.x += b.vx;
    b.y += b.vy;

    // 5. stay inside the bounds, bouncing (or stopping) at the edges
    b.blocked = { left: false, right: false, up: false, down: false };
    var bd = b.bounds;
    if (bd) {
      if (bd.left !== undefined && b.x < bd.left) { b.x = bd.left; b.vx = Math.abs(b.vx) * b.bounce; b.blocked.left = true; }
      if (bd.right !== undefined && b.x > bd.right) { b.x = bd.right; b.vx = -Math.abs(b.vx) * b.bounce; b.blocked.right = true; }
      if (bd.top !== undefined && b.y < bd.top) { b.y = bd.top; b.vy = Math.abs(b.vy) * b.bounce; b.blocked.up = true; }
      if (bd.bottom !== undefined && b.y > bd.bottom) { b.y = bd.bottom; b.vy = -Math.abs(b.vy) * b.bounce; b.blocked.down = true; }
    }

    // 6. a looping world: keep x on the loop
    var s = window.screen;
    if (b.wrap && s && typeof s.wrapX === "function") b.x = s.wrapX(b.x);
    return b;
  }

  // Push a body towards a point: sets ax/ay to accel in the direction of (x, y).
  function toward(b, x, y, accel) {
    var dx = dxBetween(b.x, x), dy = y - b.y;
    var d = Math.sqrt(dx * dx + dy * dy);
    if (d === 0) { b.ax = 0; b.ay = 0; return b; }
    b.ax = dx / d * accel;
    b.ay = dy / d * accel;
    return b;
  }

  // Send a body straight at a point at a fixed speed (a bullet, a bomb).
  function aim(b, x, y, speed) {
    var dx = dxBetween(b.x, x), dy = y - b.y;
    var d = Math.sqrt(dx * dx + dy * dy) || 1;
    b.vx = dx / d * speed;
    b.vy = dy / d * speed;
    return b;
  }

  // Distance between two bodies (or any {x, y}), the short way round a looping world.
  function distance(a, b) {
    var dx = dxBetween(a.x, b.x), dy = b.y - a.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  window.physics = {
    version: "1.0",
    body: body, step: step,
    approach: approach, toward: toward, aim: aim, distance: distance
  };
})();
`;var pe=String.raw`
(function () {
  "use strict";
  var MAX = 4000;      // never more than this many at once (the oldest go first)
  var list = [];
  var ticks = 0;       // counts particles.step() calls: the clock for colour cycles

  // A number from a value or a [low, high] range.
  function pick(v, fallback) {
    if (v === undefined || v === null) return fallback;
    if (Array.isArray(v)) return v[0] + Math.random() * (v[1] - v[0]);
    return v;
  }

  // One colour from a colour or a list of colours.
  function pickColour(c) {
    if (Array.isArray(c)) return c[Math.floor(Math.random() * c.length)];
    return c || "#ffffff";
  }

  function add(p) {
    while (list.length >= MAX) list.shift();
    list.push(p);
  }

  // A burst of particles from (x, y). Every option is optional:
  //   count 12 · speed 2 (or [min, max]) · angle 0 and spread 360 (degrees; 0 = right, -90 = up)
  //   ring false (true = evenly spaced round a circle, like an arcade spark ring)
  //   box {w, h} (start anywhere inside this box instead of one point)
  //   gravity 0 · drag 0 (fraction of speed lost each tick) · life 30 ticks (or [min, max])
  //   colour "#fff" (or a list) · size 2 (or [min, max]) · shape "square" | "circle" | "triangle" | a sprite name
  //   spin 0 (degrees per tick, or [min, max]) · fade true · shrink false
  //   glow false (true = a soft halo of the same colour round each spark, or a colour)
  //   h (a height for square particles; default = size, so h 1 with size 2 is a 2 x 1 speck)
  //   cycle { colours: [...], every: 4 } — the colour changes every few ticks, the same
  //     for every particle using it (two colours = flicker; many = a colour wheel)
  //   trail { every: 2, life: 40, colour, cycle, size, h } — drops a still dot behind
  //     it every few ticks (the dots use their own colour or cycle)
  function burst(x, y, opts) {
    var o = opts || {};
    var count = o.count === undefined ? 12 : o.count;
    var spread = o.spread === undefined ? 360 : o.spread;
    var angle = o.angle || 0;
    for (var i = 0; i < count; i++) {
      var a = o.ring ? angle + (360 / count) * i : angle - spread / 2 + Math.random() * spread;
      var speed = pick(o.speed, 2);
      var life = Math.round(pick(o.life, 30));
      var rad = a * Math.PI / 180;
      add({
        x: x + (o.box ? Math.random() * o.box.w : 0),
        y: y + (o.box ? Math.random() * o.box.h : 0),
        vx: Math.cos(rad) * speed, vy: Math.sin(rad) * speed,
        gravity: o.gravity || 0, drag: o.drag || 0,
        life: life, maxLife: life,
        colour: pickColour(o.colour), size: pick(o.size, 2), shape: o.shape || "square",
        angle: Math.random() * 360, spin: pick(o.spin, 0),
        fade: o.fade !== false, shrink: !!o.shrink, text: null,
        glow: o.glow || false, h: o.h, cycle: o.cycle || null, trail: o.trail || null
      });
    }
  }

  // A trail dot: stays where it was dropped and lasts trail.life ticks.
  function dropTrail(p) {
    var t = p.trail;
    var life = Math.round(pick(t.life, 40));
    add({
      x: p.x, y: p.y, vx: 0, vy: 0, gravity: 0, drag: 0, life: life, maxLife: life,
      colour: pickColour(t.colour), size: pick(t.size, p.size), shape: "square",
      angle: 0, spin: 0, fade: !!t.fade, shrink: false, text: null, glow: false,
      h: t.h === undefined ? p.h : t.h, cycle: t.cycle || null, trail: null
    });
  }

  // The colour to draw a particle in now: its cycle's current colour, or its own.
  function colourNow(p) {
    if (!p.cycle) return p.colour;
    var c = p.cycle.colours;
    return c[Math.floor(ticks / (p.cycle.every || 4)) % c.length];
  }

  // A ring that grows out from (x, y) and fades: the flash at the heart of a blast.
  //   radius [2, 24] (start and end, pixels) · colour "#fff" · life 12 ticks · glow false
  function flash(x, y, opts) {
    var o = opts || {};
    var life = o.life || 12;
    var r = o.radius || [2, 24];
    add({
      x: x, y: y, vx: 0, vy: 0, gravity: 0, drag: 0, life: life, maxLife: life,
      colour: o.colour || "#ffffff", size: r[0], endSize: r[1], shape: "ring",
      angle: 0, spin: 0, fade: true, shrink: false, text: null, glow: o.glow || false
    });
  }

  // Words that float up and fade, e.g. a score: particles.text(x, y, "+150").
  //   colour "#fff" · size 8 · life 40 ticks · rise 0.5 (pixels per tick)
  //   pop false (true = starts twice the size and settles in the first few ticks)
  //   outline null (a colour: a 1-pixel edge round the letters, e.g. "#000")
  function text(x, y, words, opts) {
    var o = opts || {};
    var life = o.life || 40;
    add({
      x: x, y: y, vx: 0, vy: -(o.rise === undefined ? 0.5 : o.rise), gravity: 0, drag: 0,
      life: life, maxLife: life, colour: o.colour || "#ffffff", size: o.size || 8,
      shape: "text", angle: 0, spin: 0, fade: true, shrink: false, text: String(words),
      pop: !!o.pop, outline: o.outline || null, glow: false
    });
  }

  // One tick: every particle moves, slows, falls, spins and ages.
  function step() {
    ticks++;
    for (var i = list.length - 1; i >= 0; i--) {
      var p = list[i];
      if (p.trail && (p.maxLife - p.life) % (p.trail.every || 2) === 0) dropTrail(p);
      p.vy += p.gravity;
      p.vx *= 1 - p.drag;
      p.vy *= 1 - p.drag;
      p.x += p.vx;
      p.y += p.vy;
      p.angle += p.spin;
      p.life--;
      if (p.life <= 0) list.splice(i, 1);
    }
  }

  // Draw every particle. Call it inside draw(); it uses the current camera.
  function draw() {
    var s = window.screen;
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      var left = p.life / p.maxLife;           // 1 when new, 0 when gone
      var size = p.shrink ? p.size * left : p.size;
      if (p.glow) drawGlow(s, p, size, left);
      if (p.fade) s.setAlpha(left);
      var colour = colourNow(p);
      var h = p.h === undefined || p.h === null ? size : p.h;
      if (p.shape === "text") drawWords(s, p);
      else if (p.shape === "ring") s.drawCircle(p.x, p.y, p.size + (p.endSize - p.size) * (1 - left), colour);
      else if (p.shape === "circle") s.fillCircle(p.x, p.y, size / 2, colour);
      else if (p.shape === "square" && !p.spin) s.fillRect(p.x - size / 2, p.y - h / 2, size, h, colour);
      else if (p.shape === "square" || p.shape === "triangle") drawTurned(s, p, size);
      else s.drawSprite(p.shape, p.x - size / 2, p.y - size / 2);
    }
    s.resetAlpha();
  }

  // A soft halo behind a spark or ring: the same shape, bigger and see-through.
  function drawGlow(s, p, size, left) {
    var colour = p.glow === true ? p.colour : p.glow;
    s.setAlpha(0.3 * left);
    if (p.shape === "ring") {
      var r = p.size + (p.endSize - p.size) * (1 - left);
      s.fillCircle(p.x, p.y, r + 2, colour);
    } else {
      s.fillCircle(p.x, p.y, size * 1.5, colour);
    }
  }

  // Floating words: grown at first if they pop, with a dark edge if outlined.
  function drawWords(s, p) {
    var age = p.maxLife - p.life;
    var scale = p.pop && age < 8 ? 2 - age / 8 : 1;
    s.pushTransform(p.x, p.y, 0, scale, scale);
    if (p.outline) {
      s.drawText(p.text, -1, 0, p.size, p.outline);
      s.drawText(p.text, 1, 0, p.size, p.outline);
      s.drawText(p.text, 0, -1, p.size, p.outline);
      s.drawText(p.text, 0, 1, p.size, p.outline);
    }
    s.drawText(p.text, 0, 0, p.size, p.colour);
    s.popTransform();
  }

  // A spinning square or triangle: turn the drawing round the particle's centre.
  function drawTurned(s, p, size) {
    s.pushTransform(p.x, p.y, p.angle, 1);
    if (p.shape === "triangle") s.fillPoly([0, -size, size, size, -size, size], p.colour);
    else s.fillRect(-size / 2, -size / 2, size, size, p.colour);
    s.popTransform();
  }

  window.particles = {
    version: "1.2",
    burst: burst, flash: flash, text: text, step: step, draw: draw,
    clear: function () { list = []; },
    count: function () { return list.length; }
  };
})();
`;var Je="https://cdn.jsdelivr.net/pyodide/v314.0.3/full/",$e=["import sys","","_pxk_ns = None","","def _pxk_clean_tb(exc):","    frames = []","    tb = exc.__traceback__","    while tb is not None:","        f = tb.tb_frame","        name = f.f_code.co_filename","        # student tabs were compiled with their tab name as the filename;","        # helper code is '<...>' and pyodide/stdlib live under '/lib/...'","        if not name.startswith('<') and not name.startswith('/'):","            frames.append((name, tb.tb_lineno, f.f_code.co_name))","        tb = tb.tb_next","    head = type(exc).__name__","    msg = str(exc)","    if msg:","        head = head + ': ' + msg","    out = [head]","    for (fn, ln, co) in frames:","        where = fn + ', line ' + str(ln)","        if co and co != '<module>':","            where = where + ', in ' + co","        out.append('  ' + where)","    return '\\n'.join(out)","","def _pxk_syntax_msg(e, default_name):","    fn = getattr(e, 'filename', None) or default_name","    ln = getattr(e, 'lineno', None)","    m = getattr(e, 'msg', None) or str(e)","    loc = fn","    if ln:","        loc = loc + ', line ' + str(ln)","    return 'SyntaxError: ' + str(m) + '\\n  ' + loc","","def _pxk_run(tabs, env, warn):","    # tabs: [[name, src], ...] \xB7 env: [[name, jsvalue], ...] \xB7 warn: JS fn","    # P4 pre-run syntax gate: PASS 1 compiles every tab; on ANY","    # SyntaxError we return immediately, having exec'd NOTHING \u2014 a","    # syntax error in tab 3 can never let tab 1's top-level code run","    # first. Only if every tab compiles clean does PASS 2 exec them,","    # in order (unchanged rebind-warning logic).","    global _pxk_ns","    compiled = []","    for pair in tabs:","        name = pair[0]","        src = pair[1]","        try:","            code = compile(src, name, 'exec')","        except SyntaxError as e:","            return _pxk_syntax_msg(e, name)","        compiled.append((name, code))","    ns = {'__name__': '__main__'}","    for pair in env:","        ns[pair[0]] = pair[1]","    owner = {}","    for (name, code) in compiled:","        before = {}","        for k in ns:","            before[k] = id(ns[k])","        try:","            exec(code, ns)","        except BaseException as e:","            return _pxk_clean_tb(e)","        for k in list(ns.keys()):","            if k.startswith('_') or k == '__name__':","                continue","            changed = (k not in before) or (before[k] != id(ns[k]))","            if changed:","                prev = owner.get(k)","                if prev is not None and prev != name and warn is not None:",`                    warn(name + " redefines '" + k + "' \u2014 it replaces the one from " + prev + ' (last tab wins)')`,"                owner[k] = name","    _pxk_ns = ns","    return None","","def _pxk_has(fn_name):","    return _pxk_ns is not None and callable(_pxk_ns.get(fn_name))","","def _pxk_caller(fn_name):","    fn = _pxk_ns.get(fn_name)","    if not callable(fn):","        return None","    def _call():","        try:","            fn()","            return None","        except BaseException as e:","            return _pxk_clean_tb(e)","    return _call"].join(`
`);function $(e){return e.replace(/_([a-z])/g,function(t,i){return i.toUpperCase()})}function W(e,t){var i={};return new Proxy(e,{get:function(r,s){if(typeof s!="string")return r[s];t.n++;var n=s in r?s:$(s),d=r[n];return typeof d=="function"?(i[n]||(i[n]=function(){return t.n++,d.apply(r,arguments)}),i[n]):d},set:function(r,s,n){return r[s]=n,!0},has:function(r,s){return typeof s!="string"?s in r:s in r||$(s)in r}})}function Q(e){return new Proxy(e,{get:function(t,i){if(typeof i!="string")return t[i];var r=t[i];return r==null||typeof r=="boolean"?!!r:r},has:function(){return!0}})}function me(){for(var e={O:"#1a1030",C:"#d9823f",L:"#f0a868",D:"#9a5226",V:"#0c2f3a",T:"#2ef2d0",S:"#2ef2d0",M:"#d6338f"},t=[".......OO..OO.......",".......OCOOCO.......",".......OCCCCO.......","........OCCO........","....OOOOOCCOOOOO....","...OMMMMMMMMMMMMO...","..OMMOOOOOOOOOOMMO..","..OMOLLLLLLLLLLOMO..","..MMOCVVVVVVVVCOMM..","..MMOCVEVVVVEVCOMM..","..MMOCVEVVVVEVCOMM..","..MMOCVVVVVVVVCOMM..","..MMOCVVSVVSVVCOMM..","...MOCVVVSSVVVCOM...","....OCCCCCCCCCCO....",".....OOOOOOOOOO.....","......OOOOOOOO......","..OO.OLLLLLLLLO.OO..",".OCCOOCCCCCCCCOOCCO.",".OCCO.OCCTTCCO.OCCO.",".ODDO.OCCTTCCO.ODDO.","..OO..OCCCCCCO..OO..","......ODDDDDDO......","......OO....OO......",".....OCCO..OCCO.....",".....OOOO..OOOO....."],i={},r="",s=0;s<t.length;s++)for(var n=0;n<t[s].length;n++){var d=t[s][n],l="M"+n+" "+s+"h1v1h-1z";if(d!=="."){if(d==="E"){r+=l;continue}i[d]=(i[d]||"")+l}}var u='<svg viewBox="0 0 20 26" width="110" height="143" shape-rendering="crispEdges" aria-hidden="true">';for(var m in i)u+='<path d="'+i[m]+'" fill="'+e[m]+'"/>';u+='<path class="pxk-eye" d="'+r+'" fill="#2ef2d0"/></svg>';var _=document.createElement("style");_.textContent="#pxk-boot-bg{position:fixed;inset:0;z-index:99998;background:#000;transition:opacity .35s}#pxk-boot{position:fixed;left:0;top:0;width:100%;height:100%;z-index:99999;display:flex;align-items:center;justify-content:center;background:#0b0e1a;color:#8a90ad;font-family:ui-monospace,Consolas,monospace;transition:opacity .35s;overflow:hidden}#pxk-boot .pxk-sky{position:absolute;inset:0;opacity:.5;background-image:radial-gradient(#fff 1px,transparent 1.5px),radial-gradient(rgba(167,139,250,.8) 1px,transparent 1.5px);background-size:120px 90px,70px 60px;background-position:0 0,35px 20px;animation:pxksky 40s linear infinite}@keyframes pxksky{to{background-position:-1200px 0,-700px 0}}#pxk-boot .pxk-eye{transform-box:fill-box;transform-origin:center;animation:pxkblink 3.2s infinite}@keyframes pxkblink{0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.15)}}#pxk-boot .pxk-bar{display:flex;gap:4px;padding:4px;border:2px solid #8b5cf6;margin:16px auto 0;width:max-content}#pxk-boot .pxk-bar i{display:block;width:18px;height:14px;background:#262d4d}#pxk-boot .pxk-bar i.on{background:#2ef2d0}#pxk-boot .pxk-bar i.next{animation:pxkpulse .8s steps(1) infinite}@keyframes pxkpulse{50%{background:#2ef2d0}}#pxk-boot.pxk-fail .pxk-bar{border-color:#f87171}#pxk-boot.pxk-fail .pxk-bar i.on{background:#f87171}#pxk-boot.pxk-fail .pxk-bar i.next{animation:none}",document.head.appendChild(_);var M=document.createElement("div");M.id="pxk-boot-bg",document.body.appendChild(M);var w=document.createElement("div");w.id="pxk-boot",w.innerHTML='<div class="pxk-sky"></div><div class="pxk-box" style="position:relative;text-align:center;width:420px;transform-origin:center">'+u+'<div class="pxk-title" style="margin-top:14px;color:#2ef2d0;font-size:16px;font-weight:700;letter-spacing:.18em">LOADING PYTHON</div><div class="pxk-bar">'+new Array(11).join("<i></i>")+'</div><div class="pxk-label" style="margin-top:12px;font-size:12px;min-height:15px">Starting</div></div>',document.body.appendChild(w);var A=w.querySelectorAll(".pxk-bar i"),O=w.querySelector(".pxk-label"),I=w.querySelector(".pxk-title"),D=w.querySelector(".pxk-box");function P(){var o=window.innerWidth,f=window.innerHeight,h=0,a=0,c=o,g=f,p=window.__PIXELCADE_GAME||{},E=window.__PIXELCADE_DISPLAY||{};if(!(p.screenW>0&&p.screenH>0))try{var y="pixelkade:"+(window.__PIXELCADE_STORE&&window.__PIXELCADE_STORE.key||"game")+":view",x=JSON.parse(window.localStorage.getItem(y)||"null");x&&x[0]>0&&x[1]>0&&(p={screenW:x[0],screenH:x[1],pixelAspect:x[2]})}catch{}if(p.screenW>0&&p.screenH>0&&E.aspect!=="stretch"){var b=E.aspect==="4:3"?p.screenH*4/3/p.screenW:p.pixelAspect>0?p.pixelAspect:1,C=p.screenW*b,k=Math.min(o/C,f/p.screenH);E.integer&&k>=1&&(k=Math.floor(k)),c=Math.round(C*k),g=Math.round(p.screenH*k),h=Math.round((o-c)/2),a=Math.round((f-g)/2)}w.style.left=h+"px",w.style.top=a+"px",w.style.width=c+"px",w.style.height=g+"px",D.style.transform="scale("+Math.min(1,c*.9/420,g*.9/300)+")"}P(),window.addEventListener("resize",P);function T(o){for(var f=Math.floor(o/10),h=0;h<A.length;h++)A[h].className=h<f?"on":h===f?"next":""}return T(0),{set:function(o,f){T(Math.max(0,Math.min(100,o))),f&&(O.textContent=f)},done:function(){T(100),w.style.opacity="0",M.style.opacity="0",window.removeEventListener("resize",P),setTimeout(function(){w.parentNode&&w.parentNode.removeChild(w),M.parentNode&&M.parentNode.removeChild(M),_.parentNode&&_.parentNode.removeChild(_)},380)},fail:function(o){w.className="pxk-fail",I.style.color="#f87171",I.textContent="PYTHON DIDN'T START",O.style.color="#fca5a5",O.textContent=o}}}function ge(e){var t=window.fetch,i=0,r=0;return window.fetch=function(){var s=arguments;return t.apply(window,s).then(function(n){try{var d=parseInt(n.headers.get("Content-Length")||"0",10);if(!d||!n.body||!n.body.getReader)return n;i+=d;var l=n.body.getReader(),u=new ReadableStream({start:function(m){function _(){return l.read().then(function(M){if(M.done){m.close();return}r+=M.value.length;try{e(r,i)}catch{}return m.enqueue(M.value),_()})}return _()}});return new Response(u,{status:n.status,statusText:n.statusText,headers:n.headers})}catch{return n}})},function(){window.fetch=t}}function ve(e){for(var t=String(e||"").split(`
`),i=[],r=null,s=[],n=0;n<t.length;n++){var d=/^#% file: (.*)$/.exec(t[n]);d?(r&&i.push([r.name,r.lines.join(`
`)]),r={name:d[1],lines:[]}):r?r.lines.push(t[n]):s.push(t[n])}return r&&i.push([r.name,r.lines.join(`
`)]),(!i.length||s.join("").trim())&&i.unshift(["main.py",s.join(`
`)]),i}function Qe(){var e=!!window.__PIXELCADE_PYODIDE_URL,t=e?"Loading":"Downloading",i=me(),r=ge(function(l,u){var m=u>0?l/u*88:0;i.set(m,t+" Python runtime ("+Math.round(l/1048576)+" MB)")}),s={n:0};function n(l){try{r()}catch{}i.fail(l);try{console.error(l)}catch{}}var d=document.createElement("script");d.src=PXK_CDN+"pyodide.js",d.onerror=function(){n(e?"Could not load the Python runtime that came with this program \u2014 try reinstalling it.":"Could not download the Python runtime \u2014 check your internet connection and reload.")},d.onload=function(){i.set(4,t+" Python runtime"),window.loadPyodide({indexURL:PXK_CDN}).then(function(l){r(),i.set(92,"Starting Python"),l.setStdout({batched:function(a){console.log(a)}}),l.setStderr({batched:function(a){console.error(a)}}),l.runPython(PXK_PY_SRC),i.set(96,"Loading game");var u=window.debug,m=[["screen",W(window.screen,s)],["maps",W(window.maps,s)],["sound",W(window.sound,s)],["debug",W(window.debug,s)],["ui",W(window.ui,s)],["keyboard",Q(window.keyboard)],["mouse",Q(window.mouse)],["settings",window.settings]],_=ve(window.__PIXELCADE_PY_SOURCE||""),M=function(a){console.warn("tabs: "+a)},w=null;try{var A=l.globals.get("_pxk_run")(_,m,M);A!=null&&(w=String(A))}catch(a){w="Python failed to start: "+(a&&a.message?a.message:String(a))}if(w){n("Your Python code hit an error while loading \u2014 see the Console."),console.error(w);return}var O=l.globals.get("_pxk_has"),I=l.globals.get("_pxk_caller");if(!O("update")&&!O("draw")){n("No update() or draw() found \u2014 define them in main.py to start the game.");return}var D=O("update")?I("update"):null,P=O("draw")?I("draw"):null,T=O("init")?I("init"):null,o=s.n,f=0;if(T){var h=T();if(h!=null){n("init() hit an error \u2014 see the Console."),console.error("init(): "+String(h));return}}D&&(window.update=function(){var a=performance.now(),c=D();if(f=Math.round((performance.now()-a)*100)/100,c!=null)throw new Error(String(c))}),P&&(window.draw=function(){var a=performance.now(),c=P(),g=Math.round((performance.now()-a)*100)/100;if(u&&u.watch&&(u.watch("py_update_ms",f),u.watch("py_draw_ms",g),u.watch("py_bridge_calls",s.n-o)),o=s.n,c!=null)throw new Error(String(c))}),i.done()}).catch(function(l){n("The Python runtime failed to start: "+(l&&l.message?l.message:String(l)))})},document.head.appendChild(d)}function we(){return["(function(){","var PXK_CDN = window.__PIXELCADE_PYODIDE_URL || "+JSON.stringify(Je)+";","var PXK_PY_SRC = "+JSON.stringify($e).replace(/</g,"\\u003c")+";",$.toString(),W.toString(),Q.toString(),me.toString(),ge.toString(),ve.toString(),"("+Qe.toString()+")();","})();"].join(`
`)}function Ze(){"use strict";var e={C:0,D:2,E:4,F:5,G:7,A:9,B:11},t=8;function i(o){if(o==null||o==="-"||o==="")return 0;if(o==="=")return-1;if(typeof o=="number")return o>0?o:0;var f=/^([A-Ga-g])([#b]?)(-?\d)([+-]\d+(?:\.\d+)?)?$/.exec(String(o).trim());if(!f)return 0;var h=e[f[1].toUpperCase()]+(f[2]==="#"?1:f[2]==="b"?-1:0),a=(parseInt(f[3],10)+1)*12+h,c=f[4]?parseFloat(f[4]):0;return 440*Math.pow(2,(a-69+c/100)/12)}function r(o,f){if(!o||!o.seq||!o.seq.length)return null;var h=o.seq.slice(),a=o.max;if(f&&!(a>0)){a=1;for(var c=0;c<h.length;c++)if(h[c]>1){a=15;break}}return{seq:h,loop:o.loop>=0&&o.loop<h.length?Math.floor(o.loop):-1,rate:o.rate>=1?Math.floor(o.rate):1,max:a||1}}function s(o,f){var h=Math.floor(f/o.rate),a=o.seq.length;return h>=a&&(h=o.loop>=0?o.loop+(h-o.loop)%(a-o.loop):a-1),o.seq[h]}function n(o){if(typeof o=="string")try{o=JSON.parse(o)}catch{o=null}if(!o||!o.channels||!o.channels.length)return null;var f=o.fps>0?o.fps:60,h=0,a=[],c={},g=o.instruments||{};for(var p in g)if(!(!Object.prototype.hasOwnProperty.call(g,p)||!g[p])){var E=g[p],y=E.macros||{};c[p]={wave:E.wave,duty:E.duty>0?E.duty:void 0,vol:E.vol>=0?E.vol:void 0,mvol:r(y.vol,!0),marp:r(y.arp),mpitch:r(y.pitch),mduty:r(y.duty),mwave:r(y.wave)}}for(var x=0;x<o.channels.length&&x<t;x++){for(var b=o.channels[x]||{},C=[],k=0,S=b.notes||[],L=0;L<S.length;L++){var N=S[L];if(N){var j=N[2]||{},le=Math.max(1,Math.round(N[1]||1)),q=j.i!==void 0&&j.i!==null&&c[String(j.i)]||null;C.push({hz:i(N[0]),frames:le,start:k,legato:!!j.legato,ins:q,vol:j.vol>=0?j.vol:q&&q.vol!==void 0?q.vol:void 0,duty:j.duty>0?j.duty:q?q.duty:void 0,wave:j.wave||(q?q.wave:void 0)}),k+=le}}var H=b.macros||{};a.push({wave:b.wave||"pulse",duty:b.duty>0?b.duty:.5,vol:b.vol>=0?b.vol:1,tsteps:b.steps>1?Math.floor(b.steps):0,noise:b.noise||"long",notes:C,frames:k,mvol:r(H.vol,!0),marp:r(H.arp),mpitch:r(H.pitch),mduty:r(H.duty),mwave:r(H.wave)}),k>h&&(h=k)}return{fps:f,frames:h,seconds:h/f,chans:a}}var d=[],l=0,u=0;function m(){return{ni:-1,nf:0,mf:0,hz:0,phase:0,lfsr:1,nphase:0,nout:0,amp:0,target:0,duty:.5,wave:"pulse",ins:null}}function _(o,f,h,a){var c=n(f);if(!c)return 0;M(o);for(var g=[],p=0;p<c.chans.length;p++)g.push(m());return d.push({id:o,c,frame:-1,sub:0,loop:!!h,gain:a>=0?a:1,ch:g}),c.seconds}function M(o){for(var f=d.length-1;f>=0;f--)d[f].id===o&&d.splice(f,1)}function w(){d.length=0}function A(o,f){for(var h=0;h<d.length;h++)d[h].id===o&&(d[h].gain=f)}function O(o){for(var f=0;f<d.length;f++)if(d[f].id===o)return!0;return!1}function I(o){if(o.frame++,o.frame>=o.c.frames){if(!o.loop)return!1;o.frame=0;for(var f=0;f<o.ch.length;f++)o.ch[f].ni=-1,o.ch[f].nf=0}for(var h=0;h<o.c.chans.length;h++){var a=o.c.chans[h],c=o.ch[h];if(o.frame>=a.frames){c.target=0;continue}for(var g=c.ni<0?0:c.ni;g<a.notes.length-1&&o.frame>=a.notes[g].start+a.notes[g].frames;)g++;var p=a.notes[g];g!==c.ni&&(p.hz!==-1&&(c.hz=p.hz),!p.legato&&p.hz!==-1&&(c.mf=0),c.ni=g);var E=c.mf++;if(!(c.hz>0)){c.target=0;continue}(p.ins||!p.legato)&&(c.ins=p.ins);var y=c.ins||a,x=y.mvol||(c.ins?null:a.mvol),b=y.marp||(c.ins?null:a.marp),C=y.mpitch||(c.ins?null:a.mpitch),k=y.mduty||(c.ins?null:a.mduty),S=y.mwave||(c.ins?null:a.mwave),L=(p.vol>=0?p.vol:1)*a.vol;x&&(L*=Math.max(0,s(x,E))/x.max);var N=c.hz;b&&(N*=Math.pow(2,s(b,E)/12)),C&&(N*=Math.pow(2,s(C,E)/1200)),c.freq=N,c.duty=k?s(k,E):p.duty>0?p.duty:a.duty,c.wave=S?s(S,E):p.wave||a.wave,c.target=Math.max(0,Math.min(1,L))}return!0}function D(o,f){return o<f?(o/=f,o+o-o*o-1):o>1-f?(o=(o-1)/f,o*o+o+o+1):0}function P(o,f,h){var a=o.freq/h,c=o.phase,g=o.wave,p;if(g==="noise"){for(o.nphase+=o.freq/h;o.nphase>=1;)if(o.nphase-=1,f.noise==="white")o.nout=Math.random()<.5?1:-1;else{var E=f.noise==="short"?6:1,y=(o.lfsr^o.lfsr>>E)&1;o.lfsr=o.lfsr>>1|y<<14,o.nout=o.lfsr&1?-1:1}return o.nout}if(g==="triangle"){if(p=c<.5?4*c-1:3-4*c,f.tsteps){var x=f.tsteps;p=Math.floor((p+1)/2*(x-1e-4))/(x-1)*2-1}}else if(g==="saw")p=2*c-1-D(c,a);else if(g==="sine")p=Math.sin(c*2*Math.PI);else{var b=g==="square"?.5:Math.max(.01,Math.min(.99,o.duty));p=c<b?1:-1,p+=D(c,a);var C=c-b;C<0&&(C+=1),p-=D(C,a)}return c+=a,c>=1&&(c-=Math.floor(c)),o.phase=c,p}function T(o,f,h){var a=o.length,c,g,p;for(c=0;c<a;c++)o[c]=0;if(d.length){var E=1-Math.exp(-1/(.002*f));for(g=d.length-1;g>=0;g--){var y=d[g],x=f/y.c.fps,b=!0;for(c=0;c<a;c++){if((y.frame<0||y.sub>=x)&&(y.frame>=0&&(y.sub-=x),!I(y))){b=!1;break}y.sub++;var C=0;for(p=0;p<y.ch.length;p++){var k=y.ch[p];k.amp+=(k.target-k.amp)*E,k.amp>5e-4&&k.freq>0&&(C+=P(k,y.c.chans[p],f)*k.amp)}o[c]+=C*.22*y.gain*h}b||d.splice(g,1)}for(c=0;c<a;c++){var S=o[c];l=.995*(l+S-u),u=S;var L=l;o[c]=L>1?1:L<-1?-1:L}}}return{compile:n,play:_,stop:M,stopAll:w,setGain:A,isPlaying:O,render:T,pitchHz:i}}var ye=Ze.toString();var et=String.raw`
(function () {
  "use strict";
  var canvas = document.getElementById("game");
  var ctx = canvas.getContext("2d");
  var mainCtx = ctx; // ctx retargets to the offscreen buffer during draw() when setBuffer is active

  // ---- console bridge -------------------------------------------------
  // loc (optional): {file, line} mapped source location — the editor's
  // Console tab renders it as a clickable jump chip.
  function post(level, text, loc) {
    try {
      parent.postMessage({
        type: "pixelcade-console", level: level, text: text,
        file: (loc && loc.file) || undefined, line: (loc && loc.line) || undefined
      }, "*");
    } catch (e) { /* noop */ }
  }
  function fmt(args) {
    return Array.prototype.map.call(args, function (a) {
      if (a && typeof a === "object") { try { return JSON.stringify(a); } catch (e) { return String(a); } }
      return String(a);
    }).join(" ");
  }
  ["log", "warn", "error"].forEach(function (level) {
    var orig = console[level].bind(console);
    console[level] = function () { orig.apply(null, arguments); post(level, fmt(arguments)); };
  });
  // Map a DOCUMENT line number to the real source file:line via the
  // __PIXELCADE_LINEMAP built alongside the code (banners = "//# file:" lines).
  function mapLine(docLine) {
    var lm = window.__PIXELCADE_LINEMAP;
    if (!lm || !(docLine > lm.start)) return null;
    var cl = docLine - lm.start; // 1-based line within the concatenated code
    var bs = lm.banners || [], hit = null;
    for (var i = 0; i < bs.length; i++) { if (bs[i].line <= cl) hit = bs[i]; else break; }
    if (!hit) return null;
    var fl = cl - hit.line;
    return { file: hit.name, line: fl < 1 ? 1 : fl };
  }
  // Caught errors don't carry a line — fish the first document frame from the
  // stack. about:srcdoc = the editor preview; .html = the standalone export.
  function errLoc(err) {
    var m = String((err && err.stack) || "").match(/(?:about:srcdoc|\.html):(\d+):\d+/);
    return m ? mapLine(parseInt(m[1], 10)) : null;
  }
  window.onerror = function (msg, src, line) {
    var loc = mapLine(line || 0);
    dbgError = { msg: String(msg), file: loc ? loc.file : null, line: loc ? loc.line : (line || 0) };
    post("error", String(msg) + (loc || !line ? "" : " (line " + line + ")"), loc);
    return false;
  };

  // ---- debug bus (v3.25) -------------------------------------------------
  // ONE structured feed OUT (pixelcade-debug snapshots, ~10Hz) + ONE control
  // channel IN (pixelcade-debug-ctl: pause/resume/step/speed). The editor's
  // Debug tab is the first subscriber; the future Agent tab reads the SAME
  // feed — keep everything here machine-readable, not display-formatted.
  var dbgPaused = false;   // editor-side freeze (independent of the pause menu)
  var dbgStep = 0;         // update ticks to run while frozen (Step button)
  var dbgSpeed = 1;        // time scale: 1 | 0.5 | 0.25 (slow-mo)
  var dbgFrame = 0;        // update ticks since start
  var dbgFps = 0;          // last whole-second frame count
  var dbgUpdMs = 0, dbgDrawMs = 0; // last frame's update()/draw() cost
  var dbgDraws = { sprites: 0, maps: 0, shapes: 0, text: 0, bg: 0 };
  var dbgMapsDrawn = [];   // map names drawn this frame (deduped, capped at 8)
  var dbgWatches = {};     // name -> {v, f: dbgFrame when last watched, c: colour}
  var dbgRec = [];         // v3.53: debug.record lines not yet sent {f, t, g}
  var dbgDead = false;     // loop stopped on a runtime error
  var dbgError = null;     // {msg, file, line} of the last runtime error (mapped)
  function dbgVal(v) {
    var t = typeof v;
    if (t === "string") return v.length > 120 ? v.slice(0, 120) + "..." : v;
    if (v === null || v === undefined || t === "number" || t === "boolean") return v;
    if (t === "function") return "[fn]";
    try { var s = JSON.stringify(v); return s && s.length > 120 ? s.slice(0, 120) + "..." : (s || String(v)); }
    catch (e) { return String(v); }
  }
  // ── storage (v3.60): small values kept in the browser between runs ──
  // storage.save("hiscores", table)   storage.load("hiscores", defaultTable)
  // Values must be plain data (numbers, strings, arrays, objects).
  var storeIn = window.__PIXELCADE_STORE || {};
  var storeKey = "pixelkade:" + (storeIn.key || "game");
  var storeData = (storeIn.data && typeof storeIn.data === "object") ? storeIn.data : {};
  try {
    var storeRaw = window.localStorage.getItem(storeKey); // a built file has real storage
    if (storeRaw) storeData = JSON.parse(storeRaw) || storeData;
  } catch (e) { /* sandboxed preview: use the values the editor injected */ }
  function storeWrite() {
    try { window.localStorage.setItem(storeKey, JSON.stringify(storeData)); } catch (e) { /* sandboxed */ }
    try { parent.postMessage({ type: "pixelcade-store", key: storeKey, data: storeData }, "*"); } catch (e) { /* */ }
  }
  window.storage = {
    // load(name, fallback): the saved value, or fallback if nothing is saved.
    // You get a copy, so changing it does not change what is saved.
    load: function (name, fallback) {
      if (!Object.prototype.hasOwnProperty.call(storeData, name)) return fallback;
      try { return JSON.parse(JSON.stringify(storeData[name])); } catch (e) { return fallback; }
    },
    // save(name, value): keep value for next time. Returns true if it worked.
    save: function (name, value) {
      try { storeData[name] = JSON.parse(JSON.stringify(value)); } catch (e) { return false; }
      storeWrite();
      return true;
    },
    // clear(name): forget one saved value; clear() forgets them all.
    clear: function (name) {
      if (name === undefined) storeData = {}; else delete storeData[name];
      storeWrite();
    },
  };
  window.debug = {
    // Call every frame you want the value shown: debug.watch("hx", hx).
    // A name not re-watched for ~30 ticks greys out in the panel (stale).
    // v3.53: optional colour — "green" | "amber" | "bright" | "cyan" | "grey" | "red".
    watch: function (name, value, colour) { dbgWatches[String(name)] = { v: dbgVal(value), f: dbgFrame, c: colour ? String(colour) : undefined }; },
    log: function () { post("log", fmt(arguments)); },
    // v3.53: add a line to the Debug tab's log (download / clear there), stamped
    // with the frame. tag is a short word ("first", "run", "key"…) used for
    // colour and for filtering the downloaded file.
    record: function (text, tag) {
      if (dbgRec.length < 5000) dbgRec.push({ f: dbgFrame, t: String(text), g: tag ? String(tag) : "" });
    }
  };
  window.addEventListener("message", function (e) {
    var d = e.data;
    if (!d || d.type !== "pixelcade-debug-ctl") return;
    if (d.cmd === "pause") { dbgPaused = true; dbgStep = 0; }
    else if (d.cmd === "resume") { dbgPaused = false; dbgStep = 0; }
    else if (d.cmd === "step") { if (dbgPaused) dbgStep += 1; }
    else if (d.cmd === "speed") { dbgSpeed = (d.value === 0.5 || d.value === 0.25) ? d.value : 1; }
  });
  function dbgKeysDown() { var a = []; for (var k in keyboard) { if (keyboard[k]) a.push(k); } return a; }
  function dbgHeld() { var a = []; for (var k in heldSounds) a.push(k); return a; }
  function dbgSnapshot() {
    try {
      parent.postMessage({
        type: "pixelcade-debug",
        frame: dbgFrame,
        time: Math.round(dbgFrame / 60 * 100) / 100,
        fps: dbgFps,
        updMs: dbgUpdMs, drawMs: dbgDrawMs,
        draws: dbgDraws, mapsDrawn: dbgMapsDrawn,
        cam: { x: camX, y: camY }, skin: skin || undefined, // v3.56
        buf: buf ? { w: bufW, h: bufH, d: bufD } : null,
        keys: dbgKeysDown(),
        mouse: { x: mouse.x, y: mouse.y, pressed: mouse.pressed },
        held: dbgHeld(), music: musicName,
        watches: dbgWatches,
        rec: dbgRec,
        error: dbgError,
        state: { paused: dbgPaused, speed: dbgSpeed, menuPaused: paused, dead: dbgDead }
      }, "*");
    } catch (e) { /* noop */ }
    dbgRec = []; // v3.53: sent once
  }
  setInterval(dbgSnapshot, 100);

  // ---- screen API ------------------------------------------------------
  var screenApi = {
    width: 0,
    height: 0,
    // clear targets whatever ctx draws to (the buffer in setBuffer mode, else
    // the window canvas); camera never applies to clear.
    // v3.47: clear always paints plainly — no glow, normal blend, full alpha
    // (an rgba() colour still gives see-through clears for motion trails).
    clear: function (color) {
      ctx.save();
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; ctx.shadowBlur = 0; ctx.shadowColor = "rgba(0,0,0,0)";
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = color || "#000000"; ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.restore();
    },
    // ---- v3.47 MODERN EFFECTS (opt-in) ---------------------------------
    // STATE for every later draw (shapes, text, sprites, print, maps), like
    // setDrawScale. The engine resets all of them before and after each
    // draw(), so a forgotten reset only lasts until the end of the frame.
    // Alpha 0..1 — fades anything, including sprites:
    //   screen.setAlpha(0.4); screen.drawSprite("ghost", x, y); screen.resetAlpha();
    setAlpha: function (a) { a = Number(a); fxAlpha = isNaN(a) ? 1 : Math.max(0, Math.min(1, a)); applyGfx(ctx); },
    resetAlpha: function () { fxAlpha = 1; applyGfx(ctx); },
    // Neon glow around everything drawn next. blur is in DESIGN pixels (the
    // engine scales it with the buffer density). Blur is expensive — glow a
    // few things (ball, paddle, title), not hundreds of bricks or particles.
    //   screen.setGlow("#0ff", 12); screen.fillCircle(x, y, 4, "#fff"); screen.setGlow(null);
    setGlow: function (color, blur) {
      if (!color) { fxGlowColor = null; fxGlowBlur = 0; }
      else { fxGlowColor = String(color); fxGlowBlur = (blur === undefined || blur === null) ? 8 : Math.max(0, Number(blur) || 0); }
      applyGfx(ctx);
    },
    // How new pixels mix with what is already there. "add" brightens (light,
    // lasers, explosions — overlapping glows burn toward white); "normal"
    // restores. Also "multiply", "screen", "overlay", "darken", "lighten",
    // "difference".
    setBlend: function (mode) {
      var m = BLEND_MODES[String(mode || "normal").toLowerCase()];
      if (!m) {
        if (!fxWarned["b:" + mode]) { fxWarned["b:" + mode] = true; post("warn", 'screen.setBlend: unknown mode "' + mode + '" — use add, normal, multiply, screen, overlay, darken, lighten or difference'); }
        m = "source-over";
      }
      fxBlend = m; applyGfx(ctx);
    },
    // Gradient "colours": pass the result anywhere a colour goes (fillRect,
    // fillCircle, drawLine, drawText…). Coordinates are WORLD coordinates,
    // like every draw. Colours after the position spread evenly; or give
    // [position 0..1, colour] pairs.
    //   var sky = screen.linearGradient(0, 0, 0, 200, "#102", "#a3f", "#fc6");
    //   screen.fillRect(0, 0, 320, 200, sky);
    //   screen.fillCircle(x, y, 20, screen.radialGradient(x, y, 20, "#fff", "rgba(0,255,255,0)"));
    linearGradient: function (x1, y1, x2, y2) {
      var g = ctx.createLinearGradient(vx(x1), y1 - camY, vx(x2), y2 - camY);
      addStops(g, Array.prototype.slice.call(arguments, 4), "linearGradient");
      return g;
    },
    radialGradient: function (x, y, r) {
      var g = ctx.createRadialGradient(vx(x), y - camY, 0, vx(x), y - camY, Math.max(0.001, Number(r) || 0));
      addStops(g, Array.prototype.slice.call(arguments, 3), "radialGradient");
      return g;
    },
    // Helpers: a rect shaded c1→c2 top-to-bottom ("v", default) or left-to-
    // right ("h"); a circle shaded centre→edge.
    fillRectGradient: function (x, y, w, h, c1, c2, dir) {
      var horiz = dir === "h" || dir === "horizontal";
      screenApi.fillRect(x, y, w, h, horiz ? screenApi.linearGradient(x, y, x + w, y, c1, c2) : screenApi.linearGradient(x, y, x, y + h, c1, c2));
    },
    fillCircleGradient: function (x, y, r, inner, outer) {
      screenApi.fillCircle(x, y, r, screenApi.radialGradient(x, y, r, inner, outer));
    },
    // ---- v3.49 VECTOR SHAPES + TRANSFORMS --------------------------------
    // Line thickness for every outline/line drawn next (design px; >1 gives
    // round ends and corners). Reset to 1 with every draw(), like the effects.
    setLineWidth: function (w) { w = Number(w); fxLine = (w > 0) ? w : 1; applyGfx(ctx); },
    fillEllipse: function (x, y, rx, ry, color, angleDeg) { dbgDraws.shapes++; ctx.fillStyle = color || "#ffffff"; ctx.beginPath(); ctx.ellipse(vx(x), y - camY, Math.abs(Number(rx) || 0), Math.abs(Number(ry) || 0), (Number(angleDeg) || 0) * Math.PI / 180, 0, Math.PI * 2); ctx.fill(); },
    drawEllipse: function (x, y, rx, ry, color, angleDeg) { dbgDraws.shapes++; ctx.strokeStyle = color || "#ffffff"; ctx.beginPath(); ctx.ellipse(vx(x), y - camY, Math.abs(Number(rx) || 0), Math.abs(Number(ry) || 0), (Number(angleDeg) || 0) * Math.PI / 180, 0, Math.PI * 2); ctx.stroke(); },
    // Polygons: points as [x1,y1, x2,y2, ...] or [[x1,y1], [x2,y2], ...].
    fillPoly: function (points, color) { if (polyPath(points)) { dbgDraws.shapes++; ctx.fillStyle = color || "#ffffff"; ctx.fill(); } },
    drawPoly: function (points, color, open) { if (polyPath(points, open)) { dbgDraws.shapes++; ctx.strokeStyle = color || "#ffffff"; ctx.stroke(); } },
    // Quadratic curve from (x1,y1) to (x2,y2), bent toward (cx,cy) — smiles, arcs.
    drawCurve: function (x1, y1, cx, cy, x2, y2, color) { dbgDraws.shapes++; ctx.strokeStyle = color || "#ffffff"; ctx.beginPath(); ctx.moveTo(vx(x1), y1 - camY); ctx.quadraticCurveTo(vx(cx), cy - camY, vx(x2), y2 - camY); ctx.stroke(); },
    fillRoundRect: function (x, y, w, h, r, color) { dbgDraws.shapes++; ctx.fillStyle = color || "#ffffff"; uiRR(ctx, vx(x), y - camY, w, h, Number(r) || 0); ctx.fill(); },
    drawRoundRect: function (x, y, w, h, r, color) { dbgDraws.shapes++; ctx.strokeStyle = color || "#ffffff"; uiRR(ctx, vx(x), y - camY, w, h, Number(r) || 0); ctx.stroke(); },
    // SVG path data (the d="..." of an <svg> path): fill and/or outline it.
    // Pass null for either. Combine with pushTransform to place and size it:
    //   screen.pushTransform(x, y, 0, size / 40);         // a 40×40 SVG design
    //   screen.drawPath("M6.5 17L8.5 3.5L17.5 10.5Z", "#f90", "#2b1b4a");
    //   screen.popTransform();
    drawPath: function (d, fill, stroke) {
      var p = pathCache[d];
      if (!p) {
        try { p = new Path2D(String(d)); } catch (e) { p = null; }
        if (!p) return;
        if (pathCacheN++ > 2000) { pathCache = {}; pathCacheN = 0; }
        pathCache[d] = p;
      }
      dbgDraws.shapes++;
      ctx.save();
      ctx.translate(-camX, -camY);
      if (fill) { ctx.fillStyle = fill; ctx.fill(p); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(p); }
      ctx.restore();
    },
    // TRANSFORM STACK — move the origin to world (x,y), turn it angleDeg
    // clockwise, scale it (sx, sy; sy defaults to sx). EVERYTHING drawn until
    // popTransform() is relative to that origin: shapes, text, paths, sprites,
    // maps. Nest freely. Squash-and-stretch, wobble, pop-in, spin:
    //   screen.pushTransform(cx, cy, wobble, 1.2, 0.8);
    //   screen.fillCircle(0, 0, 10, "#fc0");   // drawn at (cx, cy)
    //   screen.popTransform();
    // Forgotten pops are released at the end of draw().
    pushTransform: function (x, y, angleDeg, sx, sy) {
      x = Number(x) || 0; y = Number(y) || 0;
      var a = (Number(angleDeg) || 0) * Math.PI / 180;
      sx = (sx === undefined || sx === null) ? 1 : Number(sx);
      sy = (sy === undefined || sy === null) ? sx : Number(sy);
      ctx.save(); xfDepth++;
      // draws subtract the camera themselves, so put it back inside the frame
      ctx.translate(vx(x), y - camY);
      if (a) ctx.rotate(a);
      if (sx !== 1 || sy !== 1) ctx.scale(sx || 0.0001, sy || 0.0001);
      ctx.translate(camX, camY);
    },
    popTransform: function () { if (xfDepth > 0) { ctx.restore(); xfDepth--; applyGfx(ctx); } },
    // All coordinate draws subtract the camera (a no-op at the default 0,0),
    // so games draw in WORLD coordinates once setCamera is in play.
    fillRect: function (x, y, w, h, color) { dbgDraws.shapes++; ctx.fillStyle = color || "#ffffff"; ctx.fillRect(vx(x), y - camY, w, h); },
    drawRect: function (x, y, w, h, color) { dbgDraws.shapes++; ctx.strokeStyle = color || "#ffffff"; ctx.strokeRect(vx(x), y - camY, w, h); },
    fillCircle: function (x, y, r, color) { dbgDraws.shapes++; ctx.fillStyle = color || "#ffffff"; ctx.beginPath(); ctx.arc(vx(x), y - camY, r, 0, Math.PI * 2); ctx.fill(); },
    drawCircle: function (x, y, r, color) { dbgDraws.shapes++; ctx.strokeStyle = color || "#ffffff"; ctx.beginPath(); ctx.arc(vx(x), y - camY, r, 0, Math.PI * 2); ctx.stroke(); },
    drawLine: function (x1, y1, x2, y2, color) { dbgDraws.shapes++; ctx.strokeStyle = color || "#ffffff"; ctx.beginPath(); ctx.moveTo(vx(x1), y1 - camY); ctx.lineTo(vx(x2), y2 - camY); ctx.stroke(); },
    drawText: function (text, x, y, size, color) { dbgDraws.text++; ctx.fillStyle = color || "#ffffff"; ctx.font = (size || 16) + "px monospace"; ctx.fillText(String(text), vx(x), y - camY); },
    // BLITTER — copy a sw×sh block of the CURRENT frame from (sx,sy) to (dx,dy),
    // optionally stretched to dw×dh (defaults to source size). RAW design pixels,
    // camera IGNORED — a blit is a pixel op, not a world draw — so use screen
    // coordinates (0,0 = top-left of the design buffer). Call inside draw().
    // Nearest-neighbour like the rest of the engine. Copying the screen onto
    // itself is well-defined (the source region is snapshotted first), so
    // overlapping scroll/trail/feedback effects work. Fast: one hardware blit.
    //   screen.copy(0, 0, 320, 199, 0, 1);           // scroll everything down 1px
    //   screen.copy(0, 0, 64, 64, 200, 8, 32, 32);   // shrink a 64² region to 32²
    copy: function (sx, sy, sw, sh, dx, dy, dw, dh) {
      if (!(sw > 0) || !(sh > 0)) return;
      dbgDraws.sprites++;
      if (dw === undefined || dw === null) dw = sw;
      if (dh === undefined || dh === null) dh = sh;
      // source coords are the target canvas's PHYSICAL pixels (design × density
      // in buffer mode); the transform already scales the DEST design coords.
      var d = (buf && ctx === bctx) ? bufD : 1;
      ctx.imageSmoothingEnabled = false;
      try { ctx.drawImage(ctx.canvas, sx * d, sy * d, sw * d, sh * d, dx, dy, dw, dh); } catch (e) { /* out-of-bounds source → skip */ }
    },
    setDrawScale: function (sx, sy) {
      drawScaleX = (sx === undefined || sx === null) ? 1 : sx;
      drawScaleY = (sy === undefined || sy === null) ? 1 : sy;
    },
    // Rotate subsequent drawSprite calls by deg DEGREES (clockwise), around
    // each sprite's OWN centre — like setDrawScale, it's a state you reset with
    // setDrawRotation(0). Composes with setDrawScale (the flip is applied first,
    // then the rotation), so a sprite can be flipped AND turned. Pass the SAME
    // x,y you would unrotated. 90/180/270 stay pixel-crisp (draw ONE up-facing
    // sprite, rotate for the other cardinals); in-between angles are chunky
    // nearest-neighbour, fine for small/fast sprites (a Galaxian-style dive).
    //   screen.setDrawRotation(angle); screen.drawSprite("ship", x, y); screen.setDrawRotation(0);
    setDrawRotation: function (deg) { drawRot = (deg || 0) * Math.PI / 180; },
    // Declare the game's design resolution (e.g. setView(320,200)). The engine
    // uses it to letterbox the HUD (and expose the same transform via
    // screen.viewRect()) so HUD text scales with the window and never clips.
    setView: function (w, h) { viewW = w > 0 ? w : 0; viewH = h > 0 ? h : 0; },
    // Fixed-resolution framebuffer (opt-in, fantasy-console style). All draws
    // after setBuffer(w,h) target an offscreen w-by-h canvas in DESIGN pixels;
    // the engine blits it letterboxed + nearest-neighbour to the window after
    // draw(). screen.width/height become the design size, viewRect()/HUD track
    // the blit rect, and mouse.x/y are mapped into design pixels. Call once in
    // init(). Games that never call it are completely unaffected.
    // density (optional 3rd arg): integer 1..8 = fixed rasterization multiple;
    // omit (or 0/"auto") = AUTO, tracking the window scale — sprite art keeps
    // full detail while game code still thinks in w-by-h design units.
    // density 1 = true chunky design pixels (the "fantasy console" look).
    // pixelAspect (optional 4th arg, v3.23): display width of one design pixel
    // vs its height. 1/omitted = square. 2 = fat pixels (Atari 160-wide look):
    // game logic + art stay in square logical pixels, the final blit stretches X.
    setBuffer: function (w, h, density, pixelAspect) {
      bufW = Math.floor(w > 0 ? w : 320);
      bufH = Math.floor(h > 0 ? h : 200);
      bufAuto = !(density > 0);
      bufFixed = bufAuto ? 1 : Math.min(8, Math.max(1, Math.floor(density)));
      // v3.46: no explicit aspect → keep the project's (Game Settings).
      var gsmPA = 1;
      try { gsmPA = (window.__PIXELCADE_GAME && window.__PIXELCADE_GAME.pixelAspect > 0) ? window.__PIXELCADE_GAME.pixelAspect : 1; } catch (e) { gsmPA = 1; }
      viewPA = pixelAspect > 0 ? pixelAspect : gsmPA;
      if (!buf) { buf = document.createElement("canvas"); }
      bufD = 0; // force (re)allocation at the right density
      applyDensity();
      viewW = bufW; viewH = bufH; // HUD letterbox = the blit rect
      screenApi.width = bufW;     // game code reads design pixels from here on
      screenApi.height = bufH;
      // v3.72: remember the game's shape so next time the Python loading
      // screen can sit in the same box before the game's own init runs.
      try { window.localStorage.setItem(storeKey + ":view", JSON.stringify([bufW, bufH, viewPA])); } catch (e) { /* sandboxed */ }
    },
    // Draw the map's BACKGROUND (from the Backgrounds editor). solid /
    // gradient / image fill the viewport IGNORING the camera (distant-sky
    // layer). kind "tile" is the exception: it repeats one tile WORLD-
    // ANCHORED (offset by the integer camera, grid-locked to map tiles) so
    // it reads as terrain — call setCamera before drawBackground for exact
    // same-frame sync. Call at the top of draw(), before drawMap. No-op if
    // the map has no background set.
    drawBackground: function (name) {
      var bg = bgStore[String(name)];
      if (!bg || !bg.kind) return;
      dbgDraws.bg++;
      var tw = (buf && ctx === bctx) ? bufW : ctx.canvas.width;
      var th = (buf && ctx === bctx) ? bufH : ctx.canvas.height;
      if (bg.kind === "solid") {
        ctx.fillStyle = bg.color || "#000000";
        ctx.fillRect(0, 0, tw, th);
      } else if (bg.kind === "gradient") {
        var stops = (bg.stops && bg.stops.length) ? bg.stops : [{ p: 0, color: "#000000" }, { p: 1, color: "#333333" }];
        var g = ctx.createLinearGradient(0, 0, 0, th);
        for (var i = 0; i < stops.length; i++) {
          var p = stops[i].p;
          if (!(p >= 0 && p <= 1)) p = i / Math.max(1, stops.length - 1);
          try { g.addColorStop(p, stops[i].color || "#000000"); } catch (e) { /* bad colour string */ }
        }
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, tw, th);
      } else if (bg.kind === "image") {
        var img = bgImage(String(name), bg.url);
        if (img && img.complete && img.naturalWidth > 0) {
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(img, 0, 0, tw, th); // stretch to viewport (v1)
        }
      } else if (bg.kind === "tile") {
        var timg = bgImage(String(name) + ":tile", bg.url);
        if (timg && timg.complete && timg.naturalWidth > 0) {
          var dw = (bg.tw > 0) ? bg.tw : timg.naturalWidth;   // draw size per tile
          var dh = (bg.th > 0) ? bg.th : timg.naturalHeight;  // (defaults: native px)
          // integer camera (same rounding as drawMap) -> grid-locked scroll
          var box = ((camX % dw) + dw) % dw;
          var boy = ((camY % dh) + dh) % dh;
          ctx.imageSmoothingEnabled = false;
          for (var by = -boy; by < th; by += dh) {
            for (var bx = -box; bx < tw; bx += dw) {
              ctx.drawImage(timg, bx, by, dw, dh);
            }
          }
        }
      }
    },
    // Draw the map's PARALLAX LAYERS for one phase: "back" (before drawMap)
    // or "front" (after entities). Each layer scrolls at camera×factor
    // (fx horizontal, fy vertical; 0 = pinned like a distant sky, 1 = world
    // speed, >1 = sweeps past in the foreground). Image layers scale to the
    // viewport height (aspect preserved) and WRAP horizontally, so a strip
    // covers any room width. Call AFTER screen.setCamera so the engine knows
    // the camera. Solid/gradient layers fill the viewport (no offset).
    drawLayers: function (name, phase) {
      var list = layerStore[String(name)];
      if (!list || !list.length) return;
      dbgDraws.bg++;
      var front = phase === "front";
      var tw = (buf && ctx === bctx) ? bufW : ctx.canvas.width;
      var th = (buf && ctx === bctx) ? bufH : ctx.canvas.height;
      for (var i = 0; i < list.length; i++) {
        var L = list[i];
        if (!L || !L.kind) continue;
        if (!!L.front !== front) continue;
        if (L.kind === "solid") {
          ctx.fillStyle = L.color || "#000000";
          ctx.fillRect(0, 0, tw, th);
        } else if (L.kind === "gradient") {
          var stops = (L.stops && L.stops.length) ? L.stops : [{ p: 0, color: "#000000" }, { p: 1, color: "#333333" }];
          var g = ctx.createLinearGradient(0, 0, 0, th);
          for (var s = 0; s < stops.length; s++) {
            var p = stops[s].p;
            if (!(p >= 0 && p <= 1)) p = s / Math.max(1, stops.length - 1);
            try { g.addColorStop(p, stops[s].color || "#000000"); } catch (e) { /* bad colour */ }
          }
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, tw, th);
        } else if (L.kind === "image") {
          var img = bgImage(String(name) + ":layer" + i, L.url);
          if (!(img && img.complete && img.naturalWidth > 0)) continue;
          var lsrc = layerTints[String(name)] ? tintedFrame(img, layerTints[String(name)]) : img; // v3.54
          var fx = (L.fx === undefined || L.fx === null) ? 0.5 : L.fx;
          var fy = L.fy || 0;
          var w = Math.max(1, Math.round(img.naturalWidth * th / img.naturalHeight));
          // FLOAT camera, NO design-pixel rounding: slow layers glide at the
          // density buffer's sub-pixel resolution instead of lurching a whole
          // design pixel every N frames (v3.12 — the double-rounding beat).
          var ox = ((camFX * fx) % w + w) % w; // positive modulo
          var oy = camFY * fy;
          ctx.imageSmoothingEnabled = false;
          for (var x = -ox; x < tw; x += w) {
            ctx.drawImage(lsrc, x, -oy, w, th);
          }
        }
      }
    },
    // Camera offset for subsequent draws: draw in world coords, the engine
    // subtracts (x,y). Rounded to integers so scrolling stays pixel-crisp.
    // setCamera() with no args resets to (0,0) (e.g. for screen-fixed text
    // drawn inside the buffer after the world). Follow/clamp policy is game
    // code: camX = clamp(px - viewW/2, 0, roomW - viewW) — a room equal to
    // the viewport clamps to one position, so fixed and scrolling rooms are
    // the same code path.
    version: "3.77", // the engine version, readable by games (debug.watch it)
    // v3.57: shake the whole picture by up to strength pixels, fading out over a number of display frames.
    shake: function (strength, frames) {
      var now = shakeTotal > 0 ? shakeStrength * shakeLeft / shakeTotal : 0;
      strength = Math.max(0, Number(strength) || 0);
      if (strength < now) return;
      shakeStrength = strength;
      shakeTotal = shakeLeft = Math.max(1, Math.round(Number(frames) || 20));
    },
    // v3.71 display filter: "scanlines", "crt", "lcd" or "" (off). The
    // player's choice in the launcher is the starting value.
    setFilter: function (name) { var n = String(name || "").toLowerCase(); dispFilter = FILTERS[n] ? n : ""; },
    getFilter: function () { return dispFilter; },
    // v3.73: tune a filter live — screen.setFx("crt", { bloom: 0.8, lineColor: "#102030" }); null = back to defaults
    setFx: function (name, o) {
      var n = String(name || "").toLowerCase();
      if (!FX_DEFAULTS[n]) return;
      dispCfg.fx = dispCfg.fx || {};
      dispCfg.fx[n] = o ? Object.assign({}, dispCfg.fx[n] || {}, o) : {};
    },
    getFx: function (name) { return FX_DEFAULTS[String(name || "").toLowerCase()] ? fxParams(String(name).toLowerCase()) : null; },
    fxDefaults: function (name) { var d = FX_DEFAULTS[String(name || "").toLowerCase()]; return d ? Object.assign({}, d) : null; },
    // v3.56 skins: name the art set; opts.hits = the set collisions use.
    setSkin: function (name, opts) {
      skin = name ? String(name) : "";
      hitSkin = (opts && opts.hits !== undefined) ? String(opts.hits || "") : null;
    },
    getSkin: function () { return skin; },
    // v3.54: the world loops every w pixels (0 / no argument = off).
    setWorldWrap: function (w) { wrapW = Math.max(0, Math.round(Number(w) || 0)); },
    wrapX: function (x) { return wrapW > 0 ? ((x % wrapW) + wrapW) % wrapW : x; },
    wrapDX: function (a, b) {
      var d = b - a;
      if (wrapW > 0) { d = ((d % wrapW) + wrapW) % wrapW; if (d >= wrapW / 2) d -= wrapW; }
      return d;
    },
    // v3.54: recolour a map's image parallax layers (multiply); null = off.
    tintLayers: function (name, color) { if (color) layerTints[String(name)] = String(color); else delete layerTints[String(name)]; },
    // v3.65: the virtual machine this game is — { id, strict, rules } (rules
    // null for custom). Lets a game adapt, e.g. flicker sprites itself on NES.
    machine: function () {
      var st = window.settings || {};
      return { id: st.machine || "custom", strict: !!st.strict, rules: st.machineRules || null };
    },
    // v3.63 PALETTE SWAP. setPalette("ice", ["#fff", "#64b0ff", "#002a88"])
    // then draw with tint "palette:ice": every pixel in key colour N becomes
    // the palette's colour N; other pixels keep their own colour. Calling
    // setPalette again recolours everything that uses it, next frame.
    setPalette: function (name, colours) {
      var p = palettes[String(name)] || (palettes[String(name)] = { cols: [], ver: 0 });
      p.cols = (colours || []).map(cssRGB);
      p.ver++;
    },
    // the palette's colours as "#rrggbb" strings (a copy), or null
    getPalette: function (name) {
      var p = palettes[String(name)];
      if (!p) return null;
      return p.cols.map(function (c) { return "#" + c.map(function (v) { return (v | 256).toString(16).slice(1); }).join(""); });
    },
    // COLOUR CYCLING: rotate entries from..to (0-based, inclusive) by step
    // (default 1). Call it every few ticks for a running waterfall.
    cyclePalette: function (name, from, to, step) {
      var p = palettes[String(name)];
      if (!p) return;
      from = Math.max(0, from | 0); to = Math.min(p.cols.length - 1, to == null ? p.cols.length - 1 : to | 0);
      var n = to - from + 1;
      if (n < 2) return;
      var k = (((step == null ? 1 : step | 0) % n) + n) % n;
      var part = p.cols.slice(from, to + 1);
      for (var i = 0; i < n; i++) p.cols[from + ((i + k) % n)] = part[i];
      p.ver++;
    },
    // the source colours meaning colour 1, 2, 3... (default 3 greys, the way
    // NESRipper draws NES tiles). Give more keys for bigger palettes.
    setPaletteKeys: function (colours) {
      paletteKeys = colours && colours.length ? colours.map(cssRGB) : null;
      paletteKeyVer++;
    },
    setCamera: function (x, y) {
      camX = Math.round(x || 0);
      camY = Math.round(y || 0);
      // EXPLICIT coordinates re-base the smooth-follow state too — keeping
      // the RAW float (drawLayers uses it for sub-pixel parallax). The bare
      // reset (setCamera() after world drawing) only zeroes the draw offset
      // and leaves followCamera's eased position alone.
      if (x !== undefined || y !== undefined) { camFX = +x || 0; camFY = +y || 0; }
    },
    // SMOOTH camera follow (roadmap §1 phase 3) — call once per frame in
    // draw() INSTEAD of computing clamp math yourself:
    //   screen.followCamera(px, py, roomW, roomH, opts)
    // A DEADZONE box sits in the middle of the view: while the target stays
    // inside it the camera doesn't move at all; when the target pushes past
    // an edge, the camera eases after it (exponential smoothing). Clamped to
    // the room; rooms <= viewport clamp/center exactly like the manual math,
    // so fixed and scrolling rooms still share one code path.
    // opts: { ease (0..1, default 0.12; 1 = instant), deadzoneW, deadzoneH
    // (px, default 30% of the viewport) }.
    // Smoothing adapted from LittleJS (MIT, © 2021 Frank Force); deadzone box
    // after kittykatattack's worldCamera. See CREDITS.md.
    followCamera: function (px, py, roomW, roomH, opts) {
      opts = opts || {};
      var vw = bufW > 0 ? bufW : (viewW > 0 ? viewW : canvas.width);
      var vh = bufH > 0 ? bufH : (viewH > 0 ? viewH : canvas.height);
      if (!(vw > 0) || !(vh > 0)) return;
      var dzw = (opts.deadzoneW > 0) ? opts.deadzoneW : Math.round(vw * 0.3);
      var dzh = (opts.deadzoneH > 0) ? opts.deadzoneH : Math.round(vh * 0.3);
      var ease = (opts.ease > 0) ? Math.min(1, opts.ease) : 0.12;
      // deadzone edges in world coordinates (box centered in the view)
      var left = camFX + (vw - dzw) / 2;
      var right = left + dzw;
      var top = camFY + (vh - dzh) / 2;
      var bottom = top + dzh;
      // where the camera WANTS to be: just far enough that the target is
      // back inside the box
      var tx = camFX, ty = camFY;
      if (px < left) tx -= left - px;
      else if (px > right) tx += px - right;
      if (py < top) ty -= top - py;
      else if (py > bottom) ty += py - bottom;
      // clamp to the room (small rooms center, equal rooms pin at 0)
      tx = roomW <= vw ? (roomW - vw) / 2 : Math.max(0, Math.min(roomW - vw, tx));
      ty = roomH <= vh ? (roomH - vh) / 2 : Math.max(0, Math.min(roomH - vh, ty));
      // ease toward it; settle exactly when close (kills sub-pixel drift)
      camFX += (tx - camFX) * ease;
      camFY += (ty - camFY) * ease;
      if (Math.abs(tx - camFX) < 0.05) camFX = tx;
      if (Math.abs(ty - camFY) < 0.05) camFY = ty;
      camX = Math.round(camFX);
      camY = Math.round(camFY);
    },
    // Instantly center the camera on the target (clamped) — use on spawns and
    // room transitions so followCamera doesn't glide across the whole room.
    snapCamera: function (px, py, roomW, roomH) {
      var vw = bufW > 0 ? bufW : (viewW > 0 ? viewW : canvas.width);
      var vh = bufH > 0 ? bufH : (viewH > 0 ? viewH : canvas.height);
      if (!(vw > 0) || !(vh > 0)) return;
      camFX = roomW <= vw ? (roomW - vw) / 2 : Math.max(0, Math.min(roomW - vw, px - vw / 2));
      camFY = roomH <= vh ? (roomH - vh) / 2 : Math.max(0, Math.min(roomH - vh, py - vh / 2));
      camX = Math.round(camFX);
      camY = Math.round(camFY);
    },
    // The letterboxed game rect in screen pixels: {ox,oy,scale,w,h,designH}.
    viewRect: function () { return viewRect(); },
    // Does a sprite with this name exist in the project? Lets game code pick
    // art with graceful fallbacks, e.g.:
    //   var idle = screen.hasSprite("hero_idle") ? "hero_idle" : "hero";
    // Checks the injected defs (reliable from init() onward, before images
    // finish decoding); "name.N" explicit-frame suffixes count as their base.
    hasSprite: function (name) {
      name = skinned(name);
      if (spriteBehavior[name] !== undefined || spriteStore[name]) return true;
      var dot = name.lastIndexOf(".");
      return dot > 0 && spriteBehavior[name.slice(0, dot)] !== undefined;
    },
    // Clip all following draws to a WORLD-space rect (camera applies, like
    // every coordinate draw) until clearClip(). Nestable. The engine releases
    // any clips still open at the end of draw(), so forgetting clearClip
    // can't blank the next frame. Classic use — a fill level:
    //   screen.drawSprite("rocket", x, y);            // normal
    //   screen.setClip(x, fillTop, w, fillH);
    //   screen.drawSprite("rocket", x, y, w, h, "#f0f"); // tinted, clipped
    //   screen.clearClip();
    setClip: function (x, y, w, h) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(vx(x), y - camY, w, h);
      ctx.clip();
      clipDepth++;
    },
    clearClip: function () {
      if (clipDepth > 0) { ctx.restore(); clipDepth--; applyGfx(ctx); } // v3.47: effects set inside the clip survive it
    },
    // What the editor knows about a sprite: {width, height, frames, fps} —
    // null if it doesn't exist. Read art metadata instead of hardcoding it
    // (e.g. time a play-once effect from its own frame count and fps).
    // v3.43 — PIXEL-PERFECT sprite collision: do the opaque pixels of sprite
    // A drawn at (ax,ay) and sprite B at (bx,by) overlap? Native size (no
    // scale/rotation); "name.N" picks an explicit frame, a plain name uses
    // the current animation frame. Bounding boxes are tested first, so it is
    // cheap when the two are apart. This is the Atari/arcade "hardware
    // collision" games relied on (Miner 2049er: Bob vs mutants).
    spritesOverlap: function (a, ax, ay, b, bx, by) {
      var fa = getSpriteFrame(skinned(a, true)), fb = getSpriteFrame(skinned(b, true)); // v3.56: hits may use another skin
      if (!fa || !fb) return false;
      ax = Math.round(ax); ay = Math.round(ay); bx = Math.round(bx); by = Math.round(by);
      var x0 = Math.max(ax, bx), y0 = Math.max(ay, by);
      var x1 = Math.min(ax + GW(fa), bx + GW(fb)), y1 = Math.min(ay + GH(fa), by + GH(fb));   // v3.77 game pixels
      if (x0 >= x1 || y0 >= y1) return false;
      for (var y = y0; y < y1; y++) {
        for (var x = x0; x < x1; x++) {
          var pa = gamePixel(fa, x - ax, y - ay);
          if (!pa || !pa[3]) continue;
          var pb = gamePixel(fb, x - bx, y - by);
          if (pb && pb[3]) return true;
        }
      }
      return false;
    },
    spriteInfo: function (name) {
      var s = spriteStore[skinned(name)];
      if (!s || !s.frames.length) return null;
      return { width: GW(s.frames[0]), height: GH(s.frames[0]), frames: s.frames.length, fps: s.fps, detail: s.detail || 1 };   // v3.77 game pixels + detail
    },
    drawSprite: function (name, x, y, w, h, tint) {
      dbgDraws.sprites++;
      var f = getSpriteFrame(skinned(name)); // v3.56 skins
      if (!f) {
        if (!missingSprites[name]) { missingSprites[name] = true; post("warn", "Unknown sprite: " + (skin ? skin + "_" + name + " / " + name : name)); }
        return;
      }
      if (w === undefined || w === null) { w = GW(f); }   // v3.77: game size, all of the art's detail
      if (h === undefined || h === null) { h = w / GW(f) * GH(f); }
      if (tint) { f = tintedFrame(f, tint); } // recolour this draw (multiply, alpha preserved)
      x = vx(x); y -= camY; // world -> view (no-op when camera unset; v3.54 wraps)
      strictNote(y, h);     // v3.65 strict machine: sprites per line
      ctx.imageSmoothingEnabled = false;
      if (drawScaleX !== 1 || drawScaleY !== 1 || drawRot !== 0) {
        // rotate + scale around the sprite's own center so flips/turns don't
        // move it. scale is innermost (flip first, then rotate the flipped art).
        ctx.save();
        ctx.translate(x + w / 2, y + h / 2);
        if (drawRot !== 0) ctx.rotate(drawRot);
        if (drawScaleX !== 1 || drawScaleY !== 1) ctx.scale(drawScaleX, drawScaleY);
        ctx.drawImage(f, -w / 2, -h / 2, w, h);
        ctx.restore();
      } else {
        ctx.drawImage(f, x, y, w, h);
      }
    },
    // ---- text (bitmap fonts, roadmap §19) --------------------------------
    // Draw a string in a Library font. Glyphs are white cells recoloured by
    // the tint (same multiply path as drawSprite). Proportional fonts advance by
    // each glyph's own width; fixed fonts step one cell. "\n" starts a new
    // line. v3.50: omit the font name and the SYSTEM font is used (8 px
    // monospace) — never one of the user's Library fonts. Unknown glyphs
    // advance a space. Honours setDrawScale + the camera. Returns the pen x.
    //   screen.print("SCORE " + score, 8, 8, "#ff0", "Minecraft");
    //   var w = screen.textWidth(msg, "Minecraft");         // to centre it
    //   screen.print(msg, (view.w - w) / 2, y, "#fff");     // system font
    print: function (str, x, y, tint, font) {
      dbgDraws.text++;
      if (font == null || font === "") return printSystem(String(str), x, y, tint); // v3.50
      var fnt = fontStore[String(font)];
      if (!fnt) {
        var key = font != null ? String(font) : "(default)";
        if (!missingFonts[key]) { missingFonts[key] = true; post("warn", "Unknown font: " + key); }
        return x;
      }
      str = String(str);
      var cx = x, cy = y;
      for (var i = 0; i < str.length; i++) {
        var chc = str[i];
        if (chc === "\n") { cx = x; cy += fnt.cellH + fnt.tracking; continue; }
        var idx = fnt.map[chc];
        if (idx == null) { cx += fnt.space + fnt.tracking; continue; }
        var cell = fnt.cells[idx];
        if (cell) {
          var g = tint ? tintedFrame(cell, tint) : cell;
          var dx = vx(cx), dy = cy - camY;
          ctx.imageSmoothingEnabled = !fnt.pixelFont; // smooth fonts scale with real interpolation, not nearest-neighbor
          if (drawScaleX !== 1 || drawScaleY !== 1) {
            ctx.save();
            ctx.translate(dx + fnt.cellW / 2, dy + fnt.cellH / 2);
            ctx.scale(drawScaleX, drawScaleY);
            ctx.drawImage(g, -fnt.cellW / 2, -fnt.cellH / 2);
            ctx.restore();
          } else {
            ctx.drawImage(g, dx, dy);
          }
        }
        var adv = fnt.mode === "fixed" ? fnt.cellW : (fnt.widths[idx] != null ? fnt.widths[idx] : fnt.cellW);
        cx += adv + fnt.tracking;
      }
      return cx;
    },
    // Pixel width of a string in a font (widest line; no trailing tracking).
    textWidth: function (str, font) {
      if (font == null || font === "") return systemTextWidth(String(str)); // v3.50
      var fnt = fontStore[String(font)];
      if (!fnt) return 0;
      str = String(str);
      var max = 0, line = 0;
      for (var i = 0; i < str.length; i++) {
        var chc = str[i];
        if (chc === "\n") { if (line > max) max = line; line = 0; continue; }
        var idx = fnt.map[chc];
        var adv = idx == null ? fnt.space : (fnt.mode === "fixed" ? fnt.cellW : (fnt.widths[idx] != null ? fnt.widths[idx] : fnt.cellW));
        line += adv + fnt.tracking;
      }
      if (line > max) max = line;
      return max > 0 ? max - fnt.tracking : 0;
    },
    // v3.60 SPRITE FONTS: turn one of the project's own sprites into a font
    // for screen.print. Each frame of the sprite is one letter, in the order
    // of charset. Draw the sheet white/grey to recolour it with print's tint,
    // or in colour and print with no tint to keep its own colours.
    //   screen.makeFont("hiscore", "fontGrey", "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,");
    //   screen.print("ADM", 40, 60, null, "hiscore");
    // opts: { tracking: 1 (gap between letters), fixed: true (every letter
    // one frame wide; default: each letter as wide as its own pixels),
    // space: width of " " }. Returns true when the sprite was found.
    makeFont: function (name, spriteName, charset, opts) {
      opts = opts || {};
      var spr = spriteStore[skinned(String(spriteName))];
      if (!spr) { post("warn", "makeFont: no sprite " + spriteName); return false; }
      var cs = String(charset || ""), cells = [], widths = [], map = {};
      for (var i = 0; i < cs.length && i < spr.frames.length; i++) {
        var cell = spr.frames[i];
        cells.push(cell); map[cs[i]] = i;
        var w = cell.width;
        if (!opts.fixed) {
          // proportional: as wide as the right-most lit column
          var d = cell.getContext("2d").getImageData(0, 0, cell.width, cell.height).data, right = -1;
          for (var py = 0; py < cell.height; py++) for (var px = 0; px < cell.width; px++) if (d[(py * cell.width + px) * 4 + 3] > 0 && px > right) right = px;
          w = right + 1 || Math.ceil(cell.width / 2);
        }
        widths.push(w);
      }
      fontStore[String(name)] = {
        cells: cells, map: map, charset: cs, widths: widths, cellW: spr.width, cellH: spr.height,
        mode: opts.fixed ? "fixed" : "proportional",
        tracking: opts.tracking == null ? 1 : opts.tracking,
        space: opts.space != null ? opts.space : spr.width,
        pixelFont: true,
      };
      return true;
    },
    // {cellW, cellH, mode, tracking, chars} — null if the font isn't loaded.
    fontInfo: function (font) {
      if (font == null || font === "") return { cellW: SYS_PRINT_W, cellH: SYS_PRINT_PX, mode: "system", tracking: 0, chars: 95 }; // v3.50
      var fnt = fontStore[String(font)];
      if (!fnt) return null;
      return { cellW: fnt.cellW, cellH: fnt.cellH, mode: fnt.mode, tracking: fnt.tracking, chars: fnt.charset.length };
    },
    hasFont: function (name) { return name == null || name === "" ? true : !!fontStore[String(name)]; }, // v3.50: no name = the system font, always there
    drawMap: function (name, x, y, w, h, layer) {
      var m = mapStore[String(name)];
      if (!m) {
        if (!missingMaps[name]) { missingMaps[name] = true; post("warn", "Unknown map: " + name); }
        return;
      }
      dbgDraws.maps++;
      if (dbgMapsDrawn.length < 8 && dbgMapsDrawn.indexOf(String(name)) < 0) dbgMapsDrawn.push(String(name));
      // §32: x/y default to this map's own GRID ORIGIN. A map whose grid is a
      // sub-region of the screen (a framed playfield) then draws correctly from
      // drawMap(name) alone, with the position living in the map data instead
      // of being retyped as magic numbers at every call site.
      if (x === undefined || x === null) { x = m.originX || 0; }
      if (y === undefined || y === null) { y = m.originY || 0; }
      if (w === undefined || w === null) { w = m.width * m.block_width; }
      if (h === undefined || h === null) { h = m.height * m.block_height; }
      x = vx(x); y -= camY; // world -> view (no-op when camera unset; v3.54 wraps)
      ctx.imageSmoothingEnabled = false;
      // Cull to the visible cell range: only cells whose rect intersects the
      // draw target (the buffer in setBuffer mode). A 48x30 room costs the
      // same as the 16x10 slice of it that's on screen.
      var cellW = w / m.width, cellH = h / m.height;
      // target extents in DESIGN units (the buffer context is transformed by
      // the density, so its canvas.width is physical, not design)
      var tW = (buf && ctx === bctx) ? bufW : ctx.canvas.width;
      var tH = (buf && ctx === bctx) ? bufH : ctx.canvas.height;
      var cMin = Math.max(0, Math.floor(-x / cellW));
      var cMax = Math.min(m.width - 1, Math.ceil((tW - x) / cellW));
      var rMin = Math.max(0, Math.floor(-y / cellH));
      var rMax = Math.min(m.height - 1, Math.ceil((tH - y) / cellH));
      for (var r = rMin; r <= rMax; r++) {
        for (var c = cMin; c <= cMax; c++) {
          var st = m.stackIdx(c, r); // occupant INDICES bottom→top (STACKING)
          if (!st.length) continue;
          // snap each tile's edges to integer pixels so tile c's right edge
          // exactly equals tile c+1's left edge — no hairline gap between tiles
          var x0 = Math.round(x + (c * w) / m.width);
          var x1 = Math.round(x + ((c + 1) * w) / m.width);
          var y0 = Math.round(y + (r * h) / m.height);
          var y1 = Math.round(y + ((r + 1) * h) / m.height);
          for (var i = 0; i < st.length; i++) {
            // v3.41: one resolve call per occupant — name, visibility, frame,
            // tint, draw rect and transform, all against ONE index space.
            var d = m.occDraw(c, r, i, x0, y0, x1, y1);
            if (!d) continue; // empty, hidden (showWhen), or no frame
            // layer filter is PER OCCUPANT: "front" draws only front occupants;
            // "back" skips front ones; omit = all. So a stacked cell can put a
            // solid wall behind the player and a "front" vine over them:
            //   drawMap(m,...,"back"); drawSprite(hero); drawMap(m,...,"front");
            // Since v3.41 layer is its OWN axis, so a tile can be solid AND
            // draw on the front pass — previously unauthorable.
            if (layer) {
              if (layer === "front" ? d.layer !== "front" : d.layer === "front") continue;
            }
            var rc = d.rect;
            if (!d.xform) {
              ctx.drawImage(d.frame, rc[0], rc[1], rc[2], rc[3]);
            } else {
              // §20 flip/rotate: transform about the draw rect's CENTRE so the
              // tile turns in place. Rotation is applied before mirroring, so
              // "rotate 90 + flip h" reads the way a tile-kit author expects.
              var cx = rc[0] + rc[2] / 2, cy = rc[1] + rc[3] / 2;
              ctx.save();
              ctx.translate(cx, cy);
              if (d.xform.rot) ctx.rotate(d.xform.rot * Math.PI / 180);
              ctx.scale(d.xform.fx, d.xform.fy);
              ctx.drawImage(d.frame, -rc[2] / 2, -rc[3] / 2, rc[2], rc[3]);
              ctx.restore();
            }
          }
        }
      }
      // FREE DECOR OBJECTS (roadmap 13b): sprites placed at pixel coords and
      // drawn at NATIVE size on top of the tiles. Positions are in the map's
      // own pixel space; they scale with the map (sx/sy = 1 in the usual
      // full-size draw) so decor stays pinned to the tiles at any draw size.
      // Skipped on the "back" pass so a back/front split draws each decor once
      // (with the front pass, i.e. above the tiles).
      // v3.41 (§3.2): decor now honours its own LAYER. Before, every drawn
      // object was skipped on the back pass and painted with the front one, so
      // "decor behind the player" was impossible — tiles could layer, objects
      // could not. An object with layer:"back" now draws on the back pass.
      var dec = m._decor;
      if (dec && dec.length) {
        var sx = w / (m.width * m.block_width);
        var sy = h / (m.height * m.block_height);
        for (var oi = 0; oi < dec.length; oi++) {
          var ob = dec[oi];
          // per-object layer filter, mirroring the tile pass above. Default is
          // "front" — today's behaviour — so nothing existing moves.
          var obLayer = ob.layer === "back" ? "back" : "front";
          if (layer && (layer === "front" ? obLayer !== "front" : obLayer === "front")) continue;
          // runtime hide/remove — skip objects the game has taken off the map
          var obs = (m._objState && ob.id != null) ? m._objState[ob.id] : null;
          if (obs && (obs.hidden || obs.removed)) continue;
          var of = getSpriteFrame((obs && obs.sprite) || ob.sprite);   // v3.43 setObjectSprite
          if (!of) continue;
          var otn = (obs && obs.tint) || ob.tint;                         // v3.43 setObjectTint
          if (otn) of = tintedFrame(of, otn);
          var odx = Math.round(x + ((obs && obs.x != null) ? obs.x : (ob.x || 0)) * sx);   // v3.43 moveObject
          var ody = Math.round(y + ((obs && obs.y != null) ? obs.y : (ob.y || 0)) * sy);
          // per-object draw size (editor W/H, roadmap 13b follow-up) — 0/absent = native
          var odw = ob.w > 0 ? ob.w : GW(of);   // v3.77
          var odh = ob.h > 0 ? ob.h : GH(of);
          var dw = Math.round(odw * sx), dh = Math.round(odh * sy);
          // runtime rotation/flip (setObjectRotation / setObjectFlip) — around
          // the object's own centre, same maths as drawSprite
          var orot = obs && obs.rot ? obs.rot : 0;
          var ofx = obs && obs.flipX ? -1 : 1, ofy = obs && obs.flipY ? -1 : 1;
          if (orot || ofx !== 1 || ofy !== 1) {
            ctx.save();
            ctx.translate(odx + dw / 2, ody + dh / 2);
            if (orot) ctx.rotate(orot * Math.PI / 180);
            if (ofx !== 1 || ofy !== 1) ctx.scale(ofx, ofy);
            ctx.drawImage(of, -dw / 2, -dh / 2, dw, dh);
            ctx.restore();
          } else {
            ctx.drawImage(of, odx, ody, dw, dh);
          }
        }
      }
    }
  };
  var drawScaleX = 1;
  var drawScaleY = 1;
  var drawRot = 0; // radians; set by screen.setDrawRotation(deg), reset per draw by the game
  // v3.47 modern-effects state (setAlpha / setGlow / setBlend). Kept in vars
  // and pushed onto the context, because ctx swaps between the window canvas
  // and the buffer and save/restore pairs must not lose it.
  var fxAlpha = 1, fxGlowColor = null, fxGlowBlur = 0, fxBlend = "source-over";
  var fxWarned = {}; // warn once per bad blend mode / colour, not 60 times a second
  var fxLine = 1;    // v3.49 setLineWidth
  var xfDepth = 0;   // v3.49 open pushTransform()s (released after each draw())
  var pathCache = {}, pathCacheN = 0; // v3.49 drawPath: SVG path string → Path2D
  // v3.49 polygon path from [x,y,x,y...] or [[x,y],...] (Python lists too)
  function polyPath(points, open) {
    if (points && typeof points.toJs === "function") points = points.toJs();
    var pts = [];
    for (var i = 0; points && i < points.length; i++) {
      var v = points[i];
      if (v && typeof v.toJs === "function") v = v.toJs();
      if (Array.isArray(v)) { pts.push(Number(v[0]) || 0, Number(v[1]) || 0); } else pts.push(Number(v) || 0);
    }
    if (pts.length < 4) return false;
    ctx.beginPath();
    ctx.moveTo(vx(pts[0]), pts[1] - camY);
    for (var k = 2; k + 1 < pts.length; k += 2) ctx.lineTo(vx(pts[k]), pts[k + 1] - camY);
    if (!open) ctx.closePath();
    return true;
  }
  var BLEND_MODES = { normal: "source-over", add: "lighter", lighter: "lighter", multiply: "multiply", screen: "screen", overlay: "overlay", darken: "darken", lighten: "lighten", difference: "difference" };
  // canvas shadowBlur ignores the transform, so convert design px → canvas px
  function fxScale(c) {
    try { var t = c.getTransform(); return Math.sqrt(t.a * t.a + t.b * t.b) || 1; } catch (e) { return (buf && c === bctx) ? bufD : 1; }
  }
  function applyGfx(c) {
    if (!c) return;
    c.globalAlpha = fxAlpha;
    c.globalCompositeOperation = fxBlend;
    if (fxGlowColor && fxGlowBlur > 0) { c.shadowColor = fxGlowColor; c.shadowBlur = fxGlowBlur * fxScale(c); c.shadowOffsetX = 0; c.shadowOffsetY = 0; }
    else { c.shadowColor = "rgba(0,0,0,0)"; c.shadowBlur = 0; }
    c.lineWidth = fxLine;
    c.lineCap = fxLine > 1 ? "round" : "butt";
    c.lineJoin = fxLine > 1 ? "round" : "miter";
  }
  function resetGfx() {
    fxAlpha = 1; fxGlowColor = null; fxGlowBlur = 0; fxBlend = "source-over"; fxLine = 1;
    applyGfx(mainCtx); if (bctx) applyGfx(bctx);
  }
  // gradient stops: colours spread evenly, or [pos, colour] pairs; a single
  // array (or a Python list) of either also works.
  function addStops(g, list, who) {
    if (list.length === 1 && list[0] && typeof list[0] === "object" && typeof list[0].addColorStop !== "function") {
      list = list[0];
      if (list && typeof list.toJs === "function") list = list.toJs();
    }
    list = Array.prototype.slice.call(list || []);
    if (!list.length) list = ["#ffffff", "#000000"];
    if (list.length === 1) list = [list[0], list[0]];
    for (var i = 0; i < list.length; i++) {
      var s = list[i];
      if (s && typeof s.toJs === "function") s = s.toJs();
      var pos = list.length > 1 ? i / (list.length - 1) : 0, col = s;
      if (Array.isArray(s)) { pos = Math.max(0, Math.min(1, Number(s[0]) || 0)); col = s[1]; }
      try { g.addColorStop(pos, String(col)); } catch (e) { if (!fxWarned["c:" + col]) { fxWarned["c:" + col] = true; post("warn", "screen." + who + ': "' + col + '" is not a colour — skipped'); } }
    }
  }
  var clipDepth = 0; // open setClip() rects (released after each draw())
  // camera offset (setCamera) + opt-in offscreen framebuffer (setBuffer).
  // camFX/camFY are the FLOAT camera position used by followCamera's easing;
  // camX/camY are the rounded values every draw call actually subtracts.
  var camX = 0, camY = 0;
  var camFX = 0, camFY = 0;
  var wrapW = 0; // v3.54 setWorldWrap: world loop width in px (0 = off)
  var skin = "", hitSkin = null; // v3.56 setSkin: sprite name prefix for drawing / for hits
  var shakeStrength = 0, shakeLeft = 0, shakeTotal = 0, shakeX = 0, shakeY = 0; // v3.57 screen.shake
  // v3.56: the sprite a name means under the current skin ("ship.5" -> "orig_ship.5"),
  // or the name itself when the skin has no such sprite (fallback).
  function skinned(name, forHits) {
    name = String(name);
    var sk = forHits && hitSkin !== null ? hitSkin : skin;
    if (!sk) return name;
    var base = name, suffix = "";
    var dot = name.lastIndexOf(".");
    if (dot > 0 && /^\d+$/.test(name.slice(dot + 1))) { base = name.slice(0, dot); suffix = name.slice(dot); }
    var cand = sk + "_" + base;
    return (spriteStore[cand] || spriteBehavior[cand] !== undefined) ? cand + suffix : name;
  }
  // v3.54: world x -> view x. With a world wrap, pick the copy nearest the
  // view: the cut sits in the middle of the part of the loop that is off screen.
  function vx(x) {
    var d = x - camX;
    // v3.58: inside pushTransform the numbers are LOCAL (round the transform's
    // origin, which already wrapped), so they must not wrap a second time
    if (wrapW > 0 && xfDepth === 0) {
      var vw = bufW > 0 ? bufW : (viewW > 0 ? viewW : (canvas ? canvas.width : 0));
      if (wrapW > vw) {
        d = ((d % wrapW) + wrapW) % wrapW;
        if (d >= vw + (wrapW - vw) / 2) d -= wrapW;
      }
    }
    return d;
  }
  var layerTints = {}; // v3.54 tintLayers: mapName -> colour
  // v3.65 STRICT machine: sprites per screen line / on screen, counted per frame
  var strictRules = null, strictLines = null, strictCount = 0, strictWarnAt = 0;
  function strictNote(y, h) {
    if (!strictRules) return;
    strictCount++;
    if (!strictRules.spritesPerLine) return;
    var H = strictLines.length, a = Math.max(0, Math.floor(y)), b = Math.min(H, Math.ceil(y + h));
    for (var i = a; i < b; i++) strictLines[i]++;
  }
  function strictEndFrame() {
    if (!strictRules) return;
    var worst = 0, line = 0;
    for (var i = 0; i < strictLines.length; i++) { if (strictLines[i] > worst) { worst = strictLines[i]; line = i; } strictLines[i] = 0; }
    var now = Date.now(), name = (window.settings && window.settings.machine) || "machine";
    if (now >= strictWarnAt) {
      var msg = null;
      if (strictRules.spritesPerLine && worst > strictRules.spritesPerLine) {
        msg = "STRICT " + name + ": " + worst + " sprites on screen line " + line + " — the hardware shows " + strictRules.spritesPerLine + " per line (the rest would flicker or vanish)";
      } else if (strictRules.spritesOnScreen && strictCount > strictRules.spritesOnScreen) {
        msg = "STRICT " + name + ": " + strictCount + " sprites on screen — the hardware holds " + strictRules.spritesOnScreen;
      }
      if (msg) { post("warn", msg); strictWarnAt = now + 3000; }
    }
    strictCount = 0;
  }
  // v3.63 PALETTE SWAP: name -> { cols: [[r,g,b]...], ver }; keys = the
  // source colours that stand for colour 1, 2, 3... in a palette sprite.
  var palettes = {}, paletteKeys = null, paletteKeyVer = 0;
  function cssRGB(c) {
    var g = cssRGB.g || (cssRGB.g = document.createElement("canvas").getContext("2d"));
    g.fillStyle = "#000"; g.fillStyle = String(c);
    var v = g.fillStyle;                     // normalised: "#rrggbb" or "rgba(...)"
    if (v.charAt(0) === "#") return [parseInt(v.substr(1, 2), 16), parseInt(v.substr(3, 2), 16), parseInt(v.substr(5, 2), 16)];
    var m = v.match(/[\d.]+/g) || [0, 0, 0];
    return [+m[0], +m[1], +m[2]];
  }
  function getPaletteKeys() {
    if (!paletteKeys) paletteKeys = ["#555555", "#aaaaaa", "#ffffff"].map(cssRGB);
    return paletteKeys;
  }
  var buf = null, bctx = null, bufW = 0, bufH = 0;
  var bufD = 0, bufAuto = true, bufFixed = 1; // rasterization density (see applyDensity)

  // Design resolution set via screen.setView(w,h); 0 = unset (HUD then anchors
  // to the whole canvas at a 200px-tall design scale). viewRect() letterboxes
  // that design box into the canvas — the same min-fit math a game uses to
  // center its view — so the HUD lines up with the game and scales with size.
  // viewPA = PIXEL ASPECT (v3.23): how wide each design pixel displays vs its
  // height. 1 = square (default). 2 = the classic fat-pixel look (Atari 160-
  // wide modes, C64 multicolour): the buffer stays square-pixel internally —
  // art, maps, collision all live in clean logical pixels — and only the final
  // blit stretches X. scale = vertical px scale; scaleX = scale * viewPA.
  var viewW = 0, viewH = 0, viewPA = 1;
  function viewRect() {
    if (viewW > 0 && viewH > 0) {
      // v3.71 DISPLAY: aspect "stretch" fills the window; "4:3" shapes the
      // picture 4:3 whatever the pixel aspect; integer scaling rounds the
      // scale down to whole multiples (sharpest pixels, bigger borders).
      if (dispAspect === "stretch") {
        return { ox: 0, oy: 0, scale: canvas.height / viewH, scaleX: canvas.width / viewW, w: canvas.width, h: canvas.height, designH: viewH, pixelAspect: (canvas.width / viewW) / (canvas.height / viewH) };
      }
      var pa = dispAspect === "4:3" ? (viewH * 4 / 3) / viewW : viewPA;
      var effW = viewW * pa;
      var sc = Math.min(canvas.width / effW, canvas.height / viewH);
      if (dispInteger && sc >= 1) sc = Math.floor(sc);
      return { ox: Math.round((canvas.width - effW * sc) / 2), oy: Math.round((canvas.height - viewH * sc) / 2), scale: sc, scaleX: sc * pa, w: effW * sc, h: viewH * sc, designH: viewH, pixelAspect: pa };
    }
    var s0 = canvas.height / 200 || 1;
    return { ox: 0, oy: 0, scale: s0, scaleX: s0, w: canvas.width, h: canvas.height, designH: 200, pixelAspect: 1 };
  }

  // The buffer's physical resolution is design size × an integer DENSITY.
  // A transform on the buffer context means the game keeps drawing in design/
  // world units while sprites rasterize at density× — high-res art keeps its
  // detail. AUTO tracks the window scale (re-checked each frame; realloc is a
  // guarded no-op) so the game is always as crisp as the window allows;
  // density 1 gives true chunky design pixels. Resizing a canvas resets its
  // context state, so transform + smoothing are re-applied after realloc.
  function applyDensity() {
    if (!buf) return;
    var d = bufFixed;
    if (bufAuto) {
      var sc = Math.min(canvas.width / (bufW * viewPA), canvas.height / bufH);
      d = Math.min(8, Math.max(1, Math.ceil(sc || 1)));
    }
    if (d === bufD) return;
    bufD = d;
    buf.width = bufW * d;
    buf.height = bufH * d;
    bctx = buf.getContext("2d");
    bctx.setTransform(d, 0, 0, d, 0, 0);
    bctx.imageSmoothingEnabled = false;
  }

  // Blit the offscreen buffer to the window canvas, letterboxed (min-fit,
  // centered), nearest-neighbour so pixels stay chunky. Bars are black.
  function presentBuffer() {
    var vr = viewRect();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    var k = buf.width ? vr.w / buf.width : 1; // v3.57 screen.shake: offset the whole picture
    ctx.drawImage(buf, 0, 0, buf.width, buf.height, vr.ox + shakeX * k, vr.oy + shakeY * k, vr.w, vr.h);
  }

  // ---- v3.71 DISPLAY: filters, integer scaling, aspect, screenshots ------
  // The host (the Pixelkade Launcher) sets window.__PIXELCADE_DISPLAY =
  // { filter, integer, aspect } before this script; games may also call
  // screen.setFilter(name). Filters run as one WebGL pass over the finished
  // frame, lined up with the game's own pixels: "scanlines", "crt" (curve,
  // glow, colour mask, vignette), "lcd" (handheld pixel grid); "" = off.
  var FILTERS = { "": 0, scanlines: 1, crt: 2, lcd: 4 };
  // v3.73: each filter's settings. line = thickness of the dark line (0-0.9
  // of a game pixel), dark = how dark it is (0-1), lineColor = what it fades
  // to, beam = bright pixels swell over the line (CRT), bloom = glow amount
  // (0-1.5), bloomSize = glow reach in game pixels, mask = aperture grille,
  // curve = screen curvature, vignette = darker corners, bright = overall.
  var FX_DEFAULTS = {
    scanlines: { line: 0.4, dark: 0.55, lineColor: "#000000", beam: 0, bloom: 0, bloomSize: 1.5, mask: 0, curve: 0, vignette: 0, bright: 1.05 },
    crt: { line: 0.5, dark: 0.75, lineColor: "#000000", beam: 0.6, bloom: 0.45, bloomSize: 1.5, mask: 0.3, curve: 0.06, vignette: 0.35, bright: 1.2 },
    lcd: { line: 0.22, dark: 0.45, lineColor: "#000000", beam: 0, bloom: 0, bloomSize: 1, mask: 0, curve: 0, vignette: 0, bright: 1.0 },
  };
  function fxNum(v, d, lo, hi) { v = Number(v); return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; }
  function fxParams(name) {
    var d = FX_DEFAULTS[name] || FX_DEFAULTS.scanlines;
    var o = (dispCfg.fx && dispCfg.fx[name]) || {};
    return {
      line: fxNum(o.line, d.line, 0, 0.9), dark: fxNum(o.dark, d.dark, 0, 1), beam: fxNum(o.beam, d.beam, 0, 1),
      lineColor: /^#[0-9a-f]{6}$/i.test(o.lineColor || "") ? o.lineColor : d.lineColor,
      bloom: fxNum(o.bloom, d.bloom, 0, 1.5), bloomSize: fxNum(o.bloomSize, d.bloomSize, 0.5, 4), mask: fxNum(o.mask, d.mask, 0, 1),
      curve: fxNum(o.curve, d.curve, 0, 0.25), vignette: fxNum(o.vignette, d.vignette, 0, 1), bright: fxNum(o.bright, d.bright, 0.5, 2),
    };
  }
  var dispCfg = window.__PIXELCADE_DISPLAY || {};
  var dispFilter = FILTERS[dispCfg.filter] ? dispCfg.filter : "";
  var dispInteger = !!dispCfg.integer;
  var dispAspect = dispCfg.aspect === "4:3" || dispCfg.aspect === "stretch" ? dispCfg.aspect : "original";
  var fx = null; // { cv, gl, prog, tex, loc } once a filter is first used; false if WebGL is unavailable
  function fxInit() {
    var cv = document.createElement("canvas");
    cv.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2";
    var gl = cv.getContext("webgl", { premultipliedAlpha: false, preserveDrawingBuffer: false });
    if (!gl) return false;
    var vs = "attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
    // v3.73: one shader, tunable (Kevin: the CRT looked fake): lines with
    // their own thickness / darkness / colour, a beam that swells on bright
    // pixels, bloom (a glow that spills into the lines), aperture-grille
    // mask, curvature, vignette and brightness. Values: FX_DEFAULTS below,
    // overridden by __PIXELCADE_DISPLAY.fx[filter] or screen.setFx().
    var fs = [
      "#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n",
      "uniform sampler2D t;uniform vec2 res;uniform vec4 rect;uniform vec2 grid;uniform float mode;varying vec2 v;",
      "uniform float uLine,uDark,uBloom,uRad,uMask,uCurve,uVig,uBright,uBeam;uniform vec3 uLineCol;",
      "void main(){vec2 px=v*res;vec2 g=(px-rect.xy)/rect.zw;",
      "if(g.x<0.||g.x>1.||g.y<0.||g.y>1.){gl_FragColor=vec4(texture2D(t,v).rgb,1.);return;}",   // outside the game (letterbox, bezel): as drawn
      "if(uCurve>0.){vec2 c=g*2.-1.;c*=1.+uCurve*vec2(c.y*c.y,c.x*c.x);g=c*.5+.5;",
      "if(g.x<0.||g.x>1.||g.y<0.||g.y>1.){gl_FragColor=vec4(0.,0.,0.,1.);return;}}",   // the curved glass's corners
      "vec2 uv=(rect.xy+g*rect.zw)/res;vec3 col=texture2D(t,uv).rgb;vec2 cell=rect.zw/grid;",
      // bloom: a ring of samples about uRad game pixels out; only the bright part glows
      "vec3 glow=vec3(0.);if(uBloom>0.){vec2 r=uRad*cell/res;for(int i=0;i<12;i++){float a=float(i)*.5236;vec2 o=vec2(cos(a),sin(a))*r;",
      "glow+=texture2D(t,uv+o).rgb+texture2D(t,uv+o*.5).rgb;}glow/=24.;glow=max(glow-.18,0.)*1.25;}",
      "float ry=fract(g.y*grid.y);float rx=fract(g.x*grid.x);float aa=.5/max(cell.y,1.);",
      "if(mode<3.5){",   // scanlines (1) and CRT (2): horizontal lines
      "float lum=dot(col,vec3(.3,.59,.11));float h=.5*(1.-uLine*(1.-uBeam*lum));",
      "float soft=aa+(mode>1.5?.12:0.);float prof=1.-smoothstep(h-soft,h+soft,abs(ry-.5));",
      "if(cell.y<2.)prof=1.-uLine*.5;",   // too small for lines: just dimmer
      "vec3 gap=mix(col,uLineCol,uDark);col=mix(gap,col,prof);",
      "if(mode>1.5&&uMask>0.){float m=mod(floor(px.x),3.);vec3 tri=m<1.?vec3(1.,.3,.3):(m<2.?vec3(.3,1.,.3):vec3(.3,.3,1.));col*=mix(vec3(1.),tri,uMask)*(1.+uMask*.75);}",
      "}else{",   // LCD (4): a grid between the game's pixels
      "float ax=.5/max(cell.x,1.);float e=0.;",
      "if(cell.y>=2.)e=max(e,smoothstep(1.-uLine-aa,1.-uLine+aa,ry));if(cell.x>=2.)e=max(e,smoothstep(1.-uLine*.7-ax,1.-uLine*.7+ax,rx));",
      "col=mix(col,mix(col,uLineCol,uDark),e);}",
      "col+=glow*uBloom;",
      "if(uVig>0.){vec2 q=g*(1.-g);col*=mix(1.,pow(16.*q.x*q.y,.3),uVig);}",
      "gl_FragColor=vec4(col*uBright,1.);}"
    ].join("");
    function sh(type, src) { var o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; }
    var prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    var vb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var ap = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(ap);
    gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 0, 0);
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    document.body.appendChild(cv);
    var loc = {};
    ["res", "rect", "grid", "mode", "uLine", "uDark", "uBloom", "uRad", "uMask", "uCurve", "uVig", "uBright", "uBeam", "uLineCol"].forEach(function (n) { loc[n] = gl.getUniformLocation(prog, n); });
    return { cv: cv, gl: gl, loc: loc };
  }
  function postFX() {
    var mode = FILTERS[dispFilter] || 0;
    if (!mode) { if (fx) fx.cv.style.display = "none"; return; }
    if (fx === null) fx = fxInit();
    if (!fx) return; // no WebGL: the plain picture stays
    var gl = fx.gl, cv = fx.cv;
    cv.style.display = "block";
    if (cv.width !== canvas.width || cv.height !== canvas.height) { cv.width = canvas.width; cv.height = canvas.height; }
    gl.viewport(0, 0, cv.width, cv.height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
    var vr = buf ? viewRect() : null;
    gl.uniform2f(fx.loc.res, canvas.width, canvas.height);
    if (vr) { gl.uniform4f(fx.loc.rect, vr.ox, vr.oy, vr.w, vr.h); gl.uniform2f(fx.loc.grid, viewW, viewH); }
    else { gl.uniform4f(fx.loc.rect, 0, 0, canvas.width, canvas.height); gl.uniform2f(fx.loc.grid, canvas.width / 3, canvas.height / 3); }
    gl.uniform1f(fx.loc.mode, mode);
    var q = fxParams(dispFilter), lc = parseInt(q.lineColor.slice(1), 16);
    gl.uniform1f(fx.loc.uLine, q.line); gl.uniform1f(fx.loc.uDark, q.dark); gl.uniform1f(fx.loc.uBeam, q.beam);
    gl.uniform3f(fx.loc.uLineCol, ((lc >> 16) & 255) / 255, ((lc >> 8) & 255) / 255, (lc & 255) / 255);
    gl.uniform1f(fx.loc.uBloom, q.bloom); gl.uniform1f(fx.loc.uRad, q.bloomSize); gl.uniform1f(fx.loc.uMask, q.mask);
    gl.uniform1f(fx.loc.uCurve, q.curve); gl.uniform1f(fx.loc.uVig, q.vignette); gl.uniform1f(fx.loc.uBright, q.bright);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  // Screenshot for the host: the game's own pixels scaled up cleanly (no
  // filter, no letterbox) as a PNG data URL; the whole window without setBuffer.
  // ---- v3.72 BEZELS: artwork in the letterbox around the game ----------
  // __PIXELCADE_DISPLAY.bezel = "arcade" | "tv" | "handheld" ("" = plain
  // black bars). Drawn once into a cached canvas for each window size, then
  // copied every frame after the game's picture (games without setBuffer
  // fill the window, so they get none). Screenshots never include it.
  var BEZELS = { arcade: 1, tv: 1, handheld: 1 };
  var dispBezel = BEZELS[dispCfg.bezel] ? dispCfg.bezel : "";
  var bezelCache = { key: "", cv: null };
  function rr(g, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r);
    g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
  }
  function paintBezel(g, W, H, vr, style) {
    var m = Math.min(W, H), lw = Math.max(4, Math.round(m * 0.014));
    var hole = { x: vr.ox, y: vr.oy, w: vr.w, h: vr.h };
    var left = vr.ox, right = W - vr.ox - vr.w, top = vr.oy, bottom = H - vr.oy - vr.h;
    function surround(fill) {   // everything but the screen, corners rounded over the game a little
      g.beginPath(); g.rect(0, 0, W, H); rr(g, hole.x, hole.y, hole.w, hole.h, Math.round(m * 0.018));
      g.fillStyle = fill; g.fill("evenodd");
    }
    function frame(col, width, r) { g.beginPath(); rr(g, hole.x - width / 2, hole.y - width / 2, hole.w + width, hole.h + width, r); g.lineWidth = width; g.strokeStyle = col; g.stroke(); }
    g.save();
    if (style === "arcade") {
      var bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#21123a"); bg.addColorStop(1, "#0a0614");
      surround(bg);
      // side art: neon stripes rising from the bottom corners, a few stars
      g.save(); g.beginPath(); g.rect(0, 0, W, H); rr(g, hole.x - lw * 2, hole.y - lw * 2, hole.w + lw * 4, hole.h + lw * 4, 0); g.clip("evenodd");
      var cols = ["#ff3fa4", "#2ef2d0", "#ffd36b"], sw = Math.max(3, Math.round(m * 0.012));
      for (var side = 0; side < 2; side++) {
        for (var i = 0; i < 3; i++) {
          var off = (i + 1) * sw * 2.4;
          g.beginPath(); g.lineWidth = sw; g.strokeStyle = cols[i]; g.globalAlpha = 0.85;
          if (side === 0) { g.moveTo(-10, H - off); g.lineTo(Math.max(left, top) * 2.2 + off, -10); }
          else { g.moveTo(W + 10, H - off); g.lineTo(W - Math.max(right, top) * 2.2 - off, -10); }
          g.stroke();
        }
      }
      g.globalAlpha = 1; g.fillStyle = "#fff6d0";
      var seed = 7;
      for (var st = 0; st < 40; st++) {
        seed = (seed * 9301 + 49297) % 233280; var sx = seed / 233280 * W;
        seed = (seed * 9301 + 49297) % 233280; var sy = seed / 233280 * H;
        g.globalAlpha = 0.35 + (st % 3) * 0.2; g.fillRect(Math.round(sx), Math.round(sy), st % 5 ? 2 : 3, st % 5 ? 2 : 3);
      }
      g.restore();
      frame("#05030a", lw * 2, Math.round(m * 0.025));
      frame("#6b4bb0", Math.max(2, Math.round(lw / 3)), Math.round(m * 0.03));
      if (top > m * 0.08) {   // a marquee over the screen when there is room
        var fsz = Math.round(Math.min(top * 0.45, W * 0.05));
        g.font = "bold " + fsz + "px monospace"; g.textAlign = "center"; g.textBaseline = "middle";
        g.shadowColor = "#ff3fa4"; g.shadowBlur = fsz * 0.6; g.fillStyle = "#ffd36b";
        g.fillText("PIXELKADE", W / 2, top / 2); g.shadowBlur = 0;
      }
    } else if (style === "tv") {
      var wood = g.createLinearGradient(0, 0, W, H); wood.addColorStop(0, "#6b4428"); wood.addColorStop(0.5, "#4a2c18"); wood.addColorStop(1, "#5c3a21");
      surround(wood);
      g.save(); g.beginPath(); g.rect(0, 0, W, H); rr(g, hole.x, hole.y, hole.w, hole.h, 0); g.clip("evenodd");
      g.strokeStyle = "rgba(20,10,4,0.25)"; g.lineWidth = 1;
      for (var y = 3; y < H; y += 5) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(W * 0.3, y + 2, W * 0.6, y - 2, W, y + 1); g.stroke(); }
      g.restore();
      frame("#141414", lw * 3, Math.round(m * 0.05));
      frame("#2c2c2c", Math.max(2, Math.round(lw / 2)), Math.round(m * 0.06));
      if (right > m * 0.16) {   // knobs and a speaker grille beside the screen
        var cx = W - right / 2, kr = Math.min(right * 0.22, m * 0.06);
        [0.3, 0.5].forEach(function (f) {
          var ky = H * f;
          var kg = g.createRadialGradient(cx - kr * 0.3, ky - kr * 0.3, kr * 0.1, cx, ky, kr);
          kg.addColorStop(0, "#d8d2c4"); kg.addColorStop(1, "#6a655a");
          g.beginPath(); g.arc(cx, ky, kr, 0, Math.PI * 2); g.fillStyle = kg; g.fill();
          g.beginPath(); g.moveTo(cx, ky); g.lineTo(cx + kr * 0.8, ky - kr * 0.3); g.lineWidth = 2; g.strokeStyle = "#2a2620"; g.stroke();
        });
        g.fillStyle = "#2a1a0e";
        for (var sl = 0; sl < 7; sl++) g.fillRect(cx - kr, H * 0.66 + sl * kr * 0.32, kr * 2, Math.max(2, kr * 0.12));
      }
    } else if (style === "handheld") {
      var pl = g.createLinearGradient(0, 0, 0, H); pl.addColorStop(0, "#d4d0c8"); pl.addColorStop(1, "#aba79f");
      surround(pl);
      var pad = Math.round(m * 0.04);
      g.beginPath(); rr(g, hole.x - pad, hole.y - pad, hole.w + pad * 2, hole.h + pad * 2.6, Math.round(m * 0.03));
      rr(g, hole.x, hole.y, hole.w, hole.h, Math.round(m * 0.006));
      g.fillStyle = "#4a4c5c"; g.fill("evenodd");
      g.fillStyle = "#c0303c"; g.beginPath(); g.arc(hole.x - pad * 0.5, hole.y + hole.h * 0.3, Math.max(2, pad * 0.12), 0, Math.PI * 2); g.fill();
      var tsz = Math.max(8, Math.round(pad * 0.42));
      g.font = "italic bold " + tsz + "px sans-serif"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = "#c9c4d8";
      g.fillText("PIXELKADE", hole.x, hole.y + hole.h + pad * 0.85);
      if (left > m * 0.2 && right > m * 0.2) {   // a D-pad and A/B buttons when the sides have room
        var u = Math.min(left, right) * 0.16, dx = left / 2, dy = H * 0.6;
        g.fillStyle = "#2b2b33";
        g.fillRect(dx - u * 1.5, dy - u * 0.5, u * 3, u); g.fillRect(dx - u * 0.5, dy - u * 1.5, u, u * 3);
        var bx = W - right / 2;
        [[-0.9, 0.5], [0.9, -0.5]].forEach(function (o) {
          g.beginPath(); g.arc(bx + o[0] * u, dy + o[1] * u, u * 0.75, 0, Math.PI * 2); g.fillStyle = "#a3245a"; g.fill();
        });
      }
    }
    g.restore();
  }
  function drawBezel() {
    if (!dispBezel || !buf) return;
    var vr = viewRect(), W = canvas.width, H = canvas.height;
    if (vr.ox < 2 && vr.oy < 2) return;   // the game fills the window: nothing around it
    var key = [W, H, vr.ox, vr.oy, vr.w, vr.h, dispBezel].join(",");
    if (bezelCache.key !== key) {
      var cv = bezelCache.cv || document.createElement("canvas");
      cv.width = W; cv.height = H;
      var g = cv.getContext("2d"); g.clearRect(0, 0, W, H);
      try { paintBezel(g, W, H, vr, dispBezel); } catch (e) { /* plain bars */ }
      bezelCache = { key: key, cv: cv };
    }
    ctx.drawImage(bezelCache.cv, 0, 0);
  }

  // ---- v3.72 HIGH SCORES: scores.submit(points) -----------------------
  // A top-10 table per game, kept with the game's saved values (storage),
  // so the Pixelkade Launcher can show it. The player's name comes from the
  // host (window.__PIXELCADE_PLAYER), else "P1".
  //   var rank = scores.submit(G.score);   // 1-10 = made the table, 0 = didn't
  //   scores.best()  scores.top(5)  scores.clear()
  var SCORE_KEY = "__scores";
  window.scores = {
    submit: function (points, name) {
      if (trainerUsed) return 0;
      var v = Math.floor(Number(points));
      if (!isFinite(v) || v <= 0) return 0;
      var list = window.scores.top(10);
      var entry = { score: v, name: String(name || window.__PIXELCADE_PLAYER || "P1").slice(0, 12), date: new Date().toISOString().slice(0, 10) };
      var at = 0;
      while (at < list.length && list[at].score >= v) at++;
      if (at >= 10) return 0;
      list.splice(at, 0, entry);
      window.storage.save(SCORE_KEY, list.slice(0, 10));
      return at + 1;
    },
    top: function (n) {
      var l = window.storage.load(SCORE_KEY, []);
      return Array.isArray(l) ? l.slice(0, Math.max(0, n === undefined ? 10 : n)) : [];
    },
    best: function () { var t = window.scores.top(1); return t.length ? t[0].score : 0; },
    clear: function () { window.storage.clear(SCORE_KEY); },
  };
  window.__PIXELCADE_STOREKEY = storeKey;   // the host reads the table from here

  window.__PIXELCADE_SCREENSHOT = function (scale) {
    scale = Math.max(1, Math.min(8, Math.round(scale || 4)));
    if (!buf) return canvas.toDataURL("image/png");
    var w = Math.round(bufW * viewPA * scale), h = bufH * scale;
    var c = document.createElement("canvas");
    c.width = w; c.height = h;
    var g = c.getContext("2d");
    g.imageSmoothingEnabled = false;
    g.drawImage(buf, 0, 0, buf.width, buf.height, 0, 0, w, h);
    return c.toDataURL("image/png");
  };

  // ---- sprites -----------------------------------------------------------
  // Defs come from window.__PIXELCADE_SPRITES: [{name, image, frames, fps}].
  // The image is a PNG dataURL with animation frames stacked vertically
  // (same persistence scheme as microStudio).
  var spriteStore = {};
  var missingSprites = {};
  var animationStart = Date.now();
  // Per-sprite interaction set in the editor: "solid" (blocks), "front"
  // (drawn in front of the player), "back" (behind — default). Populated
  // synchronously from the defs so map.solid() works even before images load.
  var spriteBehavior = {};
  var spriteSolid = {};   // v3.41 tile default: does this sprite block?
  var spriteLayer = {};   // v3.41 tile default: which drawMap pass?
  function buildBehaviors(defs) {
    for (var i = 0; i < defs.length; i++) {
      if (defs[i] && defs[i].name) {
        spriteBehavior[defs[i].name] = defs[i].behavior || "back";
        // v3.41: the sprite's TILE DEFAULTS as independent axes. Absent means
        // "fall back to the legacy behavior enum", so no existing sprite
        // changes value — only the new solid+front combination becomes sayable
        // at the asset level as well as per placement.
        if (typeof defs[i].solid === "boolean") spriteSolid[defs[i].name] = defs[i].solid;
        if (defs[i].layer === "back" || defs[i].layer === "front") spriteLayer[defs[i].name] = defs[i].layer;
      }
    }
  }

  // v3.77: detail = art pixels per game pixel (1-4); missing = 1
  function spriteDetail(def) {
    var d = Math.floor(Number(def && def.detail) || 1);
    return d >= 1 && d <= 4 ? d : 1;
  }
  // a frame's size in GAME pixels (art size / detail)
  function GW(f) { return f && f._gw ? f._gw : (f ? f.width : 0); }
  function GH(f) { return f && f._gh ? f._gh : (f ? f.height : 0); }
  function sliceSprite(img, def) {
    var n = Math.max(1, Math.floor(def.frames || 1));
    var fh = Math.max(1, Math.floor(img.height / n));
    var det = spriteDetail(def);
    var frames = [];
    for (var i = 0; i < n; i++) {
      var c = document.createElement("canvas");
      c.width = img.width;
      c.height = fh;
      var fctx = c.getContext("2d");
      fctx.imageSmoothingEnabled = false;
      fctx.drawImage(img, 0, i * fh, img.width, fh, 0, 0, img.width, fh);
      if (det > 1) { c._d = det; c._gw = Math.max(1, Math.round(img.width / det)); c._gh = Math.max(1, Math.round(fh / det)); }
      frames.push(c);
    }
    spriteStore[def.name] = { frames: frames, fps: def.fps > 0 ? def.fps : 5, width: GW(frames[0]), height: GH(frames[0]), detail: det };
  }

  function loadSprites(defs, done) {
    var pending = 0;
    var kicked = false;
    var finished = false;
    var loading = {};
    function finish() { if (!finished) { finished = true; done(); } }
    function check() { if (kicked && pending === 0) { finish(); } }
    for (var i = 0; i < defs.length; i++) {
      (function (def) {
        if (!def || !def.name || !def.image) { return; }
        pending++;
        loading[def.name] = true;
        var img = new Image();
        img.onload = function () {
          try { sliceSprite(img, def); } catch (e) { post("warn", "sprite " + def.name + ": " + e.message); }
          delete loading[def.name]; pending--; check();
        };
        img.onerror = function () { post("warn", "Sprite failed to load: " + def.name); delete loading[def.name]; pending--; check(); };
        img.src = def.image;
      })(defs[i]);
    }
    kicked = true;
    // Safety net: some malformed/empty image values fire NEITHER onload nor
    // onerror, which would hang the game forever. Start anyway after 4s and
    // report which sprites never resolved.
    setTimeout(function () {
      if (!finished) {
        var stuck = Object.keys(loading);
        if (stuck.length) post("warn", "Started without sprites that never loaded: " + stuck.join(", "));
        finish();
      }
    }, 4000);
    check();
  }

  // ---- fonts (bitmap, roadmap §19) ---------------------------------------
  // Defs come from window.__PIXELCADE_FONTS: [{name, image, cell_w, cell_h,
  // charset, widths, mode, tracking}]. The image is a PNG dataURL — a vertical
  // stack of cell_w×cell_h glyph cells in charset order (same persistence +
  // slicing as sprite frames). A font is a white glyph sheet, recoloured on
  // draw by the multiply-tint path. Built by the editor from an imported TTF.
  var fontStore = {};
  var missingFonts = {};
  var defaultFont = null; // the first font in the def list — v3.50: NO LONGER used by print (kept for reference only)
  // v3.50 (Kevin: a Library font "should NEVER be used unless requested"):
  // screen.print with no font draws in the system monospace font instead of
  // the first Library font (alphabetically that was always "8Bit"/JetPac).
  var SYS_PRINT_PX = 8, SYS_PRINT_W = 5, SYS_PRINT_LINE = 10;
  var sysMeasureCtx = null;
  function systemTextWidth(str) {
    if (!sysMeasureCtx) sysMeasureCtx = document.createElement("canvas").getContext("2d");
    sysMeasureCtx.font = SYS_PRINT_PX + "px monospace";
    var max = 0, lines = str.split("\n");
    for (var i = 0; i < lines.length; i++) max = Math.max(max, sysMeasureCtx.measureText(lines[i]).width);
    return max;
  }
  function printSystem(str, x, y, tint) {
    var lines = str.split("\n"), endX = x;
    ctx.save();
    ctx.font = SYS_PRINT_PX + "px monospace";
    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    ctx.fillStyle = tint || "#ffffff";
    for (var i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], vx(x), y - camY + i * SYS_PRINT_LINE);
      endX = x + ctx.measureText(lines[i]).width;
    }
    ctx.restore();
    return endX;
  }
  function sliceFont(img, def) {
    var cw = Math.max(1, Math.floor(def.cell_w || img.width));
    var chh = Math.max(1, Math.floor(def.cell_h || img.height));
    var cs = String(def.charset || "");
    // The glyph sheet is a GRID: cols = sheet width / cell width. A classic
    // 2D font sheet has cols>1; the old vertical strip is just cols===1. Cells
    // are read in charset order, left-to-right then top-to-bottom.
    var cols = Math.max(1, Math.round(img.width / cw));
    var rowsAvail = Math.max(1, Math.floor(img.height / chh));
    var n = Math.min(cs.length || cols * rowsAvail, cols * rowsAvail);
    var cells = [];
    for (var i = 0; i < n; i++) {
      var col = i % cols, row = Math.floor(i / cols);
      var c = document.createElement("canvas");
      c.width = cw; c.height = chh;
      var fctx = c.getContext("2d");
      fctx.imageSmoothingEnabled = false;
      fctx.drawImage(img, col * cw, row * chh, cw, chh, 0, 0, cw, chh);
      cells.push(c);
    }
    var map = {};
    for (var j = 0; j < cs.length && j < cells.length; j++) map[cs[j]] = j;
    var widths = Array.isArray(def.widths) ? def.widths : [];
    var spaceIdx = map[" "];
    var space = spaceIdx != null ? (widths[spaceIdx] != null ? widths[spaceIdx] : cw) : Math.max(1, Math.round(cw / 2));
    fontStore[def.name] = {
      cells: cells, map: map, charset: cs, widths: widths, cellW: cw, cellH: chh,
      mode: def.mode === "fixed" ? "fixed" : "proportional",
      tracking: (def.tracking == null ? 1 : def.tracking),
      space: space,
      pixelFont: def.pixel_font !== false, // missing/legacy = true (crisp), matches the Library default
    };
  }
  function loadFonts(defs, done) {
    var pending = 0, kicked = false, finished = false, loading = {};
    if (defs.length && defs[0] && defs[0].name) defaultFont = String(defs[0].name); // deterministic default = first def
    function finish() { if (!finished) { finished = true; done(); } }
    function check() { if (kicked && pending === 0) finish(); }
    for (var i = 0; i < defs.length; i++) {
      (function (def) {
        if (!def || !def.name || !def.image) return;
        pending++; loading[def.name] = true;
        var img = new Image();
        img.onload = function () {
          try { sliceFont(img, def); } catch (e) { post("warn", "font " + def.name + ": " + e.message); }
          delete loading[def.name]; pending--; check();
        };
        img.onerror = function () { post("warn", "Font failed to load: " + def.name); delete loading[def.name]; pending--; check(); };
        img.src = def.image;
      })(defs[i]);
    }
    kicked = true;
    setTimeout(function () {
      if (!finished) {
        var stuck = Object.keys(loading);
        if (stuck.length) post("warn", "Started without fonts that never loaded: " + stuck.join(", "));
        finish();
      }
    }, 4000);
    check();
  }

  // ---- maps --------------------------------------------------------------
  // Defs come from window.__PIXELCADE_MAPS: [{name,width,height,block_width,
  // block_height,palette:[names],data:[indices]}]. Cells reference sprites by
  // name (palette[data[r*width+c]]); index/value 0 = empty. Top-left coords,
  // row 0 = top (Pixelcade convention, not microStudio's Y-up).
  var mapStore = {};
  var missingMaps = {};
  // per-map backgrounds (Backgrounds editor): mapName -> {kind, color, stops,
  // url}. Image elements load lazily and draw once ready.
  var bgStore = {};
  var bgImages = {};
  // parallax layers (Layers editor): mapName -> ordered [{kind, color, stops,
  // url, fx, fy, front}]. Image elements share the bgImages lazy cache.
  var layerStore = {};
  function bgImage(name, url) {
    if (!url) return null;
    var img = bgImages[name];
    if (img && img._src === url) return img;
    img = new Image();
    img._src = url;
    img.src = url;
    bgImages[name] = img;
    return img;
  }
  // doorIndex[mapName]["col,row"] = {to: otherMap, col, row}. Two-way — each
  // door contributes both directions. Set visually in the Layout editor.
  var doorIndex = {};
  function buildDoors(defs) {
    for (var i = 0; i < defs.length; i++) {
      var d = defs[i];
      if (!d || !d.a_map || !d.b_map) continue;
      if (d.kind === "progression") continue; // v3.66: not a doorway
      if (!doorIndex[d.a_map]) doorIndex[d.a_map] = {};
      if (!doorIndex[d.b_map]) doorIndex[d.b_map] = {};
      doorIndex[d.a_map][d.a_col + "," + d.a_row] = { to: d.b_map, col: d.b_col, row: d.b_row };
      doorIndex[d.b_map][d.b_col + "," + d.b_row] = { to: d.a_map, col: d.a_col, row: d.a_row };
    }
  }
  // edgeIndex[mapName][side] = {to, toEdge}. A link connects an EDGE of room A
  // (left/right/top/bottom) to an edge of room B; walk off that edge at any
  // unblocked cell to cross. Two-way. Newer/edge-flagged Door records only.
  var edgeIndex = {};
  function buildEdges(defs) {
    for (var i = 0; i < defs.length; i++) {
      var d = defs[i];
      if (!d || !d.a_map || !d.b_map || !d.a_edge || !d.b_edge) continue;
      if (d.kind === "progression") continue; // v3.66: not a doorway
      if (!edgeIndex[d.a_map]) edgeIndex[d.a_map] = {};
      if (!edgeIndex[d.b_map]) edgeIndex[d.b_map] = {};
      edgeIndex[d.a_map][d.a_edge] = { to: d.b_map, toEdge: d.b_edge };
      edgeIndex[d.b_map][d.b_edge] = { to: d.a_map, toEdge: d.a_edge };
    }
  }
  // v3.66 PROGRESSION: progNext[map] = [{ to, label }] in the order drawn;
  // progPrev[map] = the map that leads here (first link wins).
  var progNext = {}, progPrev = {};
  function buildProgression(defs) {
    for (var i = 0; i < defs.length; i++) {
      var d = defs[i];
      if (!d || d.kind !== "progression" || !d.a_map || !d.b_map) continue;
      (progNext[d.a_map] || (progNext[d.a_map] = [])).push({ to: d.b_map, label: d.label || "" });
      if (!progPrev[d.b_map]) progPrev[d.b_map] = d.a_map;
    }
  }
  // conditional-visibility flags: game code sets named flags (e.g. from a Trigger
  // marker); a placement's "showWhen" prop keeps it hidden + non-solid until set.
  var visFlags = {};
  function buildMaps(defs) {
    for (var i = 0; i < defs.length; i++) {
      (function (def) {
        if (!def || !def.name) return;
        if (def.background && typeof def.background === "object") bgStore[def.name] = def.background;
        if (def.layers && def.layers.length) layerStore[def.name] = def.layers;
        var palette = def.palette || [];
        var original = (def.data || []).slice(); // pristine copy for reset()
        var data = original.slice();
        var overrides = def.overrides || {}; // per-placement props keyed "col,row"
        var cellTints = {};                  // v3.63 run-time tints from set(c, r, name, tint), keyed "col,row"
        var mapTint0 = def.tint ? String(def.tint) : null, mapTint = mapTint0; // v3.67 MAP COLOUR
        var markers = def.markers || {};     // control markers keyed "col,row" (editor-only, not drawn)
        // FREE OBJECTS (roadmap 13b): sprites placed at pixel coords, native
        // size, NOT snapped to the tile grid. kind "decor" is auto-drawn on top
        // of the tiles by drawMap; kind "actor" is NOT drawn — the game reads
        // map.objects(name?) and spawns its own entities from the list.
        var objectsList = (def.objects || []).filter(function (o) { return o && o.sprite; });
        // v3.41 (§3.2): 'drawn' is the real axis; 'kind' was a "don't draw me"
        // flag wearing the name of a concept — kind:"actor" did EXACTLY ONE
        // thing, exclude the object from this list, and every actual capability
        // was whatever game code did after reading objects("actor").
        // drawn:false is the new spelling; kind:"actor" still reads as
        // drawn:false so existing maps and PLAN-DO Gotchas #7 keep working.
        function objDrawn(o) {
          if (o.drawn === false) return false;
          if (o.drawn === true) return true;
          return (o.kind || "decor") !== "actor";   // legacy
        }
        // v3.41 (§3.2): objects gain COLLISION and LAYER, the two things Kevin
        // assumed decor already had ("I didn't realise they were not
        // interactive") and the engine provided nothing for.
        function objSolid(o) { return o.solid === true || o.solid === "yes"; }
        function objLayer(o) { return o.layer === "back" ? "back" : "front"; }
        var decorList = objectsList.filter(objDrawn);
        // RUNTIME object state (free-object visibility/removal). Kept SEPARATE
        // from the editor data so authored objects are never mutated — keyed by
        // object id: {hidden, removed}. Absent = visible. reset() clears it.
        var objState = {};
        var objById = {};
        for (var _oi = 0; _oi < objectsList.length; _oi++) { if (objectsList[_oi].id != null) objById[objectsList[_oi].id] = objectsList[_oi]; }
        function objHidden(id) { var s = objState[id]; return !!(s && s.hidden); }
        // v3.43: runtime sprite swap (setObjectSprite) — the editor data keeps
        // the authored sprite; this is what the object shows NOW.
        function objSprite(o) { var s = o.id != null ? objState[o.id] : null; return (s && s.sprite) || o.sprite; }
        // v3.43: runtime position (moveObject) — authored x/y stay in the data
        function objX(o) { var s = o.id != null ? objState[o.id] : null; return (s && s.x != null) ? s.x : (o.x || 0); }
        function objY(o) { var s = o.id != null ? objState[o.id] : null; return (s && s.y != null) ? s.y : (o.y || 0); }
        function objRemoved(id) { var s = objState[id]; return !!(s && s.removed); }
        // draw/collision size: editor W/H, else the sprite's native size;
        // useColl lets props.collW/collH override the box for hit-testing
        function objSizeOf(o, useColl) {
          var ow = (useColl && o.props && o.props.collW > 0) ? o.props.collW : (o.w > 0 ? o.w : 0);
          var oh = (useColl && o.props && o.props.collH > 0) ? o.props.collH : (o.h > 0 ? o.h : 0);
          if (!ow || !oh) { var fr = getSpriteFrame(objSprite(o)); if (!ow) ow = fr ? GW(fr) : 0; if (!oh) oh = fr ? GH(fr) : 0; }   // v3.77
          return [ow, oh];
        }
        function pubObj(o) {
          var wh = objSizeOf(o, false);
          // v3.41: 'drawn', 'solid' and 'layer' are the model; 'kind' is still
          // returned for one version so game code reading o.kind keeps working.
          return { id: o.id, sprite: objSprite(o), x: objX(o), y: objY(o), w: wh[0], h: wh[1], kind: o.kind || "decor", drawn: objDrawn(o), solid: objSolid(o), layer: objLayer(o), tint: (objState[o.id] && objState[o.id].tint) || o.tint || null, props: o.props || {}, visible: !objHidden(o.id) && !objRemoved(o.id), removed: objRemoved(o.id) };
        }
        function rectsOverlap(ax, ay, aw, ah, bx, by, bw, bh) { return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by; }
        var W = def.width, H = def.height;
        var m_bw = def.block_width || 8, m_bh = def.block_height || 8;
        // A cell is a STACK: data[i] is a bare int (single occupant) or an array
        // of indices (bottom→top). These closure helpers normalize + resolve.
        function stackIdxOf(c, r) {
          if (c < 0 || r < 0 || c >= W || r >= H) return [];
          var e = data[r * W + c];
          return Array.isArray(e) ? e : (e ? [e] : []);
        }
        // the override record for occupant i. Per-occupant wins, keyed
        // "col,row:spriteName"; a LEGACY per-cell override ("col,row", pre-
        // per-occupant maps) applies to the TOP occupant only.
        function occOver(c, r, i, st) {
          var nm = palette[st[i]];
          var o = overrides[c + "," + r + ":" + nm];
          if (!o && i === st.length - 1) o = overrides[c + "," + r];
          return o || null;
        }
        // v3.41 (§26): COLLISION and DRAW LAYER are now INDEPENDENT axes.
        // They used to share one three-value "behavior" enum whose own editor
        // labels were "Behind (pass through)" / "Block" / "In front (pass
        // through)" — so "front" meant passable BY DEFINITION and a tile that
        // both blocked AND drew in front of the player was unauthorable.
        // Resolution order per occupant, highest first:
        //   1. explicit per-placement solid / layer
        //   2. per-placement legacy behavior   (pre-v3.41 maps)
        //   3. the sprite's own behavior       (asset default)
        // Nothing existing changes value; the missing combination becomes
        // expressible. Keep in step with spriteProps.resolvePlacement().
        function behAxes(b) {
          if (b === "solid") return { solid: true, layer: "back" };
          if (b === "front") return { solid: false, layer: "front" };
          return { solid: false, layer: "back" };
        }
        function occAxes(c, r, i, st) {
          var o = occOver(c, r, i, st);
          var nm = palette[st[i]];
          // asset default: the sprite's own solid/layer if set, else its legacy
          // behavior enum. Then a per-placement legacy behavior overrides the
          // pair, then explicit per-placement axes override individually.
          var from = behAxes((o && o.behavior) || spriteBehavior[nm] || "back");
          if (!(o && o.behavior)) {
            if (spriteSolid[nm] !== undefined) from = { solid: spriteSolid[nm], layer: from.layer };
            if (spriteLayer[nm] !== undefined) from = { solid: from.solid, layer: spriteLayer[nm] };
          }
          var s = o && o.solid, l = o && o.layer;
          return {
            solid: s === "yes" ? true : (s === "no" ? false : from.solid),
            layer: l === "front" ? "front" : (l === "back" ? "back" : from.layer)
          };
        }
        // LEGACY SHAPE, still public as map.occBehavior(): collapses the two
        // axes back to the old enum for game code written before v3.41. The
        // new combination has no legacy name, so solid+front reports "solid"
        // (collision is the property games actually branch on).
        function occBeh(c, r, i, st) {
          var a = occAxes(c, r, i, st);
          return a.solid ? "solid" : (a.layer === "front" ? "front" : "back");
        }
        // is occupant i currently shown? A "showWhen" prop hides it (and makes it
        // non-solid + non-interactable) until that named flag is set by the game.
        function occVisible(c, r, i, st) {
          var o = occOver(c, r, i, st);
          if (!o) return true;
          // showWhen: hidden UNTIL the flag fires. hideWhen (v3.41, ROADMAP
          // §9): visible until it fires, then gone — the chest that vanishes
          // once taken, the bridge that burns. hideWhen wins when both are set,
          // so a placement can appear on one event and disappear on a later one.
          if (o.showWhen && !visFlags[o.showWhen]) return false;
          if (o.hideWhen && visFlags[o.hideWhen]) return false;
          return true;
        }
        // per-placement tint (editor colour attribute) for occupant i, or null
        function occTintOf(c, r, i, st) {
          var rt = cellTints[c + "," + r];
          if (rt && i === st.length - 1) return rt;   // v3.63 run-time tint of a set() cell
          var o = occOver(c, r, i, st);
          return (o && o.tint) || mapTint;     // v3.67: the map's colour when the tile has none
        }
        // v3.41 (§3.1): the DRAW RECT for occupant i inside its cell rect.
        // A tile OCCUPIES exactly one cell — collision, stacking and every grid
        // query are untouched — but it may now DRAW at its own size or an
        // explicit one, anchored on that cell, instead of being squashed to fit.
        // This is what retires the reason free objects were invented, and the
        // manual "draw at x-4, y-4" dance every 16-on-8 game has hand-rolled.
        function occRect(c, r, i, st, x0, y0, x1, y1, frame) {
          var o = occOver(c, r, i, st);
          var mode = o && o.drawSize;
          if (!mode || !frame) return [x0, y0, x1 - x0, y1 - y0];
          var cw = x1 - x0, ch = y1 - y0;
          var sx = cw / (m_bw || 8), sy = ch / (m_bh || 8);   // cell px per design px
          var dw, dh;
          if (mode === "custom") {
            dw = (o.drawW > 0 ? o.drawW : GW(frame)) * sx;   // v3.77
            dh = (o.drawH > 0 ? o.drawH : GH(frame)) * sy;
          } else {
            dw = GW(frame) * sx;
            dh = GH(frame) * sy;
          }
          var a = o.anchor || "";
          if (a === "top-left") return [x0, y0, dw, dh];
          if (a === "bottom") return [x0 + (cw - dw) / 2, y1 - dh, dw, dh];
          return [x0 + (cw - dw) / 2, y0 + (ch - dh) / 2, dw, dh];   // centre
        }
        // v3.41 (§20): per-placement FLIP / ROTATE. Cheap — a transform around
        // one drawImage, no pre-baked variant canvases. One tile-kit corner
        // piece now covers all four corners, and one L-shape its mirror.
        function occXform(c, r, i, st) {
          var o = occOver(c, r, i, st);
          if (!o) return null;
          var f = o.flip || "", rot = parseInt(o.rotate, 10) || 0;
          if (!f && !rot) return null;
          return { fx: (f === "h" || f === "hv") ? -1 : 1, fy: (f === "v" || f === "hv") ? -1 : 1, rot: rot };
        }
        // §32 GRID ORIGIN: this map's grid may cover only PART of the screen
        // (a framed playfield inside a backdrop). The origin is game px from
        // the screen's top-left to cell 0,0; 0,0 = the grid starts at the
        // screen's corner, which is every map authored before §32.
        var oX = def.offset_x > 0 ? def.offset_x : 0;
        var oY = def.offset_y > 0 ? def.offset_y : 0;
        var bwPx = def.block_width || 8, bhPx = def.block_height || 8;
        mapStore[def.name] = {
          width: W, height: H,
          block_width: bwPx, block_height: bhPx,
          originX: oX, originY: oY,
          // SCREEN px to [col, row]. May land outside the grid — test with
          // inGrid() rather than assuming the result is in range.
          toCell: function (px, py) {
            return [Math.floor((px - oX) / bwPx), Math.floor((py - oY) / bhPx)];
          },
          // [x, y, w, h] of one cell in SCREEN px — the inverse of toCell
          cellRect: function (c, r) { return [oX + c * bwPx, oY + r * bhPx, bwPx, bhPx]; },
          inGrid: function (c, r) { return c >= 0 && r >= 0 && c < W && r < H; },
          data: data,
          // occupant palette-indices (bottom→top), [] if empty
          stackIdx: function (c, r) { return stackIdxOf(c, r); },
          // occupant sprite NAMES (bottom→top), [] if empty
          stack: function (c, r) {
            var e = stackIdxOf(c, r), out = [];
            for (var i = 0; i < e.length; i++) { var nm = palette[e[i]]; if (nm) out.push(nm); }
            return out;
          },
          // TOP VISIBLE occupant name ("" if none) — skips showWhen-hidden sprites
          cell: function (c, r) { var e = stackIdxOf(c, r); for (var i = e.length - 1; i >= 0; i--) { if (occVisible(c, r, i, e)) return palette[e[i]] || ""; } return ""; },
          // TOP VISIBLE occupant name or 0 — game pickup checks (m.get===COIN). A
          // showWhen-hidden sprite is skipped, so it can't be interacted with yet.
          get: function (c, r) { var e = stackIdxOf(c, r); for (var i = e.length - 1; i >= 0; i--) { if (occVisible(c, r, i, e)) return palette[e[i]] || 0; } return 0; },
          // replace the whole cell with a single sprite (or clear it) — the
          // game's single-occupant use (e.g. removing a collected coin)
          // v3.63: optional tint (a colour or "palette:NAME") for this cell
          set: function (c, r, name, tint) {
            if (c < 0 || r < 0 || c >= W || r >= H) return;
            if (tint) cellTints[c + "," + r] = String(tint); else delete cellTints[c + "," + r];
            if (!name) { data[r * W + c] = 0; return; }
            var idx = palette.indexOf(name);
            if (idx < 0) { idx = palette.length; palette.push(name); }
            data[r * W + c] = idx;
          },
          // effective behavior of one occupant (override.behavior wins for TOP)
          occBehavior: function (c, r, i) { var e = stackIdxOf(c, r); return e.length ? occBeh(c, r, i, e) : "back"; },
          occTint: function (c, r, i) { var e = stackIdxOf(c, r); return e.length ? occTintOf(c, r, i, e) : null; },
          // is occupant i currently visible (its showWhen flag satisfied)?
          occVisible: function (c, r, i) { var e = stackIdxOf(c, r); return e.length ? occVisible(c, r, i, e) : true; },
          // cell "headline" behavior = the top occupant's effective behavior
          behaviorAt: function (c, r) { var e = stackIdxOf(c, r); return e.length ? occBeh(c, r, e.length - 1, e) : "back"; },
          // true if ANY occupant in the stack blocks. An EMPTY cell is never
          // solid, so a stale override can't leave an invisible wall.
          // v3.41: reads the SOLID axis directly, so a tile set to draw in
          // front can still block — the combination the old enum could not say.
          solid: function (c, r) {
            var e = stackIdxOf(c, r);
            for (var i = 0; i < e.length; i++) { if (occVisible(c, r, i, e) && occAxes(c, r, i, e).solid) return true; }
            return false;
          },
          // v3.41: the two axes, per occupant, for game code that wants them
          // without decoding the legacy enum.
          occSolid: function (c, r, i) { var e = stackIdxOf(c, r); return e.length ? occAxes(c, r, i, e).solid : false; },
          occLayer: function (c, r, i) { var e = stackIdxOf(c, r); return e.length ? occAxes(c, r, i, e).layer : "back"; },
          // v3.41: EVERYTHING drawMap needs about occupant i, resolved in ONE
          // call against ONE index space.
          // This also closes BACKLOG A12: drawMap used to iterate the NAME list
          // from stack(), which drops falsy entries, while calling the
          // per-occupant helpers with the same i — and those index the
          // UNFILTERED stack. A falsy palette entry would shift the two apart
          // and paint a tile with a different occupant's behaviour and tint.
          // Resolving name, rect, tint and transform together makes the
          // mismatch unrepresentable rather than merely unlikely.
          occDraw: function (c, r, i, x0, y0, x1, y1) {
            var e = stackIdxOf(c, r);
            if (i < 0 || i >= e.length) return null;
            var nm = palette[e[i]];
            if (!nm) return null;
            if (!occVisible(c, r, i, e)) return null;
            var f = getSpriteFrame(nm);
            if (!f) return null;
            var tn = occTintOf(c, r, i, e);
            if (tn) f = tintedFrame(f, tn);
            return {
              frame: f,
              layer: occAxes(c, r, i, e).layer,
              rect: occRect(c, r, i, e, x0, y0, x1, y1, f),
              xform: occXform(c, r, i, e)
            };
          },
          // restore the map to its original painted state (undo any runtime
          // set() edits) AND restore every hidden/removed free object
          // v3.67 MAP COLOUR: the tint every tile without its own uses —
          // a colour (multiply) or "palette:NAME" (swap); null = none
          setTint: function (t) { mapTint = t ? String(t) : null; },
          getTint: function () { return mapTint; },
          reset: function () {
            mapTint = mapTint0;
            for (var k = 0; k < original.length; k++) data[k] = original[k];
            for (var tk in cellTints) { if (Object.prototype.hasOwnProperty.call(cellTints, tk)) delete cellTints[tk]; }
            for (var ok in objState) { if (Object.prototype.hasOwnProperty.call(objState, ok)) delete objState[ok]; }
          },
          // door at this cell → the linked room + cell, or null (legacy cell doors)
          door: function (c, r) {
            var idx = doorIndex[def.name];
            return idx ? (idx[c + "," + r] || null) : null;
          },
          // edge link for a side ("left"/"right"/"top"/"bottom") → {to, toEdge}
          // or null. Walk off that edge (any unblocked cell) to cross rooms.
          edgeLink: function (side) {
            var e = edgeIndex[def.name];
            return e ? (e[side] || null) : null;
          },
          // per-placement property overrides for the cell (from the map editor's
          // Select tool on an "enhanced" sprite), e.g. {speed:"fast"} — or null.
          // The game reads these at spawn and decides what they mean.
          override: function (c, r) {
            var e = stackIdxOf(c, r);
            if (!e.length) return null;
            var nm = palette[e[e.length - 1]];
            return overrides[c + "," + r + ":" + nm] || overrides[c + "," + r] || null;
          },
          // v3.41 (design §8.2): the MERGED view — asset-level defaults plus
          // this placement's explicit overrides, with the two axes already
          // resolved. override() deliberately stays EXPLICIT-ONLY because games
          // use 'if (o)' as a "was this customised?" test; merging into it
          // would make that always-truthy for any enhanced sprite and change
          // shipped games silently, with nothing to notice. Two accessors, each
          // answering one question.
          props: function (c, r) {
            var e = stackIdxOf(c, r);
            if (!e.length) return null;
            var i = e.length - 1;
            var nm = palette[e[i]];
            var o = occOver(c, r, i, e) || {};
            var ax = occAxes(c, r, i, e);
            var out = { sprite: nm, solid: ax.solid, layer: ax.layer };
            for (var k in o) { if (Object.prototype.hasOwnProperty.call(o, k)) out[k] = o[k]; }
            out.solid = ax.solid; out.layer = ax.layer;   // resolved axes win
            return out;
          },
          // CONTROL MARKERS (spawn/timer/checkpoint) — placed on a separate layer
          // in the editor, invisible in-game (never in the tile data, so drawMap
          // them). marker(c,r) -> {type,...props} or null. markers(type) -> list
          // of {col,row,...props} (all markers if type omitted). The game reads
          // these and decides what they mean (e.g. a timer's seconds).
          marker: function (c, r) { return markers[c + "," + r] || null; },
          markers: function (type) {
            var out = [];
            for (var key in markers) {
              if (!Object.prototype.hasOwnProperty.call(markers, key)) continue;
              var mk = markers[key];
              if (type && mk.type !== type) continue;
              var pr = key.split(","), o = { col: +pr[0], row: +pr[1] };
              for (var k in mk) { if (Object.prototype.hasOwnProperty.call(mk, k)) o[k] = mk[k]; }
              out.push(o);
            }
            return out;
          },
          // decor object draw list (kind !== actor) — drawMap paints these at
          // native size after the tiles. Internal; the game uses objects().
          _decor: decorList,
          // FREE OBJECTS placed on the map at pixel coords. Returns a fresh
          // list of {id, sprite, x, y, w, h, kind, tint, props}. w/h are the
          // DRAW SIZE set in the editor's object properties, falling back to
          // the sprite's native size when unset — game code can pass them
          // straight to drawSprite. Pass a sprite name to filter (e.g.
          // m.objects("skull") -> every skull to spawn). "decor" objects are
          // also auto-drawn by drawMap (at w/h); "actor" objects are NOT
          // drawn — the game spawns entities from this list.
          // v3.41 (§3.2): "actor" and "decor" are no longer stored TYPES, they
          // are the two values of the 'drawn' axis — but objects("actor") is the
          // documented spawn-reading pattern (PLAN-DO Gotchas #7, ROADMAP §13b),
          // so it is answered as a QUERY over drawn===false rather than broken.
          objects: function (nameOrKind) {
            var out = [];
            for (var i = 0; i < objectsList.length; i++) {
              var o = objectsList[i];
              if (objRemoved(o.id)) continue; // removed = gone for this session
              if (nameOrKind) {
                var match = o.sprite === nameOrKind
                  || (nameOrKind === "actor" && !objDrawn(o))
                  || (nameOrKind === "decor" && objDrawn(o));
                if (!match) continue;
              }
              out.push(pubObj(o));            // each carries a .visible flag
            }
            return out;
          },
          // v3.41 (§5.3 of the design): objects can now BLOCK, so games need a
          // query instead of hand-rolling AABB every time — which is what the
          // absence of one guaranteed they would do. Returns the first solid,
          // visible object overlapping the box, or null.
          objectAt: function (px, py, pw, ph) {
            for (var i = 0; i < objectsList.length; i++) {
              var o = objectsList[i];
              if (!objSolid(o) || objRemoved(o.id) || objHidden(o.id)) continue;
              var wh = objSizeOf(o, true);
              if (rectsOverlap(px, py, pw || 1, ph || 1, objX(o), objY(o), wh[0], wh[1])) return pubObj(o);
            }
            return null;
          },
          solidObjectAt: function (px, py) { return !!this.objectAt(px, py, 1, 1); },
          // ── RUNTIME free-object visibility/removal ───────────────────────
          // State lives apart from the editor data; drawMap skips hidden and
          // removed decor automatically; reset() restores everything. Hide is
          // temporary (showObject brings it back); remove is permanent for the
          // session. All take the object id from .objects()[i].id.
          _objState: objState,
          hideObject: function (id) { var s = objState[id] || (objState[id] = {}); s.hidden = true; },
          showObject: function (id) { var s = objState[id]; if (s) s.hidden = false; },
          removeObject: function (id) { var s = objState[id] || (objState[id] = {}); s.removed = true; },
          isObjectVisible: function (id) { return !!objById[id] && !objHidden(id) && !objRemoved(id); },
          // rotate a decor object by deg DEGREES (clockwise, around its centre)
          // and/or flip it — drawMap applies these when it paints the object.
          // Runtime only (reset() clears them); collision stays axis-aligned.
          setObjectRotation: function (id, deg) { var s = objState[id] || (objState[id] = {}); s.rot = deg || 0; },
          setObjectFlip: function (id, fx, fy) { var s = objState[id] || (objState[id] = {}); s.flipX = !!fx; s.flipY = !!fy; },
          // v3.43 — swap the sprite a free object shows, at runtime (e.g. a
          // floor section becoming "claimed"). Runtime only: reset() restores
          // the authored sprite. Null/empty name = back to the authored one.
          // v3.43 — move a free object at runtime (map pixel coords, like its
          // authored x/y): moving platforms, lifts, doors. drawMap, pixelAt,
          // objectsAt/objectAt/objectOverlaps and objects() all use the new
          // place; reset() puts it back.
          moveObject: function (id, x, y) { var s = objState[id] || (objState[id] = {}); s.x = x; s.y = y; },
          setObjectSprite: function (id, name) { var s = objState[id] || (objState[id] = {}); s.sprite = name ? String(name) : null; },
          // v3.43 — recolour a free object at runtime (multiply tint, like the
          // editor's tint and drawSprite's tint arg). Null = authored tint.
          setObjectTint: function (id, color) { var s = objState[id] || (objState[id] = {}); s.tint = color ? String(color) : null; },
          // v3.43 — PIXEL-PERFECT collision of a sprite with the map's drawn
          // objects: which visible objects have an opaque pixel under an opaque
          // pixel of sprite NAME drawn at map pixel (x, y)? -> [{id, sprite}]
          // (the Atari's player-vs-playfield collision, e.g. Bob touching
          // radioactive art). Native size; boxes are checked first.
          // Optional opts {filter(spriteName, id), top, bottom}: test only
          // matching objects, and only map rows top <= y < bottom (a
          // collision BAND — e.g. Atari collision registers cleared by a
          // mid-screen interrupt only see the screen below it).
          spriteOverlaps: function (name, x, y, opts) {
            var out = [];
            var sf = getSpriteFrame(name);
            if (!sf) return out;
            x = Math.round(x); y = Math.round(y);
            var fl = opts && opts.filter;
            var bandT = opts && opts.top != null ? opts.top : -1e9;
            var bandB = opts && opts.bottom != null ? opts.bottom : 1e9;
            for (var i = 0; i < objectsList.length; i++) {
              var o = objectsList[i];
              if (!objDrawn(o) || objHidden(o.id) || objRemoved(o.id)) continue;
              var nm = objSprite(o);
              if (fl && !fl(nm, o.id)) continue;
              var fr = getSpriteFrame(nm);
              if (!fr) continue;
              var wh = objSizeOf(o, false);
              var ox = objX(o), oy = objY(o);
              var x0 = Math.max(x, ox), y0 = Math.max(y, oy, bandT);
              var x1 = Math.min(x + GW(sf), ox + wh[0]), y1 = Math.min(y + GH(sf), oy + wh[1], bandB);   // v3.77
              if (x0 >= x1 || y0 >= y1) continue;
              var hit = false;
              for (var py = y0; py < y1 && !hit; py++) {
                for (var px = x0; px < x1; px++) {
                  var a = gamePixel(sf, px - x, py - y);
                  if (!a || !a[3]) continue;
                  var b = framePixel(fr, Math.floor((px - ox) * fr.width / wh[0]), Math.floor((py - oy) * fr.height / wh[1]));
                  if (b && b[3]) { hit = true; break; }
                }
              }
              if (hit) out.push({ id: o.id, sprite: nm });
            }
            return out;
          },
          // v3.43 — PIXEL-PERFECT query: what is drawn at map pixel (px, py)?
          // Map pixel space = the same space as object x/y (relative to the
          // grid origin; toCell/cellRect convert from screen pixels). Visible
          // drawn objects are tested first (topmost first), then the tile
          // stack of that cell (top occupant first). Returns the first OPAQUE
          // pixel as {kind:"object"|"tile", id, col, row, sprite, r, g, b, a}
          // or null. For games whose rules test the art itself (pixel floors,
          // destructible terrain) instead of a whole cell or box.
          // v3.43 — optional 3rd arg filter(spriteName, id) -> true to
          // consider only matching objects/tiles, so art drawn ON TOP (a chute
          // crossing a floor, a ladder, a pick-up) doesn't hide the floor
          // pixel under it: pixelAt(x, y, function (n) { return n.indexOf("floor") === 0; }).
          pixelAt: function (px, py, filter) {
            px = Math.floor(px); py = Math.floor(py);
            for (var i = objectsList.length - 1; i >= 0; i--) {
              var o = objectsList[i];
              if (!objDrawn(o) || objHidden(o.id) || objRemoved(o.id)) continue;
              var nm = objSprite(o);
              if (filter && !filter(nm, o.id)) continue;
              var fr = getSpriteFrame(nm);
              if (!fr) continue;
              var wh = objSizeOf(o, false);
              var ox = objX(o), oy = objY(o);
              if (px < ox || py < oy || px >= ox + wh[0] || py >= oy + wh[1]) continue;
              var os = objState[o.id];
              var u = Math.floor((px - ox) * fr.width / wh[0]), v = Math.floor((py - oy) * fr.height / wh[1]);
              if (os && os.flipX) u = fr.width - 1 - u;
              if (os && os.flipY) v = fr.height - 1 - v;
              var pk = framePixel(fr, u, v);
              if (pk && pk[3]) return { kind: "object", id: o.id, col: -1, row: -1, sprite: nm, r: pk[0], g: pk[1], b: pk[2], a: pk[3] };
            }
            var c = Math.floor(px / m_bw), r = Math.floor(py / m_bh);
            var st = stackIdxOf(c, r);
            for (var k = st.length - 1; k >= 0; k--) {
              var d = this.occDraw(c, r, k, c * m_bw, r * m_bh, (c + 1) * m_bw, (r + 1) * m_bh);
              if (!d) continue;
              if (filter && !filter(palette[st[k]], null)) continue;
              var rc = d.rect;
              if (px < rc[0] || py < rc[1] || px >= rc[0] + rc[2] || py >= rc[1] + rc[3]) continue;
              var tu = Math.floor((px - rc[0]) * d.frame.width / rc[2]), tv = Math.floor((py - rc[1]) * d.frame.height / rc[3]);
              if (d.xform && d.xform.fx < 0) tu = d.frame.width - 1 - tu;
              if (d.xform && d.xform.fy < 0) tv = d.frame.height - 1 - tv;
              var tp = framePixel(d.frame, tu, tv);
              if (tp && tp[3]) return { kind: "tile", id: null, col: c, row: r, sprite: palette[st[k]], r: tp[0], g: tp[1], b: tp[2], a: tp[3] };
            }
            return null;
          },
          // AABB overlap of a rect (x,y,w,h) with the object of that id. False
          // if the object is hidden/removed/unknown. Box = its draw size, or
          // props.collW/collH if you set custom collision dimensions.
          objectOverlaps: function (id, x, y, w, h) {
            var o = objById[id]; if (!o || objHidden(id) || objRemoved(id)) return false;
            var wh = objSizeOf(o, true);
            return rectsOverlap(x, y, w || 0, h || 0, objX(o), objY(o), wh[0], wh[1]);
          },
          // every VISIBLE object whose collision box overlaps the rect →
          // [{id,sprite,x,y,w,h,kind,tint,props,visible}]
          objectsAt: function (x, y, w, h) {
            var out = [];
            for (var i = 0; i < objectsList.length; i++) {
              var o = objectsList[i];
              if (o.id == null || objHidden(o.id) || objRemoved(o.id)) continue;
              var wh = objSizeOf(o, true);
              if (rectsOverlap(x, y, w || 0, h || 0, objX(o), objY(o), wh[0], wh[1])) out.push(pubObj(o));
            }
            return out;
          }
        };
      })(defs[i]);
    }
  }

  // v3.43 — one pixel of a sprite frame as [r,g,b,a] (pixelAt). The frame's
  // pixels are read once and cached on the frame.
  function framePixel(f, u, v) {
    if (!f || u < 0 || v < 0 || u >= f.width || v >= f.height) return null;
    if (!f._px) {
      try {
        var cv = document.createElement("canvas");
        cv.width = f.width; cv.height = f.height;
        var cx = cv.getContext("2d");
        cx.drawImage(f, 0, 0);
        f._px = cx.getImageData(0, 0, f.width, f.height).data;
      } catch (e) { return null; }
    }
    var o = (v * f.width + u) * 4;
    return [f._px[o], f._px[o + 1], f._px[o + 2], f._px[o + 3]];
  }

  // v3.77 — one GAME pixel of a frame: with detail N it covers an N×N block of
  // art pixels; it is solid if any of them is (its colour is the first solid
  // one), so thin lines in detailed art still collide.
  function gamePixel(f, u, v) {
    var d = f && f._d > 1 ? f._d : 1;
    if (d === 1) return framePixel(f, u, v);
    if (!f || u < 0 || v < 0 || u >= GW(f) || v >= GH(f)) return null;
    var first = null;
    for (var j = 0; j < d; j++) for (var i = 0; i < d; i++) {
      var p = framePixel(f, u * d + i, v * d + j);
      if (p && p[3]) return p;
      if (!first && p) first = p;
    }
    return first;
  }

  // "name" -> current animation frame; "name.N" -> explicit frame N
  // v3.68: names of sprites the game has looked up, posted to the editor
  var pkSeen = {}, pkSeenNew = [];
  function getSpriteFrame(name) {
    name = String(name);
    var s = spriteStore[name];
    var explicit = -1;
    var seenKey = name;
    if (!s) {
      var dot = name.lastIndexOf(".");
      if (dot > 0) {
        var base = name.slice(0, dot);
        var n = parseInt(name.slice(dot + 1), 10);
        if (spriteStore[base] && !isNaN(n)) { s = spriteStore[base]; explicit = n; seenKey = base; }
      }
      if (!s) { return null; }
    }
    if (!pkSeen[seenKey]) { pkSeen[seenKey] = 1; pkSeenNew.push(seenKey); }
    var idx;
    if (explicit >= 0) { idx = ((explicit % s.frames.length) + s.frames.length) % s.frames.length; }
    else if (s.frames.length === 1) { idx = 0; }
    else { idx = Math.floor((Date.now() - animationStart) / (1000 / s.fps)) % s.frames.length; }
    return s.frames[idx];
  }

  // Return a recoloured copy of a frame canvas: multiply a colour over the
  // sprite (so a white/grey base becomes that colour, keeping its shading) and
  // re-mask by the original alpha. Cached per frame + colour so it's built once.
  function tintedFrame(f, color) {
    if (typeof color === "string" && color.lastIndexOf("palette:", 0) === 0) return paletteFrame(f, color.slice(8));
    if (!f._tints) f._tints = {};
    if (f._tints[color]) return f._tints[color];
    var c = document.createElement("canvas");
    c.width = f.width; c.height = f.height;
    var g = c.getContext("2d");
    g.imageSmoothingEnabled = false;
    g.drawImage(f, 0, 0);
    g.globalCompositeOperation = "multiply";
    g.fillStyle = color;
    g.fillRect(0, 0, c.width, c.height);
    g.globalCompositeOperation = "destination-in"; // keep only where the sprite was opaque
    g.drawImage(f, 0, 0);
    c._d = f._d; c._gw = f._gw; c._gh = f._gh;   // v3.77: a tinted copy keeps the detail
    f._tints[color] = c;
    return c;
  }

  // v3.63 PALETTE SWAP: the frame with key colour N replaced by palette
  // colour N. One cached canvas per frame + palette, rebuilt only when the
  // palette (or the keys) change, so a static palette costs nothing per draw.
  function paletteFrame(f, name) {
    var p = palettes[name];
    if (!p) {
      if (!paletteFrame.warned) paletteFrame.warned = {};
      if (!paletteFrame.warned[name]) { paletteFrame.warned[name] = true; post("warn", "Unknown palette: " + name + " (screen.setPalette first)"); }
      return f;
    }
    if (!f._pals) f._pals = {};
    var e = f._pals[name], ver = p.ver + ":" + paletteKeyVer;
    if (e && e.ver === ver) return e.c;
    var c = (e && e.c) || document.createElement("canvas");
    c.width = f.width; c.height = f.height;
    var g = c.getContext("2d");
    g.clearRect(0, 0, c.width, c.height);
    g.drawImage(f, 0, 0);
    try {
      var img = g.getImageData(0, 0, c.width, c.height), d = img.data, keys = getPaletteKeys();
      for (var i = 0; i < d.length; i += 4) {
        if (!d[i + 3]) continue;
        for (var k = 0; k < keys.length && k < p.cols.length; k++) {
          var key = keys[k];
          if (d[i] === key[0] && d[i + 1] === key[1] && d[i + 2] === key[2]) {
            var col = p.cols[k]; d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2];
            break;
          }
        }
      }
      g.putImageData(img, 0, 0);
    } catch (err) { /* unreadable image: draw it as it is */ }
    f._pals[name] = { ver: ver, c: c };
    c._d = f._d; c._gw = f._gw; c._gh = f._gh;   // v3.77
    return c;
  }

  // ---- audio: SFX + music ----------------------------------------------
  // Defs come from window.__PIXELCADE_SOUNDS: [{name, kind:"synth"|"file",
  // url, wave, freq, freq_end, duration, volume, loop, and the optional
  // synth-v2 params: attack, release, punch, duty, vib_speed, vib_depth,
  // arp, arp_time, fm_ratio, fm_depth, lowpass, lowpass_end, highpass}].
  // sound.play(name) fires a one-shot; music.play(name) loops one file
  // track at a time. sound.isPlaying(name)/music.isPlaying(name?) (v3.38)
  // report live playback state, for sequencing one sound after another
  // stops (e.g. a jingle finishing, then a delay, then the theme restarts)
  // without hardcoding lengths. Built on Web Audio; the context is resumed
  // on the first key/pointer input (browsers block audio until a user
  // gesture).
  var soundDefs = {};
  var missingSounds = {};
  var soundLast = {};       // name -> last-played timestamp (retrigger guard)
  var SFX_THROTTLE_MS = 60; // same sound can't fire faster than this (dedupes clustered pickups)
  var audioCtx = null;      // Web Audio, for synth SFX only
  var audioEls = {};        // <audio> elements for file sounds (play cross-origin without CORS)
  var musicEl = null, musicVol = 0.5, musicName = null;
  var musicList = [], musicIndex = 0; // playlist of loop-flagged tracks (for next/prev)
  var sfxMasterVol = 0.6;   // master gain for all SFX (0..1), driven by the pause-menu setting
  // v3.72 (Kevin: Music on/off + volumes did nothing): a LOOPING sound is
  // music, a one-shot is SFX — the same split as the editor's Sounds page
  // (Music / SFX lists). Music sounds follow the Music switch and Music vol
  // however the game starts them (music.play, sound.play or sound.hold);
  // SFX follow SFX vol only (it no longer turns the music down too).
  function isMusicDef(d) { return !!(d && d.loop); }
  var musicWanted = {};   // looping sounds the game played while music was off
  var musicHeldWanted = {};   // held music cut by the Music switch
  // new volumes reach the sounds already playing
  function regainSounds() {
    if (seqRun) {
      for (var nk in seqActive) {
        var sd = soundDefs[nk]; if (!sd) continue;
        var ids = seqActive[nk];
        for (var i = 0; i < ids.length; i++) {
          if (seqMusic && ids[i].id === seqMusic.id) continue;   // music.play's track: music.volume sets it
          seqSend({ op: "gain", id: ids[i].id, gain: seqVol(sd) * busVol(sd) });
        }
      }
    }
    var ctx = audioCtx;
    for (var hk in heldSounds) {
      var h = heldSounds[hk];
      if (!h || h.seqId || !h.def || !soundDefs[hk]) continue;   // seq done above; sound.voice channels set their own level
      var base = (h.def.volume !== undefined && h.def.volume !== null) ? h.def.volume : (h.def.kind === "file" ? 1 : 0.35);
      var g = Math.max(0.0001, base * busVol(h.def));
      try {
        if (h.el) h.el.volume = Math.min(1, g * hostVol);
        else if (h.gain && ctx) h.gain.gain.setTargetAtTime(g, ctx.currentTime, 0.02);
      } catch (e) { /* */ }
    }
  }
  function busVol(d) { return isMusicDef(d) ? musicVol * (musicEnabled ? 1 : 0) : sfxMasterVol; }
  var musicEnabled = true;  // pause-menu master switch; false silences + suppresses music
  var musicDesired = null;  // last track the game asked to play, resumed when re-enabled
  var audioUnlocked = false; // v3.39: true once the first user gesture has fired

  // v3.73 HOST CONTROLS (the Pixelkade Launcher): a master volume over all
  // sound (one gain node + the <audio> elements), fast-forward and pause.
  //   window.__PIXELCADE_VOLUME = 0..1 before the game starts
  //   window.__PIXELCADE_HOST.setVolume(v) / setSpeed(1-4) / pause()
  var hostVol = (function (v) { v = Number(v); return isFinite(v) ? Math.max(0, Math.min(1, v)) : 1; })(window.__PIXELCADE_VOLUME === undefined ? 1 : window.__PIXELCADE_VOLUME);
  var hostSpeed = 1;
  function audioOut(c) {
    if (!c.__pkOut) { var g = c.createGain(); g.gain.value = hostVol; g.connect(c.destination); c.__pkOut = g; }
    return c.__pkOut;
  }
  window.__PIXELCADE_HOST = {
    setVolume: function (v) {
      v = Number(v); hostVol = isFinite(v) ? Math.max(0, Math.min(1, v)) : 1;
      if (audioCtx && audioCtx.__pkOut) { try { audioCtx.__pkOut.gain.setTargetAtTime(hostVol, audioCtx.currentTime, 0.02); } catch (e) { audioCtx.__pkOut.gain.value = hostVol; } }
      if (musicEl) { try { musicEl.volume = Math.max(0, Math.min(1, musicVol * hostVol)); } catch (e) { /* */ } }
      regainSounds();
    },
    getVolume: function () { return hostVol; },
    setSpeed: function (n) { n = Number(n); hostSpeed = isFinite(n) ? Math.max(1, Math.min(4, n)) : 1; },
    getSpeed: function () { return hostSpeed; },
    pause: function () { if (window.pauseMenu && window.pauseMenu.open) window.pauseMenu.open(); },
  };

  function ensureAudio() {
    if (!audioCtx) {
      try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
      catch (e) { return null; }
    }
    if (audioCtx.state === "suspended") { try { audioCtx.resume(); } catch (e) { /* */ } }
    return audioCtx;
  }
  // Browsers block audio until a user gesture, so music.play() in the game's
  // init() is silently rejected — the track shows "on" but never sounds. Call
  // this on the first key/pointer input: if music is enabled and a track is
  // wanted but not actually playing, (re)start it now that we have a gesture.
  // v3.39 FIX: only ever does this ONCE (audioUnlocked gate). It used to run
  // on EVERY key/pointer input, gated only by "!musicEl || musicEl.paused" —
  // which meant a DELIBERATE music.stop() (e.g. silencing the theme while a
  // one-shot jingle plays, per sound.isPlaying()-based sequencing) got undone
  // by the player's very next keypress, since musicDesired still remembered
  // the stopped track and musicEl was now null. A real user gesture anywhere
  // on the page unlocks HTMLMediaElement.play() for the rest of the session
  // in every major browser, so unblocking more than once was never actually
  // needed — this now respects music.stop() from then on.
  function tryStartMusic() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    if (musicEnabled && musicDesired && (!musicEl || musicEl.paused)) {
      try { window.music.play(musicDesired); } catch (e) { /* */ }
    }
  }
  function buildSounds(defs) {
    for (var i = 0; i < defs.length; i++) {
      var d = defs[i];
      if (!d || !d.name) continue;
      soundDefs[String(d.name)] = d;
      if (d.kind === "file" && d.url) {
        var a = new Audio(); a.src = d.url; a.preload = "auto";
        audioEls[String(d.name)] = a;
        if (d.loop) musicList.push(String(d.name)); // default playlist = loop-flagged tracks
        if (d.held) decodeFileSound(d); // loopable file SFX (v3.28): decode early so the first hold starts instantly
      }
    }
  }
  // synth v2 (jsfxr/PICO-8 model) — every param beyond the classic six is
  // optional; a def that only sets wave/freq/freq_end/duration/volume sounds
  // EXACTLY as it did before v3.18.
  var pulseWaves = {};  // duty (2dp) -> PeriodicWave, built once
  function pulseWave(ctx, duty) {
    var key = Math.round(duty * 100);
    if (pulseWaves[key]) return pulseWaves[key];
    var N = 64; // harmonics — plenty at game pitches
    var real = new Float32Array(N), imag = new Float32Array(N);
    for (var n = 1; n < N; n++) real[n] = (2 / (n * Math.PI)) * Math.sin(n * Math.PI * duty);
    pulseWaves[key] = ctx.createPeriodicWave(real, imag);
    return pulseWaves[key];
  }
  var noiseBuf = null; // one shared second of white noise, looped + repitched
  function getNoise(ctx) {
    if (noiseBuf) return noiseBuf;
    var n = ctx.sampleRate;
    noiseBuf = ctx.createBuffer(1, n, ctx.sampleRate);
    var ch = noiseBuf.getChannelData(0);
    for (var i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
    return noiseBuf;
  }
  // tone-shaping effects (Synth One): 3-band EQ + bit-CRUSH + DRIVE. MUST stay
  // byte-identical to applyEffects/driveCurve/crushCurve in the editor
  // (sound/soundModel.js) or the editor lies. Skipped when a control is 0.
  function driveCurve(amount) {
    var k = amount * 80, N = 1024, curve = new Float32Array(N);
    for (var i = 0; i < N; i++) { var x = (i / (N - 1)) * 2 - 1; curve[i] = (1 + k) * x / (1 + k * Math.abs(x)); }
    return curve;
  }
  function crushCurve(amount) {
    var bits = Math.max(1, Math.round(16 - amount * 14)), steps = Math.pow(2, bits);
    var N = 2048, curve = new Float32Array(N);
    for (var i = 0; i < N; i++) { var x = (i / (N - 1)) * 2 - 1; curve[i] = Math.round(x * steps) / steps; }
    return curve;
  }
  function applyFx(ctx, o, head) {
    if (o.eq_high) { var eh = ctx.createBiquadFilter(); eh.type = "highshelf"; eh.frequency.value = 3500; eh.gain.value = o.eq_high; eh.connect(head); head = eh; }
    if (o.eq_mid)  { var em = ctx.createBiquadFilter(); em.type = "peaking"; em.frequency.value = 1000; em.Q.value = 1; em.gain.value = o.eq_mid; em.connect(head); head = em; }
    if (o.eq_low)  { var el = ctx.createBiquadFilter(); el.type = "lowshelf"; el.frequency.value = 200; el.gain.value = o.eq_low; el.connect(head); head = el; }
    if (o.crush > 0) { var cw = ctx.createWaveShaper(); cw.curve = crushCurve(o.crush); cw.connect(head); head = cw; }
    if (o.drive > 0) { var dw = ctx.createWaveShaper(); dw.curve = driveCurve(o.drive); dw.oversample = "2x"; dw.connect(head); head = dw; }
    return head;
  }
  // one-shot voice registry so sound.stop(name) can cut a fired synth voice
  // (e.g. a long dive swoop) before its natural end. Keyed by sound name;
  // beep/tone are anonymous and stay untracked.
  var activeVoices = {}; // name -> [gainNode,...]
  function trackVoice(name, gain, ms) {
    if (!name) return;
    var arr = activeVoices[name] || (activeVoices[name] = []);
    arr.push(gain);
    setTimeout(function () {
      var a = activeVoices[name]; if (!a) return;
      var i = a.indexOf(gain); if (i >= 0) a.splice(i, 1);
    }, ms + 80);
  }
  function playSynth(o) {
    var ctx = ensureAudio(); if (!ctx) return;
    // v3.52 (tracker row 39): fired while the audio context is still starting
    // (the first key press creates/resumes it) — wait for it, up to 0.4 s,
    // instead of scheduling into a stopped clock and losing the sound
    if (ctx.state === "suspended" && !o.__waited) {
      var t0w = Date.now(), ow = {};
      for (var kw in o) ow[kw] = o[kw];
      ow.__waited = true;
      try { ctx.resume().then(function () { if (Date.now() - t0w < 400) playSynth(ow); }); } catch (e) { /* */ }
      return;
    }
    var wave = o.wave || "square";
    var f0 = o.freq > 0 ? o.freq : 440;
    var f1 = (o.freq_end !== undefined && o.freq_end !== null && o.freq_end > 0) ? o.freq_end : f0;
    var dur = o.duration > 0 ? o.duration : 0.12;
    var vol = ((o.volume !== undefined && o.volume !== null) ? o.volume : 0.35) * busVol(o);
    if (vol <= 0) return;
    var t = ctx.currentTime, end = t + dur;

    // envelope — attack/punch/release when asked for, legacy fade otherwise
    var gain = ctx.createGain();
    var atk = Math.max(0, Math.min(o.attack || 0, dur * 0.9));
    var rel = Math.max(0, Math.min(o.release || 0, dur - atk));
    var punch = Math.max(0, o.punch || 0);
    if (!atk && !rel && !punch) {
      gain.gain.setValueAtTime(Math.max(0.0001, vol), t);
      gain.gain.exponentialRampToValueAtTime(0.0001, end);
    } else {
      var peakT = t + Math.max(0.002, atk);
      var relT = Math.max(peakT, end - Math.max(0.008, rel));
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(Math.max(0.0001, vol * (1 + punch)), peakT);
      if (punch > 0) gain.gain.linearRampToValueAtTime(Math.max(0.0001, vol), Math.min(relT, peakT + 0.06));
      gain.gain.setValueAtTime(Math.max(0.0001, vol), relT);
      gain.gain.linearRampToValueAtTime(0.0001, end);
    }
    gain.connect(audioOut(ctx));
    if (o.name) trackVoice(o.name, gain, dur * 1000);

    // filters — source → [lowpass(sweep)] → [highpass] → gain
    var head = gain;
    if (o.highpass > 0) {
      var hp = ctx.createBiquadFilter(); hp.type = "highpass";
      hp.frequency.setValueAtTime(o.highpass, t);
      hp.connect(head); head = hp;
    }
    if (o.lowpass > 0) {
      var lp = ctx.createBiquadFilter(); lp.type = "lowpass";
      lp.frequency.setValueAtTime(o.lowpass, t);
      if (o.lowpass_end > 0) lp.frequency.exponentialRampToValueAtTime(o.lowpass_end, end);
      lp.connect(head); head = lp;
    }
    head = applyFx(ctx, o, head); // EQ / crush / drive (Synth One)

    if (wave === "noise") {
      // pitched noise: the loop's playbackRate follows freq→freq_end
      // (440 = normal speed), so explosions can rumble downward
      var src = ctx.createBufferSource();
      src.buffer = getNoise(ctx); src.loop = true;
      src.playbackRate.setValueAtTime(Math.max(0.01, f0 / 440), t);
      if (f1 !== f0) src.playbackRate.exponentialRampToValueAtTime(Math.max(0.01, f1 / 440), end);
      src.connect(head); src.start(t); src.stop(end);
      return;
    }

    var osc = ctx.createOscillator();
    var duty = (wave === "square" && o.duty > 0 && o.duty < 1 && Math.abs(o.duty - 0.5) > 0.01) ? o.duty : 0;
    if (duty) osc.setPeriodicWave(pulseWave(ctx, duty)); else osc.type = wave;

    // pitch: sweep f0→f1, with an optional ARPEGGIO jump partway through
    var arp = o.arp || 0;
    if (arp) {
      var tA = (o.arp_time > 0 && o.arp_time < dur) ? o.arp_time : dur * 0.5;
      var mult = Math.pow(2, arp / 12);
      var fA = f0 * Math.pow(f1 / f0, tA / dur); // where the sweep is at tA
      osc.frequency.setValueAtTime(f0, t);
      osc.frequency.exponentialRampToValueAtTime(Math.max(1, fA), t + tA);
      osc.frequency.setValueAtTime(Math.max(1, fA * mult), t + tA);
      osc.frequency.exponentialRampToValueAtTime(Math.max(1, f1 * mult), end);
    } else {
      osc.frequency.setValueAtTime(f0, t);
      if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(1, f1), end);
    }

    // vibrato — a slow sine LFO wobbling the pitch
    if (o.vib_depth > 0 && o.vib_speed > 0) {
      var lfo = ctx.createOscillator(); lfo.frequency.value = o.vib_speed;
      var lg = ctx.createGain(); lg.gain.value = o.vib_depth;
      lfo.connect(lg); lg.connect(osc.frequency);
      lfo.start(t); lfo.stop(end);
    }
    // FM — a second oscillator shaking the carrier's frequency (bells,
    // metallic zaps; big depth + non-integer ratio = clangorous)
    if (o.fm_ratio > 0 && o.fm_depth > 0) {
      var mod = ctx.createOscillator();
      mod.frequency.setValueAtTime(Math.max(1, f0 * o.fm_ratio), t);
      if (f1 !== f0) mod.frequency.exponentialRampToValueAtTime(Math.max(1, f1 * o.fm_ratio), end);
      var mg = ctx.createGain(); mg.gain.value = o.fm_depth;
      mod.connect(mg); mg.connect(osc.frequency);
      mod.start(t); mod.stop(end);
    }

    osc.connect(head); osc.start(t); osc.stop(end);
  }
  // held (continuous) sounds — sound.hold(name) each frame keeps a LOOPING
  // source alive: started once with an attack fade-in, sustained while the
  // game keeps calling, auto-faded out (release) when it stops. duration is
  // ignored; freq_end/arp don't apply (a held sound has no timeline).
  var heldSounds = {}; // name -> {gain, nodes, def, lastT}
  var HOLD_TIMEOUT_MS = 120; // not refreshed for ~7 frames -> release
  function startHeld(d) {
    var ctx = ensureAudio(); if (!ctx) return null;
    var wave = d.wave || "square";
    var f0 = d.freq > 0 ? d.freq : 440;
    var vol = ((d.volume !== undefined && d.volume !== null) ? d.volume : 0.35) * busVol(d);
    if (vol <= 0) return null;
    var t = ctx.currentTime;
    var gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(Math.max(0.0001, vol), t + Math.max(0.01, d.attack || 0.03));
    gain.connect(audioOut(ctx));
    var head = gain;
    if (d.highpass > 0) {
      var hp = ctx.createBiquadFilter(); hp.type = "highpass";
      hp.frequency.setValueAtTime(d.highpass, t);
      hp.connect(head); head = hp;
    }
    if (d.lowpass > 0) {
      var lp = ctx.createBiquadFilter(); lp.type = "lowpass";
      lp.frequency.setValueAtTime(d.lowpass, t);
      lp.connect(head); head = lp;
    }
    head = applyFx(ctx, d, head); // EQ / crush / drive (Synth One)
    var nodes = [];
    if (wave === "noise") {
      var src = ctx.createBufferSource();
      src.buffer = getNoise(ctx); src.loop = true;
      src.playbackRate.setValueAtTime(Math.max(0.01, f0 / 440), t);
      src.connect(head); src.start(t); nodes.push(src);
    } else {
      var osc = ctx.createOscillator();
      var duty = (wave === "square" && d.duty > 0 && d.duty < 1 && Math.abs(d.duty - 0.5) > 0.01) ? d.duty : 0;
      if (duty) osc.setPeriodicWave(pulseWave(ctx, duty)); else osc.type = wave;
      osc.frequency.setValueAtTime(f0, t);
      if (d.vib_depth > 0 && d.vib_speed > 0) {
        var lfo = ctx.createOscillator(); lfo.frequency.value = d.vib_speed;
        var lg = ctx.createGain(); lg.gain.value = d.vib_depth;
        lfo.connect(lg); lg.connect(osc.frequency); lfo.start(t); nodes.push(lfo);
      }
      if (d.fm_ratio > 0 && d.fm_depth > 0) {
        var mod = ctx.createOscillator();
        mod.frequency.setValueAtTime(Math.max(1, f0 * d.fm_ratio), t);
        var mg = ctx.createGain(); mg.gain.value = d.fm_depth;
        mod.connect(mg); mg.connect(osc.frequency); mod.start(t); nodes.push(mod);
      }
      osc.connect(head); osc.start(t); nodes.push(osc);
    }
    return { gain: gain, nodes: nodes, def: d, lastT: 0 };
  }
  function releaseHeld(name) {
    var h = heldSounds[name]; if (!h) return;
    delete heldSounds[name];
    if (h.seqId) { seqStopId(h.seqId); return; }   // v3.61: a held sequence
    if (h.el) { try { h.el.pause(); } catch (e) { /* */ } return; } // file fallback element
    if (h.pendingFile) return; // never actually started
    var ctx = audioCtx; if (!ctx) return;
    var t = ctx.currentTime;
    var rel = Math.max(0.02, h.def.release || 0.08);
    try {
      h.gain.gain.cancelScheduledValues(t);
      h.gain.gain.setValueAtTime(Math.max(0.0001, h.gain.gain.value), t);
      h.gain.gain.linearRampToValueAtTime(0.0001, t + rel);
    } catch (e) { /* */ }
    // per-node stop: a crossfade-looped file holds several sources, some
    // already ended — one throw must not strand the others still playing
    for (var i = 0; i < h.nodes.length; i++) {
      try { h.nodes[i].stop(t + rel + 0.02); } catch (e) { /* already ended */ }
    }
  }
  function releaseAllHeld() { for (var k in heldSounds) releaseHeld(k); }
  function updateHeldSounds() {
    var now = Date.now();
    for (var k in heldSounds) {
      var h = heldSounds[k];
      // v3.72: the game is frozen while the pause menu is open, so it can't
      // hold anything — held MUSIC keeps playing (so the player hears the
      // Music settings change); held SFX (a jetpack hiss) still fade out
      if (paused && isMusicDef(h.def)) h.lastT = now;
      if (now - h.lastT > HOLD_TIMEOUT_MS) { releaseHeld(k); continue; }
      // a hold that arrived before its file finished decoding — start it now
      if (h.pendingFile) {
        var st = fileBufs[String(h.def.name)];
        if (st && st !== "pending") {
          var built = startHeldFile(h.def);
          if (built) { built.lastT = h.lastT; heldSounds[k] = built; }
          else delete heldSounds[k];
        }
        continue;
      }
      // crossfade-looped file: keep one iteration scheduled ahead
      if (h.reg && h.reg.xf > 0.005 && audioCtx && audioCtx.currentTime > h.nextAt - 0.35) {
        scheduleXfadeIteration(h, h.nextAt, true);
      }
    }
  }
  // v3.38: registry of currently-playing ONE-SHOT FILE clones, keyed by
  // sound name — sound.isPlaying(name) needs this the same way stop()
  // already needed activeVoices for synth one-shots. Pruned on the clone's
  // own native "ended" event (more precise than trackVoice's ms-based
  // setTimeout, and file playback length isn't known upfront anyway).
  var activeFiles = {}; // name -> [<audio> clone,...]
  function playFileOnce(d) {
    var a = audioEls[String(d.name)]; if (!a) return;
    var c = a.cloneNode(true); // clone so overlapping one-shots don't cut each other off
    var base = (d.volume !== undefined && d.volume !== null) ? d.volume : 1;
    c.volume = Math.max(0, Math.min(1, base * busVol(d) * hostVol));
    var key = String(d.name);
    var arr = activeFiles[key] || (activeFiles[key] = []);
    arr.push(c);
    c.addEventListener("ended", function () {
      var a2 = activeFiles[key]; if (!a2) return;
      var i = a2.indexOf(c); if (i >= 0) a2.splice(i, 1);
    });
    try { c.currentTime = 0; c.play(); } catch (e) { /* */ }
  }

  // ---- loopable FILE sounds (v3.28 — roadmap section 18 near-term gap) ------
  // A file sound flagged "held" (Continuous in the Sound editor) loops
  // gaplessly via Web Audio: decoded to an AudioBuffer and played with
  // sample-accurate loopStart/loopEnd (the editor's Loop start/end trim),
  // optionally through a dual-source CROSSFADE scheduler (Loop crossfade)
  // for samples whose seam still clicks. sound.release(name) — or simply
  // stopping the per-frame hold calls — stops it within ~a frame, fixing
  // "the siren keeps playing to the end of its loop after the hero dies".
  // If decoding fails (e.g. a cross-origin hosted file), falls back to a
  // looping audio element: still loops and stops instantly, just without
  // trim/crossfade (warned once).
  var fileBufs = {}; // name -> AudioBuffer | "pending" | "failed"
  function decodeFileSound(d) {
    var key = String(d.name);
    if (!d.url || fileBufs[key]) return;
    fileBufs[key] = "pending";
    var ctx = ensureAudio();
    if (!ctx) { fileBufs[key] = "failed"; return; }
    fetch(d.url).then(function (r) { return r.arrayBuffer(); }).then(function (ab) {
      return ctx.decodeAudioData(ab);
    }).then(function (buf) {
      fileBufs[key] = buf;
    }).catch(function () {
      fileBufs[key] = "failed";
      post("warn", "Couldn't decode " + key + " for loop tuning - falling back to a plain looping audio element (no trim/crossfade)");
    });
  }
  function heldFileRegion(d, buf) {
    var ls = Math.max(0, Math.min(d.loop_start || 0, buf.duration));
    var le = (d.loop_end > 0 && d.loop_end > ls + 0.01) ? Math.min(d.loop_end, buf.duration) : buf.duration;
    var xf = Math.max(0, Math.min(d.loop_xfade || 0, (le - ls) / 2));
    return { ls: ls, le: le, xf: xf };
  }
  // One crossfade iteration: play the loop region once through its own gain
  // envelope (fade-in over xf unless it's the very first, fade-out over xf at
  // the end), overlapping the next iteration by xf. Equal loudness across the
  // seam without needing the sample itself to wrap cleanly.
  function scheduleXfadeIteration(h, when, fadeIn) {
    var ctx = audioCtx;
    var reg = h.reg;
    var len = reg.le - reg.ls;
    var src = ctx.createBufferSource();
    src.buffer = h.buf;
    var sg = ctx.createGain();
    if (fadeIn) {
      sg.gain.setValueAtTime(0.0001, when);
      sg.gain.linearRampToValueAtTime(1, when + reg.xf);
    } else {
      sg.gain.setValueAtTime(1, when);
    }
    sg.gain.setValueAtTime(1, when + len - reg.xf);
    sg.gain.linearRampToValueAtTime(0.0001, when + len);
    src.connect(sg); sg.connect(h.gain);
    src.start(when, reg.ls, len);
    h.nodes.push(src);
    // prune: anything older than the last 3 iterations has already ended
    if (h.nodes.length > 3) h.nodes.splice(0, h.nodes.length - 3);
    h.nextAt = when + len - reg.xf;
  }
  function startHeldFile(d) {
    var key = String(d.name);
    var buf = fileBufs[key];
    if (!buf || buf === "pending") { decodeFileSound(d); return { pendingFile: true, def: d, lastT: 0 }; }
    var vol = ((d.volume !== undefined && d.volume !== null) ? d.volume : 1) * busVol(d);
    if (vol <= 0) return null;
    if (buf === "failed") {
      var a = audioEls[key];
      if (!a) return null;
      var c = a.cloneNode(true);
      c.loop = true;
      c.volume = Math.max(0, Math.min(1, vol * hostVol));
      try { c.currentTime = 0; c.play(); } catch (e) { /* */ }
      return { el: c, def: d, lastT: 0 };
    }
    var ctx = ensureAudio(); if (!ctx) return null;
    var t = ctx.currentTime;
    var gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(Math.max(0.0001, vol), t + Math.max(0.01, d.attack || 0.02));
    gain.connect(audioOut(ctx));
    var reg = heldFileRegion(d, buf);
    var h = { gain: gain, nodes: [], def: d, lastT: 0, buf: buf, reg: reg, nextAt: 0 };
    if (reg.xf > 0.005) {
      scheduleXfadeIteration(h, t, false);
    } else {
      // clean seam: native sample-accurate looping, zero gap by construction
      var src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.loopStart = reg.ls;
      src.loopEnd = reg.le;
      src.connect(gain);
      src.start(t, reg.ls);
      h.nodes.push(src);
    }
    return h;
  }
  // ---- v3.52 SOUND CHIP (Game Settings → "Sound chip") ------------------
  // settings.soundChip "pokey": the CHIP calls — sound.voice / voiceOff /
  // tone / beep — play through an emulated Atari POKEY (4 channels) instead
  // of Web Audio oscillators. Same syntax either way, so game code never
  // changes; only the setting does. NOT chip sounds (always the normal
  // path): sound.play / hold / release of Sound entities, and music.*.
  // Waves on POKEY: square / triangle / sawtooth / sine / "pure" = pure tone
  // (POKEY only makes square waves); "noise" = white noise (17-bit poly);
  // POKEY-only: "poly4" rumbling, "poly5" rough buzzy tone, "poly5+4" grinding
  // motor, "buzz" harsh crackle. In Pixelkade mode those four fall back to
  // "noise". Exact form for imports: sound.voice(ch, { audf, audc }) sets the
  // channel's own two registers, as the original game wrote them.
  // Four channels only: channels "1".."4" are fixed; any other channel name
  // (and every tone) takes a free channel, or the one playing longest.
  // The chip core is the same as pkripper's pokey.js (v1.6).
  var chipName = (function () {
    try { var g = window.__PIXELCADE_GAME; return (g && g.soundChip === "pokey") ? "pokey" : "pixelkade"; }
    catch (e) { return "pixelkade"; }
  })();
  var POKEY_CLOCK = 63921;                      // 1.79 MHz / 28
  var POKEY_DIST = { square: 0xa0, triangle: 0xa0, sawtooth: 0xa0, sine: 0xa0, pure: 0xa0,
                     noise: 0x80, poly4: 0xc0, poly5: 0x20, "poly5+4": 0x40, buzz: 0x00 };
  var CHIP_ONLY_WAVES = { pure: "square", poly4: "noise", poly5: "noise", "poly5+4": "noise", buzz: "noise" };
  function plainWave(w) { w = w || "square"; return CHIP_ONLY_WAVES[w] || w; }
  // { audf, audc } -> the nearest plain freq / wave / volume (Pixelkade mode)
  function regsToPlain(r) {
    var audf = (r.audf | 0) & 255, audc = (r.audc | 0) & 255;
    if (audc & 0x10) return null;               // volume-only (sample playback): no plain equivalent
    var dist = audc & 0xe0;
    return { freq: POKEY_CLOCK / (2 * (audf + 1)), wave: (dist === 0xa0 || dist === 0xe0) ? "square" : "noise",
             vol: (audc & 15) / 15 };
  }

  function pokeyCore() {
    var CPU = 1789790;
    var reg = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    var next = [0, 0, 0, 0];
    var out = [0, 0, 0, 0];
    var hp = [0, 0];
    var now = 0;
    var dc = 0;
    function lfsr(bits, tap) {
      var n = (1 << bits) - 1, t = new Uint8Array(n), s = n, i, b;
      for (i = 0; i < n; i++) { t[i] = s & 1; b = ((s >> 0) ^ (s >> tap)) & 1; s = (s >> 1) | (b << (bits - 1)); }
      return t;
    }
    var POLY4 = lfsr(4, 1), POLY5 = lfsr(5, 2), POLY9 = lfsr(9, 4), POLY17 = lfsr(17, 5);
    function polyBit(t, cyc) { return t[cyc % t.length]; }
    function period(ch) {
      var ctl = reg[8], base = (ctl & 1) ? 114 : 28, f = reg[ch * 2];
      if (ch === 1 && (ctl & 0x10)) { f = reg[2] * 256 + reg[0]; return (ctl & 0x40) ? f + 7 : (f + 1) * base; }
      if (ch === 3 && (ctl & 0x08)) { f = reg[6] * 256 + reg[4]; return (ctl & 0x20) ? f + 7 : (f + 1) * base; }
      if (ch === 0 && (ctl & 0x40)) return f + 4;
      if (ch === 2 && (ctl & 0x20)) return f + 4;
      return (f + 1) * base;
    }
    function joinedLow(ch) { var ctl = reg[8]; return (ch === 0 && (ctl & 0x10)) || (ch === 2 && (ctl & 0x08)); }
    function underflow(ch, cyc) {
      var c = reg[ch * 2 + 1];
      if (ch === 2) hp[0] = out[0];
      if (ch === 3) hp[1] = out[1];
      if (!(c & 0x80) && !polyBit(POLY5, cyc)) return;
      if (c & 0x20) out[ch] = out[ch] ^ 1;
      else if (c & 0x40) out[ch] = polyBit(POLY4, cyc);
      else out[ch] = polyBit((reg[8] & 0x80) ? POLY9 : POLY17, cyc);
    }
    function level() {
      var v = 0, ch, c, o;
      for (ch = 0; ch < 4; ch++) {
        c = reg[ch * 2 + 1];
        if ((c & 15) === 0 || joinedLow(ch)) continue;
        if (c & 0x10) { v = v + (c & 15); continue; }
        o = out[ch];
        if (ch === 0 && (reg[8] & 0x04)) o = o ^ hp[0];
        if (ch === 1 && (reg[8] & 0x02)) o = o ^ hp[1];
        if (o) v = v + (c & 15);
      }
      return v;
    }
    function reset() { var i; for (i = 0; i < 9; i++) reg[i] = 0; for (i = 0; i < 4; i++) out[i] = 0; hp[0] = 0; hp[1] = 0; }
    function write(r, v) { if (r === -1) { reset(); return; } if (r < 0 || r > 8) return; reg[r] = v & 255; }
    function render(buf, rate, live, vol) {
      var cps = CPU / rate, i, ch, end, t, acc, lv, soonest, who;
      if (!live) {
        for (i = 0; i < buf.length; i++) buf[i] = 0;
        now = now + cps * buf.length;
        for (ch = 0; ch < 4; ch++) next[ch] = now;
        return;
      }
      for (i = 0; i < buf.length; i++) {
        end = now + cps; t = now; acc = 0; lv = level();
        for (;;) {
          soonest = end; who = -1;
          for (ch = 0; ch < 4; ch++) {
            if (next[ch] < now - 1e6) next[ch] = now;
            if (next[ch] < soonest) { soonest = next[ch]; who = ch; }
          }
          if (who < 0) break;
          acc = acc + lv * (soonest - t); t = soonest;
          underflow(who, Math.floor(soonest));
          next[who] = next[who] + period(who);
          lv = level();
        }
        acc = acc + lv * (end - t); now = end;
        lv = acc / cps / 60;
        dc = dc + (lv - dc) * 0.0015;
        buf[i] = (lv - dc) * vol;
      }
      if (now > 1e12) { for (ch = 0; ch < 4; ch++) next[ch] = next[ch] - now; now = 0; }
    }
    return { reg: reg, write: write, reset: reset, render: render };
  }

  // the live chip: created on the first chip call in POKEY mode
  var chip = null;
  var chipTicks = 0;
  function chipOpen() {
    if (chip) return chip;
    chip = { core: pokeyCore(), owner: [null, null, null, null], pending: [], port: null, mode: "", lastFrame: 0, warned: false };
    var ctx = ensureAudio();
    if (!ctx) { chip.mode = "none"; return chip; }
    function startScript() {
      var node = ctx.createScriptProcessor(1024, 0, 1);
      node.onaudioprocess = function (ev) {
        chip.core.render(ev.outputBuffer.getChannelData(0), ctx.sampleRate, Date.now() - chip.lastFrame < 150, sfxMasterVol);
      };
      node.connect(audioOut(ctx));
      chip.mode = "script";
    }
    if (ctx.audioWorklet && typeof AudioWorkletNode !== "undefined") {
      var src = "var core = (" + pokeyCore.toString() + ")();\n" +
        "class PixelkadeChip extends AudioWorkletProcessor {\n" +
        "  constructor() { super(); var me = this; me.last = -1; me.vol = 0;\n" +
        "    me.port.onmessage = function (e) { var d = e.data, i;\n" +
        "      for (i = 0; i < d.w.length; i += 2) core.write(d.w[i], d.w[i + 1]);\n" +
        "      me.vol = d.v; if (d.live) me.last = currentTime; }; }\n" +
        "  process(ins, outs) { core.render(outs[0][0], sampleRate, currentTime - this.last < 0.15, this.vol); return true; }\n" +
        "}\n" +
        "registerProcessor('pixelkade-chip', PixelkadeChip);\n";
      var url = null;
      try { url = URL.createObjectURL(new Blob([src], { type: "application/javascript" })); } catch (e) { url = null; }
      if (!url) { startScript(); }
      else {
        chip.mode = "loading";
        ctx.audioWorklet.addModule(url).then(function () {
          var node = new AudioWorkletNode(ctx, "pixelkade-chip", { numberOfInputs: 0, outputChannelCount: [1] });
          node.connect(audioOut(ctx));
          chip.port = node.port;
          // the registers so far, in one go (anything written while loading)
          chip.port.postMessage({ w: chip.core.reg.reduce(function (a, v, r) { a.push(r, v); return a; }, []), v: sfxMasterVol, live: false });
          chip.pending = [];
          chip.mode = "worklet";
        }).catch(function () { if (chip.mode === "loading") startScript(); });
      }
    } else {
      startScript();
    }
    chipWrite(8, 0);                            // AUDCTL: normal 64 kHz clock, no joins or filters
    post("log", "Sound chip: POKEY (engine v3.52)");
    return chip;
  }
  function chipWrite(r, v) {
    chip.core.write(r, v);
    if (chip.mode === "worklet" || chip.mode === "loading") {
      chip.pending.push(r, v & 255);
      if (chip.pending.length > 4096) chip.pending = [];   // loading: it gets a full snapshot when ready
    }
  }
  function chipSet(i, audf, audc) { chipWrite(i * 2, audf & 255); chipWrite(i * 2 + 1, audc & 255); }
  function chipOff(i) { if (!chip) return; chipWrite(i * 2 + 1, 0); chip.owner[i] = null; }
  // the channel index (0-3) for a channel name: "1".."4" fixed, else the
  // channel this name already has, else a free one, else the one playing longest
  function chipChannel(key) {
    var n = parseInt(key, 10);
    if (String(n) === String(key) && n >= 1 && n <= 4) return n - 1;
    var i, best = -1;
    for (i = 0; i < 4; i++) if (chip.owner[i] && chip.owner[i].key === key) return i;
    for (i = 0; i < 4; i++) if (!chip.owner[i]) return i;
    for (i = 0; i < 4; i++) if (best < 0 || chip.owner[i].start < chip.owner[best].start) best = i;
    if (!chip.warned) { chip.warned = true; post("warn", "POKEY has only 4 channels: a 5th sound took the channel playing longest"); }
    return best;
  }
  function pokeyAudf(freq) { return Math.max(0, Math.min(255, Math.round(POKEY_CLOCK / (2 * freq) - 1))); }
  function pokeyVol(vol) { return Math.max(1, Math.min(15, Math.round(vol * 15))); }
  // a held channel (voice): refreshed every tick it should sound
  function chipVoice(ch, freq, wave, vol) {
    chipOpen();
    var key = String(ch), i = chipChannel(key), o = chip.owner[i];
    var exact = freq && typeof freq === "object";
    if (!exact && (!(vol > 0) || !(freq > 0))) { if (o && o.key === key) chipOff(i); return; }
    if (!o || o.key !== key) o = chip.owner[i] = { key: key, start: chipTicks, until: 0, name: null, last: chipTicks };
    o.last = chipTicks; o.until = 0;
    if (exact) chipSet(i, freq.audf, freq.audc);
    else chipSet(i, pokeyAudf(freq), (POKEY_DIST.hasOwnProperty(wave || "square") ? POKEY_DIST[wave || "square"] : 0xa0) | pokeyVol(vol));
  }
  // a one-shot (tone/beep): a channel for dur seconds
  function chipTone(freq, dur, wave, vol, name) {
    chipOpen();
    if (!(freq > 0)) return;
    var v = (vol !== undefined && vol !== null) ? vol : 0.35;
    if (!(v > 0)) return;
    var key = "tone:" + (name ? String(name) : String(chipTicks) + ":" + Math.random());
    var i = chipChannel(key);
    chip.owner[i] = { key: key, start: chipTicks, until: chipTicks + Math.max(1, Math.round((dur > 0 ? dur : 0.12) * 60)), name: name ? String(name) : null, last: chipTicks };
    chipSet(i, pokeyAudf(freq), (POKEY_DIST.hasOwnProperty(wave || "square") ? POKEY_DIST[wave || "square"] : 0xa0) | pokeyVol(v));
  }
  function chipStopName(name) {
    if (!chip) return false;
    var hit = false;
    for (var i = 0; i < 4; i++) if (chip.owner[i] && chip.owner[i].name === name) { chipOff(i); hit = true; }
    return hit;
  }
  function chipNamePlaying(name) {
    if (!chip) return false;
    for (var i = 0; i < 4; i++) if (chip.owner[i] && chip.owner[i].name === name) return true;
    return false;
  }
  function chipAllOff() { if (!chip) return; for (var i = 0; i < 4; i++) chipOff(i); }
  // once per update() tick (engine loop): end one-shots, drop voices that
  // stopped being refreshed (~7 ticks, like sound.voice), send the writes
  function chipAfterUpdate() {
    if (!chip) return;
    chipTicks++;
    for (var i = 0; i < 4; i++) {
      var o = chip.owner[i];
      if (!o) continue;
      if (o.until > 0 ? chipTicks >= o.until : chipTicks - o.last > 7) chipOff(i);
    }
    chip.lastFrame = Date.now();
    var ctx = audioCtx;
    if (ctx && ctx.state === "suspended") { try { ctx.resume(); } catch (e) { /* */ } }
    if (chip.mode === "worklet" && chip.port) {
      chip.port.postMessage({ w: chip.pending, v: sfxMasterVol, live: true });
      chip.pending = [];
    }
  }


  // ---- v3.61 SEQUENCE SOUNDS (Sound kind "seq") --------------------------
  // A Synth One sequence: up to 8 channels of notes with per-frame tables
  // (volume, arpeggio, pitch, pulse width, wave), counted in frames. The
  // synth is seqCore.js (window.__pkSeqCore, inlined before the engine; the
  // Sound editor runs the same code for its previews). It plays in an
  // AudioWorklet (ScriptProcessor fallback). sound.play / hold / release /
  // stop / isPlaying / duration and music.play all accept a seq sound.
  var seqRun = null;    // { core (compiles here; renders here in the fallback), port, mode, queue }
  var seqIds = 0;
  var seqActive = {};   // name -> [{ id, end (ms; Infinity = loops) }]
  var seqMusic = null;  // { id, name } while a seq sound is the music track
  function seqDef(d) {
    if (d._seqc === undefined) {
      d._seqc = null;
      try { if (window.__pkSeqCore) d._seqc = seqOpenCore().compile(d.seq); } catch (e) { d._seqc = null; }
      if (!d._seqc) post("warn", "Sound " + d.name + " has no playable sequence");
    }
    return d._seqc;
  }
  function seqOpenCore() {
    if (!seqRun) seqRun = { core: window.__pkSeqCore(), port: null, mode: "", queue: [] };
    return seqRun.core;
  }
  function seqOpen() {
    seqOpenCore();
    if (seqRun.mode) return seqRun;
    var ctx = ensureAudio();
    if (!ctx) { seqRun.mode = "none"; return seqRun; }
    function startScript() {
      var node = ctx.createScriptProcessor(1024, 0, 1);
      node.onaudioprocess = function (ev) { seqRun.core.render(ev.outputBuffer.getChannelData(0), ctx.sampleRate, 1); };   // v3.72: volume is per sound
      node.connect(audioOut(ctx));
      seqRun.mode = "script";
      for (var i = 0; i < seqRun.queue.length; i++) seqLocal(seqRun.queue[i]);
      seqRun.queue = [];
    }
    if (ctx.audioWorklet && typeof AudioWorkletNode !== "undefined") {
      var src = "var core = (" + window.__pkSeqCore.toString() + ")();\n" +
        "class PixelkadeSeq extends AudioWorkletProcessor {\n" +
        "  constructor() { super(); var me = this; me.vol = 0.6;\n" +
        "    me.port.onmessage = function (e) { var m = e.data;\n" +
        "      if (m.op === 'play') core.play(m.id, m.seq, m.loop, m.gain);\n" +
        "      else if (m.op === 'stop') core.stop(m.id);\n" +
        "      else if (m.op === 'stopAll') core.stopAll();\n" +
        "      else if (m.op === 'gain') core.setGain(m.id, m.gain);\n" +
        "      if (m.v !== undefined) me.vol = m.v; }; }\n" +
        "  process(ins, outs) { core.render(outs[0][0], sampleRate, this.vol); return true; }\n" +
        "}\n" +
        "registerProcessor('pixelkade-seq', PixelkadeSeq);\n";
      var url = null;
      try { url = URL.createObjectURL(new Blob([src], { type: "application/javascript" })); } catch (e) { url = null; }
      if (!url) { startScript(); return seqRun; }
      seqRun.mode = "loading";
      ctx.audioWorklet.addModule(url).then(function () {
        var node = new AudioWorkletNode(ctx, "pixelkade-seq", { numberOfInputs: 0, outputChannelCount: [1] });
        node.connect(audioOut(ctx));
        seqRun.port = node.port;
        seqRun.mode = "worklet";
        for (var i = 0; i < seqRun.queue.length; i++) seqRun.port.postMessage(seqRun.queue[i]);
        seqRun.queue = [];
      }).catch(function () { if (seqRun.mode === "loading") startScript(); });
    } else {
      startScript();
    }
    return seqRun;
  }
  function seqLocal(m) {
    var c = seqRun.core;
    if (m.op === "play") c.play(m.id, m.seq, m.loop, m.gain);
    else if (m.op === "stop") c.stop(m.id);
    else if (m.op === "stopAll") c.stopAll();
    else if (m.op === "gain") c.setGain(m.id, m.gain);
  }
  function seqSend(m) {
    var r = seqOpen();
    m.v = 1;   // v3.72: the worklet's master stays 1; each sound's gain carries its Music / SFX volume
    if (r.mode === "worklet") r.port.postMessage(m);
    else if (r.mode === "script") seqLocal(m);
    else if (r.mode === "loading") r.queue.push(m);
  }
  // start a seq sound; returns its id (0 = not playable)
  function seqStart(d, loop, gain) {
    var c = seqDef(d); if (!c) return 0;
    var id = ++seqIds;
    seqSend({ op: "play", id: id, seq: d.seq, loop: !!loop, gain: gain });
    var key = String(d.name);
    var arr = seqActive[key] || (seqActive[key] = []);
    arr.push({ id: id, end: loop ? Infinity : Date.now() + c.seconds * 1000 + 30 });
    return id;
  }
  function seqStopId(id) {
    seqSend({ op: "stop", id: id });
    for (var k in seqActive) {
      var a = seqActive[k];
      for (var i = a.length - 1; i >= 0; i--) if (a[i].id === id) a.splice(i, 1);
    }
  }
  function seqStopName(name) {
    var a = seqActive[name]; if (!a || !a.length) return;
    for (var i = 0; i < a.length; i++) seqSend({ op: "stop", id: a[i].id });
    seqActive[name] = [];
  }
  function seqPlaying(name) {
    var a = seqActive[name]; if (!a) return false;
    var now = Date.now();
    for (var i = a.length - 1; i >= 0; i--) if (a[i].end < now) a.splice(i, 1);
    return a.length > 0;
  }
  // a held (Continuous) sequence loops until the game stops holding it
  function seqHeldStart(d) {
    if (isMusicDef(d) && !musicEnabled) return null;   // v3.72: music switched off
    var id = seqStart(d, true, seqVol(d) * busVol(d));
    return id ? { seqId: id, def: d, lastT: 0 } : null;
  }
  function seqVol(d) { return (d.volume !== undefined && d.volume !== null) ? d.volume : 1; }

  window.sound = {
    play: function (name) {
      var key = String(name);
      var d = soundDefs[key];
      if (!d) { if (!missingSounds[key]) { missingSounds[key] = true; post("warn", "Unknown sound: " + key); } return; }
      // a "Continuous"-flagged sound is a held loop — synth drone OR looping
      // file SFX (v3.28): play() routes to hold() for both (no throttle —
      // hold needs its every-frame refresh)
      if (d.held) { window.sound.hold(key); return; }
      var now = Date.now();
      if (soundLast[key] && now - soundLast[key] < SFX_THROTTLE_MS) return; // retrigger guard
      soundLast[key] = now;
      if (isMusicDef(d) && !musicEnabled) { musicWanted[key] = true; return; }   // v3.72: starts when music is switched back on
      if (d.kind === "seq") { seqStart(d, !!d.loop, seqVol(d) * busVol(d)); return; }   // v3.61
      if (d.kind === "file") playFileOnce(d); else playSynth(d);
    },
    beep: function (freq, dur, wave) {
      if (chipName === "pokey") { chipTone(freq, dur, wave, undefined, null); return; }   // v3.52
      playSynth({ freq: freq, duration: dur, wave: plainWave(wave) });
    },
    // v3.29 (Tetris-lab prework A): fire-and-forget one-shot at ANY pitch +
    // volume — the music primitive. Synth Sound entities play one fixed
    // freq each, so a melody would need a dozen entities; sound.tone lets
    // game code sequence music from a note table (freq per note, a tick
    // counter, one call per note). There is still NO music.* synth API —
    // music.* remains the file-track channel.
    // v3.52: optional 5th arg name -> sound.stop(name) / isPlaying(name) reach it;
    // on the POKEY chip it takes a channel for dur seconds
    tone: function (freq, dur, wave, vol, name) {
      if (chipName === "pokey") { chipTone(freq, dur, wave, vol, name); return; }
      playSynth({ freq: freq, duration: dur, wave: plainWave(wave), volume: vol, name: name ? String(name) : undefined });
    },
    // Continuous sounds (jetpack, engine, beam): call hold(name) EVERY frame
    // the sound should be on — one looping source starts on the first call
    // and fades out (the sound's release) when the calls stop. No retrigger
    // machine-gunning. release(name) cuts it immediately if you need to.
    hold: function (name) {
      var key = String(name);
      var h = heldSounds[key];
      if (h) { h.lastT = Date.now(); return; }
      var d = soundDefs[key];
      if (!d) { if (!missingSounds[key]) { missingSounds[key] = true; post("warn", "Unknown sound: " + key); } return; }
      // v3.28: file sounds loop too (buffer path with the editor's loop
      // start/end trim + crossfade; element fallback when decode failed)
      if (isMusicDef(d) && !musicEnabled) return;   // v3.72: music switched off (hold is called every frame, so it resumes by itself)
      var built = (d.kind === "seq") ? seqHeldStart(d) : (d.kind === "file") ? startHeldFile(d) : startHeld(d);
      if (built) { built.lastT = Date.now(); heldSounds[key] = built; }
    },
    release: function (name) { releaseHeld(String(name)); },
    // v3.43 — sound.voice(channel, freq, wave, vol): a HELD TONE OF ANY
    // PITCH, like one channel of a sound chip (POKEY/SID/AY). Call it every
    // frame the channel should sound; freq and vol may change every call
    // (they glide in ~5ms, no retrigger clicks) — a falling whistle, an
    // engine hum, footsteps, a siren, all from code with no Sound entity.
    // vol 0, sound.voiceOff(channel), or simply not calling it for ~7 frames
    // silences it. Changing wave restarts the channel. wave: "square" |
    // "sawtooth" | "triangle" | "sine" | "noise" (pitched noise).
    voice: function (ch, freq, wave, vol) {
      // v3.52: the POKEY chip, or (Pixelkade) the exact form / chip-only waves converted
      if (chipName === "pokey") { chipVoice(ch, freq, wave, vol); return; }
      if (freq && typeof freq === "object") {
        var pl = regsToPlain(freq);
        if (!pl || !(pl.vol > 0)) { releaseHeld("voice:" + String(ch)); return; }
        freq = pl.freq; wave = pl.wave; vol = pl.vol;
      }
      wave = plainWave(wave);
      var key = "voice:" + String(ch);
      var h = heldSounds[key];
      wave = wave || "square";
      if (!(vol > 0) || !(freq > 0)) { if (h) releaseHeld(key); return; }
      if (h && h.def.wave !== wave) { releaseHeld(key); h = null; }
      if (!h) {
        var built = startHeld({ freq: freq, wave: wave, volume: vol, attack: 0.005, release: 0.03 });
        if (built) { built.lastT = Date.now(); heldSounds[key] = built; }
        return;
      }
      h.lastT = Date.now();
      var ctx = audioCtx; if (!ctx) return;
      var t = ctx.currentTime, src = h.nodes[h.nodes.length - 1];
      try {
        if (wave === "noise") src.playbackRate.setTargetAtTime(Math.max(0.01, freq / 440), t, 0.005);
        else src.frequency.setTargetAtTime(freq, t, 0.005);
        h.gain.gain.setTargetAtTime(Math.max(0.0001, vol * sfxMasterVol), t, 0.005);
      } catch (e) { /* */ }
    },
    // v3.58: POKEY's AUDCTL register (the chip's shared control: 15 kHz clock,
    // joined channels, high-pass filters) exactly as an original Atari game
    // wrote it, e.g. sound.audctl(0x05). POKEY chip only; ignored otherwise.
    audctl: function (value) {
      if (chipName !== "pokey") return;
      chipOpen();
      chipWrite(8, (value | 0) & 255);
    },
    voiceOff: function (ch) {
      if (chipName === "pokey") {   // v3.52
        if (!chip) return;
        var k = String(ch), n = parseInt(k, 10);
        for (var vi = 0; vi < 4; vi++) {
          var vo = chip.owner[vi];
          if ((String(n) === k && n === vi + 1) || (vo && vo.key === k)) chipOff(vi);
        }
        return;
      }
      releaseHeld("voice:" + String(ch));
    },
    // v3.52 (tracker row 89): silence every sound the game started — synth and
    // file one-shots, held sounds, chip channels. Music (music.*) keeps playing.
    stopAll: function () {
      for (var vk in activeVoices) window.sound.stop(vk);
      for (var fk in activeFiles) window.sound.stop(fk);
      releaseAllHeld();
      chipAllOff();
      if (seqRun) { seqSend({ op: "stopAll" }); seqActive = {}; if (seqMusic) seqMusic = null; }   // v3.61
    },
    // stop(name) — cut any still-playing ONE-SHOT voices of this sound early
    // (fade to silence in ~30ms for synth; immediate cut for file clones).
    // For held sounds use release(). No-op if the sound already ended. Lets
    // game code kill a long SFX on an event — e.g. silence a dive swoop the
    // instant the diving alien is destroyed.
    // v3.40 FIX: this used to ONLY touch activeVoices (SYNTH one-shots) —
    // a FILE one-shot (playFileOnce's cloned <audio> elements, tracked in
    // activeFiles since v3.38's isPlaying()) was never stopped at all, so
    // stop() silently did nothing for the vast majority of real SFX/jingles
    // (uploaded audio, not procedural synth tones). Now cuts both registries.
    stop: function (name) {
      var key = String(name);
      delete musicWanted[key];
      chipStopName(key);   // v3.52: a named tone on the POKEY chip
      seqStopName(key);    // v3.61: a sequence sound
      var arr = activeVoices[key];
      if (arr && arr.length) {
        var ctx = audioCtx;
        if (!ctx) {
          activeVoices[key] = [];
        } else {
          var t = ctx.currentTime;
          for (var i = 0; i < arr.length; i++) {
            try {
              var g = arr[i];
              g.gain.cancelScheduledValues(t);
              g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), t);
              g.gain.linearRampToValueAtTime(0.0001, t + 0.03);
            } catch (e) { /* */ }
          }
          activeVoices[key] = [];
        }
      }
      var files = activeFiles[key];
      if (files && files.length) {
        for (var j = 0; j < files.length; j++) {
          // pause() does NOT fire "ended", so playFileOnce's own "ended"
          // cleanup listener never runs for a stop()-cut clone — clear the
          // registry entry here too, or isPlaying(key) would keep reporting
          // true forever for a clone that's actually silent now.
          try { files[j].pause(); files[j].currentTime = 0; } catch (e) { /* */ }
        }
        activeFiles[key] = [];
      }
    },
    // duration(name) — play length in seconds: a FILE sound's loaded length
    // (from its <audio> element) or a synth sound's configured duration; 0 if
    // not known yet (a file's metadata is still loading). Lets game code time
    // an intro to a jingle sample without hardcoding the length.
    duration: function (name) {
      var key = String(name);
      var a = audioEls[key];
      if (a && isFinite(a.duration) && a.duration > 0) return a.duration;
      var d = soundDefs[key];
      if (d && d.kind === "seq") { var sc = seqDef(d); return sc ? sc.seconds : 0; }   // v3.61
      if (d && d.kind !== "file" && d.duration > 0) return d.duration;
      return 0;
    },
    // isPlaying(name) (v3.38) — true if this sound has an active voice RIGHT
    // NOW: a held/continuous loop, a still-sounding synth one-shot, or a
    // still-sounding file one-shot. False once it's fully finished (or was
    // never started). Lets game code sequence one sound after another
    // without hardcoding lengths — e.g. "is the jingle still playing? no?
    // then start the next thing" — instead of the older duration()*fps
    // countdown workaround, which drifts if the actual sample length
    // doesn't match what was assumed.
    isPlaying: function (name) {
      var key = String(name);
      if (heldSounds[key]) return true;
      var v = activeVoices[key]; if (v && v.length) return true;
      var f = activeFiles[key]; if (f && f.length) return true;
      if (chipNamePlaying(key)) return true;   // v3.52
      if (seqPlaying(key)) return true;        // v3.61
      return false;
    }
  };
  window.music = {
    // Set/replace the playlist that next()/prev() cycle (defaults to every
    // loop-flagged track). Pass an array of sound names.
    playlist: function (names) { if (names && names.length) { musicList = names.map(String); musicIndex = 0; } },
    // Play a track by name; with no arg, play the current playlist item.
    play: function (name) {
      if (name === undefined || name === null) name = musicList[musicIndex];
      if (!name) return;
      musicDesired = String(name); // remembered so the pause menu can resume it
      if (!musicEnabled) return;    // muted by the pause menu — start later when re-enabled
      var d = soundDefs[String(name)];
      if (d && d.kind === "seq") {   // v3.61: a sequence as the music track (music volume, its own loop flag)
        window.music.stop();
        var mid = seqStart(d, !!d.loop, musicVol * seqVol(d));
        if (mid) { seqMusic = { id: mid, name: String(name), def: d }; musicName = String(name); }
        var mli = musicList.indexOf(String(name)); if (mli >= 0) musicIndex = mli;
        return;
      }
      if (!d || d.kind !== "file") { post("warn", "music.play expects a file or sequence sound: " + name); return; }
      var a = audioEls[String(name)]; if (!a) return;
      window.music.stop();
      musicEl = a; musicName = String(name);
      // v3.38 FIX: loop follows the SOUND's own "loop" flag now, not
      // "am I alone in the playlist" (musicList.length <= 1). The old rule
      // meant a NON-looping track (e.g. a one-shot jingle) still looped
      // forever if it happened to be played while the playlist held 0 or 1
      // other (loop-flagged) entries — a real bug, and the likely actual
      // cause behind jingles that wouldn't stop / themes that seemed to
      // overlap: a jingle stuck looping never fires "ended", so nothing
      // ever naturally moved on to restart the main theme. Multi-track
      // playlists still auto-advance via onended below — unaffected, since
      // a looping element never fires "ended" regardless of how loop got
      // set. BEHAVIOR CHANGE: a solo track that was never flagged "loop" in
      // the Sound editor no longer auto-loops just because it's alone — it
      // now plays once and stops, matching what the loop flag actually says.
      musicEl.loop = !!d.loop;
      musicEl.onended = function () { if (musicList.length > 1) window.music.next(); };
      musicEl.volume = musicVol * hostVol * ((d.volume !== undefined && d.volume !== null) ? d.volume : 1);
      var li = musicList.indexOf(String(name)); if (li >= 0) musicIndex = li;
      try { musicEl.currentTime = 0; musicEl.play(); } catch (e) { /* */ }
    },
    pause: function () {
      if (seqMusic) { seqStopId(seqMusic.id); seqMusic.paused = true; return; }   // v3.61: a sequence pauses by stopping
      if (musicEl) { try { musicEl.pause(); } catch (e) { /* */ } }
    },
    resume: function () {
      if (seqMusic && seqMusic.paused) { var nm = seqMusic.name; seqMusic = null; window.music.play(nm); return; }   // restarts from the top
      if (musicEl) { try { musicEl.play(); } catch (e) { /* */ } }
    },
    stop: function () {
      if (seqMusic) { seqStopId(seqMusic.id); seqMusic = null; musicName = null; }   // v3.61
      if (musicEl) { try { musicEl.pause(); musicEl.currentTime = 0; } catch (e) { /* */ } musicEl = null; musicName = null; }
    },
    next: function () { if (!musicList.length) return; musicIndex = (musicIndex + 1) % musicList.length; window.music.play(musicList[musicIndex]); },
    prev: function () { if (!musicList.length) return; musicIndex = (musicIndex - 1 + musicList.length) % musicList.length; window.music.play(musicList[musicIndex]); },
    // isPlaying(name?) (v3.38) — true if the CURRENT music track is
    // actively sounding right now (not paused, not stopped, not ended).
    // Pass a name to ask about a SPECIFIC track instead ("is jingle_1 still
    // playing?") — false if a different track is now current, even if
    // something else is playing. No-arg form answers "is anything playing".
    isPlaying: function (name) {
      if (seqMusic) {   // v3.61
        if (name !== undefined && name !== null && String(name) !== seqMusic.name) return false;
        return seqPlaying(seqMusic.name);
      }
      if (!musicEl || musicEl.paused || musicEl.ended) return false;
      if (name !== undefined && name !== null && String(name) !== musicName) return false;
      return true;
    },
    current: function () { return musicName; },
    volume: function (v) {
      musicVol = (v < 0 ? 0 : v > 1 ? 1 : v); if (musicEl) musicEl.volume = musicVol * hostVol;
      regainSounds();   // v3.72: looping sounds the game started with sound.play / hold
      if (seqMusic) seqSend({ op: "gain", id: seqMusic.id, gain: musicVol * seqVol(seqMusic.def) });   // v3.61
    },
    // Master on/off from the pause menu. Off stops playback but remembers the
    // desired track; on resumes it (or a game's later music.play() call).
    // Idempotent: a no-op when already in the requested state, so re-applying
    // settings (e.g. on every volume step) doesn't restart the track.
    setEnabled: function (on) {
      on = !!on;
      if (on === musicEnabled) return; // no state change — don't touch playback
      musicEnabled = on;
      if (musicEnabled) {
        if (musicDesired) window.music.play(musicDesired);
        for (var wk in musicWanted) { delete musicWanted[wk]; window.sound.play(wk); }   // v3.72
        for (var hk2 in musicHeldWanted) { delete musicHeldWanted[hk2]; window.sound.hold(hk2); }   // (the game keeps holding it, or it fades as usual)
      } else {
        window.music.stop();
        // v3.72: looping sounds the game started itself are music too
        for (var mk in soundDefs) {
          if (!isMusicDef(soundDefs[mk])) continue;
          var wasHeld = !!heldSounds[mk];
          var on = wasHeld || seqPlaying(mk) || (activeFiles[mk] && activeFiles[mk].length) || (activeVoices[mk] && activeVoices[mk].length);
          if (!on) continue;
          window.sound.stop(mk); releaseHeld(mk);
          if (wasHeld) musicHeldWanted[mk] = true; else musicWanted[mk] = true;   // both come back when music is switched on
        }
      }
    },
    enabled: function () { return musicEnabled; }
  };

  // ---- settings + pause menu -------------------------------------------
  // A built-in, game-agnostic options overlay (press P or Esc). Freezes the
  // game while open and edits three persisted settings: music on/off, music
  // volume, SFX volume. Persistence: localStorage when we own the document
  // (the standalone export), else a postMessage bridge to the parent editor
  // (the sandboxed preview can't touch storage). Initial values are injected
  // at boot as window.__PIXELCADE_SETTINGS.
  var settings = { musicOn: true, musicVol: 0.5, sfxVol: 0.6 };
  var savedGameOptions = {};
  var optionDraft = {};
  var trainerUsed = false;
  var paused = false;
  var menuSel = 0;
  var menuPage = "main"; // "main" | "keys" | "game" | "trainer"
  var menuTop = 0;       // v3.76: first visible row when a page scrolls
  var MENU_ROWS = 8;     // v3.76: rows shown at once

  // v3.45: a game shapes its pause menu with pauseMenu.configure(opts), once
  // in init():
  //   music:    false hides Music and Music vol (games with no music tracks,
  //             e.g. POKEY games, whose sound all goes through SFX)
  //   sfxLabel: the SFX row's label (e.g. "Sound vol")
  //   keys:     [[key, action], ...] listed on the Controls page, e.g.
  //             [["Arrows", "Move"], ["Space", "Jump"], ["F2 / Return", "START"]]
  // The engine adds its own keys (P / Esc and F5) to the end of that list.
  var menuCfg = { music: true, sfxLabel: "SFX vol", keys: [] };
  window.pauseMenu = {
    configure: function (o) {
      if (!o || typeof o !== "object") return;
      if (typeof o.music === "boolean") menuCfg.music = o.music;
      if (typeof o.sfxLabel === "string") menuCfg.sfxLabel = o.sfxLabel;
      if (Array.isArray(o.keys)) menuCfg.keys = o.keys.filter(function (k) { return Array.isArray(k) && k.length >= 2; })
        .map(function (k) { return [String(k[0]), String(k[1])]; });
      window.__PIXELCADE_CONTROLS = menuCfg.keys.slice();   // v3.72: the launcher shows these on its controls card
      menuSel = 0;
    },
    open: function () { if (!paused) { paused = true; menuPage = "main"; menuSel = 0; menuTop = 0; } },
    isOpen: function () { return paused; }
  };
  function menuRows() {
    var r = [];
    if (menuCfg.music) {
      r.push({ id: "musicOn", label: "Music", val: settings.musicOn ? "ON" : "OFF" });
      r.push({ id: "musicVol", label: "Music vol", bar: true, v: settings.musicVol });
    }
    r.push({ id: "sfxVol", label: menuCfg.sfxLabel, bar: true, v: settings.sfxVol });
    if (optionSpecs("game").length) r.push({ id: "gameOptions", label: "Game options", val: "▶" });
    if (optionSpecs("trainer").length) r.push({ id: "trainer", label: "Trainer", val: "▶" });
    r.push({ id: "keys", label: "Controls", val: "▶" });
    r.push({ id: "restart", label: "Restart game", val: "F5" });
    r.push({ id: "resume", label: "Resume", val: "" });
    return r;
  }
  function optionSpecs(category) {
    var list = window.settings && Array.isArray(window.settings.optionSpec) ? window.settings.optionSpec : [];
    return list.filter(function (o) { return (o.category === "trainer" ? "trainer" : "game") === category; });
  }
  function optionSame(a, b) {
    return typeof a === "number" && typeof b === "number" ? Math.abs(a - b) < 0.000001 : a === b;
  }
  function trainerActive() {
    var list = optionSpecs("trainer");
    for (var i = 0; i < list.length; i++) {
      var o = list[i];
      if (!optionSame(optionDraft[o.id], o.default)) return true;
    }
    return false;
  }
  function optionLabel(o, v) {
    if (o.type === "toggle") return v ? "ON" : "OFF";
    if (o.type === "number") return numberText(o, v);
    if (o.type === "choice") {
      for (var i = 0; i < o.choices.length; i++) if (optionSame(o.choices[i].value, v)) return o.choices[i].label;
    }
    return String(v);
  }
  function optionRows(category) {
    var r = optionSpecs(category).map(function (o) {
      return { id: "option:" + o.id, label: o.label, val: optionLabel(o, optionDraft[o.id]), option: o };
    });
    r.push({ id: "back", label: "Back", val: "◀" });   // v3.76: a way back for one-button pads
    return r;
  }
  // v3.76: back to the main page, on the row this page was opened from
  function menuBack() {
    var from = menuPage === "trainer" ? "trainer" : "gameOptions";
    menuPage = "main"; menuTop = 0;
    var r = menuRows(); menuSel = 0;
    for (var i = 0; i < r.length; i++) if (r[i].id === from) menuSel = i;
  }
  // v3.76: a number option's value with the step's decimals (0.1 -> "0.3")
  function stepDecimals(o) { var t = String(o.step || 1).split(".")[1]; return t ? Math.min(6, t.length) : 0; }
  function numberText(o, v) { var d = stepDecimals(o); return d ? Number(v).toFixed(d) : String(Math.round(v)); }
  function currentMenuRows() {
    if (menuPage === "game") return optionRows("game");
    if (menuPage === "trainer") return optionRows("trainer");
    return menuRows();
  }
  function menuKeyList() {
    return menuCfg.keys.concat([["P / Esc", "Pause menu"], ["F5", "Restart game"]]);
  }
  function menuSelId() {
    var r = currentMenuRows();
    if (!r.length) return "";
    if (menuSel >= r.length) menuSel = r.length - 1;
    return r[menuSel].id;
  }
  function menuActivate() {
    var id = menuSelId();
    if (id === "resume") paused = false;
    else if (id === "restart") restartGame();
    else if (id === "keys") menuPage = "keys";
    else if (id === "gameOptions") { menuPage = "game"; menuSel = 0; menuTop = 0; }
    else if (id === "trainer") { menuPage = "trainer"; menuSel = 0; menuTop = 0; }
    else if (id === "back") menuBack();
    else if (id === "musicOn") menuAdjust(1);
    else if (id.indexOf("option:") === 0) menuAdjust(1);
  }

  // v3.44: restart the game (Atari RESET, the pause menu's "Restart game").
  // A game can do its own warm restart by defining window.onReset(); otherwise
  // the document reloads, which is a cold start (init() runs afresh).
  function restartGame() {
    paused = false;
    // v3.76: restart-only choices take effect now. A warm reset (onReset) sees
    // them in settings.options; a cold reload finds them in window.name
    // (sessionOptions), which survives the reload in every host — a sandboxed
    // preview or the launcher can't reload with new settings any other way.
    var specs = window.settings && Array.isArray(window.settings.optionSpec) ? window.settings.optionSpec : [];
    for (var i = 0; i < specs.length; i++) {
      if (Object.prototype.hasOwnProperty.call(optionDraft, specs[i].id)) window.settings.options[specs[i].id] = optionDraft[specs[i].id];
    }
    rememberSessionOptions();
    if (typeof window.onReset === "function") {
      try { window.onReset(); return; } catch (e) { post("error", "onReset(): " + e.message); }
    }
    // v3.76: a host that starts games itself (the Pixelkade Launcher, whose
    // sealed frame can't reload) restarts the game for us
    if (typeof window.__PIXELCADE_RESTART === "function") {
      try { window.__PIXELCADE_RESTART(); return; } catch (e) { /* fall back to a reload */ }
    }
    try { window.location.reload(); } catch (e) { /* */ }
  }

  function loadSettings() {
    var s = null;
    try { if (window.__PIXELCADE_SETTINGS && typeof window.__PIXELCADE_SETTINGS === "object") s = window.__PIXELCADE_SETTINGS; } catch (e) { /* */ }
    if (!s) { try { var raw = window.localStorage.getItem("pixelcade-settings"); if (raw) s = JSON.parse(raw); } catch (e) { /* sandboxed: no storage */ } }
    if (s) {
      if (typeof s.musicOn === "boolean") settings.musicOn = s.musicOn;
      if (typeof s.musicVol === "number") settings.musicVol = Math.max(0, Math.min(1, s.musicVol));
      if (typeof s.sfxVol === "number") settings.sfxVol = Math.max(0, Math.min(1, s.sfxVol));
      if (s.gameOptions && typeof s.gameOptions === "object") savedGameOptions = s.gameOptions;
    }
    var gameSettings = window.settings || {};
    var key = String(gameSettings.storageKey || "game");
    var stored = sessionOptions(key) ||   // v3.76: this run's choices, carried across "Restart game"
      (savedGameOptions[key] && typeof savedGameOptions[key] === "object" ? savedGameOptions[key] : {});
    var specs = Array.isArray(gameSettings.optionSpec) ? gameSettings.optionSpec : [];
    optionDraft = {};
    var resolvedOptions = {};
    for (var i = 0; i < specs.length; i++) {
      var o = specs[i], v = Object.prototype.hasOwnProperty.call(stored, o.id) ? stored[o.id] : gameSettings.options[o.id];
      if (o.type === "toggle") v = !!v;
      else if (o.type === "number") v = typeof v === "number" && isFinite(v) ? Math.max(o.min, Math.min(o.max, v)) : o.default;
      else {
        var valid = false;
        for (var j = 0; j < o.choices.length; j++) if (optionSame(o.choices[j].value, v)) valid = true;
        if (!valid) v = o.default;
      }
      optionDraft[o.id] = v;
      resolvedOptions[o.id] = v;
    }
    // settings is the game's public configuration. Keep its option values
    // resolved at boot; pause-menu state (trainerUsed and saved drafts) remains
    // engine-private, so the game's settings object is never mutated.
    window.settings = Object.assign({}, gameSettings, { options: resolvedOptions });
    trainerUsed = trainerActive();
    // v3.76: options.json problems were silent (the pages just didn't appear)
    if (gameSettings.optionsError) post("error", String(gameSettings.optionsError), { file: "options.json" });
    if (Array.isArray(gameSettings.optionsWarnings)) gameSettings.optionsWarnings.forEach(function (w) { post("warn", String(w), { file: "options.json" }); });
  }
  // v3.76: window.name outlives a reload of this frame (srcdoc and sandboxed
  // frames included), so "Restart game" keeps this run's option choices.
  var SESSION_TAG = "pxk-opts:";
  function sessionOptions(key) {
    try {
      var n = String(window.name || "");
      if (n.indexOf(SESSION_TAG) !== 0) return null;
      var o = JSON.parse(n.slice(SESSION_TAG.length));
      return o && o.key === key && o.values && typeof o.values === "object" ? o.values : null;
    } catch (e) { return null; }
  }
  function rememberSessionOptions() {
    try {
      var key = String((window.settings && window.settings.storageKey) || "game");
      window.name = SESSION_TAG + JSON.stringify({ key: key, values: optionDraft });
    } catch (e) { /* */ }
  }
  function saveSettings() {
    var payload = { musicOn: settings.musicOn, musicVol: settings.musicVol, sfxVol: settings.sfxVol, gameOptions: savedGameOptions };
    try { window.localStorage.setItem("pixelcade-settings", JSON.stringify(payload)); } catch (e) { /* sandboxed */ }
    try { parent.postMessage({ type: "pixelcade-settings-save", settings: payload }, "*"); } catch (e) { /* */ }
  }
  function applySettings() {
    sfxMasterVol = settings.sfxVol;
    regainSounds();   // v3.72: sounds already playing follow the new volumes
    // v3.45: keep the boot-time copy current, so game-side sound (pokey.js
    // reads __PIXELCADE_SETTINGS.sfxVol) follows the menu live
    try { window.__PIXELCADE_SETTINGS = { musicOn: settings.musicOn, musicVol: settings.musicVol, sfxVol: settings.sfxVol, gameOptions: savedGameOptions }; } catch (e) { /* */ }
    window.music.volume(settings.musicVol);
    window.music.setEnabled(settings.musicOn);
  }

  function menuAdjust(dir) {
    var id = menuSelId();
    if (id === "musicOn") { settings.musicOn = !settings.musicOn; }
    else if (id === "musicVol") { settings.musicVol = Math.max(0, Math.min(1, Math.round((settings.musicVol + dir * 0.1) * 10) / 10)); }
    else if (id === "sfxVol") { settings.sfxVol = Math.max(0, Math.min(1, Math.round((settings.sfxVol + dir * 0.1) * 10) / 10)); }
    else if (id === "keys" && dir > 0) { menuPage = "keys"; return; }
    else if (id.indexOf("option:") === 0) {
      var rows = currentMenuRows(), row = rows[menuSel], o = row && row.option;
      if (!o) return;
      var v = optionDraft[o.id];
      if (o.type === "toggle") v = !v;
      else if (o.type === "choice") {
        var at = 0;
        for (var i = 0; i < o.choices.length; i++) if (optionSame(o.choices[i].value, v)) at = i;
        v = o.choices[(at + dir + o.choices.length) % o.choices.length].value;
      } else {
        var step = o.step > 0 ? o.step : 1;
        v = Math.max(o.min, Math.min(o.max, Math.round((v + dir * step) / step) * step));
        v = Number(v.toFixed(stepDecimals(o)));   // v3.76: no 0.30000000000000004
      }
      optionDraft[o.id] = v;
      rememberSessionOptions();
      var gameKey = String((window.settings && window.settings.storageKey) || "game");
      savedGameOptions[gameKey] = Object.assign({}, savedGameOptions[gameKey] || {}, optionDraft);
      if (o.apply !== "restart") window.settings.options[o.id] = v;
      if (o.category === "trainer" && !optionSame(v, o.default)) trainerUsed = true;
    }
    else return;
    applySettings();
    saveSettings();
    if (id === "sfxVol") playSynth({ freq: 620, duration: 0.07, wave: "square", volume: 0.6 }); // audible SFX preview
  }

  // the Controls page: the game's keys, then the engine's
  function drawKeysPage(px, py, pw, ph, fs) {
    var list = menuKeyList();
    var top = py + Math.round(ph * 0.27), bottom = py + ph - Math.round(ph * 0.16);
    var rowH = Math.min(Math.round(ph * 0.11), Math.floor((bottom - top) / Math.max(1, list.length)));
    var f = Math.max(8, Math.min(fs, Math.round(rowH * 0.8)));
    ctx.font = f + "px monospace";
    var lx = px + Math.round(pw * 0.08), rx = px + Math.round(pw * 0.92);
    for (var i = 0; i < list.length; i++) {
      var cy = top + Math.round(rowH * (i + 0.5));
      ctx.textAlign = "left"; ctx.fillStyle = "#ffcd75";
      ctx.fillText(list[i][0], lx, cy);
      ctx.textAlign = "right"; ctx.fillStyle = "#e0e0e0";
      ctx.fillText(list[i][1], rx, cy);
    }
    ctx.font = Math.round(fs * 0.8) + "px monospace";
    ctx.fillStyle = "#7a7a8c"; ctx.textAlign = "center";
    ctx.fillText("enter / esc / ← back", px + pw / 2, py + ph - Math.round(ph * 0.08));
  }

  // v3.76: shorten text with "…" to fit maxW at the current font
  function clipText(t, maxW) {
    t = String(t);
    if (maxW <= 0 || ctx.measureText(t).width <= maxW) return t;
    while (t.length > 1 && ctx.measureText(t + "…").width > maxW) t = t.slice(0, -1);
    return t + "…";
  }
  function wrapText(t, maxW) {
    var words = String(t).split(" "), out = [], line = "";
    for (var i = 0; i < words.length; i++) {
      var tryLine = line ? line + " " + words[i] : words[i];
      if (line && ctx.measureText(tryLine).width > maxW) { out.push(line); line = words[i]; }
      else line = tryLine;
    }
    if (line) out.push(line);
    return out;
  }
  function drawPauseMenu() {
    var W = canvas.width, H = canvas.height;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = "rgba(0,0,0,0.72)";
    ctx.fillRect(0, 0, W, H);
    // v3.72 (Kevin: rows too close together): a taller panel, rows given
    // more of it, so each row has clear space around it
    var pw = Math.min(Math.round(W * 0.72), 460);
    var ph = Math.min(Math.round(H * 0.86), 390);
    var px = Math.round((W - pw) / 2), py = Math.round((H - ph) / 2);
    var u = Math.max(2, Math.round(pw / 120)); // pixel unit for the chunky border
    ctx.fillStyle = "#ffcd75"; ctx.fillRect(px - u, py - u, pw + u * 2, ph + u * 2); // outer frame
    ctx.fillStyle = "#1a1a2e"; ctx.fillRect(px, py, pw, ph);                          // panel
    var fs = Math.max(10, Math.round(Math.min(ph / 15, pw / 22)));
    ctx.textBaseline = "middle";
    ctx.font = Math.round(fs * 1.5) + "px monospace";
    ctx.fillStyle = "#ffcd75"; ctx.textAlign = "center";
    var pageTitle = menuPage === "keys" ? "CONTROLS" : menuPage === "game" ? "GAME OPTIONS" : menuPage === "trainer" ? "TRAINER" : "PAUSED";
    ctx.fillText(pageTitle, px + pw / 2, py + Math.round(ph * 0.12));
    if (menuPage === "keys") { drawKeysPage(px, py, pw, ph, fs); ctx.restore(); return; }
    if (menuPage === "trainer" && trainerUsed) {
      ctx.font = Math.max(8, Math.round(fs * 0.65)) + "px monospace";
      ctx.fillStyle = "#ffcd75"; ctx.textAlign = "center";
      ctx.fillText((trainerActive() ? "TRAINER ACTIVE" : "TRAINER USED") + " - HIGH SCORES DISABLED", px + pw / 2, py + Math.round(ph * 0.205));
    }
    ctx.textAlign = "left";
    ctx.font = fs + "px monospace";
    var rows = currentMenuRows();
    if (menuSel >= rows.length) menuSel = rows.length - 1;
    // v3.76: at most MENU_ROWS rows show; the page scrolls to keep the
    // selection in view (▲ / ▼ say there is more)
    var shown = Math.min(rows.length, MENU_ROWS);
    if (menuSel < menuTop) menuTop = menuSel;
    if (menuSel >= menuTop + shown) menuTop = menuSel - shown + 1;
    menuTop = Math.max(0, Math.min(menuTop, rows.length - shown));
    // the rows sit between the title (and the trainer notice) and the help lines
    var banner = menuPage === "trainer" && trainerUsed;
    var listTop = py + Math.round(ph * (banner ? 0.27 : 0.22)), listBottom = py + Math.round(ph * 0.80);
    var rowH = Math.min(Math.round(ph * 0.12), Math.floor((listBottom - listTop) / shown));
    var rowY0 = listTop + Math.round(rowH / 2);
    if (fs > rowH * 0.55) { fs = Math.max(9, Math.round(rowH * 0.55)); ctx.font = fs + "px monospace"; }
    var lx = px + Math.round(pw * 0.10);
    var rx = px + Math.round(pw * 0.90);
    if (menuTop > 0 || menuTop + shown < rows.length) {
      ctx.save();
      ctx.font = Math.max(8, Math.round(fs * 0.7)) + "px monospace";
      ctx.fillStyle = "#7a7a8c"; ctx.textAlign = "center";
      if (menuTop > 0) ctx.fillText("▲", px + pw / 2, rowY0 - Math.round(rowH * 0.62));
      if (menuTop + shown < rows.length) ctx.fillText("▼", px + pw / 2, listTop + shown * rowH + Math.round(ph * 0.02));
      ctx.restore();
    }
    for (var i = menuTop; i < menuTop + shown; i++) {
      var cy = rowY0 + (i - menuTop) * rowH;
      var selRow = i === menuSel;
      if (selRow) {
        ctx.fillStyle = "#ffcd75";
        ctx.fillRect(px + Math.round(pw * 0.05), cy - Math.round(rowH * 0.38), Math.round(pw * 0.90), Math.round(rowH * 0.76));
      }
      ctx.fillStyle = selRow ? "#1a1a2e" : "#e0e0e0";
      ctx.textAlign = "left";
      // v3.76: a long label is shortened so it never runs into its value
      var suffix = rows[i].option && rows[i].option.apply === "restart" ? " *" : "";
      var valW = rows[i].bar ? Math.round(pw * 0.40) : rows[i].val ? ctx.measureText(rows[i].val + suffix).width + Math.round(pw * 0.05) : 0;
      ctx.fillText(clipText((selRow ? "▶ " : "  ") + rows[i].label, rx - lx - valW), lx, cy);
      if (rows[i].bar) {
        var segs = 10, bw = Math.round(pw * 0.03), gap = Math.max(1, Math.round(bw * 0.28));
        var total = segs * bw + (segs - 1) * gap;
        var bx = rx - total, by = cy - Math.round(bw * 0.5);
        var filled = Math.round(rows[i].v * segs);
        for (var s2 = 0; s2 < segs; s2++) {
          ctx.fillStyle = s2 < filled ? (selRow ? "#1a1a2e" : "#5cb85c") : (selRow ? "#c9a35c" : "#333333");
          ctx.fillRect(bx + s2 * (bw + gap), by, bw, bw);
        }
      } else if (rows[i].val) {
        ctx.textAlign = "right";
        ctx.fillStyle = selRow ? "#1a1a2e" : "#8bd450";
        ctx.fillText(rows[i].val + suffix, rx, cy);
      }
    }
    ctx.font = Math.round(fs * 0.72) + "px monospace";
    ctx.fillStyle = "#7a7a8c"; ctx.textAlign = "center";
    var hint = "↑↓ select    ←→ change    p / esc resume";
    if (menuPage === "game" || menuPage === "trainer") {
      var selected = rows[menuSel] && rows[menuSel].option;
      hint = selected && selected.help ? selected.help : "←→ change    esc / backspace back";
      if (selected && selected.apply === "restart") hint += "  (* on restart)";
    }
    // v3.76: help text wraps onto two lines (a little smaller if it must),
    // and only then is shortened with "…"
    var hf = Math.round(fs * 0.72), hw = pw * 0.90, minF = Math.max(8, Math.round(fs * 0.6)), lines;
    for (;;) {
      ctx.font = hf + "px monospace";
      lines = wrapText(hint, hw);
      if (lines.length <= 2 || hf <= minF) break;
      hf -= 1;
    }
    if (lines.length > 2) lines = [lines[0], clipText(lines.slice(1).join(" "), hw)];
    var hy = py + ph - Math.round(ph * 0.08);
    if (lines.length === 2) {
      ctx.fillText(lines[0], px + pw / 2, hy - Math.round(hf * 0.6));
      ctx.fillText(lines[1], px + pw / 2, hy + Math.round(hf * 0.6));
    } else ctx.fillText(lines[0] || "", px + pw / 2, hy);
    ctx.restore();
  }

  // ---- HUD --------------------------------------------------------------
  // A declarative, engine-drawn overlay so a game only says WHAT to show and
  // WHERE (an anchor), not how to position/scale it. hud.set(id, spec) each
  // frame (or once); the engine draws every item after draw(), inside the
  // letterboxed game view, scaled to the window and clamped so it never clips.
  // spec: { text, anchor, size, color, margin, x, y }
  //   anchor: "top-left"|"top"|"top-right"|"left"|"center"|"right"|
  //           "bottom-left"|"bottom"|"bottom-right" (default "top-left")
  //   size/margin/x/y are in DESIGN pixels (scaled by the view); size ~10 default
  var hudItems = {};
  window.hud = {
    // spec: {text, anchor, size, margin, x, y, color, font}. Omit "font" for
    // the default system monospace label (unchanged). Pass "font" (a Library
    // font name, same as screen.print's last arg) to use a bitmap font
    // instead -- proportional/fixed spacing, tracking and pixel_font-based
    // crisp-vs-smooth all match screen.print exactly, because this runs in
    // the SAME post-blit, full-window-resolution pass: a smooth font here is
    // never touched by the low-res buffer's nearest-neighbor upscale, no
    // matter how chunky the buffered game world is underneath.
    set: function (id, spec) { if (spec === null || spec === undefined) delete hudItems[String(id)]; else hudItems[String(id)] = spec; },
    remove: function (id) { delete hudItems[String(id)]; },
    clear: function () { hudItems = {}; }
  };
  // Advance width of one bitmap-font glyph (shared by width measurement + draw).
  function hudGlyphAdvance(fnt, idx) {
    return idx == null ? fnt.space : (fnt.mode === "fixed" ? fnt.cellW : (fnt.widths[idx] != null ? fnt.widths[idx] : fnt.cellW));
  }
  function bitmapTextWidth(fnt, str) {
    var w = 0;
    for (var i = 0; i < str.length; i++) w += hudGlyphAdvance(fnt, fnt.map[str[i]]) + fnt.tracking;
    return w > 0 ? w - fnt.tracking : 0;
  }
  function drawBitmapText(fnt, str, x, y, color, scale) {
    scale = scale > 0 ? scale : 1;
    ctx.imageSmoothingEnabled = !fnt.pixelFont; // crisp for pixel fonts, real interpolation for smooth ones
    var cx = x;
    for (var i = 0; i < str.length; i++) {
      var idx = fnt.map[str[i]];
      if (idx != null) {
        var g = color ? tintedFrame(fnt.cells[idx], color) : fnt.cells[idx];
        ctx.drawImage(g, cx, y, fnt.cellW * scale, fnt.cellH * scale);
      }
      cx += (hudGlyphAdvance(fnt, idx) + fnt.tracking) * scale;
    }
  }
  function drawHUD() {
    var keys = Object.keys(hudItems);
    if (!keys.length) return;
    var vr = viewRect();
    ctx.save();
    for (var i = 0; i < keys.length; i++) {
      var it = hudItems[keys[i]];
      if (!it || it.text === undefined || it.text === null) continue;
      var text = String(it.text);
      var anchor = it.anchor || "top-left";
      var margin = (it.margin !== undefined && it.margin !== null ? it.margin : 6) * vr.scale;
      var fnt = it.font != null ? fontStore[String(it.font)] : null;
      if (fnt) {
        // ---- Library bitmap font ------------------------------------------
        var bscale = (it.size > 0 ? it.size / fnt.cellH : 1) * vr.scale;
        var tw = bitmapTextWidth(fnt, text) * bscale;
        var th = fnt.cellH * bscale;
        var ax, ay;
        if (anchor.indexOf("left") >= 0) ax = vr.ox + margin;
        else if (anchor.indexOf("right") >= 0) ax = vr.ox + vr.w - margin - tw;
        else ax = vr.ox + vr.w / 2 - tw / 2;
        if (anchor.indexOf("bottom") >= 0) ay = vr.oy + vr.h - margin - th;
        else if (anchor === "center" || anchor === "left" || anchor === "right") ay = vr.oy + vr.h / 2 - th / 2;
        else ay = vr.oy + margin;
        if (it.x) ax += it.x * vr.scale;
        if (it.y) ay += it.y * vr.scale;
        drawBitmapText(fnt, text, ax, ay, it.color || "#ffffff", bscale);
      } else {
        // ---- default: browser system font (unchanged) ---------------------
        var size = (it.size > 0 ? it.size : 10) * vr.scale;
        ctx.imageSmoothingEnabled = false;
        ctx.font = Math.max(1, Math.round(size)) + "px monospace";
        ctx.fillStyle = it.color || "#ffffff";
        var ax2, ay2;
        if (anchor.indexOf("left") >= 0) { ax2 = vr.ox + margin; ctx.textAlign = "left"; }
        else if (anchor.indexOf("right") >= 0) { ax2 = vr.ox + vr.w - margin; ctx.textAlign = "right"; }
        else { ax2 = vr.ox + vr.w / 2; ctx.textAlign = "center"; }
        if (anchor.indexOf("bottom") >= 0) { ay2 = vr.oy + vr.h - margin; ctx.textBaseline = "bottom"; }
        else if (anchor === "center" || anchor === "left" || anchor === "right") { ay2 = vr.oy + vr.h / 2; ctx.textBaseline = "middle"; }
        else { ay2 = vr.oy + margin; ctx.textBaseline = "top"; } // top anchors: baseline "top" so glyphs never clip off the top edge
        if (it.x) ax2 += it.x * vr.scale;
        if (it.y) ay2 += it.y * vr.scale;
        ctx.fillText(text, ax2, ay2);
      }
    }
    ctx.restore();
  }

  // ---- v3.48 UI KIT (BACKLOG C8.2) ----------------------------------------
  // Titles, panels, buttons and bars that look like a modern game, not debug
  // output. Call ui.* inside draw() every frame, in the SAME coordinates as
  // screen.* (design pixels when setBuffer is on; the camera is ignored — UI
  // is fixed to the screen). The engine queues the calls and draws them after
  // the game, at FULL WINDOW RESOLUTION, so text and edges stay crisp even
  // over a chunky 320×200 buffer. Order: game → ui → hud → pause menu.
  //   ui.panel(60, 40, 200, 120, { radius: 10 });
  //   ui.text("NEON BREAKOUT", 160, 56, { size: 22, bold: true, align: "center", glow: "#0ff" });
  //   ui.button("start", 110, 120, 100, 24, "START");
  //   // in update():  if (ui.clicked("start")) state = "play";
  var UI_FONTS = {
    sans: 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
    serif: 'Georgia, "Times New Roman", serif',
    mono: 'ui-monospace, "SF Mono", Consolas, "Courier New", monospace',
    rounded: 'ui-rounded, "Arial Rounded MT Bold", "Trebuchet MS", system-ui, sans-serif',
    display: 'Impact, Haettenschweiler, "Arial Black", system-ui, sans-serif'
  };
  var uiTheme = { font: "sans", text: "#ffffff", accent: "#00e5ff", panel: "rgba(12,12,32,0.78)", border: "rgba(255,255,255,0.18)", button: "rgba(20,20,44,0.88)", radius: 6 };
  var uiQueue = [];       // this frame's ui.* calls, drawn after the blit
  var uiRectsLive = {};   // buttons registered during this draw()
  var uiRectsShown = {};  // buttons on screen now (last finished frame) — clicks test these
  var uiClicks = {};      // id → time of an unread click (ui.clicked reads it)
  var uiDownId = null;    // the button the pointer went down on
  function uiOpts(o) {
    if (o && typeof o.toJs === "function") { try { o = o.toJs({ dict_converter: Object.fromEntries }); } catch (e) { o = {}; } }
    return (o && typeof o === "object") ? o : {};
  }
  function uiNum(v, d) { v = Number(v); return isNaN(v) ? d : v; }
  // design → window transform: the buffer's letterbox when setBuffer is on,
  // otherwise 1:1 (screen.* already draws in window pixels then)
  function uiMap() {
    if (buf) { var vr = viewRect(); return { ox: vr.ox, oy: vr.oy, sx: vr.scaleX, sy: vr.scale }; }
    return { ox: 0, oy: 0, sx: 1, sy: 1 };
  }
  function uiPointer(e) {
    var r = canvas.getBoundingClientRect();
    var mx = e.clientX - r.left, my = e.clientY - r.top;
    if (buf) { var vr = viewRect(); mx = (mx - vr.ox) / vr.scaleX; my = (my - vr.oy) / vr.scale; }
    return { x: mx, y: my };
  }
  function uiInside(p, b) { return b && p.x >= b.x && p.x < b.x + b.w && p.y >= b.y && p.y < b.y + b.h; }
  function uiHit(p) {
    var hit = null;
    for (var id in uiRectsShown) { var b = uiRectsShown[id]; if (!b.disabled && uiInside(p, b)) hit = id; } // last drawn = on top
    return hit;
  }
  canvas.addEventListener("pointerdown", function (e) { if (!paused) uiDownId = uiHit(uiPointer(e)); });
  window.addEventListener("pointerup", function (e) {
    var id = uiDownId; uiDownId = null;
    if (id === null || paused) return;
    if (uiInside(uiPointer(e), uiRectsShown[id])) uiClicks[id] = Date.now();
  });
  function uiRR(c, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  // a colour, or [top, bottom] (or [left, right] with dir "h") for a gradient
  function uiPaint(c, p, x, y, w, h, dir) {
    if (p && typeof p.toJs === "function") p = p.toJs();
    if (Array.isArray(p)) {
      var g = dir === "h" ? c.createLinearGradient(x, 0, x + w, 0) : c.createLinearGradient(0, y, 0, y + h);
      for (var i = 0; i < p.length; i++) { try { g.addColorStop(p.length > 1 ? i / (p.length - 1) : 0, String(p[i])); } catch (e) { /* bad colour */ } }
      return g;
    }
    return p;
  }
  // glow: true (accent colour) or a colour; shadow: true or a colour (drop shadow)
  function uiShadow(c, o, sy, accent) {
    if (o.glow) { c.shadowColor = o.glow === true ? accent : String(o.glow); c.shadowBlur = uiNum(o.glowBlur, 10) * sy; c.shadowOffsetX = 0; c.shadowOffsetY = 0; }
    else if (o.shadow) { c.shadowColor = o.shadow === true ? "rgba(0,0,0,0.55)" : String(o.shadow); c.shadowBlur = 6 * sy; c.shadowOffsetX = 0; c.shadowOffsetY = 2 * sy; }
    else { c.shadowColor = "rgba(0,0,0,0)"; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; }
  }
  function uiFontCss(o) {
    var fam = o.font || uiTheme.font;
    return (o.italic ? "italic " : "") + (o.weight || (o.bold ? "bold" : "normal")) + " " + uiNum(o.size, 12) + "px " + (UI_FONTS[fam] || fam);
  }
  var uiMeasureCtx = null;
  function uiTextWidth(s, o) {
    var fnt = o.font != null ? fontStore[String(o.font)] : null;
    if (fnt) return bitmapTextWidth(fnt, s) * (uiNum(o.size, fnt.cellH) / fnt.cellH);
    if (!uiMeasureCtx) uiMeasureCtx = document.createElement("canvas").getContext("2d");
    uiMeasureCtx.font = uiFontCss(o);
    return uiMeasureCtx.measureText(s).width + Math.max(0, s.length - 1) * uiNum(o.spacing, 0);
  }
  // v3.51: cap height per CSS font, for optical vertical centring
  var uiCapCache = {};
  function uiCapHeight(c, size) {
    var k = c.font;
    if (uiCapCache[k] === undefined) {
      var m = null;
      try { m = c.measureText("H"); } catch (e) { m = null; }
      uiCapCache[k] = m && m.actualBoundingBoxAscent > 0 ? m.actualBoundingBoxAscent : 0;
    }
    return uiCapCache[k] || size * 0.7;
  }
  function uiDrawText(c, s, x, y, o, sy) {
    var fnt = o.font != null ? fontStore[String(o.font)] : null;
    var align = String(o.align || ""), base = String(o.valign || o.baseline || "");
    if (align === "middle") align = "center";
    if (base === "center") base = "middle";
    // v3.51 BOX MODE: {w, h} — x,y is the box's top-left; align/valign place
    // the text inside it (default centred both ways); shrink to fit the width.
    var bw = uiNum(o.w, 0), bh = uiNum(o.h, 0);
    if (bw > 0 || bh > 0) {
      var pad = uiNum(o.pad, 4);
      if (!align) align = "center";
      if (!base) base = "middle";
      if (bw > 0) {
        var room = Math.max(1, bw - 2 * pad), tw0 = uiTextWidth(s, o);
        if (tw0 > room && o.fit !== false) {
          var copy = {}; for (var key in o) copy[key] = o[key];
          copy.size = Math.max(6, uiNum(o.size, fnt ? fnt.cellH : 12) * room / tw0);
          o = copy;
          // still too long at the smallest readable size: end it with …
          if (uiTextWidth(s, o) > room) {
            var cut = s;
            while (cut.length > 1 && uiTextWidth(cut + "…", o) > room) cut = cut.slice(0, -1);
            s = cut.replace(/\s+$/, "") + "…";
          }
        }
        x = align === "center" ? x + bw / 2 : align === "right" ? x + bw - pad : x + pad;
      }
      if (bh > 0) y = base === "middle" ? y + bh / 2 : base === "bottom" ? y + bh - pad : y + pad;
    }
    if (!align) align = "left";
    if (!base) base = "top";
    var size = uiNum(o.size, fnt ? fnt.cellH : 12);
    var w = uiTextWidth(s, o);
    var left = align === "center" ? x - w / 2 : align === "right" ? x - w : x;
    var top = base === "middle" ? y - size / 2 : base === "bottom" ? y - size : y;
    if (o.alpha !== undefined) c.globalAlpha = Math.max(0, Math.min(1, uiNum(o.alpha, 1)));
    if (fnt) { // Library bitmap font: crisp-vs-smooth matches screen.print
      uiShadow(c, o, sy, uiTheme.accent);
      drawBitmapText(fnt, s, left, top, o.color || null, size / fnt.cellH);
      return;
    }
    c.font = uiFontCss(o);
    c.textAlign = "left"; c.textBaseline = "top";
    if (base === "middle") { // v3.51: centre the capitals, not the em box
      var capH = uiCapHeight(c, size);
      c.textBaseline = "alphabetic";
      top = y + capH / 2; // the baseline; the caps span top-capH..top
    }
    try { if ("letterSpacing" in c) c.letterSpacing = uiNum(o.spacing, 0) + "px"; } catch (e) { /* older browser */ }
    c.fillStyle = uiPaint(c, o.color || uiTheme.text, left, base === "middle" ? top - size * 0.8 : top, w, size);
    if (o.outline) {
      c.lineJoin = "round";
      c.lineWidth = uiNum(o.outlineWidth, 2) * 2; // half of it sits under the fill
      c.strokeStyle = String(o.outline);
      uiShadow(c, o, sy, uiTheme.accent);
      c.strokeText(s, left, top);
      uiShadow(c, {}, sy, uiTheme.accent);
      c.fillText(s, left, top);
    } else {
      uiShadow(c, o, sy, uiTheme.accent);
      c.fillText(s, left, top);
    }
  }
  function uiDrawPanel(c, it, sy) {
    var o = it.o, r = uiNum(o.radius, uiTheme.radius);
    if (o.alpha !== undefined) c.globalAlpha = Math.max(0, Math.min(1, uiNum(o.alpha, 1)));
    uiShadow(c, o.glow || o.shadow ? o : { shadow: o.shadow === false ? false : true }, sy, o.border || uiTheme.accent);
    uiRR(c, it.x, it.y, it.w, it.h, r);
    c.fillStyle = uiPaint(c, o.fill || uiTheme.panel, it.x, it.y, it.w, it.h, o.dir);
    c.fill();
    var bw = uiNum(o.borderWidth, 1);
    if (o.border !== false && bw > 0) {
      uiShadow(c, {}, sy, "");
      uiRR(c, it.x + bw / 2, it.y + bw / 2, it.w - bw, it.h - bw, Math.max(0, r - bw / 2));
      c.lineWidth = bw; c.strokeStyle = String(o.border || uiTheme.border); c.stroke();
    }
  }
  function uiDrawButton(c, it, sy) {
    var o = it.o, st = it.state, accent = String(o.color || uiTheme.accent), r = uiNum(o.radius, uiTheme.radius);
    if (st === "disabled") c.globalAlpha = 0.4;
    var lit = st === "hover" || st === "selected" || st === "down";
    uiShadow(c, lit && o.glow !== false ? { glow: accent, glowBlur: o.glowBlur || 12 } : { shadow: true }, sy, accent);
    uiRR(c, it.x, it.y, it.w, it.h, r);
    c.fillStyle = uiPaint(c, o.fill || uiTheme.button, it.x, it.y, it.w, it.h);
    c.fill();
    uiShadow(c, {}, sy, accent);
    var tint = st === "down" ? 0.55 : lit ? 0.22 : 0;
    if (tint) { var ga = c.globalAlpha; c.globalAlpha = ga * tint; uiRR(c, it.x, it.y, it.w, it.h, r); c.fillStyle = accent; c.fill(); c.globalAlpha = ga; }
    var bw = lit ? 2 : 1.25;
    uiRR(c, it.x + bw / 2, it.y + bw / 2, it.w - bw, it.h - bw, Math.max(0, r - bw / 2));
    c.lineWidth = bw; c.strokeStyle = lit ? accent : String(o.border || uiTheme.border); c.stroke();
    var to = { size: uiNum(o.size, Math.max(8, Math.round(it.h * 0.45))), bold: o.bold !== false, font: o.font, spacing: o.spacing === undefined ? 1 : o.spacing,
      color: o.textColor || (st === "down" ? "#ffffff" : uiTheme.text), align: "center", baseline: "middle" };
    uiDrawText(c, it.label, it.x + it.w / 2, it.y + it.h / 2 + (st === "down" ? 1 : 0), to, sy);
  }
  function uiDrawBar(c, it, sy) {
    var o = it.o, r = uiNum(o.radius, it.h / 2), v = Math.max(0, Math.min(1, uiNum(it.v, 0)));
    if (o.alpha !== undefined) c.globalAlpha = Math.max(0, Math.min(1, uiNum(o.alpha, 1)));
    uiRR(c, it.x, it.y, it.w, it.h, r);
    c.fillStyle = String(o.back || "rgba(255,255,255,0.12)"); c.fill();
    if (v > 0) {
      c.save();
      uiRR(c, it.x, it.y, it.w, it.h, r); c.clip();
      uiShadow(c, o.glow ? o : {}, sy, String(o.color || uiTheme.accent));
      c.fillStyle = uiPaint(c, o.color || uiTheme.accent, it.x, it.y, it.w, it.h, "h");
      c.fillRect(it.x, it.y, it.w * v, it.h);
      c.restore();
    }
    if (o.border) { uiRR(c, it.x + 0.5, it.y + 0.5, it.w - 1, it.h - 1, Math.max(0, r - 0.5)); c.lineWidth = 1; c.strokeStyle = String(o.border); c.stroke(); }
    if (o.label !== undefined && o.label !== null) uiDrawText(c, String(o.label), it.x + it.w / 2, it.y + it.h / 2, { size: uiNum(o.labelSize, Math.max(7, Math.round(it.h * 0.7))), bold: true, align: "center", baseline: "middle", color: o.labelColor || "#ffffff", shadow: true }, sy);
  }
  // v3.49 ui.toggle — an on/off switch with a label to its right
  function uiDrawToggle(c, it, sy) {
    var o = it.o, accent = String(o.color || uiTheme.accent), h = it.h, tw = Math.round(h * 1.8);
    if (it.state === "disabled") c.globalAlpha = 0.4;
    var lit = it.state === "hover" || it.state === "selected" || it.state === "down";
    uiShadow(c, lit && o.glow !== false ? { glow: accent, glowBlur: 8 } : {}, sy, accent);
    uiRR(c, it.x, it.y, tw, h, h / 2);
    c.fillStyle = it.on ? accent : String(o.off || "rgba(128,128,160,0.45)"); c.fill(); // grey-violet reads on light AND dark themes
    uiShadow(c, { shadow: true }, sy, accent);
    var kr = h / 2 - 2, kx = it.on ? it.x + tw - h / 2 : it.x + h / 2;
    c.beginPath(); c.arc(kx, it.y + h / 2, kr, 0, Math.PI * 2); c.fillStyle = String(o.knob || "#ffffff"); c.fill();
    uiShadow(c, {}, sy, accent);
    if (it.label) uiDrawText(c, it.label, it.x + tw + Math.max(4, h * 0.4), it.y + h / 2, { size: uiNum(o.size, Math.max(8, Math.round(h * 0.75))), font: o.font, bold: o.bold, color: o.textColor || uiTheme.text, baseline: "middle" }, sy);
  }
  // v3.49 ui.draw(fn) — run game drawing (screen.* calls) INSIDE the UI pass:
  // full window resolution, in UI order, camera off. For things the kit has no
  // call for: a code-drawn icon inside a panel, a sprite on a dialog.
  function uiRunFn(it, c) {
    var sCtx = ctx, sX = camX, sY = camY, sClip = clipDepth, sXf = xfDepth;
    ctx = c; camX = 0; camY = 0; clipDepth = 0; xfDepth = 0;
    applyGfx(c);
    try { it.fn(); } catch (e) {
      var msg = "ui.draw: " + (e && e.message ? e.message : e);
      if (!fxWarned["u:" + msg]) { fxWarned["u:" + msg] = true; post("error", msg, errLoc(e)); }
    }
    while (clipDepth > 0) { c.restore(); clipDepth--; }
    while (xfDepth > 0) { c.restore(); xfDepth--; }
    if (it.py && it.fn && typeof it.fn.destroy === "function") { try { it.fn.destroy(); } catch (e2) { /* already gone */ } }
    ctx = sCtx; camX = sX; camY = sY; clipDepth = sClip; xfDepth = sXf;
    resetGfx();
  }
  function drawUI() {
    var q = uiQueue;
    uiRectsShown = uiRectsLive;
    if (!q.length) return;
    var m = uiMap(), c = mainCtx;
    c.save();
    if (buf) { var vr = viewRect(); c.beginPath(); c.rect(vr.ox, vr.oy, vr.w, vr.h); c.clip(); } // stay inside the game view
    c.setTransform(m.sx, 0, 0, m.sy, m.ox, m.oy);
    c.imageSmoothingEnabled = true;
    for (var i = 0; i < q.length; i++) {
      var it = q[i];
      c.save();
      try {
        if (it.k === "text") uiDrawText(c, it.s, it.x, it.y, it.o, m.sy);
        else if (it.k === "panel") uiDrawPanel(c, it, m.sy);
        else if (it.k === "button") uiDrawButton(c, it, m.sy);
        else if (it.k === "bar") uiDrawBar(c, it, m.sy);
        else if (it.k === "toggle") uiDrawToggle(c, it, m.sy);
        else if (it.k === "fn") uiRunFn(it, c);
      } catch (e) { /* one bad item must not take the frame down */ }
      c.restore();
    }
    c.restore();
  }
  window.ui = {
    // Text: { size, color (or [c1, c2] gradient), font ("sans"|"serif"|"mono"|
    // "rounded"|"display" or a Library font name), bold, italic, weight,
    // align ("left"|"center"|"right"), baseline ("top"|"middle"|"bottom"),
    // outline (colour), outlineWidth, glow (true|colour), glowBlur, shadow,
    // spacing (letter spacing), alpha }. x,y = the anchor point.
    // v3.51 box mode: { w, h, pad, fit } — x,y = the box's top-left, the
    // text is centred in it both ways (or align/valign inside it) and
    // shrinks to fit the width (fit:false to stop that). valign = baseline.
    text: function (s, x, y, o) { uiQueue.push({ k: "text", s: String(s), x: uiNum(x, 0), y: uiNum(y, 0), o: uiOpts(o) }); },
    // Card behind menus/HUD: { fill (colour or [c1,c2]), dir ("h"), border
    // (colour | false), borderWidth, radius, glow, shadow (default on), alpha }.
    panel: function (x, y, w, h, o) { uiQueue.push({ k: "panel", x: uiNum(x, 0), y: uiNum(y, 0), w: uiNum(w, 0), h: uiNum(h, 0), o: uiOpts(o) }); },
    // Button with hover/press/selected looks. Returns its state this frame:
    // "idle" | "hover" | "down" | "selected" | "disabled". Read the click in
    // update() with ui.clicked(id). opts: { color (accent), textColor, fill,
    // size, font, radius, selected (keyboard focus look), disabled, glow:false }.
    button: function (id, x, y, w, h, label, o) {
      o = uiOpts(o); id = String(id);
      var b = { x: uiNum(x, 0), y: uiNum(y, 0), w: uiNum(w, 0), h: uiNum(h, 0), disabled: !!o.disabled };
      uiRectsLive[id] = b;
      var st = "idle";
      if (b.disabled) st = "disabled";
      else if (!paused && uiInside(mouse, b)) st = (mouse.pressed && uiDownId === id) ? "down" : "hover";
      else if (o.selected) st = "selected";
      uiQueue.push({ k: "button", x: b.x, y: b.y, w: b.w, h: b.h, label: String(label === undefined || label === null ? id : label), o: o, state: st });
      return st;
    },
    // true ONCE after the player clicked button id (press and release on it).
    // Unread clicks expire after half a second.
    clicked: function (id) {
      id = String(id);
      var t = uiClicks[id];
      delete uiClicks[id];
      return !!t && Date.now() - t < 500;
    },
    // Health / progress / power bar, value 0..1: { color (or [c1,c2]), back,
    // border, radius, glow, label, labelColor, labelSize, alpha }.
    bar: function (x, y, w, h, value, o) { uiQueue.push({ k: "bar", x: uiNum(x, 0), y: uiNum(y, 0), w: uiNum(w, 0), h: uiNum(h, 0), v: value, o: uiOpts(o) }); },
    // On/off switch (v3.49). x,y,w,h: w is the whole clickable width incl.
    // the label. Click it, read ui.clicked(id) in update() and flip your own
    // variable. Returns its state like ui.button. opts: { color, off, knob,
    // size, font, textColor, selected, disabled }.
    toggle: function (id, x, y, w, h, on, label, o) {
      o = uiOpts(o); id = String(id);
      var b = { x: uiNum(x, 0), y: uiNum(y, 0), w: uiNum(w, 0), h: uiNum(h, 0), disabled: !!o.disabled };
      uiRectsLive[id] = b;
      var st = "idle";
      if (b.disabled) st = "disabled";
      else if (!paused && uiInside(mouse, b)) st = (mouse.pressed && uiDownId === id) ? "down" : "hover";
      else if (o.selected) st = "selected";
      uiQueue.push({ k: "toggle", x: b.x, y: b.y, w: b.w, h: b.h, on: !!on, label: label === undefined || label === null ? "" : String(label), o: o, state: st });
      return st;
    },
    // Custom drawing in the UI layer (v3.49): fn runs AFTER the game, at full
    // window resolution, in UI order, with the camera off — any screen.*
    // call works inside it (shapes, paths, sprites, effects, transforms).
    //   ui.panel(10, 160, 300, 30);
    //   ui.draw(function () { drawCat(28, 175, 22, "#f90", "happy"); });
    //   ui.text("Purrfect!", 48, 175, { baseline: "middle" });
    draw: function (fn) {
      if (typeof fn !== "function" && !(fn && typeof fn.copy === "function")) return;
      var py = false;
      if (fn && typeof fn.copy === "function" && typeof fn.destroy === "function") { try { fn = fn.copy(); py = true; } catch (e) { return; } } // Python callable: keep it alive until drawn
      uiQueue.push({ k: "fn", fn: fn, py: py });
    },
    // Width of a text in design pixels with the same options as ui.text.
    measure: function (s, o) { return uiTextWidth(String(s), uiOpts(o)); },
    // Change the defaults: { font, text, accent, panel, border, button, radius }.
    theme: function (o) { o = uiOpts(o); for (var k in o) if (Object.prototype.hasOwnProperty.call(uiTheme, k)) uiTheme[k] = o[k]; }
  };

  // window.screen is a native read-only-ish global; its descriptor is
  // configurable in all major browsers, so shadow it with the game API.
  try {
    Object.defineProperty(window, "screen", { value: screenApi, configurable: true });
  } catch (e) {
    window.SCREEN = screenApi;
    post("warn", "Could not shadow window.screen; use SCREEN instead.");
  }

  // ---- input -----------------------------------------------------------
  var keyboard = {};
  var mouse = { x: 0, y: 0, pressed: false };
  window.keyboard = keyboard;
  window.mouse = mouse;

  function mapKey(k) {
    if (k === " ") return "SPACE";
    if (k.indexOf("Arrow") === 0) return k.slice(5).toUpperCase();
    return k.toUpperCase();
  }
  // v3.44: the Atari console keys, as Altirra lays them out on a PC keyboard.
  // keyboard.START etc. are held flags like any key; F5 (RESET) restarts.
  var CONSOLE_KEYS = { F2: "START", F3: "SELECT", F4: "OPTION", F6: "HELP" };
  window.addEventListener("keydown", function (e) {
    ensureAudio(); // resume the audio context on the first user gesture
    tryStartMusic(); // and start the music if it was blocked from autoplaying
    var mk = mapKey(e.key);
    // F5 = Atari RESET: restart the game (and never the browser's page reload)
    if (mk === "F5") { e.preventDefault(); if (!e.repeat) restartGame(); return; }
    if (CONSOLE_KEYS[mk]) { keyboard[CONSOLE_KEYS[mk]] = true; e.preventDefault(); }
    // P / Esc toggles the built-in pause menu (edge-triggered, ignore auto-repeat)
    // (on the Controls page they go back to the menu instead)
    if (paused && menuPage === "keys" && !e.repeat &&
        (mk === "P" || mk === "ESCAPE" || mk === "ENTER" || mk === "SPACE" || mk === "LEFT" || mk === "A" || mk === "BACKSPACE")) {
      menuPage = "main"; e.preventDefault(); return;
    }
    if (paused && (menuPage === "game" || menuPage === "trainer") && !e.repeat &&
        (mk === "P" || mk === "ESCAPE" || mk === "BACKSPACE")) {
      menuBack(); e.preventDefault(); return;   // v3.76: back on the row you came from
    }
    if ((mk === "P" || mk === "ESCAPE") && !e.repeat) {
      paused = !paused;
      menuPage = "main"; menuTop = 0;
      for (var k in keyboard) keyboard[k] = false; // drop held keys so the game doesn't lurch on resume
      e.preventDefault();
      return;
    }
    // While paused, arrows/WASD drive the menu instead of the game.
    if (paused) {
      var mlen = currentMenuRows().length;
      if (menuPage === "keys") { /* only the back keys above */ }
      else if (mk === "UP" || mk === "W") menuSel = (menuSel - 1 + mlen) % mlen;
      else if (mk === "DOWN" || mk === "S") menuSel = (menuSel + 1) % mlen;
      else if (mk === "LEFT" || mk === "A") menuAdjust(-1);
      else if (mk === "RIGHT" || mk === "D") menuAdjust(1);
      else if (mk === "ENTER" || mk === "SPACE") menuActivate();
      e.preventDefault();
      return;
    }
    keyboard[mk] = true;
    if (e.key === " " || e.key.indexOf("Arrow") === 0) e.preventDefault();
  });
  window.addEventListener("keyup", function (e) {
    var mk = mapKey(e.key);
    keyboard[mk] = false;
    if (CONSOLE_KEYS[mk]) keyboard[CONSOLE_KEYS[mk]] = false;
  });
  window.maps = mapStore; // game code accesses maps[name].get(col,row)
  // v3.66 PROGRESSION LINKS (Layout → Link progression): the order the game
  // goes through its maps. Non-enumerable, so they never look like maps.
  (function () {
    function first() {
      var names = Object.keys(progNext);
      for (var i = 0; i < names.length; i++) if (!progPrev[names[i]]) return names[i];
      return names.length ? names[0] : null;          // a loop with no start: the first drawn
    }
    var api = {
      // the map the chain starts at (no progression link leads into it)
      first: first,
      // the map after name; label picks a branch ("bonus"), else the main
      // (unlabelled) link, else the first one drawn. null at the end.
      next: function (name, label) {
        var l = progNext[name];
        if (!l || !l.length) return null;
        if (label) { for (var i = 0; i < l.length; i++) if (l[i].label === label) return l[i].to; return null; }
        for (var j = 0; j < l.length; j++) if (!l[j].label) return l[j].to;
        return l[0].to;
      },
      // the map that leads to name, or null
      previous: function (name) { return progPrev[name] || null; },
      // the whole main chain from first(), stopping before it repeats
      order: function () {
        var out = [], seen = {}, n = first();
        while (n && !seen[n]) { out.push(n); seen[n] = true; n = api.next(n); }
        return out;
      },
    };
    Object.keys(api).forEach(function (k) {
      if (!Object.prototype.hasOwnProperty.call(mapStore, k)) Object.defineProperty(mapStore, k, { value: api[k], enumerable: false });
    });
  })();
  // Per-game settings from the editor's Game Settings gear (injected as
  // __PIXELCADE_GAME before this script) — e.g. settings.startLives. The
  // ambient global game code reads; treat as read-only. Distinct from the
  // engine's internal audio prefs (__PIXELCADE_SETTINGS / pause menu).
  window.settings = (window.__PIXELCADE_GAME && typeof window.__PIXELCADE_GAME === "object") ? window.__PIXELCADE_GAME : {};
  // v3.65 VIRTUAL MACHINE: strict mode holds the game to the machine's rules
  (function () {
    var st = window.settings;
    if (st.strict && st.machineRules && typeof st.machineRules === "object") {
      strictRules = st.machineRules;
      strictLines = new Int32Array(Math.max(1, (st.screenH | 0) || 480));
    }
  })();
  // v3.64 PROJECT PALETTES: the project's palettes (editor Settings) are
  // ready before init(); setPalette / cyclePalette still change them later.
  (function () {
    var pp = window.settings.palettes;
    if (!pp || typeof pp !== "object") return;
    try {
      if (pp.keys && pp.keys.length) { paletteKeys = pp.keys.map(cssRGB); paletteKeyVer++; }
      (pp.list || []).forEach(function (p) {
        if (!p || !p.name) return;
        palettes[String(p.name)] = { cols: (p.colours || []).map(cssRGB), ver: 1 };
      });
    } catch (e) { post("warn", "Project palettes could not be read: " + e.message); }
  })();
  // conditional-visibility flags for game code (e.g. from a Trigger marker):
  //   flags.set("keyGrabbed", true) reveals any placement whose "showWhen" is that name.
  window.flags = {
    set: function (n, on) { if (on === false) delete visFlags[n]; else visFlags[n] = true; },
    get: function (n) { return !!visFlags[n]; },
    clear: function () { visFlags = {}; }
  };
  canvas.addEventListener("pointermove", function (e) {
    var r = canvas.getBoundingClientRect();
    var mx = e.clientX - r.left;
    var my = e.clientY - r.top;
    // buffer mode: report mouse in DESIGN pixels (same space the game draws
    // in). Add the camera yourself for world coords: mouse.x + camX.
    if (buf) { var vr = viewRect(); mx = (mx - vr.ox) / vr.scaleX; my = (my - vr.oy) / vr.scale; }
    mouse.x = mx;
    mouse.y = my;
  });
  canvas.addEventListener("pointerdown", function () { ensureAudio(); tryStartMusic(); mouse.pressed = true; window.focus(); });
  window.addEventListener("pointerup", function () { mouse.pressed = false; });

  // ---- sizing ----------------------------------------------------------
  // Guarded: only touches the canvas when the size actually changed (setting
  // canvas.width clears it, so we avoid doing it every frame needlessly).
  // Called once, on window resize, AND at the top of every frame — the last
  // one auto-corrects the initial 0x0 size before the iframe has laid out
  // (which otherwise left the game invisible until a manual window resize).
  function resize() {
    var w = window.innerWidth, h = window.innerHeight;
    if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
      canvas.width = w;
      canvas.height = h;
      // buffer mode owns screen.width/height (design pixels) — don't clobber
      if (!buf) {
        screenApi.width = w;
        screenApi.height = h;
      }
    }
  }
  window.addEventListener("resize", resize);
  resize();

  // ---- focus reporting (parent shows a "click for keyboard" hint) -------
  function postFocus() {
    try { parent.postMessage({ type: "pixelcade-focus", focused: document.hasFocus() }, "*"); } catch (e) { /* noop */ }
  }
  window.addEventListener("focus", postFocus);
  window.addEventListener("blur", postFocus);

  // ---- boot + loop (called after user code has loaded) ------------------
  window.__pixelcadeBoot = function () {
    buildBehaviors(window.__PIXELCADE_SPRITES || []);
    buildDoors(window.__PIXELCADE_DOORS || []);
    buildProgression(window.__PIXELCADE_DOORS || []); // v3.66
    buildEdges(window.__PIXELCADE_DOORS || []);
    buildMaps(window.__PIXELCADE_MAPS || []);
    buildSounds(window.__PIXELCADE_SOUNDS || []);
    loadSprites(window.__PIXELCADE_SPRITES || [], function () {
      loadFonts(window.__PIXELCADE_FONTS || [], function () { window.__pixelcadeStart(); });
    });
  };

  window.__pixelcadeStart = function () {
    postFocus();
    resize(); // ensure a real canvas size before init() (which may read screen.*)
    loadSettings();  // restore music/volume prefs before the game starts audio
    applySettings();
    // Project screen mode (v3.23): if the project declares a screen size, set
    // the buffer up BEFORE init so screen.width/height are already the design
    // res. A game calling setBuffer itself in init simply overrides this.
    try {
      var gsm = window.__PIXELCADE_GAME || {};
      if (!buf && gsm.screenW > 0 && gsm.screenH > 0) {
        screenApi.setBuffer(gsm.screenW, gsm.screenH, 0, gsm.pixelAspect || 1);
      }
    } catch (e) { /* screen mode optional */ }
    try {
      if (typeof window.init === "function") window.init();
    } catch (e) {
      var locI = errLoc(e);
      dbgError = { msg: "init(): " + e.message, file: locI ? locI.file : null, line: locI ? locI.line : 0 };
      post("error", "init(): " + e.message, locI);
      dbgDead = true;
      return;
    }
    var frames = 0;
    setInterval(function () {
      dbgFps = frames;
      try { parent.postMessage({ type: "pixelcade-fps", fps: frames }, "*"); } catch (e) { /* noop */ }
      frames = 0;
      if (pkSeenNew.length) { // v3.68
        try { parent.postMessage({ type: "pixelcade-sprites-seen", names: pkSeenNew }, "*"); } catch (e) { /* noop */ }
        pkSeenNew = [];
      }
    }, 1000);
    // Fixed timestep: update() always runs at 60 ticks/second regardless of
    // monitor refresh rate (microStudio semantics); draw() runs once per
    // display frame.
    var STEP = 1000 / 60;
    var last = Date.now();
    var acc = 0;
    function frame() {
      frames++;
      resize(); // auto-correct canvas size (guarded no-op when unchanged)
      applyDensity(); // auto density follows the window scale (guarded no-op)
      var now = Date.now();
      acc += (now - last) * dbgSpeed * hostSpeed; // debug slow-mo scales elapsed time; v3.73 host fast-forward
      last = now;
      if (acc > 250 * hostSpeed) acc = 250 * hostSpeed; // clamp after tab-sleep so we don't spiral
      try {
        if (!paused) {
          var u0 = performance.now();
          if (dbgPaused) {
            // debug freeze: run only explicitly stepped ticks, bank no time
            while (dbgStep > 0) {
              dbgFrame++; dbgStep--; // count first: watches inside this tick tag THIS frame
              if (typeof window.update === "function") window.update();
              chipAfterUpdate(); // v3.52: the POKEY chip's tick
            }
            acc = 0;
          } else {
            while (acc >= STEP) {
              dbgFrame++;
              if (typeof window.update === "function") window.update();
              chipAfterUpdate(); // v3.52: the POKEY chip's tick
              acc -= STEP;
            }
          }
          dbgUpdMs = Math.round((performance.now() - u0) * 100) / 100;
        } else {
          acc = 0; // don't bank elapsed time while the menu is open
        }
        dbgDraws.sprites = 0; dbgDraws.maps = 0; dbgDraws.shapes = 0; dbgDraws.text = 0; dbgDraws.bg = 0;
        dbgMapsDrawn.length = 0;
        if (buf) ctx = bctx; // buffer mode: game draws into the offscreen buffer
        resetGfx(); // v3.47: every frame starts with no alpha/glow/blend
        uiQueue = []; uiRectsLive = {}; // v3.48: draw() rebuilds the UI each frame
        var d0 = performance.now();
        // v3.57 screen.shake: a fresh random offset each frame, shrinking to 0
        if (shakeLeft > 0 && !paused) {
          var sz = shakeStrength * shakeLeft / shakeTotal;
          shakeX = Math.round((Math.random() * 2 - 1) * sz);
          shakeY = Math.round((Math.random() * 2 - 1) * sz);
          shakeLeft--;
        } else if (!paused) { shakeX = 0; shakeY = 0; }
        if (!buf && (shakeX || shakeY)) { ctx.save(); ctx.translate(shakeX, shakeY); xfDepth++; } // no buffer: shift the drawing
        if (typeof window.draw === "function") window.draw(); // redraw the (frozen) scene
        strictEndFrame(); // v3.65 strict machine limits
        dbgDrawMs = Math.round((performance.now() - d0) * 100) / 100;
        while (clipDepth > 0) { ctx.restore(); clipDepth--; } // release forgotten clips
        while (xfDepth > 0) { ctx.restore(); xfDepth--; }     // v3.49: …and forgotten transforms
        resetGfx(); // v3.47: …and none leaks into the blit, HUD or pause menu
        if (buf) { ctx = mainCtx; presentBuffer(); drawBezel(); }   // letterboxed blit to the window (+ 3.72 bezel)
        drawUI();                                             // v3.48: ui.* kit, full window resolution
        drawHUD();                                            // engine-drawn HUD overlay
        if (paused) drawPauseMenu();                          // then overlay the menu
        postFX();                                             // v3.71 display filter over the finished frame
        updateHeldSounds(); // fade out held sounds the game stopped refreshing
      } catch (e) {
        var locE = errLoc(e);
        dbgError = { msg: e.message, file: locE ? locE.file : null, line: locE ? locE.line : 0 };
        post("error", e.message, locE);
        dbgDead = true; // debug snapshots keep posting the state at death
        releaseAllHeld(); // don't leave a jetpack hissing over a dead game
        return; // stop the loop on runtime error
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };
})();
`;function tt(e){let t=e&&e.about||{},i=r=>String(r||"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return["description","developer","website","poster","genre"].filter(r=>t[r]).map(r=>'<meta name="pixelkade:'+r+'" content="'+i(t[r])+'">').join("")}function V(e,t,i,r,s,n,d,l,u){if(u==="python"){var m=V("",t,i,r,s,n,d,l),_=JSON.stringify(String(e||"")).replace(/</g,"\\u003c"),M=["<script>window.__PIXELCADE_PY_SOURCE = "+_+";<\/script>","<script>",we(),"<\/script>",""].join(`
`);return m.replace("</body></html>",M+"</body></html>")}let w=String(e||"").replace(/<\/script/gi,"<\\/script"),A=JSON.stringify(Array.isArray(t)?t:[]).replace(/</g,"\\u003c"),O=JSON.stringify(Array.isArray(i)?i:[]).replace(/</g,"\\u003c"),I=JSON.stringify(Array.isArray(r)?r:[]).replace(/</g,"\\u003c"),D=(Array.isArray(s)?s:[]).map(S=>S&&S.kind==="song"?{...S,kind:"file"}:S),P=JSON.stringify(D).replace(/</g,"\\u003c"),T=JSON.stringify(n&&typeof n=="object"?n:{}).replace(/</g,"\\u003c"),o=JSON.stringify(d&&typeof d=="object"?d:{}).replace(/</g,"\\u003c"),f=JSON.stringify(Array.isArray(l)?l:[]).replace(/</g,"\\u003c"),h=d&&d.storageKey?String(d.storageKey):"game",a={};try{let S=typeof localStorage<"u"&&localStorage.getItem("pixelkade:"+h);S&&(a=JSON.parse(S)||{})}catch{}let c=JSON.stringify({key:h,data:a}).replace(/</g,"\\u003c"),g=[];w.split(`
`).forEach((S,L)=>{let N=S.match(/^\/\/# file: (.*)$/);N&&g.push({name:N[1],line:L+1})});let p=JSON.stringify(g).replace(/</g,"\\u003c"),E=["<!DOCTYPE html>",'<html><head><meta charset="utf-8">'+tt(d)+"<style>","html,body{margin:0;padding:0;overflow:hidden;background:#000;width:100%;height:100%;}","canvas{display:block;}","</style></head><body>",'<canvas id="game"></canvas>',"<script>window.__PIXELCADE_SPRITES = "+A+";<\/script>","<script>window.__PIXELCADE_MAPS = "+O+";<\/script>","<script>window.__PIXELCADE_DOORS = "+I+";<\/script>","<script>window.__PIXELCADE_SOUNDS = "+P+";<\/script>","<script>window.__PIXELCADE_SETTINGS = "+T+";<\/script>","<script>window.__PIXELCADE_GAME = "+o+";<\/script>","<script>window.__PIXELCADE_STORE = "+c+";<\/script>","<script>window.__PIXELCADE_FONTS = "+f+";<\/script>"],x="<script>window.__pkSeqCore = "+ye.replace(/<\/script/gi,"<\\/script")+";<\/script>"+"<script>"+et+`
`+he+`
`+pe+"<\/script>",b=S=>S.split(`
`).length,k="<script>window.__PIXELCADE_LINEMAP = {start:"+(E.reduce((S,L)=>S+b(L),0)+1+b(x))+",banners:"+p+"};<\/script>";return[...E,k,x,"<script>"+w+`
<\/script>`,"<script>window.__pixelcadeBoot();<\/script>","</body></html>"].join(`
`)}var Vt=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t++){let i=t;for(let r=0;r<8;r++)i=i&1?3988292384^i>>>1:i>>>1;e[t]=i>>>0}return e})();async function rt(e){let t=new DecompressionStream("deflate-raw"),i=new Blob([e]).stream().pipeThrough(t),r=await new Response(i).arrayBuffer();return new Uint8Array(r)}async function xe(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),i=new TextDecoder,r=-1;for(let l=e.length-22;l>=Math.max(0,e.length-22-65535);l--)if(t.getUint32(l,!0)===101010256){r=l;break}if(r<0)throw new Error("not a zip file (no end-of-central-directory)");let s=t.getUint16(r+10,!0),n=t.getUint32(r+16,!0),d=[];for(let l=0;l<s;l++){if(t.getUint32(n,!0)!==33639248)throw new Error("bad central directory entry");let u=t.getUint16(n+10,!0),m=t.getUint32(n+20,!0),_=t.getUint16(n+28,!0),M=t.getUint16(n+30,!0),w=t.getUint16(n+32,!0),A=t.getUint32(n+42,!0),O=i.decode(e.subarray(n+46,n+46+_)),I=t.getUint16(A+26,!0),D=t.getUint16(A+28,!0),P=A+30+I+D,T=e.subarray(P,P+m);if(!O.endsWith("/"))if(u===0)d.push({name:O,data:T});else if(u===8)d.push({name:O,data:await rt(T)});else throw new Error("unsupported compression method "+u+" for "+O);n+=46+_+M+w}return d}var Le=Ue(De(),1),wt=["#555555","#aaaaaa","#ffffff"];function Ne(e){let t=e;if(typeof e=="string")try{t=e?JSON.parse(e):null}catch{t=null}let i=t&&Array.isArray(t.keys)&&t.keys.length?t.keys.map(String):wt,r=t&&Array.isArray(t.list)?t.list.filter(s=>s&&s.name).map(s=>({name:String(s.name),colours:(s.colours||[]).map(String)})):[];return{keys:i,list:r}}var je=["#555555","#aaaaaa","#ffffff"],qe=[{id:"custom",label:"Custom",note:"free choice of screen, colours and sound chip \u2014 nothing checked"},{id:"nes",label:"NES",note:"256\xD7240, the NES's 54 colours, 3-colour palettes, 8\xD78 tiles",screen:{w:256,h:240,pa:1},colours:"nes",sound:"pixelkade",block:8,palettes:{keys:je,list:[{name:"bg0",colours:["#fffeff","#64b0ff","#002a88"]},{name:"bg1",colours:["#e4e594","#88d800","#005200"]},{name:"bg2",colours:["#ea9e22","#994e00","#561d00"]},{name:"bg3",colours:["#fec4ea","#f36aff","#5c007e"]},{name:"spr0",colours:["#fe8170","#b53120","#000000"]},{name:"spr1",colours:["#c0dfff","#155fd9","#000000"]},{name:"spr2",colours:["#f7d8a5","#ea9e22","#000000"]},{name:"spr3",colours:["#fffeff","#adadad","#000000"]}]},rules:{coloursPerSprite:3,tileSize:8,spritesPerLine:8,spritesOnScreen:64,backgroundPalettes:4,spritePalettes:4}},{id:"atari8",label:"Atari 8-bit",note:"160\xD7192 wide pixels (up to 240 lines), 128 GTIA colours, POKEY sound",screen:{w:160,h:192,pa:2,heights:[192,200,208,216,224,232,240]},colours:"atari",sound:"pokey",block:8,palettes:{keys:je,list:[{name:"pf0",colours:["#c47a2a","#4a8a3a","#2a5aa4"]}]},rules:{coloursPerSprite:1,tileSize:8,spritesPerLine:4,spritesOnScreen:0,backgroundPalettes:1,spritePalettes:4}}];function We(e){return qe.find(t=>t.id===e)||qe[0]}var yt="pixelkade-project",ie=1,xt=e=>/\.(md|json)$/i.test(String(e||"").trim()),bt="options.json";function K(e){let t={spec:[],defaults:{},error:null,warnings:[]};if(!e||!String(e).trim())return t;let i;try{i=JSON.parse(e)}catch(n){return t.error="options.json is not valid JSON: "+n.message,t}let r=Array.isArray(i)?i:i&&Array.isArray(i.options)?i.options:null;if(!r)return t.error='options.json needs { "options": [ ... ] }',t;let s=new Set;for(let n of r){if(!n||typeof n.id!="string"||!/^[A-Za-z_]\w*$/.test(n.id)){t.warnings.push("options.json: skipped an option with id "+JSON.stringify(n&&n.id)+" \u2014 an id is letters, digits and _ (e.g. infinite_lives)");continue}if(s.has(n.id)){t.warnings.push('options.json: "'+n.id+'" is listed twice \u2014 the second one is skipped');continue}s.add(n.id);let d=n.type==="toggle"||n.type==="number"?n.type:"choice",l={id:n.id,label:String(n.label||n.id),type:d,help:n.help?String(n.help):"",category:n.category==="trainer"||n.group==="trainer"?"trainer":"game",apply:n.apply==="restart"?"restart":"live"};if(n.group&&(l.group=String(n.group)),d==="choice"){if(l.choices=(Array.isArray(n.choices)?n.choices:[]).map(m=>m&&typeof m=="object"?{value:m.value,label:String(m.label!=null?m.label:m.value)}:{value:m,label:String(m)}),!l.choices.length){t.warnings.push('options.json: "'+n.id+'" is a choice with no "choices" list \u2014 skipped');continue}let u=l.choices.find(m=>m.value===n.default);l.default=u?u.value:l.choices[0].value}else d==="toggle"?l.default=!!n.default:(l.min=Number.isFinite(n.min)?n.min:0,l.max=Number.isFinite(n.max)?n.max:10,l.step=Number.isFinite(n.step)&&n.step>0?n.step:1,l.default=Number.isFinite(n.default)?Math.min(l.max,Math.max(l.min,n.default)):l.min);t.spec.push(l),t.defaults[l.id]=l.default}return t}function ne(e,t){let i={};for(let r of e||[]){let s=t&&Object.prototype.hasOwnProperty.call(t,r.id)?t[r.id]:r.default;r.type==="choice"&&!r.choices.some(n=>n.value===s)&&(s=r.default),r.type==="toggle"&&(s=!!s),r.type==="number"&&(s=Number.isFinite(s)?Math.min(r.max,Math.max(r.min,s)):r.default),i[r.id]=s}return i}function Fe(e){let t=(e||[]).find(i=>String(i.name||"").trim().toLowerCase()===bt);return t&&t.content||""}function kt(e,t){let i=t==="python"?"#% file: ":"//# file: ";return[...e||[]].filter(r=>!xt(r.name)).sort((r,s)=>(r.sort_order||0)-(s.sort_order||0)).map(r=>i+r.name+`
`+(r.content||"")).join(`

`)}function St(e,t,i){let r=e||{},s=K(Fe(i));return{options:s.defaults,optionSpec:s.spec,optionsError:s.error||null,optionsWarnings:s.warnings,startLives:Math.min(5,Math.max(1,Math.floor(r.start_lives||3))),screenW:Math.max(0,Math.floor(r.screen_w||0)),screenH:Math.max(0,Math.floor(r.screen_h||0)),pixelAspect:r.pixel_aspect>0?r.pixel_aspect:1,soundChip:r.sound_chip==="pokey"?"pokey":"pixelkade",storageKey:t||"game",palettes:Ne(r.swap_palettes),machine:r.machine||"custom",strict:!!r.strict,machineRules:We(r.machine||"custom").rules||null,about:{description:String(r.description||"").slice(0,600),developer:String(r.developer||"").slice(0,60),website:/^https?:\/\//i.test(String(r.website||""))?String(r.website).slice(0,200):"",poster:/^https?:\/\//i.test(String(r.poster_url||""))?String(r.poster_url):"",genre:String(r.genre||"").slice(0,30)}}}function oe(e,t=X){let i=!e||e===J||!/^v?\d+\.\d+/.test(String(e));return{ok:i||ue(t,e),legacy:i,needs:i?null:String(e).replace(/^v/,""),engine:t}}function Et(e,t){let i="";for(let r=0;r<e.length;r+=32768)i+=String.fromCharCode.apply(null,e.subarray(r,r+32768));return"data:"+(t||"application/octet-stream")+";base64,"+btoa(i)}var Mt={png:"image/png",jpg:"image/jpeg",webp:"image/webp",gif:"image/gif",mp3:"audio/mpeg",ogg:"audio/ogg",wav:"audio/wav",webm:"audio/webm",m4a:"audio/mp4"},_t=e=>Mt[String(e).split(".").pop().toLowerCase()]||"application/octet-stream";async function se(e,t={}){let i=await xe(e instanceof Uint8Array?e:new Uint8Array(e)),r=new Map(i.map(a=>[a.name,a.data])),s=new TextDecoder,n=(a,c)=>{let g=r.get(a);if(!g)return c;try{return JSON.parse(s.decode(g))}catch{throw new Error(a+" is not valid JSON")}},d=(a,c)=>{let g=a&&r.get(a);return g?Et(g,c||_t(a)):null},l=n("project.json",null);if(!l)throw new Error("not a Pixelkade project file (no project.json)");if(l.format!==yt)throw new Error("not a Pixelkade project file (format: "+l.format+")");if(typeof l.version!="number"||l.version>ie)throw new Error("this file needs a newer launcher (file v"+l.version+")");let u=l.project||{},m=u.language==="python"?"python":"javascript",_=l.engine||u.engine_version||J,M=/^\d+\.\d+$/.test(String(l.needs_engine||""))?String(l.needs_engine):null,w=(l.files||[]).map(a=>({name:a.name,sort_order:a.sort_order||0,content:r.has(a.file)?s.decode(r.get(a.file)):""})),A=(n("sprites/sprites.json",[])||[]).map(a=>({name:a.name,image:d(a.file),frames:a.frames,fps:a.fps,behavior:a.behavior,solid:a.solid,layer:a.layer,enhanced:!!a.enhanced,detail:a.detail||1})).filter(a=>a.image),O=(l.maps||[]).map(a=>n(a.file,null)).filter(Boolean).map(a=>({name:a.name,width:a.width,height:a.height,block_width:a.block_width,block_height:a.block_height,offset_x:a.offset_x>0?a.offset_x:0,offset_y:a.offset_y>0?a.offset_y:0,palette:Array.isArray(a.palette)?a.palette:[],data:Array.isArray(a.data)?a.data:[],overrides:a.overrides||{},markers:a.markers||{},objects:Array.isArray(a.objects)?a.objects:[],background:a.background||null,layers:Array.isArray(a.layers)?a.layers:[],tint:a.tint||null})),I=n("doors.json",[])||[],D=(n("sounds/sounds.json",[])||[]).map(a=>{let c={...a};return a.file&&(c.url=d(a.file,a.mime),delete c.file),c}),P=(n("library/fonts.json",[])||[]).map(a=>({name:a.name,image:d(a.file),cell_w:a.cell_w,cell_h:a.cell_h,charset:a.charset,widths:a.widths,mode:a.mode,tracking:a.tracking})).filter(a=>a.image),T=u.name||"game",o=t.storageKey||"launcher:"+T,f=K(Fe(w)),h=St(u,o,w);return h.options=ne(f.spec,t.options),{manifest:l,project:u,name:T,engine:_,needs:M,language:m,check:oe(_),options:f,poster:d(l.poster)||u.poster_url||null,about:h.about,game:{code:kt(w,m),sprites:A,maps:O,doors:I,sounds:D,settings:h,fonts:P,language:m}}}async function He(e,t={}){let i=await se(e,t),r=i.game,s=V(r.code,r.sprites,r.maps,r.doors,r.sounds,t.prefs||{},r.settings,r.fonts,r.language);return{...i,html:s}}var Ot=X,At=1;return Ke(Tt);})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
