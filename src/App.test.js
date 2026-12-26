// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders PuppeteerPitha title', () => {
    render(<App />);
    const titleElement = screen.getByText(/PuppeteerPitha/i);
    expect(titleElement).toBeInTheDocument();
});
