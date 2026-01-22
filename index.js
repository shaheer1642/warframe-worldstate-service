exports.handler = async (event) => {
    try {
        console.log('function called')
        const WorldStateParser = (await import('warframe-worldstate-parser')).default
        console.log('library imported')
        const worldstateData = await fetch('https://content.warframe.com/dynamic/worldState.php').then((data) => data.text());
        console.log('got response from api')

        const ws = new WorldStateParser(worldstateData);

        console.log(ws);

        const key = event.key

        if (!key) {
            return {
                statusCode: 500,
                body: JSON.stringify({ error: 'No key provided in the payload' }),
            };
        }

        if (key !== 'all' && !ws[key]) {
            return {
                statusCode: 500,
                body: JSON.stringify({ error: `No worldstate exists for ${key}` }),
            };
        }

        return {
            statusCode: 200,
            body: JSON.stringify(key === 'all' ? ws : ws[key]),
        };
    } catch (error) {
        console.error('Error fetching data:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Failed to fetch data' }),
        };
    }
};