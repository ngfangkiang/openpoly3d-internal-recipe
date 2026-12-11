// Asset: warbanner_pole | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Standing warbanner pole with chiseled plinth, forged crossbar, skinned heraldic cloth, and optional war braziers.

export const meta = {
  id: 'warbanner_pole',
  name: 'Warbanner Pole',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signifier', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['dungeon', 'banner', 'warbanner', 'standard', 'medieval', 'flag', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground approach point in front of the warbanner plinth',
    top_stack: 'Finial spearhead apex for aura or status VFX signifiers',
    slot_1: 'Crossbar crest mount for hanging emblems or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_legion',
      options: ['crimson_legion', 'azure_vanguard', 'iron_horde']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.1,
      min: 2.4,
      max: 4.0,
      step: 0.2
    },
    bannerStyle: {
      type: 'select',
      group: 'structure',
      default: 'swallowtail',
      options: ['swallowtail', 'imperial_triptych', 'tattered_pennant']
    },
    hasWarBraziers: {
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
      label: 'Crimson Legion Standard',
      values: { colorway: 'crimson_legion', accentColor: '', poleHeight: 3.1, bannerStyle: 'swallowtail', hasWarBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Outpost War Pennant',
      values: { colorway: 'iron_horde', accentColor: '', poleHeight: 2.4, bannerStyle: 'tattered_pennant', hasWarBraziers: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Imperial Triptych Standard',
      values: { colorway: 'azure_vanguard', accentColor: '', poleHeight: 3.9, bannerStyle: 'imperial_triptych', hasWarBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Warbanner',
      values: { colorway: 'crimson_legion', accentColor: '#FF9E2C', poleHeight: 3.3, bannerStyle: 'swallowtail', hasWarBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Citadel Parade Banner',
      values: { colorway: 'azure_vanguard', accentColor: '#00E5FF', poleHeight: 3.5, bannerStyle: 'imperial_triptych', hasWarBraziers: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'iron_war_brazier',
    'medieval_weapon_rack',
    'castle_watch_lantern',
    'wooden_palisade_shield'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    mountPivotAtLocal, makeBonePivot, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeDiamondBlade,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_legion', 'azure_vanguard', 'iron_horde'], 'crimson_legion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.4, 4.0, 3.1);
  const bannerStyle = pick(options.bannerStyle, ['swallowtail', 'imperial_triptych', 'tattered_pennant'], 'swallowtail');
  const hasWarBraziers = options.hasWarBraziers !== undefined ? Boolean(options.hasWarBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, bannerStyle, hasWarBraziers, nightMode, scale: scaleVal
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
    crimson_legion: { cloth: '#B8293D', trim: '#D8A648', wood: '#7D4F2A', leather: '#4C2E1A', iron: '#3A414C', brass: '#D4A24C', stone: '#6E7682', ember: '#FF9E2C' },
    azure_vanguard: { cloth: '#255BB5', trim: '#DCE4EE', wood: '#8E623A', leather: '#523622', iron: '#444D5A', brass: '#DFB65C', stone: '#7B8490', ember: '#00E5FF' },
    iron_horde:     { cloth: '#3B6E4C', trim: '#C89242', wood: '#5B3D24', leather: '#3B2516', iron: '#2F343D', brass: '#B98744', stone: '#5F6670', ember: '#FF5E3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_legion;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const isTriptych = bannerStyle === 'imperial_triptych';
  const isPennant = bannerStyle === 'tattered_pennant';
  const totalPoleH = poleHeight * S;
  const plinthH = 0.34 * S;
  const rPlinthBot = 0.44 * S;
  const rPlinthTop = 0.31 * S;
  const rPoleBot = 0.052 * S;
  const rPoleTop = 0.036 * S;
  const crossY = totalPoleH * 0.79;
  const bannerW = (isPennant ? 0.56 : isTriptych ? 0.72 : 0.78) * S;
  const bannerH = clamp(totalPoleH * 0.46, 0.95 * S, 1.75 * S, 1.38 * S);
  const sidePennantW = 0.22 * S;
  const sidePennantH = bannerH * 0.68;
  const rCrossbar = 0.032 * S;
  const crossHalfW = (isTriptych ? 0.96 : isPennant ? 0.58 : 0.74) * S;
  const brazierX = crossHalfW - 0.11 * S;
  const rBrazier = 0.095 * S;
  const bannerZ = rPoleTop + 0.026 * S;
  const finialBaseY = totalPoleH;
  const finialH = 0.42 * S;
  const finialTopY = finialBaseY + finialH;
  const rGem = 0.036 * S;

  const L = strictLayout({
    S, totalPoleH, plinthH, rPlinthBot, rPlinthTop, rPoleBot, rPoleTop,
    crossY, bannerW, bannerH, sidePennantW, sidePennantH, rCrossbar, crossHalfW,
    brazierX, rBrazier, bannerZ, finialBaseY, finialH, finialTopY, rGem
  });

  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_banner_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, side: THREE.DoubleSide,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_banner_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.60, metalness: 0.14, side: THREE.DoubleSide,
    microTexture: true, microKind: 'cloth'
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEmber = makeMat('mat_banner_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.15,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matHeraldry = makeCanvasDecal('mat_banner_heraldry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.trim,
      accentColor: emberHex,
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.22, clipCircle: true });

  const matPlaque = makeCanvasDecal('mat_banner_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VEXILLUM', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.30 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_legion;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_leather) matByName.mat_banner_leather.color.set(p.leather);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_trim) matByName.mat_banner_trim.color.set(p.trim);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_ember) {
      matByName.mat_banner_ember.color.set(eHex);
      setDayEmissive(matByName.mat_banner_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_banner_ember, eHex, 1.45);
    }
  });

  // 1. Chiseled octagonal stone plinth & iron anchor claws
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, 0.08 * S],
    [L.rPlinthBot * 0.90, 0.13 * S],
    [L.rPlinthTop * 1.12, 0.16 * S],
    [L.rPlinthTop * 1.05, L.plinthH - 0.05 * S],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('warbanner_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.02 * S],
    [0.145 * S, L.plinthH - 0.02 * S],
    [0.138 * S, L.plinthH + 0.07 * S],
    [0.095 * S, L.plinthH + 0.14 * S],
    [0.082 * S, L.plinthH + 0.24 * S],
    [0, L.plinthH + 0.24 * S]
  ], 8));
  const plinthCollar = markNamedPart(makeMesh('plinth_iron_socket', plinthCollarGeo, matIron));
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  const clawPts = [
    [0.06 * S, 0.02 * S],
    [0.32 * S, 0.02 * S],
    [0.35 * S, 0.07 * S],
    [0.24 * S, 0.13 * S],
    [0.11 * S, 0.24 * S],
    [0.06 * S, 0.24 * S]
  ];
  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const claw = makeMesh(`plinth_claw_${i + 1}`, clawGeo, matIron);
    claw.position.set(0, L.plinthH - 0.04 * S, 0);
    claw.rotation.y = ang;
    animGroup.add(claw);

    const rvx = Math.sin(ang) * 0.28 * S;
    const rvz = Math.cos(ang) * 0.28 * S;
    const riv = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    riv.position.set(rvx, L.plinthH + 0.045 * S, rvz);
    animGroup.add(riv);
  }
  clawGeo.dispose();

  const plaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.10 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const plaqueHost = makeMesh('plinth_front_plaque', plaqueHostGeo, matIron);
  plaqueHost.position.set(0, L.plinthH * 0.58, L.rPlinthTop * 1.03);
  animGroup.add(plaqueHost);
  plaqueHostGeo.dispose();
  mountSurfaceDecal('plinth_plaque_decal', plaqueHost, matPlaque, [0.20 * S, 0.076 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Asymmetric hero accent: iron-banded war buckler braced against plinth right-front
  const bucklerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [0.16 * S, -0.018 * S],
    [0.175 * S, 0.008 * S],
    [0.155 * S, 0.026 * S],
    [0.065 * S, 0.036 * S],
    [0.045 * S, 0.056 * S],
    [0, 0.062 * S]
  ], 14));
  const buckler = markNamedPart(makeMesh('plinth_trophy_buckler', bucklerGeo, matWood));
  buckler.rotation.set(Math.PI * 0.42, 0.38, 0);
  buckler.position.set(0.24 * S, 0.24 * S, 0.16 * S);
  animGroup.add(buckler);
  bucklerGeo.dispose();

  const bucklerRimGeo = new THREE.TorusGeometry(0.168 * S, 0.016 * S, 8, 16);
  const bucklerRim = makeMesh('plinth_buckler_rim', bucklerRimGeo, matIron);
  bucklerRim.rotation.set(-Math.PI * 0.08, 0.38, 0);
  bucklerRim.position.set(0.24 * S, 0.24 * S, 0.16 * S);
  animGroup.add(bucklerRim);
  bucklerRimGeo.dispose();

  // 2. Main tapered ironwood pole, leather grip wrap & reinforcement bands
  const poleGeo = makeLatheProfile([
    [0, L.plinthH - 0.04 * S],
    [L.rPoleBot, L.plinthH - 0.04 * S],
    [L.rPoleBot * 0.94, L.totalPoleH * 0.38],
    [L.rPoleBot * 0.84, L.crossY],
    [L.rPoleTop, L.finialBaseY],
    [0, L.finialBaseY]
  ], 12);
  const poleMesh = markNamedPart(makeMesh('warbanner_main_pole', poleGeo, matWood));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const gripY0 = L.plinthH + 0.42 * S;
  const gripY1 = gripY0 + 0.48 * S;
  const evalPoleR = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.plinthH) / (L.totalPoleH - L.plinthH)));
    return L.rPoleBot + (L.rPoleTop - L.rPoleBot) * t;
  };
  const gripGeo = wrapRibbonOnSurface((y) => evalPoleR(y), gripY0, gripY1, {
    turns: 7, samples: 48, thickness: 0.012 * S, width: 0.044 * S, embed: 0.002 * S, profile: 'strap'
  });
  const gripMesh = markNamedPart(makeMesh('pole_leather_grip', gripGeo, matLeather));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const bandHeights = [gripY0 - 0.01 * S, gripY1 + 0.01 * S, L.crossY - 0.44 * S];
  for (let bi = 0; bi < bandHeights.length; bi++) {
    const by = bandHeights[bi];
    const rBand = evalPoleR(by) + 0.012 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.028 * S],
      [rBand, -0.028 * S],
      [rBand + 0.008 * S, -0.014 * S],
      [rBand + 0.008 * S, 0.014 * S],
      [rBand, 0.028 * S],
      [0, 0.028 * S]
    ], 12));
    const band = makeMesh(`pole_band_${bi + 1}`, bandGeo, bi === 2 ? matIron : matBrass);
    band.position.set(0, by, 0);
    animGroup.add(band);
    bandGeo.dispose();
  }

  // 3. Crossbar, forged T-collar, diagonal scroll struts, heraldic shield & rear bolster
  const tCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.13 * S, 0.018 * S, 2, 2.5));
  const tCollar = markNamedPart(makeMesh('crossbar_center_collar', tCollarGeo, matIron));
  tCollar.position.set(0, L.crossY, 0);
  animGroup.add(tCollar);
  tCollarGeo.dispose();

  const crossGeo = makeLatheProfile([
    [0, -L.crossHalfW],
    [L.rCrossbar * 0.78, -L.crossHalfW],
    [L.rCrossbar, -L.crossHalfW * 0.72],
    [L.rCrossbar * 1.12, 0],
    [L.rCrossbar, L.crossHalfW * 0.72],
    [L.rCrossbar * 0.78, L.crossHalfW],
    [0, L.crossHalfW]
  ], 10);
  const crossMesh = markNamedPart(makeMesh('warbanner_crossbar', crossGeo, matWood));
  crossMesh.rotation.z = -Math.PI * 0.5;
  crossMesh.position.set(0, L.crossY, 0);
  animGroup.add(crossMesh);
  crossGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.25, 0],
    [L.rCrossbar * 1.48, 0.025 * S],
    [L.rCrossbar * 1.18, 0.065 * S],
    [L.rCrossbar * 0.55, 0.11 * S],
    [0, 0.16 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbar_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.crossHalfW - 0.015 * S), L.crossY, 0);
    animGroup.add(cap);

    makeStrutBetween(
      `crossbar_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.03 * S, L.crossY - 0.36 * S, 0],
      [sx * (L.crossHalfW * 0.42), L.crossY - 0.01 * S, 0],
      [0.017 * S, 0.015 * S],
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }
  capGeo.dispose();

  const shieldPts = [
    [-0.125 * S, 0.125 * S],
    [0.125 * S, 0.125 * S],
    [0.115 * S, -0.02 * S],
    [0.075 * S, -0.105 * S],
    [0, -0.155 * S],
    [-0.075 * S, -0.105 * S],
    [-0.115 * S, -0.02 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const crestShield = markNamedPart(makeMesh('crossbar_crest_shield', shieldGeo, matBrass));
  crestShield.position.set(0, L.crossY + 0.02 * S, 0.072 * S);
  animGroup.add(crestShield);
  shieldGeo.dispose();

  mountSurfaceDecal('crossbar_heraldry_decal', crestShield, matHeraldry, [0.165 * S, 0.165 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 bolster plate & iron rivets on rear of T-collar
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.18 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const rearPlate = makeMesh('crossbar_rear_bolster', rearPlateGeo, matBrass);
  rearPlate.position.set(0, L.crossY, -0.072 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rBack = makeMesh(`rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
      rBack.position.set(sx * 0.048 * S, L.crossY + sy * 0.058 * S, -0.088 * S);
      animGroup.add(rBack);
    }
  }
  rivetGeo.dispose();

  // 4. Hero spearhead finial & glowing war gem (core_pivot)
  const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.02 * S],
    [0.068 * S, -0.02 * S],
    [0.076 * S, 0.03 * S],
    [0.052 * S, 0.075 * S],
    [0.046 * S, 0.11 * S],
    [0, 0.11 * S]
  ], 10));
  const finialCollar = markNamedPart(makeMesh('finial_collar', finialCollarGeo, matBrass));
  finialCollar.position.set(0, L.finialBaseY, 0);
  animGroup.add(finialCollar);
  finialCollarGeo.dispose();

  const spearGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.finialH * 0.86, 0.052 * S, 0.105 * S, 0.034 * S, 0.34));
  const spearHead = markNamedPart(makeMesh('finial_spearhead', spearGeo, matIron));
  spearHead.position.set(0, L.finialBaseY + 0.07 * S, 0);
  animGroup.add(spearHead);
  spearGeo.dispose();

  const wingPts = [
    [0.015 * S, 0],
    [0.145 * S, -0.025 * S],
    [0.185 * S, 0.075 * S],
    [0.095 * S, 0.055 * S],
    [0.015 * S, 0.085 * S]
  ];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const wing = makeMesh(`finial_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matBrass);
    wing.position.set(0, L.finialBaseY + 0.06 * S, 0);
    if (sx < 0) wing.rotation.y = Math.PI;
    animGroup.add(wing);
  }
  wingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.finialBaseY + 0.135 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const finialGem = markNamedPart(makeMesh('finial_war_gem', gemGeo, matEmber, false));
  finialGem.scale.set(0.85, 1.35, 0.85);
  corePivot.add(finialGem);
  gemGeo.dispose();

  // 5. Skinned main banner cloth & leather hanging loops
  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [0, L.crossY - L.rCrossbar * 0.85, L.bannerZ], {
    role: 'cloth_root',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 28], z: [-14, 14] },
    idleMotion: { swayAmpDeg: 5, swayHz: 0.85 }
  }));

  const loopGeo = new THREE.TorusGeometry(L.rCrossbar * 1.42, 0.011 * S, 7, 12);
  const loopCount = isPennant ? 3 : 5;
  for (let li = 0; li < loopCount; li++) {
    const u = loopCount === 1 ? 0 : (li / (loopCount - 1)) * 2 - 1;
    const lx = u * (L.bannerW * 0.43);
    const loop = makeMesh(`banner_strap_loop_${li + 1}`, loopGeo, matLeather);
    loop.rotation.y = Math.PI * 0.5;
    loop.position.set(lx, L.crossY, L.bannerZ * 0.42);
    animGroup.add(loop);
  }
  loopGeo.dispose();

  const bannerGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.012 * S, {
    segX: 10,
    segY: 14,
    topWidthRatio: 1.0,
    bottomWidthRatio: isPennant ? 0.42 : isTriptych ? 0.94 : 0.86,
    curveZ: (isPennant ? 0.11 : 0.065) * S,
    slopeZ: (isPennant ? 0.055 : 0.025) * S,
    pleatAmp: 0.018 * S,
    pleatCount: isPennant ? 2 : 3,
    centered: false
  });
  const flagRig = bindAutoSkinByAxis('warbanner_main_cloth', bannerGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag_',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    ignoreGroundAlign: true
  });
  flagRig.mesh.receiveShadow = false;
  markNamedPart(flagRig.mesh);

  for (let bi = 0; bi < flagRig.bones.length; bi++) {
    registerJoint(flagRig.bones[bi], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-20, 26], z: [-14, 14] }
    });
  }

  // Sculpted bottom trim bar & hanging gold tassels attached to tipBone
  const hemTrimW = L.bannerW * (isPennant ? 0.40 : isTriptych ? 0.90 : 0.82);
  const hemBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(hemTrimW, 0.032 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const hemBar = makeMesh('banner_hem_trim', hemBarGeo, matTrim);
  hemBar.position.set(0, flagRig.tipLocalPos[1] + 0.01 * S, flagRig.tipLocalPos[2]);
  flagRig.tipBone.add(hemBar);
  hemBarGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, -0.14 * S],
    [0.026 * S, -0.13 * S],
    [0.016 * S, -0.04 * S],
    [0.022 * S, -0.01 * S],
    [0, 0]
  ], 8);
  const tasselOffsets = isPennant ? [0] : [-hemTrimW * 0.46, 0, hemTrimW * 0.46];
  for (let ti = 0; ti < tasselOffsets.length; ti++) {
    const tassel = makeMesh(`banner_tassel_${ti + 1}`, tasselGeo, matBrass);
    tassel.position.set(tasselOffsets[ti], flagRig.tipLocalPos[1] - 0.005 * S, flagRig.tipLocalPos[2]);
    tassel.rotation.z = (rand() - 0.5) * 0.08;
    flagRig.tipBone.add(tassel);
  }
  tasselGeo.dispose();

  // 6. Imperial Triptych flanking side pennants
  if (isTriptych) {
    const sideOffsetX = L.bannerW * 0.5 + L.sidePennantW * 0.5 + 0.07 * S;
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const sidePivot = markNamedPart(makeBonePivot(`flag_${sideTag}_pivot`, animGroup, [sx * sideOffsetX, L.crossY - L.rCrossbar * 0.85, L.bannerZ * 0.92], {
        role: 'cloth_root',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-20, 28], z: [-16, 16] },
        idleMotion: { swayAmpDeg: 7, swayHz: 1.05 }
      }));
      const sideGeo = makeSubdividedSheet(L.sidePennantW, L.sidePennantH, 0.010 * S, {
        segX: 6,
        segY: 10,
        topWidthRatio: 1.0,
        bottomWidthRatio: 0.48,
        curveZ: 0.075 * S,
        slopeZ: 0.03 * S,
        pleatAmp: 0.012 * S,
        pleatCount: 2,
        centered: false
      });
      const sideRig = bindAutoSkinByAxis(`warbanner_side_pennant_${sideTag}`, sideGeo, matTrim, {
        boneCount: 3,
        bonePrefix: `flag_${sideTag}_`,
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: sidePivot,
        ignoreGroundAlign: true
      });
      sideRig.mesh.receiveShadow = false;
      markNamedPart(sideRig.mesh);

      const sRing = makeMesh(`side_pennant_ring_${sideTag}`, new THREE.TorusGeometry(L.rCrossbar * 1.38, 0.010 * S, 7, 12), matBrass);
      sRing.rotation.y = Math.PI * 0.5;
      sRing.position.set(sx * sideOffsetX, L.crossY, L.bannerZ * 0.42);
      animGroup.add(sRing);
    }
  }

  // 7. Optional twin hanging wrought-iron war braziers
  if (hasWarBraziers) {
    const brazierDropY = L.crossY - 0.34 * S;
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.075 * S],
      [L.rBrazier * 0.55, -0.068 * S],
      [L.rBrazier, -0.015 * S],
      [L.rBrazier * 1.08, 0.015 * S],
      [L.rBrazier * 0.85, 0.022 * S],
      [L.rBrazier * 0.72, -0.022 * S],
      [0, -0.028 * S]
    ], 8));
    const capRingGeo = new THREE.TorusGeometry(L.rBrazier * 0.96, 0.012 * S, 7, 10);
    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(L.rBrazier * 0.62, 0)));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.brazierX;

      makeStrutBetween(
        `brazier_chain_${sideTag}`,
        [bx, L.crossY - L.rCrossbar * 0.5, 0],
        [bx, brazierDropY + 0.14 * S, 0],
        [0.011 * S, 0.011 * S],
        matIron,
        { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
      );

      const dish = markNamedPart(makeMesh(`war_brazier_dish_${sideTag}`, dishGeo, matIron));
      dish.position.set(bx, brazierDropY, 0);
      animGroup.add(dish);

      const upperRing = makeMesh(`war_brazier_ring_${sideTag}`, capRingGeo, matBrass);
      upperRing.rotation.x = Math.PI * 0.5;
      upperRing.position.set(bx, brazierDropY + 0.13 * S, 0);
      animGroup.add(upperRing);

      for (let ci = 0; ci < 3; ci++) {
        const ang = (ci * Math.PI * 2) / 3;
        const rx = Math.cos(ang) * L.rBrazier * 0.92;
        const rz = Math.sin(ang) * L.rBrazier * 0.92;
        makeStrutBetween(
          `brazier_strut_${sideTag}_${ci + 1}`,
          [bx + rx, brazierDropY + 0.005 * S, rz],
          [bx, brazierDropY + 0.15 * S, 0],
          [0.009 * S, 0.008 * S],
          matIron,
          { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
      }

      const coals = makeMesh(`war_brazier_ember_${sideTag}`, coalGeo, matEmber, false);
      coals.scale.set(1.0, 0.72, 1.0);
      coals.position.set(bx, brazierDropY + 0.028 * S, 0);
      coals.rotation.y = sx * 0.45;
      animGroup.add(coals);
    }
    dishGeo.dispose();
    capRingGeo.dispose();
    coalGeo.dispose();
  }

  // 8. Standard sockets & analytical physics colliders
  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBot + 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status'],
    provides: 'prop_small'
  });
  addSocket('slot_1', animGroup, [0, L.crossY, 0.11 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH * 0.5, 0],
    halfExtents: [L.rPlinthBot, L.plinthH * 0.5, L.rPlinthBot],
    layer: 'prop'
  });
  addCollider({
    name: 'col_banner_pole',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.finialTopY * 0.5, 0],
    radius: 0.14 * S,
    height: L.finialTopY,
    axis: 'y',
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