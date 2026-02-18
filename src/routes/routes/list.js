import { getAllRoutes, getListOfRegions, getListOfSeasons } from '../../models/model.js';

export default async (req, res) => {
    const regions = await getListOfRegions();
    let routes = await getAllRoutes();
    const seasons = await getListOfSeasons();
    const regionParam = req.query.region || 'all';
    const seasonParam = req.query.season || 'all';

    if (regionParam !== 'all') {
        routes = routes.filter(route => route.region === regionParam);
    }

    if (seasonParam !== 'all') {
        routes = routes.filter(route => route.bestSeason === seasonParam);
    }

    res.render('routes/list', { 
        title: 'Scenic Train Routes',
        regions,
        routes,
        seasons
    });
};