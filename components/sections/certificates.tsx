import dynamic from 'next/dynamic';
import { certificates } from '@/data/certificates';

const CertificateArchive = dynamic(() =>
  import('@/components/certificates/certificate-archive').then((m) => m.CertificateArchive),
);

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
