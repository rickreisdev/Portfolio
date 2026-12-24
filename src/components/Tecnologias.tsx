import { useLocation } from "react-router-dom";
import "../assets/styles/habilidades-projetos.scss";
import HabilidadeCard from "./HabilidadeCard";
import {
    FaDocker,
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaGitAlt,
    FaNodeJs,
    FaPhp,
} from "react-icons/fa";
import { SiMysql, SiKdenlive } from "react-icons/si";
import { RiNextjsFill } from "react-icons/ri";
import { BiLogoPostgresql } from "react-icons/bi";
import { TbHttpGet } from "react-icons/tb";
import premiere from "../assets/SVGs/premiere-pro.svg";
import photoshop from "../assets/SVGs/photoshop.svg";
import c4d from "../assets/SVGs/C4D.svg";
import figma from "../assets/SVGs/Figma.svg";
import capcut from "../assets/imagens/Capcut-icon.png";
import afterEffects from "../assets/imagens/after-effects.png";
import { BsClaude } from "react-icons/bs";
import { VscAzureDevops } from "react-icons/vsc";
import { GrOracle } from "react-icons/gr";
import { DiMsqlServer } from "react-icons/di";

const Tecnologias = () => {
    const location = useLocation();
    const { pathname } = location;

    return (
        <>
            {pathname.startsWith("/dev") && (
                <div className="habilidades-wrapper">
                    <HabilidadeCard
                        id="HTML"
                        className="btn2"
                        Icon={FaHtml5}
                        nome="HTML"
                    />

                    <HabilidadeCard
                        id="CSS/SCSS"
                        className="btn2"
                        Icon={FaCss3Alt}
                        nome="CSS/SCSS"
                    />

                    <HabilidadeCard
                        id="JavaScript/TypeScript"
                        className="btn2"
                        Icon={FaJs}
                        nome="JS/TS"
                    />

                    <HabilidadeCard
                        id="React"
                        className="btn2"
                        Icon={FaReact}
                        nome="React"
                        title="React Router, React Hooks, Context API"
                    />

                    <HabilidadeCard
                        id="Next.js"
                        className="btn2"
                        Icon={RiNextjsFill}
                        nome="Next.js"
                    />

                    <HabilidadeCard
                        id="API"
                        className="btn2"
                        Icon={TbHttpGet}
                        nome="RESTful APIs"
                    />

                    <HabilidadeCard
                        id="Node.js"
                        className="btn2"
                        Icon={FaNodeJs}
                        nome="Node.js"
                    />

                    <HabilidadeCard
                        id="Git"
                        className="btn2"
                        Icon={FaGitAlt}
                        nome="Git/GitHub"
                    />

                    <HabilidadeCard
                        id="PHP"
                        className="btn2"
                        Icon={FaPhp}
                        nome="PHP"
                    />

                    <HabilidadeCard
                        id="PostgreSQL"
                        className="btn2"
                        Icon={BiLogoPostgresql}
                        nome="PostgreSQL"
                    />

                    <HabilidadeCard
                        id="MySQL"
                        className="btn2b"
                        Icon={SiMysql}
                        nome="MySQL"
                    />

                    <HabilidadeCard
                        id="Oracle"
                        className="btn2b"
                        Icon={GrOracle}
                        nome="Oracle DB"
                    />

                    <HabilidadeCard
                        id="SQL Server"
                        className="btn2b"
                        Icon={DiMsqlServer}
                        nome="SQL Server"
                    />

                    <HabilidadeCard
                        id="Azure DevOps"
                        className="btn2b"
                        Icon={VscAzureDevops}
                        nome="Azure DevOps"
                    />

                    <HabilidadeCard
                        id="Docker"
                        className="btn2"
                        Icon={FaDocker}
                        nome="Docker"
                    />
                </div>
            )}

            {pathname.startsWith("/audiovisual") && (
                <div className="habilidades-wrapper">
                    <HabilidadeCard
                        id="Premiere"
                        className="btn2"
                        iconUrl={premiere}
                        nome="Premiere"
                        title="Adobe Premiere"
                    />

                    <HabilidadeCard
                        id="CapCut"
                        className="btn2"
                        iconUrl={capcut}
                        nome="Capcut"
                        title="CapCut"
                    />

                    <HabilidadeCard
                        id="Kdenlive"
                        className="btn2"
                        Icon={SiKdenlive}
                        nome="Kdenlive"
                    />

                    <HabilidadeCard
                        id="C4D"
                        className="btn2"
                        iconUrl={c4d}
                        nome="Cinema 4D"
                    />

                    <HabilidadeCard
                        id="AfterEffects"
                        className="btn2"
                        iconUrl={afterEffects}
                        nome="Adobe After Effects"
                    />

                    <HabilidadeCard
                        id="Figma"
                        className="btn2"
                        iconUrl={figma}
                        nome="Figma"
                    />

                    <HabilidadeCard
                        id="Claude"
                        className="btn2"
                        Icon={BsClaude}
                        nome="Claude"
                        title="Claude"
                    />

                    <HabilidadeCard
                        id="Photoshop"
                        className="btn2"
                        iconUrl={photoshop}
                        nome="Photoshop"
                        title="Adobe Photoshop"
                    />
                </div>
            )}
        </>
    );
};

export default Tecnologias;
