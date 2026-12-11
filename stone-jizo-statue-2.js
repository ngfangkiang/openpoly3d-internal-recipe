// Asset: stone_jizo_statue | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Chibi roadside Jizo Bosatsu stone shrine statue on lotus pedestal with optional red cloth bib/cap and lantern offerings.
export const meta = {
  id: 'stone_jizo_statue',
  name: 'Stone Jizo Statue',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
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
  affordances: ['placeable_floor', 'shrine_prop', 'night_glow', 'customizable_colorway'],
  sceneTags: ['feudal_japan', 'jizo', 'statue', 'shrine', 'stone', 'moss', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front plinth offering ledge for placing small shrine items or candles',
    roof_mount: 'Top of the stone halo crown for status VFX, birds, or snow accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'volcanic_basalt', 'sandstone_shrine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    statueHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasClothBibAndCap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasShrineOfferings: {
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
      label: 'Mossy Roadside Jizo',
      values: { colorway: 'mossy_granite', accentColor: '', statueHeight: 1.05, hasClothBibAndCap: true, hasShrineOfferings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Bare Stone Jizo',
      values: { colorway: 'sandstone_shrine', accentColor: '', statueHeight: 0.80, hasClothBibAndCap: false, hasShrineOfferings: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Forest Shrine Jizo',
      values: { colorway: 'mossy_granite', accentColor: '', statueHeight: 1.35, hasClothBibAndCap: true, hasShrineOfferings: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern-Lit Midnight Jizo',
      values: { colorway: 'volcanic_basalt', accentColor: '#FF9E2C', statueHeight: 1.10, hasClothBibAndCap: true, hasShrineOfferings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Weathered Relic Jizo',
      values: { colorway: 'volcanic_basalt', accentColor: '#00E5FF', statueHeight: 1.15, hasClothBibAndCap: false, hasShrineOfferings: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'japanese_stone_lantern',
    'wooden_torii_gate',
    'shrine_ema_plaque_stand',
    'bamboo_water_fountain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeSubdividedSheet, makeVinylHead, evalVinylHeadPoint,
    makeHelmetShell, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'volcanic_basalt', 'sandstone_shrine'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const statueHeight = clamp(options.statueHeight, 0.80, 1.35, 1.05);
  const hasClothBibAndCap = options.hasClothBibAndCap !== undefined ? Boolean(options.hasClothBibAndCap) : true;
  const hasShrineOfferings = options.hasShrineOfferings !== undefined ? Boolean(options.hasShrineOfferings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, statueHeight, hasClothBibAndCap, hasShrineOfferings, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    mossy_granite:    { stone: '#8B929A', stoneDark: '#5E656E', moss: '#4E8C45', cloth: '#C93B4B', trim: '#F4E5C8', wood: '#7D5432', brass: '#D4A24C', citrus: '#F28C28', glow: '#FF9E2C' },
    volcanic_basalt:  { stone: '#575E68', stoneDark: '#3A4049', moss: '#3B7544', cloth: '#B83242', trim: '#E8D8B8', wood: '#5E3D24', brass: '#C99848', citrus: '#EB7D23', glow: '#FF9E2C' },
    sandstone_shrine: { stone: '#B8A890', stoneDark: '#877862', moss: '#648E48', cloth: '#CC4438', trim: '#FAF0DC', wood: '#8E623C', brass: '#DCAA52', citrus: '#F5962C', glow: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = statueHeight * S;
  const plinthW = 0.86 * S;
  const plinthH = 0.11 * S;
  const plinthD = 0.72 * S;
  const upperPlinthW = 0.56 * S;
  const upperPlinthH = 0.08 * S;
  const upperPlinthD = 0.50 * S;
  const lotusH = 0.11 * S;
  const rLotus = 0.21 * S;
  const bodyH = H * 0.44;
  const rBody = 0.165 * S;
  const rBodyZ = rBody * 0.92;
  const headH = H * 0.30;
  const upperPlinthY = plinthH - 0.012 * S;
  const lotusBaseY = upperPlinthY + upperPlinthH - 0.010 * S;
  const bodyBaseY = lotusBaseY + lotusH - 0.014 * S;
  const neckY = bodyBaseY + bodyH - 0.012 * S;
  const headCenterY = neckY + headH * 0.46;
  const haloTopY = headCenterY + headH * 0.68;

  const L = strictLayout({
    S, H, plinthW, plinthH, plinthD,
    upperPlinthW, upperPlinthH, upperPlinthD,
    lotusH, rLotus, bodyH, rBody, rBodyZ, headH,
    upperPlinthY, lotusBaseY, bodyBaseY, neckY, headCenterY, haloTopY,
    hasClothBibAndCap, hasShrineOfferings
  });

  const matStone = makeMat('mat_jizo_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_jizo_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.91, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matMoss = makeMat('mat_jizo_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.85, metalness: 0.02, aoBottom: 0.52
  });
  const matCloth = makeMat('mat_jizo_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_jizo_cloth_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.03, microKind: 'cloth'
  });
  const matWood = makeMat('mat_jizo_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_jizo_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCitrus = makeMat('mat_jizo_offering', 'organic_skin', {
    color: pal.citrus, roughness: 0.36, metalness: 0.04
  });
  const matGlow = makeMat('mat_jizo_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_jizo_stone) matByName.mat_jizo_stone.color.set(p.stone);
    if (matByName.mat_jizo_stone_dark) matByName.mat_jizo_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_jizo_moss) matByName.mat_jizo_moss.color.set(p.moss);
    if (matByName.mat_jizo_cloth) matByName.mat_jizo_cloth.color.set(p.cloth);
    if (matByName.mat_jizo_cloth_trim) matByName.mat_jizo_cloth_trim.color.set(p.trim);
    if (matByName.mat_jizo_wood) matByName.mat_jizo_wood.color.set(p.wood);
    if (matByName.mat_jizo_brass) matByName.mat_jizo_brass.color.set(p.brass);
    if (matByName.mat_jizo_offering) matByName.mat_jizo_offering.color.set(p.citrus);
    if (matByName.mat_jizo_lantern_glow) {
      matByName.mat_jizo_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_jizo_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_jizo_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Stepped Shrine Plinth & Lotus Pedestal (Rengeza)
  const basePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 2, 2.4, 0.94));
  const basePlinth = markNamedPart(makeMesh('jizo_plinth_base', basePlinthGeo, matStoneDark));
  basePlinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const upperPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperPlinthW, L.upperPlinthH, L.upperPlinthD, 0.026 * S, 2, 2.45, 0.92));
  const upperPlinth = markNamedPart(makeMesh('jizo_plinth_upper', upperPlinthGeo, matStone));
  upperPlinth.position.set(0, L.upperPlinthY + L.upperPlinthH * 0.5, -0.02 * S);
  animGroup.add(upperPlinth);
  upperPlinthGeo.dispose();

  const matPlinthCrest = makeCanvasDecal('mat_jizo_plinth_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.stoneDark, primaryColor: pal.trim, accentColor: pal.brass
    });
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.08, clipCircle: true });
  mountSurfaceDecal('jizo_plinth_medallion', upperPlinth, matPlinthCrest, [0.068 * S, 0.068 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const lotusGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLotus * 1.02, 0],
    [L.rLotus * 1.04, L.lotusH * 0.24],
    [L.rLotus * 0.80, L.lotusH * 0.48],
    [L.rLotus * 0.96, L.lotusH * 0.82],
    [L.rLotus * 0.88, L.lotusH],
    [0, L.lotusH]
  ], 18, [1.02, 1.0, 0.96]));
  const lotusBase = markNamedPart(makeMesh('jizo_lotus_pedestal', lotusGeo, matStone));
  lotusBase.position.set(0, L.lotusBaseY, -0.02 * S);
  animGroup.add(lotusBase);
  lotusGeo.dispose();

  const petalGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.05, scaleY: 0.66, scaleZ: 0.45, seed: 3 });
  const petalCount = 10;
  for (let i = 0; i < petalCount; i++) {
    const ang = (i / petalCount) * Math.PI * 2;
    const petal = makeMesh(`jizo_lotus_petal_${i + 1}`, petalGeo, matStone);
    const pr = L.rLotus * 0.93;
    petal.position.set(Math.sin(ang) * pr, L.lotusBaseY + L.lotusH * 0.68, -0.02 * S + Math.cos(ang) * pr * 0.94);
    petal.rotation.set(-0.24, ang, 0);
    animGroup.add(petal);
  }
  petalGeo.dispose();

  // 2. Carved Stone Halo (Kohai) Backplate
  const haloH = L.haloTopY - L.lotusBaseY;
  const haloW = L.rBody * 1.62;
  const haloPts = [];
  const haloSegs = 14;
  for (let i = 0; i <= haloSegs; i++) {
    const t = i / haloSegs;
    const a = t * Math.PI * 2;
    const yNorm = (1 - Math.cos(a)) * 0.5;
    const widthProfile = Math.sin(Math.pow(yNorm, 0.82) * Math.PI);
    const hx = Math.sin(a) >= 0 ? haloW * widthProfile : -haloW * widthProfile;
    const hy = yNorm * haloH;
    if (i === 0) haloPts.push([0, 0]);
    else if (i < haloSegs) haloPts.push([hx, hy]);
  }
  const haloGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(haloPts, 0.058 * S, 0.016 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const haloMesh = markNamedPart(makeMesh('jizo_stone_halo', haloGeo, matStoneDark));
  haloMesh.position.set(0, L.lotusBaseY + 0.04 * S, -L.rBodyZ - 0.036 * S);
  animGroup.add(haloMesh);
  haloGeo.dispose();

  const haloRimGeo = makeRoundedBox(0.042 * S, haloH * 0.72, 0.028 * S, 0.012 * S, 1, 2.5);
  const haloSpine = makeMesh('jizo_halo_back_spine', haloRimGeo, matStone);
  haloSpine.position.set(0, L.lotusBaseY + haloH * 0.44, -L.rBodyZ - 0.064 * S);
  animGroup.add(haloSpine);
  haloRimGeo.dispose();

  // 3. Chibi Stone Robe Body, Carved Sash & Gassho Prayer Hands
  const bodyGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 1.06, 0],
    [L.rBody * 1.02, L.bodyH * 0.16],
    [L.rBody * 0.90, L.bodyH * 0.48],
    [L.rBody * 0.84, L.bodyH * 0.78],
    [L.rBody * 0.66, L.bodyH * 0.93],
    [L.rBody * 0.42, L.bodyH],
    [0, L.bodyH]
  ], 18, [1.06, 1.0, 0.92]);
  const bodyMesh = markNamedPart(makeMesh('jizo_robe_body', bodyGeo, matStone));
  bodyMesh.position.set(0, L.bodyBaseY, -0.02 * S);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const kesaPts = [
    [-L.rBody * 0.56, L.bodyBaseY + L.bodyH * 0.86, -0.02 * S + L.rBodyZ * 0.34],
    [-L.rBody * 0.20, L.bodyBaseY + L.bodyH * 0.66, -0.02 * S + L.rBodyZ * 0.88],
    [L.rBody * 0.42,  L.bodyBaseY + L.bodyH * 0.36, -0.02 * S + L.rBodyZ * 0.86],
    [L.rBody * 0.86,  L.bodyBaseY + L.bodyH * 0.24, -0.02 * S + L.rBodyZ * 0.14],
    [L.rBody * 0.48,  L.bodyBaseY + L.bodyH * 0.44, -0.02 * S - L.rBodyZ * 0.80],
    [-L.rBody * 0.36, L.bodyBaseY + L.bodyH * 0.74, -0.02 * S - L.rBodyZ * 0.74],
    [-L.rBody * 0.56, L.bodyBaseY + L.bodyH * 0.86, -0.02 * S + L.rBodyZ * 0.34]
  ];
  const kesaGeo = makeTaperedTube(kesaPts, 0.022 * S, 24, 8, { profile: 'strap', aspect: 0.48, closed: true });
  const kesaMesh = markNamedPart(makeMesh('jizo_carved_sash', kesaGeo, matStoneDark));
  animGroup.add(kesaMesh);
  kesaGeo.dispose();

  const sleeveGeo = makeSmoothBlob(0.068 * S, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 0.84, scaleY: 1.32, scaleZ: 1.06, seed: 5 });
  const handGeo = makeRoundedBox(0.026 * S, 0.068 * S, 0.048 * S, 0.011 * S, 2, 2.3);
  for (const sgn of [-1, 1]) {
    const sleeve = makeMesh(`jizo_sleeve_${sgn > 0 ? 'l' : 'r'}`, sleeveGeo, matStone);
    sleeve.position.set(sgn * L.rBody * 0.72, L.bodyBaseY + L.bodyH * 0.50, -0.02 * S + L.rBodyZ * 0.38);
    sleeve.rotation.set(0.28, sgn * -0.42, sgn * 0.22);
    animGroup.add(sleeve);

    const hand = makeMesh(`jizo_prayer_hand_${sgn > 0 ? 'l' : 'r'}`, handGeo, matStone);
    hand.position.set(sgn * 0.014 * S, L.bodyBaseY + L.bodyH * 0.56, -0.02 * S + L.rBodyZ * 0.98);
    hand.rotation.set(-0.22, sgn * -0.14, sgn * 0.08);
    animGroup.add(hand);
  }
  sleeveGeo.dispose();
  handGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.48, 0],
    [L.rBody * 0.40, 0.055 * S],
    [0, 0.055 * S]
  ], 14);
  const neckMesh = makeMesh('jizo_stone_neck', neckGeo, matStone);
  neckMesh.position.set(0, L.neckY - 0.018 * S, -0.02 * S);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  // 4. Chibi Stone Head & Serene Carved Facial Features
  const headGroup = makeGroup('jizo_head_group');
  headGroup.position.set(0, L.headCenterY, -0.02 * S);
  animGroup.add(headGroup);

  const headGeo = makeVinylHead(L.headH, 16);
  const headMesh = markNamedPart(makeMesh('jizo_stone_head', headGeo, matStone));
  headGroup.add(headMesh);
  headGeo.dispose();

  const earGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.56, scaleY: 1.65, scaleZ: 0.72, seed: 11 });
  for (const sgn of [-1, 1]) {
    const earPos = evalVinylHeadPoint(L.headH, sgn * 88, -12, -0.008 * S);
    const ear = makeMesh(`jizo_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matStone);
    ear.position.set(earPos[0], earPos[1], earPos[2]);
    ear.rotation.z = sgn * 0.14;
    headGroup.add(ear);

    const eyeArcPts = [
      evalVinylHeadPoint(L.headH, sgn * 14, 2, 0.004 * S),
      evalVinylHeadPoint(L.headH, sgn * 25, 6, 0.005 * S),
      evalVinylHeadPoint(L.headH, sgn * 36, 1, 0.004 * S)
    ];
    const eyeGeo = makeTaperedTube(eyeArcPts, [0.0032 * S, 0.0052 * S, 0.0032 * S], 10, 6);
    const eyeLid = makeMesh(`jizo_eye_arc_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matStoneDark, false);
    headGroup.add(eyeLid);
    eyeGeo.dispose();
  }
  earGeo.dispose();

  const nosePos = evalVinylHeadPoint(L.headH, 0, -6, 0.004 * S);
  const noseGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.05, scaleY: 0.86, scaleZ: 0.85, seed: 2 });
  const noseMesh = makeMesh('jizo_nose', noseGeo, matStone, false);
  noseMesh.position.set(nosePos[0], nosePos[1], nosePos[2]);
  headGroup.add(noseMesh);
  noseGeo.dispose();

  const smilePts = [
    evalVinylHeadPoint(L.headH, -15, -21, 0.003 * S),
    evalVinylHeadPoint(L.headH, 0, -25, 0.004 * S),
    evalVinylHeadPoint(L.headH, 15, -21, 0.003 * S)
  ];
  const smileGeo = makeTaperedTube(smilePts, [0.0028 * S, 0.0042 * S, 0.0028 * S], 10, 6);
  const smileMesh = makeMesh('jizo_smile_arc', smileGeo, matStoneDark, false);
  headGroup.add(smileMesh);
  smileGeo.dispose();

  const urnaPos = evalVinylHeadPoint(L.headH, 0, 22, 0.004 * S);
  const urnaGeo = makeSmoothBlob(0.0085 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleZ: 0.65 });
  const urnaMesh = makeMesh('jizo_urna_dot', urnaGeo, matBrass, false);
  urnaMesh.position.set(urnaPos[0], urnaPos[1], urnaPos[2]);
  headGroup.add(urnaMesh);
  urnaGeo.dispose();

  // 5. Optional Red Cloth Bib (Yodarekake) & Knit Beanie Cap
  if (L.hasClothBibAndCap) {
    const bibH = L.bodyH * 0.42;
    const bibW = L.rBody * 1.18;
    const bibGeo = makeSubdividedSheet(bibW, bibH, 0.014 * S, {
      segX: 10, segY: 8, topWidthRatio: 0.84, bottomWidthRatio: 1.18,
      curveZ: 0.022 * S, slopeZ: 0.044 * S, wrapCurvX: 2.1, pleatAmp: 0.005 * S, pleatCount: 3, centered: false
    });
    const bibMesh = markNamedPart(makeMesh('jizo_red_bib', bibGeo, matCloth));
    bibMesh.position.set(0, L.neckY + 0.006 * S, -0.02 * S + L.rBodyZ * 0.64);
    animGroup.add(bibMesh);
    bibGeo.dispose();

    const cordPts = [];
    const cordSegs = 14;
    for (let i = 0; i < cordSegs; i++) {
      const a = (i / cordSegs) * Math.PI * 2;
      cordPts.push([
        Math.sin(a) * L.rBody * 0.56,
        L.neckY + 0.004 * S - Math.cos(a) * 0.008 * S,
        -0.02 * S + Math.cos(a) * L.rBodyZ * 0.60
      ]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.012 * S, 20, 8, { closed: true });
    const cordMesh = makeMesh('jizo_bib_neck_cord', cordGeo, matTrim);
    animGroup.add(cordMesh);
    cordGeo.dispose();

    for (const sgn of [-1, 1]) {
      const bowPts = [
        [0, L.neckY + 0.008 * S, -0.02 * S - L.rBodyZ * 0.58],
        [sgn * 0.036 * S, L.neckY - 0.022 * S, -0.02 * S - L.rBodyZ * 0.64],
        [sgn * 0.056 * S, L.neckY - 0.078 * S, -0.02 * S - L.rBodyZ * 0.66]
      ];
      const bowGeo = makeTaperedTube(bowPts, [0.009 * S, 0.012 * S, 0.007 * S], 8, 6, { profile: 'ribbon', aspect: 0.45 });
      const bowTail = makeMesh(`jizo_bib_tie_${sgn > 0 ? 'l' : 'r'}`, bowGeo, matCloth);
      animGroup.add(bowTail);
      bowGeo.dispose();
    }

    const capGeo = makeHelmetShell(L.headH, {
      style: 'dome_helm',
      expand: 1.07,
      crownExpand: 1.11,
      sideExpand: 1.07,
      backExpand: 1.09,
      wallThick: 0.016 * S,
      frontCutRatio: 0.25,
      sideCutRatio: 0.14,
      backCutRatio: -0.06
    });
    const capMesh = markNamedPart(makeMesh('jizo_knit_cap', capGeo, matCloth));
    headGroup.add(capMesh);
    capGeo.dispose();

    const brimPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const azDeg = (a * 180) / Math.PI;
      const elDeg = 20 - Math.cos(a) * -10 - (1 - Math.cos(a)) * 12;
      brimPts.push(evalVinylHeadPoint(L.headH, azDeg, elDeg, 0.016 * S));
    }
    const brimGeo = makeTaperedTube(brimPts, 0.015 * S, 24, 8, { closed: true });
    const brimMesh = makeMesh('jizo_cap_ribbed_brim', brimGeo, matTrim);
    headGroup.add(brimMesh);
    brimGeo.dispose();

    const pomPos = evalVinylHeadPoint(L.headH, 0, 90, 0.026 * S);
    const pomGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.4, seed: 19 });
    const pomMesh = makeMesh('jizo_cap_pompom', pomGeo, matTrim);
    pomMesh.position.set(pomPos[0], pomPos[1], pomPos[2]);
    headGroup.add(pomMesh);
    pomGeo.dispose();
  }

  // 6. Moss Pillows (Always Present for Grounding)
  const mossGeo = makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.32, scaleY: 0.48, scaleZ: 1.14, seed: 23 });
  for (const [mi, mx, my, mz, ms] of [
    [1, -L.plinthW * 0.34, L.plinthH, -L.plinthD * 0.26, 1.05],
    [2,  L.plinthW * 0.30, L.plinthH, -L.plinthD * 0.30, 0.92],
    [3, -L.upperPlinthW * 0.38, L.upperPlinthY + L.upperPlinthH, L.upperPlinthD * 0.30, 0.72]
  ]) {
    const moss = makeMesh(`jizo_moss_tuft_${mi}`, mossGeo, matMoss);
    moss.position.set(mx, my + 0.008 * S, mz);
    moss.scale.setScalar(ms);
    moss.rotation.y = rand() * Math.PI * 2;
    animGroup.add(moss);
  }
  mossGeo.dispose();

  // 7. Hero Asymmetric Roadside Shrine Offerings (Clamped Inside Plinth Footprint)
  if (L.hasShrineOfferings) {
    const lanternX = L.plinthW * 0.34;
    const lanternZ = L.plinthD * 0.24;
    const lanternBaseY = L.plinthH - 0.010 * S;

    const lShaftGeo = makeLatheProfile([
      [0, 0],
      [0.072 * S, 0],
      [0.068 * S, 0.032 * S],
      [0.038 * S, 0.052 * S],
      [0.034 * S, 0.165 * S],
      [0.068 * S, 0.195 * S],
      [0.070 * S, 0.215 * S],
      [0, 0.215 * S]
    ], 8);
    const lShaft = markNamedPart(makeMesh('shrine_lantern_shaft', lShaftGeo, matStone));
    lShaft.position.set(lanternX, lanternBaseY, lanternZ);
    animGroup.add(lShaft);
    lShaftGeo.dispose();

    const fireBoxY = lanternBaseY + 0.215 * S;
    const fireCoreGeo = makeRoundedBox(0.056 * S, 0.078 * S, 0.056 * S, 0.012 * S, 1, 2.5);
    const fireCore = markNamedPart(makeMesh('shrine_lantern_core', fireCoreGeo, matGlow, false));
    fireCore.position.set(lanternX, fireBoxY + 0.042 * S, lanternZ);
    animGroup.add(fireCore);
    fireCoreGeo.dispose();

    const postGeo = makeRoundedBox(0.018 * S, 0.092 * S, 0.018 * S, 0.004 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const lp = makeMesh(`shrine_lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matStoneDark);
        lp.position.set(lanternX + sx * 0.044 * S, fireBoxY + 0.044 * S, lanternZ + sz * 0.044 * S);
        animGroup.add(lp);
      }
    }
    postGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [0.098 * S, 0],
      [0.092 * S, 0.018 * S],
      [0.042 * S, 0.068 * S],
      [0.022 * S, 0.088 * S],
      [0.026 * S, 0.106 * S],
      [0, 0.128 * S]
    ], 8);
    const lCap = markNamedPart(makeMesh('shrine_lantern_cap', capGeo, matStone));
    lCap.position.set(lanternX, fireBoxY + 0.084 * S, lanternZ);
    lCap.rotation.y = Math.PI / 8;
    animGroup.add(lCap);
    capGeo.dispose();

    // Left-side balanced pebble cairn (stacked river stones)
    const cairnX = -L.plinthW * 0.34;
    const cairnZ = L.plinthD * 0.10;
    let curY = L.plinthH - 0.006 * S;
    for (const [ci, cr, cyScale] of [[1, 0.056 * S, 0.52], [2, 0.042 * S, 0.56], [3, 0.029 * S, 0.62]]) {
      const stoneGeo = makeSmoothBlob(cr, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 1.15, scaleY: cyScale, scaleZ: 1.04, seed: 30 + ci });
      const pebble = makeMesh(`shrine_cairn_stone_${ci}`, stoneGeo, ci === 2 ? matStone : matStoneDark);
      const hHalf = cr * cyScale;
      pebble.position.set(cairnX + (rand() - 0.5) * 0.008 * S, curY + hHalf * 0.86, cairnZ + (rand() - 0.5) * 0.008 * S);
      pebble.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
      animGroup.add(pebble);
      curY += hHalf * 1.56;
      stoneGeo.dispose();
    }

    // Front wooden offering tray with tangerine & brass incense cup
    const trayZ = L.plinthD * 0.34;
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.026 * S, 0.13 * S, 0.008 * S, 1, 2.5));
    const tray = markNamedPart(makeMesh('shrine_offering_tray', trayGeo, matWood));
    tray.position.set(-0.04 * S, L.plinthH + 0.008 * S, trayZ);
    animGroup.add(tray);
    trayGeo.dispose();

    const citrusGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.06, scaleY: 0.86, scaleZ: 1.06, seed: 41 });
    const citrus = makeMesh('shrine_offering_mikan', citrusGeo, matCitrus);
    citrus.position.set(-0.095 * S, L.plinthH + 0.044 * S, trayZ);
    animGroup.add(citrus);
    citrusGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.032 * S, 0.026 * S],
      [0.028 * S, 0.044 * S],
      [0.022 * S, 0.044 * S],
      [0.020 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 12);
    const cup = makeMesh('shrine_incense_cup', cupGeo, matBrass);
    cup.position.set(0.022 * S, L.plinthH + 0.018 * S, trayZ);
    animGroup.add(cup);
    cupGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.haloTopY + 0.02 * S, -L.rBodyZ - 0.036 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_jizo_statue',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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