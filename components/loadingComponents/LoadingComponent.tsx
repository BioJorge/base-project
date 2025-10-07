import { CSSProperties } from "react";
import PropagateLoader from "react-spinners/PropagateLoader";
export type LoadingComponentProps = {
  loading?: boolean;
  override?: CSSProperties | null;
  size?: number;
  text?: string | undefined;
  HEXcolor?: string;
};
export const LoadingComponent = ({
  loading = true,
  override = null,
  size = 15,
  text = undefined,
  HEXcolor = undefined,
}: LoadingComponentProps) => {
  return (
    <div className="flex flex-col justify-center items-center gap-3">
      {text && <span className="text-center font-medium">{text}</span>}
      <PropagateLoader
        color={HEXcolor || "#000000"}
        loading={loading}
        cssOverride={override ?? undefined}
        size={size}
        aria-label="Loading Spinner"
        data-testid="loader"
      />
    </div>
  );
};
