import { urlFor } from '../lib/sanity';

interface FlexibleContentProps {
  content: any[];
}

function renderPortableText(textArray: any) {
  if (!textArray) return null;

  if (typeof textArray === 'string') {
    return <p className="text-muted font-light leading-relaxed text-lg break-words">{textArray}</p>;
  }

  if (!Array.isArray(textArray)) return null;

  function renderChildren(block: any) {
    if (!block?.children || !Array.isArray(block.children)) return null;

    return block.children.map((child: any, idx: number) => {
      if (child._type === 'span') {
        let el: any = child.text;

        if (Array.isArray(child.marks) && child.marks.length > 0) {
          child.marks.forEach((m: string) => {
            if (m === 'strong') el = <strong key={idx}>{el}</strong>;
            else if (m === 'em') el = <em key={idx}>{el}</em>;
            else if (m === 'underline') el = <u key={idx}>{el}</u>;
            else {
              const def = (block.markDefs || []).find((d: any) => d._key === m);
              if (def && (def.href || def.url)) {
                el = (
                  <a
                    key={idx}
                    href={def.href || def.url}
                    className="underline text-accent hover:opacity-80"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {el}
                  </a>
                );
              }
            }
          });
        }

        return <span key={idx}>{el}</span>;
      }

      return null;
    });
  }

  const out: any[] = [];
  let i = 0;
  while (i < textArray.length) {
    const block = textArray[i];

    if (block._type === 'block' && block.listItem) {
      const listType = block.listItem;
      const items: any[] = [];
      while (
        i < textArray.length &&
        textArray[i]._type === 'block' &&
        textArray[i].listItem === listType
      ) {
        const b = textArray[i];
        const content = renderChildren(b);
        if (content) items.push(<li key={b._key || i} className="mb-2">{content}</li>);
        i += 1;
      }

      if (listType === 'number' || listType === 'ordered') {
        out.push(
          <ol key={`list-${i}`} className="list-decimal ml-6 mb-4 text-muted">
            {items}
          </ol>
        );
      } else {
        out.push(
          <ul key={`list-${i}`} className="list-disc ml-6 mb-4 text-muted">
            {items}
          </ul>
        );
      }
      continue;
    }

    if (block._type === 'block') {
      const children = renderChildren(block);
      const textEmpty =
        !children ||
        (Array.isArray(children) &&
          children.every((c: any) => String(c.props?.children || c).trim() === ''));
      if (textEmpty) {
        i += 1;
        continue;
      }

      switch (block.style) {
        case 'h2':
          out.push(
            <h2
              key={block._key || i}
              className="font-serif text-2xl md:text-3xl text-text mb-4 break-words"
            >
              {children}
            </h2>
          );
          break;
        case 'h3':
          out.push(
            <h3
              key={block._key || i}
              className="font-serif text-xl md:text-2xl text-text mb-3 break-words"
            >
              {children}
            </h3>
          );
          break;
        case 'h4':
          out.push(
            <h4 key={block._key || i} className="font-serif text-lg text-text mb-2 break-words">
              {children}
            </h4>
          );
          break;
        case 'blockquote':
          out.push(
            <blockquote
              key={block._key || i}
              className="border-l border-accent pl-6 italic text-muted font-light text-lg my-4 break-words"
            >
              {children}
            </blockquote>
          );
          break;
        default:
          out.push(
            <p
              key={block._key || i}
              className="text-muted font-light leading-relaxed text-lg mb-3 break-words"
            >
              {children}
            </p>
          );
      }
    }

    i += 1;
  }

  return out;
}

function getImageUrl(image: any, resolvedUrl?: string, width = 1200): string {
  if (resolvedUrl) return resolvedUrl;
  if (!image) return '';

  try {
    const builder = urlFor(image);
    if (!builder) return '';
    return builder.width(width)?.url() || '';
  } catch (err) {
    console.error('getImageUrl error:', err);
    return '';
  }
}

export default function FlexibleContent({ content }: FlexibleContentProps) {
  if (!content || !Array.isArray(content) || content.length === 0) return null;

  return (
    <div className="space-y-10">
      {content.map((block: any, index: number) => {
        try {
          if (!block || !block._type) return null;

          switch (block._type) {
            case 'textBlock':
              if (!block.text) return null;
              return (
                <div key={block._key || index} className="max-w-2xl mx-auto">
                  {renderPortableText(block.text)}
                </div>
              );

            case 'imageBlock': {
              const imgUrl = block.imageUrl || getImageUrl(block.image, undefined);
              if (!imgUrl) return null;

              return (
                <div key={block._key || index} className="max-w-4xl mx-auto">
                  <img
                    src={imgUrl}
                    alt={block.caption || ''}
                    className="w-full bg-surface"
                    loading="lazy"
                  />
                  {block.caption && (
                    <p className="text-muted text-sm text-center mt-3 font-light italic break-words">
                      {block.caption}
                    </p>
                  )}
                </div>
              );
            }

            case 'videoBlock': {
              const videoUrl = block.videoUrl;
              if (!videoUrl) return null;

              return (
                <div key={block._key || index} className="max-w-4xl mx-auto">
                  <div className="aspect-video overflow-hidden bg-black">
                    <video src={videoUrl} controls className="w-full h-full" />
                  </div>
                  {block.caption && (
                    <p className="text-muted text-sm text-center mt-3 font-light italic">
                      {block.caption}
                    </p>
                  )}
                </div>
              );
            }

            case 'galleryBlock': {
              if (!block.images || !Array.isArray(block.images) || block.images.length === 0)
                return null;

              return (
                <div key={block._key || index} className="max-w-5xl mx-auto">
                  <div
                    className={`grid gap-4 ${
                      block.columns === 2
                        ? 'grid-cols-2'
                        : block.columns === 4
                          ? 'grid-cols-2 md:grid-cols-4'
                          : 'grid-cols-2 md:grid-cols-3'
                    }`}
                  >
                    {block.images.map((img: any, imgIndex: number) => {
                      const imgUrl = img?.url || getImageUrl(img, undefined, 800);
                      if (!imgUrl) return null;

                      return (
                        <div key={img._key || imgIndex} className="aspect-square overflow-hidden">
                          <img
                            src={imgUrl}
                            alt=""
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            }

            case 'quoteBlock':
              if (!block.text) return null;
              return (
                <div key={block._key || index} className="max-w-2xl mx-auto text-center py-8 px-4">
                  <blockquote className="font-serif text-xl md:text-2xl text-text italic break-words">
                    «{String(block.text)}»
                  </blockquote>
                  {block.author && (
                    <div className="mt-4 flex items-center justify-center gap-2">
                      <div className="w-8 h-px bg-accent" />
                      <span className="text-accent text-sm break-words">{block.author}</span>
                      <div className="w-8 h-px bg-accent" />
                    </div>
                  )}
                </div>
              );

            case 'processBlock':
              if (!block.steps || !Array.isArray(block.steps)) return null;
              return (
                <div key={block._key || index} className="max-w-3xl mx-auto mb-16">
                  {block.title && (
                    <h2 className="font-serif text-2xl text-text mb-8">{block.title}</h2>
                  )}
                  {block.steps.map((step: any, stepIndex: number) => {
                    const stepImgUrl =
                      step?.imageUrl || getImageUrl(step?.image, undefined, 1000);

                    return (
                      <div key={step?._key || stepIndex} className="mb-10">
                        {step?.title && (
                          <h3 className="font-medium text-text mb-2 text-lg">{step.title}</h3>
                        )}
                        {step?.description && (
                          <p className="text-muted font-light leading-relaxed mb-4">
                            {step.description}
                          </p>
                        )}
                        {stepImgUrl && (
                          <img src={stepImgUrl} className="w-full bg-surface" alt="" />
                        )}
                      </div>
                    );
                  })}
                </div>
              );

            default:
              return null;
          }
        } catch (err) {
          console.error('Error rendering block:', err, block);
          return null;
        }
      })}
    </div>
  );
}
