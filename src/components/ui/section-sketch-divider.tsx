export function SectionSketchDivider() {
  return (
    <div className="section-sketch-divider" aria-hidden="true">
      <svg viewBox="0 0 1440 96" preserveAspectRatio="none" fill="none">
        <path
          className="section-sketch-divider__ridge"
          d="M-20 69c116-10 161-36 247-29 40 4 52 16 79 12 25-4 42-26 60-29 29-6 44 31 69 29 24-2 42-37 70-41 24-3 44 18 67 19 29 1 43-27 70-26 26 1 40 29 69 29 24 0 36-19 60-20 31-2 49 29 80 28 27-1 44-25 71-25 31 0 49 29 80 27 24-2 38-20 62-20 32 0 54 28 84 26 24-1 39-18 66-17 42 1 67 25 116 21"
          pathLength="1"
        />
        <path
          className="section-sketch-divider__trail"
          d="M-12 78c110 1 167-15 244-14 54 1 87 16 139 13 42-2 67-14 110-12 44 2 72 17 123 15 42-2 70-15 112-14 52 1 84 19 143 16 43-2 74-15 118-14 44 1 76 16 132 14 57-1 98-18 211-14"
          pathLength="1"
        />
        <path
          className="section-sketch-divider__glacier"
          d="m725 46 8-11 8 11 8-7 11 12"
          pathLength="1"
        />
      </svg>
    </div>
  );
}
