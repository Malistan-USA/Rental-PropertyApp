'use client';

import { LuShare2 } from "react-icons/lu";
import {
    EmailIcon,
    EmailShareButton,
    LinkedinIcon,
    LinkedinShareButton,
    TwitterShareButton,
    XIcon
} from 'react-share';
import { Button } from '../ui/button';
import { Popover, PopoverContent, PopoverTrigger } from "@radix-ui/react-popover";

function ShareButton({ propertyId, name }: { propertyId: string; name: string }) {

    const shareLink = `${process.env.NEXT_PUBLIC_WEBSITE_URL}/properties/${propertyId}`;

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant='outline' size='icon' aria-label="share">
                    <LuShare2 />
                </Button>
            </PopoverTrigger>
            <PopoverContent side="top" align="end" sideOffset={10} className="flex gap-x-2 w-auto">
                <TwitterShareButton url={shareLink} title={name}>
                    <XIcon size={32} round />
                </TwitterShareButton>
                <LinkedinShareButton url={shareLink} title={name}>
                    <LinkedinIcon size={32} round />
                </LinkedinShareButton>
                <EmailShareButton url={shareLink} subject={name}>
                    <EmailIcon size={32} round />
                </EmailShareButton>
            </PopoverContent>
        </Popover>
    )
}

export default ShareButton;