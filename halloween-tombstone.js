// Asset: halloween_tombstone | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'halloween_tombstone',
  name: 'Halloween Tombstone',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'decorative_prop', 'night_glow', 'customizable_colorway'],
  sceneTags: ['halloween', 'holiday', 'tombstone', 'graveyard', 'spooky', 'pumpkin', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of tombstone for perched crow, raven, or eerie status VFX',
    slot_1: 'Front-left plinth ledge for candles, offerings, or small spooky props',
    slot_2: 'Front-right plinth ledge for pumpkins, lanterns, or small spooky props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'obsidian_crypt', 'weathered_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoneHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.50,
      step: 0.05
    },
    hasLanternAndPumpkin: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasIronFence: {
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Graveyard Headstone',
      values: {
        colorway: 'mossy_granite',
        accentColor: '',
        stoneHeight: 1.15,
        hasLanternAndPumpkin: true,
        hasIronFence: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Simple Weathered Marker',
      values: {
        colorway: 'weathered_sandstone',
        accentColor: '',
        stoneHeight: 0.90,
        hasLanternAndPumpkin: false,
        hasIronFence: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Obsidian Monument',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '',
        stoneHeight: 1.45,
        hasLanternAndPumpkin: true,
        hasIronFence: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Haunted Midnight Shrine',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '#FF9E2C',
        stoneHeight: 1.20,
        hasLanternAndPumpkin: true,
        hasIronFence: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Spectral Rune Stele',
      values: {
        colorway: 'mossy_granite',
        accentColor: '#00E5FF',
        stoneHeight: 1.30,
        hasLanternAndPumpkin: true,
        hasIronFence: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'halloween_jack_o_lantern',
    'spooky_wrought_iron_gate',
    'graveyard_candle_lantern',
    'haunted_gnarled_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'obsidian_crypt', 'weathered_sandstone'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoneHeight = clamp(options.stoneHeight, 0.90, 1.50, 1.15);
  const hasLanternAndPumpkin = options.hasLanternAndPumpkin !== undefined ? Boolean(options.hasLanternAndPumpkin) : true;
  const hasIronFence = options.hasIronFence !== undefined ? Boolean(options.hasIronFence) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    stoneHeight,
    hasLanternAndPumpkin,
    hasIronFence,
    nightMode,
    scale: scaleVal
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
    mossy_granite: {
      stone: '#7A828E',
      stoneTrim: '#5B636E',
      soil: '#4B3A2E',
      moss: '#3E824D',
      iron: '#323842',
      pumpkin: '#E87324',
      wax: '#F5E9D3',
      glow: '#FF9E2C',
      rune: '#4CE0B3'
    },
    obsidian_crypt: {
      stone: '#484E5A',
      stoneTrim: '#343944',
      soil: '#383034',
      moss: '#366954',
      iron: '#242933',
      pumpkin: '#D9641E',
      wax: '#E8DEC8',
      glow: '#FF8A2B',
      rune: '#00E5FF'
    },
    weathered_sandstone: {
      stone: '#B59E7D',
      stoneTrim: '#8E795C',
      soil: '#5A4633',
      moss: '#5C8242',
      iron: '#3F3A36',
      pumpkin: '#E67A2E',
      wax: '#FFF4E0',
      glow: '#FFB142',
      rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const glowHex = resolveHex(accentColor, pal.glow);
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const moundW = 1.24 * S;
  const moundD = 0.94 * S;
  const moundH = 0.11 * S;
  const plinthLowerW = 0.96 * S;
  const plinthLowerH = 0.12 * S;
  const plinthLowerD = 0.64 * S;
  const plinthUpperW = 0.78 * S;
  const plinthUpperH = 0.10 * S;
  const plinthUpperD = 0.36 * S;
  const slabW = 0.66 * S;
  const slabH = stoneHeight * S;
  const slabD = 0.17 * S;
  const slabCenterZ = -0.06 * S;
  const slabBaseY = plinthLowerH + plinthUpperH - 0.025 * S;
  const slabFrontZ = slabCenterZ + slabD * 0.5;
  const slabBackZ = slabCenterZ - slabD * 0.5;
  const fenceZ = slabBackZ - 0.12 * S;
  const fenceHalfW = plinthLowerW * 0.45;
  const fencePostH = Math.min(slabH * 0.68, 0.76 * S);
  const rPumpkin = 0.115 * S;
  const rCandleTall = 0.032 * S;
  const rCandleShort = 0.027 * S;
  const rSkull = 0.056 * S;

  const L = strictLayout({
    S,
    moundW,
    moundD,
    moundH,
    plinthLowerW,
    plinthLowerH,
    plinthLowerD,
    plinthUpperW,
    plinthUpperH,
    plinthUpperD,
    slabW,
    slabH,
    slabD,
    slabCenterZ,
    slabBaseY,
    slabFrontZ,
    slabBackZ,
    fenceZ,
    fenceHalfW,
    fencePostH,
    rPumpkin,
    rCandleTall,
    rCandleShort,
    rSkull,
    hasLanternAndPumpkin,
    hasIronFence
  });

  const matStone = makeMat('mat_tomb_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneTrim = makeMat('mat_tomb_trim', 'secondary_trim', {
    color: pal.stoneTrim,
    roughness: 0.78,
    metalness: 0.05,
    microTexture: true,
    microKind: 'stone'
  });
  const matSoil = makeMat('mat_tomb_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.90,
    metalness: 0.02
  });
  const matMoss = makeMat('mat_tomb_moss', 'cloth_accent', {
    color: pal.moss,
    roughness: 0.84,
    metalness: 0.02
  });
  const matIron = makeMat('mat_tomb_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matPumpkin = makeMat('mat_tomb_pumpkin', 'organic_skin', {
    color: pal.pumpkin,
    roughness: 0.44,
    metalness: 0.04
  });
  const matWax = makeMat('mat_tomb_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.48,
    metalness: 0.02
  });
  const matSkull = makeMat('mat_tomb_skull', 'secondary_trim', {
    color: '#D8D2C5',
    roughness: 0.62,
    metalness: 0.03
  });
  const matEyeDark = makeMat('mat_tomb_eye_dark', 'metal_hardware', {
    color: '#1A1C22',
    roughness: 0.14,
    metalness: 0.12
  });
  const matGlow = makeMat('mat_tomb_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.75 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  const matEpitaphDecal = makeCanvasDecal('mat_tomb_epitaph_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#3B404A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B7380';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#252930';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = '#E4E8EE';
    ctx2d.font = 'bold 64px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('R.I.P.', w * 0.5, h * 0.36, w - 64);

    ctx2d.strokeStyle = '#9BA4B2';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.54);
    ctx2d.lineTo(w * 0.78, h * 0.54);
    ctx2d.stroke();

    ctx2d.fillStyle = '#B8C0CC';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('OCT XXXI', w * 0.5, h * 0.68, w - 72);

    ctx2d.strokeStyle = '#22262C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.72, 18);
    ctx2d.lineTo(w * 0.65, h * 0.22);
    ctx2d.lineTo(w * 0.70, h * 0.30);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    roughness: 0.78,
    metalness: 0.04,
    transparent: false,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matPumpkinFaceDecal = makeCanvasDecal('mat_pumpkin_face_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFE08A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.42);
    ctx2d.lineTo(w * 0.36, h * 0.24);
    ctx2d.lineTo(w * 0.44, h * 0.42);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.76, h * 0.42);
    ctx2d.lineTo(w * 0.64, h * 0.24);
    ctx2d.lineTo(w * 0.56, h * 0.42);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.46);
    ctx2d.lineTo(w * 0.45, h * 0.56);
    ctx2d.lineTo(w * 0.55, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.20, h * 0.64);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.88, w * 0.80, h * 0.64);
    ctx2d.lineTo(w * 0.72, h * 0.72);
    ctx2d.lineTo(w * 0.64, h * 0.67);
    ctx2d.lineTo(w * 0.56, h * 0.75);
    ctx2d.lineTo(w * 0.44, h * 0.75);
    ctx2d.lineTo(w * 0.36, h * 0.67);
    ctx2d.lineTo(w * 0.28, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 128,
    height: 128,
    roughness: 0.18,
    metalness: 0.05,
    alphaTest: 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    const rClr = rHex(applied.accentColor, p.rune);
    if (matByName.mat_tomb_stone) matByName.mat_tomb_stone.color.set(p.stone);
    if (matByName.mat_tomb_trim) matByName.mat_tomb_trim.color.set(p.stoneTrim);
    if (matByName.mat_tomb_soil) matByName.mat_tomb_soil.color.set(p.soil);
    if (matByName.mat_tomb_moss) matByName.mat_tomb_moss.color.set(p.moss);
    if (matByName.mat_tomb_iron) matByName.mat_tomb_iron.color.set(p.iron);
    if (matByName.mat_tomb_pumpkin) matByName.mat_tomb_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_tomb_wax) matByName.mat_tomb_wax.color.set(p.wax);
    if (matByName.mat_tomb_glow) {
      matByName.mat_tomb_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tomb_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_tomb_glow, gHex, 1.75);
    }
    if (matByName.mat_tomb_epitaph_decal) {
      setDayEmissive(matByName.mat_tomb_epitaph_decal, rClr, 0.04);
      setNightEmissive(matByName.mat_tomb_epitaph_decal, rClr, 0.85);
    }
    if (matByName.mat_pumpkin_face_decal) {
      setDayEmissive(matByName.mat_pumpkin_face_decal, gHex, 0.25);
      setNightEmissive(matByName.mat_pumpkin_face_decal, gHex, 1.65);
    }
  });

  // 1. Primary Earth Mound & Two-Tier Stepped Plinth
  const moundGeo = makeSmoothBlob(0.50 * S, {
    wSeg: 16,
    hSeg: 10,
    amp: 0.07,
    freq: 2.6,
    scaleX: L.moundW / (1.0 * S),
    scaleY: L.moundH / (0.50 * S),
    scaleZ: L.moundD / (1.0 * S),
    seed: 19
  });
  const moundMesh = markNamedPart(makeMesh('grave_earth_mound', moundGeo, matSoil));
  moundMesh.position.set(0, L.moundH * 0.44, 0.02 * S);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthLowerW, L.plinthLowerH, L.plinthLowerD, 0.022 * S,
    { segments: 2, smoothness: 2.35, taper: 0.94 }
  ));
  const plinthLower = markNamedPart(makeMesh('tombstone_plinth_lower', plinthLowerGeo, matStoneTrim));
  plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.018 * S,
    { segments: 2, smoothness: 2.35, taper: 0.93 }
  ));
  const plinthUpper = markNamedPart(makeMesh('tombstone_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.008 * S, L.slabCenterZ);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  // 2. Hero Gothic Arched Tombstone Slab (Subtle Organic Tilt)
  const slabGroup = markNamedPart(makeGroup('tombstone_slab_group'));
  slabGroup.position.set(0, L.slabBaseY, L.slabCenterZ);
  slabGroup.rotation.z = -0.042;
  animGroup.add(slabGroup);

  const halfSW = L.slabW * 0.5;
  const shoulderY = L.slabH * 0.66;
  const archPts = [
    [-halfSW * 1.04, 0],
    [halfSW * 1.04, 0],
    [halfSW * 0.98, shoulderY],
    [halfSW * 0.86, L.slabH * 0.82],
    [halfSW * 0.52, L.slabH * 0.94],
    [0, L.slabH],
    [-halfSW * 0.52, L.slabH * 0.94],
    [-halfSW * 0.86, L.slabH * 0.82],
    [-halfSW * 0.98, shoulderY]
  ];
  const slabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.slabD, 0.018 * S, {
    axis: 'z',
    cornerRadius: 0.022 * S,
    bevelSegments: 2,
    smoothBevel: true
  }));
  const slabMesh = markNamedPart(makeMesh('tombstone_slab', slabGeo, matStone));
  slabGroup.add(slabMesh);
  slabGeo.dispose();

  // Gothic Crown Hood Molding & Top Cross Finial
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.slabW * 0.42, 0.065 * S, L.slabD + 0.036 * S, 0.014 * S,
    { segments: 2, smoothness: 2.3 }
  ));
  const crownCap = markNamedPart(makeMesh('tombstone_crown_cap', crownGeo, matStoneTrim));
  crownCap.position.set(0, L.slabH - 0.015 * S, 0);
  slabGroup.add(crownCap);
  crownGeo.dispose();

  const crossVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.22 * S, 0.056 * S, 0.010 * S, 2, 2.4));
  const crossVert = markNamedPart(makeMesh('tombstone_finial_cross_v', crossVertGeo, matStoneTrim));
  crossVert.position.set(0, L.slabH + 0.10 * S, 0);
  slabGroup.add(crossVert);
  crossVertGeo.dispose();

  const crossHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.052 * S, 0.048 * S, 0.009 * S, 2, 2.4));
  const crossHoriz = makeMesh('tombstone_finial_cross_h', crossHorizGeo, matStoneTrim);
  crossHoriz.position.set(0, L.slabH + 0.13 * S, 0);
  slabGroup.add(crossHoriz);
  crossHorizGeo.dispose();

  // Front Recessed Epitaph Frame + R.I.P. Decal
  const panelW = L.slabW * 0.72;
  const panelH = L.slabH * 0.46;
  const panelD = 0.038 * S;
  const recessGeo = makeRecessedPanel(panelW, panelH, panelD, 0.034 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const epitaphPanel = markNamedPart(makeMesh('tombstone_epitaph_panel', recessGeo, matStoneTrim));
  epitaphPanel.position.set(0, L.slabH * 0.36, L.slabD * 0.5 + 0.014 * S);
  slabGroup.add(epitaphPanel);
  recessGeo.dispose();

  mountSurfaceDecal('tombstone_rip_decal', epitaphPanel, matEpitaphDecal, [panelW * 0.80, panelH * 0.80], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.004 * S,
    parent: slabGroup
  });

  // Stylized Vinyl Skull Medallion above Epitaph
  const skullGroup = markNamedPart(makeGroup('tombstone_skull_crest'));
  skullGroup.position.set(0, L.slabH * 0.76, L.slabD * 0.5 + 0.018 * S);
  slabGroup.add(skullGroup);

  const craniumGeo = makeSmoothBlob(L.rSkull, {
    wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 1.05, scaleY: 0.96, scaleZ: 0.72, seed: 3
  });
  const cranium = makeMesh('tombstone_skull_cranium', craniumGeo, matSkull);
  cranium.position.set(0, 0.014 * S, 0);
  skullGroup.add(cranium);
  craniumGeo.dispose();

  const jawGeo = makeRoundedBox(L.rSkull * 1.15, L.rSkull * 0.62, L.rSkull * 0.82, 0.012 * S, 2, 2.3);
  const jaw = makeMesh('tombstone_skull_jaw', jawGeo, matSkull);
  jaw.position.set(0, -L.rSkull * 0.52, 0.004 * S);
  skullGroup.add(jaw);
  jawGeo.dispose();

  const eyeGeo = new THREE.SphereGeometry(L.rSkull * 0.26, 8, 6);
  for (const [eTag, sx] of [['l', 1], ['r', -1]]) {
    const eye = makeMesh(`tombstone_skull_eye_${eTag}`, eyeGeo, matEyeDark);
    eye.scale.set(1.0, 1.15, 0.55);
    eye.position.set(sx * L.rSkull * 0.36, 0.008 * S, L.rSkull * 0.58);
    skullGroup.add(eye);
  }
  eyeGeo.dispose();

  // Back-3/4 Relief Detail (Chiseled Stone Cross + Rear Moss)
  const backCrossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.slabH * 0.54, 0.028 * S, 0.008 * S, 1, 2.5));
  const backCrossV = markNamedPart(makeMesh('tombstone_back_cross_v', backCrossVGeo, matStoneTrim));
  backCrossV.position.set(0, L.slabH * 0.48, -L.slabD * 0.5 - 0.008 * S);
  slabGroup.add(backCrossV);
  backCrossVGeo.dispose();

  const backCrossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW * 0.44, 0.052 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  const backCrossH = makeMesh('tombstone_back_cross_h', backCrossHGeo, matStoneTrim);
  backCrossH.position.set(0, L.slabH * 0.58, -L.slabD * 0.5 - 0.008 * S);
  slabGroup.add(backCrossH);
  backCrossHGeo.dispose();

  // 3. Asymmetric Moss Clumps & Faceted Accent Rocks
  const mossConfigs = [
    { name: 'tomb_moss_shoulder', pos: [halfSW * 0.84, shoulderY + 0.04 * S, 0.01 * S], r: 0.072 * S, sx: 1.2, sy: 0.72, sz: 1.35, parent: slabGroup },
    { name: 'tomb_moss_back_base', pos: [-halfSW * 0.55, 0.14 * S, -L.slabD * 0.5 - 0.01 * S], r: 0.068 * S, sx: 1.4, sy: 0.8, sz: 0.75, parent: slabGroup },
    { name: 'tomb_moss_plinth', pos: [L.plinthLowerW * 0.36, L.plinthLowerH + 0.015 * S, -L.plinthLowerD * 0.24], r: 0.075 * S, sx: 1.35, sy: 0.52, sz: 1.15, parent: animGroup }
  ];
  for (const [mIdx, mc] of mossConfigs.entries()) {
    const mGeo = makeSmoothBlob(mc.r, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.1, scaleX: mc.sx, scaleY: mc.sy, scaleZ: mc.sz, seed: 31 + mIdx * 7
    });
    const mMesh = makeMesh(mc.name, mGeo, matMoss);
    mMesh.position.set(mc.pos[0], mc.pos[1], mc.pos[2]);
    mc.parent.add(mMesh);
    mGeo.dispose();
  }

  const rockSpecs = [
    { x: -L.plinthLowerW * 0.46, z: L.plinthLowerD * 0.42, r: 0.062 * S },
    { x: L.plinthLowerW * 0.48, z: L.plinthLowerD * 0.36, r: 0.052 * S },
    { x: -L.plinthLowerW * 0.38, z: -L.plinthLowerD * 0.44, r: 0.058 * S },
    { x: L.plinthLowerW * 0.32, z: -L.plinthLowerD * 0.48, r: 0.046 * S }
  ];
  for (const [rIdx, rs] of rockSpecs.entries()) {
    const rGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(rs.r, 0)));
    const rock = makeMesh(`grave_accent_rock_${rIdx + 1}`, rGeo, rIdx % 2 === 0 ? matStone : matStoneTrim);
    rock.scale.set(1.2, 0.68, 1.05);
    rock.position.set(rs.x, rs.r * 0.42, rs.z);
    rock.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
    animGroup.add(rock);
    rGeo.dispose();
  }

  // 4. Optional Wrought-Iron Gothic Rear Fence (Structure Knob #1)
  if (L.hasIronFence) {
    const fenceGroup = markNamedPart(makeGroup('tombstone_iron_fence'));
    animGroup.add(fenceGroup);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.fencePostH, 0.036 * S, 0.006 * S, 1, 2.8));
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));

    for (const [pTag, sx] of [['l', 1], ['r', -1]]) {
      const px = sx * L.fenceHalfW;
      const post = makeMesh(`fence_post_${pTag}`, postGeo, matIron);
      post.position.set(px, L.plinthLowerH + L.fencePostH * 0.5 - 0.015 * S, L.fenceZ);
      fenceGroup.add(post);

      const finial = makeMesh(`fence_finial_${pTag}`, finialGeo, matIron);
      finial.scale.set(0.85, 1.55, 0.85);
      finial.position.set(px, L.plinthLowerH + L.fencePostH + 0.022 * S, L.fenceZ);
      fenceGroup.add(finial);
    }
    postGeo.dispose();

    const railYLow = L.plinthLowerH + L.fencePostH * 0.26;
    const railYHigh = L.plinthLowerH + L.fencePostH * 0.80;
    makeStrutBetween('fence_rail_low', [-L.fenceHalfW, railYLow, L.fenceZ], [L.fenceHalfW, railYLow, L.fenceZ], 0.013 * S, matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: fenceGroup
    });
    makeStrutBetween('fence_rail_high', [-L.fenceHalfW, railYHigh, L.fenceZ], [L.fenceHalfW, railYHigh, L.fenceZ], 0.014 * S, matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: fenceGroup
    });

    for (const [kIdx, frac] of [-0.55, 0, 0.55].entries()) {
      const kx = frac * L.fenceHalfW;
      const picketTopY = L.plinthLowerH + L.fencePostH * (frac === 0 ? 0.94 : 0.88);
      makeStrutBetween(`fence_picket_${kIdx + 1}`, [kx, L.plinthLowerH - 0.012 * S, L.fenceZ], [kx, picketTopY, L.fenceZ], 0.011 * S, matIron, {
        embed: 0.010 * S, radialSeg: 8, parent: fenceGroup
      });
      const tip = makeMesh(`fence_picket_tip_${kIdx + 1}`, finialGeo, matIron);
      tip.scale.set(0.62, 1.35, 0.62);
      tip.position.set(kx, picketTopY + 0.022 * S, L.fenceZ);
      fenceGroup.add(tip);
    }
    finialGeo.dispose();
  }

  // 5. Optional Carved Jack-o'-Lantern & Wax Candles (Structure Knob #2)
  const propBaseY = L.plinthLowerH - 0.008 * S;
  const propFrontZ = Math.max(L.slabFrontZ + L.rPumpkin + 0.03 * S, L.plinthLowerD * 0.26);

  if (L.hasLanternAndPumpkin) {
    // Jack-o'-Lantern on front-right (-X)
    const pumpkinX = -L.plinthLowerW * 0.28;
    const pumpkinGroup = markNamedPart(makeGroup('tombstone_pumpkin_group'));
    pumpkinGroup.position.set(pumpkinX, propBaseY, propFrontZ);
    pumpkinGroup.rotation.y = 0.24;
    animGroup.add(pumpkinGroup);

    const pumpkinH = L.rPumpkin * 1.62;
    const pumpkinPts = [
      [0, 0],
      [L.rPumpkin * 0.62, 0.006 * S],
      [L.rPumpkin * 0.96, pumpkinH * 0.24],
      [L.rPumpkin * 1.04, pumpkinH * 0.52],
      [L.rPumpkin * 0.92, pumpkinH * 0.80],
      [L.rPumpkin * 0.52, pumpkinH * 0.96],
      [0, pumpkinH * 0.92]
    ];
    const pumpkinGeo = makeLatheProfile(pumpkinPts, 16, null, 38);
    const pumpkinMesh = markNamedPart(makeMesh('tombstone_pumpkin', pumpkinGeo, matPumpkin));
    pumpkinGroup.add(pumpkinMesh);
    pumpkinGeo.dispose();

    const stemPts = [
      [0, pumpkinH * 0.86, 0],
      [0.008 * S, pumpkinH + 0.032 * S, -0.006 * S],
      [0.028 * S, pumpkinH + 0.056 * S, -0.018 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.022 * S, 0.015 * S, 0.009 * S], 8, 7);
    const stemMesh = makeMesh('tombstone_pumpkin_stem', stemGeo, matMoss);
    pumpkinGroup.add(stemMesh);
    stemGeo.dispose();

    mountSurfaceDecal('tombstone_pumpkin_face', pumpkinMesh, matPumpkinFaceDecal, [L.rPumpkin * 1.25, pumpkinH * 0.62], {
      face: '+z',
      offsetUV: [0, 0.005 * S],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: pumpkinGroup
    });

    // Twin Melted Wax Candles on front-left (+X)
    const candleGroup = markNamedPart(makeGroup('tombstone_candles_group'));
    candleGroup.position.set(L.plinthLowerW * 0.28, propBaseY, propFrontZ - 0.01 * S);
    animGroup.add(candleGroup);

    const candleConfigs = [
      { tag: 'tall', x: 0, z: 0, r: L.rCandleTall, h: 0.145 * S },
      { tag: 'short', x: 0.058 * S, z: 0.026 * S, r: L.rCandleShort, h: 0.095 * S }
    ];
    for (const cc of candleConfigs) {
      const cGeo = makeLatheProfile([
        [0, 0],
        [cc.r * 1.12, 0.005 * S],
        [cc.r * 0.96, cc.h * 0.35],
        [cc.r * 1.02, cc.h * 0.78],
        [cc.r * 0.94, cc.h],
        [0, cc.h * 0.95]
      ], 12);
      const cMesh = makeMesh(`tomb_candle_${cc.tag}`, cGeo, matWax);
      cMesh.position.set(cc.x, 0, cc.z);
      candleGroup.add(cMesh);
      cGeo.dispose();

      const flameH = 0.044 * S;
      const fGeo = makeLatheProfile([
        [0, 0],
        [0.012 * S, flameH * 0.28],
        [0.010 * S, flameH * 0.58],
        [0.004 * S, flameH * 0.85],
        [0, flameH]
      ], 10);
      const fMesh = makeMesh(`tomb_candle_flame_${cc.tag}`, fGeo, matGlow, false);
      fMesh.position.set(cc.x, cc.h + 0.004 * S, cc.z);
      candleGroup.add(fMesh);
      fGeo.dispose();
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.slabBaseY + L.slabH + 0.21 * S, L.slabCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.plinthLowerW * 0.28, L.plinthLowerH, propFrontZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.plinthLowerW * 0.28, L.plinthLowerH, propFrontZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthLower, moundMesh], {
    name: 'col_tombstone_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(slabGroup, {
    name: 'col_tombstone_slab',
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