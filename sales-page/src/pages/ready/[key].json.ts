/** One small file per finished website, named by the fingerprint of the business's web address. Nothing lists them. */
import type { APIRoute, GetStaticPaths } from "astro";
import { prebuilt } from "@/data/sales";
import { domainOf, readyKey } from "@/lib/link";

export const getStaticPaths = (async () => Promise.all(prebuilt.map(async ({ website, site, name, picture }) => ({ params: { key: await readyKey(domainOf(website)) }, props: { site, name, picture } })))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => new Response(JSON.stringify(props), { headers: { "Content-Type": "application/json" } });
