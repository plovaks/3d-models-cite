
import { getModels } from "../lib/models"
import ModelsGrid from "../components/ModelsGrid";

export default async function ModelsPage(){

    const models = await getModels();


    return(
        <div>
            <h1 className="hidden lg:block lg:font-bold lg:text-3xl">3D Models</h1>
            <ModelsGrid models={models}/>
            <div className="fixed bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-10" />
        </div>
        
    )
}