import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, useLocation } from 'react-router-dom';
import UaGpFblmpc from './UaGpFblmpc';
import ResourceLink from '../components/ResourceLink';
import research from '../data/research.json';

jest.mock('react-router-dom', () => {
    global.TextEncoder = require('util').TextEncoder;
    return jest.requireActual('react-router-dom');
});
jest.mock('../components/NavBar', () => () => null);
jest.mock('../components/Footer', () => () => null);

function Location() {
    const location = useLocation();
    return <span data-testid="location">{location.pathname}{location.search}</span>;
}

function renderProject(entry = '/research/ua-gp-fblmpc') {
    return render(<MemoryRouter initialEntries={[entry]}><UaGpFblmpc /><Location /></MemoryRouter>);
}

beforeEach(() => {
    HTMLElement.prototype.scrollIntoView = jest.fn();
    jest.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => { callback(); return 1; });
    jest.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: jest.fn().mockResolvedValue() } });
});

afterEach(() => jest.restoreAllMocks());

test('the published research card points to the internal project and video section', () => {
    const project = research.researchApplications.find(item => item.id === 'arctic-exploration').projects[0];
    expect(project.status).toMatch(/^Published/);
    const { rerender } = render(<MemoryRouter><ResourceLink href={project.url}>Project page</ResourceLink></MemoryRouter>);
    expect(screen.getByRole('link')).toHaveAttribute('href', '/research/ua-gp-fblmpc');
    expect(screen.getByRole('link')).not.toHaveAttribute('target');
    rerender(<MemoryRouter><ResourceLink href={project.videoUrl}>Watch video</ResourceLink></MemoryRouter>);
    expect(screen.getByRole('link')).toHaveAttribute('href', '/research/ua-gp-fblmpc?section=video');
});

test('external resources retain their original URL and open separately', () => {
    render(<MemoryRouter><ResourceLink href="https://terragp-mpc.github.io/">Project</ResourceLink></MemoryRouter>);
    expect(screen.getByRole('link')).toHaveAttribute('href', 'https://terragp-mpc.github.io/');
    expect(screen.getByRole('link')).toHaveAttribute('target', '_blank');
    expect(screen.getByRole('link')).toHaveAttribute('rel', 'noopener noreferrer');
});

test('section navigation preserves the project route and focuses the destination', () => {
    renderProject();
    fireEvent.click(screen.getByRole('link', { name: 'Watch field trials' }));
    expect(screen.getByTestId('location')).toHaveTextContent('/research/ua-gp-fblmpc?section=video');
    expect(screen.getByRole('heading', { name: 'From prediction to motion on snow and ice' })).toHaveFocus();
    expect(screen.getByRole('link', { name: 'Video', exact: true })).toHaveAttribute('aria-current', 'location');
    fireEvent.click(screen.getByRole('link', { name: 'Video', exact: true }));
    expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalledTimes(2);
});

test('direct video links work and project metadata restores on leaving', () => {
    document.title = 'RAL';
    const { unmount } = renderProject('/research/ua-gp-fblmpc?section=video');
    expect(screen.getByRole('heading', { name: 'From prediction to motion on snow and ice' })).toHaveFocus();
    expect(document.title).toMatch(/Snow and Ice \| Robot Autonomy Lab/);
    unmount();
    expect(document.title).toBe('RAL');
});

test('all figures, result tables, and controlled videos remain available', () => {
    renderProject();
    expect(screen.getAllByRole('figure', { hidden: true })).toHaveLength(16);
    expect(screen.getAllByRole('table', { hidden: true })).toHaveLength(4);
    expect(screen.getByLabelText('Snow-and-ice field trials: project overview video')).toHaveAttribute('controls');
    expect(screen.getByLabelText('Long-distance teach-and-repeat on a 176.08 metre route')).not.toHaveAttribute('autoplay');
    expect(screen.getByText(/soft real-time at 10/)).toBeInTheDocument();
    expect(screen.getByText(/The external filter regulates/)).toHaveTextContent('not a robust physical safety guarantee');
});

test('every embedded project video is served from the lab website', () => {
    renderProject();
    const clips = [
        ['Snow-and-ice field trials: project overview video', 'gp_fblmpc_field_video.mp4'],
        ['Infinity and long paths with adaptive speed', 'exp2_paths.mp4'],
        ['Teach-and-repeat on a taught path', 'exp3_path.mp4'],
        ['Long-distance teach-and-repeat on a 176.08 metre route', 'exp3_long.mp4'],
    ];
    for (const [label, filename] of clips) {
        expect(screen.getByLabelText(label)).toContainHTML(`<source src="/research_page_media/ua-gp-fblmpc/videos/${filename}" type="video/mp4">`);
    }
});

test('citation copying reports success and provides a fallback when copying fails', async () => {
    renderProject();
    fireEvent.click(screen.getByRole('button', { name: 'Copy BibTeX' }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Citation copied.'));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(expect.stringContaining('10.1109/TFR.2026.3766845'));
    navigator.clipboard.writeText.mockRejectedValueOnce(new Error('Clipboard unavailable'));
    fireEvent.click(screen.getByRole('button', { name: 'Copy BibTeX' }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('download the BibTeX file'));
});
