// Asset: soy_sauce_bottle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Iconic tapered glass soy sauce dispenser with dual-spout cap, curved heritage label, and optional wooden serving tray + dipping dish.

export const meta = {
  id: 'soy_sauce_bottle',
  name: 'Soy Sauce Bottle',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_condiment', 'customizable_colorway'],
  sceneTags: ['soy_sauce', 'bottle', 'condiment', 'food', 'kitchen', 'tabletop', 'asian_cuisine', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip point on the soy sauce bottle for handheld pickup or tabletop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'low_sodium_green', 'aged_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.35,
      max: 0.90,
      step: 0.05
    },
    bottleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasCoasterAndDish: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red Dispenser Set',
      values: { colorway: 'classic_red', accentColor: '', fillRatio: 0.76, bottleHeight: 0.38, hasCoasterAndDish: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Low-Sodium Bottle',
      values: { colorway: 'low_sodium_green', accentColor: '', fillRatio: 0.45, bottleHeight: 0.30, hasCoasterAndDish: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Aged Reserve Set',
      values: { colorway: 'aged_gold', accentColor: '', fillRatio: 0.90, bottleHeight: 0.48, hasCoasterAndDish: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Izakaya Night Table Set',
      values: { colorway: 'classic_red', accentColor: '#FF9E2C', fillRatio: 0.72, bottleHeight: 0.40, hasCoasterAndDish: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Reserve Bottle Only',
      values: { colorway: 'aged_gold', accentColor: '#C93B4B', fillRatio: 0.65, bottleHeight: 0.42, hasCoasterAndDish: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ramen_noodle_bowl',
    'bamboo_chopstick_set',
    'sushi_platter_tray',
    'ceramic_tea_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
    makeRoundedBox, makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'low_sodium_green', 'aged_gold'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.35, 0.90, 0.76);
  const bottleHeight = clamp(options.bottleHeight, 0.30, 0.48, 0.38);
  const hasCoasterAndDish = options.hasCoasterAndDish !== undefined ? Boolean(options.hasCoasterAndDish) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, bottleHeight, hasCoasterAndDish, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_red: {
      cap: '#C93B4B',
      liquid: '#2A1008',
      paper: '#FFF5E1',
      wood: '#9C6B3F',
      ceramic: '#F3ECE0',
      brass: '#D4A24C',
      cord: '#6E4726',
      glow: '#FF9E2C',
      badge: '#C93B4B'
    },
    low_sodium_green: {
      cap: '#3B8C5A',
      liquid: '#36160B',
      paper: '#F7F5E8',
      wood: '#A6784B',
      ceramic: '#EEF3EC',
      brass: '#B8C4D0',
      cord: '#4A5D46',
      glow: '#6EE7B7',
      badge: '#2E6F40'
    },
    aged_gold: {
      cap: '#C89236',
      liquid: '#1E0B05',
      paper: '#F6E8CC',
      wood: '#6E4726',
      ceramic: '#EAE0D0',
      brass: '#E2B652',
      cord: '#5A3A22',
      glow: '#FFCA3A',
      badge: '#8C2D19'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const trayH = hasCoasterAndDish ? 0.026 * S : 0;
  const trayFloorY = hasCoasterAndDish ? 0.014 * S : 0;
  const trayW = 0.392 * S;
  const trayD = 0.252 * S;
  const trayBorder = 0.016 * S;

  const totalBottleH = bottleHeight * S;
  const bodyH = totalBottleH * 0.72;
  const capH = totalBottleH * 0.28;
  const rBase = 0.084 * S;
  const rBelly = 0.088 * S;
  const rShoulder = 0.052 * S;
  const rNeck = 0.036 * S;
  const rCap = 0.044 * S;
  const bottleX = hasCoasterAndDish ? -0.078 * S : 0;
  const bottleZ = 0;

  const dishX = 0.096 * S;
  const dishZ = -0.014 * S;
  const rDish = 0.068 * S;
  const dishH = 0.034 * S;

  const L = strictLayout({
    S,
    trayH,
    trayFloorY,
    trayW,
    trayD,
    trayBorder,
    totalBottleH,
    bodyH,
    capH,
    rBase,
    rBelly,
    rShoulder,
    rNeck,
    rCap,
    bottleX,
    bottleZ,
    dishX,
    dishZ,
    rDish,
    dishH
  });

  const matGlass = makeMat('mat_soy_glass', 'glass_clear', {
    color: '#EEF8FF',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.40,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matSoyLiquid = makeMat('mat_soy_liquid', 'organic_skin', {
    color: pal.liquid,
    roughness: 0.12,
    metalness: 0.08,
    aoMode: 'warm'
  });
  const matCap = makeMat('mat_soy_cap', 'primary_surface', {
    color: pal.cap,
    roughness: 0.34,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matBore = makeMat('mat_soy_bore', 'secondary_trim', {
    color: '#2A1A14',
    roughness: 0.62,
    metalness: 0.04
  });
  const matBrass = makeMat('mat_soy_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_soy_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cloth'
  });
  const matCord = makeMat('mat_soy_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_soy_tray_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matCeramic = makeMat('mat_soy_ceramic', 'stone_mineral', {
    color: pal.ceramic,
    roughness: 0.42,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matCharmGem = makeMat('mat_soy_charm_gem', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matFrontDecal = makeCanvasDecal('mat_soy_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    const cx = w * 0.5;
    const cy = h * 0.34;
    const hr = 34;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      const px = cx + Math.cos(a) * hr;
      const py = cy + Math.sin(a) * hr;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('醤油', cx, cy + 2, 54);

    ctx2d.fillStyle = '#2A1810';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('SHOYU', cx, h * 0.66, w - 64);

    ctx2d.fillStyle = '#8C5A2B';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('NATURALLY BREWED', cx, h * 0.82, w - 68);
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02 });

  const matBackDecal = makeCanvasDecal('mat_soy_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3A2418';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AGED 180 DAYS', w * 0.5, h * 0.28, w - 36);
    ctx2d.fillStyle = '#6E4726';
    for (let i = 0; i < 3; i++) {
      ctx2d.fillRect(32, h * (0.48 + i * 0.14), w - 64, 6);
    }
  }, { width: 256, height: 192, roughness: 0.80, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_soy_cap) matByName.mat_soy_cap.color.set(p.cap);
    if (matByName.mat_soy_liquid) matByName.mat_soy_liquid.color.set(p.liquid);
    if (matByName.mat_soy_paper) matByName.mat_soy_paper.color.set(p.paper);
    if (matByName.mat_soy_tray_wood) matByName.mat_soy_tray_wood.color.set(p.wood);
    if (matByName.mat_soy_ceramic) matByName.mat_soy_ceramic.color.set(p.ceramic);
    if (matByName.mat_soy_brass) matByName.mat_soy_brass.color.set(p.brass);
    if (matByName.mat_soy_cord) matByName.mat_soy_cord.color.set(p.cord);
    if (matByName.mat_soy_charm_gem) {
      matByName.mat_soy_charm_gem.color.set(gHex);
      setDayEmissive(matByName.mat_soy_charm_gem, gHex, 0.15);
      setNightEmissive(matByName.mat_soy_charm_gem, gHex, 1.35);
    }
  });

  const evalOuterR = (y) => {
    const u = Math.max(0, Math.min(1, y / L.bodyH));
    if (u <= 0.16) {
      const k = u / 0.16;
      return L.rBase + (L.rBelly - L.rBase) * Math.sin(k * Math.PI * 0.5);
    }
    if (u <= 0.84) {
      const k = (u - 0.16) / 0.68;
      return L.rBelly + (L.rShoulder - L.rBelly) * Math.pow(k, 1.08);
    }
    const k = (u - 0.84) / 0.16;
    return L.rShoulder + (L.rNeck - L.rShoulder) * (0.5 - 0.5 * Math.cos(k * Math.PI));
  };

  const bottleGroup = makeGroup('soy_bottle_assembly');
  bottleGroup.position.set(L.bottleX, L.trayFloorY, L.bottleZ);
  animGroup.add(bottleGroup);

  const glassProfile = [[0, 0], [L.rBase * 0.90, 0]];
  for (let i = 0; i <= 14; i++) {
    const y = (i / 14) * L.bodyH;
    glassProfile.push([evalOuterR(y), y]);
  }
  glassProfile.push([L.rNeck * 1.02, L.bodyH + 0.018 * S]);
  glassProfile.push([0, L.bodyH + 0.018 * S]);
  const glassGeo = makeLatheProfile(glassProfile, 22);
  bottleGroup.add(markNamedPart(makeMesh('bottle_outer_glass', glassGeo, matGlass, false)));
  glassGeo.dispose();

  const puntGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rBase * 0.84, 0.002 * S],
    [L.rBase * 0.80, 0.012 * S],
    [0, 0.012 * S]
  ], 18);
  bottleGroup.add(makeMesh('bottle_glass_punt', puntGeo, matGlass, false));
  puntGeo.dispose();

  const liqBotY = 0.015 * S;
  const liqMaxY = L.bodyH * 0.86;
  const liqTopY = liqBotY + (liqMaxY - liqBotY) * fillRatio;
  const liqProfile = [[0, liqBotY]];
  for (let i = 0; i <= 10; i++) {
    const y = liqBotY + (i / 10) * (liqTopY - liqBotY);
    liqProfile.push([Math.max(0.012 * S, evalOuterR(y) - 0.008 * S), y]);
  }
  liqProfile.push([0, liqTopY]);
  const liqGeo = makeLatheProfile(liqProfile, 18);
  bottleGroup.add(markNamedPart(makeMesh('bottle_inner_liquid', liqGeo, matSoyLiquid, false)));
  liqGeo.dispose();

  const rMeniscus = Math.max(0.012 * S, evalOuterR(liqTopY) - 0.0085 * S);
  const meniscusGeo = makeLatheProfile([
    [rMeniscus * 0.74, liqTopY],
    [rMeniscus, liqTopY],
    [rMeniscus, liqTopY + 0.005 * S],
    [rMeniscus * 0.82, liqTopY + 0.003 * S]
  ], 18);
  bottleGroup.add(makeMesh('bottle_liquid_meniscus', meniscusGeo, matSoyLiquid, false));
  meniscusGeo.dispose();

  const labelY0 = L.bodyH * 0.22;
  const labelY1 = L.bodyH * 0.64;
  const labelBandPts = [
    [evalOuterR(labelY0) + 0.0025 * S, labelY0],
    [evalOuterR(labelY0) + 0.0055 * S, labelY0],
    [evalOuterR((labelY0 + labelY1) * 0.5) + 0.0055 * S, (labelY0 + labelY1) * 0.5],
    [evalOuterR(labelY1) + 0.0055 * S, labelY1],
    [evalOuterR(labelY1) + 0.0025 * S, labelY1]
  ];
  const labelBandGeo = makeLatheProfile(labelBandPts, 22);
  const labelBandMesh = markNamedPart(makeMesh('bottle_label_band', labelBandGeo, matPaper));
  bottleGroup.add(labelBandMesh);
  labelBandGeo.dispose();

  const labelH = (labelY1 - labelY0) * 0.84;
  const labelW = labelH * 0.92;
  mountSurfaceDecal('bottle_front_decal', labelBandMesh, matFrontDecal, [labelW, labelH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: bottleGroup
  });
  mountSurfaceDecal('bottle_back_decal', labelBandMesh, matBackDecal, [labelW * 0.78, labelH * 0.66], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: bottleGroup
  });

  const neckRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.96, L.bodyH - 0.006 * S],
    [L.rCap * 1.04, L.bodyH - 0.004 * S],
    [L.rCap * 1.04, L.bodyH + 0.012 * S],
    [L.rNeck * 0.96, L.bodyH + 0.014 * S]
  ], 18));
  bottleGroup.add(markNamedPart(makeMesh('bottle_neck_ring', neckRingGeo, matBrass)));
  neckRingGeo.dispose();

  const capBaseY = L.bodyH + 0.008 * S;
  const capSkirtTopY = capBaseY + L.capH * 0.54;
  const capDomeTopY = capBaseY + L.capH;
  const capSkirtGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, capBaseY],
    [L.rCap, capBaseY],
    [L.rCap * 1.03, capBaseY + L.capH * 0.14],
    [L.rCap * 0.98, capSkirtTopY],
    [L.rCap * 0.86, capBaseY + L.capH * 0.76],
    [L.rCap * 0.56, capBaseY + L.capH * 0.94],
    [0, capDomeTopY]
  ], 20));
  bottleGroup.add(markNamedPart(makeMesh('bottle_cap_skirt', capSkirtGeo, matCap)));
  capSkirtGeo.dispose();

  const capCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, capDomeTopY - 0.006 * S],
    [L.rCap * 0.58, capDomeTopY - 0.006 * S],
    [L.rCap * 0.52, capDomeTopY + 0.008 * S],
    [0, capDomeTopY + 0.010 * S]
  ], 16));
  bottleGroup.add(makeMesh('bottle_cap_crown', capCrownGeo, matCap));
  capCrownGeo.dispose();

  const capButtonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, capDomeTopY + 0.008 * S],
    [L.rCap * 0.28, capDomeTopY + 0.008 * S],
    [L.rCap * 0.24, capDomeTopY + 0.016 * S],
    [0, capDomeTopY + 0.017 * S]
  ], 12));
  bottleGroup.add(makeMesh('bottle_cap_button', capButtonGeo, matBrass));
  capButtonGeo.dispose();

  const ribGeo = makeRoundedBox(0.006 * S, L.capH * 0.42, 0.007 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 + Math.PI / 8;
    const rib = makeMesh(`bottle_cap_rib_${i + 1}`, ribGeo, matCap);
    const rRib = L.rCap * 1.01;
    rib.position.set(Math.sin(ang) * rRib, capBaseY + L.capH * 0.28, Math.cos(ang) * rRib);
    rib.rotation.y = ang;
    bottleGroup.add(rib);
  }
  ribGeo.dispose();

  for (const [tag, dirZ] of [['front', 1], ['back', -1]]) {
    const spoutY0 = capSkirtTopY - 0.004 * S;
    const spoutPts = [
      [0, spoutY0, dirZ * L.rCap * 0.62],
      [0, spoutY0 + L.capH * 0.24, dirZ * L.rCap * 1.18],
      [0, spoutY0 + L.capH * 0.42, dirZ * L.rCap * 1.56]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.014 * S, 0.011 * S, 0.0085 * S], 10, 10, {
      profile: 'round',
      capEnds: true
    });
    bottleGroup.add(markNamedPart(makeMesh(`bottle_spout_${tag}`, spoutGeo, matCap)));
    spoutGeo.dispose();

    const boreGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const bore = makeMesh(`bottle_spout_bore_${tag}`, boreGeo, matBore, false);
    bore.position.set(0, spoutY0 + L.capH * 0.42, dirZ * L.rCap * 1.57);
    bottleGroup.add(bore);
    boreGeo.dispose();
  }

  const cordY = L.bodyH - 0.016 * S;
  const rCord = evalOuterR(cordY) + 0.005 * S;
  const cordPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    cordPts.push([Math.cos(a) * rCord, cordY, Math.sin(a) * rCord]);
  }
  const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 16, 6, { closed: true, profile: 'round' });
  bottleGroup.add(makeMesh('bottle_neck_cord', cordGeo, matCord));
  cordGeo.dispose();

  const charmAng = Math.PI * 0.26;
  const cX = Math.sin(charmAng);
  const cZ = Math.cos(charmAng);
  const knotGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.3);
  const knot = makeMesh('bottle_neck_knot', knotGeo, matCord);
  knot.position.set(cX * (rCord + 0.004 * S), cordY, cZ * (rCord + 0.004 * S));
  knot.rotation.y = charmAng;
  bottleGroup.add(knot);
  knotGeo.dispose();

  const charmY = L.bodyH * 0.76;
  const charmR = Math.max(evalOuterR(cordY), evalOuterR(charmY)) + 0.012 * S;
  const charmStrPts = [
    [cX * (rCord + 0.004 * S), cordY, cZ * (rCord + 0.004 * S)],
    [cX * charmR, (cordY + charmY) * 0.5, cZ * charmR],
    [cX * charmR, charmY, cZ * charmR]
  ];
  const charmStrGeo = makeTaperedTube(charmStrPts, 0.0028 * S, 8, 6, { profile: 'round', capEnds: true });
  bottleGroup.add(makeMesh('bottle_charm_string', charmStrGeo, matCord));
  charmStrGeo.dispose();

  const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.009 * S, 0.004 * S, 1, 2.4));
  const medallion = markNamedPart(makeMesh('bottle_charm_medallion', medallionGeo, matBrass));
  medallion.position.set(cX * charmR, charmY - 0.010 * S, cZ * charmR);
  medallion.rotation.set(0, charmAng, 0.06);
  bottleGroup.add(medallion);
  medallionGeo.dispose();

  const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
  const charmGem = makeMesh('bottle_charm_gem', charmGemGeo, matCharmGem, false);
  charmGem.position.set(cX * (charmR + 0.005 * S), charmY - 0.010 * S, cZ * (charmR + 0.005 * S));
  bottleGroup.add(charmGem);
  charmGemGeo.dispose();

  if (hasCoasterAndDish) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayH - L.trayFloorY, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('serving_tray_base', trayGeo, matWood));
    trayMesh.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.005 * S, 0.012 * S, 0.002 * S, 1, 2.4));
    for (const [ci, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
      const inlay = makeMesh(`tray_corner_inlay_${ci}`, inlayGeo, matBrass);
      inlay.position.set(sx * (L.trayW * 0.5 - L.trayBorder * 0.5), L.trayH + 0.001 * S, sz * (L.trayD * 0.5 - L.trayBorder * 0.5));
      animGroup.add(inlay);
    }
    inlayGeo.dispose();

    const dishGroup = makeGroup('dipping_dish_assembly');
    dishGroup.position.set(L.dishX, L.trayFloorY, L.dishZ);
    animGroup.add(dishGroup);

    const dishGeo = makeLatheProfile([
      [0, 0],
      [L.rDish * 0.62, 0],
      [L.rDish * 0.88, L.dishH * 0.35],
      [L.rDish, L.dishH],
      [L.rDish * 0.88, L.dishH],
      [L.rDish * 0.64, L.dishH * 0.28],
      [0, L.dishH * 0.24]
    ], 20);
    dishGroup.add(markNamedPart(makeMesh('dipping_dish_body', dishGeo, matCeramic)));
    dishGeo.dispose();

    const poolY = L.dishH * 0.58;
    const poolGeo = makeLatheProfile([
      [0, L.dishH * 0.25],
      [L.rDish * 0.62, L.dishH * 0.28],
      [L.rDish * 0.78, poolY],
      [0, poolY]
    ], 18);
    dishGroup.add(markNamedPart(makeMesh('dipping_dish_sauce', poolGeo, matSoyLiquid, false)));
    poolGeo.dispose();

    const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.4));
    const restMesh = markNamedPart(makeMesh('chopstick_rest', restGeo, matCeramic));
    restMesh.position.set(0.095 * S, L.trayFloorY + 0.008 * S, 0.078 * S);
    animGroup.add(restMesh);
    restGeo.dispose();

    for (const [si, zOff, tiltZ] of [[1, 0.073 * S, 0.015], [2, 0.083 * S, -0.012]]) {
      const stickPts = [
        [0.022 * S, L.trayFloorY + 0.020 * S, zOff],
        [0.095 * S, L.trayFloorY + 0.021 * S, zOff],
        [0.166 * S, L.trayFloorY + 0.019 * S, zOff + tiltZ * 0.08 * S]
      ];
      const stickGeo = makeTaperedTube(stickPts, [0.0024 * S, 0.0034 * S, 0.0044 * S], 8, 6, {
        profile: 'round',
        capEnds: true
      });
      animGroup.add(makeMesh(`chopstick_${si}`, stickGeo, matWood));
      stickGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [L.bottleX, L.trayFloorY + L.bodyH * 0.50, L.bottleZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_soy_sauce_main',
    type: hasCoasterAndDish ? 'box' : 'capsule',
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