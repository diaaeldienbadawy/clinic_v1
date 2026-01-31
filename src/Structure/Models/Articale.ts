export type articalElementType = 'subtitle'|'paragraph'|'ul'|'img'|'video'

/*export interface Artical{
    id?: string
    title: string
    prief: string
    img: string,
    elements?:{
        type:articalElementType
        content:string
    }[]
}*/
export interface ArticalElement{
    id?:string
    artical_id?:string
    type:articalElementType
    content:string
}
export interface Artical{
    id?: string
    title: string
    prief: string
    img: string
    keywords:string
    slug?:string
    elements?:ArticalElement[]
}
