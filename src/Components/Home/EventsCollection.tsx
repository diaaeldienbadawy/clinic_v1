import React, { useEffect } from 'react'
import {  Col, Container, Row, Carousel } from 'react-bootstrap'
import { mainPath } from '../../MyLib/Structure/Constants/MainPath';
import { ListVM } from '../../MyLib/Structure/ViewModels/Abstracts/ListVM';
import { event } from '../../Structure/Models/event';
import { useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure';
import { EventClient } from '../../Structure/Api/Clients/EventClient';

const EventsCollection = () => {
    const responsive = {
        superLargeDesktop: {
          breakpoint: { max: 10000, min: 3000 },
          items: 1
        },
        desktop: {
          breakpoint: { max: 3000, min: 1024 },
          items: 1
        },
        miniTablet:{
            breakpoint: { max: 1024, min: 780 },
          items: 1
        },
        tablet: {
          breakpoint: { max: 780, min: 577 },
          items: 1
        }
      };

    const control = useVM<ListVM<event>>(new ListVM<event>(EventClient , true))
    useEffect(()=>{
      control.initiate()
    },[])
  return (


    control.Data.length == 0?<></>:

 <Container>
     <Row className='justify-content-center py-5'>
      {
        control.Show(
         <Col className='p-3'>
         <div className="ratio ratio-16x9 overflow-hidden  position-relative box-shadow-gray-I">
             <Carousel  className='h-100 w-100 ' interval={3000}>
                 {
                 control.Data.map((item,index)=>(
                     <Carousel.Item key={index} className='h-100 position-relative d-flex ratio ratio-16x9'>
                        <div className="overlay text-white">{item.content}</div>
                         <div className='h-100 d-flex ratio ratio-16x9'>
                            <div className='h-100 d-flex ratio ratio-16x9'>
                                <img className='ratio ratio-16x9' src={(item.event_img)??'assets/images/empty.png'} style={{objectFit:'fill'}} />
                            </div>
                         </div>
                     </Carousel.Item>
                 ))
                 }
             </Carousel>
             </div>
         </Col>
         )
        }
     </Row>
 </Container>
    
  )
}

export default EventsCollection


class EventsCollectionVM extends ListVM<event>{

}