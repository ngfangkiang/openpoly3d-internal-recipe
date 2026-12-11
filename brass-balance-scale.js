// Asset: brass_balance_scale | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized apothecary brass balance scale with articulated gravity-leveled pans, dial gauge & weight set.

export const meta = {
  id: 'brass_balance_scale',
  name: 'Brass Balance Scale',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_mechanism', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['brass', 'scale', 'balance', 'apothecary', 'alchemy', 'crafting', 'merchant', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left suspended weighing pan center for herbs, gems, or assay specimens',
    slot_2: 'Right suspended weighing pan center for counterweights or coins',
    interior_socket: 'Front plinth calibration drawer cavity for spare micro-weights',
    top_stack: 'Front-left plinth deck for small vials or ledger tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'gilded_apothecary', 'verdigris_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.68,
      step: 0.04
    },
    hasWeightSet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    beamTilt: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Apothecary Scale',
      values: { colorway: 'antique_brass', accentColor: '', beamSpan: 0.56, hasWeightSet: true, beamTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Assay Scale',
      values: { colorway: 'verdigris_bronze', accentColor: '', beamSpan: 0.44, hasWeightSet: false, beamTilt: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Merchant Scale',
      values: { colorway: 'gilded_apothecary', accentColor: '', beamSpan: 0.68, hasWeightSet: true, beamTilt: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Alchemist Balance',
      values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', beamSpan: 0.58, hasWeightSet: true, beamTilt: -0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unloaded Gilded Beam',
      values: { colorway: 'gilded_apothecary', accentColor: '#FF9E2C', beamSpan: 0.64, hasWeightSet: false, beamTilt: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'apothecary_mortar_pestle',
    'alchemist_vial_rack',
    'merchant_ledger_book',
    'brass_calibration_weight_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'gilded_apothecary', 'verdigris_bronze'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamSpan = clamp(options.beamSpan, 0.44, 0.68, 0.56);
  const hasWeightSet = options.hasWeightSet !== undefined ? Boolean(options.hasWeightSet) : true;
  const beamTilt = clamp(options.beamTilt, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamSpan, hasWeightSet, beamTilt, nightMode, scale: scaleVal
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
    antique_brass:     { wood: '#6E4726', velvet: '#8C2D38', brass: '#D4A24C', bronze: '#7A5B32', gem: '#FF9E2C' },
    gilded_apothecary: { wood: '#52321E', velvet: '#244A6E', brass: '#E6BC58', bronze: '#9E7334', gem: '#FF3B6B' },
    verdigris_bronze:  { wood: '#4D3F34', velvet: '#2E5B4F', brass: '#B89B5E', bronze: '#4F7368', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const footH = 0.026 * S;
  const rFoot = 0.024 * S;
  const plinthW = 0.28 * S;
  const plinthD = 0.18 * S;
  const plinthLowerH = 0.056 * S;
  const plinthUpperW = plinthW - 0.028 * S;
  const plinthUpperD = plinthD - 0.024 * S;
  const plinthUpperH = 0.030 * S;
  const plinthLowerY = footH - 0.006 * S + plinthLowerH * 0.5;
  const plinthUpperY = footH - 0.006 * S + plinthLowerH - 0.004 * S + plinthUpperH * 0.5;
  const plinthTopY = footH - 0.006 * S + plinthLowerH - 0.004 * S + plinthUpperH;
  const pillarH = 0.41 * S;
  const rColumn = 0.022 * S;
  const fulcrumY = plinthTopY + pillarH;
  const beamW = beamSpan * S;
  const beamHalfW = beamW * 0.5;
  const chainLen = 0.22 * S;
  const rPan = 0.078 * S;
  const rDial = 0.040 * S;
  const dialY = fulcrumY - 0.115 * S;
  const maxTiltRad = 14 * (Math.PI / 180);
  const tiltRad = beamTilt * maxTiltRad;

  const L = strictLayout({
    S, footH, rFoot, plinthW, plinthD, plinthLowerH, plinthUpperW, plinthUpperD, plinthUpperH,
    plinthLowerY, plinthUpperY, plinthTopY, pillarH, rColumn, fulcrumY,
    beamW, beamHalfW, chainLen, rPan, rDial, dialY, maxTiltRad, tiltRad,
    hasWeightSet: hasWeightSet ? 1 : 0
  });

  const matWood = makeMat('mat_scale_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_scale_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_scale_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBronze = makeMat('mat_scale_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82,
    microTexture: true, microKind: 'metal'
  });
  const matGem = makeMat('mat_scale_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_scale_wood) matByName.mat_scale_wood.color.set(p.wood);
    if (matByName.mat_scale_velvet) matByName.mat_scale_velvet.color.set(p.velvet);
    if (matByName.mat_scale_brass) matByName.mat_scale_brass.color.set(p.brass);
    if (matByName.mat_scale_bronze) matByName.mat_scale_bronze.color.set(p.bronze);
    if (matByName.mat_scale_gem) {
      matByName.mat_scale_gem.color.set(gHex);
      setDayEmissive(matByName.mat_scale_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_scale_gem, gHex, 1.35);
    }
  });

  const segLathe = lodSeg(18, 12);
  const segSmall = lodSeg(12, 8);

  // ---- 1. Tiered Wooden Plinth, Bun Feet, Corner Brackets & Calibration Drawer ----
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.72, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.86, L.footH * 0.82], [L.rFoot * 0.65, L.footH], [0, L.footH]
  ], segSmall);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.032 * S), 0, sz * (L.plinthD * 0.5 - 0.030 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthLowerGeo = makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthD, 0.010 * S, 2, 2.35, 0.96);
  const plinthLower = markNamedPart(makeMesh('scale_plinth_lower', plinthLowerGeo, matWood));
  plinthLower.position.set(0, L.plinthLowerY, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.008 * S, 2, 2.4, 0.94);
  const plinthUpper = markNamedPart(makeMesh('scale_plinth_upper', plinthUpperGeo, matWood));
  plinthUpper.position.set(0, L.plinthUpperY, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.plinthLowerH * 0.78, 0.024 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matBronze);
      brk.position.set(sx * (L.plinthW * 0.5 - 0.008 * S), L.plinthLowerY, sz * (L.plinthD * 0.5 - 0.008 * S));
      animGroup.add(brk);
    }
  }
  cornerBracketGeo.dispose();

  // Rear brass inspection plate for back-3/4 visual richness
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const rearPlate = makeMesh('plinth_rear_plate', rearPlateGeo, matBrass);
  rearPlate.position.set(0, L.plinthLowerY, -L.plinthD * 0.5 - 0.001 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // Front calibration drawer (prismatic_slide joint)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pivot', animGroup, [0, L.plinthLowerY, L.plinthD * 0.5 - 0.006 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.08 * S] },
    defaultOpenRatio: 0
  }));
  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.54, L.plinthLowerH * 0.64, 0.014 * S, 0.004 * S, 1, 2.6));
  const drawerFace = makeMesh('plinth_drawer_face', drawerFaceGeo, matBronze);
  drawerFace.position.set(0, 0, 0.005 * S);
  drawerPivot.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerKnobGeo = makeLatheProfile([
    [0, 0], [0.005 * S, 0], [0.004 * S, 0.008 * S], [0.010 * S, 0.013 * S], [0.008 * S, 0.019 * S], [0, 0.020 * S]
  ], segSmall);
  const drawerKnob = makeMesh('plinth_drawer_knob', drawerKnobGeo, matBrass);
  drawerKnob.rotation.x = Math.PI * 0.5;
  drawerKnob.position.set(0, 0, 0.008 * S);
  drawerPivot.add(drawerKnob);
  drawerKnobGeo.dispose();

  // Front maker's plaque decal on upper plinth face
  const matPlaqueDecal = makeCanvasDecal('mat_scale_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APOTHECARY · 500G', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('plinth_front_plaque', plinthUpper, matPlaqueDecal, [0.14 * S, 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // ---- 2. Central Turned Brass Baluster Column, Fulcrum Yoke & Dial Gauge ----
  const colProfile = [
    [0, 0],
    [L.rColumn * 2.35, 0],
    [L.rColumn * 2.35, 0.014 * S],
    [L.rColumn * 1.90, 0.024 * S],
    [L.rColumn * 1.50, 0.036 * S],
    [L.rColumn * 1.25, 0.055 * S],
    [L.rColumn * 1.60, 0.085 * S],
    [L.rColumn * 1.15, 0.115 * S],
    [L.rColumn * 0.92, 0.175 * S],
    [L.rColumn * 1.18, 0.215 * S],
    [L.rColumn * 0.84, 0.255 * S],
    [L.rColumn * 0.72, L.pillarH - 0.055 * S],
    [L.rColumn * 1.12, L.pillarH - 0.036 * S],
    [L.rColumn * 0.95, L.pillarH - 0.020 * S],
    [0, L.pillarH - 0.020 * S]
  ];
  const columnGeo = makeLatheProfile(colProfile, segLathe);
  const columnMesh = markNamedPart(makeMesh('scale_pillar_column', columnGeo, matBrass));
  columnMesh.position.set(0, L.plinthTopY - 0.006 * S, 0);
  animGroup.add(columnMesh);
  columnGeo.dispose();

  // Mid-pillar decorative bronze collar ring
  const midCollarGeo = makeLatheProfile([
    [0, 0], [L.rColumn * 1.38, 0], [L.rColumn * 1.48, 0.010 * S], [L.rColumn * 1.38, 0.020 * S], [0, 0.020 * S]
  ], segLathe);
  const midCollar = makeMesh('pillar_mid_collar', midCollarGeo, matBronze);
  midCollar.position.set(0, L.plinthTopY + 0.205 * S, 0);
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  // Twin fulcrum yoke cheeks straddling Z so the beam tilts freely around Z
  const yokeProfile = [
    [-0.022 * S, -0.026 * S],
    [0.022 * S, -0.026 * S],
    [0.026 * S, 0.008 * S],
    [0.016 * S, 0.036 * S],
    [-0.016 * S, 0.036 * S],
    [-0.026 * S, 0.008 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeProfile, 0.008 * S, 0.002 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  for (const sz of [-1, 1]) {
    const cheek = makeMesh(`fulcrum_yoke_${sz > 0 ? 'f' : 'b'}`, yokeGeo, matBronze);
    cheek.position.set(0, L.fulcrumY, sz * 0.018 * S);
    animGroup.add(cheek);
  }
  yokeGeo.dispose();

  // Fulcrum crown bridge + spire finial + glowing jewel affordance
  const yokeBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.048 * S, 0.004 * S, 1, 2.5));
  const yokeBridge = makeMesh('fulcrum_crown_bridge', yokeBridgeGeo, matBrass);
  yokeBridge.position.set(0, L.fulcrumY + 0.038 * S, 0);
  animGroup.add(yokeBridge);
  yokeBridgeGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.012 * S, 0.012 * S], [0.019 * S, 0.024 * S],
    [0.008 * S, 0.042 * S], [0.003 * S, 0.062 * S], [0, 0.066 * S]
  ], segSmall);
  const finial = markNamedPart(makeMesh('fulcrum_crown_finial', finialGeo, matBrass));
  finial.position.set(0, L.fulcrumY + 0.042 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  const crownGem = markNamedPart(makeMesh('fulcrum_crown_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0))), matGem, false));
  crownGem.position.set(0, L.fulcrumY + 0.066 * S, 0);
  animGroup.add(crownGem);

  // Fulcrum axle pin running along Z through both cheeks
  const axlePinGeo = makeLatheProfile([
    [0, -0.028 * S], [0.008 * S, -0.028 * S], [0.008 * S, 0.028 * S], [0, 0.028 * S]
  ], segSmall);
  const axlePin = makeMesh('fulcrum_axle_pin', axlePinGeo, matBrass);
  axlePin.rotation.x = Math.PI * 0.5;
  axlePin.position.set(0, L.fulcrumY, 0);
  animGroup.add(axlePin);
  axlePinGeo.dispose();

  // Circular calibration dial housing mounted on front of pillar
  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.72, 0], [L.rDial, 0.010 * S],
    [L.rDial, 0.024 * S], [L.rDial * 0.90, 0.026 * S], [0, 0.026 * S]
  ], segLathe);
  const dialHousing = markNamedPart(makeMesh('scale_dial_housing', dialGeo, matBronze));
  dialHousing.rotation.x = Math.PI * 0.5;
  dialHousing.position.set(0, L.dialY, 0.006 * S);
  animGroup.add(dialHousing);
  dialGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_scale_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    for (let i = -5; i <= 5; i++) {
      const ang = -Math.PI * 0.5 + i * 0.19;
      const isMajor = i === 0 || Math.abs(i) === 5;
      const rIn = r * (isMajor ? 0.62 : 0.74);
      const rOut = r * 0.90;
      ctx2d.strokeStyle = i === 0 ? '#C93B4B' : '#2E241C';
      ctx2d.lineWidth = isMajor ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2E241C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0', cx, cy + r * 0.34, r * 0.9);
  }, { size: 256, roughness: 0.42, metalness: 0.06, clipCircle: true });
  mountSurfaceDecal('scale_dial_face', dialHousing, matDialDecal, [L.rDial * 1.62, L.rDial * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // ---- 3. Articulated Balance Beam (lever_pivot -> beam_tilt_offset) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumY, 0], {
    role: 'balance_beam',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-18, 18] },
    defaultOpenRatio: beamTilt
  }));
  const beamOffset = makeOffsetGroup(leverPivot, 'beam_tilt_offset', { rot: [0, 0, L.tiltRad] });

  const hw = L.beamHalfW;
  const beamProfile = [
    [-hw - 0.012 * S, 0.016 * S],
    [-hw * 0.86, 0.022 * S],
    [-hw * 0.45, 0.018 * S],
    [-0.032 * S, 0.028 * S],
    [0, 0.034 * S],
    [0.032 * S, 0.028 * S],
    [hw * 0.45, 0.018 * S],
    [hw * 0.86, 0.022 * S],
    [hw + 0.012 * S, 0.016 * S],
    [hw + 0.008 * S, -0.006 * S],
    [hw * 0.84, 0.002 * S],
    [hw * 0.45, -0.008 * S],
    [0.034 * S, -0.018 * S],
    [0, -0.026 * S],
    [-0.034 * S, -0.018 * S],
    [-hw * 0.45, -0.008 * S],
    [-hw * 0.84, 0.002 * S],
    [-hw - 0.008 * S, -0.006 * S]
  ];
  const beamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beamProfile, 0.014 * S, 0.0035 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const beamMesh = markNamedPart(makeMesh('balance_beam', beamGeo, matBrass));
  beamOffset.add(beamMesh);
  beamGeo.dispose();

  // Downward pointer needle clearing the dial face at +Z
  const needleProfile = [
    [-0.006 * S, 0.008 * S],
    [0.006 * S, 0.008 * S],
    [0.0035 * S, -0.088 * S],
    [0, -0.118 * S],
    [-0.0035 * S, -0.088 * S]
  ];
  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(needleProfile, 0.005 * S, 0.0015 * S, {
    axis: 'z', cornerRadius: 0.001 * S, bevelSegments: 1
  }));
  const needleMesh = markNamedPart(makeMesh('beam_pointer_needle', needleGeo, matBrass));
  needleMesh.position.set(0, -0.004 * S, 0.039 * S);
  beamOffset.add(needleMesh);
  needleGeo.dispose();

  // Standoff lug linking needle root back into beam center boss
  const needleBridge = makeStrutBetween('needle_standoff', [0, -0.004 * S, 0.004 * S], [0, -0.004 * S, 0.039 * S], 0.005 * S, matBronze, {
    embed: 0.004 * S, radialSeg: 8, parent: beamOffset
  });
  needleBridge.castShadow = true;

  // ---- 4. Suspended Gravity-Leveled Pans (pan_l_pivot, pan_r_pivot) ----
  const panProfile = [
    [0, -0.030 * S],
    [0.012 * S, -0.028 * S],
    [L.rPan * 0.65, -0.022 * S],
    [L.rPan * 0.96, -0.006 * S],
    [L.rPan * 1.04, 0.003 * S],
    [L.rPan * 0.95, 0.006 * S],
    [L.rPan * 0.84, -0.008 * S],
    [L.rPan * 0.56, -0.014 * S],
    [0, -0.015 * S]
  ];
  const panGeo = makeLatheProfile(panProfile, segLathe);
  const velvetPadGeo = makeLatheProfile([
    [0, 0], [L.rPan * 0.62, 0], [L.rPan * 0.60, 0.004 * S], [0, 0.004 * S]
  ], segLathe);
  const hookRingGeo = new THREE.TorusGeometry(0.012 * S, 0.0035 * S, 6, 12);
  const lugGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  const panHosts = {};
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const panPivot = markNamedPart(mountPivotAtLocal(`pan_${side}_pivot`, beamOffset, [sgn * L.beamHalfW, -0.006 * S, 0], {
      role: 'pan_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-22, 22] }
    }));
    const panLevelOffset = makeOffsetGroup(panPivot, `pan_${side}_level_offset`, { rot: [0, 0, -L.tiltRad] });
    panHosts[side] = panLevelOffset;

    const topRing = makeMesh(`pan_${side}_stirrup_ring`, hookRingGeo, matBronze);
    topRing.position.set(0, -0.008 * S, 0);
    panLevelOffset.add(topRing);

    const lowerRing = makeMesh(`pan_${side}_chain_ring`, hookRingGeo, matBrass);
    lowerRing.rotation.y = Math.PI * 0.5;
    lowerRing.position.set(0, -0.022 * S, 0);
    panLevelOffset.add(lowerRing);

    const panMesh = markNamedPart(makeMesh(`scale_pan_${side}`, panGeo, matBrass));
    panMesh.position.set(0, -L.chainLen, 0);
    panLevelOffset.add(panMesh);

    const velvetPad = makeMesh(`scale_pan_velvet_${side}`, velvetPadGeo, matVelvet);
    velvetPad.position.set(0, -L.chainLen - 0.014 * S, 0);
    panLevelOffset.add(velvetPad);

    for (let ci = 0; ci < 3; ci++) {
      const ang = (Math.PI / 6) + ci * ((Math.PI * 2) / 3);
      const rx = Math.cos(ang) * L.rPan * 0.94;
      const rz = Math.sin(ang) * L.rPan * 0.94;
      makeStrutBetween(
        `pan_${side}_chain_${ci + 1}`,
        [0, -0.022 * S, 0],
        [rx, -L.chainLen + 0.002 * S, rz],
        0.0028 * S,
        matBronze,
        { embed: 0.006 * S, radialSeg: 6, parent: panLevelOffset }
      );
      const lug = makeMesh(`pan_${side}_lug_${ci + 1}`, lugGeo, matBronze);
      lug.position.set(rx, -L.chainLen + 0.003 * S, rz);
      panLevelOffset.add(lug);
    }
  }
  panGeo.dispose();
  velvetPadGeo.dispose();
  hookRingGeo.dispose();
  lugGeo.dispose();

  // ---- 5. Optional Calibration Weight Set & Weighed Specimen (Structure Knob) ----
  if (hasWeightSet) {
    const buildBrassWeight = (name, rW, hW, parent, pos) => {
      const wGeo = makeLatheProfile([
        [0, 0], [rW, 0], [rW * 0.96, hW * 0.65], [rW * 0.80, hW * 0.72],
        [rW * 0.34, hW * 0.76], [rW * 0.56, hW * 0.92], [rW * 0.42, hW], [0, hW]
      ], segSmall);
      const wMesh = makeMesh(name, wGeo, matBrass);
      wMesh.position.set(pos[0], pos[1], pos[2]);
      parent.add(wMesh);
      wGeo.dispose();
      return wMesh;
    };

    // Counterweights on Right Pan (-X)
    const panFloorY = -L.chainLen - 0.011 * S;
    buildBrassWeight('pan_r_weight_large', 0.018 * S, 0.036 * S, panHosts.r, [-0.018 * S, panFloorY, 0.008 * S]);
    buildBrassWeight('pan_r_weight_small', 0.013 * S, 0.026 * S, panHosts.r, [0.020 * S, panFloorY, -0.010 * S]);

    // Faceted glowing mineral/alchemical crystal specimen on Left Pan (+X)
    const crystalBaseGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.024 * S, 0.007 * S], [0, 0.007 * S]
    ], segSmall);
    const crystalBase = makeMesh('pan_l_specimen_dish', crystalBaseGeo, matBronze);
    crystalBase.position.set(0, panFloorY, 0);
    panHosts.l.add(crystalBase);
    crystalBaseGeo.dispose();

    const mainCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const mainCrystal = markNamedPart(makeMesh('pan_l_crystal_main', mainCrystalGeo, matGem, false));
    mainCrystal.scale.set(0.85, 1.55, 0.85);
    mainCrystal.position.set(-0.004 * S, panFloorY + 0.026 * S, 0.002 * S);
    mainCrystal.rotation.set(0.12, 0.45, -0.14);
    panHosts.l.add(mainCrystal);
    mainCrystalGeo.dispose();

    const subCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const subCrystal = makeMesh('pan_l_crystal_sub', subCrystalGeo, matGem, false);
    subCrystal.scale.set(0.8, 1.4, 0.8);
    subCrystal.position.set(0.016 * S, panFloorY + 0.018 * S, -0.008 * S);
    subCrystal.rotation.set(-0.22, 1.1, 0.28);
    panHosts.l.add(subCrystal);
    subCrystalGeo.dispose();

    // Asymmetric wooden calibration weight block on plinth front-right deck
    const rackW = 0.082 * S;
    const rackH = 0.016 * S;
    const rackD = 0.042 * S;
    const rackX = L.plinthUpperW * 0.28;
    const rackZ = L.plinthUpperD * 0.22;
    const rackGeo = makeRoundedBox(rackW, rackH, rackD, 0.004 * S, 1, 2.5);
    const rackMesh = markNamedPart(makeMesh('plinth_weight_rack', rackGeo, matBronze));
    rackMesh.position.set(rackX, L.plinthTopY + rackH * 0.5 - 0.004 * S, rackZ);
    animGroup.add(rackMesh);
    rackGeo.dispose();

    const rackTopY = L.plinthTopY + rackH - 0.006 * S;
    buildBrassWeight('rack_weight_1', 0.012 * S, 0.028 * S, animGroup, [rackX - 0.025 * S, rackTopY, rackZ]);
    buildBrassWeight('rack_weight_2', 0.010 * S, 0.022 * S, animGroup, [rackX + 0.001 * S, rackTopY, rackZ]);
    buildBrassWeight('rack_weight_3', 0.008 * S, 0.017 * S, animGroup, [rackX + 0.024 * S, rackTopY, rackZ]);
  }

  // ---- 6. Strongly-Bound Sockets & Analytical Physics Collider ----
  addSocket('slot_1', panHosts.l, [0, -L.chainLen - 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', panHosts.r, [0, -L.chainLen - 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', drawerPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [-L.plinthUpperW * 0.28, L.plinthTopY, L.plinthUpperD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_scale_body',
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