// Asset: artisan_coffee_cup | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'artisan_coffee_cup',
  name: 'Artisan Coffee Cup',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_beverage', 'customizable_colorway'],
  sceneTags: ['coffee', 'cup', 'latte', 'cafe', 'food', 'beverage', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or serving the coffee cup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cafe_cream',
      options: ['cafe_cream', 'matcha_ceramic', 'espresso_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cupHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasSaucerAndSpoon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLatteArt: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cafe Latte',
      values: { colorway: 'cafe_cream', accentColor: '', cupHeight: 0.30, hasSaucerAndSpoon: true, hasLatteArt: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Espresso Shot',
      values: { colorway: 'espresso_obsidian', accentColor: '', cupHeight: 0.24, hasSaucerAndSpoon: false, hasLatteArt: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Matcha Mug Set',
      values: { colorway: 'matcha_ceramic', accentColor: '', cupHeight: 0.38, hasSaucerAndSpoon: true, hasLatteArt: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Mocha Glow',
      values: { colorway: 'espresso_obsidian', accentColor: '#FF9E2C', cupHeight: 0.32, hasSaucerAndSpoon: true, hasLatteArt: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Matcha Mug Bare',
      values: { colorway: 'matcha_ceramic', accentColor: '#D4A24C', cupHeight: 0.34, hasSaucerAndSpoon: false, hasLatteArt: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'glazed_butter_croissant',
    'ceramic_espresso_pot',
    'cinnamon_roll_plate',
    'glass_sugar_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cafe_cream', 'matcha_ceramic', 'espresso_obsidian'], 'cafe_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cupHeight = clamp(options.cupHeight, 0.24, 0.38, 0.30);
  const hasSaucerAndSpoon = options.hasSaucerAndSpoon !== undefined ? Boolean(options.hasSaucerAndSpoon) : true;
  const hasLatteArt = options.hasLatteArt !== undefined ? Boolean(options.hasLatteArt) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cupHeight, hasSaucerAndSpoon, hasLatteArt, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    cafe_cream:        { ceramic: '#F6EFE2', sleeve: '#8C5A36', trim: '#D4A24C', coffee: '#4A2B18', foam: '#FFF6E8', steam: '#FFE6C2' },
    matcha_ceramic:    { ceramic: '#799E76', sleeve: '#5E422C', trim: '#E0B55A', coffee: '#5D7B3B', foam: '#F4F8EA', steam: '#DDF2C8' },
    espresso_obsidian: { ceramic: '#323740', sleeve: '#6B4226', trim: '#D8A852', coffee: '#3B2012', foam: '#F5E4CC', steam: '#FFBA66' }
  };
  const pal = PALETTES[colorway] || PALETTES.cafe_cream;
  const trimHex = resolveHex(accentColor, pal.trim);
  const steamHex = resolveHex(accentColor, pal.steam);

  const S = scaleVal;
  const cupH = cupHeight * S;
  const saucerH = hasSaucerAndSpoon ? 0.034 * S : 0;
  const cupBaseY = hasSaucerAndSpoon ? 0.016 * S : 0;
  const rFoot = 0.088 * S;
  const rBelly = 0.122 * S;
  const rTop = 0.130 * S;
  const wallT = 0.016 * S;
  const rSaucer = rTop * 1.62;
  const coffeeY = cupBaseY + cupH * 0.84;

  const L = strictLayout({
    S, cupH, saucerH, cupBaseY, rFoot, rBelly, rTop, wallT, rSaucer, coffeeY,
    hasSaucerAndSpoon, hasLatteArt
  });

  const evalCupOuterR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.cupBaseY) / L.cupH));
    if (u <= 0.14) return L.rFoot + (L.rBelly * 0.90 - L.rFoot) * (u / 0.14);
    if (u <= 0.52) return L.rBelly * 0.90 + (L.rBelly - L.rBelly * 0.90) * Math.sin(((u - 0.14) / 0.38) * Math.PI * 0.5);
    return L.rBelly + (L.rTop - L.rBelly) * ((u - 0.52) / 0.48);
  };

  const evalCupInnerR = (y) => Math.max(L.rFoot * 0.5, evalCupOuterR(y) - L.wallT);

  const matCeramic = makeMat('mat_cup_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.24, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.18,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matClayFoot = makeMat('mat_cup_clay_foot', 'stone_mineral', {
    color: '#D5C4AE', roughness: 0.86, metalness: 0.0
  });
  const matSleeve = makeMat('mat_cup_sleeve', 'cloth_accent', {
    color: pal.sleeve, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matTrim = makeMat('mat_cup_trim', 'metal_hardware', {
    color: trimHex, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCoffee = makeMat('mat_cup_coffee', 'organic_skin', {
    color: pal.coffee, roughness: 0.14, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.12
  });
  const matFoam = makeMat('mat_cup_foam', 'organic_skin', {
    color: pal.foam, roughness: 0.72, metalness: 0.0, aoMode: 'warm'
  });
  const matBiscotti = makeMat('mat_cup_biscotti', 'wood_natural', {
    color: '#B67B43', roughness: 0.84, metalness: 0.0, microKind: 'cork'
  });
  const matSugar = makeMat('mat_cup_sugar', 'stone_mineral', {
    color: '#FAF6EE', roughness: 0.88, metalness: 0.02
  });
  const matSteam = makeMat('mat_cup_steam', 'emissive_core', {
    color: steamHex, roughness: 0.36, metalness: 0.0,
    transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false,
    emissive: steamHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: steamHex, dayEmissiveIntensity: 0.16,
    nightEmissive: steamHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cafe_cream;
    const tHex = rHex(applied.accentColor, p.trim);
    const sHex = rHex(applied.accentColor, p.steam);
    if (matByName.mat_cup_ceramic) matByName.mat_cup_ceramic.color.set(p.ceramic);
    if (matByName.mat_cup_sleeve) matByName.mat_cup_sleeve.color.set(p.sleeve);
    if (matByName.mat_cup_trim) matByName.mat_cup_trim.color.set(tHex);
    if (matByName.mat_cup_coffee) matByName.mat_cup_coffee.color.set(p.coffee);
    if (matByName.mat_cup_foam) matByName.mat_cup_foam.color.set(p.foam);
    if (matByName.mat_cup_steam) {
      matByName.mat_cup_steam.color.set(sHex);
      setDayEmissive(matByName.mat_cup_steam, sHex, 0.16);
      setNightEmissive(matByName.mat_cup_steam, sHex, 1.15);
    }
  });

  const cupProfile = [
    [0, L.cupBaseY],
    [L.rFoot * 0.94, L.cupBaseY],
    [L.rFoot, L.cupBaseY + 0.012 * S],
    [L.rBelly * 0.90, L.cupBaseY + L.cupH * 0.14],
    [L.rBelly, L.cupBaseY + L.cupH * 0.44],
    [L.rBelly * 1.02, L.cupBaseY + L.cupH * 0.68],
    [L.rTop, L.cupBaseY + L.cupH * 0.94],
    [L.rTop + 0.005 * S, L.cupBaseY + L.cupH * 0.985],
    [L.rTop - L.wallT * 0.45, L.cupBaseY + L.cupH],
    [L.rTop - L.wallT, L.cupBaseY + L.cupH * 0.97],
    [L.rBelly - L.wallT, L.cupBaseY + L.cupH * 0.50],
    [L.rFoot * 0.78, L.cupBaseY + 0.028 * S],
    [0, L.cupBaseY + 0.024 * S]
  ];
  const cupGeo = makeLatheProfile(cupProfile, 24);
  const cupMesh = markNamedPart(makeMesh('cup_body', cupGeo, matCeramic));
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const footRingGeo = makeLatheProfile([
    [0, L.cupBaseY],
    [L.rFoot * 0.98, L.cupBaseY],
    [L.rFoot * 1.02, L.cupBaseY + 0.014 * S],
    [L.rFoot * 0.88, L.cupBaseY + 0.016 * S],
    [0, L.cupBaseY + 0.008 * S]
  ], 20);
  animGroup.add(makeMesh('cup_foot_ring', footRingGeo, matClayFoot));
  footRingGeo.dispose();

  const rimGoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rTop - 0.002 * S, L.cupBaseY + L.cupH * 0.91],
    [L.rTop + 0.006 * S, L.cupBaseY + L.cupH * 0.925],
    [L.rTop + 0.007 * S, L.cupBaseY + L.cupH * 0.968],
    [L.rTop - 0.001 * S, L.cupBaseY + L.cupH * 0.978]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('cup_rim_gold', rimGoldGeo, matTrim)));
  rimGoldGeo.dispose();

  const handleYTop = L.cupBaseY + L.cupH * 0.78;
  const handleYBot = L.cupBaseY + L.cupH * 0.26;
  const rTopWall = evalCupOuterR(handleYTop);
  const rBotWall = evalCupOuterR(handleYBot);
  const handleOut = L.rTop + 0.072 * S;
  const handlePts = [
    [rTopWall - 0.015 * S, handleYTop, 0],
    [rTopWall + 0.026 * S, handleYTop + 0.012 * S, 0],
    [handleOut, handleYTop - 0.012 * S, 0],
    [handleOut + 0.006 * S, (handleYTop + handleYBot) * 0.52, 0],
    [handleOut - 0.012 * S, handleYBot + 0.022 * S, 0],
    [rBotWall + 0.022 * S, handleYBot - 0.006 * S, 0],
    [rBotWall - 0.015 * S, handleYBot, 0]
  ];
  const handleRadii = [0.017 * S, 0.015 * S, 0.013 * S, 0.012 * S, 0.013 * S, 0.015 * S, 0.017 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 16, 10, {
    profile: 'strap', aspect: 0.62, normalHint: [0, 0, 1]
  });
  animGroup.add(markNamedPart(makeMesh('cup_handle', handleGeo, matCeramic)));
  handleGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.034 * S, 0.009 * S, 1, 2.5));
  const bolsterTop = makeMesh('cup_handle_bolster_top', bolsterGeo, matTrim);
  bolsterTop.position.set(rTopWall + 0.002 * S, handleYTop, 0);
  animGroup.add(bolsterTop);
  const bolsterBot = makeMesh('cup_handle_bolster_bot', bolsterGeo, matTrim);
  bolsterBot.position.set(rBotWall + 0.002 * S, handleYBot, 0);
  animGroup.add(bolsterBot);
  bolsterGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  const thumbRest = makeMesh('cup_handle_thumb_rest', thumbRestGeo, matTrim);
  thumbRest.position.set(rTopWall + 0.036 * S, handleYTop + 0.020 * S, 0);
  thumbRest.rotation.z = -0.22;
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  const bandY0 = L.cupBaseY + L.cupH * 0.25;
  const bandY1 = L.cupBaseY + L.cupH * 0.62;
  const bandGeo = makeLatheProfile([
    [evalCupOuterR(bandY0) - 0.004 * S, bandY0],
    [evalCupOuterR(bandY0) + 0.006 * S, bandY0 + 0.004 * S],
    [evalCupOuterR((bandY0 + bandY1) * 0.5) + 0.007 * S, (bandY0 + bandY1) * 0.5],
    [evalCupOuterR(bandY1) + 0.006 * S, bandY1 - 0.004 * S],
    [evalCupOuterR(bandY1) - 0.004 * S, bandY1]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('cup_waist_band', bandGeo, matSleeve)));
  bandGeo.dispose();

  const trimBandH = 0.009 * S;
  for (const [tag, ty] of [['top', bandY1 - 0.004 * S], ['bot', bandY0 + 0.004 * S]]) {
    const rTr = evalCupOuterR(ty);
    const tGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rTr + 0.002 * S, ty - trimBandH * 0.5],
      [rTr + 0.010 * S, ty - trimBandH * 0.35],
      [rTr + 0.010 * S, ty + trimBandH * 0.35],
      [rTr + 0.002 * S, ty + trimBandH * 0.5]
    ], 24));
    animGroup.add(makeMesh(`cup_band_trim_${tag}`, tGeo, matTrim));
    tGeo.dispose();
  }

  const badgeY = (bandY0 + bandY1) * 0.5;
  const rBadgeZ = evalCupOuterR(badgeY) + 0.008 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.016 * S, 0.012 * S, 1, 2.4));
  const badgeMesh = markNamedPart(makeMesh('cup_front_badge', badgeGeo, matTrim));
  badgeMesh.position.set(0, badgeY, rBadgeZ);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_cup_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.40, w * 0.12, h * 0.17, 0.25, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B2314';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.53, h * 0.25);
    ctx2d.quadraticCurveTo(w * 0.46, h * 0.40, w * 0.47, h * 0.55);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROAST', w * 0.5, h * 0.72, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.18 });
  mountSurfaceDecal('cup_crest_decal', badgeMesh, matCrestDecal, [0.064 * S, 0.064 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.044 * S, 0.016 * S, 0.008 * S, 1, 2.5));
  const backClasp = makeMesh('cup_back_clasp', backClaspGeo, matTrim);
  backClasp.position.set(0, badgeY, -rBadgeZ);
  animGroup.add(backClasp);
  backClaspGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [ri, rx] of [[1, -0.016 * S], [2, 0.016 * S]]) {
    const rv = makeMesh(`cup_back_rivet_${ri}`, rivetGeo, matCeramic);
    rv.position.set(rx, badgeY, -rBadgeZ - 0.007 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const rCoffee = evalCupInnerR(L.coffeeY) + 0.004 * S;
  const coffeeGeo = makeLatheProfile([
    [0, L.coffeeY - 0.018 * S],
    [rCoffee, L.coffeeY - 0.018 * S],
    [rCoffee, L.coffeeY],
    [rCoffee * 0.75, L.coffeeY + 0.003 * S],
    [0, L.coffeeY + 0.004 * S]
  ], 22);
  const coffeeMesh = markNamedPart(makeMesh('cup_coffee_surface', coffeeGeo, matCoffee));
  animGroup.add(coffeeMesh);
  coffeeGeo.dispose();

  const cremaGeo = makeLatheProfile([
    [rCoffee * 0.80, L.coffeeY + 0.001 * S],
    [rCoffee * 0.99, L.coffeeY + 0.002 * S],
    [rCoffee * 0.96, L.coffeeY + 0.008 * S],
    [rCoffee * 0.84, L.coffeeY + 0.005 * S]
  ], 22);
  animGroup.add(makeMesh('cup_crema_ring', cremaGeo, matFoam));
  cremaGeo.dispose();

  if (hasLatteArt) {
    const rFoam = rCoffee * 0.93;
    const foamGeo = makeLatheProfile([
      [0, L.coffeeY + 0.001 * S],
      [rFoam, L.coffeeY + 0.002 * S],
      [rFoam * 0.92, L.coffeeY + 0.011 * S],
      [rFoam * 0.55, L.coffeeY + 0.017 * S],
      [0, L.coffeeY + 0.019 * S]
    ], 22);
    const foamMesh = markNamedPart(makeMesh('cup_foam_dome', foamGeo, matFoam));
    animGroup.add(foamMesh);
    foamGeo.dispose();

    const matLatteDecal = makeCanvasDecal('mat_cup_latte_art', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const grad = ctx2d.createRadialGradient(cx, cy, w * 0.06, cx, cy, w * 0.48);
      grad.addColorStop(0, '#9E683C');
      grad.addColorStop(0.72, '#734522');
      grad.addColorStop(1, '#5A3216');
      ctx2d.fillStyle = grad;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.fillStyle = '#FFF7EA';
      for (const [py, rx, ry] of [[0.64, 0.24, 0.14], [0.48, 0.19, 0.12], [0.34, 0.13, 0.10]]) {
        ctx2d.beginPath();
        ctx2d.ellipse(cx, h * py, w * rx, h * ry, 0, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#FFF7EA';
      ctx2d.beginPath();
      ctx2d.arc(cx - w * 0.06, h * 0.26, w * 0.065, 0, Math.PI * 2);
      ctx2d.arc(cx + w * 0.06, h * 0.26, w * 0.065, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#734522';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, h * 0.20);
      ctx2d.lineTo(cx, h * 0.78);
      ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.02 });
    mountSurfaceDecal('cup_latte_rosette_decal', foamMesh, matLatteDecal, [rFoam * 1.68, rFoam * 1.68], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const puffGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.8, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.1, seed: 5 });
    for (const [pi, ang, rad] of [[1, 0.6, 0.74], [2, 2.1, 0.78], [3, 3.9, 0.72], [4, 5.2, 0.76]]) {
      const puff = makeMesh(`cup_foam_puff_${pi}`, puffGeo, matFoam);
      puff.position.set(Math.cos(ang) * rFoam * rad, L.coffeeY + 0.011 * S, Math.sin(ang) * rFoam * rad);
      puff.rotation.y = ang + (rand() - 0.5) * 0.4;
      animGroup.add(puff);
    }
    puffGeo.dispose();

    const steamBaseY = L.cupBaseY + L.cupH + 0.028 * S;
    const steamSpecs = [
      [1, -0.024 * S, 0.010 * S, 0.135 * S],
      [2,  0.026 * S, -0.012 * S, 0.115 * S]
    ];
    for (const [si, sx, sz, sh] of steamSpecs) {
      const sPts = [
        [sx, steamBaseY, sz],
        [sx + 0.014 * S * (si === 1 ? 1 : -1), steamBaseY + sh * 0.35, sz + 0.008 * S],
        [sx - 0.012 * S * (si === 1 ? 1 : -1), steamBaseY + sh * 0.70, sz - 0.008 * S],
        [sx + 0.006 * S, steamBaseY + sh, sz]
      ];
      const sGeo = makeTaperedTube(sPts, [0.006 * S, 0.012 * S, 0.010 * S, 0.003 * S], 12, 8, {
        profile: 'ribbon', aspect: 0.45, normalHint: [0, 0, 1]
      });
      const sMesh = makeMesh(`cup_steam_wisp_${si}`, sGeo, matSteam, false);
      sMesh.userData.allowFloat = true;
      animGroup.add(sMesh);
      sGeo.dispose();
    }
  }

  if (hasSaucerAndSpoon) {
    const saucerGeo = makeLatheProfile([
      [0, 0],
      [L.rFoot * 1.15, 0],
      [L.rFoot * 1.24, 0.008 * S],
      [L.rSaucer * 0.94, L.saucerH * 0.68],
      [L.rSaucer, L.saucerH],
      [L.rSaucer - 0.012 * S, L.saucerH + 0.004 * S],
      [L.rFoot * 1.08, L.cupBaseY + 0.006 * S],
      [L.rFoot * 1.02, L.cupBaseY],
      [0, L.cupBaseY]
    ], 28);
    animGroup.add(markNamedPart(makeMesh('cup_saucer', saucerGeo, matCeramic)));
    saucerGeo.dispose();

    const saucerGoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rSaucer - 0.014 * S, L.saucerH - 0.001 * S],
      [L.rSaucer + 0.003 * S, L.saucerH - 0.001 * S],
      [L.rSaucer + 0.002 * S, L.saucerH + 0.006 * S],
      [L.rSaucer - 0.015 * S, L.saucerH + 0.006 * S]
    ], 28));
    animGroup.add(makeMesh('saucer_gold_rim', saucerGoldGeo, matTrim));
    saucerGoldGeo.dispose();

    const spoonGroup = new THREE.Group();
    spoonGroup.name = 'saucer_spoon_group';
    const spoonShelfR = L.rBelly + 0.036 * S;
    spoonGroup.position.set(spoonShelfR * 0.68, L.saucerH * 0.88, spoonShelfR * 0.72);
    spoonGroup.rotation.set(0.06, -0.68, 0.08);
    animGroup.add(spoonGroup);

    const spoonHandleGeo = makeTaperedTube(
      [[-0.068 * S, 0, 0], [-0.025 * S, 0.003 * S, 0], [0.028 * S, 0.002 * S, 0]],
      [0.0065 * S, 0.0045 * S, 0.004 * S], 10, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }
    );
    spoonGroup.add(markNamedPart(makeMesh('saucer_spoon_handle', spoonHandleGeo, matTrim)));
    spoonHandleGeo.dispose();

    const spoonBowlGeo = makeSmoothBlob(0.020 * S, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.35, scaleY: 0.34, scaleZ: 0.82, seed: 3
    });
    const spoonBowl = makeMesh('saucer_spoon_bowl', spoonBowlGeo, matTrim);
    spoonBowl.position.set(0.046 * S, 0.001 * S, 0);
    spoonGroup.add(spoonBowl);
    spoonBowlGeo.dispose();

    const spoonFinial = makeMesh('saucer_spoon_finial', new THREE.SphereGeometry(0.008 * S, 8, 6), matTrim);
    spoonFinial.position.set(-0.072 * S, 0.001 * S, 0);
    spoonGroup.add(spoonFinial);

    const sugarGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.6);
    const sugarShelfR = L.rBelly + 0.038 * S;
    const sugar1 = makeMesh('saucer_sugar_cube_1', sugarGeo, matSugar);
    sugar1.position.set(-sugarShelfR * 0.64, L.saucerH * 0.94, sugarShelfR * 0.74);
    sugar1.rotation.set(0.04, 0.42 + (rand() - 0.5) * 0.12, -0.05);
    animGroup.add(sugar1);

    const sugar2 = makeMesh('saucer_sugar_cube_2', sugarGeo, matSugar);
    sugar2.position.set(-sugarShelfR * 0.82, L.saucerH * 0.96, sugarShelfR * 0.52);
    sugar2.rotation.set(-0.04, -0.35 + (rand() - 0.5) * 0.12, 0.05);
    animGroup.add(sugar2);
    sugarGeo.dispose();

    const biscGeo = makeRoundedBox(0.082 * S, 0.020 * S, 0.030 * S, 0.006 * S, 1, 2.3);
    const biscMesh = markNamedPart(makeMesh('saucer_biscotti', biscGeo, matBiscotti));
    biscMesh.position.set(-sugarShelfR * 0.78, L.saucerH * 0.98, -sugarShelfR * 0.58);
    biscMesh.rotation.set(0.05, 0.62 + (rand() - 0.5) * 0.08, -0.06);
    animGroup.add(biscMesh);
    biscGeo.dispose();

    const glazeGeo = makeRoundedBox(0.030 * S, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.3);
    const glazeMesh = makeMesh('saucer_biscotti_glaze', glazeGeo, matCoffee);
    glazeMesh.position.set(0.028 * S, 0, 0);
    biscMesh.add(glazeMesh);
    glazeGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.cupBaseY + L.cupH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_coffee_cup_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}