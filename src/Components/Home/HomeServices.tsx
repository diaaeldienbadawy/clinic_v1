import React, { useEffect } from 'react'
import { Col, Container, Row } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { navigator } from '../Layout/Facilities';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { mainPath } from '../../MyLib/Structure/Constants/MainPath';
import { useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure';
import { ServicesVM } from '../../Pages/Main/Services';

export const HomeServices = () => {
    const control = useVM<ServicesVM>(new ServicesVM())
    useEffect(()=>{control.getCollection()},[])
      
  return (
    control.Data.length == 0?<></>:
    <>
        <div className='py-5 position-relative text-center'
              //  style={{background:`url(${mainPath}/assets/images/services/header.jpg)`}}
               >
        
        <div className=' z-1 d-flex  flex-column'></div>
        <Container>
          <Row className='justify-content-center  p-2'>
            <Col className='d-flex justify-content-center py-3' md={12}>
              <h1 className='text-color-primary-I  fw-bold' style={{zIndex:5}}>{control.quotation.title}</h1>
            </Col>
            <Col className='d-flex justify-content-center' md={10} lg={8}>
              <h4 className='text-color-primary-I  mx-auto' style={{zIndex:5,lineHeight:'50px'}}>
                {control.quotation.content}
              </h4>
            </Col>
          </Row>
        </Container>
      </div>
      <Container>
            <Row className='py-3'>
                <Col md={12} className='d-flex justify-content-between pt-5'>
                    <h4 className=' fw-bold'>الخدمات</h4>
                    <h5 className=' d-flex' onClick={()=>navigator.Services()}>المزيد <FontAwesomeIcon className='px-3  my-auto' icon={faArrowLeft}/></h5>
                </Col>
            </Row>
            <Row className="justify-content-center py-2">
                {control.Data.map((service, index) => (
                 <Col xl={4} lg={6} md={12} className='d-flex justify-content-center p-4'>
                  <div key={index}  className="service d-flex flex-column justify-content-start w-100 h-100 overflow-hidden rounded-3 c-pointer" onClick={()=>{if(service.id)navigator.Service(service.id)}}>
                    <div className='w-100' style={{height:'220px'}}>
                        <img src={(service.service_img as string)??'assets/images/empty.png'} className=' border-0' width='100%' height='100%' alt="" />
                    </div>
                    <div className='p-3'>
                        <h5 className=' fw-bold'>{service.title}</h5>
                        <p>{service.prief}</p>
                    </div>
                  </div>
                  </Col>
                ))}
                
            </Row>
        </Container>
    </>

  )
}

