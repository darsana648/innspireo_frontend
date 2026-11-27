import { cn } from "@/lib/utils";

/**
 * A heading that arrives one letter at a time.
 *
 * This is the reference's own device - its markup is full of
 * `<span class="qode--char" style="--qode-i:3">` - and it is the single
 * most visible piece of motion on the page, because it plays on the thing
 * the eye is already looking at.
 *
 * NO JAVASCRIPT. The split happens while rendering on the server and the
 * stagger is `calc(var(--i) * step)` in CSS, so this stays a server
 * component and costs nothing at runtime. That matters here: the home page
 * is static and 1.14 kB of JS, and a client-side text splitter would end
 * both of those things for an effect that CSS does on its own.
 *
 * ACCESSIBILITY. A screen reader handed fifty one-character spans may
 * announce them as fifty letters. So the real string is rendered once in an
 * `sr-only` span and the animated characters are `aria-hidden`. Do not
 * "simplify" this to an aria-label on the wrapper: a bare <span> with a
 * label is not reliably announced, because it has no role.
 *
 * Spaces are preserved by splitting into WORDS first and letting the words
 * be the wrapping unit - splitting straight into characters would let a
 * line break fall inside a word.
 */
export function SplitText({
  text,
  className,
  /** Seconds between one character and the next. */
  step = 0.04,
  /** Seconds before the first character moves. */
  delay = 0.15,
}: {
  text: string;
  className?: string;
  step?: number;
  delay?: number;
}) {
  const words = text.split(" ");
  let index = 0;

  return (
    <span className={cn("split-text", className)}>
      <span className="sr-only">{text}</span>

      <span aria-hidden className="split-text-inner">
        {words.map((word, w) => (
          <span key={`${word}-${w}`} className="split-word">
            {Array.from(word).map((char, c) => (
              <span
                key={`${char}-${c}`}
                className="split-char"
                style={
                  {
                    "--i": index++,
                    "--split-step": `${step}s`,
                    "--split-delay": `${delay}s`,
                  } as React.CSSProperties
                }
              >
                {char}
              </span>
            ))}
          </span>
        ))}
      </span>
    </span>
  );
}
