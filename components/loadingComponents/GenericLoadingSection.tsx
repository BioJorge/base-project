import PageContainer from "../PageContainer";
import { LoadingComponent, LoadingComponentProps } from "./LoadingComponent";

export default function GenericLoadingSection(props: LoadingComponentProps) {
  return (
    <PageContainer>
      <LoadingComponent {...props} />
    </PageContainer>
  );
}
