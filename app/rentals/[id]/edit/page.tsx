import { redirect } from 'next/navigation';
import AmenitiesInput from '@/components/form/AmenitiesInput';
import { SubmitButton } from '@/components/form/Buttons';
import CounterInput from '@/components/form/CounterInput';
import FormContainer from '@/components/form/FormContainer';
import FormInput from '@/components/form/FormInput';
import ImageInputContainer from '@/components/form/ImageInputContainer';
import TextAreaInput from '@/components/form/TextAreaInput';
import CategoriesInput from '@/components/form/CategoriesInput';
import CountriesInput from '@/components/form/CountriesInput';
import PriceInput from '@/components/form/PriceInput';

import {
    fetchRentalDetails,
    updatePropertyAction,
    updatePropertyImageAction,
} from '@/utils/actions';



type EditeRentalPageProps = {
    params: Promise<{ id: string }>
};

async function EditRentalPage({ params }: EditeRentalPageProps) {

    const { id } = await params;
    const property = await fetchRentalDetails(id);

    if (!property) redirect('/rentals');

    return (
        <section>
            <h1 className='text-2xl font-semibold mb-8 capitalize'>Edit Property</h1>
            <div className='border p-8 rounded-md'>
                <ImageInputContainer
                    image={property.image}
                    name={property.name}
                    action={updatePropertyImageAction}
                    text='Update Image'
                >
                    <input type='hidden' name='id' value={property.id} />
                </ImageInputContainer>
                <FormContainer action={updatePropertyAction}>
                    <input type='hidden' name='id' value={property.id} />
                    <div className='grid md:grid-cols-2 gap-8 mb-4'>
                        <FormInput
                            name='name'
                            type='text'
                            placeholder='Cabin in Lative'
                            defaultValue={property.name}
                        />
                        <FormInput
                            name='tagline'
                            type='text'
                            placeholder='Dream getway awaits you here'
                            defaultValue={property.tagline}
                        />

                        <PriceInput defaultValue={property.price} />
                        <CategoriesInput defaultValue={property.category} />
                        <CountriesInput defaultValue={property.country} />

                    </div>
                    <TextAreaInput
                        name='description'
                        labelText='Description (10-1000 words)'
                        defaultValue={property.description}
                    />

                    <h3 className='text-lg mt-8 mb-4 font-medium'>Accommodation Details</h3>
                    <CounterInput detail='guests' defaultValue={property.guests} />
                    <CounterInput detail='bedrooms' defaultValue={property.bedrooms} />
                    <CounterInput detail='beds' defaultValue={property.beds} />
                    <CounterInput detail='baths' defaultValue={property.baths} />
                    <h3 className='text-lg mt-10 mb-6 font-medium'>Amenities</h3>
                    <AmenitiesInput defaultValue={JSON.parse(property.amenities)} />
                    <SubmitButton text='save changes' className='mt-12' />
                </FormContainer>
            </div>
        </section>
    )
}


export default EditRentalPage;