import React from 'react';
import ReactPaginate from 'react-paginate';
import { navigator } from '../Layout/Facilities';

const Paging = (props:{pagesCount:number,initial:number}) => {
    const handlePageClick = (event: { selected: number }) => {
        navigator.updateQueryParam('page' ,  (event.selected+1).toString())
      };
    
      return (
        <ReactPaginate
          breakLabel="..."
          nextLabel="next >"
          onPageChange={(a)=>handlePageClick(a)}
          pageRangeDisplayed={3}
          
          initialPage={props.initial}
          pageCount={props.pagesCount}
          previousLabel="< previous"
          renderOnZeroPageCount={null}
          className='pagination d-flex flex-wrap justify-content-center c-pointer'

          nextLinkClassName='py-1 px-3 border rounded-start-3 bg-hover-gray text-decoration-none text-color-primary-I'
          previousLinkClassName='py-1 px-3 border rounded-end-3 bg-hover-gray text-decoration-none text-color-primary-I'
          pageLinkClassName='py-1 px-3 border rounded-0 bg-hover-gray text-decoration-none text-color-primary-I'
          breakLinkClassName='py-1 px-3 border rounded-0 bg-hover-gray text-decoration-none text-color-primary-I'
          activeLinkClassName='py-1 px-3 border rounded-0 text-decoration-none text-color-primary-I bg-I text-white'

          nextClassName='py-2'
          previousClassName='py-2'
          pageClassName='py-2'
          breakClassName='py-2'


        />
      );
}

export default Paging
