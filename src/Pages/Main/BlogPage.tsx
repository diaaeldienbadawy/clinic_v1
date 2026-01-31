import React, { useEffect, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { mainPath } from '../../Structure/Constants/MainRoutingPath'
import { navigator, QueryPrams } from '../../Components/Layout/Facilities'
import BlogCard from '../../Components/BlogPage/BlogCard'
import ReactPaginate from 'react-paginate'
import Paging from '../../Components/Utilities/Paging'
import { BlogPageVM } from '../../Structure/ViewModels/Blog/BlogPageVM'
import { useLocation } from 'react-router-dom'
import Pagination from '../../MyLib/Components/Pagination'

const BlogPage = () => {
  const [vm,setVm] = useState<{viewModel:BlogPageVM}>({viewModel: new BlogPageVM()})
  vm.viewModel.subscribeUpdate(setVm)
  const control = vm.viewModel



  return (
    <div className='page'>
    <Container className='py-5 h-100 d-flex flex-column justify-content-between'>
        <Row className='py-5 justify-content-center h-100'>
            <h1 className='fw-bold text-center pb-5'>مقالات و نصائح طبية</h1>
            <Row>
            {
              control.ShowWithMessege(
              control.Data?.data.map((item,index)=>(
                <BlogCard 
                  key={index}
                  id={item.id as string}
                  title = {item.title}
                  description={item.prief}
                  slug={item.slug}
                  imgPath={(item.img as string)??'assets/images/empty.png'}
                ></BlogCard>
              )))
            }
            </Row>
        </Row>
        <Row className=' justify-content-center'>
          <Pagination pagesCount={control.Data?.pagination.total_pages||0} initial={0} onPageChange={(page)=>{ control.getData(Number(page)) }  }/>
        </Row>
    </Container>
    </div>
  )
}

export default BlogPage
