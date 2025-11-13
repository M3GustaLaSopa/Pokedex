import { Car } from '../types';

export const CARS: Car[] = [
  { id: '911', nombre: '911 Carrera (992)', descripcion: 'Coupé clásico de motor trasero.', url: 'https://configurator.porsche.com/es-PY/mode/model/9921B2/', img: require('../assets/images/porsche/911.jpg') },
  { id: 'Panamera', nombre: 'Panamera', descripcion: 'Lujoso sedán de altas prestaciones deportivo.', url: 'https://configurator.porsche.com/es-PY/mode/model/YAADG1', img: require('../assets/images/porsche/panamera.jpg') },
  { id: 'taycan', nombre: 'Taycan', descripcion: 'Sedán eléctrico de alto rendimiento.', url: 'https://configurator.porsche.com/es-PY/mode/model/Y1AAI1/', img: require('../assets/images/porsche/taycan.jpg') },
  { id: 'macan', nombre: 'Macan', descripcion: 'SUV compacto con espíritu deportivo.', url: 'https://configurator.porsche.com/es-PY/mode/model/XABAA1/', img: require('../assets/images/porsche/macan.jpg') },
  { id: 'Cayenne', nombre: 'Cayenne', descripcion: 'SUV de alto rendimiento.', url: 'https://configurator.porsche.com/es-PY/mode/model/9YAAI1/', img: require('../assets/images/porsche/cayenne.jpg') },
];
