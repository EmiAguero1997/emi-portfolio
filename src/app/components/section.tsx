import Reveal from "./reveal";

export default function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const id = title.toLowerCase();
  return (
    <section className={`section section--${id}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <Reveal>
          <header className="section__head">
            <h2 className="section__title" id={`${id}-title`}>{title}</h2>
          </header>
          <div className="section__body">{children}</div>
        </Reveal>
      </div>
    </section>
  );
}
