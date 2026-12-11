// Asset: isometric_shield_prop | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'isometric_shield_prop',
  name: 'Isometric Shield Prop',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'decorative_landmark', 'customizable_colorway'],
  sceneTags: ['dungeon', 'shield', 'medieval', 'isometric', 'prop', 'fantasy', 'armory'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front floor anchor of the stone plinth for candles or rune markers',
    top_stack: 'Top crest anchor above the shield rack for banners or status VFX',
    shield_mount: 'Center front anchor on the shield face for ward auras or impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_paladin',
      options: ['royal_paladin', 'iron_vanguard', 'emerald_warden']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.60,
      max: 1.00,
      step: 0.05
    },
    shieldShape: {
      type: 'select',
      group: 'structure',
      default: 'heater',
      options: ['heater', 'round', 'kite']
    },
    hasCrossedSpears: {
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
      label: 'Royal Paladin Heater',
      values: { colorway: 'royal_paladin', accentColor: '', shieldWidth: 0.78, shieldShape: 'heater', hasCrossedSpears: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vanguard Round',
      values: { colorway: 'iron_vanguard', accentColor: '', shieldWidth: 0.62, shieldShape: 'round', hasCrossedSpears: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Kite Display',
      values: { colorway: 'royal_paladin', accentColor: '#FF9E2C', shieldWidth: 0.96, shieldShape: 'kite', hasCrossedSpears: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Ward Night',
      values: { colorway: 'iron_vanguard', accentColor: '#00E5FF', shieldWidth: 0.80, shieldShape: 'heater', hasCrossedSpears: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Emerald Warden Round',
      values: { colorway: 'emerald_warden', accentColor: '#3FB950', shieldWidth: 0.84, shieldShape: 'round', hasCrossedSpears: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_weapon_rack',
    'wall_mounted_torch',
    'stylized_treasure_chest',
    'knight_armor_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_paladin', 'iron_vanguard', 'emerald_warden'], 'royal_paladin');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldWidth = clamp(options.shieldWidth, 0.60, 1.00, 0.78);
  const shieldShape = pick(options.shieldShape, ['heater', 'round', 'kite'], 'heater');
  const hasCrossedSpears = options.hasCrossedSpears !== undefined ? Boolean(options.hasCrossedSpears) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldWidth, shieldShape, hasCrossedSpears, nightMode, scale: scaleVal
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
    royal_paladin:  { field: '#2F6FD6', pennant: '#C93B4B', wood: '#8C5B34', stone: '#78808C', steel: '#B8C4D0', brass: '#D4A24C', leather: '#5A3A22', core: '#00E5FF' },
    iron_vanguard:  { field: '#46505E', pennant: '#C93B4B', wood: '#6E4726', stone: '#646B76', steel: '#9AA6B5', brass: '#C49245', leather: '#472E1B', core: '#FF9E2C' },
    emerald_warden: { field: '#3B8C5A', pennant: '#D4A24C', wood: '#7D512D', stone: '#6F7A74', steel: '#AEB9C4', brass: '#D9AE54', leather: '#52341F', core: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_paladin;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const shieldW = shieldWidth * S;
  const shieldH = (shieldShape === 'round' ? shieldWidth : shieldShape === 'kite' ? shieldWidth * 1.36 : shieldWidth * 1.18) * S;
  const rShield = shieldW * 0.5;
  const plinthW = Math.max(shieldW * 1.06, 0.76 * S);
  const plinthD = 0.54 * S;
  const plinthH = 0.13 * S;
  const footH = 0.028 * S;
  const rackTopY = footH + plinthH + shieldH * 0.76;
  const shieldCenterY = footH + plinthH + shieldH * 0.52 + 0.04 * S;
  const shieldCenterZ = 0.055 * S;
  const shieldTiltX = -0.20;
  const rimThick = 0.044 * S;
  const faceThick = 0.024 * S;
  const backThick = 0.022 * S;
  const rBoss = Math.min(shieldW, shieldH) * 0.155;
  const bossH = 0.072 * S;
  const bossLocalY = shieldShape === 'kite' ? shieldH * 0.05 : -shieldH * 0.02;
  const rRivet = 0.012 * S;
  const rShaft = 0.018 * S;
  const spearLen = Math.max(shieldH * 1.48, 1.32 * S);

  const L = strictLayout({
    S, shieldW, shieldH, rShield, plinthW, plinthD, plinthH, footH,
    rackTopY, shieldCenterY, shieldCenterZ, shieldTiltX,
    rimThick, faceThick, backThick, rBoss, bossH, bossLocalY, rRivet, rShaft, spearLen
  });

  const matField = makeMat('mat_shield_field', 'primary_surface', {
    color: pal.field, roughness: 0.44, metalness: 0.08, weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_shield_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matStone = makeMat('mat_shield_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matSteel = makeMat('mat_shield_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_shield_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_shield_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matPennant = makeMat('mat_shield_pennant', 'cloth_accent', {
    color: pal.pennant, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_shield_core', 'emissive_core', {
    color: coreHex, roughness: 0.10, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_paladin;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_shield_field) matByName.mat_shield_field.color.set(p.field);
    if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
    if (matByName.mat_shield_stone) matByName.mat_shield_stone.color.set(p.stone);
    if (matByName.mat_shield_steel) matByName.mat_shield_steel.color.set(p.steel);
    if (matByName.mat_shield_brass) matByName.mat_shield_brass.color.set(p.brass);
    if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
    if (matByName.mat_shield_pennant) matByName.mat_shield_pennant.color.set(p.pennant);
    if (matByName.mat_shield_core) {
      matByName.mat_shield_core.color.set(cHex);
      setDayEmissive(matByName.mat_shield_core, cHex, 0.22);
      setNightEmissive(matByName.mat_shield_core, cHex, 1.40);
    }
  });

  const plinthGroup = makeGroup('shield_plinth_group');
  animGroup.add(plinthGroup);

  const pHW = L.plinthW * 0.5;
  const pHD = L.plinthD * 0.5;
  const pCham = 0.085 * S;
  const plinthPts = [
    [-pHW + pCham, -pHD], [pHW - pCham, -pHD],
    [pHW, -pHD + pCham], [pHW, pHD - pCham],
    [pHW - pCham, pHD], [-pHW + pCham, pHD],
    [-pHW, pHD - pCham], [-pHW, -pHD + pCham]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthH, 0.016 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('shield_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  plinthGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.014 * S, 0.11 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cleat = makeMesh(`plinth_cleat_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cleatGeo, matSteel);
      cleat.position.set(sx * (pHW - 0.08 * S), (L.footH + 0.014 * S) * 0.5, sz * (pHD - 0.08 * S));
      plinthGroup.add(cleat);
    }
  }
  cleatGeo.dispose();

  const plaqueW = Math.min(L.plinthW * 0.44, 0.34 * S);
  const plaqueH = L.plinthH * 0.54;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.005 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('plinth_nameplate', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.footH + L.plinthH * 0.5, pHD + 0.007 * S);
  plinthGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2B18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AEGIS GUARD', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('plinth_plaque_text', plaqueMesh, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.74], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plinthGroup
  });

  const rackPostX = L.shieldW * 0.28;
  const rackBaseY = L.footH + L.plinthH - 0.015 * S;
  const rackPostH = L.rackTopY - rackBaseY;
  const postGeo = makeRoundedBox(0.062 * S, rackPostH, 0.062 * S, 0.012 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const post = makeMesh(`rack_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matWood);
    post.position.set(sx * rackPostX, rackBaseY + rackPostH * 0.5, -0.055 * S);
    post.rotation.z = sx * 0.03;
    plinthGroup.add(post);
  }
  postGeo.dispose();

  const barGeo = makeRoundedBox(rackPostX * 2 + 0.14 * S, 0.056 * S, 0.056 * S, 0.010 * S, 2, 2.4);
  const lowBar = markNamedPart(makeMesh('rack_crossbar_low', barGeo, matWood));
  lowBar.position.set(0, L.footH + L.plinthH + 0.18 * S, -0.048 * S);
  plinthGroup.add(lowBar);
  const highBar = markNamedPart(makeMesh('rack_crossbar_high', barGeo, matWood));
  highBar.position.set(0, L.rackTopY - 0.06 * S, -0.058 * S);
  plinthGroup.add(highBar);
  barGeo.dispose();

  makeStrutBetween('rack_rear_brace', [0, L.rackTopY - 0.07 * S, -0.06 * S], [0, rackBaseY + 0.01 * S, -pHD + 0.09 * S], [0.026 * S, 0.032 * S], matWood, {
    embed: 0.02 * S, radialSeg: 8, parent: plinthGroup
  });
  makeStrutBetween('rack_rear_tie_l', [-rackPostX, L.footH + L.plinthH + 0.18 * S, -0.05 * S], [0, rackBaseY + 0.04 * S, -pHD + 0.10 * S], 0.018 * S, matSteel, {
    embed: 0.016 * S, radialSeg: 8, parent: plinthGroup
  });
  makeStrutBetween('rack_rear_tie_r', [rackPostX, L.footH + L.plinthH + 0.18 * S, -0.05 * S], [0, rackBaseY + 0.04 * S, -pHD + 0.10 * S], 0.018 * S, matSteel, {
    embed: 0.016 * S, radialSeg: 8, parent: plinthGroup
  });

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.044 * S, 0.13 * S, 0.008 * S, 1, 2.8));
  const cradleMesh = markNamedPart(makeMesh('rack_lower_cradle', cradleGeo, matSteel));
  cradleMesh.position.set(0, L.footH + L.plinthH + 0.11 * S, 0.045 * S);
  plinthGroup.add(cradleMesh);
  cradleGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.058 * S, 0.10 * S, 0.009 * S, 1, 2.8));
  const claspMesh = makeMesh('rack_upper_clasp', claspGeo, matBrass);
  claspMesh.position.set(0, L.rackTopY - 0.055 * S, -0.018 * S);
  plinthGroup.add(claspMesh);
  claspGeo.dispose();

  if (hasCrossedSpears) {
    const spearGroup = makeGroup('crossed_spears_group');
    animGroup.add(spearGroup);

    const spearHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.022 * S, 0.018 * S], [0.046 * S, 0.075 * S], [0.032 * S, 0.155 * S], [0, 0.245 * S]
    ], 8));
    const spearCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.028 * S, 0.006 * S], [0.030 * S, 0.032 * S], [0.024 * S, 0.042 * S], [0, 0.045 * S]
    ], 10));
    const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.024 * S, 0.028 * S], [0.020 * S, 0.068 * S], [0, 0.072 * S]
    ], 8));
    const pennantGeo = makeSubdividedSheet(0.11 * S, 0.28 * S, 0.007 * S, {
      segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.22, curveZ: -0.024 * S, pleatAmp: 0.008 * S, pleatCount: 2, centered: false
    });

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const sPivot = makeGroup(`spear_${tag}_group`);
      const tiltZ = sx * -0.44;
      const basePtX = -sx * (pHW * 0.52);
      const basePtZ = -0.105 * S + (sx > 0 ? -0.024 * S : 0.024 * S);
      sPivot.position.set(basePtX, L.footH + L.plinthH - 0.012 * S, basePtZ);
      sPivot.rotation.set(-0.08, 0, tiltZ);
      spearGroup.add(sPivot);

      const shaftGeo = makeTaperedTube([[0, 0, 0], [0, L.spearLen, 0]], [L.rShaft * 1.05, L.rShaft * 0.92], 8, 8, { capEnds: true });
      const shaft = makeMesh(`spear_shaft_${tag}`, shaftGeo, matWood);
      sPivot.add(shaft);
      shaftGeo.dispose();

      const butt = makeMesh(`spear_butt_${tag}`, buttCapGeo, matSteel);
      butt.position.set(0, -0.01 * S, 0);
      sPivot.add(butt);

      const collar = makeMesh(`spear_collar_${tag}`, spearCollarGeo, matBrass);
      collar.position.set(0, L.spearLen - 0.03 * S, 0);
      sPivot.add(collar);

      const head = markNamedPart(makeMesh(`spear_head_${tag}`, spearHeadGeo, matSteel));
      head.position.set(0, L.spearLen + 0.005 * S, 0);
      sPivot.add(head);

      const pennant = makeMesh(`spear_pennant_${tag}`, pennantGeo, matPennant);
      pennant.position.set(sx * 0.022 * S, L.spearLen - 0.025 * S, 0.012 * S);
      pennant.rotation.set(0.12, sx * 0.25, -tiltZ * 0.72);
      sPivot.add(pennant);
    }

    spearHeadGeo.dispose();
    spearCollarGeo.dispose();
    buttCapGeo.dispose();
    pennantGeo.dispose();
  }

  const shieldAnchor = makeGroup('shield_assembly_root');
  shieldAnchor.position.set(0, L.shieldCenterY, L.shieldCenterZ);
  animGroup.add(shieldAnchor);
  const shieldTiltOffset = makeOffsetGroup(shieldAnchor, 'shield_tilt_offset', { rot: [L.shieldTiltX, 0, 0] });

  const hw = L.shieldW * 0.5;
  const hh = L.shieldH * 0.5;
  let outerPts = [];
  let innerPts = [];
  let rivetPositions = [];

  if (shieldShape === 'round') {
    const segs = 24;
    const rimW = 0.068 * S;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      outerPts.push([Math.cos(a) * hw, Math.sin(a) * hh]);
    }
    for (let i = segs - 1; i >= 0; i--) {
      const a = (i / segs) * Math.PI * 2;
      innerPts.push([Math.cos(a) * (hw - rimW), Math.sin(a) * (hh - rimW)]);
    }
    const rRing = hw - rimW * 0.5;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      rivetPositions.push([Math.cos(a) * rRing, Math.sin(a) * rRing]);
    }
  } else if (shieldShape === 'kite') {
    const rawOuter = [
      [0, -hh],
      [hw * 0.44, -hh * 0.42],
      [hw * 0.88, hh * 0.26],
      [hw, hh * 0.68],
      [hw * 0.72, hh * 0.94],
      [0, hh],
      [-hw * 0.72, hh * 0.94],
      [-hw, hh * 0.68],
      [-hw * 0.88, hh * 0.26],
      [-hw * 0.44, -hh * 0.42]
    ];
    outerPts = rawOuter;
    innerPts = rawOuter.slice().reverse().map(([x, y]) => [x * 0.83, y * 0.85]);
    rivetPositions = [
      [0, -hh * 0.87], [hw * 0.40, -hh * 0.38], [hw * 0.80, hh * 0.24],
      [hw * 0.90, hh * 0.64], [hw * 0.64, hh * 0.86], [0, hh * 0.92],
      [-hw * 0.64, hh * 0.86], [-hw * 0.90, hh * 0.64], [-hw * 0.80, hh * 0.24],
      [-hw * 0.40, -hh * 0.38]
    ];
  } else {
    const rawOuter = [
      [0, -hh],
      [hw * 0.58, -hh * 0.62],
      [hw * 0.96, -hh * 0.08],
      [hw, hh * 0.64],
      [hw * 0.92, hh * 0.96],
      [0, hh],
      [-hw * 0.92, hh * 0.96],
      [-hw, hh * 0.64],
      [-hw * 0.96, -hh * 0.08],
      [-hw * 0.58, -hh * 0.62]
    ];
    outerPts = rawOuter;
    innerPts = rawOuter.slice().reverse().map(([x, y]) => [x * 0.83, y * 0.84]);
    rivetPositions = [
      [0, -hh * 0.88], [hw * 0.53, -hh * 0.56], [hw * 0.88, -hh * 0.06],
      [hw * 0.91, hh * 0.58], [hw * 0.83, hh * 0.88], [0, hh * 0.92],
      [-hw * 0.83, hh * 0.88], [-hw * 0.91, hh * 0.58], [-hw * 0.88, -hh * 0.06],
      [-hw * 0.53, -hh * 0.56]
    ];
  }

  const facePts = innerPts.slice().reverse().map(([x, y]) => [x * 1.03, y * 1.03]);
  const faceGeo = makeBeveledExtrude(facePts, L.faceThick, 0.006 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  });
  const faceMesh = markNamedPart(makeMesh('shield_heraldic_face', faceGeo, matField));
  faceMesh.position.set(0, 0, 0);
  shieldTiltOffset.add(faceMesh);
  faceGeo.dispose();

  const backGeo = makeBeveledExtrude(facePts, L.backThick, 0.005 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  });
  const backMesh = markNamedPart(makeMesh('shield_wood_backing', backGeo, matWood));
  backMesh.position.set(0, 0, -(L.faceThick * 0.5 + L.backThick * 0.5 - 0.002 * S));
  shieldTiltOffset.add(backMesh);
  backGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.rimThick, 0.009 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [innerPts]
  }));
  const rimMesh = markNamedPart(makeMesh('shield_metal_rim', rimGeo, matSteel));
  rimMesh.position.set(0, 0, -0.004 * S);
  shieldTiltOffset.add(rimMesh);
  rimGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetZ = L.rimThick * 0.5 - 0.002 * S;
  for (let i = 0; i < rivetPositions.length; i++) {
    const [rx, ry] = rivetPositions[i];
    const rivet = makeMesh(`shield_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(rx, ry, rivetZ);
    shieldTiltOffset.add(rivet);
  }
  rivetGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBoss * 1.08, 0.004 * S], [L.rBoss * 1.04, 0.016 * S],
    [L.rBoss * 0.86, 0.024 * S], [L.rBoss * 0.62, L.bossH * 0.78], [0, L.bossH]
  ], 16));
  const bossMesh = markNamedPart(makeMesh('shield_center_boss', bossGeo, matSteel));
  bossMesh.rotation.x = Math.PI * 0.5;
  bossMesh.position.set(0, L.bossLocalY, L.faceThick * 0.5 - 0.004 * S);
  shieldTiltOffset.add(bossMesh);
  bossGeo.dispose();

  const bossCollarGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBoss * 0.92, 0.014 * S, 8, 20));
  const bossCollar = makeMesh('shield_boss_collar', bossCollarGeo, matBrass);
  bossCollar.position.set(0, L.bossLocalY, L.faceThick * 0.5 + 0.012 * S);
  shieldTiltOffset.add(bossCollar);
  bossCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal(
    'core_pivot',
    shieldTiltOffset,
    [0, L.bossLocalY, L.faceThick * 0.5 + L.bossH - 0.004 * S],
    {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      idleMotion: { spinRpm: 12, spinAxis: 'z' }
    }
  ));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBoss * 0.34, 0)));
  const coreGem = markNamedPart(makeMesh('shield_core_gem', coreGemGeo, matCore, false));
  coreGem.scale.set(1.0, 1.0, 0.65);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const matHeraldDecal = makeCanvasDecal('mat_shield_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.field,
      primaryColor: pal.brass,
      accentColor: '#FFF6E5',
      transparentBg: true
    });
  }, {
    width: 256,
    height: 256,
    roughness: 0.36,
    metalness: 0.22,
    clipCircle: shieldShape === 'round'
  });

  const decalW = shieldShape === 'round' ? L.shieldW * 0.30 : L.shieldW * 0.36;
  const decalH = shieldShape === 'round' ? L.shieldW * 0.30 : L.shieldH * 0.22;
  const decalOffsetY = shieldShape === 'round' ? L.rShield * 0.44 : L.shieldH * 0.24;
  mountSurfaceDecal('shield_heraldry_crest', faceMesh, matHeraldDecal, [decalW, decalH], {
    face: '+z',
    shape: shieldShape === 'round' ? 'circle' : 'rect',
    offsetUV: [0, decalOffsetY],
    surfaceOffset: 0.0045 * S,
    parent: shieldTiltOffset
  });

  const backFaceZ = -(L.faceThick * 0.5 + L.backThick);
  const battenW = L.shieldW * 0.58;
  const battenGeo = makeRoundedBox(battenW, 0.052 * S, 0.024 * S, 0.007 * S, 1, 2.6);
  for (const [bIdx, by] of [[1, L.shieldH * 0.19], [2, -L.shieldH * 0.16]]) {
    const batten = makeMesh(`shield_back_batten_${bIdx}`, battenGeo, matWood);
    batten.position.set(0, by, backFaceZ - 0.006 * S);
    batten.rotation.z = (rand() - 0.5) * 0.03;
    shieldTiltOffset.add(batten);
  }
  battenGeo.dispose();

  const armStrapGeo = makeTaperedTube([
    [-0.12 * S, 0.05 * S, backFaceZ + 0.004 * S],
    [-0.12 * S, 0.05 * S, backFaceZ - 0.058 * S],
    [-0.12 * S, -0.07 * S, backFaceZ - 0.062 * S],
    [-0.12 * S, -0.07 * S, backFaceZ + 0.004 * S]
  ], 0.014 * S, 12, 8, { profile: 'strap', aspect: 2.2, capEnds: true });
  const armStrap = markNamedPart(makeMesh('shield_back_arm_strap', armStrapGeo, matLeather));
  shieldTiltOffset.add(armStrap);
  armStrapGeo.dispose();

  const gripBarGeo = makeTaperedTube([
    [0.12 * S, 0.09 * S, backFaceZ + 0.004 * S],
    [0.12 * S, 0.07 * S, backFaceZ - 0.056 * S],
    [0.12 * S, -0.07 * S, backFaceZ - 0.056 * S],
    [0.12 * S, -0.09 * S, backFaceZ + 0.004 * S]
  ], 0.015 * S, 12, 8, { capEnds: true });
  const gripBar = markNamedPart(makeMesh('shield_back_grip', gripBarGeo, matSteel));
  shieldTiltOffset.add(gripBar);
  gripBarGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const [kIdx, kx, ky] of [[1, -0.12 * S, 0.05 * S], [2, -0.12 * S, -0.07 * S]]) {
    const buckle = makeMesh(`shield_strap_buckle_${kIdx}`, buckleGeo, matBrass);
    buckle.position.set(kx, ky, backFaceZ - 0.012 * S);
    shieldTiltOffset.add(buckle);
  }
  buckleGeo.dispose();

  addSocket('front_entry', animGroup, [0, 0, pHD], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.shieldCenterY + L.shieldH * 0.52, L.shieldCenterZ - 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('shield_mount', shieldTiltOffset, [0, L.bossLocalY, L.faceThick * 0.5 + L.bossH + 0.02 * S], [0, 0, 0], {
    provides: 'shield',
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_shield_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shieldAnchor, {
    name: 'col_shield_body',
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