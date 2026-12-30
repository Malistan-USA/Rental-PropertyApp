'use client';

import { ReloadIcon } from '@radix-ui/react-icons';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { SignInButton } from '@clerk/nextjs';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { LuSquarePen, LuTrash2 } from 'react-icons/lu';

type btnSize = 'default' | 'lg' | 'sm';

type SubmitButtonProps = {
    className?: string;
    text?: string;
    size?: btnSize;
};

export function SubmitButton({
    className = '',
    text = 'submit',
    size = 'lg',
}: SubmitButtonProps) {
    const { pending } = useFormStatus();

    return (
        <Button
            type='submit'
            disabled={pending}
            className={`capitalize ${className}`}
            size={size}
        >
            {pending ? (
                <>
                    <ReloadIcon className='mr-2 h-4 w-4 animate-spin' />
                    Please wait...
                </>
            ) : (
                text
            )}
        </Button>
    );
}

export function CardsSignInButton() {
    return (
        <SignInButton mode='modal'>
            <Button type='button' size='icon' variant='outline' aria-label='sign in to save'>
                <FaRegHeart />
            </Button>
        </SignInButton>
    )
}


export function CardSubmitButton({ isFavorite }: { isFavorite: boolean }) {

    const { pending } = useFormStatus();

    return (
        <Button
            type='submit'
            size='icon'
            variant='outline'
            disabled={pending}
            aria-label={isFavorite ? 'remove from favorites' : 'add to favorites'}
        >
            {pending ? (
                <ReloadIcon className='animate-spin' />
            ) : isFavorite ? (
                <FaHeart />
            ) : (
                <FaRegHeart />
            )}
        </Button>
    )
}


export function IconButton({ actionType }: { actionType: 'edit' | 'delete' }) {

    const { pending } = useFormStatus();
    const icon = actionType === 'edit' ? <LuSquarePen /> : <LuTrash2 />

    return (
        <Button type='submit' size='icon' variant='link' disabled={pending} aria-label={actionType}>
            {pending ? <ReloadIcon className='animate-spin' /> : icon}
        </Button>
    )
}