const StartButtonIcon: FC = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="startGradient" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#5ad0ff" />
        <stop offset="1" stopColor="#0078d4" />
      </linearGradient>
    </defs>
    <g fill="url(#startGradient)">
      <rect height="10.6" rx="1" width="10.6" x="1" y="1" />
      <rect height="10.6" rx="1" width="10.6" x="12.4" y="1" />
      <rect height="10.6" rx="1" width="10.6" x="1" y="12.4" />
      <rect height="10.6" rx="1" width="10.6" x="12.4" y="12.4" />
    </g>
  </svg>
);

export default StartButtonIcon;
