// Both horizontal planes use east (+x) and south (+z).
// The sandbox uses 10 m units about 113.9977 E, 22.603425 N.
// Campus Walk uses metres about 113.9975 E, 22.6030 N. The small x-scale
// correction is fitted to its numbered landmark anchors. See research/geo.
const eastScale = 10.0047
const southScale = 10
const eastOffset = 20.56
const southOffset = -47.0645

// These are Three.js world coordinates. Camera presets in views.json are
// ordered as [east, north, altitude] and therefore use -wz for north.
function toWorld(x, z) {
  return [eastScale * x + eastOffset, southScale * z + southOffset]
}

function toNav(wx, wz) {
  return [(wx - eastOffset) / eastScale, (wz - southOffset) / southScale]
}

module.exports={toWorld,toNav}
