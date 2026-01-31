import { faSearch, faSmile, faTooth, faTeeth, faCrown, faSeedling, faProcedures, faBaby, faShieldAlt } from '@fortawesome/free-solid-svg-icons';import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'
import { Col, Container, Row } from 'react-bootstrap';

const ServicesList = () => {
    const services = [
        { title: "الفحص الدوري للأسنان", description: "فحص شامل للأسنان واللثة للكشف عن أي مشاكل صحية مبكرة.", icon: faSearch },
        { title: "تنظيف الأسنان", description: "إزالة الجير والبلاك للحفاظ على صحة الفم والأسنان.", icon: faTooth },
        { title: "تبييض الأسنان", description: "إجراء تبييض احترافي لاستعادة بياض الأسنان الطبيعي.", icon: faSmile },
        { title: "حشوات الأسنان", description: "حشو الأسنان لعلاج التجاويف والوقاية من التسوس.", icon: faProcedures },
        { title: "علاج جذور الأسنان", description: "علاج الالتهابات والألم في جذور الأسنان للحفاظ على السن.", icon: faTooth },
        { title: "تقويم الأسنان", description: "تقويم الأسنان لتحسين محاذاة الأسنان والفكين.", icon: faTeeth },
        { title: "تركيبات الأسنان (تيجان وجسور)", description: "استعادة وظيفة وجمال الأسنان باستخدام التيجان والجسور.", icon: faCrown },
        { title: "خلع الأسنان", description: "خلع الأسنان التالفة أو المتضررة بشكل لا يمكن إصلاحه.", icon: faTooth },
        { title: "زراعة الأسنان", description: "استبدال الأسنان المفقودة بزراعة أسنان دائمة.", icon: faSeedling },
        { title: "علاج أمراض اللثة", description: "علاج التهاب اللثة وأمراضها للحفاظ على صحة الفم.", icon: faProcedures },
        { title: "علاج أسنان الأطفال", description: "خدمات طب أسنان الأطفال لضمان صحة الفم من الصغر.", icon: faBaby },
        { title: "وقاية الأسنان", description: "تقديم نصائح وعلاجات وقائية لحماية الأسنان من التسوس والأمراض.", icon: faShieldAlt }
      ];
      
  return (
        <Container>
            <Row className="justify-content-center p-5">
                {services.map((service, index) => (
                 <Col xl={3} lg={4} md={6} className='d-flex justify-content-center p-3'>
                  <div key={index}  className="service-card d-flex flex-column justify-content-center">
                    <div className="icon">
                        <FontAwesomeIcon icon={service.icon} size="2x" />
                    </div>
                    <h2>{service.title}</h2>
                    <p>{service.description}</p>
                  </div>
                  </Col>
                ))}
                
            </Row>
        </Container>
  )
}

export default ServicesList
