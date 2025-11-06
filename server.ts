import { initTRPC } from "@trpc/server";

export type JsonObject = { [Key in string]?: JsonValue };

export interface JsonArray extends Array<JsonValue> {}

export type JsonValue =
	| string
	| number
	| boolean
	| JsonObject
	| JsonArray
	| null;

type Output = {
	config: JsonValue;
};

/**
 * Initialization of tRPC backend
 * Should be done only once per backend!
 */
const t = initTRPC.create();

/**
 * Export reusable router and procedure helpers
 * that can be used throughout the router
 */
const router = t.router;
const publicProcedure = t.procedure;

const appRouter = router({
	getConf: publicProcedure.query(() => {
		const out: Output = { config: "Hi" };
		return out;
	}),
});

export type AppRouter = typeof appRouter;
