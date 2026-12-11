// Asset: office_monitor_arm | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'office_monitor_arm',
  name: 'Office Monitor Arm',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_mount', 'articulated_arm', 'vesa_display_mount', 'customizable_colorway'],
  sceneTags: ['office', 'monitor_arm', 'ergonomic', 'workstation', 'vesa', 'desk_mount', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    monitor_slot: 'Primary VESA 75/100mm quick-release plate facing +Z for mounting a workstation monitor',
    top_stack: 'Pedestal cap surface for small desk accessories or status indicators',
    interior_socket: 'Rear clamp cable channel for routing display and power cords'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'space_gray',
      options: ['space_gray', 'arctic_white', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    armConfiguration: {
      type: 'select',
      group: 'structure',
      default: 'single_arm',
      options: ['single_arm', 'dual_arm']
    },
    hasUsbHub: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Space Gray Pro Arm',
      values: {
        colorway: 'space_gray',
        accentColor: '',
        armReach: 0.48,
        armConfiguration: 'single_arm',
        hasUsbHub: true,
        openAmount: 0.2,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Desk Arm',
      values: {
        colorway: 'arctic_white',
        accentColor: '',
        armReach: 0.38,
        armConfiguration: 'single_arm',
        hasUsbHub: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Dual Studio Command Arm',
      values: {
        colorway: 'matte_obsidian',
        accentColor: '',
        armReach: 0.62,
        armConfiguration: 'dual_arm',
        hasUsbHub: true,
        openAmount: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Late Night Creator Rig',
      values: {
        colorway: 'matte_obsidian',
        accentColor: '#00E5FF',
        armReach: 0.52,
        armConfiguration: 'single_arm',
        hasUsbHub: true,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Dual Minimalist Arm',
      values: {
        colorway: 'arctic_white',
        accentColor: '#FF9E2C',
        armReach: 0.54,
        armConfiguration: 'dual_arm',
        hasUsbHub: false,
        openAmount: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'ultrawide_office_monitor',
    'ergonomic_standing_desk',
    'mechanical_desk_keyboard',
    'under_desk_cable_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeStrutBetween, buildTelescopingPiston, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['space_gray', 'arctic_white', 'matte_obsidian'], 'space_gray');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.38, 0.62, 0.48);
  const armConfiguration = pick(options.armConfiguration, ['single_arm', 'dual_arm'], 'single_arm');
  const hasUsbHub = options.hasUsbHub !== undefined ? Boolean(options.hasUsbHub) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, armReach, armConfiguration, hasUsbHub, openAmount, nightMode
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
    space_gray:     { body: '#7C8594', trim: '#2E343E', dark: '#3A414D', chrome: '#CFD8E3', rubber: '#22262E', glow: '#00E5FF' },
    arctic_white:   { body: '#E6EBF2', trim: '#B5C0CE', dark: '#545E6E', chrome: '#D8E2EC', rubber: '#3A414A', glow: '#2F6FD6' },
    matte_obsidian: { body: '#2C313A', trim: '#1E222A', dark: '#464E5C', chrome: '#B8C4D0', rubber: '#181B20', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.space_gray;
  const glowHex = resolveHex(accentColor, pal.glow);

  const isDual = armConfiguration === 'dual_arm';
  const sm = clamp(roleProfile.smoothness, 2.2, 2.65, 2.55);
  const seg = Math.max(2, roleProfile.bevelSegments || 2);

  const L = strictLayout({
    sm,
    seg,
    isDual: isDual ? 1 : 0,
    hasUsbHub: hasUsbHub ? 1 : 0,
    padH: 0.006,
    baseW: isDual ? 0.168 : 0.128,
    baseD: 0.136,
    baseH: 0.028,
    colH: 0.092,
    rColBot: 0.036,
    rColTop: 0.029,
    colTopY: 0.126,
    yokeHalfX: isDual ? 0.064 : 0.0,
    yokeH: isDual ? 0.030 : 0.0,
    armMountY: isDual ? 0.150 : 0.126,
    lowerLen: armReach * 0.46,
    lowerRiseY: 0.048,
    lowerW: 0.042,
    lowerH: 0.036,
    upperLen: armReach * 0.54,
    upperRiseY: 0.168,
    upperW: 0.046,
    upperH: 0.044,
    rKnuckle: 0.026,
    rPin: 0.013,
    vesaSize: 0.114,
    vesaThick: 0.010,
    vesaOffsetZ: 0.056,
    rScrew: 0.0065
  });

  const matBody = makeMat('mat_arm_body', 'primary_surface', {
    color: pal.body, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_arm_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.04, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_arm_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matDarkMetal = makeMat('mat_arm_dark_metal', 'metal_hardware', {
    color: pal.dark, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matChrome = makeMat('mat_arm_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGlow = makeMat('mat_arm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_tension_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#202630';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#9BA7B8';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, Math.PI * 0.85, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6EBF2';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('-', cx - r * 0.48, cy + r * 0.42, 32);
    ctx2d.fillText('+', cx + r * 0.48, cy + r * 0.42, 32);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.22 });

  const matVesaDecal = makeCanvasDecal('mat_vesa_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8A96A8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VESA 75/100', w * 0.5, h * 0.38, w - 30);
    ctx2d.fillStyle = '#9BA7B8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MAX 12KG · GAS', w * 0.5, h * 0.68, w - 30);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });

  const matUsbDecal = makeCanvasDecal('mat_usb_hub_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#0D1014';
    ctx2d.strokeStyle = '#9BA7B8';
    ctx2d.lineWidth = 4;
    ctx2d.fillRect(28, 36, 54, 26);
    ctx2d.strokeRect(28, 36, 54, 26);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(34, 44, 42, 8);
    ctx2d.fillStyle = '#0D1014';
    ctx2d.fillRect(102, 36, 54, 26);
    ctx2d.strokeRect(102, 36, 54, 26);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(108, 44, 42, 8);
    ctx2d.fillStyle = '#0D1014';
    ctx2d.beginPath();
    ctx2d.roundRect(178, 39, 44, 20, 10);
    ctx2d.fill();
    ctx2d.stroke();
    ctx2d.fillStyle = '#C8D4E2';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('USB 3.2   ·   PD-C', w * 0.5, 92, w - 24);
  }, { width: 256, height: 112, roughness: 0.38, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.space_gray;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_arm_body) matByName.mat_arm_body.color.set(p.body);
    if (matByName.mat_arm_trim) matByName.mat_arm_trim.color.set(p.trim);
    if (matByName.mat_arm_dark_metal) matByName.mat_arm_dark_metal.color.set(p.dark);
    if (matByName.mat_arm_chrome) matByName.mat_arm_chrome.color.set(p.chrome);
    if (matByName.mat_arm_rubber) matByName.mat_arm_rubber.color.set(p.rubber);
    if (matByName.mat_arm_glow) {
      matByName.mat_arm_glow.color.set(g);
      setDayEmissive(matByName.mat_arm_glow, g, 0.22);
      setNightEmissive(matByName.mat_arm_glow, g, 1.45);
    }
  });

  // ---- Primary Base & C-Clamp Pedestal ----
  const padGeo = makeRoundedBox(L.baseW + 0.008, L.padH, L.baseD + 0.008, 0.003, 1, L.sm);
  const basePad = makeMesh('clamp_rubber_pad', padGeo, matRubber);
  basePad.position.set(0, L.padH * 0.5, 0);
  animGroup.add(basePad);
  padGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.009, L.seg, L.sm));
  const basePlinth = markNamedPart(makeMesh('clamp_base_plinth', plinthGeo, matBody));
  basePlinth.position.set(0, L.padH + L.baseH * 0.5, 0);
  animGroup.add(basePlinth);
  plinthGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rColBot + 0.006, 0],
    [L.rColBot + 0.006, 0.010],
    [L.rColBot, 0.016],
    [L.rColTop, L.colH - 0.012],
    [L.rColTop + 0.003, L.colH - 0.006],
    [L.rColTop, L.colH],
    [0, L.colH]
  ], 18);
  const colMesh = markNamedPart(makeMesh('pedestal_column', colGeo, matBody));
  colMesh.position.set(0, L.padH + L.baseH - 0.004, -0.008);
  animGroup.add(colMesh);
  colGeo.dispose();

  const colRingGeo = makeLatheProfile([
    [0, 0],
    [L.rColBot + 0.008, 0],
    [L.rColBot + 0.008, 0.009],
    [0, 0.009]
  ], 16);
  const colRing = makeMesh('pedestal_trim_ring', colRingGeo, matTrim);
  colRing.position.set(0, L.padH + L.baseH - 0.002, -0.008);
  animGroup.add(colRing);
  colRingGeo.dispose();

  // Rear C-clamp bracket, threaded tension screw & rear cable pass-through
  const clampBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.072, 0.022, 0.006, 2, L.sm));
  const clampBack = markNamedPart(makeMesh('rear_clamp_spine', clampBackGeo, matDarkMetal));
  clampBack.position.set(0, 0.038, -L.baseD * 0.5 - 0.006);
  animGroup.add(clampBack);
  clampBackGeo.dispose();

  const clampCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.016, 0.042, 0.005, 1, L.sm));
  const clampCap = makeMesh('rear_clamp_bridge', clampCapGeo, matDarkMetal);
  clampCap.position.set(0, 0.068, -L.baseD * 0.5 + 0.008);
  animGroup.add(clampCap);
  clampCapGeo.dispose();

  const screwGeo = makeLatheProfile([
    [0, 0],
    [0.018, 0],
    [0.020, 0.006],
    [0.020, 0.014],
    [0.008, 0.016],
    [0.008, 0.062],
    [0, 0.062]
  ], 14);
  const clampScrew = markNamedPart(makeMesh('rear_clamp_knob', screwGeo, matChrome));
  clampScrew.position.set(0, 0.008, -L.baseD * 0.5 - 0.024);
  animGroup.add(clampScrew);
  screwGeo.dispose();

  const rearLoopGeo = makeBeveledExtrude(
    [[-0.022, 0.022], [0.022, 0.022], [0.018, -0.022], [-0.018, -0.022]],
    0.014, 0.003,
    { axis: 'z', cornerRadius: 0.005, holes: [[[-0.012, 0.012], [0.012, 0.012], [0.010, -0.012], [-0.010, -0.012]]] }
  );
  const rearLoop = makeMesh('rear_cable_guide', rearLoopGeo, matTrim);
  rearLoop.position.set(0, L.colTopY - 0.032, -L.rColTop - 0.014);
  animGroup.add(rearLoop);
  rearLoopGeo.dispose();

  if (hasUsbHub) {
    const hubW = 0.092;
    const hubH = 0.028;
    const hubD = 0.032;
    const hubGeo = makeRecessedPanel(hubW, hubH, hubD, 0.007, 0.008, 0.004, { face: '+z' });
    const hubMesh = markNamedPart(makeMesh('pedestal_usb_hub', hubGeo, matTrim));
    hubMesh.position.set(0, L.padH + L.baseH + hubH * 0.42, L.baseD * 0.5 - hubD * 0.44);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    mountSurfaceDecal('usb_hub_ports_decal', hubMesh, matUsbDecal, [hubW * 0.80, hubH * 0.68], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.0075,
      surfaceOffset: 0.0025,
      parent: animGroup
    });

    const ledGeo = makeRoundedBox(hubW * 0.64, 0.0045, 0.005, 0.0018, 1, 2.4);
    const ledBar = markNamedPart(makeMesh('usb_hub_status_led', ledGeo, matGlow, false));
    ledBar.position.set(0, L.padH + L.baseH + hubH * 0.88, L.baseD * 0.5 + 0.003);
    animGroup.add(ledBar);
    ledGeo.dispose();
  }

  if (isDual) {
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfX * 2 + 0.056, L.yokeH, 0.054, 0.010, L.seg, L.sm));
    const yokeBar = markNamedPart(makeMesh('dual_arm_yoke_bar', yokeGeo, matBody));
    yokeBar.position.set(0, L.colTopY + L.yokeH * 0.42, -0.008);
    animGroup.add(yokeBar);
    yokeGeo.dispose();
  }

  const vesaPts = [
    [-L.vesaSize * 0.5,  L.vesaSize * 0.5],
    [-L.vesaSize * 0.22, L.vesaSize * 0.5],
    [-L.vesaSize * 0.14, L.vesaSize * 0.36],
    [ L.vesaSize * 0.14, L.vesaSize * 0.36],
    [ L.vesaSize * 0.22, L.vesaSize * 0.5],
    [ L.vesaSize * 0.5,  L.vesaSize * 0.5],
    [ L.vesaSize * 0.5,  L.vesaSize * 0.22],
    [ L.vesaSize * 0.36, L.vesaSize * 0.14],
    [ L.vesaSize * 0.36,-L.vesaSize * 0.14],
    [ L.vesaSize * 0.5, -L.vesaSize * 0.22],
    [ L.vesaSize * 0.5, -L.vesaSize * 0.5],
    [ L.vesaSize * 0.22,-L.vesaSize * 0.5],
    [ L.vesaSize * 0.14,-L.vesaSize * 0.36],
    [-L.vesaSize * 0.14,-L.vesaSize * 0.36],
    [-L.vesaSize * 0.22,-L.vesaSize * 0.5],
    [-L.vesaSize * 0.5, -L.vesaSize * 0.5],
    [-L.vesaSize * 0.5, -L.vesaSize * 0.22],
    [-L.vesaSize * 0.36,-L.vesaSize * 0.14],
    [-L.vesaSize * 0.36, L.vesaSize * 0.14],
    [-L.vesaSize * 0.5,  L.vesaSize * 0.22]
  ];

  function buildArticulatedArm(sideTag, sideSign, mountX, isPrimary) {
    const pfx = sideTag ? `arm_${sideTag}` : 'arm';
    const baseYawRad = isDual
      ? sideSign * (0.46 + openAmount * 0.26)
      : -0.24 + openAmount * 0.42;
    const elbowYawRad = isDual
      ? -sideSign * (0.62 + openAmount * 0.18)
      : 0.44 - openAmount * 0.58;
    const upperPitchRad = -(0.12 + openAmount * 0.36);

    // 1. Base Swivel Pivot
    const basePivot = markNamedPart(mountPivotAtLocal(`${pfx}_base_pivot`, animGroup, [mountX, L.armMountY, -0.008], {
      role: 'arm_base_swivel',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-135, 135] },
      defaultOpenRatio: openAmount
    }));
    const baseOff = makeOffsetGroup(basePivot, `${pfx}_base_offset`, { rot: [0, baseYawRad, 0] });

    const drumGeo = makeLatheProfile([
      [0, -0.006],
      [L.rKnuckle, -0.006],
      [L.rKnuckle, 0.044],
      [L.rKnuckle - 0.003, 0.048],
      [0, 0.048]
    ], 16);
    const baseDrum = makeMesh(`${pfx}_base_drum`, drumGeo, matBody);
    baseOff.add(baseDrum);
    drumGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rKnuckle * 0.78, 0],
      [L.rKnuckle * 0.78, 0.006],
      [0, 0.006]
    ], 14);
    const baseCap = makeMesh(`${pfx}_base_cap`, capGeo, matTrim);
    baseCap.position.set(0, 0.047, 0);
    baseOff.add(baseCap);
    capGeo.dispose();

    // Lower Arm Beam (angled subtly upward toward elbow)
    const lowerSlope = Math.atan2(L.lowerRiseY, L.lowerLen);
    const lowerSpan = Math.hypot(L.lowerLen, L.lowerRiseY);
    const lowerGroup = makeGroup(`${pfx}_lower_beam_grp`);
    lowerGroup.position.set(0, 0.022 + L.lowerRiseY * 0.5, L.lowerLen * 0.5);
    lowerGroup.rotation.x = -lowerSlope;
    baseOff.add(lowerGroup);

    const lowerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW, L.lowerH, lowerSpan + 0.016, 0.009, L.seg, L.sm));
    const lowerBeam = markNamedPart(makeMesh(`${pfx}_lower_beam`, lowerBeamGeo, matBody));
    lowerGroup.add(lowerBeam);
    lowerBeamGeo.dispose();

    for (const sx of [-1, 1]) {
      const pocketGeo = makeRecessedPanel(0.008, L.lowerH * 0.52, lowerSpan * 0.56, 0.004, 0.004, 0.002, {
        upAxis: sx > 0 ? '+x' : '-x'
      });
      const pocket = makeMesh(`${pfx}_lower_pocket_${sx > 0 ? 'l' : 'r'}`, pocketGeo, matDarkMetal);
      pocket.position.set(sx * (L.lowerW * 0.5 - 0.001), 0, 0);
      lowerGroup.add(pocket);
      pocketGeo.dispose();
    }

    if (hasUsbHub) {
      const sleeveGeo = makeRoundedBox(L.lowerW * 0.78, 0.016, lowerSpan * 0.62, 0.006, 1, L.sm);
      const sleeve = makeMesh(`${pfx}_lower_cable_sleeve`, sleeveGeo, matTrim);
      sleeve.position.set(0, -L.lowerH * 0.5 - 0.004, 0);
      lowerGroup.add(sleeve);
      sleeveGeo.dispose();
    }

    // 2. Mid Elbow Swivel Pivot
    const elbowPivot = markNamedPart(mountPivotAtLocal(`${pfx}_elbow_pivot`, baseOff, [0, 0.022 + L.lowerRiseY, L.lowerLen], {
      role: 'arm_elbow_swivel',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-150, 150] },
      defaultOpenRatio: openAmount
    }));
    const elbowOff = makeOffsetGroup(elbowPivot, `${pfx}_elbow_offset`, { rot: [0, elbowYawRad, 0] });

    const elbowDrumGeo = makeLatheProfile([
      [0, -0.024],
      [L.rKnuckle * 0.94, -0.024],
      [L.rKnuckle * 1.02, -0.018],
      [L.rKnuckle * 1.02, 0.036],
      [L.rKnuckle * 0.92, 0.042],
      [0, 0.042]
    ], 16);
    const elbowDrum = markNamedPart(makeMesh(`${pfx}_elbow_knuckle`, elbowDrumGeo, matBody));
    elbowOff.add(elbowDrum);
    elbowDrumGeo.dispose();

    const pinCapGeo = makeLatheProfile([
      [0, 0],
      [L.rPin, 0],
      [L.rPin, 0.007],
      [L.rPin * 0.85, 0.009],
      [0, 0.009]
    ], 12);
    const elbowPinTop = makeMesh(`${pfx}_elbow_pin_top`, pinCapGeo, matChrome);
    elbowPinTop.position.set(0, 0.041, 0);
    const elbowPinBot = makeMesh(`${pfx}_elbow_pin_bot`, pinCapGeo, matChrome);
    elbowPinBot.rotation.x = Math.PI;
    elbowPinBot.position.set(0, -0.023, 0);
    elbowOff.add(elbowPinTop, elbowPinBot);
    pinCapGeo.dispose();

    const elbowRingGeo = makeLatheProfile([
      [0, 0],
      [L.rKnuckle * 1.045, 0],
      [L.rKnuckle * 1.045, 0.0045],
      [0, 0.0045]
    ], 16);
    const elbowAccent = makeMesh(`${pfx}_elbow_glow_ring`, elbowRingGeo, matGlow, false);
    elbowAccent.position.set(0, 0.008, 0);
    elbowOff.add(elbowAccent);
    elbowRingGeo.dispose();

    const gaugeCapGeo = makeLatheProfile([
      [0, 0],
      [L.rKnuckle * 0.74, 0],
      [L.rKnuckle * 0.74, 0.005],
      [0, 0.005]
    ], 14);
    const gaugeCap = makeMesh(`${pfx}_tension_gauge_cap`, gaugeCapGeo, matDarkMetal);
    gaugeCap.position.set(0, 0.042, 0);
    elbowOff.add(gaugeCap);
    gaugeCapGeo.dispose();

    mountSurfaceDecal(`${pfx}_tension_gauge_decal`, gaugeCap, matGaugeDecal, [L.rKnuckle * 1.32, L.rKnuckle * 1.32], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0025,
      parent: elbowOff
    });

    // 3. Upper Gas-Spring Pitch Pivot
    const upperPivot = markNamedPart(mountPivotAtLocal(`${pfx}_upper_pivot`, elbowOff, [0, 0.022, 0.012], {
      role: 'gas_spring_pitch',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-45, 35] },
      defaultOpenRatio: openAmount
    }));
    const upperOff = makeOffsetGroup(upperPivot, `${pfx}_upper_offset`, { rot: [upperPitchRad, 0, 0] });

    const upperSlope = Math.atan2(L.upperRiseY, L.upperLen);
    const upperSpan = Math.hypot(L.upperLen, L.upperRiseY);
    const upperBeamGrp = makeGroup(`${pfx}_upper_beam_grp`);
    upperBeamGrp.position.set(0, L.upperRiseY * 0.5, L.upperLen * 0.5);
    upperBeamGrp.rotation.x = -upperSlope;
    upperOff.add(upperBeamGrp);

    const upperShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperH, upperSpan + 0.020, 0.011, L.seg, L.sm));
    const upperShell = markNamedPart(makeMesh(`${pfx}_upper_housing`, upperShellGeo, matBody));
    upperBeamGrp.add(upperShell);
    upperShellGeo.dispose();

    const upperSpineGeo = makeRoundedBox(L.upperW * 0.44, 0.010, upperSpan * 0.80, 0.004, 1, L.sm);
    const upperSpine = makeMesh(`${pfx}_upper_top_spine`, upperSpineGeo, matTrim);
    upperSpine.position.set(0, L.upperH * 0.5 + 0.002, 0);
    upperBeamGrp.add(upperSpine);
    upperSpineGeo.dispose();

    // Lower parallel linkage bar
    makeStrutBetween(
      `${pfx}_parallel_link`,
      [0, -0.026, 0.010],
      [0, L.upperRiseY - 0.028, L.upperLen - 0.008],
      0.0085,
      matDarkMetal,
      { parent: upperOff, embed: 0.012 }
    );

    // Coupled telescoping gas-spring piston spanning elbow housing -> upper arm underside
    buildTelescopingPiston(
      `${pfx}_gas_piston`,
      elbowOff,
      [0, -0.012, 0.022],
      upperOff,
      [0, L.upperRiseY * 0.52 - 0.012, L.upperLen * 0.54],
      [0.011, 0.0065],
      { cylinder: matDarkMetal, rod: matChrome },
      { embed: 0.008, overlapRatio: 0.38, maxStrokeRatio: 0.48 }
    );

    if (hasUsbHub) {
      const upperCableGeo = makeRoundedBox(L.upperW * 0.68, 0.015, upperSpan * 0.54, 0.005, 1, L.sm);
      const upperCable = makeMesh(`${pfx}_upper_cable_tray`, upperCableGeo, matTrim);
      upperCable.position.set(0, -L.upperH * 0.5 - 0.012, 0);
      upperBeamGrp.add(upperCable);
      upperCableGeo.dispose();
    }

    // 4. VESA Head Tilt & Swivel Pivot
    const vesaPivot = markNamedPart(mountPivotAtLocal(`${pfx}_vesa_pivot`, upperOff, [0, L.upperRiseY, L.upperLen], {
      role: 'vesa_tilt_swivel',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'y'],
      limitsDeg: { x: [-45, 45], y: [-90, 90] },
      defaultOpenRatio: openAmount
    }));
    const vesaYawComp = -(baseYawRad + elbowYawRad) * 0.85;
    const vesaOff = makeOffsetGroup(vesaPivot, `${pfx}_vesa_offset`, { rot: [-upperPitchRad * 0.90, vesaYawComp, 0] });

    const wristGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.046, 0.052, 0.009, L.seg, L.sm));
    const wristYoke = markNamedPart(makeMesh(`${pfx}_vesa_yoke`, wristGeo, matDarkMetal));
    wristYoke.position.set(0, 0, 0.020);
    vesaOff.add(wristYoke);
    wristGeo.dispose();

    const tiltBoltGeo = makeLatheProfile([
      [0, -0.028],
      [0.011, -0.028],
      [0.011, 0.028],
      [0, 0.028]
    ], 12);
    const tiltBolt = makeMesh(`${pfx}_tilt_hinge_bolt`, tiltBoltGeo, matChrome);
    tiltBolt.rotation.z = Math.PI * 0.5;
    tiltBolt.position.set(0, 0, 0.026);
    vesaOff.add(tiltBolt);
    tiltBoltGeo.dispose();

    const leverGeo = makeRoundedBox(0.010, 0.036, 0.012, 0.004, 1, L.sm);
    const tiltLever = makeMesh(`${pfx}_tilt_tension_lever`, leverGeo, matTrim);
    tiltLever.position.set(0.029, -0.010, 0.026);
    tiltLever.rotation.x = 0.28;
    vesaOff.add(tiltLever);
    leverGeo.dispose();

    const vesaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vesaPts, L.vesaThick, 0.0028, {
      axis: 'z', cornerRadius: 0.004, bevelSegments: 1
    }));
    const vesaPlate = markNamedPart(makeMesh(`${pfx}_vesa_plate`, vesaGeo, matDarkMetal));
    vesaPlate.position.set(0, 0, L.vesaOffsetZ);
    vesaOff.add(vesaPlate);
    vesaGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.016, 0.014, 0.004, 1, L.sm));
    const vesaLatch = makeMesh(`${pfx}_vesa_quick_latch`, latchGeo, matBody);
    vesaLatch.position.set(0, L.vesaSize * 0.42, L.vesaOffsetZ - 0.006);
    vesaOff.add(vesaLatch);
    latchGeo.dispose();

    const screwHeadGeo = makeLatheProfile([
      [0, 0],
      [L.rScrew, 0],
      [L.rScrew, 0.007],
      [L.rScrew * 0.8, 0.009],
      [0, 0.009]
    ], 10);
    const holeOff = L.vesaSize * 0.39;
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const sMesh = makeMesh(`${pfx}_vesa_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwHeadGeo, matChrome);
        sMesh.rotation.x = Math.PI * 0.5;
        sMesh.position.set(sx * holeOff, sy * holeOff, L.vesaOffsetZ + L.vesaThick * 0.42);
        vesaOff.add(sMesh);
      }
    }
    screwHeadGeo.dispose();

    mountSurfaceDecal(`${pfx}_vesa_badge`, vesaPlate, matVesaDecal, [L.vesaSize * 0.56, L.vesaSize * 0.28], {
      face: '+z',
      surfaceOffset: 0.0025,
      parent: vesaOff
    });

    const slotName = isPrimary ? 'monitor_slot' : 'monitor_slot_2';
    addSocket(slotName, vesaOff, [0, 0, L.vesaOffsetZ + L.vesaThick * 0.5 + 0.002], [0, 0, 0], {
      accepts: ['prop_small', 'tool']
    });
  }

  if (isDual) {
    buildArticulatedArm('l', 1, L.yokeHalfX, true);
    buildArticulatedArm('r', -1, -L.yokeHalfX, false);
  } else {
    buildArticulatedArm('', 1, 0, true);
  }

  addSocket('top_stack', animGroup, [0, L.armMountY + 0.004, -0.008], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.colTopY - 0.032, -L.rColTop - 0.014], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([basePlinth, colMesh, clampBack], {
    name: 'col_clamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_monitor_arm_envelope',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}