// Asset: wooden_crows_nest | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'wooden_crows_nest',
  name: 'Wooden Crows Nest',
  pack: 'pirate_cove',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['lookout_tower', 'climbing_ladder', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['pirate', 'crows_nest', 'mast', 'lookout', 'wooden', 'nautical', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Base of the deck plinth facing +Z for lookout crew or dock props',
    roof_mount: 'Center floor inside the crow\'s nest basket for a lookout character or small prop',
    mount_point_1: 'Masthead finial mount above the crow\'s nest for beacons or bird perches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'driftwood_oak',
      options: ['driftwood_oak', 'blackbeard_tar', 'royal_privateer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.8,
      max: 4.6,
      step: 0.2
    },
    nestRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 0.96,
      step: 0.04
    },
    hasLanternAndFlag: {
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
      label: 'Driftwood Lookout Mast',
      values: { colorway: 'driftwood_oak', accentColor: '', mastHeight: 3.6, nestRadius: 0.78, hasLanternAndFlag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tarred Scout Nest',
      values: { colorway: 'blackbeard_tar', accentColor: '', mastHeight: 2.8, nestRadius: 0.64, hasLanternAndFlag: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Privateer Flagship Nest',
      values: { colorway: 'royal_privateer', accentColor: '', mastHeight: 4.6, nestRadius: 0.96, hasLanternAndFlag: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Lantern Watch',
      values: { colorway: 'blackbeard_tar', accentColor: '#FF9E2C', mastHeight: 3.8, nestRadius: 0.80, hasLanternAndFlag: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Signal Nest',
      values: { colorway: 'royal_privateer', accentColor: '#00E5FF', mastHeight: 3.4, nestRadius: 0.88, hasLanternAndFlag: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pirate_ship_wheel',
    'weathered_wooden_pier',
    'pirate_treasure_chest',
    'harbor_rope_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    mountPivotAtLocal, bindAutoSkinByAxis,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['driftwood_oak', 'blackbeard_tar', 'royal_privateer'], 'driftwood_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 2.8, 4.6, 3.6);
  const nestRadius = clamp(options.nestRadius, 0.64, 0.96, 0.78);
  const hasLanternAndFlag = options.hasLanternAndFlag !== undefined ? Boolean(options.hasLanternAndFlag) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, nestRadius, hasLanternAndFlag, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    driftwood_oak:   { wood: '#9C6B3F', darkWood: '#6A4425', cloth: '#C93B4B', rope: '#C8A977', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
    blackbeard_tar:  { wood: '#694932', darkWood: '#422C1D', cloth: '#2B303A', rope: '#B3986E', iron: '#2D323A', brass: '#C4923E', glow: '#FF9E2C' },
    royal_privateer: { wood: '#8B5934', darkWood: '#59361D', cloth: '#2F6FD6', rope: '#D5BB8A', iron: '#434C58', brass: '#E2B34B', glow: '#FFBE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.driftwood_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.22 * S;
  const rPlinth = nestRadius * 1.46 * S;
  const rMastBase = 0.24 * S;
  const rMastMid = 0.18 * S;
  const rMastTop = 0.11 * S;
  const nestFloorY = plinthH + mastHeight * 0.64 * S;
  const floorThick = 0.14 * S;
  const basketH = 0.96 * S;
  const rNest = nestRadius * S;
  const topMastY = plinthH + mastHeight * S + 0.92 * S;
  const yardY = nestFloorY - 0.44 * S;
  const yardHalfW = rNest * 1.62;
  const L = strictLayout({
    S, plinthH, rPlinth, rMastBase, rMastMid, rMastTop,
    nestFloorY, floorThick, basketH, rNest, topMastY, yardY, yardHalfW,
    hasLanternAndFlag
  });

  const matWood = makeMat('mat_nest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_nest_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_nest_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
  });
  const matCloth = makeMat('mat_nest_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_nest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_nest_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_nest_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.driftwood_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_nest_wood) matByName.mat_nest_wood.color.set(p.wood);
    if (matByName.mat_nest_dark_wood) matByName.mat_nest_dark_wood.color.set(p.darkWood);
    if (matByName.mat_nest_cloth) matByName.mat_nest_cloth.color.set(p.cloth);
    if (matByName.mat_nest_rope) matByName.mat_nest_rope.color.set(p.rope);
    if (matByName.mat_nest_iron) matByName.mat_nest_iron.color.set(p.iron);
    if (matByName.mat_nest_brass) matByName.mat_nest_brass.color.set(p.brass);
    if (matByName.mat_nest_lantern_glow) {
      matByName.mat_nest_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_nest_lantern_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_nest_lantern_glow, gHex, 1.65);
    }
  });

  // 1. Deck Plinth Base & Mast Partner Collar
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 1.03, 0],
    [L.rPlinth * 1.04, L.plinthH * 0.25],
    [L.rPlinth, L.plinthH * 0.85],
    [L.rPlinth * 0.95, L.plinthH],
    [0, L.plinthH]
  ], 12);
  const plinthMesh = markNamedPart(makeMesh('crows_nest_deck_plinth', plinthGeo, matDarkWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthBandGeo = new THREE.TorusGeometry(L.rPlinth * 1.01, 0.032 * S, 8, 16);
  const plinthBand = makeMesh('deck_plinth_iron_band', plinthBandGeo, matIron);
  plinthBand.rotation.x = Math.PI * 0.5;
  plinthBand.position.y = L.plinthH * 0.52;
  animGroup.add(plinthBand);
  plinthBandGeo.dispose();

  const partnerGeo = makeLatheProfile([
    [0, L.plinthH - 0.02 * S],
    [L.rMastBase * 1.62, L.plinthH - 0.02 * S],
    [L.rMastBase * 1.54, L.plinthH + 0.14 * S],
    [L.rMastBase * 1.32, L.plinthH + 0.18 * S],
    [0, L.plinthH + 0.18 * S]
  ], 12);
  const partnerCollar = markNamedPart(makeMesh('mast_partner_collar', partnerGeo, matIron));
  animGroup.add(partnerCollar);
  partnerGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const bx = Math.cos(ang);
    const bz = Math.sin(ang);
    makeStrutBetween(
      `mast_base_knee_${i + 1}`,
      [bx * (L.rPlinth * 0.68), L.plinthH - 0.02 * S, bz * (L.rPlinth * 0.68)],
      [bx * (L.rMastBase * 0.82), L.plinthH + 0.54 * S, bz * (L.rMastBase * 0.82)],
      [0.068 * S, 0.056 * S],
      matDarkWood,
      { parent: animGroup, embed: 0.03 * S }
    );
  }

  const coilGeo = new THREE.TorusGeometry(0.18 * S, 0.042 * S, 8, 16);
  for (let c = 0; c < 2; c++) {
    const coil = makeMesh(`deck_rope_coil_${c + 1}`, coilGeo, matRope);
    coil.rotation.x = Math.PI * 0.5;
    coil.position.set(-L.rPlinth * 0.52, L.plinthH + (0.038 + c * 0.055) * S, L.rPlinth * 0.34);
    coil.scale.setScalar(1 - c * 0.12);
    animGroup.add(coil);
  }
  coilGeo.dispose();

  // 2. Primary Tapered Timber Mast & Iron Bands
  const mastGeo = makeLatheProfile([
    [0, L.plinthH - 0.04 * S],
    [L.rMastBase * 1.08, L.plinthH - 0.04 * S],
    [L.rMastBase, L.plinthH + 0.35 * S],
    [L.rMastMid, L.nestFloorY],
    [L.rMastMid * 0.82, L.nestFloorY + L.basketH],
    [L.rMastTop, L.topMastY - 0.14 * S],
    [L.rMastTop * 1.48, L.topMastY - 0.06 * S],
    [L.rMastTop * 1.38, L.topMastY + 0.04 * S],
    [0, L.topMastY + 0.09 * S]
  ], 14);
  const mastMesh = markNamedPart(makeMesh('crows_nest_main_mast', mastGeo, matWood));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 7, 6);
  const mastBandFrac = [0.24, 0.48, 0.82];
  for (const [bi, frac] of mastBandFrac.entries()) {
    const by = L.plinthH + (L.nestFloorY - L.plinthH) * frac;
    const rAtY = L.rMastBase + (L.rMastMid - L.rMastBase) * frac + 0.014 * S;
    const bandGeo = new THREE.TorusGeometry(rAtY, 0.022 * S, 8, 16);
    const band = makeMesh(`mast_iron_band_${bi + 1}`, bandGeo, matIron);
    band.rotation.x = Math.PI * 0.5;
    band.position.y = by;
    animGroup.add(band);
    bandGeo.dispose();
  }

  // 3. Lower Cross-Yardarm & Furled Sail
  const yardGeo = makeLatheProfile([
    [0, -L.yardHalfW],
    [0.052 * S, -L.yardHalfW + 0.04 * S],
    [0.096 * S, -L.yardHalfW * 0.35],
    [0.105 * S, 0],
    [0.096 * S, L.yardHalfW * 0.35],
    [0.052 * S, L.yardHalfW - 0.04 * S],
    [0, L.yardHalfW]
  ], 10);
  const yardMesh = markNamedPart(makeMesh('crows_nest_yardarm', yardGeo, matDarkWood));
  yardMesh.rotation.z = -Math.PI * 0.5;
  yardMesh.position.set(0, L.yardY, L.rMastMid + 0.09 * S);
  animGroup.add(yardMesh);
  yardGeo.dispose();

  const trussMesh = makeMesh('yardarm_iron_truss', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.26 * S, 0.025 * S, 1, 2.5)), matIron);
  trussMesh.position.set(0, L.yardY, L.rMastMid * 0.55);
  animGroup.add(trussMesh);

  const sailRollGeo = makeSmoothBlob(0.11 * S, {
    wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: (L.yardHalfW * 1.48) / (0.11 * S), scaleY: 0.88, scaleZ: 0.92, seed: 11
  });
  const sailRoll = markNamedPart(makeMesh('yardarm_furled_sail', sailRollGeo, matCloth));
  sailRoll.position.set(0, L.yardY - 0.10 * S, L.rMastMid + 0.12 * S);
  animGroup.add(sailRoll);
  sailRollGeo.dispose();

  const lashGeo = new THREE.TorusGeometry(0.105 * S, 0.016 * S, 6, 12);
  for (const [li, lx] of [-0.62, -0.22, 0.22, 0.62].entries()) {
    const lash = makeMesh(`sail_lashing_${li + 1}`, lashGeo, matRope);
    lash.rotation.y = Math.PI * 0.5;
    lash.position.set(lx * L.yardHalfW, L.yardY - 0.05 * S, L.rMastMid + 0.11 * S);
    animGroup.add(lash);
  }
  lashGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `yard_lift_rope_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * L.yardHalfW * 0.84, L.yardY + 0.04 * S, L.rMastMid + 0.09 * S],
      [sgn * (L.rMastTop * 0.85), L.topMastY - 0.34 * S, L.rMastTop * 0.35],
      0.016 * S,
      matRope,
      { parent: animGroup, embed: 0.02 * S }
    );
  }

  // 4. Under-Nest Corbel Brackets & Circular Planked Floor
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    makeStrutBetween(
      `nest_corbel_strut_${i + 1}`,
      [cx * (L.rMastMid * 0.82), L.nestFloorY - 0.44 * S, cz * (L.rMastMid * 0.82)],
      [cx * (L.rNest * 0.86), L.nestFloorY - 0.02 * S, cz * (L.rNest * 0.86)],
      [0.055 * S, 0.048 * S],
      matDarkWood,
      { parent: animGroup, embed: 0.03 * S }
    );
  }

  const floorGeo = makeLatheProfile([
    [0, L.nestFloorY - L.floorThick * 0.5],
    [L.rNest * 0.96, L.nestFloorY - L.floorThick * 0.5],
    [L.rNest * 1.02, L.nestFloorY],
    [L.rNest * 0.99, L.nestFloorY + L.floorThick * 0.5],
    [0, L.nestFloorY + L.floorThick * 0.5]
  ], 16);
  const basketFloor = markNamedPart(makeMesh('crows_nest_floor', floorGeo, matDarkWood));
  animGroup.add(basketFloor);
  floorGeo.dispose();

  // 5. Chunky Tapered Wooden Staves, Iron Hoops & Rim Cap
  const staveCount = 14;
  const staveW = (2 * Math.PI * L.rNest / staveCount) * 0.92;
  const staveGeo = bakeConvexEdgeHighlight(makeRoundedBox(staveW, L.basketH, 0.075 * S, 0.018 * S, 2, 2.4, 1.08));
  const basketBaseY = L.nestFloorY + L.floorThick * 0.35;

  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2;
    const jitterH = (rand() - 0.5) * 0.03 * S;
    const jitterRoll = (rand() - 0.5) * 0.045;
    const rStave = L.rNest * 0.99;
    const stave = makeMesh(`nest_stave_${i + 1}`, staveGeo, i % 3 === 0 ? matDarkWood : matWood);
    stave.position.set(Math.sin(ang) * rStave, basketBaseY + L.basketH * 0.5 + jitterH, Math.cos(ang) * rStave);
    stave.rotation.set(0, ang, 0);
    stave.rotateX(0.11);
    stave.rotateZ(jitterRoll);
    animGroup.add(stave);
  }
  staveGeo.dispose();

  const hoopConfigs = [
    { name: 'nest_hoop_lower', y: basketBaseY + L.basketH * 0.26, r: L.rNest * 1.035, thick: 0.034 * S },
    { name: 'nest_hoop_upper', y: basketBaseY + L.basketH * 0.80, r: L.rNest * 1.095, thick: 0.036 * S }
  ];
  for (const hc of hoopConfigs) {
    const hGeo = new THREE.TorusGeometry(hc.r, hc.thick, 8, 22);
    const hoop = markNamedPart(makeMesh(hc.name, hGeo, matIron));
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.y = hc.y;
    animGroup.add(hoop);
    hGeo.dispose();

    for (let r = 0; r < 8; r++) {
      const rang = (r / 8) * Math.PI * 2;
      const riv = makeMesh(`${hc.name}_rivet_${r + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(rang) * (hc.r + hc.thick * 0.72), hc.y, Math.cos(rang) * (hc.r + hc.thick * 0.72));
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rNest * 1.06, 0.056 * S, 10, 22);
  const rimCap = markNamedPart(makeMesh('crows_nest_top_rim', rimGeo, matDarkWood));
  rimCap.rotation.x = Math.PI * 0.5;
  rimCap.position.y = basketBaseY + L.basketH + 0.015 * S;
  animGroup.add(rimCap);
  rimGeo.dispose();

  // 6. Front Maritime Compass Shield & 512px Civilization Motif Decal
  const shieldMesh = markNamedPart(makeMesh(
    'nest_compass_shield',
    bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.38 * S, 0.056 * S, 0.16 * S, 2, 2.2)),
    matDarkWood
  ));
  shieldMesh.position.set(0, basketBaseY + L.basketH * 0.52, L.rNest * 1.09 + 0.025 * S);
  shieldMesh.rotation.x = 0.11;
  animGroup.add(shieldMesh);

  const matCompassDecal = makeCanvasDecal('mat_nest_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: pal.darkWood, primaryColor: pal.brass, accentColor: pal.cloth
    });
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
  mountSurfaceDecal('nest_compass_motif', shieldMesh, matCompassDecal, [0.30 * S, 0.30 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 7. Side Climbing Ratline Rope Ladder (+X) & Opposite Shroud Stay (-X)
  const ladBotX = L.rPlinth * 0.80;
  const ladTopX = L.rNest * 0.96;
  const ladTopY = L.nestFloorY - 0.04 * S;
  const ladHalfZ = 0.22 * S;
  for (const [si, sz] of [-ladHalfZ, ladHalfZ].entries()) {
    makeStrutBetween(
      `ratline_shroud_${si + 1}`,
      [ladBotX, L.plinthH - 0.02 * S, sz],
      [ladTopX, ladTopY, sz * 0.86],
      0.024 * S,
      matRope,
      { parent: animGroup, embed: 0.025 * S }
    );
  }

  const rungCount = Math.max(6, Math.round((ladTopY - L.plinthH) / (0.34 * S)));
  const rungGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.036 * S, ladHalfZ * 2.15, 0.010 * S, 1, 2.5));
  for (let r = 1; r <= rungCount; r++) {
    const t = r / (rungCount + 1);
    const rx = ladBotX + (ladTopX - ladBotX) * t;
    const ry = L.plinthH + (ladTopY - L.plinthH) * t;
    const rung = makeMesh(`ratline_rung_${r}`, rungGeo, matWood);
    rung.position.set(rx, ry, 0);
    rung.scale.z = 1 - t * 0.14;
    animGroup.add(rung);
  }
  rungGeo.dispose();

  makeStrutBetween(
    'port_shroud_stay',
    [-L.rPlinth * 0.82, L.plinthH - 0.02 * S, 0],
    [-L.rNest * 0.96, ladTopY, 0],
    0.024 * S,
    matRope,
    { parent: animGroup, embed: 0.025 * S }
  );

  // 8. Hero Asymmetric Lantern, Lookout Bell, Spyglass & Skinned Pennant Flag
  if (hasLanternAndFlag) {
    // Cantilevered Hanging Brass Ship Lantern (-X / +Z)
    const jibY = basketBaseY + L.basketH + 0.56 * S;
    const lanX = -L.rNest * 0.82;
    const lanZ = L.rNest * 0.54;
    makeStrutBetween('lantern_jib_arm', [-L.rMastTop * 0.7, jibY - 0.06 * S, 0], [lanX, jibY, lanZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('lantern_jib_brace', [-L.rMastMid * 0.7, jibY - 0.34 * S, 0], [lanX * 0.65, jibY - 0.02 * S, lanZ * 0.65], 0.020 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('lantern_hang_chain', [lanX, jibY, lanZ], [lanX, jibY - 0.16 * S, lanZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.018 * S });

    const lanTopY = jibY - 0.16 * S;
    const lanCapGeo = makeLatheProfile([
      [0, 0.09 * S],
      [0.055 * S, 0.06 * S],
      [0.14 * S, 0],
      [0.12 * S, -0.02 * S],
      [0, -0.02 * S]
    ], 8);
    const lanCap = markNamedPart(makeMesh('ship_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanTopY, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, -0.22 * S],
      [0.075 * S, -0.21 * S],
      [0.105 * S, -0.02 * S],
      [0, -0.02 * S]
    ], 8);
    const lanCore = markNamedPart(makeMesh('ship_lantern_glow_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lanX, lanTopY, lanZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, -0.28 * S],
      [0.04 * S, -0.26 * S],
      [0.11 * S, -0.22 * S],
      [0, -0.21 * S]
    ], 8);
    const lanBase = makeMesh('ship_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanTopY, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    for (let b = 0; b < 4; b++) {
      const ba = (b / 4) * Math.PI * 2 + Math.PI * 0.25;
      makeStrutBetween(
        `lantern_cage_bar_${b + 1}`,
        [lanX + Math.cos(ba) * 0.105 * S, lanTopY - 0.01 * S, lanZ + Math.sin(ba) * 0.105 * S],
        [lanX + Math.cos(ba) * 0.088 * S, lanTopY - 0.22 * S, lanZ + Math.sin(ba) * 0.088 * S],
        0.010 * S,
        matBrass,
        { parent: animGroup, embed: 0.012 * S }
      );
    }

    // Mounted Brass Spyglass (+X / +Z Rim)
    const rimY = basketBaseY + L.basketH + 0.02 * S;
    const spyX = L.rNest * 0.72;
    const spyZ = L.rNest * 0.76;
    makeStrutBetween('spyglass_swivel_post', [spyX, rimY - 0.02 * S, spyZ], [spyX, rimY + 0.16 * S, spyZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const spyGeo = makeLatheProfile([
      [0, -0.22 * S],
      [0.028 * S, -0.22 * S],
      [0.036 * S, -0.06 * S],
      [0.048 * S, -0.05 * S],
      [0.054 * S, 0.18 * S],
      [0.064 * S, 0.20 * S],
      [0.064 * S, 0.24 * S],
      [0, 0.24 * S]
    ], 10);
    const spyMesh = markNamedPart(makeMesh('lookout_brass_spyglass', spyGeo, matBrass));
    spyMesh.position.set(spyX, rimY + 0.18 * S, spyZ);
    spyMesh.rotation.set(Math.PI * 0.44, 0.42, 0);
    animGroup.add(spyMesh);
    spyGeo.dispose();

    // Rear Brass Lookout Bell (-Z Mast Side for Back-3/4 Detail)
    const bellY = basketBaseY + L.basketH * 0.88;
    const bellZ = -(L.rMastMid + 0.18 * S);
    makeStrutBetween('bell_bracket_arm', [0, bellY + 0.08 * S, -L.rMastMid * 0.7], [0, bellY + 0.08 * S, bellZ], 0.020 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    const bellGeo = makeLatheProfile([
      [0, 0.02 * S],
      [0.042 * S, 0.01 * S],
      [0.062 * S, -0.08 * S],
      [0.098 * S, -0.16 * S],
      [0.082 * S, -0.16 * S],
      [0, -0.12 * S]
    ], 10);
    const bellMesh = markNamedPart(makeMesh('lookout_brass_bell', bellGeo, matBrass));
    bellMesh.position.set(0, bellY + 0.06 * S, bellZ);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    // Skinned Billowing Pirate Pennant Flag at Masthead
    const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [L.rMastTop * 0.85, L.topMastY - 0.26 * S, 0], {
      role: 'flag_sway',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-45, 45] },
      idleMotion: { swayAmpDeg: 10, swayHz: 0.65 }
    }));
    const flagLen = 1.18 * S;
    const flagH = 0.46 * S;
    const flagGeo = makeSubdividedSheet(flagH, flagLen, 0.018 * S, {
      segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.34,
      curveZ: 0.06 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
    });
    flagGeo.rotateZ(Math.PI * 0.5);
    const flagRig = bindAutoSkinByAxis('crows_nest_pennant_flag', flagGeo, matCloth, {
      boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot
    });
    flagGeo.dispose();
    if (flagRig && flagRig.mesh) {
      markNamedPart(flagRig.mesh);
    }
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.72], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('roof_mount', animGroup, [0, L.nestFloorY + L.floorThick * 0.5, L.rNest * 0.38], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('mount_point_1', animGroup, [0, L.topMastY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_crows_nest_plinth', type: 'box', parentNode: animGroup, layer: 'architecture'
  });
  addAutoCollider(mastMesh, {
    name: 'col_crows_nest_mast', type: 'capsule', parentNode: animGroup, layer: 'architecture'
  });
  addAutoCollider([basketFloor, rimCap], {
    name: 'col_crows_nest_basket', type: 'box', parentNode: animGroup, layer: 'architecture'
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