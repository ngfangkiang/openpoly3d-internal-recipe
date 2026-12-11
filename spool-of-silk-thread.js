// Asset: spool_of_silk_thread | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cozy artisan turned-wood bobbin wound with lustrous layered silk thread, brass rims, hanging tag, and tucked sewing needle.

export const meta = {
  id: 'spool_of_silk_thread',
  name: 'Spool of Silk Thread',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'collectible_pickup', 'customizable_colorway'],
  sceneTags: ['crafting', 'resource', 'silk', 'thread', 'spool', 'tailoring', 'artisan', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top wooden flange center for stacking additional spools or small tailoring props',
    pickup_center: 'Geometric center of the silk spool for character pickup or crafting table slots'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_crimson',
      options: ['imperial_crimson', 'jade_lotus', 'royal_indigo', 'golden_mulberry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.35,
      max: 0.95,
      step: 0.05
    },
    hasSewingNeedle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrassTrim: {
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
      label: 'Imperial Crimson Silk',
      values: { colorway: 'imperial_crimson', accentColor: '', fillRatio: 0.82, hasSewingNeedle: true, hasBrassTrim: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Half-Used Bare Bobbin',
      values: { colorway: 'jade_lotus', accentColor: '', fillRatio: 0.40, hasSewingNeedle: false, hasBrassTrim: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Mulberry Master Spool',
      values: { colorway: 'golden_mulberry', accentColor: '', fillRatio: 0.95, hasSewingNeedle: true, hasBrassTrim: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Enchanted Silk',
      values: { colorway: 'royal_indigo', accentColor: '#00E5FF', fillRatio: 0.85, hasSewingNeedle: true, hasBrassTrim: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tailor Studio Jade Spool',
      values: { colorway: 'jade_lotus', accentColor: '#FF8A80', fillRatio: 0.65, hasSewingNeedle: true, hasBrassTrim: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tailors_brass_shears',
    'woven_linen_bolt',
    'artisan_sewing_cushion',
    'wooden_loom_shuttle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_crimson', 'jade_lotus', 'royal_indigo', 'golden_mulberry'], 'imperial_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.35, 0.95, 0.82);
  const hasSewingNeedle = options.hasSewingNeedle !== undefined ? Boolean(options.hasSewingNeedle) : true;
  const hasBrassTrim = options.hasBrassTrim !== undefined ? Boolean(options.hasBrassTrim) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, hasSewingNeedle, hasBrassTrim, nightMode, scale: S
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
    imperial_crimson: { silk: '#C93B4B', strand: '#E05A68', wood: '#8E5B34', woodDark: '#5A371E', brass: '#D4A24C', gold: '#FFCC5C', parchment: '#F4E8D1' },
    jade_lotus:       { silk: '#2F8F6B', strand: '#52B788', wood: '#9C6B3F', woodDark: '#634124', brass: '#CFA052', gold: '#7AE582', parchment: '#F3ECD8' },
    royal_indigo:     { silk: '#2F5FA8', strand: '#548CE0', wood: '#7D5132', woodDark: '#4D301D', brass: '#C8A45D', gold: '#00E5FF', parchment: '#EDE6D6' },
    golden_mulberry:  { silk: '#D99B26', strand: '#F2BC4B', wood: '#6E4226', woodDark: '#472816', brass: '#E2B659', gold: '#FF9E2C', parchment: '#F7EEDB' }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_crimson;
  const silkHex = resolveHex(accentColor, pal.silk);
  const strandHex = resolveHex(accentColor, pal.strand);
  const glowHex = resolveHex(accentColor, pal.gold);

  const spoolH = 0.42 * S;
  const flangeH = 0.056 * S;
  const rFlange = 0.165 * S;
  const rCore = 0.068 * S;
  const rBore = 0.030 * S;
  const silkY0 = flangeH - 0.004 * S;
  const silkY1 = spoolH - flangeH + 0.004 * S;
  const silkH = silkY1 - silkY0;
  const rSilkMin = rCore + 0.016 * S;
  const rSilkMax = rFlange - 0.018 * S;
  const rSilk = rSilkMin + (rSilkMax - rSilkMin) * fillRatio;

  const L = strictLayout({
    S, spoolH, flangeH, rFlange, rCore, rBore,
    silkY0, silkY1, silkH, rSilkMin, rSilkMax, rSilk,
    hasSewingNeedle, hasBrassTrim
  });

  const matWood = makeMat('mat_spool_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_spool_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, aoMode: 'warm'
  });
  const matSilk = makeMat('mat_silk_main', 'cloth_accent', {
    color: silkHex, roughness: 0.38, metalness: 0.12, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matSilkStrand = makeMat('mat_silk_strand', 'cloth_accent', {
    color: strandHex, roughness: 0.34, metalness: 0.14, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matBrass = makeMat('mat_spool_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_needle_steel', 'metal_hardware', {
    color: '#C8D4E0', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
  });
  const matParchment = makeMat('mat_tag_parchment', 'secondary_trim', {
    color: pal.parchment, roughness: 0.86, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
  });
  const matGoldThread = makeMat('mat_silk_gold_accent', 'emissive_core', {
    color: glowHex, roughness: 0.22, metalness: 0.42,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
    const sHex = rHex(applied.accentColor, p.silk);
    const stHex = rHex(applied.accentColor, p.strand);
    const gHex = rHex(applied.accentColor, p.gold);
    if (matByName.mat_spool_wood) matByName.mat_spool_wood.color.set(p.wood);
    if (matByName.mat_spool_wood_dark) matByName.mat_spool_wood_dark.color.set(p.woodDark);
    if (matByName.mat_silk_main) matByName.mat_silk_main.color.set(sHex);
    if (matByName.mat_silk_strand) matByName.mat_silk_strand.color.set(stHex);
    if (matByName.mat_spool_brass) matByName.mat_spool_brass.color.set(p.brass);
    if (matByName.mat_tag_parchment) matByName.mat_tag_parchment.color.set(p.parchment);
    if (matByName.mat_silk_gold_accent) {
      matByName.mat_silk_gold_accent.color.set(gHex);
      setDayEmissive(matByName.mat_silk_gold_accent, gHex, 0.16);
      setNightEmissive(matByName.mat_silk_gold_accent, gHex, 1.35);
    }
  });

  const radialSeg = lodSeg(24, 14);

  const botFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange * 0.90, 0],
    [L.rFlange, 0.012 * S],
    [L.rFlange, L.flangeH * 0.62],
    [L.rFlange * 0.93, L.flangeH * 0.88],
    [L.rFlange * 0.78, L.flangeH],
    [0, L.flangeH]
  ], radialSeg));
  const botFlange = markNamedPart(makeMesh('spool_bottom_flange', botFlangeGeo, matWood));
  animGroup.add(botFlange);
  botFlangeGeo.dispose();

  const topFlangeY0 = L.spoolH - L.flangeH;
  const topFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, topFlangeY0],
    [L.rFlange * 0.78, topFlangeY0],
    [L.rFlange * 0.93, topFlangeY0 + L.flangeH * 0.12],
    [L.rFlange, topFlangeY0 + L.flangeH * 0.38],
    [L.rFlange, L.spoolH - 0.012 * S],
    [L.rFlange * 0.90, L.spoolH],
    [L.rBore * 1.18, L.spoolH],
    [L.rBore, L.spoolH - 0.008 * S],
    [L.rBore, topFlangeY0 + 0.008 * S],
    [0, topFlangeY0 + 0.008 * S]
  ], radialSeg));
  const topFlange = markNamedPart(makeMesh('spool_top_flange', topFlangeGeo, matWood));
  animGroup.add(topFlange);
  topFlangeGeo.dispose();

  const borePlugGeo = makeLatheProfile([
    [0, topFlangeY0 + 0.004 * S],
    [L.rBore * 0.96, topFlangeY0 + 0.004 * S],
    [L.rBore * 0.96, L.spoolH - 0.016 * S],
    [L.rBore * 0.65, L.spoolH - 0.022 * S],
    [0, L.spoolH - 0.022 * S]
  ], lodSeg(14, 10));
  animGroup.add(makeMesh('spool_bore_liner', borePlugGeo, matWoodDark));
  borePlugGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, L.silkY0],
    [L.rCore * 1.04, L.silkY0],
    [L.rCore, L.silkY0 + 0.025 * S],
    [L.rCore, L.silkY1 - 0.025 * S],
    [L.rCore * 1.04, L.silkY1],
    [0, L.silkY1]
  ], lodSeg(16, 12));
  animGroup.add(markNamedPart(makeMesh('spool_wood_core', coreGeo, matWoodDark)));
  coreGeo.dispose();

  const grooveGeo = new THREE.TorusGeometry(L.rFlange * 0.85, 0.0055 * S, 8, radialSeg);
  const grooveBot = makeMesh('spool_flange_groove_bot', grooveGeo, matWoodDark);
  grooveBot.rotation.x = Math.PI * 0.5;
  grooveBot.position.y = L.flangeH * 0.94;
  animGroup.add(grooveBot);

  const grooveTop = makeMesh('spool_flange_groove_top', grooveGeo, matWoodDark);
  grooveTop.rotation.x = Math.PI * 0.5;
  grooveTop.position.y = topFlangeY0 + L.flangeH * 0.06;
  animGroup.add(grooveTop);
  grooveGeo.dispose();

  const evalSilkR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.silkY0) / L.silkH));
    const bulge = Math.sin(u * Math.PI);
    const ripple = Math.sin(u * Math.PI * 16) * 0.0022 * S;
    return L.rSilk * (0.91 + 0.09 * bulge) + ripple;
  };

  const silkPts = [[0, L.silkY0]];
  const silkSteps = 20;
  for (let i = 0; i <= silkSteps; i++) {
    const u = i / silkSteps;
    const y = L.silkY0 + u * L.silkH;
    silkPts.push([evalSilkR(y), y]);
  }
  silkPts.push([0, L.silkY1]);
  const silkBellyGeo = makeLatheProfile(silkPts, radialSeg);
  const silkBelly = markNamedPart(makeMesh('silk_wound_belly', silkBellyGeo, matSilk));
  animGroup.add(silkBelly);
  silkBellyGeo.dispose();

  const coilCount = 8;
  for (let i = 0; i < coilCount; i++) {
    const u0 = (i + 0.35) / coilCount;
    const u1 = Math.min(0.96, u0 + 0.085);
    const yA = L.silkY0 + u0 * L.silkH;
    const yB = L.silkY0 + u1 * L.silkH;
    const coilGeo = wrapRibbonOnSurface(
      (y) => evalSilkR(y) + 0.002 * S,
      yA,
      yB,
      { turns: 1.15, samples: 20, thickness: 0.007 * S, width: 0.011 * S, embed: 0.0025 * S, startDeg: i * 47, profile: 'round' }
    );
    const coilMat = i % 2 === 0 ? matSilkStrand : matSilk;
    animGroup.add(makeMesh(`silk_wrap_coil_${i + 1}`, coilGeo, coilMat));
    coilGeo.dispose();
  }

  const goldRibbonGeo = wrapRibbonOnSurface(
    (y) => evalSilkR(y) + 0.0038 * S,
    L.silkY0 + L.silkH * 0.14,
    L.silkY0 + L.silkH * 0.86,
    { turns: 1.85, samples: 28, thickness: 0.0048 * S, width: 0.0075 * S, embed: 0.0012 * S, startDeg: 25, profile: 'ribbon' }
  );
  animGroup.add(markNamedPart(makeMesh('silk_enchanted_band', goldRibbonGeo, matGoldThread, false)));
  goldRibbonGeo.dispose();

  const rTail = 0.0052 * S;
  const tailStartY = L.silkY0 + L.silkH * 0.18;
  const tailR0 = evalSilkR(tailStartY) - 0.003 * S;
  const tailPts = [
    [tailR0 * Math.cos(0.45), tailStartY, tailR0 * Math.sin(0.45)],
    [(L.rFlange + 0.008 * S) * Math.cos(0.62), L.flangeH + 0.012 * S, (L.rFlange + 0.008 * S) * Math.sin(0.62)],
    [(L.rFlange + 0.014 * S) * Math.cos(0.85), L.flangeH * 0.45, (L.rFlange + 0.014 * S) * Math.sin(0.85)],
    [(L.rFlange + 0.022 * S) * Math.cos(1.08), rTail + 0.002 * S, (L.rFlange + 0.022 * S) * Math.sin(1.08)],
    [(L.rFlange + 0.055 * S) * Math.cos(1.30), rTail, (L.rFlange + 0.055 * S) * Math.sin(1.30)],
    [(L.rFlange + 0.078 * S) * Math.cos(1.62), rTail, (L.rFlange + 0.078 * S) * Math.sin(1.62)],
    [(L.rFlange + 0.048 * S) * Math.cos(1.92), rTail, (L.rFlange + 0.048 * S) * Math.sin(1.92)],
    [(L.rFlange + 0.068 * S) * Math.cos(2.15), rTail, (L.rFlange + 0.068 * S) * Math.sin(2.15)]
  ];
  const tailGeo = makeTaperedTube(tailPts, [rTail * 0.9, rTail, rTail, rTail, rTail, rTail * 0.92, rTail * 0.85, rTail * 0.65], 24, 6, { profile: 'round', capEnds: true });
  animGroup.add(markNamedPart(makeMesh('silk_trailing_tail', tailGeo, matSilkStrand)));
  tailGeo.dispose();

  const knotGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.0, seed: 11 });
  const knotMesh = makeMesh('silk_tail_catch_knot', knotGeo, matSilkStrand);
  knotMesh.position.set(tailR0 * Math.cos(0.45), tailStartY, tailR0 * Math.sin(0.45));
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const matTopLabel = makeCanvasDecal('mat_spool_top_label', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOut = w * 0.47;
    const rIn = w * 0.22;

    ctx2d.fillStyle = '#F4E8D1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut - 7, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut - 18, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#5A371E';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL SILK', cx, cy - rOut * 0.56, w * 0.54);

    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('100% FINE', cx, cy + rOut * 0.56, w * 0.48);

    ctx2d.fillStyle = '#C93B4B';
    for (const sx of [-1, 1]) {
      ctx2d.beginPath();
      ctx2d.arc(cx + sx * rOut * 0.62, cy, 7, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.globalCompositeOperation = 'destination-out';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rIn, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.globalCompositeOperation = 'source-over';

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rIn + 3, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.82, metalness: 0.05, clipCircle: true });

  const labelDiam = L.rFlange * 1.60;
  mountSurfaceDecal('spool_top_label_ring', topFlange, matTopLabel, [labelDiam, labelDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasBrassTrim) {
    const rimBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rFlange * 0.96, 0.006 * S],
      [L.rFlange + 0.007 * S, 0.010 * S],
      [L.rFlange + 0.007 * S, L.flangeH * 0.60],
      [L.rFlange * 0.96, L.flangeH * 0.66]
    ], radialSeg));
    animGroup.add(markNamedPart(makeMesh('spool_brass_rim_bot', rimBotGeo, matBrass)));
    rimBotGeo.dispose();

    const rimTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rFlange * 0.96, topFlangeY0 + L.flangeH * 0.34],
      [L.rFlange + 0.007 * S, topFlangeY0 + L.flangeH * 0.40],
      [L.rFlange + 0.007 * S, L.spoolH - 0.010 * S],
      [L.rFlange * 0.96, L.spoolH - 0.006 * S]
    ], radialSeg));
    animGroup.add(markNamedPart(makeMesh('spool_brass_rim_top', rimTopGeo, matBrass)));
    rimTopGeo.dispose();

    const boreRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rBore * 0.94, L.spoolH - 0.014 * S],
      [L.rBore * 1.38, L.spoolH - 0.002 * S],
      [L.rBore * 1.38, L.spoolH + 0.008 * S],
      [L.rBore * 0.94, L.spoolH + 0.008 * S]
    ], lodSeg(16, 10)));
    animGroup.add(markNamedPart(makeMesh('spool_bore_brass_grommet', boreRingGeo, matBrass)));
    boreRingGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.26;
      const stud = makeMesh(`spool_brass_stud_${i + 1}`, studGeo, matBrass);
      stud.position.set(Math.cos(a) * (L.rFlange * 0.87), L.spoolH - 0.002 * S, Math.sin(a) * (L.rFlange * 0.87));
      animGroup.add(stud);
    }
    studGeo.dispose();

    const tagAz = -0.62;
    const cT = Math.cos(tagAz);
    const sT = Math.sin(tagAz);
    const rTagClear = L.rFlange + 0.022 * S;
    const tagY = L.spoolH * 0.56;
    const cordStartY = L.silkY1 - 0.022 * S;
    const cordR0 = evalSilkR(cordStartY) - 0.003 * S;
    const cordPts = [
      [cT * cordR0, cordStartY, sT * cordR0],
      [cT * (L.rFlange + 0.010 * S), topFlangeY0 - 0.008 * S, sT * (L.rFlange + 0.010 * S)],
      [cT * rTagClear, tagY + 0.044 * S, sT * rTagClear]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0038 * S, 10, 6, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('silk_quality_tag_cord', cordGeo, matBrass));
    cordGeo.dispose();

    const tagGeo = makeRoundedBox(0.056 * S, 0.076 * S, 0.010 * S, 0.004 * S, 1, 2.5);
    const tagMesh = markNamedPart(makeMesh('silk_quality_tag', tagGeo, matParchment));
    tagMesh.position.set(cT * rTagClear, tagY, sT * rTagClear);
    tagMesh.rotation.set(0.06, Math.atan2(cT, sT), (rand() - 0.5) * 0.08);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_tag_seal_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F4E8D1';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9C6B3F';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.36, 20, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#5A371E';
      ctx2d.font = 'bold 20px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GRADE A', w * 0.5, h * 0.74, w - 28);
    }, { width: 128, height: 160, roughness: 0.84, metalness: 0.02 });
    mountSurfaceDecal('silk_tag_seal', tagMesh, matTagDecal, [0.048 * S, 0.066 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: tagMesh
    });
  }

  if (L.hasSewingNeedle) {
    const needleLen = 0.24 * S;
    const rNeedle = 0.0068 * S;
    const needleGeo = makeLatheProfile([
      [0, 0],
      [rNeedle * 0.35, needleLen * 0.14],
      [rNeedle * 0.92, needleLen * 0.42],
      [rNeedle, needleLen * 0.86],
      [rNeedle * 1.25, needleLen * 0.95],
      [0, needleLen]
    ], 10);
    const needleMesh = markNamedPart(makeMesh('sewing_needle_shaft', needleGeo, matSteel));
    const nAz = 0.82;
    const nR = L.rSilk * 0.82;
    const nBaseY = L.silkY0 + L.silkH * 0.42;
    needleMesh.position.set(Math.cos(nAz) * nR, nBaseY, Math.sin(nAz) * nR);
    needleMesh.rotation.set(0.32, 0.20, -0.34);
    animGroup.add(needleMesh);
    needleGeo.dispose();

    const eyeRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0036 * S, 8, 12);
    const eyeRing = makeMesh('sewing_needle_eye_bezel', eyeRingGeo, matBrass);
    eyeRing.position.set(0, needleLen * 0.92, 0);
    eyeRing.scale.set(0.68, 1.35, 0.85);
    needleMesh.add(eyeRing);
    eyeRingGeo.dispose();

    const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0)));
    const eyeGem = makeMesh('sewing_needle_eye_gem', eyeGemGeo, matGoldThread, false);
    eyeGem.position.set(0, needleLen * 1.03, 0);
    needleMesh.add(eyeGem);
    eyeGemGeo.dispose();

    const nLoopPts = [
      [0, needleLen * 0.92, 0],
      [0.032 * S, needleLen * 0.88, 0.022 * S],
      [0.045 * S, needleLen * 0.62, 0.030 * S],
      [0.012 * S, needleLen * 0.36, 0.008 * S]
    ];
    const nLoopGeo = makeTaperedTube(nLoopPts, 0.0042 * S, 14, 6, { profile: 'round', capEnds: true });
    needleMesh.add(makeMesh('sewing_needle_thread_loop', nLoopGeo, matSilkStrand));
    nLoopGeo.dispose();

    const pinLen = 0.13 * S;
    const pinShaftGeo = makeLatheProfile([
      [0, 0], [0.0038 * S, pinLen * 0.20], [0.0045 * S, pinLen], [0, pinLen]
    ], 8);
    const pinMesh = markNamedPart(makeMesh('tailor_pin_shaft', pinShaftGeo, matSteel));
    const pAz = -2.35;
    const pR = L.rSilk * 0.80;
    pinMesh.position.set(Math.cos(pAz) * pR, L.silkY0 + L.silkH * 0.58, Math.sin(pAz) * pR);
    pinMesh.rotation.set(-0.46, 0.15, 0.52);
    animGroup.add(pinMesh);
    pinShaftGeo.dispose();

    const pinHeadGeo = new THREE.SphereGeometry(0.018 * S, 12, 10);
    const pinHead = makeMesh('tailor_pin_pearl_head', pinHeadGeo, matGoldThread, false);
    pinHead.position.set(0, pinLen + 0.008 * S, 0);
    pinMesh.add(pinHead);
    pinHeadGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.spoolH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pickup_center', animGroup, [0, L.spoolH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_spool_main',
    type: 'capsule',
    axis: 'y',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}