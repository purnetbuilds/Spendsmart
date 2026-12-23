interface JacketProps {
  /** The screen's one big statement. */
  title: React.ReactNode;
  /** Small line above a big number. Read as part of the heading. */
  lead?: string;
  children?: React.ReactNode;
}

/** The green cover at the top of every screen. */
export function Jacket({ title, lead, children }: JacketProps) {
  return (
    <section className="bg-jacket text-on-jacket px-5 pt-5 pb-6">
      <h1>
        {lead && <span className="block text-lead font-medium text-on-jacket-mut mb-0.5">{lead} </span>}
        <span className={lead ? "block hero-number" : "block hero"}>{title}</span>
      </h1>
      {children && <div className="mt-3 text-lead text-on-jacket-mut text-pretty">{children}</div>}
    </section>
  );
}
