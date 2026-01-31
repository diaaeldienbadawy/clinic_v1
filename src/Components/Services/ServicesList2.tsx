import { faSearch, faSmile, faTooth, faTeeth, faCrown, faSeedling, faProcedures, faBaby, faShieldAlt } from '@fortawesome/free-solid-svg-icons';import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'
import { Col, Container, Row } from 'react-bootstrap';
import { mainPath } from '../../Structure/Constants/MainRoutingPath';
import { service } from '../../Structure/Models/service';
import { navigator } from '../Layout/Facilities';

const ServicesList2 = (props:{data:service[]}) => {
  return (
        <Container>
            <Row className="justify-content-center py-5">
                {props.data.map((service, index) => (
                 <Col xl={4} lg={6} md={12} className='d-flex justify-content-center p-4'>
                  <div key={index}  className="service d-flex flex-column justify-content-start w-100 h-100 overflow-hidden rounded-3 c-pointer" onClick={()=>{if(service.id)navigator.Service(service.slug??'')}}>
                    <div className='w-100' style={{height:'220px'}}>
                        <img src={(service.service_img as string)??'assets/images/empty.png'} width='100%' height='100%' alt="" />
                    </div>
                    <div className='p-3'>
                        <h5 className='fw-bold'>{service.title}</h5>
                        <p>{service.prief}</p>
                    </div>
                  </div>
                  </Col>
                ))}
                
            </Row>
        </Container>
  )
}

export default ServicesList2
