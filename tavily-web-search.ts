import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "@sinclair/typebox";
import { tavily } from "@tavily/core";

const SEARCH_PARAMS = Type.Object({
  query: Type.String({
    description: "The web search query.",
    minLength: 1,
  }),
  maxResults: Type.Optional(
    Type.Integer({
      description: "Maximum number of search results to return.",
      minimum: 1,
      maximum: 10,
      default: 5,
    })
  ),
  searchDepth: Type.Optional(
    Type.Union([
      Type.Literal("basic"),
      Type.Literal("advanced"),
    ], {
      description: "Search depth. Use advanced for harder research tasks.",
      default: "basic",
    })
  ),
  topic: Type.Optional(
    Type.Union([
      Type.Literal("general"),
      Type.Literal("news"),
    ], {
      description: "Search topic. Use news for recent events.",
      default: "general",
    })
  ),
  includeRawContent: Type.Optional(
    Type.Boolean({
      description: "Whether to include raw page content in the result.",
      default: false,
    })
  ),
  includeDomains: Type.Optional(
    Type.Array(Type.String(), {
      description: "Only include results from these domains.",
    })
  ),
  excludeDomains: Type.Optional(
    Type.Array(Type.String(), {
      description: "Exclude results from these domains.",
    })
  ),
});

type SearchParams = {
  query: string;
  maxResults?: number;
  searchDepth?: "basic" | "advanced";
  topic?: "general" | "news";
  includeRawContent?: boolean;
  includeDomains?: string[];
  excludeDomains?: string[];
};

function formatResults(data: any): string {
  const results = Array.isArray(data?.results) ? data.results : [];

  if (results.length === 0) {
    return "No results found.";
  }

  const lines: string[] = [];

  if (data?.answer) {
    lines.push(`Answer: ${data.answer}`);
    lines.push("");
  }

  lines.push(`Found ${results.length} result(s):`);
  lines.push("");

  results.forEach((item: any, idx: number) => {
    lines.push(`${idx + 1}. ${item.title ?? "Untitled"}`);
    if (item.url) lines.push(`   URL: ${item.url}`);
    if (item.content) lines.push(`   Snippet: ${item.content}`);
    if (item.score !== undefined) lines.push(`   Score: ${item.score}`);
    if (item.raw_content) {
      const raw =
        typeof item.raw_content === "string"
          ? item.raw_content.slice(0, 2000)
          : "";
      if (raw) lines.push(`   Raw content: ${raw}`);
    }
    lines.push("");
  });

  return lines.join("\n");
}

export default function tavilyWebSearchExtension(pi: ExtensionAPI) {
  pi.registerTool({
    name: "web_search",
    label: "Web Search",
    description: "Search the web using Tavily.",
    promptSnippet:
      "Search the public web for recent or external information using Tavily.",
    promptGuidelines: [
      "Use this tool when the user asks for recent, external, or factual web information.",
      "Prefer topic='news' for current events and topic='general' otherwise.",
      "Use includeDomains or excludeDomains when the user requests source constraints.",
    ],
    parameters: SEARCH_PARAMS,

    async execute(_toolCallId, params: SearchParams) {
      const apiKey = process.env.TAVILY_API_KEY;
      if (!apiKey) {
        return {
          content: [
            {
              type: "text",
              text:
                "TAVILY_API_KEY is not set. Please export TAVILY_API_KEY before using web_search.",
            },
          ],
          details: { ok: false, reason: "missing_api_key" },
        };
      }

      try {
        const client = tavily({ apiKey });

        const response = await client.search(params.query, {
          topic: params.topic ?? "general",
          searchDepth: params.searchDepth ?? "basic",
          maxResults: params.maxResults ?? 5,
          includeRawContent: params.includeRawContent ?? false,
          includeDomains: params.includeDomains,
          excludeDomains: params.excludeDomains,
        });

        return {
          content: [
            {
              type: "text",
              text: formatResults(response),
            },
          ],
          details: response,
        };
      } catch (error) {
        const message =
          error instanceof Error ? error.message : String(error);

        return {
          content: [
            {
              type: "text",
              text: `Tavily search failed: ${message}`,
            },
          ],
          details: { ok: false, error: message },
        };
      }
    },
  });
}
