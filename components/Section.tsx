export default function Section(props: {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={props.id} className="scroll-mt-28 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">{props.title}</h2>
          {props.subtitle ? (
            <p className="mt-3 text-slate-600">{props.subtitle}</p>
          ) : null}
        </div>
        <div className="mt-8">{props.children}</div>
      </div>
    </section>
  );
}
