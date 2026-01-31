import React from 'react'
import { Col, Row } from 'react-bootstrap'
import { navigator } from '../Layout/Facilities'
import { Scroling } from '../../MyLib/Structure/Handlers/functions'


const BlogCard = (props:{id:string , title:string, description:string , slug?:string , imgPath:string,maxHeight?:string, noAnimation?:boolean,animationBehavior?:ScrollBehavior | undefined}) => {

  return (
    <Col className='py-3' xl={4} lg={6}>
      <div className={`${props.noAnimation?'m-1 my-5':'m-1'} d-flex flex-column p-0 border  pb-4 ${props.noAnimation?'':' translate-200 an-slide-in-I'} ${ (props.id as unknown as number) % 2 === 1 ? 'an-delay-0':'an-delay-1'}`} style={{ background:'rgb(247, 238, 216)' }}>
        <div className='ratio ratio-16x9 w-100'>
          <div className=' overflow-hidden c-pointer' style={{width:'100%' , height:'100%' }}  onClick={()=>{window.scrollTo({ top: 0 });navigator.Artical(props.slug??'');}}>
            <img src={(props.imgPath)??'assets/images/empty.png'} width='100%' height='100%' alt="" />
          </div>
        </div>
        <div className='d-flex flex-column'>
          <h5 className='p-2 text-color-primary-II c-pointer'  onClick={()=>{Scroling.scrollToTop(props.animationBehavior?props.animationBehavior:'smooth');navigator.Artical(props.slug??'');}}>{props.title}</h5>
          <h6 className='px-2 overflow-hidden' style={{maxHeight:'140px'}}>{props.description}</h6>
          <a className='fs-6 px-2 c-pointer text-decoration-none' onClick={()=>{Scroling.scrollToTop(props.animationBehavior?props.animationBehavior:'smooth'); navigator.Artical(props.slug??''); }}>المزيد...</a>
        </div>
      </div>
    </Col>
  )
}

export default BlogCard
