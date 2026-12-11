// Asset: tactical_paper_target | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical pop-up / knock-down paper shooting target with heavy H-base sled, spring hinge, optional range ballast kit & LED hit-sensor.

export const meta = {
  id: 'tactical_paper_target',
  name: 'Tactical Paper Target',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'destructible_target', 'customizable_colorway'],
  sceneTags: ['tactical', 'shooting_range', 'target', 'paper', 'military', 'training', 'trigger', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center A-zone bullseye anchor for impact sparks or hit-marker VFX',
    top_stack: 'Top crossbar mount for range flags, hit-sensor beacons, or small props',
    slot_1: 'Front-left base skid slot for ballast sandbags or ammo cans',
    slot_2: 'Front-right base skid slot for range timers or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'range_olive',
      options: ['range_olive', 'cqb_charcoal', 'desert_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    targetHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.68,
      min: 1.35,
      max: 1.95,
      step: 0.05
    },
    hasRangeKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    knockdownAmount: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Range Olive Tactical Target',
      values: { colorway: 'range_olive', accentColor: '', targetHeight: 1.68, hasRangeKit: true, knockdownAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Target Stand',
      values: { colorway: 'desert_tan', accentColor: '', targetHeight: 1.35, hasRangeKit: false, knockdownAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy CQB Range Rig',
      values: { colorway: 'cqb_charcoal', accentColor: '', targetHeight: 1.95, hasRangeKit: true, knockdownAmount: 0.0, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night-Ops Illuminated Target',
      values: { colorway: 'cqb_charcoal', accentColor: '#00E5FF', targetHeight: 1.75, hasRangeKit: true, knockdownAmount: 0.25, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Knocked-Back Minimal Stand',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', targetHeight: 1.55, hasRangeKit: false, knockdownAmount: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'steel_popper_target',
    'range_ammo_crate',
    'tactical_shooting_bench',
    'electronic_shot_timer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['range_olive', 'cqb_charcoal', 'desert_tan'], 'range_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const targetHeight = clamp(options.targetHeight, 1.35, 1.95, 1.68);
  const hasRangeKit = options.hasRangeKit !== undefined ? Boolean(options.hasRangeKit) : true;
  const knockdownAmount = clamp(options.knockdownAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, targetHeight, hasRangeKit, knockdownAmount, nightMode, scale: scaleVal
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
    range_olive:  { steel: '#455042', paper: '#D8BE92', wood: '#AE8050', hardware: '#B0BCC8', brass: '#D4A24C', sandbag: '#6E7358', rubber: '#2B3038', led: '#FF9E2C' },
    cqb_charcoal: { steel: '#363C46', paper: '#E2D6BE', wood: '#996E44', hardware: '#C0CCD8', brass: '#D9A74A', sandbag: '#555B64', rubber: '#242830', led: '#00E5FF' },
    desert_tan:   { steel: '#9A8668', paper: '#DFC79C', wood: '#B88B5B', hardware: '#A8B2BC', brass: '#CFA04A', sandbag: '#A6906C', rubber: '#33302D', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.range_olive;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = targetHeight * S;
  const padH = 0.024 * S;
  const skidW = 0.072 * S;
  const skidH = 0.056 * S;
  const baseW = 0.74 * S;
  const baseD = 0.68 * S;
  const skidX = baseW * 0.5 - skidW * 0.5;
  const frontBarZ = baseD * 0.34;
  const hingeZ = -baseD * 0.24;
  const hingeY = padH + skidH + 0.048 * S;
  const postW = 0.048 * S;
  const postD = 0.048 * S;
  const postX = 0.205 * S;
  const boardThick = 0.022 * S;
  const torsoW = 0.58 * S;
  const torsoH = Math.min(0.74 * S, totalH * 0.44);
  const headW = 0.21 * S;
  const headH = 0.20 * S;
  const boardTotalH = torsoH + headH;
  const boardTopLocalY = totalH - hingeY - (hasRangeKit ? 0.095 * S : 0.02 * S);
  const boardBotLocalY = Math.max(0.28 * S, boardTopLocalY - boardTotalH);
  const postTopLocalY = hasRangeKit ? boardTopLocalY + 0.055 * S : boardBotLocalY + torsoH + headH * 0.52;
  const boardFrontZ = postD * 0.5 + boardThick;
  const bullseyeLocalY = boardBotLocalY + torsoH * 0.54;
  const topSocketY = hasRangeKit ? postTopLocalY + 0.058 * S : boardTopLocalY;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const rAxle = 0.017 * S;
  const rRivet = 0.010 * S;

  const L = strictLayout({
    S, totalH, padH, skidW, skidH, baseW, baseD, skidX, frontBarZ, hingeZ, hingeY,
    postW, postD, postX, boardThick, torsoW, torsoH, headW, headH, boardTotalH,
    boardTopLocalY, boardBotLocalY, postTopLocalY, boardFrontZ, bullseyeLocalY,
    topSocketY, sm, rAxle, rRivet
  });

  const matSteel = makeMat('mat_target_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.72, microKind: 'metal', weathering: 'subtle'
  });
  const matPaper = makeMat('mat_target_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.88, metalness: 0.0, microKind: 'cork', weathering: 'subtle'
  });
  const matWood = makeMat('mat_target_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_target_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matBrass = makeMat('mat_target_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSandbag = makeMat('mat_target_sandbag', 'cloth_accent', {
    color: pal.sandbag, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_target_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_target_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLed = makeMat('mat_target_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.range_olive;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_target_steel) matByName.mat_target_steel.color.set(p.steel);
    if (matByName.mat_target_paper) matByName.mat_target_paper.color.set(p.paper);
    if (matByName.mat_target_wood) matByName.mat_target_wood.color.set(p.wood);
    if (matByName.mat_target_hardware) matByName.mat_target_hardware.color.set(p.hardware);
    if (matByName.mat_target_brass) matByName.mat_target_brass.color.set(p.brass);
    if (matByName.mat_target_sandbag) matByName.mat_target_sandbag.color.set(p.sandbag);
    if (matByName.mat_target_rubber) matByName.mat_target_rubber.color.set(p.rubber);
    if (matByName.mat_target_led) {
      matByName.mat_target_led.color.set(lHex);
      setDayEmissive(matByName.mat_target_led, lHex, 0.22);
      setNightEmissive(matByName.mat_target_led, lHex, 1.45);
    }
  });

  // ---- 1. Grounded Heavy H-Base Sled ----
  const baseGroup = animGroup;
  const padGeo = makeRoundedBox(L.skidW + 0.024 * S, L.padH, 0.13 * S, 0.008 * S, 2, L.sm);
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.baseD, 0.010 * S, 2, L.sm));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [si, sx] of [[-1, -1], [1, 1]]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`base_skid_${tag}`, skidGeo, matSteel));
    skid.position.set(sx * L.skidX, L.padH + L.skidH * 0.5 - 0.004 * S, 0);
    baseGroup.add(skid);

    for (const [zi, sz] of [[1, 1], [2, -1]]) {
      const pad = makeMesh(`rubber_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
      pad.position.set(sx * L.skidX, L.padH * 0.5, sz * (L.baseD * 0.5 - 0.075 * S));
      baseGroup.add(pad);
    }

    const boltF = makeMesh(`skid_bolt_${tag}_f`, rivetGeo, matHardware);
    boltF.position.set(sx * L.skidX, L.padH + L.skidH - 0.002 * S, L.frontBarZ);
    baseGroup.add(boltF);
  }
  padGeo.dispose();
  skidGeo.dispose();

  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - L.skidW * 0.6, L.skidH * 0.84, 0.068 * S, 0.009 * S, 2, L.sm));
  const frontBar = markNamedPart(makeMesh('base_crossbar_front', crossBarGeo, matSteel));
  frontBar.position.set(0, L.padH + L.skidH * 0.46, L.frontBarZ);
  baseGroup.add(frontBar);

  const rearBar = markNamedPart(makeMesh('base_crossbar_rear', crossBarGeo, matSteel));
  rearBar.position.set(0, L.padH + L.skidH * 0.46, L.hingeZ);
  baseGroup.add(rearBar);
  crossBarGeo.dispose();

  const gussetPts = [[0, 0], [0.11 * S, 0], [0, 0.085 * S]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const gusset = makeMesh(`base_gusset_${tag}`, gussetGeo, matSteel);
    gusset.position.set(sx * (L.skidX - L.skidW * 0.42), L.padH + L.skidH * 0.72, L.hingeZ + 0.022 * S);
    baseGroup.add(gusset);
  }
  gussetGeo.dispose();

  // ---- 2. Spring-Loaded Hinge Clevis & Axle ----
  const clevisPts = [[-0.036 * S, 0], [0.036 * S, 0], [0.028 * S, 0.082 * S], [-0.028 * S, 0.082 * S]];
  const clevisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clevisPts, 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const springCoilGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const clevis = markNamedPart(makeMesh(`hinge_clevis_${tag}`, clevisGeo, matSteel));
    clevis.position.set(sx * (L.postX + 0.056 * S), L.padH + L.skidH * 0.58, L.hingeZ);
    baseGroup.add(clevis);

    for (let ci = 0; ci < 3; ci++) {
      const coil = makeMesh(`hinge_spring_${tag}_${ci + 1}`, springCoilGeo, matBrass);
      coil.rotation.y = Math.PI * 0.5;
      coil.position.set(sx * (L.postX - 0.055 * S - ci * 0.015 * S), L.hingeY, L.hingeZ);
      baseGroup.add(coil);
    }
  }
  clevisGeo.dispose();
  springCoilGeo.dispose();

  const axleHalf = L.postX + 0.095 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalf], [L.rAxle * 1.35, -axleHalf], [L.rAxle * 1.35, -axleHalf + 0.016 * S],
    [L.rAxle, -axleHalf + 0.018 * S], [L.rAxle, axleHalf - 0.018 * S],
    [L.rAxle * 1.35, axleHalf - 0.016 * S], [L.rAxle * 1.35, axleHalf], [0, axleHalf]
  ], 14);
  const axlePin = markNamedPart(makeMesh('hinge_axle_pin', axleGeo, matHardware));
  axlePin.rotation.z = -Math.PI * 0.5;
  axlePin.position.set(0, L.hingeY, L.hingeZ);
  baseGroup.add(axlePin);
  axleGeo.dispose();

  // ---- 3. Asymmetric Tactical Telemetry / Hit-Receiver Box ----
  const ctrlBoxGeo = makeRecessedPanel(0.095 * S, 0.072 * S, 0.14 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' });
  const ctrlBox = markNamedPart(makeMesh('range_controller_box', ctrlBoxGeo, matSteel));
  ctrlBox.position.set(-L.skidX - 0.048 * S, L.padH + L.skidH * 0.85, 0.04 * S);
  baseGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const ctrlLedGeo = makeRoundedBox(0.042 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const ctrlLed = makeMesh('range_controller_led', ctrlLedGeo, matLed, false);
  ctrlLed.position.set(-L.skidX - 0.048 * S, L.padH + L.skidH * 0.85 + 0.036 * S, 0.08 * S);
  baseGroup.add(ctrlLed);
  ctrlLedGeo.dispose();

  const antGeo = makeTaperedTube([[0, 0, 0], [0, 0.08 * S, -0.008 * S], [0, 0.17 * S, -0.016 * S]], [0.007 * S, 0.005 * S, 0.003 * S], 8, 8);
  const antMesh = makeMesh('range_controller_antenna', antGeo, matRubber);
  antMesh.position.set(-L.skidX - 0.068 * S, L.padH + L.skidH * 0.85 + 0.030 * S, -0.01 * S);
  baseGroup.add(antMesh);
  antGeo.dispose();

  // ---- 4. Optional Tactical Range Kit (Armored Deflector + Twin Ballast Sandbags) ----
  if (hasRangeKit) {
    const defGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.135 * S, 0.022 * S, 0.005 * S, 2, L.sm));
    const deflector = markNamedPart(makeMesh('armored_deflector_plate', defGeo, matSteel));
    deflector.position.set(0, L.padH + L.skidH * 0.85 + 0.042 * S, L.frontBarZ + 0.012 * S);
    deflector.rotation.x = -0.58;
    baseGroup.add(deflector);
    defGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_deflector_hazard', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A2F36';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E5A93B';
      for (let i = -h; i < w + h; i += 36) {
        ctx2d.beginPath();
        ctx2d.moveTo(i, 0);
        ctx2d.lineTo(i + 18, 0);
        ctx2d.lineTo(i - h + 18, h);
        ctx2d.lineTo(i - h, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
      ctx2d.strokeStyle = '#E5A93B';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
      ctx2d.fillStyle = '#F5E8C8';
      ctx2d.font = 'bold 24px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('LINE CLEAR', w * 0.5, h * 0.52, w * 0.46);
    }, { width: 256, height: 64, roughness: 0.45, metalness: 0.15 });

    mountSurfaceDecal('deflector_hazard_decal', deflector, matHazardDecal, [L.baseW * 0.62, 0.095 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: baseGroup
    });

    const bagGeo = makeSmoothBlob(0.105 * S, {
      wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.6, scaleX: 1.05, scaleY: 0.48, scaleZ: 1.45, seed: 19
    });
    const tieGeo = makeRoundedBox(0.21 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const yawJitter = (rand() - 0.5) * 0.10;
      const bag = markNamedPart(makeMesh(`ballast_sandbag_${tag}`, bagGeo, matSandbag));
      bag.position.set(sx * L.skidX, L.padH + L.skidH + 0.036 * S, 0.06 * S);
      bag.rotation.y = yawJitter;
      baseGroup.add(bag);

      const tie = makeMesh(`sandbag_cinch_${tag}`, tieGeo, matRubber);
      tie.position.set(sx * L.skidX, L.padH + L.skidH + 0.044 * S, 0.06 * S);
      tie.rotation.y = yawJitter;
      baseGroup.add(tie);
    }
    bagGeo.dispose();
    tieGeo.dispose();
  }

  // ---- 5. Articulated Spring-Hinged Target Carrier (`lever_pivot`) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', baseGroup, [0, L.hingeY, L.hingeZ], {
    role: 'target_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-86, 0] },
    defaultOpenRatio: knockdownAmount
  }));
  const targetOffset = makeOffsetGroup(leverPivot, 'target_knockdown_offset', {
    rot: [-knockdownAmount * 1.46, 0, 0]
  });

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.08 * S, 0.046 * S, 0.056 * S, 0.008 * S, 2, L.sm));
  const yokeBar = markNamedPart(makeMesh('hinge_yoke_bar', yokeGeo, matSteel));
  yokeBar.position.set(0, 0.012 * S, 0);
  targetOffset.add(yokeBar);
  yokeGeo.dispose();

  const sockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.155 * S, L.postD + 0.024 * S, 0.007 * S, 2, L.sm));
  const thumbGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.007 * S, 0.026 * S], [0.018 * S, 0.028 * S], [0.018 * S, 0.040 * S], [0, 0.040 * S]
  ], 10);
  const postLen = L.postTopLocalY - 0.03 * S;
  const postGeo = makeRoundedBox(L.postW, postLen, L.postD, 0.006 * S, 2, 2.3);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sock = markNamedPart(makeMesh(`post_socket_${tag}`, sockGeo, matSteel));
    sock.position.set(sx * L.postX, 0.088 * S, 0);
    targetOffset.add(sock);

    const thumb = makeMesh(`socket_thumb_bolt_${tag}`, thumbGeo, matBrass);
    thumb.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    thumb.position.set(sx * (L.postX + L.postW * 0.5 + 0.006 * S), 0.115 * S, 0);
    targetOffset.add(thumb);

    const post = markNamedPart(makeMesh(`wood_post_${tag}`, postGeo, matWood));
    post.position.set(sx * L.postX, 0.03 * S + postLen * 0.5, 0);
    targetOffset.add(post);
  }
  sockGeo.dispose();
  thumbGeo.dispose();
  postGeo.dispose();

  const slatGeo = makeRoundedBox(L.postX * 2 + L.postW * 0.85, 0.052 * S, 0.020 * S, 0.004 * S, 1, 2.3);
  for (const [si, sy] of [[1, L.boardBotLocalY + L.torsoH * 0.22], [2, L.boardBotLocalY + L.torsoH * 0.78]]) {
    const slat = makeMesh(`rear_cross_slat_${si}`, slatGeo, matWood);
    slat.position.set(0, sy, -L.postD * 0.5 - 0.010 * S);
    targetOffset.add(slat);

    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`slat_bolt_${si}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matHardware);
      bolt.position.set(sx * L.postX, sy, -L.postD * 0.5 - 0.020 * S);
      targetOffset.add(bolt);
    }
  }
  slatGeo.dispose();

  // ---- 6. Octagonal Tactical IPSC Paper Silhouette Board ----
  const hw = L.torsoW * 0.5;
  const shW = L.torsoW * 0.34;
  const hdW = L.headW * 0.5;
  const y0 = 0;
  const yHip = L.torsoH * 0.16;
  const ySh = L.torsoH * 0.78;
  const yNeck = L.torsoH;
  const yTop = L.boardTotalH;
  const silPts = [
    [-shW, y0], [shW, y0],
    [hw, yHip], [hw, ySh],
    [shW, yNeck], [hdW, yNeck],
    [hdW, yTop], [-hdW, yTop],
    [-hdW, yNeck], [-shW, yNeck],
    [-hw, ySh], [-hw, yHip]
  ];
  const boardGeo = makeBeveledExtrude(silPts, L.boardThick, 0.004 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  });
  const boardMesh = markNamedPart(makeMesh('tactical_paper_board', boardGeo, matPaper));
  boardMesh.position.set(0, L.boardBotLocalY, L.postD * 0.5 + L.boardThick * 0.5);
  targetOffset.add(boardMesh);
  boardGeo.dispose();

  // ---- 7. Crisp 512px Tactical Target Front Decals (Torso + Head Box) & Back Stencil ----
  const matTorsoDecal = makeCanvasDecal('mat_target_torso_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#DFC79C';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(42, 34, 24, 0.25)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    // D-zone & C-zone tactical scoring polygon lines
    ctx2d.strokeStyle = '#2B2620';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(48, 56, w - 96, h - 108);

    // Center A-zone tactical silhouette box
    ctx2d.strokeStyle = '#221E1A';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(w * 0.30, h * 0.22, w * 0.40, h * 0.48);

    // Concentric precision bullseye rings
    const cx = w * 0.5;
    const cy = h * 0.46;
    const rings = [
      { r: 138, fill: null, stroke: '#3A322A', lw: 5 },
      { r: 102, fill: '#2B2825', stroke: '#1E1C1A', lw: 4 },
      { r: 66,  fill: '#2B2825', stroke: '#DFC79C', lw: 4 },
      { r: 32,  fill: '#D6453A', stroke: '#FFF2DC', lw: 4 },
      { r: 10,  fill: '#FFF2DC', stroke: '#2B2825', lw: 2 }
    ];
    for (const rg of rings) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rg.r, 0, Math.PI * 2);
      if (rg.fill) { ctx2d.fillStyle = rg.fill; ctx2d.fill(); }
      ctx2d.strokeStyle = rg.stroke;
      ctx2d.lineWidth = rg.lw;
      ctx2d.stroke();
    }

    // Crosshair ticks
    ctx2d.strokeStyle = 'rgba(255, 242, 220, 0.72)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 115, cy); ctx2d.lineTo(cx - 38, cy);
    ctx2d.moveTo(cx + 38, cy);  ctx2d.lineTo(cx + 115, cy);
    ctx2d.moveTo(cx, cy - 115); ctx2d.lineTo(cx, cy - 38);
    ctx2d.moveTo(cx, cy + 38);  ctx2d.lineTo(cx, cy + 115);
    ctx2d.stroke();

    // Scoring labels
    ctx2d.fillStyle = '#2B2620';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A-ZONE // T-04', cx, 36, w - 64);
    ctx2d.fillText('8   9   10   9   8', cx, h - 30, w - 64);

    // Subtle tight shot-group impact marks near bullseye
    for (const [hx, hy, hr] of [[cx - 14, cy - 10, 7], [cx + 18, cy + 8, 6], [cx + 4, cy - 22, 6]]) {
      ctx2d.beginPath();
      ctx2d.arc(hx, hy, hr + 3, 0, Math.PI * 2);
      ctx2d.fillStyle = '#8F7652';
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.arc(hx, hy, hr, 0, Math.PI * 2);
      ctx2d.fillStyle = '#181614';
      ctx2d.fill();
    }
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0, transparent: false });

  mountSurfaceDecal('target_front_torso_decal', boardMesh, matTorsoDecal, [L.torsoW * 0.76, L.torsoH * 0.76], {
    face: '+z',
    offsetUV: [0, -(L.headH * 0.5)],
    surfaceOffset: 0.0045 * S,
    parent: targetOffset
  });

  const matHeadDecal = makeCanvasDecal('mat_target_head_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#DFC79C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2620';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#D6453A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(46, 38, w - 92, h - 76);
    ctx2d.fillStyle = '#2B2620';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A', w * 0.5, h * 0.52, w - 96);
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0, transparent: false });

  mountSurfaceDecal('target_front_head_decal', boardMesh, matHeadDecal, [L.headW * 0.78, L.headH * 0.72], {
    face: '+z',
    offsetUV: [0, L.torsoH * 0.5 - 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: targetOffset
  });

  const matBackDecal = makeCanvasDecal('mat_target_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C6AA7E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A3D2E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B3024';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MIL-RANGE', w * 0.5, h * 0.36, w - 36);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('BACKER #04', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.88, metalness: 0.0, transparent: false });

  const openRearSpan = Math.max(0.18 * S, (L.postX * 2 - L.postW) * 0.76);
  mountSurfaceDecal('target_back_stencil_decal', boardMesh, matBackDecal, [openRearSpan, 0.13 * S], {
    face: '-z',
    offsetUV: [0, -(L.headH * 0.5)],
    surfaceOffset: 0.0045 * S,
    parent: targetOffset
  });

  // ---- 8. Four Chunky Spring Binder Clamps Securing Paper to Uprights ----
  const clampJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.044 * S, L.postD + L.boardThick + 0.018 * S, 0.006 * S, 1, 2.5));
  const clampWireGeo = new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [ci, cy] of [[1, L.boardBotLocalY + L.torsoH * 0.18], [2, L.boardBotLocalY + L.torsoH * 0.82]]) {
      const jaw = makeMesh(`binder_clamp_${tag}_${ci}`, clampJawGeo, matHardware);
      jaw.position.set(sx * L.postX, cy, L.boardThick * 0.5);
      targetOffset.add(jaw);

      const wire = makeMesh(`clamp_wire_${tag}_${ci}`, clampWireGeo, matBrass);
      wire.rotation.y = Math.PI * 0.5;
      wire.position.set(sx * (L.postX + 0.036 * S), cy, -0.008 * S);
      targetOffset.add(wire);
    }
  }
  clampJawGeo.dispose();
  clampWireGeo.dispose();

  // ---- 9. Optional Top LED Hit-Sensor Bar (`hasRangeKit`) ----
  if (hasRangeKit) {
    const topBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + L.postW + 0.04 * S, 0.044 * S, 0.056 * S, 0.007 * S, 2, L.sm));
    const topBridge = markNamedPart(makeMesh('top_sensor_bridge', topBridgeGeo, matSteel));
    topBridge.position.set(0, L.postTopLocalY + 0.018 * S, 0);
    targetOffset.add(topBridge);
    topBridgeGeo.dispose();

    const housingGeo = makeRecessedPanel(0.28 * S, 0.058 * S, 0.054 * S, 0.010 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
    const housing = markNamedPart(makeMesh('hit_sensor_housing', housingGeo, matSteel));
    housing.position.set(0, L.postTopLocalY + 0.036 * S, 0.014 * S);
    targetOffset.add(housing);
    housingGeo.dispose();

    const ledStripGeo = makeRoundedBox(0.24 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const ledStrip = markNamedPart(makeMesh('hit_sensor_led_strip', ledStripGeo, matLed, false));
    ledStrip.position.set(0, L.postTopLocalY + 0.036 * S, 0.036 * S);
    targetOffset.add(ledStrip);
    ledStripGeo.dispose();

    const lensGeo = makeRoundedBox(0.255 * S, 0.036 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    const lensMesh = makeMesh('hit_sensor_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, L.postTopLocalY + 0.036 * S, 0.044 * S);
    targetOffset.add(lensMesh);
    lensGeo.dispose();

    for (const sx of [-1, 1]) {
      const capBolt = makeMesh(`top_bridge_bolt_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      capBolt.position.set(sx * L.postX, L.postTopLocalY + 0.042 * S, 0);
      targetOffset.add(capBolt);
    }
  }
  rivetGeo.dispose();

  // ---- 10. Sockets & Analytical Colliders ----
  addSocket('interior_socket', targetOffset, [0, L.bullseyeLocalY, L.boardFrontZ + 0.008 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', targetOffset, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', baseGroup, [L.skidX, L.padH + L.skidH, L.frontBarZ * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', baseGroup, [-L.skidX, L.padH + L.skidH, L.frontBarZ * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([frontBar, rearBar], {
    name: 'col_target_base',
    type: 'box',
    parentNode: baseGroup,
    pad: 0.04 * S,
    layer: 'prop'
  });
  addAutoCollider(targetOffset, {
    name: 'col_target_frame',
    type: 'box',
    parentNode: targetOffset,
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