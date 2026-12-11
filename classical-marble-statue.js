// Asset: classical_marble_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Sculpted Greco-Roman marble monument on a fluted pedestal with gilded laurel, torch, and optional flanking braziers.
// Static diorama rig with day/night decoupled flame emissives and 512px classical inscription plaque.

export const meta = {
  id: 'classical_marble_statue',
  name: 'Classical Marble Statue',
  pack: 'greco_roman',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_monument', 'night_lighting', 'customizable_colorway'],
  sceneTags: ['greco_roman', 'statue', 'marble', 'monument', 'classical', 'pedestal', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front stepped plinth approach for offerings, plaques, or small props',
    roof_mount: 'Crown of statue head for status effects or decorative toppers',
    torch_fx: 'Tip of the raised bronze torch for fire or arcane status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carrara_white',
      options: ['carrara_white', 'pentelic_ivory', 'verde_antico']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.80,
      max: 1.55,
      step: 0.05
    },
    hasFlankingBraziers: {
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
      label: 'Carrara Forum Statue',
      values: { colorway: 'carrara_white', accentColor: '', pedestalHeight: 1.15, hasFlankingBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Gallery Plinth',
      values: { colorway: 'pentelic_ivory', accentColor: '', pedestalHeight: 0.80, hasFlankingBraziers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Imperial Monument',
      values: { colorway: 'carrara_white', accentColor: '', pedestalHeight: 1.55, hasFlankingBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Torchlit Sanctum Statue',
      values: { colorway: 'verde_antico', accentColor: '#FF9E2C', pedestalHeight: 1.20, hasFlankingBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Bare Pedestal',
      values: { colorway: 'pentelic_ivory', accentColor: '#FFBE42', pedestalHeight: 1.35, hasFlankingBraziers: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'greco_roman_fluted_column',
    'marble_temple_fountain',
    'bronze_tripod_brazier',
    'classical_amphora_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeVinylHead, evalVinylHeadPoint,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carrara_white', 'pentelic_ivory', 'verde_antico'], 'carrara_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.80, 1.55, 1.15);
  const hasFlankingBraziers = options.hasFlankingBraziers !== undefined ? Boolean(options.hasFlankingBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasFlankingBraziers, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    carrara_white:  { marble: '#ECEAE4', plinth: '#B6B2A8', trim: '#D6D1C4', bronze: '#D4A24C', patina: '#49544E', foliage: '#4E7D4A', flame: '#FF9E2C' },
    pentelic_ivory: { marble: '#EFE3CE', plinth: '#B8A68E', trim: '#D8C5A5', bronze: '#DCA646', patina: '#5A4A3A', foliage: '#5D8046', flame: '#FFAE38' },
    verde_antico:   { marble: '#C7D3CB', plinth: '#7C8882', trim: '#9DA9A2', bronze: '#D8AB54', patina: '#3B4A46', foliage: '#3E6E4B', flame: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.carrara_white;
  const flameHex = resolveHex(accentColor, pal.flame);

  const plinthW = 1.52 * S;
  const plinthD = 1.42 * S;
  const plinthBaseH = 0.16 * S;
  const plinthStepW = 1.16 * S;
  const plinthStepD = 1.08 * S;
  const plinthStepH = 0.14 * S;
  const dieW = 0.80 * S;
  const dieD = 0.76 * S;
  const dieH = pedestalHeight * S;
  const dieBotY = plinthBaseH + plinthStepH - 0.02 * S;
  const dieCenterY = dieBotY + dieH * 0.5;
  const dieTopY = dieBotY + dieH;
  const corniceW = 0.96 * S;
  const corniceD = 0.92 * S;
  const corniceH = 0.14 * S;
  const corniceTopY = dieTopY + corniceH - 0.02 * S;
  const statuePlinthW = 0.68 * S;
  const statuePlinthD = 0.64 * S;
  const statuePlinthH = 0.09 * S;
  const figureBaseY = corniceTopY + statuePlinthH - 0.015 * S;

  const skirtH = 0.64 * S;
  const waistY = figureBaseY + skirtH - 0.02 * S;
  const torsoH = 0.44 * S;
  const shoulderY = waistY + torsoH;
  const neckH = 0.085 * S;
  const headH = 0.34 * S;
  const headCenterY = shoulderY + neckH + headH * 0.43;
  const headTopY = headCenterY + headH * 0.52;

  const plaqueW = Math.min(dieW * 0.68, 0.52 * S);
  const plaqueH = Math.min(dieH * 0.56, 0.48 * S);
  const plaqueD = 0.076 * S;

  const torchTipX = -0.37 * S;
  const torchTipY = shoulderY + 0.50 * S;
  const torchTipZ = 0.25 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthBaseH, plinthStepW, plinthStepD, plinthStepH,
    dieW, dieD, dieH, dieBotY, dieCenterY, dieTopY,
    corniceW, corniceD, corniceH, corniceTopY,
    statuePlinthW, statuePlinthD, statuePlinthH, figureBaseY,
    skirtH, waistY, torsoH, shoulderY, neckH, headH, headCenterY, headTopY,
    plaqueW, plaqueH, plaqueD, torchTipX, torchTipY, torchTipZ
  });

  const matMarble = makeMat('mat_statue_marble', 'stone_mineral', {
    color: pal.marble, roughness: 0.48, metalness: 0.03, microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_statue_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_statue_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.66, metalness: 0.04, microKind: 'stone'
  });
  const matBronze = makeMat('mat_statue_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPatina = makeMat('mat_statue_patina', 'metal_hardware', {
    color: pal.patina, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matFoliage = makeMat('mat_statue_foliage', 'primary_surface', {
    color: pal.foliage, roughness: 0.82, metalness: 0.02
  });
  const matFlame = makeMat('mat_statue_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.06,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carrara_white;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_statue_marble) matByName.mat_statue_marble.color.set(p.marble);
    if (matByName.mat_statue_plinth) matByName.mat_statue_plinth.color.set(p.plinth);
    if (matByName.mat_statue_trim) matByName.mat_statue_trim.color.set(p.trim);
    if (matByName.mat_statue_bronze) matByName.mat_statue_bronze.color.set(p.bronze);
    if (matByName.mat_statue_patina) matByName.mat_statue_patina.color.set(p.patina);
    if (matByName.mat_statue_foliage) matByName.mat_statue_foliage.color.set(p.foliage);
    if (matByName.mat_statue_flame) {
      matByName.mat_statue_flame.color.set(fHex);
      setDayEmissive(matByName.mat_statue_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_statue_flame, fHex, 1.55);
    }
  });

  const pedestalGroup = makeGroup('statue_pedestal_group');
  animGroup.add(pedestalGroup);

  const plinthBase = markNamedPart(makeMesh(
    'pedestal_plinth_base',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.032 * S, 2, 2.45)),
    matPlinth
  ));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  pedestalGroup.add(plinthBase);

  const plinthStep = markNamedPart(makeMesh(
    'pedestal_plinth_step',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthStepW, L.plinthStepH, L.plinthStepD, 0.028 * S, 2, 2.45)),
    matTrim
  ));
  plinthStep.position.set(0, L.plinthBaseH + L.plinthStepH * 0.5 - 0.01 * S, 0);
  pedestalGroup.add(plinthStep);

  const baseMolding = makeMesh(
    'pedestal_base_molding',
    bakeConvexEdgeHighlight(makeRoundedBox(L.dieW + 0.14 * S, 0.09 * S, L.dieD + 0.14 * S, 0.024 * S, 2, 2.4, 0.90)),
    matMarble
  );
  baseMolding.position.set(0, L.dieBotY + 0.035 * S, 0);
  pedestalGroup.add(baseMolding);

  const dieMesh = markNamedPart(makeMesh(
    'pedestal_die',
    makeRoundedBox(L.dieW, L.dieH, L.dieD, 0.036 * S, 2, 2.5, 0.96),
    matMarble
  ));
  dieMesh.position.set(0, L.dieCenterY, 0);
  pedestalGroup.add(dieMesh);

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.dieH - 0.04 * S, 0.088 * S, 0.016 * S, 2, 2.45));
  const capVoluteGeo = new THREE.TorusGeometry(0.034 * S, 0.013 * S, 8, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pil = makeMesh(`pedestal_pilaster_${tag}`, pilasterGeo, matTrim);
      pil.position.set(sx * (L.dieW * 0.5 - 0.025 * S), L.dieCenterY, sz * (L.dieD * 0.5 - 0.025 * S));
      pedestalGroup.add(pil);

      const vol = makeMesh(`pedestal_volute_${tag}`, capVoluteGeo, matBronze);
      vol.position.set(sx * (L.dieW * 0.5 - 0.01 * S), L.dieTopY - 0.06 * S, sz * (L.dieD * 0.5 + 0.015 * S));
      vol.rotation.y = sx > 0 ? 0.35 : -0.35;
      pedestalGroup.add(vol);
    }
  }
  pilasterGeo.dispose();
  capVoluteGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.028 * S, 2, 2.4, 1.12));
  const corniceMesh = markNamedPart(makeMesh('pedestal_cornice', corniceGeo, matTrim));
  corniceMesh.position.set(0, L.dieTopY + L.corniceH * 0.5 - 0.02 * S, 0);
  pedestalGroup.add(corniceMesh);
  corniceGeo.dispose();

  const statuePlinth = markNamedPart(makeMesh(
    'statue_upper_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.statuePlinthW, L.statuePlinthH, L.statuePlinthD, 0.022 * S, 2, 2.45)),
    matPlinth
  ));
  statuePlinth.position.set(0, L.corniceTopY + L.statuePlinthH * 0.5 - 0.015 * S, 0);
  pedestalGroup.add(statuePlinth);

  const plaquePanel = markNamedPart(makeMesh(
    'pedestal_front_plaque',
    makeRecessedPanel(L.plaqueW, L.plaqueH, L.plaqueD, 0.044 * S, 0.030 * S, 0.012 * S, { upAxis: '+z' }),
    matTrim
  ));
  plaquePanel.position.set(0, L.dieCenterY, L.dieD * 0.5 + L.plaqueD * 0.5 - 0.014 * S);
  pedestalGroup.add(plaquePanel);

  const matPlaqueDecal = makeCanvasDecal('mat_statue_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B342B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#E6C275';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 46, Math.PI * 0.15, Math.PI * 0.85);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2D07A';
    ctx2d.font = 'bold 44px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PAX ET LUX', w * 0.5, h * 0.54, w - 110);
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillStyle = '#D6C296';
    ctx2d.fillText('ANNO MMXXVI', w * 0.5, h * 0.72, w - 120);
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('pedestal_inscription_decal', plaquePanel, matPlaqueDecal, [L.plaqueW * 0.76, L.plaqueH * 0.76], {
    face: '+z',
    insideRecess: true,
    surfaceOffset: 0.0045 * S,
    parent: pedestalGroup
  });

  const studGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const stud = makeMesh(`plaque_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matBronze);
      stud.position.set(sx * (L.plaqueW * 0.42), L.dieCenterY + sy * (L.plaqueH * 0.42), L.dieD * 0.5 + L.plaqueD - 0.012 * S);
      pedestalGroup.add(stud);
    }
  }
  studGeo.dispose();

  const rearPanel = makeMesh(
    'pedestal_rear_relief',
    makeRecessedPanel(L.plaqueW * 0.86, L.plaqueH * 0.84, 0.056 * S, 0.042 * S, 0.022 * S, 0.010 * S, { upAxis: '-z' }),
    matTrim
  );
  rearPanel.position.set(0, L.dieCenterY, -(L.dieD * 0.5 + 0.014 * S));
  pedestalGroup.add(rearPanel);

  const rearMedallion = makeMesh(
    'pedestal_rear_medallion',
    bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.11 * S, 0], [0.115 * S, 0.016 * S], [0.085 * S, 0.032 * S], [0, 0.036 * S]
    ], 16)),
    matBronze
  );
  rearMedallion.rotation.x = -Math.PI * 0.5;
  rearMedallion.position.set(0, L.dieCenterY, -(L.dieD * 0.5 + 0.016 * S));
  pedestalGroup.add(rearMedallion);

  const figureGroup = makeGroup('statue_figure_group');
  animGroup.add(figureGroup);

  const makePleatedCircle = (rx, rz, pleatAmp, pleats = 9) => {
    const pts = [];
    const n = 24;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const wave = 1 + pleatAmp * Math.cos(a * pleats);
      pts.push([Math.cos(a) * rx * wave, Math.sin(a) * rz * wave]);
    }
    return pts;
  };

  const skirtGeo = makeLoftSurface(
    [
      [0, L.figureBaseY - 0.018 * S, 0],
      [0, L.figureBaseY + L.skirtH * 0.35, 0.01 * S],
      [0, L.figureBaseY + L.skirtH * 0.72, 0.005 * S],
      [0, L.figureBaseY + L.skirtH + 0.02 * S, 0]
    ],
    [
      { t: 0.0, profile: makePleatedCircle(0.23 * S, 0.20 * S, 0.075, 10), scaleX: 1, scaleY: 1 },
      { t: 0.35, profile: makePleatedCircle(0.20 * S, 0.175 * S, 0.065, 10), scaleX: 1, scaleY: 1 },
      { t: 0.72, profile: makePleatedCircle(0.175 * S, 0.155 * S, 0.05, 10), scaleX: 1, scaleY: 1 },
      { t: 1.0, profile: makePleatedCircle(0.16 * S, 0.14 * S, 0.03, 10), scaleX: 1, scaleY: 1 }
    ],
    { tubularSeg: 14, radialSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const skirtMesh = markNamedPart(makeMesh('statue_tunic_skirt', skirtGeo, matMarble));
  figureGroup.add(skirtMesh);
  skirtGeo.dispose();

  const girdlePts = [];
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    girdlePts.push([Math.cos(a) * 0.168 * S, L.waistY + 0.015 * S, Math.sin(a) * 0.148 * S]);
  }
  const girdleMesh = makeMesh(
    'statue_waist_girdle',
    makeTaperedTube(girdlePts, 0.022 * S, 20, 10, { closed: true, profile: 'strap', aspect: 1.35 }),
    matBronze
  );
  figureGroup.add(girdleMesh);

  const torsoGeo = makeRoundedBox(0.36 * S, L.torsoH, 0.25 * S, 0.085 * S, 3, 2.3, 1.18);
  const torsoMesh = markNamedPart(makeMesh('statue_torso', torsoGeo, matMarble));
  torsoMesh.position.set(0, L.waistY + L.torsoH * 0.48, 0);
  figureGroup.add(torsoMesh);
  torsoGeo.dispose();

  const togaSashPts = [
    [0.16 * S, L.shoulderY - 0.01 * S, 0.02 * S],
    [0.10 * S, L.waistY + L.torsoH * 0.68, 0.14 * S],
    [-0.04 * S, L.waistY + L.torsoH * 0.34, 0.145 * S],
    [-0.16 * S, L.waistY + 0.04 * S, 0.04 * S],
    [-0.14 * S, L.waistY + 0.06 * S, -0.12 * S],
    [0.02 * S, L.waistY + L.torsoH * 0.56, -0.14 * S],
    [0.15 * S, L.shoulderY - 0.01 * S, -0.05 * S]
  ];
  const togaSash = markNamedPart(makeMesh(
    'statue_toga_sash',
    makeTaperedTube(togaSashPts, [0.042 * S, 0.052 * S, 0.056 * S, 0.046 * S, 0.044 * S, 0.050 * S, 0.042 * S], 22, 10, {
      closed: true, profile: 'strap', aspect: 0.48
    }),
    matTrim
  ));
  figureGroup.add(togaSash);

  const brooch = makeMesh(
    'statue_shoulder_brooch',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))),
    matBronze
  );
  brooch.position.set(0.145 * S, L.shoulderY - 0.015 * S, 0.085 * S);
  brooch.scale.set(1.0, 1.0, 0.55);
  figureGroup.add(brooch);

  const cloakGeo = makeSubdividedSheet(0.38 * S, 0.78 * S, 0.032 * S, {
    segX: 10, segY: 12, topWidthRatio: 0.68, bottomWidthRatio: 1.18,
    curveZ: -0.08 * S, slopeZ: -0.09 * S, wrapCurvX: 1.4,
    pleatAmp: 0.018 * S, pleatCount: 5, centered: false
  });
  const cloakMesh = markNamedPart(makeMesh('statue_back_mantle', cloakGeo, matTrim));
  cloakMesh.position.set(0.03 * S, L.shoulderY - 0.02 * S, -0.11 * S);
  figureGroup.add(cloakMesh);
  cloakGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, -0.03 * S], [0.088 * S, -0.03 * S], [0.072 * S, L.neckH * 0.45],
    [0.078 * S, L.neckH + 0.02 * S], [0, L.neckH + 0.02 * S]
  ], 14);
  const neckMesh = makeMesh('statue_neck', neckGeo, matMarble);
  neckMesh.position.set(0, L.shoulderY - 0.01 * S, 0);
  figureGroup.add(neckMesh);
  neckGeo.dispose();

  const headMesh = markNamedPart(makeMesh('statue_head', makeVinylHead(L.headH, 16), matMarble));
  headMesh.position.set(0, L.headCenterY, 0.005 * S);
  figureGroup.add(headMesh);

  const nosePos = evalVinylHeadPoint(L.headH, 0, -2, 0.006 * S);
  const noseMesh = makeMesh('statue_nose', makeRoundedBox(0.028 * S, 0.068 * S, 0.034 * S, 0.009 * S, 1, 2.5, 0.78), matMarble);
  noseMesh.position.set(nosePos[0], L.headCenterY + nosePos[1], 0.005 * S + nosePos[2]);
  figureGroup.add(noseMesh);

  const browPos = evalVinylHeadPoint(L.headH, 0, 14, 0.002 * S);
  const browMesh = makeMesh('statue_brow_ridge', makeRoundedBox(0.145 * S, 0.024 * S, 0.036 * S, 0.009 * S, 1, 2.5), matMarble);
  browMesh.position.set(0, L.headCenterY + browPos[1], 0.005 * S + browPos[2]);
  figureGroup.add(browMesh);

  const curlGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, seed: 11 });
  const curlSpecs = [
    [0, 62], [-34, 52], [34, 52], [-66, 32], [66, 32],
    [-92, 16], [92, 16], [-125, 18], [125, 18], [-155, 22], [155, 22], [180, 26],
    [-145, -2], [145, -2], [180, -4], [-115, -4], [115, -4], [0, 82], [-50, 70], [50, 70]
  ];
  for (const [ci, [az, el]] of curlSpecs.entries()) {
    const pt = evalVinylHeadPoint(L.headH, az, el, -0.006 * S);
    const curl = makeMesh(`statue_hair_curl_${ci + 1}`, curlGeo, matMarble);
    curl.position.set(pt[0], L.headCenterY + pt[1], 0.005 * S + pt[2]);
    curl.scale.set(1.05, 0.86, 1.05);
    curl.rotation.set((rand() - 0.5) * 0.14, (az * Math.PI) / 180, (rand() - 0.5) * 0.14);
    figureGroup.add(curl);
  }
  curlGeo.dispose();

  const wreathPts = [];
  for (let i = 0; i <= 18; i++) {
    const az = -170 + (i / 18) * 340;
    const el = 36 + 14 * Math.cos((az * Math.PI) / 180);
    const pt = evalVinylHeadPoint(L.headH, az, el, 0.016 * S);
    wreathPts.push([pt[0], L.headCenterY + pt[1], 0.005 * S + pt[2]]);
  }
  const wreathBand = markNamedPart(makeMesh(
    'statue_laurel_wreath',
    makeTaperedTube(wreathPts, 0.012 * S, 24, 8, { closed: true }),
    matBronze
  ));
  figureGroup.add(wreathBand);

  const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.018 * S, 0.022 * S], [0, 0.056 * S], [-0.018 * S, 0.022 * S]],
    0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
  ));
  for (const az of [-135, -95, -55, -22, 22, 55, 95, 135]) {
    const el = 38 + 13 * Math.cos((az * Math.PI) / 180);
    const pt = evalVinylHeadPoint(L.headH, az, el, 0.022 * S);
    const leaf = makeMesh(`laurel_leaf_${az > 0 ? 'l' : 'r'}_${Math.abs(az)}`, leafGeo, matBronze);
    leaf.position.set(pt[0], L.headCenterY + pt[1], 0.005 * S + pt[2]);
    leaf.rotation.set(-0.25, (az * Math.PI) / 180, az > 0 ? -0.42 : 0.42);
    figureGroup.add(leaf);
  }
  leafGeo.dispose();

  const armR = markNamedPart(makeMesh(
    'statue_arm_right',
    makeTaperedTube([
      [-0.17 * S, L.shoulderY - 0.05 * S, 0.0],
      [-0.29 * S, L.shoulderY - 0.02 * S, 0.09 * S],
      [-0.35 * S, L.shoulderY + 0.14 * S, 0.20 * S],
      [-0.36 * S, L.shoulderY + 0.24 * S, 0.24 * S]
    ], [0.068 * S, 0.056 * S, 0.048 * S, 0.044 * S], 16, 10),
    matMarble
  ));
  figureGroup.add(armR);

  const handR = makeMesh('statue_hand_right', makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.05 }), matMarble);
  handR.position.set(-0.365 * S, L.shoulderY + 0.25 * S, 0.245 * S);
  figureGroup.add(handR);

  makeStrutBetween(
    'statue_torch_shaft',
    [-0.365 * S, L.shoulderY + 0.04 * S, 0.245 * S],
    [-0.37 * S, L.shoulderY + 0.42 * S, 0.25 * S],
    [0.016 * S, 0.024 * S],
    matBronze,
    { parent: figureGroup, embed: 0.015 * S, radialSeg: 10 }
  );

  const torchCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.068 * S, 0.055 * S], [0.076 * S, 0.088 * S],
    [0.056 * S, 0.088 * S], [0.042 * S, 0.042 * S], [0, 0.036 * S]
  ], 14));
  const torchCup = markNamedPart(makeMesh('statue_torch_cup', torchCupGeo, matBronze));
  torchCup.position.set(L.torchTipX, L.shoulderY + 0.39 * S, L.torchTipZ);
  figureGroup.add(torchCup);
  torchCupGeo.dispose();

  const torchFlame = markNamedPart(makeMesh(
    'statue_torch_flame',
    bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [0.044 * S, 0.026 * S], [0.036 * S, 0.082 * S], [0.015 * S, 0.135 * S], [0, 0.175 * S]
    ], 8))),
    matFlame,
    false
  ));
  torchFlame.position.set(L.torchTipX, L.shoulderY + 0.43 * S, L.torchTipZ);
  figureGroup.add(torchFlame);

  const armL = markNamedPart(makeMesh(
    'statue_arm_left',
    makeTaperedTube([
      [0.17 * S, L.shoulderY - 0.05 * S, 0.0],
      [0.26 * S, L.shoulderY - 0.19 * S, 0.06 * S],
      [0.19 * S, L.waistY + 0.12 * S, 0.18 * S],
      [0.08 * S, L.waistY + 0.14 * S, 0.21 * S]
    ], [0.068 * S, 0.056 * S, 0.048 * S, 0.044 * S], 16, 10),
    matMarble
  ));
  figureGroup.add(armL);

  const handL = makeMesh('statue_hand_left', makeSmoothBlob(0.050 * S, { wSeg: 10, hSeg: 8, amp: 0.05 }), matMarble);
  handL.position.set(0.075 * S, L.waistY + 0.14 * S, 0.21 * S);
  figureGroup.add(handL);

  const scrollGeo = makeLatheProfile([
    [0, -0.14 * S], [0.034 * S, -0.14 * S], [0.036 * S, 0], [0.034 * S, 0.14 * S], [0, 0.14 * S]
  ], 12);
  const scrollMesh = markNamedPart(makeMesh('statue_scroll', scrollGeo, matTrim));
  scrollMesh.position.set(0.07 * S, L.waistY + 0.14 * S, 0.22 * S);
  scrollMesh.rotation.set(0.18, 0.15, Math.PI * 0.44);
  figureGroup.add(scrollMesh);
  scrollGeo.dispose();

  const knobGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const knob = makeMesh(`scroll_knob_${sgn > 0 ? 'l' : 'r'}`, knobGeo, matBronze);
    knob.position.set(0.07 * S + sgn * 0.145 * S, L.waistY + 0.14 * S - sgn * 0.025 * S, 0.22 * S + sgn * 0.02 * S);
    figureGroup.add(knob);
  }
  knobGeo.dispose();

  if (hasFlankingBraziers) {
    const brazierBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.058 * S, 0.01 * S], [0.115 * S, 0.065 * S], [0.125 * S, 0.105 * S],
      [0.095 * S, 0.105 * S], [0.078 * S, 0.052 * S], [0, 0.044 * S]
    ], 14));
    const brazierBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.105 * S, 0], [0.095 * S, 0.035 * S], [0.045 * S, 0.065 * S], [0, 0.065 * S]
    ], 12));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));

    const bxAbs = L.plinthW * 0.5 - 0.20 * S;
    const bz = L.plinthD * 0.5 - 0.22 * S;
    const bBaseY = L.plinthBaseH - 0.015 * S;
    const bBowlY = bBaseY + 0.34 * S;

    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      const bx = sgn * bxAbs;

      const bBase = makeMesh(`brazier_base_${side}`, brazierBaseGeo, matPatina);
      bBase.position.set(bx, bBaseY, bz);
      pedestalGroup.add(bBase);

      for (let li = 0; li < 3; li++) {
        const ang = (li / 3) * Math.PI * 2 + Math.PI / 6;
        makeStrutBetween(
          `brazier_leg_${side}_${li + 1}`,
          [bx + Math.cos(ang) * 0.072 * S, bBaseY + 0.03 * S, bz + Math.sin(ang) * 0.072 * S],
          [bx + Math.cos(ang) * 0.052 * S, bBowlY + 0.025 * S, bz + Math.sin(ang) * 0.052 * S],
          0.014 * S,
          matPatina,
          { parent: pedestalGroup, embed: 0.012 * S, radialSeg: 8 }
        );
      }

      const bBowl = markNamedPart(makeMesh(`brazier_bowl_${side}`, brazierBowlGeo, matBronze));
      bBowl.position.set(bx, bBowlY, bz);
      pedestalGroup.add(bBowl);

      const ember = makeMesh(`brazier_ember_${side}`, emberGeo, matFlame, false);
      ember.position.set(bx, bBowlY + 0.095 * S, bz);
      ember.scale.set(1.0, 1.35, 1.0);
      pedestalGroup.add(ember);
    }
    brazierBowlGeo.dispose();
    brazierBaseGeo.dispose();
    emberGeo.dispose();

    const ivyGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, seed: 23 });
    for (const [ii, ix, iz] of [
      [1, -(L.plinthW * 0.5 - 0.18 * S), -(L.plinthD * 0.5 - 0.18 * S)],
      [2, L.plinthW * 0.5 - 0.20 * S, -(L.plinthD * 0.5 - 0.20 * S)],
      [3, -(L.plinthStepW * 0.5 - 0.14 * S), -(L.plinthStepD * 0.5 - 0.16 * S)]
    ]) {
      const tuft = makeMesh(`plinth_ivy_tuft_${ii}`, ivyGeo, matFoliage);
      tuft.position.set(ix, L.plinthBaseH + 0.045 * S, iz);
      tuft.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
      pedestalGroup.add(tuft);
    }
    ivyGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.plinthBaseH, L.plinthD * 0.5 + 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.headTopY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['hat', 'vfx_status']
  });
  addSocket('torch_fx', animGroup, [L.torchTipX, L.torchTipY + 0.08 * S, L.torchTipZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });

  addAutoCollider(pedestalGroup, {
    name: 'col_statue_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(figureGroup, {
    name: 'col_statue_figure',
    type: 'capsule',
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