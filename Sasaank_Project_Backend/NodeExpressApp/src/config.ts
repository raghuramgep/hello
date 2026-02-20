
export class config {
  static Port=process.env.PORT || 3001
  static MongodbCstr=process.env.MONGO_CONNECTIONSTRING || "mongodb://localhost:27017"
  static MongodbCollection=process.env.MONGOCOLLECTION || "anime"
  static Mongodb=process.env.MONGODB || "animeDb"
  static AngularAppURL=process.env.ANGULAR_APP_URL || "http://localhost:4200" 
}