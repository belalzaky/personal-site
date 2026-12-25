import { createMarkdownProcessor } from '@astrojs/markdown-remark';
// Splits a write-up at its ## headings, so each one can open and close. The Stack section is
// left out: the tools are already in the header.
const md = await createMarkdownProcessor({ syntaxHighlight: false, smartypants: false });
export async function sections(body: string) {
  const bits = body.split(/^## +(.+)$/m);
  const out: { title: string; html: string }[] = [];
  for (let i = 1; i < bits.length; i += 2) {
    const title = bits[i].trim();
    if (title !== 'Stack') out.push({ title, html: (await md.render(bits[i + 1].trim())).code });
  }
  return out;
}
