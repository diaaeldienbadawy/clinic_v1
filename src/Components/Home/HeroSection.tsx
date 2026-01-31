import React, { ReactElement, useEffect, useRef, useState } from 'react'

import { Col, Container, Row } from 'react-bootstrap'
import { mainPath } from '../../MyLib/Structure/Constants/MainPath'
import { ListVM } from '../../MyLib/Structure/ViewModels/Abstracts/ListVM'
import { heroSection } from '../../Structure/Models/heroSection'
import { heroSectionClient } from '../../Structure/Api/Clients/HeroSectionClient'
import { useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure'
import { Booking } from './Booking'

export const HeroSection = () => {

  const control = useVM<HeroSectionVM>(new HeroSectionVM())


  const [mainElement,setMainElement] = useState<string>('')
  const [index , setIndex]  = useState<number>(0)


  useEffect(()=>{
    control.initiate()
    if(control.Data.length==0){
        setMainElement('')
    }
  },[])
  useEffect(()=>{
    control.Data.length>0?(setMainElement(control.Data[0].id as string)):setMainElement('')

  },[control.Data])

  const [start, setStart] = useState(false)

  useEffect(()=>{
    if(start){
      if(control.Data.length>0){
        if(mainElement){
          setTimeout(() => {
            if(index===control.Data.length-1)setIndex(0);
            else setIndex(index+1)
            setMainElement(('hero'+control.Data[index].id as string))

          }, 15000);
        }else {
          if(index===control.Data.length-1)setIndex(0);
          else setIndex(index+1)
          setMainElement(('hero'+control.Data[index].id as string))
        }

      }
    }else setStart(true)

  },[index,control.Data])

  function parseRGBA(color: string): { r: number; g: number; b: number}  {
    const rgbaRegex = /^rgba?\(\s*(\d+),\s*(\d+),\s*(\d+),?\s*([\d.]+)?\s*\)$/;
    const match = color.match(rgbaRegex);

    if (!match) {
      console.error('Invalid RGBA color format');
      return { r : 0, g:0 , b:0 } 
    }
  
    const r = parseInt(match[1], 10);
    const g = parseInt(match[2], 10);
    const b = parseInt(match[3], 10);
  
    return { r, g, b};
  }

  return(
    <div className='position-relative d-flex flex-column justify-content-center w-100 ' style={{minHeight:'100vh',paddingTop:'100px'}}>
      {
        control.Show(<>
          {control.Data.map((item,ind)=>{
          const color = parseRGBA(item.color)
          return(
          <div 
            id={`hero${item.id}`} 
            className={`hero position-absolute d-flex flex-column justify-content-md-end h-100 justify-content-center ${mainElement!=='' && mainElement!=='undefined'?(mainElement===`hero${item.id}`?'an-fade-in-I z-3':'an-fade-out-I z-0'):' z-0 opacity-0'}`} 
            style={{ opacity:'0' }}
          >
          <img className='position-absolute w-100 h-100' src={(item.hero_img as string)??'assets/images/empty.png'}/>
            <div className='d-flex flex-column justify-content-center' style={{ 
              position:'absolute',
              width:'100%',
              height:'100%',
              top:'0px',
              right:'0px',
              //background:`linear-gradient(180deg, white 10% ,rgba(${color.r}, ${color.g} , ${color.b} , 0.394) 100%) rgb(13, 146, 244)`
            }}>
              
              
            </div>
          </div>
          )})          
        } 
        <div className=' w-100 h-100 z-3 d-flex flex-column justify-content-center'>
        <Booking></Booking>
        </div>
          </>)
      }
    </div>

  )
  // return (
  //   <div className=' position-relative w-100 h-100'>

  //     <div id='hero1' className={`hero d-flex flex-column justify-content-end ${mainElement==='hero1'?'an-fade-in-I z-3':'an-fade-out-I z-0'}`} style={{backgroundImage:`url(${mainPath}/assets/images/hero/hero1.jpg)`}}>
  //       <Container className='h-50'>
  //         <Row>
  //           <Col className='hero-content d-flex flex-column h-50 justify-content-end text-center'>
  //             <h4 className='hero-text-I fw-bold'>نقم افضل الخدمات الطبية</h4>
  //             <div className='d-flex justify-content-center z-2 py-5'>            
  //               <div className='button-I button-color-II'>
  //                 خدماتنا
  //               </div>
  //             </div>
  //           </Col>
  //         </Row>
  //       </Container>
  //       <div className=' hero-bg-img hero-bg-img-1'></div>
  //     </div>
  //     <div id='hero2' className={`hero hero-bg-img hero-bg-img-2  ${mainElement==='hero2'?'an-fade-in-I z-3':'an-fade-out-I z-0'}`}  style={{backgroundImage:`url(${mainPath}/assets/images/hero/hero2.jpg)`}}>
  //     sdsds
  //     </div>
  //     <div id='hero3' className={`hero hero-bg-img hero-bg-img-3  ${mainElement==='hero3'?'an-fade-in-I z-3':'an-fade-out-I z-0'}`}  style={{backgroundImage:`url(${mainPath}/assets/images/hero/hero3.jpg)`}}>
  //     sdsds
  //     </div>
  //   </div>
  // )
}



export class HeroSectionVM extends ListVM<heroSection>{
  constructor(){
    super(heroSectionClient,false)
  }
}