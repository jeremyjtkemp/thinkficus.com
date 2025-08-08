import clsx from 'clsx';

type Props = { className?: string };

// Simple thin-line leaf inspired by the provided moodboard
export default function Leaf({ className }: Props) {
  return (
    <svg
      viewBox="0 0 200 400"
      aria-hidden
      className={clsx('text-ficus-green', className)}
    >
      <g fill="none" stroke="currentColor" strokeWidth={4}>
        <path d="M100 20c60 0 80 40 80 100s-20 120-80 200c-60-80-80-140-80-200S40 20 100 20Z" />
        <path d="M100 60c40 0 60 30 60 70s-15 90-60 150" />
        <path d="M100 110c25-10 40-10 60 0" />
        <path d="M100 160c25-10 40-10 60 0" />
        <path d="M100 210c25-10 40-10 60 0" />
      </g>
    </svg>
  );
}


