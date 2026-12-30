'use client';

import dynamic from "next/dynamic";
import { Skeleton } from "../ui/skeleton";

const DynamicMap = dynamic(() => import("./PropertyMap"), {
    ssr: false,
    loading: () => <Skeleton className="h-[50vh] w-full mt-4" />
});


export default DynamicMap;