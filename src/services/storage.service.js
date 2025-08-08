var ImageKit = require("imagekit");

var imagekit = new ImageKit({
    publicKey : "public_iXV/GLOHoBZmuO4nkhK+S9DJY/0=",
    privateKey : "private_1qlyiolBsB1tQMDe9veM6eZeJbg=",
    urlEndpoint : "https://ik.imagekit.io/jnadwvn73t"
});

async function uploadFile(file, filename) {
    const response = await imagekit.upload({
        file: file,
        fileName: filename
    });

    return response;
}

module.exports = uploadFile;
