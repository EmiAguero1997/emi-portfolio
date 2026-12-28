import { profile } from "@/data/profile";
import Icon from "./svg-icon";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a className="to-top" href="#top"><Icon name="up" /><span>Back to top</span></a>
      </div>
    </footer>
  );
}
