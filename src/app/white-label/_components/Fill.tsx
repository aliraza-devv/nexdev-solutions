// Shows text with any [[FILL: ...]] placeholder in it as a small tag, so missing
// facts are easy to spot and never pass for finished copy.
const PLACEHOLDER = /(\[\[FILL:[^\]]*\]\])/;

export function WithFills({ text }: { text: string }) {
  return (
    <>
      {text.split(PLACEHOLDER).map((part, i) =>
        part.startsWith("[[FILL") ? (
          <mark key={i} className="wl-fill">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}
