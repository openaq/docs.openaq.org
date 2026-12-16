import { getCollection } from "astro:content";
import rss from "@astrojs/rss";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
	const versions = await getCollection("changelogs");

	versions.sort((a, b) => a.data.index - b.data.index);

	return rss({
		title: "OpenAQ API Changelog",
		description: "New releases and changes",
		site: context.site!,
		xmlns: { atom: "http://www.w3.org/2005/Atom" },
		customData: `<atom:link href="${new URL("changelog/rss.xml", context.site)}" rel="self" type="application/rss+xml" />`,
		items: versions.map((entry) => {
			const version = entry.data.title.replace(/[[\]]/g, "");
			const parsed = new Date(version);
			const html = entry.rendered?.html ?? "";
			const sections = [...html.matchAll(/<h3[^>]*>(.*?)<\/h3>/g)].map(
				(m) => m[1],
			);

			return {
				title: `API update: ${version}`,
				link: `/${entry.id}/`,
				pubDate:
					entry.data.date ??
					(Number.isNaN(parsed.getTime()) ? undefined : parsed),
				description: sections.length
					? sections.join(", ")
					: `Changes in ${version}`,
				content: entry.rendered?.html,
			};
		}),
	});
}
