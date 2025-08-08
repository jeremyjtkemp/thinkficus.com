type Props = { className?: string };

export default function SectionDivider({ className }: Props) {
  return (
    <div className={`py-8 sm:py-10 ${className ?? ''}`} aria-hidden>
      <div className="mx-auto flex justify-center">
        <span className="block h-px w-24 sm:w-40 bg-ficus-green/40" />
      </div>
    </div>
  );
}


