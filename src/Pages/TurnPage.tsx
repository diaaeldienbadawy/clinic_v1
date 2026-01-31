import React, { useEffect } from 'react'
import { InterActive, useVM } from '../MyLib/Structure/Utilities/ViewModelStructure'
import { booking } from '../Structure/Models/booking';
import { AxiosClientRepository } from '../MyLib/Structure/Handlers/AxiosClient';
import axios, { HttpStatusCode } from 'axios';
import { IResponse } from '../Structure/Types/Responses';
import { useLocation, useParams } from 'react-router-dom';
import { Col, Container, Row } from 'react-bootstrap';
import BookingTicket from '../Components/Utilities/BookingTicket';

export const TurnPage = () => {
    const control = useVM<TurnPageVM>(new TurnPageVM())
    const {id} = useParams()
    useEffect(()=>{
        control.getData(id??"")
    },[])
  return (
    <div className='page'>
      {
        control.Show(
            <Container>
                <Row className='p-3'>
                    <Col className='d-flex justify-content-center'>
                        <div className='d-flex rounded-circle overflow-hidden bg-white' style={{ width:'150px' , height:'150px' }}>
                            <div  className='m-auto d-flex'>
                                <div className='m-auto'>متبقى</div>
                                <div className='m-auto fs-1 px-2'>{control.count}</div>
                                <div className='m-auto'>مريض</div>
                            </div>
                        </div>    
                    </Col>
                </Row>
                <Row className=' justify-content-center'>
                    <Col md={4}>{control.booking?(<BookingTicket data={control.booking} />):null}</Col>
                </Row>
            </Container>
        )
      }
    </div>
  )
}



class TurnPageVM extends InterActive{    
    private _booking : booking|undefined;
    public get booking() : booking|undefined {
        return this._booking;
    }
    public set booking(v : booking|undefined) {
        this._booking = v;
        this.update()
    }

    private _count : number = 0;
    public get count() : number {
        return this._count;
    }
    public set count(v : number) {
        this._count = v;
    }
    
    public getData(id:string){
        if(id){
            this.loading(async()=>{
                const response = await axios.create({baseURL:'http://127.0.0.1:8000/api/v1/'}).get<IResponse<{booking:booking,count:number}>>('turn?booking='+id)
                if(response.status === HttpStatusCode.Ok){
                    if(response.data.status){
                        this._booking = response.data.data.booking
                        this._count = response.data.data.count
                    }
                }
                this.update()
            })
        }
    }
    
}


