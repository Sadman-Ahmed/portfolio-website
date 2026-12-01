import { Fragment } from "react";

export default function SplitWords({
  text,
  as: Tag = "p",
  className,
  style,
}) {
  const words = text.trim().split(/\s+/);

  return (
    <Tag className={className} style={style} aria-label={text.trim()}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span
            className="w"
            aria-hidden="true"
            style={{ transitionDelay: `${index * 35}ms` }}
          >
            {word}
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
