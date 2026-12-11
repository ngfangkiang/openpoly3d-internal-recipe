// Asset: fiber_optic_cable_bundle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Coiled multi-turn armored fiber optic trunk bundle with compression clamps, rear gland, and optional optical breakout hub.

export const meta = {
  id: 'fiber_optic_cable_bundle',
  name: 'Fiber Optic Cable Bundle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.54,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'craft_material', 'tech_conduit', 'customizable_colorway'],
  sceneTags: ['fiber_optic', 'cable', 'bundle', 'tech', 'crafting', 'resource', 'conduit', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the coiled fiber bundle for stacking small tools, testers, or extra coils',
    port_front: 'Front optical transceiver breakout port for snapping conduit links',
    port_rear: 'Rear armored trunk entry gland for daisy-chaining cable runs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aqua_om4',
      options: ['aqua_om4', 'yellow_os2', 'tactical_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    coilTurns: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasSpliceHub: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'OM4 Aqua Trunk Bundle',
      values: { colorway: 'aqua_om4', accentColor: '', coilRadius: 0.36, coilTurns: 4, hasSpliceHub: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tactical Spare Coil',
      values: { colorway: 'tactical_carbon', accentColor: '', coilRadius: 0.26, coilTurns: 2, hasSpliceHub: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy OS2 Backbone Reel',
      values: { colorway: 'yellow_os2', accentColor: '', coilRadius: 0.48, coilTurns: 6, hasSpliceHub: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Active Live-Link Telemetry Coil',
      values: { colorway: 'aqua_om4', accentColor: '#00E5FF', coilRadius: 0.38, coilTurns: 5, hasSpliceHub: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Unterminated Patch Coil',
      values: { colorway: 'yellow_os2', accentColor: '#FF9E2C', coilRadius: 0.42, coilTurns: 3, hasSpliceHub: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'modular_server_rack',
    'optical_splice_case',
    'industrial_power_conduit',
    'signal_analyzer_unit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aqua_om4', 'yellow_os2', 'tactical_carbon'], 'aqua_om4');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilRadius = clamp(options.coilRadius, 0.26, 0.48, 0.36);
  const coilTurns = clampInt(options.coilTurns, 2, 6, 4);
  const hasSpliceHub = options.hasSpliceHub !== undefined ? Boolean(options.hasSpliceHub) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilRadius, coilTurns, hasSpliceHub, nightMode, scale: scaleVal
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
    aqua_om4:        { jacket: '#2AB7CA', armor: '#2E3540', sleeve: '#1E2530', metal: '#B8C4D0', latch: '#D4A24C', core: '#00E5FF', labelBg: '#1B2430' },
    yellow_os2:      { jacket: '#E6B830', armor: '#343B46', sleeve: '#252B33', metal: '#C2CCD6', latch: '#D47A3C', core: '#FF9E2C', labelBg: '#242018' },
    tactical_carbon: { jacket: '#3D4654', armor: '#262D36', sleeve: '#46544D', metal: '#95A2B0', latch: '#E85D2A', core: '#FF3B6B', labelBg: '#1D2228' }
  };
  const pal = PALETTES[colorway] || PALETTES.aqua_om4;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rCoil = coilRadius * S;
  const rTube = 0.036 * S;
  const turnPitch = rTube * 1.72;
  const padH = 0.024 * S;
  const baseY = padH * 0.72 + rTube;
  const stackH = baseY + (coilTurns - 1) * turnPitch + rTube;
  const rInnerCoil = Math.max(rTube * 2.5, rCoil - rTube * 1.92);
  const innerTurns = Math.max(1, Math.min(coilTurns - 1, 3));
  const hubW = 0.22 * S;
  const hubH = 0.088 * S;
  const hubD = 0.145 * S;
  const hubZ = rCoil + rTube * 1.35 + hubD * 0.36;
  const hubY = Math.max(hubH * 0.5 + 0.012 * S, baseY + (Math.min(coilTurns, 3) - 1) * turnPitch * 0.45);
  const rearZ = -(rCoil + rTube * 1.32);

  const L = strictLayout({
    S,
    rCoil,
    rTube,
    turnPitch,
    padH,
    baseY,
    stackH,
    rInnerCoil,
    innerTurns,
    coilTurns,
    hasSpliceHub,
    hubW,
    hubH,
    hubD,
    hubZ,
    hubY,
    rearZ,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matJacket = makeMat('mat_cable_jacket', 'primary_surface', {
    color: pal.jacket,
    roughness: 0.46,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matArmor = makeMat('mat_armor_sheath', 'secondary_trim', {
    color: pal.armor,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'carbon_weave'
  });
  const matSleeve = makeMat('mat_braided_sleeve', 'cloth_accent', {
    color: pal.sleeve,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matMetal = makeMat('mat_collar_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matLatch = makeMat('mat_latch_brass', 'metal_hardware', {
    color: pal.latch,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_fiber_glass', 'glass_clear', {
    color: '#AEE8F8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCore = makeMat('mat_fiber_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_fiber_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.jacket;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.jacket;
    ctx2d.fillRect(18, 18, w - 36, 26);
    ctx2d.fillStyle = '#11161D';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OM4-100G FIBER TRUNK', w * 0.5, 37, w - 44);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('12-CORE ARMORED', 22, 70, w * 0.58);
    ctx2d.fillStyle = '#9FB0C2';
    ctx2d.font = '13px monospace';
    ctx2d.fillText('BEND MIN: 30MM', 22, 94, w * 0.58);
    for (let bi = 0; bi < 10; bi++) {
      ctx2d.fillStyle = bi % 2 === 0 ? '#E6EEF5' : '#6F8092';
      ctx2d.fillRect(w - 82 + bi * 6, 56, bi % 3 === 0 ? 4 : 2, 42);
    }
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aqua_om4;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_cable_jacket) matByName.mat_cable_jacket.color.set(p.jacket);
    if (matByName.mat_armor_sheath) matByName.mat_armor_sheath.color.set(p.armor);
    if (matByName.mat_braided_sleeve) matByName.mat_braided_sleeve.color.set(p.sleeve);
    if (matByName.mat_collar_metal) matByName.mat_collar_metal.color.set(p.metal);
    if (matByName.mat_latch_brass) matByName.mat_latch_brass.color.set(p.latch);
    if (matByName.mat_fiber_core) {
      matByName.mat_fiber_core.color.set(cHex);
      setDayEmissive(matByName.mat_fiber_core, cHex, 0.22);
      setNightEmissive(matByName.mat_fiber_core, cHex, 1.45);
    }
  });

  // ---- 1. Primary Massing: Multi-Turn Outer & Inner Coiled Fiber Optic Loops ----
  const coilSteps = 28;
  const coilTubSeg = lodSeg(42, 24);
  const coilRadSeg = lodSeg(10, 8);

  for (let t = 0; t < L.coilTurns; t++) {
    const pts = [];
    const rOffset = ((t % 2 === 0 ? 1 : -1) * 0.006 + (t / Math.max(1, L.coilTurns - 1) - 0.5) * 0.008) * S;
    const yBase = L.baseY + t * L.turnPitch;
    for (let k = 0; k < coilSteps; k++) {
      const ang = (k / coilSteps) * Math.PI * 2;
      const ripple = Math.sin(ang * 3 + t * 1.1) * 0.0045 * S;
      const rad = L.rCoil + rOffset + ripple;
      const yWav = Math.cos(ang * 2 + t * 0.9) * 0.003 * S;
      pts.push([Math.sin(ang) * rad, yBase + yWav, Math.cos(ang) * rad]);
    }
    const ringGeo = makeTaperedTube(pts, L.rTube, coilTubSeg, coilRadSeg, { closed: true });
    const ringMesh = makeMesh(`fiber_coil_outer_${t + 1}`, ringGeo, matJacket);
    if (t === 0) markNamedPart(ringMesh);
    animGroup.add(ringMesh);
    ringGeo.dispose();
  }

  for (let it = 0; it < L.innerTurns; it++) {
    const pts = [];
    const yBase = L.baseY + it * L.turnPitch + 0.005 * S;
    for (let k = 0; k < coilSteps; k++) {
      const ang = (k / coilSteps) * Math.PI * 2;
      const rad = L.rInnerCoil + Math.cos(ang * 3 + it * 1.4) * 0.004 * S;
      pts.push([Math.sin(ang) * rad, yBase, Math.cos(ang) * rad]);
    }
    const innerGeo = makeTaperedTube(pts, L.rTube * 0.88, lodSeg(34, 20), coilRadSeg, { closed: true });
    const innerMesh = makeMesh(`fiber_coil_inner_${it + 1}`, innerGeo, it % 2 === 0 ? matSleeve : matJacket);
    if (it === 0) markNamedPart(innerMesh);
    animGroup.add(innerMesh);
    innerGeo.dispose();
  }

  // ---- 2. Secondary Massing: 4 Grounded Cradle Pads & Perimeter Compression Clamps ----
  const clampAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  const rMidBundle = (L.rCoil + L.rTube + (L.rInnerCoil - L.rTube * 0.88)) * 0.5;
  const crossHalfR = (L.rCoil + L.rTube - (L.rInnerCoil - L.rTube * 0.88)) * 0.5 + 0.014 * S;
  const crossCenterY = (L.baseY - L.rTube + L.stackH) * 0.5;
  const crossHalfY = (L.stackH - (L.baseY - L.rTube)) * 0.5 + 0.012 * S;

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.padH, crossHalfR * 1.85, 0.008 * S, 2, 2.4));
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.044 * S, 0.026 * S, 0.007 * S, 2, 2.5));
  const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.064 * S, 8);
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const [ci, ang] of clampAngles.entries()) {
    const dirX = Math.sin(ang);
    const dirZ = Math.cos(ang);

    const pad = makeMesh(`cradle_pad_${ci + 1}`, padGeo, matArmor);
    pad.position.set(dirX * rMidBundle, L.padH * 0.5, dirZ * rMidBundle);
    pad.rotation.y = ang;
    animGroup.add(pad);

    const strapPts = [];
    const strapSamples = 18;
    for (let si = 0; si < strapSamples; si++) {
      const phi = (si / strapSamples) * Math.PI * 2;
      const localR = rMidBundle + Math.cos(phi) * crossHalfR;
      const localY = crossCenterY + Math.sin(phi) * crossHalfY;
      strapPts.push([dirX * localR, localY, dirZ * localR]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.020 * S, lodSeg(24, 16), 8, {
      closed: true,
      profile: 'strap',
      aspect: 0.36,
      normalHint: [-dirZ, 0, dirX]
    });
    const strapMesh = makeMesh(`cinch_strap_${ci + 1}`, strapGeo, matArmor);
    if (ci === 0) markNamedPart(strapMesh);
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const rOuterClamp = rMidBundle + crossHalfR + 0.010 * S;
    const buckle = makeMesh(`clamp_buckle_${ci + 1}`, buckleGeo, matMetal);
    buckle.position.set(dirX * rOuterClamp, crossCenterY, dirZ * rOuterClamp);
    buckle.rotation.y = ang;
    animGroup.add(buckle);

    const pin = makeMesh(`clamp_pin_${ci + 1}`, pinGeo, matLatch);
    pin.position.set(dirX * (rOuterClamp + 0.008 * S), crossCenterY, dirZ * (rOuterClamp + 0.008 * S));
    pin.rotation.set(0, ang, Math.PI * 0.5);
    animGroup.add(pin);

    for (const [ri, sy] of [[-1, -0.014 * S], [1, 0.014 * S]].entries()) {
      const rv = makeMesh(`clamp_rivet_${ci + 1}_${ri + 1}`, rivetGeo, matLatch);
      rv.position.set(dirX * (rOuterClamp + 0.012 * S), crossCenterY + sy[1], dirZ * (rOuterClamp + 0.012 * S));
      animGroup.add(rv);
    }
  }
  padGeo.dispose();
  buckleGeo.dispose();
  pinGeo.dispose();
  rivetGeo.dispose();

  // ---- 3. Side Tie-Down D-Ring Handles (+/-X Flanks) ----
  const dRingGeo = new THREE.TorusGeometry(0.032 * S, 0.0075 * S, 8, 14);
  const dMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.048 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const dMount = makeMesh(`rigging_mount_${tag}`, dMountGeo, matArmor);
    dMount.position.set(sx * (L.rCoil + L.rTube * 0.85), crossCenterY, 0);
    animGroup.add(dMount);

    const dRing = makeMesh(`rigging_dring_${tag}`, dRingGeo, matMetal);
    dRing.position.set(sx * (L.rCoil + L.rTube * 1.25), crossCenterY, 0);
    dRing.rotation.y = Math.PI * 0.5;
    animGroup.add(dRing);
  }
  dRingGeo.dispose();
  dMountGeo.dispose();

  // ---- 4. Rear Armored Trunk Gland & Protective Coupler (-Z Back-3/4 Polish) ----
  const glandGeo = makeLatheProfile([
    [0, 0],
    [L.rTube * 1.18, 0],
    [L.rTube * 1.26, 0.018 * S],
    [L.rTube * 1.26, 0.048 * S],
    [L.rTube * 1.04, 0.062 * S],
    [L.rTube * 1.04, 0.088 * S],
    [L.rTube * 0.82, 0.105 * S],
    [0, 0.105 * S]
  ], 12);
  const rearGland = markNamedPart(makeMesh('rear_trunk_gland', glandGeo, matMetal));
  rearGland.rotation.x = -Math.PI * 0.5;
  rearGland.position.set(0, L.baseY + L.turnPitch * 0.35, L.rearZ + 0.022 * S);
  animGroup.add(rearGland);

  const rearWhipPts = [
    [0, L.baseY + L.turnPitch * 0.35, L.rearZ - 0.055 * S],
    [0.028 * S, L.baseY + L.turnPitch * 0.15, L.rearZ - 0.115 * S],
    [0.075 * S, L.baseY * 0.82, L.rearZ - 0.135 * S],
    [0.125 * S, L.rTube * 1.05, L.rearZ - 0.115 * S]
  ];
  const rearWhipGeo = makeTaperedTube(rearWhipPts, [L.rTube * 0.78, L.rTube * 0.74, L.rTube * 0.72, L.rTube * 0.70], 18, 8);
  const rearWhip = makeMesh('rear_trunk_whip', rearWhipGeo, matSleeve);
  animGroup.add(rearWhip);
  rearWhipGeo.dispose();

  const rearCapGeo = makeLatheProfile([
    [0, 0],
    [L.rTube * 0.92, 0],
    [L.rTube * 0.96, 0.018 * S],
    [L.rTube * 0.96, 0.056 * S],
    [L.rTube * 0.74, 0.070 * S],
    [0, 0.070 * S]
  ], 12);
  const rearCap = markNamedPart(makeMesh('rear_coupler_cap', rearCapGeo, matLatch));
  rearCap.position.set(0.125 * S, L.rTube * 1.05, L.rearZ - 0.115 * S);
  rearCap.rotation.set(0.12, 0.42, -Math.PI * 0.5);
  animGroup.add(rearCap);
  rearCapGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(L.rTube * 0.98, 0.0055 * S, 8, 16);
  const rearGlowRing = makeMesh('rear_status_ring', rearRingGeo, matCore, false);
  rearGlowRing.position.set(0, L.baseY + L.turnPitch * 0.35, L.rearZ - 0.036 * S);
  animGroup.add(rearGlowRing);
  rearRingGeo.dispose();

  // ---- 5. Front Hero Assembly: Armored Optical Splice Hub OR Compact Sleeve ----
  let portFrontPos = [0, L.baseY, L.rCoil + L.rTube * 2.15];

  if (L.hasSpliceHub) {
    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.014 * S, 2, L.smoothness, 0.96));
    const hubMesh = markNamedPart(makeMesh('optical_splice_hub', hubGeo, matArmor));
    hubMesh.position.set(0, L.hubY, L.hubZ);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const hubCradle = makeMesh(
      'splice_hub_pedestal',
      bakeConvexEdgeHighlight(makeRoundedBox(L.hubW * 0.78, Math.max(0.022 * S, L.hubY - L.hubH * 0.45), L.hubD * 0.74, 0.008 * S, 1, 2.5)),
      matSleeve
    );
    const pedH = Math.max(0.022 * S, L.hubY - L.hubH * 0.45);
    hubCradle.position.set(0, pedH * 0.5, L.hubZ);
    animGroup.add(hubCradle);

    const bayGeo = makeRecessedPanel(L.hubW * 0.84, 0.022 * S, L.hubD * 0.76, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' });
    const bayMesh = makeMesh('splice_telemetry_bay', bayGeo, matMetal);
    bayMesh.position.set(0, L.hubY + L.hubH * 0.5 + 0.004 * S, L.hubZ);
    animGroup.add(bayMesh);
    bayGeo.dispose();

    mountSurfaceDecal('splice_spec_label', bayMesh, matSpecDecal, [L.hubW * 0.64, L.hubD * 0.48], {
      face: '+y',
      offsetUV: [0, 0.008 * S],
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const ledStripGeo = makeRoundedBox(L.hubW * 0.56, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5);
    const ledStrip = markNamedPart(makeMesh('splice_signal_bar', ledStripGeo, matCore, false));
    ledStrip.position.set(0, L.hubY + L.hubH * 0.5 + 0.010 * S, L.hubZ + L.hubD * 0.24);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    const lensGeo = makeRoundedBox(L.hubW * 0.60, 0.006 * S, 0.022 * S, 0.002 * S, 1, 2.5);
    const lensMesh = makeMesh('splice_signal_glass', lensGeo, matGlass, false);
    lensMesh.position.set(0, L.hubY + L.hubH * 0.5 + 0.015 * S, L.hubZ + L.hubD * 0.24);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    // Strain-relief boot bridging coil into rear of splice hub
    const bootBridge = makeMesh('splice_entry_boot', glandGeo, matMetal);
    bootBridge.rotation.x = Math.PI * 0.5;
    bootBridge.position.set(0, L.hubY, L.hubZ - L.hubD * 0.5 - 0.082 * S);
    animGroup.add(bootBridge);

    // Twin stabilizing struts tying hub sides to outer coil
    for (const sx of [-1, 1]) {
      const strut = makeStrutBetween(
        `hub_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.hubW * 0.42), L.hubY - 0.012 * S, L.hubZ - L.hubD * 0.28],
        [sx * (L.rCoil * 0.45), L.baseY + L.turnPitch * 0.4, L.rCoil * 0.86],
        0.010 * S,
        matMetal,
        { embed: 0.014 * S }
      );
      animGroup.add(strut);
    }

    // 3 Fanned Optical Pigtail Leads + LC/SC Transceiver Ferrules
    const connBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.048 * S, 0.005 * S, 1, 2.6));
    const connClipGeo = makeRoundedBox(0.014 * S, 0.009 * S, 0.028 * S, 0.002 * S, 1, 2.5);
    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [0.0065 * S, 0],
      [0.0065 * S, 0.022 * S],
      [0.0045 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 10);
    const tipGlowGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);

    const restBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubW * 0.92, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.6));
    const restBar = makeMesh('pigtail_rest_bar', restBarGeo, matArmor);
    restBar.position.set(0, 0.012 * S, L.hubZ + L.hubD * 0.5 + 0.088 * S);
    animGroup.add(restBar);
    restBarGeo.dispose();

    const pigtailX = [-0.068 * S, 0, 0.068 * S];
    for (const [pi, px] of pigtailX.entries()) {
      const startZ = L.hubZ + L.hubD * 0.46;
      const endX = px * 1.18;
      const endY = 0.034 * S;
      const endZ = L.hubZ + L.hubD * 0.5 + 0.088 * S;
      const leadPts = [
        [px, L.hubY - 0.006 * S, startZ],
        [px * 1.06, L.hubY - 0.016 * S, startZ + 0.036 * S],
        [endX, endY + 0.010 * S, endZ - 0.026 * S],
        [endX, endY, endZ]
      ];
      const leadGeo = makeTaperedTube(leadPts, 0.0105 * S, 14, 8);
      const leadMesh = makeMesh(`fiber_pigtail_${pi + 1}`, leadGeo, matJacket);
      animGroup.add(leadMesh);
      leadGeo.dispose();

      const conn = makeMesh(`optical_connector_${pi + 1}`, connBodyGeo, matMetal);
      conn.position.set(endX, endY, endZ + 0.018 * S);
      if (pi === 1) markNamedPart(conn);
      animGroup.add(conn);

      const clip = makeMesh(`connector_latch_${pi + 1}`, connClipGeo, matLatch);
      clip.position.set(endX, endY + 0.015 * S, endZ + 0.016 * S);
      animGroup.add(clip);

      const ferrule = makeMesh(`optical_ferrule_${pi + 1}`, ferruleGeo, matMetal);
      ferrule.rotation.x = Math.PI * 0.5;
      ferrule.position.set(endX, endY, endZ + 0.040 * S);
      animGroup.add(ferrule);

      const tipGlow = makeMesh(`optical_tip_glow_${pi + 1}`, tipGlowGeo, matCore, false);
      tipGlow.position.set(endX, endY, endZ + 0.066 * S);
      animGroup.add(tipGlow);
    }

    connBodyGeo.dispose();
    connClipGeo.dispose();
    ferruleGeo.dispose();
    tipGlowGeo.dispose();
    portFrontPos = [0, 0.034 * S, L.hubZ + L.hubD * 0.5 + 0.156 * S];
  } else {
    const frontSleeve = markNamedPart(makeMesh('front_coupling_sleeve', glandGeo, matMetal));
    frontSleeve.rotation.x = Math.PI * 0.5;
    frontSleeve.position.set(0, L.baseY, L.rCoil + L.rTube * 0.55);
    animGroup.add(frontSleeve);

    const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.022 * S, 0.088 * S, 0.006 * S, 2, 2.4));
    const tagPlate = markNamedPart(makeMesh('bundle_spec_tag', tagPlateGeo, matArmor));
    tagPlate.position.set(0, L.stackH + 0.006 * S, L.rCoil * 0.88);
    animGroup.add(tagPlate);
    tagPlateGeo.dispose();

    mountSurfaceDecal('bundle_tag_decal', tagPlate, matSpecDecal, [0.132 * S, 0.072 * S], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const frontGlowGeo = new THREE.TorusGeometry(L.rTube * 0.96, 0.0055 * S, 8, 16);
    const frontGlow = makeMesh('front_sleeve_glow', frontGlowGeo, matCore, false);
    frontGlow.position.set(0, L.baseY, L.rCoil + L.rTube * 0.55 + 0.052 * S);
    animGroup.add(frontGlow);
    frontGlowGeo.dispose();

    portFrontPos = [0, L.baseY, L.rCoil + L.rTube * 0.55 + 0.105 * S];
  }
  glandGeo.dispose();

  // ---- 6. Sockets & Analytical Physics Collider ----
  addSocket('top_stack', animGroup, [0, L.stackH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('port_front', animGroup, portFrontPos, [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status'],
    provides: 'pipe_port'
  });
  addSocket('port_rear', animGroup, [0, L.baseY + L.turnPitch * 0.35, L.rearZ - 0.085 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });

  addAutoCollider(animGroup, {
    name: 'col_fiber_bundle',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}