// Asset: wooden_metronome_pyramid | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_metronome_pyramid',
  name: 'Wooden Metronome Pyramid',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'oscillating_pendulum', 'clockwork_winder', 'customizable_colorway'],
  sceneTags: ['metronome', 'music', 'clockwork', 'wood', 'brass', 'retro', 'pyramid', 'instrument'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front tempo bay anchor for beat-pulse VFX or musical note signifiers',
    top_stack: 'Crown apex mount for subtle status icons or dust-cap attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_walnut',
      options: ['classic_walnut', 'ebony_brass', 'cherry_rosewood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasBellChime: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pendulumSwing: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: -1.0,
      max: 1.0,
      step: 0.05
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
      label: 'Classic Walnut Metronome',
      values: { colorway: 'classic_walnut', accentColor: '', bodyHeight: 0.36, hasBellChime: true, pendulumSwing: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Metronome',
      values: { colorway: 'cherry_rosewood', accentColor: '', bodyHeight: 0.28, hasBellChime: false, pendulumSwing: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ebony Maestro',
      values: { colorway: 'ebony_brass', accentColor: '', bodyHeight: 0.48, hasBellChime: true, pendulumSwing: -0.65, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Evening Recital Glow',
      values: { colorway: 'ebony_brass', accentColor: '#FF9E2C', bodyHeight: 0.38, hasBellChime: true, pendulumSwing: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Chamber Pyramid',
      values: { colorway: 'classic_walnut', accentColor: '#00E5FF', bodyHeight: 0.42, hasBellChime: false, pendulumSwing: -0.45, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'vintage_brass_tuning_fork',
    'wooden_sheet_music_stand',
    'antique_gramophone_horn',
    'retro_analog_vu_meter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeLoftSurface, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_walnut', 'ebony_brass', 'cherry_rosewood'], 'classic_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.28, 0.48, 0.36);
  const hasBellChime = options.hasBellChime !== undefined ? Boolean(options.hasBellChime) : true;
  const pendulumSwing = clamp(options.pendulumSwing, -1.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasBellChime, pendulumSwing, nightMode, scaleVal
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
    classic_walnut:  { wood: '#8B5630', woodDark: '#5A351D', brass: '#D4A24C', steel: '#BCC6D1', velvet: '#3A2319', jewel: '#FF9E2C' },
    ebony_brass:     { wood: '#3A3634', woodDark: '#23201F', brass: '#E2B454', steel: '#C5CFD9', velvet: '#2B1F24', jewel: '#FF9E2C' },
    cherry_rosewood: { wood: '#7D3B2C', woodDark: '#4D2119', brass: '#D9A74A', steel: '#B8C2CE', velvet: '#361A17', jewel: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_walnut;
  const jewelHex = resolveHex(accentColor, pal.jewel);

  const S = scaleVal;
  const bodyH = bodyHeight * S;
  const baseW = bodyH * 0.52;
  const baseD = bodyH * 0.50;
  const topW = baseW * 0.42;
  const topD = baseD * 0.42;
  const footH = 0.018 * S;
  const rFoot = 0.015 * S;
  const plinthH = 0.032 * S;
  const plinthW = baseW * 1.10;
  const plinthD = baseD * 1.10;
  const plinthTopY = footH + plinthH;
  const lowerFrac = 0.27;
  const lowerH = bodyH * lowerFrac;
  const upperH = bodyH * (1 - lowerFrac);
  const lowerTopY = plinthTopY + lowerH;
  const crownY = lowerTopY + upperH;
  const midW = baseW + (topW - baseW) * lowerFrac;
  const midD = baseD + (topD - baseD) * lowerFrac;
  const wallT = 0.016 * S;
  const crownH = 0.022 * S;
  const crownW = topW * 1.14;
  const crownD = topD * 1.14;
  const finialH = 0.042 * S;
  const pendulumPivotY = lowerTopY + 0.012 * S;
  const pendulumZ = midD * 0.5 - 0.012 * S;
  const pendulumLen = upperH * 0.86;
  const weightTravel = pendulumLen * 0.58;
  const weightDefaultY = pendulumLen * 0.50;
  const scaleBoardZ = 0.022 * S;

  const L = strictLayout({
    S, bodyH, baseW, baseD, topW, topD, footH, rFoot,
    plinthH, plinthW, plinthD, plinthTopY, lowerH, upperH, lowerTopY, crownY,
    midW, midD, wallT, crownH, crownW, crownD, finialH,
    pendulumPivotY, pendulumZ, pendulumLen, weightTravel, weightDefaultY, scaleBoardZ
  });

  const matWood = makeMat('mat_metro_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_metro_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matVelvet = makeMat('mat_metro_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_metro_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_metro_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_metro_rubber', 'secondary_trim', {
    color: '#2B2E34', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matJewel = makeMat('mat_metro_jewel', 'emissive_core', {
    color: jewelHex, roughness: 0.12, metalness: 0.15,
    emissive: jewelHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: jewelHex, dayEmissiveIntensity: 0.18,
    nightEmissive: jewelHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_walnut;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_metro_wood) matByName.mat_metro_wood.color.set(p.wood);
    if (matByName.mat_metro_wood_dark) matByName.mat_metro_wood_dark.color.set(p.woodDark);
    if (matByName.mat_metro_velvet) matByName.mat_metro_velvet.color.set(p.velvet);
    if (matByName.mat_metro_brass) matByName.mat_metro_brass.color.set(p.brass);
    if (matByName.mat_metro_steel) matByName.mat_metro_steel.color.set(p.steel);
    if (matByName.mat_metro_jewel) {
      matByName.mat_metro_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_metro_jewel, jHex, 0.18);
      setNightEmissive(matByName.mat_metro_jewel, jHex, 1.35);
    }
  });

  const footRubberGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.88, 0],
    [L.rFoot, L.footH * 0.25],
    [L.rFoot * 0.92, L.footH * 0.58],
    [0, L.footH * 0.58]
  ], 12);
  const footBrassGeo = makeLatheProfile([
    [0, L.footH * 0.50],
    [L.rFoot * 0.86, L.footH * 0.50],
    [L.rFoot * 0.96, L.footH * 0.78],
    [L.rFoot * 0.74, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - L.rFoot * 1.65);
      const fz = sz * (L.plinthD * 0.5 - L.rFoot * 1.65);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`metronome_foot_pad_${tag}`, footRubberGeo, matRubber);
      pad.position.set(fx, 0, fz);
      animGroup.add(pad);
      const ferrule = makeMesh(`metronome_foot_ferrule_${tag}`, footBrassGeo, matBrass);
      ferrule.position.set(fx, 0, fz);
      animGroup.add(ferrule);
    }
  }
  footRubberGeo.dispose();
  footBrassGeo.dispose();

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.009 * S, {
    smoothness: 2.35, taper: 0.94, taperAnchor: 'bottom'
  });
  const plinthMesh = markNamedPart(makeMesh('metronome_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW + 0.012 * S, 0.008 * S, L.baseD + 0.012 * S, 0.003 * S, { smoothness: 2.5 }
  ));
  const plinthTrim = makeMesh('metronome_plinth_trim', plinthTrimGeo, matBrass);
  plinthTrim.position.set(0, L.plinthTopY + 0.002 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const lowerBodyGeo = makeRoundedBox(L.baseW, L.lowerH + 0.006 * S, L.baseD, 0.010 * S, {
    smoothness: 2.30, taper: L.midW / L.baseW, taperAnchor: 'bottom'
  });
  const lowerBody = markNamedPart(makeMesh('metronome_lower_housing', lowerBodyGeo, matWood));
  lowerBody.position.set(0, L.plinthTopY + (L.lowerH - 0.006 * S) * 0.5, 0);
  animGroup.add(lowerBody);
  lowerBodyGeo.dispose();

  const waistCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.midW + 0.012 * S, 0.010 * S, L.midD + 0.012 * S, 0.004 * S, { smoothness: 2.4 }
  ));
  const waistCollar = markNamedPart(makeMesh('metronome_waist_molding', waistCollarGeo, matWoodDark));
  waistCollar.position.set(0, L.lowerTopY, 0);
  animGroup.add(waistCollar);
  waistCollarGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xBot = sx * (L.midW * 0.5 - L.wallT * 0.5);
    const xTop = sx * (L.topW * 0.5 - L.wallT * 0.5);
    const cheekGeo = makeLoftSurface(
      [[xBot, L.lowerTopY - 0.004 * S, 0], [xTop, L.crownY + 0.004 * S, 0]],
      [
        { t: 0, profile: 'rect', scaleX: L.wallT * 0.5, scaleY: L.midD * 0.5 },
        { t: 1, profile: 'rect', scaleX: L.wallT * 0.5, scaleY: L.topD * 0.5 }
      ],
      { tubularSeg: 4, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const cheek = markNamedPart(makeMesh(`metronome_cheek_${tag}`, cheekGeo, matWood));
    animGroup.add(cheek);
    cheekGeo.dispose();

    const inlayXBot = sx * (L.midW * 0.5 + 0.001 * S);
    const inlayXTop = sx * (L.topW * 0.5 + 0.001 * S);
    const inlayZBot = L.midD * 0.5 - 0.003 * S;
    const inlayZTop = L.topD * 0.5 - 0.003 * S;
    const stripGeo = bakeConvexEdgeHighlight(makeLoftSurface(
      [[inlayXBot, L.lowerTopY + 0.006 * S, inlayZBot], [inlayXTop, L.crownY - 0.004 * S, inlayZTop]],
      [
        { t: 0, profile: 'rect', scaleX: 0.0035 * S, scaleY: 0.0035 * S },
        { t: 1, profile: 'rect', scaleX: 0.0030 * S, scaleY: 0.0030 * S }
      ],
      { tubularSeg: 3, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    ));
    const strip = makeMesh(`metronome_front_inlay_${tag}`, stripGeo, matBrass);
    animGroup.add(strip);
    stripGeo.dispose();
  }

  const rearInnerWBot = Math.max(0.02 * S, L.midW - 2 * L.wallT);
  const rearInnerWTop = Math.max(0.015 * S, L.topW - 2 * L.wallT);
  const rearZBot = -L.midD * 0.5 + L.wallT * 0.5 + 0.004 * S;
  const rearZTop = -L.topD * 0.5 + L.wallT * 0.5 + 0.004 * S;
  const rearWallGeo = makeLoftSurface(
    [[0, L.lowerTopY - 0.004 * S, rearZBot], [0, L.crownY + 0.004 * S, rearZTop]],
    [
      { t: 0, profile: 'rect', scaleX: rearInnerWBot * 0.5, scaleY: L.wallT * 0.5 },
      { t: 1, profile: 'rect', scaleX: rearInnerWTop * 0.5, scaleY: L.wallT * 0.5 }
    ],
    { tubularSeg: 4, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
  );
  const rearWall = markNamedPart(makeMesh('metronome_rear_wall', rearWallGeo, matWood));
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  const cavityFloorGeo = makeRoundedBox(rearInnerWBot * 0.96, 0.010 * S, L.midD * 0.80, 0.003 * S, { smoothness: 2.4 });
  const cavityFloor = makeMesh('metronome_cavity_liner', cavityFloorGeo, matVelvet);
  cavityFloor.position.set(0, L.lowerTopY + 0.006 * S, 0);
  animGroup.add(cavityFloor);
  cavityFloorGeo.dispose();

  const scaleH = L.upperH * 0.88;
  const scaleWBot = rearInnerWBot * 0.84;
  const scaleWTop = rearInnerWTop * 0.88;
  const scaleBoardGeo = makeRoundedBox(scaleWBot, scaleH, 0.012 * S, 0.003 * S, {
    smoothness: 2.5, taper: scaleWTop / scaleWBot, taperAnchor: 'bottom'
  });
  const scaleBoard = markNamedPart(makeMesh('metronome_scale_board', scaleBoardGeo, matVelvet));
  scaleBoard.position.set(0, L.lowerTopY + 0.012 * S + scaleH * 0.5, L.scaleBoardZ);
  animGroup.add(scaleBoard);
  scaleBoardGeo.dispose();

  const matScaleDecal = makeCanvasDecal('mat_metro_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6ECD4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#3B2816';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.stroke();

    const marks = [
      ['40', 'LARGO'], ['56', 'LARGHETTO'], ['72', 'ADAGIO'],
      ['92', 'ANDANTE'], ['112', 'MODERATO'], ['138', 'ALLEGRO'],
      ['168', 'PRESTO'], ['208', 'PRESTISSIMO']
    ];
    ctx2d.fillStyle = '#2B1D10';
    ctx2d.font = 'bold 20px sans-serif';
    for (let i = 0; i < marks.length; i++) {
      const yy = 44 + (i / (marks.length - 1)) * (h - 88);
      ctx2d.strokeStyle = '#2B1D10';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(22, yy);
      ctx2d.lineTo(w * 0.44, yy);
      ctx2d.moveTo(w * 0.56, yy);
      ctx2d.lineTo(w - 22, yy);
      ctx2d.stroke();
      ctx2d.textAlign = 'left';
      ctx2d.fillText(marks[i][0], 24, yy - 6, w * 0.36);
      ctx2d.textAlign = 'right';
      ctx2d.font = 'bold 14px sans-serif';
      ctx2d.fillText(marks[i][1], w - 22, yy - 6, w * 0.38);
      ctx2d.font = 'bold 20px sans-serif';
    }
  }, { width: 256, height: 512, roughness: 0.44, metalness: 0.08, transparent: false });

  mountSurfaceDecal('metronome_tempo_scale', scaleBoard, matScaleDecal, [scaleWTop * 0.92, scaleH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const crownGeo = makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.007 * S, {
    smoothness: 2.35, taper: 0.78, taperAnchor: 'bottom'
  });
  const crownCap = markNamedPart(makeMesh('metronome_crown_cap', crownGeo, matWoodDark));
  crownCap.position.set(0, L.crownY + L.crownH * 0.5, 0);
  animGroup.add(crownCap);
  crownGeo.dispose();

  const crownRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.topW + 0.008 * S, 0.006 * S, L.topD + 0.008 * S, 0.0025 * S, { smoothness: 2.5 }
  ));
  const crownRing = makeMesh('metronome_crown_ring', crownRingGeo, matBrass);
  crownRing.position.set(0, L.crownY - 0.001 * S, 0);
  animGroup.add(crownRing);
  crownRingGeo.dispose();

  const frontBadgeW = L.baseW * 0.48;
  const frontBadgeH = L.lowerH * 0.42;
  const frontSlopeZ = (L.baseD + L.midD) * 0.25 + 0.005 * S;
  const frontBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontBadgeW, frontBadgeH, 0.010 * S, 0.003 * S, { smoothness: 2.5 }));
  const frontBadge = markNamedPart(makeMesh('metronome_front_plaque', frontBadgeGeo, matBrass));
  frontBadge.position.set(0, L.plinthTopY + L.lowerH * 0.46, frontSlopeZ);
  frontBadge.rotation.x = -Math.atan2((L.baseD - L.midD) * 0.5, L.lowerH);
  animGroup.add(frontBadge);
  frontBadgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_metro_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332211';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F6D57A';
    ctx2d.font = 'bold 30px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAELZEL', w * 0.5, h * 0.46, w - 28);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('TEMPO · 1815', w * 0.5, h * 0.78, w - 28);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.30, transparent: false });

  mountSurfaceDecal('metronome_front_badge_decal', frontBadge, matBadgeDecal, [frontBadgeW * 0.88, frontBadgeH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const jewelBezelGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.013 * S, 0.005 * S],
    [0.009 * S, 0.009 * S],
    [0, 0.009 * S]
  ], 12);
  const jewelBezel = makeMesh('metronome_pilot_bezel', jewelBezelGeo, matBrass);
  jewelBezel.rotation.x = Math.PI * 0.5;
  jewelBezel.position.set(0, L.plinthTopY + L.lowerH * 0.84, L.midD * 0.5 + 0.003 * S);
  animGroup.add(jewelBezel);
  jewelBezelGeo.dispose();

  const pilotJewel = markNamedPart(makeMesh(
    'metronome_pilot_jewel',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0))),
    matJewel,
    false
  ));
  pilotJewel.position.set(0, L.plinthTopY + L.lowerH * 0.84, L.midD * 0.5 + 0.011 * S);
  animGroup.add(pilotJewel);

  const rearPlaqueW = L.baseW * 0.44;
  const rearPlaqueH = L.lowerH * 0.36;
  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPlaqueW, rearPlaqueH, 0.008 * S, 0.003 * S, { smoothness: 2.5 }));
  const rearPlaque = makeMesh('metronome_rear_plaque', rearPlaqueGeo, matBrass);
  rearPlaque.position.set(0, L.plinthTopY + L.lowerH * 0.50, -frontSlopeZ);
  rearPlaque.rotation.x = Math.atan2((L.baseD - L.midD) * 0.5, L.lowerH);
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_metro_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EAD08A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CLOCKWORK', w * 0.5, h * 0.46, w - 28);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('NO. 1815 · VIENNA', w * 0.5, h * 0.78, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28, transparent: false });

  mountSurfaceDecal('metronome_rear_plaque_decal', rearPlaque, matRearDecal, [rearPlaqueW * 0.86, rearPlaqueH * 0.82], {
    face: '-z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const fulcrumBossGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.017 * S, 0.012 * S],
    [0.011 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 14);
  const fulcrumBoss = makeMesh('metronome_fulcrum_boss', fulcrumBossGeo, matBrass);
  fulcrumBoss.rotation.x = Math.PI * 0.5;
  fulcrumBoss.position.set(0, L.pendulumPivotY, L.pendulumZ - 0.014 * S);
  animGroup.add(fulcrumBoss);
  fulcrumBossGeo.dispose();

  const cogPts = makeCogPoints(12, 0.022 * S, 0.016 * S, 0.45);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
  const escapementCog = markNamedPart(makeMesh('metronome_escapement_gear', cogGeo, matBrass));
  escapementCog.position.set(0, L.pendulumPivotY, L.pendulumZ - 0.012 * S);
  animGroup.add(escapementCog);
  cogGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pendulumPivotY, L.pendulumZ], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-22, 22] },
    idleMotion: { swayAmpDeg: 20, swayHz: 1.0 }
  }));
  const swingRad = pendulumSwing * (21 * Math.PI / 180);
  const pendulumOffset = makeOffsetGroup(leverPivot, 'pendulum_swing_offset', { rot: [0, 0, swingRad] });

  const rodGeo = makeRoundedBox(0.0055 * S, L.pendulumLen, 0.0045 * S, 0.0015 * S, { smoothness: 2.4 });
  const pendulumRod = markNamedPart(makeMesh('metronome_pendulum_rod', rodGeo, matSteel));
  pendulumRod.position.set(0, L.pendulumLen * 0.5 - 0.008 * S, 0);
  pendulumOffset.add(pendulumRod);
  rodGeo.dispose();

  const tipGeo = makeLatheProfile([
    [0, 0],
    [0.0055 * S, 0.004 * S],
    [0.0065 * S, 0.010 * S],
    [0, 0.018 * S]
  ], 10);
  const pendulumTip = makeMesh('metronome_pendulum_tip', tipGeo, matBrass);
  pendulumTip.position.set(0, L.pendulumLen - 0.010 * S, 0);
  pendulumOffset.add(pendulumTip);
  tipGeo.dispose();

  const weightPivot = markNamedPart(mountPivotAtLocal('weight_slide_pivot', pendulumOffset, [0, L.pendulumLen * 0.24, 0], {
    role: 'tempo_weight_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.weightTravel] },
    defaultOpenRatio: 0.45
  }));
  const weightOffset = makeOffsetGroup(weightPivot, 'weight_slide_offset', { pos: [0, L.weightDefaultY - L.pendulumLen * 0.24, 0] });

  const weightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, 0.015 * S], [0.016 * S, 0.015 * S], [0.011 * S, -0.015 * S], [-0.011 * S, -0.015 * S]],
    0.013 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const tempoWeight = markNamedPart(makeMesh('metronome_tempo_weight', weightGeo, matBrass));
  tempoWeight.position.set(0, 0, 0.002 * S);
  weightOffset.add(tempoWeight);
  weightGeo.dispose();

  const weightClipGeo = makeRoundedBox(0.011 * S, 0.008 * S, 0.016 * S, 0.002 * S, { smoothness: 2.4 });
  const weightClip = makeMesh('metronome_weight_clip', weightClipGeo, matSteel);
  weightClip.position.set(0, 0, 0.001 * S);
  weightOffset.add(weightClip);
  weightClipGeo.dispose();

  const weightBead = makeMesh(
    'metronome_weight_jewel',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0045 * S, 0))),
    matJewel,
    false
  );
  weightBead.position.set(0, 0.002 * S, 0.011 * S);
  weightOffset.add(weightBead);

  const winderX = (L.baseW + L.midW) * 0.25;
  const winderY = L.plinthTopY + L.lowerH * 0.52;
  const winderCollarGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.014 * S, -0.008 * S],
    [0.015 * S, 0.004 * S],
    [0.010 * S, 0.009 * S],
    [0, 0.009 * S]
  ], 12);
  const winderCollar = makeMesh('metronome_winder_collar', winderCollarGeo, matBrass);
  winderCollar.rotation.z = -Math.PI * 0.5;
  winderCollar.position.set(winderX - 0.002 * S, winderY, 0);
  animGroup.add(winderCollar);
  winderCollarGeo.dispose();

  const winderPivot = markNamedPart(mountPivotAtLocal('winder_pivot', animGroup, [winderX + 0.004 * S, winderY, 0], {
    role: 'clockwork_winder',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const winderShaftGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.0055 * S, -0.018 * S],
    [0.0055 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  const winderShaft = makeMesh('metronome_winder_shaft', winderShaftGeo, matBrass);
  winderShaft.rotation.z = -Math.PI * 0.5;
  winderPivot.add(winderShaft);
  winderShaftGeo.dispose();

  const winderBowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.008 * S, -0.026 * S], [0.008 * S, -0.026 * S],
      [0.018 * S, -0.016 * S], [0.018 * S, 0.016 * S],
      [0.008 * S, 0.026 * S], [-0.008 * S, 0.026 * S],
      [-0.018 * S, 0.016 * S], [-0.018 * S, -0.016 * S]
    ],
    0.007 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const winderBow = markNamedPart(makeMesh('metronome_winder_key', winderBowGeo, matBrass));
  winderBow.position.set(0.026 * S, 0, 0);
  winderPivot.add(winderBow);
  winderBowGeo.dispose();

  if (hasBellChime) {
    const finialGeo = makeLatheProfile([
      [0, -0.006 * S],
      [0.014 * S, -0.006 * S],
      [0.016 * S, 0.004 * S],
      [0.008 * S, 0.012 * S],
      [0.011 * S, 0.022 * S],
      [0.006 * S, 0.032 * S],
      [0, L.finialH]
    ], 14);
    const finial = markNamedPart(makeMesh('metronome_crown_finial', finialGeo, matBrass));
    finial.position.set(0, L.crownY + L.crownH - 0.002 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const bellCollarGeo = makeLatheProfile([
      [0, -0.008 * S],
      [0.011 * S, -0.008 * S],
      [0.012 * S, 0.005 * S],
      [0.008 * S, 0.008 * S],
      [0, 0.008 * S]
    ], 12);
    const bellCollar = makeMesh('metronome_bell_collar', bellCollarGeo, matBrass);
    bellCollar.rotation.z = Math.PI * 0.5;
    bellCollar.position.set(-winderX + 0.002 * S, winderY, 0);
    animGroup.add(bellCollar);
    bellCollarGeo.dispose();

    const bellPullPivot = markNamedPart(mountPivotAtLocal('bell_pull_pivot', animGroup, [-winderX - 0.004 * S, winderY, 0], {
      role: 'bell_selector',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: [-0.020 * S, 0] }
    }));

    const pullRodGeo = makeLatheProfile([
      [0, -0.016 * S],
      [0.004 * S, -0.016 * S],
      [0.004 * S, 0.018 * S],
      [0.010 * S, 0.022 * S],
      [0.010 * S, 0.030 * S],
      [0.007 * S, 0.033 * S],
      [0, 0.033 * S]
    ], 12);
    const bellKnob = markNamedPart(makeMesh('metronome_bell_pull_knob', pullRodGeo, matBrass));
    bellKnob.rotation.z = Math.PI * 0.5;
    bellPullPivot.add(bellKnob);
    pullRodGeo.dispose();

    const grilleY = L.lowerTopY + L.upperH * 0.45;
    const grilleZ = rearZBot + (rearZTop - rearZBot) * 0.45 - L.wallT * 0.5 - 0.003 * S;
    const grilleW = (rearInnerWBot + rearInnerWTop) * 0.34;
    const grilleH = L.upperH * 0.34;
    const grilleTilt = Math.atan2(rearZTop - rearZBot, L.upperH);
    const grilleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(grilleW, grilleH, 0.007 * S, 0.0025 * S, { smoothness: 2.5 }));
    const grilleFrame = markNamedPart(makeMesh('metronome_acoustic_grille', grilleFrameGeo, matBrass));
    grilleFrame.position.set(0, grilleY, grilleZ);
    grilleFrame.rotation.x = -grilleTilt;
    animGroup.add(grilleFrame);
    grilleFrameGeo.dispose();

    const slatGeo = makeRoundedBox(grilleW * 0.78, 0.005 * S, 0.009 * S, 0.0015 * S, { smoothness: 2.4 });
    for (const [si, syOff] of [-0.26, 0, 0.26].entries()) {
      const slat = makeMesh(`metronome_grille_slat_${si + 1}`, slatGeo, matWoodDark);
      slat.position.set(0, grilleY + syOff * grilleH, grilleZ - 0.002 * S + syOff * grilleH * Math.tan(grilleTilt));
      slat.rotation.x = -grilleTilt;
      animGroup.add(slat);
    }
    slatGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.pendulumPivotY + L.pendulumLen * 0.55, L.pendulumZ + 0.015 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownY + L.crownH + (hasBellChime ? L.finialH : 0), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_metronome_body',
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