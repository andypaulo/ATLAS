import { AtlasShell } from '@/components/layout/atlas-shell';
import { BrazilMap } from '@/features/atlas/brazil-map';

/**
 * Tela principal do ATLAS.
 * Renderiza o motor cartográfico brasileiro (27 UFs · IBGE) dentro do shell fluido.
 */
export default function AtlasHomeScreen() {
  return (
    <AtlasShell>
      <BrazilMap />
    </AtlasShell>
  );
}
