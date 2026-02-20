"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
class config {
}
exports.config = config;
config.Port = process.env.PORT || 3001;
config.MongodbCstr = process.env.MONGO_CONNECTIONSTRING || "mongodb://localhost:27017";
config.MongodbCollection = process.env.MONGOCOLLECTION || "anime";
config.Mongodb = process.env.MONGODB || "animeDb";
config.AngularAppURL = process.env.ANGULAR_APP_URL || "http://localhost:4200";
