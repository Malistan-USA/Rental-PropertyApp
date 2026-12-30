'use client';

import { useState } from 'react';
import { SubmitButton } from '../form/Buttons';
import FormContainer from '../form/FormContainer';
import RatingInput from '../form/RatingInput';
import TextAreaInput from '../form/TextAreaInput';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { createReviewAction } from '@/utils/actions';

function SubmitReview({ propertyId }: { propertyId: string }) {
    const [isFormVisible, setIsFormVisible] = useState(false);

    return (
        <div className='mt-8'>
            <Button onClick={() => setIsFormVisible((prev) => !prev)}>Leave a Review</Button>

            {isFormVisible && (
                <Card className='p-8 mt-8'>
                    <FormContainer action={createReviewAction}>
                        <input type='hidden' name='propertyId' value={propertyId} />
                        <RatingInput name='rating' />
                        <TextAreaInput
                            name='comment'
                            labelText='Your thoughts on this property'
                            placeholder='What did you like about it?'
                        />
                        <SubmitButton text='submit' className='mt-4' />
                    </FormContainer>
                </Card>
            )}
        </div>
    );
}

export default SubmitReview;