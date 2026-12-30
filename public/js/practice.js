// Everything that runs simulators, videos, tool pages and practice labs: about half of the program code. app.js loads this file
// when a page needs it, or in the background after the first page.
import { bindSim, simById } from './sim.js';
import { bindPlayer, videoById } from './player.js';
import * as tools from './tools.js';
import './labs.js';
import { names } from './hosts.js';
import { ACT, INPUT, CHG, hooks } from './state.js';
import { api } from './api.js';

bindSim({ ACT, INPUT, CHG, hooks, api }); bindPlayer({ ACT, INPUT }); tools.bindTools({ ACT });
names.sim = simById; names.video = videoById;
export { tools };
