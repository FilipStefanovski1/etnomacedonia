// Culture pages ported from the prototype's later version, registered like the EXTRA pages.
import { SUBPAGES, SUBSRC } from '../data/culture.js';
import { oroMain } from './oro.js';
import { VEZ, ZANAETI } from './zanaeti.js';

export const MORE = {
  zanaeti: ZANAETI,
  vez: VEZ,
  ora: { parent: 'kultura', t: SUBPAGES.ora.t, intro: SUBPAGES.ora.intro, body: oroMain, src: SUBSRC.ora },
};
