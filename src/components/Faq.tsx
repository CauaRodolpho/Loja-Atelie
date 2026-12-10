import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCatalog } from '../hooks/useCatalog';
import { WhatsAppContact } from './WhatsAppContact';

export function Faq({ page = false }: { page?: boolean }) {
  const { settings } = useCatalog();
  const questions = [
    ['Como faço minha encomenda?', 'Escolha seus mimos, informe as opções disponíveis e revise a sacola. Ao registrar, você recebe um número de pedido e segue para o WhatsApp para enviar a mensagem e combinar os detalhes com a Ana.'],
    ['Quando a produção começa?', `Após combinar os detalhes, enviar as fotos necessárias e confirmar o sinal de ${settings?.depositPercent ?? 10}% do valor total combinado. O sinal é descontado do valor final. O site não processa pagamentos.`],
    ['Qual é o prazo de produção?', 'A Ana informa o prazo antes da confirmação, conforme a peça, a quantidade e a disponibilidade. Conte a data desejada na conversa; produção e transporte têm prazos diferentes.'],
    ['Como envio fotos e referências?', 'Envie pelo WhatsApp junto com o número da encomenda. A Ana orienta sobre as imagens necessárias e confirma os detalhes da personalização antes de produzir.'],
    ['Posso adicionar itens ou mudar minha encomenda?', 'Fale com a Ana informando o número do pedido. Ela verifica a etapa da produção e confirma com você qualquer mudança no valor ou no prazo antes de alterar o combinado.'],
    ['Como funcionam o pagamento e a entrega?', 'As formas de pagamento, o vencimento do restante e as opções de entrega ou retirada são combinados com a Ana antes da confirmação. O frete, quando houver, é informado separadamente.'],
    ['Como peço cancelamento ou ajuda com um produto?', 'Entre em contato com o número do pedido e conte o que aconteceu. Consulte nossa política de trocas e cancelamentos para conhecer seus direitos.'],
    ['Minhas fotos podem aparecer nas redes sociais?', 'O envio para personalização não autoriza divulgação. Para publicar fotos pessoais ou imagens que identifiquem você, será solicitada uma autorização específica e opcional.'],
  ];
  const Heading = page ? 'h1' : 'h2';
  return <section id="duvidas" aria-labelledby="faq-title" className="page-container py-10 sm:py-14"><div className="mx-auto max-w-3xl">
    <header className="mb-7 text-center"><p className="font-handwritten text-2xl text-[#a33750]">Pode perguntar, estamos por aqui</p><Heading id="faq-title" className="mt-2 font-handwritten text-4xl font-bold text-[#651b36] sm:text-5xl">Dúvidas antes de encomendar?</Heading><p className="mt-3 leading-relaxed text-[#714d5a]">Um pouquinho de clareza para escolher seu mimo com tranquilidade.</p></header>
    <div className="space-y-3">{questions.map(([question, answer]) => <details key={question} className="group rounded-2xl border border-pink-100 bg-white open:border-pink-300"><summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-bold text-[#651b36] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b93857] [&::-webkit-details-marker]:hidden">{question}<ChevronDown size={19} className="shrink-0 text-[#b93857] group-open:rotate-180" aria-hidden="true" /></summary><p className="px-5 pb-5 leading-relaxed text-[#714d5a]">{answer}</p></details>)}</div>
    <div className="mt-6 flex flex-col items-center gap-3 text-center"><WhatsAppContact className="rounded-full bg-[#b93857] px-6 py-3 text-sm font-bold text-white hover:bg-[#982d47]" /><Link to="/politicas" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#a33750] underline underline-offset-4">Conheça nossas políticas e seus direitos</Link></div>
  </div></section>;
}
