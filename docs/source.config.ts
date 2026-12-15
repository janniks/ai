import { defineConfig } from 'fumadocs-mdx/config';
import rehypeRaw from 'rehype-raw';

export default defineConfig({
  mdxOptions: {
    rehypePlugins: (v) => [
      [
        rehypeRaw,
        {
          passThrough: [
            'mdxJsxFlowElement',
            'mdxJsxTextElement',
            'mdxFlowExpression',
            'mdxTextExpression',
            'mdxjsEsm',
          ],
        },
      ],
      ...v,
    ],
  },
});
