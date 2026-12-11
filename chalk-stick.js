// Asset: chalk_stick | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Classroom Chalk Stick Showcase — Vinyl Chibi Diorama with Optional Brass Clutch Holder & Spare Nubs
export const meta = {
  id: 'chalk_stick',
  name: 'Classroom Chalk Stick',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'educational_prop', 'customizable_colorway'],
  sceneTags: ['chalk', 'classroom', 'school', 'science', 'education', 'stationery', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above chalk stick tip for floating label, formula badge, or status icon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_white',
      options: ['classic_white', 'pastel_coral', 'sky_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stickLength: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.20,
      step: 0.06
    },
    hasBrassHolder: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSpareNubs: {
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
      label: 'Classic Classroom Chalk',
      values: { colorway: 'classic_white', accentColor: '', stickLength: 0.96, hasBrassHolder: true, hasSpareNubs: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Paper Chalk',
      values: { colorway: 'sky_mint', accentColor: '', stickLength: 0.72, hasBrassHolder: false, hasSpareNubs: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Studio Chalk Set',
      values: { colorway: 'pastel_coral', accentColor: '', stickLength: 1.20, hasBrassHolder: true, hasSpareNubs: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Formula Showcase',
      values: { colorway: 'classic_white', accentColor: '#00E5FF', stickLength: 0.96, hasBrassHolder: true, hasSpareNubs: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Unwrapped Studio Chalk',
      values: { colorway: 'pastel_coral', accentColor: '#FF9E2C', stickLength: 1.08, hasBrassHolder: false, hasSpareNubs: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'chalkboard_felt_eraser',
    'wooden_classroom_ruler',
    'vintage_brass_compass',
    'science_lab_beaker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_white', 'pastel_coral', 'sky_mint'], 'classic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stickLength = clamp(options.stickLength, 0.72, 1.20, 0.96);
  const hasBrassHolder = options.hasBrassHolder !== undefined ? Boolean(options.hasBrassHolder) : true;
  const hasSpareNubs = options.hasSpareNubs !== undefined ? Boolean(options.hasSpareNubs) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, stickLength, hasBrassHolder, hasSpareNubs, nightMode, scale: scaleVal
  });

  const PALETTES = {
    classic_white: {
      chalk: '#F4F1E8', chalkTip: '#FFFDF7', paper: '#C93B4B', wood: '#9C6B3F',
      slate: '#2E3B36', brass: '#D4A24C', iron: '#3A414A', felt: '#4A4E57',
      spareA: '#F5C469', spareB: '#89C4E1', glow: '#FF9E2C'
    },
    pastel_coral: {
      chalk: '#F4A698', chalkTip: '#FCD2C7', paper: '#2F6FD6', wood: '#8B5A32',
      slate: '#2A343B', brass: '#D9A74A', iron: '#383F48', felt: '#464C54',
      spareA: '#F4F1E8', spareB: '#9ED9B6', glow: '#FF3B6B'
    },
    sky_mint: {
      chalk: '#9FD9C5', chalkTip: '#CEF0E4', paper: '#D4A24C', wood: '#94663C',
      slate: '#263438', brass: '#C8A252', iron: '#36404A', felt: '#444B54',
      spareA: '#F4A698', spareB: '#F4F1E8', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const footH = 0.028 * S;
  const plinthW = 0.86 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.64 * S;
  const slateW = plinthW - 0.072 * S;
  const slateH = 0.032 * S;
  const slateD = plinthD - 0.072 * S;
  const slateTopY = footH + plinthH + slateH - 0.008 * S;
  const stickLen = stickLength * S;
  const rChalk = 0.088 * S;
  const rCradle = 0.155 * S;
  const tiltX = 0.08;
  const tiltZ = -0.18;
  const stickOriginY = slateTopY + 0.036 * S;
  const stickOriginZ = -0.02 * S;
  const tipX = -Math.sin(tiltZ) * stickLen;
  const tipY = stickOriginY + Math.cos(tiltZ) * Math.cos(tiltX) * stickLen;
  const tipZ = stickOriginZ + Math.sin(tiltX) * stickLen;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD,
    slateW, slateH, slateD, slateTopY,
    stickLen, rChalk, rCradle, tiltX, tiltZ,
    stickOriginY, stickOriginZ, tipX, tipY, tipZ
  });

  const matChalk = makeMat('mat_chalk_body', 'primary_surface', {
    color: pal.chalk, roughness: 0.90, metalness: 0.0, microKind: 'stone'
  });
  const matChalkTip = makeMat('mat_chalk_tip', 'primary_surface', {
    color: pal.chalkTip, roughness: 0.92, metalness: 0.0
  });
  const matPaper = makeMat('mat_chalk_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_chalk_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matSlate = makeMat('mat_chalk_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.86, metalness: 0.02, microKind: 'stone'
  });
  const matBrass = makeMat('mat_chalk_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrassKnurled = makeMat('mat_chalk_holder', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'knurled_grip'
  });
  const matIron = makeMat('mat_chalk_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matFelt = makeMat('mat_eraser_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSpareA = makeMat('mat_chalk_spare_a', 'primary_surface', {
    color: pal.spareA, roughness: 0.90, metalness: 0.0, microKind: 'stone'
  });
  const matSpareB = makeMat('mat_chalk_spare_b', 'primary_surface', {
    color: pal.spareB, roughness: 0.90, metalness: 0.0, microKind: 'stone'
  });
  const matGlow = makeMat('mat_chalk_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chalk_body) matByName.mat_chalk_body.color.set(p.chalk);
    if (matByName.mat_chalk_tip) matByName.mat_chalk_tip.color.set(p.chalkTip);
    if (matByName.mat_chalk_paper) matByName.mat_chalk_paper.color.set(p.paper);
    if (matByName.mat_chalk_wood) matByName.mat_chalk_wood.color.set(p.wood);
    if (matByName.mat_chalk_slate) matByName.mat_chalk_slate.color.set(p.slate);
    if (matByName.mat_chalk_brass) matByName.mat_chalk_brass.color.set(p.brass);
    if (matByName.mat_chalk_holder) matByName.mat_chalk_holder.color.set(p.brass);
    if (matByName.mat_chalk_iron) matByName.mat_chalk_iron.color.set(p.iron);
    if (matByName.mat_chalk_spare_a) matByName.mat_chalk_spare_a.color.set(p.spareA);
    if (matByName.mat_chalk_spare_b) matByName.mat_chalk_spare_b.color.set(p.spareB);
    if (matByName.mat_chalk_glow) {
      matByName.mat_chalk_glow.color.set(gHex);
      setDayEmissive(matByName.mat_chalk_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_chalk_glow, gHex, 1.45);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, roleProfile.smoothness);
  const plinthMesh = markNamedPart(makeMesh('chalk_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const slateGeo = makeRoundedBox(L.slateW, L.slateH, L.slateD, 0.014 * S, 2, 2.4);
  const slateMesh = markNamedPart(makeMesh('chalk_slate_board', slateGeo, matSlate));
  slateMesh.position.set(0, L.footH + L.plinthH + L.slateH * 0.5 - 0.008 * S, 0);
  animGroup.add(slateMesh);
  slateGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.11 * S, 0.010 * S, 2, 2.4));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.056 * S, 0.008 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`chalk_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.40), (L.footH + 0.008 * S) * 0.5, sz * (L.plinthD * 0.38));
      animGroup.add(foot);

      const cap = makeMesh(`chalk_corner_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.plinthW * 0.455), L.footH + L.plinthH + 0.006 * S, sz * (L.plinthD * 0.445));
      animGroup.add(cap);
    }
  }
  footGeo.dispose();
  cornerCapGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.092 * S, 0.036 * S, 0.010 * S, 2, 2.5));
  const plaqueBezel = markNamedPart(makeMesh('chalk_plaque_bezel', plaqueBezelGeo, matBrass));
  mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_chalk_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4F1E8';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHALK · CaCO3', w * 0.5, h * 0.42, w - 64);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '600 24px monospace';
    ctx2d.fillText('DUSTLESS STUDIO GRADE', w * 0.5, h * 0.76, w - 64);
  }, {
    width: 512, height: 160, roughness: 0.36, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('chalk_plaque_face', plaqueBezel, matPlaqueDecal, [0.29 * S, 0.066 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.076 * S, 0.026 * S, 0.008 * S, 2, 2.5));
  const rearPlate = makeMesh('chalk_rear_plate', rearPlateGeo, matIron);
  mountOnBounds(rearPlate, plinthMesh, '-z', 0.008 * S, [0, 0, 0], animGroup);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_chalk_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A30';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EA8B4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EDU-LAB · NO.01', w * 0.5, h * 0.52, w - 56);
  }, { width: 384, height: 128, roughness: 0.42, metalness: 0.25 });
  mountSurfaceDecal('chalk_rear_spec_decal', rearPlate, matRearDecal, [0.26 * S, 0.052 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const bolt = makeMesh(`chalk_rear_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
    bolt.position.set(sx * 0.135 * S, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.018 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCradle, 0],
    [L.rCradle, 0.022 * S],
    [L.rCradle * 0.86, 0.048 * S],
    [L.rCradle * 0.78, 0.095 * S],
    [L.rCradle * 0.84, 0.118 * S],
    [L.rCradle * 0.72, 0.128 * S],
    [0, 0.128 * S]
  ], 20, null, 28));
  const cradleMesh = markNamedPart(makeMesh('chalk_cradle_saddle', cradleGeo, matIron));
  cradleMesh.position.set(0, L.slateTopY - 0.008 * S, L.stickOriginZ);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const cradleRingGeo = new THREE.TorusGeometry(L.rCradle * 0.84, 0.014 * S, 8, 22);
  const cradleRing = makeMesh('chalk_cradle_ring', cradleRingGeo, matBrass);
  cradleRing.rotation.x = Math.PI * 0.5;
  cradleRing.position.set(0, L.slateTopY + 0.104 * S, L.stickOriginZ);
  animGroup.add(cradleRing);
  cradleRingGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rCradle * 0.90, 0.009 * S, 8, 22);
  const ledRing = makeMesh('chalk_cradle_led_ring', ledRingGeo, matGlow, false);
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, L.slateTopY + 0.032 * S, L.stickOriginZ);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const dustPileGeo = makeSmoothBlob(L.rCradle * 1.18, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.4, scaleX: 1.05, scaleY: 0.14, scaleZ: 0.95, seed: 11
  });
  const dustPile = makeMesh('chalk_dust_pile', dustPileGeo, matChalkTip);
  dustPile.position.set(0.02 * S, L.slateTopY + 0.004 * S, L.stickOriginZ + 0.02 * S);
  animGroup.add(dustPile);
  dustPileGeo.dispose();

  const crumbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  for (const [ci, cx, cz, cs] of [[1, 0.14, 0.15, 1.0], [2, -0.15, 0.14, 0.85], [3, 0.06, 0.19, 0.72]]) {
    const crumb = makeMesh(`chalk_dust_crumb_${ci}`, crumbGeo, matChalkTip);
    crumb.position.set(cx * S, L.slateTopY + 0.007 * S * cs, cz * S);
    crumb.rotation.set(0.4 * ci, 0.9 * ci, 0.3 * ci);
    crumb.scale.setScalar(cs);
    animGroup.add(crumb);
  }
  crumbGeo.dispose();

  const stickGroup = makeGroup('chalk_stick_assembly');
  stickGroup.position.set(0, L.stickOriginY, L.stickOriginZ);
  stickGroup.rotation.set(L.tiltX, 0, L.tiltZ);
  animGroup.add(stickGroup);

  const chalkBodyGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rChalk, -0.024 * S],
    [L.rChalk * 0.99, L.stickLen * 0.35],
    [L.rChalk * 0.96, L.stickLen * 0.76],
    [L.rChalk * 0.90, L.stickLen * 0.91],
    [L.rChalk * 0.70, L.stickLen * 0.965],
    [0, L.stickLen * 0.965]
  ], 20, null, 24);
  const chalkBody = markNamedPart(makeMesh('chalk_stick_body', chalkBodyGeo, matChalk));
  stickGroup.add(chalkBody);
  chalkBodyGeo.dispose();

  const chalkTipGeo = makeLatheProfile([
    [0, L.stickLen * 0.935],
    [L.rChalk * 0.80, L.stickLen * 0.935],
    [L.rChalk * 0.74, L.stickLen * 0.962],
    [L.rChalk * 0.48, L.stickLen * 0.992],
    [L.rChalk * 0.22, L.stickLen],
    [0, L.stickLen]
  ], 18, null, 20);
  const chalkTip = markNamedPart(makeMesh('chalk_tip_wear_cap', chalkTipGeo, matChalkTip));
  stickGroup.add(chalkTip);
  chalkTipGeo.dispose();

  const sleeveBotY = L.stickLen * 0.14;
  const sleeveTopY = L.stickLen * 0.56;
  const rSleeve = L.rChalk + 0.008 * S;
  const sleeveGeo = makeLatheProfile([
    [0, sleeveBotY],
    [rSleeve, sleeveBotY],
    [rSleeve * 1.01, (sleeveBotY + sleeveTopY) * 0.5],
    [rSleeve * 0.99, sleeveTopY],
    [0, sleeveTopY]
  ], 20, null, 26);
  const sleeveMesh = markNamedPart(makeMesh('chalk_paper_sleeve', sleeveGeo, matPaper));
  stickGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const sleeveBandGeo = new THREE.TorusGeometry(rSleeve + 0.004 * S, 0.008 * S, 8, 22);
  for (const [tag, by] of [['bot', sleeveBotY + 0.022 * S], ['top', sleeveTopY - 0.022 * S]]) {
    const band = makeMesh(`chalk_sleeve_band_${tag}`, sleeveBandGeo, matBrass);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, by, 0);
    stickGroup.add(band);
  }
  sleeveBandGeo.dispose();

  if (hasBrassHolder) {
    const holderBotY = L.stickLen * 0.06;
    const holderTopY = L.stickLen * 0.48;
    const rHolder = L.rChalk + 0.024 * S;
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, holderBotY],
      [rHolder * 0.96, holderBotY],
      [rHolder * 1.04, holderBotY + 0.028 * S],
      [rHolder, holderBotY + 0.055 * S],
      [rHolder, holderTopY - 0.045 * S],
      [rHolder * 1.08, holderTopY - 0.020 * S],
      [rHolder * 0.98, holderTopY],
      [0, holderTopY]
    ], 20, null, 26));
    const barrelMesh = markNamedPart(makeMesh('holder_barrel', barrelGeo, matBrassKnurled));
    stickGroup.add(barrelMesh);
    barrelGeo.dispose();

    const colletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, holderTopY - 0.010 * S],
      [rHolder * 1.12, holderTopY - 0.010 * S],
      [rHolder * 1.12, holderTopY + 0.026 * S],
      [rHolder * 0.96, holderTopY + 0.048 * S],
      [0, holderTopY + 0.048 * S]
    ], 16, null, 26));
    const colletMesh = markNamedPart(makeMesh('holder_collet_nut', colletGeo, matBrass));
    stickGroup.add(colletMesh);
    colletGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, 0.024 * S, 0.006 * S, 2, 2.4, 0.78));
    for (let ji = 0; ji < 4; ji++) {
      const ang = (ji * Math.PI) * 0.5 + Math.PI * 0.25;
      const jaw = makeMesh(`holder_jaw_${ji + 1}`, jawGeo, matBrass);
      jaw.position.set(Math.cos(ang) * (L.rChalk + 0.010 * S), holderTopY + 0.068 * S, Math.sin(ang) * (L.rChalk + 0.010 * S));
      jaw.rotation.y = -ang;
      stickGroup.add(jaw);
    }
    jawGeo.dispose();

    const clipPts = [
      [rHolder * 0.85, holderTopY - 0.02 * S, 0],
      [rHolder + 0.036 * S, holderTopY - 0.03 * S, 0],
      [rHolder + 0.038 * S, holderBotY + 0.14 * S, 0],
      [rHolder + 0.022 * S, holderBotY + 0.06 * S, 0]
    ];
    const clipGeo = makeTaperedTube(clipPts, [0.014 * S, 0.013 * S, 0.011 * S, 0.014 * S], 14, 8, {
      profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1]
    });
    const clipMesh = markNamedPart(makeMesh('holder_pocket_clip', clipGeo, matBrass));
    stickGroup.add(clipMesh);
    clipGeo.dispose();
  }

  if (hasSpareNubs) {
    const rNub = 0.034 * S;
    const nubAGeo = makeLatheProfile([
      [0, -0.11 * S],
      [rNub, -0.11 * S],
      [rNub * 0.96, 0.08 * S],
      [rNub * 0.72, 0.11 * S],
      [0, 0.11 * S]
    ], 14, null, 22);
    const nubA = markNamedPart(makeMesh('spare_chalk_nub_1', nubAGeo, matSpareA));
    nubA.position.set(-0.26 * S, L.slateTopY + rNub - 0.008 * S, 0.12 * S);
    nubA.rotation.set(0, 0.24, Math.PI * 0.5);
    animGroup.add(nubA);
    nubAGeo.dispose();

    const nubBGeo = makeLatheProfile([
      [0, -0.08 * S],
      [rNub * 0.94, -0.08 * S],
      [rNub * 0.90, 0.055 * S],
      [rNub * 0.65, 0.08 * S],
      [0, 0.08 * S]
    ], 14, null, 22);
    const nubB = makeMesh('spare_chalk_nub_2', nubBGeo, matSpareB);
    nubB.position.set(-0.25 * S, L.slateTopY + rNub * 0.94 - 0.008 * S, -0.14 * S);
    nubB.rotation.set(0, -0.46, Math.PI * 0.5);
    animGroup.add(nubB);
    nubBGeo.dispose();

    const eraserX = 0.275 * S;
    const eraserZ = 0.02 * S;
    const feltGeo = makeRoundedBox(0.138 * S, 0.032 * S, 0.246 * S, 0.008 * S, 2, 2.3);
    const feltMesh = markNamedPart(makeMesh('mini_eraser_felt', feltGeo, matFelt));
    feltMesh.position.set(eraserX, L.slateTopY + 0.012 * S, eraserZ);
    feltMesh.rotation.y = -0.12;
    animGroup.add(feltMesh);
    feltGeo.dispose();

    const eraserWoodGeo = makeRoundedBox(0.152 * S, 0.044 * S, 0.260 * S, 0.012 * S, 2, 2.4);
    const eraserWood = markNamedPart(makeMesh('mini_eraser_wood', eraserWoodGeo, matWood));
    eraserWood.position.set(eraserX, L.slateTopY + 0.044 * S, eraserZ);
    eraserWood.rotation.y = -0.12;
    animGroup.add(eraserWood);
    eraserWoodGeo.dispose();

    const dustStripGeo = makeRoundedBox(0.124 * S, 0.012 * S, 0.228 * S, 0.004 * S, 1, 2.2);
    const dustStrip = makeMesh('mini_eraser_dust_strip', dustStripGeo, matChalkTip);
    dustStrip.position.set(eraserX, L.slateTopY + 0.001 * S, eraserZ);
    dustStrip.rotation.y = -0.12;
    animGroup.add(dustStrip);
    dustStripGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [L.tipX * 0.55, L.stickOriginY + L.stickLen * 0.56, L.tipZ * 0.55], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const orbitGeo = new THREE.TorusGeometry(0.27 * S, 0.012 * S, 8, 28);
    const orbitMesh = makeMesh('chalk_orbit_ring', orbitGeo, matBrass, false);
    orbitMesh.rotation.set(0.52, 0, -0.28);
    orbitMesh.userData.allowFloat = true;
    ringPivot.add(orbitMesh);
    orbitGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.tipX + 0.015 * S, L.tipY + 0.115 * S, L.tipZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
  }));
  const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const sparkGem = makeMesh('chalk_spark_gem', sparkGeo, matGlow, false);
  sparkGem.userData.allowFloat = true;
  corePivot.add(sparkGem);
  sparkGeo.dispose();

  addSocket('label_anchor', animGroup, [L.tipX, L.tipY + 0.24 * S, L.tipZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_chalk_showcase',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}