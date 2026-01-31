import React, { useEffect, useRef, useState } from 'react'
import { Prop } from '../../MyLib/Structure/ViewModels/Abstracts/Prop'

const ServiceDescription = (props:{value:Prop<string|undefined>, deletable:boolean , onDelete?:(v:Prop<string|undefined>)=>void , subClass?:string}) => {
  const [edit, setEdit] = useState(false)
  const [description, setDescription] = useState(props.value.Value)

  useEffect(()=>{ props.value.Value = description },[description])
  const divRef = useRef<HTMLDivElement>(null);

  const KeyPressHandling = (event: React.KeyboardEvent<HTMLElement>)=>{
    if(event.key === 'Backspace'){
      if(props.value.Value?.endsWith("</br>")){
        props.value.Value = props.value.Value.slice(0,-4)
      }
    }else if(event.key ==='Enter'){
      props.value.Value = props.value.Value +"</br>"
    }
  }

  const moveCursorToEnd = () => {
    const div = divRef.current;
    if (div) {
      const range = document.createRange();
      const selection = window.getSelection();

      // ضبط النطاق إلى نهاية النص
      range.selectNodeContents(div);
      range.collapse(false); // نهاية النص
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  };


  const parseContent = (htmlString: string): {type:'text'|'iframe' , content:string}[] => {
    const regex = /(<iframe[\s\S]*?<\/iframe>)/g;
    const parts = htmlString.split(regex);
  
    return parts
      .map((part) => part.trim())
      .filter((part) => part.length > 0)
      .map((part) => ({
        type: part.startsWith("<iframe") ? "iframe" : "text",
        content: part,
      }));
  };

  const contentBlocks = parseContent(props.value.Value??'');

  
  return (
    <>
      {
                  contentBlocks.map((item,index)=>(
                    item.type=='iframe'?(
                      <h5 className={`color-gray py-1  text-end d-flex ratio ratio-16x9 ${props.subClass}`} style={{ maxWidth:'500px' }}>
        
                      <div className=' d-flex ratio ratio-16x9' dangerouslySetInnerHTML={{ __html: item.content}}></div>
                    </h5>
                    ):(
                      <h5 className={`color-gray py-1  text-end  ${props.subClass}`}>
        
                      <div  dangerouslySetInnerHTML={{ __html:  item.content}}></div>
                    </h5>
                    )
                  ))
      }
    </>
  )
}
export default ServiceDescription
