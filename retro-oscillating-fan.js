// Asset: retro_oscillating_fan | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Retro-modern oscillating desk/pedestal fan with zeroed rotary_mechanism rig (turret_yaw_pivot -> head_pitch_pivot -> rotor_pivot).
// Features: Weighted stepped base, tactile speed buttons + night LED ring, telescoping column, sculpted wire guard cage, and pitched paddle blades.

export const meta = {
  id: 'retro_oscillating_fan',
  name: 'Retro Oscillating Fan',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_table', 'rotary_mechanism', 'customizable_colorway'],
  sceneTags: ['retro', 'tech', 'fan', 'appliance', 'office', 'interior', 'rotary'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Front center of fan guard cage for airflow ribbon or breeze VFX',
    port_a: 'Rear base power cord grommet for cable or power-strip attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_retro',
      options: ['mint_retro', 'cream_brass', 'matte_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.36,
      max: 1.12,
      step: 0.04
    },
    bladeCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasCarryHandle: {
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
      label: 'Mint Retro Desk Fan',
      values: { colorway: 'mint_retro', accentColor: '', standHeight: 0.52, bladeCount: 4, hasCarryHandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Table Fan',
      values: { colorway: 'cream_brass', accentColor: '', standHeight: 0.36, bladeCount: 3, hasCarryHandle: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Slate Pedestal Fan',
      values: { colorway: 'matte_slate', accentColor: '', standHeight: 1.08, bladeCount: 5, hasCarryHandle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Slate Desk Fan',
      values: { colorway: 'matte_slate', accentColor: '#00E5FF', standHeight: 0.62, bladeCount: 4, hasCarryHandle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Brass Studio Pedestal Fan',
      values: { colorway: 'cream_brass', accentColor: '#FF9E2C', standHeight: 0.92, bladeCount: 3, hasCarryHandle: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_crt_desk_monitor',
    'vintage_rotary_telephone',
    'adjustable_banker_desk_lamp',
    'analog_desk_clock_radio'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeGroup,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_retro', 'cream_brass', 'matte_slate'], 'mint_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.36, 1.12, 0.52);
  const bladeCount = clampInt(options.bladeCount, 3, 5, 4);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, bladeCount, hasCarryHandle, nightMode, scale: scaleVal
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
    mint_retro:  { body: '#7BC4B2', trim: '#FFF4DF', metal: '#C4CDD6', dark: '#38414C', blade: '#E4A94C', led: '#FF9E2C' },
    cream_brass: { body: '#EFE3CC', trim: '#7B4E2D', metal: '#D4A24C', dark: '#3B312B', blade: '#D4A24C', led: '#3FB950' },
    matte_slate: { body: '#495464', trim: '#D6DCE5', metal: '#B8C4D0', dark: '#2A303A', blade: '#62B6CB', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_retro;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const isPedestal = standHeight >= 0.72;
  const footH = 0.014 * S;
  const baseH = 0.064 * S;
  const rBase = (isPedestal ? 0.188 : 0.152) * S;
  const colTotalH = Math.max(0.11 * S, (standHeight - 0.25) * S);
  const colLowerH = colTotalH * 0.56;
  const colUpperH = colTotalH * 0.48;
  const rColLower = 0.026 * S;
  const rColUpper = 0.017 * S;
  const neckTopY = footH + baseH + colTotalH;
  const yokeH = 0.042 * S;
  const rMotor = 0.056 * S;
  const motorLen = 0.142 * S;
  const motorRearZ = -0.098 * S;
  const rotorZ = 0.064 * S;
  const rCage = 0.195 * S;
  const cageRearZ = rotorZ - 0.058 * S;
  const cageRimZ = rotorZ + 0.008 * S;
  const cageFrontZ = rotorZ + 0.068 * S;
  const rHub = 0.038 * S;
  const hubLen = 0.046 * S;
  const rBladeTip = rCage - 0.028 * S;
  const bladeLen = rBladeTip - rHub * 0.52;
  const rBadge = 0.046 * S;

  const L = strictLayout({
    S, footH, baseH, rBase, colTotalH, colLowerH, colUpperH, rColLower, rColUpper,
    neckTopY, yokeH, rMotor, motorLen, motorRearZ, rotorZ, rCage, cageRearZ,
    cageRimZ, cageFrontZ, rHub, hubLen, rBladeTip, bladeLen, rBadge
  });

  const matBody = makeMat('mat_fan_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_fan_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.04
  });
  const matMetal = makeMat('mat_fan_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlade = makeMat('mat_fan_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matDark = makeMat('mat_fan_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matLed = makeMat('mat_fan_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_retro;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fan_body) matByName.mat_fan_body.color.set(p.body);
    if (matByName.mat_fan_trim) matByName.mat_fan_trim.color.set(p.trim);
    if (matByName.mat_fan_metal) matByName.mat_fan_metal.color.set(p.metal);
    if (matByName.mat_fan_blade) matByName.mat_fan_blade.color.set(p.blade);
    if (matByName.mat_fan_dark) matByName.mat_fan_dark.color.set(p.dark);
    if (matByName.mat_fan_led) {
      matByName.mat_fan_led.color.set(lHex);
      setDayEmissive(matByName.mat_fan_led, lHex, 0.22);
      setNightEmissive(matByName.mat_fan_led, lHex, 1.45);
    }
  });

  // --- Base & Feet ---
  const baseProfile = [
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, L.baseH * 0.18],
    [L.rBase * 0.98, L.baseH * 0.36],
    [L.rBase * 0.86, L.baseH * 0.62],
    [L.rBase * 0.68, L.baseH * 0.88],
    [L.rBase * 0.36, L.baseH],
    [0, L.baseH]
  ];
  const baseGeo = makeLatheProfile(baseProfile, 28, null, 38);
  const baseMesh = markNamedPart(makeMesh('fan_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const trimRingGeo = new THREE.TorusGeometry(L.rBase * 0.985, 0.0065 * S, 8, 28);
  const trimRing = makeMesh('fan_base_trim_ring', trimRingGeo, matMetal);
  trimRing.rotation.x = Math.PI * 0.5;
  trimRing.position.set(0, L.footH + L.baseH * 0.26, 0);
  animGroup.add(trimRing);
  trimRingGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, L.footH * 0.6], [0.020 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`fan_foot_${i + 1}`, footGeo, matDark);
    foot.position.set(Math.cos(ang) * L.rBase * 0.72, 0, Math.sin(ang) * L.rBase * 0.72);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // --- Front Control Plinth, Speed Buttons & LED Indicator ---
  const panelW = 0.128 * S;
  const panelH = 0.036 * S;
  const panelD = 0.072 * S;
  const panelGeo = bakeConvexEdgeHighlight(makeRoundedBox(panelW, panelH, panelD, 0.008 * S, 2, 2.4, 0.92));
  const panelMesh = markNamedPart(makeMesh('fan_control_panel', panelGeo, matTrim));
  panelMesh.position.set(0, L.footH + L.baseH * 0.58, L.rBase * 0.58);
  panelMesh.rotation.x = 0.22;
  animGroup.add(panelMesh);
  panelGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.024 * S, 0.0035 * S, 1, 2.6));
  const btnXs = [-0.036 * S, -0.012 * S, 0.012 * S, 0.036 * S];
  for (const [bIdx, bx] of btnXs.entries()) {
    const isPressed = bIdx === 2;
    const btnMat = bIdx === 0 ? matDark : (isPressed ? matBody : matMetal);
    const btn = makeMesh(`fan_speed_btn_${bIdx}`, btnGeo, btnMat);
    btn.position.set(bx, panelH * 0.5 + (isPressed ? 0.002 * S : 0.006 * S), 0.008 * S);
    panelMesh.add(btn);
  }
  btnGeo.dispose();

  const ledGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.006 * S], [0.006 * S, 0.009 * S], [0, 0.009 * S]
  ], 12);
  const ledMesh = markNamedPart(makeMesh('fan_power_led', ledGeo, matLed, false));
  ledMesh.position.set(0, panelH * 0.5 - 0.001 * S, -0.018 * S);
  panelMesh.add(ledMesh);
  ledGeo.dispose();

  const matPanelDecal = makeCanvasDecal('mat_fan_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFF4DF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = ['0', '1', '2', '3'];
    for (let i = 0; i < 4; i++) {
      ctx2d.fillText(labels[i], w * (0.16 + i * 0.226), h * 0.52, w * 0.18);
    }
  }, { width: 256, height: 64, roughness: 0.35, metalness: 0.15 });
  mountSurfaceDecal('fan_panel_labels', panelMesh, matPanelDecal, [panelW * 0.84, 0.015 * S], {
    face: '+y',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.004 * S,
    parent: panelMesh
  });

  // --- Rear Power Cord Grommet & Coiled Cord Tail ---
  const grommetGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.014 * S, 0.016 * S], [0.009 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const grommetMesh = makeMesh('fan_cord_grommet', grommetGeo, matDark);
  grommetMesh.rotation.x = -Math.PI * 0.5;
  grommetMesh.position.set(0, L.footH + L.baseH * 0.28, -L.rBase * 0.88);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  const cordPts = [
    [0, L.footH + L.baseH * 0.28, -L.rBase * 0.94],
    [0.018 * S, L.footH + 0.012 * S, -L.rBase - 0.048 * S],
    [0.056 * S, L.footH + 0.006 * S, -L.rBase - 0.036 * S],
    [0.068 * S, L.footH + 0.006 * S, -L.rBase + 0.016 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 16, 8);
  const cordMesh = makeMesh('fan_power_cord', cordGeo, matDark);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // --- Telescoping Column & Height-Lock Collar ---
  const lowerColGeo = makeLatheProfile([
    [0, 0],
    [L.rColLower * 1.65, 0],
    [L.rColLower * 1.48, 0.022 * S],
    [L.rColLower * 1.06, 0.042 * S],
    [L.rColLower, L.colLowerH],
    [0, L.colLowerH]
  ], 18);
  const lowerColMesh = markNamedPart(makeMesh('fan_column_lower', lowerColGeo, matBody));
  lowerColMesh.position.set(0, L.footH + L.baseH - 0.012 * S, 0);
  animGroup.add(lowerColMesh);
  lowerColGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rColLower * 1.24, 0],
    [L.rColLower * 1.32, 0.012 * S],
    [L.rColLower * 1.32, 0.034 * S],
    [L.rColLower * 1.12, 0.044 * S],
    [0, 0.044 * S]
  ], 18);
  const collarMesh = markNamedPart(makeMesh('fan_height_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.footH + L.baseH - 0.012 * S + L.colLowerH - 0.016 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const upperColGeo = makeLatheProfile([
    [0, 0], [L.rColUpper, 0], [L.rColUpper, L.colUpperH + 0.028 * S], [0, L.colUpperH + 0.028 * S]
  ], 16);
  const upperColMesh = markNamedPart(makeMesh('fan_column_upper', upperColGeo, matMetal));
  upperColMesh.position.set(0, L.neckTopY - L.colUpperH - 0.014 * S, 0);
  animGroup.add(upperColMesh);
  upperColGeo.dispose();

  if (hasCarryHandle) {
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.6));
    const cleatMesh = makeMesh('fan_rear_cord_cleat', cleatGeo, matDark);
    cleatMesh.position.set(0, L.footH + L.baseH + L.colLowerH * 0.45, -L.rColLower - 0.010 * S);
    animGroup.add(cleatMesh);
    cleatGeo.dispose();
  }

  // --- Oscillating Yaw Pivot (`turret_yaw_pivot`) ---
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.neckTopY, 0], {
    role: 'oscillate_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-60, 60] },
    idleMotion: { swayAmpDeg: 48, swayHz: 0.16 }
  }));

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.yokeH + 0.018 * S, 0.052 * S, 0.010 * S, 2, 2.4));
  const yokeMesh = markNamedPart(makeMesh('fan_neck_yoke', yokeGeo, matBody));
  yokeMesh.position.set(0, L.yokeH * 0.42, 0);
  turretYawPivot.add(yokeMesh);
  yokeGeo.dispose();

  const thumbScrewGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.016 * S, 0.014 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const thumbScrew = makeMesh('fan_tilt_thumbscrew', thumbScrewGeo, matMetal);
  thumbScrew.rotation.z = -Math.PI * 0.5;
  thumbScrew.position.set(0.026 * S, L.yokeH * 0.72, 0);
  turretYawPivot.add(thumbScrew);
  thumbScrewGeo.dispose();

  // --- Head Pitch Pivot (`head_pitch_pivot`) ---
  const headPitchPivot = markNamedPart(mountPivotAtLocal('head_pitch_pivot', turretYawPivot, [0, L.yokeH, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 25] }
  }));

  // Motor bullet housing (+Y mapped to +Z via rotation.x = +PI/2)
  const motorGeo = makeLatheProfile([
    [0, 0],
    [L.rMotor * 0.48, 0.008 * S],
    [L.rMotor * 0.84, L.motorLen * 0.22],
    [L.rMotor * 0.98, L.motorLen * 0.48],
    [L.rMotor, L.motorLen * 0.74],
    [L.rMotor * 0.88, L.motorLen * 0.92],
    [L.rMotor * 0.56, L.motorLen],
    [0, L.motorLen]
  ], 22, null, 40);
  const motorMesh = markNamedPart(makeMesh('fan_motor_housing', motorGeo, matBody));
  motorMesh.rotation.x = Math.PI * 0.5;
  motorMesh.position.set(0, 0, L.motorRearZ);
  headPitchPivot.add(motorMesh);
  motorGeo.dispose();

  const motorRingGeo = new THREE.TorusGeometry(L.rMotor * 0.99, 0.0045 * S, 6, 22);
  const motorRing = makeMesh('fan_motor_seam_ring', motorRingGeo, matMetal);
  motorRing.position.set(0, 0, L.motorRearZ + L.motorLen * 0.68);
  headPitchPivot.add(motorRing);
  motorRingGeo.dispose();

  // Rear cooling vent ribs on motor bullet (back_34 detail)
  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.028 * S, 0.044 * S, 0.002 * S, 1, 2.5));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const ventGroup = makeGroup(`fan_vent_slot_${i + 1}`);
    ventGroup.rotation.z = ang;
    const vent = makeMesh(`fan_motor_vent_${i + 1}`, ventGeo, matDark);
    vent.position.set(0, L.rMotor * 0.72, L.motorRearZ + L.motorLen * 0.28);
    vent.rotation.x = -0.35;
    ventGroup.add(vent);
    headPitchPivot.add(ventGroup);
  }
  ventGeo.dispose();

  // Top oscillation clutch pull-knob (top_down focal silhouette)
  const clutchStemGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.007 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const clutchStem = makeMesh('fan_osc_clutch_stem', clutchStemGeo, matMetal);
  clutchStem.position.set(0, L.rMotor * 0.88, L.motorRearZ + L.motorLen * 0.42);
  headPitchPivot.add(clutchStem);
  clutchStemGeo.dispose();

  const clutchCapGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.016 * S, 0.012 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const clutchCap = markNamedPart(makeMesh('fan_osc_clutch_knob', clutchCapGeo, matTrim));
  clutchCap.position.set(0, L.rMotor * 0.88 + 0.022 * S, L.motorRearZ + L.motorLen * 0.42);
  headPitchPivot.add(clutchCap);
  clutchCapGeo.dispose();

  // Optional arched rear carry handle
  if (hasCarryHandle) {
    const handlePts = [
      [-0.044 * S, L.rMotor * 0.55, L.motorRearZ + L.motorLen * 0.62],
      [-0.052 * S, L.rMotor + 0.052 * S, L.motorRearZ + L.motorLen * 0.72],
      [0, L.rMotor + 0.068 * S, L.motorRearZ + L.motorLen * 0.76],
      [0.052 * S, L.rMotor + 0.052 * S, L.motorRearZ + L.motorLen * 0.72],
      [0.044 * S, L.rMotor * 0.55, L.motorRearZ + L.motorLen * 0.62]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0068 * S, 18, 8);
    const handleMesh = markNamedPart(makeMesh('fan_carry_handle', handleGeo, matMetal));
    headPitchPivot.add(handleMesh);
    handleGeo.dispose();
  }

  // --- Protective Wire Guard Cage ---
  const outerRimGeo = new THREE.TorusGeometry(L.rCage, 0.0072 * S, 8, 28);
  const outerRim = markNamedPart(makeMesh('fan_cage_outer_rim', outerRimGeo, matMetal));
  outerRim.position.set(0, 0, L.cageRimZ);
  headPitchPivot.add(outerRim);
  outerRimGeo.dispose();

  const frontRing1Geo = new THREE.TorusGeometry(L.rCage * 0.72, 0.0042 * S, 6, 24);
  const frontRing1 = makeMesh('fan_cage_front_ring_1', frontRing1Geo, matMetal);
  frontRing1.position.set(0, 0, L.cageRimZ + 0.036 * S);
  headPitchPivot.add(frontRing1);
  frontRing1Geo.dispose();

  const frontRing2Geo = new THREE.TorusGeometry(L.rCage * 0.44, 0.0040 * S, 6, 20);
  const frontRing2 = makeMesh('fan_cage_front_ring_2', frontRing2Geo, matMetal);
  frontRing2.position.set(0, 0, L.cageFrontZ - 0.008 * S);
  headPitchPivot.add(frontRing2);
  frontRing2Geo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(L.rCage * 0.66, 0.0042 * S, 6, 22);
  const rearRing = makeMesh('fan_cage_rear_ring', rearRingGeo, matMetal);
  rearRing.position.set(0, 0, L.cageRearZ + 0.010 * S);
  headPitchPivot.add(rearRing);
  rearRingGeo.dispose();

  const spokeCount = 8;
  for (let i = 0; i < spokeCount; i++) {
    const ang = (i / spokeCount) * Math.PI * 2;
    const cx = Math.cos(ang);
    const sy = Math.sin(ang);

    const pRim = [cx * L.rCage, sy * L.rCage, L.cageRimZ];
    const pFrontMid = [cx * L.rCage * 0.72, sy * L.rCage * 0.72, L.cageRimZ + 0.036 * S];
    const pBadgeRim = [cx * L.rBadge * 0.88, sy * L.rBadge * 0.88, L.cageFrontZ - 0.006 * S];
    const pRearHub = [cx * L.rMotor * 0.68, sy * L.rMotor * 0.68, L.cageRearZ - 0.004 * S];

    makeStrutBetween(`fan_cage_spoke_f1_${i + 1}`, pRim, pFrontMid, 0.0032 * S, matMetal, {
      embed: 0.004 * S, radialSeg: 6, parent: headPitchPivot
    });
    makeStrutBetween(`fan_cage_spoke_f2_${i + 1}`, pFrontMid, pBadgeRim, 0.0030 * S, matMetal, {
      embed: 0.004 * S, radialSeg: 6, parent: headPitchPivot
    });
    makeStrutBetween(`fan_cage_spoke_r_${i + 1}`, pRim, pRearHub, 0.0034 * S, matMetal, {
      embed: 0.006 * S, radialSeg: 6, parent: headPitchPivot
    });
  }

  // Front center medallion badge + circular retro logo decal
  const badgeGeo = makeLatheProfile([
    [0, 0],
    [L.rBadge * 0.92, 0],
    [L.rBadge, 0.006 * S],
    [L.rBadge * 0.96, 0.013 * S],
    [0, 0.013 * S]
  ], 20);
  const badgeMesh = markNamedPart(makeMesh('fan_front_badge', badgeGeo, matBody));
  badgeMesh.rotation.x = Math.PI * 0.5;
  badgeMesh.position.set(0, 0, L.cageFrontZ - 0.008 * S);
  headPitchPivot.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_fan_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF4DF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AERO', w * 0.5, h * 0.44, w * 0.66);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('1968', w * 0.5, h * 0.68, w * 0.54);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('fan_badge_emblem', badgeMesh, matBadgeDecal, [L.rBadge * 1.72, L.rBadge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: headPitchPivot
  });

  // --- Spinning Rotor Pivot (`rotor_pivot`) ---
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', headPitchPivot, [0, 0, L.rotorZ], {
    role: 'fan_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 180, spinAxis: 'z' }
  }));

  const shaftGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.055 * S], [0, 0.055 * S]
  ], 10);
  const shaftMesh = makeMesh('fan_rotor_shaft', shaftGeo, matMetal);
  shaftMesh.rotation.x = Math.PI * 0.5;
  shaftMesh.position.set(0, 0, -0.048 * S);
  rotorPivot.add(shaftMesh);
  shaftGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, 0],
    [L.rHub, 0],
    [L.rHub * 0.96, L.hubLen * 0.52],
    [L.rHub * 0.74, L.hubLen * 0.84],
    [L.rHub * 0.32, L.hubLen],
    [0, L.hubLen]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('fan_rotor_hub', hubGeo, matMetal));
  hubMesh.rotation.x = Math.PI * 0.5;
  hubMesh.position.set(0, 0, -L.hubLen * 0.38);
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const bladePts = [
    [-0.013 * S, 0],
    [0.013 * S, 0],
    [0.046 * S, L.bladeLen * 0.48],
    [0.056 * S, L.bladeLen * 0.82],
    [0.024 * S, L.bladeLen],
    [-0.028 * S, L.bladeLen * 0.95],
    [-0.042 * S, L.bladeLen * 0.62]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.0055 * S, 0.0018 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    cornerSegments: 2,
    bevelSegments: 1
  }));
  for (let i = 0; i < bladeCount; i++) {
    const bladeCarrier = makeGroup(`fan_blade_arm_${i + 1}`);
    bladeCarrier.rotation.z = (i / bladeCount) * Math.PI * 2;
    const bladeMesh = markNamedPart(makeMesh(`fan_blade_${i + 1}`, bladeGeo, matBlade));
    bladeMesh.position.set(0, L.rHub * 0.52, 0);
    bladeMesh.rotation.y = 0.44;
    bladeCarrier.add(bladeMesh);
    rotorPivot.add(bladeCarrier);
  }
  bladeGeo.dispose();

  // --- Sockets & Colliders ---
  addSocket('vfx_origin', headPitchPivot, [0, 0, L.cageFrontZ + 0.018 * S], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });
  addSocket('port_a', animGroup, [0, L.footH + L.baseH * 0.28, -L.rBase * 0.95], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([baseMesh, lowerColMesh, upperColMesh], {
    name: 'col_fan_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headPitchPivot, {
    name: 'col_fan_head',
    type: 'sphere',
    parentNode: headPitchPivot,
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