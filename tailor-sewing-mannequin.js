// Asset: tailor_sewing_mannequin | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Sculpted atelier dressmaker's form with turned walnut cabriole tripod, princess-seam linen torso,
// optional draped measuring tape/pincushion/sash/spool tray kit, and vintage brass crinoline wire cage.

export const meta = {
  id: 'tailor_sewing_mannequin',
  name: 'Tailor Sewing Mannequin',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'display_fixture', 'adjustable_height', 'customizable_colorway'],
  sceneTags: ['tailor', 'mannequin', 'sewing', 'dressform', 'boutique', 'atelier', 'retail', 'craft'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    neck_collar_slot: 'Upper neck collar anchor for scarves, bow ties, or jewelry displays',
    shoulder_drape_l: 'Left shoulder seam for draping fabric swatches or measuring tape',
    waist_pin_slot: 'Waistline anchor for pincushion, tailor shears, or belt fittings',
    base_tray_slot: 'Lower tripod hub tray for thread spools, chalk, or pin tins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_linen',
      options: ['atelier_linen', 'paris_velvet', 'obsidian_couture']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasTailorKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWireCageSkirt: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    torsoTurn: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.2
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
      min: 0.85,
      max: 1.18,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Atelier Linen Form',
      values: { colorway: 'atelier_linen', accentColor: '', hasTailorKit: true, hasWireCageSkirt: false, torsoTurn: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Dress Form',
      values: { colorway: 'atelier_linen', accentColor: '', hasTailorKit: false, hasWireCageSkirt: false, torsoTurn: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Parisian Couture',
      values: { colorway: 'paris_velvet', accentColor: '', hasTailorKit: true, hasWireCageSkirt: true, torsoTurn: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Boutique Window Glow',
      values: { colorway: 'obsidian_couture', accentColor: '#FF9E2C', hasTailorKit: true, hasWireCageSkirt: true, torsoTurn: -0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Crinoline Cage',
      values: { colorway: 'paris_velvet', accentColor: '#D4A24C', hasTailorKit: false, hasWireCageSkirt: true, torsoTurn: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_sewing_machine',
    'tailor_cutting_table',
    'fabric_bolt_display_rack',
    'atelier_standing_mirror'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    createHumanoidTorsoSpec, makeLatheProfile, makeTaperedTube,
    makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_linen', 'paris_velvet', 'obsidian_couture'], 'atelier_linen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasTailorKit = options.hasTailorKit !== undefined ? Boolean(options.hasTailorKit) : true;
  const hasWireCageSkirt = Boolean(options.hasWireCageSkirt);
  const torsoTurn = clamp(options.torsoTurn, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.18, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasTailorKit, hasWireCageSkirt, torsoTurn, nightMode, scale: scaleVal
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
    atelier_linen: {
      linen: '#EAE0CC',
      seam: '#3D352E',
      wood: '#7B4E2D',
      brass: '#D4A24C',
      iron: '#3A414A',
      sash: '#C93B4B',
      tape: '#F0C84B',
      spoolA: '#2F6FD6',
      spoolB: '#3B8C5A',
      glow: '#FF9E2C'
    },
    paris_velvet: {
      linen: '#8E2D3D',
      seam: '#D4A24C',
      wood: '#5B3422',
      brass: '#E4B656',
      iron: '#30353E',
      sash: '#F2E7D3',
      tape: '#F2CA52',
      spoolA: '#D4A24C',
      spoolB: '#4A7C6A',
      glow: '#FFD166'
    },
    obsidian_couture: {
      linen: '#2D313A',
      seam: '#C9A86A',
      wood: '#3A2B22',
      brass: '#C4CED8',
      iron: '#20242C',
      sash: '#2F6FD6',
      tape: '#E8C558',
      spoolA: '#C93B4B',
      spoolB: '#00B8D4',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_linen;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    footRadius: 0.27 * S,
    hubBotY: 0.13 * S,
    hubTopY: 0.34 * S,
    trayY: 0.22 * S,
    rTray: 0.125 * S,
    poleCollarY: 0.70 * S,
    rPole: 0.017 * S,
    rInnerPole: 0.012 * S,
    hipBaseLocalY: 0.15 * S,
    torsoH: 0.72 * S,
    chestRx: 0.172 * S,
    chestRz: 0.124 * S,
    finialH: 0.115 * S,
    cageDrop: 0.34 * S,
    hasTailorKit,
    hasWireCageSkirt
  });

  const matLinen = makeMat('mat_mannequin_linen', 'primary_surface', {
    color: pal.linen,
    roughness: 0.86,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matSeam = makeMat('mat_mannequin_seam', 'secondary_trim', {
    color: pal.seam,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth'
  });
  const matWood = makeMat('mat_mannequin_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.70,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_mannequin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_mannequin_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.85
  });
  const matSash = makeMat('mat_mannequin_sash', 'cloth_accent', {
    color: pal.sash,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matTape = makeMat('mat_mannequin_tape', 'secondary_trim', {
    color: pal.tape,
    roughness: 0.62,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matSpoolA = makeMat('mat_mannequin_spool_a', 'cloth_accent', {
    color: pal.spoolA,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'cloth'
  });
  const matSpoolB = makeMat('mat_mannequin_spool_b', 'cloth_accent', {
    color: pal.spoolB,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'cloth'
  });
  const matGlow = makeMat('mat_mannequin_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_linen;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mannequin_linen) matByName.mat_mannequin_linen.color.set(p.linen);
    if (matByName.mat_mannequin_seam) matByName.mat_mannequin_seam.color.set(p.seam);
    if (matByName.mat_mannequin_wood) matByName.mat_mannequin_wood.color.set(p.wood);
    if (matByName.mat_mannequin_brass) matByName.mat_mannequin_brass.color.set(p.brass);
    if (matByName.mat_mannequin_iron) matByName.mat_mannequin_iron.color.set(p.iron);
    if (matByName.mat_mannequin_sash) matByName.mat_mannequin_sash.color.set(p.sash);
    if (matByName.mat_mannequin_tape) matByName.mat_mannequin_tape.color.set(p.tape);
    if (matByName.mat_mannequin_spool_a) matByName.mat_mannequin_spool_a.color.set(p.spoolA);
    if (matByName.mat_mannequin_spool_b) matByName.mat_mannequin_spool_b.color.set(p.spoolB);
    if (matByName.mat_mannequin_glow) {
      matByName.mat_mannequin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_mannequin_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_mannequin_glow, gHex, 1.45);
    }
  });

  const hubGeo = makeLatheProfile([
    [0, L.hubBotY],
    [0.026 * S, L.hubBotY],
    [0.044 * S, L.hubBotY + 0.03 * S],
    [0.056 * S, L.hubBotY + 0.075 * S],
    [0.036 * S, L.hubBotY + 0.115 * S],
    [0.048 * S, L.hubBotY + 0.155 * S],
    [0.032 * S, L.hubTopY - 0.015 * S],
    [0.024 * S, L.hubTopY],
    [0, L.hubTopY]
  ], 16);
  const hubMesh = markNamedPart(makeMesh('stand_baluster_hub', hubGeo, matWood));
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const lowerPoleGeo = makeLatheProfile([
    [0, L.hubTopY - 0.02 * S],
    [L.rPole * 1.35, L.hubTopY - 0.01 * S],
    [L.rPole * 1.15, L.hubTopY + 0.022 * S],
    [L.rPole, L.hubTopY + 0.03 * S],
    [L.rPole, L.poleCollarY],
    [0, L.poleCollarY]
  ], 14);
  const lowerPole = markNamedPart(makeMesh('stand_lower_pole', lowerPoleGeo, matWood));
  animGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.poleCollarY - 0.032 * S],
    [L.rPole * 1.48, L.poleCollarY - 0.028 * S],
    [L.rPole * 1.62, L.poleCollarY - 0.01 * S],
    [L.rPole * 1.62, L.poleCollarY + 0.018 * S],
    [L.rPole * 1.38, L.poleCollarY + 0.034 * S],
    [0, L.poleCollarY + 0.034 * S]
  ], 14);
  const collarMesh = markNamedPart(makeMesh('stand_brass_collar', collarGeo, matBrass));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  makeStrutBetween(
    'stand_thumbscrew_stem',
    [L.rPole * 1.2, L.poleCollarY + 0.004 * S, 0],
    [L.rPole * 2.9, L.poleCollarY + 0.004 * S, 0],
    0.006 * S,
    matIron,
    { parent: animGroup, embed: 0.006 * S }
  );
  const thumbKey = makeMesh(
    'stand_thumbscrew_key',
    bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.042 * S, 0.016 * S, 0.004 * S, 1, 2.5)),
    matBrass
  );
  thumbKey.position.set(L.rPole * 2.95, L.poleCollarY + 0.004 * S, 0);
  animGroup.add(thumbKey);

  const footCapGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.025 * S, 0.012 * S],
    [0.021 * S, 0.028 * S],
    [0.015 * S, 0.038 * S],
    [0, 0.038 * S]
  ], 12);

  const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
  const legMidPts = [];
  for (const [idx, ang] of legAngles.entries()) {
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const legPts = [
      [cx * 0.025 * S, L.hubBotY + 0.068 * S, cz * 0.025 * S],
      [cx * 0.115 * S, L.hubBotY + 0.055 * S, cz * 0.115 * S],
      [cx * 0.205 * S, 0.105 * S, cz * 0.205 * S],
      [cx * L.footRadius, 0.026 * S, cz * L.footRadius]
    ];
    const legGeo = makeTaperedTube(
      legPts,
      [0.020 * S, 0.018 * S, 0.015 * S, 0.013 * S],
      14,
      10,
      { profile: 'rect', aspect: 1.25, squareness: 0.65, normalHint: [0, 1, 0] }
    );
    const legMesh = markNamedPart(makeMesh(`stand_tripod_leg_${idx + 1}`, legGeo, matWood));
    animGroup.add(legMesh);
    legGeo.dispose();

    const footCap = makeMesh(`stand_foot_ferrule_${idx + 1}`, footCapGeo, matBrass);
    footCap.position.set(cx * L.footRadius, 0, cz * L.footRadius);
    animGroup.add(footCap);

    legMidPts.push([cx * 0.155 * S, 0.125 * S, cz * 0.155 * S]);
  }
  footCapGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const pA = legMidPts[i];
    const pB = legMidPts[(i + 1) % 3];
    makeStrutBetween(`stand_tripod_brace_${i + 1}`, pA, pB, 0.008 * S, matIron, {
      parent: animGroup,
      embed: 0.014 * S
    });
  }

  const torsoSwivelPivot = markNamedPart(mountPivotAtLocal('torso_swivel_pivot', animGroup, [0, L.poleCollarY, 0], {
    role: 'swivel_turntable',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const torsoOffset = makeOffsetGroup(torsoSwivelPivot, 'torso_turn_offset', {
    rot: [0, torsoTurn * 0.78, 0]
  });

  const upperPoleGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rInnerPole, -0.02 * S],
    [L.rInnerPole, L.hipBaseLocalY + 0.05 * S],
    [0, L.hipBaseLocalY + 0.05 * S]
  ], 12);
  const upperPole = markNamedPart(makeMesh('stand_upper_shaft', upperPoleGeo, matBrass));
  torsoOffset.add(upperPole);
  upperPoleGeo.dispose();

  const torsoSpec = createHumanoidTorsoSpec({
    torsoH: L.torsoH,
    chestRx: L.chestRx,
    chestRz: L.chestRz,
    waistTuck: 0.72,
    hipFlare: 1.12,
    lordosisArch: 0.018 * S
  });

  const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 24, smoothCapNormals: true });
  const torsoMesh = markNamedPart(makeMesh('mannequin_linen_torso', torsoGeo, matLinen));
  torsoMesh.position.set(0, L.hipBaseLocalY, 0);
  torsoOffset.add(torsoMesh);
  torsoGeo.dispose();

  const hipSlice = torsoSpec.evalAtY(0.02 * S);
  const hipCapGeo = makeLatheProfile([
    [0, -0.024 * S],
    [hipSlice.rx * 0.96, -0.022 * S],
    [hipSlice.rx * 1.01, -0.006 * S],
    [hipSlice.rx * 0.98, 0.014 * S],
    [0, 0.014 * S]
  ], 20, [1.0, 1.0, hipSlice.rz / Math.max(0.05, hipSlice.rx)]);
  const hipCap = markNamedPart(makeMesh('mannequin_hip_wood_cap', hipCapGeo, matWood));
  hipCap.position.set(0, L.hipBaseLocalY, hipSlice.cz);
  torsoOffset.add(hipCap);
  hipCapGeo.dispose();

  const shoulderY = L.torsoH * 0.80;
  const shoulderSlice = torsoSpec.evalAtY(shoulderY);
  const capArmGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.044 * S, -0.010 * S],
    [0.052 * S, 0.004 * S],
    [0.042 * S, 0.014 * S],
    [0, 0.016 * S]
  ], 14, [1.0, 1.0, 0.84]);
  for (const sgn of [-1, 1]) {
    const armCap = makeMesh(`mannequin_shoulder_cap_${sgn > 0 ? 'l' : 'r'}`, capArmGeo, matWood);
    armCap.position.set(sgn * (shoulderSlice.rx * 0.95), L.hipBaseLocalY + shoulderY, shoulderSlice.cz);
    armCap.rotation.z = -sgn * Math.PI * 0.46;
    torsoOffset.add(armCap);
  }
  capArmGeo.dispose();

  const neckBaseY = L.hipBaseLocalY + L.torsoH - 0.012 * S;
  const neckSlice = torsoSpec.evalAtY(L.torsoH * 0.97);
  const rNeck = Math.max(0.044 * S, neckSlice.rx * 0.72);
  const neckRingGeo = makeLatheProfile([
    [0, 0],
    [rNeck * 1.12, 0],
    [rNeck * 1.18, 0.016 * S],
    [rNeck * 1.06, 0.030 * S],
    [0, 0.030 * S]
  ], 16);
  const neckRing = markNamedPart(makeMesh('mannequin_neck_collar', neckRingGeo, matBrass));
  neckRing.position.set(0, neckBaseY, neckSlice.cz);
  torsoOffset.add(neckRing);
  neckRingGeo.dispose();

  const neckGlowGeo = new THREE.TorusGeometry(rNeck * 1.12, 0.0045 * S, 8, 20);
  const neckGlow = makeMesh('mannequin_neck_accent_ring', neckGlowGeo, matGlow, false);
  neckGlow.rotation.x = Math.PI * 0.5;
  neckGlow.position.set(0, neckBaseY + 0.016 * S, neckSlice.cz);
  torsoOffset.add(neckGlow);
  neckGlowGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [rNeck * 0.94, 0],
    [rNeck * 0.98, 0.022 * S],
    [rNeck * 0.62, 0.042 * S],
    [rNeck * 0.82, 0.068 * S],
    [rNeck * 0.76, 0.092 * S],
    [rNeck * 0.34, L.finialH - 0.010 * S],
    [0, L.finialH]
  ], 16);
  const finialMesh = markNamedPart(makeMesh('mannequin_neck_finial', finialGeo, matWood));
  finialMesh.position.set(0, neckBaseY + 0.026 * S, neckSlice.cz);
  torsoOffset.add(finialMesh);
  finialGeo.dispose();

  const evalTorsoPt = (yLocal, angRad, offset = 0.0028 * S) => {
    const pt = torsoSpec.evalSurfaceAt(yLocal, angRad, offset);
    return [pt[0], pt[1] + L.hipBaseLocalY, pt[2]];
  };

  for (const [bandName, yFrac] of [['bust', 0.68], ['waist', 0.42], ['hip', 0.14]]) {
    const bandPts = [];
    const segs = 22;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      bandPts.push(evalTorsoPt(L.torsoH * yFrac, a, 0.0025 * S));
    }
    const bandGeo = makeTaperedTube(bandPts, 0.0038 * S, segs, 6, {
      closed: true,
      profile: 'strap',
      aspect: 0.42,
      normalHint: [0, 1, 0]
    });
    const bandMesh = makeMesh(`mannequin_seam_${bandName}`, bandGeo, matSeam, false);
    torsoOffset.add(bandMesh);
    bandGeo.dispose();
  }

  for (const [seamName, angRad] of [
    ['center_front', 0],
    ['center_back', Math.PI],
    ['princess_l', 0.52],
    ['princess_r', -0.52],
    ['back_princess_l', Math.PI - 0.48],
    ['back_princess_r', Math.PI + 0.48]
  ]) {
    const seamPts = [];
    for (let i = 0; i <= 10; i++) {
      const yLocal = L.torsoH * (0.04 + (i / 10) * 0.89);
      seamPts.push(evalTorsoPt(yLocal, angRad, 0.0022 * S));
    }
    const seamGeo = makeTaperedTube(seamPts, 0.0032 * S, 12, 6, {
      profile: 'strap',
      aspect: 0.45
    });
    const seamMesh = makeMesh(`mannequin_seam_${seamName}`, seamGeo, matSeam, false);
    torsoOffset.add(seamMesh);
    seamGeo.dispose();
  }

  const frontPlaquePt = evalTorsoPt(L.torsoH * 0.84, 0, 0.005 * S);
  const frontPlaque = makeMesh(
    'mannequin_size_plaque_front',
    bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.009 * S, 0.003 * S, 1, 2.4)),
    matBrass
  );
  frontPlaque.position.set(frontPlaquePt[0], frontPlaquePt[1], frontPlaquePt[2] + 0.002 * S);
  torsoOffset.add(frontPlaque);

  const matSizeDecal = makeCanvasDecal('mat_mannequin_size_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E4B656';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER 38', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('mannequin_size_label_front', frontPlaque, matSizeDecal, [0.058 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: torsoOffset
  });

  const backPlaquePt = evalTorsoPt(L.torsoH * 0.78, Math.PI, 0.005 * S);
  const backPlaque = makeMesh(
    'mannequin_maker_plaque_back',
    bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.036 * S, 0.009 * S, 0.003 * S, 1, 2.4)),
    matBrass
  );
  backPlaque.position.set(backPlaquePt[0], backPlaquePt[1], backPlaquePt[2] - 0.002 * S);
  torsoOffset.add(backPlaque);

  const matMakerDecal = makeCanvasDecal('mat_mannequin_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A281A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 30px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAISON D.O.', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('mannequin_maker_label_back', backPlaque, matMakerDecal, [0.068 * S, 0.028 * S], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: torsoOffset
  });

  if (L.hasTailorKit) {
    const tapePts = [
      evalTorsoPt(L.torsoH * 0.28, 0.38, 0.012 * S),
      evalTorsoPt(L.torsoH * 0.50, 0.42, 0.012 * S),
      evalTorsoPt(L.torsoH * 0.74, 0.46, 0.012 * S),
      evalTorsoPt(L.torsoH * 0.94, 0.65, 0.011 * S),
      evalTorsoPt(L.torsoH * 0.96, Math.PI, 0.011 * S),
      evalTorsoPt(L.torsoH * 0.94, -0.65, 0.011 * S),
      evalTorsoPt(L.torsoH * 0.74, -0.44, 0.012 * S),
      evalTorsoPt(L.torsoH * 0.54, -0.40, 0.012 * S),
      evalTorsoPt(L.torsoH * 0.39, -0.36, 0.012 * S)
    ];
    const tapeGeo = makeTaperedTube(tapePts, 0.011 * S, 24, 6, {
      profile: 'strap',
      aspect: 0.24
    });
    const tapeMesh = markNamedPart(makeMesh('tailor_measuring_tape', tapeGeo, matTape));
    torsoOffset.add(tapeMesh);
    tapeGeo.dispose();

    const tipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.006 * S, 0.002 * S, 1, 2.4));
    for (const [ti, tPt] of [[1, tapePts[0]], [2, tapePts[tapePts.length - 1]]]) {
      const tip = makeMesh(`tailor_tape_tip_${ti}`, tipGeo, matBrass);
      tip.position.set(tPt[0], tPt[1], tPt[2]);
      torsoOffset.add(tip);
    }
    tipGeo.dispose();

    const sashPts = [
      evalTorsoPt(L.torsoH * 0.89, 0.82, 0.010 * S),
      evalTorsoPt(L.torsoH * 0.74, 0.45, 0.011 * S),
      evalTorsoPt(L.torsoH * 0.56, 0.05, 0.011 * S),
      evalTorsoPt(L.torsoH * 0.42, -0.48, 0.011 * S),
      evalTorsoPt(L.torsoH * 0.34, -1.05, 0.011 * S),
      evalTorsoPt(L.torsoH * 0.38, -2.05, 0.011 * S),
      evalTorsoPt(L.torsoH * 0.56, Math.PI, 0.011 * S),
      evalTorsoPt(L.torsoH * 0.76, 2.25, 0.011 * S),
      evalTorsoPt(L.torsoH * 0.89, 0.82, 0.010 * S)
    ];
    const sashGeo = makeTaperedTube(sashPts, 0.022 * S, 26, 8, {
      closed: true,
      profile: 'ribbon',
      aspect: 0.28
    });
    const sashMesh = markNamedPart(makeMesh('tailor_couture_sash', sashGeo, matSash));
    torsoOffset.add(sashMesh);
    sashGeo.dispose();

    const broochPt = evalTorsoPt(L.torsoH * 0.72, 0.46, 0.016 * S);
    const broochBezel = makeMesh(
      'tailor_sash_brooch_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.014 * S, 0.009 * S, 2, 2.4)),
      matBrass
    );
    broochBezel.position.set(broochPt[0], broochPt[1], broochPt[2]);
    broochBezel.rotation.set(-0.15, 0.42, Math.PI * 0.25);
    const broochGem = makeMesh(
      'tailor_sash_brooch_gem',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0))),
      matGlow,
      false
    );
    broochGem.position.set(broochPt[0] + 0.004 * S, broochPt[1], broochPt[2] + 0.007 * S);
    torsoOffset.add(broochBezel, broochGem);

    const pinCushionPt = evalTorsoPt(L.torsoH * 0.41, -1.25, 0.024 * S);
    const pinCushionGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 12, hSeg: 8, amp: 0.08, freq: 5.0, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.0, seed: 11
    });
    const pinCushion = markNamedPart(makeMesh('tailor_waist_pincushion', pinCushionGeo, matSash));
    pinCushion.position.set(pinCushionPt[0], pinCushionPt[1], pinCushionPt[2]);
    torsoOffset.add(pinCushion);
    pinCushionGeo.dispose();

    const pinHeadGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const pinDirs = [
      [-0.026, 0.024, 0.012],
      [-0.030, 0.010, -0.014],
      [-0.022, 0.028, -0.008],
      [-0.028, -0.004, 0.016],
      [-0.024, 0.018, 0.020]
    ];
    for (const [pi, d] of pinDirs.entries()) {
      const tipPos = [
        pinCushionPt[0] + d[0] * S,
        pinCushionPt[1] + d[1] * S,
        pinCushionPt[2] + d[2] * S
      ];
      makeStrutBetween(`tailor_pin_shaft_${pi + 1}`, pinCushionPt, tipPos, 0.0014 * S, matIron, {
        parent: torsoOffset,
        embed: 0.004 * S
      });
      const head = makeMesh(
        `tailor_pin_head_${pi + 1}`,
        pinHeadGeo,
        pi % 2 === 0 ? matGlow : matBrass,
        false
      );
      head.position.set(tipPos[0], tipPos[1], tipPos[2]);
      torsoOffset.add(head);
    }
    pinHeadGeo.dispose();

    const trayGeo = makeLatheProfile([
      [0, L.trayY - 0.016 * S],
      [L.rTray * 0.85, L.trayY - 0.014 * S],
      [L.rTray, L.trayY - 0.004 * S],
      [L.rTray, L.trayY + 0.012 * S],
      [L.rTray * 0.92, L.trayY + 0.012 * S],
      [L.rTray * 0.90, L.trayY + 0.002 * S],
      [0, L.trayY + 0.002 * S]
    ], 20);
    const trayMesh = markNamedPart(makeMesh('stand_spool_tray', trayGeo, matWood));
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const spoolFlangeGeo = makeLatheProfile([
      [0, 0],
      [0.019 * S, 0],
      [0.019 * S, 0.007 * S],
      [0.011 * S, 0.009 * S],
      [0.011 * S, 0.041 * S],
      [0.019 * S, 0.043 * S],
      [0.019 * S, 0.050 * S],
      [0, 0.050 * S]
    ], 12);
    const spoolThreadGeo = makeLatheProfile([
      [0, 0.008 * S],
      [0.016 * S, 0.009 * S],
      [0.017 * S, 0.025 * S],
      [0.016 * S, 0.041 * S],
      [0, 0.042 * S]
    ], 12);

    const spoolSpecs = [
      { id: 1, x: 0.068 * S, z: 0.048 * S, mat: matSpoolA },
      { id: 2, x: -0.064 * S, z: 0.052 * S, mat: matSpoolB },
      { id: 3, x: 0.008 * S, z: -0.078 * S, mat: matSash }
    ];
    for (const sp of spoolSpecs) {
      const tilt = (rand() - 0.5) * 0.05;
      const flange = makeMesh(`tray_spool_core_${sp.id}`, spoolFlangeGeo, matWood);
      flange.position.set(sp.x, L.trayY + 0.001 * S, sp.z);
      flange.rotation.z = tilt;
      const thread = makeMesh(`tray_spool_thread_${sp.id}`, spoolThreadGeo, sp.mat);
      thread.position.set(sp.x, L.trayY + 0.001 * S, sp.z);
      thread.rotation.z = tilt;
      animGroup.add(flange, thread);
    }
    spoolFlangeGeo.dispose();
    spoolThreadGeo.dispose();

    const chalkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.024 * S, -0.018 * S], [0.024 * S, -0.018 * S], [0, 0.026 * S]],
      0.009 * S,
      0.002 * S,
      { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const chalk = makeMesh('tray_tailor_chalk', chalkGeo, matTape);
    chalk.position.set(0.018 * S, L.trayY + 0.006 * S, 0.078 * S);
    chalk.rotation.y = 0.48;
    animGroup.add(chalk);
    chalkGeo.dispose();
  }

  if (L.hasWireCageSkirt) {
    const cageTopY = L.hipBaseLocalY - 0.010 * S;
    const cageBotY = cageTopY - L.cageDrop;
    const cageTiers = [
      { y: cageTopY - L.cageDrop * 0.34, rx: hipSlice.rx * 1.18, rz: hipSlice.rz * 1.20 },
      { y: cageTopY - L.cageDrop * 0.68, rx: hipSlice.rx * 1.38, rz: hipSlice.rz * 1.42 },
      { y: cageBotY, rx: hipSlice.rx * 1.56, rz: hipSlice.rz * 1.62 }
    ];
    for (const [ti, tier] of cageTiers.entries()) {
      const ringPts = [];
      const segs = 22;
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        ringPts.push([Math.sin(a) * tier.rx, tier.y, hipSlice.cz + Math.cos(a) * tier.rz]);
      }
      const ringGeo = makeTaperedTube(ringPts, 0.0055 * S, segs, 6, { closed: true });
      const ringMesh = markNamedPart(makeMesh(`crinoline_hoop_${ti + 1}`, ringGeo, matBrass));
      torsoOffset.add(ringMesh);
      ringGeo.dispose();
    }

    const ribCount = 6;
    for (let i = 0; i < ribCount; i++) {
      const a = (i / ribCount) * Math.PI * 2;
      const ribPts = [
        [Math.sin(a) * hipSlice.rx * 0.94, cageTopY + 0.012 * S, hipSlice.cz + Math.cos(a) * hipSlice.rz * 0.94],
        [Math.sin(a) * cageTiers[0].rx, cageTiers[0].y, hipSlice.cz + Math.cos(a) * cageTiers[0].rz],
        [Math.sin(a) * cageTiers[1].rx, cageTiers[1].y, hipSlice.cz + Math.cos(a) * cageTiers[1].rz],
        [Math.sin(a) * cageTiers[2].rx, cageTiers[2].y, hipSlice.cz + Math.cos(a) * cageTiers[2].rz]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.005 * S, 12, 6);
      const ribMesh = makeMesh(`crinoline_rib_${i + 1}`, ribGeo, matBrass);
      torsoOffset.add(ribMesh);
      ribGeo.dispose();
    }
  }

  addSocket('neck_collar_slot', torsoOffset, [0, neckBaseY + 0.028 * S, neckSlice.cz], [0, 0, 0], {
    accepts: ['cape_gear', 'prop_small']
  });
  addSocket('shoulder_drape_l', torsoOffset, evalTorsoPt(L.torsoH * 0.88, 0.95, 0.012 * S), [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('waist_pin_slot', torsoOffset, evalTorsoPt(L.torsoH * 0.42, -1.25, 0.016 * S), [0, -Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('base_tray_slot', animGroup, [0, L.trayY + 0.012 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_mannequin_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(torsoOffset, {
    name: 'col_mannequin_torso',
    type: 'capsule',
    parentNode: torsoOffset,
    layer: 'prop'
  });

  void roleProfile;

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