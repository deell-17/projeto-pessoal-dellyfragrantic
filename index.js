const prompt = require("prompt-sync")()

let msg = parseInt(prompt(`Olá, seja bem vindo(a) a nosso site de informações dellyfragrantic!! escolha a linha que deseja, digite 1 para mais informmação:
(natura)`))

function natura() {
    let linha = parseInt(prompt(` escolha a linha:
        1-essencial
        2-una
        `))
    switch (linha) {
        case 1:
            let opc = prompt(`escolha qual perfume voce deseja para obter as informações (dia,noite.)`)
             if(opc == "dia" ) {
                console.log(`o melhor perfume da linha esencial para  dia, é o essencial sentir, ele é um perfume fresco e leve, ideal para o dia-a-dia 
                    
            versão feminina: 
            custa R$ 120,00
            descrição: perfume floral branco frutado
             com notas de tuberosa, jasmin, pêra, pataqueira e franboesa. é um perfume deo parfum lançado em 2024 com ujma proposta mais leve e fresca.
            
            versão maculina:
            custa R$ 150,00
             descrição : perfume amadeirado aromatico, com notas de bergamota, lavanda, alecrim, cedro e fava tonka. é um perfume deo purfum lançado em 2024, ideal para dias quentes e ocasiões informais.
            `)
             } else {
                console.log(`você colocou a informação errada ` )
             } if(opc == "noite"){
                console.log(`Os melhores perfumes da linha essencial apara a noite é o essencial unico masulino e o essencial atrai feminino, são pérfumes mais intensos e marcantes
                essencial unico masculino:
                custa R$ 270,00
                descrição : perfume amadeirado espéciado aromatico, suas notas de topo é noz-moscada, ishpink,açafrão, pimenta rosa e pomelo.
                 suas nota de coração são copaiba, vetiver, cedro e frésia.
                 sua nota base é ambar, baunilha e almiscar. ele ganhou premio de melhor perfume nacional de 2023.

                essencial atrai feminino: 
                custa R$ 250,00
                descrição: perfume citrico frutado floral
                 suas notas de topo são bergamota, pera , maca, cassis, pimenta rosa, framboesa, abacaxi, mandarina, toranja.
                 notas de corpo: violeta, muguet, rosa.
                 sua notas de base é raliné, benjoim, âmbar, sândalo, musk, cedro, cistus, acorde chocolate rubi, acorde doce de leite, baunilha, musgo e patchouli. é um perfume sensual e cremoso.    
                    `)
             }  else{" você colocou a informação errada "} 
             break
             case 2:
                let opc2 = prompt(`escolha qual perfume voçe deseja para obter as informações (dia,noite.)`)
                if(opc2 == "dia" ) {
                   console.log(`o melhor perfume da linha una para  dia, é o una leve, ele é um perfume fresco e leve, ideal para o dia-a-dia
                    
                    Una leve:
                    custa R$ 230,00
                    descrição: perfume floral frutado, com notas de limão siciliano, pera, pêssego, jasmim e musk. é um perfume deo parfum lançado em 2023, ideal para dias quentes e ocasiões informais.
                      
                    una blush:
                    custa R$ 250,00
                    descrição: perfume floral frutado gourmand, com notas de frutas vermelhas, pêra, peônia, jasmim e baunilha. é um perfume deo parfum lançado em 2023, ideal para dias quentes e ocasiões informais.
                   `)
                } else {
                   console.log(`você colocou a informação errada ` )
                } if(opc2 == "noite"){
                   console.log(`Os melhores perfumes da linha una para a noite é o una artisan e o una brilho,são pérfumes mais intensos e marcantes
                     
                     Una artisan:
                        custa R$ 280,00
                        descrição: perfume amadeirado especiado, com notas de gengibre, pimenta rosa, lavanda, cedro e âmbar. é um perfume deo parfum lançado em 2023, ideal para noites especiais e ocasiões formais.

                        Una brilho:
                        custa R$ 300,00
                        descrição: perfume floral frutado gourmand, com notas de frutas vermelhas, pêra, peônia, jasmim e baunilha. é um perfume deo parfum lançado em 2023, ideal para noites especiais e ocasiões formais.    
                       `)
                }  else{console.log(" você colocou a informação errada ")} 
                break
        default:
            console.log(`opção inválida, por favor escolha uma linha válida.`)
            break
    }

}
natura()
let perfumesDisponveis = ["essencial", "una"]
console.log(perfumesDisponveis)
