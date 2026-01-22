exports.handler = async (event) => {
    try {
        console.log('function called')
        const WorldStateParser = (await import('warframe-worldstate-parser')).default
        console.log('library imported')
        // const worldstateData = await fetch('https://content.warframe.com/dynamic/worldState.php')
        const res = await fetch('https://content.warframe.com/dynamic/worldState.php',
            {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
                    'Accept': 'application/json,text/plain,*/*',
                },
            });
        console.log('got response from api')

        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }

        const worldstateData = await res.text();

        if (!worldstateData || worldstateData.length < 10) {
            throw new Error('Empty or invalid worldstate response');
        }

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