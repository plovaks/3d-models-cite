import type { ReactNode } from "react"

export type Model = {
  id: number
  name: string
  description: string
  likes: number
  image: string
  category: string
  dateAdded: string
}

export type Category = {
    displayName: string
    slug: string
}

export type CategoriesData = {
    categories: Category[]
}


export type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>

export type CategoryLayoutProps = Readonly<{
    children: React.ReactNode
}>

export type CategoryProps = {
    params: Promise<{ category: string }>
}

export type ModelDetailPageProps = {
    params: Promise<{
        id: string
    }>
}

export type ModelsPageProps = {
    searchParams: {
        q?: string
    }
}

export type GetModelsParams = {
    category?: string
}

export type ModelCardProps = {
    model: Model
}

export type ModelsGridProps = {
    title: string
    models: Model[]
}

export type PillProps = {
    children: ReactNode
    className?: string
}