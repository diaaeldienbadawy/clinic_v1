import React, { useEffect, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { navBarVm } from '../Components/Layout/NavBar'
import { navigator } from '../Components/Layout/Facilities'
import BlogCard from '../Components/BlogPage/BlogCard'
import { useLocation, useParams } from 'react-router-dom'
import { EditableVM, useVM } from '../MyLib/Structure/Utilities/ViewModelStructure'
import { EditablePageVM } from '../MyLib/Structure/ViewModels/Abstracts/EditablePageVM'
import { ArticaleClient } from '../Structure/Api/Clients/ArticaleClient'
import { Artical, ArticalElement } from '../Structure/Models/Articale'
import { ArticalsSuggestion } from '../Components/BlogPage/ArticalsSuggestion'
import { Scroling } from '../MyLib/Structure/Handlers/functions'
import { Helmet } from 'react-helmet-async'
import { GeneralMethods } from '../MyLib/Structure/Handlers/GeneralMethods'

export const ArticalPage = () => {
  navBarVm.pageSelection({})
  const {id} = useParams<{id:string}>()
  const control = useVM<ArticalPageVM>(new ArticalPageVM())
  const location = useLocation()

  useEffect(()=>{
    control.initiate(id)


  },[location.pathname])

  const represent = (element:ArticalElement)=>{
    switch (element.type){
      case 'subtitle' : return (<h4 className=' text-color-primary-I  py-5'>{element.content}</h4>)
      case 'paragraph' : return (<h5 className=' text-color-gray py-3'>{element.content}</h5>)
      case 'ul' : return (<ul className='fs-6 '><li>{element.content}</li></ul>)
      case 'img' : return (
                  <div className='rounded-2 overflow-hidden d-flex flex-column px-0 py-3 ratio ratio-16x9' style={{width:'100%' ,   maxHeight:'400px'}} >
                    <img src={(element.content as string)??'assets/images/empty.png'} style={{objectFit:'fill'}} width='100%' height='100%' alt="" />
                  </div>)
      case 'video':return(
                  <h1 className={`text-color-primary-II fw-bold py-lg-5 rounded-0 `}  >
                    <div className='d-flex ratio ratio-16x9' dangerouslySetInnerHTML={{ __html:element.content }} ></div>
                  </h1>
                  )
      default: return (null)
    }
  }

  return (
    <>
      <Helmet>
        <title>{control.data.title}</title>
        <meta name="description" content={control.data.prief} />
        <meta name="keywords" content={control.data.keywords?.replaceAll(/[^،-\s_]/g,',')} />
        <meta property="og:title" content={control.data.title} />
        <meta property="og:description" content={control.data.prief} />
        <meta property="og:image" content={control.data.img as string} />
        <meta property="og:type" content="article" />
      </Helmet>
    <div className='page'>
    {control.ShowWithMessege(<>
      <div className=''  style={{ background:'rgba(245,245,245,0.8)' }}>

          <Container>
            <Row className=' justify-content-center pb-5'>
              <Col className='p-0' md={10}>
                <h3 className=' text-color-primary-II py-5 rounded-0 text-center fw-bold'>{control.data?.title}</h3>
                <Row className='pb-5'>
                  <Col className='border-md-end border-md-start px-md-5 pb-5 px-0' md={12}>
                    <div className='pb-5 d-flex flex-column'>
                      <div className='ratio ratio-16x9 d-flex px-0 rounded-2 shadow' style={{width:'100%' , height:'100%' , maxHeight:'600px'}} >
                        <img className='' src={(control.data.img as string)??'assets/images/empty.png'} style={{objectFit:'fill'}} width='100%' height='100%' alt="" />
                      </div>
                    </div>

                    <h5 className=' text-color-gray'>
                      {control.data.prief}  
                    </h5>
                    <Col md={10} xl={8}>
                    {
                      control.data?.elements?.map((item,index)=>represent(item))
                    }
                    </Col>
                  </Col>
                </Row>
              </Col>
            </Row>
          </Container>
      </div>
      <ArticalsSuggestion artical={control.data}></ArticalsSuggestion>
      </>)}
    </div>
    </>
  )
}


export class ArticalPageVM extends EditablePageVM<Artical>{
  constructor(){
    super({title:'' , img:'' , prief:'', keywords:''} , ArticaleClient)
  }
  public async afterInitiate(): Promise<void> {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
  });
  }

    public async getData(){
        if(this.id){
            let response = await new this.clientType().find(this.id,{ onDrop:()=>{ GeneralMethods.removeParamsFromUrl() } , onfail:()=>{ GeneralMethods.removeParamsFromUrl() } })
            if(response){
                this.data = response
            }
        }
    }

  
}