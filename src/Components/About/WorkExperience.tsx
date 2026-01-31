import { faStethoscope } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { FC } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { ResumePageVM } from '../../Pages/About/ResumePage'
import Control from 'react-select/dist/declarations/src/components/Control'

const WorkExperience:FC<{vm:ResumePageVM}> = ({vm})  => {
    if(vm.data.profile_experiences == undefined)return <></>
    if(vm.data.profile_experiences.length == 0) return<></>
    else 
  return (
    <Container className='py-5 px-3'>
        <h3 className='text-center pb-5 fw-bold'>الخبرات العملية</h3>
        <Row className='py-5'>
            <ul className='d-flex flex-column justify-content-start ul-none-point'>
                {
                    vm.data.profile_experiences?.map((item,index)=>(
                    <li className='text-color-primary-II fs-1'>
                        <div className='d-flex flex-wrap fs-3'>
                            <FontAwesomeIcon className='my-auto px-3' icon={faStethoscope} />
                            <div>{item.place}</div>
                            <div className='px-5 text-color-primary-I fs-4'>{item.job_title}</div>
                        </div>
                    </li>
                    ))
                }

                {/* <li className='text-color-primary-II fs-1'>
                    <div className='d-flex flex-wrap fs-3'>
                        <FontAwesomeIcon className='my-auto px-3' icon={faStethoscope} />
                        <div>مستشفى الدمرداش </div>
                        <div className='px-5 text-color-primary-I fs-4'>رئيس قسم</div>
                    </div>
                </li>
                <li className='text-color-primary-II fs-1'>
                    <div className='d-flex flex-wrap fs-3'>
                        <FontAwesomeIcon className='my-auto px-3' icon={faStethoscope} />
                        <div>مستشفى الدمرداش </div>
                        <div className='px-5 text-color-primary-I fs-4'>رئيس قسم</div>
                    </div>
                </li>
                <li className='text-color-primary-II fs-1'>
                    <div className='d-flex flex-wrap fs-3'>
                        <FontAwesomeIcon className='my-auto px-3' icon={faStethoscope} />
                        <div>مستشفى الدمرداش </div>
                        <div className='px-5 text-color-primary-I fs-4'>رئيس قسم</div>
                    </div>
                </li> */}
            </ul>
        </Row>
        
        
        {/* <Row className='py-5'>
            <Row className='py-0 py-xl-5'>
            <Col className='px-5 py-5 py-xl-0 ' lg={6} >
                <div className='d-flex flex-column justify-content-center  py-4 bg-II'>
                    <h3 className='text-color-primary-II fw-bold text-center '>مستشفى الصدر</h3>
                    <h5 className='text-center px-5'>
                        مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر
                        مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر
                         مستشفى الصدر مستشفى الصدر

                    </h5>
                </div>
            </Col>
            <Col className='px-5 py-5 py-xl-0' lg={6} >
                <div className='d-flex flex-column justify-content-center  py-4 bg-II'>
                    <h3 className='text-color-primary-II fw-bold text-center'>مستشفى الصدر</h3>
                    <h5 className='text-center px-5'>
                        مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر
                        مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر
                         مستشفى الصدر مستشفى الصدر

                    </h5>
                </div>
            </Col>
            </Row>
            <Row className='py-0 py-xl-5'>
            <Col className='px-5 py-5 py-xl-0 ' lg={6} >
                <div className='d-flex flex-column justify-content-center  py-4 bg-II'>
                    <h3 className='text-color-primary-II fw-bold text-center '>مستشفى الصدر</h3>
                    <h5 className='text-center px-5'>
                        مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر
                        مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر
                         مستشفى الصدر مستشفى الصدر

                    </h5>
                </div>
            </Col>
            <Col className='px-5 py-5 py-xl-0' lg={6} >
                <div className='d-flex flex-column justify-content-center  py-4 bg-II'>
                    <h3 className='text-color-primary-II fw-bold text-center'>مستشفى الصدر</h3>
                    <h5 className='text-center px-5'>
                        مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر
                        مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر
                         مستشفى الصدر مستشفى الصدر

                    </h5>
                </div>
            </Col>
            </Row>
            <Row className='py-0 py-xl-5'>
            <Col className='px-5 py-5 py-xl-0 ' lg={6} >
                <div className='d-flex flex-column justify-content-center  py-4 bg-II'>
                    <h3 className='text-color-primary-II fw-bold text-center '>مستشفى الصدر</h3>
                    <h5 className='text-center px-5'>
                        مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر
                        مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر
                         مستشفى الصدر مستشفى الصدر

                    </h5>
                </div>
            </Col>
            <Col className='px-5 py-5 py-xl-0' lg={6} >
                <div className='d-flex flex-column justify-content-center  py-4 bg-II'>
                    <h3 className='text-color-primary-II fw-bold text-center'>مستشفى الصدر</h3>
                    <h5 className='text-center px-5'>
                        مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر
                        مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر مستشفى الصدر
                         مستشفى الصدر مستشفى الصدر

                    </h5>
                </div>
            </Col>
            </Row>
        </Row> */}
    </Container>
  )
}

export default WorkExperience
