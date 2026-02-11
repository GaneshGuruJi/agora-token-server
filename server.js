const express = require("express");
const cors = require("cors");
const { RtcTokenBuilder, RtcRole } = require("agora-access-token");

const app = express();
app.use(cors());

const APP_ID = "40a2d7b605d84d0980ad8fc99e6963ac";
const APP_CERTIFICATE = "c19b093abbec48be873efc870e4fe8ba";

app.get("/generate-token", (req, res) => {

    const channelName = req.query.channel;
    const uid = parseInt(req.query.uid) || 0;

    if (!channelName) {
        return res.status(400).json({ error: "Channel name required" });
    }

    const role = RtcRole.PUBLISHER;
    const expirationTimeInSeconds = 3600;
    const currentTimestamp = Math.floor(Date.now() / 1000);
    const privilegeExpireTime = currentTimestamp + expirationTimeInSeconds;

    const token = RtcTokenBuilder.buildTokenWithUid(
        APP_ID,
        APP_CERTIFICATE,
        channelName,
        uid,
        role,
        privilegeExpireTime
    );

    return res.json({
        token: token
    });
});

app.listen(3000, () => {
    console.log("Token Server running at http://localhost:3000");
});
