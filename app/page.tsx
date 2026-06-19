import { Hero } from '@/components/Hero';
import { Benefits } from '@/components/Benefits';
import { HowItWorks } from '@/components/HowItWorks';
import { SocialProof } from '@/components/SocialProof';
import { Offer } from '@/components/Offer';
import { FAQ } from '@/components/FAQ';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';

/**
 * Calcula a data alvo do countdown (24/06 do ano corrente
 * — ou do ano seguinte se já passou) às 23:59:59 horário local.
 */
function getTargetDateISO(): string {
  const now = new Date();
  const currentYear = now.getFullYear();
  // 24 de junho às 23:59:59 do ano corrente
  const currentYearTarget = new Date(currentYear, 5, 24, 23, 59, 59);
  // Se já passou, usa o ano seguinte
  if (now.getTime() > currentYearTarget.getTime()) {
    return new Date(currentYear + 1, 5, 24, 23, 59, 59).toISOString();
  }
  return currentYearTarget.toISOString();
}

export default function HomePage() {
  // URLs e dados vindos de env vars (com fallback seguro em dev)
  const checkoutUrl =
    process.env.NEXT_PUBLIC_CACKTO_URL ??
    'https://pay.cakto.com.br/pgc3esa_933328';
  const oldPrice = process.env.NEXT_PUBLIC_OLD_PRICE ?? 'R$ 97,00';
  const newPrice = process.env.NEXT_PUBLIC_NEW_PRICE ?? 'R$ 6,90';
  const targetDateISO = getTargetDateISO();

  return (
    <main className="relative">
      <Hero checkoutUrl={checkoutUrl} targetDateISO={targetDateISO} />
      <Benefits />
      <HowItWorks />
      <SocialProof />
      <Offer
        checkoutUrl={checkoutUrl}
        oldPrice={oldPrice}
        newPrice={newPrice}
      />
      <FAQ />
      <FinalCTA checkoutUrl={checkoutUrl} targetDateISO={targetDateISO} />
      <Footer />
    </main>
  );
}
