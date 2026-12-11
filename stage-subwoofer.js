// Asset: stage_subwoofer | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Pro-audio floor subwoofer with recessed baffle, sculpted woofer driver, twin bass ports, and rear amp heatsink.

export const meta = {
  id: 'stage_subwoofer',
  name: 'Stage Subwoofer',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'audio_equipment', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['subwoofer', 'speaker', 'music', 'stage', 'audio', 'studio', 'bass', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top pole-mount cup or flat deck for mounting satellite speakers or studio accessories',
    rear_input: 'Rear amplifier XLR and power cable port on the back panel'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_obsidian',
      options: ['tour_obsidian', 'studio_walnut', 'neon_club']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.50,
      max: 0.84,
      step: 0.04
    },
    hasProtectiveGrille: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasPoleMount: {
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
      label: 'Touring Obsidian Sub',
      values: { colorway: 'tour_obsidian', accentColor: '', cabinetWidth: 0.64, hasProtectiveGrille: false, hasPoleMount: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Walnut Sub',
      values: { colorway: 'studio_walnut', accentColor: '', cabinetWidth: 0.50, hasProtectiveGrille: false, hasPoleMount: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Armored Festival Sub',
      values: { colorway: 'tour_obsidian', accentColor: '', cabinetWidth: 0.84, hasProtectiveGrille: true, hasPoleMount: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Club Stage Sub',
      values: { colorway: 'neon_club', accentColor: '#00E5FF', cabinetWidth: 0.68, hasProtectiveGrille: false, hasPoleMount: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Guarded Walnut Monitor Sub',
      values: { colorway: 'studio_walnut', accentColor: '#FF9E2C', cabinetWidth: 0.72, hasProtectiveGrille: true, hasPoleMount: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_monitor_speaker',
    'dj_mixing_console',
    'studio_microphone_stand',
    'stage_truss_spotlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_obsidian', 'studio_walnut', 'neon_club'], 'tour_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.50, 0.84, 0.64);
  const hasProtectiveGrille = options.hasProtectiveGrille !== undefined ? Boolean(options.hasProtectiveGrille) : false;
  const hasPoleMount = options.hasPoleMount !== undefined ? Boolean(options.hasPoleMount) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasProtectiveGrille, hasPoleMount, nightMode, scale: scaleVal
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
    tour_obsidian: { cabinet: '#2E333B', rubber: '#1F2329', cone: '#3C434E', metal: '#A8B3C0', trim: '#D4A24C', dustcap: '#252930', led: '#00E5FF' },
    studio_walnut: { cabinet: '#7A4F2B', rubber: '#262423', cone: '#383430', metal: '#B8C4D0', trim: '#D4A24C', dustcap: '#23201E', led: '#FF9E2C' },
    neon_club:     { cabinet: '#252936', rubber: '#1A1D26', cone: '#31374A', metal: '#9AA7BA', trim: '#FF3B6B', dustcap: '#1D202C', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_obsidian;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = 0.74 * S;
  const cabD = 0.60 * S;
  const footH = 0.042 * S;
  const cabCenterY = footH + cabH * 0.5;
  const baffleBorder = 0.048 * S;
  const baffleRecess = 0.044 * S;
  const baffleBackZ = cabD * 0.5 - baffleRecess;
  const wooferY = footH + cabH * 0.57;
  const rWoofer = Math.min(cabW - baffleBorder * 2.2, cabH * 0.66) * 0.44;
  const portY = footH + cabH * 0.14;
  const portW = cabW * 0.31;
  const portH = 0.072 * S;
  const ampW = cabW * 0.64;
  const ampH = cabH * 0.58;
  const ampD = 0.026 * S;
  const ampY = footH + cabH * 0.50;
  const rFoot = 0.044 * S;
  const rKnob = 0.020 * S;
  const rPoleCup = 0.056 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, cabCenterY,
    baffleBorder, baffleRecess, baffleBackZ,
    wooferY, rWoofer, portY, portW, portH,
    ampW, ampH, ampD, ampY, rFoot, rKnob, rPoleCup,
    hasProtectiveGrille, hasPoleMount
  });

  const matCabinet = makeMat('mat_sub_cabinet', 'primary_surface', {
    color: pal.cabinet,
    roughness: 0.76,
    metalness: 0.04,
    microKind: colorway === 'studio_walnut' ? 'wood' : 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_sub_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCone = makeMat('mat_sub_cone', 'cloth_accent', {
    color: pal.cone,
    roughness: 0.62,
    metalness: 0.06,
    microKind: 'carbon_weave'
  });
  const matMetal = makeMat('mat_sub_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_sub_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matDarkCore = makeMat('mat_sub_cavity', 'stone_mineral', {
    color: '#14171C',
    roughness: 0.90,
    metalness: 0.02
  });
  const matDustCap = makeMat('mat_sub_dustcap', 'secondary_trim', {
    color: pal.dustcap,
    roughness: 0.14,
    metalness: 0.18
  });
  const matLed = makeMat('mat_sub_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_obsidian;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_sub_cabinet) matByName.mat_sub_cabinet.color.set(p.cabinet);
    if (matByName.mat_sub_rubber) matByName.mat_sub_rubber.color.set(p.rubber);
    if (matByName.mat_sub_cone) matByName.mat_sub_cone.color.set(p.cone);
    if (matByName.mat_sub_metal) matByName.mat_sub_metal.color.set(p.metal);
    if (matByName.mat_sub_trim) matByName.mat_sub_trim.color.set(p.trim);
    if (matByName.mat_sub_dustcap) matByName.mat_sub_dustcap.color.set(p.dustcap);
    if (matByName.mat_sub_led) {
      matByName.mat_sub_led.color.set(gHex);
      setDayEmissive(matByName.mat_sub_led, gHex, 0.22);
      setNightEmissive(matByName.mat_sub_led, gHex, 1.45);
    }
  });

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.baffleBorder, L.baffleRecess, 0.018 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('sub_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.86, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.92, L.footH],
    [L.rFoot * 0.78, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`sub_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.085 * S), 0, sz * (L.cabD * 0.5 - 0.085 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.086 * S, 0.086 * S, 0.018 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`;
        const bumper = makeMesh(`sub_bumper_${tag}`, bumperGeo, matRubber);
        bumper.position.set(
          sx * (L.cabW * 0.5 - 0.032 * S),
          L.cabCenterY + sy * (L.cabH * 0.5 - 0.032 * S),
          sz * (L.cabD * 0.5 - 0.032 * S)
        );
        animGroup.add(bumper);
      }
    }
  }
  bumperGeo.dispose();

  const frameGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rWoofer * 1.06, -0.012 * S],
    [L.rWoofer * 1.08, 0.012 * S],
    [L.rWoofer * 1.02, 0.022 * S],
    [L.rWoofer * 0.90, 0.022 * S],
    [L.rWoofer * 0.88, 0.008 * S],
    [0, 0.008 * S]
  ], 24);
  const wooferFrame = markNamedPart(makeMesh('sub_woofer_frame', frameGeo, matMetal));
  wooferFrame.rotation.x = Math.PI * 0.5;
  wooferFrame.position.set(0, L.wooferY, L.baffleBackZ);
  animGroup.add(wooferFrame);
  frameGeo.dispose();

  const trimRingGeo = new THREE.TorusGeometry(L.rWoofer * 1.01, 0.008 * S, 8, 28);
  const trimRing = markNamedPart(makeMesh('sub_woofer_trim_ring', trimRingGeo, matTrim));
  trimRing.position.set(0, L.wooferY, L.baffleBackZ + 0.020 * S);
  animGroup.add(trimRing);
  trimRingGeo.dispose();

  const surroundGeo = makeLatheProfile([
    [L.rWoofer * 0.72, 0.006 * S],
    [L.rWoofer * 0.76, 0.026 * S],
    [L.rWoofer * 0.83, 0.034 * S],
    [L.rWoofer * 0.90, 0.026 * S],
    [L.rWoofer * 0.92, 0.008 * S],
    [L.rWoofer * 0.72, 0.006 * S]
  ], 24);
  const wooferSurround = markNamedPart(makeMesh('sub_woofer_surround', surroundGeo, matRubber));
  wooferSurround.rotation.x = Math.PI * 0.5;
  wooferSurround.position.set(0, L.wooferY, L.baffleBackZ);
  animGroup.add(wooferSurround);
  surroundGeo.dispose();

  const coneGeo = makeLatheProfile([
    [0, -0.052 * S],
    [L.rWoofer * 0.28, -0.052 * S],
    [L.rWoofer * 0.50, -0.028 * S],
    [L.rWoofer * 0.75, 0.014 * S],
    [L.rWoofer * 0.77, 0.002 * S],
    [L.rWoofer * 0.28, -0.062 * S],
    [0, -0.062 * S]
  ], 24);
  const wooferCone = markNamedPart(makeMesh('sub_woofer_cone', coneGeo, matCone));
  wooferCone.rotation.x = Math.PI * 0.5;
  wooferCone.position.set(0, L.wooferY, L.baffleBackZ);
  animGroup.add(wooferCone);
  coneGeo.dispose();

  const dustCapGeo = makeLatheProfile([
    [0, -0.058 * S],
    [L.rWoofer * 0.30, -0.052 * S],
    [L.rWoofer * 0.27, -0.026 * S],
    [L.rWoofer * 0.16, -0.004 * S],
    [0, 0.004 * S]
  ], 20);
  const wooferDustCap = markNamedPart(makeMesh('sub_woofer_dustcap', dustCapGeo, matDustCap));
  wooferDustCap.rotation.x = Math.PI * 0.5;
  wooferDustCap.position.set(0, L.wooferY, L.baffleBackZ);
  animGroup.add(wooferDustCap);
  dustCapGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.014 * S, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bolt = makeMesh(`sub_woofer_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(
      Math.cos(ang) * L.rWoofer * 0.98,
      L.wooferY + Math.sin(ang) * L.rWoofer * 0.98,
      L.baffleBackZ + 0.022 * S
    );
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const portGeo = makeRecessedPanel(L.portW, L.portH, 0.036 * S, 0.012 * S, 0.028 * S, 0.007 * S, { upAxis: '+z' });
  const portCoreGeo = makeRoundedBox(L.portW - 0.028 * S, L.portH - 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * (L.cabW * 0.24);
    const port = markNamedPart(makeMesh(`sub_bass_port_${tag}`, portGeo, matRubber));
    port.position.set(px, L.portY, L.baffleBackZ + 0.010 * S);
    const core = makeMesh(`sub_bass_port_core_${tag}`, portCoreGeo, matDarkCore, false);
    core.position.set(px, L.portY, L.baffleBackZ + 0.002 * S);
    animGroup.add(port, core);
  }
  portGeo.dispose();
  portCoreGeo.dispose();

  const badgeW = 0.11 * S;
  const badgeH = 0.050 * S;
  const badgePlate = markNamedPart(makeMesh('sub_front_badge', bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.016 * S, 0.005 * S, 1, 2.6)), matMetal));
  badgePlate.position.set(0, L.portY, L.baffleBackZ + 0.012 * S);
  animGroup.add(badgePlate);

  const matBadgeDecal = makeCanvasDecal('mat_sub_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUB-18', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.24 });
  mountSurfaceDecal('sub_front_badge_decal', badgePlate, matBadgeDecal, [badgeW * 0.90, badgeH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const frontLed = markNamedPart(makeMesh('sub_front_led', makeRoundedBox(L.cabW * 0.24, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.4), matLed, false));
  frontLed.position.set(0, L.footH + L.cabH - L.baffleBorder * 0.52, L.cabD * 0.5 + 0.004 * S);
  animGroup.add(frontLed);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideFace = sgn > 0 ? '+x' : '-x';
    const handlePocket = markNamedPart(makeMesh(
      `sub_handle_pocket_${tag}`,
      makeRecessedPanel(0.030 * S, 0.14 * S, 0.19 * S, 0.018 * S, 0.022 * S, 0.006 * S, { upAxis: sideFace }),
      matRubber
    ));
    handlePocket.position.set(sgn * (L.cabW * 0.5 - 0.004 * S), L.cabCenterY + 0.03 * S, 0);
    animGroup.add(handlePocket);

    makeStrutBetween(
      `sub_handle_bar_${tag}`,
      [sgn * (L.cabW * 0.5 + 0.003 * S), L.cabCenterY + 0.03 * S, -0.072 * S],
      [sgn * (L.cabW * 0.5 + 0.003 * S), L.cabCenterY + 0.03 * S, 0.072 * S],
      0.011 * S,
      matMetal,
      { parent: animGroup, embed: 0.012 * S }
    );
  }

  const topDeck = markNamedPart(makeMesh('sub_top_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.72, 0.014 * S, L.cabD * 0.70, 0.006 * S, 2, 2.5)), matRubber));
  topDeck.position.set(0, L.footH + L.cabH + 0.005 * S, 0);
  animGroup.add(topDeck);

  if (L.hasPoleMount) {
    const poleCupGeo = makeLatheProfile([
      [0, -0.010 * S],
      [L.rPoleCup * 1.12, -0.010 * S],
      [L.rPoleCup * 1.12, 0.012 * S],
      [L.rPoleCup * 0.52, 0.012 * S],
      [L.rPoleCup * 0.48, -0.004 * S],
      [0, -0.004 * S]
    ], 16);
    const poleCup = markNamedPart(makeMesh('sub_pole_mount', poleCupGeo, matMetal));
    poleCup.position.set(0, L.footH + L.cabH + 0.012 * S, 0);
    animGroup.add(poleCup);
    poleCupGeo.dispose();

    const pBoltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.010 * S, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const pb = makeMesh(`sub_pole_bolt_${i + 1}`, pBoltGeo, matTrim);
      pb.position.set(
        Math.cos(ang) * L.rPoleCup * 0.84,
        L.footH + L.cabH + 0.024 * S,
        Math.sin(ang) * L.rPoleCup * 0.84
      );
      animGroup.add(pb);
    }
    pBoltGeo.dispose();
  }

  const ampZ = -L.cabD * 0.5 - L.ampD * 0.5 + 0.008 * S;
  const ampPlate = markNamedPart(makeMesh('sub_rear_amp_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.ampW, L.ampH, L.ampD, 0.008 * S, 2, 2.5)), matMetal));
  ampPlate.position.set(0, L.ampY, ampZ);
  animGroup.add(ampPlate);

  const finCount = 6;
  const finSpan = L.ampW * 0.72;
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.ampH * 0.36, 0.024 * S, 0.003 * S, 1, 2.4));
  for (let i = 0; i < finCount; i++) {
    const fx = -finSpan * 0.5 + (i / (finCount - 1)) * finSpan;
    const fin = makeMesh(`sub_rear_heatsink_${i + 1}`, finGeo, matRubber);
    fin.position.set(fx, L.ampY + L.ampH * 0.22, ampZ - L.ampD * 0.5 - 0.008 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const matAmpDecal = makeCanvasDecal('mat_sub_amp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLASS-D 1200W AMP', w * 0.5, h * 0.24, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('GAIN      LPF 80Hz      XLR', w * 0.5, h * 0.78, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('sub_rear_amp_decal', ampPlate, matAmpDecal, [L.ampW * 0.84, L.ampH * 0.38], {
    face: '-z',
    offsetUV: [0, -L.ampH * 0.20],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const knobGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rKnob, -0.004 * S],
    [L.rKnob * 0.86, 0.022 * S],
    [0, 0.022 * S]
  ], 12);
  for (const [idx, kx] of [[-L.ampW * 0.26, 'gain'], [0, 'lpf']].entries()) {
    const knob = makeMesh(`sub_rear_knob_${kx}`, knobGeo, matTrim);
    knob.rotation.x = -Math.PI * 0.5;
    knob.position.set(idx === 0 ? -L.ampW * 0.24 : 0, L.ampY - L.ampH * 0.14, ampZ - L.ampD * 0.5 - 0.002 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const xlrGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.016 * S, 10);
  const xlrPort = makeMesh('sub_rear_xlr', xlrGeo, matRubber);
  xlrPort.rotation.x = Math.PI * 0.5;
  xlrPort.position.set(L.ampW * 0.24, L.ampY - L.ampH * 0.14, ampZ - L.ampD * 0.5 - 0.004 * S);
  animGroup.add(xlrPort);
  xlrGeo.dispose();

  const rearLed = makeMesh('sub_rear_led', new THREE.SphereGeometry(0.009 * S, 8, 6), matLed, false);
  rearLed.position.set(L.ampW * 0.36, L.ampY + L.ampH * 0.40, ampZ - L.ampD * 0.5 - 0.004 * S);
  animGroup.add(rearLed);

  if (L.hasProtectiveGrille) {
    const gZ = L.cabD * 0.5 + 0.012 * S;
    const railH = L.cabH * 0.66;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, railH, 0.026 * S, 0.007 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
      const sideRail = markNamedPart(makeMesh(`sub_grille_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matMetal));
      sideRail.position.set(sgn * (L.cabW * 0.5 - 0.024 * S), L.wooferY, gZ - 0.008 * S);
      animGroup.add(sideRail);
    }
    railGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.044 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
      const by = L.wooferY - L.rWoofer * 0.78 + (i / 3) * (L.rWoofer * 1.56);
      const bar = makeMesh(`sub_grille_bar_${i + 1}`, barGeo, matTrim);
      bar.position.set(0, by, gZ + 0.006 * S);
      animGroup.add(bar);
    }
    barGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.footH + L.cabH + (L.hasPoleMount ? 0.022 * S : 0.012 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('rear_input', animGroup, [L.ampW * 0.24, L.ampY - L.ampH * 0.14, ampZ - L.ampD * 0.5 - 0.012 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addAutoCollider(animGroup, {
    name: 'col_subwoofer_main',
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