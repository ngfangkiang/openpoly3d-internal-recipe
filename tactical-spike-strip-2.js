// Asset: tactical_spike_strip | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Deployable kinetic roadblock trap with recessed spike bay, hinged blast shroud, and elevating hollow-quill spikes.
// Rig: hinge_mechanism (lid_pivot + prismatic spike_bar_pivot + lever_pivot) | Vinyl-tactical industrial finish.

export const meta = {
  id: 'tactical_spike_strip',
  name: 'Tactical Spike Strip',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'deployable_barrier', 'customizable_colorway'],
  sceneTags: ['tactical', 'spike_strip', 'trap', 'roadblock', 'police', 'security', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed spike channel for trigger VFX or pressure sensor module',
    top_stack: 'Top center of hinged safety shroud for tactical tags or small warning props',
    slot_1: 'Right-side arming pod mount for remote radio relay or strobe beacon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'police_hazard',
      options: ['police_hazard', 'military_od', 'cyber_sec']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stripWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.10,
      max: 2.10,
      step: 0.10
    },
    hasEndAnchors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 1.0,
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
      label: 'Deployed Police Strip',
      values: { colorway: 'police_hazard', accentColor: '', stripWidth: 1.50, hasEndAnchors: true, openAmount: 1.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stowed Compact Strip',
      values: { colorway: 'military_od', accentColor: '', stripWidth: 1.10, hasEndAnchors: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Highway Roadblock',
      values: { colorway: 'police_hazard', accentColor: '#FF9E2C', stripWidth: 2.10, hasEndAnchors: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Cyber-Sec Trap',
      values: { colorway: 'cyber_sec', accentColor: '#00E5FF', stripWidth: 1.60, hasEndAnchors: true, openAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Field-Stripped Military Strip',
      values: { colorway: 'military_od', accentColor: '#FF3B6B', stripWidth: 1.80, hasEndAnchors: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_road_barricade',
    'portable_laser_tripwire',
    'police_strobe_beacon',
    'armored_remote_detonator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['police_hazard', 'military_od', 'cyber_sec'], 'police_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stripWidth = clamp(options.stripWidth, 1.10, 2.10, 1.50);
  const hasEndAnchors = options.hasEndAnchors !== undefined ? Boolean(options.hasEndAnchors) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 1.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stripWidth, hasEndAnchors, openAmount, nightMode, scale: scaleVal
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
    police_hazard: { body: '#2F3640', hazard: '#F2B83B', trim: '#D94343', iron: '#3A414A', steel: '#C2CDD8', rubber: '#1F2329', glow: '#FF9E2C' },
    military_od:   { body: '#495443', hazard: '#C6A355', trim: '#7D6340', iron: '#343A35', steel: '#B4BFC8', rubber: '#222623', glow: '#FF3B6B' },
    cyber_sec:     { body: '#272E3B', hazard: '#36587A', trim: '#2F6FD6', iron: '#2A313D', steel: '#CBD6E2', rubber: '#1A1E26', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.police_hazard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = stripWidth * S;
  const bodyH = 0.115 * S;
  const bodyD = 0.28 * S;
  const padH = 0.022 * S;
  const wallBorder = 0.036 * S;
  const cavityDepth = bodyH * 0.76;
  const cavityFloorY = padH + bodyH - cavityDepth;
  const rampD = 0.125 * S;
  const lidThick = 0.028 * S;
  const hingeY = padH + bodyH;
  const hingeZ = -bodyD * 0.5;
  const barW = bodyW - wallBorder * 2 - 0.018 * S;
  const barH = 0.030 * S;
  const barD = bodyD - wallBorder * 2 - 0.018 * S;
  const spikeH = 0.095 * S;
  const spikeLift = 0.068 * S;
  const podW = 0.175 * S;
  const podH = 0.155 * S;
  const podD = bodyD + 0.06 * S;
  const podX = hasEndAnchors ? (bodyW * 0.5 + podW * 0.5 - 0.014 * S) : (bodyW * 0.5 + 0.044 * S);
  const podTopY = hasEndAnchors ? (padH + podH) : (padH + bodyH * 0.92);
  const spikeCols = Math.max(5, Math.round(stripWidth * 4.5));
  const smoothVal = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, padH, wallBorder, cavityDepth, cavityFloorY,
    rampD, lidThick, hingeY, hingeZ, barW, barH, barD, spikeH, spikeLift,
    podW, podH, podD, podX, podTopY, spikeCols, smoothVal
  });

  const matBody = makeMat('mat_strip_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.16,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matHazard = makeMat('mat_strip_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.42, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_strip_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.36, metalness: 0.22
  });
  const matIron = makeMat('mat_strip_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_strip_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_strip_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_strip_glass', 'glass_clear', {
    color: '#D6EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.58, depthWrite: false
  });
  const matEmissive = makeMat('mat_strip_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.police_hazard;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_strip_body) matByName.mat_strip_body.color.set(p.body);
    if (matByName.mat_strip_hazard) matByName.mat_strip_hazard.color.set(p.hazard);
    if (matByName.mat_strip_trim) matByName.mat_strip_trim.color.set(p.trim);
    if (matByName.mat_strip_iron) matByName.mat_strip_iron.color.set(p.iron);
    if (matByName.mat_strip_steel) matByName.mat_strip_steel.color.set(p.steel);
    if (matByName.mat_strip_rubber) matByName.mat_strip_rubber.color.set(p.rubber);
    if (matByName.mat_strip_emissive) {
      matByName.mat_strip_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_strip_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_strip_emissive, gHex, 1.45);
    }
  });

  // 1. Primary Armored Recessed Chassis + Rubber Traction Pads
  const baseGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallBorder, L.cavityDepth, 0.012 * S, { upAxis: '+y' })
  );
  const baseMesh = markNamedPart(makeMesh('strip_base', baseGeo, matBody));
  baseMesh.position.set(0, L.padH + L.bodyH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const padCount = Math.max(3, Math.round(stripWidth * 2.2));
  const padGeo = makeRoundedBox(0.11 * S, L.padH + 0.008 * S, L.bodyD - 0.024 * S, 0.006 * S, 1, L.smoothVal);
  for (let i = 0; i < padCount; i++) {
    const t = padCount === 1 ? 0 : (i / (padCount - 1)) * 2 - 1;
    const pad = makeMesh(`strip_rubber_pad_${i + 1}`, padGeo, matRubber);
    pad.position.set(t * (L.bodyW * 0.5 - 0.095 * S), (L.padH + 0.008 * S) * 0.5, 0);
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 2. Front & Rear Beveled Tire-Approach Ramps + Hazard Rib Strips
  const rampProfile = [
    [-0.012 * S, 0.008 * S],
    [L.rampD, 0.008 * S],
    [L.rampD, 0.024 * S],
    [0.014 * S, L.padH + L.bodyH * 0.72],
    [-0.012 * S, L.padH + L.bodyH * 0.72]
  ];
  const rampGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(rampProfile, L.bodyW - 0.024 * S, 0.006 * S, {
      axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
    })
  );
  const rampFront = markNamedPart(makeMesh('strip_ramp_front', rampGeo, matIron));
  rampFront.position.set(0, 0, L.bodyD * 0.5);
  animGroup.add(rampFront);

  const rampRear = markNamedPart(makeMesh('strip_ramp_rear', rampGeo, matIron));
  rampRear.rotation.y = Math.PI;
  rampRear.position.set(0, 0, -L.bodyD * 0.5);
  animGroup.add(rampRear);
  rampGeo.dispose();

  const stripeGeo = makeRoundedBox(0.085 * S, 0.012 * S, 0.055 * S, 0.004 * S, 1, 2.8);
  const stripeCount = Math.max(4, Math.round(stripWidth * 3.0));
  for (let i = 0; i < stripeCount; i++) {
    const t = (i / (stripeCount - 1)) * 2 - 1;
    const sx = t * (L.bodyW * 0.5 - 0.10 * S);
    for (const [sideTag, sz, pitch] of [['f', L.bodyD * 0.5 + L.rampD * 0.44, 0.44], ['b', -(L.bodyD * 0.5 + L.rampD * 0.44), -0.44]]) {
      const stripe = makeMesh(`ramp_chevron_${sideTag}_${i + 1}`, stripeGeo, matHazard);
      stripe.position.set(sx, L.padH + L.bodyH * 0.34, sz);
      stripe.rotation.x = pitch;
      animGroup.add(stripe);
    }
  }
  stripeGeo.dispose();

  const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.016 * S, 6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`chassis_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.bodyW * 0.5 - 0.022 * S), L.padH + L.bodyH + 0.004 * S, sz * (L.bodyD * 0.5 - 0.020 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 3. Hinged Protective Blast Shroud (lid_pivot at upper-rear rim Z <= 0)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.85, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW - 0.020 * S, L.lidThick, L.bodyD - 0.016 * S, 0.008 * S, 2, L.smoothVal)
  );
  const lidMesh = markNamedPart(makeMesh('shroud_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidThick * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, L.bodyD - 0.044 * S, 0.004 * S, 1, 2.8));
  for (const [idx, rx] of [[1, -L.bodyW * 0.34], [2, L.bodyW * 0.34]]) {
    const rib = makeMesh(`shroud_rib_${idx}`, ribGeo, matHazard);
    rib.position.set(rx, L.lidThick + 0.004 * S, L.bodyD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const latch = makeMesh('shroud_front_latch', latchGeo, matTrim);
  latch.position.set(0, L.lidThick * 0.45, L.bodyD + 0.004 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.072 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [kIdx, kx] of [[1, -L.bodyW * 0.30], [2, 0], [3, L.bodyW * 0.30]]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${kIdx}`, knuckleGeo, matSteel);
    knuckle.position.set(kx, L.hingeY, L.hingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const matLidDecal = makeCanvasDecal('mat_strip_lid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x + 22 - 26, 26);
      ctx2d.lineTo(x - 26, 26);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 22, h);
      ctx2d.lineTo(x + 22 + 26, h - 26);
      ctx2d.lineTo(x + 26, h - 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION • TACTICAL SPIKE STRIP', w * 0.5, h * 0.5, w - 48);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('shroud_hazard_decal', lidMesh, matLidDecal, [L.bodyW * 0.54, L.bodyD * 0.62], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 4. Prismatic Elevating Spike Carrier Bar & Staggered Hollow-Quill Spikes
  const spikeBarPivot = markNamedPart(mountPivotAtLocal('spike_bar_pivot', animGroup, [0, L.cavityFloorY + L.barH * 0.5, 0], {
    role: 'spike_deploy_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.spikeLift] },
    defaultOpenRatio: openAmount
  }));
  const spikeBarOffset = makeOffsetGroup(spikeBarPivot, 'spike_bar_offset', { pos: [0, openAmount * L.spikeLift, 0] });

  const carrierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barH, L.barD, 0.007 * S, 1, 2.8));
  const carrierMesh = markNamedPart(makeMesh('spike_carrier_bar', carrierGeo, matIron));
  spikeBarOffset.add(carrierMesh);
  carrierGeo.dispose();

  const rodGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, L.spikeLift + 0.032 * S, 8);
  for (const [rIdx, rx] of [[1, -L.barW * 0.36], [2, 0], [3, L.barW * 0.36]]) {
    const rod = makeMesh(`spike_guide_rod_${rIdx}`, rodGeo, matSteel);
    rod.position.set(rx, -L.barH * 0.5 - (L.spikeLift + 0.016 * S) * 0.5 + 0.012 * S, 0);
    spikeBarOffset.add(rod);
  }
  rodGeo.dispose();

  const rSpikeBase = 0.015 * S;
  const rSpikeShaft = 0.0095 * S;
  const spikeProfile = [
    [0, 0],
    [rSpikeBase, 0],
    [rSpikeBase, 0.014 * S],
    [rSpikeShaft, 0.022 * S],
    [rSpikeShaft * 0.85, L.spikeH * 0.72],
    [0.0028 * S, L.spikeH],
    [0, L.spikeH]
  ];
  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spikeProfile, 8)));
  const collarGeo = makeFaceted(new THREE.CylinderGeometry(0.020 * S, 0.023 * S, 0.016 * S, 8));

  const rowSpacingZ = L.barD * 0.25;
  const usableW = L.barW - 0.09 * S;
  for (let c = 0; c < L.spikeCols; c++) {
    const u = L.spikeCols === 1 ? 0 : (c / (L.spikeCols - 1)) * 2 - 1;
    const baseX = u * (usableW * 0.5);
    for (const [rIdx, sz] of [[0, -rowSpacingZ], [1, rowSpacingZ]]) {
      const staggerX = (rIdx === 1 && c < L.spikeCols - 1) ? (usableW / (L.spikeCols - 1)) * 0.32 : 0;
      const sx = clamp(baseX + staggerX, -usableW * 0.5, usableW * 0.5, baseX);
      const collar = makeMesh(`spike_collar_${c + 1}_${rIdx + 1}`, collarGeo, matTrim);
      collar.position.set(sx, L.barH * 0.5 + 0.004 * S, sz);
      spikeBarOffset.add(collar);

      const spike = makeMesh(`tactical_spike_${c + 1}_${rIdx + 1}`, spikeGeo, matSteel);
      spike.position.set(sx, L.barH * 0.5 + 0.008 * S, sz);
      spikeBarOffset.add(spike);
    }
  }
  spikeGeo.dispose();
  collarGeo.dispose();

  // 5. Side Anchor Pods (Asymmetric: Right Arming Control Box + Left Tether Pull-Reel)
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0], [0.024 * S, 0], [0.016 * S, 0.036 * S], [-0.016 * S, 0.036 * S]],
    0.032 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));

  if (hasEndAnchors) {
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.014 * S, 2, L.smoothVal));
    const bumperGeo = makeRoundedBox(0.036 * S, L.podH * 0.72, L.podD + 0.018 * S, 0.010 * S, 1, L.smoothVal);
    const rBeacon = 0.030 * S;
    const beaconBaseGeo = new THREE.CylinderGeometry(rBeacon * 1.18, rBeacon * 1.28, 0.018 * S, 12);
    const beaconCoreGeo = new THREE.CylinderGeometry(rBeacon * 0.58, rBeacon * 0.68, 0.044 * S, 10);
    const beaconDomeGeo = new THREE.SphereGeometry(rBeacon, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.58);

    // Right Pod (+X): Arming Control Box + Telemetry Decal + Strobe Beacon
    const podR = markNamedPart(makeMesh('anchor_pod_r', podGeo, matBody));
    podR.position.set(L.podX, L.padH + L.podH * 0.5, 0);
    animGroup.add(podR);

    const bumperR = makeMesh('pod_bumper_r', bumperGeo, matRubber);
    bumperR.position.set(L.podX + L.podW * 0.5, L.padH + L.podH * 0.48, 0);
    animGroup.add(bumperR);

    const matCtrlDecal = makeCanvasDecal('mat_strip_ctrl_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141921';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FF3B6B';
      ctx2d.fillRect(20, 22, w - 40, 34);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARMED', w * 0.5, 39, w - 48);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('CH-04 READY', w * 0.5, 92, w - 32);
    }, { width: 192, height: 128, roughness: 0.24, metalness: 0.12, transparent: false });
    mountSurfaceDecal('ctrl_status_screen', podR, matCtrlDecal, [L.podW * 0.68, L.podH * 0.56], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Left Pod (-X): Tether Deployment Reel + Pull Handle + Strobe Beacon
    const podL = markNamedPart(makeMesh('anchor_pod_l', podGeo, matBody));
    podL.position.set(-L.podX, L.padH + L.podH * 0.5, 0);
    animGroup.add(podL);

    const bumperL = makeMesh('pod_bumper_l', bumperGeo, matRubber);
    bumperL.position.set(-L.podX - L.podW * 0.5, L.padH + L.podH * 0.48, 0);
    animGroup.add(bumperL);

    const rDrum = 0.056 * S;
    const drumProfile = [
      [0, -0.044 * S],
      [rDrum, -0.044 * S],
      [rDrum, -0.032 * S],
      [rDrum * 0.68, -0.028 * S],
      [rDrum * 0.68, 0.028 * S],
      [rDrum, 0.032 * S],
      [rDrum, 0.044 * S],
      [0, 0.044 * S]
    ];
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumProfile, 14));
    const drumMesh = markNamedPart(makeMesh('tether_reel_drum', drumGeo, matHazard));
    drumMesh.rotation.z = Math.PI * 0.5;
    drumMesh.position.set(-L.podX - L.podW * 0.5 - 0.036 * S, L.padH + L.podH * 0.52, 0);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    const handleGeo = makeTaperedTube([
      [-L.podX - L.podW * 0.25, L.padH + L.podH * 0.48, L.podD * 0.5 - 0.01 * S],
      [-L.podX - L.podW * 0.25, L.padH + L.podH * 0.48, L.podD * 0.5 + 0.055 * S],
      [-L.podX + L.podW * 0.25, L.padH + L.podH * 0.48, L.podD * 0.5 + 0.055 * S],
      [-L.podX + L.podW * 0.25, L.padH + L.podH * 0.48, L.podD * 0.5 - 0.01 * S]
    ], 0.012 * S, 14, 8);
    const pullHandle = markNamedPart(makeMesh('tether_pull_handle', handleGeo, matTrim));
    animGroup.add(pullHandle);
    handleGeo.dispose();

    // Twin Strobe Beacons + Ground Anchor Cleats on Both Pods
    for (const [sideTag, px] of [['l', -L.podX], ['r', L.podX]]) {
      const bBase = makeMesh(`strobe_base_${sideTag}`, beaconBaseGeo, matIron);
      bBase.position.set(px, L.podTopY + 0.006 * S, -L.podD * 0.22);
      animGroup.add(bBase);

      const bCore = makeMesh(`strobe_core_${sideTag}`, beaconCoreGeo, matEmissive, false);
      bCore.position.set(px, L.podTopY + 0.030 * S, -L.podD * 0.22);
      animGroup.add(bCore);

      const bDome = makeMesh(`strobe_dome_${sideTag}`, beaconDomeGeo, matGlass, false);
      bDome.position.set(px, L.podTopY + 0.022 * S, -L.podD * 0.22);
      animGroup.add(bDome);

      for (const sz of [-1, 1]) {
        const cleat = makeMesh(`pod_cleat_${sideTag}_${sz > 0 ? 'f' : 'b'}`, cleatGeo, matRubber);
        cleat.position.set(px, 0, sz * (L.podD * 0.5 - 0.042 * S));
        animGroup.add(cleat);
      }

      // Protective strut guard behind strobe
      makeStrutBetween(
        `strobe_guard_${sideTag}`,
        [px - 0.042 * S, L.podTopY - 0.004 * S, -L.podD * 0.22],
        [px - 0.042 * S, L.podTopY + 0.056 * S, -L.podD * 0.22],
        0.006 * S, matSteel, { parent: animGroup }
      );
    }

    podGeo.dispose();
    bumperGeo.dispose();
    beaconBaseGeo.dispose();
    beaconCoreGeo.dispose();
    beaconDomeGeo.dispose();
  } else {
    // Compact side switch housing when end anchor pods are disabled
    const miniBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.bodyH * 0.92, 0.14 * S, 0.010 * S, 1, L.smoothVal));
    const miniBox = markNamedPart(makeMesh('compact_switch_box', miniBoxGeo, matIron));
    miniBox.position.set(L.podX, L.padH + L.bodyH * 0.46, 0);
    animGroup.add(miniBox);
    miniBoxGeo.dispose();

    const ledGeo = makeRoundedBox(0.028 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5);
    const ledStrip = makeMesh('compact_status_led', ledGeo, matEmissive, false);
    ledStrip.position.set(L.podX, L.padH + L.bodyH * 0.65, 0.070 * S);
    animGroup.add(ledStrip);
    ledGeo.dispose();
  }
  cleatGeo.dispose();

  // 6. Articulated Manual Arming Toggle Lever (lever_pivot)
  const leverBasePos = hasEndAnchors
    ? [L.podX, L.podTopY - 0.004 * S, L.podD * 0.20]
    : [L.podX, L.podTopY - 0.004 * S, 0];
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, leverBasePos, {
    role: 'arming_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(openAmount * 2 - 1) * 0.56, 0, 0] });

  const leverShaftGeo = new THREE.CylinderGeometry(0.008 * S, 0.010 * S, 0.072 * S, 8);
  const leverShaft = makeMesh('arming_lever_shaft', leverShaftGeo, matSteel);
  leverShaft.position.set(0, 0.034 * S, 0);
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const rKnob = 0.019 * S;
  const leverKnobGeo = new THREE.SphereGeometry(rKnob, 10, 8);
  const leverKnob = markNamedPart(makeMesh('arming_lever_knob', leverKnobGeo, matTrim));
  leverKnob.position.set(0, 0.072 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.podX, L.podTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_spike_strip_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(spikeBarOffset, {
    name: 'col_spike_bar',
    type: 'box',
    parentNode: spikeBarOffset,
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