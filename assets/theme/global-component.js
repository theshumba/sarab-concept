/** Shopify CDN: Minification failed

Line 16:7 Transforming class syntax to the configured target environment ("es5") is not supported yet
Line 16:54 Transforming object literal extensions to the configured target environment ("es5") is not supported yet
Line 16:83 Private name "#e" must be declared in an enclosing class
Line 16:108 Transforming object literal extensions to the configured target environment ("es5") is not supported yet
Line 16:126 Private name "#e" must be declared in an enclosing class
Line 16:170 Private name "#e" must be declared in an enclosing class
Line 16:271 Transforming object literal extensions to the configured target environment ("es5") is not supported yet
Line 16:279 Private name "#e" must be declared in an enclosing class
Line 16:301 Private name "#e" must be declared in an enclosing class
Line 16:311 Transforming object literal extensions to the configured target environment ("es5") is not supported yet
... and 4 more hidden warnings

**/
export class Component extends HTMLElement{constructor(){super(),this.refs={},this.#e=null}connectedCallback(){this.#t(),this.#e=new MutationObserver(()=>this.#t()),this.#e.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["ref"]})}disconnectedCallback(){this.#e?.disconnect(),this.#e=null}#t(){const e={};this.querySelectorAll("[ref]").forEach(t=>{const s=t.getAttribute("ref");if(s)if(Object.prototype.hasOwnProperty.call(e,s)){const r=e[s];e[s]=Array.isArray(r)?[...r,t]:[r,t]}else e[s]=t}),this.refs=e}}