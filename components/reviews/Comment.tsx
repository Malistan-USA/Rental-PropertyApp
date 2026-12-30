'use client';

import { useState } from 'react';
import { Button } from '../ui/button';

function Comment({ comment }: { comment: string }) {
    const [isExpanded, setIsExpanded] = useState(false);

    const isLong = comment.length > 130;
    const text = isLong && !isExpanded ? `${comment.slice(0, 130)}...` : comment;

    return (
        <div>
            <p className='text-sm'>{text}</p>
            {isLong && (
                <Button
                    variant='link'
                    className='pl-0 text-muted-foreground'
                    onClick={() => setIsExpanded((prev) => !prev)}
                >
                    {isExpanded ? 'Show less' : 'Show more'}
                </Button>
            )}
        </div>
    );
}

export default Comment;