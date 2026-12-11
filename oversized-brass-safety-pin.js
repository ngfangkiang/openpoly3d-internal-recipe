// Asset: oversized_brass_safety_pin | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Oversized stylized brass safety pin with helical spring coil, open-throat folded clasp,
// articulated hinged needle arm (lever_pivot), optional stitched tailor swatch, and maker's hallmark.

export const meta = {
  id: 'oversized_brass_safety_pin',
  name: 'Oversized Brass Safety Pin',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_clasp', 'crafting_prop', 'customizable_colorway'],
  sceneTags: ['crafting', 'tailor', 'brass', 'safety_pin', 'oversized', 'prop', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Open central loop between lower spine and upper needle for hanging charms or thread spools',
    top_stack: 'Upper midpoint of the hinged needle arm for resting lightweight props',
    slot_1: 'Front clasp crest mount for attaching seals, ribbons, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'rose_copper', 'blued_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pinLength: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.55,
      step: 0.05
    },
    hasFabricSwatch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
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
      label: 'Antique Brass Tailor Pin',
      values: { colorway: 'antique_brass', accentColor: '', pinLength: 1.15, hasFabricSwatch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Blued Pin',
      values: { colorway: 'blued_steel', accentColor: '', pinLength: 0.85, hasFabricSwatch: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Open Copper Pin',
      values: { colorway: 'rose_copper', accentColor: '', pinLength: 1.50, hasFabricSwatch: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Enamel Clasp Pin',
      values: { colorway: 'blued_steel', accentColor: '#00E5FF', pinLength: 1.20, hasFabricSwatch: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Unlatched Bare Pin',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', pinLength: 1.40, hasFabricSwatch: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'oversized_tailor_thimble',
    'giant_wooden_thread_spool',
    'vintage_brass_shears',
    'velvet_tomato_pincushion'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeLatheProfile, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'rose_copper', 'blued_steel'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pinLength = clamp(options.pinLength, 0.85, 1.55, 1.15);
  const hasFabricSwatch = options.hasFabricSwatch !== undefined ? Boolean(options.hasFabricSwatch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pinLength, hasFabricSwatch, openAmount, nightMode, scale: scaleVal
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
    antique_brass: {
      brass: '#D4A24C',
      brassDark: '#9A6D2A',
      leather: '#5A3A22',
      steel: '#C4CFD9',
      cloth: '#B53844',
      stitch: '#F5E7CC',
      gem: '#FF9E2C'
    },
    rose_copper: {
      brass: '#D27D5B',
      brassDark: '#8F4D36',
      leather: '#4E3126',
      steel: '#CFD6DE',
      cloth: '#2E6254',
      stitch: '#F2E5CF',
      gem: '#FF3B6B'
    },
    blued_steel: {
      brass: '#6E829C',
      brassDark: '#435166',
      leather: '#353A44',
      steel: '#CFD9E6',
      cloth: '#34588A',
      stitch: '#E8EEF5',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalLen = pinLength * S;
  const halfLen = totalLen * 0.5;
  const rWire = 0.025 * S;
  const rCoil = 0.098 * S;
  const coilPitch = rWire * 2.15;
  const coilCenterX = -halfLen + rCoil + rWire * 1.45;
  const spineY = rWire * 1.18;
  const coilCenterY = spineY + rCoil;
  const needleY = coilCenterY + rCoil;
  const claspLen = 0.235 * S;
  const claspX = halfLen - claspLen * 0.52;
  const claspH = (needleY + rWire * 2.45);
  const claspHalfD = rWire * 2.35;
  const cheekThick = 0.018 * S;
  const needleLen = (claspX + claspLen * 0.14) - coilCenterX;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, totalLen, halfLen, rWire, rCoil, coilPitch,
    coilCenterX, spineY, coilCenterY, needleY,
    claspLen, claspX, claspH, claspHalfD, cheekThick, needleLen, smoothVal
  });

  const matBrass = makeMat('mat_pin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle', microKind: 'metal', normalScale: 0.25
  });
  const matBrassDark = makeMat('mat_pin_brass_dark', 'metal_hardware', {
    color: pal.brassDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pin_trim_pad', 'secondary_trim', {
    color: pal.leather, roughness: 0.76, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.35
  });
  const matSteel = makeMat('mat_pin_steel_tip', 'metal_hardware', {
    color: pal.steel, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_pin_swatch_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matStitch = makeMat('mat_pin_swatch_stitch', 'primary_surface', {
    color: pal.stitch, roughness: 0.82, metalness: 0.02
  });
  const matGem = makeMat('mat_pin_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_pin_brass) matByName.mat_pin_brass.color.set(p.brass);
    if (matByName.mat_pin_brass_dark) matByName.mat_pin_brass_dark.color.set(p.brassDark);
    if (matByName.mat_pin_trim_pad) matByName.mat_pin_trim_pad.color.set(p.leather);
    if (matByName.mat_pin_steel_tip) matByName.mat_pin_steel_tip.color.set(p.steel);
    if (matByName.mat_pin_swatch_cloth) matByName.mat_pin_swatch_cloth.color.set(p.cloth);
    if (matByName.mat_pin_swatch_stitch) matByName.mat_pin_swatch_stitch.color.set(p.stitch);
    if (matByName.mat_pin_clasp_gem) {
      matByName.mat_pin_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_pin_clasp_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_pin_clasp_gem, gHex, 1.35);
    }
  });

  // 1. Helical Spring Coil (-X end)
  const coilPts = [];
  const coilSteps = 36;
  const startAng = -Math.PI * 0.5;
  const endAng = Math.PI * 2.5;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const ang = startAng + (endAng - startAng) * t;
    const cx = L.coilCenterX + Math.cos(ang) * L.rCoil;
    const cy = L.coilCenterY + Math.sin(ang) * L.rCoil;
    const cz = (-0.5 + t) * L.coilPitch;
    coilPts.push([cx, cy, cz]);
  }
  const coilGeo = makeTaperedTube(coilPts, L.rWire, 42, 12, { capEnds: true });
  const coilMesh = markNamedPart(makeMesh('pin_spring_coil', coilGeo, matBrass));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // Sculpted central coil core hub & twin domed pivot end-caps
  const rHub = L.rCoil - L.rWire * 0.72;
  const hubHalfZ = L.coilPitch * 0.5 + L.rWire * 0.72;
  const hubGeo = makeLatheProfile([
    [0, -hubHalfZ],
    [rHub * 0.78, -hubHalfZ],
    [rHub, -hubHalfZ * 0.78],
    [rHub * 0.92, -hubHalfZ * 0.28],
    [rHub * 0.92, hubHalfZ * 0.28],
    [rHub, hubHalfZ * 0.78],
    [rHub * 0.78, hubHalfZ],
    [0, hubHalfZ]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('pin_coil_hub', hubGeo, matTrim));
  hubMesh.rotation.x = Math.PI * 0.5;
  hubMesh.position.set(L.coilCenterX, L.coilCenterY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rHub * 0.64, 0],
    [rHub * 0.68, 0.010 * S],
    [rHub * 0.44, 0.022 * S],
    [0, 0.026 * S]
  ], 14));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const cap = makeMesh(`pin_coil_cap_${tag}`, capGeo, matBrassDark);
    cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    cap.position.set(L.coilCenterX, L.coilCenterY, sz * (hubHalfZ - 0.004 * S));
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 2. Lower Fixed Spine Bar + Turned Ferrules
  const spineEndX = L.claspX + L.claspLen * 0.12;
  const spinePts = [
    [L.coilCenterX - 0.008 * S, L.spineY, -L.coilPitch * 0.5],
    [L.coilCenterX + L.rCoil * 0.85, L.spineY, -L.coilPitch * 0.22],
    [L.coilCenterX + L.rCoil * 1.65, L.spineY, 0],
    [spineEndX, L.spineY, 0]
  ];
  const spineGeo = makeTaperedTube(spinePts, L.rWire, 26, 12, { capEnds: true });
  const spineMesh = markNamedPart(makeMesh('pin_lower_spine', spineGeo, matBrass));
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S],
    [L.rWire * 1.32, -0.024 * S],
    [L.rWire * 1.48, -0.010 * S],
    [L.rWire * 1.48, 0.010 * S],
    [L.rWire * 1.32, 0.024 * S],
    [0, 0.024 * S]
  ], 14));
  const collarLX = L.coilCenterX + L.rCoil * 1.85;
  const collarRX = L.claspX - L.claspLen * 0.54;
  for (const [tag, cx] of [['l', collarLX], ['r', collarRX]]) {
    const collar = makeMesh(`pin_spine_collar_${tag}`, collarGeo, matBrassDark);
    collar.rotation.z = -Math.PI * 0.5;
    collar.position.set(cx, L.spineY, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 3. Folded Brass Clasp Head (+X end, open upper-left catch throat for zero-clipping needle swing)
  // Rear nose spine wall (encloses +X nose and bottom -Y cradle)
  const claspSpineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.claspLen * 0.42, 0.006 * S],
    [L.claspLen * 0.38, 0.006 * S],
    [L.claspLen * 0.52, L.claspH * 0.28],
    [L.claspLen * 0.50, L.claspH * 0.78],
    [L.claspLen * 0.30, L.claspH * 0.98],
    [L.claspLen * 0.14, L.claspH * 0.94],
    [L.claspLen * 0.24, L.claspH * 0.66],
    [L.claspLen * 0.22, L.spineY + L.rWire * 1.35],
    [-L.claspLen * 0.42, L.spineY + L.rWire * 1.25]
  ], L.claspHalfD * 2 - 0.012 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const claspSpine = markNamedPart(makeMesh('pin_clasp_spine', claspSpineGeo, matBrassDark));
  claspSpine.position.set(L.claspX, 0, 0);
  animGroup.add(claspSpine);
  claspSpineGeo.dispose();

  // Front & Back Sculpted Cheek Flanges (create a true hollow U-channel around the needle tip)
  const cheekPts = [
    [-L.claspLen * 0.46, 0.014 * S],
    [L.claspLen * 0.36, 0.014 * S],
    [L.claspLen * 0.50, L.claspH * 0.32],
    [L.claspLen * 0.46, L.claspH * 0.82],
    [L.claspLen * 0.22, L.claspH],
    [-L.claspLen * 0.14, L.claspH * 0.96],
    [-L.claspLen * 0.38, L.claspH * 0.76],
    [-L.claspLen * 0.48, L.claspH * 0.42]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    cheekPts, L.cheekThick, 0.006 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }
  ));
  let claspCheekF = null;
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const cheek = markNamedPart(makeMesh(`pin_clasp_cheek_${tag}`, cheekGeo, matBrass));
    cheek.position.set(L.claspX, 0, sz * (L.claspHalfD - L.cheekThick * 0.5));
    animGroup.add(cheek);
    if (sz > 0) claspCheekF = cheek;
  }
  cheekGeo.dispose();

  // Flat-bottom resting plinth foot & lower needle keeper lip
  const claspFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.claspLen * 0.92, 0.026 * S, L.claspHalfD * 2.15, 0.008 * S, 2, L.smoothVal
  ));
  const claspFoot = markNamedPart(makeMesh('pin_clasp_foot', claspFootGeo, matTrim));
  claspFoot.position.set(L.claspX - L.claspLen * 0.04, 0.013 * S, 0);
  animGroup.add(claspFoot);
  claspFootGeo.dispose();

  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.claspLen * 0.44, 0.028 * S, L.claspHalfD * 1.42, 0.008 * S, 2, L.smoothVal
  ));
  const keeper = makeMesh('pin_clasp_keeper', keeperGeo, matBrassDark);
  keeper.position.set(L.claspX - L.claspLen * 0.14, L.needleY - L.rWire * 1.72, 0);
  animGroup.add(keeper);
  keeperGeo.dispose();

  // Front & Back Decorative Cartouche Badges, Rivets & Glowing Enamel Locking Studs
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.claspLen * 0.54, L.claspH * 0.34, 0.014 * S, 0.006 * S, 2, L.smoothVal
  ));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const outerZ = sz * (L.claspHalfD + 0.006 * S);
    const badge = makeMesh(`pin_clasp_badge_${tag}`, badgeGeo, matBrassDark);
    badge.position.set(L.claspX + L.claspLen * 0.02, L.claspH * 0.34, outerZ);
    animGroup.add(badge);

    const gem = markNamedPart(makeMesh(`pin_clasp_gem_${tag}`, gemGeo, matGem, false));
    gem.position.set(L.claspX + L.claspLen * 0.18, L.claspH * 0.72, outerZ + sz * 0.010 * S);
    gem.scale.set(1.0, 1.0, 0.65);
    animGroup.add(gem);

    for (const [ri, rx, ry] of [[1, -0.30, 0.22], [2, 0.30, 0.22]]) {
      const rivet = makeMesh(`pin_clasp_rivet_${tag}_${ri}`, rivetGeo, matBrass);
      rivet.position.set(L.claspX + rx * L.claspLen, ry * L.claspH, outerZ + sz * 0.006 * S);
      animGroup.add(rivet);
    }
  }
  badgeGeo.dispose();
  gemGeo.dispose();
  rivetGeo.dispose();

  // Maker's Hallmark Decal on Front Clasp Cheek (+Z)
  const matHallmarkDecal = makeCanvasDecal('mat_pin_hallmark_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3C2812';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8BE66';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#C49238';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO.1 BRASS', w * 0.5, h * 0.44, w - 44);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#D9A74A';
    ctx2d.fillText('TAILOR GUILD', w * 0.5, h * 0.74, w - 48);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });
  if (claspCheekF) {
    mountSurfaceDecal('pin_clasp_decal', claspCheekF, matHallmarkDecal, [L.claspLen * 0.48, L.claspH * 0.28], {
      face: '+z',
      offsetUV: [L.claspLen * 0.02, -L.claspH * 0.16],
      surfaceOffset: 0.015 * S,
      parent: animGroup
    });
  }

  // 4. Articulated Upper Hinged Pin Needle Arm (Zeroed Rest Pose lever_pivot -> lever_open_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.coilCenterX, L.coilCenterY, 0], {
    role: 'pin_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 56] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, openAmount * 0.92] });

  const tipLen = 0.145 * S;
  const shaftEndX = Math.max(L.rCoil * 2.1, L.needleLen - tipLen);
  const needlePts = [
    [-0.008 * S, L.rCoil, L.coilPitch * 0.5],
    [L.rCoil * 0.85, L.rCoil, L.coilPitch * 0.22],
    [L.rCoil * 1.65, L.rCoil, 0],
    [shaftEndX + 0.012 * S, L.rCoil, 0]
  ];
  const needleArmGeo = makeTaperedTube(needlePts, L.rWire * 0.96, 26, 12, { capEnds: true });
  const needleArm = markNamedPart(makeMesh('pin_needle_arm', needleArmGeo, matBrass));
  leverOffset.add(needleArm);
  needleArmGeo.dispose();

  const needleCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.020 * S],
    [L.rWire * 1.26, -0.020 * S],
    [L.rWire * 1.40, 0],
    [L.rWire * 1.26, 0.020 * S],
    [0, 0.020 * S]
  ], 14));
  const needleCollar = makeMesh('pin_needle_collar', needleCollarGeo, matBrassDark);
  needleCollar.rotation.z = -Math.PI * 0.5;
  needleCollar.position.set(L.rCoil * 1.82, L.rCoil, 0);
  leverOffset.add(needleCollar);
  needleCollarGeo.dispose();

  // Burnished Steel Tapered Needle Tip (+Y lathe rotated -90 deg Z -> +X)
  const tipGeo = makeLatheProfile([
    [0, 0],
    [L.rWire * 0.96, 0],
    [L.rWire * 0.92, tipLen * 0.22],
    [L.rWire * 0.58, tipLen * 0.62],
    [L.rWire * 0.16, tipLen * 0.94],
    [0, tipLen]
  ], 14);
  const needleTip = markNamedPart(makeMesh('pin_needle_tip', tipGeo, matSteel));
  needleTip.rotation.z = -Math.PI * 0.5;
  needleTip.position.set(shaftEndX, L.rCoil, 0);
  leverOffset.add(needleTip);
  tipGeo.dispose();

  // 5. Optional Threaded Tailor's Fabric Swatch & Vintage Button (structure knob)
  if (hasFabricSwatch) {
    const swatchW = Math.min(0.36 * S, (collarRX - collarLX) * 0.62);
    const swatchH = 0.044 * S;
    const swatchD = 0.22 * S;
    const swatchX = (collarLX + collarRX) * 0.5 - 0.02 * S;

    const swatchGeo = makeSubdividedSheet(swatchW, swatchD, 0.018 * S, {
      segX: 12, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.04,
      curveZ: 0.012 * S, pleatAmp: 0.005 * S, pleatCount: 3, centered: true
    });
    const swatchMesh = markNamedPart(makeMesh('pin_fabric_swatch', swatchGeo, matCloth));
    swatchMesh.rotation.x = Math.PI * 0.5;
    swatchMesh.position.set(swatchX, L.spineY - L.rWire * 0.25, 0.02 * S);
    animGroup.add(swatchMesh);
    swatchGeo.dispose();

    // Folded cloth collar wrapping cleanly around the lower spine bar
    const wrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      swatchW * 0.94, L.rWire * 2.45, L.rWire * 2.75, 0.012 * S, 2, L.smoothVal
    ));
    const wrapMesh = makeMesh('pin_fabric_wrap', wrapGeo, matCloth);
    wrapMesh.position.set(swatchX, L.spineY + 0.004 * S, 0);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    // Contrasting stitched hem piping along front and rear swatch edges
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
      const stitchPts = [
        [swatchX - swatchW * 0.46, L.spineY - L.rWire * 0.12, 0.02 * S + sz * (swatchD * 0.44)],
        [swatchX, L.spineY - L.rWire * 0.02, 0.02 * S + sz * (swatchD * 0.45)],
        [swatchX + swatchW * 0.46, L.spineY - L.rWire * 0.12, 0.02 * S + sz * (swatchD * 0.44)]
      ];
      const stitchGeo = makeTaperedTube(stitchPts, 0.0055 * S, 12, 6, { capEnds: true });
      const stitch = makeMesh(`pin_fabric_stitch_${tag}`, stitchGeo, matStitch);
      animGroup.add(stitch);
      stitchGeo.dispose();
    }

    // Chunky vintage tailor's button pinned onto the front corner of the swatch
    const rButton = 0.036 * S;
    const buttonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rButton, 0],
      [rButton, 0.014 * S],
      [rButton * 0.78, 0.016 * S],
      [rButton * 0.72, 0.010 * S],
      [0, 0.010 * S]
    ], 14));
    const buttonMesh = markNamedPart(makeMesh('pin_fabric_button', buttonGeo, matBrassDark));
    buttonMesh.position.set(swatchX + swatchW * 0.24, swatchH * 0.56, 0.068 * S);
    animGroup.add(buttonMesh);
    buttonGeo.dispose();

    const threadXGeo = makeTaperedTube([
      [swatchX + swatchW * 0.24 - 0.012 * S, swatchH * 0.84, 0.068 * S - 0.012 * S],
      [swatchX + swatchW * 0.24 + 0.012 * S, swatchH * 0.84, 0.068 * S + 0.012 * S]
    ], 0.004 * S, 6, 6, { capEnds: true });
    const threadX = makeMesh('pin_button_thread', threadXGeo, matStitch);
    animGroup.add(threadX);
    threadXGeo.dispose();

    const matLabelDecal = makeCanvasDecal('mat_pin_swatch_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5E7CC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#8F3B3B';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#4A2C1D';
      ctx2d.font = 'bold 24px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FINE WOOL', w * 0.5, h * 0.52, w - 24);
    }, { width: 128, height: 64, roughness: 0.78, metalness: 0.02 });
    mountSurfaceDecal('pin_fabric_label', swatchMesh, matLabelDecal, [swatchW * 0.42, swatchD * 0.26], {
      face: '+y',
      offsetUV: [-swatchW * 0.16, -swatchD * 0.22],
      surfaceOffset: 0.008 * S,
      parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.coilCenterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', leverOffset, [L.needleLen * 0.5, L.rCoil + L.rWire, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.claspX + L.claspLen * 0.18, L.claspH * 0.72, L.claspHalfD + 0.028 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_pin_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_pin_needle',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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