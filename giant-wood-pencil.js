// Asset: giant_wood_pencil | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized oversized cedar #2 pencil with crimped brass ferrule, vinyl eraser, optional oak cradle & wood shavings.

export const meta = {
  id: 'giant_wood_pencil',
  name: 'Giant Wood Pencil',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'jump_obstacle', 'decorative_prop', 'customizable_colorway'],
  sceneTags: ['pencil', 'wood', 'giant', 'stationery', 'minigame', 'obstacle', 'school', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat top hexagonal facet of the barrel for stacking mini props or pickups',
    tip_fx: 'Sharpened graphite tip point for drawing trails or spark VFX',
    eraser_mount: 'Rear eraser cap center for status icons or novelty toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_yellow',
      options: ['classic_yellow', 'crimson_drafting', 'forest_cedar', 'royal_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pencilLength: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.60,
      max: 2.80,
      step: 0.10
    },
    hasDisplayCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWoodShavings: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic No.2 Display',
      values: { colorway: 'classic_yellow', accentColor: '', pencilLength: 2.20, hasDisplayCradle: true, hasWoodShavings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Floor Pencil',
      values: { colorway: 'forest_cedar', accentColor: '', pencilLength: 1.60, hasDisplayCradle: false, hasWoodShavings: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Drafting Giant',
      values: { colorway: 'crimson_drafting', accentColor: '', pencilLength: 2.80, hasDisplayCradle: true, hasWoodShavings: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Luminous Cobalt Studio',
      values: { colorway: 'royal_cobalt', accentColor: '#00E5FF', pencilLength: 2.20, hasDisplayCradle: true, hasWoodShavings: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Workshop Floor Shavings',
      values: { colorway: 'classic_yellow', accentColor: '#FF9E2C', pencilLength: 2.40, hasDisplayCradle: false, hasWoodShavings: true, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'giant_pink_eraser_block',
    'oversized_wooden_ruler',
    'brass_desk_sharpener',
    'colorful_crayon_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_yellow', 'crimson_drafting', 'forest_cedar', 'royal_cobalt'], 'classic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pencilLength = clamp(options.pencilLength, 1.60, 2.80, 2.20);
  const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
  const hasWoodShavings = options.hasWoodShavings !== undefined ? Boolean(options.hasWoodShavings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, pencilLength, hasDisplayCradle, hasWoodShavings, nightMode, scale: scaleVal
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
    classic_yellow:   { barrel: '#E9AE2D', band: '#2B3038', ferrule: '#D4A24C', eraser: '#F08A9B', felt: '#A32D3E', wood: '#D8B282', oak: '#6E4726', glow: '#FF9E2C' },
    crimson_drafting: { barrel: '#C93B4B', band: '#242930', ferrule: '#C9D2DC', eraser: '#F5EFE6', felt: '#2E4C7D', wood: '#DCB88A', oak: '#5A3A22', glow: '#FF5C7A' },
    forest_cedar:     { barrel: '#3B7A52', band: '#22282B', ferrule: '#D4A24C', eraser: '#EB9486', felt: '#8C3B2B', wood: '#D5AE7E', oak: '#583A21', glow: '#56E39F' },
    royal_cobalt:     { barrel: '#2F6FD6', band: '#1F2633', ferrule: '#CFD8E3', eraser: '#F29BB0', felt: '#C93B4B', wood: '#DFBC8E', oak: '#4F3524', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalLen = pencilLength * S;
  const rBarrel = 0.165 * S;
  const hFlat = rBarrel * Math.cos(Math.PI / 6);
  const eraserLen = 0.20 * S;
  const ferruleLen = 0.25 * S;
  const woodConeLen = 0.34 * S;
  const tipLen = 0.13 * S;
  const coneTotalLen = woodConeLen + tipLen;
  const barrelLen = Math.max(0.68 * S, totalLen - eraserLen - ferruleLen - coneTotalLen);
  const rWoodBase = hFlat * 0.99;
  const rGraphiteJoin = 0.044 * S;
  const rFerrule = rBarrel * 0.94;
  const rEraser = rBarrel * 0.83;
  const cradleBaseH = 0.048 * S;
  const cradleSeatY = 0.165 * S;
  const pencilCenterY = hasDisplayCradle ? (cradleSeatY + hFlat - 0.008 * S) : hFlat;
  const xBarrelStart = -barrelLen * 0.5;
  const xBarrelEnd = barrelLen * 0.5;
  const xFerruleEnd = xBarrelStart - ferruleLen;
  const xEraserEnd = xFerruleEnd - eraserLen;
  const xConeJoin = xBarrelEnd + woodConeLen;
  const xTip = xConeJoin + tipLen;

  const L = strictLayout({
    S, totalLen, rBarrel, hFlat, eraserLen, ferruleLen, woodConeLen, tipLen,
    coneTotalLen, barrelLen, rWoodBase, rGraphiteJoin, rFerrule, rEraser,
    cradleBaseH, cradleSeatY, pencilCenterY,
    xBarrelStart, xBarrelEnd, xFerruleEnd, xEraserEnd, xConeJoin, xTip,
    hasDisplayCradle, hasWoodShavings
  });

  const matBarrel = makeMat('mat_pencil_barrel', 'primary_surface', {
    color: pal.barrel,
    roughness: 0.38,
    metalness: 0.04,
    surfaceFinish: 'satin',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodRaw = makeMat('mat_pencil_wood_raw', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matCradleOak = makeMat('mat_pencil_cradle_oak', 'wood_natural', {
    color: pal.oak,
    roughness: 0.70,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matFerrule = makeMat('mat_pencil_ferrule', 'metal_hardware', {
    color: pal.ferrule,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_pencil_steel', 'metal_hardware', {
    color: '#B8C4D0',
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matEnamel = makeMat('mat_pencil_enamel', 'secondary_trim', {
    color: pal.band,
    roughness: 0.26,
    metalness: 0.14
  });
  const matGraphite = makeMat('mat_pencil_graphite', 'stone_mineral', {
    color: '#2E333B',
    roughness: 0.22,
    metalness: 0.48,
    hdrMetalness: 0.78
  });
  const matEraser = makeMat('mat_pencil_eraser', 'secondary_trim', {
    color: pal.eraser,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'rubber'
  });
  const matFelt = makeMat('mat_pencil_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matGlowAccent = makeMat('mat_pencil_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.0,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pencil_barrel) matByName.mat_pencil_barrel.color.set(p.barrel);
    if (matByName.mat_pencil_wood_raw) matByName.mat_pencil_wood_raw.color.set(p.wood);
    if (matByName.mat_pencil_cradle_oak) matByName.mat_pencil_cradle_oak.color.set(p.oak);
    if (matByName.mat_pencil_ferrule) matByName.mat_pencil_ferrule.color.set(p.ferrule);
    if (matByName.mat_pencil_enamel) matByName.mat_pencil_enamel.color.set(p.band);
    if (matByName.mat_pencil_eraser) matByName.mat_pencil_eraser.color.set(p.eraser);
    if (matByName.mat_pencil_felt) matByName.mat_pencil_felt.color.set(p.felt);
    if (matByName.mat_pencil_glow) {
      matByName.mat_pencil_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pencil_glow, gHex, 0.0);
      setNightEmissive(matByName.mat_pencil_glow, gHex, 1.35);
    }
  });

  // 1. Hexagonal Painted Cedar Barrel (flat faces at +Y / -Y)
  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    hexPts.push([L.rBarrel * Math.cos(a), L.rBarrel * Math.sin(a)]);
  }
  const barrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.barrelLen, 0.012 * S, {
    axis: 'x',
    cornerRadius: 0.016 * S,
    cornerSegments: 2,
    bevelSegments: 2,
    smoothBevel: true
  }));
  const barrelMesh = markNamedPart(makeMesh('pencil_barrel', barrelGeo, matBarrel));
  barrelMesh.position.set(0, L.pencilCenterY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Rear painted collar stripe near ferrule
  const stripePts = hexPts.map(([u, v]) => [u * 1.032, v * 1.032]);
  const collarBandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stripePts, 0.042 * S, 0.005 * S, {
    axis: 'x',
    cornerRadius: 0.016 * S,
    cornerSegments: 2,
    bevelSegments: 1
  }));
  const collarBand = markNamedPart(makeMesh('pencil_collar_band', collarBandGeo, matEnamel));
  collarBand.position.set(L.xBarrelStart + 0.052 * S, L.pencilCenterY, 0);
  animGroup.add(collarBand);
  collarBandGeo.dispose();

  // 2. Sharpened Raw Cedar Wood Cone (+X)
  const woodConeGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rWoodBase, -0.024 * S],
    [L.rWoodBase, 0.014 * S],
    [L.rWoodBase * 0.78, L.woodConeLen * 0.30],
    [L.rWoodBase * 0.54, L.woodConeLen * 0.64],
    [L.rGraphiteJoin, L.woodConeLen],
    [0, L.woodConeLen]
  ], 24, null, 28);
  const woodCone = markNamedPart(makeMesh('pencil_wood_cone', woodConeGeo, matWoodRaw));
  woodCone.rotation.z = -Math.PI * 0.5;
  woodCone.position.set(L.xBarrelEnd, L.pencilCenterY, 0);
  animGroup.add(woodCone);
  woodConeGeo.dispose();

  // 6 sculpted hexagonal-to-cone scalloped wood ridges at the sharpening seam
  const scallopGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.036 * S, 0.0],
    [0.026 * S, 0.048 * S],
    [0.010 * S, 0.078 * S],
    [0, 0.086 * S]
  ], 10, [0.72, 1.0, 1.15]);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3 + Math.PI / 6;
    const scallop = makeMesh(`pencil_scallop_${i + 1}`, scallopGeo, matWoodRaw);
    scallop.position.set(
      L.xBarrelEnd + 0.008 * S,
      L.pencilCenterY + Math.sin(ang) * (L.hFlat * 0.86),
      Math.cos(ang) * (L.hFlat * 0.86)
    );
    scallop.rotation.set(0, 0, -Math.PI * 0.5);
    scallop.rotateY(ang);
    animGroup.add(scallop);
  }
  scallopGeo.dispose();

  // 3. Sharpened Graphite Core Tip (+X)
  const tipGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rGraphiteJoin * 1.02, -0.010 * S],
    [L.rGraphiteJoin * 0.98, 0.006 * S],
    [L.rGraphiteJoin * 0.55, L.tipLen * 0.54],
    [0.010 * S, L.tipLen - 0.010 * S],
    [0, L.tipLen]
  ], 20, null, 24);
  const graphiteTip = markNamedPart(makeMesh('pencil_graphite_tip', tipGeo, matGraphite));
  graphiteTip.rotation.z = -Math.PI * 0.5;
  graphiteTip.position.set(L.xConeJoin, L.pencilCenterY, 0);
  animGroup.add(graphiteTip);
  tipGeo.dispose();

  // Localized night-mode luminous collar ring at graphite transition
  const tipGlowRingGeo = new THREE.TorusGeometry(L.rGraphiteJoin + 0.003 * S, 0.006 * S, 8, 20);
  const tipGlowRing = markNamedPart(makeMesh('pencil_tip_glow_ring', tipGlowRingGeo, matGlowAccent, false));
  tipGlowRing.rotation.y = Math.PI * 0.5;
  tipGlowRing.position.set(L.xConeJoin + 0.002 * S, L.pencilCenterY, 0);
  animGroup.add(tipGlowRing);
  tipGlowRingGeo.dispose();

  // 4. Crimped Brass/Aluminum Ferrule (-X)
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [L.rFerrule * 0.98, -0.028 * S],
    [L.rFerrule * 1.03, 0.010 * S],
    [L.rFerrule * 0.98, 0.036 * S],
    [L.rFerrule * 1.04, 0.062 * S],
    [L.rFerrule * 0.96, 0.088 * S],
    [L.rFerrule * 0.96, 0.162 * S],
    [L.rFerrule * 1.04, 0.186 * S],
    [L.rFerrule * 0.97, 0.214 * S],
    [L.rFerrule * 1.02, L.ferruleLen - 0.012 * S],
    [L.rEraser * 1.02, L.ferruleLen],
    [0, L.ferruleLen]
  ], 24, null, 26));
  const ferruleMesh = markNamedPart(makeMesh('pencil_ferrule', ferruleGeo, matFerrule));
  ferruleMesh.rotation.z = Math.PI * 0.5;
  ferruleMesh.position.set(L.xBarrelStart, L.pencilCenterY, 0);
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  // Twin dark-enamel ferrule bands + localized night glow ring
  const fBandGeo = new THREE.TorusGeometry(L.rFerrule * 0.985, 0.009 * S, 8, 24);
  for (const [idx, fx] of [[1, 0.105 * S], [2, 0.145 * S]]) {
    const fBand = makeMesh(`pencil_ferrule_band_${idx}`, fBandGeo, matEnamel);
    fBand.rotation.y = Math.PI * 0.5;
    fBand.position.set(L.xBarrelStart - fx, L.pencilCenterY, 0);
    animGroup.add(fBand);
  }
  fBandGeo.dispose();

  const fGlowGeo = new THREE.TorusGeometry(L.rFerrule * 0.985, 0.006 * S, 8, 24);
  const fGlowRing = markNamedPart(makeMesh('pencil_ferrule_glow_ring', fGlowGeo, matGlowAccent, false));
  fGlowRing.rotation.y = Math.PI * 0.5;
  fGlowRing.position.set(L.xBarrelStart - 0.125 * S, L.pencilCenterY, 0);
  animGroup.add(fGlowRing);
  fGlowGeo.dispose();

  // 6 chunky 1.5x crimp dimple studs around ferrule perimeter
  const crimpGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    const crimp = makeMesh(`pencil_crimp_${i + 1}`, crimpGeo, matFerrule);
    crimp.position.set(
      L.xBarrelStart - 0.214 * S,
      L.pencilCenterY + Math.sin(ang) * (L.rFerrule * 0.99),
      Math.cos(ang) * (L.rFerrule * 0.99)
    );
    animGroup.add(crimp);
  }
  crimpGeo.dispose();

  // 5. Chunky Domed Pink Vinyl Eraser (-X)
  const eraserGeo = makeLatheProfile([
    [0, -0.032 * S],
    [L.rEraser, -0.032 * S],
    [L.rEraser * 1.01, L.eraserLen * 0.62],
    [L.rEraser * 0.94, L.eraserLen * 0.84],
    [L.rEraser * 0.72, L.eraserLen * 0.96],
    [0, L.eraserLen]
  ], 24, null, 30);
  const eraserMesh = markNamedPart(makeMesh('pencil_eraser', eraserGeo, matEraser));
  eraserMesh.rotation.z = Math.PI * 0.5;
  eraserMesh.position.set(L.xFerruleEnd, L.pencilCenterY, 0);
  animGroup.add(eraserMesh);
  eraserGeo.dispose();

  // 6. Stamped Foil Branding Decal on Flat Top Facet (+Y)
  const matBrandDecal = makeCanvasDecal('mat_pencil_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2810';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 12, w - 20, h - 24);
    ctx2d.fillStyle = '#2B2014';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HB #2  ·  GIANT CEDAR', w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('pencil_brand_decal', barrelMesh, matBrandDecal, [L.barrelLen * 0.60, L.rBarrel * 0.66], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Optional Structure: Twin Oak Display Cradles & Brass Nameplate
  const cradleGroup = makeGroup('pencil_cradle_group');
  if (hasDisplayCradle) {
    animGroup.add(cradleGroup);
    const cradleSpanX = L.barrelLen * 0.30;
    const cradleW = 0.11 * S;
    const cradleD = L.rBarrel * 2.60;
    const saddleH = L.cradleSeatY + L.hFlat * 0.55;

    // Notched cradle silhouette in (u=Z, v=Y) extruded along X
    const halfD = cradleD * 0.5;
    const notchHalfZ = L.rBarrel * 0.96;
    const cradlePts = [
      [-halfD, 0],
      [halfD, 0],
      [halfD * 0.88, saddleH],
      [notchHalfZ + 0.028 * S, saddleH],
      [notchHalfZ * 0.60, L.cradleSeatY],
      [-notchHalfZ * 0.60, L.cradleSeatY],
      [-notchHalfZ - 0.028 * S, saddleH],
      [-halfD * 0.88, saddleH]
    ];
    const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, cradleW, 0.010 * S, {
      axis: 'x',
      cornerRadius: 0.014 * S,
      cornerSegments: 2,
      bevelSegments: 1
    }));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(cradleW + 0.044 * S, L.cradleBaseH, cradleD + 0.056 * S, 0.012 * S, 2, 2.4, 0.92));
    const feltGeo = makeRoundedBox(cradleW * 0.86, 0.016 * S, notchHalfZ * 1.12, 0.005 * S, 1, 2.4);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.052 * S, 0.052 * S, 0.006 * S, 1, 2.8));

    for (const [cIdx, cx] of [[1, -cradleSpanX], [2, cradleSpanX]]) {
      const plinth = markNamedPart(makeMesh(`cradle_plinth_${cIdx}`, plinthGeo, matCradleOak));
      plinth.position.set(cx, L.cradleBaseH * 0.5, 0);
      cradleGroup.add(plinth);

      const saddle = markNamedPart(makeMesh(`cradle_saddle_${cIdx}`, saddleGeo, matCradleOak));
      saddle.position.set(cx, L.cradleBaseH * 0.65, 0);
      cradleGroup.add(saddle);

      const felt = makeMesh(`cradle_felt_${cIdx}`, feltGeo, matFelt);
      felt.position.set(cx, L.cradleBaseH * 0.65 + L.cradleSeatY + 0.004 * S, 0);
      cradleGroup.add(felt);

      for (const sz of [-1, 1]) {
        const brk = makeMesh(`cradle_bracket_${cIdx}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matFerrule);
        brk.position.set(cx, L.cradleBaseH + 0.020 * S, sz * (halfD * 0.94));
        cradleGroup.add(brk);
      }
    }
    saddleGeo.dispose();
    plinthGeo.dispose();
    feltGeo.dispose();
    bracketGeo.dispose();

    // Lower oak stretcher rail bridging the two cradles
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(cradleSpanX * 2.0 - 0.02 * S, 0.068 * S, 0.095 * S, 0.012 * S, 2, 2.5));
    const railMesh = markNamedPart(makeMesh('cradle_stretcher_rail', railGeo, matCradleOak));
    railMesh.position.set(0, L.cradleBaseH + 0.036 * S, 0);
    cradleGroup.add(railMesh);
    railGeo.dispose();

    // Front brass nameplate on stretcher rail
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    const plateMesh = markNamedPart(makeMesh('cradle_nameplate', plateGeo, matFerrule));
    plateMesh.position.set(0, L.cradleBaseH + 0.036 * S, 0.052 * S);
    cradleGroup.add(plateMesh);
    plateGeo.dispose();

    const matPlateDecal = makeCanvasDecal('mat_cradle_plate_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#B88735';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3B2810';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#24180B';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GIANT HB #2', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 64, roughness: 0.28, metalness: 0.45 });
    mountSurfaceDecal('cradle_plate_decal', plateMesh, matPlateDecal, [0.28 * S, 0.044 * S], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: cradleGroup
    });
  }

  // 8. Optional Structure: Curled Wood Shavings & Companion Brass Sharpener Block
  if (hasWoodShavings) {
    const shavConfigs = [
      { x: L.xBarrelEnd + 0.14 * S, z: L.rBarrel + 0.18 * S, yaw: 0.35, rCurl: 0.078 * S },
      { x: L.xConeJoin + 0.02 * S, z: L.rBarrel + 0.11 * S, yaw: 1.42, rCurl: 0.062 * S },
      { x: L.xBarrelEnd + 0.26 * S, z: -(L.rBarrel + 0.14 * S), yaw: -0.92, rCurl: 0.068 * S }
    ];
    for (let sIdx = 0; sIdx < shavConfigs.length; sIdx++) {
      const cfg = shavConfigs[sIdx];
      const pts = [];
      const radii = [];
      const steps = 12;
      for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        const a = t * Math.PI * 1.85;
        const rr = cfg.rCurl * (1.0 - t * 0.42);
        pts.push([
          Math.cos(a) * rr,
          0.014 * S + Math.sin(t * Math.PI) * 0.032 * S + t * 0.026 * S,
          Math.sin(a) * rr
        ]);
        radii.push((0.022 + Math.sin(t * Math.PI) * 0.014) * S);
      }
      const shavGeo = makeTaperedTube(pts, radii, 18, 6, {
        profile: 'ribbon',
        aspect: 0.20,
        normalHint: [0, 1, 0]
      });
      const shavMesh = makeMesh(`pencil_wood_shaving_${sIdx + 1}`, shavGeo, matWoodRaw);
      shavMesh.position.set(cfg.x, 0, cfg.z);
      shavMesh.rotation.y = cfg.yaw + (rand() - 0.5) * 0.18;
      animGroup.add(shavMesh);
      shavGeo.dispose();
    }

    // Companion chunky brass pocket sharpener block on rear-tip flank (asymmetric focal accent)
    const sharpX = L.xBarrelEnd + 0.04 * S;
    const sharpZ = -(L.rBarrel + 0.24 * S);
    const sharpW = 0.22 * S;
    const sharpH = 0.14 * S;
    const sharpD = 0.16 * S;
    const sharpGeo = bakeConvexEdgeHighlight(makeRecessedPanel(sharpW, sharpH, sharpD, 0.028 * S, 0.026 * S, 0.010 * S, { upAxis: '+y' }));
    const sharpMesh = markNamedPart(makeMesh('pencil_sharpener_block', sharpGeo, matFerrule));
    sharpMesh.position.set(sharpX, sharpH * 0.5, sharpZ);
    sharpMesh.rotation.y = -0.32;
    animGroup.add(sharpMesh);
    sharpGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(sharpW * 0.66, 0.010 * S, sharpD * 0.46, 0.003 * S, 1, 2.8));
    const bladeMesh = makeMesh('pencil_sharpener_blade', bladeGeo, matSteel);
    bladeMesh.position.set(0, sharpH * 0.5 - 0.018 * S, 0);
    sharpMesh.add(bladeMesh);
    bladeGeo.dispose();

    const screwGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.014 * S, 10);
    const screwMesh = makeMesh('pencil_sharpener_screw', screwGeo, matEnamel);
    screwMesh.position.set(-sharpW * 0.14, sharpH * 0.5 - 0.012 * S, 0);
    sharpMesh.add(screwMesh);
    screwGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.pencilCenterY + L.hFlat, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tip_fx', animGroup, [L.xTip, L.pencilCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['vfx_trail', 'vfx_impact']
  });
  addSocket('eraser_mount', animGroup, [L.xEraserEnd, L.pencilCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([barrelMesh, woodCone, graphiteTip, ferruleMesh, eraserMesh], {
    name: 'col_pencil_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasDisplayCradle) {
    addAutoCollider(cradleGroup, {
      name: 'col_pencil_cradle',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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