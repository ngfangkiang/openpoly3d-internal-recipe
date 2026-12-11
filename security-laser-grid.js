// Asset: security_laser_grid | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated security laser barrier with armored emitter pylons, hinged keypad cover, override lever, and optional overhead gantry.

export const meta = {
  id: 'security_laser_grid',
  name: 'Security Laser Grid',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_trigger', 'interactive_panel', 'customizable_colorway'],
  sceneTags: ['security', 'laser', 'grid', 'trap', 'trigger', 'scifi', 'barrier', 'heist'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center floor zone of the laser aperture for guarded relics, crates, or trigger volumes',
    top_stack: 'Top center of the gantry bridge (or left pylon cap) for cameras, sirens, or status beacons',
    slot_1: 'Right-hand bypass terminal dock for keycards, hacking modules, or access tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_crimson',
      options: ['tactical_crimson', 'cyber_amber', 'vault_cyan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gridWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.9,
      min: 1.4,
      max: 2.6,
      step: 0.1
    },
    beamCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasOverheadGantry: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      label: 'Tactical Crimson Grid',
      values: {
        colorway: 'tactical_crimson',
        accentColor: '',
        gridWidth: 1.9,
        beamCount: 4,
        hasOverheadGantry: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Corridor Emitter',
      values: {
        colorway: 'vault_cyan',
        accentColor: '',
        gridWidth: 1.4,
        beamCount: 2,
        hasOverheadGantry: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Heavy Vault Barrier',
      values: {
        colorway: 'cyber_amber',
        accentColor: '',
        gridWidth: 2.6,
        beamCount: 6,
        hasOverheadGantry: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'High-Alert Night Lockdown',
      values: {
        colorway: 'tactical_crimson',
        accentColor: '#FF2A55',
        gridWidth: 2.0,
        beamCount: 5,
        hasOverheadGantry: true,
        openAmount: 0.8,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open-Top Vault Gate',
      values: {
        colorway: 'vault_cyan',
        accentColor: '#00E5FF',
        gridWidth: 2.2,
        beamCount: 3,
        hasOverheadGantry: false,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'wall_keycard_scanner',
    'laser_tripwire_emitter',
    'ceiling_security_camera',
    'armored_vault_door'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_crimson', 'cyber_amber', 'vault_cyan'], 'tactical_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gridWidth = clamp(options.gridWidth, 1.4, 2.6, 1.9);
  const beamCount = clampInt(options.beamCount, 2, 6, 4);
  const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gridWidth, beamCount, hasOverheadGantry, openAmount, nightMode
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
    tactical_crimson: {
      armor: '#4A5360',
      frame: '#2B3038',
      steel: '#B4C0CC',
      brass: '#D4A24C',
      grip: '#C93B4B',
      glass: '#9CD8F2',
      laser: '#FF2E4D'
    },
    cyber_amber: {
      armor: '#50565E',
      frame: '#2A2D33',
      steel: '#AEB8C4',
      brass: '#E0AC48',
      grip: '#D97B29',
      glass: '#A8D8EE',
      laser: '#FF9E2C'
    },
    vault_cyan: {
      armor: '#435368',
      frame: '#242D3A',
      steel: '#BCC9D6',
      brass: '#C9A45A',
      grip: '#2F6FD6',
      glass: '#8FD3F4',
      laser: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_crimson;
  const laserHex = resolveHex(accentColor, pal.laser);

  const plinthW = 0.36;
  const plinthH = 0.18;
  const plinthD = 0.44;
  const pylonW = 0.26;
  const pylonH = 1.92;
  const pylonD = 0.32;
  const pylonX = gridWidth * 0.5 - pylonW * 0.5;
  const innerFaceX = pylonX - pylonW * 0.5;
  const gapSpan = innerFaceX * 2;
  const pylonTopY = plinthH + pylonH;
  const threshH = 0.036;
  const threshD = 0.28;
  const gantryH = 0.20;
  const gantryD = 0.28;
  const gantryY = pylonTopY + gantryH * 0.5 - 0.015;
  const gantryTopY = pylonTopY + gantryH - 0.015;
  const termW = 0.26;
  const termH = 0.34;
  const termD = 0.14;
  const termX = pylonX + pylonW * 0.5 + termW * 0.44;
  const termY = 1.16;
  const termZ = 0.04;
  const rBeam = 0.011;
  const rGlow = 0.022;
  const rPod = 0.044;
  const rBolt = 0.015;
  const rBeacon = 0.056;
  const rCapCell = 0.046;
  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.6, 2.4);

  const L = strictLayout({
    gridWidth,
    beamCount,
    hasOverheadGantry: hasOverheadGantry ? 1 : 0,
    plinthW,
    plinthH,
    plinthD,
    pylonW,
    pylonH,
    pylonD,
    pylonX,
    innerFaceX,
    gapSpan,
    pylonTopY,
    threshH,
    threshD,
    gantryH,
    gantryD,
    gantryY,
    gantryTopY,
    termW,
    termH,
    termD,
    termX,
    termY,
    termZ,
    rBeam,
    rGlow,
    rPod,
    rBolt,
    rBeacon,
    rCapCell,
    smoothVal
  });

  const matArmor = makeMat('mat_pylon_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.52,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_dark_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.78,
    metalness: 0.08,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_brushed_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_grip_accent', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_glass_lens', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLaserCore = makeMat('mat_laser_core', 'emissive_core', {
    color: laserHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: laserHex,
    emissiveIntensity: nightMode ? 1.65 : 0.85,
    dayEmissive: laserHex,
    dayEmissiveIntensity: 0.85,
    nightEmissive: laserHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matLaserGlow = makeMat('mat_laser_glow', 'glass_clear', {
    color: laserHex,
    roughness: 0.12,
    metalness: 0.0,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: laserHex,
    emissiveIntensity: nightMode ? 0.95 : 0.45,
    dayEmissive: laserHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: laserHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5B82E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    const stripe = 26;
    for (let x = -h; x < w + h; x += stripe * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripe, h);
      ctx2d.lineTo(x + stripe + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
  }, { width: 256, height: 96, roughness: 0.54, metalness: 0.08, transparent: false });

  const matKeypadDecal = makeCanvasDecal('mat_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121821';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4A5E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#0D2430';
    ctx2d.fillRect(28, 28, w - 56, 128);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 28, w - 56, 128);
    ctx2d.fillStyle = '#FF4D6A';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GRID ARMED', w * 0.5, 78, w - 80);
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('AUTH CODE REQUIRED', w * 0.5, 124, w - 80);
    const cols = 3;
    const rows = 4;
    const padX = 36;
    const padY = 182;
    const cellW = (w - padX * 2 - 24) / cols;
    const cellH = 62;
    const labels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', 'OK'];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bx = padX + c * (cellW + 12);
        const by = padY + r * (cellH + 14);
        ctx2d.fillStyle = (r === 3 && c === 2) ? '#266E4C' : '#263140';
        ctx2d.fillRect(bx, by, cellW, cellH);
        ctx2d.strokeStyle = '#5F7188';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(bx, by, cellW, cellH);
        ctx2d.fillStyle = '#E6F0FA';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText(labels[r * cols + c], bx + cellW * 0.5, by + 40, cellW - 12);
      }
    }
  }, {
    width: 384,
    height: 512,
    roughness: 0.24,
    metalness: 0.10,
    transparent: false,
    emissive: '#38B6CC',
    emissiveIntensity: nightMode ? 0.85 : 0.25,
    dayEmissive: '#38B6CC',
    dayEmissiveIntensity: 0.25,
    nightEmissive: '#38B6CC',
    nightEmissiveIntensity: 0.85
  });

  const matBannerDecal = makeCanvasDecal('mat_banner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14181F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF3B5C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF3B5C';
    ctx2d.fillRect(20, 20, 22, h - 40);
    ctx2d.fillRect(w - 42, 20, 22, h - 40);
    ctx2d.fillStyle = '#FFF2F4';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RESTRICTED // LASER GRID', w * 0.5, h * 0.62, w - 110);
  }, {
    width: 512,
    height: 112,
    roughness: 0.28,
    metalness: 0.12,
    transparent: false,
    emissive: '#FF3B5C',
    emissiveIntensity: nightMode ? 0.90 : 0.30,
    dayEmissive: '#FF3B5C',
    dayEmissiveIntensity: 0.30,
    nightEmissive: '#FF3B5C',
    nightEmissiveIntensity: 0.90,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93B48';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -0.4, 0.7);
    ctx2d.stroke();
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
      ctx2d.strokeStyle = '#2B3038';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.64, cy + Math.sin(a) * rad * 0.64);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.55, cy - rad * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kV', cx, cy + rad * 0.52, w * 0.5);
  }, { width: 256, height: 256, roughness: 0.22, metalness: 0.08, clipCircle: true });

  const matRearWarnDecal = makeCanvasDecal('mat_rear_warn_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, 58, w - 36);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('CLASS 4 LASER', w * 0.5, 98, w - 36);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.06, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_crimson;
    const lHex = rHex(applied.accentColor, p.laser);
    if (matByName.mat_pylon_armor) matByName.mat_pylon_armor.color.set(p.armor);
    if (matByName.mat_dark_frame) matByName.mat_dark_frame.color.set(p.frame);
    if (matByName.mat_brushed_steel) matByName.mat_brushed_steel.color.set(p.steel);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_grip_accent) matByName.mat_grip_accent.color.set(p.grip);
    if (matByName.mat_glass_lens) matByName.mat_glass_lens.color.set(p.glass);
    if (matByName.mat_laser_core) {
      matByName.mat_laser_core.color.set(lHex);
      setDayEmissive(matByName.mat_laser_core, lHex, 0.85);
      setNightEmissive(matByName.mat_laser_core, lHex, 1.65);
    }
    if (matByName.mat_laser_glow) {
      matByName.mat_laser_glow.color.set(lHex);
      setDayEmissive(matByName.mat_laser_glow, lHex, 0.45);
      setNightEmissive(matByName.mat_laser_glow, lHex, 0.95);
    }
    if (matByName.mat_banner_decal) {
      setDayEmissive(matByName.mat_banner_decal, lHex, 0.30);
      setNightEmissive(matByName.mat_banner_decal, lHex, 0.90);
    }
    if (matByName.mat_keypad_decal) {
      setDayEmissive(matByName.mat_keypad_decal, '#38B6CC', 0.25);
      setNightEmissive(matByName.mat_keypad_decal, '#38B6CC', 0.85);
    }
  });

  // Floor Threshold & Cable Conduit Strip
  const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gapSpan + 0.04, L.threshH, L.threshD, 0.010, { segments: 2, smoothness: L.smoothVal, taper: 0.92 }));
  const threshMesh = markNamedPart(makeMesh('floor_threshold', threshGeo, matFrame));
  threshMesh.position.set(0, L.threshH * 0.5, 0);
  animGroup.add(threshMesh);
  threshGeo.dispose();

  const treadGeo = makeRoundedBox(0.055, 0.010, L.threshD - 0.06, 0.004, { segments: 1, smoothness: 2.3 });
  const treadCount = Math.max(4, Math.floor(L.gapSpan / 0.22));
  for (let ti = 0; ti < treadCount; ti++) {
    const tx = -L.gapSpan * 0.42 + (ti / (treadCount - 1)) * (L.gapSpan * 0.84);
    const tread = makeMesh(`floor_tread_${ti + 1}`, treadGeo, matSteel);
    tread.position.set(tx, L.threshH + 0.002, 0);
    animGroup.add(tread);
  }
  treadGeo.dispose();

  // Shared Geometries for Twin Pylons
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022, { segments: 2, smoothness: L.smoothVal, taper: 0.88 }));
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.020, { segments: 2, smoothness: L.smoothVal, taper: 0.94 }));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.036, 0.072, L.pylonD + 0.036, 0.014, { segments: 2, smoothness: L.smoothVal, taper: 0.92 }));
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.pylonH * 0.86, 0.036, 0.008, { segments: 1, smoothness: 2.4 }));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.026, 6);
  const rearBoxGeo = makeRecessedPanel(0.18, 0.34, 0.068, 0.022, 0.036, 0.008, { face: '-z' });

  const podGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPod, 0],
    [L.rPod, 0.032],
    [L.rPod * 0.82, 0.044],
    [L.rPod * 0.82, 0.068],
    [L.rPod * 0.62, 0.078],
    [0, 0.078]
  ], 14));
  const lensRingGeo = new THREE.TorusGeometry(L.rPod * 0.56, 0.009, 8, 16);
  const emitterCoreGeo = new THREE.CylinderGeometry(L.rPod * 0.44, L.rPod * 0.44, 0.014, 12);

  const pylonGroups = [];
  const beamYMin = L.plinthH + 0.24;
  const beamYMax = L.pylonTopY - 0.22;
  const beamYs = [];
  for (let bi = 0; bi < L.beamCount; bi++) {
    const t = L.beamCount === 1 ? 0.5 : bi / (L.beamCount - 1);
    beamYs.push(beamYMin + t * (beamYMax - beamYMin));
  }

  for (const [sIdx, sgn] of [-1, 1].entries()) {
    const sideTag = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.pylonX;
    const pGroup = makeGroup(`pylon_${sideTag}_group`);
    animGroup.add(pGroup);
    pylonGroups.push(pGroup);

    const plinth = markNamedPart(makeMesh(`pylon_plinth_${sideTag}`, plinthGeo, matFrame));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    pGroup.add(plinth);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`plinth_bolt_${sideTag}_${bx > 0 ? 'o' : 'i'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
        bolt.position.set(px + bx * (L.plinthW * 0.41), 0.022, bz * (L.plinthD * 0.41));
        pGroup.add(bolt);
      }
    }

    const pylon = markNamedPart(makeMesh(`pylon_tower_${sideTag}`, pylonGeo, matArmor));
    pylon.position.set(px, L.plinthH + L.pylonH * 0.5 - 0.015, 0);
    pGroup.add(pylon);

    const cap = markNamedPart(makeMesh(`pylon_cap_${sideTag}`, capGeo, matFrame));
    cap.position.set(px, L.pylonTopY + 0.018, 0);
    pGroup.add(cap);

    // Front & rear vertical armor ribs
    for (const rz of [-1, 1]) {
      const rib = makeMesh(`pylon_rib_${sideTag}_${rz > 0 ? 'f' : 'b'}`, ribGeo, matSteel);
      rib.position.set(px + sgn * (L.pylonW * 0.36), L.plinthH + L.pylonH * 0.49, rz * (L.pylonD * 0.49));
      pGroup.add(rib);
    }

    // Inner recessed emitter channel
    const trackGeo = makeRecessedPanel(0.052, L.pylonH * 0.84, 0.14, 0.022, 0.032, 0.008, { face: sgn < 0 ? '+x' : '-x' });
    const track = makeMesh(`emitter_track_${sideTag}`, trackGeo, matFrame);
    track.position.set(px - sgn * (L.pylonW * 0.5 - 0.008), L.plinthH + L.pylonH * 0.5, 0);
    pGroup.add(track);
    trackGeo.dispose();

    // Hazard chevron decal on front lower pylon
    mountSurfaceDecal(`hazard_decal_${sideTag}`, pylon, matHazardDecal, [0.19, 0.072], {
      face: '+z',
      offsetUV: [0, -L.pylonH * 0.36],
      surfaceOffset: 0.0045,
      parent: pGroup
    });

    // Rear power junction box, warning decal & curved conduit cable (back_34 polish)
    const rearBox = makeMesh(`rear_junction_${sideTag}`, rearBoxGeo, matFrame);
    rearBox.position.set(px, L.plinthH + 0.48, -L.pylonD * 0.5 - 0.022);
    pGroup.add(rearBox);

    mountSurfaceDecal(`rear_warn_${sideTag}`, pylon, matRearWarnDecal, [0.17, 0.085], {
      face: '-z',
      offsetUV: [0, 0.16],
      surfaceOffset: 0.0045,
      parent: pGroup
    });

    const cableGeo = makeTaperedTube([
      [px + sgn * 0.035, L.plinthH + 0.34, -L.pylonD * 0.5 - 0.036],
      [px + sgn * 0.055, L.plinthH + 0.18, -L.pylonD * 0.5 - 0.082],
      [px + sgn * 0.045, L.plinthH * 0.55, -L.plinthD * 0.42]
    ], [0.017, 0.017, 0.019], 12, 8);
    const cable = makeMesh(`rear_conduit_${sideTag}`, cableGeo, matBrass);
    pGroup.add(cable);
    cableGeo.dispose();

    // Emitter pods for each horizontal beam
    for (let bi = 0; bi < beamYs.length; bi++) {
      const by = beamYs[bi];
      const pod = makeMesh(`emitter_pod_${sideTag}_${bi + 1}`, podGeo, matSteel);
      pod.rotation.z = sgn < 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      pod.position.set(px - sgn * (L.pylonW * 0.5 - 0.014), by, 0);
      pGroup.add(pod);

      const lensRing = makeMesh(`emitter_ring_${sideTag}_${bi + 1}`, lensRingGeo, matBrass);
      lensRing.rotation.y = Math.PI * 0.5;
      lensRing.position.set(px - sgn * (L.pylonW * 0.5 + 0.056), by, 0);
      pGroup.add(lensRing);

      const eCore = makeMesh(`emitter_core_${sideTag}_${bi + 1}`, emitterCoreGeo, matLaserCore, false);
      eCore.rotation.z = Math.PI * 0.5;
      eCore.position.set(px - sgn * (L.pylonW * 0.5 + 0.054), by, 0);
      pGroup.add(eCore);
    }

    // Left-side asymmetric High-Voltage Capacitor Pack + Round Voltage Gauge
    if (sIdx === 0) {
      const packPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.52, 0.24, 0.012, { segments: 2, smoothness: L.smoothVal }));
      const packPlate = markNamedPart(makeMesh('capacitor_pack_mount', packPlateGeo, matFrame));
      packPlate.position.set(px - L.pylonW * 0.5 - 0.022, 1.02, 0);
      pGroup.add(packPlate);
      packPlateGeo.dispose();

      const cellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCapCell, 0],
        [L.rCapCell, 0.34],
        [L.rCapCell * 0.78, 0.37],
        [L.rCapCell * 0.42, 0.37],
        [L.rCapCell * 0.42, 0.41],
        [0, 0.41]
      ], 14));
      for (const [ci, cz] of [[-0.062], [0.062]].map((v, i) => [i + 1, v[0]])) {
        const cell = makeMesh(`capacitor_cell_${ci}`, cellGeo, matSteel);
        cell.position.set(px - L.pylonW * 0.5 - 0.072, 0.82, cz);
        pGroup.add(cell);
      }
      cellGeo.dispose();

      const busbar = makeStrutBetween(
        'capacitor_busbar',
        [px - L.pylonW * 0.5 - 0.072, 1.21, -0.062],
        [px - L.pylonW * 0.5 - 0.072, 1.21, 0.062],
        0.011,
        matBrass,
        { embed: 0.012, parent: pGroup }
      );
      void busbar;

      const gaugeBezelGeo = makeLatheProfile([
        [0, 0],
        [0.058, 0],
        [0.058, 0.026],
        [0.050, 0.032],
        [0, 0.032]
      ], 18);
      const gaugeBezel = makeMesh('voltage_gauge_bezel', gaugeBezelGeo, matBrass);
      gaugeBezel.rotation.z = Math.PI * 0.5;
      gaugeBezel.position.set(px - L.pylonW * 0.5 - 0.052, 1.38, 0);
      pGroup.add(gaugeBezel);
      gaugeBezelGeo.dispose();

      mountSurfaceDecal('voltage_gauge_dial', gaugeBezel, matGaugeDecal, [0.088, 0.088], {
        face: '-x',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: pGroup
      });
    }
  }
  plinthGeo.dispose();
  pylonGeo.dispose();
  capGeo.dispose();
  ribGeo.dispose();
  boltGeo.dispose();
  rearBoxGeo.dispose();
  podGeo.dispose();
  lensRingGeo.dispose();
  emitterCoreGeo.dispose();

  // Horizontal Laser Beams + Outer Glow Sheaths
  const beamSpan = L.gapSpan - 0.085;
  const hBeamGeo = new THREE.CylinderGeometry(L.rBeam, L.rBeam, beamSpan, 10);
  const hGlowGeo = new THREE.CylinderGeometry(L.rGlow, L.rGlow, beamSpan, 10);
  for (let bi = 0; bi < beamYs.length; bi++) {
    const by = beamYs[bi];
    const core = makeMesh(`laser_beam_h_${bi + 1}`, hBeamGeo, matLaserCore, false);
    core.rotation.z = Math.PI * 0.5;
    core.position.set(0, by, 0);
    animGroup.add(core);

    const glow = makeMesh(`laser_glow_h_${bi + 1}`, hGlowGeo, matLaserGlow, false);
    glow.rotation.z = Math.PI * 0.5;
    glow.position.set(0, by, 0);
    animGroup.add(glow);
  }
  hBeamGeo.dispose();
  hGlowGeo.dispose();

  // Cross-Diagonal Grid Laser Beams (when beamCount >= 4)
  if (L.beamCount >= 4) {
    const yLo = beamYs[0];
    const yHi = beamYs[beamYs.length - 1];
    const xEnd = L.innerFaceX - 0.052;
    makeStrutBetween('laser_beam_diag_1', [-xEnd, yLo, 0.012], [xEnd, yHi, 0.012], L.rBeam * 0.9, matLaserCore, { embed: 0.012, shadow: false, parent: animGroup });
    makeStrutBetween('laser_glow_diag_1', [-xEnd, yLo, 0.012], [xEnd, yHi, 0.012], L.rGlow * 0.88, matLaserGlow, { embed: 0.012, shadow: false, parent: animGroup });
    makeStrutBetween('laser_beam_diag_2', [-xEnd, yHi, -0.012], [xEnd, yLo, -0.012], L.rBeam * 0.9, matLaserCore, { embed: 0.012, shadow: false, parent: animGroup });
    makeStrutBetween('laser_glow_diag_2', [-xEnd, yHi, -0.012], [xEnd, yLo, -0.012], L.rGlow * 0.88, matLaserGlow, { embed: 0.012, shadow: false, parent: animGroup });
  }

  // Optional Overhead Security Gantry + Alarm Beacons + Vertical Curtain Beams
  let gantryGroup = null;
  if (hasOverheadGantry) {
    gantryGroup = makeGroup('overhead_gantry_group');
    animGroup.add(gantryGroup);

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gridWidth + 0.06, L.gantryH, L.gantryD, 0.018, { segments: 2, smoothness: L.smoothVal }));
    const bridgeMesh = markNamedPart(makeMesh('gantry_bridge', bridgeGeo, matArmor));
    bridgeMesh.position.set(0, L.gantryY, 0);
    gantryGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    // Top truss rails & cross-bracing (top_down polish)
    const railY = L.gantryTopY + 0.036;
    for (const rz of [-0.095, 0.095]) {
      makeStrutBetween(`gantry_rail_${rz > 0 ? 'f' : 'b'}`, [-L.pylonX, railY, rz], [L.pylonX, railY, rz], 0.014, matSteel, { embed: 0.015, parent: gantryGroup });
    }
    const trussSteps = Math.max(4, Math.round(L.gridWidth / 0.36));
    for (let ti = 0; ti <= trussSteps; ti++) {
      const tx = -L.pylonX + (ti / trussSteps) * (L.pylonX * 2);
      makeStrutBetween(`gantry_tie_${ti + 1}`, [tx, railY, -0.095], [tx, railY, 0.095], 0.011, matFrame, { embed: 0.012, parent: gantryGroup });
      makeStrutBetween(`gantry_post_${ti + 1}`, [tx, L.gantryTopY - 0.012, -0.095], [tx, railY, -0.095], 0.010, matFrame, { embed: 0.012, parent: gantryGroup });
      makeStrutBetween(`gantry_post_f_${ti + 1}`, [tx, L.gantryTopY - 0.012, 0.095], [tx, railY, 0.095], 0.010, matFrame, { embed: 0.012, parent: gantryGroup });
    }

    // Front restricted status banner
    mountSurfaceDecal('gantry_status_banner', bridgeMesh, matBannerDecal, [Math.min(1.05, L.gapSpan * 0.72), 0.135], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045,
      parent: gantryGroup
    });

    // Dual corner alarm strobes
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.18, 0.028], [L.rBeacon * 0.96, 0.042], [0, 0.042]
    ], 16);
    const beaconCoreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.44, L.rBeacon * 0.52, 0.072, 12);
    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62);

    for (const [bIdx, sgn] of [-1, 1].entries()) {
      const bx = sgn * L.pylonX;
      const bBase = makeMesh(`alarm_beacon_base_${bIdx + 1}`, beaconBaseGeo, matFrame);
      bBase.position.set(bx, L.gantryTopY - 0.008, 0);
      gantryGroup.add(bBase);

      const bCore = makeMesh(`alarm_beacon_core_${bIdx + 1}`, beaconCoreGeo, matLaserCore, false);
      bCore.position.set(bx, L.gantryTopY + 0.056, 0);
      gantryGroup.add(bCore);

      const bDome = makeMesh(`alarm_beacon_dome_${bIdx + 1}`, beaconDomeGeo, matGlass, false);
      bDome.position.set(bx, L.gantryTopY + 0.046, 0);
      gantryGroup.add(bDome);
    }
    beaconBaseGeo.dispose();
    beaconCoreGeo.dispose();
    beaconDomeGeo.dispose();

    // Vertical laser curtain beams from gantry emitters into floor receivers
    const vEmitGeo = makeLatheProfile([
      [0, 0], [0.036, 0], [0.036, 0.032], [0.026, 0.048], [0, 0.048]
    ], 12);
    const vSpan = L.gantryY - L.gantryH * 0.5 - L.threshH + 0.024;
    const vMidY = L.threshH + vSpan * 0.5 - 0.012;
    const vBeamGeo = new THREE.CylinderGeometry(L.rBeam * 0.88, L.rBeam * 0.88, vSpan, 10);
    const vGlowGeo = new THREE.CylinderGeometry(L.rGlow * 0.85, L.rGlow * 0.85, vSpan, 10);

    for (const [vi, vxFrac] of [-0.28, 0.28].entries()) {
      const vx = vxFrac * L.gapSpan;
      const vz = vi === 0 ? 0.024 : -0.024;
      const topEmit = makeMesh(`gantry_v_emitter_${vi + 1}`, vEmitGeo, matSteel);
      topEmit.rotation.x = Math.PI;
      topEmit.position.set(vx, L.gantryY - L.gantryH * 0.5 + 0.014, vz);
      gantryGroup.add(topEmit);

      const botRec = makeMesh(`floor_v_receiver_${vi + 1}`, vEmitGeo, matSteel);
      botRec.position.set(vx, L.threshH - 0.010, vz);
      animGroup.add(botRec);

      const vCore = makeMesh(`laser_beam_v_${vi + 1}`, vBeamGeo, matLaserCore, false);
      vCore.position.set(vx, vMidY, vz);
      animGroup.add(vCore);

      const vGlow = makeMesh(`laser_glow_v_${vi + 1}`, vGlowGeo, matLaserGlow, false);
      vGlow.position.set(vx, vMidY, vz);
      animGroup.add(vGlow);
    }
    vEmitGeo.dispose();
    vBeamGeo.dispose();
    vGlowGeo.dispose();
  }

  // Right-Side Asymmetric Armored Bypass Control Terminal + Hinged Cover (lid_pivot) + Override Lever (lever_pivot)
  const rightGroup = pylonGroups[1];
  const termGeo = makeRecessedPanel(L.termW, L.termH, L.termD, 0.024, 0.028, 0.010, { face: '+z' });
  const termMesh = markNamedPart(makeMesh('bypass_terminal_body', termGeo, matFrame));
  termMesh.position.set(L.termX, L.termY, L.termZ);
  rightGroup.add(termMesh);
  termGeo.dispose();

  // Solid mounting bracket bridging terminal to right pylon
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.24, 0.10, 0.010, { segments: 1, smoothness: 2.3 }));
  const bracket = makeMesh('terminal_mount_bracket', bracketGeo, matSteel);
  bracket.position.set(L.pylonX + L.pylonW * 0.5 + 0.012, L.termY, L.termZ);
  rightGroup.add(bracket);
  bracketGeo.dispose();

  // Illuminated keypad screen inside terminal recess
  mountSurfaceDecal('terminal_keypad_screen', termMesh, matKeypadDecal, [L.termW - 0.056, L.termH - 0.056], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.028,
    surfaceOffset: 0.004,
    parent: rightGroup
  });

  // Primary Hinge Joint: lid_pivot (Protective Armored Keypad Flip Cover)
  const lidHingeY = L.termY + L.termH * 0.5 - 0.012;
  const lidHingeZ = L.termZ + L.termD * 0.5 - 0.010;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.termX, lidHingeY, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const hingePinGeo = new THREE.CylinderGeometry(0.012, 0.012, L.termW * 0.78, 10);
  const hingePin = makeMesh('keypad_lid_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, 0, 0);
  lidOffset.add(hingePin);
  hingePinGeo.dispose();

  const lidFrameGeo = makeRecessedPanel(L.termW + 0.012, L.termH + 0.012, 0.024, 0.024, 0.016, 0.006, { face: '+z', omitBack: true });
  const lidFrame = markNamedPart(makeMesh('keypad_cover_frame', lidFrameGeo, matSteel));
  lidFrame.position.set(0, -L.termH * 0.5 + 0.012, 0.018);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidWindowGeo = makeRoundedBox(L.termW - 0.044, L.termH - 0.044, 0.008, 0.003, { segments: 1, smoothness: 2.2 });
  const lidWindow = makeMesh('keypad_cover_glass', lidWindowGeo, matGlass, false);
  lidWindow.position.set(0, -L.termH * 0.5 + 0.012, 0.018);
  lidOffset.add(lidWindow);
  lidWindowGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.024, 0.024, 0.006, { segments: 1, smoothness: 2.4 }));
  const lidLatch = makeMesh('keypad_cover_latch', lidLatchGeo, matBrass);
  lidLatch.position.set(0, -L.termH + 0.014, 0.028);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  // Secondary Hinge Joint: lever_pivot (Industrial Override Breaker Lever on outer +X of terminal)
  const leverX = L.termX + L.termW * 0.5 + 0.018;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, L.termY - 0.02, L.termZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * 0.92, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.036, 12);
  const leverHub = makeMesh('override_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014, -0.012], [0.014, -0.012], [0.012, 0.16], [-0.012, 0.16]],
    0.018, 0.004, { axis: 'x', cornerRadius: 0.005, bevelSegments: 1 }
  ));
  const leverArm = markNamedPart(makeMesh('override_lever_arm', leverArmGeo, matSteel));
  leverArm.position.set(0.014, 0, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.026, 0.018], [0.026, 0.078], [0.020, 0.092], [0, 0.092]
  ], 12);
  const leverGrip = makeMesh('override_lever_grip', leverGripGeo, matGrip);
  leverGrip.rotation.z = -Math.PI * 0.5;
  leverGrip.position.set(0.008, 0.148, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // Standard Sockets
  addSocket('interior_socket', animGroup, [0, L.threshH + 0.015, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [hasOverheadGantry ? 0 : -L.pylonX, hasOverheadGantry ? L.gantryTopY + 0.048 : L.pylonTopY + 0.054, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.termX, L.termY - L.termH * 0.10, L.termZ + L.termD * 0.5 + 0.012], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  // Analytical Colliders (3-4 total, strictly within 1-6)
  addAutoCollider(pylonGroups[0], {
    name: 'col_pylon_left',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(pylonGroups[1], {
    name: 'col_pylon_right',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(threshMesh, {
    name: 'col_floor_threshold',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (gantryGroup) {
    addAutoCollider(gantryGroup, {
      name: 'col_overhead_gantry',
      type: 'box',
      parentNode: animGroup,
      layer: 'mechanism'
    });
  }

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