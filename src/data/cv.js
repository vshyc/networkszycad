import { parse } from 'yaml';
import source from './cv.yaml?raw';

export const cv = parse(source);
