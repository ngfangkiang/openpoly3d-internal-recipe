// Asset: weeping_angel_statue | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Victorian Gothic cemetery weeping angel monument on stepped carved plinth with layered stone wings,
// draped robe, weeping hands, engraved memorial plaque, and optional wrought-iron cemetery lantern & vines.

export const meta = {
  id: 'weeping_angel_statue',
  name: 'Weeping Angel Statue',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['landmark_monument', 'night_lantern', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['statue', 'angel', 'weeping', 'gothic', 'cemetery', 'victorian', 'monument', 'stone', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front plinth offering ledge for candles, wreaths, or small relic pickups',
    roof_mount: 'Crown anchor above the angel halo for spectral aura or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_marble',
      options: ['weathered_marble', 'obsidian_crypt', 'mossy_limestone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wingSpread: {
      type: 'number',
      group: 'proportion',
      default: 0.55,
      min: 0.15,
      max: 1.0,
      step: 0.05
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.50,
      max: 1.15,
      step: 0.05
    },
    hasLanternAndVines: {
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
      label: 'Weathered Marble Angel',
      values: { colorway: 'weathered_marble', accentColor: '', wingSpread: 0.55, pedestalHeight: 0.78, hasLanternAndVines: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Folded Shrine Angel',
      values: { colorway: 'mossy_limestone', accentColor: '', wingSpread: 0.20, pedestalHeight: 0.50, hasLanternAndVines: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cathedral Monument',
      values: { colorway: 'weathered_marble', accentColor: '', wingSpread: 0.95, pedestalHeight: 1.10, hasLanternAndVines: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Crypt Sentinel',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', wingSpread: 0.75, pedestalHeight: 0.85, hasLanternAndVines: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide-Winged Basalt Statue',
      values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', wingSpread: 1.0, pedestalHeight: 0.65, hasLanternAndVines: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'victorian_iron_cemetery_gate',
    'gothic_stone_mausoleum',
    'weathered_tombstone_cluster',
    'wrought_iron_street_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeVinylHead, makeSmoothBlob, makeFeatherGeo, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket,
    addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_marble', 'obsidian_crypt', 'mossy_limestone'], 'weathered_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wingSpread = clamp(options.wingSpread, 0.15, 1.0, 0.55);
  const pedestalHeight = clamp(options.pedestalHeight, 0.50, 1.15, 0.78);
  const hasLanternAndVines = options.hasLanternAndVines !== undefined ? Boolean(options.hasLanternAndVines) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wingSpread, pedestalHeight, hasLanternAndVines, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    weathered_marble: { marble: '#DDD9D0', plinth: '#7D838C', trim: '#C6C0B4', iron: '#343A44', brass: '#C79B52', moss: '#4E7C44', glow: '#FF9E2C', plaqueBg: '#4E545E' },
    obsidian_crypt:   { marble: '#565D69', plinth: '#383E48', trim: '#707885', iron: '#252A32', brass: '#B89458', moss: '#3B6345', glow: '#00E5FF', plaqueBg: '#272C34' },
    mossy_limestone:  { marble: '#C7C1AE', plinth: '#7B796D', trim: '#AFA996', iron: '#3A3D3B', brass: '#BA9450', moss: '#568D45', glow: '#FFBE42', plaqueBg: '#525248' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_marble;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 1.24 * S;
  const baseD = 1.24 * S;
  const baseSlabH = 0.15 * S;
  const stepH = 0.10 * S;
  const dadoBotY = baseSlabH + stepH - 0.012 * S;
  const dadoH = pedestalHeight * S;
  const dadoW = 0.86 * S;
  const dadoD = 0.86 * S;
  const dadoTopY = dadoBotY + dadoH - 0.012 * S;
  const corniceH = 0.13 * S;
  const plinthTopY = dadoTopY + corniceH - 0.015 * S;
  const footPlinthH = 0.08 * S;
  const statueBaseY = plinthTopY + footPlinthH - 0.012 * S;
  const skirtH = 0.82 * S;
  const waistY = statueBaseY + skirtH - 0.018 * S;
  const torsoH = 0.44 * S;
  const shoulderY = waistY + torsoH * 0.80;
  const neckY = waistY + torsoH - 0.03 * S;
  const headH = 0.30 * S;
  const headCenterY = neckY + headH * 0.56;
  const headCenterZ = 0.048 * S;

  const L = strictLayout({
    S, wingSpread, pedestalHeight, hasLanternAndVines,
    baseW, baseD, baseSlabH, stepH, dadoBotY, dadoH, dadoW, dadoD, dadoTopY,
    corniceH, plinthTopY, footPlinthH, statueBaseY, skirtH, waistY, torsoH,
    shoulderY, neckY, headH, headCenterY, headCenterZ
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matMarble = makeMat('mat_angel_marble', 'stone_mineral', { color: pal.marble, roughness: 0.80, metalness: 0.02, microKind: 'stone' });
  const matPlinth = makeMat('mat_plinth_stone', 'stone_mineral', { color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
  const matTrim = makeMat('mat_statue_trim', 'secondary_trim', { color: pal.trim, roughness: 0.70, metalness: 0.04, microKind: 'stone' });
  const matIron = makeMat('mat_gothic_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_aged_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matMoss = makeMat('mat_moss_ivy', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#C8E6F5', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_marble;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_angel_marble) matByName.mat_angel_marble.color.set(p.marble);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.plinth);
    if (matByName.mat_statue_trim) matByName.mat_statue_trim.color.set(p.trim);
    if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
    if (matByName.mat_aged_brass) matByName.mat_aged_brass.color.set(p.brass);
    if (matByName.mat_moss_ivy) matByName.mat_moss_ivy.color.set(p.moss);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
  });

  const baseSlab = markNamedPart(makeMesh('plinth_base_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseSlabH, L.baseD, 0.045 * S, 2, smoothVal)), matPlinth));
  baseSlab.position.set(0, L.baseSlabH * 0.5, 0);
  animGroup.add(baseSlab);

  const stepTier = makeMesh('plinth_step_tier', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.18 * S, L.stepH, L.baseD - 0.18 * S, 0.036 * S, 2, smoothVal)), matPlinth);
  stepTier.position.set(0, L.baseSlabH + L.stepH * 0.5 - 0.012 * S, 0);
  animGroup.add(stepTier);

  const dadoMesh = markNamedPart(makeMesh('plinth_dado_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.dadoW, L.dadoH, L.dadoD, 0.04 * S, 2, smoothVal, 0.94)), matPlinth));
  dadoMesh.position.set(0, L.dadoBotY + L.dadoH * 0.5 - 0.012 * S, 0);
  animGroup.add(dadoMesh);

  const panelW = L.dadoW * 0.68;
  const panelH = Math.max(0.32 * S, L.dadoH * 0.72);
  const panelD = 0.09 * S;
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.055 * S, 0.048 * S, 0.012 * S);
  const panelY = L.dadoBotY + L.dadoH * 0.5 - 0.012 * S;
  const taperMid = 0.97;
  const panelOffset = L.dadoD * 0.5 * taperMid + 0.012 * S;
  let frontPanelMesh = null;
  let backPanelMesh = null;
  for (const [pTag, px, pz, ry] of [
    ['front', 0, panelOffset, 0],
    ['back', 0, -panelOffset, Math.PI],
    ['left', panelOffset, 0, Math.PI * 0.5],
    ['right', -panelOffset, 0, -Math.PI * 0.5]
  ]) {
    const pm = makeMesh(`plinth_panel_${pTag}`, panelGeo, matTrim);
    pm.position.set(px, panelY, pz);
    pm.rotation.y = ry;
    animGroup.add(pm);
    if (pTag === 'front') frontPanelMesh = pm;
    if (pTag === 'back') backPanelMesh = pm;
  }
  panelGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.dadoH + 0.02 * S, 0.11 * S, 0.02 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pil = makeMesh(`plinth_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTrim);
      pil.position.set(sx * (L.dadoW * 0.46), panelY, sz * (L.dadoD * 0.46));
      animGroup.add(pil);
    }
  }
  pilasterGeo.dispose();

  const matEpitaphDecal = makeCanvasDecal('mat_epitaph_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#D8D4CC';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 44);
    ctx2d.lineTo(w * 0.5 + 22, 68);
    ctx2d.lineTo(w * 0.5, 92);
    ctx2d.lineTo(w * 0.5 - 22, 68);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#EAE5DA';
    ctx2d.font = 'bold 40px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IN MEMORIAM', w * 0.5, h * 0.55, w - 84);
    ctx2d.font = 'italic 26px serif';
    ctx2d.fillStyle = pal.brass;
    ctx2d.fillText('MDCCCLXXXIV', w * 0.5, h * 0.77, w - 96);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.22, transparent: false });

  if (frontPanelMesh) {
    mountSurfaceDecal('plinth_front_epitaph', frontPanelMesh, matEpitaphDecal, [panelW * 0.74, panelH * 0.58], {
      face: '+z', insideRecess: true, recessDepth: 0.044 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });
  }

  const matBackMotif = makeCanvasDecal('mat_gothic_back_motif', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.plaqueBg, primaryColor: pal.brass, accentColor: pal.marble });
  }, { width: 512, height: 512, roughness: 0.48, metalness: 0.16 });

  if (backPanelMesh) {
    mountSurfaceDecal('plinth_back_medallion', backPanelMesh, matBackMotif, [panelW * 0.62, Math.min(panelW * 0.62, panelH * 0.64)], {
      face: '-z', insideRecess: true, recessDepth: 0.044 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });
  }

  const corniceMesh = markNamedPart(makeMesh('plinth_cornice_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.dadoW + 0.16 * S, L.corniceH, L.dadoD + 0.16 * S, 0.032 * S, 2, smoothVal, 1.06)), matPlinth));
  corniceMesh.position.set(0, L.dadoTopY + L.corniceH * 0.5 - 0.015 * S, 0);
  animGroup.add(corniceMesh);

  const footPlinthGeo = makeLatheProfile([
    [0, 0], [0.38 * S, 0], [0.39 * S, 0.025 * S], [0.34 * S, 0.055 * S], [0.31 * S, L.footPlinthH], [0, L.footPlinthH]
  ], 16, [1.0, 1.0, 1.0], 35);
  const footPlinth = makeMesh('statue_foot_plinth', footPlinthGeo, matTrim);
  footPlinth.position.set(0, L.plinthTopY - 0.012 * S, 0);
  animGroup.add(footPlinth);
  footPlinthGeo.dispose();

  const skirtGeo = makeLatheProfile([
    [0, 0], [0.30 * S, 0], [0.315 * S, 0.06 * S], [0.275 * S, 0.22 * S],
    [0.245 * S, 0.44 * S], [0.205 * S, 0.66 * S], [0.165 * S, L.skirtH], [0, L.skirtH]
  ], 22, [1.06, 1.0, 0.94], 42);
  const skirtMesh = markNamedPart(makeMesh('angel_robe_skirt', skirtGeo, matMarble));
  skirtMesh.position.set(0, L.statueBaseY - 0.015 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const foldCount = 8;
  for (let i = 0; i < foldCount; i++) {
    const ang = (i / foldCount) * Math.PI * 2 + 0.18;
    const cs = Math.cos(ang), sn = Math.sin(ang);
    const foldPts = [
      [cs * 0.165 * S, L.waistY - 0.01 * S, sn * 0.155 * S],
      [cs * 0.215 * S, L.statueBaseY + L.skirtH * 0.56, sn * 0.20 * S],
      [cs * 0.265 * S, L.statueBaseY + L.skirtH * 0.25, sn * 0.245 * S],
      [cs * 0.305 * S, L.statueBaseY + 0.025 * S, sn * 0.285 * S]
    ];
    const foldGeo = makeTaperedTube(foldPts, [0.024 * S, 0.032 * S, 0.038 * S, 0.044 * S], 10, 8, { capEnds: true });
    const foldMesh = makeMesh(`robe_drapery_fold_${i + 1}`, foldGeo, matMarble);
    animGroup.add(foldMesh);
    foldGeo.dispose();
  }

  const sashPts = [];
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2;
    sashPts.push([Math.cos(a) * 0.182 * S, L.waistY + Math.sin(a * 2) * 0.012 * S, Math.sin(a) * 0.162 * S]);
  }
  const sashGeo = makeTaperedTube(sashPts, 0.026 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.35 });
  const sashMesh = markNamedPart(makeMesh('angel_waist_sash', sashGeo, matTrim));
  animGroup.add(sashMesh);
  sashGeo.dispose();

  const sashTailGeo = makeTaperedTube([
    [0.145 * S, L.waistY, 0.115 * S],
    [0.185 * S, L.waistY - 0.16 * S, 0.165 * S],
    [0.215 * S, L.waistY - 0.36 * S, 0.195 * S],
    [0.235 * S, L.waistY - 0.52 * S, 0.215 * S]
  ], [0.028 * S, 0.032 * S, 0.036 * S, 0.024 * S], 10, 8, { profile: 'ribbon', aspect: 0.45, capEnds: true });
  const sashTail = makeMesh('angel_sash_tail', sashTailGeo, matTrim);
  animGroup.add(sashTail);
  sashTailGeo.dispose();

  const torsoGeo = makeLatheProfile([
    [0, 0], [0.165 * S, 0], [0.175 * S, 0.10 * S], [0.205 * S, 0.25 * S],
    [0.185 * S, 0.36 * S], [0.115 * S, L.torsoH], [0, L.torsoH]
  ], 20, [1.08, 1.0, 0.86], 42);
  const torsoMesh = markNamedPart(makeMesh('angel_torso_bodice', torsoGeo, matMarble));
  torsoMesh.position.set(0, L.waistY - 0.02 * S, 0);
  torsoMesh.rotation.x = 0.08;
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  const mantlePts = [];
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * Math.PI * 2;
    mantlePts.push([Math.cos(a) * 0.185 * S, L.shoulderY - 0.02 * S + Math.sin(a) * 0.018 * S, Math.sin(a) * 0.148 * S + 0.015 * S]);
  }
  const mantleGeo = makeTaperedTube(mantlePts, 0.034 * S, 18, 8, { closed: true, profile: 'd_trim', aspect: 1.25 });
  const mantleMesh = makeMesh('angel_shoulder_mantle', mantleGeo, matTrim);
  animGroup.add(mantleMesh);
  mantleGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0], [0.082 * S, 0], [0.068 * S, 0.08 * S], [0.064 * S, 0.15 * S], [0, 0.15 * S]
  ], 14, [1.0, 1.0, 1.0], 40);
  const neckMesh = makeMesh('angel_neck', neckGeo, matMarble);
  neckMesh.position.set(0, L.neckY - 0.025 * S, 0.018 * S);
  neckMesh.rotation.x = 0.16;
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const headGeo = makeVinylHead(L.headH, 24);
  const headMesh = markNamedPart(makeMesh('angel_head', headGeo, matMarble));
  headMesh.position.set(0, L.headCenterY, L.headCenterZ);
  headMesh.rotation.x = 0.24;
  animGroup.add(headMesh);
  headGeo.dispose();

  const hairCrown = makeMesh('angel_hair_crown', makeSmoothBlob(L.headH * 0.49, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.5, scaleX: 1.04, scaleY: 0.96, scaleZ: 1.08, seed: 11
  }), matTrim);
  hairCrown.position.set(0, L.headCenterY + 0.026 * S, L.headCenterZ - 0.032 * S);
  hairCrown.rotation.x = 0.20;
  animGroup.add(hairCrown);

  for (let hIdx = 0; hIdx < 7; hIdx++) {
    const frac = (hIdx / 6) * 2 - 1;
    const hx = frac * 0.135 * S;
    const hzBase = L.headCenterZ - 0.115 * S + Math.abs(frac) * 0.048 * S;
    const lockGeo = makeTaperedTube([
      [hx * 0.85, L.headCenterY + 0.05 * S, hzBase + 0.02 * S],
      [hx * 1.10, L.headCenterY - 0.08 * S, hzBase - 0.025 * S],
      [hx * 1.22, L.shoulderY - 0.02 * S, hzBase - 0.042 * S],
      [hx * 1.15, L.shoulderY - 0.16 * S, hzBase - 0.018 * S]
    ], [0.036 * S, 0.038 * S, 0.032 * S, 0.018 * S], 10, 7, { capEnds: true });
    const lockMesh = makeMesh(`angel_hair_lock_${hIdx + 1}`, lockGeo, matTrim);
    animGroup.add(lockMesh);
    lockGeo.dispose();
  }

  const haloGeo = new THREE.TorusGeometry(L.headH * 0.56, 0.016 * S, 10, 28);
  const haloMesh = markNamedPart(makeMesh('angel_laurel_halo', haloGeo, matBrass));
  haloMesh.position.set(0, L.headCenterY + L.headH * 0.34, L.headCenterZ - 0.055 * S);
  haloMesh.rotation.x = Math.PI * 0.42;
  animGroup.add(haloMesh);
  haloGeo.dispose();

  const haloGem = makeMesh('angel_halo_star', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matGlow, false);
  haloGem.position.set(0, L.headCenterY + L.headH * 0.46, L.headCenterZ - 0.18 * S);
  animGroup.add(haloGem);

  const handPalmGeo = makeRoundedBox(0.082 * S, 0.115 * S, 0.034 * S, 0.014 * S, 2, 2.5);
  const thumbGeo = makeRoundedBox(0.028 * S, 0.055 * S, 0.026 * S, 0.010 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const shPos = [sgn * 0.185 * S, L.shoulderY - 0.01 * S, 0.012 * S];
    const elPos = [sgn * 0.225 * S, L.shoulderY - 0.155 * S, 0.145 * S];
    const wrPos = [sgn * 0.085 * S, L.headCenterY - 0.068 * S, L.headCenterZ + 0.128 * S];

    const armGeo = makeTaperedTube([shPos, elPos, wrPos], [0.056 * S, 0.048 * S, 0.036 * S], 12, 10, { capEnds: true });
    const armMesh = makeMesh(`angel_arm_${tag}`, armGeo, matMarble);
    animGroup.add(armMesh);
    armGeo.dispose();

    const sleeveGeo = makeTaperedTube([
      [sgn * 0.215 * S, L.shoulderY - 0.10 * S, 0.105 * S],
      [sgn * 0.228 * S, L.shoulderY - 0.22 * S, 0.145 * S],
      [sgn * 0.205 * S, L.shoulderY - 0.36 * S, 0.135 * S]
    ], [0.058 * S, 0.072 * S, 0.046 * S], 8, 9, { capEnds: true });
    const sleeveMesh = makeMesh(`angel_bell_sleeve_${tag}`, sleeveGeo, matTrim);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const handMesh = markNamedPart(makeMesh(`angel_weeping_hand_${tag}`, handPalmGeo, matMarble));
    handMesh.position.set(sgn * 0.056 * S, L.headCenterY - 0.012 * S, L.headCenterZ + 0.126 * S);
    handMesh.rotation.set(-0.22, -sgn * 0.36, sgn * 0.18);
    animGroup.add(handMesh);

    const thumbMesh = makeMesh(`angel_hand_thumb_${tag}`, thumbGeo, matMarble);
    thumbMesh.position.set(sgn * 0.095 * S, L.headCenterY - 0.035 * S, L.headCenterZ + 0.105 * S);
    thumbMesh.rotation.set(-0.15, -sgn * 0.45, -sgn * 0.25);
    animGroup.add(thumbMesh);
  }
  handPalmGeo.dispose();
  thumbGeo.dispose();

  const spread = L.wingSpread;
  const outSpan = (0.36 + spread * 0.48) * S;
  const peakLift = (0.36 + spread * 0.18) * S;
  const sweepBack = -(0.20 + (1.0 - spread) * 0.14) * S;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rootPt = [sgn * 0.088 * S, L.shoulderY - 0.025 * S, -0.075 * S];
    const archPt = [sgn * (0.24 * S + outSpan * 0.38), L.shoulderY + peakLift, sweepBack * 0.72];
    const outerPt = [sgn * (0.28 * S + outSpan * 0.86), L.shoulderY + peakLift * 0.52, sweepBack * 1.18];
    const tipPt = [sgn * (0.22 * S + outSpan * 0.96), L.waistY + 0.12 * S, sweepBack * 1.38];

    const sparGeo = makeTaperedTube([rootPt, archPt, outerPt, tipPt], [0.055 * S, 0.052 * S, 0.042 * S, 0.026 * S], 14, 10, { capEnds: true });
    const sparMesh = markNamedPart(makeMesh(`angel_wing_arch_${tag}`, sparGeo, matMarble));
    animGroup.add(sparMesh);
    sparGeo.dispose();

    const tierConfigs = [
      { prefix: 'covert', count: 5, lenMin: 0.24 * S, lenMax: 0.34 * S, w: 0.095 * S, thick: 0.028 * S, pitchBase: 1.05, zBias: 0.028 * S, mat: matTrim },
      { prefix: 'secondary', count: 6, lenMin: 0.44 * S, lenMax: 0.62 * S, w: 0.11 * S, thick: 0.026 * S, pitchBase: 1.24, zBias: 0.0, mat: matMarble },
      { prefix: 'primary', count: 7, lenMin: 0.68 * S, lenMax: 0.96 * S, w: 0.115 * S, thick: 0.024 * S, pitchBase: 1.38, zBias: -0.028 * S, mat: matMarble }
    ];

    for (const tier of tierConfigs) {
      for (let f = 0; f < tier.count; f++) {
        const u = tier.count > 1 ? f / (tier.count - 1) : 0.5;
        const tCurve = 0.14 + u * 0.80;
        const omt = 1 - tCurve;
        const fx = omt * omt * rootPt[0] + 2 * omt * tCurve * archPt[0] + tCurve * tCurve * outerPt[0];
        const fy = omt * omt * rootPt[1] + 2 * omt * tCurve * archPt[1] + tCurve * tCurve * outerPt[1];
        const fz = omt * omt * rootPt[2] + 2 * omt * tCurve * archPt[2] + tCurve * tCurve * outerPt[2] + tier.zBias;

        const fLen = tier.lenMin + (tier.lenMax - tier.lenMin) * Math.sin(u * Math.PI * 0.82 + 0.18);
        const fGeo = makeFeatherGeo(fLen, tier.w, tier.thick, {
          segL: 5, ringPts: 6, droop: 0.05 * S, curveX: sgn * 0.03 * S,
          side: tag, asymmetry: 0.22, tipSharpness: 0.72, style: 'avian_organic'
        });
        const fMesh = makeMesh(`wing_${tier.prefix}_${tag}_${f + 1}`, fGeo, tier.mat);
        fMesh.position.set(fx, fy, fz);
        const jitter = (rand() - 0.5) * 0.05;
        const fanYaw = sgn * (0.28 + spread * 0.46 + u * 0.34);
        const fanPitch = tier.pitchBase - u * 0.24 + jitter;
        const fanRoll = -sgn * (0.18 + u * 0.16);
        fMesh.rotation.set(fanPitch, fanYaw, fanRoll);
        animGroup.add(fMesh);
        fGeo.dispose();
      }
    }
  }

  if (hasLanternAndVines) {
    const postX = L.baseW * 0.36;
    const postZ = L.baseD * 0.35;
    const postTopY = L.dadoTopY + 0.26 * S;
    const armTipX = postX - 0.16 * S;
    const armTipZ = postZ + 0.08 * S;

    const postGeo = makeTaperedTube([
      [postX, L.baseSlabH - 0.015 * S, postZ],
      [postX, L.dadoBotY + L.dadoH * 0.5, postZ],
      [postX, postTopY - 0.06 * S, postZ],
      [postX - 0.06 * S, postTopY + 0.06 * S, postZ + 0.03 * S],
      [armTipX, postTopY + 0.02 * S, armTipZ]
    ], [0.032 * S, 0.024 * S, 0.022 * S, 0.020 * S, 0.016 * S], 14, 8, { capEnds: true });
    const postMesh = markNamedPart(makeMesh('cemetery_lantern_post', postGeo, matIron));
    animGroup.add(postMesh);
    postGeo.dispose();

    const lanternY = postTopY - 0.14 * S;
    makeStrutBetween('lantern_chain', [armTipX, postTopY + 0.02 * S, armTipZ], [armTipX, lanternY + 0.10 * S, armTipZ], 0.009 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const lanCapGeo = makeLatheProfile([
      [0, 0], [0.105 * S, 0], [0.065 * S, 0.06 * S], [0.02 * S, 0.10 * S], [0, 0.11 * S]
    ], 6, [1.0, 1.0, 1.0], 25);
    const lanCap = makeMesh('lantern_roof_cap', lanCapGeo, matIron);
    lanCap.position.set(armTipX, lanternY + 0.03 * S, armTipZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0], [0.03 * S, 0], [0.088 * S, 0.035 * S], [0.082 * S, 0.055 * S], [0, 0.055 * S]
    ], 6, [1.0, 1.0, 1.0], 25);
    const lanBase = makeMesh('lantern_base_cup', lanBaseGeo, matIron);
    lanBase.position.set(armTipX, lanternY - 0.14 * S, armTipZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.084 * S, 0.125 * S], [0, 0.125 * S]
    ], 6, [1.0, 1.0, 1.0], 25);
    const lanGlass = markNamedPart(makeMesh('lantern_glass_body', lanGlassGeo, matGlass, false));
    lanGlass.position.set(armTipX, lanternY - 0.09 * S, armTipZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCore = makeMesh('lantern_flame_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matGlow, false);
    lanCore.position.set(armTipX, lanternY - 0.035 * S, armTipZ);
    lanCore.scale.set(0.85, 1.35, 0.85);
    animGroup.add(lanCore);

    const vineGeo = makeTaperedTube([
      [-L.baseW * 0.38, L.baseSlabH - 0.01 * S, -L.baseD * 0.36],
      [-L.dadoW * 0.49, L.dadoBotY + L.dadoH * 0.25, -L.dadoD * 0.44],
      [-L.dadoW * 0.46, L.dadoBotY + L.dadoH * 0.62, -L.dadoD * 0.18],
      [-L.dadoW * 0.44, L.plinthTopY + 0.02 * S, 0.06 * S],
      [-0.31 * S, L.statueBaseY + 0.14 * S, 0.14 * S]
    ], [0.026 * S, 0.022 * S, 0.020 * S, 0.016 * S, 0.012 * S], 16, 7, { capEnds: true });
    const vineMesh = markNamedPart(makeMesh('plinth_climbing_vine', vineGeo, matMoss));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    const mossGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15, seed: 23 });
    for (const [mIdx, mx, my, mz, mSc] of [
      [1, -L.baseW * 0.34, L.baseSlabH + 0.02 * S, -L.baseD * 0.32, 1.15],
      [2, -L.dadoW * 0.36, L.plinthTopY + 0.015 * S, -L.dadoD * 0.34, 0.92],
      [3, L.baseW * 0.30, L.baseSlabH + 0.02 * S, -L.baseD * 0.34, 0.88]
    ]) {
      const m = makeMesh(`plinth_moss_tuft_${mIdx}`, mossGeo, matMoss);
      m.position.set(mx, my, mz);
      m.scale.setScalar(mSc);
      m.rotation.y = mIdx * 1.1;
      animGroup.add(m);
    }
    mossGeo.dispose();

    const wreathGeo = new THREE.TorusGeometry(0.125 * S, 0.032 * S, 8, 18);
    const wreathMesh = makeMesh('offering_stone_wreath', wreathGeo, matTrim);
    wreathMesh.position.set(-0.14 * S, L.baseSlabH + 0.022 * S, L.dadoD * 0.5 + 0.095 * S);
    wreathMesh.rotation.set(Math.PI * 0.44, 0.18, 0.08);
    animGroup.add(wreathMesh);
    wreathGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.baseSlabH, L.baseD * 0.5 - 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.headCenterY + L.headH * 0.58, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY * 0.5, 0],
    halfExtents: [L.baseW * 0.5, L.plinthTopY * 0.5, L.baseD * 0.5],
    layer: 'architecture'
  });
  addAutoCollider([skirtMesh, torsoMesh, headMesh], {
    name: 'col_angel_figure',
    type: 'capsule',
    parentNode: animGroup,
    pad: 0.06 * S,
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