// src/components/ui/Btn.jsx
// Generic reusable button — can render as <button>, <a>, or any element via `as` prop
import styles from './Btn.module.css';

export function Btn({ as: Tag = 'button', variant = 'outline', className = '', children, ...props }) {
  return (
    <Tag
      className={`${styles.btn} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
