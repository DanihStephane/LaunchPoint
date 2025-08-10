import React, { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "../../components/ui/navigation-menu";

export const Ebauche = (): JSX.Element => {
  const [hoveredCell, setHoveredCell] = useState<number | null>(null);
  const [expandedAccordion, setExpandedAccordion] = useState<number | null>(null);

  // Grid cell data for background pattern - interactive version
  const gridCells = Array.from({ length: 23 * 12 }, (_, index) => ({
    id: index,
    top: `top-[${Math.floor(index / 23) * 59}px]`,
    left: `left-[${(index % 23) * 63}px]`,
  }));

  // Navigation items
  const navItems = [
    { label: "Accueil", active: true },
    { label: "À Propos", active: false },
    { label: "Solutions / Services", active: false },
    { label: "Nos réalisations", active: false },
    { label: "Contact", active: false },
  ];

  // Feature cards data
  const featureCards = [
    {
      title: "95 % plus rapide",
      icon: "/material-symbols-rocket.svg",
      width: "w-4",
      height: "h-4",
      cardWidth: "w-[180px]",
    },
    {
      title: "100 % Sécurisé",
      icon: "/material-symbols-lock.svg",
      width: "w-3.5",
      height: "h-3.5",
      cardWidth: "w-[146px]",
    },
    {
      title: "3x plus de conversions",
      icon: "/gridicons-stats.svg",
      width: "w-[18px]",
      height: "h-[18px]",
      cardWidth: "w-[178px]",
    },
  ];

  // Accordion items for center section
  const accordionItems = [
    {
      title: "Design Moderne",
      content: "Créations visuelles captivantes et contemporaines",
      icon: "🎨"
    },
    {
      title: "Performance Optimale", 
      content: "Sites ultra-rapides et optimisés pour tous les appareils",
      icon: "⚡"
    },
    {
      title: "Expérience Utilisateur",
      content: "Interfaces intuitives et parcours utilisateur fluides",
      icon: "💡"
    },
    {
      title: "Technologies Avancées",
      content: "Stack moderne avec React, TypeScript et optimisations",
      icon: "🚀"
    }
  ];

  return (
    <div className="bg-white grid justify-items-center [align-items:start] w-screen min-h-screen">
      <div className="bg-white overflow-hidden w-[1440px] h-[3198px] relative">
        {/* Hero section with gradient background */}
        <div className="absolute w-[1451px] h-[2816px] top-0 left-[-9px]">
          <div className="absolute w-[1440px] h-[708px] top-0 left-[9px] bg-[linear-gradient(20deg,rgba(23,27,28,1)_0%,rgba(28,20,38,1)_100%)]" />

          {/* Interactive Background grid pattern */}
          <div className="absolute w-[1449px] h-[708px] top-0 left-0">
            {gridCells.map((cell) => (
              <div
                key={`grid-cell-${cell.id}`}
                className={`absolute w-[63px] h-[59px] ${cell.top} ${cell.left} border border-solid border-[#d7d7d70d] blur-[65px] bg-[linear-gradient(180deg,rgba(255,0,0,0)_0%,rgba(255,206,0,0)_100%)] transition-all duration-500 ease-out cursor-pointer ${
                  hoveredCell === cell.id 
                    ? 'bg-purple-400/30 scale-110 shadow-lg shadow-purple-400/50 blur-[30px]' 
                    : 'hover:bg-purple-200/20'
                }`}
                onMouseEnter={() => setHoveredCell(cell.id)}
                onMouseLeave={() => setHoveredCell(null)}
              >
                <div className="relative w-[25px] h-[23px] top-[18px] left-[19px] blur-[30px] bg-[linear-gradient(180deg,rgba(255,0,0,0)_0%,rgba(255,206,0,0)_100%)]" />
              </div>
            ))}
          </div>

          {/* Hero content */}
          <div className="absolute w-[324px] top-[125px] left-[1059px] [font-family:'Kanit',Helvetica] font-semibold text-white text-base text-center tracking-[0] leading-[normal]">
            PASSEZ DE WORDPRESS OU SITE GÉNÉRALISTE (GÉNÉRÉ AVEC UNE IA) À UNE
            EXPÉRIENCE WEB QUI CAPTIVE VRAIMENT VOS CLIENTS
          </div>

          <div className="absolute w-[315px] top-[493px] left-[82px] [font-family:'Kanit',Helvetica] font-semibold text-white text-sm tracking-[0] leading-[normal]">
            Nous transformons les sites vieillissants en plateformes
            ultra-rapides et émotionnellement engageantes avec les technologies
            moderne de pointe
          </div>

          <div className="absolute w-[194px] top-[330px] left-[109px] [font-family:'Kanit',Helvetica] font-semibold text-white text-base tracking-[0] leading-[normal]">
            VOTRE SITE A UNE ÂME, RÉVÉLONS-LA ENSEMBLE
          </div>

          {/* Device mockups */}
          <div className="absolute w-[688px] h-[501px] top-7 left-[347px]">
            <div className="relative h-[501px]">
              <img
                className="absolute w-[688px] h-[461px] top-10 left-0"
                alt="Mask group"
                src="/mask-group.png"
              />
              <img
                className="top-5 absolute w-[688px] h-[461px] left-0"
                alt="Mask group"
                src="/mask-group-1.png"
              />
              <img
                className="top-0 absolute w-[688px] h-[461px] left-0"
                alt="Mask group"
                src="/mask-group-2.png"
              />
            </div>
          </div>

          {/* Decorative elements */}
          <img
            className="w-[181px] top-[236px] left-[1040px] absolute h-[116px]"
            alt="Vector"
            src="/vector-1.svg"
          />

          <div className="absolute w-[9px] h-[9px] top-[347px] left-[1026px] bg-[#fffcfc] rounded-[4.5px]" />

          <img
            className="w-[196px] top-[194px] left-[126px] absolute h-[116px]"
            alt="Vector"
            src="/vector-2.svg"
          />

          {/* Scroll indicator */}
          <div className="absolute w-[37px] h-[155px] top-[497px] left-[1351px]">
            <div className="relative w-[35px] h-[156px]">
              <div className="absolute w-[72px] top-14 left-[-18px] -rotate-90 [font-family:'Kanit',Helvetica] font-semibold text-white text-base text-center tracking-[0] leading-[normal]">
                Scroller
              </div>
              <img
                className="absolute w-[15px] h-[156px] top-0 left-[21px]"
                alt="Arrow"
                src="/arrow-1.svg"
              />
            </div>
          </div>

          {/* CTA Button */}
          <Button className="absolute w-[218px] h-[31px] top-[595px] left-[79px] bg-[#fffcfc] rounded-[50px] text-[#08070a] hover:bg-[#f0f0f0]">
            <span className="[font-family:'Kanit',Helvetica] font-medium text-base text-center">
              Planifier une consultation
            </span>
          </Button>

          {/* Feature cards */}
          {featureCards.map((feature, index) => (
            <Card
              key={`feature-${index}`}
              className={`absolute ${feature.cardWidth} h-[81px] ${
                index === 0
                  ? "top-[488px] left-[1143px]"
                  : index === 1
                    ? "top-[579px] left-[986px]"
                    : "top-[579px] left-[1143px]"
              } rounded-[15px] border border-solid border-[#fffafa] backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)] bg-[linear-gradient(90deg,rgba(138,56,245,0.15)_0%,rgba(49,71,141,0.15)_100%)]`}
            >
              <CardContent className="p-0 flex items-center h-full">
                <div className="absolute w-[109px] top-[30px] left-[20px] [font-family:'Kanit',Helvetica] font-semibold text-white text-sm tracking-[0] leading-[normal]">
                  {feature.title}
                </div>
                <img
                  className={`absolute ${feature.width} ${feature.height} ${
                    index === 0
                      ? "top-[7px] right-[7px]"
                      : index === 1
                        ? "top-[10px] right-[10px]"
                        : "top-[8px] right-[8px]"
                  }`}
                  alt={feature.title}
                  src={feature.icon}
                />
              </CardContent>
            </Card>
          ))}

          {/* Center Accordion Section - positioned over the hero */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="max-w-md mx-auto pointer-events-auto">
              {accordionItems.map((item, index) => (
                <div
                  key={index}
                  className="mb-4 cursor-pointer"
                  onMouseEnter={() => setExpandedAccordion(index)}
                  onMouseLeave={() => setExpandedAccordion(null)}
                >
                  <div className={`bg-white/10 backdrop-blur-md rounded-lg p-4 transition-all duration-500 ease-out ${
                    expandedAccordion === index 
                      ? 'bg-white/20 scale-105 shadow-xl' 
                      : 'hover:bg-white/15'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{item.icon}</span>
                        <h3 className="font-semibold text-white text-lg">
                          {item.title}
                        </h3>
                      </div>
                      <div className={`transition-transform duration-500 ${
                        expandedAccordion === index ? 'rotate-180' : ''
                      }`}>
                        ▼
                      </div>
                    </div>
                    <div className={`overflow-hidden transition-all duration-500 ease-out ${
                      expandedAccordion === index ? 'max-h-20 opacity-100 mt-4' : 'max-h-0 opacity-0'
                    }`}>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {item.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Solution section with background image */}
          <div className="absolute w-[1442px] h-[708px] top-[1408px] left-[9px]">
            <div className="relative w-[1440px] h-[708px] bg-[url(/0-jjuzsfzdnhyz2r-2-1.png)] bg-cover bg-[50%_50%]">
              <div className="absolute w-[1440px] h-[708px] top-0 left-0 bg-[linear-gradient(0deg,rgba(9,8,11,0.3)_0%,rgba(24,23,48,0.3)_100%)]" />

              <div className="absolute w-[652px] top-[282px] left-[394px] [font-family:'Kanit',Helvetica] font-semibold text-white text-5xl tracking-[0] leading-[normal]">
                Des soucis ? On a la solution
              </div>

              <Button className="absolute w-[218px] h-[31px] top-[413px] left-[611px] bg-[#fffcfc] rounded-[50px] text-[#08070a] hover:bg-[#f0f0f0]">
                <span className="[font-family:'Kanit',Helvetica] font-medium text-base text-center">
                  Planifier une consultation
                </span>
              </Button>

              <img
                className="absolute w-[15px] h-7 top-[570px] left-[1363px]"
                alt="Arrow"
                src="/arrow-1-1.svg"
              />
            </div>
          </div>

          {/* Middle section with blue gradient */}
          <div className="absolute w-[1440px] h-[710px] top-[700px] left-[9px] overflow-hidden">
            <div className="h-[917px]">
              <div className="relative w-[1440px] h-[710px]">
                <div className="absolute w-[1440px] h-[708px] top-0.5 left-0 backdrop-blur-[32.5px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(32.5px)_brightness(100%)] bg-[linear-gradient(41deg,rgba(31,81,255,0.9)_4%,rgba(15,15,15,0.9)_100%)]" />

                <img
                  className="absolute w-[1440px] h-[710px] top-0 left-0"
                  alt="Group"
                  src="/group-14.png"
                />

                <div className="absolute w-[150px] h-[246px] top-[331px] left-[646px] bg-[url(/vector-6.svg)] bg-[100%_100%]">
                  <img
                    className="absolute w-[150px] h-[246px] top-0 left-0"
                    alt="Group"
                    src="/group-14-1.png"
                  />
                </div>

                <div className="absolute w-[33px] h-[33px] top-[662px] left-[712px] bg-[#fffcfc] rounded-[16.5px]" />

                <Button className="absolute w-[218px] h-[31px] top-[609px] left-[613px] bg-[#fffcfc] rounded-[50px] text-[#08070a] hover:bg-[#f0f0f0]">
                  <span className="[font-family:'Kanit',Helvetica] font-medium text-base text-center">
                    Planifier une consultation
                  </span>
                </Button>

                <div className="absolute w-[379px] top-[252px] left-[538px] [font-family:'Kanit',Helvetica] font-semibold text-white text-base tracking-[0] leading-[normal]">
                  VOTRE SITE A UNE ÂME, RÉVÉLONS-LA ENSEMBLE
                </div>

                <img
                  className="absolute w-4 h-2.5 top-[674px] left-[721px]"
                  alt="Group"
                  src="/group-15.png"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation bar */}
        <header className="fixed w-[1313px] h-12 top-5 left-[69px] z-10">
          <div className="absolute w-[272px] top-0 left-0 [font-family:'Kanit',Helvetica] font-extrabold text-white text-[28px] tracking-[0] leading-[normal]">
            LANTORIAN ENGINE
          </div>

          <NavigationMenu className="absolute left-[628px] top-2.5">
            <NavigationMenuList className="flex gap-4">
              {navItems.map((item, index) => (
                <NavigationMenuItem key={`nav-${index}`}>
                  <span
                    className={`[font-family:'Kanit',Helvetica] font-medium text-[15px] text-center tracking-[0] leading-[normal] ${item.active ? "text-white" : "text-[#aaaaaa]"}`}
                  >
                    {item.label}
                  </span>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <Button className="absolute w-[126px] h-[31px] top-2 left-[1175px] bg-[#fffcfc] rounded-[50px] text-[#08070a] hover:bg-[#f0f0f0]">
            <span className="[font-family:'Kanit',Helvetica] font-medium text-base text-center">
              Réserver
            </span>
          </Button>
        </header>
      </div>

      {/* Footer */}
      <footer className="w-full bg-black text-white py-16 mt-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold mb-4">LANTORIAN ENGINE</h3>
              <p className="text-gray-400 mb-6 max-w-md">
                Nous créons des expériences web captivantes qui transforment 
                vos visiteurs en clients fidèles.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">L</span>
                </div>
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">E</span>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Design Web</li>
                <li>Développement Frontend</li>
                <li>Optimisation Performance</li>
                <li>Maintenance</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>contact@lantorian.com</li>
                <li>+33 1 23 45 67 89</li>
                <li>Paris, France</li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Lantorien Engine. Tous droits réservés.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Mentions légales</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Politique de confidentialité</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
