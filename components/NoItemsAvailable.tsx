import { Card, CardContent } from "./card";
import { LucideIcon } from "lucide-react";

export default function NoItemsAvailable({
  icon: Icon,
  titleText,
  description,
  children,
}: {
  icon: LucideIcon;
  titleText: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <Card>
      <CardContent className="p-6 flex flex-col gap-4 items-center justify-center">
        <div className="text-center text-muted-foreground">
          <Icon className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>{titleText}</p>
        </div>
        {description && <p className="text-gray-500 mb-4">{description}</p>}
        {children}
      </CardContent>
    </Card>
  );
}
