// Asset: artisan_wood_cup | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Culinary Drink Prop

export const meta = {
  id: 'artisan_wood_cup',
  name: 'Artisan Wood Cup',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_drink', 'customizable_colorway'],
  sceneTags: ['wood', 'cup', 'mug', 'tankard', 'drink', 'tavern', 'culinary', 'food', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab and pickup anchor for tabletop placement or character hand pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'dark_walnut', 'birch_honey']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cupHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.46,
      step: 0.02
    },
    hasMetalBands: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCarvedHandle: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tavern Oak Cup',
      values: { colorway: 'warm_oak', accentColor: '', cupHeight: 0.36, hasMetalBands: true, hasCarvedHandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Nordic Birch Tumbler',
      values: { colorway: 'birch_honey', accentColor: '', cupHeight: 0.30, hasMetalBands: false, hasCarvedHandle: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Walnut Tankard',
      values: { colorway: 'dark_walnut', accentColor: '', cupHeight: 0.46, hasMetalBands: true, hasCarvedHandle: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Warm Hearth Brew',
      values: { colorway: 'dark_walnut', accentColor: '#FF9E2C', cupHeight: 0.38, hasMetalBands: true, hasCarvedHandle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Carved Kuksa Mug',
      values: { colorway: 'birch_honey', accentColor: '#00E5FF', cupHeight: 0.42, hasMetalBands: false, hasCarvedHandle: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_tavern_pitcher',
    'oak_serving_platter',
    'honey_mead_barrel',
    'hearth_bread_loaf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'dark_walnut', 'birch_honey'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cupHeight = clamp(options.cupHeight, 0.30, 0.46, 0.36);
  const hasMetalBands = options.hasMetalBands !== undefined ? Boolean(options.hasMetalBands) : true;
  const hasCarvedHandle = options.hasCarvedHandle !== undefined ? Boolean(options.hasCarvedHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cupHeight, hasMetalBands, hasCarvedHandle, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    warm_oak:    { wood: '#9C6B3F', darkWood: '#6E4726', metal: '#D4A24C', drink: '#E5942E', foam: '#FFF6E5', garnish: '#7A4222' },
    dark_walnut: { wood: '#6E4726', darkWood: '#482D18', metal: '#8E99A8', drink: '#C96A24', foam: '#F7EBD6', garnish: '#5C331A' },
    birch_honey: { wood: '#C99E67', darkWood: '#8F6438', metal: '#C88D44', drink: '#F0AE38', foam: '#FFF9EE', garnish: '#6E4A24' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const drinkHex = resolveHex(accentColor, pal.drink);

  const S = scaleVal;
  const totalH = cupHeight * S;
  const footH = 0.038 * S;
  const bodyH = totalH - footH;
  const rBase = 0.102 * S;
  const rBelly = 0.128 * S;
  const rRim = 0.112 * S;
  const innerFloorY = footH + 0.018 * S;
  const drinkY = totalH - 0.048 * S;
  const bandLowY = footH + bodyH * 0.24;
  const bandHighY = footH + bodyH * 0.76;
  const emblemY = footH + bodyH * 0.50;

  const L = strictLayout({
    S, totalH, footH, bodyH, rBase, rBelly, rRim,
    innerFloorY, drinkY, bandLowY, bandHighY, emblemY
  });

  const evalOuterR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.footH) / L.bodyH));
    const baseLinear = L.rBase * (1 - u) + L.rRim * u;
    const bellySwell = (L.rBelly - (L.rBase + L.rRim) * 0.5) * Math.sin(u * Math.PI);
    return baseLinear + bellySwell;
  };

  const matWood = makeMat('mat_cup_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matDarkWood = makeMat('mat_cup_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.68, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
  });
  const matMetal = makeMat('mat_cup_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFoam = makeMat('mat_cup_foam', 'organic_skin', {
    color: pal.foam, roughness: 0.58, metalness: 0.0, aoMode: 'warm'
  });
  const matGarnish = makeMat('mat_cup_garnish', 'cloth_accent', {
    color: pal.garnish, roughness: 0.78, metalness: 0.0, microKind: 'bark'
  });
  const matDrink = makeMat('mat_cup_drink', 'emissive_core', {
    color: drinkHex, roughness: 0.12, metalness: 0.08,
    emissive: drinkHex, emissiveIntensity: nightMode ? 0.92 : 0.12,
    dayEmissive: drinkHex, dayEmissiveIntensity: 0.12,
    nightEmissive: drinkHex, nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_cup_gem', 'emissive_core', {
    color: drinkHex, roughness: 0.10, metalness: 0.14,
    emissive: drinkHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: drinkHex, dayEmissiveIntensity: 0.18,
    nightEmissive: drinkHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const dHex = rHex(applied.accentColor, p.drink);
    if (matByName.mat_cup_wood) matByName.mat_cup_wood.color.set(p.wood);
    if (matByName.mat_cup_dark_wood) matByName.mat_cup_dark_wood.color.set(p.darkWood);
    if (matByName.mat_cup_metal) matByName.mat_cup_metal.color.set(p.metal);
    if (matByName.mat_cup_foam) matByName.mat_cup_foam.color.set(p.foam);
    if (matByName.mat_cup_garnish) matByName.mat_cup_garnish.color.set(p.garnish);
    if (matByName.mat_cup_drink) {
      matByName.mat_cup_drink.color.set(dHex);
      setDayEmissive(matByName.mat_cup_drink, dHex, 0.12);
      setNightEmissive(matByName.mat_cup_drink, dHex, 0.92);
    }
    if (matByName.mat_cup_gem) {
      matByName.mat_cup_gem.color.set(dHex);
      setDayEmissive(matByName.mat_cup_gem, dHex, 0.18);
      setNightEmissive(matByName.mat_cup_gem, dHex, 1.25);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase * 1.05, L.footH * 0.35],
    [L.rBase * 1.02, L.footH * 0.85],
    [L.rBase * 0.94, L.footH * 1.15],
    [0, L.footH * 1.15]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('cup_foot_plinth', footGeo, matDarkWood)));
  footGeo.dispose();

  const bodyPts = [[0, L.footH * 0.65], [L.rBase * 0.92, L.footH * 0.65]];
  for (let i = 0; i <= 8; i++) {
    const u = i / 8;
    const y = L.footH + u * (L.bodyH - 0.014 * S);
    bodyPts.push([evalOuterR(y), y]);
  }
  bodyPts.push(
    [L.rRim * 1.03, L.totalH - 0.004 * S],
    [L.rRim * 0.96, L.totalH],
    [L.rRim * 0.86, L.totalH - 0.008 * S],
    [L.rBelly * 0.80, L.footH + L.bodyH * 0.50],
    [L.rBase * 0.76, L.innerFloorY + 0.010 * S],
    [0, L.innerFloorY]
  );
  const bodyGeo = makeLatheProfile(bodyPts, 20);
  animGroup.add(markNamedPart(makeMesh('cup_outer_body', bodyGeo, matWood)));
  bodyGeo.dispose();

  const rimGeo = makeLatheProfile([
    [L.rRim * 0.87, L.totalH - 0.022 * S],
    [L.rRim * 1.055, L.totalH - 0.022 * S],
    [L.rRim * 1.075, L.totalH - 0.008 * S],
    [L.rRim * 1.02, L.totalH + 0.004 * S],
    [L.rRim * 0.90, L.totalH + 0.004 * S],
    [L.rRim * 0.86, L.totalH - 0.008 * S],
    [L.rRim * 0.87, L.totalH - 0.022 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('cup_rim_lip_ring', rimGeo, matDarkWood)));
  rimGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const stavePts = [];
    for (let k = 0; k <= 5; k++) {
      const y = L.footH + 0.010 * S + (k / 5) * (L.bodyH - 0.036 * S);
      const r = evalOuterR(y) - 0.001 * S;
      stavePts.push([ca * r, y, sa * r]);
    }
    const staveGeo = makeTaperedTube(stavePts, 0.0065 * S, 8, 6, { profile: 'round' });
    animGroup.add(makeMesh(`cup_stave_rib_${i + 1}`, staveGeo, matDarkWood));
    staveGeo.dispose();
  }

  const rDrinkEdge = L.rRim * 0.87;
  const drinkGeo = makeLatheProfile([
    [0, L.innerFloorY + 0.006 * S],
    [L.rBase * 0.74, L.innerFloorY + 0.006 * S],
    [rDrinkEdge, L.drinkY],
    [rDrinkEdge * 0.94, L.drinkY + 0.005 * S],
    [0, L.drinkY + 0.002 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('cup_drink_surface', drinkGeo, matDrink, false)));
  drinkGeo.dispose();

  const foamCrownGeo = makeSmoothBlob(rDrinkEdge * 0.76, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.04, scaleY: 0.34, scaleZ: 0.98, seed: 11
  });
  const foamCrown = markNamedPart(makeMesh('cup_foam_crown', foamCrownGeo, matFoam));
  foamCrown.position.set(-0.006 * S, L.drinkY + 0.014 * S, 0.004 * S);
  foamCrown.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
  animGroup.add(foamCrown);
  foamCrownGeo.dispose();

  for (const [pi, px, pz, pr, pyOff] of [
    [1, -0.036, 0.030, 0.032, 0.018],
    [2, 0.038, -0.022, 0.028, 0.016],
    [3, -0.010, -0.040, 0.026, 0.015]
  ]) {
    const puffGeo = makeSmoothBlob(pr * S, {
      wSeg: 10, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 1.1, scaleY: 0.58, scaleZ: 1.0, seed: 20 + pi
    });
    const puff = makeMesh(`cup_foam_puff_${pi}`, puffGeo, matFoam);
    puff.position.set(px * S, L.drinkY + pyOff * S, pz * S);
    puff.rotation.y = rand() * Math.PI * 2;
    animGroup.add(puff);
    puffGeo.dispose();
  }

  const stickPts = [
    [-0.018 * S, L.drinkY - 0.022 * S, -0.010 * S],
    [-0.052 * S, L.totalH - 0.004 * S, -0.024 * S],
    [-0.074 * S, L.totalH + 0.028 * S, -0.034 * S]
  ];
  const stickGeo = makeTaperedTube(stickPts, [0.009 * S, 0.0085 * S, 0.008 * S], 8, 6, { profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('cup_garnish_stick', stickGeo, matGarnish)));
  stickGeo.dispose();

  const rEmblemWall = evalOuterR(L.emblemY);
  const rEmblem = 0.042 * S;
  const emblemGeo = makeLatheProfile([
    [0, -0.010 * S],
    [rEmblem * 0.96, -0.010 * S],
    [rEmblem, 0.006 * S],
    [rEmblem * 0.88, 0.012 * S],
    [0, 0.012 * S]
  ], 16);
  const emblemMesh = markNamedPart(makeMesh('cup_front_emblem', emblemGeo, matDarkWood));
  emblemMesh.rotation.x = Math.PI * 0.5;
  emblemMesh.position.set(0, L.emblemY, rEmblemWall + 0.004 * S);
  animGroup.add(emblemMesh);
  emblemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_cup_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#4A2E16';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.22);
    ctx2d.lineTo(cx + w * 0.16, cy + w * 0.14);
    ctx2d.lineTo(cx - w * 0.16, cy + w * 0.14);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + w * 0.02, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('cup_front_crest_decal', emblemMesh, matCrestDecal, [rEmblem * 1.62, rEmblem * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasMetalBands) {
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [bName, bY] of [['lower', L.bandLowY], ['upper', L.bandHighY]]) {
      const rWall = evalOuterR(bY);
      const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rWall - 0.004 * S, bY - 0.015 * S],
        [rWall + 0.011 * S, bY - 0.013 * S],
        [rWall + 0.012 * S, bY + 0.013 * S],
        [rWall - 0.004 * S, bY + 0.015 * S],
        [rWall - 0.004 * S, bY - 0.015 * S]
      ], 20));
      animGroup.add(markNamedPart(makeMesh(`cup_band_${bName}`, bandGeo, matMetal)));
      bandGeo.dispose();

      for (let ri = 0; ri < 6; ri++) {
        const ang = (ri / 6) * Math.PI * 2 + Math.PI / 6;
        const rRiv = rWall + 0.012 * S;
        const riv = makeMesh(`cup_band_${bName}_rivet_${ri + 1}`, rivetGeo, matMetal);
        riv.position.set(Math.cos(ang) * rRiv, bY, Math.sin(ang) * rRiv);
        animGroup.add(riv);
      }
    }
    rivetGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(rEmblem * 1.02, 0.007 * S, 8, 18);
    const bezel = markNamedPart(makeMesh('cup_emblem_bezel', bezelGeo, matMetal));
    bezel.position.set(0, L.emblemY, rEmblemWall + 0.012 * S);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    const gem = markNamedPart(makeMesh('cup_emblem_gem', gemGeo, matGem, false));
    gem.position.set(0, L.emblemY + rEmblem * 1.02, rEmblemWall + 0.018 * S);
    animGroup.add(gem);
    gemGeo.dispose();
  }

  if (hasCarvedHandle) {
    const rTopWall = evalOuterR(L.bandHighY);
    const rBotWall = evalOuterR(L.bandLowY);
    const handlePts = [
      [rTopWall - 0.012 * S, L.bandHighY, 0],
      [L.rBelly + 0.068 * S, L.bandHighY + 0.010 * S, 0],
      [L.rBelly + 0.088 * S, L.emblemY + 0.020 * S, 0],
      [L.rBelly + 0.084 * S, L.emblemY - 0.032 * S, 0],
      [L.rBelly + 0.062 * S, L.bandLowY - 0.008 * S, 0],
      [rBotWall - 0.012 * S, L.bandLowY, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [
      0.018 * S, 0.019 * S, 0.020 * S, 0.019 * S, 0.018 * S, 0.017 * S
    ], 16, 8, { profile: 'rect', squareness: 0.45, normalHint: [0, 0, 1] });
    animGroup.add(markNamedPart(makeMesh('cup_handle_arch', handleGeo, matWood)));
    handleGeo.dispose();

    const thumbGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.032 * S, 0.008 * S, 2, 2.4);
    const thumb = markNamedPart(makeMesh('cup_handle_thumb_rest', thumbGeo, matDarkWood));
    thumb.position.set(L.rBelly + 0.050 * S, L.bandHighY + 0.024 * S, 0);
    thumb.rotation.z = -0.32;
    animGroup.add(thumb);
    thumbGeo.dispose();

    const mountMat = hasMetalBands ? matMetal : matDarkWood;
    const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.044 * S, 0.042 * S, 0.008 * S, 1, 2.6));
    const mountTop = makeMesh('cup_handle_mount_top', mountGeo, mountMat);
    mountTop.position.set(rTopWall + 0.008 * S, L.bandHighY, 0);
    animGroup.add(mountTop);

    const mountBot = makeMesh('cup_handle_mount_bot', mountGeo, mountMat);
    mountBot.position.set(rBotWall + 0.008 * S, L.bandLowY, 0);
    animGroup.add(mountBot);
    mountGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.totalH * 0.46, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_artisan_wood_cup',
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