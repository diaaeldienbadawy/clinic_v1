import React, { useState } from 'react'
import { Prop } from '../../MyLib/Structure/ViewModels/Abstracts/Prop'

const ServicePrice = (props:{value:Prop<string|undefined>, deletable:boolean , onDelete?:(v:Prop<string|undefined>)=>void , subClass?:string}) => {
  const [edit, setEdit] = useState(false)
  return (
    <div>
        <h1 className={`text-color-primary-II fw-bold py-1 rounded-0 text-end ${props.subClass}`}>
          {props.value.Value?(props.value.Value+' جنيه'):'مجانا'}
        </h1>
    </div>
  )
}

export default ServicePrice
