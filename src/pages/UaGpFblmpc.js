import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowUpRightFromSquare, faCopy, faDownload, faPlay, faSnowflake } from '@fortawesome/free-solid-svg-icons';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import './UaGpFblmpc.scss';

// Experimental data, captions, and figures were migrated from the original
// ua-gp-fblmpc.github.io project (main, b45ca8d index.html). Videos retain their
// original hosting; the paper's numbers and qualifications are preserved.
const PROJECT_ROUTE = '/research/ua-gp-fblmpc';
const TITLE = 'Uncertainty-Aware Learning-Based Model Predictive Control for Field Robot Path Following on Snow and Ice';
const BIBTEX = "@article{dawoodjee2026uncertainty,\n  author  = {Dawoodjee, Ilyas and Zhou, Wenjie and Li, Jiayu and Wang, Jie},\n  title   = {Uncertainty-Aware Learning-Based Model Predictive Control for\n             Field Robot Path Following on Snow and Ice},\n  journal = {IEEE Transactions on Field Robotics},\n  year    = {2026},\n  note    = {Early Access},\n  doi     = {10.1109/TFR.2026.3766845}\n}";
const sections = [['overview', 'Overview'], ['video', 'Video'], ['method', 'Method'], ['setup', 'Field trials'], ['results', 'Results'], ['citation', 'Citation']];

export default function UaGpFblmpc() {
    const { search, key: locationKey } = useLocation();
    const article = useRef(null);
    const [copyStatus, setCopyStatus] = useState('');

    useEffect(() => {
        const previousTitle = document.title;
        const description = document.querySelector('meta[name="description"]');
        const previousDescription = description?.getAttribute('content');
        document.title = `${TITLE} | Robot Autonomy Lab`;
        description?.setAttribute('content', 'Published in IEEE Transactions on Field Robotics (2026). Uncertainty-aware predictive control, adaptive speed, and command filtering for field-robot path following on snow and ice, with videos and experimental results.');
        return () => {
            document.title = previousTitle;
            if (description && previousDescription != null) description.setAttribute('content', previousDescription);
        };
    }, []);

    // Section links use the router query so they do not overwrite the #/ route.
    useEffect(() => {
        const section = new URLSearchParams(search).get('section');
        if (!section) return;
        const frame = window.requestAnimationFrame(() => {
            const target = document.getElementById(section);
            if (!target || !article.current?.contains(target)) return;
            target.scrollIntoView({ behavior: 'auto', block: 'start' });
            target.querySelector('h2')?.focus({ preventScroll: true });
        });
        return () => window.cancelAnimationFrame(frame);
    }, [search, locationKey]);

    async function copyCitation() {
        try {
            await navigator.clipboard.writeText(BIBTEX);
            setCopyStatus('Citation copied.');
        } catch {
            setCopyStatus('Select the citation below to copy it, or download the BibTeX file.');
        }
    }

    return (
        <div className="UaGpFblmpcPage">
            <NavBar />
            <main className="ua-project" ref={article}>
                <header className="project-hero">
                    <Link className="back-link" to="/research"><FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" /> All research</Link>
                    <div className="hero-eyebrow"><FontAwesomeIcon icon={faSnowflake} aria-hidden="true" /> Arctic Exploration <span>UA-GP-FBLMPC</span></div>
                    <p className="publication-status"><span /> Published · IEEE Transactions on Field Robotics · 2026 (Early Access)</p>
                    <h1>{TITLE}</h1>
                    <p className="hero-summary">A learned vehicle model, adaptive speed, and a lightweight command filter help a ground robot follow paths when traction changes.</p>
                    <p className="project-authors"><Link to="/team/ilyas">Ilyas Dawoodjee</Link><span>·</span><Link to="/team/wenjie">Wenjie Zhou</Link><span>·</span><Link to="/team/jiayu">Jiayu Li</Link><span>·</span><Link to="/team">Jie Wang</Link></p>
                    <p className="project-affiliation">Robot Autonomy Lab · University of Manitoba · Winnipeg, Canada</p>
                    <div className="hero-actions">
                        <a className="project-button primary" href="https://ieeexplore.ieee.org/document/11863581" target="_blank" rel="noopener noreferrer">Read the paper <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" /></a>
                        <a className="project-button" href="https://arxiv.org/pdf/2612.44045" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faDownload} aria-hidden="true" /> Paper PDF</a>
                        <Link className="project-button" to={`${PROJECT_ROUTE}?section=video`}><FontAwesomeIcon icon={faPlay} aria-hidden="true" /> Watch field trials</Link>
                        <Link className="citation-link" to={`${PROJECT_ROUTE}?section=citation`}>Cite this work</Link>
                    </div>
                    <p className="project-doi">DOI <a href="https://doi.org/10.1109/TFR.2026.3766845" target="_blank" rel="noopener noreferrer">10.1109/TFR.2026.3766845</a></p>
                </header>
                <nav className="project-sections" aria-label="On this project page">
                    {sections.map(([id, label]) => <Link key={id} to={`${PROJECT_ROUTE}?section=${id}`} aria-current={new URLSearchParams(search).get('section') === id ? 'location' : undefined}>{label}</Link>)}
                </nav>
                <div className="project-content">
<div className="stats">
    <div><b>5.7&ndash;29.7%</b><span>lower tracking errors with the uncertainty-aware objective than with mean-only GP-FBLMPC</span></div>
    <div><b>30.3&ndash;66.7%</b><span>lower tracking errors with speed scheduling at comparable mean commanded speeds</span></div>
    <div><b>3.8&nbsp;mm</b><span>largest estimated exceedance of the &plusmn;0.20&nbsp;m corridor by the full framework on three taught paths</span></div>
    <div><b>176.08&nbsp;m</b><span>taught route, with 37.6% lower lateral RMSE than the base framework</span></div>
  </div>

<section className="block" id="overview">
  <div className="text">
    <p className="kicker">The challenge</p><h2 tabIndex={-1}>Learning to navigate when traction changes</h2>
    <p>On low-traction terrain, the same speed and steering command can produce different vehicle responses as local traction changes or the robot enters a sharp turn. The robot must predict its future response, decide how fast to move, and correct the applied command when the nominal prediction becomes unreliable. The proposed hierarchy addresses these three needs with a learned model whose uncertainty informs both steering and speed, and with a filter on the current command.</p>
  </div>
  <figure className="wide">
    <a href="/research_page_media/ua-gp-fblmpc/fig_overview.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_overview.jpg" alt="Aerial view of the snow-covered field site with the route coloured by commanded speed" width="1672" height="941" loading="lazy" /></a>
    <figcaption><b>Figure 1.</b> Overview of the proposed GP-FBLMPC hierarchy and the outdoor snow-and-ice field setting. Route color indicates the commanded speed from low to high. Callouts identify high-curvature regions and regions of elevated propagated GP uncertainty, where the scheduler can reduce speed. The semi-transparent band denotes the prescribed lateral-error corridor used by the external CLF-CBF command filter. The inset identifies the robot, onboard computer, localization unit, and RTK-GNSS base station.</figcaption>
  </figure>
</section>

<section className="block" id="video">
  <div className="text"><p className="kicker">Watch the field trials</p><h2 tabIndex={-1}>From prediction to motion on snow and ice</h2><p>Outdoor experiments with the Scout Mini in Manitoba, including predefined paths and teach-and-repeat navigation.</p></div><div className="media">
    <video aria-label="Snow-and-ice field trials: project overview video" controls preload="metadata" poster="/research_page_media/ua-gp-fblmpc/poster_field_video.jpg?v=11" playsInline>
      <source src="https://ua-gp-fblmpc.github.io/static/videos/gp_fblmpc_field_video.mp4?v=11" type="video/mp4" />
      Your browser does not support embedded video. <a href="https://ua-gp-fblmpc.github.io/static/videos/gp_fblmpc_field_video.mp4?v=11">Open the field-trials video</a>.
    </video>
  </div>
</section>

<section className="block abstract-section"><details className="supporting-figures"><summary>Read the full paper abstract</summary><div className="supporting-content"><div className="text"><p>Reliable field-robot path following on snow and ice requires accounting for terrain-dependent model mismatch, speed-dependent tracking demands, and lateral excursions under onboard computational constraints. This paper presents a hierarchy combining uncertainty-aware Gaussian process-based feedback-linearized model predictive control (GP-FBLMPC), curvature- and uncertainty-based speed scheduling, and external control Lyapunov function&ndash;control barrier function (CLF-CBF) command filtering.</p><p>GP-induced prediction covariance is propagated over the horizon and incorporated into the MPC objective through a frozen-trajectory trace-gradient correction, which retains the closed-form nominal FBLMPC update while introducing a local first-order penalty on covariance growth. The scheduler adapts forward speed using path curvature and model uncertainty, and the filter modifies the current virtual input to promote convergence and nominal one-step lateral-corridor compliance.</p><p>Field tests on a differential-drive robot covered predefined and teach-and-repeat paths, increased-speed operation, and a 176.08&nbsp;m traversal. In five-run staged comparisons, the uncertainty-aware objective reduced lateral and heading RMSE and maximum absolute errors by 5.7%&ndash;29.7% relative to mean-only GP-FBLMPC. At comparable mean commanded speeds, scheduling reduced these metrics by 30.3%&ndash;66.7% relative to constant-speed operation. In system-level comparisons on three taught paths, the fused-pose estimates for the full framework showed no strict corridor exceedance on Paths&nbsp;1 and&nbsp;2 and a maximum exceedance of 3.8&nbsp;mm on Path&nbsp;3. These results support the proposed hierarchy under the tested snow-and-ice conditions. The external filter provides nominal one-step corridor regulation rather than a robust physical safety guarantee.</p></div></div></details></section>

<section className="block gray" id="method">
  <div className="text">
    <p className="kicker">The approach</p><h2 tabIndex={-1}>Learn the dynamics. Adapt the speed. Filter the command.</h2><ol className="method-cards"><li><span className="method-number">01</span><h3>Uncertainty-aware GP-FBLMPC</h3><p>Two Gaussian process models learn the residual between the nominal feedback-linearized prediction and the measured response. Their mean corrects the prediction, and their covariance is propagated over the horizon and penalized in the MPC objective. A frozen-trajectory trace-gradient approximation keeps the steering update non-iterative and in closed form.</p></li><li><span className="method-number">02</span><h3>Curvature- and uncertainty-based speed adjuster</h3><p>Path curvature and the propagated GP uncertainty are normalized and blended into one scheduling variable. The commanded speed stays near its upper limit when this variable is small and decreases in sharp turns or where the learned model is less certain.</p></li><li><span className="method-number">03</span><h3>External CLF-CBF filter</h3><p>Before execution, a scalar convex filter modifies only the current steering command. A soft CLF term promotes convergence to the path, and a CBF condition keeps the nominal one-step lateral error within the corridor whenever this is feasible within the yaw-rate limit.</p></li></ol>
    
    
    
  </div>
  <figure className="wide">
    <a href="/research_page_media/ua-gp-fblmpc/fig_method.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_method.jpg" alt="Block diagram of the proposed control hierarchy" width="2400" height="2261" loading="lazy" /></a>
    <figcaption><b>Figure 2.</b> Architecture and online signal flow of the proposed hierarchy. The nominal feedback-linearized model and two scalar GP residual models form mean-corrected horizon predictions. The propagated covariances enter the closed-form MPC update, the scheduler maps the curvature and uncertainty ratios to the desired speed, and the external CLF-CBF filter modifies only the current nominal virtual input before inverse feedback linearization and actuation.</figcaption>
  </figure>
  <details className="supporting-figures"><summary>Path-error geometry</summary><div className="supporting-content"><figure className="narrow">
    <a href="/research_page_media/ua-gp-fblmpc/fig_error_geometry.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_error_geometry.jpg" alt="Definition of the lateral and heading errors" width="1212" height="816" loading="lazy" /></a>
    <figcaption><b>Figure 3.</b> Path-error geometry. At the closest reference pose, <i>&epsilon;<sub>L</sub></i> is the signed lateral displacement of the robot from the path tangent and <i>&epsilon;<sub>H</sub></i> is the heading difference.</figcaption>
  </figure></div></details>
</section>

<section className="block" id="setup">
  <div className="text">
    <h2 tabIndex={-1}>Field experiments</h2>
    <p>All experiments used an AgileX Scout Mini differential-drive robot on outdoor snow and ice. The controller ran onboard an NVIDIA Jetson AGX Orin in a nominal 10&nbsp;Hz loop, and a Fixposition Vision-RTK2 unit provided the fused pose at 30&nbsp;Hz. The GP models were trained offline and kept fixed during every evaluation run.</p>
    <div className="tablewrap" tabIndex={0} role="region" aria-label="Experimental results table; scroll horizontally for more columns"><table><caption>Experimental comparisons and number of traversals</caption>
      <thead><tr><th scope="col">Experiment</th><th scope="col">Comparison</th><th scope="col">Evaluated traversals</th></tr></thead>
      <tbody>
        <tr><td>Experiment&nbsp;1</td><td>Mean-only vs. uncertainty-aware objective at fixed speed</td><td>Five per controller on each of two predefined paths</td></tr>
        <tr><td>Experiment&nbsp;2</td><td>Constant vs. scheduled speed at comparable mean commands</td><td>Five per controller on each of two predefined paths</td></tr>
        <tr><td>Experiment&nbsp;3</td><td>Base vs. full framework in teach-and-repeat</td><td>One per controller on each of three increased-speed paths and the extended route</td></tr>
      </tbody>
    </table></div>
  </div>
  <details className="supporting-figures"><summary>Reference paths and experimental geometry</summary><div className="supporting-content"><figure className="wide">
    <a href="/research_page_media/ua-gp-fblmpc/fig_paths.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_paths.jpg" alt="Infinity-shaped and long reference paths" width="1800" height="645" loading="lazy" /></a>
    <figcaption><b>Figure 4.</b> Predefined reference paths of Experiments&nbsp;1 and&nbsp;2: the 26.85&nbsp;m infinity path and the 54.71&nbsp;m long path.</figcaption>
  </figure></div></details>
</section>

<section className="block gray" id="results">
  <div className="text">
    <p className="kicker">Experiment 1</p>
    <h2 tabIndex={-1}>Uncertainty-aware objective</h2>
    <p>Both controllers drove at 1.0&nbsp;m/s and differed only in the uncertainty term of the objective. With this term, all four mean error metrics were lower on both paths. The reductions ranged from 20.0% to 29.7% on the infinity path and from 5.7% to 28.6% on the long path.</p>
    <div className="tablewrap" tabIndex={0} role="region" aria-label="Experimental results table; scroll horizontally for more columns"><table className="num">
      <caption>Tracking errors at 1.0&nbsp;m/s, mean &plusmn; standard deviation over five runs</caption>
      <thead><tr><th scope="col">Path, controller</th><th scope="col">RMSE lateral (m)</th><th scope="col">RMSE heading (&deg;)</th><th scope="col">Max. lateral (m)</th><th scope="col">Max. heading (&deg;)</th></tr></thead>
      <tbody>
        <tr><td>Infinity, mean-only</td><td>0.15 &plusmn; 0.02</td><td>3.93 &plusmn; 1.52</td><td>0.28 &plusmn; 0.04</td><td>11.12 &plusmn; 4.84</td></tr>
        <tr className="ours"><td>Infinity, uncertainty-aware</td><td><b>0.12 &plusmn; 0.02</b></td><td><b>2.95 &plusmn; 0.62</b></td><td><b>0.21 &plusmn; 0.01</b></td><td><b>7.82 &plusmn; 2.47</b></td></tr>
        <tr className="sep"><td>Long, mean-only</td><td>0.07 &plusmn; 0.01</td><td>2.85 &plusmn; 0.41</td><td>0.29 &plusmn; 0.07</td><td>15.01 &plusmn; 2.20</td></tr>
        <tr className="ours"><td>Long, uncertainty-aware</td><td><b>0.05 &plusmn; 0.00</b></td><td><b>2.36 &plusmn; 0.24</b></td><td><b>0.23 &plusmn; 0.02</b></td><td><b>14.15 &plusmn; 2.14</b></td></tr>
      </tbody>
    </table></div>
  </div>
  <details className="supporting-figures"><summary>Trial-by-trial tracking errors · Figures 5–6</summary><div className="supporting-content"><div className="figgrid">
    <figure>
      <a href="/research_page_media/ua-gp-fblmpc/fig_exp1_infinity.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_exp1_infinity.jpg" alt="Experiment 1 errors on the infinity path" width="1600" height="1187" loading="lazy" /></a>
      <figcaption><b>Figure 5.</b> Trial-wise errors on the infinity path. Red: mean-only objective; blue: uncertainty-aware objective. Horizontal lines show the five-run means.</figcaption>
    </figure>
    <figure>
      <a href="/research_page_media/ua-gp-fblmpc/fig_exp1_long.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_exp1_long.jpg" alt="Experiment 1 errors on the long path" width="1600" height="1187" loading="lazy" /></a>
      <figcaption><b>Figure 6.</b> Trial-wise errors on the long path, shown as in Figure&nbsp;5.</figcaption>
    </figure>
  </div></div></details>
</section>

<section className="block" id="speed-scheduling">
  <div className="text">
    <p className="kicker">Experiment 2</p>
    <h2 tabIndex={-1}>Speed scheduling</h2>
    <p>Both controllers used the same uncertainty-aware objective and differed only in whether the speed was fixed or scheduled between 0.5 and 1.0&nbsp;m/s. The fixed speeds, 0.70&nbsp;m/s on the infinity path and 0.90&nbsp;m/s on the long path, were matched to the mean commands of the scheduled controller, 0.73 and 0.93&nbsp;m/s. Scheduling reduced the errors by 30.3% to 44.4% on the infinity path and by 42.9% to 66.7% on the long path, where the mean peak lateral error decreased from 0.39 to 0.13&nbsp;m.</p>
  </div>
  <div className="row one">
    <div className="clip auto">
      <video className="loop" aria-label="Infinity and long paths with adaptive speed" controls muted loop playsInline preload="none" poster="/research_page_media/ua-gp-fblmpc/poster_exp2_paths.jpg"><source src="https://ua-gp-fblmpc.github.io/static/videos/exp2_paths.mp4" type="video/mp4" /></video>
      <h3>Infinity and long paths with the speed adjuster</h3>
      <p>Aerial footage with the route colored by robot speed. The robot slows down in the turns and speeds up on the straight sections. Playback is 2.5&times; (left) and 4&times; (right).</p>
    </div>
  </div>
  <div className="text">
    <div className="tablewrap" tabIndex={0} role="region" aria-label="Experimental results table; scroll horizontally for more columns"><table className="num">
      <caption>Tracking errors at comparable mean commanded speeds, mean &plusmn; standard deviation over five runs</caption>
      <thead><tr><th scope="col">Path, controller</th><th scope="col">RMSE lateral (m)</th><th scope="col">RMSE heading (&deg;)</th><th scope="col">Max. lateral (m)</th><th scope="col">Max. heading (&deg;)</th></tr></thead>
      <tbody>
        <tr><td>Infinity, constant speed</td><td>0.09 &plusmn; 0.02</td><td>5.20 &plusmn; 2.77</td><td>0.21 &plusmn; 0.05</td><td>17.89 &plusmn; 5.69</td></tr>
        <tr className="ours"><td>Infinity, speed adjusted</td><td><b>0.05 &plusmn; 0.01</b></td><td><b>3.41 &plusmn; 1.34</b></td><td><b>0.13 &plusmn; 0.04</b></td><td><b>12.47 &plusmn; 6.00</b></td></tr>
        <tr className="sep"><td>Long, constant speed</td><td>0.07 &plusmn; 0.02</td><td>4.01 &plusmn; 2.53</td><td>0.39 &plusmn; 0.16</td><td>26.49 &plusmn; 21.14</td></tr>
        <tr className="ours"><td>Long, speed adjusted</td><td><b>0.04 &plusmn; 0.02</b></td><td><b>2.24 &plusmn; 0.77</b></td><td><b>0.13 &plusmn; 0.05</b></td><td><b>12.47 &plusmn; 4.07</b></td></tr>
      </tbody>
    </table></div>
  </div>
  <details className="supporting-figures"><summary>Predictions, tracking errors, and matched speeds · Figures 7–11</summary><div className="supporting-content"><figure className="wide">
    <a href="/research_page_media/ua-gp-fblmpc/fig_exp2_rollout_infinity.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_exp2_rollout_infinity.jpg" alt="Speed-adjusted run on the infinity path" width="2800" height="1400" loading="lazy" /></a>
    <figcaption><b>Figure 7.</b> Representative speed-adjusted run on the infinity path. Top: path colored by speed, and measured lateral and heading errors. Bottom: first-step GP-corrected error predictions with marginal &mu;&nbsp;&plusmn;&nbsp;2&sigma; envelopes, which are not asserted to provide calibrated coverage, and the curvature ratio, uncertainty ratio and desired speed.</figcaption>
  </figure>
  <figure className="wide">
    <a href="/research_page_media/ua-gp-fblmpc/fig_exp2_rollout_long.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_exp2_rollout_long.jpg" alt="Speed-adjusted run on the long path" width="2800" height="1400" loading="lazy" /></a>
    <figcaption><b>Figure 8.</b> Representative speed-adjusted run on the long path, shown as in Figure&nbsp;7. The speed stays near the upper limit on most straight segments and decreases mainly around the turn.</figcaption>
  </figure>
  <div className="figgrid">
    <figure>
      <a href="/research_page_media/ua-gp-fblmpc/fig_exp2_infinity.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_exp2_infinity.jpg" alt="Experiment 2 errors on the infinity path" width="1600" height="1165" loading="lazy" /></a>
      <figcaption><b>Figure 9.</b> Trial-wise errors on the infinity path. Red: constant speed of 0.7&nbsp;m/s; blue: speed adjusted.</figcaption>
    </figure>
    <figure>
      <a href="/research_page_media/ua-gp-fblmpc/fig_exp2_long.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_exp2_long.jpg" alt="Experiment 2 errors on the long path" width="1600" height="1165" loading="lazy" /></a>
      <figcaption><b>Figure 10.</b> Trial-wise errors on the long path. Red: constant speed of 0.9&nbsp;m/s; blue: speed adjusted.</figcaption>
    </figure>
  </div>
  <figure className="wide">
    <a href="/research_page_media/ua-gp-fblmpc/fig_exp2_speed.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_exp2_speed.jpg" alt="Mean commanded speeds of both controllers" width="1800" height="653" loading="lazy" /></a>
    <figcaption><b>Figure 11.</b> Commanded-speed matching on the infinity path (left) and the long path (right).</figcaption>
  </figure>
</div></details></section>

<section className="block gray" id="teach-repeat">
  <div className="text">
    <p className="kicker">Experiment 3</p>
    <h2 tabIndex={-1}>Full framework in teach-and-repeat</h2>
    <p>The base framework, mean-only GP-FBLMPC at a matched constant speed, was compared with the full framework on taught routes. On three paths with speeds up to 1.5&nbsp;m/s, the full framework kept the estimated lateral error within the &plusmn;0.20&nbsp;m corridor on Paths&nbsp;1 and&nbsp;2 and exceeded it by at most 3.8&nbsp;mm on Path&nbsp;3. On the 176.08&nbsp;m route, it reduced the lateral RMSE by 37.60% and the heading RMSE by 13.63%, and the maximum lateral and heading errors by 21.78% and 36.10%. All three modules are added together here, so the improvement is not attributed to any one of them.</p>
  </div>
  <div className="row two">
    <div className="clip">
      <video className="loop" aria-label="Teach-and-repeat on a taught path" controls muted loop playsInline preload="none" poster="/research_page_media/ua-gp-fblmpc/poster_exp3_path.jpg"><source src="https://ua-gp-fblmpc.github.io/static/videos/exp3_path.mp4" type="video/mp4" /></video>
      <h3>Teach-and-repeat on a taught path</h3>
      <p>Aerial footage of a slower run on a taught path, played at 8&times; speed.</p>
    </div>
    <div className="clip">
      <video className="loop" aria-label="Long-distance teach-and-repeat on a 176.08 metre route" controls muted loop playsInline preload="none" poster="/research_page_media/ua-gp-fblmpc/poster_exp3_long.jpg"><source src="https://ua-gp-fblmpc.github.io/static/videos/exp3_long.mp4" type="video/mp4" /></video>
      <h3>176.08&nbsp;m route</h3>
      <p>Aerial view with the route colored by speed, tracking errors and the view from the robot, played at 11&times; speed.</p>
    </div>
  </div>
  <div className="text">
    <div className="tablewrap" tabIndex={0} role="region" aria-label="Experimental results table; scroll horizontally for more columns"><table className="num">
      <caption>Lateral-corridor outcomes from fused-pose estimates, corridor &plusmn;0.20&nbsp;m. Boundary: samples at or beyond the corridor limit.</caption>
      <thead><tr><th scope="col">Path, framework</th><th scope="col">Max. exceedance (m)</th><th scope="col">Boundary samples (%)</th><th scope="col">Boundary time (s)</th></tr></thead>
      <tbody>
        <tr><td>Path 1, base</td><td>0.18</td><td>21.55</td><td>10.29</td></tr>
        <tr className="ours"><td>Path 1, full</td><td><b>0.00</b></td><td><b>0.00</b></td><td><b>0.00</b></td></tr>
        <tr className="sep"><td>Path 2, base</td><td>0.04</td><td>2.05</td><td>1.50</td></tr>
        <tr className="ours"><td>Path 2, full</td><td><b>0.00</b></td><td><b>0.00</b></td><td><b>0.00</b></td></tr>
        <tr className="sep"><td>Path 3, base</td><td>&asymp;0.2</td><td>14.76</td><td>7.77</td></tr>
        <tr className="ours"><td>Path 3, full</td><td><b>0.0038</b></td><td><b>0.91</b></td><td><b>0.53</b></td></tr>
      </tbody>
    </table></div>
  </div>
  <figure className="wide">
    <a href="/research_page_media/ua-gp-fblmpc/fig_exp3_paths.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_exp3_paths.jpg" alt="Base and full frameworks on three taught paths" width="3000" height="1268" loading="lazy" /></a>
    <figcaption><b>Figure 12.</b> Increased-speed teach-and-repeat on three taught paths of 55, 77 and 61&nbsp;m. Top: trajectories estimated from the fused pose, with the full framework colored by speed. Bottom: lateral and heading errors; gray bands mark the &plusmn;0.20&nbsp;m corridor.</figcaption>
  </figure>
  <figure className="wide">
    <a href="/research_page_media/ua-gp-fblmpc/fig_exp3_long.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_exp3_long.jpg" alt="Long-distance teach-and-repeat result" width="2800" height="1483" loading="lazy" /></a>
    <figcaption><b>Figure 13.</b> Long-distance teach-and-repeat on the 176.08&nbsp;m taught path. Top: full-framework trajectory colored by speed, and errors of both frameworks. Bottom: first-step GP-corrected predictions of the full framework, and the curvature ratio, uncertainty ratio and desired speed.</figcaption>
  </figure>
  <details className="supporting-figures"><summary>How the command filter acts · Figure 14</summary><div className="supporting-content"><figure className="narrow">
    <a href="/research_page_media/ua-gp-fblmpc/fig_exp3_filter.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_exp3_filter.jpg" alt="Nominal and filtered virtual input on Path 1" width="1600" height="1038" loading="lazy" /></a>
    <figcaption><b>Figure 14.</b> External filter on Path&nbsp;1: nominal input, filtered input and state-dependent CBF interval. The lower strip marks the updates at which the CBF interval, the yaw-rate limit or the soft CLF term affects the filtering problem.</figcaption>
  </figure></div></details>
</section>

<section className="block" id="computation">
  <div className="text">
    <h2 tabIndex={-1}>Scheduler weights and computation time</h2>
    <p>An offline replay shows how the mean desired speed depends on the weights of curvature and uncertainty; the field tests used 0.6 and 0.4. On the onboard computer, the full framework took 79.87&nbsp;ms per update on average in the increased-speed tests and 70.01&nbsp;ms on the 176.08&nbsp;m route, and 11.14% and 2.18% of the updates exceeded the 100&nbsp;ms control period. The implementation is therefore soft real-time at 10&nbsp;Hz.</p>
  </div>
  <details className="supporting-figures"><summary>Scheduler weights and timing measurements · Figures 15–16</summary><div className="supporting-content"><div className="figgrid">
    <figure>
      <a href="/research_page_media/ua-gp-fblmpc/fig_weights.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_weights.jpg" alt="Mean desired speed for different scheduler weights" width="1600" height="797" loading="lazy" /></a>
      <figcaption><b>Figure 15.</b> Mean desired speed for complementary curvature and uncertainty weights, replayed offline. The dotted line marks the weights used in the field. The replay does not measure closed-loop tracking sensitivity.</figcaption>
    </figure>
    <figure>
      <a href="/research_page_media/ua-gp-fblmpc/fig_timing.jpg" target="_blank" rel="noopener noreferrer"><img src="/research_page_media/ua-gp-fblmpc/fig_timing.jpg" alt="Computation time per control update" width="1800" height="1262" loading="lazy" /></a>
      <figcaption><b>Figure 16.</b> Computation time per update in the five speed-adjusted infinity-path runs of Experiment&nbsp;2. Trial&nbsp;4 contains sustained overruns and is retained in all statistics.</figcaption>
    </figure>
  </div></div></details>
</section>

<section className="block scope-section" id="conclusions">
  <div className="text">
    <p className="kicker">What the evidence supports</p><h2 tabIndex={-1}>Better tracking in the tested winter conditions</h2>
    <p>Propagating the uncertainty of a learned model over the prediction horizon allows it to inform both steering and speed, while the MPC update remains in closed form. In the field tests on snow and ice, the uncertainty-aware objective and the speed scheduler each reduced the mean tracking errors, and the full framework showed smaller estimated lateral excursions on the taught routes. The evidence applies to the tested robot, paths, speeds and snow-and-ice conditions. </p><p className="scope-note"><strong>Scope of the filter.</strong> The external filter regulates the nominal one-step lateral error and is not a robust physical safety guarantee.</p>
  </div>
</section>
                    <section className="block citation-section" id="citation" aria-labelledby="project-citation-title">
                        <div className="text">
                            <p className="kicker">Use this work</p>
                            <div className="citation-heading"><h2 id="project-citation-title" tabIndex={-1}>Citation &amp; resources</h2><button className="project-button" type="button" onClick={copyCitation}><FontAwesomeIcon icon={faCopy} aria-hidden="true" /> Copy BibTeX</button></div>
                            <p>Ilyas Dawoodjee, Wenjie Zhou, Jiayu Li, and Jie Wang. <em>{TITLE}.</em> IEEE Transactions on Field Robotics, 2026 (Early Access).</p>
                            <pre className="bib" tabIndex={0} aria-label="BibTeX citation"><code>{BIBTEX}</code></pre>
                            <p className="copy-status" role="status">{copyStatus}</p>
                            <div className="resource-links"><a href="/research_page_media/ua-gp-fblmpc/dawoodjee2026uncertainty.bib" download>Download BibTeX</a><a href="https://doi.org/10.1109/TFR.2026.3766845" target="_blank" rel="noopener noreferrer">Publisher page ↗</a><a href="https://ua-gp-fblmpc.github.io/" target="_blank" rel="noopener noreferrer">Original project site ↗</a></div>
                        </div>
                    </section>
                    <div className="project-return"><Link className="back-link" to="/research"><FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" /> Explore more RAL research</Link><span>Trustworthy robots for real-world challenges.</span></div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
