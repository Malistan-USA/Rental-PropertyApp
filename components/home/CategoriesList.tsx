import Link from 'next/link';
import { categories } from '@/utils/categories';
import { ScrollArea, ScrollBar } from '../ui/scroll-area';

type CategoriesListProps = {
    category?: string;
    search?: string;
};

function CategoriesList({ category, search }: CategoriesListProps) {
    const searchTerm = search ? `&search=${encodeURIComponent(search)}` : '';

    return (
        <ScrollArea className='py-6'>
            <div className='flex gap-x-4'>
                {categories.map((item) => (
                    <Link
                        key={item.label}
                        href={`/?category=${item.label}${searchTerm}`}
                        className={`p-3 flex flex-col items-center w-[100px] duration-300 hover:text-primary ${item.label === category ? 'text-primary' : 'text-muted-foreground'
                            }`}
                    >
                        <item.icon className='w-8 h-8' />
                        <p className='capitalize text-sm mt-1'>{item.label}</p>
                    </Link>
                ))}
            </div>
            <ScrollBar orientation='horizontal' />
        </ScrollArea>
    );
}

export default CategoriesList;