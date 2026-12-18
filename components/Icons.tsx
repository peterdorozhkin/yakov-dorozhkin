import type { ReactNode } from "react";

export function LogoMark({
  className = "h-8 w-auto",
  inverse = false,
}: {
  className?: string;
  inverse?: boolean;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 101 50"
      fill="currentColor"
      className={`shrink-0 ${inverse ? "text-white" : "text-ink"} ${className}`}
    >
      <path d="M100.373 20.3501C100.373 18.1565 99.3413 18.1565 99.3413 18.1565L78.4607 25.523C74.3362 22.6799 65.3134 21.0991 65.3134 21.0991C52.9399 19.0004 49.4595 21.646 49.4595 21.646C45.3477 24.6102 44.3358 22.0604 43.1642 21.1843C39.4128 18.3765 36.392 16.7739 33.3138 15.9689C22.9887 13.2665 19.8321 16.4342 19.8321 16.4342C18.2949 17.5213 17.2949 17.6036 16.3248 16.9146C16.3248 16.9146 15.5136 16.123 15.0741 15.5679C14.0811 14.3044 12.9804 13.1299 11.7847 12.0575C10.0534 10.514 7.99225 9.51743 6.205 8.08319L22.5365 4.67828C22.5365 4.67828 26.8117 3.36001 28.7841 6.76642L31.8534 10.9816C31.8534 10.9816 33.56 12.3395 34.7891 10.9816C36.1823 9.44111 32.2019 6.52401 31.2817 5.80652C29.0132 4.0401 26.2461 2.17716 23.1947 2.81011L0.833544 5.88732L0.0671528 6.32724C0.0141695 9.31243 -0.105976 12.3126 0.208193 15.2873C0.575344 18.758 1.81485 22.4749 3.67598 25.4197C5.46697 28.2538 9.13848 30.6322 12.3324 28.3376C13.1533 27.748 14.1234 26.7806 14.4741 25.8409C15.0271 24.3655 15.0987 23.4468 15.6733 22.3837C15.8905 21.9819 16.1091 21.7971 16.3233 21.7717C17.4173 21.8225 18.3956 25.9247 18.6367 26.5869C19.6015 29.2301 20.9866 31.5869 22.8835 33.6765C24.3014 35.2379 26.1521 36.5195 28.055 37.424C29.7631 38.2351 31.9511 38.6024 33.8205 38.6959C35.7279 38.7902 41.118 39.159 43.1985 29.9596C43.4873 28.684 44.6537 27.3186 45.5118 28.1812C47.6088 30.2843 49.2886 37.5333 53.0422 41.925C54.6526 43.8104 56.8861 45.2701 59.1233 46.3317C61.1315 47.2849 63.7045 47.7173 65.9029 47.8236C68.3872 47.9463 76.9108 48.6578 77.2495 33.5957C77.3242 30.3277 81.4613 29.3723 84.071 28.1954C88.8626 26.0332 93.4826 23.4633 98.1749 21.1028C98.0257 22.1876 97.313 27.7914 99.7316 25.6135C101.054 24.4299 100.373 21.8884 100.373 20.3501Z" />
    </svg>
  );
}

export function ChatIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.2-.6L3 21l1.7-5.2A8.3 8.3 0 0 1 4 11.5a8.4 8.4 0 0 1 9-8.4 8.4 8.4 0 0 1 8 8.4Z" />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
    </svg>
  );
}

export function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 16.4v2.8a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.5 2 2 0 0 1 3.1 1.3h2.8a2 2 0 0 1 2 1.7c.12.9.35 1.8.68 2.66a2 2 0 0 1-.45 2.1L7 8.9a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.45c.87.33 1.76.56 2.67.68a2 2 0 0 1 1.7 2.04Z" />
    </svg>
  );
}

export function CheckIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function IconBase({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export function ConditionIcon({ index, className }: { index: number; className?: string }) {
  const icons: ReactNode[] = [
    // Тревожные расстройства — пульс
    <IconBase key="pulse" className={className}>
      <path d="M2.5 12h4l2.3-5.3 3.4 10.6 2.4-7.1 1.6 1.8H21.5" />
    </IconBase>,
    // Депрессия и выгорание — солнце
    <IconBase key="sun" className={className}>
      <circle cx="12" cy="12" r="3.8" />
      <path d="M12 2.8v2.1M12 19.1v2.1M2.8 12h2.1M19.1 12h2.1M5.5 5.5l1.5 1.5M17 17l1.5 1.5M18.5 5.5 17 7M7 17l-1.5 1.5" />
    </IconBase>,
    // Зависимое поведение — цикл
    <IconBase key="cycle" className={className}>
      <path d="M20 11.2a8 8 0 0 0-14-4.4L4 9" />
      <path d="M4 4.6V9h4.4" />
      <path d="M4 12.8a8 8 0 0 0 14 4.4l2-2.2" />
      <path d="M20 19.4V15h-4.4" />
    </IconBase>,
    // Навязчивости и фобии — глаз
    <IconBase key="eye" className={className}>
      <path d="M2.6 12S6.2 5.6 12 5.6 21.4 12 21.4 12 17.8 18.4 12 18.4 2.6 12 2.6 12Z" />
      <circle cx="12" cy="12" r="2.7" />
    </IconBase>,
    // Кризисные состояния — молния
    <IconBase key="bolt" className={className}>
      <path d="M13.2 2.5 4.8 13.7h6.2L10.6 21.5l8.6-11.7h-6.2l.2-7.3Z" />
    </IconBase>,
    // Дети и подростки — улыбка
    <IconBase key="smile" className={className}>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M8.2 14.3c1 1.4 2.3 2.1 3.8 2.1s2.8-.7 3.8-2.1" />
      <path d="M9 9.6h.01M15 9.6h.01" strokeWidth="2.6" />
    </IconBase>,
  ];

  return <>{icons[index] ?? icons[0]}</>;
}

export function VisitIcon({ format }: { format: "Кабинет" | "Онлайн" | "Выезд" }) {
  return (
    <IconBase className="h-4 w-4">
      {format === "Кабинет" ? (
        <path d="M2 11 12 3l10 8M5 9v11a1 1 0 0 0 1 1h4v-8h4v8h4a1 1 0 0 0 1-1V9" />
      ) : format === "Онлайн" ? (
        <>
          <rect x="2" y="6" width="13" height="12" rx="2.5" />
          <path d="m15 10 7-4v12l-7-4" />
        </>
      ) : (
        <path d="M5 10 7 5.5A2 2 0 0 1 9 4h6a2 2 0 0 1 2 1.5L19 10M5 10h14l2 3v5H3v-5l2-3ZM5 18v2m14-2v2M6 14h2m8 0h2" />
      )}
    </IconBase>
  );
}
