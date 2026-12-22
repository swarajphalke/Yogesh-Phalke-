import SEO from "../components/SEO";
import WorkersWelfare from "../sections/WorkersWelfare";

const SEO_BY_VIEW = {
  schemes: {
    title: "Government Schemes for Workers | Yogesh Phalke",
    description:
      "Key Central and Maharashtra government schemes for workers including EPFO, ESIC, e-Shram, BOCW, MGNREGA, PM-SYM, and MLWB.",
    url: "https://www.yogeshphalke.in/workers/schemes",
  },
  rights: {
    title: "Worker Rights & Labour Laws | Yogesh Phalke",
    description:
      "Plain-language guide to minimum wages, overtime pay, working hours, PF/ESI rights, bonus, gratuity, safety, and unfair termination protection.",
    url: "https://www.yogeshphalke.in/workers/rights",
  },
};

export default function WorkersPage({ view = "schemes" }) {
  const seo = SEO_BY_VIEW[view] || SEO_BY_VIEW.schemes;

  return (
    <>
      <SEO title={seo.title} description={seo.description} url={seo.url} />

      <WorkersWelfare view={view} />
    </>
  );
}
