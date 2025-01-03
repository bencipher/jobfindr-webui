import ReactGA from 'react-ga4';

export const logFilterUsage = (filters: any) => {
    ReactGA.event({
        category: 'User',
        action: 'Filter Usage',
        label: JSON.stringify(filters), // Convert the filters state to a JSON string
        nonInteraction: true,
    });
};