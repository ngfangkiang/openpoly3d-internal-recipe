// Asset: size_shrink_portal | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'size_shrink_portal',
  name: 'Size Shrink Portal',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gameplay_trigger', 'scale_modifier', 'customizable_colorway'],
  sceneTags: ['portal', 'shrink', 'size', 'trigger', 'gate', 'arcade', 'scifi', 'minigame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    portal_center: 'Center of the shrink aperture for status VFX or floating trigger icons',
    top_stack: 'Top center of the overhead marquee crown for beacon lights or signage toppers',
    front_entry: 'Front threshold pad center for floor indicators or entry triggers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'quantum_cyan',
      options: ['quantum_cyan', 'arcade_magenta', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    portalRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.65,
      max: 1.05,
      step: 0.05
    },
    chevronCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasEmitterCoils: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Quantum Cyan Shrink Gate',
      values: { colorway: 'quantum_cyan', accentColor: '', portalRadius: 0.82, chevronCount: 6, hasEmitterCoils: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hazard Micro-Gate',
      values: { colorway: 'hazard_amber', accentColor: '', portalRadius: 0.65, chevronCount: 4, hasEmitterCoils: false, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Arcade Shrink Portal',
      values: { colorway: 'arcade_magenta', accentColor: '', portalRadius: 1.05, chevronCount: 8, hasEmitterCoils: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Night Overdrive Shrink Gate',
      values: { colorway: 'quantum_cyan', accentColor: '#00E5FF', portalRadius: 0.85, chevronCount: 6, hasEmitterCoils: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Ring Arcade Gate',
      values: { colorway: 'arcade_magenta', accentColor: '#FF9E2C', portalRadius: 0.95, chevronCount: 4, hasEmitterCoils: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'size_grow_portal',
    'speed_boost_pad',
    'checkpoint_flag_gate',
    'gravity_flip_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeVfxAlphaGradient,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['quantum_cyan', 'arcade_magenta', 'hazard_amber'], 'quantum_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const portalRadius = clamp(options.portalRadius, 0.65, 1.05, 0.82);
  const rawChevrons = clampInt(options.chevronCount, 4, 8, 6);
  const chevronCount = rawChevrons % 2 === 0 ? rawChevrons : rawChevrons + 1;
  const hasEmitterCoils = options.hasEmitterCoils !== undefined ? Boolean(options.hasEmitterCoils) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, portalRadius, chevronCount, hasEmitterCoils, nightMode, scale: scaleVal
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
    quantum_cyan: {
      body: '#E8EEF5',
      trim: '#2F6FD6',
      plinth: '#454D59',
      darkMetal: '#333A45',
      brass: '#D4A24C',
      core: '#00E5FF',
      glass: '#8FD3F4',
      ramp: ['#FFFFFF', '#99F6FF', '#00B8FF', '#123A78']
    },
    arcade_magenta: {
      body: '#F2ECF8',
      trim: '#7C4DFF',
      plinth: '#3E394D',
      darkMetal: '#2E2B3B',
      brass: '#E2B45A',
      core: '#FF3B6B',
      glass: '#F4A6D7',
      ramp: ['#FFFFFF', '#FFB3D1', '#FF3B6B', '#5E1038']
    },
    hazard_amber: {
      body: '#E6E2D8',
      trim: '#D97724',
      plinth: '#4A4742',
      darkMetal: '#34383E',
      brass: '#D4A24C',
      core: '#FF9E2C',
      glass: '#F7D288',
      ramp: ['#FFFFFF', '#FFE484', '#FF9E2C', '#6B2F08']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.quantum_cyan;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rPortal = portalRadius * S;
  const rStatorIn = rPortal + 0.08 * S;
  const rStatorOut = rStatorIn + 0.19 * S;
  const rSpinOut = rStatorIn - 0.018 * S;
  const rSpinIn = rSpinOut - 0.075 * S;
  const rInnerRing = rSpinIn - 0.042 * S;
  const rVortex = rInnerRing - 0.014 * S;
  const plinthH = 0.16 * S;
  const plinthW = (rStatorOut + 0.42 * S) * 2;
  const plinthD = 0.86 * S;
  const footH = 0.045 * S;
  const portalCenterY = plinthH + rStatorIn + 0.12 * S;
  const pylonX = rStatorOut + 0.10 * S;
  const pylonW = 0.30 * S;
  const pylonD = 0.42 * S;
  const pylonH = portalCenterY - plinthH + 0.28 * S;
  const statorDepth = 0.24 * S;
  const crownW = Math.min(rStatorOut * 1.18, 1.38 * S);
  const crownH = 0.24 * S;
  const crownD = 0.30 * S;
  const crownCenterY = portalCenterY + rStatorOut + crownH * 0.34;
  const crownTopY = crownCenterY + crownH * 0.5;
  const rCoil = 0.072 * S;
  const rCap = 0.078 * S;

  const L = strictLayout({
    S, rPortal, rStatorIn, rStatorOut, rSpinOut, rSpinIn, rInnerRing, rVortex,
    plinthH, plinthW, plinthD, footH, portalCenterY,
    pylonX, pylonW, pylonD, pylonH, statorDepth,
    crownW, crownH, crownD, crownCenterY, crownTopY, rCoil, rCap,
    chevronCount, hasEmitterCoils
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_portal_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_portal_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.16
  });
  const matPlinth = makeMat('mat_portal_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matDarkMetal = makeMat('mat_portal_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_portal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matCore = makeMat('mat_portal_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLens = makeMat('mat_portal_lens', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });

  const vortexTex = makeVfxAlphaGradient('rune_ring', {
    size: 256, steps: 4, wrap: 'clamp', colorRamp: pal.ramp
  });
  const matVortex = makeMat('mat_portal_vortex', 'emissive_core', {
    color: coreHex, map: vortexTex, alphaTest: 0.35, side: THREE.DoubleSide,
    roughness: 0.18, metalness: 0.05,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.55,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.55,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  registerMaterialEffect(matVortex, { pulseHz: 1.6, pulseAmpRange: [0.85, 1.35] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.quantum_cyan;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_portal_body) matByName.mat_portal_body.color.set(p.body);
    if (matByName.mat_portal_trim) matByName.mat_portal_trim.color.set(p.trim);
    if (matByName.mat_portal_plinth) matByName.mat_portal_plinth.color.set(p.plinth);
    if (matByName.mat_portal_dark_metal) matByName.mat_portal_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_portal_brass) matByName.mat_portal_brass.color.set(p.brass);
    if (matByName.mat_portal_lens) matByName.mat_portal_lens.color.set(p.glass);
    if (matByName.mat_portal_core) {
      matByName.mat_portal_core.color.set(cHex);
      setDayEmissive(matByName.mat_portal_core, cHex, 0.42);
      setNightEmissive(matByName.mat_portal_core, cHex, 1.45);
    }
    if (matByName.mat_portal_vortex) {
      matByName.mat_portal_vortex.color.set(cHex);
      setDayEmissive(matByName.mat_portal_vortex, cHex, 0.55);
      setNightEmissive(matByName.mat_portal_vortex, cHex, 1.35);
    }
  });

  // 1. Threshold Plinth, Entry Ramps & Anchor Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, smoothVal, 0.95));
  const plinthMesh = markNamedPart(makeMesh('portal_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const channelGeo = makeRecessedPanel(L.rPortal * 1.85, 0.048 * S, 0.24 * S, 0.032 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' });
  const channelMesh = markNamedPart(makeMesh('portal_threshold_channel', channelGeo, matDarkMetal));
  channelMesh.position.set(0, L.plinthH + 0.012 * S, 0);
  animGroup.add(channelMesh);
  channelGeo.dispose();

  const stripGeo = makeRoundedBox(L.rPortal * 1.62, 0.018 * S, 0.095 * S, 0.005 * S, 1, 2.6);
  const stripMesh = makeMesh('portal_threshold_strip', stripGeo, matCore, false);
  stripMesh.position.set(0, L.plinthH + 0.014 * S, 0);
  animGroup.add(stripMesh);
  stripGeo.dispose();

  const rampPts = [
    [-0.02 * S, 0], [0.22 * S, 0], [0.22 * S, 0.025 * S], [0.02 * S, L.plinthH * 0.88], [-0.02 * S, L.plinthH * 0.88]
  ];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, L.rPortal * 1.72, 0.010 * S, { axis: 'x', bevelSegments: 1 }));
  for (const [rTag, sz, ry] of [['front', 1, 0], ['back', -1, Math.PI]]) {
    const ramp = makeMesh(`portal_ramp_${rTag}`, rampGeo, matDarkMetal);
    ramp.rotation.y = ry;
    ramp.position.set(0, 0, sz * (L.plinthD * 0.5 - 0.015 * S));
    animGroup.add(ramp);
  }
  rampGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.footH, 0.22 * S, 0.016 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.06 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.06 * S);
      const foot = makeMesh(`portal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkMetal);
      foot.position.set(fx, L.footH * 0.5, fz);
      animGroup.add(foot);

      const bolt = makeMesh(`portal_foot_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(fx, L.footH + 0.008 * S, fz);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // 2. Twin Sculpted Emitter Pylons + Back-3/4 Heat-Sinks
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.032 * S, 2, smoothVal, 0.86));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.065 * S, 0.11 * S, L.pylonD + 0.065 * S, 0.018 * S, 1, 2.6));
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.pylonH * 0.56, 0.055 * S, 0.008 * S, 1, 2.8));
  const pylonLedGeo = makeRoundedBox(0.032 * S, L.pylonH * 0.42, 0.018 * S, 0.006 * S, 1, 2.4);

  let rightPylonMesh = null;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pylonX;
    const pylon = markNamedPart(makeMesh(`portal_pylon_${sideTag}`, pylonGeo, matBody));
    pylon.position.set(px, L.plinthH + L.pylonH * 0.5 - 0.025 * S, 0);
    animGroup.add(pylon);
    if (sx < 0) rightPylonMesh = pylon;

    const baseCollar = makeMesh(`portal_pylon_collar_${sideTag}`, collarGeo, matTrim);
    baseCollar.position.set(px, L.plinthH + 0.045 * S, 0);
    animGroup.add(baseCollar);

    for (const rxOff of [-0.065 * S, 0.065 * S]) {
      const rearRib = makeMesh(`portal_rear_rib_${sideTag}_${rxOff > 0 ? 'a' : 'b'}`, ribGeo, matDarkMetal);
      rearRib.position.set(px + rxOff, L.plinthH + L.pylonH * 0.48, -L.pylonD * 0.5 - 0.012 * S);
      animGroup.add(rearRib);
    }

    const sideLed = makeMesh(`portal_pylon_led_${sideTag}`, pylonLedGeo, matCore, false);
    sideLed.position.set(px + sx * (L.pylonW * 0.46), L.plinthH + L.pylonH * 0.52, L.pylonD * 0.24);
    animGroup.add(sideLed);
  }
  pylonGeo.dispose();
  collarGeo.dispose();
  ribGeo.dispose();
  pylonLedGeo.dispose();

  // 3. Macro Asymmetry: Right (-X) Shrink Telemetry Console & Left (+X) Capacitor Pod
  const consoleW = 0.24 * S;
  const consoleH = 0.30 * S;
  const consoleD = 0.11 * S;
  const consoleGeo = makeRecessedPanel(consoleW, consoleH, consoleD, 0.022 * S, 0.024 * S, 0.010 * S, { face: '+z' });
  const consoleMesh = markNamedPart(makeMesh('portal_scale_console', consoleGeo, matDarkMetal));
  consoleMesh.position.set(-L.pylonX, L.plinthH + L.pylonH * 0.56, L.pylonD * 0.5 + consoleD * 0.34);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matConsoleDecal = makeCanvasDecal('mat_portal_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1826';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = coreHex;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0.5x', w * 0.5, h * 0.34, w - 40);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('SHRINK', w * 0.5, h * 0.54, w - 40);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.30, h * 0.76, 26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.48, h * 0.76);
    ctx2d.lineTo(w * 0.58, h * 0.70);
    ctx2d.lineTo(w * 0.58, h * 0.82);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.72, h * 0.76, 13, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.08, transparent: false, emissive: coreHex, emissiveIntensity: 0.28 });

  if (rightPylonMesh) {
    mountSurfaceDecal('portal_console_screen', consoleMesh, matConsoleDecal, [consoleW * 0.78, consoleH * 0.78], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.022 * S,
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.032 * S, 0.042 * S, 0.007 * S, 1, 2.6));
  const switchMesh = makeMesh('portal_console_toggle', switchGeo, matBrass);
  switchMesh.position.set(-L.pylonX, L.plinthH + L.pylonH * 0.56 - consoleH * 0.5 - 0.025 * S, L.pylonD * 0.5 + 0.022 * S);
  animGroup.add(switchMesh);
  switchGeo.dispose();

  const capProfile = [
    [0, -0.22 * S], [L.rCap * 0.72, -0.22 * S], [L.rCap, -0.17 * S],
    [L.rCap, 0.17 * S], [L.rCap * 0.72, 0.22 * S], [0, 0.22 * S]
  ];
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProfile, lodSeg(14, 10)));
  const capMesh = markNamedPart(makeMesh('portal_capacitor_pod', capGeo, matTrim));
  const capX = L.pylonX + L.pylonW * 0.5 + L.rCap + 0.055 * S;
  const capY = L.plinthH + L.pylonH * 0.52;
  capMesh.position.set(capX, capY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const capRingGeo = new THREE.TorusGeometry(L.rCap + 0.008 * S, 0.012 * S, 8, 16);
  for (const cyOff of [-0.09 * S, 0.09 * S]) {
    const capRing = makeMesh(`portal_capacitor_band_${cyOff > 0 ? 'top' : 'bot'}`, capRingGeo, matBrass);
    capRing.rotation.x = Math.PI * 0.5;
    capRing.position.set(capX, capY + cyOff, 0);
    animGroup.add(capRing);
  }
  capRingGeo.dispose();

  makeStrutBetween('portal_cap_pipe_top', [L.pylonX + L.pylonW * 0.35, capY + 0.12 * S, 0], [capX, capY + 0.12 * S, 0], 0.024 * S, matDarkMetal, { embed: 0.025 * S, parent: animGroup });
  makeStrutBetween('portal_cap_pipe_bot', [L.pylonX + L.pylonW * 0.35, capY - 0.12 * S, 0], [capX, capY - 0.12 * S, 0], 0.024 * S, matDarkMetal, { embed: 0.025 * S, parent: animGroup });

  // 4. Primary Fixed Outer Stator Ring & Cardinal Clamps
  const ringSegs = lodSeg(24, 16);
  const statorOuterPts = [];
  const statorInnerPts = [];
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    statorOuterPts.push([Math.cos(a) * L.rStatorOut, Math.sin(a) * L.rStatorOut]);
  }
  for (let i = ringSegs - 1; i >= 0; i--) {
    const a = (i / ringSegs) * Math.PI * 2;
    statorInnerPts.push([Math.cos(a) * L.rStatorIn, Math.sin(a) * L.rStatorIn]);
  }
  const statorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(statorOuterPts, L.statorDepth, 0.022 * S, {
    axis: 'z', holes: [statorInnerPts], bevelSegments: 2
  }));
  const statorMesh = markNamedPart(makeMesh('portal_stator_ring', statorGeo, matBody));
  statorMesh.position.set(0, L.portalCenterY, 0);
  animGroup.add(statorMesh);
  statorGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, L.statorDepth + 0.055 * S, 0.018 * S, 1, 2.6));
  const clampAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
  for (let ci = 0; ci < clampAngles.length; ci++) {
    const ang = clampAngles[ci];
    const rMid = (L.rStatorIn + L.rStatorOut) * 0.5;
    const clampMesh = makeMesh(`portal_stator_clamp_${ci + 1}`, clampGeo, matTrim);
    clampMesh.position.set(Math.cos(ang) * rMid, L.portalCenterY + Math.sin(ang) * rMid, 0);
    clampMesh.rotation.z = ang;
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `portal_arch_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.pylonX, L.plinthH + L.pylonH * 0.86, 0],
      [sx * (L.rStatorOut - 0.02 * S), L.portalCenterY + 0.24 * S, 0],
      0.036 * S, matDarkMetal, { embed: 0.03 * S, parent: animGroup }
    );
  }

  // 5. Crown Marquee Signboard (Dual-Sided Front +Z & Back -Z Shrink Signage)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.024 * S, 2, smoothVal, 0.94));
  const crownMesh = markNamedPart(makeMesh('portal_crown_marquee', crownGeo, matDarkMetal));
  crownMesh.position.set(0, L.crownCenterY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_portal_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = coreHex;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('>> SHRINK <<', w * 0.5, h * 0.66, w - 32);
  }, { width: 256, height: 96, roughness: 0.22, metalness: 0.10, transparent: false, emissive: coreHex, emissiveIntensity: 0.32 });

  mountSurfaceDecal('portal_sign_front', crownMesh, matSignDecal, [L.crownW * 0.84, L.crownH * 0.72], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('portal_sign_back', crownMesh, matSignDecal, [L.crownW * 0.84, L.crownH * 0.72], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 6. Optional Structure: External Shrink-Field Emitter Coils & Crown Calibrator Fin
  if (hasEmitterCoils) {
    const coilProfile = [
      [0, 0], [L.rCoil * 0.88, 0], [L.rCoil, 0.04 * S], [L.rCoil * 0.78, 0.09 * S],
      [L.rCoil * 0.96, 0.14 * S], [L.rCoil * 0.65, 0.20 * S], [L.rCoil * 0.42, 0.25 * S], [0, 0.26 * S]
    ];
    const coilGeo = bakeConvexEdgeHighlight(makeLatheProfile(coilProfile, lodSeg(12, 8)));
    const coilTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const coilAngles = [0.68, Math.PI - 0.68, -0.58, Math.PI + 0.58];

    for (let ei = 0; ei < coilAngles.length; ei++) {
      const ang = coilAngles[ei];
      const baseX = Math.cos(ang) * (L.rStatorOut - 0.02 * S);
      const baseY = L.portalCenterY + Math.sin(ang) * (L.rStatorOut - 0.02 * S);
      const tipX = Math.cos(ang) * (L.rStatorOut + 0.26 * S);
      const tipY = L.portalCenterY + Math.sin(ang) * (L.rStatorOut + 0.26 * S);

      const coilMesh = makeMesh(`portal_emitter_coil_${ei + 1}`, coilGeo, matBrass);
      coilMesh.position.set(baseX, baseY, 0);
      coilMesh.rotation.z = ang - Math.PI * 0.5;
      animGroup.add(coilMesh);

      const coilTip = makeMesh(`portal_emitter_tip_${ei + 1}`, coilTipGeo, matCore, false);
      coilTip.position.set(tipX, tipY, 0);
      animGroup.add(coilTip);
    }
    coilGeo.dispose();
    coilTipGeo.dispose();

    const finPts = [
      [-0.14 * S, 0], [0.14 * S, 0], [0.06 * S, 0.20 * S], [-0.06 * S, 0.20 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.065 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    const finMesh = markNamedPart(makeMesh('portal_calibrator_fin', finGeo, matTrim));
    finMesh.position.set(0, L.crownTopY - 0.02 * S, 0);
    animGroup.add(finMesh);
    finGeo.dispose();

    const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
    const beaconMesh = makeMesh('portal_crown_beacon', beaconGeo, matCore, false);
    beaconMesh.position.set(0, L.crownTopY + 0.19 * S, 0);
    animGroup.add(beaconMesh);
    beaconGeo.dispose();
  }

  // 7. Articulated Rotary Compression Rings (Zeroed Rest Pose + idleMotion)
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.portalCenterY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'z' }
  }));

  const spinOuterPts = [];
  const spinInnerPts = [];
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    spinOuterPts.push([Math.cos(a) * L.rSpinOut, Math.sin(a) * L.rSpinOut]);
  }
  for (let i = ringSegs - 1; i >= 0; i--) {
    const a = (i / ringSegs) * Math.PI * 2;
    spinInnerPts.push([Math.cos(a) * L.rSpinIn, Math.sin(a) * L.rSpinIn]);
  }
  const spinRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinOuterPts, 0.12 * S, 0.012 * S, {
    axis: 'z', holes: [spinInnerPts], bevelSegments: 1
  }));
  const spinRingMesh = markNamedPart(makeMesh('portal_outer_gimbal', spinRingGeo, matDarkMetal));
  ringOuterPivot.add(spinRingMesh);
  spinRingGeo.dispose();

  // Inward-pointing 3D Shrink Chevrons
  const chevPts = [
    [-0.085 * S, 0.03 * S], [0.085 * S, 0.03 * S], [0.055 * S, -0.055 * S], [0, -0.145 * S], [-0.055 * S, -0.055 * S]
  ];
  const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevPts, 0.072 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
  const chevGlowGeo = makeRoundedBox(0.036 * S, 0.075 * S, 0.082 * S, 0.006 * S, 1, 2.4);
  for (let k = 0; k < L.chevronCount; k++) {
    const ang = (k / L.chevronCount) * Math.PI * 2 + Math.PI / L.chevronCount;
    const cx = Math.cos(ang) * (L.rSpinIn + 0.012 * S);
    const cy = Math.sin(ang) * (L.rSpinIn + 0.012 * S);

    const chev = makeMesh(`portal_shrink_chevron_${k + 1}`, chevGeo, matBrass);
    chev.position.set(cx, cy, 0);
    chev.rotation.z = ang - Math.PI * 0.5;
    ringOuterPivot.add(chev);

    const gx = Math.cos(ang) * (L.rSpinIn - 0.055 * S);
    const gy = Math.sin(ang) * (L.rSpinIn - 0.055 * S);
    const cGlow = makeMesh(`portal_chevron_tip_${k + 1}`, chevGlowGeo, matCore, false);
    cGlow.position.set(gx, gy, 0);
    cGlow.rotation.z = ang - Math.PI * 0.5;
    ringOuterPivot.add(cGlow);
  }
  chevGeo.dispose();
  chevGlowGeo.dispose();

  // Counter-Rotating Inner Focus Ring
  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.portalCenterY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -28, spinAxis: 'z' }
  }));

  const innerRingPts = [];
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    innerRingPts.push([Math.cos(a) * L.rInnerRing, Math.sin(a) * L.rInnerRing, 0]);
  }
  const innerRingGeo = makeTaperedTube(innerRingPts, 0.022 * S, lodSeg(24, 16), 8, {
    closed: true, profile: 'd_trim', normalHint: [0, 0, 1]
  });
  const innerRingMesh = markNamedPart(makeMesh('portal_inner_focus_ring', innerRingGeo, matTrim));
  ringInnerPivot.add(innerRingMesh);
  innerRingGeo.dispose();

  const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  for (let pi = 0; pi < 4; pi++) {
    const a = (pi / 4) * Math.PI * 2;
    const prism = makeMesh(`portal_focus_prism_${pi + 1}`, prismGeo, matCore, false);
    prism.position.set(Math.cos(a) * L.rInnerRing, Math.sin(a) * L.rInnerRing, 0);
    ringInnerPivot.add(prism);
  }
  prismGeo.dispose();

  // 8. Standard Energy Core Pivot (MASK Vortex + Single Closed FrontSide Glass Lens)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.portalCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0.02, bobHz: 1.2 }
  }));

  const vortexGeo = new THREE.CircleGeometry(L.rVortex, lodSeg(24, 16));
  const vortexMesh = markNamedPart(makeMesh('portal_shrink_vortex', vortexGeo, matVortex, false));
  vortexMesh.userData.allowFloat = true;
  corePivot.add(vortexMesh);
  vortexGeo.dispose();

  const lensProfile = [
    [0, -0.028 * S], [L.rVortex * 0.45, -0.024 * S], [L.rVortex * 0.88, -0.012 * S],
    [L.rVortex, 0], [L.rVortex * 0.88, 0.012 * S], [L.rVortex * 0.45, 0.024 * S], [0, 0.028 * S]
  ];
  const lensGeo = makeLatheProfile(lensProfile, lodSeg(20, 12));
  const lensMesh = makeMesh('portal_energy_lens', lensGeo, matLens, false);
  lensMesh.rotation.x = Math.PI * 0.5;
  lensMesh.userData.allowFloat = true;
  corePivot.add(lensMesh);
  lensGeo.dispose();

  // 9. Sockets & Walk-Through Analytical Colliders (4-Piece Arch Envelope)
  addSocket('portal_center', animGroup, [0, L.portalCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addCollider({
    name: 'col_portal_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_portal_pylon_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.pylonX, L.plinthH + L.pylonH * 0.5, 0],
    halfExtents: [L.pylonW * 0.58, L.pylonH * 0.5, L.pylonD * 0.55],
    layer: 'prop'
  });
  addCollider({
    name: 'col_portal_pylon_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.pylonX, L.plinthH + L.pylonH * 0.5, 0],
    halfExtents: [L.pylonW * 0.58, L.pylonH * 0.5, L.pylonD * 0.55],
    layer: 'prop'
  });
  addCollider({
    name: 'col_portal_crown',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.crownCenterY, 0],
    halfExtents: [L.crownW * 0.55, L.crownH * 0.65, L.crownD * 0.55],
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