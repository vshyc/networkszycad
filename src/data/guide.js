import { parse } from 'yaml';
import source from './learning-path.yaml?raw';

export const guide = parse(source);
