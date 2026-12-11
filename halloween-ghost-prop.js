// Asset: halloween_ghost_prop | Pack: holiday | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Halloween ghost lantern diorama prop with sculpted ectoplasm base, optional witch hat, pumpkin & signpost.

export const meta = {
  id: 'halloween_ghost_prop',
  name: 'Halloween Ghost Prop',
  pack: 'holiday',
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
  affordances: ['placeable_floor', 'light_source', 'holiday_decor', 'customizable_colorway'],
  sceneTags: ['halloween', 'ghost', 'holiday', 'lantern', 'pumpkin', 'spooky', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown anchor above the ghost head for hats or floating status VFX',
    lantern_fx: 'Center of the hanging mini lantern for flame or spark VFX',
    slot_1: 'Front plinth perch for small candy bowls or seasonal pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_spooky',
      options: ['classic_spooky', 'ectoplasm_cyan', 'midnight_witch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ghostHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.50,
      step: 0.05
    },
    hasWitchHat: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPumpkinCluster: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Lantern Ghost',
      values: { colorway: 'classic_spooky', accentColor: '', ghostHeight: 1.15, hasWitchHat: true, hasPumpkinCluster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Bedside Specter',
      values: { colorway: 'classic_spooky', accentColor: '', ghostHeight: 0.85, hasWitchHat: false, hasPumpkinCluster: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Haunted Guardian',
      values: { colorway: 'midnight_witch', accentColor: '', ghostHeight: 1.50, hasWitchHat: true, hasPumpkinCluster: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Ectoplasm Night Haunt',
      values: { colorway: 'ectoplasm_cyan', accentColor: '#00E5FF', ghostHeight: 1.25, hasWitchHat: true, hasPumpkinCluster: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Hatless Pumpkin Spirit',
      values: { colorway: 'midnight_witch', accentColor: '#FF9E2C', ghostHeight: 1.10, hasWitchHat: false, hasPumpkinCluster: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'carved_jack_o_lantern',
    'haunted_wrought_iron_lamp',
    'witch_brewing_cauldron',
    'trick_or_treat_candy_bucket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_spooky', 'ectoplasm_cyan', 'midnight_witch'], 'classic_spooky');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ghostHeight = clamp(options.ghostHeight, 0.85, 1.50, 1.15);
  const hasWitchHat = options.hasWitchHat !== undefined ? Boolean(options.hasWitchHat) : true;
  const hasPumpkinCluster = options.hasPumpkinCluster !== undefined ? Boolean(options.hasPumpkinCluster) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, ghostHeight, hasWitchHat, hasPumpkinCluster, nightMode, scale: scaleVal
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
    classic_spooky: {
      sheet: '#F3EFE6', hat: '#3D2757', hatBand: '#D96B27', stone: '#68707C',
      wood: '#6E4828', iron: '#363C46', brass: '#D4A24C', pumpkin: '#E66E1E',
      stem: '#3B6E3A', blush: '#FF8A80', ecto: '#7CE8FF', glow: '#FF9E2C', moss: '#4C7A3C'
    },
    ectoplasm_cyan: {
      sheet: '#DCF4F8', hat: '#263854', hatBand: '#37C6D0', stone: '#586472',
      wood: '#564234', iron: '#2E3540', brass: '#B6C4D2', pumpkin: '#D97B29',
      stem: '#2F6652', blush: '#82D8F2', ecto: '#00E5FF', glow: '#00E5FF', moss: '#3B7062'
    },
    midnight_witch: {
      sheet: '#EAE3F5', hat: '#2A1D3D', hatBand: '#B83B6E', stone: '#545869',
      wood: '#543528', iron: '#2C2F3A', brass: '#E0AC4F', pumpkin: '#D95B1E',
      stem: '#345E3B', blush: '#F48FB1', ecto: '#B66BFF', glow: '#FF6B35', moss: '#436645'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_spooky;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ectoHex = resolveHex(accentColor, pal.ecto);

  const S = scaleVal;
  const plinthRimH = 0.036 * S;
  const plinthH = 0.115 * S;
  const plinthTopY = plinthRimH + plinthH;
  const rPlinthRim = 0.47 * S;
  const rPlinthBase = 0.42 * S;
  const rBowl = 0.19 * S;
  const bowlH = 0.052 * S;
  const ghostH = ghostHeight * 0.62 * S;
  const ghostHemY = plinthTopY + 0.22 * S;
  const ghostPivotY = ghostHemY + ghostH * 0.45;
  const rGhostHead = 0.195 * S;
  const rGhostWaist = 0.225 * S;
  const rGhostHem = 0.285 * S;
  const lanternX = -(rGhostWaist + 0.145 * S);
  const lanternY = ghostH * 0.04;
  const lanternZ = 0.155 * S;
  const lanternDropY = 0.155 * S;
  const rLantern = 0.068 * S;
  const rPumpkin = 0.115 * S;
  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;

  const L = strictLayout({
    S, plinthRimH, plinthH, plinthTopY, rPlinthRim, rPlinthBase, rBowl, bowlH,
    ghostH, ghostHemY, ghostPivotY, rGhostHead, rGhostWaist, rGhostHem,
    lanternX, lanternY, lanternZ, lanternDropY, rLantern, rPumpkin, smoothVal
  });

  const matSheet = makeMat('mat_ghost_sheet', 'cloth_accent', {
    color: pal.sheet, roughness: 0.46, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matHat = makeMat('mat_witch_hat', 'cloth_accent', {
    color: pal.hat, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matHatBand = makeMat('mat_hat_band', 'secondary_trim', {
    color: pal.hatBand, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03
  });
  const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_antique_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPumpkin = makeMat('mat_pumpkin_skin', 'organic_skin', {
    color: pal.pumpkin, roughness: 0.54, metalness: 0.02, microKind: 'cork'
  });
  const matStem = makeMat('mat_pumpkin_stem', 'wood_natural', {
    color: pal.stem, roughness: 0.82, metalness: 0.02
  });
  const matMoss = makeMat('mat_plinth_moss', 'organic_skin', {
    color: pal.moss, roughness: 0.86, metalness: 0.01
  });
  const matEyeDark = makeMat('mat_ghost_eye', 'organic_skin', {
    color: '#1A1D26', roughness: 0.12, metalness: 0.14
  });
  const matEyeHi = makeMat('mat_ghost_eye_hi', 'primary_surface', {
    color: '#FFFFFF', roughness: 0.10, metalness: 0.05
  });
  const matBlush = makeMat('mat_ghost_blush', 'organic_skin', {
    color: pal.blush, roughness: 0.44, metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#B4E2F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matEcto = makeMat('mat_ecto_swirl', 'emissive_core', {
    color: ectoHex, roughness: 0.30, metalness: 0.06,
    emissive: ectoHex, emissiveIntensity: nightMode ? 0.95 : 0.20,
    dayEmissive: ectoHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ectoHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_spooky;
    const gHex = rHex(applied.accentColor, p.glow);
    const eHex = rHex(applied.accentColor, p.ecto);
    if (matByName.mat_ghost_sheet) matByName.mat_ghost_sheet.color.set(p.sheet);
    if (matByName.mat_witch_hat) matByName.mat_witch_hat.color.set(p.hat);
    if (matByName.mat_hat_band) matByName.mat_hat_band.color.set(p.hatBand);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
    if (matByName.mat_antique_brass) matByName.mat_antique_brass.color.set(p.brass);
    if (matByName.mat_pumpkin_skin) matByName.mat_pumpkin_skin.color.set(p.pumpkin);
    if (matByName.mat_pumpkin_stem) matByName.mat_pumpkin_stem.color.set(p.stem);
    if (matByName.mat_plinth_moss) matByName.mat_plinth_moss.color.set(p.moss);
    if (matByName.mat_ghost_blush) matByName.mat_ghost_blush.color.set(p.blush);
    if (matByName.mat_ecto_swirl) {
      matByName.mat_ecto_swirl.color.set(eHex);
      setDayEmissive(matByName.mat_ecto_swirl, eHex, 0.20);
      setNightEmissive(matByName.mat_ecto_swirl, eHex, 0.95);
    }
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
  });

  // 1. Grounded Stone Plinth, Cobbles & Rune Pedestal
  const octPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };
  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rPlinthRim), L.plinthRimH, 0.009 * S, {
    axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2
  }));
  const rimMesh = markNamedPart(makeMesh('plinth_rim', rimGeo, matIron));
  rimMesh.position.set(0, L.plinthRimH * 0.5, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rPlinthBase), L.plinthH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.035 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthRimH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cobbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.11 * S, 0.048 * S, 0.085 * S, 0.014 * S, 1, 2.4)));
  for (const [idx, ang, dist] of [[1, 0.55, 0.34], [2, 2.25, 0.33], [3, 3.85, 0.34], [4, 5.45, 0.33]]) {
    const cob = makeMesh(`plinth_cobble_${idx}`, cobbleGeo, matStone);
    cob.position.set(Math.cos(ang) * dist * S, L.plinthTopY + 0.014 * S, Math.sin(ang) * dist * S);
    cob.rotation.set((rand() - 0.5) * 0.08, ang + 0.4, (rand() - 0.5) * 0.08);
    animGroup.add(cob);
  }
  cobbleGeo.dispose();

  const bowlGeo = makeLatheProfile([
    [0, 0], [L.rBowl * 0.86, 0], [L.rBowl, L.bowlH * 0.55],
    [L.rBowl * 0.94, L.bowlH], [L.rBowl * 0.70, L.bowlH * 0.65], [0, L.bowlH * 0.55]
  ], 18);
  const bowlMesh = markNamedPart(makeMesh('rune_bowl', bowlGeo, matStone));
  bowlMesh.position.set(0, L.plinthTopY - 0.012 * S, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const runeRingGeo = new THREE.TorusGeometry(L.rBowl * 0.78, 0.012 * S, 8, 22);
  const runeRing = markNamedPart(makeMesh('rune_glow_ring', runeRingGeo, matGlow, false));
  runeRing.rotation.x = Math.PI / 2;
  runeRing.position.set(0, L.plinthTopY + L.bowlH - 0.012 * S, 0);
  animGroup.add(runeRing);
  runeRingGeo.dispose();

  for (const [ti, tx, tz] of [[1, 0.31, 0.02], [2, -0.32, 0.06], [3, 0.04, -0.33]]) {
    const tuft = makeGroundFoliageClump(`plinth_moss_tuft_${ti}`, matMoss, {
      blades: 5, width: 0.028 * S, height: 0.065 * S, tiltDeg: 26, shadow: false
    });
    tuft.position.set(tx * S, L.plinthTopY - 0.006 * S, tz * S);
    tuft.rotation.y = ti * 1.4;
    animGroup.add(tuft);
  }

  // Back-right crooked gravestone for back_34 & top_down storytelling
  const graveGroup = makeGroup('gravestone_group');
  graveGroup.position.set(-0.23 * S, L.plinthTopY - 0.014 * S, -0.22 * S);
  graveGroup.rotation.set(0.05, 0.42, -0.09);
  animGroup.add(graveGroup);

  const graveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.085 * S, 0], [0.085 * S, 0], [0.078 * S, 0.21 * S],
    [0.045 * S, 0.275 * S], [0, 0.295 * S], [-0.045 * S, 0.275 * S], [-0.078 * S, 0.21 * S]
  ], 0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const graveMesh = markNamedPart(makeMesh('grave_stone_back', graveGeo, matStone));
  graveGroup.add(graveMesh);
  graveGeo.dispose();

  const matGraveDecal = makeCanvasDecal('mat_grave_rip_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#383E4A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B303A';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('R.I.P.', w * 0.5, h * 0.54, w - 28);
  }, { width: 128, height: 128, roughness: 0.85, metalness: 0.02 });
  mountSurfaceDecal('grave_rip_decal', graveMesh, matGraveDecal, [0.11 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: graveGroup
  });

  // 2. Sculpted Ectoplasm Pedestal Plume (bridges plinth bowl to ghost interior — zero floating)
  const ectoY0 = L.plinthTopY + 0.012 * S;
  const ectoY1 = L.ghostHemY + 0.14 * S;
  const ectoPts = [];
  const ectoRadii = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const ang = t * Math.PI * 2.1;
    const radOrbit = (0.052 * (1 - t * 0.55) + 0.012) * S;
    ectoPts.push([Math.cos(ang) * radOrbit, ectoY0 + (ectoY1 - ectoY0) * t, Math.sin(ang) * radOrbit]);
    ectoRadii.push((0.068 - 0.022 * Math.sin(t * Math.PI) + 0.014 * t) * S);
  }
  const ectoCoreGeo = makeTaperedTube(ectoPts, ectoRadii, 18, 10, { capEnds: true });
  const ectoCore = markNamedPart(makeMesh('ecto_swirl_core', ectoCoreGeo, matEcto, false));
  animGroup.add(ectoCore);
  ectoCoreGeo.dispose();

  const ribbonPts = [];
  const ribbonRadii = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const ang = t * Math.PI * 2.6 + Math.PI;
    const radOrbit = (0.088 * (1 - t * 0.35)) * S;
    ribbonPts.push([Math.cos(ang) * radOrbit, ectoY0 + (ectoY1 - ectoY0) * (0.05 + 0.88 * t), Math.sin(ang) * radOrbit]);
    ribbonRadii.push((0.024 * Math.sin(Math.max(0.08, t) * Math.PI) + 0.008) * S);
  }
  const ectoRibGeo = makeTaperedTube(ribbonPts, ribbonRadii, 16, 8, { profile: 'ribbon', aspect: 1.8, capEnds: true });
  const ectoRib = makeMesh('ecto_swirl_ribbon', ectoRibGeo, matEcto, false);
  animGroup.add(ectoRib);
  ectoRibGeo.dispose();

  // 3. Hero Vinyl-Chibi Ghost Pivot & Sculpted Sheet Body
  const ghostBodyPivot = markNamedPart(mountPivotAtLocal('ghost_body_pivot', animGroup, [0, L.ghostPivotY, 0], {
    role: 'ghost_hover',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-12, 12], y: [-25, 25], z: [-12, 12] },
    idleMotion: { bobAmpMeters: 0.032 * S, bobHz: 0.65, swayAmpDeg: 5, swayHz: 0.45 }
  }));

  const gBotY = -L.ghostH * 0.45;
  const gTopY = L.ghostH * 0.55;
  const sheetGeo = makeLatheProfile([
    [0, gBotY + 0.075 * S],
    [L.rGhostHem * 0.72, gBotY + 0.045 * S],
    [L.rGhostHem, gBotY + 0.015 * S],
    [L.rGhostHem * 0.96, gBotY + L.ghostH * 0.16],
    [L.rGhostWaist * 1.05, gBotY + L.ghostH * 0.34],
    [L.rGhostWaist, gBotY + L.ghostH * 0.52],
    [L.rGhostHead * 1.04, gBotY + L.ghostH * 0.70],
    [L.rGhostHead * 0.96, gBotY + L.ghostH * 0.83],
    [L.rGhostHead * 0.70, gBotY + L.ghostH * 0.93],
    [L.rGhostHead * 0.34, gBotY + L.ghostH * 0.985],
    [0, gTopY]
  ], 22);
  const sheetMesh = markNamedPart(makeMesh('ghost_sheet_body', sheetGeo, matSheet));
  ghostBodyPivot.add(sheetMesh);
  sheetGeo.dispose();

  // Sculpted billowing hem ruffle lobes (6 around perimeter for rich 360-degree silhouette)
  const foldGeo = makeSmoothBlob(0.088 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: 0.92, scaleY: 1.38, scaleZ: 0.88, seed: 13
  });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.26;
    const fold = makeMesh(`ghost_hem_fold_${i + 1}`, foldGeo, matSheet);
    const waveY = (i % 2 === 0 ? -0.016 : 0.012) * S;
    fold.position.set(Math.cos(a) * L.rGhostHem * 0.82, gBotY + 0.065 * S + waveY, Math.sin(a) * L.rGhostHem * 0.82);
    fold.rotation.set(Math.sin(a) * 0.18, -a, -Math.cos(a) * 0.18);
    ghostBodyPivot.add(fold);
  }
  foldGeo.dispose();

  // Back sheet pleat tail for back_34 interest
  const backPleatGeo = makeTaperedTube([
    [0, L.ghostH * 0.12, -L.rGhostWaist * 0.85],
    [0.02 * S, -L.ghostH * 0.12, -L.rGhostHem * 0.92],
    [0.04 * S, gBotY + 0.04 * S, -L.rGhostHem * 1.06]
  ], [0.048 * S, 0.062 * S, 0.042 * S], 10, 8, { capEnds: true });
  const backPleat = makeMesh('ghost_back_pleat', backPleatGeo, matSheet);
  ghostBodyPivot.add(backPleat);
  backPleatGeo.dispose();

  // Expressive Vinyl-Chibi Face (+Z)
  const eyeGeo = new THREE.SphereGeometry(0.036 * S, 12, 10);
  const eyeHiGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const blushGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  const faceZ = L.rGhostHead * 0.93;
  const eyeY = L.ghostH * 0.19;

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const eye = markNamedPart(makeMesh(`ghost_eye_${sideTag}`, eyeGeo, matEyeDark, false));
    eye.scale.set(0.82, 1.18, 0.56);
    eye.position.set(sx * 0.068 * S, eyeY, faceZ);
    eye.rotation.y = sx * 0.24;
    ghostBodyPivot.add(eye);

    const hi = makeMesh(`ghost_eye_hi_${sideTag}`, eyeHiGeo, matEyeHi, false);
    hi.position.set(sx * 0.058 * S, eyeY + 0.016 * S, faceZ + 0.018 * S);
    ghostBodyPivot.add(hi);

    const blush = makeMesh(`ghost_blush_${sideTag}`, blushGeo, matBlush, false);
    blush.scale.set(1.25, 0.65, 0.42);
    blush.position.set(sx * 0.112 * S, eyeY - 0.062 * S, faceZ - 0.018 * S);
    blush.rotation.y = sx * 0.44;
    ghostBodyPivot.add(blush);
  }
  eyeGeo.dispose(); eyeHiGeo.dispose(); blushGeo.dispose();

  const mouthGeo = new THREE.SphereGeometry(0.028 * S, 12, 10);
  const mouth = markNamedPart(makeMesh('ghost_mouth', mouthGeo, matEyeDark, false));
  mouth.scale.set(0.84, 1.18, 0.52);
  mouth.position.set(0, eyeY - 0.078 * S, faceZ + 0.014 * S);
  ghostBodyPivot.add(mouth);
  mouthGeo.dispose();

  // Stubby Chibi Ghost Arms (Left waves playfully; Right extends to hold the hanging lantern)
  const armLGeo = makeTaperedTube([
    [L.rGhostWaist * 0.68, L.ghostH * 0.02, 0.01 * S],
    [L.rGhostWaist + 0.06 * S, L.ghostH * 0.09, 0.08 * S],
    [L.rGhostWaist + 0.11 * S, L.ghostH * 0.18, 0.14 * S]
  ], [0.054 * S, 0.044 * S, 0.032 * S], 10, 8, { capEnds: true });
  const armL = markNamedPart(makeMesh('ghost_arm_l', armLGeo, matSheet));
  ghostBodyPivot.add(armL);
  armLGeo.dispose();

  const armRGeo = makeTaperedTube([
    [-L.rGhostWaist * 0.68, L.ghostH * 0.02, 0.01 * S],
    [-L.rGhostWaist - 0.07 * S, L.ghostH * 0.04, 0.09 * S],
    [L.lanternX, L.lanternY, L.lanternZ]
  ], [0.054 * S, 0.044 * S, 0.034 * S], 10, 8, { capEnds: true });
  const armR = markNamedPart(makeMesh('ghost_arm_r', armRGeo, matSheet));
  ghostBodyPivot.add(armR);
  armRGeo.dispose();

  // 4. Hanging Mini Lantern (physically bridged to right ghost arm via chain)
  const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', ghostBodyPivot, [L.lanternX, L.lanternY, L.lanternZ], {
    role: 'lantern_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-20, 20], z: [-20, 20] },
    idleMotion: { swayAmpDeg: 7, swayHz: 0.85 }
  }));

  const hookRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 12);
  const hookRing = makeMesh('lantern_hook_ring', hookRingGeo, matBrass);
  hookRing.position.set(0, -0.008 * S, 0);
  lanternPivot.add(hookRing);
  hookRingGeo.dispose();

  makeStrutBetween('lantern_chain', [0, -0.012 * S, 0], [0, -0.088 * S, 0], 0.007 * S, matIron, {
    embed: 0.012 * S, radialSeg: 8, parent: lanternPivot
  });

  const lCapY = -0.095 * S;
  const lBodyH = 0.115 * S;
  const lCapGeo = makeLatheProfile([
    [0, 0.042 * S], [L.rLantern * 0.35, 0.032 * S], [L.rLantern * 0.82, 0.012 * S],
    [L.rLantern * 1.15, 0], [0, -0.006 * S]
  ], 8);
  const lCap = markNamedPart(makeMesh('lantern_cap', lCapGeo, matIron));
  lCap.position.set(0, lCapY, 0);
  lanternPivot.add(lCap);
  lCapGeo.dispose();

  const lBaseGeo = makeLatheProfile([
    [0, 0.008 * S], [L.rLantern * 1.04, 0.008 * S], [L.rLantern * 0.90, -0.016 * S],
    [L.rLantern * 0.45, -0.026 * S], [0, -0.028 * S]
  ], 8);
  const lBase = markNamedPart(makeMesh('lantern_base', lBaseGeo, matIron));
  lBase.position.set(0, lCapY - lBodyH, 0);
  lanternPivot.add(lBase);
  lBaseGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const bx = Math.cos(a) * L.rLantern * 0.88;
    const bz = Math.sin(a) * L.rLantern * 0.88;
    makeStrutBetween(`lantern_bar_${i + 1}`, [bx, lCapY + 0.004 * S, bz], [bx, lCapY - lBodyH - 0.004 * S, bz], 0.0065 * S, matBrass, {
      embed: 0.008 * S, radialSeg: 6, parent: lanternPivot
    });
  }

  const lGlassGeo = makeRoundedBox(L.rLantern * 1.38, lBodyH * 0.92, L.rLantern * 1.38, 0.014 * S, 1, 2.5);
  const lGlass = makeMesh('lantern_glass', lGlassGeo, matGlass, false);
  lGlass.position.set(0, lCapY - lBodyH * 0.5, 0);
  lanternPivot.add(lGlass);
  lGlassGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lanternPivot, [0, -L.lanternDropY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const flameGeo = makeLatheProfile([
    [0, -0.024 * S], [0.022 * S, -0.014 * S], [0.026 * S, 0.004 * S],
    [0.016 * S, 0.028 * S], [0, 0.048 * S]
  ], 10);
  const flameMesh = markNamedPart(makeMesh('lantern_flame', flameGeo, matGlow, false));
  corePivot.add(flameMesh);
  flameGeo.dispose();

  // 5. Optional Tilted Witch Hat (Structure Knob 1: adds/removes meshes + Hero Asymmetry)
  if (hasWitchHat) {
    const hatGroup = makeGroup('witch_hat_group');
    hatGroup.position.set(0.008 * S, gTopY - 0.055 * S, -0.012 * S);
    hatGroup.rotation.set(-0.10, 0.12, 0.17);
    ghostBodyPivot.add(hatGroup);

    const brimGeo = makeLatheProfile([
      [0, 0.014 * S], [0.16 * S, 0.018 * S], [0.26 * S, 0.006 * S],
      [0.315 * S, 0.024 * S], [0.305 * S, 0.004 * S], [0.22 * S, -0.012 * S], [0, -0.010 * S]
    ], 22);
    const brimMesh = markNamedPart(makeMesh('witch_hat_brim', brimGeo, matHat));
    hatGroup.add(brimMesh);
    brimGeo.dispose();

    const coneGeo = makeTaperedTube([
      [0, 0.002 * S, 0],
      [0.012 * S, 0.12 * S, -0.010 * S],
      [0.042 * S, 0.23 * S, -0.036 * S],
      [0.088 * S, 0.31 * S, -0.078 * S]
    ], [0.158 * S, 0.115 * S, 0.062 * S, 0.014 * S], 14, 14, { capEnds: true });
    const coneMesh = markNamedPart(makeMesh('witch_hat_cone', coneGeo, matHat));
    hatGroup.add(coneMesh);
    coneGeo.dispose();

    const bandGeo = makeLatheProfile([
      [0, 0.008 * S], [0.166 * S, 0.012 * S], [0.154 * S, 0.062 * S], [0, 0.058 * S]
    ], 18);
    const bandMesh = makeMesh('witch_hat_band', bandGeo, matHatBand);
    hatGroup.add(bandMesh);
    bandGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.022 * S, 0.008 * S, 1, 2.8));
    const buckleMesh = makeMesh('witch_hat_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(0, 0.036 * S, 0.158 * S);
    hatGroup.add(buckleMesh);
    buckleGeo.dispose();
  }

  // 6. Optional Companion Carved Jack-o'-Lantern & Spooky Signpost (Structure Knob 2: adds/removes meshes)
  if (hasPumpkinCluster) {
    // 6A. Carved Jack-o'-Lantern on plinth front-left (sum-of-radii clear of rune bowl & lantern)
    const pumpGroup = makeGroup('pumpkin_group');
    pumpGroup.position.set(0.24 * S, L.plinthTopY - 0.008 * S, 0.21 * S);
    pumpGroup.rotation.y = -0.35;
    animGroup.add(pumpGroup);

    const pumpGeo = makeLatheProfile([
      [0, 0], [L.rPumpkin * 0.68, 0.004 * S], [L.rPumpkin * 0.96, 0.055 * S],
      [L.rPumpkin, 0.105 * S], [L.rPumpkin * 0.82, 0.158 * S],
      [L.rPumpkin * 0.36, 0.174 * S], [0, 0.158 * S]
    ], 16);
    const pumpBody = markNamedPart(makeMesh('pumpkin_body', pumpGeo, matPumpkin));
    pumpGroup.add(pumpBody);
    pumpGeo.dispose();

    const ribGeo = makeSmoothBlob(L.rPumpkin * 0.44, {
      wSeg: 8, hSeg: 6, amp: 0.03, freq: 2.0, scaleX: 0.72, scaleY: 1.55, scaleZ: 0.72, seed: 3
    });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const rib = makeMesh(`pumpkin_rib_${i + 1}`, ribGeo, matPumpkin);
      rib.position.set(Math.cos(a) * L.rPumpkin * 0.66, 0.088 * S, Math.sin(a) * L.rPumpkin * 0.66);
      pumpGroup.add(rib);
    }
    ribGeo.dispose();

    const stemGeo = makeTaperedTube([
      [0, 0.152 * S, 0],
      [0.012 * S, 0.198 * S, -0.008 * S],
      [0.034 * S, 0.228 * S, -0.022 * S]
    ], [0.024 * S, 0.016 * S, 0.009 * S], 8, 7, { capEnds: true });
    const stemMesh = makeMesh('pumpkin_stem', stemGeo, matStem);
    pumpGroup.add(stemMesh);
    stemGeo.dispose();

    const pEyeGeo = makeBeveledExtrude([
      [-0.020 * S, -0.012 * S], [0.020 * S, -0.012 * S], [0, 0.022 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const pe = makeMesh(`pumpkin_eye_${sideTag}`, pEyeGeo, matGlow, false);
      pe.position.set(sx * 0.038 * S, 0.108 * S, L.rPumpkin * 0.94);
      pe.rotation.y = sx * 0.28;
      pumpGroup.add(pe);
    }
    pEyeGeo.dispose();

    const pGrinGeo = makeBeveledExtrude([
      [-0.056 * S, 0.008 * S], [-0.028 * S, -0.018 * S], [0, -0.006 * S],
      [0.028 * S, -0.018 * S], [0.056 * S, 0.008 * S], [0.026 * S, -0.002 * S],
      [0, 0.006 * S], [-0.026 * S, -0.002 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    const pGrin = makeMesh('pumpkin_grin', pGrinGeo, matGlow, false);
    pGrin.position.set(0, 0.058 * S, L.rPumpkin * 0.96);
    pumpGroup.add(pGrin);
    pGrinGeo.dispose();

    // 6B. Rustic Wooden "BOO!" Signpost on plinth back-left (clear of ghost hem)
    const signGroup = makeGroup('spooky_sign_group');
    signGroup.position.set(0.31 * S, L.plinthTopY - 0.014 * S, -0.17 * S);
    signGroup.rotation.y = 0.28;
    animGroup.add(signGroup);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.44 * S, 0.044 * S, 0.009 * S, 1, L.smoothVal));
    const postMesh = markNamedPart(makeMesh('sign_post', postGeo, matWood));
    postMesh.position.set(0, 0.22 * S, 0);
    signGroup.add(postMesh);
    postGeo.dispose();

    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, L.smoothVal));
    const armMesh = makeMesh('sign_cross_arm', armGeo, matWood);
    armMesh.position.set(0.095 * S, 0.40 * S, 0);
    signGroup.add(armMesh);
    armGeo.dispose();

    for (const [ci, cx] of [[1, 0.065 * S], [2, 0.175 * S]]) {
      makeStrutBetween(`sign_chain_${ci}`, [cx, 0.392 * S, 0], [cx, 0.328 * S, 0], 0.0055 * S, matIron, {
        embed: 0.010 * S, radialSeg: 6, parent: signGroup
      });
    }

    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.105 * S, 0.022 * S, 0.006 * S, 1, L.smoothVal));
    const boardMesh = markNamedPart(makeMesh('sign_board', boardGeo, matWood));
    boardMesh.position.set(0.12 * S, 0.278 * S, 0);
    signGroup.add(boardMesh);
    boardGeo.dispose();

    const matBooDecal = makeCanvasDecal('mat_sign_boo_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2514';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFBC52';
      ctx2d.font = 'bold 54px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BOO!', w * 0.5, h * 0.54, w - 36);
    }, {
      width: 256, height: 128, roughness: 0.52, metalness: 0.08,
      emissive: '#FF9E2C', emissiveIntensity: nightMode ? 0.55 : 0.06,
      dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.06,
      nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.55
    });
    mountSurfaceDecal('sign_boo_decal', boardMesh, matBooDecal, [0.175 * S, 0.084 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: signGroup
    });
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', ghostBodyPivot, [0, gTopY + (hasWitchHat ? 0.28 * S : 0.01 * S), 0], [0, 0, 0], {
    accepts: ['hat', 'vfx_status']
  });
  addSocket('lantern_fx', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, 0.28 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_ghost_prop_body',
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