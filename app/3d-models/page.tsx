
import { getModels } from "../lib/models"
import ModelsGrid from "../components/ModelsGrid";
import type { ModelsPageProps } from "../types";

export default async function ModelsPage({searchParams}:ModelsPageProps){

    const {q} = await searchParams;
    const queryLower =  q ? q.toLowerCase() : q;


    const models = await getModels();
    const filteredModels = queryLower 
    ? models.filter(model => model.name.toLowerCase().includes(queryLower) || model.description.toLowerCase().includes(queryLower))
    : models;


    return(
        <div>
            <header className="lg:flex lg:items-center lg:justify-between">
                <h1 className="hidden lg:block lg:font-bold lg:text-3xl">3D Models</h1>
                <form>
                    <label htmlFor="search">
                        <input  
                            defaultValue={q}
                            type="text" 
                            id ="search" 
                            name="q" 
                            placeholder="Search for a model" 
                            className="py-[0.75rem] px-[1.25rem] border border-black rounded-2xl w-fit m-[1rem]"/>
                    </label>
                </form>
            </header>
            

            <ModelsGrid models={filteredModels}/>
            <div className="fixed bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-10" />
        </div>
        
    )
}