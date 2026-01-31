import React from 'react'
import { fqa } from '../../Structure/Models/fqa'


const Question = (props:fqa) => {
  return (
    <div className='py-4'>
      <h5 className='text-color-primary-II'>{props.question}</h5>
      <h6 className='text-color-gray'>{props.answer}</h6>
    </div>
  )
}

export default Question
