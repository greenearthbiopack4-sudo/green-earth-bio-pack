import PageShell from '@/components/PageShell';
import { company } from '@/data/company';
import { ArrowRight, Award, FileText, Truck } from 'lucide-react';

export default function Certificates() {
  return (
    <PageShell>
      <main>

        <section className="pageHero">
          <span className="label reveal">CERTIFICATIONS & COMPLIANCE</span>

          <h1 className="reveal-left">
            Certified for a Greener Tomorrow.
          </h1>

          <p className="reveal-right">
            Explore our industry certifications, statutory approvals, and
            product catalogue that demonstrate our commitment to quality,
            sustainability, and environmentally responsible manufacturing.
          </p>
        </section>

        <section className="section certificates">
          <div className="certGrid">

            {company.certificates.map((c, i) => (
              <a
                key={c.name}
                className="certCard scale-in"
                style={{ transitionDelay: `${i * 80}ms` }}
                href={c.href}
                target={c.href === '#' ? '_self' : '_blank'}
                rel="noreferrer"
              >
                <Award />
                <small>{c.issuer}</small>
                <h3>{c.name}</h3>

                <span>
                  Open Certificate
                  <ArrowRight size={16} />
                </span>
              </a>
            ))}

            <a
              className="certCard catalogue scale-in"
              href={company.catalogue}
              target="_blank"
              rel="noreferrer"
            >
              <Truck />
              <small>Product Catalogue</small>
              <h3>Company Catalogue</h3>

              <span>
                Open Catalogue
                <ArrowRight size={16} />
              </span>
            </a>

            <div className="certCard scale-in">
              <FileText />
              <small>Certificate No.</small>
              <h3>{company.certificateNo}</h3>
              <span>Displayed for verification</span>
            </div>

          </div>
        </section>

      </main>
    </PageShell>
  );
}