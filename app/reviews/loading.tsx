
import { Skeleton } from "@/components/ui/skeleton";

function Loading() {

    return (
        <section className="grid md:grid-cols-2 gap-8 mt-4">
            <Skeleton className="h-40 rounded-xl" />
            <Skeleton className="h-40 rounded-xl" />
        </section>
    )
}


export default Loading;