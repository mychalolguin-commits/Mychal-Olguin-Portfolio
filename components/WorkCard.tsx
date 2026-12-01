import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { WORK_PRESENTATIONS } from '../constants';

type WorkPresentation = (typeof WORK_PRESENTATIONS)[number];

const WorkCard: React.FC<{ item: WorkPresentation; headingLevel?: 'h2' | 'h3' }> = ({ item, headingLevel = 'h2' }) => {
  const Heading = headingLevel;

  return <article className="work-card">
    <Link to={`/work/${item.slug}`} className={`work-card-media work-card-media--${item.kind}`} aria-label={`View ${item.client} case study`}>
      <img src={item.image} alt={item.alt} loading="lazy" />
    </Link>
    <div className="work-card-copy">
      <Heading><Link to={`/work/${item.slug}`}>{item.title}</Link></Heading>
      <p className="work-card-contribution">{item.contribution}</p>
      <p className="work-card-evidence">{item.evidence}</p>
      <Link className="editorial-link" to={`/work/${item.slug}`}>View case study <ArrowUpRight size={18} aria-hidden="true" /></Link>
    </div>
  </article>;
};

export default WorkCard;
