1. Declarações e levantamento de requisitos:
   
   Objetivo =>
     - Criar um App que otimize a tarefa de monitorar a validade de produtos em supermercados.
   
   Descrição do processo =>
     - Todo o processo de batida de validade ocorre manualmente;
     - É necessário realizar o processo tanto na loja, quanto no estoque;
     - O prazo de proximidade que classifica um produto como prioridade é de 50 dias;
   
   Pontos de atenção =>
     - Não há nenhuma conexão direta com o sistema de vendas do mercado, logo um produto adicionado ao sistema pode ser vendido e continuar lá;
     - Para contornar isso, pensei em uma área onde ficam todos os produtos selecionados como "próximos a validade";
     - O descarte continuará manual, mas o controle será digital para evitar brechas;
     - Ao cumprir a regra do prazo, o produto monitorado será adicionado a essa área, e deposto após seu vencimento;
     - Assim, produtos podem ser adicionados ao serem recebidos, e removidos de forma coerente;
     - Todavia, ainda pode acontecer de eles serem vendidos bem antes da validade, e permanecerem no sistema até a data;
     - Logo, será definido um prazo de 3 meses para que os produtos possam ser cadastrados no sistema;
     - Assim, produtos com a validade muito longa que costumam ser vendidos antes ficarão de fora;
     - O foco será mantido em produtos próximos, que logo sairão do sistema através da validade, vendidos ou não;
     - A conferencia ainda é manual. mas agora saberão qual produto específico devem checar;
     - Isso não elimina a importância de bater validade na loja toda, mas diminui sua necessidade para 3 em 3 meses (mesmo período do inventário geral do estoque);
   
   Declarações finais =>
     - Digitalizando essa tarefa, espero poder ajudar a manter um controle mais rigoroso dos produtos, evitando quebra e desperdício;
     - Como objetivo final, otimizar esse trabalho repetitivo irá poupar o tempo dos atendentes e melhorar a comunicação.
  
2. Modelagem dos processos e casos de uso:

   - Processo como é realizado atualmente:
     arquivos relacionais/ Diagrama de processo.drawio.html
