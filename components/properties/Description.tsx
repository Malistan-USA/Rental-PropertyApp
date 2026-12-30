
'use client';

import { useState } from "react";
import { Button } from "../ui/button";
import Title from "./Title";

function Description({ description }: { description: string }) {

    const [showAll, setShowAll] = useState(false);

    const words = description.split(' ');
    const isLong = words.length > 100;
    const text = isLong && !showAll ? `${words.slice(0, 100).join(' ')}...` : description;

    return (
        <article className="mt-4">
            <Title text="Description" />
            <p className="text-muted-foreground font-light leading-loose">{text}</p>
            {isLong && (
                <Button variant='link' className="pl-0" onClick={() => setShowAll((prev) => !prev)}>
                    {showAll ? 'Show less' : 'Show more'}
                </Button>
            )}
        </article>
    )
}

export default Description;