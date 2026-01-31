import React, { FC } from 'react'
import { Col, Container,Row } from 'react-bootstrap'
import { ResumePageVM } from '../../Pages/About/ResumePage'

const Researchs:FC<{vm:ResumePageVM}> = ({vm})  => {
    if(vm.data.profile_researchs == undefined)return <></>
    if(vm.data.profile_researchs.length == 0) return<></>
    else 
  return (
    <Container className=''>
        <h3 className='text-center fw-bold'>الابحاث و المقالات العلمية</h3>
        <Row className=''>
            {
                vm.data.profile_researchs?.map((item,index)=>(
                <Col lg={6} className='p-5'>
                    <div>
                        <h4 className='text-color-primary-II fw-bold'>{item.title}</h4>
                        <h6 className=''>{item.date} - {item.inistitution}</h6>
                        <h5 className=''>{item.description}</h5>
                        <a className='' onClick={()=>{window.open(item.url)}}>رابط البحث</a>
                    </div>
                </Col>
                ))
            }

            {/* <Col lg={6} className='p-5'>
                <div>
                    <h4 className='text-color-primary-II fw-bold'>عنوان البحث</h4>
                    <h6 className=''>15 / 6 / 1996 - مجلة nature</h6>
                    <h5 className=''>موضوع البحث بشكل مختصر</h5>
                    <a className='' onClick={()=>{window.open('link')}}>رابط البحث</a>
                </div>
            </Col>
            <Col lg={6} className='p-5'>
                <div>
                    <h4 className='text-color-primary-II fw-bold'>عنوان البحث</h4>
                    <h6 className=''>15 / 6 / 1996 - مجلة nature</h6>
                    <h5 className=''>موضوع البحث بشكل مختصر</h5>
                    <a className='' onClick={()=>{window.open('link')}}>رابط البحث</a>
                </div>
            </Col>
            <Col lg={6} className='p-5'>
                <div>
                    <h4 className='text-color-primary-II fw-bold'>عنوان البحث</h4>
                    <h6 className=''>15 / 6 / 1996 - مجلة nature</h6>
                    <h5 className=''>موضوع البحث بشكل مختصر</h5>
                    <a className='' onClick={()=>{window.open('link')}}>رابط البحث</a>
                </div>
            </Col>
            <Col lg={6} className='p-5'>
                <div>
                    <h4 className='text-color-primary-II fw-bold'>عنوان البحث</h4>
                    <h6 className=''>15 / 6 / 1996 - مجلة nature</h6>
                    <h5 className=''>موضوع البحث بشكل مختصر</h5>
                    <a className='' onClick={()=>{window.open('link')}}>رابط البحث</a>
                </div>
            </Col>
            <Col lg={6} className='p-5'>
                <div>
                    <h4 className='text-color-primary-II fw-bold'>عنوان البحث</h4>
                    <h6 className=''>15 / 6 / 1996 - مجلة nature</h6>
                    <h5 className=''>موضوع البحث بشكل مختصر</h5>
                    <a className='' onClick={()=>{window.open('link')}}>رابط البحث</a>
                </div>
            </Col> */}
        </Row>
    </Container>
  )
}

export default Researchs
