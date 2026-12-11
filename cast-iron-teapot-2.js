// Asset: cast_iron_teapot | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Traditional cast-iron tetsubin teapot with articulated hinged lid, folding bail handle,
// arare hobnail relief, sculpted gooseneck spout, and optional charcoal warmer trivet base.

export const meta = {
  id: 'cast_iron_teapot',
  name: 'Cast Iron Teapot',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['teapot', 'tetsubin', 'iron', 'tea', 'kettle', 'cozy', 'camp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside teapot vessel for tea infuser, herbs, or glowing steam VFX',
    top_stack: 'Top of lid finial for stacking small cups, charms, or rising steam VFX',
    spout_fx: 'Tip of the gooseneck spout for pouring tea stream or steam puff VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'traditional_black',
      options: ['traditional_black', 'verdigris_bronze', 'crimson_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyBellyRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.145,
      min: 0.115,
      max: 0.185,
      step: 0.01
    },
    hasWarmerBase: {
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
      step: 0.1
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Traditional Black Tetsubin',
      values: { colorway: 'traditional_black', accentColor: '', bodyBellyRadius: 0.145, hasWarmerBase: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Verdigris Kettle',
      values: { colorway: 'verdigris_bronze', accentColor: '', bodyBellyRadius: 0.115, hasWarmerBase: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Banquet Pot',
      values: { colorway: 'crimson_enamel', accentColor: '', bodyBellyRadius: 0.185, hasWarmerBase: true, openAmount: 0.5, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Glowing Ember Tea Warmer',
      values: { colorway: 'traditional_black', accentColor: '#FF6B2B', bodyBellyRadius: 0.155, hasWarmerBase: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Verdigris Pot',
      values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', bodyBellyRadius: 0.175, hasWarmerBase: false, openAmount: 0.7, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'ceramic_tea_cup_set',
    'bamboo_tea_serving_tray',
    'cast_iron_camp_brazier',
    'wooden_tea_caddy_tin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['traditional_black', 'verdigris_bronze', 'crimson_enamel'], 'traditional_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyBellyRadius = clamp(options.bodyBellyRadius, 0.115, 0.185, 0.145);
  const hasWarmerBase = options.hasWarmerBase !== undefined ? Boolean(options.hasWarmerBase) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyBellyRadius, hasWarmerBase, openAmount, nightMode, scale: scaleVal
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
    traditional_black: {
      iron: '#343A42',
      brass: '#D4A24C',
      wood: '#8C5B34',
      wrap: '#A67846',
      tea: '#6B3410',
      ember: '#FF7A29'
    },
    verdigris_bronze: {
      iron: '#355A58',
      brass: '#C98A55',
      wood: '#63422A',
      wrap: '#7C593A',
      tea: '#4B6B2F',
      ember: '#FF9E2C'
    },
    crimson_enamel: {
      iron: '#8E292F',
      brass: '#E2B652',
      wood: '#A97845',
      wrap: '#5A3A22',
      tea: '#7D3B14',
      ember: '#FF6B2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.traditional_black;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBelly = bodyBellyRadius * S;
  const rFootRing = rBelly * 0.62;
  const rOpening = rBelly * 0.54;
  const rLid = rOpening + 0.011 * S;
  const wallThick = 0.012 * S;
  const bodyH = 0.165 * S;
  const warmerH = hasWarmerBase ? 0.092 * S : 0.0;
  const woodPlinthH = hasWarmerBase ? 0.024 * S : 0.0;
  const tripodFootH = hasWarmerBase ? 0.0 : 0.016 * S;
  const bodyBotY = hasWarmerBase ? warmerH - 0.008 * S : tripodFootH;
  const bellyMidY = bodyBotY + bodyH * 0.44;
  const shoulderY = bodyBotY + bodyH * 0.84;
  const lidSeatY = bodyBotY + bodyH;
  const lidDomeH = 0.036 * S;
  const finialH = 0.034 * S;
  const lugX = rBelly * 0.72;
  const lugY = shoulderY + 0.012 * S;
  const handleTopY = lidSeatY + rLid * 2.0 + 0.068 * S;
  const rHandle = 0.0085 * S;
  const spoutTipY = lidSeatY + 0.024 * S;
  const spoutTipZ = rBelly + 0.095 * S;
  const rWarmer = rBelly * 0.86;

  const L = strictLayout({
    S, rBelly, rFootRing, rOpening, rLid, wallThick, bodyH,
    warmerH, woodPlinthH, tripodFootH, bodyBotY, bellyMidY,
    shoulderY, lidSeatY, lidDomeH, finialH, lugX, lugY,
    handleTopY, rHandle, spoutTipY, spoutTipZ, rWarmer,
    hasWarmerBase
  });

  const matIron = makeMat('mat_teapot_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.62,
    metalness: 0.48,
    hdrMetalness: 0.74,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_teapot_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_teapot_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matWrap = makeMat('mat_teapot_wrap', 'cloth_accent', {
    color: pal.wrap,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matTea = makeMat('mat_teapot_tea', 'glass_clear', {
    color: pal.tea,
    roughness: 0.10,
    metalness: 0.12
  });
  const matEmber = makeMat('mat_teapot_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.24,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.traditional_black;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_teapot_iron) matByName.mat_teapot_iron.color.set(p.iron);
    if (matByName.mat_teapot_brass) matByName.mat_teapot_brass.color.set(p.brass);
    if (matByName.mat_teapot_wood) matByName.mat_teapot_wood.color.set(p.wood);
    if (matByName.mat_teapot_wrap) matByName.mat_teapot_wrap.color.set(p.wrap);
    if (matByName.mat_teapot_tea) matByName.mat_teapot_tea.color.set(p.tea);
    if (matByName.mat_teapot_ember) {
      matByName.mat_teapot_ember.color.set(eHex);
      setDayEmissive(matByName.mat_teapot_ember, eHex, 0.24);
      setNightEmissive(matByName.mat_teapot_ember, eHex, 1.45);
    }
  });

  // 1. Primary Vessel Body (Hollow Watertight Tetsubin Lathe)
  const rInnerBelly = Math.max(0.04 * S, L.rBelly - L.wallThick * 1.4);
  const rInnerOpen = Math.max(0.03 * S, L.rOpening - L.wallThick);
  const bodyProfile = [
    [0, L.bodyBotY],
    [L.rFootRing * 0.88, L.bodyBotY],
    [L.rFootRing, L.bodyBotY + 0.008 * S],
    [L.rBelly * 0.90, L.bodyBotY + L.bodyH * 0.16],
    [L.rBelly, L.bellyMidY],
    [L.rBelly * 0.96, L.bodyBotY + L.bodyH * 0.64],
    [L.rBelly * 0.78, L.shoulderY],
    [L.rOpening + 0.014 * S, L.lidSeatY - 0.012 * S],
    [L.rOpening + 0.016 * S, L.lidSeatY],
    [rInnerOpen, L.lidSeatY],
    [rInnerOpen, L.lidSeatY - 0.018 * S],
    [rInnerBelly * 0.88, L.bodyBotY + L.bodyH * 0.62],
    [rInnerBelly * 0.82, L.bodyBotY + L.bodyH * 0.24],
    [0, L.bodyBotY + L.wallThick * 1.6]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, lodSeg(28, 16), null, 38);
  const bodyMesh = markNamedPart(makeMesh('teapot_body', bodyGeo, matIron));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Mid-belly decorative forged ridge ring
  const waistBandGeo = new THREE.TorusGeometry(L.rBelly * 0.995, 0.0065 * S, 8, lodSeg(26, 16));
  const waistBand = makeMesh('teapot_waist_band', waistBandGeo, matIron);
  waistBand.rotation.x = Math.PI * 0.5;
  waistBand.position.set(0, L.bellyMidY + 0.004 * S, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  // Arare hobnail stud ring (12 chunky cast-iron studs below waist band)
  const rStud = 0.0105 * S;
  const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
  const studCount = 12;
  for (let i = 0; i < studCount; i++) {
    const ang = (i / studCount) * Math.PI * 2 + Math.PI / studCount;
    const sx = Math.sin(ang) * (L.rBelly * 0.965);
    const sz = Math.cos(ang) * (L.rBelly * 0.965);
    const stud = makeMesh(`teapot_arare_stud_${i + 1}`, studGeo, matIron);
    stud.position.set(sx, L.bellyMidY - 0.019 * S, sz);
    stud.scale.set(1.0, 0.82, 1.0);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Interior steeped tea surface & brass infuser strainer collar
  const teaDiskGeo = new THREE.CylinderGeometry(rInnerBelly * 0.82, rInnerBelly * 0.78, 0.012 * S, lodSeg(20, 12));
  const teaDisk = markNamedPart(makeMesh('teapot_tea_surface', teaDiskGeo, matTea, false));
  teaDisk.position.set(0, L.bodyBotY + L.bodyH * 0.62, 0);
  teaDisk.userData.aoOccluder = false;
  animGroup.add(teaDisk);
  teaDiskGeo.dispose();

  const strainerRimGeo = new THREE.TorusGeometry(rInnerOpen + 0.003 * S, 0.0045 * S, 8, lodSeg(22, 14));
  const strainerRim = makeMesh('teapot_strainer_rim', strainerRimGeo, matBrass);
  strainerRim.rotation.x = Math.PI * 0.5;
  strainerRim.position.set(0, L.lidSeatY - 0.004 * S, 0);
  animGroup.add(strainerRim);
  strainerRimGeo.dispose();

  // 2. Sculpted Gooseneck Pouring Spout (+Z)
  const spoutPts = [
    [0, L.bellyMidY - 0.016 * S, L.rBelly * 0.66],
    [0, L.bellyMidY - 0.006 * S, L.rBelly * 1.04],
    [0, L.shoulderY - 0.006 * S, L.rBelly * 1.24],
    [0, L.lidSeatY + 0.012 * S, L.rBelly + 0.068 * S],
    [0, L.spoutTipY, L.spoutTipZ]
  ];
  const spoutRadii = [0.028 * S, 0.023 * S, 0.017 * S, 0.013 * S, 0.0115 * S];
  const spoutGeo = makeTaperedTube(spoutPts, spoutRadii, lodSeg(18, 10), lodSeg(12, 8), {
    profile: 'round',
    capEnds: true
  });
  const spoutMesh = markNamedPart(makeMesh('teapot_spout', spoutGeo, matIron));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutCollarGeo = new THREE.TorusGeometry(0.027 * S, 0.0065 * S, 8, lodSeg(16, 10));
  const spoutCollar = makeMesh('teapot_spout_collar', spoutCollarGeo, matBrass);
  spoutCollar.position.set(0, L.bellyMidY - 0.010 * S, L.rBelly * 0.94);
  spoutCollar.rotation.x = 0.22;
  animGroup.add(spoutCollar);
  spoutCollarGeo.dispose();

  const spoutTipRingGeo = new THREE.TorusGeometry(0.0118 * S, 0.0032 * S, 8, lodSeg(14, 10));
  const spoutTipRing = makeMesh('teapot_spout_tip_ring', spoutTipRingGeo, matBrass);
  spoutTipRing.position.set(0, L.spoutTipY, L.spoutTipZ);
  spoutTipRing.rotation.x = -0.35;
  animGroup.add(spoutTipRing);
  spoutTipRingGeo.dispose();

  // Rear counterweight scroll lug (-Z) + hinge seat
  const rearLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.030 * S, 0.006 * S, 1, 2.6));
  const rearLug = markNamedPart(makeMesh('teapot_rear_hinge_lug', rearLugGeo, matIron));
  rearLug.position.set(0, L.lidSeatY - 0.012 * S, -(L.rLid + 0.004 * S));
  animGroup.add(rearLug);
  rearLugGeo.dispose();

  const rearPinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.042 * S, 8);
  const rearPin = makeMesh('teapot_rear_hinge_pin', rearPinGeo, matBrass);
  rearPin.rotation.z = Math.PI * 0.5;
  rearPin.position.set(0, L.lidSeatY, -L.rLid);
  animGroup.add(rearPin);
  rearPinGeo.dispose();

  // 3. Articulated Hinged Lid (lid_pivot at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidSeatY, -L.rLid], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidProfile = [
    [0, -0.012 * S],
    [rInnerOpen - 0.004 * S, -0.012 * S],
    [rInnerOpen - 0.003 * S, 0.001 * S],
    [L.rLid, 0.002 * S],
    [L.rLid + 0.004 * S, 0.009 * S],
    [L.rLid * 0.86, L.lidDomeH * 0.58],
    [L.rLid * 0.44, L.lidDomeH * 0.94],
    [0, L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, lodSeg(24, 14), null, 36);
  const lidMesh = markNamedPart(makeMesh('teapot_lid', lidGeo, matIron));
  lidMesh.position.set(0, 0, L.rLid);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.010 * S, 0.032 * S, 0.003 * S, 1, 2.6));
  const lidStrap = makeMesh('teapot_lid_hinge_strap', lidStrapGeo, matBrass);
  lidStrap.position.set(0, 0.005 * S, 0.012 * S);
  lidOffset.add(lidStrap);
  lidStrapGeo.dispose();

  const finialProfile = [
    [0, 0],
    [0.018 * S, 0],
    [0.014 * S, 0.007 * S],
    [0.008 * S, 0.012 * S],
    [0.017 * S, 0.022 * S],
    [0.014 * S, 0.030 * S],
    [0, L.finialH]
  ];
  const finialGeo = makeLatheProfile(finialProfile, lodSeg(16, 10), null, 34);
  const finialMesh = markNamedPart(makeMesh('teapot_lid_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.lidDomeH - 0.003 * S, L.rLid);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  const lidBeadGeo = new THREE.TorusGeometry(L.rLid * 0.68, 0.0035 * S, 6, lodSeg(20, 12));
  const lidBead = makeMesh('teapot_lid_bead_ring', lidBeadGeo, matBrass);
  lidBead.rotation.x = Math.PI * 0.5;
  lidBead.position.set(0, L.lidDomeH * 0.72, L.rLid);
  lidOffset.add(lidBead);
  lidBeadGeo.dispose();

  // 4. Side Ear Lugs & Articulated Folding Bail Handle (handle_pivot)
  const earLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, -0.014 * S], [0.014 * S, -0.014 * S], [0.012 * S, 0.018 * S], [0, 0.024 * S], [-0.012 * S, 0.018 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.026 * S, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`teapot_handle_lug_${tag}`, earLugGeo, matIron));
    lug.position.set(sx * L.lugX, L.lugY - 0.008 * S, 0);
    animGroup.add(lug);

    const pin = makeMesh(`teapot_handle_pin_${tag}`, pinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * (L.lugX + 0.004 * S), L.lugY, 0);
    animGroup.add(pin);
  }
  earLugGeo.dispose();
  pinGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.lugY, 0], {
    role: 'bail_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: 0
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_offset', { rot: [0, 0, 0] });

  const archH = L.handleTopY - L.lugY;
  const archSpanX = L.lugX + 0.018 * S;
  const handlePts = [];
  const handleRadii = [];
  const hSteps = 12;
  for (let i = 0; i <= hSteps; i++) {
    const u = i / hSteps;
    const ang = Math.PI * u;
    const hx = -Math.cos(ang) * archSpanX;
    const hy = Math.sin(ang) * archH;
    handlePts.push([hx, hy, 0]);
    const midBoost = 1.0 + 0.18 * Math.sin(ang);
    handleRadii.push(L.rHandle * midBoost);
  }
  const handleGeo = makeTaperedTube(handlePts, handleRadii, lodSeg(24, 14), lodSeg(10, 6), {
    profile: 'strap',
    aspect: 0.52,
    normalHint: [0, 0, 1],
    capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('teapot_bail_handle', handleGeo, matIron));
  handleOffset.add(handleMesh);
  handleGeo.dispose();

  // Woven rattan grip sleeve over handle crown
  const gripPts = [];
  for (let i = 0; i <= 8; i++) {
    const u = 0.28 + (i / 8) * 0.44;
    const ang = Math.PI * u;
    gripPts.push([-Math.cos(ang) * archSpanX, Math.sin(ang) * archH, 0]);
  }
  const gripGeo = makeTaperedTube(gripPts, L.rHandle * 1.52, lodSeg(14, 8), lodSeg(10, 6), {
    profile: 'round',
    capEnds: true
  });
  const gripMesh = markNamedPart(makeMesh('teapot_handle_grip', gripGeo, matWrap));
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = new THREE.TorusGeometry(L.rHandle * 1.48, 0.0038 * S, 8, 12);
  for (const [fTag, uPos] of [['l', 0.28], ['r', 0.72]]) {
    const ang = Math.PI * uPos;
    const fx = -Math.cos(ang) * archSpanX;
    const fy = Math.sin(ang) * archH;
    const ferr = makeMesh(`teapot_handle_ferrule_${fTag}`, ferruleGeo, matBrass);
    ferr.position.set(fx, fy, 0);
    ferr.rotation.y = Math.PI * 0.5;
    ferr.rotation.x = Math.atan2(Math.cos(ang) * archH, Math.sin(ang) * archSpanX);
    handleOffset.add(ferr);
  }
  ferruleGeo.dispose();

  // 5. Optional Charcoal Warmer Brazier & Wood Trivet Base OR Direct Tripod Feet
  let warmerGroup = null;
  if (L.hasWarmerBase) {
    warmerGroup = animGroup;
    const woodPlinthProfile = [
      [0, 0],
      [L.rWarmer * 1.12, 0],
      [L.rWarmer * 1.15, L.woodPlinthH * 0.35],
      [L.rWarmer * 1.08, L.woodPlinthH],
      [0, L.woodPlinthH]
    ];
    const woodPlinthGeo = makeLatheProfile(woodPlinthProfile, lodSeg(24, 14), null, 34);
    const woodPlinth = markNamedPart(makeMesh('warmer_wood_plinth', woodPlinthGeo, matWood));
    animGroup.add(woodPlinth);
    woodPlinthGeo.dispose();

    const warmerTopRingGeo = new THREE.TorusGeometry(L.rFootRing * 1.04, 0.011 * S, 8, lodSeg(24, 14));
    const warmerTopRing = markNamedPart(makeMesh('warmer_top_ring', warmerTopRingGeo, matIron));
    warmerTopRing.rotation.x = Math.PI * 0.5;
    warmerTopRing.position.set(0, L.warmerH - 0.008 * S, 0);
    animGroup.add(warmerTopRing);
    warmerTopRingGeo.dispose();

    const brazierBowlProfile = [
      [0, L.woodPlinthH - 0.004 * S],
      [L.rWarmer * 0.78, L.woodPlinthH - 0.004 * S],
      [L.rWarmer * 0.86, L.woodPlinthH + 0.022 * S],
      [L.rWarmer * 0.72, L.woodPlinthH + 0.032 * S],
      [L.rWarmer * 0.62, L.woodPlinthH + 0.018 * S],
      [0, L.woodPlinthH + 0.012 * S]
    ];
    const brazierGeo = makeLatheProfile(brazierBowlProfile, lodSeg(20, 12), null, 34);
    const brazierBowl = markNamedPart(makeMesh('warmer_brazier_bowl', brazierGeo, matIron));
    animGroup.add(brazierBowl);
    brazierGeo.dispose();

    // 3 curved iron support legs bridging wood plinth to warmer top ring
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 3;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const legPts = [
        [sa * L.rWarmer * 0.94, L.woodPlinthH - 0.004 * S, ca * L.rWarmer * 0.94],
        [sa * L.rWarmer * 0.98, L.woodPlinthH + (L.warmerH - L.woodPlinthH) * 0.45, ca * L.rWarmer * 0.98],
        [sa * L.rFootRing * 1.02, L.warmerH - 0.006 * S, ca * L.rFootRing * 1.02]
      ];
      const legGeo = makeTaperedTube(legPts, [0.012 * S, 0.010 * S, 0.011 * S], lodSeg(10, 6), 8, {
        profile: 'round',
        capEnds: true
      });
      const leg = makeMesh(`warmer_leg_${i + 1}`, legGeo, matIron);
      animGroup.add(leg);
      legGeo.dispose();
    }

    // 3 glowing faceted charcoal embers inside the brazier bowl
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.019 * S, 0)));
    const emberCoords = [
      [-0.020, 0.021, 0.010],
      [0.021, 0.020, 0.008],
      [0.000, 0.025, -0.016]
    ];
    for (let i = 0; i < emberCoords.length; i++) {
      const [ex, ey, ez] = emberCoords[i];
      const ember = makeMesh(`warmer_ember_${i + 1}`, emberGeo, matEmber, false);
      ember.position.set(ex * S, L.woodPlinthH + ey * S, ez * S);
      ember.rotation.set(0.4 * i, 1.1 * i, 0.3 * i);
      ember.scale.set(1.15, 0.72, 1.0);
      animGroup.add(ember);
    }
    emberGeo.dispose();

    // Front brass foundry plaque with canvas decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.8));
    const plaque = markNamedPart(makeMesh('warmer_foundry_plaque', plaqueGeo, matBrass));
    plaque.position.set(0, L.woodPlinthH * 0.52, L.rWarmer * 1.13);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const matFoundryDecal = makeCanvasDecal('mat_foundry_seal_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2014';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E2B652';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F3D27A';
      ctx2d.font = 'bold 42px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TETSUBIN', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.35 });

    mountSurfaceDecal('warmer_plaque_decal', plaque, matFoundryDecal, [0.056 * S, 0.020 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    // 3 chunky tripod nub feet directly under teapot foot ring
    const footGeo = new THREE.CylinderGeometry(0.014 * S, 0.011 * S, L.tripodFootH + 0.008 * S, 8);
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const foot = makeMesh(`teapot_tripod_foot_${i + 1}`, footGeo, matIron);
      foot.position.set(Math.sin(ang) * L.rFootRing * 0.80, (L.tripodFootH + 0.008 * S) * 0.5, Math.cos(ang) * L.rFootRing * 0.80);
      animGroup.add(foot);
    }
    footGeo.dispose();
  }

  // 6. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.bodyBotY + L.bodyH * 0.68, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.finialH, L.rLid], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('spout_fx', animGroup, [0, L.spoutTipY, L.spoutTipZ + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_teapot_vessel',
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