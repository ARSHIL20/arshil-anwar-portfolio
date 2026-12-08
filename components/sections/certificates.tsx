import { CertificateArchive } from '@/components/certificates/certificate-archive';
import { certificates } from '@/data/certificates';

export function Certificates() {
  return (
    <section id="certificates" className="section section-line" aria-labelledby="certificate-heading">
      <div className="shell">
        <div className="section-title" data-entrance>
          <p className="kicker" data-entrance-item>Certificates</p>
          <h2 className="heading" id="certificate-heading" data-entrance-item>Training &amp; <em>credentials.</em></h2>
        </div>
        <CertificateArchive {...certificates} />
      </div>
    </section>
  );
}
