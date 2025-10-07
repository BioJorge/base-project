"use client";

import React, { useState } from "react";
import {
  Control,
  FieldPath,
  FieldValues,
  useController,
} from "react-hook-form";
import { cn } from "@/lib/utils";
import { clamp } from "@/lib/number";
import { Input } from "./input";
import { Textarea } from "./textarea";
import { Label } from "./label";
import { Checkbox } from "./checkbox";
import { Switch } from "./switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";
import { FormControl, FormItem, FormLabel, FormMessage } from "./form";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./command";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Button } from "./button";
import { Check, ChevronsUpDown, Eye, EyeOff } from "lucide-react";
import { RequiredAsterisk } from "./RequiredAsterisk";

// Base interface for all form inputs
interface BaseFormInputProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label?: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  required?: boolean;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  backgroundColor?: "white" | "gray";
  inputClassName?: string;
}

// Text Input Component
interface TextInputProps<T extends FieldValues> extends BaseFormInputProps<T> {
  type?: "text" | "email" | "password" | "url";
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

// Password Input Component
interface PasswordInputProps<T extends FieldValues>
  extends BaseFormInputProps<T> {
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function TextInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  className,
  disabled = false,
  required = false,
  type = "text",
  backgroundColor = "gray",
  onChange,
  inputClassName,
}: TextInputProps<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({
    control,
    name,
  });

  return (
    <FormItem className={cn("", className)}>
      <Label className="text-sm font-medium">
        {label}
        {required && <RequiredAsterisk />}
      </Label>

      <FormControl>
        <Input
          {...field}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => {
            field.onChange(e);
            onChange?.(e);
          }}
          className={cn(
            error && "border-red-500 focus-visible:ring-red-500/50",
            backgroundColor === "white" ? "bg-white" : "bg-gray-50",
            inputClassName
          )}
        />
      </FormControl>
      <FormMessage />
    </FormItem>
  );
}

export function PasswordInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  className,
  disabled = false,
  required = false,
  backgroundColor = "gray",
  onChange,
  inputClassName,
}: PasswordInputProps<T>) {
  const [showPassword, setShowPassword] = useState(false);
  const {
    field,
    fieldState: { error },
  } = useController({
    control,
    name,
  });

  return (
    <FormItem className={cn("", className)}>
      <Label className="text-sm font-medium">
        {label}
        {required && <RequiredAsterisk />}
      </Label>

      <FormControl>
        <div className="relative">
          <Input
            {...field}
            type={showPassword ? "text" : "password"}
            placeholder={placeholder}
            disabled={disabled}
            onChange={(e) => {
              field.onChange(e);
              onChange?.(e);
            }}
            className={cn(
              "pr-10",
              error && "border-red-500 focus-visible:ring-red-500/50",
              backgroundColor === "white" ? "bg-white" : "bg-gray-50",
              inputClassName
            )}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
            disabled={disabled}
          >
            {showPassword ? (
              <EyeOff size={20} strokeWidth={2} />
            ) : (
              <Eye size={20} strokeWidth={2} />
            )}
          </button>
        </div>
      </FormControl>
      <FormMessage />
    </FormItem>
  );
}

// Number Input Component
interface NumberInputProps<T extends FieldValues>
  extends BaseFormInputProps<T> {
  min?: number;
  max?: number;
  step?: number;
}

export function NumberInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  className,
  disabled = false,
  required = false,
  min,
  max,
  step = 0,
  backgroundColor = "gray",
  inputClassName,
}: NumberInputProps<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({
    control,
    name,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "") {
      field.onChange(null);
    } else {
      const parsed = parseFloat(value);
      if (isNaN(parsed)) {
        field.onChange(null);
      } else {
        // Aplicar clamp se min/max estiverem definidos
        const clampedValue = clamp(parsed, min, max);
        field.onChange(clampedValue);
      }
    }
  };

  return (
    <FormItem className={cn("", className)}>
      <FormLabel className="text-sm font-medium">
        {label}
        {required && <RequiredAsterisk />}
      </FormLabel>
      <FormControl>
        <Input
          {...field}
          type="number"
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          disabled={disabled}
          value={
            field.value === null || field.value === undefined ? "" : field.value
          }
          onChange={handleChange}
          className={cn(
            error && "border-red-500 focus-visible:ring-red-500/50",
            backgroundColor === "white" ? "bg-white" : "bg-gray-50",
            inputClassName
          )}
        />
      </FormControl>
      <FormMessage />
    </FormItem>
  );
}

// Date Input Component
export function DateInput<T extends FieldValues>({
  control,
  name,
  label,
  className,
  disabled = false,
  required = false,
  backgroundColor = "gray",
  inputClassName,
}: BaseFormInputProps<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({
    control,
    name,
  });

  const stringValue = field.value
    ? new Date(field.value).toISOString().split("T")[0]
    : "";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    field.onChange(value ? new Date(value) : undefined);
  };

  return (
    <FormItem className={cn("space-y-2", className)}>
      <FormLabel className="text-sm font-medium">
        {label}
        {required && <RequiredAsterisk />}
      </FormLabel>
      <FormControl>
        <Input
          type="date"
          value={stringValue}
          onChange={handleChange}
          onBlur={field.onBlur}
          name={field.name}
          ref={field.ref}
          disabled={disabled}
          className={cn(
            error && "border-red-500 focus-visible:ring-red-500/50",
            backgroundColor === "white" ? "bg-white" : "bg-gray-50",
            inputClassName
          )}
        />
      </FormControl>
      <FormMessage />
    </FormItem>
  );
}

// DateTime Input Component
interface DateTimeInputProps<T extends FieldValues>
  extends BaseFormInputProps<T> {
  type?: "date" | "datetime-local";
}

export function DateTimeInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  className,
  disabled = false,
  required = false,
  type = "datetime-local",
  inputClassName,
}: DateTimeInputProps<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({
    control,
    name,
  });

  const formatValue = (value: any) => {
    if (!value) return "";
    if (typeof value === "string") {
      return value;
    }
    if (value instanceof Date) {
      return type === "datetime-local"
        ? value.toISOString().slice(0, 16)
        : value.toISOString().slice(0, 10);
    }
    return "";
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    field.onChange(value);
  };

  return (
    <FormItem className={cn("space-y-2", className)}>
      <FormLabel className="text-sm font-medium">
        {label}
        {required && <RequiredAsterisk />}
      </FormLabel>
      <FormControl>
        <Input
          type={type}
          value={formatValue(field.value)}
          onChange={handleChange}
          onBlur={field.onBlur}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            "w-full",
            error && "border-red-500 focus:border-red-500",
            inputClassName,
            disabled && "bg-gray-100 cursor-not-allowed"
          )}
        />
      </FormControl>
      <FormMessage />
    </FormItem>
  );
}

// Textarea Input Component
export function TextareaInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  className,
  disabled = false,
  required = false,
  rows = 4,
  backgroundColor = "gray",
  inputClassName,
}: BaseFormInputProps<T> & { rows?: number }) {
  const {
    field,
    fieldState: { error },
  } = useController({
    control,
    name,
  });

  return (
    <FormItem className={cn("space-y-2", className)}>
      <FormLabel className="text-sm font-medium">
        {label}
        {required && <RequiredAsterisk />}
      </FormLabel>
      <FormControl>
        <Textarea
          {...field}
          placeholder={placeholder}
          disabled={disabled}
          rows={rows}
          className={cn(
            error && "border-red-500 focus-visible:ring-red-500/50",
            backgroundColor === "white" ? "bg-white" : "bg-gray-50",
            inputClassName
          )}
        />
      </FormControl>
      <FormMessage />
    </FormItem>
  );
}

// Select Input Component
interface SelectInputProps<T extends FieldValues>
  extends BaseFormInputProps<T> {
  options: Array<{ value: string; label: string }>;
}

export function SelectInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  className,
  disabled = false,
  required = false,
  options,
  backgroundColor = "gray",
  inputClassName,
}: SelectInputProps<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({
    control,
    name,
  });

  return (
    <FormItem className={cn("space-y-2 m-0", className)}>
      <FormLabel className="text-sm font-medium">
        {label}
        {required && <RequiredAsterisk />}
      </FormLabel>
      <Select
        onValueChange={field.onChange}
        value={field.value || ""}
        disabled={disabled}
      >
        <FormControl>
          <SelectTrigger
            className={cn(
              "m-0",
              error && "border-red-500 focus:ring-red-500/50",
              backgroundColor === "white" ? "bg-white" : "bg-gray-50",
              inputClassName
            )}
          >
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
        </FormControl>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FormMessage />
    </FormItem>
  );
}

// Switch Input Component
export function SwitchInput<T extends FieldValues>({
  control,
  name,
  label,
  className,
  disabled = false,
  required = false,
  inputClassName,
}: BaseFormInputProps<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({
    control,
    name,
  });

  return (
    <FormItem className={cn("space-y-2", className)}>
      <FormLabel className="text-sm font-medium">
        {label}
        {required && <RequiredAsterisk />}
      </FormLabel>
      <div className="flex items-center gap-2">
        <span className="">No</span>
        <FormControl>
          <Switch
            checked={field.value}
            onCheckedChange={field.onChange}
            disabled={disabled}
            className={cn(error && "border-red-500", inputClassName)}
          />
        </FormControl>
        <span className="">Yes</span>
      </div>

      <FormMessage />
    </FormItem>
  );
}

// Checkbox Input Component
export function CheckboxInput<T extends FieldValues>({
  control,
  name,
  label,
  className,
  disabled = false,
  required = false,
  inputClassName,
}: BaseFormInputProps<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({
    control,
    name,
  });

  return (
    <FormItem className={cn("space-y-2", className)}>
      <div className="space-y-1">
        <FormControl>
          <Checkbox
            checked={field.value}
            onCheckedChange={field.onChange}
            disabled={disabled}
            className={cn(error && "border-red-500", inputClassName)}
          />
        </FormControl>
        <FormLabel className="text-sm font-medium">
          {label}
          {required && <RequiredAsterisk />}
        </FormLabel>
      </div>
      <FormMessage />
    </FormItem>
  );
}

// Multi-Select Checkbox Component
interface MultiCheckboxInputProps<T extends FieldValues>
  extends BaseFormInputProps<T> {
  options: Array<{ value: string; label: string }>;
}

export function MultiCheckboxInput<T extends FieldValues>({
  control,
  name,
  label,
  className,
  disabled = false,
  required = false,
  options,
  inputClassName,
}: MultiCheckboxInputProps<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({
    control,
    name,
  });

  const handleCheckboxChange = (optionValue: string, checked: boolean) => {
    const currentValues = field.value || [];
    if (checked) {
      field.onChange([...currentValues, optionValue]);
    } else {
      field.onChange(
        currentValues.filter((value: string) => value !== optionValue)
      );
    }
  };

  return (
    <FormItem className={cn("space-y-2", className)}>
      <FormLabel className="text-sm font-medium">
        {label}
        {required && <RequiredAsterisk />}
      </FormLabel>
      <div className="space-y-2">
        {options.map((option) => (
          <div key={option.value} className="flex items-center space-x-2">
            <FormControl>
              <Checkbox
                checked={field.value?.includes(option.value) || false}
                onCheckedChange={(checked) =>
                  handleCheckboxChange(option.value, checked as boolean)
                }
                disabled={disabled}
                className={cn(error && "border-red-500", inputClassName)}
              />
            </FormControl>
            <Label className="text-sm">{option.label}</Label>
          </div>
        ))}
      </div>
      <FormMessage />
    </FormItem>
  );
}

// ComboBox Input Component
interface ComboBoxInputProps<T extends FieldValues>
  extends BaseFormInputProps<T> {
  options:
    | readonly { value: string; label: string }[]
    | Array<{ value: string; label: string }>;
  searchPlaceholder?: string;
  emptyMessage?: string;
  onSearchChange?: (value: string) => void;
}

export function ComboBoxInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  className,
  disabled = false,
  required = false,
  options,
  searchPlaceholder = "Search...",
  emptyMessage = "No option found.",
  backgroundColor = "gray",
  inputClassName,
  onSearchChange,
}: ComboBoxInputProps<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({
    control,
    name,
  });

  const [open, setOpen] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState("");

  const selectedOption = options.find((option) => option.value === field.value);

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchValue.toLowerCase())
  );

  const handleSelect = (value: string) => {
    field.onChange(value);
    setOpen(false);
    setSearchValue("");
  };

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    onSearchChange?.(value);
  };

  return (
    <FormItem className={cn("space-y-2", className)}>
      <FormLabel className="text-sm font-medium">
        {label}
        {required && <RequiredAsterisk />}
      </FormLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <FormControl>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className={cn(
                "w-full justify-between",
                error && "border-red-500 focus:ring-red-500/50",
                backgroundColor === "white" ? "bg-white" : "bg-gray-50",
                inputClassName
              )}
              disabled={disabled}
            >
              {selectedOption
                ? selectedOption.label
                : placeholder || "Select option..."}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
        </FormControl>
        <PopoverContent className="w-full p-0" align="start">
          <Command>
            <CommandInput
              placeholder={searchPlaceholder}
              value={searchValue}
              onValueChange={handleSearchChange}
            />
            <CommandList>
              <CommandEmpty>{emptyMessage}</CommandEmpty>
              <CommandGroup>
                {filteredOptions.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.value}
                    onSelect={() => handleSelect(option.value)}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        field.value === option.value
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                    />
                    {option.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      <FormMessage />
    </FormItem>
  );
}
