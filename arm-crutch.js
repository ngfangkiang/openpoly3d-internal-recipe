// Asset: arm_crutch | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Ergonomic Forearm (Lofstrand) Crutch — Clinical Lab Pro with Hinged Cuff & Telescoping Shaft

export const meta = {
  id: 'arm_crutch',
  name: 'Ergonomic Forearm Crutch',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'medical_mobility_aid', 'adjustable_height', 'hinged_forearm_cuff', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'crutch', 'forearm_crutch', 'mobility', 'ergonomic', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Ergonomic forward handgrip for patient hand alignment or accessory attachment',
    cuff_rest: 'Padded forearm cuff cradle for arm support or status marker mount',
    top_stack: 'Upper cuff rim anchor for hanging medical ID tag or small pouch'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_blue',
      options: ['clinical_blue', 'titanium_mint', 'charcoal_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shaftHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.88,
      max: 1.28,
      step: 0.05
    },
    hasShockAbsorber: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Blue Pro Crutch',
      values: { colorway: 'clinical_blue', accentColor: '', shaftHeight: 1.08, hasShockAbsorber: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pediatric Crutch',
      values: { colorway: 'titanium_mint', accentColor: '', shaftHeight: 0.88, hasShockAbsorber: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Heavy-Duty Crutch',
      values: { colorway: 'charcoal_amber', accentColor: '', shaftHeight: 1.28, hasShockAbsorber: true, openAmount: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Beacon Clinical Crutch',
      values: { colorway: 'clinical_blue', accentColor: '#00E5FF', shaftHeight: 1.12, hasShockAbsorber: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Folded Cuff Lightweight',
      values: { colorway: 'titanium_mint', accentColor: '#FF9E2C', shaftHeight: 1.04, hasShockAbsorber: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hospital_wheelchair',
    'medical_iv_stand',
    'clinic_exam_stool',
    'orthopedic_walking_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_blue', 'titanium_mint', 'charcoal_amber'], 'clinical_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shaftHeight = clamp(options.shaftHeight, 0.88, 1.28, 1.08);
  const hasShockAbsorber = options.hasShockAbsorber !== undefined ? Boolean(options.hasShockAbsorber) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, shaftHeight, hasShockAbsorber, openAmount, nightMode, scale: S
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
    clinical_blue: {
      primary: '#2F6FD6',
      shaft: '#C6D1DC',
      trim: '#1E4C9A',
      hardware: '#D4A24C',
      rubber: '#2E333B',
      pad: '#DCE6F2',
      glow: '#00E5FF'
    },
    titanium_mint: {
      primary: '#3B9E8C',
      shaft: '#B8C4D0',
      trim: '#266E62',
      hardware: '#CBD5E1',
      rubber: '#343B44',
      pad: '#E8F4F1',
      glow: '#52F2B8'
    },
    charcoal_amber: {
      primary: '#3A414A',
      shaft: '#8E99A8',
      trim: '#D9822B',
      hardware: '#D4A24C',
      rubber: '#242830',
      pad: '#525964',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = shaftHeight * S;
  const ferruleH = 0.068 * S;
  const rFerruleBase = 0.044 * S;
  const rLowerTube = 0.0145 * S;
  const rUpperTube = 0.0195 * S;
  const collarY = totalH * 0.40;
  const gripY = totalH * 0.72;
  const gripLen = 0.138 * S;
  const rGripMid = 0.0235 * S;
  const cuffHingeY = totalH * 0.90;
  const cuffHingeZ = -0.066 * S;
  const rCuffArc = 0.062 * S;
  const cuffBandH = 0.092 * S;
  const cuffCenterY = 0.048 * S;
  const cuffCenterZ = -0.018 * S;

  const L = strictLayout({
    S,
    totalH,
    ferruleH,
    rFerruleBase,
    rLowerTube,
    rUpperTube,
    collarY,
    gripY,
    gripLen,
    rGripMid,
    cuffHingeY,
    cuffHingeZ,
    rCuffArc,
    cuffBandH,
    cuffCenterY,
    cuffCenterZ,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matPrimary = makeMat('mat_crutch_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.05
  });
  const matShaft = makeMat('mat_crutch_shaft', 'metal_hardware', {
    color: pal.shaft, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_crutch_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.74
  });
  const matHardware = makeMat('mat_crutch_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_crutch_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPad = makeMat('mat_crutch_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_crutch_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crutch_primary) matByName.mat_crutch_primary.color.set(p.primary);
    if (matByName.mat_crutch_shaft) matByName.mat_crutch_shaft.color.set(p.shaft);
    if (matByName.mat_crutch_trim) matByName.mat_crutch_trim.color.set(p.trim);
    if (matByName.mat_crutch_hardware) matByName.mat_crutch_hardware.color.set(p.hardware);
    if (matByName.mat_crutch_rubber) matByName.mat_crutch_rubber.color.set(p.rubber);
    if (matByName.mat_crutch_pad) matByName.mat_crutch_pad.color.set(p.pad);
    if (matByName.mat_crutch_glow) {
      matByName.mat_crutch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crutch_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_crutch_glow, gHex, 1.45);
    }
  });

  // 1. Flared Anti-Slip Rubber Ferrule Foot
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rFerruleBase, 0],
    [L.rFerruleBase * 1.04, 0.012 * S],
    [L.rFerruleBase * 0.88, 0.024 * S],
    [L.rFerruleBase * 0.62, 0.044 * S],
    [L.rFerruleBase * 0.56, L.ferruleH - 0.008 * S],
    [L.rFerruleBase * 0.52, L.ferruleH],
    [0, L.ferruleH]
  ], 18);
  const ferruleMesh = markNamedPart(makeMesh('crutch_ferrule_foot', ferruleGeo, matRubber));
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const washerGeo = makeLatheProfile([
    [0, L.ferruleH - 0.004 * S],
    [L.rFerruleBase * 0.58, L.ferruleH - 0.004 * S],
    [L.rFerruleBase * 0.58, L.ferruleH + 0.012 * S],
    [L.rLowerTube * 1.24, L.ferruleH + 0.016 * S],
    [0, L.ferruleH + 0.016 * S]
  ], 14);
  const washerMesh = makeMesh('crutch_ferrule_washer', washerGeo, matHardware);
  animGroup.add(washerMesh);
  washerGeo.dispose();

  // 2. Lower Telescoping Aluminum Shaft + Detent Holes
  const lowerShaftGeo = makeLatheProfile([
    [0, L.ferruleH - 0.015 * S],
    [L.rLowerTube, L.ferruleH - 0.015 * S],
    [L.rLowerTube, L.collarY + 0.04 * S],
    [0, L.collarY + 0.04 * S]
  ], 14);
  const lowerShaft = markNamedPart(makeMesh('crutch_lower_shaft', lowerShaftGeo, matShaft));
  animGroup.add(lowerShaft);
  lowerShaftGeo.dispose();

  const detentGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, L.rLowerTube * 2.18, 8);
  detentGeo.rotateX(Math.PI / 2);
  const detentStartY = L.ferruleH + (hasShockAbsorber ? 0.195 * S : 0.065 * S);
  const detentEndY = L.collarY - 0.045 * S;
  const detentCount = 5;
  for (let i = 0; i < detentCount; i++) {
    const ty = detentStartY + (detentEndY - detentStartY) * (i / (detentCount - 1));
    const detent = makeMesh(`crutch_detent_hole_${i + 1}`, detentGeo, matRubber);
    detent.position.set(0, ty, 0);
    animGroup.add(detent);
  }
  detentGeo.dispose();

  // 3. Optional Shock-Absorber Coil Assembly + Safety Beacon Pod
  if (hasShockAbsorber) {
    const shockBotY = L.ferruleH + 0.032 * S;
    const shockTopY = L.ferruleH + 0.162 * S;
    const shockCapGeo = makeLatheProfile([
      [0, 0],
      [L.rLowerTube * 1.55, 0],
      [L.rLowerTube * 1.65, 0.014 * S],
      [L.rLowerTube * 1.35, 0.022 * S],
      [0, 0.022 * S]
    ], 14);
    const shockBot = markNamedPart(makeMesh('crutch_shock_cap_bot', shockCapGeo, matTrim));
    shockBot.position.set(0, shockBotY, 0);
    const shockTop = makeMesh('crutch_shock_cap_top', shockCapGeo, matTrim);
    shockTop.position.set(0, shockTopY, 0);
    shockTop.rotation.x = Math.PI;
    animGroup.add(shockBot, shockTop);
    shockCapGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(L.rLowerTube * 1.34, 0.0052 * S, 8, 16);
    coilGeo.rotateX(Math.PI / 2);
    for (let ci = 0; ci < 4; ci++) {
      const cy = shockBotY + 0.028 * S + ci * 0.024 * S;
      const coil = makeMesh(`crutch_shock_coil_${ci + 1}`, coilGeo, matHardware);
      coil.position.set(0, cy, 0);
      coil.rotation.z = 0.09;
      animGroup.add(coil);
    }
    coilGeo.dispose();

    const beaconY = L.collarY + (L.gripY - L.collarY) * 0.42;
    const beaconHousing = markNamedPart(makeMesh(
      'crutch_beacon_housing',
      bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.068 * S, 0.026 * S, 0.007 * S, 2, L.smoothness)),
      matPrimary
    ));
    beaconHousing.position.set(0, beaconY, L.rUpperTube + 0.006 * S);
    const beaconLens = makeMesh(
      'crutch_beacon_lens',
      makeRoundedBox(0.018 * S, 0.044 * S, 0.010 * S, 0.004 * S, 1, 2.4),
      matGlow,
      false
    );
    beaconLens.position.set(0, beaconY, L.rUpperTube + 0.017 * S);
    animGroup.add(beaconHousing, beaconLens);
  }

  // 4. Height-Lock Compression Collar + Brass Push-Pin + Asymmetric Cam Lever
  const collarGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rLowerTube * 1.48, -0.028 * S],
    [L.rUpperTube * 1.42, -0.016 * S],
    [L.rUpperTube * 1.46, 0.018 * S],
    [L.rUpperTube * 1.28, 0.032 * S],
    [0, 0.032 * S]
  ], 16);
  const collarMesh = markNamedPart(makeMesh('crutch_lock_collar', collarGeo, matPrimary));
  collarMesh.position.set(0, L.collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const ribGeo = makeRoundedBox(0.008 * S, 0.034 * S, 0.008 * S, 0.0025 * S, 1, 2.4);
  for (let ri = 0; ri < 4; ri++) {
    const ang = ri * (Math.PI * 0.5) + Math.PI * 0.25;
    const rib = makeMesh(`crutch_collar_rib_${ri + 1}`, ribGeo, matTrim);
    rib.position.set(Math.cos(ang) * L.rUpperTube * 1.42, L.collarY, Math.sin(ang) * L.rUpperTube * 1.42);
    rib.rotation.y = -ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const pushPinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.018 * S, 8);
  pushPinGeo.rotateX(Math.PI / 2);
  const pushPin = makeMesh('crutch_lock_pin', pushPinGeo, matHardware);
  pushPin.position.set(0, L.collarY - 0.012 * S, L.rUpperTube * 1.38);
  animGroup.add(pushPin);
  pushPinGeo.dispose();

  const camLever = makeMesh(
    'crutch_cam_lever',
    bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.052 * S, 0.016 * S, 0.005 * S, 1, 2.6)),
    matTrim
  );
  camLever.position.set(-L.rUpperTube * 1.65, L.collarY + 0.006 * S, 0);
  camLever.rotation.z = 0.24;
  animGroup.add(camLever);

  // 5. Upper Main Anodized Tube + Rear Spec Plate Decal
  const upperShaftGeo = makeLatheProfile([
    [0, L.collarY + 0.015 * S],
    [L.rUpperTube, L.collarY + 0.015 * S],
    [L.rUpperTube, L.gripY + 0.015 * S],
    [0, L.gripY + 0.015 * S]
  ], 16);
  const upperShaft = markNamedPart(makeMesh('crutch_upper_shaft', upperShaftGeo, matShaft));
  animGroup.add(upperShaft);
  upperShaftGeo.dispose();

  const specPlateY = L.collarY + (L.gripY - L.collarY) * 0.56;
  const specPlate = makeMesh(
    'crutch_spec_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.095 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
    matTrim
  );
  specPlate.position.set(0, specPlateY, -L.rUpperTube - 0.002 * S);
  animGroup.add(specPlate);

  const matSpecDecal = makeCanvasDecal('mat_crutch_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2533';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7FB5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MED-PRO', w * 0.5, 42, w - 20);
    ctx2d.fillStyle = '#7FB5FF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('130 KG', w * 0.5, 72, w - 20);
    for (let k = 0; k < 5; k++) {
      ctx2d.fillStyle = k % 2 === 0 ? '#00E5FF' : '#94A3B8';
      ctx2d.fillRect(22, 92 + k * 24, w - 44, 8);
    }
  }, { width: 128, height: 256, roughness: 0.32, metalness: 0.15 });
  mountSurfaceDecal('crutch_spec_decal', specPlate, matSpecDecal, [0.026 * S, 0.082 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Ergonomic Handgrip Hub, Contoured Forward Handle & Under-Gusset
  const gripHub = markNamedPart(makeMesh(
    'crutch_grip_hub',
    bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.072 * S, 0.056 * S, 0.014 * S, 2, L.smoothness)),
    matPrimary
  ));
  gripHub.position.set(0, L.gripY, 0);
  animGroup.add(gripHub);

  const hubBoltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.058 * S, 8);
  hubBoltGeo.rotateZ(Math.PI / 2);
  const hubBolt = makeMesh('crutch_hub_bolt', hubBoltGeo, matHardware);
  hubBolt.position.set(0, L.gripY, 0);
  animGroup.add(hubBolt);
  hubBoltGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0],
    [L.rGripMid * 0.88, 0],
    [L.rGripMid * 0.92, 0.022 * S],
    [L.rGripMid * 1.12, 0.058 * S],
    [L.rGripMid * 1.06, 0.095 * S],
    [L.rGripMid * 0.94, 0.118 * S],
    [L.rGripMid * 1.20, L.gripLen - 0.010 * S],
    [L.rGripMid * 1.08, L.gripLen],
    [0, L.gripLen]
  ], 16);
  const handgrip = markNamedPart(makeMesh('crutch_handgrip', gripGeo, matPrimary));
  handgrip.rotation.x = Math.PI / 2;
  handgrip.position.set(0, L.gripY, 0.014 * S);
  animGroup.add(handgrip);
  gripGeo.dispose();

  const palmPad = makeMesh(
    'crutch_palm_pad',
    makeRoundedBox(L.rGripMid * 1.72, 0.018 * S, L.gripLen * 0.68, 0.008 * S, 2, 2.2),
    matRubber
  );
  palmPad.position.set(0, L.gripY + L.rGripMid * 0.72, 0.014 * S + L.gripLen * 0.48);
  animGroup.add(palmPad);

  const reflectorGeo = new THREE.CylinderGeometry(L.rGripMid * 0.66, L.rGripMid * 0.74, 0.012 * S, 12);
  reflectorGeo.rotateX(Math.PI / 2);
  const reflectorMesh = markNamedPart(makeMesh('crutch_grip_reflector', reflectorGeo, matGlow, false));
  reflectorMesh.position.set(0, L.gripY, 0.014 * S + L.gripLen + 0.002 * S);
  animGroup.add(reflectorMesh);
  reflectorGeo.dispose();

  makeStrutBetween(
    'crutch_grip_gusset',
    [0, L.gripY - 0.082 * S, 0],
    [0, L.gripY - 0.014 * S, 0.014 * S + L.gripLen * 0.56],
    [0.010 * S, 0.009 * S],
    matTrim,
    { parent: animGroup, embed: 0.012 * S, radialSeg: 10 }
  );

  // 7. Rear-Angled Upper Forearm Strut
  makeStrutBetween(
    'crutch_upper_strut',
    [0, L.gripY + 0.010 * S, 0],
    [0, L.cuffHingeY, L.cuffHingeZ],
    [L.rUpperTube * 0.94, L.rUpperTube * 0.88],
    matShaft,
    { parent: animGroup, embed: 0.016 * S, radialSeg: 14 }
  );

  const upperClip = makeMesh(
    'crutch_upper_clip',
    bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.5)),
    matTrim
  );
  upperClip.position.set(0, (L.gripY + L.cuffHingeY) * 0.5, L.cuffHingeZ * 0.48);
  upperClip.rotation.x = -0.30;
  animGroup.add(upperClip);

  // 8. Hinged Forearm Cuff Assembly (Zeroed lever_pivot + cuff_fold_offset)
  const cuffPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.cuffHingeY, L.cuffHingeZ], {
    role: 'cuff_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 15] },
    defaultOpenRatio: openAmount
  }));
  const cuffOffset = makeOffsetGroup(cuffPivot, 'cuff_fold_offset', { rot: [-openAmount * 0.68, 0, 0] });

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.044 * S, 0.036 * S, 0.004 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const clevis = makeMesh(`crutch_cuff_clevis_${sgn > 0 ? 'l' : 'r'}`, clevisGeo, matTrim);
    clevis.position.set(sgn * 0.022 * S, 0.008 * S, 0);
    cuffOffset.add(clevis);
  }
  clevisGeo.dispose();

  const pivotBoltGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.062 * S, 10);
  pivotBoltGeo.rotateZ(Math.PI / 2);
  const pivotBolt = makeMesh('crutch_cuff_pivot_bolt', pivotBoltGeo, matHardware);
  cuffOffset.add(pivotBolt);
  pivotBoltGeo.dispose();

  const cuffStem = makeMesh(
    'crutch_cuff_stem',
    bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.042 * S, 0.028 * S, 0.007 * S, 1, 2.5)),
    matPrimary
  );
  cuffStem.position.set(0, 0.024 * S, -0.012 * S);
  cuffOffset.add(cuffStem);

  // Sculpted C-Shaped Open-Front Forearm Cuff (230 deg wrap around -Z)
  const arcSamples = 15;
  const startAng = -Math.PI * 0.64;
  const endAng = Math.PI * 0.64;
  const outerArcPts = [];
  const innerArcPts = [];
  for (let i = 0; i < arcSamples; i++) {
    const u = i / (arcSamples - 1);
    const a = startAng + (endAng - startAng) * u;
    const sx = Math.sin(a);
    const sz = -Math.cos(a);
    outerArcPts.push([sx * L.rCuffArc, L.cuffCenterY, L.cuffCenterZ + sz * L.rCuffArc]);
    innerArcPts.push([sx * (L.rCuffArc - 0.011 * S), L.cuffCenterY, L.cuffCenterZ + sz * (L.rCuffArc - 0.011 * S)]);
  }

  const cuffShellGeo = makeTaperedTube(outerArcPts, 0.0115 * S, 18, 10, {
    profile: 'strap',
    aspect: 4.0,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const cuffShell = markNamedPart(makeMesh('crutch_cuff_shell', cuffShellGeo, matPrimary));
  cuffOffset.add(cuffShell);
  cuffShellGeo.dispose();

  const cuffLinerGeo = makeTaperedTube(innerArcPts, 0.0075 * S, 16, 8, {
    profile: 'strap',
    aspect: 5.2,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const cuffLiner = markNamedPart(makeMesh('crutch_cuff_liner', cuffLinerGeo, matPad));
  cuffOffset.add(cuffLiner);
  cuffLinerGeo.dispose();

  const cuffTipGeo = makeRoundedBox(0.022 * S, L.cuffBandH * 0.94, 0.022 * S, 0.008 * S, 1, 2.3);
  for (const [ti, pt] of [outerArcPts[0], outerArcPts[outerArcPts.length - 1]].entries()) {
    const tip = makeMesh(`crutch_cuff_tip_${ti === 0 ? 'r' : 'l'}`, cuffTipGeo, matRubber);
    tip.position.set(pt[0], pt[1], pt[2]);
    cuffOffset.add(tip);
  }
  cuffTipGeo.dispose();

  // Back-3/4 Polish: Rear Medical Emblem Plate + Decal on Cuff Spine
  const badgePlate = markNamedPart(makeMesh(
    'crutch_cuff_badge_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.058 * S, 0.014 * S, 0.005 * S, 1, 2.5)),
    matTrim
  ));
  badgePlate.position.set(0, L.cuffCenterY, L.cuffCenterZ - L.rCuffArc - 0.009 * S);
  cuffOffset.add(badgePlate);

  const matCuffDecal = makeCanvasDecal('mat_crutch_cuff_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E11D48';
    ctx2d.fillRect(w * 0.41, h * 0.20, w * 0.18, h * 0.46);
    ctx2d.fillRect(w * 0.27, h * 0.34, w * 0.46, h * 0.18);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CLINIC', w * 0.5, h * 0.85, w - 32);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.08 });
  mountSurfaceDecal('crutch_cuff_badge_decal', badgePlate, matCuffDecal, [0.048 * S, 0.048 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: cuffOffset
  });

  // 9. Sockets & Analytical Colliders
  addSocket('grip', animGroup, [0, L.gripY, 0.014 * S + L.gripLen * 0.52], [0, 0, 0], {
    provides: 'tool',
    accepts: ['prop_small']
  });
  addSocket('cuff_rest', cuffOffset, [0, L.cuffCenterY, L.cuffCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', cuffOffset, [0, L.cuffCenterY + L.cuffBandH * 0.54, L.cuffCenterZ - L.rCuffArc], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([ferruleMesh, lowerShaft, upperShaft, gripHub, handgrip], {
    name: 'col_crutch_shaft',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider([cuffShell, cuffLiner, badgePlate], {
    name: 'col_crutch_cuff',
    type: 'box',
    parentNode: cuffOffset,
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