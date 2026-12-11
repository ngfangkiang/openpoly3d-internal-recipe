// Asset: weaving_loom_tabletop | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'weaving_loom_tabletop',
  name: 'Tabletop Weaving Loom',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'crafting_station', 'hinged_mechanism', 'customizable_colorway'],
  sceneTags: ['crafting', 'loom', 'weaving', 'textile', 'artisan', 'wood', 'tabletop', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of woven cloth bed for small craft items or status effects',
    top_stack: 'Top center of castle arch beam for small decorative props or yarn skeins',
    slot_1: 'Front-left work rest for handheld weaving tools or extra bobbins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'nordic_birch', 'walnut_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    loomWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 0.98,
      step: 0.06
    },
    hasYarnTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    beaterPosition: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Oak Loom',
      values: { colorway: 'artisan_oak', accentColor: '', loomWidth: 0.76, hasYarnTray: true, beaterPosition: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Frame',
      values: { colorway: 'nordic_birch', accentColor: '', loomWidth: 0.56, hasYarnTray: false, beaterPosition: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Master Studio Loom',
      values: { colorway: 'walnut_indigo', accentColor: '', loomWidth: 0.98, hasYarnTray: true, beaterPosition: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Workshop',
      values: { colorway: 'walnut_indigo', accentColor: '#FF9E2C', loomWidth: 0.82, hasYarnTray: true, beaterPosition: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Loom',
      values: { colorway: 'nordic_birch', accentColor: '#C93B4B', loomWidth: 0.92, hasYarnTray: false, beaterPosition: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_spinning_wheel',
    'yarn_basket_assorted',
    'tailor_sewing_kit_box',
    'dyed_fabric_bolt_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeCogPoints,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'nordic_birch', 'walnut_indigo'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const loomWidth = clamp(options.loomWidth, 0.56, 0.98, 0.76);
  const hasYarnTray = options.hasYarnTray !== undefined ? Boolean(options.hasYarnTray) : true;
  const beaterPosition = clamp(options.beaterPosition, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, loomWidth, hasYarnTray, beaterPosition, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    artisan_oak:   { wood: '#9C6B3F', darkWood: '#6E4726', cloth: '#C93B4B', yarnA: '#E2C285', yarnB: '#2F6FD6', yarnC: '#3B8C5A', brass: '#D4A24C', iron: '#3A414A', lamp: '#FF9E2C' },
    nordic_birch:  { wood: '#D2B084', darkWood: '#9A7852', cloth: '#3B8C5A', yarnA: '#FFF6E5', yarnB: '#C93B4B', yarnC: '#D4A24C', brass: '#C99B4E', iron: '#4B535E', lamp: '#FFB84D' },
    walnut_indigo: { wood: '#5E3E29', darkWood: '#3D2618', cloth: '#2F6FD6', yarnA: '#F4C6A8', yarnB: '#D4A24C', yarnC: '#C93B4B', brass: '#E0B254', iron: '#2F3540', lamp: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const lampHex = pal.lamp;

  const S = scaleVal;
  const frameW = loomWidth * S;
  const frameD = 0.68 * S;
  const halfW = frameW * 0.5;
  const halfD = frameD * 0.5;
  const railT = 0.044 * S;
  const innerW = frameW - railT * 2;
  const sideH = 0.22 * S;
  const castleZ = -0.02 * S;
  const castlePostW = 0.048 * S;
  const castlePostD = 0.072 * S;
  const castleH = 0.34 * S;
  const castleTopY = sideH + castleH;
  const beamY = 0.145 * S;
  const frontBeamZ = halfD - 0.075 * S;
  const rearBeamZ = -halfD + 0.075 * S;
  const breastBeamY = sideH + 0.018 * S;
  const breastBeamZ = halfD - 0.032 * S;
  const backBeamY = sideH + 0.018 * S;
  const backBeamZ = -halfD + 0.032 * S;
  const rBeam = 0.028 * S;
  const rClothRoll = 0.044 * S;
  const rWarpRoll = 0.048 * S;
  const rRatchet = 0.064 * S;
  const clothW = innerW - 0.056 * S;
  const fellZ = 0.145 * S;
  const clothLen = breastBeamZ - fellZ;
  const beaterPivotY = 0.095 * S;
  const beaterPivotZ = castleZ + 0.032 * S;
  const beaterW = innerW - 0.024 * S;
  const beaterH = 0.31 * S;
  const shuttleY = breastBeamY - 0.008 * S;
  const shuttleZ = fellZ - 0.048 * S;
  const shuttleLen = Math.min(0.24 * S, innerW * 0.44);
  const shuttleTravel = Math.max(0.06 * S, innerW * 0.32 - shuttleLen * 0.35);
  const trayW = 0.155 * S;
  const trayD = 0.34 * S;
  const trayH = 0.072 * S;
  const trayGap = 0.018 * S;
  const trayCenterX = halfW + trayGap + trayW * 0.5;
  const trayCenterZ = 0.06 * S;
  const rSpool = 0.028 * S;
  const rLampShade = 0.046 * S;
  const rBulb = 0.018 * S;

  const L = strictLayout({
    S, frameW, frameD, halfW, halfD, railT, innerW, sideH,
    castleZ, castlePostW, castlePostD, castleH, castleTopY,
    beamY, frontBeamZ, rearBeamZ, breastBeamY, breastBeamZ, backBeamY, backBeamZ,
    rBeam, rClothRoll, rWarpRoll, rRatchet,
    clothW, fellZ, clothLen,
    beaterPivotY, beaterPivotZ, beaterW, beaterH,
    shuttleY, shuttleZ, shuttleLen, shuttleTravel,
    trayW, trayD, trayH, trayGap, trayCenterX, trayCenterZ,
    rSpool, rLampShade, rBulb, hasYarnTray
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_loom_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matDarkWood = makeMat('mat_loom_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matCloth = makeMat('mat_loom_cloth', 'cloth_accent', {
    color: clothHex, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matYarnA = makeMat('mat_loom_yarn_a', 'cloth_accent', {
    color: pal.yarnA, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matYarnB = makeMat('mat_loom_yarn_b', 'cloth_accent', {
    color: pal.yarnB, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matYarnC = makeMat('mat_loom_yarn_c', 'cloth_accent', {
    color: pal.yarnC, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_loom_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_loom_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
  });
  const matBulb = makeMat('mat_loom_bulb', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.15,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const cHex = rHex(applied.accentColor, p.cloth);
    const lHex = p.lamp;
    if (matByName.mat_loom_wood) matByName.mat_loom_wood.color.set(p.wood);
    if (matByName.mat_loom_dark_wood) matByName.mat_loom_dark_wood.color.set(p.darkWood);
    if (matByName.mat_loom_cloth) matByName.mat_loom_cloth.color.set(cHex);
    if (matByName.mat_loom_yarn_a) matByName.mat_loom_yarn_a.color.set(p.yarnA);
    if (matByName.mat_loom_yarn_b) matByName.mat_loom_yarn_b.color.set(p.yarnB);
    if (matByName.mat_loom_yarn_c) matByName.mat_loom_yarn_c.color.set(p.yarnC);
    if (matByName.mat_loom_brass) matByName.mat_loom_brass.color.set(p.brass);
    if (matByName.mat_loom_iron) matByName.mat_loom_iron.color.set(p.iron);
    if (matByName.mat_loom_bulb) {
      setDayEmissive(matByName.mat_loom_bulb, lHex, 0.15);
      setNightEmissive(matByName.mat_loom_bulb, lHex, 1.45);
    }
  });

  const cheekPts = [
    [-L.halfD, 0],
    [-L.halfD + 0.11 * S, 0],
    [-L.halfD + 0.16 * S, 0.042 * S],
    [L.halfD - 0.16 * S, 0.042 * S],
    [L.halfD - 0.11 * S, 0],
    [L.halfD, 0],
    [L.halfD, L.sideH - 0.02 * S],
    [L.halfD - 0.08 * S, L.sideH],
    [-L.halfD + 0.08 * S, L.sideH],
    [-L.halfD, L.sideH - 0.02 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.railT, 0.007 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.castlePostW, L.castleH + 0.035 * S, L.castlePostD, 0.010 * S, 2, smooth));
  const footPadGeo = makeRoundedBox(L.railT + 0.014 * S, 0.016 * S, 0.095 * S, 0.005 * S, 1, 2.4);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.056 * S, 0.068 * S, 0.004 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * (L.halfW - L.railT * 0.5);
    const cheek = markNamedPart(makeMesh(`loom_side_frame_${tag}`, cheekGeo, matWood));
    cheek.position.set(xPos, 0, 0);
    animGroup.add(cheek);

    const post = markNamedPart(makeMesh(`castle_post_${tag}`, postGeo, matWood));
    post.position.set(xPos, L.sideH + L.castleH * 0.5 - 0.012 * S, L.castleZ);
    animGroup.add(post);

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`foot_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matDarkWood);
      pad.position.set(xPos, 0.008 * S, sz * (L.halfD - 0.055 * S));
      animGroup.add(pad);

      const brk = makeMesh(`corner_bracket_${tag}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
      brk.position.set(sx * (L.halfW + 0.004 * S), L.sideH * 0.52, sz * (L.halfD - 0.055 * S));
      animGroup.add(brk);

      const riv = makeMesh(`frame_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      riv.position.set(sx * (L.halfW + 0.012 * S), L.sideH * 0.52, sz * (L.halfD - 0.055 * S));
      animGroup.add(riv);
    }

    const collarGeo = makeRoundedBox(L.castlePostW + 0.014 * S, 0.026 * S, L.castlePostD + 0.014 * S, 0.006 * S, 1, 2.5);
    const collar = makeMesh(`post_collar_${tag}`, collarGeo, matBrass);
    collar.position.set(xPos, L.sideH + 0.014 * S, L.castleZ);
    animGroup.add(collar);
    collarGeo.dispose();
  }
  cheekGeo.dispose(); postGeo.dispose(); footPadGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  const stretcherGeo = makeRoundedBox(L.innerW + 0.024 * S, 0.038 * S, 0.044 * S, 0.008 * S, 2, smooth);
  for (const [tag, sz] of [['front', L.halfD - 0.08 * S], ['rear', -L.halfD + 0.08 * S]]) {
    const str = makeMesh(`lower_stretcher_${tag}`, stretcherGeo, matDarkWood);
    str.position.set(0, 0.068 * S, sz);
    animGroup.add(str);
  }
  stretcherGeo.dispose();

  const guideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.024 * S, 0.032 * S, 0.038 * S, 0.009 * S, 2, smooth));
  const breastBeam = markNamedPart(makeMesh('breast_beam', guideBeamGeo, matWood));
  breastBeam.position.set(0, L.breastBeamY, L.breastBeamZ);
  animGroup.add(breastBeam);

  const backBeam = markNamedPart(makeMesh('back_beam', guideBeamGeo, matWood));
  backBeam.position.set(0, L.backBeamY, L.backBeamZ);
  animGroup.add(backBeam);
  guideBeamGeo.dispose();

  const archGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.048 * S, 0.058 * S, L.castlePostD + 0.016 * S, 0.014 * S, 2, smooth));
  const castleArch = markNamedPart(makeMesh('castle_arch', archGeo, matDarkWood));
  castleArch.position.set(0, L.castleTopY + 0.012 * S, L.castleZ);
  animGroup.add(castleArch);
  archGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.012 * S], [0.016 * S, 0.024 * S],
    [0.022 * S, 0.038 * S], [0.014 * S, 0.052 * S], [0, 0.058 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`castle_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.position.set(sx * (L.halfW - L.railT * 0.5), L.castleTopY + 0.036 * S, L.castleZ);
    animGroup.add(fin);
  }
  finialGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_loom_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2614';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER LOOM', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('makers_plaque_decal', castleArch, matPlaqueDecal, [0.18 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const beamHalfLen = L.halfW + 0.028 * S;
  const beamCoreGeo = makeLatheProfile([
    [0, -beamHalfLen], [L.rBeam * 0.72, -beamHalfLen], [L.rBeam, -beamHalfLen + 0.014 * S],
    [L.rBeam, beamHalfLen - 0.014 * S], [L.rBeam * 0.72, beamHalfLen], [0, beamHalfLen]
  ], 14);
  const clothRollGeo = makeLatheProfile([
    [0, -L.clothW * 0.5], [L.rClothRoll * 0.85, -L.clothW * 0.5],
    [L.rClothRoll, -L.clothW * 0.44], [L.rClothRoll * 1.03, 0],
    [L.rClothRoll, L.clothW * 0.44], [L.rClothRoll * 0.85, L.clothW * 0.5], [0, L.clothW * 0.5]
  ], 16);
  const warpRollGeo = makeLatheProfile([
    [0, -L.clothW * 0.5], [L.rWarpRoll * 0.85, -L.clothW * 0.5],
    [L.rWarpRoll, -L.clothW * 0.44], [L.rWarpRoll * 1.04, 0],
    [L.rWarpRoll, L.clothW * 0.44], [L.rWarpRoll * 0.85, L.clothW * 0.5], [0, L.clothW * 0.5]
  ], 16);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rRatchet, L.rRatchet * 0.78, 0.46),
    0.016 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.075 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  const crankKnobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.015 * S, 0.022 * S], [0.013 * S, 0.044 * S], [0, 0.048 * S]
  ], 10);

  const clothBeamPivot = markNamedPart(mountPivotAtLocal('cloth_beam_pivot', animGroup, [0, L.beamY, L.frontBeamZ], {
    role: 'beam_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
  }));
  const clothBeamShaft = makeMesh('cloth_beam_shaft', beamCoreGeo, matDarkWood);
  clothBeamShaft.rotation.z = Math.PI * 0.5;
  clothBeamPivot.add(clothBeamShaft);
  const clothRollMesh = markNamedPart(makeMesh('cloth_beam_roll', clothRollGeo, matCloth));
  clothRollMesh.rotation.z = Math.PI * 0.5;
  clothBeamPivot.add(clothRollMesh);
  const frontRatchet = markNamedPart(makeMesh('ratchet_gear_front', ratchetGeo, matBrass));
  frontRatchet.position.set(-L.halfW - 0.014 * S, 0, 0);
  clothBeamPivot.add(frontRatchet);
  const frontCrank = makeMesh('crank_arm_front', crankArmGeo, matIron);
  frontCrank.position.set(-L.halfW - 0.032 * S, 0.028 * S, 0);
  clothBeamPivot.add(frontCrank);
  const frontKnob = makeMesh('crank_knob_front', crankKnobGeo, matWood);
  frontKnob.rotation.z = Math.PI * 0.5;
  frontKnob.position.set(-L.halfW - 0.036 * S, 0.056 * S, 0);
  clothBeamPivot.add(frontKnob);

  const warpBeamPivot = markNamedPart(mountPivotAtLocal('warp_beam_pivot', animGroup, [0, L.beamY, L.rearBeamZ], {
    role: 'beam_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
  }));
  const warpBeamShaft = makeMesh('warp_beam_shaft', beamCoreGeo, matDarkWood);
  warpBeamShaft.rotation.z = Math.PI * 0.5;
  warpBeamPivot.add(warpBeamShaft);
  const warpRollMesh = markNamedPart(makeMesh('warp_beam_roll', warpRollGeo, matYarnA));
  warpRollMesh.rotation.z = Math.PI * 0.5;
  warpBeamPivot.add(warpRollMesh);
  const rearRatchet = markNamedPart(makeMesh('ratchet_gear_rear', ratchetGeo, matBrass));
  rearRatchet.position.set(-L.halfW - 0.014 * S, 0, 0);
  warpBeamPivot.add(rearRatchet);
  const rearCrank = makeMesh('crank_arm_rear', crankArmGeo, matIron);
  rearCrank.position.set(-L.halfW - 0.032 * S, -0.028 * S, 0);
  warpBeamPivot.add(rearCrank);
  const rearKnob = makeMesh('crank_knob_rear', crankKnobGeo, matWood);
  rearKnob.rotation.z = Math.PI * 0.5;
  rearKnob.position.set(-L.halfW - 0.036 * S, -0.056 * S, 0);
  warpBeamPivot.add(rearKnob);

  beamCoreGeo.dispose(); clothRollGeo.dispose(); warpRollGeo.dispose();
  ratchetGeo.dispose(); crankArmGeo.dispose(); crankKnobGeo.dispose();

  const pawlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.062 * S, 0.004 * S, 1, 2.5));
  for (const [pTag, pz] of [['front', L.frontBeamZ - 0.052 * S], ['rear', L.rearBeamZ + 0.052 * S]]) {
    const pawl = makeMesh(`ratchet_pawl_${pTag}`, pawlGeo, matIron);
    pawl.position.set(-L.halfW - 0.014 * S, L.beamY + L.rRatchet + 0.004 * S, pz);
    pawl.rotation.x = pTag === 'front' ? -0.18 : 0.18;
    animGroup.add(pawl);
  }
  pawlGeo.dispose();

  const clothDeckGeo = makeRoundedBox(L.clothW, 0.014 * S, L.clothLen, 0.005 * S, 1, 2.4);
  const clothDeck = markNamedPart(makeMesh('woven_cloth_panel', clothDeckGeo, matCloth));
  clothDeck.position.set(0, L.breastBeamY + 0.012 * S, L.fellZ + L.clothLen * 0.5);
  animGroup.add(clothDeck);
  clothDeckGeo.dispose();

  const clothFrontDropGeo = makeRoundedBox(L.clothW, L.breastBeamY - L.beamY + 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const clothFrontDrop = makeMesh('woven_cloth_front_drop', clothFrontDropGeo, matCloth);
  clothFrontDrop.position.set(0, (L.breastBeamY + L.beamY) * 0.5, L.breastBeamZ - 0.014 * S);
  clothFrontDrop.rotation.x = 0.28;
  animGroup.add(clothFrontDrop);
  clothFrontDropGeo.dispose();

  const matTapestryDecal = makeCanvasDecal('mat_loom_tapestry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = clothHex;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.yarnA;
    for (let y = 18; y < h; y += 44) {
      ctx2d.fillRect(0, y, w, 10);
    }
    ctx2d.fillStyle = pal.yarnB;
    for (let y = 34; y < h; y += 88) {
      ctx2d.fillRect(0, y, w, 16);
    }
    ctx2d.fillStyle = pal.yarnC;
    for (let x = 24; x < w; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h * 0.38);
      ctx2d.lineTo(x + 16, h * 0.52);
      ctx2d.lineTo(x, h * 0.66);
      ctx2d.lineTo(x - 16, h * 0.52);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(255,246,229,0.45)';
    ctx2d.lineWidth = 3;
    for (let x = 12; x < w; x += 24) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
  }, { width: 512, height: 256, roughness: 0.86, metalness: 0.0 });
  mountSurfaceDecal('tapestry_pattern_decal', clothDeck, matTapestryDecal, [L.clothW * 0.94, L.clothLen * 0.90], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const warpCount = 8;
  for (let i = 0; i < warpCount; i++) {
    const u = (i / (warpCount - 1)) - 0.5;
    const wx = u * (L.clothW * 0.90);
    const isUpper = i % 2 === 0;
    const midY = L.breastBeamY + (isUpper ? 0.048 * S : -0.022 * S);
    makeStrutBetween(
      `warp_front_${i + 1}`,
      [wx, L.breastBeamY + 0.012 * S, L.fellZ],
      [wx, midY, L.castleZ],
      0.0032 * S,
      isUpper ? matYarnA : matYarnB,
      { embed: 0.004 * S, radialSeg: 6, shadow: false, parent: animGroup }
    );
    makeStrutBetween(
      `warp_rear_${i + 1}`,
      [wx, midY, L.castleZ],
      [wx, L.backBeamY + 0.014 * S, L.backBeamZ],
      0.0032 * S,
      isUpper ? matYarnA : matYarnB,
      { embed: 0.004 * S, radialSeg: 6, shadow: false, parent: animGroup }
    );
  }

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.beaterPivotY, L.beaterPivotZ], {
    role: 'beater_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-22, 24] },
    defaultOpenRatio: beaterPosition
  }));
  const beaterRotX = (-0.24 + beaterPosition * 0.48);
  const beaterOffset = makeOffsetGroup(leverPivot, 'beater_offset', { rot: [beaterRotX, 0, 0] });

  const swordGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.beaterH, 0.032 * S, 0.007 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const sword = makeMesh(`beater_sword_${sx > 0 ? 'l' : 'r'}`, swordGeo, matWood);
    sword.position.set(sx * (L.beaterW * 0.5 - 0.014 * S), L.beaterH * 0.5, 0);
    beaterOffset.add(sword);
  }
  swordGeo.dispose();

  const beaterTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beaterW + 0.016 * S, 0.038 * S, 0.044 * S, 0.010 * S, 2, smooth));
  const beaterTop = markNamedPart(makeMesh('beater_top_bar', beaterTopGeo, matDarkWood));
  beaterTop.position.set(0, L.beaterH - 0.012 * S, 0);
  beaterOffset.add(beaterTop);
  beaterTopGeo.dispose();

  const beaterBotGeo = makeRoundedBox(L.beaterW, 0.028 * S, 0.036 * S, 0.007 * S, 1, 2.5);
  const beaterBot = makeMesh('beater_bot_bar', beaterBotGeo, matDarkWood);
  beaterBot.position.set(0, L.beaterH * 0.24, 0);
  beaterOffset.add(beaterBot);
  beaterBotGeo.dispose();

  const dentCount = 9;
  const dentH = L.beaterH * 0.72;
  const dentGeo = makeRoundedBox(0.006 * S, dentH, 0.016 * S, 0.002 * S, 1, 2.2);
  for (let d = 0; d < dentCount; d++) {
    const du = (d / (dentCount - 1)) - 0.5;
    const dent = makeMesh(`reed_dent_${d + 1}`, dentGeo, matBrass);
    dent.position.set(du * (L.beaterW - 0.072 * S), L.beaterH * 0.60, 0);
    beaterOffset.add(dent);
  }
  dentGeo.dispose();

  const shuttlePivot = markNamedPart(mountPivotAtLocal('drawer_shuttle_pivot', animGroup, [0, L.shuttleY, L.shuttleZ], {
    role: 'shuttle_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['x'],
    slideAxis: [1, 0, 0],
    limitsMeters: { x: [-L.shuttleTravel, L.shuttleTravel] },
    defaultOpenRatio: beaterPosition
  }));
  const shuttleSlideX = (beaterPosition - 0.5) * 2 * L.shuttleTravel;
  const shuttleOffset = makeOffsetGroup(shuttlePivot, 'shuttle_slide_offset', [0, 0, 0], [shuttleSlideX, 0, 0]);

  const shHalf = L.shuttleLen * 0.5;
  const shuttlePts = [
    [-shHalf, 0],
    [-shHalf * 0.52, -0.022 * S],
    [shHalf * 0.52, -0.022 * S],
    [shHalf, 0],
    [shHalf * 0.52, 0.022 * S],
    [-shHalf * 0.52, 0.022 * S]
  ];
  const shuttleBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shuttlePts, 0.020 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const shuttleBody = markNamedPart(makeMesh('boat_shuttle_body', shuttleBodyGeo, matDarkWood));
  shuttleBody.position.set(0, 0, 0);
  shuttleOffset.add(shuttleBody);
  shuttleBodyGeo.dispose();

  const quillHalf = shHalf * 0.44;
  const quillGeo = makeLatheProfile([
    [0, -quillHalf], [0.006 * S, -quillHalf], [0.014 * S, -quillHalf * 0.65],
    [0.016 * S, 0], [0.014 * S, quillHalf * 0.65], [0.006 * S, quillHalf], [0, quillHalf]
  ], 10);
  const shuttleQuill = makeMesh('boat_shuttle_bobbin', quillGeo, matYarnC);
  shuttleQuill.rotation.z = Math.PI * 0.5;
  shuttleQuill.position.set(0, 0.011 * S, 0);
  shuttleOffset.add(shuttleQuill);
  quillGeo.dispose();

  const lampAnchorX = -(L.halfW - L.railT * 0.5);
  const lampClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.castlePostW + 0.018 * S, 0.044 * S, L.castlePostD + 0.018 * S, 0.006 * S, 1, 2.5));
  const lampClamp = markNamedPart(makeMesh('craft_lamp_clamp', lampClampGeo, matBrass));
  lampClamp.position.set(lampAnchorX, L.castleTopY - 0.055 * S, L.castleZ);
  animGroup.add(lampClamp);
  lampClampGeo.dispose();

  const lampNeckPts = [
    [lampAnchorX, L.castleTopY - 0.045 * S, L.castleZ],
    [lampAnchorX - 0.032 * S, L.castleTopY + 0.048 * S, L.castleZ + 0.025 * S],
    [lampAnchorX + 0.022 * S, L.castleTopY + 0.115 * S, L.castleZ + 0.095 * S],
    [lampAnchorX + 0.085 * S, L.castleTopY + 0.088 * S, L.castleZ + 0.145 * S]
  ];
  const lampNeckGeo = makeTaperedTube(lampNeckPts, [0.010 * S, 0.009 * S, 0.008 * S, 0.009 * S], 14, 8);
  const lampNeck = makeMesh('craft_lamp_neck', lampNeckGeo, matBrass);
  animGroup.add(lampNeck);
  lampNeckGeo.dispose();

  const shadeGeo = makeLatheProfile([
    [0, 0.048 * S], [0.015 * S, 0.046 * S], [0.028 * S, 0.028 * S],
    [L.rLampShade, 0], [L.rLampShade - 0.006 * S, 0], [0.022 * S, 0.025 * S], [0, 0.036 * S]
  ], 14);
  const lampShade = markNamedPart(makeMesh('craft_lamp_shade', shadeGeo, matIron));
  const shadePos = [lampAnchorX + 0.092 * S, L.castleTopY + 0.052 * S, L.castleZ + 0.155 * S];
  lampShade.position.set(shadePos[0], shadePos[1], shadePos[2]);
  lampShade.rotation.set(0.32, 0, 0.35);
  animGroup.add(lampShade);
  shadeGeo.dispose();

  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);
  const lampBulb = markNamedPart(makeMesh('craft_lamp_bulb', bulbGeo, matBulb, false));
  lampBulb.position.set(shadePos[0] + 0.006 * S, shadePos[1] + 0.014 * S, shadePos[2] + 0.006 * S);
  animGroup.add(lampBulb);
  bulbGeo.dispose();

  if (L.hasYarnTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.68, 0.007 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('yarn_caddy_tray', trayGeo, matWood));
    trayMesh.position.set(L.trayCenterX, L.trayH * 0.5, L.trayCenterZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const cleatGeo = makeRoundedBox(L.trayGap + 0.026 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.4);
    for (const cz of [-0.095 * S, 0.095 * S]) {
      const cleat = makeMesh(`tray_cleat_${cz > 0 ? 'f' : 'b'}`, cleatGeo, matBrass);
      cleat.position.set(L.halfW + L.trayGap * 0.5, 0.044 * S, L.trayCenterZ + cz);
      animGroup.add(cleat);
    }
    cleatGeo.dispose();

    const spoolMats = [matYarnA, matYarnB, matYarnC];
    const spoolGeo = makeLatheProfile([
      [0, 0], [L.rSpool, 0], [L.rSpool, 0.010 * S], [L.rSpool * 0.88, 0.014 * S],
      [L.rSpool * 0.96, 0.046 * S], [L.rSpool * 0.88, 0.078 * S],
      [L.rSpool, 0.082 * S], [L.rSpool, 0.092 * S], [0, 0.092 * S]
    ], 12);
    const spoolCapGeo = makeLatheProfile([
      [0, 0], [L.rSpool * 0.92, 0], [L.rSpool * 0.92, 0.009 * S], [0, 0.009 * S]
    ], 12);
    const trayFloorY = L.trayH * 0.30;

    for (let si = 0; si < 3; si++) {
      const sz = L.trayCenterZ - 0.095 * S + si * 0.095 * S;
      const sx = L.trayCenterX + (si === 1 ? 0.012 * S : -0.008 * S);
      const spool = markNamedPart(makeMesh(`yarn_spool_${si + 1}`, spoolGeo, spoolMats[si]));
      spool.position.set(sx, trayFloorY, sz);
      spool.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI, (rand() - 0.5) * 0.05);
      animGroup.add(spool);

      const capTop = makeMesh(`yarn_spool_cap_${si + 1}`, spoolCapGeo, matDarkWood);
      capTop.position.set(sx, trayFloorY + 0.088 * S, sz);
      animGroup.add(capTop);
    }
    spoolGeo.dispose();
    spoolCapGeo.dispose();

    const combHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.095 * S, 0.068 * S, 0.005 * S, 1, 2.4));
    const combMesh = markNamedPart(makeMesh('weaving_comb_tool', combHandleGeo, matDarkWood));
    combMesh.position.set(L.trayCenterX + 0.044 * S, trayFloorY + 0.052 * S, L.trayCenterZ + 0.015 * S);
    combMesh.rotation.z = -0.18;
    animGroup.add(combMesh);
    combHandleGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.breastBeamY + 0.022 * S, L.fellZ + L.clothLen * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.castleTopY + 0.042 * S, L.castleZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.hasYarnTray ? L.trayCenterX : (L.halfW - 0.04 * S), L.hasYarnTray ? (L.trayH + 0.01 * S) : (L.sideH + 0.01 * S), L.halfD - 0.08 * S], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_loom_frame',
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