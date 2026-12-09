export default function AiBrandMark({ size = 'regular' }) {
  return (
    <span className={`jk-ai-brand-mark jk-ai-brand-mark--${size}`} aria-hidden="true">
      <span className="jk-ai-brand-mark__letters">JK</span>
      <span className="jk-ai-brand-mark__signal" />
    </span>
  );
}
