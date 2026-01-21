import { render, screen } from '@testing-library/react';
import Page from './page';

describe('Page', () => {
  it('renders without crashing', () => {
    render(<Page />);
    // The default Next.js template usually has Next.js text or logo.
    // We just check if it renders.
    const main = screen.getByRole('main'); // default layout usually has a main
    expect(main).toBeInTheDocument();
  });
});
