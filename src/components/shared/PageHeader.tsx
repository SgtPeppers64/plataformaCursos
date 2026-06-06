import React from 'react';
import { Link } from 'react-router-dom';

interface Props {
  title: string;
  subtitle?: string;
  action?: { label: string; to: string };
}

const PageHeader: React.FC<Props> = ({ title, subtitle, action }) => (
  <div className="page-header d-flex justify-content-between align-items-start">
    <div>
      <h1 className="page-title">{title}</h1>
      {subtitle && <p className="page-subtitle">{subtitle}</p>}
    </div>
    {action && (
      <Link to={action.to} className="btn btn-primary">
        + {action.label}
      </Link>
    )}
  </div>
);

export default PageHeader;
