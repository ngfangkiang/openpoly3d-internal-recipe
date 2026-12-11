// Asset: halloween_pumpkin_wagon | Pack: holiday | OpenPoly3D V1.0 Recipe
// Cozy-spooky harvest wagon with spoked wooden wheels, hinged double tailgate doors, carved jack-o'-lanterns, hay bales, hanging lantern, and optional draped canopy.

export const meta = {
  id: 'halloween_pumpkin_wagon',
  name: 'Halloween Pumpkin Wagon',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'holiday_decor', 'customizable_colorway'],
  sceneTags: ['holiday', 'halloween', 'wagon', 'pumpkin', 'lantern', 'harvest', 'cozy_artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of wagon cargo bed for extra pumpkins, candy buckets, or loot crates',
    top_stack: 'Top crown of canopy or cargo bed for stacking spooky props or lanterns',
    slot_1: 'Front-right bed corner slot for an extra potion bottle or festive prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'autumn_harvest',
      options: ['autumn_harvest', 'midnight_haunt', 'witching_violet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wagonLength: {
      type: 'number',
      group: 'proportion',
      default: 1.72,
      min: 1.48,
      max: 2.04,
      step: 0.08
    },
    hasCanopy: {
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
      step: 0.2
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
      label: 'Autumn Harvest Wagon',
      values: { colorway: 'autumn_harvest', accentColor: '', wagonLength: 1.72, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Cart',
      values: { colorway: 'autumn_harvest', accentColor: '', wagonLength: 1.48, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Witching Wagon',
      values: { colorway: 'witching_violet', accentColor: '', wagonLength: 2.04, hasCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Haunt Glow',
      values: { colorway: 'midnight_haunt', accentColor: '#FF9E2C', wagonLength: 1.80, hasCanopy: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Bed Tailgate',
      values: { colorway: 'witching_violet', accentColor: '#3FB950', wagonLength: 1.88, hasCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carved_jack_o_lantern_cluster',
    'wrought_iron_spooky_lamppost',
    'halloween_candy_cauldron',
    'autumn_hay_bale_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeVaultedChestBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['autumn_harvest', 'midnight_haunt', 'witching_violet'], 'autumn_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wagonLength = clamp(options.wagonLength, 1.48, 2.04, 1.72);
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, wagonLength, hasCanopy, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    autumn_harvest:  { wood: '#8B5630', darkWood: '#5A341B', iron: '#353B45', brass: '#D4A24C', cloth: '#B84A27', clothAlt: '#F2E3C6', hay: '#D9A84E', pumpkin: '#E86A17', pumpkinAlt: '#D9531E', glow: '#FF9E2C' },
    midnight_haunt:  { wood: '#4E3B33', darkWood: '#322521', iron: '#2A2F38', brass: '#B6955A', cloth: '#2D3047', clothAlt: '#4A4E69', hay: '#B8954F', pumpkin: '#E0621B', pumpkinAlt: '#C94C22', glow: '#FF9E2C' },
    witching_violet: { wood: '#5E4238', darkWood: '#3A2825', iron: '#2E2A3B', brass: '#D8AD52', cloth: '#5B2E6E', clothAlt: '#2F243A', hay: '#CFA04C', pumpkin: '#EA6F1F', pumpkinAlt: '#6E8B3D', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.autumn_harvest;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bedD = wagonLength * S;
  const bedW = 1.08 * S;
  const wallH = 0.44 * S;
  const rWheelFront = 0.29 * S;
  const rWheelRear = 0.37 * S;
  const bedFloorY = rWheelRear + 0.17 * S;
  const frontAxleZ = bedD * 0.30;
  const rearAxleZ = -bedD * 0.28;
  const trackHalfW = bedW * 0.5 + 0.13 * S;
  const canopyRise = 0.64 * S;

  const L = strictLayout({
    S, bedD, bedW, wallH, rWheelFront, rWheelRear, bedFloorY,
    frontAxleZ, rearAxleZ, trackHalfW, canopyRise,
    smoothness: roleProfile?.smoothness || 2.35,
    hasCanopy
  });

  const matWood = makeMat('mat_wagon_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
  const matDarkWood = makeMat('mat_wagon_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.80, metalness: 0.02, microKind: 'bark', weathering: 'subtle' });
  const matWheelWood = makeMat('mat_wagon_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', aoAxis: 'radial_x' });
  const matWheelIron = makeMat('mat_wagon_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_x' });
  const matIron = makeMat('mat_wagon_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_wagon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matCloth = makeMat('mat_wagon_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
  const matClothAlt = makeMat('mat_wagon_cloth_alt', 'cloth_accent', { color: pal.clothAlt, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
  const matHay = makeMat('mat_wagon_hay', 'secondary_trim', { color: pal.hay, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket' });
  const matPumpkin = makeMat('mat_wagon_pumpkin', 'organic_skin', { color: pal.pumpkin, roughness: 0.44, metalness: 0.02 });
  const matPumpkinAlt = makeMat('mat_wagon_pumpkin_alt', 'organic_skin', { color: pal.pumpkinAlt, roughness: 0.46, metalness: 0.02 });
  const matStem = makeMat('mat_wagon_stem', 'wood_natural', { color: '#425E2C', roughness: 0.82, metalness: 0.01 });
  const matGlass = makeMat('mat_wagon_glass', 'glass_clear', { color: '#FFE7B3', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
  const matGlow = makeMat('mat_wagon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_wagon_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.16, h * 0.5, h * 0.22, 0.2 * Math.PI, 1.8 * Math.PI);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF2D6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST', w * 0.56, h * 0.38, w * 0.64);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('OCT 31', w * 0.56, h * 0.70, w * 0.60);
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.08 });

  const matJackFace = makeCanvasDecal('mat_wagon_jack_face', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFE08A';
    ctx2d.strokeStyle = '#4A1F0A';
    ctx2d.lineWidth = 6;
    const drawTri = (cx, cy, rw, rh) => {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - rh);
      ctx2d.lineTo(cx + rw, cy + rh);
      ctx2d.lineTo(cx - rw, cy + rh);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.stroke();
    };
    drawTri(w * 0.32, h * 0.36, w * 0.12, h * 0.11);
    drawTri(w * 0.68, h * 0.36, w * 0.12, h * 0.11);
    drawTri(w * 0.50, h * 0.52, w * 0.06, h * 0.06);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.66);
    ctx2d.lineTo(w * 0.30, h * 0.78);
    ctx2d.lineTo(w * 0.38, h * 0.69);
    ctx2d.lineTo(w * 0.50, h * 0.80);
    ctx2d.lineTo(w * 0.62, h * 0.69);
    ctx2d.lineTo(w * 0.70, h * 0.78);
    ctx2d.lineTo(w * 0.82, h * 0.66);
    ctx2d.lineTo(w * 0.72, h * 0.88);
    ctx2d.lineTo(w * 0.28, h * 0.88);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.stroke();
  }, {
    width: 256, height: 256, roughness: 0.16, metalness: 0.05, transparent: true,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.autumn_harvest;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wagon_wood) matByName.mat_wagon_wood.color.set(p.wood);
    if (matByName.mat_wagon_wheel_wood) matByName.mat_wagon_wheel_wood.color.set(p.wood);
    if (matByName.mat_wagon_dark_wood) matByName.mat_wagon_dark_wood.color.set(p.darkWood);
    if (matByName.mat_wagon_iron) matByName.mat_wagon_iron.color.set(p.iron);
    if (matByName.mat_wagon_wheel_iron) matByName.mat_wagon_wheel_iron.color.set(p.iron);
    if (matByName.mat_wagon_brass) matByName.mat_wagon_brass.color.set(p.brass);
    if (matByName.mat_wagon_cloth) matByName.mat_wagon_cloth.color.set(p.cloth);
    if (matByName.mat_wagon_cloth_alt) matByName.mat_wagon_cloth_alt.color.set(p.clothAlt);
    if (matByName.mat_wagon_hay) matByName.mat_wagon_hay.color.set(p.hay);
    if (matByName.mat_wagon_pumpkin) matByName.mat_wagon_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_wagon_pumpkin_alt) matByName.mat_wagon_pumpkin_alt.color.set(p.pumpkinAlt);
    if (matByName.mat_wagon_glow) {
      matByName.mat_wagon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_wagon_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_wagon_glow, gHex, 1.55);
    }
    if (matByName.mat_wagon_jack_face) {
      setDayEmissive(matByName.mat_wagon_jack_face, gHex, 0.22);
      setNightEmissive(matByName.mat_wagon_jack_face, gHex, 1.45);
    }
  });

  // 1. Undercarriage: axles, bolsters, chassis rails, and curved pull tongue
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, L.bedD * 0.90, 0.014 * S, 2, L.smoothness));
  for (const sgn of [-1, 1]) {
    const beam = makeMesh(`chassis_rail_${sgn > 0 ? 'l' : 'r'}`, beamGeo, matDarkWood);
    beam.position.set(sgn * (L.bedW * 0.34), L.bedFloorY - 0.055 * S, 0);
    animGroup.add(beam);
  }
  beamGeo.dispose();

  const bolsterSpecs = [
    ['front', L.frontAxleZ, L.rWheelFront],
    ['rear', L.rearAxleZ, L.rWheelRear]
  ];
  for (const [bTag, zPos, rW] of bolsterSpecs) {
    makeStrutBetween(`axle_${bTag}`, [-L.trackHalfW, rW, zPos], [L.trackHalfW, rW, zPos], 0.036 * S, matIron, { parent: animGroup });
    const bolsterH = Math.max(0.08 * S, L.bedFloorY - 0.055 * S - rW + 0.025 * S);
    const bolster = makeMesh(`bolster_${bTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.92, bolsterH, 0.11 * S, 0.016 * S, 2, L.smoothness)), matDarkWood);
    bolster.position.set(0, rW + bolsterH * 0.5 - 0.01 * S, zPos);
    animGroup.add(bolster);
  }

  for (const sgn of [-1, 1]) {
    const shaftGeo = makeTaperedTube([
      [sgn * 0.16 * S, L.rWheelFront + 0.02 * S, L.frontAxleZ - 0.04 * S],
      [sgn * 0.19 * S, L.rWheelFront + 0.06 * S, L.bedD * 0.5 + 0.14 * S],
      [sgn * 0.21 * S, L.rWheelFront + 0.16 * S, L.bedD * 0.5 + 0.54 * S]
    ], [0.028 * S, 0.025 * S, 0.022 * S], 10, 8);
    animGroup.add(makeMesh(`hitch_shaft_${sgn > 0 ? 'l' : 'r'}`, shaftGeo, matDarkWood));
    shaftGeo.dispose();
  }
  makeStrutBetween(
    'hitch_crossbar',
    [-0.26 * S, L.rWheelFront + 0.16 * S, L.bedD * 0.5 + 0.52 * S],
    [0.26 * S, L.rWheelFront + 0.16 * S, L.bedD * 0.5 + 0.52 * S],
    0.024 * S, matIron, { parent: animGroup }
  );

  // 2. Four spoked wooden wagon wheels (zeroed rotary pivots, radial_x AO)
  const buildSpokedWheel = (pivotName, posXYZ, rW) => {
    const wPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, posXYZ, {
      role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const tireTube = 0.020 * S;
    const felloeTube = 0.028 * S;
    const tireGeo = new THREE.TorusGeometry(rW - tireTube, tireTube, 8, 22);
    tireGeo.rotateY(Math.PI * 0.5);
    wPivot.add(makeMesh(`${pivotName}_tire`, tireGeo, matWheelIron));
    tireGeo.dispose();

    const felloeGeo = new THREE.TorusGeometry(rW - tireTube - felloeTube * 0.82, felloeTube, 8, 22);
    felloeGeo.rotateY(Math.PI * 0.5);
    wPivot.add(makeMesh(`${pivotName}_felloe`, felloeGeo, matWheelWood));
    felloeGeo.dispose();

    const rHub = 0.068 * S;
    const hubHalfW = 0.056 * S;
    const hubGeo = makeLatheProfile([
      [0, -hubHalfW], [rHub * 0.68, -hubHalfW], [rHub, -hubHalfW * 0.45],
      [rHub, hubHalfW * 0.45], [rHub * 0.68, hubHalfW], [0, hubHalfW]
    ], 12);
    hubGeo.rotateZ(-Math.PI * 0.5);
    wPivot.add(makeMesh(`${pivotName}_hub`, hubGeo, matWheelWood));
    hubGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, -hubHalfW - 0.012 * S], [rHub * 0.54, -hubHalfW - 0.012 * S],
      [rHub * 0.62, -hubHalfW + 0.010 * S], [0, -hubHalfW + 0.010 * S]
    ], 10);
    capGeo.rotateZ(posXYZ[0] > 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
    wPivot.add(makeMesh(`${pivotName}_cap`, capGeo, matWheelIron));
    capGeo.dispose();

    const spokeLen = (rW - tireTube - felloeTube * 0.6) - rHub * 0.55;
    const spokeMidR = rHub * 0.55 + spokeLen * 0.5;
    const spokeGeo = makeRoundedBox(0.028 * S, spokeLen, 0.032 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const spoke = makeMesh(`${pivotName}_spoke_${i + 1}`, spokeGeo, matWheelWood);
      spoke.position.set(0, Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR);
      spoke.rotation.x = ang;
      wPivot.add(spoke);
    }
    spokeGeo.dispose();
  };

  buildSpokedWheel('wheel_fl_pivot', [L.trackHalfW, L.rWheelFront, L.frontAxleZ], L.rWheelFront);
  buildSpokedWheel('wheel_fr_pivot', [-L.trackHalfW, L.rWheelFront, L.frontAxleZ], L.rWheelFront);
  buildSpokedWheel('wheel_rl_pivot', [L.trackHalfW, L.rWheelRear, L.rearAxleZ], L.rWheelRear);
  buildSpokedWheel('wheel_rr_pivot', [-L.trackHalfW, L.rWheelRear, L.rearAxleZ], L.rWheelRear);

  // 3. Wagon bed deck, front headboard, slatted side walls, corner iron & rivets
  const bedFloor = markNamedPart(makeMesh(
    'wagon_bed_floor',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.068 * S, L.bedD, 0.014 * S, 2, L.smoothness)),
    matWood
  ));
  bedFloor.position.set(0, L.bedFloorY, 0);
  animGroup.add(bedFloor);

  const headboard = markNamedPart(makeMesh(
    'wagon_front_headboard',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.02 * S, L.wallH + 0.06 * S, 0.052 * S, 0.012 * S, 2, L.smoothness)),
    matWood
  ));
  headboard.position.set(0, L.bedFloorY + (L.wallH + 0.06 * S) * 0.5 + 0.018 * S, L.bedD * 0.5 - 0.026 * S);
  animGroup.add(headboard);

  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.28 * S, 0], [-0.22 * S, 0.11 * S], [0, 0.16 * S], [0.22 * S, 0.11 * S], [0.28 * S, 0]],
    0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }
  ));
  const frontCrest = makeMesh('wagon_front_crest', crestGeo, matDarkWood);
  frontCrest.position.set(0, L.bedFloorY + L.wallH + 0.065 * S, L.bedD * 0.5 - 0.026 * S);
  animGroup.add(frontCrest);
  crestGeo.dispose();

  mountSurfaceDecal('wagon_front_plaque', headboard, matSignDecal, [0.54 * S, 0.26 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.105 * S, L.bedD - 0.04 * S, 0.010 * S, 2, L.smoothness));
  const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.wallH + 0.08 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.095 * S, 0.064 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideX = sgn * (L.bedW * 0.5 - 0.024 * S);
    for (let r = 0; r < 3; r++) {
      const slat = makeMesh(`wagon_slat_${tag}_${r + 1}`, slatGeo, r === 1 ? matDarkWood : matWood);
      slat.position.set(sideX, L.bedFloorY + 0.095 * S + r * 0.145 * S, 0);
      animGroup.add(slat);
    }
    const stakeZList = [L.bedD * 0.5 - 0.03 * S, L.bedD * 0.16, -L.bedD * 0.16, -L.bedD * 0.5 + 0.03 * S];
    for (let si = 0; si < stakeZList.length; si++) {
      const sz = stakeZList[si];
      const stake = makeMesh(`wagon_stake_${tag}_${si + 1}`, stakeGeo, matDarkWood);
      stake.position.set(sideX + sgn * 0.012 * S, L.bedFloorY + (L.wallH + 0.08 * S) * 0.5 + 0.01 * S, sz);
      animGroup.add(stake);

      if (si === 0 || si === stakeZList.length - 1) {
        const brk = makeMesh(`wagon_bracket_${tag}_${si === 0 ? 'f' : 'b'}`, bracketGeo, matIron);
        brk.position.set(sideX + sgn * 0.012 * S, L.bedFloorY + L.wallH * 0.85, sz);
        animGroup.add(brk);

        const riv = makeMesh(`wagon_rivet_${tag}_${si === 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sideX + sgn * 0.044 * S, L.bedFloorY + L.wallH * 0.85, sz);
        animGroup.add(riv);
      }
    }
  }
  slatGeo.dispose(); stakeGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  // 4. Hinged double rear tailgate doors (door_l_pivot / door_r_pivot, outward -Z swing clear of rear wheels)
  const doorW = L.bedW * 0.5 - 0.042 * S;
  const doorH = L.wallH - 0.02 * S;
  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.044 * S, 0.010 * S, 2, L.smoothness));
  const doorStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.86, 0.048 * S, 0.056 * S, 0.007 * S, 1, 3.0));
  const doorHingeY = L.bedFloorY + doorH * 0.5 + 0.034 * S;
  const doorHingeZ = -L.bedD * 0.5 + 0.026 * S;

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const dPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [sgn * (L.bedW * 0.5 - 0.032 * S), doorHingeY, doorHingeZ], {
      role: 'tailgate_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: side === 'l' ? [-85, 0] : [0, 85] },
      defaultOpenRatio: openAmount
    }));
    const openAngle = (side === 'l' ? -1 : 1) * openAmount * 1.32;
    const dOffset = makeOffsetGroup(dPivot, `door_${side}_offset`, { rot: [0, openAngle, 0] });

    const leaf = makeMesh(`tailgate_leaf_${side}`, doorPanelGeo, matWood);
    leaf.position.set(-sgn * doorW * 0.5, 0, 0);
    dOffset.add(leaf);

    for (const [sIdx, sy] of [[1, doorH * 0.28], [2, -doorH * 0.28]]) {
      const strap = makeMesh(`tailgate_strap_${side}_${sIdx}`, doorStrapGeo, matIron);
      strap.position.set(-sgn * doorW * 0.45, sy, -0.004 * S);
      dOffset.add(strap);
    }

    const handle = makeMesh(`tailgate_latch_${side}`, makeRoundedBox(0.036 * S, 0.095 * S, 0.036 * S, 0.008 * S, 1, 2.8), matBrass);
    handle.position.set(-sgn * (doorW - 0.045 * S), 0.02 * S, -0.028 * S);
    dOffset.add(handle);
  }
  doorPanelGeo.dispose(); doorStrapGeo.dispose();

  // 5. Harvest cargo: stacked hay bales + Big-Medium-Small carved jack-o'-lanterns
  const baleH = 0.26 * S;
  const bale1 = markNamedPart(makeMesh('cargo_hay_bale_front', makeRoundedBox(0.66 * S, baleH, 0.44 * S, 0.045 * S, 2, 2.2), matHay));
  bale1.position.set(-0.08 * S, L.bedFloorY + 0.028 * S + baleH * 0.5, L.bedD * 0.20);
  bale1.rotation.y = (rand() - 0.5) * 0.08;
  animGroup.add(bale1);

  const bale2 = makeMesh('cargo_hay_bale_rear', makeRoundedBox(0.54 * S, baleH * 0.88, 0.40 * S, 0.042 * S, 2, 2.2), matHay);
  bale2.position.set(0.14 * S, L.bedFloorY + 0.028 * S + baleH * 0.44, -L.bedD * 0.16);
  bale2.rotation.y = 0.12 + (rand() - 0.5) * 0.06;
  animGroup.add(bale2);

  const twineGeo = makeRoundedBox(0.024 * S, baleH + 0.016 * S, 0.456 * S, 0.006 * S, 1, 2.4);
  for (const tx of [-0.18 * S, 0.18 * S]) {
    const twine = makeMesh(`hay_twine_${tx > 0 ? 'l' : 'r'}`, twineGeo, matDarkWood);
    twine.position.set(bale1.position.x + tx, bale1.position.y, bale1.position.z);
    twine.rotation.y = bale1.rotation.y;
    animGroup.add(twine);
  }
  twineGeo.dispose();

  const buildJackOLantern = (pName, posXYZ, rPump, matBody, yawRad, hasFace) => {
    const pGroup = markNamedPart(makeMesh(
      pName,
      makeSmoothBlob(rPump, { wSeg: 14, hSeg: 10, amp: 0.055, freq: 5.0, scaleX: 1.12, scaleY: 0.80, scaleZ: 1.12, seed: Math.round(rPump * 1000) }),
      matBody
    ));
    pGroup.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
    pGroup.rotation.y = yawRad;
    animGroup.add(pGroup);

    const stemGeo = makeTaperedTube([
      [0, rPump * 0.68, 0],
      [0.015 * S, rPump * 0.92, -0.01 * S],
      [0.045 * S, rPump * 1.10, -0.025 * S]
    ], [rPump * 0.16, rPump * 0.12, rPump * 0.07], 6, 7);
    const stem = makeMesh(`${pName}_stem`, stemGeo, matStem);
    stem.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
    stem.rotation.y = yawRad;
    animGroup.add(stem);
    stemGeo.dispose();

    if (hasFace) {
      mountSurfaceDecal(`${pName}_face`, pGroup, matJackFace, [rPump * 1.18, rPump * 0.96], {
        face: '+z',
        surfaceOffset: 0.006 * S,
        conformToSurface: 'auto',
        parent: animGroup
      });
    }
  };

  const rHeroPump = 0.24 * S;
  buildJackOLantern('hero_jack_o_lantern', [-0.06 * S, L.bedFloorY + 0.024 * S + baleH + rHeroPump * 0.74, L.bedD * 0.19], rHeroPump, matPumpkin, 0.24, true);

  const rMidPump = 0.18 * S;
  buildJackOLantern('rear_jack_o_lantern', [0.16 * S, L.bedFloorY + 0.024 * S + baleH * 0.88 + rMidPump * 0.74, -L.bedD * 0.17], rMidPump, matPumpkinAlt, Math.PI - 0.35, true);

  const rSmallPump = 0.14 * S;
  buildJackOLantern('side_pumpkin_gourd', [-0.26 * S, L.bedFloorY + 0.024 * S + rSmallPump * 0.74, -L.bedD * 0.24], rSmallPump, matPumpkin, -1.1, false);

  // 6. Asymmetric focal accent: front-left scrolled wrought-iron crook + hanging brass lantern
  const hookBaseX = L.bedW * 0.5 - 0.012 * S;
  const hookBaseY = L.bedFloorY + L.wallH + 0.04 * S;
  const hookBaseZ = L.bedD * 0.5 - 0.03 * S;
  const hookTip = [hookBaseX + 0.18 * S, hookBaseY + 0.34 * S, hookBaseZ + 0.18 * S];
  const crookGeo = makeTaperedTube([
    [hookBaseX, hookBaseY - 0.04 * S, hookBaseZ],
    [hookBaseX + 0.03 * S, hookBaseY + 0.28 * S, hookBaseZ + 0.04 * S],
    [hookBaseX + 0.12 * S, hookBaseY + 0.42 * S, hookBaseZ + 0.14 * S],
    hookTip
  ], [0.020 * S, 0.016 * S, 0.014 * S, 0.012 * S], 12, 8);
  animGroup.add(markNamedPart(makeMesh('lantern_shepherd_crook', crookGeo, matIron)));
  crookGeo.dispose();

  const ringMesh = makeMesh('lantern_hang_ring', new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12), matBrass);
  ringMesh.position.set(hookTip[0], hookTip[1] - 0.018 * S, hookTip[2]);
  animGroup.add(ringMesh);

  const lanternTopY = hookTip[1] - 0.042 * S;
  const lanternBodyH = 0.19 * S;
  const lanternCapGeo = makeLatheProfile([
    [0, 0.08 * S], [0.025 * S, 0.068 * S], [0.095 * S, 0.01 * S], [0.095 * S, 0], [0, 0]
  ], 8);
  const lanternCap = makeMesh('hanging_lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(hookTip[0], lanternTopY - 0.075 * S, hookTip[2]);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlass = makeMesh('hanging_lantern_glass', makeRoundedBox(0.13 * S, lanternBodyH, 0.13 * S, 0.018 * S, 2, 2.2), matGlass, false);
  lanternGlass.position.set(hookTip[0], lanternTopY - 0.075 * S - lanternBodyH * 0.5, hookTip[2]);
  animGroup.add(lanternGlass);

  const lanternCore = markNamedPart(makeMesh('hanging_lantern_core', makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.0, scaleY: 1.35, seed: 19 }), matGlow, false));
  lanternCore.position.set(hookTip[0], lanternGlass.position.y - 0.01 * S, hookTip[2]);
  animGroup.add(lanternCore);

  const lanternBase = makeMesh('hanging_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.036 * S, 0.155 * S, 0.010 * S, 1, 2.6)), matIron);
  lanternBase.position.set(hookTip[0], lanternGlass.position.y - lanternBodyH * 0.5 - 0.014 * S, hookTip[2]);
  animGroup.add(lanternBase);

  // 7. Structure knob: optional curved timber hoops, draped harvest canopy, and pennant bunting
  if (L.hasCanopy) {
    const hoopBaseY = L.bedFloorY + L.wallH + 0.04 * S;
    const hoopHalfW = L.bedW * 0.5 - 0.014 * S;
    const hoopZList = [L.bedD * 0.44, 0, -L.bedD * 0.44];
    for (let hi = 0; hi < hoopZList.length; hi++) {
      const hz = hoopZList[hi];
      const hoopPts = [];
      for (let k = 0; k <= 10; k++) {
        const ang = (k / 10) * Math.PI;
        hoopPts.push([Math.cos(ang) * hoopHalfW, hoopBaseY + Math.sin(ang) * L.canopyRise, hz]);
      }
      const hoopGeo = makeTaperedTube(hoopPts, 0.022 * S, 14, 7);
      animGroup.add(makeMesh(`canopy_hoop_${hi + 1}`, hoopGeo, matDarkWood));
      hoopGeo.dispose();
    }

    const canopyGeo = makeVaultedChestBox(
      L.bedW + 0.05 * S, L.bedW + 0.05 * S, 0.09 * S,
      L.bedD + 0.08 * S, L.bedD + 0.08 * S, L.canopyRise + 0.025 * S,
      { hollow: true, wallThickness: 0.032 * S }
    );
    const canopyMesh = markNamedPart(makeMesh('wagon_harvest_canopy', canopyGeo, matCloth));
    canopyMesh.position.set(0, hoopBaseY + 0.035 * S, 0);
    canopyMesh.userData.aoOccluder = false;
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const flagGeo = makeBeveledExtrude(
      [[-0.065 * S, 0], [0.065 * S, 0], [0, -0.115 * S]],
      0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      for (let fi = 0; fi < 5; fi++) {
        const fz = -L.bedD * 0.38 + (fi / 4) * (L.bedD * 0.76);
        const flag = makeMesh(`canopy_bunting_${sideTag}_${fi + 1}`, flagGeo, fi % 2 === 0 ? matClothAlt : matPumpkin);
        flag.position.set(sgn * (L.bedW * 0.5 + 0.026 * S), hoopBaseY + 0.012 * S, fz);
        animGroup.add(flag);
      }
    }
    flagGeo.dispose();
  }

  // 8. Sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.bedFloorY + 0.34 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasCanopy ? L.bedFloorY + L.wallH + L.canopyRise + 0.14 * S : L.bedFloorY + L.wallH + 0.24 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-0.26 * S, L.bedFloorY + 0.18 * S, L.bedD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_wagon_body',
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