// Document store with clone-on-read semantics (so behaviour matches a real database).
// Persistence is pluggable: SQLite write-through on the server, IndexedDB snapshot in the browser demo.
const clone = (x) => (x === undefined ? x : structuredClone(x));
export class MemStore {
  constructor(onChange) { this.c = Object.create(null); this.ix = Object.create(null); this.onChange = onChange || null; }
  _coll(n) { return (this.c[n] = this.c[n] || new Map()); }
  all(n) { return Array.from(this._coll(n).values(), clone); }
  // The next four look at the stored documents without copying them; only the documents that are returned are copied.
  // The test function must not change a document.
  where(n, test) { const out = []; for (const d of this._coll(n).values()) if (test(d)) out.push(clone(d)); return out; }
  find(n, test) { for (const d of this._coll(n).values()) if (test(d)) return clone(d); return undefined; }
  some(n, test) { for (const d of this._coll(n).values()) if (test(d)) return true; return false; }
  /** Documents of one person (field "user"). The index is built at the first use and kept up to date by put and del. */
  ofUser(n, user) { let ix = this.ix[n]; if (!ix) { ix = this.ix[n] = new Map(); for (const d of this._coll(n).values()) this._link(ix, d); } const m = ix.get(user); return m ? Array.from(m.values(), clone) : []; }
  _link(ix, d) { let m = ix.get(d.user); if (!m) ix.set(d.user, (m = new Map())); m.set(String(d.id), d); }
  _unlink(ix, d) { const m = ix.get(d.user); if (m) { m.delete(String(d.id)); if (!m.size) ix.delete(d.user); } }
  get(n, id) { return clone(this._coll(n).get(id)); }
  put(n, doc) { if (!doc || doc.id == null) throw new Error('doc.id required'); const d = clone(doc), m = this._coll(n), ix = this.ix[n], old = ix && m.get(String(d.id)); m.set(String(d.id), d); if (ix) { if (old && old.user !== d.user) this._unlink(ix, old); this._link(ix, d); } if (this.onChange) this.onChange('put', n, d); return doc; }
  del(n, id) { const m = this._coll(n), old = this.ix[n] && m.get(String(id)); if (old) this._unlink(this.ix[n], old); m.delete(String(id)); if (this.onChange) this.onChange('del', n, { id }); }
  count(n) { return this._coll(n).size; }
  load(snapshot) { this.ix = Object.create(null); for (const [n, rows] of Object.entries(snapshot || {})) { const m = this._coll(n); for (const d of rows) m.set(String(d.id), d); } }
  dump() { const o = {}; for (const [n, m] of Object.entries(this.c)) o[n] = Array.from(m.values()); return o; }
}
