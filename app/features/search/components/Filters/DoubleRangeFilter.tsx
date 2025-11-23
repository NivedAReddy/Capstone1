'use client';

import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface DoubleRangeFilterProps {
    title: string;
    value: [number, number];
    min: number;
    max: number;
    step?: number;
    onChange: (value: [number, number]) => void;
    formatValue?: (value: number) => string;
}

export function DoubleRangeFilter({
    title,
    value,
    min,
    max,
    step = 1,
    onChange,
    formatValue = (val) => val.toString()
}: DoubleRangeFilterProps) {
    return (
        <Card className="bg-background/60 backdrop-blur-sm">
            <CardHeader className="pb-4">
                <CardTitle className="text-lg font-medium">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <Slider
                        defaultValue={value}
                        max={max}
                        min={min}
                        step={step}
                        onValueChange={(vals) => onChange(vals as [number, number])}
                        className="w-full"
                    />
                    <div className="flex justify-between text-sm">
                        <div>{formatValue(value[0])}</div> {/* formatValue is the function to format the displayed values */}
                        <div>{formatValue(value[1])}</div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}