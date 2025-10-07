"use client";
// src/components/SearchBar.tsx
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Eraser, ListFilter, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

const filterSchema = z.object({
  query: z.string().min(1, "Digite algo para filtrar"),
});

type FilterSchema = z.infer<typeof filterSchema>;

type Props = {
  placeholder?: string;
  onSearch: (term: string) => void;
  onClear?: () => void;
  variant?: "small" | "large";
  className?: string;
};

export default function SearchBar({
  placeholder = "Search...",
  onSearch,
  onClear,
  variant = "large",
  className,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FilterSchema>({ resolver: zodResolver(filterSchema) });

  const query = watch("query");
  const hasValue = query && query.length > 0;

  const submit = ({ query }: FilterSchema) => onSearch(query);

  const clear = () => {
    reset();
    onClear?.();
  };

  const isLarge = variant === "large";

  if (!isLarge) {
    // Small variant - compact inline design
    return (
      <form
        onSubmit={handleSubmit(submit)}
        className={cn("relative flex items-center w-full max-w-sm", className)}
      >
        <div className="relative flex-1">
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            {...register("query")}
            placeholder={placeholder}
            className={cn(
              "pl-8 pr-8 text-md h-8 border-muted-foreground/20",
              "focus:ring-1 focus:ring-primary/20 focus:border-primary/40",
              errors.query ? "border-red-300 focus:border-red-400" : ""
            )}
          />
          {hasValue && onClear && (
            <Eraser
              size={20}
              strokeWidth={1}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-red-500 transition-colors cursor-pointer"
              onClick={clear}
            />
          )}
        </div>
        <Button
          type="submit"
          className="group cursor-pointer w-fit h-fit hover:bg-primary border-primary border flex items-center justify-center"
          variant="ghost"
        >
          <ListFilter
            className="group-hover:text-background text-primary font-semibold transition-colors w-4 h-4"
            strokeWidth={1}
          />
        </Button>
      </form>
    );
  }

  // Large variant - full featured design
  return (
    <div className="space-y-2 w-1/2">
      <form
        onSubmit={handleSubmit(submit)}
        className={cn("flex flex-wrap gap-3 items-end", className)}
      >
        <div className="flex-1 min-w-64 space-y-1.5">
          <div className="relative">
            <Input
              id="query"
              {...register("query")}
              placeholder={placeholder}
              className={cn(
                "pr-10",
                errors.query ? "border-red-300 focus:border-red-400" : ""
              )}
            />
            {hasValue && onClear && (
              <Eraser
                size={20}
                strokeWidth={1}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-red-500 transition-colors cursor-pointer"
                onClick={clear}
              />
            )}
          </div>
        </div>

        <div className="flex gap-2">
          <Button type="submit" className="flex items-center gap-2">
            <ListFilter className="w-4 h-4" />
            Filter
          </Button>
        </div>
      </form>

      {errors.query && (
        <span className="text-red-500 text-sm block">
          {errors.query.message}
        </span>
      )}
    </div>
  );
}
