import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeKatex from 'rehype-katex';
import rehypeStringify from 'rehype-stringify';

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath)
  .use(remarkRehype)
  .use(rehypeKatex)
  .use(rehypeStringify);

/** Render Markdown with $math$ to HTML at build time. */
export async function md(src: string): Promise<string> {
  return String(await processor.process(src));
}

/** Render a short Markdown snippet without the wrapping <p>. */
export async function mdInline(src: string): Promise<string> {
  return (await md(src)).trim().replace(/^<p>([\s\S]*)<\/p>$/, '$1');
}
