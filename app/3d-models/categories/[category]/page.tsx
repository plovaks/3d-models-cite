import { getCategoryBySlug } from "@/app/lib/categories"
import { CategoryProps } from '../../../types/index';
import ModelsGrid from "@/app/components/ModelsGrid";
import { getModels } from "@/app/lib/models";

export default async function CategoryPage({params} : CategoryProps){

    const {category} = await params;
    let cat = getCategoryBySlug(category);

    const models = await getModels({category});


    return (
        <div>
            <h1 className="hidden lg:block lg:font-bold lg:text-3xl">{cat.displayName}</h1>
            <ModelsGrid models={models} />
        </div>
    )
}
