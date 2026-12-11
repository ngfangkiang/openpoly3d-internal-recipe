// Asset: aluminum_folding_walker | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Role: Clinical Lab Pro folding mobility frame with articulated side hinges, front wheel forks, and caddy pouch

export const meta = {
  id: 'aluminum_folding_walker',
  name: 'Aluminum Folding Walker',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_frame', 'medical_mobility_aid', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'walker', 'mobility', 'aluminum', 'folding'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    pouch_slot: 'Front crossbar mounting slot for medical caddy bag or oxygen pouch',
    hand_grip_l: 'Left ergonomic handgrip anchor for character hand interaction',
    hand_grip_r: 'Right ergonomic handgrip anchor for character hand interaction'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinic_silver',
      options: ['clinic_silver', 'anodized_teal', 'champagne_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.76,
      max: 0.96,
      step: 0.04
    },
    hasFrontWheels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFrontCaddy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Clinic Walker',
      values: { colorway: 'clinic_silver', accentColor: '', frameHeight: 0.86, hasFrontWheels: true, hasFrontCaddy: true, foldAmount: 0.0, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Basic Frame',
      values: { colorway: 'clinic_silver', accentColor: '', frameHeight: 0.76, hasFrontWheels: false, hasFrontCaddy: false, foldAmount: 0.0, scale: 0.90 }
    },
    grand_max: {
      label: 'Tall Wheeled Deluxe',
      values: { colorway: 'anodized_teal', accentColor: '', frameHeight: 0.96, hasFrontWheels: true, hasFrontCaddy: true, foldAmount: 0.0, scale: 1.10 }
    },
    night_or_state: {
      label: 'Folded Storage State',
      values: { colorway: 'champagne_gold', accentColor: '#00E5FF', frameHeight: 0.84, hasFrontWheels: true, hasFrontCaddy: false, foldAmount: 0.8, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pouch Glide Walker',
      values: { colorway: 'anodized_teal', accentColor: '#FF9E2C', frameHeight: 0.88, hasFrontWheels: false, hasFrontCaddy: true, foldAmount: 0.3, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_iv_stand',
    'clinic_folding_wheelchair',
    'medical_bedside_cabinet',
    'adjustable_forearm_crutch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinic_silver', 'anodized_teal', 'champagne_gold'], 'clinic_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 0.76, 0.96, 0.86);
  const hasFrontWheels = options.hasFrontWheels !== undefined ? Boolean(options.hasFrontWheels) : true;
  const hasFrontCaddy = options.hasFrontCaddy !== undefined ? Boolean(options.hasFrontCaddy) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasFrontWheels, hasFrontCaddy, foldAmount, scale: S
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
    clinic_silver:  { frame: '#C2CCD6', polymer: '#363E48', grip: '#2C323A', chrome: '#D8E1EA', caddy: '#2F6FD6', accent: '#E04848' },
    anodized_teal:  { frame: '#4C9BA4', polymer: '#2E3942', grip: '#262C33', chrome: '#CFD9E2', caddy: '#355C7D', accent: '#FF9E2C' },
    champagne_gold: { frame: '#CDB68E', polymer: '#463E38', grip: '#342E2A', chrome: '#DDD8CE', caddy: '#5A4A3E', accent: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinic_silver;
  const accentHex = resolveHex(accentColor, pal.accent);

  const frameH = frameHeight * S;
  const hingeX = 0.265 * S;
  const frameD = 0.42 * S;
  const frontZ = frameD * 0.5;
  const upperBarY = frameH - 0.145 * S;
  const lowerBarY = frameH * 0.56;
  const sideBraceY = frameH * 0.46;
  const legSplitY = 0.29 * S;
  const rTube = 0.0155 * S;
  const rLowerLeg = 0.0125 * S;
  const rGrip = 0.020 * S;
  const rWheel = 0.062 * S;
  const wheelW = 0.026 * S;
  const rTipBase = 0.024 * S;
  const tipH = 0.044 * S;
  const rearFlareX = 0.026 * S;

  const L = strictLayout({
    S, frameH, hingeX, frameD, frontZ, upperBarY, lowerBarY, sideBraceY, legSplitY,
    rTube, rLowerLeg, rGrip, rWheel, wheelW, rTipBase, tipH, rearFlareX,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matFrame = makeMat('mat_walker_aluminum', 'metal_hardware', {
    color: pal.frame, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matChrome = makeMat('mat_walker_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPolymer = makeMat('mat_walker_polymer', 'secondary_trim', {
    color: pal.polymer, roughness: 0.46, metalness: 0.04
  });
  const matGrip = makeMat('mat_walker_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_walker_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCaddy = makeMat('mat_walker_caddy', 'cloth_accent', {
    color: pal.caddy, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matAccent = makeMat('mat_walker_accent', 'emissive_core', {
    color: accentHex, roughness: 0.20, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: 0.16,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinic_silver;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_walker_aluminum) matByName.mat_walker_aluminum.color.set(p.frame);
    if (matByName.mat_walker_chrome) matByName.mat_walker_chrome.color.set(p.chrome);
    if (matByName.mat_walker_polymer) matByName.mat_walker_polymer.color.set(p.polymer);
    if (matByName.mat_walker_grip) matByName.mat_walker_grip.color.set(p.grip);
    if (matByName.mat_walker_caddy) matByName.mat_walker_caddy.color.set(p.caddy);
    if (matByName.mat_walker_accent) {
      matByName.mat_walker_accent.color.set(aHex);
      setDayEmissive(matByName.mat_walker_accent, aHex, 0.16);
      setNightEmissive(matByName.mat_walker_accent, aHex, 1.15);
    }
  });

  // ---- Primary: Front Stationary H-Frame & Release Mechanism ----
  const upperBarGeo = makeTaperedTube(
    [[-L.hingeX, L.upperBarY, L.frontZ], [0, L.upperBarY, L.frontZ + 0.012 * S], [L.hingeX, L.upperBarY, L.frontZ]],
    L.rTube, 14, 12
  );
  const upperBar = markNamedPart(makeMesh('walker_front_bar_upper', upperBarGeo, matFrame));
  animGroup.add(upperBar);
  upperBarGeo.dispose();

  const lowerBarGeo = makeTaperedTube(
    [[-L.hingeX, L.lowerBarY, L.frontZ], [0, L.lowerBarY, L.frontZ + 0.008 * S], [L.hingeX, L.lowerBarY, L.frontZ]],
    L.rTube * 0.90, 14, 10
  );
  const lowerBar = markNamedPart(makeMesh('walker_front_bar_lower', lowerBarGeo, matFrame));
  animGroup.add(lowerBar);
  lowerBarGeo.dispose();

  const releaseHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.056 * S, 0.052 * S, 0.012 * S, 2, L.smoothness));
  const releaseHousing = markNamedPart(makeMesh('walker_release_housing', releaseHousingGeo, matPolymer));
  releaseHousing.position.set(0, L.upperBarY, L.frontZ + 0.012 * S);
  animGroup.add(releaseHousing);
  releaseHousingGeo.dispose();

  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.022 * S, 0.036 * S, 0.007 * S, 2, 2.4));
  const releasePaddle = markNamedPart(makeMesh('walker_release_paddle', paddleGeo, matAccent));
  releasePaddle.position.set(0, L.upperBarY + 0.034 * S, L.frontZ + 0.010 * S);
  animGroup.add(releasePaddle);
  paddleGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_walker_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E04848';
    ctx2d.fillRect(20, 22, 10, 24);
    ctx2d.fillRect(13, 29, 24, 10);
    ctx2d.fillStyle = '#1E2836';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MED-PRO', 48, 34, w - 58);
    ctx2d.font = '12px sans-serif';
    ctx2d.fillStyle = '#526070';
    ctx2d.fillText('MAX 136 KG', 48, 50, w - 58);
  }, { width: 192, height: 68, roughness: 0.34, metalness: 0.08 });
  mountSurfaceDecal('walker_front_label', releaseHousing, matSpecDecal, [0.088 * S, 0.034 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front Hinge Knuckles & Pins (Left & Right)
  const knuckleGeo = makeLatheProfile([
    [0, -0.028 * S], [L.rTube * 1.48, -0.028 * S], [L.rTube * 1.62, -0.016 * S],
    [L.rTube * 1.62, 0.016 * S], [L.rTube * 1.48, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const hingePinGeo = makeLatheProfile([
    [0, -0.036 * S], [0.008 * S, -0.036 * S], [0.008 * S, 0.036 * S], [0, 0.036 * S]
  ], 8);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    for (const [kTag, ky] of [['upper', L.upperBarY], ['lower', L.lowerBarY]]) {
      const kn = markNamedPart(makeMesh(`walker_hinge_${kTag}_${tag}`, knuckleGeo, matPolymer));
      kn.position.set(sgn * L.hingeX, ky, L.frontZ);
      animGroup.add(kn);
      const pin = makeMesh(`walker_hinge_pin_${kTag}_${tag}`, hingePinGeo, matChrome);
      pin.position.set(sgn * L.hingeX, ky, L.frontZ);
      animGroup.add(pin);
    }
  }
  knuckleGeo.dispose();
  hingePinGeo.dispose();

  // Optional Front Medical Caddy Pouch (Structure Knob)
  if (hasFrontCaddy) {
    const caddyW = L.hingeX * 1.42;
    const caddyH = 0.21 * S;
    const caddyD = 0.052 * S;
    const caddyY = L.upperBarY - 0.145 * S;
    const caddyZ = L.frontZ + 0.038 * S;

    const caddyGeo = makeRoundedBox(caddyW, caddyH, caddyD, 0.016 * S, 2, 2.35);
    const caddyBody = markNamedPart(makeMesh('walker_front_caddy', caddyGeo, matCaddy));
    caddyBody.position.set(0, caddyY, caddyZ);
    animGroup.add(caddyBody);
    caddyGeo.dispose();

    const pocketGeo = makeRecessedPanel(caddyW * 0.84, caddyH * 0.56, 0.022 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
    const pocket = markNamedPart(makeMesh('walker_caddy_pocket', pocketGeo, matCaddy));
    pocket.position.set(0, caddyY - 0.026 * S, caddyZ + caddyD * 0.5 + 0.006 * S);
    animGroup.add(pocket);
    pocketGeo.dispose();

    const trimStripGeo = makeRoundedBox(caddyW * 0.96, 0.016 * S, caddyD + 0.010 * S, 0.006 * S, 1, 2.5);
    const trimStrip = makeMesh('walker_caddy_trim', trimStripGeo, matPolymer);
    trimStrip.position.set(0, caddyY + caddyH * 0.5 - 0.008 * S, caddyZ);
    animGroup.add(trimStrip);
    trimStripGeo.dispose();

    for (const sgn of [-1, 1]) {
      const sx = sgn * caddyW * 0.34;
      const strapPts = [
        [sx, caddyY + caddyH * 0.44, caddyZ],
        [sx, L.upperBarY + L.rTube * 1.35, L.frontZ + 0.022 * S],
        [sx, L.upperBarY + L.rTube * 1.35, L.frontZ - 0.010 * S],
        [sx, L.upperBarY - L.rTube * 1.35, L.frontZ - 0.010 * S],
        [sx, caddyY + caddyH * 0.36, caddyZ - caddyD * 0.42]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.010 * S, 12, 8, { profile: 'strap', aspect: 0.45 });
      const strap = makeMesh(`walker_caddy_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matPolymer);
      animGroup.add(strap);
      strapGeo.dispose();
    }

    const matCaddyBadge = makeCanvasDecal('mat_walker_caddy_badge', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E04848';
      ctx2d.fillRect(w * 0.42, h * 0.18, w * 0.16, h * 0.64);
      ctx2d.fillRect(w * 0.18, h * 0.42, w * 0.64, h * 0.16);
    }, { width: 96, height: 96, roughness: 0.42, metalness: 0.04, clipCircle: true });
    mountSurfaceDecal('walker_caddy_emblem', pocket, matCaddyBadge, [0.052 * S, 0.052 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // ---- Shared Reusable Geometries for Left & Right Side Frames ----
  const gripGeo = makeLatheProfile([
    [0, -0.095 * S], [L.rGrip * 1.15, -0.095 * S], [L.rGrip * 1.15, -0.082 * S],
    [L.rGrip * 0.94, -0.072 * S], [L.rGrip * 1.04, -0.045 * S], [L.rGrip * 0.96, -0.015 * S],
    [L.rGrip * 1.04, 0.015 * S], [L.rGrip * 0.96, 0.045 * S], [L.rGrip * 1.04, 0.072 * S],
    [L.rGrip * 1.15, 0.082 * S], [L.rGrip * 1.15, 0.095 * S], [0, 0.095 * S]
  ], 14);
  gripGeo.rotateX(Math.PI / 2);

  const collarGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rTube * 1.28, -0.016 * S], [L.rTube * 1.32, 0],
    [L.rTube * 1.24, 0.018 * S], [0, 0.018 * S]
  ], 12);

  const rubberTipGeo = makeLatheProfile([
    [0, 0], [L.rTipBase, 0], [L.rTipBase * 0.96, 0.010 * S],
    [L.rLowerLeg * 1.32, 0.024 * S], [L.rLowerLeg * 1.25, L.tipH], [0, L.tipH]
  ], 14);

  const wheelTireGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5], [L.rWheel * 0.88, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34], [L.rWheel * 0.88, L.wheelW * 0.5], [0, L.wheelW * 0.5]
  ], 18);
  wheelTireGeo.rotateZ(Math.PI / 2);

  const wheelHubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.56], [L.rWheel * 0.52, -L.wheelW * 0.56], [L.rWheel * 0.56, -L.wheelW * 0.36],
    [L.rWheel * 0.56, L.wheelW * 0.36], [L.rWheel * 0.52, L.wheelW * 0.56], [0, L.wheelW * 0.56]
  ], 14);
  wheelHubGeo.rotateZ(Math.PI / 2);

  const detentPinGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  const sideOffsets = {};

  // ---- Secondary: Articulated Left & Right Folding Side Frames ----
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const foldAng = sgn > 0 ? foldAmount * 1.18 : -foldAmount * 0.88;
    const limitsY = sgn > 0 ? [0, 72] : [-55, 0];

    const sidePivot = markNamedPart(mountPivotAtLocal(`side_frame_${tag}_pivot`, animGroup, [sgn * L.hingeX, 0, L.frontZ], {
      role: 'folding_frame_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: foldAmount
    }));
    const sideOff = makeOffsetGroup(sidePivot, `side_frame_${tag}_offset`, { rot: [0, foldAng, 0] });
    sideOffsets[tag] = sideOff;

    const rX = sgn * L.rearFlareX;
    const archPts = [
      [0, L.legSplitY, 0],
      [0, L.frameH - 0.08 * S, 0],
      [0, L.frameH - 0.018 * S, -0.018 * S],
      [rX * 0.25, L.frameH, -0.075 * S],
      [rX * 0.65, L.frameH, -L.frameD + 0.075 * S],
      [rX * 0.90, L.frameH - 0.018 * S, -L.frameD + 0.018 * S],
      [rX, L.frameH - 0.08 * S, -L.frameD],
      [rX, L.legSplitY, -L.frameD]
    ];
    const archGeo = makeTaperedTube(archPts, L.rTube, 26, 12);
    const archMesh = markNamedPart(makeMesh(`walker_side_arch_${tag}`, archGeo, matFrame));
    sideOff.add(archMesh);
    archGeo.dispose();

    // Contoured Rubber Handgrip
    const grip = markNamedPart(makeMesh(`walker_hand_grip_${tag}`, gripGeo, matGrip));
    grip.position.set(rX * 0.45, L.frameH, -L.frameD * 0.5);
    sideOff.add(grip);

    // Mid-Height Side Brace Strut + End Collars
    makeStrutBetween(
      `walker_side_brace_${tag}`,
      [0, L.sideBraceY, 0],
      [rX, L.sideBraceY, -L.frameD],
      L.rTube * 0.82, matFrame,
      { parent: sideOff, embed: 0.010 * S, radialSeg: 10 }
    );

    const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.016 * S, 0.075 * S, 0.003 * S, 1, 2.5));
    const reflector = makeMesh(`walker_reflector_${tag}`, reflectorGeo, matAccent, false);
    reflector.position.set(rX * 0.5 + sgn * (L.rTube * 0.85), L.sideBraceY, -L.frameD * 0.5);
    sideOff.add(reflector);
    reflectorGeo.dispose();

    // Rear Telescoping Lower Leg + Height Detent Pins + Rubber Ferrule Tip
    const collarR = makeMesh(`walker_leg_collar_r_${tag}`, collarGeo, matPolymer);
    collarR.position.set(rX, L.legSplitY, -L.frameD);
    sideOff.add(collarR);

    makeStrutBetween(
      `walker_lower_leg_r_${tag}`,
      [rX, L.legSplitY + 0.02 * S, -L.frameD],
      [rX, L.tipH * 0.72, -L.frameD],
      L.rLowerLeg, matChrome,
      { parent: sideOff, embed: 0.006 * S, radialSeg: 10 }
    );

    for (let pi = 0; pi < 4; pi++) {
      const pinY = L.tipH + 0.045 * S + pi * 0.042 * S;
      const dPin = makeMesh(`walker_detent_r_${tag}_${pi}`, detentPinGeo, matPolymer);
      dPin.position.set(rX + sgn * L.rLowerLeg, pinY, -L.frameD);
      sideOff.add(dPin);
    }

    const rearTip = markNamedPart(makeMesh(`walker_rear_tip_${tag}`, rubberTipGeo, matRubber));
    rearTip.position.set(rX, 0, -L.frameD);
    sideOff.add(rearTip);

    // Front Telescoping Lower Leg + Wheel Fork Assembly OR Rubber Ferrule Tip
    const collarF = makeMesh(`walker_leg_collar_f_${tag}`, collarGeo, matPolymer);
    collarF.position.set(0, L.legSplitY, 0);
    sideOff.add(collarF);

    if (hasFrontWheels) {
      const forkTopY = L.rWheel * 2 + 0.024 * S;
      makeStrutBetween(
        `walker_lower_leg_f_${tag}`,
        [0, L.legSplitY + 0.02 * S, 0],
        [0, forkTopY - 0.008 * S, 0],
        L.rLowerLeg, matChrome,
        { parent: sideOff, embed: 0.006 * S, radialSeg: 10 }
      );

      for (let pi = 0; pi < 3; pi++) {
        const pinY = forkTopY + 0.028 * S + pi * 0.038 * S;
        const dPin = makeMesh(`walker_detent_f_${tag}_${pi}`, detentPinGeo, matPolymer);
        dPin.position.set(sgn * L.rLowerLeg, pinY, 0);
        sideOff.add(dPin);
      }

      const forkCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW + 0.022 * S, 0.022 * S, 0.034 * S, 0.006 * S, 1, 2.5));
      const forkCrown = markNamedPart(makeMesh(`walker_fork_crown_${tag}`, forkCrownGeo, matPolymer));
      forkCrown.position.set(0, forkTopY, 0);
      sideOff.add(forkCrown);
      forkCrownGeo.dispose();

      const forkArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.rWheel + 0.024 * S, 0.024 * S, 0.003 * S, 1, 2.5));
      for (const fx of [-1, 1]) {
        const arm = makeMesh(`walker_fork_arm_${tag}_${fx > 0 ? 'o' : 'i'}`, forkArmGeo, matChrome);
        arm.position.set(fx * (L.wheelW * 0.5 + 0.007 * S), L.rWheel + (forkTopY - L.rWheel) * 0.5, 0);
        sideOff.add(arm);
      }
      forkArmGeo.dispose();

      const tire = markNamedPart(makeMesh(`walker_front_wheel_${tag}`, wheelTireGeo, matRubber));
      tire.position.set(0, L.rWheel, 0);
      const hub = makeMesh(`walker_wheel_hub_${tag}`, wheelHubGeo, matPolymer);
      hub.position.set(0, L.rWheel, 0);
      sideOff.add(tire, hub);
    } else {
      makeStrutBetween(
        `walker_lower_leg_f_${tag}`,
        [0, L.legSplitY + 0.02 * S, 0],
        [0, L.tipH * 0.72, 0],
        L.rLowerLeg, matChrome,
        { parent: sideOff, embed: 0.006 * S, radialSeg: 10 }
      );

      for (let pi = 0; pi < 4; pi++) {
        const pinY = L.tipH + 0.045 * S + pi * 0.042 * S;
        const dPin = makeMesh(`walker_detent_f_${tag}_${pi}`, detentPinGeo, matPolymer);
        dPin.position.set(sgn * L.rLowerLeg, pinY, 0);
        sideOff.add(dPin);
      }

      const frontTip = markNamedPart(makeMesh(`walker_front_tip_${tag}`, rubberTipGeo, matRubber));
      frontTip.position.set(0, 0, 0);
      sideOff.add(frontTip);
    }
  }

  gripGeo.dispose();
  collarGeo.dispose();
  rubberTipGeo.dispose();
  wheelTireGeo.dispose();
  wheelHubGeo.dispose();
  detentPinGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  addSocket('pouch_slot', animGroup, [0, L.upperBarY - 0.145 * S, L.frontZ + 0.040 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('hand_grip_l', sideOffsets.l, [L.rearFlareX * 0.45, L.frameH + L.rGrip, -L.frameD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('hand_grip_r', sideOffsets.r, [-L.rearFlareX * 0.45, L.frameH + L.rGrip, -L.frameD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addAutoCollider(animGroup, {
    name: 'col_walker_frame',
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