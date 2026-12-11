// Asset: gothic_candle_sconce | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Wall-mounted gothic wrought-iron candle sconce with lancet backplate, S-scroll arms, and day/night flame glow.

export const meta = {
  id: 'gothic_candle_sconce',
  name: 'Gothic Candle Sconce',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['gothic', 'candle', 'sconce', 'lamp', 'wall_light', 'dungeon', 'medieval', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall contact anchor for mounting onto masonry walls or gothic pillars',
    flame_fx_1: 'Primary candle wick tip anchor for dynamic fire or ember VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'wrought_iron',
      options: ['wrought_iron', 'gilded_cathedral', 'oxidized_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    candleCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasGothicFinial: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Wrought Iron Tri-Sconce',
      values: { colorway: 'wrought_iron', accentColor: '', candleCount: 3, hasGothicFinial: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Crypt Sconce',
      values: { colorway: 'oxidized_crypt', accentColor: '', candleCount: 1, hasGothicFinial: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cathedral Candelabra',
      values: { colorway: 'gilded_cathedral', accentColor: '', candleCount: 3, hasGothicFinial: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Midnight Twin Sconce',
      values: { colorway: 'wrought_iron', accentColor: '#FF9E2C', candleCount: 2, hasGothicFinial: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Twin Wall Sconce',
      values: { colorway: 'gilded_cathedral', accentColor: '#00E5FF', candleCount: 2, hasGothicFinial: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'gothic_hanging_chandelier',
    'iron_dungeon_brazier',
    'tall_beeswax_candelabra',
    'carved_stone_corbel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['wrought_iron', 'gilded_cathedral', 'oxidized_crypt'], 'wrought_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const candleCount = clampInt(options.candleCount, 1, 3, 3);
  const hasGothicFinial = options.hasGothicFinial !== undefined ? Boolean(options.hasGothicFinial) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, candleCount, hasGothicFinial, nightMode, scale: scaleVal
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
    wrought_iron:     { iron: '#343A44', trim: '#C89B46', stone: '#4E5562', wax: '#F7EDD6', flame: '#FF9E2C', halo: '#FFBE55' },
    gilded_cathedral: { iron: '#4A3A2E', trim: '#E2B44B', stone: '#68594B', wax: '#FFF6E5', flame: '#FFA733', halo: '#FFD07A' },
    oxidized_crypt:   { iron: '#2F3B3A', trim: '#6B998E', stone: '#465252', wax: '#E6DEC8', flame: '#FF8A2B', halo: '#FFB366' }
  };
  const pal = PALETTES[colorway] || PALETTES.wrought_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const haloHex = resolveHex(accentColor, pal.halo);

  const S = scaleVal;
  const L = strictLayout({
    S,
    candleCount,
    hasGothicFinial,
    flangeD: 0.014 * S,
    plateZ0: 0.008 * S,
    plateD: 0.026 * S,
    plateHalfW: 0.118 * S,
    plateTopY: 0.275 * S,
    plateBotY: -0.245 * S,
    recessD: 0.016 * S,
    armReachZ: 0.275 * S,
    hubY: 0.008 * S,
    cupBaseY: 0.095 * S,
    candleH: 0.165 * S,
    rCandle: 0.024 * S,
    rBobeche: 0.058 * S,
    rCup: 0.032 * S,
    rFlame: 0.015 * S,
    flameH: 0.068 * S
  });

  const matIron = makeMat('mat_sconce_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: Math.max(0.32, roleProfile.roughnessLadder.metal + 0.06),
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_sconce_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_sconce_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matWax = makeMat('mat_sconce_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.46,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matWick = makeMat('mat_sconce_wick', 'cloth_accent', {
    color: '#252220',
    roughness: 0.90,
    metalness: 0.0
  });
  const matFlame = makeMat('mat_sconce_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 2.25 : 0.65,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 2.25,
    nightUseAccent: true
  });
  const matHalo = makeMat('mat_sconce_halo', 'glass_clear', {
    color: haloHex,
    roughness: 0.12,
    metalness: 0.0,
    transparent: true,
    opacity: nightMode ? 0.34 : 0.14,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: haloHex,
    emissiveIntensity: nightMode ? 1.35 : 0.30,
    dayEmissive: haloHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: haloHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.wrought_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.halo);
    const isNight = Boolean(applied.nightMode);
    if (matByName.mat_sconce_iron) matByName.mat_sconce_iron.color.set(p.iron);
    if (matByName.mat_sconce_trim) matByName.mat_sconce_trim.color.set(p.trim);
    if (matByName.mat_sconce_stone) matByName.mat_sconce_stone.color.set(p.stone);
    if (matByName.mat_sconce_wax) matByName.mat_sconce_wax.color.set(p.wax);
    if (matByName.mat_sconce_flame) {
      matByName.mat_sconce_flame.color.set(fHex);
      setDayEmissive(matByName.mat_sconce_flame, fHex, 0.65);
      setNightEmissive(matByName.mat_sconce_flame, fHex, 2.25);
    }
    if (matByName.mat_sconce_halo) {
      matByName.mat_sconce_halo.color.set(hHex);
      matByName.mat_sconce_halo.opacity = isNight ? 0.34 : 0.14;
      setDayEmissive(matByName.mat_sconce_halo, hHex, 0.30);
      setNightEmissive(matByName.mat_sconce_halo, hHex, 1.35);
    }
  });

  const flangePts = [
    [0, 0.17 * S],
    [0.072 * S, 0.12 * S],
    [0.072 * S, -0.11 * S],
    [0, -0.16 * S],
    [-0.072 * S, -0.11 * S],
    [-0.072 * S, 0.12 * S]
  ];
  const flangeGeo = makeBeveledExtrude(flangePts, L.flangeD, 0.003 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  });
  const flangeMesh = markNamedPart(makeMesh('sconce_back_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, 0.01 * S, L.flangeD * 0.5);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const platePts = [
    [0, L.plateTopY],
    [L.plateHalfW * 0.68, 0.205 * S],
    [L.plateHalfW, 0.115 * S],
    [L.plateHalfW * 0.86, 0.0],
    [L.plateHalfW * 0.94, -0.115 * S],
    [L.plateHalfW * 0.56, -0.195 * S],
    [0, L.plateBotY],
    [-L.plateHalfW * 0.56, -0.195 * S],
    [-L.plateHalfW * 0.94, -0.115 * S],
    [-L.plateHalfW * 0.86, 0.0],
    [-L.plateHalfW, 0.115 * S],
    [-L.plateHalfW * 0.68, 0.205 * S]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.007 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const plateMesh = markNamedPart(makeMesh('sconce_backplate_main', plateGeo, matIron));
  plateMesh.position.set(0, 0, L.plateZ0 + L.plateD * 0.5);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const innerPts = [
    [0, 0.228 * S],
    [0.062 * S, 0.165 * S],
    [0.078 * S, 0.095 * S],
    [0.068 * S, -0.095 * S],
    [0.044 * S, -0.162 * S],
    [0, -0.198 * S],
    [-0.044 * S, -0.162 * S],
    [-0.068 * S, -0.095 * S],
    [-0.078 * S, 0.095 * S],
    [-0.062 * S, 0.165 * S]
  ];
  const recessGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerPts, L.recessD, 0.004 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const recessMesh = markNamedPart(makeMesh('sconce_backplate_recess', recessGeo, matStone));
  const recessFrontZ = L.plateZ0 + L.plateD + 0.010 * S;
  recessMesh.position.set(0, 0, recessFrontZ - L.recessD * 0.5);
  animGroup.add(recessMesh);
  recessGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_sconce_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.10);
    ctx2d.quadraticCurveTo(w * 0.85, h * 0.35, w * 0.78, h * 0.86);
    ctx2d.lineTo(w * 0.22, h * 0.86);
    ctx2d.quadraticCurveTo(w * 0.15, h * 0.35, w * 0.5, h * 0.10);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#E2B44B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, w * 0.15, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#343A44';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, w * 0.075, 0, Math.PI * 2);
    ctx2d.fill();

    for (let a = 0; a < 4; a++) {
      const ang = (a * Math.PI) / 2;
      ctx2d.fillStyle = '#E2B44B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5 + Math.cos(ang) * w * 0.18, h * 0.44 + Math.sin(ang) * h * 0.14, w * 0.048, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.45 });
  mountSurfaceDecal('sconce_crest_decal', recessMesh, matCrestDecal, [0.11 * S, 0.14 * S], {
    face: '+z',
    offsetUV: [0, 0.11 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.046 * S, 0.014 * S],
    [0.036 * S, 0.024 * S],
    [0.040 * S, 0.036 * S],
    [0.028 * S, 0.052 * S],
    [0.020 * S, 0.060 * S],
    [0, 0.064 * S]
  ], lodSeg(14, 10)));
  const bossMesh = markNamedPart(makeMesh('sconce_wall_mount_boss', bossGeo, matTrim));
  bossMesh.rotation.x = Math.PI * 0.5;
  bossMesh.position.set(0, -0.022 * S, recessFrontZ - 0.014 * S);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const washerGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.017 * S, 0.007 * S], [0.012 * S, 0.010 * S], [0, 0.010 * S]
  ], 10);
  const rivetCoords = [
    [-0.072 * S, 0.135 * S],
    [0.072 * S, 0.135 * S],
    [-0.068 * S, -0.125 * S],
    [0.068 * S, -0.125 * S]
  ];
  for (const [idx, [rx, ry]] of rivetCoords.entries()) {
    const washer = makeMesh(`sconce_washer_${idx + 1}`, washerGeo, matIron);
    washer.rotation.x = Math.PI * 0.5;
    washer.position.set(rx, ry, L.plateZ0 + L.plateD - 0.002 * S);
    animGroup.add(washer);

    const rivet = makeMesh(`sconce_rivet_${idx + 1}`, rivetGeo, matTrim);
    rivet.position.set(rx, ry, L.plateZ0 + L.plateD + 0.009 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();
  washerGeo.dispose();

  const mainArmPts = [
    [0, -0.022 * S, recessFrontZ + 0.016 * S],
    [0, -0.036 * S, 0.105 * S],
    [0, -0.092 * S, 0.165 * S],
    [0, -0.072 * S, 0.232 * S],
    [0, L.hubY - 0.012 * S, L.armReachZ]
  ];
  const mainArmGeo = makeTaperedTube(mainArmPts, [0.017 * S, 0.015 * S, 0.014 * S, 0.013 * S, 0.014 * S], {
    tubularSeg: lodSeg(20, 12), radialSeg: lodSeg(10, 8), profile: 'd_trim', aspect: 1.15
  });
  const mainArmMesh = markNamedPart(makeMesh('sconce_main_arm', mainArmGeo, matIron));
  animGroup.add(mainArmMesh);
  mainArmGeo.dispose();

  const lowerScrollPts = [
    [0, -0.165 * S, L.plateZ0 + L.plateD - 0.008 * S],
    [0, -0.172 * S, 0.088 * S],
    [0, -0.145 * S, 0.148 * S],
    [0, -0.088 * S, 0.168 * S]
  ];
  const lowerScrollGeo = makeTaperedTube(lowerScrollPts, [0.013 * S, 0.012 * S, 0.011 * S, 0.012 * S], {
    tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(8, 6)
  });
  const lowerScrollMesh = markNamedPart(makeMesh('sconce_lower_scroll', lowerScrollGeo, matIron));
  animGroup.add(lowerScrollMesh);
  lowerScrollGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S], [0.022 * S, -0.014 * S], [0.025 * S, 0], [0.022 * S, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(12, 8)));
  const collarMesh = makeMesh('sconce_arm_collar', collarGeo, matTrim);
  collarMesh.rotation.x = Math.PI * 0.42;
  collarMesh.position.set(0, -0.090 * S, 0.166 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.068 * S],
    [0.007 * S, -0.056 * S],
    [0.019 * S, -0.038 * S],
    [0.014 * S, -0.022 * S],
    [0.032 * S, -0.008 * S],
    [0.036 * S, 0.010 * S],
    [0.028 * S, 0.026 * S],
    [0.022 * S, 0.044 * S],
    [0, 0.048 * S]
  ], lodSeg(14, 10)));
  const hubMesh = markNamedPart(makeMesh('sconce_crossbar_hub', hubGeo, matTrim));
  hubMesh.position.set(0, L.hubY, L.armReachZ);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  if (L.hasGothicFinial) {
    const crownPts = [
      [0, 0.125 * S],
      [0.024 * S, 0.072 * S],
      [0.056 * S, 0.088 * S],
      [0.042 * S, 0.036 * S],
      [0.052 * S, 0.0],
      [0.024 * S, -0.028 * S],
      [-0.024 * S, -0.028 * S],
      [-0.052 * S, 0.0],
      [-0.042 * S, 0.036 * S],
      [-0.056 * S, 0.088 * S],
      [-0.024 * S, 0.072 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.020 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }));
    const crownMesh = markNamedPart(makeMesh('sconce_crown_spire', crownGeo, matTrim));
    crownMesh.position.set(0, L.plateTopY - 0.008 * S, L.plateZ0 + L.plateD * 0.5);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const dropGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.095 * S],
      [0.008 * S, -0.072 * S],
      [0.024 * S, -0.042 * S],
      [0.016 * S, -0.018 * S],
      [0.028 * S, 0.006 * S],
      [0.018 * S, 0.026 * S],
      [0, 0.030 * S]
    ], lodSeg(12, 8)));
    const dropMesh = markNamedPart(makeMesh('sconce_drop_pendant', dropGeo, matTrim));
    dropMesh.position.set(0, L.plateBotY - 0.004 * S, L.plateZ0 + L.plateD * 0.5);
    animGroup.add(dropMesh);
    dropGeo.dispose();

    for (const sx of [-1, 1]) {
      const sidePts = [
        [sx * (L.plateHalfW * 0.72), 0.145 * S, L.plateZ0 + L.plateD * 0.5],
        [sx * (L.plateHalfW * 1.24), 0.092 * S, L.plateZ0 + L.plateD * 0.65],
        [sx * (L.plateHalfW * 1.18), -0.018 * S, L.plateZ0 + L.plateD * 0.65],
        [sx * (L.plateHalfW * 1.28), -0.098 * S, L.plateZ0 + L.plateD * 0.65],
        [sx * (L.plateHalfW * 0.72), -0.148 * S, L.plateZ0 + L.plateD * 0.5]
      ];
      const sideGeo = makeTaperedTube(sidePts, [0.009 * S, 0.010 * S, 0.009 * S, 0.010 * S, 0.009 * S], {
        tubularSeg: lodSeg(16, 10), radialSeg: 8
      });
      const sideMesh = makeMesh(`sconce_side_scroll_${sx > 0 ? 'l' : 'r'}`, sideGeo, matIron);
      animGroup.add(sideMesh);
      sideGeo.dispose();
    }
  }

  const candleSlots = L.candleCount === 1
    ? [{ x: 0, y: L.cupBaseY, z: L.armReachZ, hScale: 1.05 }]
    : L.candleCount === 2
      ? [
          { x: -0.142 * S, y: L.cupBaseY + 0.008 * S, z: L.armReachZ + 0.015 * S, hScale: 1.0 },
          { x: 0.142 * S, y: L.cupBaseY + 0.008 * S, z: L.armReachZ + 0.015 * S, hScale: 0.96 }
        ]
      : [
          { x: 0, y: L.cupBaseY + 0.044 * S, z: L.armReachZ + 0.022 * S, hScale: 1.14 },
          { x: -0.168 * S, y: L.cupBaseY, z: L.armReachZ - 0.012 * S, hScale: 0.94 },
          { x: 0.168 * S, y: L.cupBaseY, z: L.armReachZ - 0.012 * S, hScale: 0.90 }
        ];

  const bobecheGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [0.022 * S, -0.014 * S],
    [0.036 * S, -0.004 * S],
    [L.rBobeche, 0.010 * S],
    [L.rBobeche * 1.04, 0.018 * S],
    [L.rBobeche * 0.94, 0.022 * S],
    [0.036 * S, 0.008 * S],
    [0, 0.006 * S]
  ], lodSeg(16, 10)));

  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [L.rCup * 0.88, -0.006 * S],
    [L.rCup * 0.96, 0.012 * S],
    [L.rCup * 1.08, 0.034 * S],
    [L.rCup * 0.96, 0.038 * S],
    [L.rCup * 0.82, 0.016 * S],
    [0, 0.012 * S]
  ], lodSeg(14, 10)));

  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.72, L.flameH * 0.16],
    [L.rFlame, L.flameH * 0.36],
    [L.rFlame * 0.78, L.flameH * 0.62],
    [L.rFlame * 0.36, L.flameH * 0.84],
    [0, L.flameH]
  ], lodSeg(12, 8));

  const haloGeo = makeLatheProfile([
    [0, -L.flameH * 0.08],
    [L.rFlame * 1.38, L.flameH * 0.24],
    [L.rFlame * 1.46, L.flameH * 0.46],
    [L.rFlame * 0.95, L.flameH * 0.82],
    [0, L.flameH * 1.22]
  ], lodSeg(12, 8));

  for (const [idx, slot] of candleSlots.entries()) {
    const cNum = idx + 1;

    if (Math.abs(slot.x) < 0.001 * S) {
      const stemH = slot.y - L.hubY;
      const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.016 * S, 0],
        [0.012 * S, stemH * 0.45],
        [0.018 * S, stemH * 0.62],
        [0.013 * S, stemH * 0.85],
        [0.016 * S, stemH + 0.006 * S],
        [0, stemH + 0.006 * S]
      ], lodSeg(12, 8)));
      const stemMesh = makeMesh(`sconce_stem_${cNum}`, stemGeo, matIron);
      stemMesh.position.set(0, L.hubY + 0.016 * S, (L.armReachZ + slot.z) * 0.5);
      animGroup.add(stemMesh);
      stemGeo.dispose();
    } else {
      const sgn = slot.x > 0 ? 1 : -1;
      const branchPts = [
        [0, L.hubY + 0.006 * S, L.armReachZ],
        [sgn * Math.abs(slot.x) * 0.42, L.hubY - 0.022 * S, L.armReachZ + 0.008 * S],
        [sgn * Math.abs(slot.x) * 0.86, L.hubY + 0.012 * S, slot.z],
        [slot.x, slot.y - 0.006 * S, slot.z]
      ];
      const branchGeo = makeTaperedTube(branchPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.011 * S], {
        tubularSeg: lodSeg(16, 10), radialSeg: 8
      });
      const branchMesh = makeMesh(`sconce_branch_${cNum}`, branchGeo, matIron);
      animGroup.add(branchMesh);
      branchGeo.dispose();
    }

    const bobeche = markNamedPart(makeMesh(`sconce_bobeche_${cNum}`, bobecheGeo, matIron));
    bobeche.position.set(slot.x, slot.y, slot.z);
    animGroup.add(bobeche);

    const cup = makeMesh(`sconce_cup_${cNum}`, cupGeo, matTrim);
    cup.position.set(slot.x, slot.y + 0.014 * S, slot.z);
    animGroup.add(cup);

    const cH = L.candleH * slot.hScale;
    const candleGeo = makeLatheProfile([
      [0, -0.014 * S],
      [L.rCandle * 0.98, -0.014 * S],
      [L.rCandle * 1.02, cH * 0.25],
      [L.rCandle * 0.99, cH * 0.72],
      [L.rCandle * 1.04, cH * 0.94],
      [L.rCandle * 0.88, cH],
      [L.rCandle * 0.55, cH - 0.007 * S],
      [0, cH - 0.009 * S]
    ], lodSeg(14, 10));
    const candleMesh = markNamedPart(makeMesh(`sconce_candle_${cNum}`, candleGeo, matWax));
    const tiltX = (rand() - 0.5) * 0.045;
    const tiltZ = (rand() - 0.5) * 0.045;
    const candleBaseY = slot.y + 0.036 * S;
    candleMesh.position.set(slot.x, candleBaseY, slot.z);
    candleMesh.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
    animGroup.add(candleMesh);
    candleGeo.dispose();

    const dripAng = 0.45 + idx * 1.15;
    const dx = Math.sin(dripAng) * (L.rCandle * 0.94);
    const dz = Math.cos(dripAng) * (L.rCandle * 0.94);
    const dripPts = [
      [slot.x + dx * 0.88, candleBaseY + cH * 0.95, slot.z + dz * 0.88],
      [slot.x + dx * 1.05, candleBaseY + cH * 0.76, slot.z + dz * 1.05],
      [slot.x + dx * 1.03, candleBaseY + cH * 0.54, slot.z + dz * 1.03],
      [slot.x + dx * 0.96, candleBaseY + cH * 0.42, slot.z + dz * 0.96]
    ];
    const dripGeo = makeTaperedTube(dripPts, [0.005 * S, 0.006 * S, 0.0045 * S, 0.0065 * S], {
      tubularSeg: 10, radialSeg: 6
    });
    const dripMesh = makeMesh(`sconce_drip_${cNum}`, dripGeo, matWax);
    animGroup.add(dripMesh);
    dripGeo.dispose();

    const wickTopY = candleBaseY + cH + 0.011 * S;
    const wickGeo = makeTaperedTube([
      [slot.x, candleBaseY + cH - 0.010 * S, slot.z],
      [slot.x + 0.002 * S, candleBaseY + cH + 0.002 * S, slot.z + 0.002 * S],
      [slot.x + 0.003 * S, wickTopY, slot.z + 0.003 * S]
    ], [0.0024 * S, 0.0022 * S, 0.0018 * S], { tubularSeg: 6, radialSeg: 6 });
    const wickMesh = makeMesh(`sconce_wick_${cNum}`, wickGeo, matWick, false);
    animGroup.add(wickMesh);
    wickGeo.dispose();

    const flameMesh = markNamedPart(makeMesh(`sconce_flame_${cNum}`, flameGeo, matFlame, false));
    flameMesh.position.set(slot.x + 0.002 * S, wickTopY - 0.004 * S, slot.z + 0.002 * S);
    animGroup.add(flameMesh);

    const haloMesh = makeMesh(`sconce_flame_halo_${cNum}`, haloGeo, matHalo, false);
    haloMesh.position.set(slot.x + 0.002 * S, wickTopY - 0.004 * S, slot.z + 0.002 * S);
    animGroup.add(haloMesh);

    addSocket(`flame_fx_${cNum}`, animGroup, [slot.x + 0.002 * S, wickTopY + L.flameH * 0.6, slot.z + 0.002 * S], [0, 0, 0], {
      accepts: ['vfx_status', 'vfx_trail']
    });
  }

  bobecheGeo.dispose();
  cupGeo.dispose();
  flameGeo.dispose();
  haloGeo.dispose();

  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_sconce_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}