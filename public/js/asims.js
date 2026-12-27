// Registry of the academy simulators. Same engine and definition format as the training-track simulators (see sim.js).
import openmrs from './asims-openmrs.js';
import commcare from './asims-commcare.js';
import openclinic from './asims-openclinic.js';

export const ASIMS = [...openmrs, ...commcare, ...openclinic];
