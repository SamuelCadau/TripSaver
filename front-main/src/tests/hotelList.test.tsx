import { render, screen, act } from '@testing-library/react';
import '@testing-library/jest-dom'
import {BrowserRouter} from "react-router-dom";
import HotelsList from "../pages/hotelsList";

jest.mock("../api/request", () => {
  return jest.fn().mockImplementation(() => ({
    getHotelsByCity: jest.fn().mockResolvedValue({ data: [] }),
  }));
});
test('render flights result page', async () => {
  await act(async () => {
    render(
      <BrowserRouter>
        <HotelsList />
      </BrowserRouter>
    );
  });
  const title1 = await screen.getByTestId('hotelListRender');
  expect(title1).toBeInTheDocument();
  const notice = await screen.findByText(/MAPBOX_API_KEY/);
  expect(notice).toBeInTheDocument();
});
