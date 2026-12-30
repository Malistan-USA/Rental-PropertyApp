import { fetchProperties } from '@/utils/actions';
import PropertiesList from './PropertiesList';
import EmptyList from './EmptyList';

type PropertiesContainerProps = {
    category?: string;
    search?: string;
};

async function PropertiesContainer({ category, search }: PropertiesContainerProps) {
    const properties = await fetchProperties({ category, search });

    if (properties.length === 0) {
        return (
            <EmptyList
                heading='No results.'
                message='Try changing or removing some of your filters.'
                btnText='clear filters'
            />
        );
    }

    return <PropertiesList properties={properties} />;
}

export default PropertiesContainer;