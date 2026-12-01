"use client"
import { usePathname } from "next/navigation";
import Link from "next/link"
import { Category } from "../types"
import { getAllCategories } from "../lib/categories";
export default function CategoriesNav(){

    const categories = getAllCategories();
    const path = usePathname();

    return(
        <aside >
            <ul className="flex overflow-scroll no-scrollbar text-nowrap gap-[1.25rem] px-[1.25rem] lg:flex-col lg:overflow-visible lg:sticky lg:top-0 lg:h-screen lg:justify-center shrink-0">
                {categories.map((cat:Category) => (
                    <li key={cat.displayName}  className={`/3d-models/categories/${cat.slug}` === path ? "text-[#f7742e] " : "text-[#606060]"}>
                        <Link href={`/3d-models/categories/${cat.slug}`}>
                             <p  className="text-sm font-medium uppercase" >{cat.displayName}</p>
                        </Link>
                    </li>
                    
                ))}
                
            </ul>
            
        </aside>
    )
}

