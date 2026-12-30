
'use client';

import { Input } from "../ui/input";
import { useSearchParams, useRouter } from "next/navigation";
import { useDebouncedCallback } from 'use-debounce';
import { useState, useEffect } from "react";

function NavSearch() {
    const searchParams = useSearchParams();
    const { replace } = useRouter();

    const searchResult = searchParams.get('search')?.toString() || '';

    console.log(searchResult, 'first search')

    const [search, setSearch] = useState(
        searchResult
    );

    const handleSearch = useDebouncedCallback((value: string) => {
        const params = new URLSearchParams(searchParams);
        if (value) {
            params.set('search', value)
        } else {
            params.delete('search')
        }

        console.log(params, 'after submitting')

        replace(`/?${params.toString()}`)

    }, 500);

    useEffect(() => {
        if (!searchResult) {
            setSearch('');
        }

        console.log('Search result cleared')
    }, [searchResult]);

    return (
        <Input
            type="text"
            placeholder="find a property..."
            className="max-w-xs dark:bg-muted"
            onChange={(e) => {
                setSearch(e.target.value);
                handleSearch(e.target.value)
            }}
            value={search}
        />
    )
}


export default NavSearch;
