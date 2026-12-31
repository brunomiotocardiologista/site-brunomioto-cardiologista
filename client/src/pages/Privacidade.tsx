import { useEffect } from "react";

/* =====================================================================
   Política de Privacidade do site e dos apps da Meta (Instagram).
   A Meta pede esta URL no cadastro do app. A seção #exclusao serve
   também como "instruções de exclusão de dados" que a Meta pede.
   Ao mudar qualquer coleta de dados no site, atualizar esta página
   e a data em ATUALIZADA_EM.
   ===================================================================== */
const ATUALIZADA_EM = "31 de dezembro de 2026";
const EMAIL = "brunomioto@gmail.com";

export default function Privacidade() {
  useEffect(() => {
    document.title = "Política de Privacidade | Dr. Bruno Mioto – Cardiologista";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pv-page">
      <style>{css}</style>

      <div className="pv-wrap">
        <article className="pv-card">
          <header className="pv-head">
            <span className="pv-eyebrow">Política de Privacidade</span>
            <h1>Como seus dados são tratados</h1>
            <p>
              Esta política explica quais dados pessoais o site brunomiotocardiologista.com
              e as contas de Instagram do Dr. Bruno Mioto coletam, para que são usados e como
              você pode pedir acesso, correção ou exclusão. Ela segue a Lei Geral de Proteção
              de Dados (LGPD, Lei 13.709/2018).
            </p>
            <p className="pv-data">Atualizada em {ATUALIZADA_EM}.</p>
          </header>

          <section>
            <h2>1. Quem é o responsável</h2>
            <p>
              O controlador dos dados é o Dr. Bruno Mahler Mioto, médico cardiologista
              (CRM 112.007-SP), com consultório na R. Oscar Freire, 2250, conj. 115,
              Pinheiros, São Paulo/SP. Para qualquer assunto de privacidade, escreva para{" "}
              <a href={"mailto:" + EMAIL}>{EMAIL}</a>.
            </p>
          </section>

          <section>
            <h2>2. Quais dados são coletados</h2>
            <p>O site não pede cadastro. Os dados chegam só quando você decide enviar:</p>
            <ul>
              <li>
                <strong>Formulário de avaliação de atendimento</strong> (/avaliacao): a nota,
                os comentários que você escrever e, se você autorizar a publicação do
                depoimento, o nome que informar.
              </li>
              <li>
                <strong>Formulário da Kairós Mentoria</strong> (/kairosmentoria): nome,
                WhatsApp, e-mail, momento da carreira e o desafio que você descrever.
              </li>
              <li>
                <strong>Pedido de entrada na Kairós Comunidade</strong> (/kairosmentoria):
                nome, WhatsApp, e-mail, profissão e registro no conselho.
              </li>
              <li>
                <strong>Contato por WhatsApp, telefone ou e-mail</strong>: o que você mandar
                na conversa. Esses canais pertencem às empresas que os operam e seguem também
                a política de privacidade delas.
              </li>
              <li>
                <strong>Dados técnicos de acesso</strong>: como em qualquer site, o servidor
                registra dados como endereço IP, navegador e página acessada, para segurança
                e funcionamento. O site não usa cookies de publicidade nem ferramentas de
                rastreamento de visitantes. O player do Spotify, na página da Kairós, só carrega
                depois do seu clique e segue a política de privacidade do Spotify.
              </li>
            </ul>
            <p className="pv-aviso">
              O formulário de avaliação não pede informação de saúde. Se você escrever algo
              sobre sua saúde nos comentários, esse dado é tratado com sigilo médico e nunca
              é publicado.
            </p>
          </section>

          <section>
            <h2>3. Instagram</h2>
            <p>
              As contas profissionais de Instagram do Dr. Bruno Mioto e da Kairós Mentoria
              usam um aplicativo próprio, ligado à plataforma da Meta, para publicar conteúdo,
              ler as métricas das próprias contas e responder comentários. Por esse
              aplicativo são acessados:
            </p>
            <ul>
              <li>dados das próprias contas (nome de usuário, publicações e métricas);</li>
              <li>
                comentários feitos nas publicações dessas contas (nome de usuário de quem
                comentou e o texto do comentário), só para ler e responder.
              </li>
            </ul>
            <p>
              Esses dados não são vendidos, não são usados para publicidade e não são
              cruzados com dados de pacientes. Um registro das ações do aplicativo fica
              guardado no computador do Dr. Bruno, para controle e segurança.
            </p>
          </section>

          <section>
            <h2>4. Para que os dados são usados</h2>
            <ul>
              <li>responder ao seu contato e agendar consultas, quando você pedir;</li>
              <li>melhorar o atendimento, a partir das avaliações;</li>
              <li>
                publicar depoimentos, só com a sua autorização expressa e nunca com o nome
                completo;
              </li>
              <li>responder interessados na Kairós Mentoria e enviar o convite da Kairós Comunidade;</li>
              <li>manter o site e as contas de Instagram funcionando com segurança.</li>
            </ul>
            <p>
              A base legal é o seu consentimento, o atendimento ao seu pedido e o interesse
              legítimo em manter o site seguro (art. 7º da LGPD).
            </p>
          </section>

          <section>
            <h2>5. Com quem os dados são compartilhados</h2>
            <p>
              Os dados não são vendidos nem cedidos. Eles passam apenas pelos serviços que
              fazem o site funcionar: a Formspree (envio dos formulários), o Google (caixa de
              e-mail que recebe os formulários), a Railway (hospedagem do site) e a Meta
              (Instagram e WhatsApp). Também podem ser compartilhados quando uma lei ou uma
              ordem judicial exigir.
            </p>
          </section>

          <section>
            <h2>6. Por quanto tempo ficam guardados</h2>
            <p>
              Pelo tempo necessário para a finalidade de cada um: a resposta ao seu contato,
              o acompanhamento da avaliação ou a conversa sobre a mentoria. Depois disso são
              apagados, salvo quando uma obrigação legal exigir guardar por mais tempo.
            </p>
          </section>

          <section>
            <h2>7. Seus direitos</h2>
            <p>
              Pela LGPD (art. 18), você pode pedir a qualquer momento: confirmação de que
              seus dados são tratados, acesso a eles, correção, exclusão, informação sobre
              com quem foram compartilhados e revogação do consentimento.
            </p>
          </section>

          <section id="exclusao">
            <h2>8. Como pedir a exclusão dos seus dados</h2>
            <p>
              Envie um e-mail para <a href={"mailto:" + EMAIL}>{EMAIL}</a> com o assunto
              "Exclusão de dados", dizendo seu nome e, se for o caso, seu nome de usuário no
              Instagram. O pedido é respondido em até 15 dias, com a confirmação do que foi
              apagado. Comentários que você mesmo fez no Instagram também podem ser apagados
              por você, direto no aplicativo.
            </p>
          </section>

          <section>
            <h2>9. Segurança</h2>
            <p>
              O site usa conexão criptografada (HTTPS). O acesso às contas e às chaves do
              aplicativo do Instagram é restrito ao Dr. Bruno, e as chaves ficam guardadas no
              cofre de senhas do computador, nunca no código do site.
            </p>
          </section>

          <section>
            <h2>10. Mudanças nesta política</h2>
            <p>
              Esta página pode ser atualizada quando a forma de coletar dados mudar. A data no
              topo indica a versão em vigor.
            </p>
          </section>

          <div className="pv-acoes">
            <a className="pv-btn" href="/">Voltar ao site</a>
          </div>
        </article>

        <footer className="pv-foot">
          Dr. Bruno Mahler Mioto · CRM 112007-SP · RQE 89316 e 89317
        </footer>
      </div>
    </div>
  );
}

const css = `
.pv-page{min-height:100vh;background:var(--medical-blue-pale,#eef2f7);padding:48px 16px;font-family:'Inter',system-ui,sans-serif;color:var(--ink,#0d1117)}
.pv-wrap{max-width:760px;margin:0 auto}
.pv-card{background:#fff;border-radius:18px;padding:44px 40px;box-shadow:0 10px 40px rgba(16,32,64,.10)}
.pv-head{margin-bottom:12px}
.pv-eyebrow{display:block;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold-accent,#b8955f);font-weight:600;margin-bottom:12px}
.pv-card h1{font-family:'Playfair Display',Georgia,serif;font-size:32px;line-height:1.2;margin:0 0 14px;color:var(--ink,#0d1117)}
.pv-card h2{font-family:'Playfair Display',Georgia,serif;font-size:21px;line-height:1.3;margin:30px 0 10px;color:var(--ink,#0d1117)}
.pv-card p,.pv-card li{color:var(--ink-light,#38404d);font-size:15px;line-height:1.7}
.pv-card p{margin:0 0 12px}
.pv-card ul{margin:0 0 12px;padding-left:20px}
.pv-card li{margin-bottom:6px}
.pv-card a{color:var(--medical-blue,#1e3a5f);text-decoration:underline}
.pv-data{font-size:13px!important;color:var(--ink-muted,#667085)!important}
.pv-aviso{font-size:13.5px!important;background:#fffaf2;border-left:3px solid var(--gold-accent,#b8955f);padding:11px 14px;border-radius:0 8px 8px 0}
.pv-acoes{margin-top:30px}
.pv-btn{display:inline-block;background:var(--medical-blue,#1e3a5f);color:#fff!important;border-radius:10px;padding:13px 24px;font-size:15px;font-weight:600;text-decoration:none!important}
.pv-btn:hover{background:var(--navy,#152a45)}
.pv-foot{text-align:center;font-size:12px;color:var(--ink-muted,#667085);margin-top:26px;line-height:1.6}
@media(max-width:560px){
  .pv-card{padding:30px 20px;border-radius:14px}
  .pv-card h1{font-size:26px}
}
`;
