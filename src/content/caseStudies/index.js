// Case study registry.
// To add a study: create <slug>.jsx next to this file (copy an existing one),
// import it below and add it to CASE_STUDIES. The order here is the order of
// the cards on the home page.
import adagin from './adagin.jsx';
import inkblot from './inkblot.jsx';
import soulo from './soulo.jsx';
import allpsi from './allps-i.jsx';

export const CASE_STUDIES = [adagin, inkblot, soulo, allpsi];

export function getCaseStudy(slug) {
  return CASE_STUDIES.find((s) => s.slug === slug) || null;
}
