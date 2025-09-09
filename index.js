const express = require("express");
const app = express();
const port = 3005;

const data = {
  ships: [
    {
      id: "401",
      name: "MSC Meraviglia",
      type: "Cruise Ship",
      gross_tonnage: "171598",
      year_built: "2017",
      operator: "MSC Cruises",
      home_port: "Valetta",
    },
    {
      id: "402",
      name: "Ever Given",
      type: "Contianer Ship",
      gross_tonnage: "220940",
      year_built: "2018",
      operator: "Evergreen Marine",
      home_port: "Panama City",
    },
    {
      id: "403",
      name: "Queen Mary 2",
      type: "Ocean Liner",
      gross_tonnage: "148528",
      year_built: "2003",
      operator: "Cunard Line",
      home_port: "Southamptom",
    },
    {
      id: "404",
      name: "USS Gerald R. Ford",
      type: "Aircraft Carrier",
      gross_tonnage: "100000",
      year_built: "2017",
      operator: "United States Navy",
      home_port: "Norfolk",
    },
    {
      id: "405",
      name: "Harmony of the Seas",
      type: "Cruise Ship",
      gross_tonnage: "226963",
      year_built: "2016",
      operator: "Royal Caribbean International",
      home_port: "Nassau",
    },
    {
      id: "406",
      name: "Oasis of the Seas",
      type: "Cruise Ship",
      gross_tonnage: "226838",
      year_built: "2009",
      operator: "Royal Caribbean International",
      home_port: "Port Canaveral",
    },
    {
      id: "407",
      name: "HSC Benchijigua Express",
      type: "High-Speed Ferry",
      gross_tonnage: "15545",
      year_built: "2005",
      operator: "Fred. Olsen Express",
      home_port: "San Sebastian de la Gomera",
    },
    {
      id: "408",
      name: "TI Europe",
      type: "Oil Tanker",
      gross_tonnage: "234006",
      year_built: "2002",
      operator: "Euronav",
      home_port: "Antwerp",
    },
    {
      id: "409",
      name: "Symphony of the Seas",
      type: "Cruise Ship",
      gross_tonnage: "228081",
      year_built: "2018",
      operator: "Royal Caribbean International",
      home_port: "Miami",
    },
  ],
};

app.get("/developer", (req, res) => {
  res.status(200).send({ massage: "Robiejun Perjes Col" });
});

app.get("/ships", (req, res) => {
  res.status(200).json(data.ships);
});

app.get("/ships/tonnage/bulk-carriers", (req, res) => {
  const ships = data.ships;
  const ships_tonnage = ships.filter((ships) => ships.gross_tonnage < "150000");
  console.log(ships_tonnage);
  res.status(200).json(ships_tonnage);
});

app.get("/ships/:id", (req, res) => {
  const ships = data.name;
  const ships_id = ships.filter((ships) => ships.name);
});

app.post();
