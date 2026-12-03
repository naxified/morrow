import { Icon } from "./Icon";

/** The round arrow chip that sits at the end of `.btn-ar` buttons. */
export function ArrowIn() {
  return (
    <span className="bi" aria-hidden="true">
      <Icon name="arrowRight" small />
    </span>
  );
}
