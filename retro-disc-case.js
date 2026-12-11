// Asset: retro_disc_case | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Hinged retro optical disc jewel case with recessed tray, rosette hub, optical disc & cover booklet.
export const meta = {
  id: 'retro_disc_case',
  name: 'Retro Optical Disc Case',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'disc', 'cd', 'dvd', 'jewel_case', 'media', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center rosette spindle inside the tray for an optical disc or small pickup',
    top_stack: 'Top center of the hinged front cover for stacking additional cases or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crystal_jewel',
      options: ['crystal_jewel', 'midnight_dvd', 'amber_collector']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseFormat: {
      type: 'select',
      group: 'proportion',
      default: 'cd_square',
      options: ['cd_square', 'dvd_tall', 'mini_disc']
    },
    hasOpticalDisc: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crystal Jewel CD Case',
      values: { colorway: 'crystal_jewel', accentColor: '', caseFormat: 'cd_square', hasOpticalDisc: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty MiniDisc',
      values: { colorway: 'midnight_dvd', accentColor: '', caseFormat: 'mini_disc', hasOpticalDisc: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Collector Tall DVD Box',
      values: { colorway: 'amber_collector', accentColor: '', caseFormat: 'dvd_tall', hasOpticalDisc: true, openAmount: 0.7, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Neon Synth Midnight Edition',
      values: { colorway: 'midnight_dvd', accentColor: '#00E5FF', caseFormat: 'cd_square', hasOpticalDisc: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Empty Tall Rental Case',
      values: { colorway: 'amber_collector', accentColor: '#FF9E2C', caseFormat: 'dvd_tall', hasOpticalDisc: false, openAmount: 0.25, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'retro_cd_player',
    'cassette_tape_deck',
    'crt_desktop_monitor',
    'floppy_disk_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crystal_jewel', 'midnight_dvd', 'amber_collector'], 'crystal_jewel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseFormat = pick(options.caseFormat, ['cd_square', 'dvd_tall', 'mini_disc'], 'cd_square');
  const hasOpticalDisc = options.hasOpticalDisc !== undefined ? Boolean(options.hasOpticalDisc) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseFormat, hasOpticalDisc, openAmount, nightMode, scale: scaleVal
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
    crystal_jewel:   { shell: '#3C4654', trim: '#232832', metal: '#C2CDD9', paper: '#F5EFE2', disc: '#D2DCE8', glass: '#B8E4FA', glow: '#00E5FF', coverBg: '#1D3557', coverHi: '#FF6B6B' },
    midnight_dvd:    { shell: '#262B36', trim: '#171A21', metal: '#A8B6C8', paper: '#EAE6DF', disc: '#C4D0E0', glass: '#8FB6DC', glow: '#FF3B6B', coverBg: '#141926', coverHi: '#00E5FF' },
    amber_collector: { shell: '#5C3D28', trim: '#362317', metal: '#D4A24C', paper: '#FAF0DC', disc: '#E5D5B8', glass: '#FFE3B0', glow: '#FF9E2C', coverBg: '#4A2511', coverHi: '#F4B942' }
  };
  const pal = PALETTES[colorway] || PALETTES.crystal_jewel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const FORMATS = {
    cd_square: { w: 0.56, d: 0.50, baseH: 0.044, lidH: 0.028 },
    dvd_tall:  { w: 0.52, d: 0.68, baseH: 0.048, lidH: 0.030 },
    mini_disc: { w: 0.40, d: 0.38, baseH: 0.040, lidH: 0.026 }
  };
  const fmt = FORMATS[caseFormat] || FORMATS.cd_square;

  const S = scaleVal;
  const caseW = fmt.w * S;
  const caseD = fmt.d * S;
  const baseH = fmt.baseH * S;
  const lidH = fmt.lidH * S;
  const footH = 0.014 * S;
  const wallThick = 0.034 * S;
  const recessDepth = baseH * 0.64;
  const cavityFloorY = footH + baseH - recessDepth;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -caseD * 0.5;
  const railW = 0.032 * S;
  const rDisc = Math.min(caseW - wallThick * 2.4, caseD - wallThick * 2.4) * 0.46;
  const rDiscHole = rDisc * 0.16;
  const rSpindle = rDiscHole * 0.84;
  const rWellInner = rDisc + 0.008 * S;
  const rWellOuter = rWellInner + 0.014 * S;
  const rPin = 0.009 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, caseW, caseD, baseH, lidH, footH, wallThick, recessDepth,
    cavityFloorY, lidHingeY, lidHingeZ, railW,
    rDisc, rDiscHole, rSpindle, rWellInner, rWellOuter, rPin, smoothness
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.46, metalness: 0.04, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_case_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_case_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDisc = makeMat('mat_disc_surface', 'metal_hardware', {
    color: pal.disc, roughness: 0.12, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPaper = makeMat('mat_booklet_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.74, metalness: 0.0
  });
  const matGlass = makeMat('mat_lid_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_holo_accent', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crystal_jewel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_trim) matByName.mat_case_trim.color.set(p.trim);
    if (matByName.mat_case_metal) matByName.mat_case_metal.color.set(p.metal);
    if (matByName.mat_disc_surface) matByName.mat_disc_surface.color.set(p.disc);
    if (matByName.mat_booklet_paper) matByName.mat_booklet_paper.color.set(p.paper);
    if (matByName.mat_lid_glass) matByName.mat_lid_glass.color.set(p.glass);
    if (matByName.mat_holo_accent) {
      matByName.mat_holo_accent.color.set(gHex);
      setDayEmissive(matByName.mat_holo_accent, gHex, 0.22);
      setNightEmissive(matByName.mat_holo_accent, gHex, 1.45);
    }
  });

  const trayGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallThick, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('disc_case_tray', trayGeo, matShell));
  trayMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeRoundedBox(0.056 * S, L.footH + 0.004 * S, 0.056 * S, 0.008 * S, 1, L.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(
        sx * (L.caseW * 0.5 - 0.048 * S),
        (L.footH + 0.004 * S) * 0.5,
        sz * (L.caseD * 0.5 - 0.048 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.baseH * 0.56, L.caseD * 0.52, 0.004 * S, 1, L.smoothness));
  for (const [gTag, sx] of [['l', 1], ['r', -1]]) {
    const grip = makeMesh(`case_grip_${gTag}`, gripGeo, matTrim);
    grip.position.set(sx * (L.caseW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(grip);
  }
  gripGeo.dispose();

  const latchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.baseH * 0.64, 0.022 * S, 0.005 * S, 1, L.smoothness));
  const latchHousing = markNamedPart(makeMesh('front_latch_housing', latchHousingGeo, matTrim));
  latchHousing.position.set(0, L.footH + L.baseH * 0.56, L.caseD * 0.5 + 0.004 * S);
  animGroup.add(latchHousing);
  latchHousingGeo.dispose();

  const ledGeo = makeRoundedBox(0.056 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const statusLed = makeMesh('front_status_led', ledGeo, matGlow, false);
  statusLed.position.set(0, L.footH + L.baseH * 0.56, L.caseD * 0.5 + 0.015 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const barrelGeo = makeLatheProfile([
    [0, -0.028 * S], [0.014 * S, -0.028 * S], [0.016 * S, -0.024 * S],
    [0.016 * S, 0.024 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(12, 8));
  const pinGeo = makeLatheProfile([
    [0, -0.036 * S], [L.rPin, -0.036 * S], [L.rPin, 0.036 * S], [0, 0.036 * S]
  ], lodSeg(10, 6));
  for (const [hTag, sx] of [['l', 1], ['r', -1]]) {
    const hx = sx * (L.caseW * 0.34);
    const barrel = makeMesh(`hinge_barrel_${hTag}`, barrelGeo, matTrim);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY - 0.002 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(barrel);

    const pin = makeMesh(`hinge_pin_${hTag}`, pinGeo, matMetal);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY - 0.002 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(pin);
  }
  barrelGeo.dispose();
  pinGeo.dispose();

  const spinePlateGeo = makeRoundedBox(L.caseW * 0.52, L.baseH * 0.72, 0.010 * S, 0.003 * S, 1, 2.4);
  const spinePlate = markNamedPart(makeMesh('spine_rib_plate', spinePlateGeo, matPaper));
  spinePlate.position.set(0, L.footH + L.baseH * 0.50, -L.caseD * 0.5 - 0.003 * S);
  animGroup.add(spinePlate);
  spinePlateGeo.dispose();

  const matSpineDecal = makeCanvasDecal('mat_spine_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.coverBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.coverHi;
    ctx2d.fillRect(0, 0, w * 0.14, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPENPOLY DISC // VOL.01', w * 0.52, h * 0.5, w * 0.64);
    ctx2d.fillStyle = '#F5EFE2';
    for (let bi = 0; bi < 8; bi++) {
      ctx2d.fillRect(w * 0.86 + bi * 7, h * 0.2, bi % 2 === 0 ? 4 : 2, h * 0.6);
    }
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('spine_label_decal', spinePlate, matSpineDecal, [L.caseW * 0.48, L.baseH * 0.58], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const wellRingGeo = makeLatheProfile([
    [L.rWellInner, 0], [L.rWellOuter, 0], [L.rWellOuter, 0.010 * S],
    [L.rWellInner + 0.003 * S, 0.012 * S], [L.rWellInner, 0.009 * S], [L.rWellInner, 0]
  ], lodSeg(28, 16));
  const wellRing = markNamedPart(makeMesh('tray_disc_well_ring', wellRingGeo, matTrim));
  wellRing.position.set(0, L.cavityFloorY, 0);
  animGroup.add(wellRing);
  wellRingGeo.dispose();

  const pillarGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pillar = makeMesh(`tray_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matTrim);
      pillar.position.set(
        sx * (L.caseW * 0.5 - L.wallThick - 0.024 * S),
        L.cavityFloorY + 0.005 * S,
        sz * (L.caseD * 0.5 - L.wallThick - 0.024 * S)
      );
      animGroup.add(pillar);
    }
  }
  pillarGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, 0], [L.rSpindle * 1.15, 0], [L.rSpindle * 1.15, 0.006 * S],
    [L.rSpindle * 0.92, 0.014 * S], [L.rSpindle * 0.65, 0.017 * S], [0, 0.017 * S]
  ], lodSeg(16, 10));
  const hubMesh = markNamedPart(makeMesh('spindle_hub_base', hubGeo, matTrim));
  hubMesh.position.set(0, L.cavityFloorY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, 0.014 * S, 0.012 * S, 0.002 * S, 1, 2.2));
  for (let ti = 0; ti < 6; ti++) {
    const ang = (ti / 6) * Math.PI * 2;
    const tooth = makeMesh(`spindle_tooth_${ti + 1}`, toothGeo, matMetal);
    tooth.position.set(
      Math.cos(ang) * L.rSpindle * 0.88,
      L.cavityFloorY + 0.010 * S,
      Math.sin(ang) * L.rSpindle * 0.88
    );
    tooth.rotation.y = -ang;
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  if (hasOpticalDisc) {
    const discThick = 0.007 * S;
    const discY = L.cavityFloorY + 0.004 * S;
    const discGeo = makeLatheProfile([
      [L.rDiscHole, 0], [L.rDisc - 0.003 * S, 0], [L.rDisc, discThick * 0.35],
      [L.rDisc, discThick * 0.65], [L.rDisc - 0.003 * S, discThick],
      [L.rDiscHole, discThick], [L.rDiscHole, 0]
    ], lodSeg(32, 20));
    const discMesh = markNamedPart(makeMesh('optical_disc_body', discGeo, matDisc));
    discMesh.position.set(0, discY, 0);
    animGroup.add(discMesh);
    discGeo.dispose();

    const clampRingGeo = makeLatheProfile([
      [L.rDiscHole, 0], [L.rDiscHole * 1.48, 0], [L.rDiscHole * 1.48, 0.003 * S],
      [L.rDiscHole, 0.003 * S], [L.rDiscHole, 0]
    ], lodSeg(20, 12));
    const clampRing = makeMesh('optical_disc_hub_ring', clampRingGeo, matMetal);
    clampRing.position.set(0, discY + discThick, 0);
    animGroup.add(clampRing);
    clampRingGeo.dispose();

    const holoRingGeo = makeLatheProfile([
      [L.rDisc * 0.72, 0], [L.rDisc * 0.78, 0], [L.rDisc * 0.78, 0.0025 * S],
      [L.rDisc * 0.72, 0.0025 * S], [L.rDisc * 0.72, 0]
    ], lodSeg(28, 16));
    const holoRing = makeMesh('optical_disc_holo_ring', holoRingGeo, matGlow, false);
    holoRing.position.set(0, discY + discThick, 0);
    animGroup.add(holoRing);
    holoRingGeo.dispose();

    const matDiscDecal = makeCanvasDecal('mat_disc_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const grad = ctx2d.createRadialGradient(cx, cy, w * 0.1, cx, cy, w * 0.48);
      grad.addColorStop(0.0, '#E8F0F8');
      grad.addColorStop(0.28, pal.coverBg);
      grad.addColorStop(0.75, pal.coverHi);
      grad.addColorStop(1.0, '#D2DCE8');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('HYPER DRIVE', cx, cy - w * 0.22, w * 0.56);
      ctx2d.font = 'bold 22px monospace';
      ctx2d.fillText('700MB · DIGITAL AUDIO', cx, cy + w * 0.27, w * 0.52);

      ctx2d.fillStyle = '#1B222C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.22, metalness: 0.35 });

    mountSurfaceDecal('optical_disc_label_decal', discMesh, matDiscDecal, [L.rDisc * 1.84, L.rDisc * 1.84], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW, L.lidH, L.railW, 0.006 * S, 1, L.smoothness));
  const railFront = markNamedPart(makeMesh('lid_rail_front', railFBGeo, matShell));
  railFront.position.set(0, L.lidH * 0.5, L.caseD - L.railW * 0.5);
  lidOffset.add(railFront);

  const railRear = makeMesh('lid_rail_rear', railFBGeo, matShell);
  railRear.position.set(0, L.lidH * 0.5, L.railW * 0.5);
  lidOffset.add(railRear);
  railFBGeo.dispose();

  const sideRailLen = L.caseD - L.railW * 2 - 0.002 * S;
  const railLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.lidH, sideRailLen, 0.006 * S, 1, L.smoothness));
  for (const [rTag, sx] of [['l', 1], ['r', -1]]) {
    const railSide = makeMesh(`lid_rail_${rTag}`, railLRGeo, matShell);
    railSide.position.set(sx * (L.caseW * 0.5 - L.railW * 0.5), L.lidH * 0.5, L.caseD * 0.5);
    lidOffset.add(railSide);
  }
  railLRGeo.dispose();

  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.008 * S, L.lidH + 0.004 * S, L.railW + 0.008 * S, 0.006 * S, 1, L.smoothness));
  for (const sx of [-1, 1]) {
    for (const [cTag, cz] of [['f', L.caseD - L.railW * 0.5], ['b', L.railW * 0.5]]) {
      const cap = makeMesh(`lid_corner_${sx > 0 ? 'l' : 'r'}_${cTag}`, cornerCapGeo, matTrim);
      cap.position.set(sx * (L.caseW * 0.5 - L.railW * 0.5), L.lidH * 0.5, cz);
      lidOffset.add(cap);
    }
  }
  cornerCapGeo.dispose();

  const innerW = L.caseW - L.railW * 2 + 0.006 * S;
  const innerD = L.caseD - L.railW * 2 + 0.006 * S;

  const bookletGeo = makeRoundedBox(innerW - 0.012 * S, 0.005 * S, innerD - 0.012 * S, 0.0015 * S, 1, 2.0);
  const bookletMesh = markNamedPart(makeMesh('lid_booklet_card', bookletGeo, matPaper));
  bookletMesh.position.set(0, 0.009 * S, L.caseD * 0.5);
  lidOffset.add(bookletMesh);
  bookletGeo.dispose();

  const matCoverDecal = makeCanvasDecal('mat_cover_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, pal.coverBg);
    grad.addColorStop(1, '#0F1724');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.coverHi;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = pal.coverHi;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.45, w * 0.22, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.coverBg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.45, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HYPER DRIVE', w * 0.5, h * 0.80, w - 80);
    ctx2d.fillStyle = pal.coverHi;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('COMPACT DISC DIGITAL DATA', w * 0.5, h * 0.89, w - 80);
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.06, transparent: false });

  mountSurfaceDecal('lid_cover_art_decal', bookletMesh, matCoverDecal, [innerW - 0.022 * S, innerD - 0.022 * S], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  const matInnerManualDecal = makeCanvasDecal('mat_inner_manual_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3C4654';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#1D3557';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TRACKLIST & NOTES', 48, 86, w - 96);
    ctx2d.fillStyle = '#3C4654';
    ctx2d.font = '24px monospace';
    const tracks = ['01. BOOT SEQUENCE   03:42', '02. PIXEL HORIZON   04:18', '03. LASER SERVO     03:55', '04. NEON ARCHIVE    05:09'];
    for (let i = 0; i < tracks.length; i++) {
      ctx2d.fillText(tracks[i], 48, 165 + i * 64, w - 96);
    }
  }, { width: 512, height: 512, roughness: 0.72, metalness: 0.0, transparent: false });

  mountSurfaceDecal('lid_manual_inner_decal', bookletMesh, matInnerManualDecal, [innerW - 0.024 * S, innerD - 0.024 * S], {
    face: '-y',
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  const clipGeo = makeRoundedBox(0.032 * S, 0.008 * S, 0.016 * S, 0.002 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    for (const [clTag, cz] of [['f', L.caseD - L.railW - 0.004 * S], ['b', L.railW + 0.004 * S]]) {
      const clip = makeMesh(`lid_booklet_clip_${sx > 0 ? 'l' : 'r'}_${clTag}`, clipGeo, matShell);
      clip.position.set(sx * (innerW * 0.30), 0.004 * S, cz);
      lidOffset.add(clip);
    }
  }
  clipGeo.dispose();

  const glassGeo = makeRoundedBox(innerW, 0.006 * S, innerD, 0.002 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('lid_acrylic_window', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.lidH - 0.005 * S, L.caseD * 0.5);
  lidOffset.add(glassMesh);
  glassGeo.dispose();

  const claspTongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, L.smoothness));
  const claspTongue = makeMesh('lid_clasp_tongue', claspTongueGeo, matTrim);
  claspTongue.position.set(0, 0.008 * S, L.caseD + 0.006 * S);
  lidOffset.add(claspTongue);
  claspTongueGeo.dispose();

  const claspBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2));
  const claspBar = makeMesh('lid_clasp_bar', claspBarGeo, matMetal);
  claspBar.position.set(0, 0.016 * S, L.caseD + 0.012 * S);
  lidOffset.add(claspBar);
  claspBarGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(trayMesh, {
    name: 'col_disc_case_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_disc_case_lid',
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