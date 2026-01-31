import React, { useState } from 'react'
import { Prop } from '../../MyLib/Structure/ViewModels/Abstracts/Prop'

const ServicePrief = (props:{value:Prop<string>, deletable:boolean , onDelete?:(v:Prop<string>)=>void , subClass?:string}) => {
  const [edit, setEdit] = useState(false)
  return (
    <div>
        <h5 className={`text-color-gray py-1  text-end ${props.subClass}`}>
          {props.value.Value}
        </h5>
    </div>
  )
}

export default ServicePrief
