import * as React from 'react';

const mediaPath = '/media/dentabill-demo';

export function ClaimDemo(): React.ReactElement {
  return (
    <section className="claim-demo" aria-labelledby="demo-video-heading">
      <header className="demo-topline">
        <h2 id="demo-video-heading">Watch DentaBill make a call</h2>
        <span className="demo-label">67 seconds · synthetic demo</span>
      </header>
      <video
        className="demo-video"
        aria-label="DentaBill product walkthrough with synthetic data"
        aria-describedby="demo-video-disclosure"
        controls
        controlsList="nodownload"
        playsInline
        preload="none"
        width={1920}
        height={1080}
        poster={`${mediaPath}/poster.jpg`}
      >
        <source src={`${mediaPath}/walkthrough.mp4`} type="video/mp4" />
        <track
          kind="captions"
          src={`${mediaPath}/captions.en.vtt`}
          srcLang="en"
          label="English"
          default
        />
        <p>
          Your browser cannot play this video.{' '}
          <a href={`${mediaPath}/transcript.html`}>Read the transcript</a>.
        </p>
      </video>
      <div className="demo-video-details">
        <p id="demo-video-disclosure">
          Synthetic data. Simulated call and analysis; no payer was contacted.
        </p>
        <span>English captions</span>
        <a href={`${mediaPath}/transcript.html`}>Read transcript</a>
      </div>
    </section>
  );
}
