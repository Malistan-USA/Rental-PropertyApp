
import { findCountryByCode } from '@/utils/countries';

function CountryFlagAndName({ countryCode }: { countryCode: string }) {
    const country = findCountryByCode(countryCode);
    if (!country) return null;

    return (
        <span className='flex items-center gap-2 text-sm'>
            {country.flag} {country.name.substring(0, 20)}
        </span>
    );
}

export default CountryFlagAndName;