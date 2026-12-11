// Asset: plasma_glass_ball | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted Tesla plasma glass globe lamp with stepped vinyl plinth, recessed HV console,
// ceramic insulator column, rotary energy core with 3D lightning filaments, and clear glass dome.

export const meta = {
  id: 'plasma_glass_ball',
  name: 'Plasma Glass Ball',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'light_source', 'interactive_switch', 'customizable_colorway'],
  sceneTags: ['lamp', 'plasma', 'glass', 'tesla', 'sci_fi', 'desk', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the high-voltage electrode inside the glass dome for extra plasma VFX',
    top_stack: 'Apex of the glass dome for ambient aura or status VFX attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'violet_tesla',
      options: ['violet_tesla', 'cyber_cyan', 'amber_coil']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.20,
      min: 0.15,
      max: 0.26,
      step: 0.01
    },
    filamentCount: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 4,
      max: 12,
      step: 1
    },
    hasCoilRing: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Violet Tesla Globe',
      values: { colorway: 'violet_tesla', accentColor: '', globeRadius: 0.20, filamentCount: 8, hasCoilRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Orb',
      values: { colorway: 'cyber_cyan', accentColor: '', globeRadius: 0.15, filamentCount: 5, hasCoilRing: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Brass Coil Globe',
      values: { colorway: 'amber_coil', accentColor: '', globeRadius: 0.25, filamentCount: 12, hasCoilRing: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Midnight Plasma Surge',
      values: { colorway: 'violet_tesla', accentColor: '#FF3B6B', globeRadius: 0.21, filamentCount: 10, hasCoilRing: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sleek Cyan Lab Sphere',
      values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', globeRadius: 0.22, filamentCount: 6, hasCoilRing: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'vintage_desk_lamp',
    'tesla_coil_tower',
    'lava_glass_lamp',
    'retro_oscilloscope_unit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeLightningBoltGeo, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['violet_tesla', 'cyber_cyan', 'amber_coil'], 'violet_tesla');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.15, 0.26, 0.20);
  const filamentCount = clampInt(options.filamentCount, 4, 12, 8);
  const hasCoilRing = options.hasCoilRing !== undefined ? Boolean(options.hasCoilRing) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, globeRadius, filamentCount, hasCoilRing, nightMode, scale: scaleVal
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
    violet_tesla: {
      base: '#2D323D',
      trim: '#B8C4D0',
      coil: '#D4A24C',
      ceramic: '#DCE3EC',
      plasma: '#B84DFF',
      tip: '#FF3B6B',
      glass: '#C9B8FF',
      switchCap: '#E04452'
    },
    cyber_cyan: {
      base: '#262E38',
      trim: '#9BA8B8',
      coil: '#7BA8C7',
      ceramic: '#CFD9E4',
      plasma: '#00E5FF',
      tip: '#52F2FF',
      glass: '#9BE7FF',
      switchCap: '#00C8E0'
    },
    amber_coil: {
      base: '#3A2E28',
      trim: '#D4A24C',
      coil: '#C87844',
      ceramic: '#E8DEC8',
      plasma: '#FF9E2C',
      tip: '#FF5E3A',
      glass: '#FFE0B2',
      switchCap: '#E86A2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.violet_tesla;
  const plasmaHex = resolveHex(accentColor, pal.plasma);
  const tipHex = resolveHex(accentColor, pal.tip);

  const S = scaleVal;
  const rGlobe = globeRadius * S;
  const footH = 0.014 * S;
  const baseH = 0.165 * S;
  const rBaseBot = Math.max(0.155 * S, rGlobe * 0.86);
  const rBaseMid = rBaseBot * 0.76;
  const rBaseTop = rGlobe * 0.56;
  const bezelTopY = footH + baseH;
  const globeCenterY = bezelTopY + rGlobe * 0.82;
  const rElectrode = rGlobe * 0.175;
  const rCoil = rGlobe * 1.13;
  const coilY = globeCenterY - rGlobe * 0.24;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rGlobe, footH, baseH, rBaseBot, rBaseMid, rBaseTop,
    bezelTopY, globeCenterY, rElectrode, rCoil, coilY,
    filamentCount, hasCoilRing: hasCoilRing ? 1 : 0
  });

  const matRubber = makeMat('mat_plasma_rubber', 'secondary_trim', {
    color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBase = makeMat('mat_plasma_base', 'primary_surface', {
    color: pal.base, roughness: 0.44, metalness: 0.08,
    hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.28, weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_plasma_metal', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCoil = makeMat('mat_plasma_coil', 'metal_hardware', {
    color: pal.coil, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCeramic = makeMat('mat_plasma_ceramic', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.56, metalness: 0.04
  });
  const matSwitchCap = makeMat('mat_plasma_switch_cap', 'cloth_accent', {
    color: pal.switchCap, roughness: 0.36, metalness: 0.06
  });
  const matCore = makeMat('mat_plasma_core', 'emissive_core', {
    color: '#F5EEFF', roughness: 0.14, metalness: 0.10,
    emissive: plasmaHex, emissiveIntensity: nightMode ? 1.85 : 0.72,
    dayEmissive: plasmaHex, dayEmissiveIntensity: 0.72,
    nightEmissive: plasmaHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFilament = makeMat('mat_plasma_filament', 'emissive_core', {
    color: plasmaHex, roughness: 0.16, metalness: 0.06,
    emissive: plasmaHex, emissiveIntensity: nightMode ? 2.10 : 0.88,
    dayEmissive: plasmaHex, dayEmissiveIntensity: 0.88,
    nightEmissive: plasmaHex, nightEmissiveIntensity: 2.10,
    nightUseAccent: true
  });
  const matTip = makeMat('mat_plasma_tip', 'emissive_core', {
    color: tipHex, roughness: 0.14, metalness: 0.08,
    emissive: tipHex, emissiveIntensity: nightMode ? 2.25 : 0.95,
    dayEmissive: tipHex, dayEmissiveIntensity: 0.95,
    nightEmissive: tipHex, nightEmissiveIntensity: 2.25,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_plasma_led', 'emissive_core', {
    color: tipHex, roughness: 0.14, metalness: 0.12,
    emissive: tipHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: tipHex, dayEmissiveIntensity: 0.45,
    nightEmissive: tipHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_plasma_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'outer', renderOrder: 12,
    clearcoat: 1.0, clearcoatRoughness: 0.06
  });

  registerMaterialEffect(matCore, { pulseHz: 1.8, pulseAmpRange: [0.88, 1.24] });
  registerMaterialEffect(matFilament, { pulseHz: 3.4, pulseAmpRange: [0.82, 1.38] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.violet_tesla;
    const pHex = rHex(applied.accentColor, p.plasma);
    const tHex = rHex(applied.accentColor, p.tip);
    if (matByName.mat_plasma_base) matByName.mat_plasma_base.color.set(p.base);
    if (matByName.mat_plasma_metal) matByName.mat_plasma_metal.color.set(p.trim);
    if (matByName.mat_plasma_coil) matByName.mat_plasma_coil.color.set(p.coil);
    if (matByName.mat_plasma_ceramic) matByName.mat_plasma_ceramic.color.set(p.ceramic);
    if (matByName.mat_plasma_switch_cap) matByName.mat_plasma_switch_cap.color.set(p.switchCap);
    if (matByName.mat_plasma_glass) matByName.mat_plasma_glass.color.set(p.glass);
    if (matByName.mat_plasma_core) {
      setDayEmissive(matByName.mat_plasma_core, pHex, 0.72);
      setNightEmissive(matByName.mat_plasma_core, pHex, 1.85);
    }
    if (matByName.mat_plasma_filament) {
      matByName.mat_plasma_filament.color.set(pHex);
      setDayEmissive(matByName.mat_plasma_filament, pHex, 0.88);
      setNightEmissive(matByName.mat_plasma_filament, pHex, 2.10);
    }
    if (matByName.mat_plasma_tip) {
      matByName.mat_plasma_tip.color.set(tHex);
      setDayEmissive(matByName.mat_plasma_tip, tHex, 0.95);
      setNightEmissive(matByName.mat_plasma_tip, tHex, 2.25);
    }
    if (matByName.mat_plasma_led) {
      matByName.mat_plasma_led.color.set(tHex);
      setDayEmissive(matByName.mat_plasma_led, tHex, 0.45);
      setNightEmissive(matByName.mat_plasma_led, tHex, 1.65);
    }
  });

  // 1. Stepped Plinth Base & Rubber Feet
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, L.footH * 0.65], [0.020 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], lodSeg(12, 8));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const foot = makeMesh(`base_rubber_foot_${i + 1}`, footPadGeo, matRubber);
    foot.position.set(Math.cos(ang) * (L.rBaseBot * 0.74), 0, Math.sin(ang) * (L.rBaseBot * 0.74));
    animGroup.add(foot);
  }
  footPadGeo.dispose();

  const rubberRimGeo = makeLatheProfile([
    [0, 0], [L.rBaseBot * 0.98, 0], [L.rBaseBot * 1.01, 0.012 * S], [L.rBaseBot * 0.99, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(26, 16));
  const rubberRim = makeMesh('base_rubber_pad', rubberRimGeo, matRubber);
  rubberRim.position.set(0, L.footH * 0.65, 0);
  animGroup.add(rubberRim);
  rubberRimGeo.dispose();

  const baseProfile = [
    [0, 0],
    [L.rBaseBot * 0.97, 0],
    [L.rBaseBot, 0.014 * S],
    [L.rBaseBot * 0.98, 0.036 * S],
    [L.rBaseMid * 1.07, 0.068 * S],
    [L.rBaseMid * 0.98, 0.076 * S],
    [L.rBaseMid * 0.96, 0.094 * S],
    [L.rBaseTop * 1.12, 0.132 * S],
    [L.rBaseTop * 1.04, 0.152 * S],
    [L.rBaseTop * 0.92, L.baseH],
    [0, L.baseH]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, lodSeg(28, 18), null, 38));
  const baseMesh = markNamedPart(makeMesh('plasma_plinth_base', baseGeo, matBase));
  baseMesh.position.set(0, L.footH, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const waistRingGeo = new THREE.TorusGeometry(L.rBaseMid * 1.005, 0.0085 * S, lodSeg(10, 6), lodSeg(28, 16));
  const waistRing = makeMesh('base_waist_trim_ring', waistRingGeo, matMetal);
  waistRing.rotation.x = Math.PI * 0.5;
  waistRing.position.set(0, L.footH + 0.085 * S, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBaseTop * 1.06, 0],
    [L.rBaseTop * 1.10, 0.012 * S],
    [L.rBaseTop * 1.06, 0.028 * S],
    [L.rBaseTop * 0.94, 0.036 * S],
    [L.rBaseTop * 0.84, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(28, 18), null, 36));
  const bezelMesh = markNamedPart(makeMesh('globe_seat_bezel', bezelGeo, matMetal));
  bezelMesh.position.set(0, L.bezelTopY - 0.012 * S, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`bezel_rivet_${i + 1}`, rivetGeo, matCoil);
    rivet.position.set(Math.cos(ang) * (L.rBaseTop * 1.04), L.bezelTopY + 0.012 * S, Math.sin(ang) * (L.rBaseTop * 1.04));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 2. Front Control Console (+Z): Recessed Faceplate, Decal, Toggle Switch & Rotary Dial
  const consoleW = 0.128 * S;
  const consoleH = 0.072 * S;
  const consoleD = 0.056 * S;
  const consoleY = L.footH + 0.052 * S;
  const consoleZ = L.rBaseMid * 0.96;

  const consoleHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(consoleW, consoleH, consoleD, 0.012 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const consoleHousing = markNamedPart(makeMesh('front_control_housing', consoleHousingGeo, matBase));
  consoleHousing.position.set(0, consoleY, consoleZ - 0.012 * S);
  consoleHousing.rotation.x = -0.18;
  animGroup.add(consoleHousing);
  consoleHousingGeo.dispose();

  const consoleRecessGeo = makeRecessedPanel(consoleW * 0.86, consoleH * 0.78, 0.016 * S, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '+z' });
  const consoleRecess = makeMesh('front_control_recess', consoleRecessGeo, matMetal);
  consoleRecess.position.set(0, consoleY + 0.002 * S, consoleZ + consoleD * 0.5 - 0.015 * S);
  consoleRecess.rotation.x = -0.18;
  animGroup.add(consoleRecess);
  consoleRecessGeo.dispose();

  const matPanelDecal = makeCanvasDecal('mat_plasma_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#191E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6A7B92';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TESLA HV-24kV', w * 0.5, 36, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    for (let b = 0; b < 6; b++) {
      ctx2d.fillRect(46 + b * 28, 52, 18, 12);
    }
    ctx2d.fillStyle = '#8FA4BC';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('PWR    ARC GAIN', w * 0.5, 96, w - 24);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.15, transparent: false });

  mountSurfaceDecal('front_console_label', consoleRecess, matPanelDecal, [consoleW * 0.74, consoleH * 0.62], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.009 * S,
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const switchPivot = markNamedPart(mountPivotAtLocal('switch_pivot', animGroup, [
    -0.032 * S, consoleY - 0.006 * S, consoleZ + consoleD * 0.5 - 0.004 * S
  ], {
    role: 'toggle_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 30] },
    defaultOpenRatio: nightMode ? 1 : 0
  }));
  const switchOffset = makeOffsetGroup(switchPivot, 'switch_lever_offset', { rot: [nightMode ? -0.35 : 0.35, 0, 0] });
  const switchCollarGeo = new THREE.CylinderGeometry(0.009 * S, 0.011 * S, 0.010 * S, 8);
  const switchCollar = makeMesh('switch_mount_nut', switchCollarGeo, matCoil);
  switchCollar.rotation.x = Math.PI * 0.5;
  switchPivot.add(switchCollar);
  switchCollarGeo.dispose();

  const leverStemGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0042 * S, 0.022 * S, 8);
  const leverStem = makeMesh('switch_lever_stem', leverStemGeo, matMetal);
  leverStem.rotation.x = Math.PI * 0.5;
  leverStem.position.set(0, 0, 0.010 * S);
  switchOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverTipGeo = new THREE.SphereGeometry(0.0072 * S, 10, 8);
  const leverTip = makeMesh('switch_lever_tip', leverTipGeo, matSwitchCap);
  leverTip.position.set(0, 0, 0.021 * S);
  switchOffset.add(leverTip);
  leverTipGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [
    0.030 * S, consoleY - 0.006 * S, consoleZ + consoleD * 0.5 - 0.004 * S
  ], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-140, 140] }
  }));
  const dialKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.015 * S, 0.008 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(14, 10)));
  const dialKnob = makeMesh('intensity_dial_knob', dialKnobGeo, matCoil);
  dialKnob.rotation.x = Math.PI * 0.5;
  dialPivot.add(dialKnob);
  dialKnobGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const ledMesh = makeMesh('power_status_led', ledGeo, matLed, false);
  ledMesh.position.set(0, consoleY + 0.016 * S, consoleZ + consoleD * 0.5 - 0.008 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 3. Back-3/4 Polish (-Z): Recessed Cooling Vent Louvers & Strain-Relief Power Cord
  const ventW = 0.096 * S;
  const ventH = 0.048 * S;
  const ventY = L.footH + 0.056 * S;
  const ventZ = -(L.rBaseMid * 0.96);

  const ventFrameGeo = makeRecessedPanel(ventW, ventH, 0.028 * S, 0.008 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const ventFrame = markNamedPart(makeMesh('rear_cooling_vent', ventFrameGeo, matMetal));
  ventFrame.position.set(0, ventY, ventZ);
  ventFrame.rotation.x = 0.16;
  animGroup.add(ventFrame);
  ventFrameGeo.dispose();

  const louverGeo = makeRoundedBox(ventW * 0.78, 0.0055 * S, 0.008 * S, 0.0018 * S, 1, 2.5);
  for (let lv = -1; lv <= 1; lv++) {
    const louver = makeMesh(`rear_vent_louver_${lv + 2}`, louverGeo, matRubber);
    louver.position.set(0, ventY + lv * 0.010 * S, ventZ - 0.010 * S);
    louver.rotation.x = 0.35;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.014 * S, 0.014 * S], [0.009 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const grommet = makeMesh('rear_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0, L.footH + 0.020 * S, -(L.rBaseBot * 0.94));
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.footH + 0.020 * S, -(L.rBaseBot * 0.92)],
    [0, L.footH + 0.016 * S, -(L.rBaseBot * 1.12)],
    [0.028 * S, L.footH + 0.009 * S, -(L.rBaseBot * 1.24)],
    [0.064 * S, L.footH + 0.008 * S, -(L.rBaseBot * 1.18)]
  ], 0.0058 * S, lodSeg(14, 8), lodSeg(8, 6), { capEnds: true });
  const cordMesh = makeMesh('rear_power_cord_stub', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 4. Optional External Tesla Induction Ring & Insulated Standoff Struts (Structure Knob)
  if (hasCoilRing) {
    const coilRingGeo = new THREE.TorusGeometry(L.rCoil, 0.0105 * S, lodSeg(12, 8), lodSeg(32, 20));
    const coilRing = markNamedPart(makeMesh('tesla_induction_ring', coilRingGeo, matCoil));
    coilRing.rotation.x = Math.PI * 0.5;
    coilRing.position.set(0, L.coilY, 0);
    animGroup.add(coilRing);
    coilRingGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.016 * S, 0.010 * S], [0.011 * S, 0.022 * S], [0, 0.024 * S]
    ], lodSeg(12, 8)));

    for (let i = 0; i < 4; i++) {
      const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const pBase = [ca * (L.rBaseTop * 0.94), L.bezelTopY + 0.006 * S, sa * (L.rBaseTop * 0.94)];
      const pRing = [ca * L.rCoil, L.coilY, sa * L.rCoil];
      makeStrutBetween(`coil_standoff_strut_${i + 1}`, pBase, pRing, [0.0085 * S, 0.0065 * S], matMetal, {
        embed: 0.010 * S, radialSeg: 8, parent: animGroup
      });

      const cap = makeMesh(`coil_arc_cap_${i + 1}`, capGeo, matMetal);
      cap.position.set(ca * L.rCoil, L.coilY + 0.006 * S, sa * L.rCoil);
      animGroup.add(cap);
    }
    capGeo.dispose();
  }

  // 5. Ribbed Ceramic Insulator Stem & Central Electrode Assembly
  const stemBotY = L.bezelTopY - 0.008 * S;
  const stemTopY = L.globeCenterY - L.rElectrode * 0.72;
  const stemH = Math.max(0.05 * S, stemTopY - stemBotY);
  const rStem = L.rElectrode * 0.44;
  const stemPairs = [
    [0, 0],
    [rStem * 1.55, 0],
    [rStem * 1.45, stemH * 0.14],
    [rStem * 0.92, stemH * 0.22],
    [rStem * 1.38, stemH * 0.34],
    [rStem * 0.88, stemH * 0.44],
    [rStem * 1.32, stemH * 0.56],
    [rStem * 0.86, stemH * 0.66],
    [rStem * 1.24, stemH * 0.78],
    [rStem * 0.84, stemH * 0.88],
    [rStem * 1.10, stemH],
    [0, stemH]
  ];
  const stemGeo = makeLatheProfile(stemPairs, lodSeg(18, 12));
  const stemMesh = markNamedPart(makeMesh('electrode_insulator_stem', stemGeo, matCeramic));
  stemMesh.position.set(0, stemBotY, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const stemCollarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(
    L.rElectrode * 0.64, L.rElectrode * 0.78, 0.018 * S, 8
  )));
  const stemCollar = makeMesh('electrode_metal_collar', stemCollarGeo, matMetal);
  stemCollar.position.set(0, stemTopY, 0);
  animGroup.add(stemCollar);
  stemCollarGeo.dispose();

  // 6. Standard Energy Core Pivot (`core_pivot`) with 3D Plasma Filaments & Inner Contact Beads
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));

  const coreOrbGeo = new THREE.SphereGeometry(L.rElectrode, lodSeg(18, 12), lodSeg(14, 10));
  const coreOrb = markNamedPart(makeMesh('plasma_core_electrode', coreOrbGeo, matCore, false));
  corePivot.add(coreOrb);
  coreOrbGeo.dispose();

  const tipBeadGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < L.filamentCount; i++) {
    const t = (i + 0.5) / L.filamentCount;
    const ny = 0.86 - t * 1.34;
    const horiz = Math.sqrt(Math.max(0.04, 1 - ny * ny));
    const theta = i * goldenAngle + 0.42;
    const dx = Math.cos(theta) * horiz;
    const dz = Math.sin(theta) * horiz;

    const rStart = L.rElectrode * 0.72;
    const rEnd = L.rGlobe * 0.92;
    const pA = [dx * rStart, ny * rStart, dz * rStart];
    const pB = [dx * rEnd, ny * rEnd, dz * rEnd];

    const boltGeo = makeLightningBoltGeo(pA, pB, {
      segments: lodSeg(10, 6),
      jaggedness: L.rGlobe * 0.13,
      radius: 0.0044 * S,
      branches: 1,
      seed: 101 + i * 37
    });
    const bolt = makeMesh(`plasma_filament_${i + 1}`, boltGeo, matFilament, false);
    corePivot.add(bolt);
    boltGeo.dispose();

    const bead = makeMesh(`plasma_tip_node_${i + 1}`, tipBeadGeo, matTip, false);
    bead.position.set(pB[0], pB[1], pB[2]);
    corePivot.add(bead);
  }
  tipBeadGeo.dispose();

  // 7. Outer Clear Glass Sphere (Closed Glass: FrontSide, depthWrite: false)
  const glassGeo = new THREE.SphereGeometry(L.rGlobe, lodSeg(32, 20), lodSeg(22, 14));
  const glassMesh = markNamedPart(makeMesh('plasma_glass_dome', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.globeCenterY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.globeCenterY + L.rGlobe, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([baseMesh, bezelMesh, consoleHousing], {
    name: 'col_plasma_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(glassMesh, {
    name: 'col_plasma_globe',
    type: 'sphere',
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