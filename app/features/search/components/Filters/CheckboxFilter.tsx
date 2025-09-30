'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface CheckboxOption {
  id: string;
  label: string;
}

interface CheckboxFilterProps {
  title: string;
  options: CheckboxOption[];
  values: Record<string, boolean>;
  onChange: (id: string, checked: boolean) => void;
}

export function CheckboxFilter({
  title,
  options,
  values,
  onChange,
}: CheckboxFilterProps) {
  return (
    <Card className="bg-background/60 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {options.map((option) => (
            <div key={option.id} className="flex items-center space-x-2">
              <Checkbox
                id={option.id}
                checked={values[option.id]}
                onCheckedChange={(checked) => 
                  onChange(option.id, checked as boolean)
                }
              />
              <Label htmlFor={option.id}>{option.label}</Label>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}