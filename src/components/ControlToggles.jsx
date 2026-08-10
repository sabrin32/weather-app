import { useTheme } from '../context/ThemeContext.jsx';
import './ControlToggles.css';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      className="toggle-pill"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label="Toggle day/night station theme"
    >
      <span className={isDark ? '' : 'is-dim'}>Night</span>
      <span className="toggle-track">
        <span className="toggle-knob" data-pos={isDark ? 'left' : 'right'} />
      </span>
      <span className={isDark ? 'is-dim' : ''}>Day</span>
    </button>
  );
}

export function UnitToggle() {
  const { unit, toggleUnit } = useTheme();
  return (
    <button
      type="button"
      className="toggle-pill"
      onClick={toggleUnit}
      aria-label="Toggle temperature unit"
    >
      <span className={unit === 'C' ? '' : 'is-dim'}>°C</span>
      <span className="toggle-track toggle-track-sm">
        <span className="toggle-knob toggle-knob-sm" data-pos={unit === 'C' ? 'left' : 'right'} />
      </span>
      <span className={unit === 'F' ? '' : 'is-dim'}>°F</span>
    </button>
  );
}
