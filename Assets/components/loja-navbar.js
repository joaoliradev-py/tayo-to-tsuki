(function () {
    const css = document.createElement('style');
    css.textContent = `
        #okami-mobile-menu {
            position: fixed; top: 64px; left: 0; bottom: 0; width: 18rem;
            z-index: 40; overflow-y: auto;
            transform: translateX(-100%);
            transition: transform 0.3s ease-in-out;
        }
        #okami-mobile-menu.open { transform: translateX(0); }
        #okami-mobile-overlay {
            display: none; position: fixed; inset: 0;
            z-index: 30; background: rgba(0, 0, 0, 0.6);
        }
        #okami-mobile-overlay.open { display: block; }
    `;
    document.head.appendChild(css);

    const wrap = document.createElement('div');
    wrap.innerHTML = `
        <nav class="navbar bg-slate-950/90 backdrop-blur-md text-white shadow-lg fixed top-0 left-0 right-0 z-50">
            <div class="flex-1">
                <a href="index.html" class="px-3 text-xl font-extrabold tracking-wide text-white hover:text-orange-400 transition-colors flex items-center gap-2">
                    Tayo to Tsuki 🌙
                </a>
            </div>
            <div class="hidden lg:flex flex-none">
                <ul class="menu menu-horizontal px-1 font-semibold text-slate-100">
                    <li><a href="index.html" class="hover:bg-orange-500/20 hover:text-orange-300 rounded-lg">Início</a></li>
                    <li>
                        <details>
                            <summary class="hover:bg-orange-500/20 hover:text-orange-300 rounded-lg">Utilitários</summary>
                            <ul class="bg-white text-black border border-orange-200 rounded-t-none p-2 w-64 shadow-xl">
                                <li><a href="Pages/utilitarios/zetsu_clones.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Zetsus e Clones</a></li>
                                <li><a href="Pages/utilitarios/teletransporte_marcas.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Teletransporte e Marcas</a></li>
                                <li><a href="Pages/utilitarios/evasao_e_contraataque.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Evasão e Contra-Ataque</a></li>
                            </ul>
                        </details>
                    </li>
                    <li><a href="Pages/introducao.html" class="hover:bg-orange-500/20 hover:text-orange-300 rounded-lg">Introdução ao RPG</a></li>
                    <li>
                        <details>
                            <summary class="hover:bg-orange-500/20 hover:text-orange-300 rounded-lg">Habilidades Gerais</summary>
                            <ul class="bg-white text-black border border-orange-200 rounded-t-none p-2 w-64 shadow-xl max-h-[75vh] overflow-y-auto overflow-x-hidden">
                                <li><a href="Pages/habilidades_gerais/taijutsus.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Taijutsu</a></li>
                                <li>
                                    <details>
                                        <summary class="font-bold text-amber-600 hover:bg-orange-100 rounded-lg">Elementais/Gerais</summary>
                                        <ul class="p-2 rounded-lg mt-1">
                                            <li><a href="Pages/habilidades_gerais/elementais_gerais/fogo.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Jutsus Estilo Fogo</a></li>
                                            <li><a href="Pages/habilidades_gerais/elementais_gerais/agua.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Jutsus Estilo Água</a></li>
                                            <li><a href="Pages/habilidades_gerais/elementais_gerais/vento.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Jutsus Estilo Vento</a></li>
                                            <li><a href="Pages/habilidades_gerais/elementais_gerais/terra.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Jutsus Estilo Terra</a></li>
                                            <li><a href="Pages/habilidades_gerais/elementais_gerais/raio.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Jutsus Estilo Raio</a></li>
                                            <li><a href="Pages/habilidades_gerais/elementais_gerais/gerais.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Jutsus Gerais</a></li>
                                        </ul>
                                    </details>
                                </li>
                                <li><a href="Pages/habilidades_gerais/dojutsus_gennin.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Dojutsu Gennin</a></li>
                                <li>
                                    <details>
                                        <summary class="font-bold text-cyan-600 hover:bg-orange-100 rounded-lg">Utilitários Chunnins</summary>
                                        <ul class="p-2 rounded-lg mt-1">
                                            <li><a href="Pages/habilidades_gerais/dojutsus_chunnin.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Dojutsu Chunnin</a></li>
                                            <li><a href="Pages/habilidades_gerais/caminhos_do_rinnegan.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Caminhos do Rinnegan</a></li>
                                        </ul>
                                    </details>
                                </li>
                                <li><a href="Pages/habilidades_gerais/monte_myobuko.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Monte Myoboku</a></li>
                                <li><a href="Pages/habilidades_gerais/clones.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Clones</a></li>
                                <li><a href="Pages/habilidades_gerais/invocações.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Invocações</a></li>
                            </ul>
                        </details>
                    </li>
                    <li>
                        <details>
                            <summary class="hover:bg-orange-500/20 hover:text-orange-300 rounded-lg">Chakra</summary>
                            <ul class="bg-white text-black border border-orange-200 rounded-t-none p-2 w-52 shadow-xl">
                                <li><a href="Pages/chakra/aprendizado_jutsu.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Aprendizado de Jutsu</a></li>
                            </ul>
                        </details>
                    </li>
                    <li>
                        <details>
                            <summary class="hover:bg-orange-500/20 hover:text-orange-300 rounded-lg">Economia</summary>
                            <ul class="bg-white text-black border border-orange-200 rounded-t-none p-2 w-48 shadow-xl">
                                <li><a href="Pages/economia/ryos.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Ryos</a></li>
                            </ul>
                        </details>
                    </li>
                    <li>
                        <details>
                            <summary class="hover:bg-orange-500/20 hover:text-orange-300 rounded-lg">Sistemas</summary>
                            <ul class="bg-white text-black border border-orange-200 rounded-t-none p-2 w-64 shadow-xl max-h-[75vh] overflow-y-auto overflow-x-hidden overflow-x-hidden whitespace-normal">
                                <li><a href="Pages/sistemas/bingo_book.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Bingo Book</a></li>
                                <li><a href="Pages/sistemas/susanoo.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Evolução Susanoo</a></li>
                                <li><a href="Pages/sistemas/esconderijos.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Sistema de Esconderijos</a></li>
                                <li><a href="Pages/sistemas/execucao.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Execução</a></li>
                                <li><a href="Pages/sistemas/locomocao_caminhos.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Locomoção &amp; Caminhos</a></li>
                                <li><a href="Pages/sistemas/mercado_negro.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Mercado Negro</a></li>
                                <li><a href="Pages/sistemas/nukenin.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Sistema de Nukenin</a></li>
                                <li><a href="Pages/sistemas/on_off.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">On/Off</a></li>
                                <li><a href="Pages/sistemas/pandora_corporation.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Pandora Corporation (Ferraria)</a></li>
                                <li><a href="Pages/sistemas/roubo_dojutsu.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Roubo de Dojutsu</a></li>
                                <li><a href="Pages/sistemas/roubo_sangue.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Roubo de Sangue</a></li>
                                <li><a href="Pages/sistemas/aliancas_entre_vilas.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Sistema de Alianças</a></li>
                                <li><a href="Pages/sistemas/casamento.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Sistema de Casamento</a></li>
                                <li>
                                    <details>
                                        <summary class="font-bold text-rose-600 hover:bg-orange-100 rounded-lg">Sistema Médico</summary>
                                        <ul class="p-2 rounded-lg mt-1">
                                            <li><a href="Pages/sistemas/sistema_medico.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Sistema Geral</a></li>
                                            <li><a href="Pages/sistemas/loja_medica.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Loja Médica</a></li>
                                        </ul>
                                    </details>
                                </li>
                                <li><a href="Pages/sistemas/transferencia_vila.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Transferência de Vila</a></li>
                                <li><a href="Pages/sistemas/ups.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Sistema de UPs<br>(Cards e Ranks)</a></li>
                                <li>
                                    <details>
                                        <summary class="font-bold text-purple-600 hover:bg-orange-100 rounded-lg">Despertar de Dōjutsus</summary>
                                        <ul class="p-2 rounded-lg mt-1">
                                            <li><a href="Pages/sistemas/despertar_dojutsu.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Despertar de Dōjutsu</a></li>
                                            <li><a href="Pages/sistemas/rinnegans_supremos.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Rinnegans Supremos</a></li>
                                            <li><a href="Pages/sistemas/rinnegan_supremo_implantado.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Rinnegan Supremo Implantado</a></li>
                                        </ul>
                                    </details>
                                </li>
                                <li>
                                    <details>
                                        <summary class="font-bold text-amber-600 hover:bg-orange-100 rounded-lg">Caça às Bijūs</summary>
                                        <ul class="p-2 rounded-lg mt-1">
                                            <li><a href="Pages/sistemas/bijuus.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Sistema de Bijuus</a></li>
                                            <li><a href="Pages/sistemas/combate_logica.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Combate de Lógica</a></li>
                                            <li><a href="Pages/sistemas/jutsus_supremos.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Jutsus Supremos</a></li>
                                        </ul>
                                    </details>
                                </li>
                                <li>
                                    <details>
                                        <summary class="font-bold text-emerald-600 hover:bg-orange-100 rounded-lg">Subsistemas</summary>
                                        <ul class="p-2 rounded-lg mt-1">
                                            <li><a href="Pages/sistemas/subsistemas/konohagakure.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Subsistema Konohagakure</a></li>
                                            <li><a href="Pages/sistemas/subsistemas/kirigakure.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Subsistema Kirigakure</a></li>
                                            <li><a href="Pages/sistemas/subsistemas/hanagakure.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Subsistema Hanagakure</a></li>
                                        </ul>
                                    </details>
                                </li>
                            </ul>
                        </details>
                    </li>
                    <li>
                        <details>
                            <summary class="hover:bg-orange-500/20 hover:text-orange-300 rounded-lg">Títulos</summary>
                            <ul class="bg-white text-black border border-orange-200 rounded-t-none p-2 w-64 shadow-xl">
                                <li>
                                    <details>
                                        <summary class="font-bold text-orange-600 hover:bg-orange-100 rounded-lg">Sete Espadachins</summary>
                                        <ul class="p-2 rounded-lg mt-1">
                                            <li><a href="Pages/titulo/espadachin_da_nevoa.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Sistema Geral</a></li>
                                            <li><a href="Pages/titulo/espadas_da_nevoa.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Enciclopédia (Espadas)</a></li>
                                        </ul>
                                    </details>
                                </li>
                                <li class="border-t border-slate-200 mt-2 pt-2">
                                    <details>
                                        <summary class="font-bold text-teal-600 hover:bg-orange-100 rounded-lg">Sannins Lendários</summary>
                                        <ul class="p-2 rounded-lg mt-1">
                                            <li><a href="Pages/titulo/sannin_lendario.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Sistema Geral</a></li>
                                            <li><a href="Pages/titulo/sannin_lendario/sannin_das_lesmas.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Sannin das Lesmas</a></li>
                                            <li><a href="Pages/titulo/sannin_lendario/sannin_dos_sapos.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Sannin dos Sapos</a></li>
                                            <li><a href="Pages/titulo/sannin_lendario/sannins_das_cobras.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Sannin das Cobras</a></li>
                                        </ul>
                                    </details>
                                </li>
                                <li class="border-t border-slate-200 mt-2 pt-2">
                                    <details>
                                        <summary class="font-bold text-pink-500 hover:bg-orange-100 rounded-lg">Druidas</summary>
                                        <ul class="p-2 rounded-lg mt-1">
                                            <li><a href="Pages/titulo/druidas.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Sistema Geral</a></li>
                                            <li><a href="Pages/titulo/druidas/loja_druidas.html" class="hover:bg-orange-100 hover:text-orange-700 rounded-lg">Loja de Druidas</a></li>
                                        </ul>
                                    </details>
                                </li>
                            </ul>
                        </details>
                    </li>
                    <li><a href="Pages/lista_personagens.html" class="hover:bg-orange-500/20 hover:text-orange-300 rounded-lg">Personagens</a></li>
                            </ul>
                        </details>
                    </li>
                </ul>
            </div>
            <div class="lg:hidden">
                <button id="okami-ham-btn" class="btn btn-ghost btn-square text-white hover:bg-orange-500/20 hover:text-orange-300" aria-label="Abrir menu">
                    <svg id="okami-ico-open" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    <svg id="okami-ico-close" class="hidden" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </nav>

        <div id="okami-mobile-overlay"></div>
        <div id="okami-mobile-menu" class="bg-white text-black border-r border-orange-200 shadow-xl lg:hidden">
            <ul class="menu okami-mobile-list w-full p-4 pr-6 text-base font-semibold">
                <li><a href="index.html" class="hover:bg-orange-100 hover:text-orange-700">Início</a></li>
                <li>
                    <details>
                        <summary class="hover:bg-orange-100 hover:text-orange-700">Utilitários</summary>
                        <ul>
                            <li><a href="Pages/utilitarios/zetsu_clones.html" class="hover:bg-orange-100 hover:text-orange-700">Zetsus e Clones</a></li>
                            <li><a href="Pages/utilitarios/teletransporte_marcas.html" class="hover:bg-orange-100 hover:text-orange-700">Teletransporte e Marcas</a></li>
                            <li><a href="Pages/utilitarios/evasao_e_contraataque.html" class="hover:bg-orange-100 hover:text-orange-700">Evasão e Contra-Ataque</a></li>
                        </ul>
                    </details>
                </li>
                <li><a href="Pages/introducao.html" class="hover:bg-orange-100 hover:text-orange-700">Introdução ao RPG</a></li>
                <li>
                    <details>
                        <summary class="hover:bg-orange-100 hover:text-orange-700">Habilidades Gerais</summary>
                        <ul>
                            <li><a href="Pages/habilidades_gerais/taijutsus.html" class="hover:bg-orange-100 hover:text-orange-700">Taijutsu</a></li>
                            <li>
                                <details>
                                    <summary class="font-bold text-amber-600">Elementais/Gerais</summary>
                                    <ul>
                                        <li><a href="Pages/habilidades_gerais/elementais_gerais/fogo.html" class="hover:bg-orange-100 hover:text-orange-700">Jutsus Estilo Fogo</a></li>
                                        <li><a href="Pages/habilidades_gerais/elementais_gerais/agua.html" class="hover:bg-orange-100 hover:text-orange-700">Jutsus Estilo Água</a></li>
                                        <li><a href="Pages/habilidades_gerais/elementais_gerais/vento.html" class="hover:bg-orange-100 hover:text-orange-700">Jutsus Estilo Vento</a></li>
                                        <li><a href="Pages/habilidades_gerais/elementais_gerais/terra.html" class="hover:bg-orange-100 hover:text-orange-700">Jutsus Estilo Terra</a></li>
                                        <li><a href="Pages/habilidades_gerais/elementais_gerais/raio.html" class="hover:bg-orange-100 hover:text-orange-700">Jutsus Estilo Raio</a></li>
                                        <li><a href="Pages/habilidades_gerais/elementais_gerais/gerais.html" class="hover:bg-orange-100 hover:text-orange-700">Jutsus Gerais</a></li>
                                    </ul>
                                </details>
                            </li>
                            <li><a href="Pages/habilidades_gerais/dojutsus_gennin.html" class="hover:bg-orange-100 hover:text-orange-700">Dojutsu Gennin</a></li>
                            <li>
                                <details>
                                    <summary class="font-bold text-cyan-600">Utilitários Chunnins</summary>
                                    <ul>
                                        <li><a href="Pages/habilidades_gerais/dojutsus_chunnin.html" class="hover:bg-orange-100 hover:text-orange-700">Dojutsu Chunnin</a></li>
                                        <li><a href="Pages/habilidades_gerais/caminhos_do_rinnegan.html" class="hover:bg-orange-100 hover:text-orange-700">Caminhos do Rinnegan</a></li>
                                    </ul>
                                </details>
                            </li>
                            <li><a href="Pages/habilidades_gerais/monte_myobuko.html" class="hover:bg-orange-100 hover:text-orange-700">Monte Myoboku</a></li>
                            <li><a href="Pages/habilidades_gerais/clones.html" class="hover:bg-orange-100 hover:text-orange-700">Clones</a></li>
                            <li><a href="Pages/habilidades_gerais/invocações.html" class="hover:bg-orange-100 hover:text-orange-700">Invocações</a></li>
                        </ul>
                    </details>
                </li>
                <li>
                    <details>
                        <summary class="hover:bg-orange-100 hover:text-orange-700">Chakra</summary>
                        <ul>
                            <li><a href="Pages/chakra/aprendizado_jutsu.html" class="hover:bg-orange-100 hover:text-orange-700">Aprendizado de Jutsu</a></li>
                        </ul>
                    </details>
                </li>
                <li>
                    <details>
                        <summary class="hover:bg-orange-100 hover:text-orange-700">Economia</summary>
                        <ul>
                            <li><a href="Pages/economia/ryos.html" class="hover:bg-orange-100 hover:text-orange-700">Ryos</a></li>
                        </ul>
                    </details>
                </li>
                <li>
                    <details>
                        <summary class="hover:bg-orange-100 hover:text-orange-700">Sistemas</summary>
                        <ul>
                            <li><a href="Pages/sistemas/bingo_book.html" class="hover:bg-orange-100 hover:text-orange-700">Bingo Book</a></li>
                            <li><a href="Pages/sistemas/susanoo.html" class="hover:bg-orange-100 hover:text-orange-700">Evolução Susanoo</a></li>
                            <li><a href="Pages/sistemas/esconderijos.html" class="hover:bg-orange-100 hover:text-orange-700">Sistema de Esconderijos</a></li>
                            <li><a href="Pages/sistemas/execucao.html" class="hover:bg-orange-100 hover:text-orange-700">Execução</a></li>
                            <li><a href="Pages/sistemas/locomocao_caminhos.html" class="hover:bg-orange-100 hover:text-orange-700">Locomoção &amp; Caminhos</a></li>
                            <li><a href="Pages/sistemas/mercado_negro.html" class="hover:bg-orange-100 hover:text-orange-700">Mercado Negro</a></li>
                            <li><a href="Pages/sistemas/nukenin.html" class="hover:bg-orange-100 hover:text-orange-700">Sistema de Nukenin</a></li>
                            <li><a href="Pages/sistemas/on_off.html" class="hover:bg-orange-100 hover:text-orange-700">On/Off</a></li>
                            <li><a href="Pages/sistemas/pandora_corporation.html" class="hover:bg-orange-100 hover:text-orange-700">Pandora Corporation (Ferraria)</a></li>
                            <li><a href="Pages/sistemas/roubo_dojutsu.html" class="hover:bg-orange-100 hover:text-orange-700">Roubo de Dojutsu</a></li>
                            <li><a href="Pages/sistemas/roubo_sangue.html" class="hover:bg-orange-100 hover:text-orange-700">Roubo de Sangue</a></li>
                            <li><a href="Pages/sistemas/aliancas_entre_vilas.html" class="hover:bg-orange-100 hover:text-orange-700">Sistema de Alianças</a></li>
                            <li><a href="Pages/sistemas/casamento.html" class="hover:bg-orange-100 hover:text-orange-700">Sistema de Casamento</a></li>
                            <li>
                                <details>
                                    <summary class="font-bold text-rose-600">Sistema Médico</summary>
                                    <ul>
                                        <li><a href="Pages/sistemas/sistema_medico.html" class="hover:bg-orange-100 hover:text-orange-700">Sistema Geral</a></li>
                                        <li><a href="Pages/sistemas/loja_medica.html" class="hover:bg-orange-100 hover:text-orange-700">Loja Médica</a></li>
                                    </ul>
                                </details>
                            </li>
                            <li><a href="Pages/sistemas/transferencia_vila.html" class="hover:bg-orange-100 hover:text-orange-700">Transferência de Vila</a></li>
                            <li><a href="Pages/sistemas/ups.html" class="hover:bg-orange-100 hover:text-orange-700">Sistema de UPs (Cards e Ranks)</a></li>
                            <li>
                                <details>
                                    <summary class="font-bold text-purple-600">Despertar de Dōjutsus</summary>
                                    <ul>
                                        <li><a href="Pages/sistemas/despertar_dojutsu.html" class="hover:bg-orange-100 hover:text-orange-700">Despertar de Dōjutsu</a></li>
                                        <li><a href="Pages/sistemas/rinnegans_supremos.html" class="hover:bg-orange-100 hover:text-orange-700">Rinnegans Supremos</a></li>
                                        <li><a href="Pages/sistemas/rinnegan_supremo_implantado.html" class="hover:bg-orange-100 hover:text-orange-700">Rinnegan Supremo Implantado</a></li>
                                    </ul>
                                </details>
                            </li>
                            <li>
                                <details>
                                    <summary class="font-bold text-amber-600">Caça às Bijūs</summary>
                                    <ul>
                                        <li><a href="Pages/sistemas/bijuus.html" class="hover:bg-orange-100 hover:text-orange-700">Sistema de Bijuus</a></li>
                                        <li><a href="Pages/sistemas/combate_logica.html" class="hover:bg-orange-100 hover:text-orange-700">Combate de Lógica</a></li>
                                        <li><a href="Pages/sistemas/jutsus_supremos.html" class="hover:bg-orange-100 hover:text-orange-700">Jutsus Supremos</a></li>
                                    </ul>
                                </details>
                            </li>
                            <li>
                                <details>
                                    <summary class="font-bold text-emerald-600">Subsistemas</summary>
                                    <ul>
                                        <li><a href="Pages/sistemas/subsistemas/konohagakure.html" class="hover:bg-orange-100 hover:text-orange-700">Subsistema Konohagakure</a></li>
                                        <li><a href="Pages/sistemas/subsistemas/kirigakure.html" class="hover:bg-orange-100 hover:text-orange-700">Subsistema Kirigakure</a></li>
                                        <li><a href="Pages/sistemas/subsistemas/hanagakure.html" class="hover:bg-orange-100 hover:text-orange-700">Subsistema Hanagakure</a></li>
                                    </ul>
                                </details>
                            </li>
                        </ul>
                    </details>
                </li>
                <li>
                    <details>
                        <summary class="hover:bg-orange-100 hover:text-orange-700">Títulos</summary>
                        <ul>
                            <li>
                                <details>
                                    <summary class="font-bold text-orange-600">Sete Espadachins</summary>
                                    <ul>
                                        <li><a href="Pages/titulo/espadachin_da_nevoa.html" class="hover:bg-orange-100 hover:text-orange-700">Sistema Geral</a></li>
                                        <li><a href="Pages/titulo/espadas_da_nevoa.html" class="hover:bg-orange-100 hover:text-orange-700">Enciclopédia (Espadas)</a></li>
                                    </ul>
                                </details>
                            </li>
                            <li>
                                <details>
                                    <summary class="font-bold text-teal-600">Sannins Lendários</summary>
                                    <ul>
                                        <li><a href="Pages/titulo/sannin_lendario.html" class="hover:bg-orange-100 hover:text-orange-700">Sistema Geral</a></li>
                                        <li><a href="Pages/titulo/sannin_lendario/sannin_das_lesmas.html" class="hover:bg-orange-100 hover:text-orange-700">Sannin das Lesmas</a></li>
                                        <li><a href="Pages/titulo/sannin_lendario/sannin_dos_sapos.html" class="hover:bg-orange-100 hover:text-orange-700">Sannin dos Sapos</a></li>
                                        <li><a href="Pages/titulo/sannin_lendario/sannins_das_cobras.html" class="hover:bg-orange-100 hover:text-orange-700">Sannin das Cobras</a></li>
                                    </ul>
                                </details>
                            </li>
                            <li>
                                <details>
                                    <summary class="font-bold text-pink-500">Druidas</summary>
                                    <ul>
                                        <li><a href="Pages/titulo/druidas.html" class="hover:bg-orange-100 hover:text-orange-700">Sistema Geral</a></li>
                                        <li><a href="Pages/titulo/druidas/loja_druidas.html" class="hover:bg-orange-100 hover:text-orange-700">Loja de Druidas</a></li>
                                    </ul>
                                </details>
                            </li>
                        </ul>
                    </details>
                </li>
                <li><a href="Pages/lista_personagens.html" class="hover:bg-orange-100 hover:text-orange-700">Personagens</a></li>
                        </ul>
                    </details>
                </li>
            </ul>
        </div>
    `;
    document.body.prepend(wrap);

    const btn = document.getElementById('okami-ham-btn');
    const menu = document.getElementById('okami-mobile-menu');
    const overlay = document.getElementById('okami-mobile-overlay');
    const icoOpen = document.getElementById('okami-ico-open');
    const icoClose = document.getElementById('okami-ico-close');

    function toggle(open) {
        menu.classList.toggle('open', open);
        overlay.classList.toggle('open', open);
        icoOpen.classList.toggle('hidden', open);
        icoClose.classList.toggle('hidden', !open);
    }

    btn.addEventListener('click', () => toggle(!menu.classList.contains('open')));
    overlay.addEventListener('click', () => toggle(false));
    window.addEventListener('resize', () => { if (window.innerWidth >= 1024) toggle(false); });

    function copiarLoja() {
        const container = document.querySelector('main .max-w-3xl');
        if (!container) return;
        const children = Array.from(container.children);
        const resultado = [];
        let jutsuAtual = [];
        let passouDivider = false;
        const hasHr = container.querySelectorAll('hr').length > 0;
        let passouPrimeiroHr = false;

        for (const el of children) {
            if (el.classList.contains('divider')) { passouDivider = true; continue; }
            if (!passouDivider) continue;
            if (el.tagName === 'HR') {
                passouPrimeiroHr = true;
                if (jutsuAtual.length) { resultado.push(jutsuAtual.join('\n')); jutsuAtual = []; }
                continue;
            }
            if (hasHr && !passouPrimeiroHr) continue;
            if (el.id === 'restricoes' || el.classList.contains('restricoes') || el.classList.contains('restricoes-container')) break;
            if (el.tagName === 'P') {
                const t = el.textContent.trim();
                if (!t) continue;
                if (/^(\*》\s*)?restri[çc][õo]es/i.test(t)) break;
                if (
                    t.includes('||') ||
                    t.startsWith('|') ||
                    t.startsWith('[') ||
                    t.startsWith('{') ||
                    /^(pre[çc]o|valor):/i.test(t)
                ) continue;
                jutsuAtual.push(t);
            }
        }
        if (jutsuAtual.length) resultado.push(jutsuAtual.join('\n'));
        navigator.clipboard.writeText(resultado.join('\n\n'));
    }

    window.addEventListener('DOMContentLoaded', () => {
        const h2 = document.querySelector('main .max-w-3xl h2');
        if (h2 && h2.textContent.toLowerCase().includes('loja de')) {
            const btnCopy = document.createElement('button');
            btnCopy.textContent = 'Copiar legendas';
            btnCopy.className = 'btn btn-primary btn-md font-bold text-base mx-auto mb-2';
            btnCopy.addEventListener('click', () => {
                copiarLoja();
                btnCopy.textContent = 'Copiado!';
                setTimeout(() => { btnCopy.textContent = 'Copiar legendas'; }, 2000);
            });
            h2.insertAdjacentElement('afterend', btnCopy);
        }
    });
})();
