import { ArrowLeft } from "lucide-react";

interface AuthPageProps {
  title: string;
  intro: React.ReactNode;
  onBack: () => void;
  children: React.ReactNode;
}

export function AuthPage({ title, intro, onBack, children }: AuthPageProps) {
  return (
    <div className="min-h-[var(--screen-h)]">
      <section className="bg-jacket text-on-jacket px-5 pt-[var(--top-gap)] pb-6">
        <button onClick={onBack} aria-label="Back" className="-ml-3 size-11 flex items-center justify-center">
          <ArrowLeft size={22} />
        </button>
        <h1 className="mt-3 hero">{title}</h1>
        <p className="mt-3 text-lead text-on-jacket-mut text-pretty">{intro}</p>
      </section>
      <div className="px-5 pt-6 pb-8">{children}</div>
    </div>
  );
}
