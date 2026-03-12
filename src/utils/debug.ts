/**
 * Debug logging module for Cairn CLI.
 *
 * Enable debug output by setting the DEBUG environment variable:
 *   DEBUG=cairn:* cairn status        # All cairn logs
 *   DEBUG=cairn:capture cairn capture # Only capture logs
 *   DEBUG=cairn:store,cairn:llm       # Multiple namespaces
 *
 * Available namespaces:
 *   cairn:capture   - Session capture operations
 *   cairn:inject    - Context injection operations
 *   cairn:store     - Database operations
 *   cairn:parser    - JSONL parsing operations
 *   cairn:hooks     - Hook registration operations
 *   cairn:llm       - LLM extraction operations
 */

import createDebug from 'debug';

// Main debug namespaces
export const debugCapture = createDebug('cairn:capture');
export const debugInject = createDebug('cairn:inject');
export const debugStore = createDebug('cairn:store');
export const debugParser = createDebug('cairn:parser');
export const debugHooks = createDebug('cairn:hooks');
export const debugLLM = createDebug('cairn:llm');

// Utility for checking if any cairn debug is enabled
export function isDebugEnabled(): boolean {
  return createDebug.enabled('cairn:*') ||
         createDebug.enabled('cairn:capture') ||
         createDebug.enabled('cairn:inject') ||
         createDebug.enabled('cairn:store') ||
         createDebug.enabled('cairn:parser') ||
         createDebug.enabled('cairn:hooks') ||
         createDebug.enabled('cairn:llm');
}
