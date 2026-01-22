const { handler } = require('./index.js');

handler({ key: 'fissures' }).then((res) => {
    console.log(res);
});