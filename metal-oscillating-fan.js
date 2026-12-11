// Asset: metal_oscillating_fan | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Cast-metal base & piano-key console -> pedestal column -> turret_yaw_pivot -> head_tilt_pivot -> bullet motor, wire cage & rotor_pivot
// Shading: hybrid vinyl_chibi retro-industrial | 1:1 meters | zeroed rest pose

export const meta = {
  id: 'metal_oscillating_fan',
  name: 'Metal Oscillating Fan',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'oscillating_head', 'spinning_rotor', 'customizable_colorway'],
  sceneTags: ['retro', 'fan', 'metal', 'appliance', 'office', 'workshop', 'oscillating'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_airflow: 'Front center of wire guard cage for wind ribbons or dust-mote airflow VFX',
    top_stack: 'Front base deck in front of console for tiny desk accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_mint',
      options: ['vintage_mint', 'brushed_steel', 'brass_noir']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.14,
      max: 0.52,
      step: 0.02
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
      label: 'Vintage Mint Desk Fan',
      values: { colorway: 'vintage_mint', accentColor: '', standHeight: 0.22, bladeCount: 4, hasCarryHandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Steel Mini Fan',
      values: { colorway: 'brushed_steel', accentColor: '', standHeight: 0.14, bladeCount: 3, hasCarryHandle: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Brass Pedestal Fan',
      values: { colorway: 'brass_noir', accentColor: '', standHeight: 0.52, bladeCount: 5, hasCarryHandle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Shift Illuminated Fan',
      values: { colorway: 'brass_noir', accentColor: '#00E5FF', standHeight: 0.28, bladeCount: 4, hasCarryHandle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Workshop 3-Blade Fan',
      values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', standHeight: 0.42, bladeCount: 3, hasCarryHandle: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_rotary_telephone',
    'bankers_brass_desk_lamp',
    'retro_cassette_boombox',
    'analog_desktop_crt_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeRecessedPanel, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_mint', 'brushed_steel', 'brass_noir'], 'vintage_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.14, 0.52, 0.22);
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
    vintage_mint:  { body: '#66A399', chrome: '#C8D3DE', blade: '#D4A24C', dark: '#2C323B', key: '#F2E7D3', led: '#FF9E2C', badgeBg: '#274944' },
    brushed_steel: { body: '#8D99A6', chrome: '#DCE4EC', blade: '#B8C4D0', dark: '#2A2F37', key: '#EAECEF', led: '#3FB950', badgeBg: '#2E3640' },
    brass_noir:    { body: '#363C46', chrome: '#D4A24C', blade: '#E2B659', dark: '#22262C', key: '#EFE3CC', led: '#FF9E2C', badgeBg: '#252930' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_mint;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.010 * S;
  const rBase = 0.138 * S;
  const baseH = 0.056 * S;
  const baseTopY = footH + baseH;
  const colH = standHeight * S;
  const rColBot = 0.028 * S;
  const rColTop = 0.021 * S;
  const colTopY = baseTopY + colH;
  const yokeH = 0.048 * S;
  const rMotor = 0.064 * S;
  const motorBackLen = 0.125 * S;
  const motorFrontLen = 0.048 * S;
  const rBladeTip = 0.158 * S;
  const rHub = 0.030 * S;
  const rCage = 0.184 * S;
  const rMedallion = 0.036 * S;
  const rotorZ = motorFrontLen + 0.028 * S;
  const cageRearZ = motorFrontLen - 0.008 * S;
  const cageMidZ = rotorZ + 0.012 * S;
  const cageFrontZ = rotorZ + 0.052 * S;

  const L = strictLayout({
    S, footH, rBase, baseH, baseTopY, colH, rColBot, rColTop, colTopY,
    yokeH, rMotor, motorBackLen, motorFrontLen, rBladeTip, rHub, rCage, rMedallion,
    rotorZ, cageRearZ, cageMidZ, cageFrontZ,
    bladeCount, hasCarryHandle
  });

  const matBody = makeMat('mat_fan_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.36,
    metalness: 0.28,
    hdrMetalness: 0.56,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_fan_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matBlade = makeMat('mat_fan_blade', 'secondary_trim', {
    color: pal.blade,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matDark = makeMat('mat_fan_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matKey = makeMat('mat_fan_key', 'primary_surface', {
    color: pal.key,
    roughness: 0.44,
    metalness: 0.04
  });
  const matLed = makeMat('mat_fan_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_fan_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C26B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F7E7B7';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7E7B7';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AERO', cx, cy - 18, w * 0.62);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('1958', cx, cy + 20, w * 0.52);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.35 });

  const matConsoleDecal = makeCanvasDecal('mat_fan_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2E7D3';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = ['0', 'I', 'II', 'III'];
    for (let i = 0; i < 4; i++) {
      ctx2d.fillText(labels[i], (i + 0.5) * (w / 4), h * 0.52, w * 0.20);
    }
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_mint;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fan_body) matByName.mat_fan_body.color.set(p.body);
    if (matByName.mat_fan_chrome) matByName.mat_fan_chrome.color.set(p.chrome);
    if (matByName.mat_fan_blade) matByName.mat_fan_blade.color.set(p.blade);
    if (matByName.mat_fan_dark) matByName.mat_fan_dark.color.set(p.dark);
    if (matByName.mat_fan_key) matByName.mat_fan_key.color.set(p.key);
    if (matByName.mat_fan_led) {
      matByName.mat_fan_led.color.set(lHex);
      setDayEmissive(matByName.mat_fan_led, lHex, 0.22);
      setNightEmissive(matByName.mat_fan_led, lHex, 1.45);
    }
  });

  // 1. Cast-Metal Weighted Base, Rubber Pads & Rear Power Cord
  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, L.footH * 0.5], [0.020 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const pad = makeMesh(`fan_rubber_foot_${i + 1}`, footGeo, matDark);
    pad.position.set(Math.cos(ang) * L.rBase * 0.72, 0, Math.sin(ang) * L.rBase * 0.72);
    animGroup.add(pad);
  }
  footGeo.dispose();

  const baseGeo = makeLatheProfile([
    [0, L.footH],
    [L.rBase * 0.96, L.footH],
    [L.rBase, L.footH + 0.008 * S],
    [L.rBase * 0.98, L.footH + 0.018 * S],
    [L.rBase * 0.88, L.footH + 0.032 * S],
    [L.rBase * 0.62, L.footH + 0.048 * S],
    [L.rColBot * 1.42, L.baseTopY],
    [0, L.baseTopY]
  ], 24);
  const baseMesh = markNamedPart(makeMesh('fan_cast_base', baseGeo, matBody));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseTrimRing = makeMesh('fan_base_trim_ring', new THREE.TorusGeometry(L.rBase * 0.975, 0.0045 * S, 8, 28), matChrome);
  baseTrimRing.rotation.x = Math.PI * 0.5;
  baseTrimRing.position.set(0, L.footH + 0.014 * S, 0);
  animGroup.add(baseTrimRing);

  // Front Speed Control Console & Piano Keys
  const consoleW = 0.118 * S;
  const consoleH = 0.034 * S;
  const consoleD = 0.072 * S;
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(consoleW, consoleH, consoleD, 0.008 * S, 2, 2.4, 0.90));
  const consoleMesh = markNamedPart(makeMesh('fan_control_console', consoleGeo, matBody));
  consoleMesh.position.set(0, L.footH + consoleH * 0.5 + 0.006 * S, L.rBase * 0.68);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const keyBayGeo = makeRecessedPanel(consoleW * 0.78, 0.014 * S, consoleD * 0.42, 0.006 * S, 0.009 * S, 0.002 * S, { upAxis: '+y' });
  const keyBay = makeMesh('fan_key_recess', keyBayGeo, matDark);
  keyBay.position.set(0, L.footH + consoleH + 0.004 * S, L.rBase * 0.68 + 0.004 * S);
  animGroup.add(keyBay);
  keyBayGeo.dispose();

  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.022 * S, 0.0035 * S, 1, 2.5));
  for (let k = 0; k < 4; k++) {
    const kx = (-1.5 + k) * 0.021 * S;
    const depressed = k === 2 ? -0.0035 * S : 0;
    const keyMesh = makeMesh(`fan_speed_key_${k}`, keyGeo, k === 0 ? matDark : matKey);
    keyMesh.position.set(kx, L.footH + consoleH + 0.010 * S + depressed, L.rBase * 0.68 + 0.004 * S);
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  mountSurfaceDecal('fan_console_labels', consoleMesh, matConsoleDecal, [consoleW * 0.78, consoleH * 0.54], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Power Indicator Pilot Jewel LED (asymmetric right side of base)
  const ledBezel = makeMesh('fan_led_bezel', new THREE.TorusGeometry(0.0085 * S, 0.0025 * S, 6, 14), matChrome);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(0.078 * S, L.footH + 0.031 * S, L.rBase * 0.48);
  animGroup.add(ledBezel);

  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0072 * S, 1)));
  const ledMesh = markNamedPart(makeMesh('fan_power_led', ledGeo, matLed, false));
  ledMesh.position.set(0.078 * S, L.footH + 0.032 * S, L.rBase * 0.48);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Rear Strain-Relief Grommet & Power Cord Tail (back_34 detail)
  const grommetGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.010 * S, 0.016 * S], [0.006 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const grommet = makeMesh('fan_cord_grommet', grommetGeo, matDark);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0, L.footH + 0.020 * S, -L.rBase * 0.88);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.footH + 0.020 * S, -L.rBase * 0.94],
    [-0.015 * S, L.footH + 0.012 * S, -L.rBase * 1.18],
    [-0.055 * S, 0.009 * S, -L.rBase * 1.32],
    [-0.095 * S, 0.009 * S, -L.rBase * 1.15]
  ], 0.0055 * S, 12, 6, { capEnds: true });
  const cordMesh = makeMesh('fan_power_cord', cordGeo, matDark);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 2. Pedestal Column, Height Collar & Optional Rear Cord Cleats
  const colGeo = makeLatheProfile([
    [0, L.baseTopY - 0.012 * S],
    [L.rColBot * 1.25, L.baseTopY - 0.012 * S],
    [L.rColBot * 1.25, L.baseTopY + 0.012 * S],
    [L.rColBot, L.baseTopY + 0.022 * S],
    [L.rColBot * 0.92, L.baseTopY + L.colH * 0.48],
    [L.rColTop * 1.18, L.baseTopY + L.colH * 0.52],
    [L.rColTop, L.baseTopY + L.colH * 0.56],
    [L.rColTop, L.colTopY + 0.006 * S],
    [0, L.colTopY + 0.006 * S]
  ], 18);
  const colMesh = markNamedPart(makeMesh('fan_neck_column', colGeo, matBody));
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rColBot * 1.12, 0], [L.rColBot * 1.18, 0.012 * S], [L.rColBot * 1.12, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const collarMesh = makeMesh('fan_height_collar', collarGeo, matChrome);
  collarMesh.position.set(0, L.baseTopY + L.colH * 0.46, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const colThumbGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.007 * S, 0.018 * S], [0.014 * S, 0.022 * S], [0.014 * S, 0.030 * S], [0, 0.030 * S]
  ], 12);
  const colThumb = makeMesh('fan_collar_thumbscrew', colThumbGeo, matChrome);
  colThumb.rotation.z = -Math.PI * 0.5;
  colThumb.position.set(L.rColBot * 0.90, L.baseTopY + L.colH * 0.46 + 0.012 * S, 0);
  animGroup.add(colThumb);
  colThumbGeo.dispose();

  if (L.hasCarryHandle) {
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.024 * S, 0.003 * S, 1, 2.4));
    for (const [ci, cyFrac] of [[1, 0.24], [2, 0.72]]) {
      const cleat = makeMesh(`fan_cord_cleat_${ci}`, cleatGeo, matChrome);
      cleat.position.set(0, L.baseTopY + L.colH * cyFrac, -L.rColBot * 1.05);
      animGroup.add(cleat);
    }
    cleatGeo.dispose();
  }

  // 3. Oscillation Yaw Pivot (turret_yaw_pivot) & Yoke Fork
  const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.colTopY, 0], {
    role: 'oscillate_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 45] },
    idleMotion: { swayAmpDeg: 40, swayHz: 0.14 }
  }));

  const yokeBaseGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rColTop * 1.22, -0.006 * S], [L.rColTop * 1.28, 0.012 * S], [L.rColTop * 1.10, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const yokeBase = makeMesh('fan_yoke_collar', yokeBaseGeo, matChrome);
  turretYaw.add(yokeBase);
  yokeBaseGeo.dispose();

  const cheekPts = [
    [-0.016 * S, 0.006 * S], [0.016 * S, 0.006 * S],
    [0.014 * S, L.yokeH + 0.012 * S], [0, L.yokeH + 0.018 * S], [-0.014 * S, L.yokeH + 0.012 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`fan_yoke_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBody);
    cheek.position.set(sx * 0.024 * S, 0, 0);
    turretYaw.add(cheek);
  }
  cheekGeo.dispose();

  const tiltKnobGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.016 * S], [0.019 * S, 0.020 * S], [0.019 * S, 0.030 * S], [0.012 * S, 0.034 * S], [0, 0.034 * S]
  ], 14);
  const tiltKnob = markNamedPart(makeMesh('fan_tilt_lock_knob', tiltKnobGeo, matChrome));
  tiltKnob.rotation.z = -Math.PI * 0.5;
  tiltKnob.position.set(0.026 * S, L.yokeH, 0);
  turretYaw.add(tiltKnob);
  tiltKnobGeo.dispose();

  const tiltCapGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  const tiltCap = makeMesh('fan_tilt_cap_r', tiltCapGeo, matChrome);
  tiltCap.position.set(-0.030 * S, L.yokeH, 0);
  turretYaw.add(tiltCap);
  tiltCapGeo.dispose();

  // 4. Head Tilt Pivot (head_tilt_pivot -> head_tilt_offset), Bullet Motor & Gearbox
  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', turretYaw, [0, L.yokeH, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-22, 18] }
  }));
  const headTiltOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [-0.10, 0, 0] });

  const motorLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.042 * S, 0.036 * S, 0.006 * S, 1, 2.4));
  const motorLug = makeMesh('fan_motor_mount_lug', motorLugGeo, matBody);
  motorLug.position.set(0, 0.018 * S, 0);
  headTiltOffset.add(motorLug);
  motorLugGeo.dispose();

  const motorCenterY = 0.056 * S;
  const motorGeo = makeLatheProfile([
    [0, -L.motorBackLen],
    [L.rMotor * 0.34, -L.motorBackLen + 0.006 * S],
    [L.rMotor * 0.68, -L.motorBackLen + 0.026 * S],
    [L.rMotor * 0.92, -L.motorBackLen * 0.45],
    [L.rMotor, -0.005 * S],
    [L.rMotor * 0.96, L.motorFrontLen * 0.78],
    [L.rMotor * 0.78, L.motorFrontLen],
    [0, L.motorFrontLen]
  ], 24);
  const motorMesh = markNamedPart(makeMesh('fan_motor_housing', motorGeo, matBody));
  motorMesh.rotation.x = Math.PI * 0.5;
  motorMesh.position.set(0, motorCenterY, 0);
  headTiltOffset.add(motorMesh);
  motorGeo.dispose();

  // Rear cooling vent ribs (back_34 detail)
  for (let v = 0; v < 3; v++) {
    const vz = -0.028 * S - v * 0.024 * S;
    const vr = L.rMotor * (0.98 - v * 0.09);
    const ventRing = makeMesh(`fan_motor_vent_rib_${v + 1}`, new THREE.TorusGeometry(vr, 0.0035 * S, 6, 22), matChrome);
    ventRing.position.set(0, motorCenterY, vz);
    headTiltOffset.add(ventRing);
  }

  // Oscillation Clutch Pull-Pin (prismatic_slide on top of rear gearbox)
  const oscBossGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.012 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const oscBoss = makeMesh('fan_oscillate_boss', oscBossGeo, matBody);
  oscBoss.position.set(0, motorCenterY + L.rMotor * 0.72, -L.motorBackLen * 0.52);
  headTiltOffset.add(oscBoss);
  oscBossGeo.dispose();

  const oscKnobPivot = markNamedPart(mountPivotAtLocal('oscillate_knob_pivot', headTiltOffset, [0, motorCenterY + L.rMotor * 0.72 + 0.016 * S, -L.motorBackLen * 0.52], {
    role: 'oscillate_clutch',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, 0.018 * S] },
    defaultOpenRatio: 0
  }));
  const oscPinGeo = makeLatheProfile([
    [0, -0.008 * S], [0.0045 * S, -0.008 * S], [0.0045 * S, 0.016 * S],
    [0.012 * S, 0.019 * S], [0.012 * S, 0.028 * S], [0.009 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const oscPin = makeMesh('fan_oscillate_pin', oscPinGeo, matChrome);
  oscKnobPivot.add(oscPin);
  oscPinGeo.dispose();

  // Optional Top Chrome Carry Handle (structure knob)
  if (L.hasCarryHandle) {
    const handleGeo = makeTaperedTube([
      [-0.032 * S, motorCenterY + L.rMotor * 0.80, -0.012 * S],
      [-0.038 * S, motorCenterY + L.rMotor + 0.044 * S, -0.012 * S],
      [0, motorCenterY + L.rMotor + 0.056 * S, -0.012 * S],
      [0.038 * S, motorCenterY + L.rMotor + 0.044 * S, -0.012 * S],
      [0.032 * S, motorCenterY + L.rMotor * 0.80, -0.012 * S]
    ], 0.0055 * S, 16, 8, { capEnds: true });
    const handleMesh = markNamedPart(makeMesh('fan_carry_handle', handleGeo, matChrome));
    headTiltOffset.add(handleMesh);
    handleGeo.dispose();
  }

  // 5. Spinning Rotor Hub & Sculpted Clover Blades (rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', headTiltOffset, [0, motorCenterY, L.rotorZ], {
    role: 'fan_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 220, spinAxis: 'z' }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.034 * S],
    [0.009 * S, -0.034 * S],
    [0.009 * S, -0.012 * S],
    [L.rHub, -0.010 * S],
    [L.rHub, 0.008 * S],
    [L.rHub * 0.72, 0.022 * S],
    [0, 0.028 * S]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('fan_rotor_hub', hubGeo, matChrome));
  hubMesh.rotation.x = Math.PI * 0.5;
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const bladePts = [
    [-0.016 * S, L.rHub * 0.75],
    [0.016 * S, L.rHub * 0.75],
    [0.054 * S, L.rBladeTip * 0.62],
    [0.058 * S, L.rBladeTip * 0.88],
    [0.026 * S, L.rBladeTip],
    [-0.026 * S, L.rBladeTip],
    [-0.058 * S, L.rBladeTip * 0.88],
    [-0.054 * S, L.rBladeTip * 0.62]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.0042 * S, 0.0014 * S, {
    axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 1
  }));
  const bladeStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.rBladeTip * 0.34, 0.007 * S, 0.002 * S, 1, 2.4));

  for (let b = 0; b < L.bladeCount; b++) {
    const bAng = (b / L.bladeCount) * Math.PI * 2;
    const armGrp = makeGroup(`fan_blade_arm_${b + 1}`);
    armGrp.rotation.z = bAng;

    const bladeMesh = makeMesh(`fan_blade_${b + 1}`, bladeGeo, matBlade);
    bladeMesh.rotation.y = 0.40;
    armGrp.add(bladeMesh);

    const stemMesh = makeMesh(`fan_blade_stem_${b + 1}`, bladeStemGeo, matChrome);
    stemMesh.position.set(0, L.rHub * 0.95 + L.rBladeTip * 0.14, -0.003 * S);
    stemMesh.rotation.y = 0.40;
    armGrp.add(stemMesh);

    rotorPivot.add(armGrp);
  }
  bladeGeo.dispose();
  bladeStemGeo.dispose();

  // 6. Protective Wire Safety Cage, Spring Clips & Center Medallion
  const cageGroup = markNamedPart(makeGroup('fan_wire_cage'));
  cageGroup.position.set(0, motorCenterY, 0);
  headTiltOffset.add(cageGroup);

  // Outer Rolled Rim Hoop
  const rimHoop = makeMesh('fan_cage_outer_rim', new THREE.TorusGeometry(L.rCage, 0.0078 * S, 8, 32), matChrome);
  rimHoop.position.set(0, 0, L.cageMidZ);
  cageGroup.add(rimHoop);

  // Concentric Front & Rear Guard Rings
  const frontRingSpecs = [
    [L.rCage * 0.80, L.cageFrontZ - 0.006 * S],
    [L.rCage * 0.56, L.cageFrontZ + 0.001 * S],
    [L.rCage * 0.34, L.cageFrontZ + 0.005 * S]
  ];
  for (let r = 0; r < frontRingSpecs.length; r++) {
    const [rad, rz] = frontRingSpecs[r];
    const ring = makeMesh(`fan_cage_front_ring_${r + 1}`, new THREE.TorusGeometry(rad, 0.0034 * S, 6, 24), matChrome);
    ring.position.set(0, 0, rz);
    cageGroup.add(ring);
  }

  const rearRingSpecs = [
    [L.rCage * 0.80, L.cageRearZ + 0.008 * S],
    [L.rCage * 0.52, L.cageRearZ + 0.002 * S]
  ];
  for (let r = 0; r < rearRingSpecs.length; r++) {
    const [rad, rz] = rearRingSpecs[r];
    const ring = makeMesh(`fan_cage_rear_ring_${r + 1}`, new THREE.TorusGeometry(rad, 0.0034 * S, 6, 24), matChrome);
    ring.position.set(0, 0, rz);
    cageGroup.add(ring);
  }

  // 8 Curved Radial Wire Spokes bridging Rear Motor -> Outer Rim -> Front Medallion
  for (let s = 0; s < 8; s++) {
    const sAng = (s / 8) * Math.PI * 2;
    const ca = Math.cos(sAng);
    const sa = Math.sin(sAng);
    const spokePts = [
      [ca * L.rMotor * 0.72, sa * L.rMotor * 0.72, L.cageRearZ - 0.008 * S],
      [ca * L.rCage * 0.84, sa * L.rCage * 0.84, L.cageRearZ + 0.006 * S],
      [ca * L.rCage, sa * L.rCage, L.cageMidZ],
      [ca * L.rCage * 0.84, sa * L.rCage * 0.84, L.cageFrontZ - 0.005 * S],
      [ca * L.rMedallion * 0.78, sa * L.rMedallion * 0.78, L.cageFrontZ + 0.008 * S]
    ];
    const spokeGeo = makeTaperedTube(spokePts, 0.0036 * S, 10, 6, { capEnds: true });
    const spoke = makeMesh(`fan_cage_spoke_${s + 1}`, spokeGeo, matChrome);
    cageGroup.add(spoke);
    spokeGeo.dispose();
  }

  // 4 Chunky Perimeter Rim Clips (1.5x vinyl hardware accents)
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.022 * S, 0.0035 * S, 1, 2.4));
  for (let c = 0; c < 4; c++) {
    const cAng = (c * Math.PI * 0.5) + Math.PI * 0.25;
    const clip = makeMesh(`fan_cage_clip_${c + 1}`, clipGeo, matBlade);
    clip.position.set(Math.cos(cAng) * (L.rCage + 0.003 * S), Math.sin(cAng) * (L.rCage + 0.003 * S), L.cageMidZ);
    clip.rotation.z = cAng;
    cageGroup.add(clip);
  }
  clipGeo.dispose();

  // Front Center Badge Medallion & Circular Retro Decal
  const medallionGeo = makeLatheProfile([
    [0, L.cageFrontZ - 0.004 * S],
    [L.rMedallion * 0.92, L.cageFrontZ - 0.004 * S],
    [L.rMedallion, L.cageFrontZ + 0.006 * S],
    [L.rMedallion * 0.94, L.cageFrontZ + 0.016 * S],
    [0, L.cageFrontZ + 0.016 * S]
  ], 20);
  const medallionMesh = markNamedPart(makeMesh('fan_center_medallion', medallionGeo, matChrome));
  medallionMesh.rotation.x = Math.PI * 0.5;
  cageGroup.add(medallionMesh);
  medallionGeo.dispose();

  mountSurfaceDecal('fan_center_badge_decal', medallionMesh, matBadgeDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: cageGroup
  });

  // 7. Sockets & Analytical Colliders
  addSocket('vfx_airflow', headTiltOffset, [0, motorCenterY, L.cageFrontZ + 0.024 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.footH + 0.022 * S, L.rBase * 0.92], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseMesh, consoleMesh, colMesh], {
    name: 'col_fan_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([motorMesh, cageGroup], {
    name: 'col_fan_head',
    type: 'sphere',
    parentNode: headTiltOffset,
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