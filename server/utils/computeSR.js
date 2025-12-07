export function computeSR(reactions) {
  const likes = reactions.filter(r => r.type === "like").length;
  const total = reactions.length || 1;
  const srPercent = (likes / total) * 100;

  let bonus, points;

  if (srPercent >= 90) { bonus = "5: 90%+"; points = 5; }
  else if (srPercent >= 87) { bonus = "4: 87-90%"; points = 4; }
  else if (srPercent >= 83) { bonus = "3: 83-87%"; points = 3; }
  else if (srPercent >= 81) { bonus = "2: 81-83%"; points = 2; }
  else { bonus = "1: <81%"; points = -4.5; }

  return { srPercent, bonus, points };
}
    