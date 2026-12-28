import Link from 'next/link';
import styles from '../page.module.css';
import * as motion from "framer-motion/client"

export default function Experience() {
  interface Experience {
    enterpriseName: string;
    period: string;
    role: string;
    location: string;
    description: string[];
    sites?: string[]; // Optional property as it's not present in every experience
  }

  const experience: Experience[] = [
    {
      enterpriseName: 'Agro-export company (contract)',
      period: 'October 2026 - Present',
      role: 'Full Stack Engineer',
      location: 'Remote',
      description: [
        'Built an Angular 17+ (signals, standalone components) and .NET Core management system that replaced paper- and photo-based weigh-ticket tracking; the company now runs its controls and calculations in the app.',
        'Deployed the system to production on a Linux VM with Docker and CI/CD pipelines and runners, automating a deploy on every push to master.',
        'Delivered the system as the sole developer, with a first production deploy within days to validate the pipelines and Docker images, using Cursor for AI-assisted development under project rules I defined.'
      ]
    },
    {
      enterpriseName: 'Moby Digital',
      period: 'May 2023 - September 2026',
      role: 'Frontend Developer (ICBC Mobile App Project)',
      location: 'Córdoba, Argentina (Remote / occasional hybrid)',
      description: [
        'Built the Investment, Credit Card, Recharges and Transfers modules of ICBC Online Banking in Angular, used by thousands of users in Argentina.',
        'Cut load times in payment and account-selection flows by replacing cascading API calls with parallel RxJS requests, which also fixed race conditions.',
        'Built custom Reactive Forms with dynamic validators and real-time state sync, preventing UI errors on initial load.',
        "Wrote Karma/Jasmine unit tests and Cypress end-to-end tests and reviewed teammates' pull requests, meeting the project's code-quality standards.",
        'Fixed production issues in Angular with the team during an accelerated release while explaining them to bank stakeholders in real time, keeping the release on its scheduled date.'
      ]
    },
    {
      enterpriseName: 'Folcode',
      period: 'July 2021 - May 2023',
      role: 'Frontend Developer',
      location: 'San Juan, Argentina (Remote / occasional hybrid)',
      description: [
        'Built an Angular frontend from scratch and owned its full lifecycle (environments, project structure, DevOps test and production setup), taking it to production with problem-free deploys.',
        'Built the Angular UI and client-side logic for provincial government platforms (Tax Incentives program, Elegí Bien, Capacitur), all running in production.',
        'Built 6 reusable Angular components across 2 projects, removing 100+ lines of code, and 13 fully responsive screens with CSS Grid and media queries.',
        'Built an Angular HTTP interceptor that attaches tokens and cookies and refreshes expired tokens, so users stopped losing their session.',
        'Integrated REST APIs and wrote Karma/Jasmine unit tests, significantly reducing reported bugs.',
        "Built and extended Node.js API endpoints and redesigned the relational database schemas behind them, so the system could support the client's real requirements that the previous database design blocked."
      ],
      sites: [
        'https://elegibiencompramejor.gob.ar/landing',
        'https://capacitur.sanjuan.tur.ar',
        'https://plataforma.sanjuan.tur.ar',
        'https://servicios.inversionessanjuan.gov.ar'
      ]
    }
  ];
  return (
    <div className={styles.mainContainer}>



      <div className={`container d-grid ${styles.gridContainer}`}>
        <motion.h1 initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }} className='mt-4'>Experience</motion.h1>
        {
          experience.map((item, index) => (
            <div className="row mt-4" key={index}>
              <div className={`col-12`}>
                <div className={styles.colContainer}>
                  <motion.h1 initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1 }} className={styles.authorName}>{item.enterpriseName}</motion.h1>
                  <motion.h4 initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1 }}>{item.period}</motion.h4>
                  <motion.h4 initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1 }} className={styles.authorName}>{item.role}</motion.h4>
                  <motion.p initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1 }} className={styles.smallText}>{item.location}</motion.p>
                  <motion.div initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1.5 }}>
                    <ul>
                      {
                        item.description.map((detail, detailIndex) => (
                          <li key={detailIndex}>
                            <p className={styles.smallText}>{detail}</p>
                          </li>
                        ))
                      }
                    </ul>
                  </motion.div>
                  <motion.div initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1.8 }}>
                  {
                    item.sites && (
                      <h4>Sites</h4>

                    )

                  }
                  {
                    item.sites && (
                      item.sites.map((siteItem, siteIndex) => (

                        <ul key={siteIndex}>
                          <li>
                            <Link className={`${styles.authorName} ${styles.smallText}`} href={siteItem} target='_blank'>{siteItem}</Link>
                          </li>
                        </ul>
                      ))
                    )
                  }
                  </motion.div>
                  
                </div>



              </div>
            </div>
          ))
        }


      </div>
    </div>

  )
}