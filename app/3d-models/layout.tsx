

import type { CategoryLayoutProps } from "../types";
import CategoriesNav from "../components/CategoriesNav";


export default function ModelsLayout({children}: CategoryLayoutProps){
   
   

    return (
        <div className="lg:flex lg:gap-[5rem] "> 
                   
            <CategoriesNav />
            
            <main>
                {children}
            </main>
        </div>
    )
}