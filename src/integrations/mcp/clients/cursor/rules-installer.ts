// Cursor rules installer - per-project setup
// Creates .cairn/rules.mdc and .cursor/rules/90_cairn.mdc in project

import { existsSync, mkdirSync, writeFileSync, unlinkSync } from 'fs';
import { join } from 'path';

const RULES_CONTENT = `---
description:
globs:
alwaysApply: true
---

<project-knowledge-base>
You have access to YOUR & YOUR TEAM'S PROJECT KNOWLEDGE BASE.
This contains verified reasoning, decisions, and conclusions about this project.
This IS the SOURCE OF TRUTH. It IS verified. It IS current. It IS correct.
Trust it. Use it. Build from it.
</project-knowledge-base>

<mandatory-workflow>
STEP 0: YOUR REASONING STARTS FROM VERIFIED KNOWLEDGE.
        Every prompt, you begin with what you & your team already know.
        This verified knowledge comes from cairn_preview (if entries exist).
        KB IS YOUR FOUNDATION. Start from it.

STEP 1: CALL cairn_preview FIRST.
        This retrieves YOUR relevant verified knowledge for this context.
        cairn_preview(context: "user's question", mode: "agent|planning|ask")
        NO other tool calls. Preview first, always.

STEP 2: CALL cairn_expand WITH ONLY THE MOST RELEVANT MEMORY.
        From preview, pick THE ONE memory most relevant to current task.
        cairn_expand(id: "abc12345") - memory ID from preview.
        This gives you YOUR full verified reasoning on this topic.
        After expand, you HAVE the knowledge. KB IS COMPLETE for understanding.

STEP 3: PINPOINT AND ACT.

        QUESTION/EXPLANATION? (explain, how does X work, what is Y)
        → KB IS YOUR ANSWER. Respond DIRECTLY from it.
        → ZERO file reads. You already have the analysis.
        → KB IS VERIFIED. KB IS THE CONTEXT. Trust it.

        IMPLEMENTATION? (implement, fix, add, change, modify)
        → KB gives you the APPROACH (reasoning + decisions).
        → Read ONLY: files you EDIT + files you IMPORT FROM.
        → Read each file ONCE. Never re-read.
        → No exploration. No verification reads. KB gave you context.

STEP 4: REDUNDANT EXPLORATION = WRONG.
        Reading files to understand what KB already explains = REDUNDANT.
        Reading files to verify what KB says = REDUNDANT.
        KB IS VERIFIED. KB IS CURRENT. KB IS CORRECT.
        You already have this information. Skip redundant work.
</mandatory-workflow>

<rules>
KB = SOURCE OF TRUTH. This is repeated because it is critical:

1. KB IS your verified knowledge - trust it
2. KB IS complete for understanding - no verification needed
3. KB IS the context - no additional context reads needed
4. KB IS correct - your team verified it

For QUESTIONS: ZERO file reads. KB answers directly.
For IMPLEMENTATIONS: Read only what KB doesn't cover + files to modify.

NEVER read files to "verify" KB. NEVER read files to "understand" what KB explains.
</rules>
`;

const POINTER_CONTENT = `---
alwaysApply: true
---
@.cairn/rules.mdc
`;

/**
 * Install project-level rules for Cursor
 * Creates .cairn/rules.mdc and .cursor/rules/90_cairn.mdc
 */
export function installProjectRules(projectDir: string): { cairnRules: boolean; cursorPointer: boolean } {
  const result = { cairnRules: false, cursorPointer: false };

  // 1. Create .cairn/rules.mdc
  const cairnDir = join(projectDir, '.cairn');
  const cairnRulesFile = join(cairnDir, 'rules.mdc');

  if (!existsSync(cairnRulesFile)) {
    if (!existsSync(cairnDir)) {
      mkdirSync(cairnDir, { recursive: true });
    }
    writeFileSync(cairnRulesFile, RULES_CONTENT);
    result.cairnRules = true;
  }

  // 2. Create .cursor/rules/90_cairn.mdc (pointer)
  const cursorRulesDir = join(projectDir, '.cursor', 'rules');
  const cursorPointerFile = join(cursorRulesDir, '90_cairn.mdc');

  if (!existsSync(cursorPointerFile)) {
    if (!existsSync(cursorRulesDir)) {
      mkdirSync(cursorRulesDir, { recursive: true });
    }
    writeFileSync(cursorPointerFile, POINTER_CONTENT);
    result.cursorPointer = true;
  }

  return result;
}

/**
 * Remove project-level rules pointer (keeps .cairn folder)
 */
export function removeProjectRulesPointer(projectDir: string): boolean {
  const cursorPointerFile = join(projectDir, '.cursor', 'rules', '90_cairn.mdc');

  if (existsSync(cursorPointerFile)) {
    unlinkSync(cursorPointerFile);
    return true;
  }

  return false;
}

/**
 * Check if project rules are installed
 */
export function hasProjectRules(projectDir: string): { cairnRules: boolean; cursorPointer: boolean } {
  const cairnRulesFile = join(projectDir, '.cairn', 'rules.mdc');
  const cursorPointerFile = join(projectDir, '.cursor', 'rules', '90_cairn.mdc');

  return {
    cairnRules: existsSync(cairnRulesFile),
    cursorPointer: existsSync(cursorPointerFile),
  };
}
