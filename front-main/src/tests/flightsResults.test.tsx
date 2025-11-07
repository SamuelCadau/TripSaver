import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom'
import {FlightResults} from "../pages/flightResults";
import {BrowserRouter} from "react-router-dom";
test('render flights result page', async () => {
  render(
    <BrowserRouter>
      <FlightResults />
    </BrowserRouter>
  );
  const errorMessage = await screen.findByText('Paramètres de recherche manquants.');
  expect(errorMessage).toBeInTheDocument();
});
