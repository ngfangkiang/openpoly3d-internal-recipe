// Asset: cd_jewel_case | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Hinged crystal polycarbonate CD jewel case with recessed matte disc tray, rosette spindle, iridescent CD, and removable booklet.
// Rig: hinge_mechanism (lid_pivot at rear -Z rim opening around -X) | Sockets: interior_socket, top_stack.

export const meta = {
  id: 'cd_jewel_case',
  name: 'CD Jewel Case',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'cd', 'music', 'media', 'case', 'prop', 'y2k', 'collector'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the disc tray spindle for mounting discs, collectibles, or status FX',
    top_stack: 'Top center of the hinged lid for stacking additional cases or small desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'synthwave_clear',
      options: ['synthwave_clear', 'charcoal_smoke', 'y2k_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasDisc: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBooklet: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Synthwave Collector Case',
      values: { colorway: 'synthwave_clear', accentColor: '', scale: 1.0, hasDisc: true, hasBooklet: true, openAmount: 0.45, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Smoke Case',
      values: { colorway: 'charcoal_smoke', accentColor: '', scale: 0.75, hasDisc: false, hasBooklet: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Deluxe Open Y2K Edition',
      values: { colorway: 'y2k_cobalt', accentColor: '', scale: 1.30, hasDisc: true, hasBooklet: true, openAmount: 0.75, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Midnight Edition',
      values: { colorway: 'charcoal_smoke', accentColor: '#00E5FF', scale: 1.05, hasDisc: true, hasBooklet: true, openAmount: 0.60, nightMode: true }
    },
    alt_silhouette: {
      label: 'Clear-Lid Exposed Disc',
      values: { colorway: 'y2k_cobalt', accentColor: '#FF9E2C', scale: 0.95, hasDisc: true, hasBooklet: false, openAmount: 0.25, nightMode: false }
    }
  },
  relatedAssets: [
    'portable_cd_player',
    'retro_cassette_tape',
    'desktop_cd_rack_tower',
    'vintage_studio_headphones'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['synthwave_clear', 'charcoal_smoke', 'y2k_cobalt'], 'synthwave_clear');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasDisc = options.hasDisc !== undefined ? Boolean(options.hasDisc) : true;
  const hasBooklet = options.hasBooklet !== undefined ? Boolean(options.hasBooklet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, hasDisc, hasBooklet, openAmount, nightMode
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
    synthwave_clear: {
      shell: '#D6ECFA',
      glass: '#EBF7FF',
      tray: '#2D323D',
      rubber: '#1F232B',
      metal: '#B8C4D0',
      disc: '#DCE6F2',
      paper: '#F4EFE4',
      gold: '#E5B44B',
      glow: '#FF3B6B',
      coverBg: '#1B1638',
      coverAccent: '#FF3B6B',
      coverSub: '#00E5FF',
      title: 'NEON PULSE'
    },
    charcoal_smoke: {
      shell: '#5E6878',
      glass: '#8A96A8',
      tray: '#242830',
      rubber: '#181B20',
      metal: '#9AA5B4',
      disc: '#CFD9E6',
      paper: '#EAE4D8',
      gold: '#D4A24C',
      glow: '#00E5FF',
      coverBg: '#141B26',
      coverAccent: '#00E5FF',
      coverSub: '#FF9E2C',
      title: 'ZERO HOUR'
    },
    y2k_cobalt: {
      shell: '#69A8EB',
      glass: '#99CCFF',
      tray: '#1F3A68',
      rubber: '#1A2438',
      metal: '#C4D0DC',
      disc: '#E2ECF7',
      paper: '#F7F4EC',
      gold: '#F2C14E',
      glow: '#FF9E2C',
      coverBg: '#122954',
      coverAccent: '#FF9E2C',
      coverSub: '#5CE1E6',
      title: 'CYBER WAVE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.synthwave_clear;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const caseW = 0.44 * S;
  const caseD = 0.38 * S;
  const footH = 0.006 * S;
  const baseH = 0.032 * S;
  const wallT = 0.014 * S;
  const bevel = 0.004 * S;
  const inlayT = 0.004 * S;
  const trayH = 0.015 * S;
  const lidH = 0.018 * S;
  const paneT = 0.0045 * S;
  const railW = 0.013 * S;
  const bookletT = 0.004 * S;
  const discCenterX = 0.020 * S;
  const rDisc = 0.146 * S;
  const rHole = 0.022 * S;
  const rSpindle = 0.020 * S;
  const rPin = 0.0055 * S;
  const rLed = 0.007 * S;
  const innerFloorY = footH + baseH * 0.28;
  const trayBotY = innerFloorY + inlayT + 0.002 * S;
  const trayTopY = trayBotY + trayH;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -caseD * 0.5;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, caseW, caseD, footH, baseH, wallT, bevel, inlayT, trayH,
    lidH, paneT, railW, bookletT, discCenterX,
    rDisc, rHole, rSpindle, rPin, rLed,
    innerFloorY, trayBotY, trayTopY, lidHingeY, lidHingeZ, smoothVal
  });

  const matShell = makeMat('mat_case_shell', 'glass_clear', {
    color: pal.shell, roughness: 0.14, metalness: 0.08,
    transparent: true, opacity: 0.54, depthWrite: false
  });
  const matLidGlass = makeMat('mat_lid_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.10,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matTray = makeMat('mat_tray_matte', 'primary_surface', {
    color: pal.tray, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_metal_hinge', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDisc = makeMat('mat_disc_silver', 'metal_hardware', {
    color: pal.disc, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
  });
  const matPaper = makeMat('mat_paper_stock', 'cloth_accent', {
    color: pal.paper, roughness: 0.78, metalness: 0.0
  });
  const matGold = makeMat('mat_collector_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_core_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.synthwave_clear;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_lid_glass) matByName.mat_lid_glass.color.set(p.glass);
    if (matByName.mat_tray_matte) matByName.mat_tray_matte.color.set(p.tray);
    if (matByName.mat_rubber_foot) matByName.mat_rubber_foot.color.set(p.rubber);
    if (matByName.mat_metal_hinge) matByName.mat_metal_hinge.color.set(p.metal);
    if (matByName.mat_disc_silver) matByName.mat_disc_silver.color.set(p.disc);
    if (matByName.mat_paper_stock) matByName.mat_paper_stock.color.set(p.paper);
    if (matByName.mat_collector_gold) matByName.mat_collector_gold.color.set(p.gold);
    if (matByName.mat_core_glow) {
      matByName.mat_core_glow.color.set(gHex);
      setDayEmissive(matByName.mat_core_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_core_glow, gHex, 1.45);
    }
  });

  const baseGroup = makeGroup('case_base_group');
  animGroup.add(baseGroup);

  const shellGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallT, L.baseH * 0.72, L.bevel, { upAxis: '+y' });
  const shellMesh = markNamedPart(makeMesh('case_bottom_shell', shellGeo, matShell));
  shellMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  baseGroup.add(shellMesh);
  shellGeo.dispose();

  const footGeo = makeRoundedBox(0.036 * S, L.footH + 0.002 * S, 0.036 * S, 0.003 * S, 2, L.smoothVal);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.caseW * 0.5 - 0.032 * S), L.footH * 0.5, sz * (L.caseD * 0.5 - 0.032 * S));
      baseGroup.add(foot);
    }
  }
  footGeo.dispose();

  const inlayW = L.caseW - L.wallT * 2 - 0.008 * S;
  const inlayD = L.caseD - L.wallT * 2 - 0.008 * S;
  const inlayGeo = makeRoundedBox(inlayW, L.inlayT, inlayD, 0.0015 * S, 1, 2.4);
  const inlayMesh = markNamedPart(makeMesh('case_back_inlay', inlayGeo, matPaper));
  inlayMesh.position.set(0, L.innerFloorY + L.inlayT * 0.5, 0);
  baseGroup.add(inlayMesh);
  inlayGeo.dispose();

  const matSpineDecal = makeCanvasDecal('mat_spine_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.coverBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.coverAccent;
    ctx2d.fillRect(0, 0, 28, h);
    ctx2d.fillRect(w - 28, 0, 28, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${pal.title}  ·  DIGITAL AUDIO`, w * 0.5, h * 0.5, w - 76);
  }, { width: 512, height: 64, roughness: 0.42, metalness: 0.05, transparent: false });

  mountSurfaceDecal('case_rear_spine_label', shellMesh, matSpineDecal, [L.caseW * 0.72, L.baseH * 0.62], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: baseGroup
  });

  const trayW = L.caseW - L.wallT * 2 - 0.008 * S;
  const trayD = L.caseD - L.wallT * 2 - 0.008 * S;
  const trayGeo = makeRoundedBox(trayW, L.trayH, trayD, 0.003 * S, 2, L.smoothVal);
  const trayMesh = markNamedPart(makeMesh('disc_tray_bed', trayGeo, matTray));
  trayMesh.position.set(0, L.trayBotY + L.trayH * 0.5, 0);
  baseGroup.add(trayMesh);
  trayGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.0055 * S, 0.018 * S, 0.002 * S, 1, 2.4));
  const ribX = -trayW * 0.5 + 0.026 * S;
  for (let i = 0; i < 6; i++) {
    const rz = -trayD * 0.38 + i * (trayD * 0.76 / 5);
    const rib = makeMesh(`tray_spine_rib_${i + 1}`, ribGeo, matTray);
    rib.position.set(ribX, L.trayTopY + 0.002 * S, rz);
    baseGroup.add(rib);
  }
  ribGeo.dispose();

  const wellRimGeo = makeLatheProfile([
    [L.rDisc + 0.003 * S, 0],
    [L.rDisc + 0.013 * S, 0],
    [L.rDisc + 0.013 * S, 0.0065 * S],
    [L.rDisc + 0.004 * S, 0.0075 * S],
    [L.rDisc + 0.003 * S, 0.005 * S],
    [L.rDisc + 0.003 * S, 0]
  ], 32);
  const wellRim = markNamedPart(makeMesh('disc_well_bezel', wellRimGeo, matTray));
  wellRim.position.set(L.discCenterX, L.trayTopY - 0.001 * S, 0);
  baseGroup.add(wellRim);
  wellRimGeo.dispose();

  const spindleBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rSpindle * 1.18, 0],
    [L.rSpindle * 1.10, 0.004 * S],
    [L.rSpindle * 0.96, 0.009 * S],
    [L.rSpindle * 0.65, 0.010 * S],
    [0, 0.010 * S]
  ], 20);
  const spindleBase = markNamedPart(makeMesh('spindle_rosette_hub', spindleBaseGeo, matTray));
  spindleBase.position.set(L.discCenterX, L.trayTopY - 0.001 * S, 0);
  baseGroup.add(spindleBase);
  spindleBaseGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, 0.010 * S, 0.012 * S, 0.0015 * S, 1, 2.4));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const prong = makeMesh(`spindle_prong_${i + 1}`, prongGeo, matMetal);
    prong.position.set(
      L.discCenterX + Math.cos(ang) * (L.rSpindle * 0.78),
      L.trayTopY + 0.0055 * S,
      Math.sin(ang) * (L.rSpindle * 0.78)
    );
    prong.rotation.y = -ang + Math.PI * 0.5;
    baseGroup.add(prong);
  }
  prongGeo.dispose();

  const spindleCoreGeo = new THREE.CylinderGeometry(L.rLed, L.rLed * 1.15, 0.005 * S, 12);
  const spindleCore = markNamedPart(makeMesh('spindle_core_led', spindleCoreGeo, matGlow, false));
  spindleCore.position.set(L.discCenterX, L.trayTopY + 0.0095 * S, 0);
  baseGroup.add(spindleCore);
  spindleCoreGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.016 * S, 0.018 * S, 0.003 * S, 2, L.smoothVal));
  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.044 * S, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const knuckle = markNamedPart(makeMesh(`hinge_knuckle_${tag}`, knuckleGeo, matTray));
    knuckle.position.set(sx * L.caseW * 0.34, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.002 * S);
    baseGroup.add(knuckle);

    const pin = makeMesh(`hinge_pin_${tag}`, pinGeo, matMetal);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * L.caseW * 0.34, L.lidHingeY, L.lidHingeZ);
    baseGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  const frontLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.012 * S, 0.012 * S, 0.003 * S, 2, L.smoothVal));
  const frontLatch = markNamedPart(makeMesh('front_latch_catch', frontLatchGeo, matMetal));
  frontLatch.position.set(0, L.footH + L.baseH * 0.65, L.caseD * 0.5 + 0.002 * S);
  baseGroup.add(frontLatch);
  frontLatchGeo.dispose();

  const frontLedGeo = makeRoundedBox(0.022 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const frontLed = markNamedPart(makeMesh('front_collector_led', frontLedGeo, matGlow, false));
  frontLed.position.set(L.caseW * 0.36, L.footH + L.baseH * 0.62, L.caseD * 0.5 + 0.002 * S);
  baseGroup.add(frontLed);
  frontLedGeo.dispose();

  if (hasDisc) {
    const discY = L.trayTopY + 0.0018 * S;
    const discH = 0.0042 * S;
    const discGeo = makeLatheProfile([
      [L.rHole, 0],
      [L.rDisc, 0],
      [L.rDisc, discH],
      [L.rHole, discH],
      [L.rHole, 0]
    ], 40);
    const discMesh = markNamedPart(makeMesh('compact_disc_body', discGeo, matDisc));
    discMesh.position.set(L.discCenterX, discY, 0);
    baseGroup.add(discMesh);
    discGeo.dispose();

    const clampRingGeo = makeLatheProfile([
      [L.rHole, 0],
      [L.rHole * 2.05, 0],
      [L.rHole * 2.05, 0.002 * S],
      [L.rHole, 0.002 * S],
      [L.rHole, 0]
    ], 28);
    const clampRing = makeMesh('disc_clamp_ring', clampRingGeo, matShell);
    clampRing.position.set(L.discCenterX, discY + discH - 0.0004 * S, 0);
    baseGroup.add(clampRing);
    clampRingGeo.dispose();

    const holoRingGeo = makeLatheProfile([
      [L.rHole * 2.12, 0],
      [L.rHole * 2.45, 0],
      [L.rHole * 2.45, 0.0015 * S],
      [L.rHole * 2.12, 0.0015 * S],
      [L.rHole * 2.12, 0]
    ], 28);
    const holoRing = makeMesh('disc_hologram_ring', holoRingGeo, matGlow, false);
    holoRing.position.set(L.discCenterX, discY + discH - 0.0002 * S, 0);
    baseGroup.add(holoRing);
    holoRingGeo.dispose();

    const matDiscLabel = makeCanvasDecal('mat_disc_label_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.48;
      ctx2d.clearRect(0, 0, w, h);

      const grad = ctx2d.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, pal.coverBg);
      grad.addColorStop(0.55, pal.coverAccent);
      grad.addColorStop(1, pal.coverSub);
      ctx2d.fillStyle = grad;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.title, cx, cy - rad * 0.44, rad * 1.25);

      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('COMPACT DISC · 74 MIN', cx, cy + rad * 0.46, rad * 1.15);

      ctx2d.globalCompositeOperation = 'destination-out';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.34, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.globalCompositeOperation = 'source-over';
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.30, clipCircle: true });

    mountSurfaceDecal('compact_disc_label', discMesh, matDiscLabel, [L.rDisc * 1.82, L.rDisc * 1.82], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0022 * S,
      parent: baseGroup
    });
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const railH = L.lidH - L.paneT;
  const sideRailGeo = makeRoundedBox(L.railW, railH, L.caseD, 0.0025 * S, 2, L.smoothVal);
  for (const sx of [-1, 1]) {
    const sideRail = markNamedPart(makeMesh(`lid_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matShell));
    sideRail.position.set(sx * (L.caseW * 0.5 - L.railW * 0.5), railH * 0.5, L.caseD * 0.5);
    lidOffset.add(sideRail);
  }
  sideRailGeo.dispose();

  const crossRailW = L.caseW - L.railW * 2 - 0.002 * S;
  const crossRailGeo = makeRoundedBox(crossRailW, railH, L.railW, 0.0025 * S, 2, L.smoothVal);
  const rearRail = makeMesh('lid_rail_back', crossRailGeo, matShell);
  rearRail.position.set(0, railH * 0.5, L.railW * 0.5);
  lidOffset.add(rearRail);

  const frontRail = makeMesh('lid_rail_front', crossRailGeo, matShell);
  frontRail.position.set(0, railH * 0.5, L.caseD - L.railW * 0.5);
  lidOffset.add(frontRail);
  crossRailGeo.dispose();

  const paneGeo = makeRoundedBox(L.caseW, L.paneT, L.caseD, 0.002 * S, 2, L.smoothVal);
  const paneMesh = markNamedPart(makeMesh('lid_top_pane', paneGeo, matLidGlass));
  paneMesh.position.set(0, railH + L.paneT * 0.5, L.caseD * 0.5);
  lidOffset.add(paneMesh);
  paneGeo.dispose();

  const tabGeo = makeRoundedBox(0.016 * S, 0.0032 * S, 0.026 * S, 0.0012 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    for (const [ti, tz] of [[1, L.caseD * 0.22], [2, L.caseD * 0.78]]) {
      const tab = makeMesh(`lid_retainer_tab_${sx > 0 ? 'l' : 'r'}_${ti}`, tabGeo, matShell);
      tab.position.set(sx * (L.caseW * 0.5 - L.railW - 0.006 * S), 0.0022 * S, tz);
      lidOffset.add(tab);
    }
  }
  tabGeo.dispose();

  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.008 * S, 0.010 * S, 0.0025 * S, 2, L.smoothVal));
  const lidLip = markNamedPart(makeMesh('lid_front_thumb_lip', lidLipGeo, matMetal));
  lidLip.position.set(0, L.lidH * 0.52, L.caseD + 0.002 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  if (hasBooklet) {
    const bkW = L.caseW - L.railW * 2 - 0.014 * S;
    const bkD = L.caseD - L.railW * 2 - 0.014 * S;
    const bkY = railH - 0.003 * S - L.bookletT * 0.5;
    const bkGeo = makeRoundedBox(bkW, L.bookletT, bkD, 0.0012 * S, 1, 2.2);
    const bkMesh = markNamedPart(makeMesh('cover_booklet_body', bkGeo, matPaper));
    bkMesh.position.set(0, bkY, L.caseD * 0.5);
    lidOffset.add(bkMesh);
    bkGeo.dispose();

    const matCoverArt = makeCanvasDecal('mat_cover_art_decal', (ctx2d, w, h) => {
      const bg = ctx2d.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, pal.coverBg);
      bg.addColorStop(1, '#090D18');
      ctx2d.fillStyle = bg;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.strokeStyle = pal.coverSub;
      ctx2d.lineWidth = 4;
      for (let gy = 270; gy < h; gy += 34) {
        ctx2d.beginPath();
        ctx2d.moveTo(24, gy);
        ctx2d.lineTo(w - 24, gy);
        ctx2d.stroke();
      }
      for (let gx = 40; gx <= w - 40; gx += 62) {
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 + (gx - w * 0.5) * 0.35, 270);
        ctx2d.lineTo(gx, h - 18);
        ctx2d.stroke();
      }

      const sunGrad = ctx2d.createLinearGradient(0, 110, 0, 275);
      sunGrad.addColorStop(0, '#FFD166');
      sunGrad.addColorStop(0.55, pal.coverAccent);
      sunGrad.addColorStop(1, '#8A2BE2');
      ctx2d.fillStyle = sunGrad;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, 200, 96, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.fillStyle = pal.coverBg;
      for (let sy = 212; sy < 292; sy += 16) {
        ctx2d.fillRect(w * 0.5 - 102, sy, 204, 6);
      }

      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.title, w * 0.5, 76, w - 72);

      ctx2d.fillStyle = pal.coverSub;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('ORIGINAL SOUNDTRACK · VOL. 01', w * 0.5, h - 52, w - 72);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.04, transparent: false });

    mountSurfaceDecal('cover_art_front', bkMesh, matCoverArt, [bkW * 0.96, bkD * 0.96], {
      face: '+y',
      surfaceOffset: 0.002 * S,
      parent: lidOffset
    });

    const matLinerNotes = makeCanvasDecal('mat_liner_notes_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F4EFE4';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.coverBg;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);
      ctx2d.fillStyle = pal.coverBg;
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TRACKLIST', 46, 68, w - 92);
      ctx2d.font = '24px sans-serif';
      const tracks = ['01. OVERTURE (03:42)', '02. MIDNIGHT DRIVE (04:15)', '03. LASER HORIZON (03:58)', '04. ANALOG DREAMS (05:04)'];
      for (const [ti, line] of tracks.entries()) {
        ctx2d.fillText(line, 46, 134 + ti * 48, w - 92);
      }
    }, { width: 512, height: 384, roughness: 0.72, metalness: 0.0, transparent: false });

    mountSurfaceDecal('booklet_inner_tracklist', bkMesh, matLinerNotes, [bkW * 0.92, bkD * 0.90], {
      face: '-y',
      surfaceOffset: 0.002 * S,
      parent: lidOffset
    });

    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.004 * S, 0.044 * S, 0.002 * S, 2, L.smoothVal));
    const badge = markNamedPart(makeMesh('lid_hype_sticker', badgeGeo, matGold));
    badge.position.set(L.caseW * 0.28, L.lidH + 0.0022 * S, L.caseD * 0.22);
    badge.rotation.y = -0.14;
    lidOffset.add(badge);
    badgeGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [L.discCenterX, L.trayTopY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseGroup, {
    name: 'col_case_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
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