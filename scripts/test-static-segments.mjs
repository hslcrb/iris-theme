import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { normalizeStaticSegments } from "./normalize-static-segments.mjs";

test("nested exported segments resolve at the URL requested by the Next router", async () => {
    const root = await mkdtemp(path.join(tmpdir(), "iris-static-segments-"));
    try {
        const route = path.join(root, "portfolio-shows", "transcript");
        const misplaced = path.join(route, "__next.portfolio-shows", "transcript");
        await mkdir(misplaced, { recursive: true });
        await writeFile(path.join(misplaced, "__PAGE__.txt"), "presentation payload");
        await writeFile(path.join(route, "__next._tree.txt"), "already correct");
        assert.equal(await normalizeStaticSegments(root), 1);
        const target = path.join(route, "__next.portfolio-shows.transcript.__PAGE__.txt");
        assert.equal(await readFile(target, "utf8"), "presentation payload");
        assert.equal(await readFile(path.join(route, "__next._tree.txt"), "utf8"), "already correct");
        assert.equal(await normalizeStaticSegments(root), 1);
        await writeFile(target, "different payload");
        await assert.rejects(normalizeStaticSegments(root), /Conflicting static segment/);
    } finally {
        assert.equal(path.dirname(path.resolve(root)), path.resolve(tmpdir()));
        assert.ok(path.basename(root).startsWith("iris-static-segments-"));
        await rm(root, { recursive: true, force: true });
    }
});
