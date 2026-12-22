// Framework Major Components
export { IQFactory } from './item/IQFactory.js';
export { IFactory } from './item/IFactory.js';
export { AItemService } from "./AItemService.js";
export { createCoordinate } from "./Coordinate.js";
export * from "./dictionary.js";

// Re-export common types from @fjell/types for convenience
export type {
  Coordinate,
  Item,
  ItemTypeArray,
  PriKey,
  ComKey,
  LocKey,
  LocKeyArray,
  ItemQuery,
  AllOptions,
  CreateOptions,
  UpdateOptions,
  FindOptions,
  PaginationOptions
} from "@fjell/types";

// Utilities and Implementations
export {
  isComKey,
  isPriKey,
  createNormalizedHashFunction,
  isPriKeyEqualNormalized,
  isLocKeyEqualNormalized,
  isComKeyEqualNormalized,
  isItemKeyEqualNormalized,
  isItemKeyEqual,
  isPriKeyEqual,
  isLocKeyEqual,
  isComKeyEqual,
  isItemKey,
  isLocKey,
  generateKeyArray,
  constructPriKey,
  cPK,
  toKeyTypeArray,
  extractKeyTypeArray,
  abbrevIK,
  abbrevLKA,
  primaryType,
  itemKeyToLocKeyArray,
  ikToLKA,
  locKeyArrayToItemKey,
  isValidPriKey,
  isValidLocKey,
  isValidLocKeyArray,
  isValidComKey,
  isValidItemKey,
  lkaToIK
} from './key/KUtils.js';

export {
  queryToParams,
  paramsToQuery,
  isQueryMatch,
  abbrevQuery,
  abbrevRef,
  abbrevAgg,
  abbrevCompoundCondition,
  abbrevCondition
} from './item/IQUtils.js';
export {
  isPriItem,
  isComItem
} from './item/IUtils.js';

// Error types and handling
export * from './errors/index.js';

// Operations Runtime (wrappers, etc.)
export * from './operations/index.js';

// Event system
export * from './event/index.js';
