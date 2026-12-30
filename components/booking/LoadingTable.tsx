import { Skeleton } from '../ui/skeleton';

function LoadingTable({ rows = 5 }: { rows?: number }) {
    return (
        <>
            {Array.from({ length: rows }, (_, i) => (
                <div className="mb-4" key={i}>
                    <Skeleton className="w-full h-8 rounded" />
                </div>
            ))}
        </>
    );
}

export default LoadingTable;