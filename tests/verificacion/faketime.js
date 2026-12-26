const R = Date; const off = R.parse(process.env.FAKE_NOW) - R.now(); const rnow = R.now;
function F(...a) { if (!new.target) return new R(rnow() + off).toString(); return a.length ? new R(...a) : new R(rnow() + off); }
F.prototype = R.prototype; F.now = () => rnow() + off; F.parse = R.parse; F.UTC = R.UTC;
Object.defineProperty(R.prototype, 'constructor', { value: F, writable: true, configurable: true });
globalThis.Date = F;
