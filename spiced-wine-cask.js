// Asset: spiced_wine_cask | Pack: holiday | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'spiced_wine_cask',
  name: 'Spiced Wine Cask',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'beverage_dispenser', 'customizable_colorway'],
  sceneTags: ['holiday', 'winter', 'tavern', 'wine', 'cask', 'barrel', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top spice-infusion hatch for mulling sachets or aroma VFX',
    top_stack: 'Top center of closed infusion hatch for stacking small tavern props',
    cup_slot: 'Center of front brass drip tray beneath the pouring spigot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mulled_oak',
      options: ['mulled_oak', 'winter_pine', 'gilded_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caskLength: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.16,
      step: 0.04
    },
    hasSpiceGarnish: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mulled Oak Tavern Cask',
      values: { colorway: 'mulled_oak', accentColor: '', caskLength: 0.92, hasSpiceGarnish: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pine Keg',
      values: { colorway: 'winter_pine', accentColor: '', caskLength: 0.72, hasSpiceGarnish: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Festival Tun',
      values: { colorway: 'gilded_amber', accentColor: '', caskLength: 1.16, hasSpiceGarnish: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Hearthglow Mulled Cask',
      values: { colorway: 'mulled_oak', accentColor: '#FF9E2C', caskLength: 0.96, hasSpiceGarnish: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Cellar Reserve',
      values: { colorway: 'gilded_amber', accentColor: '#FF3B6B', caskLength: 1.08, hasSpiceGarnish: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'mulled_wine_mug',
    'cinnamon_spice_jar',
    'tavern_oak_barstool',
    'brass_warming_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mulled_oak', 'winter_pine', 'gilded_amber'], 'mulled_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caskLength = clamp(options.caskLength, 0.72, 1.16, 0.92);
  const hasSpiceGarnish = options.hasSpiceGarnish !== undefined ? Boolean(options.hasSpiceGarnish) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, caskLength, hasSpiceGarnish, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    mulled_oak:   { wood: '#8E5832', darkWood: '#5A361D', iron: '#383F48', brass: '#D6A146', ceramic: '#F2E7D3', wine: '#7D192B', glow: '#FF9E2C', spice: '#9B4D25', orange: '#E67A2E' },
    winter_pine:  { wood: '#7C5A3C', darkWood: '#433528', iron: '#344148', brass: '#C7A258', ceramic: '#DDE8E4', wine: '#8C1D35', glow: '#FFB14A', spice: '#8E4724', orange: '#E88533' },
    gilded_amber: { wood: '#9E6435', darkWood: '#633819', iron: '#443832', brass: '#E8B84B', ceramic: '#FFF4DE', wine: '#961C2E', glow: '#FF8C24', spice: '#A85226', orange: '#F08A2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.mulled_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const caskLen = caskLength * S;
  const halfLen = caskLen * 0.5;
  const rBelly = 0.34 * S;
  const rHead = 0.265 * S;
  const standH = 0.25 * S;
  const caskCenterY = standH + rBelly;
  const chockZ = halfLen * 0.54;
  const chockThick = 0.072 * S;
  const chockHalfW = rBelly * 0.96;
  const railY = 0.085 * S;
  const dripTrayZ = halfLen + 0.14 * S;
  const dripTrayTopY = 0.19 * S;
  const spigotY = caskCenterY - rHead * 0.42;
  const spigotValveZ = halfLen + 0.085 * S;
  const spoutTipZ = halfLen + 0.155 * S;
  const spoutTipY = spigotY - 0.072 * S;
  const rHatch = 0.115 * S;
  const hatchRimY = caskCenterY + rBelly + 0.032 * S;
  const hatchHingeZ = -rHatch;
  const hatchLidH = 0.044 * S;
  const rMug = 0.052 * S;
  const mugH = 0.132 * S;
  const rLantern = 0.068 * S;
  const lanternX = rBelly + 0.165 * S;
  const lanternY = caskCenterY + 0.01 * S;
  const lanternZ = 0.06 * S;
  const L = strictLayout({
    S, caskLen, halfLen, rBelly, rHead, standH, caskCenterY,
    chockZ, chockThick, chockHalfW, railY,
    dripTrayZ, dripTrayTopY, spigotY, spigotValveZ, spoutTipZ, spoutTipY,
    rHatch, hatchRimY, hatchHingeZ, hatchLidH,
    rMug, mugH, rLantern, lanternX, lanternY, lanternZ,
    hasSpiceGarnish
  });

  const evalBarrelR = (z) => {
    const u = clamp(Math.abs(z) / L.halfLen, 0, 1, 0);
    return L.rBelly - (L.rBelly - L.rHead) * (u * u);
  };

  const matWood = makeMat('mat_cask_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_cask_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_cask_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCeramic = makeMat('mat_mug_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.36, metalness: 0.04
  });
  const matWine = makeMat('mat_spiced_wine', 'secondary_trim', {
    color: pal.wine, roughness: 0.14, metalness: 0.08,
    emissive: pal.wine, emissiveIntensity: nightMode ? 0.42 : 0.06,
    dayEmissive: pal.wine, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.wine, nightEmissiveIntensity: 0.42
  });
  const matGlow = makeMat('mat_hearth_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF2D6', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matSpice = makeMat('mat_cinnamon_bark', 'wood_natural', {
    color: pal.spice, roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'bark'
  });
  const matOrange = makeMat('mat_dried_orange', 'cloth_accent', {
    color: pal.orange, roughness: 0.68, metalness: 0.02
  });
  const matTwine = makeMat('mat_hemp_twine', 'cloth_accent', {
    color: '#C7AE82', roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mulled_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cask_wood) matByName.mat_cask_wood.color.set(p.wood);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.darkWood);
    if (matByName.mat_cask_iron) matByName.mat_cask_iron.color.set(p.iron);
    if (matByName.mat_cask_brass) matByName.mat_cask_brass.color.set(p.brass);
    if (matByName.mat_mug_ceramic) matByName.mat_mug_ceramic.color.set(p.ceramic);
    if (matByName.mat_cinnamon_bark) matByName.mat_cinnamon_bark.color.set(p.spice);
    if (matByName.mat_dried_orange) matByName.mat_dried_orange.color.set(p.orange);
    if (matByName.mat_spiced_wine) {
      matByName.mat_spiced_wine.color.set(p.wine);
      setDayEmissive(matByName.mat_spiced_wine, p.wine, 0.06);
      setNightEmissive(matByName.mat_spiced_wine, p.wine, 0.42);
    }
    if (matByName.mat_hearth_glow) {
      matByName.mat_hearth_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hearth_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_hearth_glow, gHex, 1.45);
    }
  });

  // 1. Primary: Timber Cradle Stand (concave saddle chocks + stretchers + front drip tray)
  const rAtChock = evalBarrelR(L.chockZ);
  const saddlePts = [];
  const arcSteps = 10;
  const saddleHalfSpan = Math.min(L.chockHalfW - 0.03 * S, rAtChock * 0.88);
  saddlePts.push([-L.chockHalfW, 0.0]);
  saddlePts.push([L.chockHalfW, 0.0]);
  saddlePts.push([L.chockHalfW, L.standH + 0.14 * S]);
  for (let i = 0; i <= arcSteps; i++) {
    const t = i / arcSteps;
    const x = saddleHalfSpan * (1 - 2 * t);
    const arcY = L.caskCenterY - Math.sqrt(Math.max(0.0004, rAtChock * rAtChock - x * x)) + 0.010 * S;
    saddlePts.push([x, Math.max(0.08 * S, arcY)]);
  }
  saddlePts.push([-L.chockHalfW, L.standH + 0.14 * S]);

  const chockGeo = makeBeveledExtrude(saddlePts, L.chockThick, 0.010 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const chock = markNamedPart(makeMesh(`cradle_chock_${tag}`, chockGeo, matDarkWood));
    chock.position.set(0, 0, sz * L.chockZ);
    animGroup.add(chock);
  }
  chockGeo.dispose();

  const stretcherGeo = makeRoundedBox(0.056 * S, 0.068 * S, L.chockZ * 2 + L.chockThick * 0.8, 0.012 * S, 1, 2.5);
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.034 * S, 0.11 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`cradle_rail_${sx > 0 ? 'l' : 'r'}`, stretcherGeo, matDarkWood);
    rail.position.set(sx * (L.chockHalfW - 0.065 * S), L.railY, 0);
    animGroup.add(rail);

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`cradle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matIron);
      pad.position.set(sx * (L.chockHalfW - 0.055 * S), 0.017 * S, sz * L.chockZ);
      animGroup.add(pad);
    }
  }
  stretcherGeo.dispose();
  footPadGeo.dispose();

  const crossBraceGeo = makeRoundedBox(L.chockHalfW * 1.65, 0.048 * S, 0.064 * S, 0.010 * S, 1, 2.5);
  const crossBrace = makeMesh('cradle_center_brace', crossBraceGeo, matDarkWood);
  crossBrace.position.set(0, L.railY, 0);
  animGroup.add(crossBrace);
  crossBraceGeo.dispose();

  // Front drip-tray shelf + twin corbel arms
  const trayW = 0.24 * S;
  const trayD = 0.20 * S;
  const trayH = 0.042 * S;
  const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.022 * S, 0.018 * S, 0.008 * S, { upAxis: '+y' });
  const dripTray = markNamedPart(makeMesh('cask_drip_tray', trayGeo, matDarkWood));
  dripTray.position.set(0, L.dripTrayTopY - trayH * 0.5, L.dripTrayZ);
  animGroup.add(dripTray);
  trayGeo.dispose();

  const trayBasinGeo = makeRoundedBox(trayW - 0.048 * S, 0.012 * S, trayD - 0.048 * S, 0.004 * S, 1, 2.4);
  const trayBasin = makeMesh('cask_drip_basin', trayBasinGeo, matBrass);
  trayBasin.position.set(0, L.dripTrayTopY - 0.018 * S, L.dripTrayZ);
  animGroup.add(trayBasin);
  trayBasinGeo.dispose();

  const corbelLen = (L.dripTrayZ - L.chockZ) + 0.04 * S;
  const corbelGeo = makeRoundedBox(0.036 * S, 0.048 * S, corbelLen, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const corbel = makeMesh(`drip_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matDarkWood);
    corbel.position.set(sx * 0.082 * S, L.dripTrayTopY - trayH - 0.014 * S, (L.chockZ + L.dripTrayZ) * 0.5);
    animGroup.add(corbel);
  }
  corbelGeo.dispose();

  // 2. Primary: Bulged Oak Wine Cask Body (watertight lathe aligned along +Z)
  const caskPairs = [];
  const headInset = 0.034 * S;
  const chimeThick = 0.022 * S;
  caskPairs.push([0, -L.halfLen + headInset]);
  caskPairs.push([L.rHead - chimeThick, -L.halfLen + headInset]);
  caskPairs.push([L.rHead - chimeThick, -L.halfLen]);
  const staveSteps = 16;
  for (let i = 0; i <= staveSteps; i++) {
    const u = i / staveSteps;
    const zPos = -L.halfLen + u * L.caskLen;
    caskPairs.push([evalBarrelR(zPos), zPos]);
  }
  caskPairs.push([L.rHead - chimeThick, L.halfLen]);
  caskPairs.push([L.rHead - chimeThick, L.halfLen - headInset]);
  caskPairs.push([0, L.halfLen - headInset]);

  const caskGeo = makeLatheProfile(caskPairs, 28, null, 38);
  const caskMesh = markNamedPart(makeMesh('cask_barrel_body', caskGeo, matWood));
  caskMesh.rotation.x = Math.PI * 0.5;
  caskMesh.position.set(0, L.caskCenterY, 0);
  animGroup.add(caskMesh);
  caskGeo.dispose();

  // 4 Forged Iron Barrel Hoops + 1.5x Domed Brass Rivets
  const hoopFracs = [-0.84, -0.36, 0.36, 0.84];
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [hIdx, frac] of hoopFracs.entries()) {
    const hz = frac * L.halfLen;
    const hw = (Math.abs(frac) > 0.6 ? 0.044 : 0.038) * S;
    const r0 = evalBarrelR(hz - hw * 0.5);
    const r1 = evalBarrelR(hz + hw * 0.5);
    const rMid = evalBarrelR(hz);
    const hThick = 0.010 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [r0 - 0.004 * S, -hw * 0.5],
      [r0 + hThick, -hw * 0.44],
      [rMid + hThick + 0.002 * S, 0],
      [r1 + hThick, hw * 0.44],
      [r1 - 0.004 * S, hw * 0.5],
      [r0 - 0.004 * S, -hw * 0.5]
    ], 26, null, 32));
    const hoop = markNamedPart(makeMesh(`cask_hoop_${hIdx + 1}`, hoopGeo, matIron));
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(0, L.caskCenterY, hz);
    animGroup.add(hoop);
    hoopGeo.dispose();

    const rivetCount = 8;
    for (let ri = 0; ri < rivetCount; ri++) {
      const ang = (ri / rivetCount) * Math.PI * 2 + (hIdx % 2) * (Math.PI / rivetCount);
      if (Math.abs(hz) < L.rHatch + 0.03 * S && Math.sin(ang) > 0.85) continue;
      const rr = rMid + hThick + 0.003 * S;
      const rv = makeMesh(`hoop_${hIdx + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.cos(ang) * rr, L.caskCenterY + Math.sin(ang) * rr, hz);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // Rear Head (-Z) Detail: Cross Batten + Inspection Bung Plug (back_34 polish)
  const rearBattenGeo = makeRoundedBox(L.rHead * 1.48, 0.056 * S, 0.026 * S, 0.008 * S, 1, 2.5);
  const rearBatten = markNamedPart(makeMesh('cask_rear_batten', rearBattenGeo, matDarkWood));
  rearBatten.position.set(0, L.caskCenterY, -(L.halfLen - headInset + 0.008 * S));
  animGroup.add(rearBatten);
  rearBattenGeo.dispose();

  const rearBungGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, 0.024 * S], [0.028 * S, 0.030 * S], [0, 0.030 * S]
  ], 14);
  const rearBung = makeMesh('cask_rear_bung', rearBungGeo, matBrass);
  rearBung.rotation.x = -Math.PI * 0.5;
  rearBung.position.set(0, L.caskCenterY + L.rHead * 0.40, -(L.halfLen - headInset));
  animGroup.add(rearBung);
  rearBungGeo.dispose();

  // Front Head (+Z) Vintage Circular Medallion Crest Decal
  const crestPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.118 * S, 0], [0.118 * S, 0.014 * S], [0.106 * S, 0.018 * S], [0, 0.018 * S]
  ], 24));
  const crestPlate = markNamedPart(makeMesh('cask_front_crest_plate', crestPlateGeo, matBrass));
  crestPlate.rotation.x = Math.PI * 0.5;
  crestPlate.position.set(0, L.caskCenterY + L.rHead * 0.30, L.halfLen - headInset - 0.002 * S);
  animGroup.add(crestPlate);
  crestPlateGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_cask_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#4A2616';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.ellipse(cx + Math.cos(a) * 26, cy - 8 + Math.sin(a) * 26, 16, 6, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SPICED WINE', cx, cy + 54, w * 0.72);
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.fillText('RESERVE 1842', cx, cy + 78, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('cask_front_crest_decal', crestPlate, matCrestDecal, [0.195 * S, 0.195 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Secondary: Front Brass Spigot & Articulated Tap Lever (lever_pivot)
  const spigotBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S],
    [0.056 * S, -0.025 * S],
    [0.056 * S, -0.006 * S],
    [0.030 * S, 0.006 * S],
    [0.024 * S, 0.045 * S],
    [0.032 * S, 0.068 * S],
    [0.032 * S, 0.105 * S],
    [0.022 * S, 0.125 * S],
    [0.020 * S, 0.150 * S],
    [0, 0.150 * S]
  ], 18));
  const spigotBody = markNamedPart(makeMesh('cask_brass_spigot', spigotBodyGeo, matBrass));
  spigotBody.rotation.x = Math.PI * 0.5;
  spigotBody.position.set(0, L.spigotY, L.halfLen - headInset + 0.010 * S);
  animGroup.add(spigotBody);
  spigotBodyGeo.dispose();

  const spoutCurveGeo = makeTaperedTube([
    [0, L.spigotY, L.halfLen - headInset + 0.145 * S],
    [0, L.spigotY - 0.018 * S, L.spoutTipZ],
    [0, L.spoutTipY, L.spoutTipZ]
  ], [0.018 * S, 0.015 * S, 0.013 * S], 10, 12, { capEnds: true });
  const spoutMesh = makeMesh('cask_spigot_spout', spoutCurveGeo, matBrass);
  animGroup.add(spoutMesh);
  spoutCurveGeo.dispose();

  // Warm glowing indicator gem embedded on spigot escutcheon (localized night affordance)
  const tapGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const tapGem = makeMesh('spigot_hearth_gem', tapGemGeo, matGlow, false);
  tapGem.position.set(0, L.spigotY + 0.040 * S, L.halfLen - headInset + 0.018 * S);
  animGroup.add(tapGem);
  tapGemGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.spigotY + 0.028 * S, L.spigotValveZ], {
    role: 'tap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const leverStemGeo = makeLatheProfile([
    [0, -0.012 * S], [0.014 * S, -0.012 * S], [0.011 * S, 0.025 * S],
    [0.018 * S, 0.055 * S], [0.013 * S, 0.095 * S], [0.022 * S, 0.115 * S], [0, 0.125 * S]
  ], 14);
  const leverStem = makeMesh('spigot_lever_handle', leverStemGeo, matBrass);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverCrossGeo = makeRoundedBox(0.095 * S, 0.020 * S, 0.020 * S, 0.008 * S, 1, 2.6);
  const leverCross = makeMesh('spigot_lever_tbar', leverCrossGeo, matDarkWood);
  leverCross.position.set(0, 0.112 * S, 0);
  leverOffset.add(leverCross);
  leverCrossGeo.dispose();

  // Pouring spiced wine stream when tap is opened
  if (openAmount > 0.15) {
    const streamEndY = L.hasSpiceGarnish ? (L.dripTrayTopY + L.mugH * 0.78) : (L.dripTrayTopY - 0.012 * S);
    const streamGeo = makeTaperedTube([
      [0, L.spoutTipY + 0.006 * S, L.spoutTipZ],
      [0, (L.spoutTipY + streamEndY) * 0.5, L.spoutTipZ + 0.004 * S],
      [0, streamEndY, L.spoutTipZ]
    ], [0.009 * S, 0.007 * S, 0.008 * S], 10, 10, { capEnds: true });
    const streamMesh = makeMesh('spiced_wine_stream', streamGeo, matWine, false);
    animGroup.add(streamMesh);
    streamGeo.dispose();
  }

  // 4. Secondary: Top Hinged Spice-Infusion Hatch (lid_pivot at upper-rear rim Z <= 0)
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHatch - 0.022 * S, -0.042 * S],
    [L.rHatch + 0.022 * S, -0.042 * S],
    [L.rHatch + 0.026 * S, 0.005 * S],
    [L.rHatch + 0.014 * S, 0.032 * S],
    [L.rHatch - 0.016 * S, 0.032 * S],
    [L.rHatch - 0.022 * S, -0.010 * S],
    [L.rHatch - 0.022 * S, -0.042 * S]
  ], 24));
  const hatchCollar = markNamedPart(makeMesh('infusion_hatch_collar', collarGeo, matBrass));
  hatchCollar.position.set(0, L.caskCenterY + L.rBelly, 0);
  animGroup.add(hatchCollar);
  collarGeo.dispose();

  const innerWineGeo = makeLatheProfile([
    [0, 0], [L.rHatch - 0.015 * S, 0], [L.rHatch - 0.015 * S, 0.014 * S], [0, 0.016 * S]
  ], 20);
  const innerWine = makeMesh('infusion_mulled_wine_pool', innerWineGeo, matWine, false);
  innerWine.position.set(0, L.hatchRimY - 0.026 * S, 0);
  animGroup.add(innerWine);
  innerWineGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hatchRimY, L.hatchHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hatchLidGeo = makeLatheProfile([
    [0, 0],
    [L.rHatch + 0.012 * S, 0],
    [L.rHatch + 0.016 * S, 0.018 * S],
    [L.rHatch * 0.72, 0.038 * S],
    [0, L.hatchLidH]
  ], 24);
  const hatchLid = markNamedPart(makeMesh('infusion_hatch_lid', hatchLidGeo, matDarkWood));
  hatchLid.position.set(0, 0, L.rHatch);
  lidOffset.add(hatchLid);
  hatchLidGeo.dispose();

  const lidRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHatch - 0.008 * S, 0.004 * S],
    [L.rHatch + 0.018 * S, 0.004 * S],
    [L.rHatch + 0.018 * S, 0.022 * S],
    [L.rHatch - 0.008 * S, 0.022 * S],
    [L.rHatch - 0.008 * S, 0.004 * S]
  ], 24));
  const lidRim = makeMesh('infusion_hatch_rim', lidRimGeo, matBrass);
  lidRim.position.set(0, 0, L.rHatch);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const hingeKnuckleGeo = makeRoundedBox(0.058 * S, 0.024 * S, 0.032 * S, 0.007 * S, 1, 2.5);
  const hingeKnuckle = makeMesh('infusion_hinge_knuckle', hingeKnuckleGeo, matIron);
  hingeKnuckle.position.set(0, 0.006 * S, 0.004 * S);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidPullGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 14);
  const lidPull = makeMesh('infusion_lid_ring', lidPullGeo, matBrass);
  lidPull.rotation.x = Math.PI * 0.35;
  lidPull.position.set(0, L.hatchLidH + 0.008 * S, L.rHatch + 0.038 * S);
  lidOffset.add(lidPull);
  lidPullGeo.dispose();

  // 5. Tertiary & Hero Asymmetry: Cozy Spice Garnish Kit + Hanging Brass Warming Lantern
  if (L.hasSpiceGarnish) {
    // A. Ceramic Mulled-Wine Mug on Front Drip Tray
    const mugGeo = makeLatheProfile([
      [0, 0], [L.rMug * 0.88, 0], [L.rMug, L.mugH * 0.38], [L.rMug * 0.94, L.mugH],
      [L.rMug * 0.82, L.mugH], [L.rMug * 0.80, L.mugH * 0.72], [0, L.mugH * 0.72]
    ], 20);
    const mugMesh = markNamedPart(makeMesh('mulled_wine_mug', mugGeo, matCeramic));
    mugMesh.position.set(0, L.dripTrayTopY - 0.004 * S, L.spoutTipZ);
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const mugHandleGeo = makeTaperedTube([
      [L.rMug * 0.88, L.dripTrayTopY + L.mugH * 0.78, L.spoutTipZ],
      [L.rMug * 1.48, L.dripTrayTopY + L.mugH * 0.65, L.spoutTipZ],
      [L.rMug * 1.46, L.dripTrayTopY + L.mugH * 0.32, L.spoutTipZ],
      [L.rMug * 0.86, L.dripTrayTopY + L.mugH * 0.22, L.spoutTipZ]
    ], 0.009 * S, 12, 8, { capEnds: true });
    const mugHandle = makeMesh('mug_handle', mugHandleGeo, matCeramic);
    animGroup.add(mugHandle);
    mugHandleGeo.dispose();

    const mugWineGeo = makeLatheProfile([
      [0, 0], [L.rMug * 0.80, 0], [L.rMug * 0.80, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const mugWine = makeMesh('mug_wine_fill', mugWineGeo, matWine, false);
    mugWine.position.set(0, L.dripTrayTopY + L.mugH * 0.76, L.spoutTipZ);
    animGroup.add(mugWine);
    mugWineGeo.dispose();

    const mugCinnGeo = makeTaperedTube([
      [-0.018 * S, L.dripTrayTopY + L.mugH * 0.66, L.spoutTipZ - 0.010 * S],
      [-0.044 * S, L.dripTrayTopY + L.mugH * 1.24, L.spoutTipZ - 0.018 * S]
    ], 0.008 * S, 6, 8, { capEnds: true });
    const mugCinn = makeMesh('mug_cinnamon_stick', mugCinnGeo, matSpice);
    animGroup.add(mugCinn);
    mugCinnGeo.dispose();

    // B. Asymmetric Left (+X) Hanging Brass Warming Lantern
    const hookArmGeo = makeTaperedTube([
      [L.chockHalfW - 0.04 * S, L.railY + 0.01 * S, L.lanternZ],
      [L.chockHalfW + 0.09 * S, L.railY + 0.14 * S, L.lanternZ],
      [L.lanternX + 0.02 * S, L.caskCenterY + 0.22 * S, L.lanternZ],
      [L.lanternX, L.lanternY + 0.155 * S, L.lanternZ]
    ], [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], 14, 10, { capEnds: true });
    const hookArm = markNamedPart(makeMesh('lantern_bracket_arm', hookArmGeo, matIron));
    animGroup.add(hookArm);
    hookArmGeo.dispose();

    const lanBaseY = L.lanternY - 0.08 * S;
    const lanTopY = L.lanternY + 0.085 * S;
    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 1.08, 0], [L.rLantern * 0.85, 0.036 * S],
      [L.rLantern * 0.36, 0.052 * S], [0, 0.056 * S]
    ], 16));
    const lanCap = markNamedPart(makeMesh('warming_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(L.lanternX, lanTopY, L.lanternZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 0.85, 0], [L.rLantern * 1.04, 0.028 * S], [0, 0.028 * S]
    ], 16));
    const lanFoot = makeMesh('warming_lantern_base', lanFootGeo, matBrass);
    lanFoot.position.set(L.lanternX, lanBaseY - 0.028 * S, L.lanternZ);
    animGroup.add(lanFoot);
    lanFootGeo.dispose();

    const lanBail = makeStrutBetween(
      'lantern_hang_link',
      [L.lanternX, lanTopY + 0.048 * S, L.lanternZ],
      [L.lanternX, L.lanternY + 0.155 * S, L.lanternZ],
      0.007 * S, matIron, { embed: 0.006 * S, parent: animGroup }
    );
    void lanBail;

    for (let si = 0; si < 4; si++) {
      const a = (si / 4) * Math.PI * 2 + Math.PI * 0.25;
      const sx = L.lanternX + Math.cos(a) * L.rLantern * 0.88;
      const sz = L.lanternZ + Math.sin(a) * L.rLantern * 0.88;
      makeStrutBetween(
        `lantern_cage_bar_${si + 1}`,
        [sx, lanBaseY, sz],
        [sx, lanTopY + 0.004 * S, sz],
        0.0055 * S, matBrass, { embed: 0.006 * S, parent: animGroup }
      );
    }

    const lanGlassGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.78, 0], [L.rLantern * 0.78, lanTopY - lanBaseY], [0, lanTopY - lanBaseY]
    ], 16);
    const lanGlass = makeMesh('warming_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(L.lanternX, lanBaseY, L.lanternZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.015 * S], [0.026 * S, 0.042 * S], [0.012 * S, 0.075 * S], [0, 0.095 * S]
    ], 12);
    const flameCore = markNamedPart(makeMesh('warming_lantern_flame', flameGeo, matGlow, false));
    flameCore.position.set(L.lanternX, lanBaseY + 0.024 * S, L.lanternZ);
    animGroup.add(flameCore);
    flameGeo.dispose();

    // C. Right (-X) Spice Garnish Shelf: Tied Cinnamon Bundle + Dried Orange Slices + Star Anise
    const spiceShelfX = -(L.chockHalfW + 0.035 * S);
    const spiceShelfY = L.railY + 0.068 * S;
    const spiceShelfGeo = makeRoundedBox(0.16 * S, 0.026 * S, 0.24 * S, 0.007 * S, 1, 2.4);
    const spiceShelf = markNamedPart(makeMesh('spice_garnish_shelf', spiceShelfGeo, matDarkWood));
    spiceShelf.position.set(spiceShelfX, spiceShelfY, 0.02 * S);
    animGroup.add(spiceShelf);
    spiceShelfGeo.dispose();

    const stickGeo = makeLatheProfile([
      [0, -0.072 * S], [0.011 * S, -0.072 * S], [0.012 * S, 0], [0.011 * S, 0.072 * S], [0, 0.072 * S]
    ], 10);
    const stickOffsets = [[-0.013, 0.012], [0.013, 0.012], [0.0, 0.032]];
    for (const [ci, [ox, oy]] of stickOffsets.entries()) {
      const stick = makeMesh(`cinnamon_stick_${ci + 1}`, stickGeo, matSpice);
      stick.rotation.x = Math.PI * 0.5;
      stick.rotation.z = (rand() - 0.5) * 0.06;
      stick.position.set(spiceShelfX - 0.018 * S + ox * S, spiceShelfY + 0.013 * S + oy * S, -0.02 * S);
      animGroup.add(stick);
    }
    stickGeo.dispose();

    const twineGeo = new THREE.TorusGeometry(0.025 * S, 0.005 * S, 8, 14);
    const twine = makeMesh('cinnamon_twine_tie', twineGeo, matTwine);
    twine.position.set(spiceShelfX - 0.018 * S, spiceShelfY + 0.032 * S, -0.02 * S);
    animGroup.add(twine);
    twineGeo.dispose();

    const orangePts = [];
    for (let i = 0; i <= 10; i++) {
      const a = (i / 10) * Math.PI;
      orangePts.push([Math.cos(a) * 0.034 * S, Math.sin(a) * 0.034 * S]);
    }
    const orangeGeo = makeBeveledExtrude(orangePts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    for (const [oi, oz, tilt] of [[1, 0.068 * S, -0.22], [2, 0.090 * S, -0.35]]) {
      const slice = makeMesh(`dried_orange_slice_${oi}`, orangeGeo, matOrange);
      slice.position.set(spiceShelfX + 0.018 * S, spiceShelfY + 0.012 * S, oz);
      slice.rotation.set(tilt, 0.35 * oi, 0);
      animGroup.add(slice);
    }
    orangeGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const r = (i % 2 === 0 ? 0.026 : 0.011) * S;
      starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.011 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 });
    const starAnise = makeMesh('star_anise_pod', starGeo, matSpice);
    starAnise.position.set(spiceShelfX - 0.030 * S, spiceShelfY + 0.017 * S, 0.088 * S);
    starAnise.rotation.y = 0.4;
    animGroup.add(starAnise);
    starGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.hatchRimY - 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hatchLidH, L.rHatch], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cup_slot', animGroup, [0, L.dripTrayTopY, L.spoutTipZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_spiced_wine_cask',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}