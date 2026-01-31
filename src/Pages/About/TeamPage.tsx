import React, { useEffect } from 'react'
import { navBarVm } from '../../Components/Layout/NavBar'
import { Col, Container, Row } from 'react-bootstrap'
import { mainPath } from '../../Structure/Constants/MainRoutingPath'
import { doctorName } from '../../Structure/Constants/DoctorInfo'
import { ListVM } from '../../MyLib/Structure/ViewModels/Abstracts/ListVM'
import { UserProfile } from '../../Structure/Models/User'
import { EmployeeClient } from '../../Structure/Api/Clients/EmployeeClient'
import { Role } from '../../Structure/Models/Role'
import { useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure'

export const TeamPage = () => {
  const control = useVM<TeamPageVM>(new TeamPageVM())
  useEffect(()=>{ control.initiate() },[])
  return (
    <div className='page'>
    <Container className='py-5'>
      {
        control.Show(
        control.rolesList.map((role,index)=>(
          <Row className='py-5'>
            {
              control.Data.filter(a=>a.role_id==role.id&&a.is_visible).map((item,ind)=>(
                <Col className='d-flex justify-content-center py-3'>
                  <div className='d-flex flex-column justify-content-center text-center'>
                    <div className=' overflow-hidden rounded-circle box-shadow-I' style={{width:'250px',height:'250px'}}>
                      <img src={(item.img as string)??'assets/images/profile.png'} width='100%' height='100%' alt="" />
                    </div>
                    <h1 className='text-color-primary-II fw-bold pt-md-3 pt-1'>{item.name}</h1>
                    <h3 className='fw-bold py-md-3 py-1'>{item.role?.role}</h3>
                    <h3 className='fw-bold py-md-3 py-1'>{item.specialization?.specialization}</h3>
                  </div>
                </Col>
              ))
            }
          </Row>
        )))
      }
      {/* <Row className='py-5'>
        <Col className='d-flex justify-content-center'>
          <div className='d-flex flex-column justify-content-center text-center'>
            <div className=' overflow-hidden rounded-circle box-shadow-I' style={{width:'300px',height:'300px'}}>
              <img src={`${mainPath}/assets/images/personal/cv.jpg`} width='100%' height='100%' alt="" />
            </div>
            <h1 className='text-color-primary-II fw-bold pt-3'>د/{doctorName}</h1>
            <h3 className='fw-bold py-3'>مدير العيادة</h3>
          </div>
        </Col>
      </Row>
      <Row className='py-5'>
        <Col className='d-flex justify-content-center'>
          <div className='d-flex flex-column justify-content-center text-center'>
            <div className=' overflow-hidden rounded-circle box-shadow-I' style={{width:'300px',height:'300px'}}>
              <img src={`${mainPath}/assets/images/personal/cv.jpg`} width='100%' height='100%' alt="" />
            </div>
            <h1 className='text-color-primary-II fw-bold pt-3'>د/طبيب مساعد</h1>
            <h3 className='fw-bold py-3'>طبيب</h3>
          </div>
        </Col>
        <Col className='d-flex justify-content-center'>
          <div className='d-flex flex-column justify-content-center text-center'>
            <div className=' overflow-hidden rounded-circle box-shadow-I' style={{width:'300px',height:'300px'}}>
              <img src={`${mainPath}/assets/images/personal/cv.jpg`} width='100%' height='100%' alt="" />
            </div>
            <h1 className='text-color-primary-II fw-bold pt-3'>د/طبيب مساعد</h1>
            <h3 className='fw-bold py-3'>طبيب</h3>
          </div>
        </Col>
        <Col className='d-flex justify-content-center'>
          <div className='d-flex flex-column justify-content-center text-center'>
            <div className=' overflow-hidden rounded-circle box-shadow-I' style={{width:'300px',height:'300px'}}>
              <img src={`${mainPath}/assets/images/personal/cv.jpg`} width='100%' height='100%' alt="" />
            </div>
            <h1 className='text-color-primary-II fw-bold pt-3'>د/طبيب مساعد</h1>
            <h3 className='fw-bold py-3'>طبيب</h3>
          </div>
        </Col>
      </Row>
      <Row className='py-5'>
        <Col className='d-flex justify-content-center'>
          <div className='d-flex flex-column justify-content-center text-center'>
            <div className=' overflow-hidden rounded-circle box-shadow-I' style={{width:'300px',height:'300px'}}>
              <img src={`${mainPath}/assets/images/personal/cv.jpg`} width='100%' height='100%' alt="" />
            </div>
            <h1 className='text-color-primary-II fw-bold pt-3'>أ/ تمريض</h1>
            <h3 className='fw-bold py-3'>تمريض</h3>
          </div>
        </Col>
        <Col className='d-flex justify-content-center'>
          <div className='d-flex flex-column justify-content-center text-center'>
            <div className=' overflow-hidden rounded-circle box-shadow-I' style={{width:'300px',height:'300px'}}>
              <img src={`${mainPath}/assets/images/personal/cv.jpg`} width='100%' height='100%' alt="" />
            </div>
            <h1 className='text-color-primary-II fw-bold pt-3'>أ/ تمريض</h1>
            <h3 className='fw-bold py-3'>تمريض</h3>
          </div>
        </Col>
        <Col className='d-flex justify-content-center'>
          <div className='d-flex flex-column justify-content-center text-center'>
            <div className=' overflow-hidden rounded-circle box-shadow-I' style={{width:'300px',height:'300px'}}>
              <img src={`${mainPath}/assets/images/personal/cv.jpg`} width='100%' height='100%' alt="" />
            </div>
            <h1 className='text-color-primary-II fw-bold pt-3'>أ/ تمريض</h1>
            <h3 className='fw-bold py-3'>تمريض</h3>
          </div>
        </Col>
      </Row>
      <Row className='py-5'>
        <Col className='d-flex justify-content-center'>
          <div className='d-flex flex-column justify-content-center text-center'>
            <div className=' overflow-hidden rounded-circle box-shadow-I' style={{width:'300px',height:'300px'}}>
              <img src={`${mainPath}/assets/images/personal/cv.jpg`} width='100%' height='100%' alt="" />
            </div>
            <h1 className='text-color-primary-II fw-bold pt-3'>أ/ استقبال</h1>
            <h3 className='fw-bold py-3'>استقبال</h3>
          </div>
        </Col>
        <Col className='d-flex justify-content-center'>
          <div className='d-flex flex-column justify-content-center text-center'>
            <div className=' overflow-hidden rounded-circle box-shadow-I' style={{width:'300px',height:'300px'}}>
              <img src={`${mainPath}/assets/images/personal/cv.jpg`} width='100%' height='100%' alt="" />
            </div>
            <h1 className='text-color-primary-II fw-bold pt-3'>أ/ استقبال</h1>
            <h3 className='fw-bold py-3'>استقبال</h3>
          </div>
        </Col>
        <Col className='d-flex justify-content-center'>
          <div className='d-flex flex-column justify-content-center text-center'>
            <div className=' overflow-hidden rounded-circle box-shadow-I' style={{width:'300px',height:'300px'}}>
              <img src={`${mainPath}/assets/images/personal/cv.jpg`} width='100%' height='100%' alt="" />
            </div>
            <h1 className='text-color-primary-II fw-bold pt-3'>أ/ استقبال</h1>
            <h3 className='fw-bold py-3'>استقبال</h3>
          </div>
        </Col>
      </Row> */}
    </Container>
    </div>
  )
}

export class TeamPageVM extends ListVM<UserProfile>{
  constructor(){
    super(EmployeeClient , true)

  }

  public async afterInitiate(): Promise<void> {
    await this.updateRoles()
  }

  private _rolesList : Role[] = [];
  public get rolesList() : Role[] {
    return this._rolesList;
  }
  public set rolesList(v : Role[]) {
    this._rolesList = v;
    this.update()
  }
 
  private updateRoles(){
    let list:Role[] = []
    this.data.filter(b=>b.is_visible).map(a=>{ 
      if(a.role_id){
        if(list.length>0){ 
          if(!list.some(e=>e.id==a.role_id)){
            list.push(a.role as Role) 
          }
        }else {
          if(a.role)list.push(a.role as Role) 
        }
      }
    })
    this.rolesList = [...list]
  }

}
