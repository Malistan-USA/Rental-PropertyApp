
import CategoriesList from "@/components/home/CategoriesList";
import PropertiesContainer from "@/components/home/PropertiesContainer";
import { Suspense } from "react";
import LoadingCards from "@/components/card/LoadingCards";


type HomePageProps = {
  searchParams: Promise<{ category?: string; search?: string }>
}


async function HomePage({ searchParams }: HomePageProps) {

  const { category, search } = await searchParams;

  return (

    <section>
      <CategoriesList category={category} search={search} />
      <Suspense key={`${category}-${search}`} fallback={<LoadingCards />}>
        <PropertiesContainer category={category} search={search} />
      </Suspense>
    </section>
  )
}

export default HomePage;
