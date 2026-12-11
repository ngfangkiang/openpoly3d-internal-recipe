// Asset: toilet_paper_roll | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Stylized multi-ply toilet paper roll showcase with hollow kraft core, peeling perforated sheet, optional spindle stand & vanity plinth.

export const meta = {
  id: 'toilet_paper_roll',
  name: 'Stylized Toilet Paper Roll',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['bathroom', 'toilet_paper', 'tissue', 'product', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the roll crown for floating product pricing, ply-count badges, or status callouts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cloud_white',
      options: ['cloud_white', 'bamboo_cream', 'pastel_lavender']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.42,
      step: 0.02
    },
    hasPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHolderStand: {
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
      label: 'Plush 3-Ply Showcase',
      values: { colorway: 'cloud_white', accentColor: '', rollThickness: 0.34, hasPedestal: true, hasHolderStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Standalone Roll',
      values: { colorway: 'bamboo_cream', accentColor: '', rollThickness: 0.24, hasPedestal: false, hasHolderStand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Mega Roll & Vanity Stand',
      values: { colorway: 'pastel_lavender', accentColor: '', rollThickness: 0.42, hasPedestal: true, hasHolderStand: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Spa Nightlight Dispenser',
      values: { colorway: 'cloud_white', accentColor: '#FF9E2C', rollThickness: 0.36, hasPedestal: true, hasHolderStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pedestal Display Roll',
      values: { colorway: 'bamboo_cream', accentColor: '#3FB950', rollThickness: 0.38, hasPedestal: true, hasHolderStand: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_soap_dispenser',
    'bamboo_towel_caddy',
    'wall_mount_tp_holder',
    'spa_scented_candle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cloud_white', 'bamboo_cream', 'pastel_lavender'], 'cloud_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollThickness = clamp(options.rollThickness, 0.24, 0.42, 0.34);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const hasHolderStand = options.hasHolderStand !== undefined ? Boolean(options.hasHolderStand) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollThickness, hasPedestal, hasHolderStand, nightMode, scale: S
  });

  const PALETTES = {
    cloud_white: {
      paper: '#F7F8FA',
      emboss: '#E7EDF5',
      core: '#B58E62',
      coreSeam: '#8B6740',
      metal: '#C8D2DC',
      plinth: '#353C47',
      rubber: '#232830',
      glow: '#00E5FF',
      badgeTitle: 'CLOUD 3-PLY',
      badgeSub: 'ULTRA SOFT · 300 SHEETS'
    },
    bamboo_cream: {
      paper: '#F5EBD8',
      emboss: '#E6D6BC',
      core: '#9E774C',
      coreSeam: '#735331',
      metal: '#D4A24C',
      plinth: '#463A30',
      rubber: '#2B231D',
      glow: '#FF9E2C',
      badgeTitle: 'BAMBOO ECO',
      badgeSub: 'UNBLEACHED · 3-PLY'
    },
    pastel_lavender: {
      paper: '#EFEAF8',
      emboss: '#DCD2EE',
      core: '#A98A68',
      coreSeam: '#7F6346',
      metal: '#D8C2B4',
      plinth: '#3A3448',
      rubber: '#252030',
      glow: '#B388FF',
      badgeTitle: 'SPA SILK',
      badgeSub: 'LAVENDER · QUILTED'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cloud_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rRollOuter = rollThickness * S;
  const rCoreOuter = 0.105 * S;
  const rCoreInner = 0.091 * S;
  const rSpindle = 0.036 * S;
  const rollH = 0.56 * S;
  const rollHalfH = rollH * 0.5;
  const sheetHalfT = 0.0055 * S;

  const plinthFootH = hasPedestal ? 0.024 * S : 0;
  const plinthH = hasPedestal ? 0.145 * S : 0;
  const plinthW = Math.max(0.80 * S, rRollOuter * 2.55);
  const plinthD = Math.max(0.68 * S, rRollOuter * 2.25);
  const plinthTopY = plinthFootH + plinthH;
  const holderBaseH = hasHolderStand ? 0.036 * S : 0;
  const rollBaseY = plinthTopY + holderBaseH;
  const rollCenterY = rollBaseY + rollHalfH;
  const spindleTopY = rollBaseY + rollH + 0.13 * S;
  const labelAnchorY = (hasHolderStand ? spindleTopY + 0.09 * S : rollBaseY + rollH) + 0.12 * S;

  const L = strictLayout({
    S, rRollOuter, rCoreOuter, rCoreInner, rSpindle,
    rollH, rollHalfH, sheetHalfT,
    plinthFootH, plinthH, plinthW, plinthD, plinthTopY,
    holderBaseH, rollBaseY, rollCenterY, spindleTopY, labelAnchorY,
    hasPedestal, hasHolderStand
  });

  const matPaper = makeMat('mat_tp_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matEmboss = makeMat('mat_tp_emboss', 'primary_surface', {
    color: pal.emboss, roughness: 0.68, metalness: 0.02
  });
  const matCore = makeMat('mat_tp_core', 'wood_natural', {
    color: pal.core, roughness: 0.88, metalness: 0.02, microKind: 'cork'
  });
  const matCoreSeam = makeMat('mat_tp_core_seam', 'secondary_trim', {
    color: pal.coreSeam, roughness: 0.90, metalness: 0.0
  });
  const matMetal = makeMat('mat_holder_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matPlinth = makeMat('mat_plinth_body', 'stone_mineral', {
    color: pal.plinth, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.45, microKind: 'stone'
  });
  const matRubber = makeMat('mat_plinth_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_accent_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cloud_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tp_paper) matByName.mat_tp_paper.color.set(p.paper);
    if (matByName.mat_tp_emboss) matByName.mat_tp_emboss.color.set(p.emboss);
    if (matByName.mat_tp_core) matByName.mat_tp_core.color.set(p.core);
    if (matByName.mat_tp_core_seam) matByName.mat_tp_core_seam.color.set(p.coreSeam);
    if (matByName.mat_holder_metal) matByName.mat_holder_metal.color.set(p.metal);
    if (matByName.mat_plinth_body) matByName.mat_plinth_body.color.set(p.plinth);
    if (matByName.mat_plinth_rubber) matByName.mat_plinth_rubber.color.set(p.rubber);
    if (matByName.mat_accent_glow) {
      matByName.mat_accent_glow.color.set(gHex);
      setDayEmissive(matByName.mat_accent_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_accent_glow, gHex, 1.45);
    }
  });

  if (L.hasPedestal) {
    const plinth = markNamedPart(makeMesh(
      'showcase_plinth',
      makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
      matPlinth
    ));
    plinth.position.set(0, L.plinthFootH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, L.plinthFootH + 0.008 * S, 0.11 * S, 0.010 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.plinthW * 0.39), L.plinthFootH * 0.5 + 0.002 * S, sz * (L.plinthD * 0.37));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const trimRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.90, 0.018 * S, L.plinthD * 0.88, 0.016 * S, 2, 2.6));
    const trimRing = makeMesh('showcase_plinth_trim', trimRingGeo, matMetal);
    trimRing.position.set(0, L.plinthTopY - 0.003 * S, 0);
    animGroup.add(trimRing);
    trimRingGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
      'showcase_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.096 * S, 0.038 * S, 0.010 * S, 2, 2.6)),
      matMetal
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, -0.008 * S, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_tp_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#151922';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(pal.badgeTitle, w * 0.5, h * 0.47, w - 64);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText(pal.badgeSub, w * 0.5, h * 0.78, w - 64);
    }, {
      width: 512, height: 160, roughness: 0.24, metalness: 0.12,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.070 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const glowStrip = makeMesh('showcase_night_strip', makeRoundedBox(L.plinthW * 0.62, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.4), matGlow, false);
    glowStrip.position.set(0, L.plinthTopY - 0.022 * S, L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(glowStrip);

    const rearRecess = makeMesh(
      'showcase_rear_recess',
      makeRecessedPanel(L.plinthW * 0.54, L.plinthH * 0.56, 0.028 * S, 0.018 * S, 0.016 * S, 0.005 * S),
      matRubber
    );
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.plinthFootH + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(rearRecess);
  }

  if (L.hasHolderStand) {
    const rBaseDisc = L.rRollOuter + 0.055 * S;
    const baseDiscGeo = makeLatheProfile([
      [0, 0],
      [rBaseDisc, 0],
      [rBaseDisc, L.holderBaseH * 0.58],
      [rBaseDisc - 0.014 * S, L.holderBaseH],
      [L.rRollOuter + 0.012 * S, L.holderBaseH],
      [L.rRollOuter + 0.006 * S, L.holderBaseH - 0.008 * S],
      [0, L.holderBaseH - 0.008 * S]
    ], 32);
    const baseDisc = markNamedPart(makeMesh('holder_base_disc', baseDiscGeo, matMetal));
    baseDisc.position.set(0, L.plinthTopY - 0.004 * S, 0);
    animGroup.add(baseDisc);
    baseDiscGeo.dispose();

    const spindleH = L.spindleTopY - L.plinthTopY;
    const spindleGeo = makeLatheProfile([
      [0, 0],
      [L.rSpindle * 1.45, 0],
      [L.rSpindle * 1.35, 0.028 * S],
      [L.rSpindle, 0.048 * S],
      [L.rSpindle * 0.94, spindleH - 0.036 * S],
      [L.rSpindle * 1.18, spindleH - 0.022 * S],
      [L.rSpindle * 1.18, spindleH - 0.008 * S],
      [0, spindleH]
    ], 20);
    const spindleMesh = markNamedPart(makeMesh('holder_spindle_post', spindleGeo, matMetal));
    spindleMesh.position.set(0, L.plinthTopY + 0.012 * S, 0);
    animGroup.add(spindleMesh);
    spindleGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0],
      [L.rSpindle * 1.05, 0],
      [L.rSpindle * 1.72, 0.034 * S],
      [L.rSpindle * 1.65, 0.064 * S],
      [L.rSpindle * 0.95, 0.088 * S],
      [0, 0.096 * S]
    ], 22);
    const finialCap = markNamedPart(makeMesh('holder_finial_cap', finialGeo, matMetal));
    finialCap.position.set(0, L.spindleTopY - 0.006 * S, 0);
    animGroup.add(finialCap);
    finialGeo.dispose();

    const finialCollar = makeMesh('holder_finial_collar', new THREE.TorusGeometry(L.rSpindle * 1.28, 0.008 * S, 8, 20), matGlow, false);
    finialCollar.rotation.x = Math.PI / 2;
    finialCollar.position.set(0, L.spindleTopY - 0.012 * S, 0);
    animGroup.add(finialCollar);

    const armAng = -Math.PI * 0.78;
    const rArm = L.rRollOuter + 0.038 * S;
    const armX = Math.cos(armAng) * rArm;
    const armZ = Math.sin(armAng) * rArm;
    const armBaseX = Math.cos(armAng) * (rBaseDisc - 0.026 * S);
    const armBaseZ = Math.sin(armAng) * (rBaseDisc - 0.026 * S);

    const armCollar = makeMesh('holder_tear_arm_base', makeRoundedBox(0.052 * S, 0.034 * S, 0.052 * S, 0.012 * S, 2, 2.5), matMetal);
    armCollar.position.set(armBaseX, L.rollBaseY + 0.006 * S, armBaseZ);
    animGroup.add(armCollar);

    const armPts = [
      [armBaseX, L.rollBaseY + 0.006 * S, armBaseZ],
      [armX, L.rollBaseY + 0.06 * S, armZ],
      [armX, L.rollBaseY + L.rollH * 0.48, armZ],
      [armX * 0.96, L.rollBaseY + L.rollH * 0.88, armZ * 0.96],
      [armX * 0.90, L.rollBaseY + L.rollH * 0.98, armZ * 0.90]
    ];
    const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.014 * S, 0.013 * S, 0.012 * S, 0.012 * S], 16, 10);
    const armMesh = markNamedPart(makeMesh('holder_tear_arm_rod', armGeo, matMetal));
    animGroup.add(armMesh);
    armGeo.dispose();

    const armTip = makeMesh('holder_tear_arm_tip', new THREE.SphereGeometry(0.024 * S, 12, 10), matMetal);
    armTip.position.set(armX * 0.90, L.rollBaseY + L.rollH * 0.98, armZ * 0.90);
    animGroup.add(armTip);
  }

  const rollPivot = markNamedPart(mountPivotAtLocal('roll_pivot', animGroup, [0, L.rollCenterY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const paperBevel = 0.022 * S;
  const paperGeo = makeLatheProfile([
    [L.rCoreOuter - 0.003 * S, -L.rollHalfH],
    [L.rRollOuter - paperBevel, -L.rollHalfH],
    [L.rRollOuter - 0.005 * S, -L.rollHalfH + paperBevel * 0.45],
    [L.rRollOuter, -L.rollHalfH + paperBevel],
    [L.rRollOuter + 0.007 * S, 0],
    [L.rRollOuter, L.rollHalfH - paperBevel],
    [L.rRollOuter - 0.005 * S, L.rollHalfH - paperBevel * 0.45],
    [L.rRollOuter - paperBevel, L.rollHalfH],
    [L.rCoreOuter - 0.003 * S, L.rollHalfH],
    [L.rCoreOuter - 0.003 * S, -L.rollHalfH]
  ], 36);
  const paperBody = markNamedPart(makeMesh('tp_paper_body', paperGeo, matPaper));
  rollPivot.add(paperBody);
  paperGeo.dispose();

  const coreHalfH = L.rollHalfH + 0.004 * S;
  const coreGeo = makeLatheProfile([
    [L.rCoreInner, -coreHalfH],
    [L.rCoreOuter + 0.002 * S, -coreHalfH],
    [L.rCoreOuter + 0.002 * S, coreHalfH],
    [L.rCoreInner, coreHalfH],
    [L.rCoreInner, -coreHalfH]
  ], 28);
  const coreMesh = markNamedPart(makeMesh('tp_cardboard_core', coreGeo, matCore));
  rollPivot.add(coreMesh);
  coreGeo.dispose();

  for (let si = 0; si < 3; si++) {
    const seamPts = [];
    const yStart = -L.rollHalfH * 0.72 + si * 0.11 * S;
    for (let k = 0; k <= 8; k++) {
      const t = k / 8;
      const ang = si * 2.09 + t * Math.PI * 1.15;
      const rSeam = L.rCoreInner + 0.0015 * S;
      seamPts.push([Math.cos(ang) * rSeam, yStart + t * 0.18 * S, Math.sin(ang) * rSeam]);
    }
    const seamGeo = makeTaperedTube(seamPts, 0.0032 * S, 10, 6);
    rollPivot.add(makeMesh(`tp_core_spiral_seam_${si + 1}`, seamGeo, matCoreSeam, false));
    seamGeo.dispose();
  }

  const plySpan = L.rRollOuter - L.rCoreOuter - 0.036 * S;
  for (let pi = 0; pi < 5; pi++) {
    const rPly = L.rCoreOuter + 0.022 * S + (pi / 4) * Math.max(0.04 * S, plySpan);
    const ringGeo = new THREE.TorusGeometry(rPly, 0.0042 * S, 6, 30);
    const topRing = makeMesh(`tp_top_layer_ring_${pi + 1}`, ringGeo, matEmboss, false);
    topRing.rotation.x = Math.PI / 2;
    topRing.position.set(0, L.rollHalfH - 0.001 * S, 0);
    rollPivot.add(topRing);
    ringGeo.dispose();
  }

  for (let bi = 0; bi < 2; bi++) {
    const rBot = L.rCoreOuter + 0.045 * S + bi * Math.max(0.05 * S, plySpan * 0.65);
    const botRingGeo = new THREE.TorusGeometry(rBot, 0.0040 * S, 6, 26);
    const botRing = makeMesh(`tp_bot_layer_ring_${bi + 1}`, botRingGeo, matEmboss, false);
    botRing.rotation.x = Math.PI / 2;
    botRing.position.set(0, -L.rollHalfH + 0.001 * S, 0);
    rollPivot.add(botRing);
    botRingGeo.dispose();
  }

  const bandGeo = new THREE.TorusGeometry(L.rRollOuter - 0.001 * S, 0.0055 * S, 6, 36);
  const topBand = makeMesh('tp_emboss_band_top', bandGeo, matEmboss, false);
  topBand.rotation.x = Math.PI / 2;
  topBand.position.set(0, L.rollHalfH - 0.052 * S, 0);
  const botBand = makeMesh('tp_emboss_band_bot', bandGeo, matEmboss, false);
  botBand.rotation.x = Math.PI / 2;
  botBand.position.set(0, -L.rollHalfH + 0.052 * S, 0);
  rollPivot.add(topBand, botBand);
  bandGeo.dispose();

  const quiltGeo = makeRoundedBox(0.042 * S, 0.042 * S, 0.014 * S, 0.006 * S, 1, 2.4);
  for (let qi = 0; qi < 8; qi++) {
    const qAng = (qi / 8) * Math.PI * 2 + 0.22;
    const qY = (qi % 2 === 0 ? 0.09 : -0.09) * S;
    const qMesh = makeMesh(`tp_quilt_diamond_${qi + 1}`, quiltGeo, matEmboss, false);
    qMesh.position.set(Math.cos(qAng) * (L.rRollOuter + 0.001 * S), qY, Math.sin(qAng) * (L.rRollOuter + 0.001 * S));
    qMesh.rotation.set(0, -qAng + Math.PI * 0.5, Math.PI * 0.25);
    rollPivot.add(qMesh);
  }
  quiltGeo.dispose();

  const sheetPath = [
    [L.rRollOuter * 0.94, 0, L.rRollOuter * 0.12],
    [L.rRollOuter * 0.90, 0, L.rRollOuter * 0.48],
    [L.rRollOuter * 0.78, 0, L.rRollOuter * 0.86],
    [L.rRollOuter * 0.96, 0, L.rRollOuter * 1.12],
    [L.rRollOuter * 1.20, 0, L.rRollOuter * 1.22],
    [L.rRollOuter * 1.36, 0, L.rRollOuter * 1.14]
  ];
  const shH = L.rollHalfH * 0.975;
  const shT = L.sheetHalfT;
  const sheetProfile = [[-shH, -shT], [shH, -shT], [shH, shT], [-shH, shT]];
  const sheetStations = sheetPath.map((_, idx) => ({
    t: idx / (sheetPath.length - 1),
    profile: sheetProfile,
    scaleX: 1,
    scaleY: 1
  }));
  const sheetGeo = makeLoftSurface(sheetPath, sheetStations, {
    tubularSeg: 18,
    normalHint: [0, 1, 0],
    smoothCapNormals: false
  });
  const trailingSheet = markNamedPart(makeMesh('tp_trailing_sheet', sheetGeo, matPaper));
  rollPivot.add(trailingSheet);
  sheetGeo.dispose();

  const tipP = sheetPath[sheetPath.length - 1];
  const edgeTrimGeo = makeRoundedBox(0.012 * S, L.rollH * 0.97, 0.014 * S, 0.004 * S, 1, 2.4);
  const edgeTrim = makeMesh('tp_sheet_edge_trim', edgeTrimGeo, matEmboss, false);
  edgeTrim.position.set(tipP[0], 0, tipP[2]);
  edgeTrim.rotation.y = 0.42;
  rollPivot.add(edgeTrim);
  edgeTrimGeo.dispose();

  const perfGeo = makeRoundedBox(0.015 * S, 0.034 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const perfX = L.rRollOuter * 0.90;
  const perfZ = L.rRollOuter * 1.04;
  for (let di = 0; di < 6; di++) {
    const py = -L.rollHalfH * 0.78 + (di / 5) * (L.rollH * 0.78);
    const dash = makeMesh(`tp_perf_dash_${di + 1}`, perfGeo, matEmboss, false);
    dash.position.set(perfX, py, perfZ);
    dash.rotation.y = -0.58;
    rollPivot.add(dash);
  }
  perfGeo.dispose();

  addSocket('label_anchor', animGroup, [0, L.labelAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
  addAutoCollider(animGroup, { name: 'col_toilet_paper_roll', type: 'box', parentNode: animGroup, layer: 'prop' });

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