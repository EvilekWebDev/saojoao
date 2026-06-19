import { Mail, ShieldCheck } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();

  // Contato via env var (sem hardcode)
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '';
  const companyName =
    process.env.NEXT_PUBLIC_COMPANY_NAME ?? 'Receitas Juninas';

  return (
    <footer className="bg-terra-900 px-4 py-10 text-creme-100 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <p className="font-manuscrita text-3xl text-mostarda-400 sm:text-4xl">
            {companyName}
          </p>
          {contactEmail && (
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex items-center gap-2 text-sm text-creme-100/80 transition-colors hover:text-mostarda-400"
            >
              <Mail className="h-4 w-4" />
              {contactEmail}
            </a>
          )}
        </div>

        <div className="linha-chita mb-6 rounded-full opacity-70" />

        {/* Disclaimer legal */}
        <div className="space-y-3 text-center text-xs leading-relaxed text-creme-100/70 sm:text-sm">
          <p className="flex flex-wrap items-center justify-center gap-1.5">
            <ShieldCheck className="h-4 w-4 shrink-0 text-mostarda-400" />
            Este produto é vendido através da plataforma Cackto. O pagamento é
            processado de forma segura e o acesso é liberado automaticamente
            após a confirmação.
          </p>
          <p>
            Os resultados apresentados dependem do esforço e aplicação de cada
            pessoa. Este material tem caráter educativo e informativo — não
            garante resultados financeiros específicos.
          </p>
          <p>
            © {year} {companyName}. Todos os direitos reservados. Proibida a
            reprodução total ou parcial sem autorização.
          </p>
        </div>
      </div>
    </footer>
  );
}
