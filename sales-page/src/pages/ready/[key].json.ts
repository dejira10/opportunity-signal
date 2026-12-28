/**
 * One small file per finished website, twice: named by the fingerprint of the business's web address, for the
 * form, and of the site's id, for the business's link. Nothing lists them.
 */
import type { APIRoute, GetStaticPaths } from "astro";
import { prebuilt } from "@/data/sales";
import { domainOf, readyKey } from "@/lib/link";

export const getStaticPaths = (async () =>
  (await Promise.all(prebuilt.flatMap(({ website, ...props }) => [domainOf(website), props.site].map(async (of) => ({ params: { key: await readyKey(of) }, props })))))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => new Response(JSON.stringify(props), { headers: { "Content-Type": "application/json" } });
