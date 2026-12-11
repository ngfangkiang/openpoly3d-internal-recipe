// Asset: rackmount_kvm_console | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// 1U/2U slide-out rackmount KVM console with telescopic rails, keyboard/trackball deck, flip-up LCD display, and rear cable arm.

export const meta = {
  id: 'rackmount_kvm_console',
  name: 'Rackmount KVM Console',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_terminal', 'customizable_colorway'],
  sceneTags: ['server', 'kvm', 'rackmount', 'console', 'terminal', 'retro_tech', 'datacenter'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Keyboard palm-rest surface for small diagnostic dongles, USB drives, or status badges',
    top_stack: 'Top outer surface of the closed LCD lid for stacking rack gear or documentation',
    slot_1: 'Rear KVM bulkhead port anchor for server rack umbilical cables or conduits'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'datacenter_slate',
      options: ['datacenter_slate', 'industrial_beige', 'cyber_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.64,
      max: 0.92,
      step: 0.04
    },
    hasRearCableArm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Datacenter Slate Open',
      values: { colorway: 'datacenter_slate', accentColor: '', consoleWidth: 0.76, hasRearCableArm: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stowed Compact 1U',
      values: { colorway: 'industrial_beige', accentColor: '', consoleWidth: 0.64, hasRearCableArm: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Console Fully Extended',
      values: { colorway: 'datacenter_slate', accentColor: '#FF9E2C', consoleWidth: 0.92, hasRearCableArm: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Telemetry',
      values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', consoleWidth: 0.80, hasRearCableArm: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Beige Mid-Open',
      values: { colorway: 'industrial_beige', accentColor: '#3FB950', consoleWidth: 0.84, hasRearCableArm: false, openAmount: 0.55, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'server_rack_cabinet',
    'network_patch_panel',
    'ups_battery_unit',
    'diagnostic_oscilloscope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['datacenter_slate', 'industrial_beige', 'cyber_obsidian'], 'datacenter_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.64, 0.92, 0.76);
  const hasRearCableArm = options.hasRearCableArm !== undefined ? Boolean(options.hasRearCableArm) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasRearCableArm, openAmount, nightMode, scale: scaleVal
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
    datacenter_slate: {
      chassis: '#3D4552',
      trim: '#252A33',
      steel: '#B2BECB',
      keycap: '#313844',
      keyAccent: '#D97B29',
      latch: '#2F6FD6',
      led: '#00E5FF',
      screenBg: '#091B24'
    },
    industrial_beige: {
      chassis: '#C8BFA8',
      trim: '#4A463E',
      steel: '#A7B0B9',
      keycap: '#DFD8C8',
      keyAccent: '#C94B3B',
      latch: '#3B7A57',
      led: '#3FB950',
      screenBg: '#0A1E14'
    },
    cyber_obsidian: {
      chassis: '#282C36',
      trim: '#191C22',
      steel: '#8D99AE',
      keycap: '#232730',
      keyAccent: '#FF3B6B',
      latch: '#00A8CC',
      led: '#00E5FF',
      screenBg: '#0A1024'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.datacenter_slate;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const chassisW = consoleWidth * S;
  const chassisH = 0.098 * S;
  const chassisD = 0.56 * S;
  const footH = 0.014 * S;
  const railW = 0.032 * S;
  const earW = 0.048 * S;
  const earThick = 0.014 * S;
  const rearBayD = 0.14 * S;
  const trayW = chassisW - railW * 2 - 0.016 * S;
  const trayH = 0.046 * S;
  const trayD = 0.40 * S;
  const trayBaseY = footH + 0.014 * S;
  const trayRestZ = 0.068 * S;
  const maxSlideZ = 0.30 * S;
  const lidW = trayW - 0.014 * S;
  const lidD = trayD - 0.032 * S;
  const lidThick = 0.028 * S;
  const lidHingeY = trayH + 0.004 * S;
  const lidHingeZ = -trayD * 0.44;
  const rTrackball = 0.022 * S;
  const rThumb = 0.012 * S;
  const rHinge = 0.014 * S;
  const rCable = 0.011 * S;
  const slideRatio = clamp(openAmount / 0.45, 0.0, 1.0, 1.0);
  const lidRatio = clamp((openAmount - 0.35) / 0.65, 0.0, 1.0, 0.6);
  const lidOpenRad = lidRatio * 1.68;

  const L = strictLayout({
    S, chassisW, chassisH, chassisD, footH, railW, earW, earThick, rearBayD,
    trayW, trayH, trayD, trayBaseY, trayRestZ, maxSlideZ,
    lidW, lidD, lidThick, lidHingeY, lidHingeZ,
    rTrackball, rThumb, rHinge, rCable, slideRatio, lidRatio, lidOpenRad, hasRearCableArm
  });

  const sm = roleProfile.smoothness || 2.45;
  const matChassis = makeMat('mat_kvm_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.50,
    metalness: 0.36,
    hdrMetalness: 0.64,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_kvm_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matKeycap = makeMat('mat_kvm_keycap', 'secondary_trim', {
    color: pal.keycap,
    roughness: 0.66,
    metalness: 0.06
  });
  const matSteel = makeMat('mat_kvm_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_kvm_brass', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matKeyAccent = makeMat('mat_kvm_key_accent', 'cloth_accent', {
    color: pal.keyAccent,
    roughness: 0.44,
    metalness: 0.06
  });
  const matLatch = makeMat('mat_kvm_latch', 'cloth_accent', {
    color: pal.latch,
    roughness: 0.42,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_kvm_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.16,
    depthWrite: false
  });
  const matLed = makeMat('mat_kvm_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.50 : 0.32,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matLedAmber = makeMat('mat_kvm_led_amber', 'emissive_core', {
    color: '#FF9E2C',
    roughness: 0.14,
    metalness: 0.10,
    emissive: '#FF9E2C',
    emissiveIntensity: nightMode ? 1.30 : 0.26,
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: 0.26,
    nightEmissive: '#FF9E2C',
    nightEmissiveIntensity: 1.30
  });

  const matScreenDecal = makeCanvasDecal('mat_kvm_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = ledHex;
    ctx2d.fillRect(18, 18, w - 36, 30);
    ctx2d.fillStyle = '#09131A';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('RACK KVM-08 // NODE TELEMETRY CONSOLE', 28, 39, w - 56);
    ctx2d.fillStyle = '#CFEFFF';
    ctx2d.font = '15px monospace';
    const lines = [
      'PORT [01] CORE-GW-01   ONLINE   28C  LOAD 0.42',
      'PORT [02] AUTH-SRV-02  ONLINE   31C  LOAD 0.65',
      'PORT [03] STORAGE-NAS  ONLINE   34C  LOAD 0.51',
      'PORT [04] DB-PROD-01 * ACTIVE   39C  LOAD 1.28',
      'PORT [05] BACKUP-NODE  STANDBY  24C  LOAD 0.08'
    ];
    for (let i = 0; i < lines.length; i++) {
      if (i === 3) {
        ctx2d.fillStyle = 'rgba(0,229,255,0.20)';
        ctx2d.fillRect(22, 62 + i * 26, w - 44, 22);
        ctx2d.fillStyle = '#FFFFFF';
      } else {
        ctx2d.fillStyle = '#9ED8EB';
      }
      ctx2d.fillText(lines[i], 28, 78 + i * 26, w - 56);
    }
    ctx2d.fillStyle = '#1B3644';
    ctx2d.fillRect(24, h - 46, w - 48, 22);
    ctx2d.fillStyle = ledHex;
    ctx2d.fillRect(28, h - 42, (w - 56) * 0.68, 14);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillText('F1:OSD  F2:SCAN  F8:LOCK  CTRL+ALT+K:SWITCH', 28, h - 54, w - 56);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.22,
    metalness: 0.05,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.15 : 0.34,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.34,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRearDecal = makeCanvasDecal('mat_kvm_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C7A89';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('KVM PORTS 1-8  |  CONSOLE VGA/USB  |  AC 100-240V', 18, 38, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('CAUTION: DUAL RAIL LOCKS ENGAGED BEFORE SERVICE', 18, 72, w - 36);
  }, {
    width: 512,
    height: 96,
    transparent: false,
    roughness: 0.56,
    metalness: 0.12
  });

  const matBadgeDecal = makeCanvasDecal('mat_kvm_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B2BECB';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('KVM-1U RACK CONSOLE', 18, 39, w - 36);
  }, {
    width: 256,
    height: 64,
    transparent: false,
    roughness: 0.36,
    metalness: 0.24
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.datacenter_slate;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_kvm_chassis) matByName.mat_kvm_chassis.color.set(p.chassis);
    if (matByName.mat_kvm_trim) matByName.mat_kvm_trim.color.set(p.trim);
    if (matByName.mat_kvm_keycap) matByName.mat_kvm_keycap.color.set(p.keycap);
    if (matByName.mat_kvm_steel) matByName.mat_kvm_steel.color.set(p.steel);
    if (matByName.mat_kvm_key_accent) matByName.mat_kvm_key_accent.color.set(p.keyAccent);
    if (matByName.mat_kvm_latch) matByName.mat_kvm_latch.color.set(p.latch);
    if (matByName.mat_kvm_led) {
      matByName.mat_kvm_led.color.set(lHex);
      setDayEmissive(matByName.mat_kvm_led, lHex, 0.32);
      setNightEmissive(matByName.mat_kvm_led, lHex, 1.50);
    }
    if (matByName.mat_kvm_led_amber) {
      setDayEmissive(matByName.mat_kvm_led_amber, '#FF9E2C', 0.26);
      setNightEmissive(matByName.mat_kvm_led_amber, '#FF9E2C', 1.30);
    }
    if (matByName.mat_kvm_screen_decal) {
      setDayEmissive(matByName.mat_kvm_screen_decal, lHex, 0.34);
      setNightEmissive(matByName.mat_kvm_screen_decal, lHex, 1.15);
    }
  });

  // ---- 1. Outer Stationary Rackmount Frame, Slide Rails & Rear KVM Switch Bay ----
  const outerGroup = makeGroup('kvm_outer_frame');
  animGroup.add(outerGroup);

  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, 0.016 * S, L.chassisD, 0.005 * S, 2, sm));
  const basePlate = markNamedPart(makeMesh('kvm_base_plate', basePlateGeo, matChassis));
  basePlate.position.set(0, L.footH + 0.008 * S, 0);
  outerGroup.add(basePlate);
  basePlateGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.005 * S], [0.019 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`kvm_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.chassisW * 0.5 - 0.048 * S), 0, sz * (L.chassisD * 0.5 - 0.052 * S));
      outerGroup.add(foot);
    }
  }
  footGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.chassisH, L.chassisD, 0.006 * S, 2, sm));
  const railTrackGeo = makeRoundedBox(0.010 * S, 0.026 * S, L.chassisD * 0.94, 0.003 * S, 1, sm);
  const earShape = [
    [-L.earW * 0.5, -L.chassisH * 0.5],
    [L.earW * 0.5, -L.chassisH * 0.5],
    [L.earW * 0.5, L.chassisH * 0.5],
    [-L.earW * 0.5, L.chassisH * 0.5]
  ];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earShape, L.earThick, 0.003 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const thumbGeo = makeLatheProfile([
    [0, 0], [L.rThumb * 0.55, 0], [L.rThumb * 0.55, 0.010 * S],
    [L.rThumb, 0.012 * S], [L.rThumb, 0.024 * S], [L.rThumb * 0.78, 0.028 * S], [0, 0.028 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const railX = sx * (L.chassisW * 0.5 - L.railW * 0.5);
    const rail = markNamedPart(makeMesh(`kvm_rail_outer_${tag}`, railGeo, matChassis));
    rail.position.set(railX, L.footH + L.chassisH * 0.5, 0);
    outerGroup.add(rail);

    const track = makeMesh(`kvm_rail_track_${tag}`, railTrackGeo, matSteel);
    track.position.set(sx * (L.chassisW * 0.5 + 0.002 * S), L.footH + L.chassisH * 0.5, 0);
    outerGroup.add(track);

    const ear = markNamedPart(makeMesh(`kvm_rack_ear_${tag}`, earGeo, matSteel));
    ear.position.set(sx * (L.chassisW * 0.5 + L.earW * 0.42), L.footH + L.chassisH * 0.5, L.chassisD * 0.5 - L.earThick * 0.5);
    outerGroup.add(ear);

    for (const [ti, ty] of [[1, L.chassisH * 0.26], [2, -L.chassisH * 0.26]]) {
      const screw = makeMesh(`kvm_thumbscrew_${tag}_${ti}`, thumbGeo, matSteel);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(sx * (L.chassisW * 0.5 + L.earW * 0.48), L.footH + L.chassisH * 0.5 + ty, L.chassisD * 0.5 + 0.002 * S);
      outerGroup.add(screw);
    }
  }
  railGeo.dispose(); railTrackGeo.dispose(); earGeo.dispose(); thumbGeo.dispose();

  const rearBayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - L.railW * 1.6, L.chassisH, L.rearBayD, 0.006 * S, 2, sm));
  const rearBay = markNamedPart(makeMesh('kvm_rear_switch_bay', rearBayGeo, matChassis));
  rearBay.position.set(0, L.footH + L.chassisH * 0.5, -L.chassisD * 0.5 + L.rearBayD * 0.5);
  outerGroup.add(rearBay);
  rearBayGeo.dispose();

  const portBankW = (L.chassisW - L.railW * 2.4) * 0.56;
  const portBankGeo = makeRecessedPanel(portBankW, L.chassisH * 0.58, 0.018 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const portBank = makeMesh('kvm_rear_port_bank', portBankGeo, matTrim);
  portBank.position.set(-L.chassisW * 0.14, L.footH + L.chassisH * 0.46, -L.chassisD * 0.5 - 0.004 * S);
  outerGroup.add(portBank);
  portBankGeo.dispose();

  const portGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.012 * S, 0.002 * S, 1, sm);
  const portCount = 6;
  const portSpan = portBankW * 0.80;
  for (let i = 0; i < portCount; i++) {
    const px = -L.chassisW * 0.14 - portSpan * 0.5 + (portSpan / (portCount - 1)) * i;
    const pMesh = makeMesh(`kvm_rear_port_${i + 1}`, portGeo, i % 2 === 0 ? matBrass : matSteel);
    pMesh.position.set(px, L.footH + L.chassisH * 0.46, -L.chassisD * 0.5 - 0.006 * S);
    outerGroup.add(pMesh);
  }
  portGeo.dispose();

  const iecGeo = makeRecessedPanel(0.068 * S, 0.044 * S, 0.018 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const iecMesh = makeMesh('kvm_rear_iec_inlet', iecGeo, matTrim);
  iecMesh.position.set(L.chassisW * 0.30, L.footH + L.chassisH * 0.48, -L.chassisD * 0.5 - 0.004 * S);
  outerGroup.add(iecMesh);
  iecGeo.dispose();

  const fanGrilleGeo = makeRoundedBox(0.088 * S, 0.010 * S, 0.008 * S, 0.002 * S, 1, sm);
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`kvm_rear_vent_${i + 1}`, fanGrilleGeo, matSteel);
    slat.position.set(L.chassisW * 0.16, L.footH + L.chassisH * (0.30 + i * 0.18), -L.chassisD * 0.5 - 0.004 * S);
    outerGroup.add(slat);
  }
  fanGrilleGeo.dispose();

  mountSurfaceDecal('kvm_rear_port_label', rearBay, matRearDecal, [L.chassisW * 0.72, 0.022 * S], {
    face: '-z',
    offsetUV: [0, 0.032 * S],
    surfaceOffset: 0.0045 * S,
    parent: outerGroup
  });

  if (L.hasRearCableArm) {
    const armY = L.footH + L.chassisH * 0.5;
    const p0 = [-L.chassisW * 0.34, armY, -L.chassisD * 0.5];
    const p1 = [-L.chassisW * 0.18, armY, -L.chassisD * 0.5 - 0.11 * S];
    const p2 = [L.chassisW * 0.24, armY, -L.chassisD * 0.5 - 0.11 * S];
    const p3 = [L.chassisW * 0.36, armY, -L.chassisD * 0.5];

    makeStrutBetween('kvm_cable_arm_seg_1', p0, p1, [0.010 * S, 0.010 * S], matSteel, { parent: outerGroup, embed: 0.010 * S });
    makeStrutBetween('kvm_cable_arm_seg_2', p1, p2, [0.011 * S, 0.011 * S], matSteel, { parent: outerGroup, embed: 0.010 * S });
    makeStrutBetween('kvm_cable_arm_seg_3', p2, p3, [0.010 * S, 0.010 * S], matSteel, { parent: outerGroup, embed: 0.010 * S });

    const elbowGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.034 * S, 10);
    for (const [ei, ep] of [[1, p1], [2, p2]]) {
      const elbow = makeMesh(`kvm_cable_arm_joint_${ei}`, elbowGeo, matChassis);
      elbow.position.set(ep[0], ep[1], ep[2]);
      outerGroup.add(elbow);
    }
    elbowGeo.dispose();

    const cablePts = [
      [-L.chassisW * 0.22, armY + 0.012 * S, -L.chassisD * 0.5 + 0.01 * S],
      [-L.chassisW * 0.16, armY + 0.016 * S, -L.chassisD * 0.5 - 0.095 * S],
      [0, armY + 0.018 * S, -L.chassisD * 0.5 - 0.105 * S],
      [L.chassisW * 0.22, armY + 0.016 * S, -L.chassisD * 0.5 - 0.095 * S],
      [L.chassisW * 0.28, armY + 0.010 * S, -L.chassisD * 0.5 + 0.01 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, L.rCable, 18, 8, { profile: 'round' });
    const cableMesh = markNamedPart(makeMesh('kvm_rear_cable_bundle', cableGeo, matTrim));
    outerGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // ---- 2. Prismatic Sliding Console Tray (`tray_slide_pivot`) ----
  const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [0, L.trayBaseY, L.trayRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.maxSlideZ] },
    defaultOpenRatio: L.slideRatio
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'tray_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, L.slideRatio * L.maxSlideZ]
  });

  const trayDeckGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.024 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' });
  const trayDeck = markNamedPart(makeMesh('kvm_sliding_tray', trayDeckGeo, matChassis));
  trayDeck.position.set(0, L.trayH * 0.5, 0);
  trayOffset.add(trayDeck);
  trayDeckGeo.dispose();

  const innerRailGeo = makeRoundedBox(0.012 * S, 0.022 * S, L.trayD + 0.12 * S, 0.003 * S, 1, sm);
  for (const sx of [-1, 1]) {
    const innerRail = makeMesh(`kvm_inner_slide_rail_${sx > 0 ? 'l' : 'r'}`, innerRailGeo, matSteel);
    innerRail.position.set(sx * (L.trayW * 0.5 + 0.004 * S), L.trayH * 0.5, -0.05 * S);
    trayOffset.add(innerRail);
  }
  innerRailGeo.dispose();

  // Front ergonomic pull handle + quick-release latches
  const handleW = L.trayW * 0.42;
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleW, 0.018 * S, 0.016 * S, 0.005 * S, 2, sm));
  const handleBar = markNamedPart(makeMesh('kvm_front_pull_handle', handleBarGeo, matSteel));
  handleBar.position.set(0, L.trayH * 0.52, L.trayD * 0.5 + 0.032 * S);
  trayOffset.add(handleBar);
  handleBarGeo.dispose();

  for (const sx of [-1, 1]) {
    const hx = sx * (handleW * 0.5 - 0.012 * S);
    makeStrutBetween(
      `kvm_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [hx, L.trayH * 0.52, L.trayD * 0.5 - 0.006 * S],
      [hx, L.trayH * 0.52, L.trayD * 0.5 + 0.030 * S],
      [0.008 * S, 0.008 * S],
      matSteel,
      { parent: trayOffset, embed: 0.006 * S }
    );
  }

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, sm));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`kvm_release_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matLatch);
    latch.position.set(sx * (L.trayW * 0.38), L.trayH * 0.52, L.trayD * 0.5 + 0.006 * S);
    trayOffset.add(latch);
  }
  latchGeo.dispose();

  // Tactile mechanical keyboard array + palm rest + trackball + touchpad
  const kbBaseY = L.trayH - 0.010 * S;
  const kbW = L.trayW * 0.68;
  const kbCenterX = -L.trayW * 0.10;
  const rowZList = [-0.118 * S, -0.088 * S, -0.058 * S, -0.028 * S, 0.002 * S];
  const rowGeo = makeRoundedBox(kbW, 0.011 * S, 0.021 * S, 0.003 * S, 1, sm);
  for (let r = 0; r < rowZList.length; r++) {
    const kRow = makeMesh(`kvm_key_row_${r + 1}`, rowGeo, matKeycap);
    kRow.position.set(kbCenterX, kbBaseY + 0.006 * S, rowZList[r]);
    trayOffset.add(kRow);
  }
  rowGeo.dispose();

  const escGeo = makeRoundedBox(0.032 * S, 0.013 * S, 0.022 * S, 0.003 * S, 1, sm);
  const escKey = makeMesh('kvm_key_esc', escGeo, matKeyAccent);
  escKey.position.set(kbCenterX - kbW * 0.5 + 0.018 * S, kbBaseY + 0.008 * S, rowZList[0]);
  trayOffset.add(escKey);
  escGeo.dispose();

  const enterGeo = makeRoundedBox(0.048 * S, 0.013 * S, 0.022 * S, 0.003 * S, 1, sm);
  const enterKey = makeMesh('kvm_key_enter', enterGeo, matKeyAccent);
  enterKey.position.set(kbCenterX + kbW * 0.5 - 0.026 * S, kbBaseY + 0.008 * S, rowZList[2]);
  trayOffset.add(enterKey);
  enterGeo.dispose();

  const spaceGeo = makeRoundedBox(kbW * 0.44, 0.013 * S, 0.022 * S, 0.003 * S, 1, sm);
  const spaceKey = makeMesh('kvm_key_space', spaceGeo, matTrim);
  spaceKey.position.set(kbCenterX - 0.02 * S, kbBaseY + 0.008 * S, 0.032 * S);
  trayOffset.add(spaceKey);
  spaceGeo.dispose();

  const numpadGeo = makeRoundedBox(L.trayW * 0.16, 0.011 * S, 0.135 * S, 0.003 * S, 1, sm);
  const numpad = makeMesh('kvm_numpad_block', numpadGeo, matKeycap);
  numpad.position.set(L.trayW * 0.34, kbBaseY + 0.006 * S, -0.056 * S);
  trayOffset.add(numpad);
  numpadGeo.dispose();

  const padW = L.trayW * 0.28;
  const padD = 0.088 * S;
  const touchpadGeo = makeRecessedPanel(padW, 0.010 * S, padD, 0.007 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' });
  const touchpad = markNamedPart(makeMesh('kvm_touchpad', touchpadGeo, matTrim));
  touchpad.position.set(-0.04 * S, L.trayH - 0.004 * S, 0.118 * S);
  trayOffset.add(touchpad);
  touchpadGeo.dispose();

  const clickBtnGeo = makeRoundedBox(padW * 0.44, 0.009 * S, 0.018 * S, 0.002 * S, 1, sm);
  for (const sx of [-1, 1]) {
    const btn = makeMesh(`kvm_touchpad_btn_${sx > 0 ? 'l' : 'r'}`, clickBtnGeo, matKeycap);
    btn.position.set(-0.04 * S + sx * (padW * 0.24), L.trayH - 0.001 * S, 0.170 * S);
    trayOffset.add(btn);
  }
  clickBtnGeo.dispose();

  // Industrial optical trackball module on right palm-rest
  const tbX = L.trayW * 0.31;
  const tbZ = 0.114 * S;
  const tbCollarGeo = makeLatheProfile([
    [0, 0], [L.rTrackball * 1.48, 0], [L.rTrackball * 1.48, 0.010 * S],
    [L.rTrackball * 1.22, 0.016 * S], [L.rTrackball * 0.92, 0.014 * S], [0, 0.008 * S]
  ], 16);
  const tbCollar = makeMesh('kvm_trackball_collar', tbCollarGeo, matTrim);
  tbCollar.position.set(tbX, L.trayH - 0.008 * S, tbZ);
  trayOffset.add(tbCollar);
  tbCollarGeo.dispose();

  const tbSphere = markNamedPart(makeMesh('kvm_trackball_sphere', new THREE.SphereGeometry(L.rTrackball, 14, 10), matKeyAccent));
  tbSphere.position.set(tbX, L.trayH + 0.004 * S, tbZ);
  trayOffset.add(tbSphere);

  // Status LED strip on upper-right tray deck
  const ledGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 8);
  for (let i = 0; i < 4; i++) {
    const led = makeMesh(`kvm_deck_led_${i + 1}`, ledGeo, i === 2 ? matLedAmber : matLed, false);
    led.position.set(L.trayW * 0.24 + i * 0.022 * S, L.trayH - 0.002 * S, -0.156 * S);
    trayOffset.add(led);
  }
  ledGeo.dispose();

  // ---- 3. Hinged Flip-Up LCD Monitor Lid (`lid_pivot` -> `lid_open_offset`) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', trayOffset, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: L.lidRatio
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-L.lidOpenRad, 0, 0],
    pos: [0, 0, 0]
  });

  const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.068 * S, 12);
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`kvm_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matSteel);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sx * (L.lidW * 0.34), 0, 0);
    trayOffset.add(hinge);
  }
  hingeGeo.dispose();

  const lidShellGeo = makeRecessedPanel(L.lidW, L.lidThick, L.lidD, 0.028 * S, 0.010 * S, 0.006 * S, { upAxis: '-y' });
  const lidShell = markNamedPart(makeMesh('kvm_lcd_lid', lidShellGeo, matChassis));
  lidShell.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  // Outer back reinforcement ribs on LCD lid (+Y when closed, -Z when open -> great back_34 & top_down detail)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.84, 0.008 * S, 0.026 * S, 0.003 * S, 1, sm));
  for (const [ri, rz] of [[1, L.lidD * 0.24], [2, L.lidD * 0.76]]) {
    const rib = makeMesh(`kvm_lid_back_rib_${ri}`, ribGeo, matTrim);
    rib.position.set(0, L.lidThick + 0.002 * S, rz);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  mountSurfaceDecal('kvm_lid_top_badge', lidShell, matBadgeDecal, [0.22 * S, 0.055 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Recessed LCD Screen Backing Plate (local +Z oriented toward lid -Y so open lid faces +Z operator right-side-up)
  const screenW = L.lidW - 0.072 * S;
  const screenH = L.lidD - 0.076 * S;
  const screenPlateGeo = makeRoundedBox(screenW, screenH, 0.006 * S, 0.002 * S, 1, sm);
  const screenPlate = markNamedPart(makeMesh('kvm_lcd_screen_plate', screenPlateGeo, matTrim));
  screenPlate.rotation.x = Math.PI * 0.5;
  screenPlate.position.set(0, 0.009 * S, L.lidD * 0.5 + 0.006 * S);
  lidOffset.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('kvm_lcd_telemetry_ui', screenPlate, matScreenDecal, [screenW * 0.96, screenH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  const screenGlassGeo = makeRoundedBox(screenW * 0.98, 0.003 * S, screenH * 0.96, 0.001 * S, 1, sm);
  const screenGlass = makeMesh('kvm_lcd_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, 0.003 * S, L.lidD * 0.5 + 0.006 * S);
  lidOffset.add(screenGlass);
  screenGlassGeo.dispose();

  // OSD bezel buttons + power LED along bottom chin of LCD lid
  const osdGeo = makeRoundedBox(0.018 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, sm);
  for (let i = 0; i < 4; i++) {
    const osd = makeMesh(`kvm_osd_btn_${i + 1}`, osdGeo, matSteel);
    osd.position.set(L.lidW * 0.14 + i * 0.026 * S, 0.001 * S, 0.022 * S);
    lidOffset.add(osd);
  }
  osdGeo.dispose();

  const bezelLed = makeMesh('kvm_bezel_pwr_led', new THREE.SphereGeometry(0.005 * S, 8, 6), matLed, false);
  bezelLed.position.set(-L.lidW * 0.36, 0.001 * S, 0.022 * S);
  lidOffset.add(bezelLed);

  // ---- 4. Standard Sockets & Analytical Colliders ----
  addSocket('interior_socket', trayOffset, [0, L.trayH + 0.006 * S, 0.118 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.004 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.chassisH * 0.5, -L.chassisD * 0.5 - 0.010 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(outerGroup, {
    name: 'col_kvm_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(trayOffset, {
    name: 'col_kvm_tray',
    type: 'box',
    parentNode: trayOffset,
    layer: 'mechanism'
  });
  addAutoCollider(lidOffset, {
    name: 'col_kvm_lid',
    type: 'box',
    parentNode: lidOffset,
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