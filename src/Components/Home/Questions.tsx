import React, { useEffect } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import Question from '../FQA/Question'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { navigator } from '../Layout/Facilities'
import { ListVM } from '../../MyLib/Structure/ViewModels/Abstracts/ListVM'
import { fqa } from '../../Structure/Models/fqa'
import { FQAClient } from '../../Structure/Api/Clients/FQAClient'
import { useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure'
import { FQAPageVM } from '../../Pages/FQAPage'

export const Questions = () => {
    const control = useVM<FQAPageVM>(new FQAPageVM())
    useEffect(()=>{ control.getPage() },[])

  return (
    control.Data.data.length == 0?<></>:
    <Container>
        <Row className='py-5'>
            <Col md={12} className='d-flex justify-content-between pt-5'>
                <h4 className=' fw-bold'>اسئلة شائعة</h4>
                <h5 onClick={()=>navigator.FQA()}>المزيد <FontAwesomeIcon className='px-3' icon={faArrowLeft}/></h5>
            </Col>
        </Row>
        <Row>
            <Col md={12}>
                {
                    control.Data.data.map((item,index)=>(
                        index<5?(
                            <Question id={item.id} question={item.question} answer={item.answer} />
                        ):(null)
                    ))
                }
            </Col>
        </Row>
    </Container>
  )
}


