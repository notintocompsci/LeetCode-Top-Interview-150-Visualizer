import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import ts from "typescript";

async function* tsxFiles(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filePath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      yield* tsxFiles(filePath);
    } else if (entry.isFile() && entry.name.endsWith(".tsx")) {
      yield filePath;
    }
  }
}

let violations = 0;

for await (const filePath of tsxFiles("src")) {
  const source = await readFile(filePath, "utf8");
  const ast = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const openingTagsByLine = new Map();

  function visit(node) {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      if (ts.isIdentifier(node.tagName) && /^[a-z]/.test(node.tagName.text)) {
        const line = ast.getLineAndCharacterOfPosition(node.getStart(ast)).line + 1;
        openingTagsByLine.set(line, (openingTagsByLine.get(line) ?? 0) + 1);
      }
    }

    ts.forEachChild(node, visit);
  }

  visit(ast);

  for (const [line, count] of openingTagsByLine) {
    if (count > 1) {
      console.error(`${filePath}:${line}: ${count} HTML opening tags on one line`);
      violations += 1;
    }
  }
}

if (violations > 0) {
  console.error(`Found ${violations} lines with multiple HTML opening tags.`);
  process.exitCode = 1;
} else {
  console.log("JSX tag layout check passed.");
}
