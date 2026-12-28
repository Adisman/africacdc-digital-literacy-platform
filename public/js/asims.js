// Registry of the academy simulators. Same engine and definition format as the training-track simulators (see sim.js).
import openmrs from './asims-openmrs.js';
import commcare from './asims-commcare.js';
import openclinic from './asims-openclinic.js';
import literacy from './asims-literacy.js';
import dhis2 from './asims-dhis2.js';

export const ASIMS = [...literacy, ...dhis2, ...openmrs, ...commcare, ...openclinic];
