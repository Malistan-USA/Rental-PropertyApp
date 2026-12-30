'use client';

import { useState } from 'react';
import { LuMinus, LuPlus } from 'react-icons/lu';
import { Card, CardHeader } from '../ui/card';
import { Button } from '../ui/button';

type CounterInputProps = {
    detail: string;
    defaultValue?: number;
};

function CounterInput({ detail, defaultValue }: CounterInputProps) {
    const [count, setCount] = useState(defaultValue ?? 0);

    const increaseCount = () => setCount((prev) => prev + 1);
    const decreaseCount = () => setCount((prev) => Math.max(prev - 1, 0));

    return (
        <Card className="mb-4">
            {/* the hidden input is what actually gets submitted with the form */}
            <input type="hidden" name={detail} value={count} />
            <CardHeader>
                <div className="flex items-center justify-between flex-wrap gap-y-5">
                    <div className="flex flex-col">
                        <h2 className="font-medium capitalize">{detail}</h2>
                        <p className="text-muted-foreground text-sm">
                            Specify the number of {detail}
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            aria-label={`decrease ${detail}`}
                            onClick={decreaseCount}
                        >
                            <LuMinus className="w-5 h-5 text-primary" />
                        </Button>
                        <span className="text-xl font-bold w-5 text-center">{count}</span>
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            aria-label={`increase ${detail}`}
                            onClick={increaseCount}
                        >
                            <LuPlus className="w-5 h-5 text-primary" />
                        </Button>
                    </div>
                </div>
            </CardHeader>
        </Card>
    );
}

export default CounterInput;