// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("MongoDb_Aggregation");

// Find a document in a collection.
// 1. $group
db.getCollection("Car").aggregate([
    {
        $group: {
            _id: "$model",
            numberOfModel: { $sum: 1 }
        }
    }
])

// 2. $match
db.getCollection("Car").aggregate([
    {
        $match: {
            maker: "Mahindra",
            "engine.cc": { $gte: 2179 }
        }
    }
])

// 3. $Count
db.getCollection("Car").aggregate([
    {
        $match: {
            maker: "Hyundai"
        }
    },
    {
        $count: "numberOfCar"
    }
])

// 4 Count no. of diesel and petrol cars of Hyundai brand
db.getCollection("Car").aggregate([
    {
        $match: {
            maker: "Hyundai"
        }
    },
    {
        $group: {
            _id: "$fuel_type",
            numberOfCar: { $sum: 1 }
        }
    }
])

// 5 $Projection and $Sort
db.getCollection("Car").aggregate([
    {
        $match: {
            maker: "Hyundai",
        },
    },
    {
        $project: {
            _id: 0,
            model: 1,
            maker: 1,
            fuel_type: 1,
        },
    },
    {
        $sort: {
            model: 1,
        },
    },
]);

// 6 Group the cars by maker and then sort based on cout(no. of cars)
db.getCollection("Car").aggregate([
    {
        $group: {
            _id: "$maker",
            numberOfCar: { $sum: 1 }
        }
    },
    {
        $sort: {
            numberOfCar: 1
        }
    }
])