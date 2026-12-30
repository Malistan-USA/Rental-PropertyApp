

import { CardsSignInButton } from "../form/Buttons";
import FavoriteToggleForm from "./FavoriteToggleForm";
import { fetchFavoriteId } from "@/utils/actions";
import { currentUser } from "@clerk/nextjs/server";

async function FavoriteToggleButton({ propertyId }: { propertyId: string }) {

    const user = await currentUser();
    const userId = user?.id;

    if (!userId) return <CardsSignInButton />;
    const favoriteId = await fetchFavoriteId({ propertyId });

    return <FavoriteToggleForm favoriteId={favoriteId} propertyId={propertyId} />
}


export default FavoriteToggleButton;
