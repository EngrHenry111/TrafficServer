const trafficEngine = (
  north,
  south,
  east,
  west
) => {

  const lanes = {
    north,
    south,
    east,
    west
  };

  const activeLane =
    Object.keys(lanes).reduce(
      (a, b) =>
      lanes[a] > lanes[b]
        ? a
        : b
    );

  const maxTraffic =
    lanes[activeLane];

  const greenTime =
    Math.min(
      maxTraffic,
      60
    );

  let congestionLevel =
    "Low";

  if (maxTraffic > 30)
    congestionLevel =
      "Medium";

  if (maxTraffic > 60)
    congestionLevel =
      "High";

  return {
    activeLane,
    greenTime,
    congestionLevel
  };
};

export default trafficEngine;