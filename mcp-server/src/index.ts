import { createMcpHandler } from '@modelcontextprotocol/server';
import { loadData } from './data.ts';
import { createServer } from './server.ts';

interface Env {
  DATA_URL: string;
}

export default {
  async fetch(request, env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/') {
      return new Response('MCP server of https://portoscuso.info: read-only, no sign-in. Connect an AI assistant to /mcp\n');
    }
    if (pathname !== '/mcp') return new Response('Not found', { status: 404 });
    // Stateless and public: every request gets its own server, nothing about the caller is kept
    const handler = createMcpHandler(() => createServer(() => loadData(env.DATA_URL)), {
      maxRequestBodySize: 64 * 1024,
      onerror: (error) => console.error(error.message),
    });
    return handler.fetch(request);
  },
} satisfies ExportedHandler<Env>;
