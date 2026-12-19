// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders NeuralNFTMultiSig title', () => {
    render(<App />);
    const titleElement = screen.getByText(/NeuralNFTMultiSig/i);
    expect(titleElement).toBeInTheDocument();
});
