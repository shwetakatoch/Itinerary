import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

/**
 * Formats the model's Markdown. AI output is untrusted: react-markdown does not run HTML,
 * and images are left out so a reply cannot make the browser call another website.
 */
export function Reply({ text }: { text: string }) {
  return (
    <div className="grid gap-2 break-words [&_a]:underline [&_h1]:text-base [&_h2]:text-base [&_h3]:text-base [&_ol]:list-decimal [&_ol]:pl-5 [&_table]:block [&_table]:overflow-x-auto [&_td]:border [&_td]:border-line [&_td]:px-2 [&_th]:border [&_th]:border-line [&_th]:px-2 [&_th]:text-left [&_ul]:list-disc [&_ul]:pl-5">
      <Markdown
        remarkPlugins={[remarkGfm]}
        disallowedElements={['img']}
        components={{
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noreferrer">
              {children}
            </a>
          ),
        }}
      >
        {text}
      </Markdown>
    </div>
  )
}
