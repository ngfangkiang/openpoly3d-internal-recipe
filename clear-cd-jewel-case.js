// Asset: clear_cd_jewel_case | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'clear_cd_jewel_case',
  name: 'Clear CD Jewel Case',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'collectible_media', 'customizable_colorway'],
  sceneTags: ['retro', 'cd', 'jewel_case', 'music', 'disc', 'tech', '90s', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center disc tray well for optical media, collectibles, or glowing pickups',
    top_stack: 'Top center of the clear acrylic lid for stacking cases or small desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crystal_clear',
      options: ['crystal_clear', 'smoked_obsidian', 'cyber_mint', 'sunset_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 0.94,
      step: 0.02
    },
    hasCompactDisc: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      label: 'Crystal Clear Album Case',
      values: { colorway: 'crystal_clear', accentColor: '', caseWidth: 0.78, hasCompactDisc: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Smoked Case',
      values: { colorway: 'smoked_obsidian', accentColor: '', caseWidth: 0.66, hasCompactDisc: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Collector Mint Edition',
      values: { colorway: 'cyber_mint', accentColor: '', caseWidth: 0.92, hasCompactDisc: true, openAmount: 0.75, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Night Archive Case',
      values: { colorway: 'smoked_obsidian', accentColor: '#00E5FF', caseWidth: 0.80, hasCompactDisc: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Amber Empty Case',
      values: { colorway: 'sunset_amber', accentColor: '#FF9E2C', caseWidth: 0.86, hasCompactDisc: false, openAmount: 0.60, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'portable_cd_player',
    'retro_cassette_tape',
    'desktop_cd_rack',
    'studio_monitor_headphones'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crystal_clear', 'smoked_obsidian', 'cyber_mint', 'sunset_amber'], 'crystal_clear');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.64, 0.94, 0.78);
  const hasCompactDisc = options.hasCompactDisc !== undefined ? Boolean(options.hasCompactDisc) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasCompactDisc, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crystal_clear:   { acrylic: '#DFF4FF', rim: '#C2E4F5', tray: '#39404A', paper: '#F4F1E8', disc: '#C8D8E8', pin: '#B8C4D0', holo: '#00E5FF' },
    smoked_obsidian: { acrylic: '#7A8B9E', rim: '#5A6878', tray: '#262B33', paper: '#E8E4DC', disc: '#B6C4D8', pin: '#9AA8B8', holo: '#FF3B6B' },
    cyber_mint:      { acrylic: '#A6F4E2', rim: '#7ADCC8', tray: '#2F4648', paper: '#F2FAF6', disc: '#D2E8F0', pin: '#C0D0DC', holo: '#00E5FF' },
    sunset_amber:    { acrylic: '#FFE0B5', rim: '#E8BC84', tray: '#42342C', paper: '#FFF6E8', disc: '#E4D4C0', pin: '#D4A24C', holo: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crystal_clear;
  const holoHex = resolveHex(accentColor, pal.holo);

  const S = scaleVal;
  const caseW = caseWidth * S;
  const caseD = caseW * 0.875;
  const footH = 0.008 * S;
  const baseH = 0.056 * S;
  const baseTopY = footH + baseH;
  const lidH = 0.026 * S;
  const lidHingeY = baseTopY;
  const lidHingeZ = -caseD * 0.5 + 0.012 * S;
  const lidCenterZ = caseD * 0.5 - 0.012 * S;
  const rDisc = Math.min(caseW, caseD) * 0.415;
  const rSpindle = rDisc * 0.165;
  const rPin = 0.0065 * S;
  const L = strictLayout({
    S, caseW, caseD, footH, baseH, baseTopY, lidH, lidHingeY, lidHingeZ, lidCenterZ, rDisc, rSpindle, rPin
  });

  const matAcrylic = makeMat('mat_case_acrylic', 'glass_clear', {
    color: pal.acrylic, roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false,
    transparentLayer: 'outer', hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.06
  });
  const matAcrylicRim = makeMat('mat_case_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.26, metalness: 0.14,
    transparent: true, opacity: 0.68, side: THREE.FrontSide, depthWrite: false,
    transparentLayer: 'inner'
  });
  const matTray = makeMat('mat_case_tray', 'primary_surface', {
    color: pal.tray, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matPaper = makeMat('mat_case_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matDiscMirror = makeMat('mat_cd_mirror', 'metal_hardware', {
    color: pal.disc, roughness: 0.16, metalness: 0.56,
    hdrMetalness: 0.92, hdrClearcoat: 0.95, hdrClearcoatRoughness: 0.05
  });
  const matMetalPin = makeMat('mat_case_metal_pin', 'metal_hardware', {
    color: pal.pin, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHoloAccent = makeMat('mat_cd_holo_accent', 'emissive_core', {
    color: holoHex, roughness: 0.14, metalness: 0.24,
    emissive: holoHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.16,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crystal_clear;
    const hHex = rHex(applied.accentColor, p.holo);
    if (matByName.mat_case_acrylic) matByName.mat_case_acrylic.color.set(p.acrylic);
    if (matByName.mat_case_rim) matByName.mat_case_rim.color.set(p.rim);
    if (matByName.mat_case_tray) matByName.mat_case_tray.color.set(p.tray);
    if (matByName.mat_case_paper) matByName.mat_case_paper.color.set(p.paper);
    if (matByName.mat_cd_mirror) matByName.mat_cd_mirror.color.set(p.disc);
    if (matByName.mat_case_metal_pin) matByName.mat_case_metal_pin.color.set(p.pin);
    if (matByName.mat_cd_holo_accent) {
      matByName.mat_cd_holo_accent.color.set(hHex);
      setDayEmissive(matByName.mat_cd_holo_accent, hHex, 0.16);
      setNightEmissive(matByName.mat_cd_holo_accent, hHex, 1.35);
    }
  });

  // Lower clear acrylic shell (hollow upward cavity)
  const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, 0.022 * S, L.baseH * 0.74, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base_shell', baseGeo, matAcrylic));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Four molded corner anti-scratch nubs
  const footGeo = makeRoundedBox(0.054 * S, L.footH + 0.004 * S, 0.054 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matAcrylicRim);
      foot.position.set(sx * (L.caseW * 0.5 - 0.048 * S), (L.footH + 0.004 * S) * 0.5, sz * (L.caseD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Rear molded spine bar + tactile grip ribs + spine title decal
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.012 * S, L.baseH - 0.004 * S, 0.020 * S, 0.005 * S, 1, 2.4));
  const spineBar = markNamedPart(makeMesh('case_spine_bar', spineGeo, matAcrylicRim));
  spineBar.position.set(0, L.footH + L.baseH * 0.5, -L.caseD * 0.5 - 0.004 * S);
  animGroup.add(spineBar);
  spineGeo.dispose();

  const ribGeo = makeRoundedBox(0.008 * S, L.baseH * 0.68, 0.008 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 6; i++) {
    const rx = -L.caseW * 0.42 + i * 0.018 * S;
    const ribL = makeMesh(`case_spine_rib_l_${i + 1}`, ribGeo, matTray);
    ribL.position.set(rx, L.footH + L.baseH * 0.5, -L.caseD * 0.5 - 0.014 * S);
    animGroup.add(ribL);
  }
  ribGeo.dispose();

  const matSpineDecal = makeCanvasDecal('mat_case_spine_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(14, 14, 18, h - 28);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SYNTH ARCHIVE 98  ·  DIGITAL AUDIO', 46, h * 0.52, w - 165);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('OP3D-98', w - 18, h * 0.52, 110);
  }, { width: 512, height: 96, roughness: 0.42, metalness: 0.08, transparent: false });
  mountSurfaceDecal('case_spine_label', spineBar, matSpineDecal, [L.caseW * 0.56, L.baseH * 0.58], {
    face: '-z',
    offsetUV: [0.08 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front thumb-latch lip & holographic authenticity seal (affordance)
  const frontLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.34, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const frontLatch = markNamedPart(makeMesh('case_front_latch', frontLatchGeo, matAcrylicRim));
  frontLatch.position.set(0, L.footH + L.baseH * 0.72, L.caseD * 0.5 + 0.006 * S);
  animGroup.add(frontLatch);
  frontLatchGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.018 * S, 0.012 * S, 0.003 * S, 1, 2.2));
  const holoSeal = markNamedPart(makeMesh('case_holo_seal', sealGeo, matHoloAccent, false));
  holoSeal.position.set(L.caseW * 0.34, L.footH + L.baseH * 0.62, L.caseD * 0.5 + 0.006 * S);
  animGroup.add(holoSeal);
  sealGeo.dispose();

  // Rear paper inlay card seated inside base bottom
  const inlayGeo = makeRoundedBox(L.caseW - 0.056 * S, 0.008 * S, L.caseD - 0.056 * S, 0.002 * S, 1, 2.2);
  const backInlay = markNamedPart(makeMesh('case_back_inlay', inlayGeo, matPaper));
  backInlay.position.set(0, L.footH + 0.016 * S, 0);
  animGroup.add(backInlay);
  inlayGeo.dispose();

  // Molded inner tray deck with true circular hole for disc well
  const trayHalfW = L.caseW * 0.5 - 0.028 * S;
  const trayHalfD = L.caseD * 0.5 - 0.028 * S;
  const trayOuterPts = [
    [-trayHalfW, -trayHalfD],
    [trayHalfW, -trayHalfD],
    [trayHalfW, trayHalfD],
    [-trayHalfW, trayHalfD]
  ];
  const rWell = L.rDisc + 0.018 * S;
  const wellHolePts = [];
  const wellSegs = 28;
  for (let i = 0; i < wellSegs; i++) {
    const a = (i / wellSegs) * Math.PI * 2;
    wellHolePts.push([Math.cos(a) * rWell, Math.sin(a) * rWell]);
  }
  const trayDeckGeo = makeBeveledExtrude(trayOuterPts, 0.018 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1, holes: [wellHolePts]
  });
  const trayDeck = markNamedPart(makeMesh('tray_deck', trayDeckGeo, matTray));
  trayDeck.position.set(0, L.baseTopY - 0.016 * S, 0);
  animGroup.add(trayDeck);
  trayDeckGeo.dispose();

  // Recessed circular tray well floor
  const wellFloorGeo = makeLatheProfile([
    [0, 0],
    [rWell + 0.014 * S, 0],
    [rWell + 0.014 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 28);
  const wellFloor = markNamedPart(makeMesh('tray_well_floor', wellFloorGeo, matTray));
  wellFloor.position.set(0, L.baseTopY - 0.032 * S, 0);
  animGroup.add(wellFloor);
  wellFloorGeo.dispose();

  // Left-side molded tray ribs (classic jewel-case left spline)
  const sideRibGeo = makeRoundedBox(0.034 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 6; i++) {
    const rz = -trayHalfD * 0.72 + (i / 5) * (trayHalfD * 1.44);
    const sRib = makeMesh(`tray_side_rib_${i + 1}`, sideRibGeo, matTray);
    sRib.position.set(-trayHalfW + 0.028 * S, L.baseTopY - 0.003 * S, rz);
    animGroup.add(sRib);
  }
  sideRibGeo.dispose();

  // Center rosette spindle hub + 8 retention teeth
  const hubCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rSpindle * 1.12, 0],
    [L.rSpindle * 1.02, 0.008 * S],
    [L.rSpindle * 0.92, 0.024 * S],
    [L.rSpindle * 0.68, 0.027 * S],
    [0, 0.024 * S]
  ], 18);
  const hubCollar = markNamedPart(makeMesh('tray_spindle_hub', hubCollarGeo, matTray));
  hubCollar.position.set(0, L.baseTopY - 0.025 * S, 0);
  animGroup.add(hubCollar);
  hubCollarGeo.dispose();

  const toothGeo = makeRoundedBox(0.010 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const tooth = makeMesh(`tray_hub_tooth_${i + 1}`, toothGeo, matTray);
    tooth.position.set(Math.cos(a) * L.rSpindle * 0.82, L.baseTopY - 0.010 * S, Math.sin(a) * L.rSpindle * 0.82);
    tooth.rotation.y = -a;
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  const hubCapGeo = makeLatheProfile([
    [0, 0], [L.rSpindle * 0.44, 0], [L.rSpindle * 0.40, 0.007 * S], [0, 0.009 * S]
  ], 14);
  const hubCap = makeMesh('tray_hub_button', hubCapGeo, matMetalPin);
  hubCap.position.set(0, L.baseTopY - 0.003 * S, 0);
  animGroup.add(hubCap);
  hubCapGeo.dispose();

  // Optical Compact Disc (structure toggle)
  if (hasCompactDisc) {
    const discGeo = makeLatheProfile([
      [L.rSpindle * 1.04, 0],
      [L.rDisc - 0.004 * S, 0],
      [L.rDisc, 0.003 * S],
      [L.rDisc, 0.007 * S],
      [L.rDisc - 0.004 * S, 0.010 * S],
      [L.rSpindle * 1.04, 0.010 * S],
      [L.rSpindle * 1.04, 0]
    ], 36);
    const cdDiscMesh = markNamedPart(makeMesh('cd_optical_disc', discGeo, matDiscMirror));
    cdDiscMesh.position.set(0, L.baseTopY - 0.021 * S, 0);
    animGroup.add(cdDiscMesh);
    discGeo.dispose();

    const clampRingGeo = new THREE.TorusGeometry(L.rSpindle * 1.38, 0.0045 * S, 8, 24);
    const clampRing = makeMesh('cd_clamp_ring', clampRingGeo, matAcrylicRim);
    clampRing.rotation.x = Math.PI / 2;
    clampRing.position.set(0, L.baseTopY - 0.010 * S, 0);
    animGroup.add(clampRing);
    clampRingGeo.dispose();

    const dataRingGeo = new THREE.TorusGeometry(L.rDisc * 0.72, 0.0038 * S, 8, 32);
    const dataRing = makeMesh('cd_data_holo_ring', dataRingGeo, matHoloAccent, false);
    dataRing.rotation.x = Math.PI / 2;
    dataRing.position.set(0, L.baseTopY - 0.009 * S, 0);
    animGroup.add(dataRing);
    dataRingGeo.dispose();

    const matCdLabel = makeCanvasDecal('mat_cd_label_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const grad = ctx2d.createRadialGradient(cx, cy, w * 0.14, cx, cy, w * 0.49);
      grad.addColorStop(0.0, '#E4EEF8');
      grad.addColorStop(0.24, '#C8DCFA');
      grad.addColorStop(0.52, '#222C3C');
      grad.addColorStop(0.84, '#18202E');
      grad.addColorStop(1.0, '#00E5FF');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.42, -0.7, 1.4);
      ctx2d.stroke();

      ctx2d.strokeStyle = '#FF9E2C';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.36, 2.2, 4.1);
      ctx2d.stroke();

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SYNTH ARCHIVE', cx, cy - w * 0.23, w * 0.58);

      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 22px monospace';
      ctx2d.fillText('COMPACT DISC · 74 MIN', cx, cy + w * 0.24, w * 0.58);

      // Punch transparent center spindle hole
      ctx2d.globalCompositeOperation = 'destination-out';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.115, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.globalCompositeOperation = 'source-over';
    }, { width: 512, height: 512, roughness: 0.26, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('cd_label_art', cdDiscMesh, matCdLabel, [L.rDisc * 1.80, L.rDisc * 1.80], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Twin rear hinge knuckles & steel hinge pins (mechanical bridge)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.4));
  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.068 * S, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.caseW * 0.5 - 0.072 * S);
    const knuckle = makeMesh(`case_hinge_base_${tag}`, knuckleGeo, matAcrylicRim);
    knuckle.position.set(hx, L.lidHingeY - 0.008 * S, L.lidHingeZ);
    animGroup.add(knuckle);

    const pin = makeMesh(`case_hinge_pin_${tag}`, pinGeo, matMetalPin);
    pin.rotation.z = Math.PI / 2;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  // Articulated Clear Acrylic Lid (Zeroed Rest Pose + Offset Group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.75, 0, 0] });

  const lidGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, 0.020 * S, L.lidH * 0.60, 0.007 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('case_clear_lid', lidGeo, matAcrylic));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid front beveled lip & twin hinge arms
  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.016 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const lidLip = makeMesh('lid_front_lip', lidLipGeo, matAcrylicRim);
  lidLip.position.set(0, L.lidH * 0.45, L.lidCenterZ + L.caseD * 0.5 - 0.004 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  const lidArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.036 * S, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = makeMesh(`lid_hinge_arm_${tag}`, lidArmGeo, matAcrylicRim);
    arm.position.set(sx * (L.caseW * 0.5 - 0.044 * S), 0.004 * S, 0.008 * S);
    lidOffset.add(arm);
  }
  lidArmGeo.dispose();

  // Four molded booklet-retainer tabs inside the lid
  const tabGeo = makeRoundedBox(0.046 * S, 0.007 * S, 0.020 * S, 0.002 * S, 1, 2.2);
  for (const [ti, tx, tz] of [
    [1, -L.caseW * 0.24, L.lidCenterZ + L.caseD * 0.44],
    [2, L.caseW * 0.24, L.lidCenterZ + L.caseD * 0.44],
    [3, -L.caseW * 0.24, L.lidCenterZ - L.caseD * 0.42],
    [4, L.caseW * 0.24, L.lidCenterZ - L.caseD * 0.42]
  ]) {
    const tab = makeMesh(`lid_booklet_tab_${ti}`, tabGeo, matAcrylicRim);
    tab.position.set(tx, 0.004 * S, tz);
    lidOffset.add(tab);
  }
  tabGeo.dispose();

  // Front printed album booklet card tucked inside lid
  const bookletGeo = makeRoundedBox(L.caseW - 0.068 * S, 0.008 * S, L.caseD - 0.068 * S, 0.002 * S, 1, 2.2);
  const bookletMesh = markNamedPart(makeMesh('lid_booklet_card', bookletGeo, matPaper));
  bookletMesh.position.set(0, L.lidH * 0.46, L.lidCenterZ);
  lidOffset.add(bookletMesh);
  bookletGeo.dispose();

  const matCoverDecal = makeCanvasDecal('mat_album_cover_decal', (ctx2d, w, h) => {
    const bg = ctx2d.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#162032');
    bg.addColorStop(0.55, '#253954');
    bg.addColorStop(1.0, '#121824');
    ctx2d.fillStyle = bg;
    ctx2d.fillRect(0, 0, w, h);

    // Stylized geometric synth sun + perspective grid
    const sunGrad = ctx2d.createLinearGradient(0, h * 0.16, 0, h * 0.58);
    sunGrad.addColorStop(0.0, '#FFCA3A');
    sunGrad.addColorStop(0.55, '#FF6B4A');
    sunGrad.addColorStop(1.0, '#FF3B6B');
    ctx2d.fillStyle = sunGrad;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.39, w * 0.23, 0, Math.PI * 2);
    ctx2d.fill();

    // Horizon stripe cutouts across lower sun
    ctx2d.fillStyle = '#1E2D44';
    for (let s = 0; s < 4; s++) {
      ctx2d.fillRect(w * 0.24, h * (0.44 + s * 0.045), w * 0.52, 6 + s * 3);
    }

    // Crisp cyan wireframe ring & border
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.39, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();

    // Album typography
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SYNTH ARCHIVE', w * 0.5, h * 0.77, w - 80);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('DIGITAL AUDIO · VOL. 01', w * 0.5, h * 0.87, w - 80);
  }, { width: 512, height: 512, roughness: 0.40, metalness: 0.08, transparent: false });
  mountSurfaceDecal('lid_album_cover_art', bookletMesh, matCoverDecal, [L.caseW - 0.082 * S, L.caseD - 0.082 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.baseTopY - 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_case_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_case_lid',
    type: 'box',
    parentNode: lidOffset,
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