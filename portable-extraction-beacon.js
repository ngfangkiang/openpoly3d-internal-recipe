// Asset: portable_extraction_beacon | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Deployable tactical extraction beacon with tripod stabilizers, front console, activation lever, and telescoping emitter mast.
// Rig: hinge_mechanism (lever_pivot, drawer_mast_pivot, core_pivot) | Zeroed Rest Pose

export const meta = {
  id: 'portable_extraction_beacon',
  name: 'Portable Extraction Beacon',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'signal_emitter', 'customizable_colorway'],
  sceneTags: ['extraction', 'beacon', 'tactical', 'scifi', 'trigger', 'gameplay', 'deployable'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the telescoping beacon head for vertical extraction beam VFX or status signifiers',
    interior_socket: 'Front recessed telemetry bay for data drives, override keys, or status VFX',
    slot_1: 'Side battery/module mount point for auxiliary power cells or small tactical props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_amber',
      options: ['rescue_amber', 'orbital_white', 'hazard_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.50,
      max: 1.05,
      step: 0.05
    },
    hasSidePods: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    deployAmount: {
      type: 'number',
      group: 'state',
      default: 0.4,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rescue Extraction Beacon',
      values: { colorway: 'rescue_amber', accentColor: '', mastHeight: 0.72, hasSidePods: true, deployAmount: 0.4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stowed Field Relay',
      values: { colorway: 'hazard_olive', accentColor: '', mastHeight: 0.50, hasSidePods: false, deployAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Full-Mast Orbital Uplink',
      values: { colorway: 'orbital_white', accentColor: '', mastHeight: 1.05, hasSidePods: true, deployAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Active Signal',
      values: { colorway: 'rescue_amber', accentColor: '#00E5FF', mastHeight: 0.80, hasSidePods: true, deployAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Recon Transponder',
      values: { colorway: 'orbital_white', accentColor: '#FF9E2C', mastHeight: 0.90, hasSidePods: false, deployAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_supply_drop_pod',
    'portable_comms_relay_case',
    'field_battery_power_cell',
    'perimeter_motion_sensor_tripod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_amber', 'orbital_white', 'hazard_olive'], 'rescue_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 0.50, 1.05, 0.72);
  const hasSidePods = options.hasSidePods !== undefined ? Boolean(options.hasSidePods) : true;
  const deployAmount = clamp(options.deployAmount, 0.0, 1.0, 0.4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasSidePods, deployAmount, nightMode, scale: scaleVal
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
    rescue_amber:  { primary: '#D96B27', trim: '#353C46', steel: '#B2BECB', brass: '#D4A24C', core: '#00E5FF', glass: '#9EE6FF', danger: '#D9383A' },
    orbital_white: { primary: '#DDE4EC', trim: '#2C3545', steel: '#B8C4D0', brass: '#E0A948', core: '#FF9E2C', glass: '#B5E8FF', danger: '#E0483E' },
    hazard_olive:  { primary: '#526A46', trim: '#2F343B', steel: '#9AA5B1', brass: '#D4A24C', core: '#FF3B6B', glass: '#A8D8EA', danger: '#E09F24' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_amber;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const footH = 0.048 * S;
  const rFoot = 0.072 * S;
  const tripodRadius = 0.36 * S;
  const hubBotY = 0.14 * S;
  const hubH = 0.11 * S;
  const bodyW = 0.38 * S;
  const bodyH = 0.40 * S;
  const bodyD = 0.34 * S;
  const bodyBotY = hubBotY + hubH - 0.016 * S;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const collarH = 0.078 * S;
  const rCollar = 0.125 * S;
  const rMast = 0.042 * S;
  const mastBaseY = bodyTopY + collarH * 0.55;
  const mastTravel = 0.34 * S;
  const mastLen = mastHeight * S;
  const lanternBaseH = 0.072 * S;
  const lanternGlassH = 0.19 * S;
  const lanternCapH = 0.068 * S;
  const rLantern = 0.105 * S;
  const rGlass = 0.082 * S;
  const rCore = 0.042 * S;

  const L = strictLayout({
    S, footH, rFoot, tripodRadius, hubBotY, hubH,
    bodyW, bodyH, bodyD, bodyBotY, bodyCenterY, bodyTopY,
    collarH, rCollar, rMast, mastBaseY, mastTravel, mastLen,
    lanternBaseH, lanternGlassH, lanternCapH, rLantern, rGlass, rCore,
    hasSidePods, deployAmount
  });

  const matBody = makeMat('mat_beacon_body', 'primary_surface', {
    color: pal.primary, roughness: 0.48, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_beacon_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_beacon_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_beacon_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matDanger = makeMat('mat_beacon_danger', 'cloth_accent', {
    color: pal.danger, roughness: 0.44, metalness: 0.06
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matCore, {
    pulseHz: 1.4,
    pulseAmpRange: [0.65, 1.35]
  });

  const matScreenDecal = makeCanvasDecal('mat_beacon_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1720';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A4C';
    ctx2d.lineWidth = 4;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 12); ctx2d.lineTo(gx, h - 12); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(12, gy); ctx2d.lineTo(w - 12, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('EXTRACT UPLINK', 28, 58, w - 56);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('FREQ 406.0 MHz', 28, 102, w - 56);
    for (let bi = 0; bi < 6; bi++) {
      ctx2d.fillStyle = bi < 5 ? '#00E5FF' : '#284552';
      const bh = 22 + bi * 14;
      ctx2d.fillRect(32 + bi * 34, h - 30 - bh, 22, bh);
    }
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SIGNAL LOCK', 265, h - 54, w - 290);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(265, h - 38, 190, 12);
  }, {
    width: 512, height: 256, transparent: false,
    roughness: 0.20, metalness: 0.08,
    emissive: coreHex, emissiveIntensity: nightMode ? 0.85 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_beacon_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 18, 0);
      ctx2d.lineTo(sx + 18 - 26, 26); ctx2d.lineTo(sx - 26, 26);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 26); ctx2d.lineTo(sx + 18, h - 26);
      ctx2d.lineTo(sx + 18 - 26, h); ctx2d.lineTo(sx - 26, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RF EMITTER // UNIT 07', w * 0.5, h * 0.5 + 9, w - 24);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_amber;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_beacon_body) matByName.mat_beacon_body.color.set(p.primary);
    if (matByName.mat_beacon_trim) matByName.mat_beacon_trim.color.set(p.trim);
    if (matByName.mat_beacon_steel) matByName.mat_beacon_steel.color.set(p.steel);
    if (matByName.mat_beacon_brass) matByName.mat_beacon_brass.color.set(p.brass);
    if (matByName.mat_beacon_danger) matByName.mat_beacon_danger.color.set(p.danger);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(p.glass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(cHex);
      setDayEmissive(matByName.mat_beacon_core, cHex, 0.35);
      setNightEmissive(matByName.mat_beacon_core, cHex, 1.55);
    }
    if (matByName.mat_beacon_screen_decal) {
      setDayEmissive(matByName.mat_beacon_screen_decal, cHex, 0.24);
      setNightEmissive(matByName.mat_beacon_screen_decal, cHex, 0.85);
    }
  });

  // 1. Tripod Stabilizer Base & Lower Hub (3 legs at 60deg, 180deg, 300deg leaving +Z clear)
  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.165 * S, 0.025 * S],
    [0.165 * S, L.hubH - 0.022 * S],
    [0.140 * S, L.hubH],
    [0, L.hubH]
  ], lodSeg(12, 8)));
  const hubMesh = markNamedPart(makeMesh('beacon_tripod_hub', hubGeo, matTrim));
  hubMesh.position.set(0, L.hubBotY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const footPadGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.94, L.footH * 0.65],
    [L.rFoot * 0.72, L.footH],
    [0, L.footH]
  ], lodSeg(12, 8));
  const footCuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.010 * S, 1, 2.5));
  const kneeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.072 * S, 0.012 * S, 1, 2.5));

  const legAngles = [Math.PI / 3, Math.PI, -Math.PI / 3];
  for (const [li, ang] of legAngles.entries()) {
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const fx = sx * L.tripodRadius;
    const fz = sz * L.tripodRadius;

    const footPad = makeMesh(`beacon_foot_pad_${li + 1}`, footPadGeo, matTrim);
    footPad.position.set(fx, 0, fz);
    animGroup.add(footPad);

    const footCuff = makeMesh(`beacon_foot_cuff_${li + 1}`, footCuffGeo, matSteel);
    footCuff.position.set(fx, L.footH + 0.012 * S, fz);
    footCuff.rotation.y = ang;
    animGroup.add(footCuff);

    const kneeX = sx * 0.145 * S;
    const kneeZ = sz * 0.145 * S;
    const kneeY = L.hubBotY + L.hubH * 0.58;
    const kneeCap = makeMesh(`beacon_leg_knee_${li + 1}`, kneeCapGeo, matBrass);
    kneeCap.position.set(kneeX, kneeY, kneeZ);
    kneeCap.rotation.y = ang;
    animGroup.add(kneeCap);

    makeStrutBetween(
      `beacon_leg_strut_${li + 1}`,
      [fx, L.footH + 0.014 * S, fz],
      [kneeX, kneeY, kneeZ],
      [0.024 * S, 0.028 * S],
      matSteel,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    makeStrutBetween(
      `beacon_leg_brace_${li + 1}`,
      [sx * (L.tripodRadius * 0.64), L.footH + 0.078 * S, sz * (L.tripodRadius * 0.64)],
      [sx * 0.135 * S, L.bodyBotY + 0.085 * S, sz * 0.135 * S],
      [0.014 * S, 0.014 * S],
      matTrim,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footPadGeo.dispose(); footCuffGeo.dispose(); kneeCapGeo.dispose();

  // 2. Main Chassis Core & Protective Corner Bumpers
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.036 * S, 2, 2.45, 0.94));
  const bodyMesh = markNamedPart(makeMesh('beacon_chassis_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.bodyH * 0.86, 0.068 * S, 0.014 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`beacon_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.018 * S), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.018 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // 3. Front Recessed Telemetry Console (+Z)
  const consoleW = L.bodyW * 0.70;
  const consoleH = L.bodyH * 0.62;
  const consoleD = 0.044 * S;
  const consoleY = L.bodyCenterY + 0.012 * S;
  const consoleZ = L.bodyD * 0.5 + 0.008 * S;
  const consoleFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    consoleW, consoleH, consoleD, 0.022 * S, 0.024 * S, 0.008 * S, { face: '+z' }
  ));
  const consoleFrame = markNamedPart(makeMesh('beacon_front_console', consoleFrameGeo, matTrim));
  consoleFrame.position.set(0, consoleY, consoleZ);
  animGroup.add(consoleFrame);
  consoleFrameGeo.dispose();

  const screenPlateW = consoleW - 0.056 * S;
  const screenPlateH = consoleH * 0.56;
  const screenPlateGeo = makeRoundedBox(screenPlateW, screenPlateH, 0.012 * S, 0.003 * S, 1, 2.6);
  const screenPlate = makeMesh('beacon_screen_plate', screenPlateGeo, matTrim);
  screenPlate.position.set(0, consoleY + consoleH * 0.14, consoleZ + 0.002 * S);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('beacon_screen_ui', screenPlate, matScreenDecal, [screenPlateW * 0.94, screenPlateH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.4));
  const btnRed = makeMesh('beacon_trigger_button', btnGeo, matDanger);
  btnRed.position.set(-0.052 * S, consoleY - consoleH * 0.28, consoleZ + 0.012 * S);
  animGroup.add(btnRed);
  btnGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.017 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const dialMesh = makeMesh('beacon_freq_dial', dialGeo, matBrass);
  dialMesh.rotation.x = Math.PI / 2;
  dialMesh.position.set(0.056 * S, consoleY - consoleH * 0.28, consoleZ + 0.004 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  // 4. Rear Service Bay, Cooling Louvers & Hazard Stencil (-Z Back-3/4 Polish)
  const rearBayW = L.bodyW * 0.66;
  const rearBayH = L.bodyH * 0.36;
  const rearBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    rearBayW, rearBayH, 0.036 * S, 0.020 * S, 0.020 * S, 0.007 * S, { face: '-z' }
  ));
  const rearBay = markNamedPart(makeMesh('beacon_rear_vent_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.bodyCenterY + 0.072 * S, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const finGeo = makeRoundedBox(rearBayW - 0.052 * S, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.6);
  for (let fi = 0; fi < 3; fi++) {
    const fin = makeMesh(`beacon_rear_fin_${fi + 1}`, finGeo, matSteel);
    fin.position.set(0, L.bodyCenterY + 0.038 * S + fi * 0.034 * S, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.64, L.bodyH * 0.28, 0.018 * S, 0.005 * S, 1, 2.6));
  const rearPlate = makeMesh('beacon_rear_hazard_plate', rearPlateGeo, matTrim);
  rearPlate.position.set(0, L.bodyCenterY - 0.095 * S, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('beacon_rear_hazard_stencil', rearPlate, matHazardDecal, [L.bodyW * 0.58, L.bodyH * 0.24], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Top Deck Collar, Domed Brass Bolts & Forged Carry Handles (Top-Down Polish)
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.15, 0],
    [L.rCollar * 1.12, L.collarH * 0.35],
    [L.rCollar * 0.92, L.collarH * 0.82],
    [L.rCollar * 0.72, L.collarH],
    [0, L.collarH]
  ], lodSeg(12, 8)));
  const collarMesh = markNamedPart(makeMesh('beacon_top_collar', collarGeo, matSteel));
  collarMesh.position.set(0, L.bodyTopY - 0.012 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let bi = 0; bi < 6; bi++) {
    const ba = (bi / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`beacon_collar_bolt_${bi + 1}`, boltGeo, matBrass);
    bolt.position.set(
      Math.sin(ba) * L.rCollar * 0.96,
      L.bodyTopY + L.collarH * 0.34,
      Math.cos(ba) * L.rCollar * 0.96
    );
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  for (const [hi, sx] of [-1, 1].entries()) {
    const hx = sx * (L.bodyW * 0.36);
    const handlePts = [
      [hx, L.bodyTopY - 0.006 * S, -0.095 * S],
      [hx + sx * 0.018 * S, L.bodyTopY + 0.068 * S, -0.078 * S],
      [hx + sx * 0.022 * S, L.bodyTopY + 0.082 * S, 0],
      [hx + sx * 0.018 * S, L.bodyTopY + 0.068 * S, 0.078 * S],
      [hx, L.bodyTopY - 0.006 * S, 0.095 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 14, 8);
    const handleMesh = markNamedPart(makeMesh(`beacon_carry_handle_${hi === 0 ? 'r' : 'l'}`, handleGeo, matSteel));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    for (const sz of [-1, 1]) {
      const hm = makeMesh(`beacon_handle_mount_${hi === 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, handleMountGeo, matTrim);
      hm.position.set(hx, L.bodyTopY + 0.004 * S, sz * 0.095 * S);
      animGroup.add(hm);
    }
  }
  handleMountGeo.dispose();

  // 6. Optional Side Telemetry & Battery Pods (hasSidePods structure knob + Hero Asymmetry)
  if (L.hasSidePods) {
    const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.21 * S, 0.16 * S, 0.014 * S, 1, 2.5));
    const battPod = markNamedPart(makeMesh('beacon_battery_pod_l', battGeo, matTrim));
    battPod.position.set(L.bodyW * 0.5 + 0.028 * S, L.bodyCenterY - 0.015 * S, 0);
    animGroup.add(battPod);
    battGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.056 * S, 0.006 * S, 1, 2.6));
    const battClasp = makeMesh('beacon_battery_clasp', claspGeo, matBrass);
    battClasp.position.set(L.bodyW * 0.5 + 0.062 * S, L.bodyCenterY + 0.072 * S, 0);
    animGroup.add(battClasp);
    claspGeo.dispose();

    const ledGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.036 * S, 0.003 * S, 1, 2.4);
    for (let li = 0; li < 3; li++) {
      const led = makeMesh(`beacon_batt_led_${li + 1}`, ledGeo, matCore, false);
      led.position.set(L.bodyW * 0.5 + 0.065 * S, L.bodyCenterY - 0.055 * S + li * 0.030 * S, 0);
      animGroup.add(led);
    }
    ledGeo.dispose();

    const transGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.17 * S, 0.13 * S, 0.014 * S, 1, 2.5));
    const transPod = markNamedPart(makeMesh('beacon_transponder_pod_r', transGeo, matBody));
    transPod.position.set(-L.bodyW * 0.5 - 0.022 * S, L.bodyCenterY + 0.025 * S, -0.024 * S);
    animGroup.add(transPod);
    transGeo.dispose();

    const sideWhipPts = [
      [-L.bodyW * 0.5 - 0.032 * S, L.bodyCenterY + 0.095 * S, -0.045 * S],
      [-L.bodyW * 0.5 - 0.042 * S, L.bodyTopY + 0.14 * S, -0.052 * S],
      [-L.bodyW * 0.5 - 0.054 * S, L.bodyTopY + 0.30 * S, -0.062 * S]
    ];
    const sideWhipGeo = makeTaperedTube(sideWhipPts, [0.010 * S, 0.006 * S, 0.004 * S], 10, 6);
    const sideWhip = markNamedPart(makeMesh('beacon_side_whip_r', sideWhipGeo, matSteel));
    animGroup.add(sideWhip);
    sideWhipGeo.dispose();

    const whipTip = makeMesh('beacon_side_whip_tip', new THREE.SphereGeometry(0.011 * S, 8, 6), matBrass);
    whipTip.position.set(-L.bodyW * 0.5 - 0.054 * S, L.bodyTopY + 0.30 * S, -0.062 * S);
    animGroup.add(whipTip);
  }

  // 7. Articulated Extraction Activation Lever (lever_pivot, rigid_pivot)
  const leverX = -L.bodyW * 0.5 - 0.018 * S;
  const leverY = L.bodyCenterY - 0.035 * S;
  const leverZ = 0.072 * S;
  const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.078 * S, 0.078 * S, 0.010 * S, 1, 2.5));
  const leverBase = makeMesh('beacon_lever_housing', leverBaseGeo, matSteel);
  leverBase.position.set(leverX + 0.012 * S, leverY, leverZ);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX - 0.008 * S, leverY, leverZ], {
    role: 'activation_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: deployAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-deployAmount * 0.85, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, 0], [0.012 * S, 0], [0.010 * S, 0.145 * S], [-0.010 * S, 0.145 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const leverArm = makeMesh('beacon_lever_arm', leverArmGeo, matSteel);
  leverArm.position.set(-0.012 * S, 0, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.022 * S, 0.014 * S], [0.022 * S, 0.068 * S], [0.016 * S, 0.076 * S], [0, 0.076 * S]
  ], 10);
  const leverGrip = makeMesh('beacon_lever_grip', leverGripGeo, matDanger);
  leverGrip.rotation.z = Math.PI / 2;
  leverGrip.position.set(0.018 * S, 0.142 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 8. Telescoping Extraction Mast (drawer_mast_pivot, prismatic_slide along +Y)
  const mastPivot = markNamedPart(mountPivotAtLocal('drawer_mast_pivot', animGroup, [0, L.mastBaseY, 0], {
    role: 'telescoping_mast',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.mastTravel] },
    defaultOpenRatio: deployAmount
  }));
  const mastOffset = makeOffsetGroup(mastPivot, 'mast_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, deployAmount * L.mastTravel, 0]
  });

  // Lower tube stays buried inside chassis collar even at 100% deployAmount
  const shaftBotY = -L.mastTravel - 0.065 * S;
  const shaftTopY = L.mastLen;
  const mastShaftGeo = makeLatheProfile([
    [0, shaftBotY],
    [L.rMast, shaftBotY],
    [L.rMast, shaftTopY * 0.48],
    [L.rMast * 1.18, shaftTopY * 0.50],
    [L.rMast * 1.18, shaftTopY * 0.56],
    [L.rMast * 0.84, shaftTopY * 0.58],
    [L.rMast * 0.84, shaftTopY + 0.015 * S],
    [0, shaftTopY + 0.015 * S]
  ], lodSeg(12, 8));
  const mastShaft = markNamedPart(makeMesh('beacon_mast_shaft', mastShaftGeo, matSteel));
  mastOffset.add(mastShaft);
  mastShaftGeo.dispose();

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.72, 0],
    [L.rLantern, L.lanternBaseH * 0.45],
    [L.rLantern, L.lanternBaseH],
    [0, L.lanternBaseH]
  ], lodSeg(12, 8)));
  const lanternBase = markNamedPart(makeMesh('beacon_lantern_base', lanternBaseGeo, matTrim));
  lanternBase.position.set(0, shaftTopY, 0);
  mastOffset.add(lanternBase);
  lanternBaseGeo.dispose();

  const glassBotY = shaftTopY + L.lanternBaseH - 0.008 * S;
  const glassTopY = glassBotY + L.lanternGlassH;
  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass, 0],
    [L.rGlass * 1.04, L.lanternGlassH * 0.48],
    [L.rGlass * 0.96, L.lanternGlassH],
    [0, L.lanternGlassH]
  ], lodSeg(16, 10));
  const glassMesh = markNamedPart(makeMesh('beacon_lantern_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, glassBotY, 0);
  mastOffset.add(glassMesh);
  glassGeo.dispose();

  const capBotY = glassTopY - 0.008 * S;
  const capTopY = capBotY + L.lanternCapH;
  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLantern * 1.04, 0],
    [L.rLantern * 1.02, L.lanternCapH * 0.36],
    [L.rLantern * 0.72, L.lanternCapH * 0.82],
    [L.rLantern * 0.42, L.lanternCapH],
    [0, L.lanternCapH]
  ], lodSeg(12, 8)));
  const lanternCap = markNamedPart(makeMesh('beacon_lantern_cap', lanternCapGeo, matBody));
  lanternCap.position.set(0, capBotY, 0);
  mastOffset.add(lanternCap);
  lanternCapGeo.dispose();

  // 4 Vertical Protective Roll-Cage Bars Outside Glass Dome
  const rCage = L.rGlass + 0.018 * S;
  for (let gi = 0; gi < 4; gi++) {
    const ga = (gi / 4) * Math.PI * 2 + Math.PI / 4;
    const gx = Math.sin(ga) * rCage;
    const gz = Math.cos(ga) * rCage;
    makeStrutBetween(
      `beacon_cage_bar_${gi + 1}`,
      [gx, shaftTopY + L.lanternBaseH * 0.65, gz],
      [gx, capBotY + L.lanternCapH * 0.35, gz],
      0.009 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: mastOffset }
    );
  }

  // 3 Angled Top VHF Dipole Antennas
  const dipoleTipGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const dipoleSpread = 0.065 * S + deployAmount * 0.055 * S;
  const dipoleH = 0.16 * S;
  for (let di = 0; di < 3; di++) {
    const da = (di / 3) * Math.PI * 2;
    const dx = Math.sin(da);
    const dz = Math.cos(da);
    const tipPos = [dx * (0.036 * S + dipoleSpread), capTopY + dipoleH, dz * (0.036 * S + dipoleSpread)];
    makeStrutBetween(
      `beacon_top_dipole_${di + 1}`,
      [dx * 0.036 * S, capTopY - 0.014 * S, dz * 0.036 * S],
      tipPos,
      [0.007 * S, 0.004 * S],
      matSteel,
      { embed: 0.010 * S, radialSeg: 6, parent: mastOffset }
    );
    const dTip = makeMesh(`beacon_dipole_tip_${di + 1}`, dipoleTipGeo, matCore, false);
    dTip.position.set(tipPos[0], tipPos[1], tipPos[2]);
    mastOffset.add(dTip);
  }
  dipoleTipGeo.dispose();

  // 9. Energy Core Node (core_pivot inside Glass Lantern)
  const coreCenterY = glassBotY + L.lanternGlassH * 0.50;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', mastOffset, [0, coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreMesh = markNamedPart(makeMesh('beacon_emitter_core', coreGeo, matCore, false));
  coreMesh.scale.set(0.88, 1.42, 0.88);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.32, 0.007 * S, 8, 16);
  const coreRing1 = makeMesh('beacon_emitter_ring_1', coreRingGeo, matBrass, false);
  coreRing1.rotation.set(Math.PI / 2.4, 0, 0.35);
  corePivot.add(coreRing1);

  const coreRing2 = makeMesh('beacon_emitter_ring_2', coreRingGeo, matSteel, false);
  coreRing2.rotation.set(-Math.PI / 2.4, 0.6, -0.35);
  corePivot.add(coreRing2);
  coreRingGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('top_stack', mastOffset, [0, capTopY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, consoleY, consoleZ + 0.020 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + (L.hasSidePods ? 0.068 * S : 0.012 * S), L.bodyCenterY, 0], [0, Math.PI / 2, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([hubMesh, bodyMesh, collarMesh], {
    name: 'col_beacon_base',
    type: 'box',
    parentNode: animGroup,
    pad: 0.02 * S,
    layer: 'prop'
  });
  addAutoCollider([mastShaft, lanternBase, lanternCap], {
    name: 'col_beacon_mast',
    type: 'capsule',
    axis: 'y',
    parentNode: mastOffset,
    pad: 0.015 * S,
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