/**
 * Operation wrapper functions that provide automatic parameter validation.
 *
 * These wrappers eliminate boilerplate validation code in Operations implementations.
 *
 * @example
 * ```typescript
 * import { createOneWrapper } from '@fjell/core';
 *
 * const one = createOneWrapper(
 *   coordinate,
 *   async (query, locations) => {
 *     // Validation happens automatically
 *     return await database.findOne(query, locations);
 *   }
 * );
 * ```
 *
 * @module wrappers
 */

// Types
export type { WrapperOptions, ErrorContext, WrapperContext } from './types.js';

// Wrapper functions
export { createOneWrapper } from './createOneWrapper.js';
export { createAllWrapper } from './createAllWrapper.js';
export { createGetWrapper } from './createGetWrapper.js';
export { createCreateWrapper } from './createCreateWrapper.js';
export { createUpdateWrapper } from './createUpdateWrapper.js';
export { createUpsertWrapper } from './createUpsertWrapper.js';
export { createRemoveWrapper } from './createRemoveWrapper.js';
export { createFindWrapper } from './createFindWrapper.js';
export { createFindOneWrapper } from './createFindOneWrapper.js';
export { createActionWrapper } from './createActionWrapper.js';
export { createAllActionWrapper } from './createAllActionWrapper.js';
export { createFacetWrapper } from './createFacetWrapper.js';
export { createAllFacetWrapper } from './createAllFacetWrapper.js';

