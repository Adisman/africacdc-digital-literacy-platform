// Registry of tool simulators. Each simulator belongs to one tool (track) and one module, whose skills check it is.
import lit from './sims-lit.js';
import dhis2 from './sims-dhis2.js';
import emr from './sims-emr.js';
import echis from './sims-echis.js';
import opensrp from './sims-opensrp.js';

export const SIMS = [...lit, ...dhis2, ...emr, ...echis, ...opensrp];
const BY = Object.fromEntries(SIMS.map((s) => [s.id, s]));
export const simById = (id) => BY[id] || null;
