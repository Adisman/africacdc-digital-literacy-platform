// Registry of tool simulators. Each simulator belongs to one tool (track) and one module, whose skills check it is.
import lit from './sims-lit.js';
import dhis2 from './sims-dhis2.js';
import emr from './sims-emr.js';
import echis from './sims-echis.js';
import opensrp from './sims-opensrp.js';
import { ASIMS } from './asims.js';

export const SIMS = [...lit, ...dhis2, ...emr, ...echis, ...opensrp];
// Academy simulators (OpenMRS 3, Bahmni, CommCare, OpenClinic GA, DHIS2 configuration) are listed separately: they belong to
// academy labs, not to a training-track skills check.
export { ASIMS };
const BY = Object.fromEntries([...SIMS, ...ASIMS].map((s) => [s.id, s]));
export const simById = (id) => BY[id] || null;
