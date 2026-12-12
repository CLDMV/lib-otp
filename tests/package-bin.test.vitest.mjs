/**
 *
 *	@Project: @cldmv/lib-otp
 *	@Filename: tests/package-bin.test.vitest.mjs
 *	@Date: 2026-12-10T17:00:00-08:00 (1797555600)
 *	@Author: Nate Corcoran <CLDMV>
 *	@Email: <Shinrai@users.noreply.github.com>
 *	-----
 *	@Last modified by: Nate Corcoran <CLDMV> (Shinrai@users.noreply.github.com)
 *	@Last modified time: 2026-12-10T17:00:00-08:00 (1797555600)
 *	-----
 *	@Copyright: Copyright (c) 2013-2026 Catalyzed Motivation Inc. All rights reserved.
 *
 */

/**
 * The `bin` map in package.json must already be in the form `npm pkg fix` writes, so `npm publish` has nothing to
 * normalize and prints no `"bin[otp]" script name ... was invalid and removed` warning (issue #9).
 */

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const pkg = JSON.parse(readFileSync(fileURLToPath(new URL("../package.json", import.meta.url)), "utf8"));

describe("package.json bin", () => {
	it("declares the otp command", () => {
		expect(Object.keys(pkg.bin)).toEqual(["otp"]);
	});

	it("uses a path with no leading ./ so npm publish does not warn", () => {
		for (const target of Object.values(pkg.bin)) {
			expect(target.startsWith("./")).toBe(false);
			expect(target.startsWith("/")).toBe(false);
		}
	});

	it("points at the built script that the package ships", () => {
		expect(pkg.bin.otp).toBe("bin/otp.mjs");
		expect(pkg.files).toContain("bin/");
	});
});
