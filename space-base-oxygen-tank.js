// Asset: space_base_oxygen_tank | Pack: space_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'space_base_oxygen_tank',
  name: 'Space Base Oxygen Tank',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['space', 'oxygen', 'tank', 'cryogenic', 'life_support', 'scifi', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged manifold pipe port for habitat O2 distribution lines',
    port_b: 'Right flanged manifold pipe port for daisy-chaining additional tanks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'mars_hazard', 'cryo_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasRollCage: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital Twin O2 Bank',
      values: { colorway: 'orbital_white', accentColor: '', tankCount: 2, hasRollCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Reserve',
      values: { colorway: 'cryo_cobalt', accentColor: '', tankCount: 1, hasRollCage: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Mars Triple Bank',
      values: { colorway: 'mars_hazard', accentColor: '', tankCount: 3, hasRollCage: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Cryo Active Bank',
      values: { colorway: 'cryo_cobalt', accentColor: '#00E5FF', tankCount: 2, hasRollCage: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Uncaged Triple Hazard',
      values: { colorway: 'mars_hazard', accentColor: '#FF9E2C', tankCount: 3, hasRollCage: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'space_base_airlock_door',
    'space_base_solar_array',
    'space_base_cryo_pod',
    'space_base_comm_relay'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'mars_hazard', 'cryo_cobalt'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankCount = clampInt(options.tankCount, 1, 3, 2);
  const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, tankCount, hasRollCage, nightMode, scale: S });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    orbital_white: { tank: '#E6EEF5', stripe: '#2F6FD6', frame: '#3A414A', hardware: '#B8C4D0', base: '#252932', valve: '#C93B4B', glow: '#00E5FF' },
    mars_hazard:   { tank: '#D9822B', stripe: '#2E333B', frame: '#383E46', hardware: '#C4CCD4', base: '#23262E', valve: '#D4A24C', glow: '#FF9E2C' },
    cryo_cobalt:   { tank: '#2F6FD6', stripe: '#DCE8F5', frame: '#2E3542', hardware: '#B8C4D0', base: '#1E232B', valve: '#FF6B4A', glow: '#38F2FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rTank = 0.24 * S;
  const tankPitch = 0.56 * S;
  const tankSpanW = (tankCount - 1) * tankPitch + rTank * 2;
  const baseW = tankSpanW + 0.52 * S;
  const baseH = 0.14 * S;
  const baseD = 0.88 * S;
  const tankZ = 0.04 * S;
  const spineZ = -0.27 * S;
  const tankBaseY = baseH - 0.015 * S;
  const tankH = 1.24 * S;
  const manifoldY = tankBaseY + tankH + 0.12 * S;
  const manifoldW = Math.max(0.64 * S, tankSpanW + 0.16 * S);
  const manifoldH = 0.18 * S;
  const manifoldD = 0.34 * S;
  const regX = -(tankSpanW * 0.5 + 0.145 * S);
  const regY = baseH + 0.52 * S;
  const mastX = tankSpanW * 0.5 + 0.145 * S;
  const cageTopY = manifoldY + manifoldH * 0.5 + 0.24 * S;

  const L = strictLayout({
    S, tankCount, hasRollCage,
    rTank, tankPitch, tankSpanW, baseW, baseH, baseD,
    tankZ, spineZ, tankBaseY, tankH,
    manifoldY, manifoldW, manifoldH, manifoldD,
    regX, regY, mastX, cageTopY,
    rFan: 0.125 * S,
    rValve: 0.095 * S,
    rGauge: 0.068 * S,
    rBeacon: 0.052 * S
  });

  const matBase = makeMat('mat_o2_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matTank = makeMat('mat_o2_tank', 'primary_surface', {
    color: pal.tank, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_o2_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.48, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
  });
  const matHardware = makeMat('mat_o2_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStripe = makeMat('mat_o2_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.44, metalness: 0.18
  });
  const matRotor = makeMat('mat_o2_rotor', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matValve = makeMat('mat_o2_valve', 'metal_hardware', {
    color: pal.valve, roughness: 0.28, metalness: 0.46, hdrMetalness: 0.78, aoAxis: 'radial_z'
  });
  const matGlass = makeMat('mat_o2_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_o2_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_o2_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DCE8F5';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.75, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF4D4F';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.65, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.45);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.1,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matO2Decal = makeCanvasDecal('mat_o2_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 84px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('O2', w * 0.5, h * 0.62, w * 0.78);
    ctx2d.fillStyle = '#7BD8FF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('CRYO-LOX', w * 0.5, h * 0.86, w * 0.78);
  }, { width: 256, height: 160, roughness: 0.38, metalness: 0.10 });

  const matHazardDecal = makeCanvasDecal('mat_o2_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B83A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1C2026';
    for (let i = -2; i < 8; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 44, 0);
      ctx2d.lineTo(i * 44 + 22, 0);
      ctx2d.lineTo(i * 44 - 18, h);
      ctx2d.lineTo(i * 44 - 40, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(26, 20, w - 52, h - 40);
    ctx2d.fillStyle = '#F7C948';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH PRESSURE', w * 0.5, h * 0.62, w - 68);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_o2_tank) matByName.mat_o2_tank.color.set(p.tank);
    if (matByName.mat_o2_stripe) matByName.mat_o2_stripe.color.set(p.stripe);
    if (matByName.mat_o2_frame) matByName.mat_o2_frame.color.set(p.frame);
    if (matByName.mat_o2_hardware) matByName.mat_o2_hardware.color.set(p.hardware);
    if (matByName.mat_o2_rotor) matByName.mat_o2_rotor.color.set(p.hardware);
    if (matByName.mat_o2_valve) matByName.mat_o2_valve.color.set(p.valve);
    if (matByName.mat_o2_base) matByName.mat_o2_base.color.set(p.base);
    if (matByName.mat_o2_glow) {
      matByName.mat_o2_glow.color.set(g);
      setDayEmissive(matByName.mat_o2_glow, g, 0.28);
      setNightEmissive(matByName.mat_o2_glow, g, 1.55);
    }
    if (matByName.mat_o2_gauge_decal) {
      setDayEmissive(matByName.mat_o2_gauge_decal, g, 0.20);
      setNightEmissive(matByName.mat_o2_gauge_decal, g, 1.15);
    }
  });

  const baseSkid = markNamedPart(makeMesh(
    'tank_base_skid',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.45)),
    matBase
  ));
  baseSkid.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseSkid);

  const boltGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.010 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`tank_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.08 * S), L.baseH + 0.014 * S, sz * (L.baseD * 0.5 - 0.08 * S));
      animGroup.add(bolt);
    }
    const bumper = makeMesh(
      `tank_skid_bumper_${sx > 0 ? 'l' : 'r'}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.075 * S, L.baseD * 0.68, 0.012 * S, 1, 2.5)),
      matFrame
    );
    bumper.position.set(sx * (L.baseW * 0.5 + 0.012 * S), L.baseH * 0.52, 0);
    animGroup.add(bumper);
  }
  boltGeo.dispose();

  const spineW = Math.max(0.54 * S, L.tankSpanW + 0.14 * S);
  const spineH = L.manifoldY - L.baseH + 0.04 * S;
  const rearSpine = markNamedPart(makeMesh(
    'tank_rear_spine',
    bakeConvexEdgeHighlight(makeRoundedBox(spineW, spineH, 0.12 * S, 0.022 * S, 2, 2.5)),
    matFrame
  ));
  rearSpine.position.set(0, L.baseH + spineH * 0.5 - 0.015 * S, L.spineZ);
  animGroup.add(rearSpine);

  const finGeo = makeRoundedBox(spineW * 0.82, 0.030 * S, 0.068 * S, 0.008 * S, 1, 2.5);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`tank_rear_fin_${f + 1}`, finGeo, matHardware);
    fin.position.set(0, L.baseH + 0.24 * S + f * 0.24 * S, L.spineZ - 0.072 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  mountSurfaceDecal('tank_hazard_decal', baseSkid, matHazardDecal, [Math.min(0.46 * S, L.baseW * 0.42), 0.095 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const tankProfile = [
    [0, 0],
    [L.rTank * 0.72, 0],
    [L.rTank * 0.96, 0.06 * S],
    [L.rTank, 0.14 * S],
    [L.rTank, L.tankH - 0.20 * S],
    [L.rTank * 0.92, L.tankH - 0.10 * S],
    [L.rTank * 0.62, L.tankH - 0.03 * S],
    [L.rTank * 0.30, L.tankH],
    [0, L.tankH]
  ];
  const tankGeo = makeLatheProfile(tankProfile, 22);
  const bandGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rTank + 0.014 * S, -0.028 * S],
    [L.rTank + 0.018 * S, -0.018 * S],
    [L.rTank + 0.018 * S, 0.018 * S],
    [L.rTank + 0.014 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 20);
  const weldGeo = new THREE.TorusGeometry(L.rTank + 0.006 * S, 0.008 * S, 8, 22);
  weldGeo.rotateX(Math.PI * 0.5);
  const neckGeo = makeLatheProfile([
    [0, 0],
    [0.088 * S, 0],
    [0.088 * S, 0.045 * S],
    [0.062 * S, 0.055 * S],
    [0.062 * S, 0.15 * S],
    [0, 0.15 * S]
  ], 14);
  const sightFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.36 * S, 0.044 * S, 0.010 * S, 1, 2.5));
  const coreTubeGeo = makeLatheProfile([
    [0, -0.145 * S], [0.020 * S, -0.145 * S], [0.020 * S, 0.145 * S], [0, 0.145 * S]
  ], 10);
  const glassPaneGeo = makeRoundedBox(0.048 * S, 0.31 * S, 0.014 * S, 0.004 * S, 1, 2.4);

  for (let i = 0; i < L.tankCount; i++) {
    const tx = (i - (L.tankCount - 1) * 0.5) * L.tankPitch;
    const vessel = markNamedPart(makeMesh(`tank_vessel_${i + 1}`, tankGeo, matTank));
    vessel.position.set(tx, L.tankBaseY, L.tankZ);
    animGroup.add(vessel);

    const bandBot = makeMesh(`tank_band_bot_${i + 1}`, bandGeo, matStripe);
    bandBot.position.set(tx, L.tankBaseY + 0.20 * S, L.tankZ);
    const bandTop = makeMesh(`tank_band_top_${i + 1}`, bandGeo, matStripe);
    bandTop.position.set(tx, L.tankBaseY + 1.00 * S, L.tankZ);
    animGroup.add(bandBot, bandTop);

    makeStrutBetween(`tank_clamp_bot_${i + 1}`, [tx, L.tankBaseY + 0.20 * S, L.tankZ - L.rTank + 0.02 * S], [tx, L.tankBaseY + 0.20 * S, L.spineZ + 0.04 * S], 0.026 * S, matFrame, { parent: animGroup });
    makeStrutBetween(`tank_clamp_top_${i + 1}`, [tx, L.tankBaseY + 1.00 * S, L.tankZ - L.rTank + 0.02 * S], [tx, L.tankBaseY + 1.00 * S, L.spineZ + 0.04 * S], 0.026 * S, matFrame, { parent: animGroup });

    const weld = makeMesh(`tank_weld_ring_${i + 1}`, weldGeo, matHardware);
    weld.position.set(tx, L.tankBaseY + 0.62 * S, L.tankZ);
    animGroup.add(weld);

    const neck = makeMesh(`tank_neck_${i + 1}`, neckGeo, matHardware);
    neck.position.set(tx, L.tankBaseY + L.tankH - 0.02 * S, L.tankZ);
    animGroup.add(neck);

    const sightFrame = makeMesh(`tank_sight_frame_${i + 1}`, sightFrameGeo, matFrame);
    sightFrame.position.set(tx, L.tankBaseY + 0.48 * S, L.tankZ + L.rTank - 0.008 * S);
    const coreTube = makeMesh(`tank_o2_core_${i + 1}`, coreTubeGeo, matGlow, false);
    coreTube.position.set(tx, L.tankBaseY + 0.48 * S, L.tankZ + L.rTank + 0.008 * S);
    const glassPane = makeMesh(`tank_sight_glass_${i + 1}`, glassPaneGeo, matGlass, false);
    glassPane.position.set(tx, L.tankBaseY + 0.48 * S, L.tankZ + L.rTank + 0.020 * S);
    animGroup.add(sightFrame, coreTube, glassPane);

    mountSurfaceDecal(`tank_o2_decal_${i + 1}`, vessel, matO2Decal, [0.21 * S, 0.13 * S], {
      face: '+z', offsetUV: [0, 0.20 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });
  }
  tankGeo.dispose(); bandGeo.dispose(); weldGeo.dispose(); neckGeo.dispose();
  sightFrameGeo.dispose(); coreTubeGeo.dispose(); glassPaneGeo.dispose();

  const manifoldHeader = markNamedPart(makeMesh(
    'tank_manifold_header',
    bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.manifoldH, L.manifoldD, 0.032 * S, 2, 2.5)),
    matFrame
  ));
  manifoldHeader.position.set(0, L.manifoldY, L.tankZ);
  animGroup.add(manifoldHeader);

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.095 * S, 0.12 * S],
    [0.125 * S, 0.12 * S],
    [0.125 * S, 0.16 * S],
    [0, 0.16 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const flange = makeMesh(`tank_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHardware);
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.manifoldW * 0.5 - 0.015 * S), L.manifoldY, L.tankZ);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  const fanShroudGeo = new THREE.TorusGeometry(L.rFan + 0.022 * S, 0.024 * S, 10, 20);
  fanShroudGeo.rotateX(Math.PI * 0.5);
  const fanShroud = markNamedPart(makeMesh('tank_fan_shroud', fanShroudGeo, matFrame));
  fanShroud.position.set(0, L.manifoldY + L.manifoldH * 0.5 + 0.022 * S, L.tankZ);
  animGroup.add(fanShroud);
  fanShroudGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.manifoldY + L.manifoldH * 0.5 + 0.024 * S, L.tankZ], {
    role: 'cryo_fan_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const rotorHubGeo = makeLatheProfile([[0, -0.024 * S], [0.036 * S, -0.024 * S], [0.032 * S, 0.024 * S], [0, 0.024 * S]], 12);
  rotorPivot.add(makeMesh('tank_rotor_hub', rotorHubGeo, matRotor));
  rotorHubGeo.dispose();
  const bladeGeo = makeRoundedBox(L.rFan * 0.88, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.4);
  for (let b = 0; b < 4; b++) {
    const ang = (b * Math.PI) / 2;
    const blade = makeMesh(`tank_rotor_blade_${b + 1}`, bladeGeo, matRotor);
    blade.position.set(Math.cos(ang) * L.rFan * 0.44, 0, Math.sin(ang) * L.rFan * 0.44);
    blade.rotation.set(0.26, -ang, 0);
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  const valveStem = makeMesh(
    'tank_valve_stem',
    makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.095 * S], [0, 0.095 * S]], 10),
    matHardware
  );
  valveStem.rotation.x = Math.PI * 0.5;
  valveStem.position.set(0, L.manifoldY, L.tankZ + L.manifoldD * 0.5 - 0.015 * S);
  animGroup.add(valveStem);

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0, L.manifoldY, L.tankZ + L.manifoldD * 0.5 + 0.075 * S], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.016 * S, 8, 18);
  valvePivot.add(makeMesh('tank_valve_rim', valveRimGeo, matValve));
  valveRimGeo.dispose();
  const valveSpokeGeo = makeRoundedBox(L.rValve * 1.88, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const vSp1 = makeMesh('tank_valve_spoke_1', valveSpokeGeo, matValve);
  const vSp2 = makeMesh('tank_valve_spoke_2', valveSpokeGeo, matValve);
  vSp2.rotation.z = Math.PI * 0.5;
  valvePivot.add(vSp1, vSp2);
  valveSpokeGeo.dispose();
  const valveCapGeo = makeLatheProfile([[0, -0.018 * S], [0.026 * S, -0.018 * S], [0.022 * S, 0.020 * S], [0, 0.020 * S]], 10);
  valveCapGeo.rotateX(Math.PI * 0.5);
  valvePivot.add(makeMesh('tank_valve_cap', valveCapGeo, matHardware));
  valveCapGeo.dispose();

  makeStrutBetween('tank_regulator_post', [L.regX, L.baseH - 0.015 * S, 0.04 * S], [L.regX, L.regY, 0.04 * S], 0.028 * S, matFrame, { parent: animGroup });
  const regBox = markNamedPart(makeMesh(
    'tank_regulator_box',
    bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.24 * S, 0.16 * S, 0.018 * S, 1, 2.5)),
    matFrame
  ));
  regBox.position.set(L.regX, L.regY, 0.04 * S);
  animGroup.add(regBox);

  const gaugeBodyGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge, 0.042 * S], [0, 0.042 * S]
  ], 18);
  gaugeBodyGeo.rotateX(Math.PI * 0.5);
  const gaugeBody = markNamedPart(makeMesh('tank_gauge_body', gaugeBodyGeo, matHardware));
  gaugeBody.position.set(L.regX, L.regY + 0.02 * S, 0.115 * S);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge, 0.010 * S, 8, 18);
  const gaugeRim = makeMesh('tank_gauge_bezel', gaugeRimGeo, matHardware);
  gaugeRim.position.set(L.regX, L.regY + 0.02 * S, 0.156 * S);
  animGroup.add(gaugeRim);
  gaugeRimGeo.dispose();

  mountSurfaceDecal('tank_pressure_gauge', gaugeBody, matGaugeDecal, [L.rGauge * 1.76, L.rGauge * 1.76], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const hoseGeo = makeTaperedTube([
    [L.regX, L.regY + 0.10 * S, 0.04 * S],
    [L.regX - 0.04 * S, L.regY + 0.42 * S, 0.02 * S],
    [L.regX + 0.06 * S, L.manifoldY - 0.06 * S, L.tankZ],
    [-(L.manifoldW * 0.5 - 0.05 * S), L.manifoldY - 0.02 * S, L.tankZ]
  ], 0.022 * S, 16, 10);
  animGroup.add(makeMesh('tank_cryo_hose', hoseGeo, matBase));
  hoseGeo.dispose();

  makeStrutBetween('tank_beacon_mast', [L.mastX, L.baseH - 0.015 * S, -0.08 * S], [L.mastX, L.manifoldY + 0.12 * S, -0.08 * S], 0.024 * S, matFrame, { parent: animGroup });
  const beaconCollar = makeMesh(
    'tank_beacon_collar',
    makeLatheProfile([[0, 0], [0.064 * S, 0], [0.058 * S, 0.05 * S], [0, 0.05 * S]], 12),
    matHardware
  );
  beaconCollar.position.set(L.mastX, L.manifoldY + 0.11 * S, -0.08 * S);
  const beaconDome = markNamedPart(makeMesh('tank_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false));
  beaconDome.position.set(L.mastX, L.manifoldY + 0.18 * S, -0.08 * S);
  animGroup.add(beaconCollar, beaconDome);

  if (L.hasRollCage) {
    const cx = L.baseW * 0.5 - 0.055 * S;
    const cz = L.baseD * 0.5 - 0.055 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `tank_cage_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * cx, L.baseH - 0.015 * S, sz * cz],
          [sx * cx, L.cageTopY, sz * cz],
          0.026 * S, matFrame, { parent: animGroup }
        );
      }
      makeStrutBetween(
        `tank_cage_side_rail_${sx > 0 ? 'l' : 'r'}`,
        [sx * cx, L.cageTopY, -cz],
        [sx * cx, L.cageTopY, cz],
        0.024 * S, matFrame, { parent: animGroup }
      );
      const lug = makeMesh(
        `tank_lift_lug_${sx > 0 ? 'l' : 'r'}`,
        new THREE.TorusGeometry(0.042 * S, 0.012 * S, 8, 14),
        matHardware
      );
      lug.position.set(sx * cx, L.cageTopY + 0.036 * S, 0);
      animGroup.add(lug);
    }
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `tank_cage_cross_rail_${sz > 0 ? 'f' : 'b'}`,
        [-cx, L.cageTopY, sz * cz],
        [cx, L.cageTopY, sz * cz],
        0.024 * S, matFrame, { parent: animGroup }
      );
    }
  }

  addSocket('port_a', animGroup, [-(L.manifoldW * 0.5 + 0.145 * S), L.manifoldY, L.tankZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.manifoldW * 0.5 + 0.145 * S, L.manifoldY, L.tankZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addAutoCollider(animGroup, {
    name: 'col_oxygen_tank_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}