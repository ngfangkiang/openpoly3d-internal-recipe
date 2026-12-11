// Asset: club_laser_projector | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: DMX turntable plinth -> pan U-yoke -> tiltable aluminum laser head + dual auxiliary pods + recessed OLED & rear fan/DMX I/O
// Rig: static_diorama + autonomous pan_pivot / tilt_pivot / core_pivot (Zeroed Rest Pose, bottom-only)

export const meta = {
  id: 'club_laser_projector',
  name: 'Club Laser Projector',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminating_light', 'articulated_mechanism', 'customizable_colorway'],
  sceneTags: ['club', 'laser', 'projector', 'stage', 'lighting', 'neon', 'dj', 'nightlife'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Front optical laser aperture for volumetric beam cones and scan VFX',
    top_stack: 'Top truss-clamp carrying handle for rigging clamps or small accessories',
    port_a: 'Rear DMX512 power and signal conduit connection port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_obsidian',
      options: ['cyber_obsidian', 'synthwave_violet', 'titanium_club']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    headWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasDualLenses: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngleDeg: {
      type: 'number',
      group: 'state',
      default: -14,
      min: -45,
      max: 35,
      step: 5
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Obsidian Dual-Beam',
      values: { colorway: 'cyber_obsidian', accentColor: '', headWidth: 0.42, hasDualLenses: true, tiltAngleDeg: -14, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Titanium Single-Beam',
      values: { colorway: 'titanium_club', accentColor: '', headWidth: 0.34, hasDualLenses: false, tiltAngleDeg: 0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Synthwave Festival Array',
      values: { colorway: 'synthwave_violet', accentColor: '#FF3B6B', headWidth: 0.56, hasDualLenses: true, tiltAngleDeg: -25, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Midnight Cyan Overdrive',
      values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', headWidth: 0.44, hasDualLenses: true, tiltAngleDeg: -20, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Emerald Scanner',
      values: { colorway: 'synthwave_violet', accentColor: '#39FF14', headWidth: 0.48, hasDualLenses: false, tiltAngleDeg: 15, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_truss_spotlight',
    'club_dj_turntable',
    'neon_club_signboard',
    'stage_fog_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_obsidian', 'synthwave_violet', 'titanium_club'], 'cyber_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const headWidth = clamp(options.headWidth, 0.34, 0.56, 0.42);
  const hasDualLenses = options.hasDualLenses !== undefined ? Boolean(options.hasDualLenses) : true;
  const tiltAngleDeg = clamp(options.tiltAngleDeg, -45, 35, -14);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, headWidth, hasDualLenses, tiltAngleDeg, nightMode, scale: scaleVal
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
    cyber_obsidian:   { body: '#2B303A', trim: '#1F232B', metal: '#8F9AA8', brass: '#D4A24C', core: '#00E5FF', led: '#FF3B6B' },
    synthwave_violet: { body: '#3B2854', trim: '#231836', metal: '#A698C2', brass: '#E2B454', core: '#FF3B6B', led: '#00E5FF' },
    titanium_club:    { body: '#5D6673', trim: '#2E343D', metal: '#C2CCD6', brass: '#D9A74A', core: '#39FF14', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_obsidian;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const footH = 0.024 * S;
  const headW = headWidth * S;
  const headH = 0.23 * S;
  const headD = 0.27 * S;
  const yokeClearX = 0.024 * S;
  const yokeArmThick = 0.030 * S;
  const yokeInnerHalfW = headW * 0.5 + yokeClearX;
  const yokeOuterHalfW = yokeInnerHalfW + yokeArmThick;
  const baseW = Math.max(headW + 0.09 * S, 0.44 * S);
  const baseH = 0.115 * S;
  const baseD = 0.31 * S;
  const slewH = 0.032 * S;
  const rSlew = 0.098 * S;
  const panY = footH + baseH + slewH;
  const yokeBridgeH = 0.036 * S;
  const headSweepR = Math.hypot(headH * 0.5, headD * 0.5);
  const tiltRelY = yokeBridgeH + headSweepR + 0.028 * S;
  const rTrunnion = 0.042 * S;
  const rMainLens = 0.056 * S;
  const rAuxLens = 0.032 * S;
  const tiltRad = (tiltAngleDeg * Math.PI) / 180;

  const L = strictLayout({
    S, footH, headW, headH, headD, yokeClearX, yokeArmThick,
    yokeInnerHalfW, yokeOuterHalfW, baseW, baseH, baseD,
    slewH, rSlew, panY, yokeBridgeH, headSweepR, tiltRelY,
    rTrunnion, rMainLens, rAuxLens, tiltRad,
    hasDualLenses: hasDualLenses ? 1 : 0
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_projector_body', 'primary_surface', {
    color: pal.body, roughness: 0.52, metalness: 0.16, hdrMetalness: 0.38,
    microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_projector_rubber', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_projector_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_projector_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_projector_glass', 'glass_clear', {
    color: '#A8E6FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_laser_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.34,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: pal.led, roughness: 0.16, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.25 : 0.24,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_obsidian;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_projector_body) matByName.mat_projector_body.color.set(p.body);
    if (matByName.mat_projector_rubber) matByName.mat_projector_rubber.color.set(p.trim);
    if (matByName.mat_projector_metal) matByName.mat_projector_metal.color.set(p.metal);
    if (matByName.mat_projector_brass) matByName.mat_projector_brass.color.set(p.brass);
    if (matByName.mat_laser_core) {
      matByName.mat_laser_core.color.set(cHex);
      setDayEmissive(matByName.mat_laser_core, cHex, 0.34);
      setNightEmissive(matByName.mat_laser_core, cHex, 1.55);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(p.led);
      setDayEmissive(matByName.mat_status_led, p.led, 0.24);
      setNightEmissive(matByName.mat_status_led, p.led, 1.25);
    }
  });

  // ---- 1. DMX Control Base & Weighted Feet ----
  const baseGroup = makeGroup('projector_base_group');
  animGroup.add(baseGroup);

  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.040 * S, 0.008 * S], [0.034 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
      baseGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, {
    segments: 2, smoothness: smooth, taper: 0.94
  }));
  const plinthMesh = markNamedPart(makeMesh('projector_base_plinth', plinthGeo, matBody));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.014 * S, 0.022 * S, L.baseD + 0.014 * S, 0.008 * S, {
    segments: 1, smoothness: 2.6
  }));
  const baseBumper = makeMesh('base_lower_bumper', bumperGeo, matRubber);
  baseBumper.position.set(0, L.footH + 0.016 * S, 0);
  baseGroup.add(baseBumper);
  bumperGeo.dispose();

  // Front recessed DMX OLED screen & tactile menu buttons
  const screenBezelW = 0.16 * S;
  const screenBezelH = 0.064 * S;
  const screenBezelGeo = makeRecessedPanel(screenBezelW, screenBezelH, 0.020 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('base_dmx_bezel', screenBezelGeo, matRubber));
  screenBezel.position.set(-L.baseW * 0.14, L.footH + L.baseH * 0.54, L.baseD * 0.5 + 0.004 * S);
  baseGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const matDmxDisplay = makeCanvasDecal('mat_dmx_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#09111A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('DMX CH 001', 18, 46, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('RGB 12W · AUTO', 18, 84, w - 36);
    ctx2d.fillStyle = '#39FF14';
    ctx2d.fillRect(18, 98, Math.round((w - 36) * 0.72), 10);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.18, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('base_dmx_screen', screenBezel, matDmxDisplay, [screenBezelW * 0.80, screenBezelH * 0.68], {
    face: '+z', insideRecess: true, recessDepth: 0.009 * S, surfaceOffset: 0.003 * S, parent: baseGroup
  });

  const btnGeo = makeRoundedBox(0.022 * S, 0.020 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const btn = makeMesh(`base_dmx_btn_${i + 1}`, btnGeo, i === 0 ? matLed : matMetal);
    btn.position.set(L.baseW * 0.10 + i * 0.032 * S, L.footH + L.baseH * 0.54, L.baseD * 0.5 + 0.005 * S);
    baseGroup.add(btn);
  }
  btnGeo.dispose();

  // Rear DMX XLR in/out ports + IEC power inlet (Back-3/4 detail)
  const xlrGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.013 * S, 0.016 * S], [0, 0.016 * S]
  ], 10);
  for (const [idx, px] of [[1, -0.095 * S], [2, -0.042 * S]]) {
    const port = makeMesh(`base_dmx_xlr_${idx}`, xlrGeo, matMetal);
    port.rotation.x = -Math.PI * 0.5;
    port.position.set(px, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.002 * S);
    baseGroup.add(port);
  }
  xlrGeo.dispose();

  const iecGeo = makeRecessedPanel(0.056 * S, 0.042 * S, 0.018 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const iecPort = makeMesh('base_iec_power', iecGeo, matRubber);
  iecPort.position.set(0.075 * S, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.004 * S);
  baseGroup.add(iecPort);
  iecGeo.dispose();

  // Slewing turntable collar on top of base
  const slewGeo = makeLatheProfile([
    [0, 0], [L.rSlew * 1.12, 0], [L.rSlew * 1.06, L.slewH * 0.45],
    [L.rSlew * 0.94, L.slewH * 0.55], [L.rSlew * 0.96, L.slewH], [0, L.slewH]
  ], 20);
  const slewCollar = markNamedPart(makeMesh('base_slew_collar', slewGeo, matMetal));
  slewCollar.position.set(0, L.footH + L.baseH - 0.006 * S, 0);
  baseGroup.add(slewCollar);
  slewGeo.dispose();

  // ---- 2. Pan Pivot & Sculpted U-Yoke Assembly ----
  const panPivot = markNamedPart(mountPivotAtLocal('pan_pivot', animGroup, [0, L.panY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const panOffset = makeOffsetGroup(panPivot, 'pan_offset', { rot: [0, 0, 0] });

  const yokeBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeOuterHalfW * 2, L.yokeBridgeH, 0.095 * S, 0.012 * S, {
    segments: 2, smoothness: 2.5
  }));
  const yokeBridge = markNamedPart(makeMesh('yoke_bridge', yokeBridgeGeo, matBody));
  yokeBridge.position.set(0, L.yokeBridgeH * 0.5 - 0.008 * S, 0);
  panOffset.add(yokeBridge);
  yokeBridgeGeo.dispose();

  const armH = L.tiltRelY + L.rTrunnion * 0.85;
  const yokeArmProfile = [
    [-0.048 * S, 0],
    [0.048 * S, 0],
    [0.036 * S, armH],
    [-0.036 * S, armH]
  ];
  const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeArmProfile, L.yokeArmThick, 0.006 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rTrunnion * 0.85, 0], [L.rTrunnion * 0.85, 0.014 * S],
    [L.rTrunnion * 0.62, 0.018 * S], [L.rTrunnion * 0.68, 0.040 * S],
    [L.rTrunnion * 0.52, 0.048 * S], [0, 0.048 * S]
  ], 14);
  const axleBridgeGeo = makeLatheProfile([
    [0, 0], [L.rTrunnion * 0.52, 0], [L.rTrunnion * 0.52, L.yokeClearX + 0.028 * S], [0, L.yokeClearX + 0.028 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = markNamedPart(makeMesh(`yoke_arm_${tag}`, yokeArmGeo, matBody));
    arm.position.set(sx * (L.yokeInnerHalfW + L.yokeArmThick * 0.5), 0.004 * S, 0);
    panOffset.add(arm);

    const knob = makeMesh(`yoke_lock_knob_${tag}`, knobGeo, matMetal);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (L.yokeOuterHalfW - 0.004 * S), L.tiltRelY, 0);
    panOffset.add(knob);

    const axle = makeMesh(`yoke_trunnion_axle_${tag}`, axleBridgeGeo, matMetal);
    axle.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    axle.position.set(sx * (L.yokeInnerHalfW + 0.010 * S), L.tiltRelY, 0);
    panOffset.add(axle);
  }
  yokeArmGeo.dispose();
  knobGeo.dispose();
  axleBridgeGeo.dispose();

  // ---- 3. Tilt Pivot & Laser Projector Head Chassis ----
  const tiltPivot = markNamedPart(mountPivotAtLocal('tilt_pivot', panOffset, [0, L.tiltRelY, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 65] }
  }));
  const tiltOffset = makeOffsetGroup(tiltPivot, 'tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.022 * S, {
    segments: 2, smoothness: smooth, taper: 0.96
  }));
  const headMesh = markNamedPart(makeMesh('projector_head_chassis', headGeo, matBody));
  tiltOffset.add(headMesh);
  headGeo.dispose();

  // Corner bumper trim collars (front & rear)
  const frontFrameGeo = makeRecessedPanel(L.headW - 0.032 * S, L.headH - 0.032 * S, 0.028 * S, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  const frontFrame = markNamedPart(makeMesh('head_front_aperture_bay', frontFrameGeo, matRubber));
  frontFrame.position.set(0, 0, L.headD * 0.5 + 0.004 * S);
  tiltOffset.add(frontFrame);
  frontFrameGeo.dispose();

  // Hero central laser scanner barrel + dichroic glass + core_pivot
  const mainBarrelGeo = makeLatheProfile([
    [0, 0], [L.rMainLens * 1.18, 0], [L.rMainLens * 1.15, 0.018 * S],
    [L.rMainLens * 1.02, 0.022 * S], [L.rMainLens * 0.98, 0.044 * S],
    [L.rMainLens * 0.84, 0.048 * S], [0, 0.048 * S]
  ], 20);
  const mainBarrel = markNamedPart(makeMesh('laser_main_barrel', mainBarrelGeo, matMetal));
  mainBarrel.rotation.x = Math.PI * 0.5;
  mainBarrel.position.set(0, 0, L.headD * 0.5 - 0.004 * S);
  tiltOffset.add(mainBarrel);
  mainBarrelGeo.dispose();

  const mainGlassGeo = makeLatheProfile([
    [0, 0], [L.rMainLens * 0.80, 0], [L.rMainLens * 0.78, 0.008 * S], [0, 0.014 * S]
  ], 18);
  const mainGlass = makeMesh('laser_main_lens_glass', mainGlassGeo, matGlass, false);
  mainGlass.rotation.x = Math.PI * 0.5;
  mainGlass.position.set(0, 0, L.headD * 0.5 + 0.036 * S);
  tiltOffset.add(mainGlass);
  mainGlassGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', tiltOffset, [0, 0, L.headD * 0.5 + 0.024 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 45, spinAxis: 'z' }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rMainLens * 0.48, 0)));
  const coreMesh = markNamedPart(makeMesh('laser_diode_core', coreGeo, matCore, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const emitterRingGeo = new THREE.TorusGeometry(L.rMainLens * 0.88, 0.005 * S, 8, 20);
  const emitterRing = makeMesh('laser_emitter_halo_ring', emitterRingGeo, matCore, false);
  emitterRing.position.set(0, 0, L.headD * 0.5 + 0.042 * S);
  tiltOffset.add(emitterRing);
  emitterRingGeo.dispose();

  // Structural knob: Dual flanking auxiliary RGB diode pods + protective glare brow
  if (hasDualLenses) {
    const auxBarrelGeo = makeLatheProfile([
      [0, 0], [L.rAuxLens * 1.15, 0], [L.rAuxLens * 1.08, 0.016 * S],
      [L.rAuxLens * 0.94, 0.034 * S], [L.rAuxLens * 0.78, 0.038 * S], [0, 0.038 * S]
    ], 16);
    const auxGlassGeo = makeLatheProfile([
      [0, 0], [L.rAuxLens * 0.74, 0], [L.rAuxLens * 0.72, 0.006 * S], [0, 0.010 * S]
    ], 14);
    const auxCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rAuxLens * 0.44, 0)));
    const auxOffsetX = L.headW * 0.29;

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const auxBarrel = markNamedPart(makeMesh(`laser_aux_barrel_${tag}`, auxBarrelGeo, matMetal));
      auxBarrel.rotation.x = Math.PI * 0.5;
      auxBarrel.position.set(sx * auxOffsetX, 0, L.headD * 0.5 - 0.004 * S);
      tiltOffset.add(auxBarrel);

      const auxCore = makeMesh(`laser_aux_core_${tag}`, auxCoreGeo, sx > 0 ? matCore : matLed, false);
      auxCore.position.set(sx * auxOffsetX, 0, L.headD * 0.5 + 0.020 * S);
      tiltOffset.add(auxCore);

      const auxGlass = makeMesh(`laser_aux_glass_${tag}`, auxGlassGeo, matGlass, false);
      auxGlass.rotation.x = Math.PI * 0.5;
      auxGlass.position.set(sx * auxOffsetX, 0, L.headD * 0.5 + 0.028 * S);
      tiltOffset.add(auxGlass);
    }
    auxBarrelGeo.dispose();
    auxGlassGeo.dispose();
    auxCoreGeo.dispose();

    const hoodProfile = [
      [-L.headW * 0.44, 0],
      [L.headW * 0.44, 0],
      [L.headW * 0.38, 0.024 * S],
      [-L.headW * 0.38, 0.024 * S]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodProfile, 0.056 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const topHood = markNamedPart(makeMesh('head_glare_hood_top', hoodGeo, matRubber));
    topHood.position.set(0, L.headH * 0.5 - 0.016 * S, L.headD * 0.5 + 0.024 * S);
    tiltOffset.add(topHood);
    hoodGeo.dispose();
  }

  // Top-down polish: extruded aluminum heatsink cooling fins + offset truss-clamp handle + asymmetric status beacon
  const finCount = 5;
  const finSpanX = L.headW * 0.62;
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, L.headD * 0.66, 0.003 * S, 1, 2.4));
  for (let i = 0; i < finCount; i++) {
    const fx = -finSpanX * 0.5 + (finSpanX / (finCount - 1)) * i;
    const fin = makeMesh(`head_heatsink_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(fx, L.headH * 0.5 + 0.006 * S, -0.010 * S);
    tiltOffset.add(fin);
  }
  finGeo.dispose();

  const handleBarY = L.headH * 0.5 + 0.062 * S;
  const handleSpanX = L.headW * 0.32;
  const handleBar = markNamedPart(makeStrutBetween(
    'head_top_handle_bar',
    [-handleSpanX, handleBarY, -0.018 * S],
    [handleSpanX, handleBarY, -0.018 * S],
    0.012 * S, matMetal, { embed: 0.008 * S, parent: tiltOffset }
  ));
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `head_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * handleSpanX, L.headH * 0.5 - 0.010 * S, -0.018 * S],
      [sx * handleSpanX, handleBarY, -0.018 * S],
      0.011 * S, matRubber, { embed: 0.010 * S, parent: tiltOffset }
    );
  }
  void handleBar;

  // Asymmetric top-right brass safety interlock beacon
  const beaconCollarGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.016 * S, 0.016 * S], [0.012 * S, 0.020 * S], [0, 0.020 * S]
  ], 12);
  const beaconCollar = makeMesh('head_interlock_collar', beaconCollarGeo, matBrass);
  beaconCollar.position.set(-L.headW * 0.38, L.headH * 0.5 - 0.004 * S, L.headD * 0.24);
  tiltOffset.add(beaconCollar);
  beaconCollarGeo.dispose();

  const beaconDome = makeMesh('head_interlock_led', new THREE.SphereGeometry(0.011 * S, 10, 8), matLed, false);
  beaconDome.position.set(-L.headW * 0.38, L.headH * 0.5 + 0.016 * S, L.headD * 0.24);
  tiltOffset.add(beaconDome);

  // Back-3/4 polish: recessed cooling fan grille + laser caution warning decal + safety eye-bolt
  const fanBezelGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.014 * S], [0.056 * S, 0.016 * S],
    [0.054 * S, 0.006 * S], [0, 0.006 * S]
  ], 18);
  const fanBezel = markNamedPart(makeMesh('head_rear_fan_bezel', fanBezelGeo, matRubber));
  fanBezel.rotation.x = -Math.PI * 0.5;
  fanBezel.position.set(-L.headW * 0.20, 0, -L.headD * 0.5 - 0.002 * S);
  tiltOffset.add(fanBezel);
  fanBezelGeo.dispose();

  const fanHubGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.016 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const fanHub = makeMesh('head_rear_fan_hub', fanHubGeo, matMetal);
  fanHub.rotation.x = -Math.PI * 0.5;
  fanHub.position.set(-L.headW * 0.20, 0, -L.headD * 0.5 - 0.004 * S);
  tiltOffset.add(fanHub);
  fanHubGeo.dispose();

  const safetyRing = makeMesh('head_rear_safety_eye', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14), matBrass);
  safetyRing.position.set(L.headW * 0.26, L.headH * 0.24, -L.headD * 0.5 - 0.012 * S);
  tiltOffset.add(safetyRing);

  const matCautionDecal = makeCanvasDecal('mat_laser_caution_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5C400';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#14171C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#14171C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CAUTION', 18, 40, w - 36);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CLASS 4 LASER', 18, 72, w - 36);
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('AVOID EYE EXPOSURE', 18, 102, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('head_rear_caution_plate', headMesh, matCautionDecal, [L.headW * 0.40, L.headH * 0.36], {
    face: '-z', offsetUV: [L.headW * 0.20, -L.headH * 0.16], surfaceOffset: 0.0045 * S, parent: tiltOffset
  });

  // ---- 4. Standard Sockets & Analytical Colliders ----
  addSocket('vfx_emitter', corePivot, [0, 0, 0.022 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', tiltOffset, [0, handleBarY + 0.012 * S, -0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('port_a', animGroup, [0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.012 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(baseGroup, {
    name: 'col_projector_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tiltOffset, {
    name: 'col_projector_head',
    type: 'box',
    parentNode: tiltOffset,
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