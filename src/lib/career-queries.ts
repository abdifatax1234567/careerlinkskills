import { queryOptions } from '@tanstack/react-query';
import { getDirectory } from './career.functions';
export const directoryOptions = queryOptions({ queryKey:['directory'], queryFn: () => getDirectory(), staleTime: 60000 });