import katex from 'katex'
import 'katex/dist/katex.min.css'

export function MathText({ tex, display = true }: { tex: string; display?: boolean }) {
  const html = katex.renderToString(tex, { throwOnError: false, displayMode: display })
  return (
    <div
      className="math overflow-x-auto text-copper"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: el HTML lo genera KaTeX desde el TeX del catálogo
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
