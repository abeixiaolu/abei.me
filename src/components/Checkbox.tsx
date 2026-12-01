type Props = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** 键帽铭文（SYNC / SEL 等） */
  label: string;
  /** 无障碍名；默认用 label */
  ariaLabel?: string;
  class?: string;
  /** 面板默认 md；卡片操作行用 sm，与旁侧按钮同高 */
  size?: 'md' | 'sm';
};

/** SPEC-01 / Hardware · 03 Checkbox（深色 latching key） */
export default function Checkbox(props: Props) {
  const size = () => props.size ?? 'md';
  const checked = () => props.checked;

  return (
    <label
      class={['hw-check', props.class]}
      data-kit="check"
      data-size={size() === 'md' ? undefined : size()}
    >
      <input
        type="checkbox"
        class="sr-only"
        checked={checked()}
        onChange={(e) => props.onChange(e.currentTarget.checked)}
        aria-label={props.ariaLabel ?? props.label}
      />
      <span
        class="hw-checkbox"
        data-kit="checkbox"
        data-checked={checked() ? '' : undefined}
        aria-hidden="true"
      />
      <span class="hw-check-label" data-kit="label">
        {props.label}
      </span>
    </label>
  );
}
