import { useEffect, useId, useState } from 'react'
import { Maximize2, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

type DocxViewerProps = {
  /** Public URL to a .docx file. */
  src: string
  title: string
  className?: string
}

const documentContentClass =
  'docx-viewer-content max-w-none text-charcoal [&_h1]:font-heading [&_h1]:mb-4 [&_h1]:text-2xl [&_h2]:font-heading [&_h2]:mt-6 [&_h2]:mb-3 [&_h2]:text-xl [&_h3]:font-heading [&_h3]:mt-5 [&_h3]:mb-2 [&_h3]:text-lg [&_p]:mb-3 [&_table]:my-4 [&_table]:w-full [&_table]:border-collapse max-sm:[&_table]:block max-sm:[&_table]:overflow-x-auto max-sm:[&_table]:text-[0.9375rem] [&_td]:border [&_td]:border-border/50 [&_td]:px-2 [&_td]:py-1.5 [&_th]:border [&_th]:border-border/50 [&_th]:px-2 [&_th]:py-1.5 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-5'

/**
 * Read-only in-browser DOCX viewer (mammoth → HTML) with a full-screen
 * reading view.
 */
export function DocxViewer({ src, title, className }: DocxViewerProps) {
  const labelId = useId()
  const [html, setHtml] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(src)
        if (!response.ok) {
          throw new Error(`Unable to load document (${response.status})`)
        }
        const arrayBuffer = await response.arrayBuffer()
        const mammoth = await import('mammoth')
        const result = await mammoth.convertToHtml({ arrayBuffer })
        if (!cancelled) {
          setHtml(result.value)
          setLoading(false)
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'The document could not be displayed in the browser.',
          )
          setLoading(false)
        }
      }
    }

    void load()
    return () => {
      cancelled = true
    }
  }, [src])

  return (
    <div
      className={cn('docx-viewer-shell', className)}
      role="region"
      aria-labelledby={labelId}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
        <p id={labelId} className="font-heading text-lg text-foreground">
          {title}
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setExpanded(true)}
          disabled={!html}
        >
          <Maximize2 aria-hidden />
          Expand
        </Button>
      </div>

      <div className="docx-viewer mt-5 max-h-[min(70vh,42rem)] overflow-auto rounded-md border border-border/50 bg-warm-ivory px-4 py-5 sm:px-6 sm:py-6">
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading document…</p>
        ) : null}
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        {html ? (
          <div
            className={cn(documentContentClass, 'text-[0.9375rem] leading-relaxed')}
            // First-party DOCX converted client-side with mammoth.
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : null}
      </div>

      <Dialog open={expanded} onOpenChange={setExpanded}>
        <DialogContent
          showCloseButton={false}
          overlayClassName="bg-forest-green/88 supports-backdrop-filter:backdrop-blur-sm"
          className="top-0 left-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-none bg-warm-ivory p-0 ring-0 sm:top-4 sm:left-4 sm:h-[calc(100dvh-2rem)] sm:w-[calc(100vw-2rem)] sm:max-w-none sm:rounded-lg"
        >
          <header className="flex items-center justify-between gap-4 border-b border-border/60 bg-background px-4 py-3 sm:px-6 sm:py-4">
            <DialogTitle className="font-heading text-base leading-snug text-foreground sm:text-lg">
              {title}
            </DialogTitle>
            <DialogDescription className="sr-only">
              Full-screen reading view. Press Escape to close.
            </DialogDescription>
            <DialogClose asChild>
              <Button type="button" variant="outline" size="sm">
                <X aria-hidden />
                Close
              </Button>
            </DialogClose>
          </header>

          <div className="docx-viewer flex-1 overflow-y-auto overscroll-contain">
            {html ? (
              <div
                className={cn(
                  documentContentClass,
                  'mx-auto max-w-3xl px-5 py-8 text-[1.0625rem] leading-[1.8] sm:px-8 sm:py-12 sm:text-lg',
                )}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
