// Asset: military_radio_station | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'military_radio_station',
  name: 'Military Radio Station',
  pack: 'military_tactics',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'tactical_comms', 'customizable_colorway'],
  sceneTags: ['military', 'radio', 'comms', 'radar', 'tactical', 'station', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left rear auxiliary power and coaxial conduit port',
    port_b: 'Right rear auxiliary power and coaxial conduit port',
    vfx_emitter: 'Rotating dish feed-horn tip for radio pulse or signal VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_tactical',
      options: ['olive_tactical', 'desert_sand', 'arctic_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dishSize: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasWhipAntenna: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFieldBattery: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Tactical Relay',
      values: { colorway: 'olive_tactical', accentColor: '', dishSize: 0.30, hasWhipAntenna: true, hasFieldBattery: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Unit',
      values: { colorway: 'desert_sand', accentColor: '', dishSize: 0.24, hasWhipAntenna: false, hasFieldBattery: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Command Array',
      values: { colorway: 'olive_tactical', accentColor: '', dishSize: 0.38, hasWhipAntenna: true, hasFieldBattery: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Arctic Night Ops',
      values: { colorway: 'arctic_ops', accentColor: '#00E5FF', dishSize: 0.32, hasWhipAntenna: true, hasFieldBattery: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Desert Dish Relay',
      values: { colorway: 'desert_sand', accentColor: '#FF9E2C', dishSize: 0.34, hasWhipAntenna: false, hasFieldBattery: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'military_radar_trailer',
    'tactical_supply_crate',
    'field_generator_unit',
    'armored_command_bunker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_tactical', 'desert_sand', 'arctic_ops'], 'olive_tactical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dishSize = clamp(options.dishSize, 0.24, 0.38, 0.30);
  const hasWhipAntenna = options.hasWhipAntenna !== undefined ? Boolean(options.hasWhipAntenna) : true;
  const hasFieldBattery = options.hasFieldBattery !== undefined ? Boolean(options.hasFieldBattery) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, dishSize, hasWhipAntenna, hasFieldBattery, nightMode, scale: scaleVal
  });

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
    olive_tactical: { chassis: '#4E5B3E', trim: '#2E343B', dish: '#647252', brass: '#D4A24C', rubber: '#22262B', glow: '#3FB950', beacon: '#FF9E2C' },
    desert_sand:    { chassis: '#B89B6A', trim: '#3D362E', dish: '#CBB284', brass: '#D4A24C', rubber: '#272420', glow: '#FF9E2C', beacon: '#FF3B6B' },
    arctic_ops:     { chassis: '#C6D0D8', trim: '#3A4552', dish: '#DCE4EC', brass: '#9AA8B8', rubber: '#232830', glow: '#00E5FF', beacon: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_tactical;
  const glowHex = resolveHex(accentColor, pal.glow);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const footH = 0.055 * S;
  const baseW = 1.24 * S;
  const baseH = 0.10 * S;
  const baseD = 0.86 * S;
  const palletTopY = footH + baseH;
  const cabW = 1.02 * S;
  const cabH = 0.66 * S;
  const cabD = 0.66 * S;
  const cabCenterY = palletTopY + cabH * 0.5 - 0.012 * S;
  const cabTopY = cabCenterY + cabH * 0.5;
  const cabFrontZ = cabD * 0.5;
  const cabRearZ = -cabD * 0.5;
  const recessBorder = 0.062 * S;
  const recessDepth = 0.078 * S;
  const recessBackZ = cabFrontZ - recessDepth;
  const turretZ = -0.06 * S;
  const rDish = dishSize * S;
  const mastPivotY = 0.44 * S;
  const rVu = 0.092 * S;
  const rKnob = 0.036 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, palletTopY,
    cabW, cabH, cabD, cabCenterY, cabTopY, cabFrontZ, cabRearZ,
    recessBorder, recessDepth, recessBackZ,
    turretZ, rDish, mastPivotY, rVu, rKnob,
    hasWhipAntenna, hasFieldBattery
  });

  const smooth = roleProfile.smoothness || 2.5;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matChassis = makeMat('mat_radio_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.46, metalness: 0.30, hdrMetalness: 0.58,
    microKind: 'panel_lines', weathering: weather
  });
  const matTrim = makeMat('mat_radio_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
    weathering: weather
  });
  const matRotary = makeMat('mat_radio_rotary', 'metal_hardware', {
    color: pal.dish, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
    aoAxis: 'radial_y', weathering: weather
  });
  const matBrass = makeMat('mat_radio_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_radio_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_radio_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_radio_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_radio_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.08,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
    const gHex = rHex(applied.accentColor, p.glow);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_radio_chassis) matByName.mat_radio_chassis.color.set(p.chassis);
    if (matByName.mat_radio_trim) matByName.mat_radio_trim.color.set(p.trim);
    if (matByName.mat_radio_rotary) matByName.mat_radio_rotary.color.set(p.dish);
    if (matByName.mat_radio_brass) matByName.mat_radio_brass.color.set(p.brass);
    if (matByName.mat_radio_rubber) matByName.mat_radio_rubber.color.set(p.rubber);
    if (matByName.mat_radio_glow) {
      matByName.mat_radio_glow.color.set(gHex);
      setDayEmissive(matByName.mat_radio_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_radio_glow, gHex, 1.50);
    }
    if (matByName.mat_radio_beacon) {
      matByName.mat_radio_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_radio_beacon, bHex, 0.30);
      setNightEmissive(matByName.mat_radio_beacon, bHex, 1.65);
    }
  });

  // 1. Shock-Mount Base Pallet & Feet
  const palletGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 2, smooth));
  const palletMesh = markNamedPart(makeMesh('radio_pallet_base', palletGeo, matRubber));
  palletMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(palletMesh);
  palletGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.082 * S, 0], [0.082 * S, L.footH * 0.45],
    [0.068 * S, L.footH * 0.72], [0.076 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
  ], 12);
  const tieBoltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.056 * S, 0.009 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`radio_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.40), 0, sz * (L.baseD * 0.36));
      animGroup.add(foot);

      const bolt = makeMesh(`radio_tie_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tieBoltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.44), L.palletTopY + 0.012 * S, sz * (L.baseD * 0.40));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  tieBoltGeo.dispose();

  // 2. Main Armored Transceiver Cabinet (Recessed +Z Face)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.recessBorder, L.recessDepth, 0.018 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('radio_main_cabinet', cabGeo, matChassis));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Corner Armor Bumpers & Side Carry Handles
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.cabH + 0.014 * S, 0.064 * S, 0.014 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`radio_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.cabW * 0.5 - 0.016 * S), L.cabCenterY, sz * (L.cabD * 0.5 - 0.016 * S));
      animGroup.add(bumper);
    }
    const handlePts = [
      [sx * (L.cabW * 0.5 - 0.015 * S), L.cabCenterY + 0.16 * S, -0.14 * S],
      [sx * (L.cabW * 0.5 + 0.045 * S), L.cabCenterY + 0.16 * S, -0.12 * S],
      [sx * (L.cabW * 0.5 + 0.045 * S), L.cabCenterY + 0.16 * S, 0.12 * S],
      [sx * (L.cabW * 0.5 - 0.015 * S), L.cabCenterY + 0.16 * S, 0.14 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.016 * S, 12, 8);
    animGroup.add(makeMesh(`radio_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matTrim));
    handleGeo.dispose();
  }
  bumperGeo.dispose();

  // Tactical Side Stencil Decal
  const matStencil = makeCanvasDecal('mat_radio_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8DFC5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8DFC5';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIG-04', w * 0.5, h * 0.38, w - 40);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('HF/UHF RELAY', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.05 });
  mountSurfaceDecal('radio_side_stencil', cabMesh, matStencil, [0.34 * S, 0.16 * S], {
    face: '-x', offsetUV: [0.02 * S, -0.06 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 3. Recessed Front Operator Console (CRT, VU Meter, Knobs, Grille, LEDs)
  const crtW = 0.42 * S;
  const crtH = 0.25 * S;
  const crtX = -0.15 * S;
  const crtY = L.cabCenterY + 0.078 * S;

  const crtBackGeo = makeRoundedBox(crtW, crtH, 0.036 * S, 0.008 * S, 1, 2.6);
  const crtBackMesh = markNamedPart(makeMesh('radio_crt_housing', crtBackGeo, matTrim));
  crtBackMesh.position.set(crtX, crtY, L.recessBackZ + 0.012 * S);
  animGroup.add(crtBackMesh);
  crtBackGeo.dispose();

  const matCrtDecal = makeCanvasDecal('mat_radio_crt_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4632';
    ctx2d.lineWidth = 2;
    for (let gx = 48; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
    }
    for (let gy = 48; gy < h; gy += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let px = 20; px <= w - 20; px += 8) {
      const t = (px - 20) / (w - 40);
      const py = h * 0.56 + Math.sin(t * Math.PI * 6) * 34 * Math.sin(t * Math.PI);
      if (px === 20) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('142.85 MHz', 24, 44, w - 48);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('TX LOCK // CH-04', 24, h - 22, w - 48);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('radio_crt_screen', crtBackMesh, matCrtDecal, [crtW * 0.88, crtH * 0.84], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const crtBezelGeo = makeRecessedPanel(crtW + 0.044 * S, crtH + 0.044 * S, 0.054 * S, 0.024 * S, 0.042 * S, 0.008 * S, { upAxis: '+z', omitBack: true });
  const crtBezel = makeMesh('radio_crt_bezel', crtBezelGeo, matTrim);
  crtBezel.position.set(crtX, crtY, L.recessBackZ + 0.024 * S);
  animGroup.add(crtBezel);
  crtBezelGeo.dispose();

  const crtGlassGeo = makeRoundedBox(crtW * 0.90, crtH * 0.86, 0.006 * S, 0.002 * S, 1, 2.4);
  const crtGlass = makeMesh('radio_crt_glass', crtGlassGeo, matGlass, false);
  crtGlass.position.set(crtX, crtY, L.recessBackZ + 0.044 * S);
  animGroup.add(crtGlass);
  crtGlassGeo.dispose();

  // Analog Circular VU Signal Meter
  const vuX = 0.25 * S;
  const vuY = L.cabCenterY + 0.095 * S;
  const vuGeo = makeLatheProfile([
    [0, -0.015 * S], [L.rVu, -0.015 * S], [L.rVu, 0.026 * S],
    [L.rVu * 0.88, 0.036 * S], [0, 0.036 * S]
  ], 18);
  vuGeo.rotateX(Math.PI * 0.5);
  const vuMesh = markNamedPart(makeMesh('radio_vu_meter', vuGeo, matTrim));
  vuMesh.position.set(vuX, vuY, L.recessBackZ + 0.008 * S);
  animGroup.add(vuMesh);
  vuGeo.dispose();

  const matVuDecal = makeCanvasDecal('mat_radio_vu_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2EAD3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#22262B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.15, Math.PI * 1.85); ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.68, Math.PI * 1.85); ctx2d.stroke();
    ctx2d.strokeStyle = '#181C20';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.72); ctx2d.lineTo(w * 0.72, h * 0.26); ctx2d.stroke();
    ctx2d.fillStyle = '#181C20';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('dB', w * 0.5, h * 0.82, w * 0.5);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.04,
    dayEmissive: '#FFF2C8', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFCC66', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('radio_vu_dial', vuMesh, matVuDecal, [L.rVu * 1.56, L.rVu * 1.56], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Knurled Tuning Knobs
  const knobGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rKnob * 1.15, -0.012 * S], [L.rKnob * 1.15, 0.012 * S],
    [L.rKnob, 0.016 * S], [L.rKnob * 0.92, 0.052 * S], [0, 0.052 * S]
  ], 12);
  knobGeo.rotateX(Math.PI * 0.5);
  for (const [kIdx, kx] of [-0.28 * S, -0.14 * S, 0.00 * S].entries()) {
    const knob = makeMesh(`radio_tuning_knob_${kIdx + 1}`, knobGeo, matBrass);
    knob.position.set(kx, L.cabCenterY - 0.145 * S, L.recessBackZ + 0.005 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // Speaker Louver Grille & Status LEDs
  const slatGeo = makeRoundedBox(0.24 * S, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`radio_speaker_slat_${i + 1}`, slatGeo, matTrim);
    slat.position.set(0.24 * S, L.cabCenterY - 0.085 * S - i * 0.036 * S, L.recessBackZ + 0.014 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (const [lIdx, lx, lMat] of [[1, 0.16 * S, matGlow], [2, 0.22 * S, matBeacon]]) {
    const led = makeMesh(`radio_status_led_${lIdx}`, ledGeo, lMat, false);
    led.position.set(lx, L.cabCenterY - 0.025 * S, L.recessBackZ + 0.012 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 4. Right-Flank Tactical Handset & Coiled Cord (+X Hero Asymmetry)
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.18 * S, 0.072 * S, 0.010 * S, 1, 2.6));
  const cradle = makeMesh('radio_handset_cradle', cradleGeo, matTrim);
  cradle.position.set(L.cabW * 0.5 + 0.018 * S, L.cabCenterY - 0.02 * S, 0.04 * S);
  animGroup.add(cradle);
  cradleGeo.dispose();

  const hsX = L.cabW * 0.5 + 0.058 * S;
  const hsGripGeo = makeRoundedBox(0.038 * S, 0.22 * S, 0.044 * S, 0.012 * S, 1, 2.4);
  const hsGrip = markNamedPart(makeMesh('radio_handset_grip', hsGripGeo, matRubber));
  hsGrip.position.set(hsX, L.cabCenterY - 0.01 * S, 0.04 * S);
  animGroup.add(hsGrip);
  hsGripGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [0.040 * S, 0], [0.044 * S, 0.032 * S], [0.032 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);
  cupGeo.rotateZ(Math.PI * 0.5);
  for (const [cTag, cy] of [['ear', L.cabCenterY + 0.085 * S], ['mic', L.cabCenterY - 0.105 * S]]) {
    const cup = makeMesh(`radio_handset_${cTag}`, cupGeo, matRubber);
    cup.position.set(hsX - 0.010 * S, cy, 0.04 * S);
    animGroup.add(cup);
  }
  cupGeo.dispose();

  const cordPts = [
    [hsX, L.cabCenterY - 0.115 * S, 0.04 * S],
    [hsX + 0.025 * S, L.cabCenterY - 0.20 * S, 0.08 * S],
    [hsX - 0.015 * S, L.cabCenterY - 0.25 * S, 0.16 * S],
    [L.cabW * 0.5 - 0.02 * S, L.cabCenterY - 0.19 * S, 0.22 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.012 * S, 14, 8);
  animGroup.add(makeMesh('radio_handset_cord', cordGeo, matRubber));
  cordGeo.dispose();

  // 5. Rear Cooling Fins, Port Flanges & Top Aircraft Warning Beacon (Back-3/4 Polish)
  const finGeo = makeRoundedBox(0.68 * S, 0.028 * S, 0.068 * S, 0.007 * S, 1, 2.6);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`radio_cooling_fin_${f + 1}`, finGeo, matTrim);
    fin.position.set(0, L.cabCenterY - 0.18 * S + f * 0.115 * S, L.cabRearZ - 0.022 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.075 * S, 0], [0.075 * S, 0.028 * S],
    [0.056 * S, 0.028 * S], [0.056 * S, 0.092 * S], [0, 0.092 * S]
  ], 12);
  flangeGeo.rotateX(-Math.PI * 0.5);
  for (const [pTag, px] of [['l', 0.42 * S], ['r', -0.42 * S]]) {
    const flange = makeMesh(`radio_port_flange_${pTag}`, flangeGeo, matBrass);
    flange.position.set(px, L.cabCenterY - 0.16 * S, L.cabRearZ + 0.010 * S);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.032 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]], 12);
  const beaconBase = makeMesh('radio_beacon_base', beaconBaseGeo, matTrim);
  beaconBase.position.set(0.38 * S, L.cabTopY - 0.008 * S, 0.21 * S);
  const beaconDome = makeMesh('radio_beacon_dome', new THREE.SphereGeometry(0.044 * S, 10, 8), matBeacon, false);
  beaconDome.position.set(0.38 * S, L.cabTopY + 0.048 * S, 0.21 * S);
  animGroup.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose();

  // 6. Optional Auxiliary Field Battery Pack (Structure Knob)
  if (L.hasFieldBattery) {
    const batGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.18 * S, 0.018 * S, 2, smooth));
    const batMesh = markNamedPart(makeMesh('radio_field_battery', batGeo, matChassis));
    batMesh.position.set(-0.22 * S, L.palletTopY + 0.16 * S, L.cabRearZ - 0.088 * S);
    animGroup.add(batMesh);
    batGeo.dispose();

    const strapGeo = makeRoundedBox(0.34 * S, 0.026 * S, 0.20 * S, 0.006 * S, 1, 2.5);
    for (const [sIdx, sy] of [[1, L.palletTopY + 0.09 * S], [2, L.palletTopY + 0.23 * S]]) {
      const strap = makeMesh(`radio_battery_strap_${sIdx}`, strapGeo, matTrim);
      strap.position.set(-0.22 * S, sy, L.cabRearZ - 0.088 * S);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    const batCablePts = [
      [-0.22 * S, L.palletTopY + 0.31 * S, L.cabRearZ - 0.088 * S],
      [-0.28 * S, L.palletTopY + 0.38 * S, L.cabRearZ - 0.065 * S],
      [-0.36 * S, L.cabCenterY - 0.08 * S, L.cabRearZ + 0.015 * S]
    ];
    const batCableGeo = makeTaperedTube(batCablePts, 0.015 * S, 10, 8);
    animGroup.add(makeMesh('radio_battery_cable', batCableGeo, matRubber));
    batCableGeo.dispose();
  }

  // 7. Optional Side-Mounted Spring HF Whip Antenna (Outside Dish 360° Sweep Cylinder)
  if (L.hasWhipAntenna) {
    const whipX = -(L.cabW * 0.5 + 0.075 * S);
    const whipZ = -0.18 * S;
    const whipBrkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, 0.095 * S, 0.012 * S, 1, 2.6));
    const whipBrk = makeMesh('radio_whip_bracket', whipBrkGeo, matTrim);
    whipBrk.position.set(whipX + 0.032 * S, L.cabTopY - 0.09 * S, whipZ);
    animGroup.add(whipBrk);
    whipBrkGeo.dispose();

    const springGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.038 * S, 0.055 * S],
      [0.026 * S, 0.095 * S], [0.032 * S, 0.135 * S], [0, 0.135 * S]
    ], 12);
    const springMesh = makeMesh('radio_whip_spring', springGeo, matBrass);
    springMesh.position.set(whipX, L.cabTopY - 0.065 * S, whipZ);
    animGroup.add(springMesh);
    springGeo.dispose();

    const whipPts = [
      [whipX, L.cabTopY + 0.055 * S, whipZ],
      [whipX - 0.012 * S, L.cabTopY + 0.45 * S, whipZ - 0.015 * S],
      [whipX - 0.036 * S, L.cabTopY + 0.92 * S, whipZ - 0.045 * S]
    ];
    const whipGeo = makeTaperedTube(whipPts, [0.014 * S, 0.009 * S, 0.005 * S], 12, 8);
    animGroup.add(markNamedPart(makeMesh('radio_whip_rod', whipGeo, matTrim)));
    whipGeo.dispose();

    const whipTip = makeMesh('radio_whip_tip', new THREE.SphereGeometry(0.016 * S, 8, 6), matBeacon, false);
    whipTip.position.set(whipX - 0.036 * S, L.cabTopY + 0.925 * S, whipZ - 0.045 * S);
    animGroup.add(whipTip);
  }

  // 8. Rotating Directional Comms Dish Mast (turret_yaw_pivot -> dish_pitch_pivot)
  const slewBaseGeo = makeLatheProfile([
    [0, -0.015 * S], [0.195 * S, -0.015 * S], [0.195 * S, 0.035 * S],
    [0.165 * S, 0.052 * S], [0, 0.052 * S]
  ], 18);
  const slewBase = makeMesh('radio_slew_base', slewBaseGeo, matTrim);
  slewBase.position.set(0, L.cabTopY, L.turretZ);
  animGroup.add(slewBase);
  slewBaseGeo.dispose();

  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.cabTopY + 0.048 * S, L.turretZ], {
    role: 'radar_yaw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const turntableGeo = makeLatheProfile([
    [0, -0.012 * S], [0.155 * S, -0.012 * S], [0.155 * S, 0.048 * S],
    [0.115 * S, 0.068 * S], [0, 0.068 * S]
  ], 18);
  turretYawPivot.add(markNamedPart(makeMesh('radio_turntable', turntableGeo, matRotary)));
  turntableGeo.dispose();

  const mastColGeo = makeLatheProfile([
    [0, 0.052 * S], [0.068 * S, 0.052 * S], [0.058 * S, L.mastPivotY - 0.04 * S],
    [0.072 * S, L.mastPivotY - 0.01 * S], [0, L.mastPivotY - 0.01 * S]
  ], 14);
  turretYawPivot.add(makeMesh('radio_mast_column', mastColGeo, matRotary));
  mastColGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.12 * S, 0.095 * S, 0.008 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`radio_trunnion_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
    cheek.position.set(sgn * 0.078 * S, L.mastPivotY - 0.015 * S, 0);
    turretYawPivot.add(cheek);
  }
  cheekGeo.dispose();

  const dishPitchPivot = markNamedPart(mountPivotAtLocal('dish_pitch_pivot', turretYawPivot, [0, L.mastPivotY, 0], {
    role: 'dish_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 15] }
  }));
  const dishTiltOffset = makeOffsetGroup(dishPitchPivot, 'dish_tilt_offset', { rot: [-0.30, 0, 0] });

  const dishHubGeo = makeLatheProfile([
    [0, -0.065 * S], [0.068 * S, -0.065 * S], [0.076 * S, 0.025 * S], [0, 0.025 * S]
  ], 14);
  dishHubGeo.rotateX(Math.PI * 0.5);
  dishTiltOffset.add(makeMesh('radio_dish_hub', dishHubGeo, matTrim));
  dishHubGeo.dispose();

  const dishDepth = L.rDish * 0.34;
  const dishPts = [
    [0, -0.024 * S],
    [L.rDish * 0.35, -0.008 * S],
    [L.rDish * 0.72, dishDepth * 0.42],
    [L.rDish, dishDepth],
    [L.rDish * 0.94, dishDepth + 0.016 * S],
    [L.rDish * 0.68, dishDepth * 0.48 + 0.016 * S],
    [L.rDish * 0.32, 0.016 * S],
    [0, 0.014 * S]
  ];
  const dishGeo = makeLatheProfile(dishPts, 22);
  dishGeo.rotateX(Math.PI * 0.5);
  dishTiltOffset.add(markNamedPart(makeMesh('radio_comms_dish', dishGeo, matRotary)));
  dishGeo.dispose();

  const dishRimGeo = new THREE.TorusGeometry(L.rDish * 0.97, 0.014 * S, 8, 24);
  const dishRim = makeMesh('radio_dish_rim', dishRimGeo, matTrim);
  dishRim.position.set(0, 0, dishDepth + 0.006 * S);
  dishTiltOffset.add(dishRim);
  dishRimGeo.dispose();

  const feedZ = L.rDish * 0.68;
  const feedGeo = makeLatheProfile([
    [0, -0.035 * S], [0.036 * S, -0.035 * S], [0.044 * S, 0.015 * S],
    [0.026 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  feedGeo.rotateX(Math.PI * 0.5);
  const feedMesh = makeMesh('radio_feed_horn', feedGeo, matBrass);
  feedMesh.position.set(0, 0, feedZ);
  dishTiltOffset.add(feedMesh);
  feedGeo.dispose();

  const feedTip = makeMesh('radio_feed_tip', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
  feedTip.position.set(0, 0, feedZ + 0.044 * S);
  dishTiltOffset.add(feedTip);

  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
    const pRim = [Math.cos(ang) * L.rDish * 0.84, Math.sin(ang) * L.rDish * 0.84, dishDepth * 0.82];
    const pFeed = [Math.cos(ang) * 0.022 * S, Math.sin(ang) * 0.022 * S, feedZ - 0.010 * S];
    makeStrutBetween(`radio_feed_strut_${i + 1}`, pRim, pFeed, 0.009 * S, matTrim, {
      embed: 0.014 * S, radialSeg: 8, parent: dishTiltOffset
    });
  }

  // 9. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [0.42 * S, L.cabCenterY - 0.16 * S, L.cabRearZ - 0.085 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [-0.42 * S, L.cabCenterY - 0.16 * S, L.cabRearZ - 0.085 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_emitter', dishTiltOffset, [0, 0, feedZ + 0.055 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([palletMesh, cabMesh], {
    name: 'col_radio_console',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(turretYawPivot, {
    name: 'col_radio_dish',
    type: 'box',
    parentNode: turretYawPivot,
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