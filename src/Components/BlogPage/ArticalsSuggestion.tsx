import React, { useEffect, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { useLocation } from 'react-router-dom'
import BlogCard from './BlogCard'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { navigator } from '../Layout/Facilities'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { InterActive } from '../../MyLib/Structure/Utilities/ViewModelStructure'
import { ListVM } from '../../MyLib/Structure/ViewModels/Abstracts/ListVM'
import { Artical } from '../../Structure/Models/Articale'
import { ArticaleClient } from '../../Structure/Api/Clients/ArticaleClient'

export const ArticalsSuggestion = (props:{artical?:Artical}) => {

    const [vm,setVm] = useState<{viewModel:SuggestionsVM}>({viewModel: new SuggestionsVM()})
    vm.viewModel.subscribeUpdate(setVm)
    const control = vm.viewModel

    const location = useLocation();
    useEffect(()=>{
      control.getData(props.artical)
    },[])

  return (
    <Container>
        <Row>
        <Col md={12} className='d-flex justify-content-between py-5 pb-2'>
                <h5 className=' '>مقالات اخرى</h5>
                <h5 className='c-pointer fw-normal' onClick={()=>{
                  
                  navigator.BlogPage()}}>المزيد <FontAwesomeIcon className='px-3' icon={faArrowLeft}/></h5>
            </Col>
        </Row>
        <Row className=' justify-content-center justify-content-xl-start'>
        {
            control.ShowWithMessege(
              control.Data.map((item,index)=>(

                  <BlogCard 
                    id={item.id as string}
                    title = {item.title}
                    description={item.prief as string}
                    imgPath={item.img}
                    maxHeight='200px'
                    noAnimation
                  />

              )))
            }
        </Row>
    </Container>
  )
}

export class SuggestionsVM extends ListVM<Artical>{
   constructor(){
    super(ArticaleClient , false , [])
   }

   public getData(artical?:Artical){
      this.loading(async()=>{
        const client = new this.clientType()
        client.addParameter('keywords',artical?.keywords??'')
        const response = await client.getCollection('1' , '3' , false)
        if(response){
          this.data=response
          this.update()
        }
      })
   }
}