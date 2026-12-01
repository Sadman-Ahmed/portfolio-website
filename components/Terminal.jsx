export default function Terminal({ lines }) {
  return (
    <div className="term" data-term>
      {lines.map((line, index) =>
        line.comment ? (
          <p className="tl c" key={index}>
            {line.comment}
          </p>
        ) : (
          <p className="tl" key={index}>
            <span className="p">$</span> {line.command}{" "}
            <span className="ok">&rarr; {line.result}</span>
          </p>
        )
      )}
      <p className="tl blink">
        <span className="p">$</span>{" "}
      </p>
    </div>
  );
}
