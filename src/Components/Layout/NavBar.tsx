import { useEffect, useState } from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { IMultiplePageTabModel, ISinglePageTabModel, NavBarVM } from '../../Structure/ViewModels/Utilities/NavBarVM'
import { useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure'
import { Globals } from '../../MyLib/Structure/Globals/GlobalObs'
import { Booking } from '../Home/Booking'
import logo from '../../assets/images/logo.png'


export const navBarVm:NavBarVM = new NavBarVM()

const NavBar = () => {
  const control = useVM<NavBarVM>(navBarVm)
  useEffect(()=>{
    control.CheckPath()
  },[])
  return (
        <Navbar className={`py-1 position-fixed glass-effect w-100 ${control.TempState?control.TempClasses:' bg-transparent'}`}  id='nav-bar' expand="md" style={{zIndex:50}} >
            <Container>
                <Navbar.Brand className='brand-name-text' onClick={()=>{control.brandClick();}}>
                  <div className='d-flex justify-content-center' style={{ height:'90px' }}>
                    <img src={logo} width='100%' height='100%' alt="" />
                  </div>
                </Navbar.Brand>
                <Navbar.Toggle  id='collapse-toggle' aria-controls="basic-navbar-nav" onClick={()=>control.Collapsed = !control.Collapsed} className=' d-md-none d-flex'>

                </Navbar.Toggle>
                <Navbar.Collapse   id="basic-navbar-nav" className=' justify-content-end'>
                  <Nav className='py-4 p-md-2 fw-bold fs-5'>
                    {
                      control.Pages.map(
                        (item, index)=>{ 
                          if((item as IMultiplePageTabModel).list){
                            const Item = item as IMultiplePageTabModel
                            const Id =Item.key+"dropdownMenuButton"+index 
                            return(
                              <div className="dropdown d-flex flex-column" key={index} id={Item.key}  >
                                <div 
                                    id={Id }
                                    data-bs-toggle="dropdown" 
                                    aria-haspopup="false" 
                                    onClick={()=> {control.CurrentOpenMenuId = control.CurrentOpenMenuId === Id? '':Id}}
                                    className={`${control.CurrentPage?(control.CurrentPage===Item.key?(control.selectedClass):(control.normalClass)):control.normalClass} p-2 my-auto dropdown-toggle ${control.CurrentOpenMenuId.length>0 ? (control.CurrentOpenMenuId === Id ?'expanded':null):(null)} c-pointer`} 
                                    >
                                  {Item.name}
                                </div>
                                <div className="dropdown-menu dropdown-body-I  px-2 " aria-labelledby={Id}>
                                  {
                                    Item.list.map((subItem,subInd)=>(
                                      <div 
                                         key={subInd} 
                                         id={subItem.key}
                                         className={`${control.CurrenSubPage?(control.CurrenSubPage  === subItem.key?control.selectedClass:control.normalClassSubTab):control.normalClassSubTab} c-pointer nav-bar-dropdown-tab text-end p-2 f-small`} 
                                         onClick={subItem.onClick}
                                         >
                                          {subItem.name}
                                        </div>
                                    ))
                                  }
                                </div>
                              </div>
                            )
                          }else{
                            const Item = item as ISinglePageTabModel
                            return(
                              <div 
                                key={index} 
                                id={Item.key} 
                                className={`${control.CurrentPage?(control.CurrentPage===Item.key?(control.selectedClass):(control.normalClass)):control.normalClass} p-2 px-3 my-auto c-pointer`} 
                                onClick={Item.onClick}>
                                 <div>{Item.name}</div> 
                              </div>
                            )
                          }
                        })
                    }
                    <div className='button-II button-color-I' onClick={()=>{ Globals.popup.open({ content:<Booking/>}) }}>
                            احجز الأن
                    </div>
                  </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
  )
}

export default NavBar
