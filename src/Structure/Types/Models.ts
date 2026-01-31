

export type articalElementType = 'subtitle'|'paragraph'|'ul'|'img'

export interface ArticalCard{
    id:string,
    title:string,
    description:string,
    imgPath:string
}
export interface ArticalElement{
    id:string,
    artical_card_id:string,
    type:articalElementType,
    content:string
}
export interface Artical extends ArticalCard{
    elements:ArticalElement[]
}

