import type { ImageSourcePropType } from 'react-native';

/**
 * Mapa estático das 27 bandeiras oficiais das UFs do Brasil (chave = código IBGE).
 * Assets PNG 330px locais: zero latência, funcionamento offline e compatível com Web/iOS/Android.
 * Uso exclusivo do estado SELECTED (nunca exibido como preenchimento permanente em DEFAULT).
 */
export const BRAZIL_STATE_FLAGS: Record<string, ImageSourcePropType> = {
  '11': require('@/assets/flags/states/ro.png'),
  '12': require('@/assets/flags/states/ac.png'),
  '13': require('@/assets/flags/states/am.png'),
  '14': require('@/assets/flags/states/rr.png'),
  '15': require('@/assets/flags/states/pa.png'),
  '16': require('@/assets/flags/states/ap.png'),
  '17': require('@/assets/flags/states/to.png'),
  '21': require('@/assets/flags/states/ma.png'),
  '22': require('@/assets/flags/states/pi.png'),
  '23': require('@/assets/flags/states/ce.png'),
  '24': require('@/assets/flags/states/rn.png'),
  '25': require('@/assets/flags/states/pb.png'),
  '26': require('@/assets/flags/states/pe.png'),
  '27': require('@/assets/flags/states/al.png'),
  '28': require('@/assets/flags/states/se.png'),
  '29': require('@/assets/flags/states/ba.png'),
  '31': require('@/assets/flags/states/mg.png'),
  '32': require('@/assets/flags/states/es.png'),
  '33': require('@/assets/flags/states/rj.png'),
  '35': require('@/assets/flags/states/sp.png'),
  '41': require('@/assets/flags/states/pr.png'),
  '42': require('@/assets/flags/states/sc.png'),
  '43': require('@/assets/flags/states/rs.png'),
  '50': require('@/assets/flags/states/ms.png'),
  '51': require('@/assets/flags/states/mt.png'),
  '52': require('@/assets/flags/states/go.png'),
  '53': require('@/assets/flags/states/df.png'),
};
