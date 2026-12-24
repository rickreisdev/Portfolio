import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

import { FaPaintBrush, FaPlayCircle  } from "react-icons/fa";
import { LuLayoutDashboard } from "react-icons/lu";
import { LiaPhotoVideoSolid } from "react-icons/lia";
import { SiTaichigraphics } from "react-icons/si";

const OutrasHabilidades = () => {
    const { t } = useTranslation();
    const location = useLocation();
    const { pathname } = location;

    return (
        <div className="diferenciais">

            {pathname.startsWith("/audiovisual") && (
                <div className="card">
                    <div className="card-body">
                        <LiaPhotoVideoSolid
                            className="card-icon"
                            id="video-icon"
                        />

                        <div className="card-titulo">
                            <h3>
                                {t("skills.differentials.videoEditing")}
                            </h3>
                        </div>
                    </div>
                </div>
            )}

            <div className="card">
                <div className="card-body">
                    <FaPaintBrush
                        className="card-icon"
                        id="design-icon"
                    />

                    <div className="card-titulo">
                        <h3>{t("skills.differentials.designKnowledge")}</h3>
                    </div>
                </div>
            </div>

            {pathname.startsWith("/dev") && (
                <div className="card">
                    <div className="card-body">
                        <LuLayoutDashboard
                            className="card-icon"
                            id="ux-icon"
                        />

                        <div className="card-titulo">
                            <h3>{t("skills.differentials.uiuxKnowledge")}</h3>
                        </div>
                    </div>
                </div>
            )}

            {pathname.startsWith("/audiovisual") && (
                <div className="card">
                    <div className="card-body">
                        <FaPlayCircle
                            className="card-icon"
                            id="intro-icon"
                        />

                        <div className="card-titulo">
                            <h3>
                                {t("skills.differentials.introCreation")}
                            </h3>
                        </div>
                    </div>
                </div>
            )}

            {pathname.startsWith("/audiovisual") && (
                <div className="card">
                    <div className="card-body">
                        <SiTaichigraphics 
                            className="card-icon"
                            id="motion-icon"
                        />

                        <div className="card-titulo">
                            <h3>
                                {t("skills.differentials.motionGraphics")}
                            </h3>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OutrasHabilidades;
