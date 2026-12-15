import { Link } from 'react-router-dom';

// variant: 'primary' | 'secondary' | 'danger', to가 있으면 링크로 동작
export default function Button({ variant = 'primary', to, children, ...rest }) {
  const className = `btn btn-${variant}`;
  if (to) {
    return <Link to={to} className={className}>{children}</Link>;
  }
  return <button className={className} {...rest}>{children}</button>;
}
