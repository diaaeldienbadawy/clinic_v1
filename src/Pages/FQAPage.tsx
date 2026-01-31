import React, { useEffect, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import Question from '../Components/FQA/Question'
import Paging from '../Components/Utilities/Paging'
import { FQAVM } from '../Structure/ViewModels/FQA/FQAVM'
import { navigator, QueryPrams } from '../Components/Layout/Facilities'
import { useLocation, useParams } from 'react-router-dom'
import { PaginatedListVM } from '../MyLib/Structure/ViewModels/Abstracts/ListVM'
import { fqa } from '../Structure/Models/fqa'
import { FQAClient } from '../Structure/Api/Clients/FQAClient'
import { useVM } from '../MyLib/Structure/Utilities/ViewModelStructure'
import Pagination from '../MyLib/Components/Pagination'

const FQAPage = () => {
    const control = useVM<FQAPageVM>(new FQAPageVM())
    useEffect(()=>control.getPage(),[])
  return (
    <div className='page'>
        
        <Container>
            {control.ShowWithMessege(<>
            <Row className='py-5'>
                <Col>
                    <h1 className='fw-bold text-center'>الاسئلة الشائعة</h1>
                </Col>
            </Row>
            <Row className='p-5'>
                
            <Col md={8}>
                {
                    control.Data.data?.map((item,index)=>(
                        <Question id={item.id} question={item.question} answer={item.answer} />
                    ))
                }
            </Col>
            
        </Row>
        </>)}
        <Pagination pagesCount={control.Data?.pagination.total_pages||0} initial={0} onPageChange={(page)=>{ control.getPage(Number(page)) }  }/>
        </Container>

    </div>
  )
}

export default FQAPage

export class FQAPageVM extends PaginatedListVM<fqa>{
    constructor(){
        super(FQAClient , false)
    }
}