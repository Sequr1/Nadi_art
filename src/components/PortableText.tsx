import type { ReactNode } from 'react';

interface PortableTextProps {
  value?: any[] | null;
  className?: string;
}

function renderChildren(children: any[] = []) {
  return children.map((child, i) => {
    let text: ReactNode = child.text || '';
    if (child.marks?.includes('strong')) text = <strong key={i}>{text}</strong>;
    if (child.marks?.includes('em')) text = <em key={i}>{text}</em>;
    return <span key={child._key || i}>{text}</span>;
  });
}

export default function PortableText({ value, className = '' }: PortableTextProps) {
  if (!value?.length) return null;

  return (
    <div className={`prose-nadi ${className}`}>
      {value.map((block) => {
        if (block._type !== 'block') return null;
        const Tag =
          block.style === 'h2'
            ? 'h2'
            : block.style === 'h3'
              ? 'h3'
              : block.style === 'blockquote'
                ? 'blockquote'
                : 'p';

        const extra =
          Tag === 'h2'
            ? 'font-serif text-3xl mt-8 mb-4'
            : Tag === 'h3'
              ? 'font-serif text-2xl mt-6 mb-3'
              : Tag === 'blockquote'
                ? 'font-serif text-xl italic border-l border-accent pl-6 my-6 text-muted'
                : '';

        return (
          <Tag key={block._key} className={extra}>
            {renderChildren(block.children)}
          </Tag>
        );
      })}
    </div>
  );
}
