import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter, CardHeader } from "./card";

export function CristalCardContent({
  children,
  className,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <CardContent className={cn(className)}>{children}</CardContent>;
}
export function CristalCardHeader({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <CardHeader
      className={cn("flex items-center justify-between w-full", className)}
    >
      {children}
    </CardHeader>
  );
}
export function CristalCardFooter({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <CardFooter className={cn(className)}>{children}</CardFooter>;
}
export function CristalCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card
      className={cn(
        "bg-white/20 backdrop-blur-sm border border-white px-6 py-6 rounded-xl",
        className
      )}
    >
      {children}
    </Card>
  );
}
