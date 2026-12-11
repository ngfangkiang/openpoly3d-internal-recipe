// Asset: stage_speaker | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Concert PA Loudspeaker Stack with optional subwoofer base, recessed baffle, rear amp I/O & VU LEDs
// Rig: static_diorama | Archetype: ergonomic_furniture | Pivot: bottom-center

export const meta = {
  id: 'stage_speaker',
  name: 'Concert Stage Speaker',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'audio_emitter', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['speaker', 'stage', 'concert', 'music', 'audio', 'pa_system', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of speaker cabinet for stacking stage lights, monitors, or small props',
    custom_sound_front: 'Front main woofer center for attaching acoustic wave or sound-pulse VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_obsidian',
      options: ['tour_obsidian', 'studio_ivory', 'festival_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.40,
      step: 0.05
    },
    hasSubwooferBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideHandlesAndRigging: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Touring PA Stack',
      values: { colorway: 'tour_obsidian', accentColor: '', cabinetHeight: 1.12, hasSubwooferBase: true, hasSideHandlesAndRigging: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Monitor',
      values: { colorway: 'studio_ivory', accentColor: '', cabinetHeight: 0.85, hasSubwooferBase: false, hasSideHandlesAndRigging: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Festival Mainline Tower',
      values: { colorway: 'festival_crimson', accentColor: '', cabinetHeight: 1.40, hasSubwooferBase: true, hasSideHandlesAndRigging: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Live Concert Show Mode',
      values: { colorway: 'tour_obsidian', accentColor: '#00E5FF', cabinetHeight: 1.15, hasSubwooferBase: true, hasSideHandlesAndRigging: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ivory Standalone PA',
      values: { colorway: 'studio_ivory', accentColor: '#FF9E2C', cabinetHeight: 1.05, hasSubwooferBase: false, hasSideHandlesAndRigging: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_truss_spotlight',
    'concert_mixing_console',
    'stage_floor_monitor',
    'studio_microphone_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_obsidian', 'studio_ivory', 'festival_crimson'], 'tour_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 0.85, 1.40, 1.12);
  const hasSubwooferBase = options.hasSubwooferBase !== undefined ? Boolean(options.hasSubwooferBase) : true;
  const hasSideHandlesAndRigging = options.hasSideHandlesAndRigging !== undefined ? Boolean(options.hasSideHandlesAndRigging) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetHeight, hasSubwooferBase, hasSideHandlesAndRigging, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    tour_obsidian:    { cab: '#2B3038', trim: '#1E2229', cone: '#383E48', metal: '#B4C0CC', brass: '#D4A24C', led: '#00E5FF', badge: '#1B2028' },
    studio_ivory:     { cab: '#E8E3D8', trim: '#3D434D', cone: '#454C56', metal: '#C4CED8', brass: '#D9A74A', led: '#FF9E2C', badge: '#2B3038' },
    festival_crimson: { cab: '#9E2A38', trim: '#252932', cone: '#343A44', metal: '#BAC6D2', brass: '#E6B84C', led: '#FF3B6B', badge: '#221C22' }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_obsidian;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.036 * S;
  const subH = hasSubwooferBase ? 0.44 * S : 0;
  const riserGap = hasSubwooferBase ? 0.038 * S : 0;
  const mainH = (hasSubwooferBase ? cabinetHeight * 0.68 : cabinetHeight) * S;
  const cabW = 0.56 * S;
  const cabD = 0.46 * S;
  const subW = cabW * 1.08;
  const subD = cabD * 1.08;
  const mainBaseY = footH + subH + riserGap;
  const mainCenterY = mainBaseY + mainH * 0.5;
  const totalH = mainBaseY + mainH;
  const baffleD = 0.056 * S;
  const baffleRecess = 0.024 * S;
  const baffleCenterZ = cabD * 0.5 + 0.012 * S;
  const baffleRecessBackZ = baffleCenterZ + baffleD * 0.5 - baffleRecess;
  const rWoofer = Math.min(cabW * 0.34, mainH * 0.24);
  const wooferY = mainBaseY + mainH * 0.38;
  const tweeterY = mainBaseY + mainH * 0.78;
  const ampW = cabW * 0.62;
  const ampH = mainH * 0.52;
  const ampD = 0.048 * S;
  const ampRecess = 0.020 * S;
  const ampCenterZ = -cabD * 0.5 - 0.010 * S;
  const ampRecessBackZ = ampCenterZ - ampD * 0.5 + ampRecess;

  const L = strictLayout({
    S, footH, subH, riserGap, mainH, cabW, cabD, subW, subD,
    mainBaseY, mainCenterY, totalH,
    baffleD, baffleRecess, baffleCenterZ, baffleRecessBackZ,
    rWoofer, wooferY, tweeterY,
    ampW, ampH, ampD, ampRecess, ampCenterZ, ampRecessBackZ,
    hasSubwooferBase, hasSideHandlesAndRigging,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matCab = makeMat('mat_speaker_cab', 'primary_surface', {
    color: pal.cab, roughness: 0.84, metalness: 0.04, microKind: 'leather'
  });
  const matTrim = makeMat('mat_speaker_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.22, hdrMetalness: 0.45, microKind: 'rubber'
  });
  const matCone = makeMat('mat_speaker_cone', 'secondary_trim', {
    color: pal.cone, roughness: 0.78, metalness: 0.04, microKind: 'carbon_weave'
  });
  const matSurround = makeMat('mat_speaker_surround', 'secondary_trim', {
    color: '#1A1D23', roughness: 0.38, metalness: 0.06, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_speaker_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_speaker_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLed = makeMat('mat_speaker_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_obsidian;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_speaker_cab) matByName.mat_speaker_cab.color.set(p.cab);
    if (matByName.mat_speaker_trim) matByName.mat_speaker_trim.color.set(p.trim);
    if (matByName.mat_speaker_cone) matByName.mat_speaker_cone.color.set(p.cone);
    if (matByName.mat_speaker_metal) matByName.mat_speaker_metal.color.set(p.metal);
    if (matByName.mat_speaker_brass) matByName.mat_speaker_brass.color.set(p.brass);
    if (matByName.mat_speaker_led) {
      matByName.mat_speaker_led.color.set(lHex);
      setDayEmissive(matByName.mat_speaker_led, lHex, 0.22);
      setNightEmissive(matByName.mat_speaker_led, lHex, 1.55);
    }
  });

  // 1. Rubber Isolation Feet (4x)
  const rFootTop = 0.036 * S;
  const rFootBot = 0.044 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFootBot, 0], [rFootBot, L.footH * 0.35],
    [rFootTop, L.footH], [0, L.footH]
  ], 12);
  const footSpanX = (L.hasSubwooferBase ? L.subW : L.cabW) * 0.5 - 0.075 * S;
  const footSpanZ = (L.hasSubwooferBase ? L.subD : L.cabD) * 0.5 - 0.075 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fMesh = makeMesh(`speaker_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSurround);
      fMesh.position.set(sx * footSpanX, 0, sz * footSpanZ);
      animGroup.add(fMesh);
    }
  }
  footGeo.dispose();

  // 2. Optional Lower Subwoofer Base + Coupler Risers
  if (L.hasSubwooferBase) {
    const subGeo = makeRoundedBox(L.subW, L.subH, L.subD, 0.032 * S, 2, L.smoothness, 0.98);
    const subMesh = markNamedPart(makeMesh('speaker_subwoofer_cab', subGeo, matCab));
    subMesh.position.set(0, L.footH + L.subH * 0.5, 0);
    animGroup.add(subMesh);
    subGeo.dispose();

    const subBaffleD = 0.050 * S;
    const subBaffleRecess = 0.022 * S;
    const subBaffleZ = L.subD * 0.5 + 0.010 * S;
    const subBaffleBackZ = subBaffleZ + subBaffleD * 0.5 - subBaffleRecess;
    const subBaffleGeo = makeRecessedPanel(
      L.subW * 0.84, L.subH * 0.78, subBaffleD, 0.032 * S, subBaffleRecess, 0.010 * S, { upAxis: '+z' }
    );
    const subBaffle = markNamedPart(makeMesh('speaker_sub_baffle', subBaffleGeo, matTrim));
    subBaffle.position.set(0, L.footH + L.subH * 0.5, subBaffleZ);
    animGroup.add(subBaffle);
    subBaffleGeo.dispose();

    const rSub = Math.min(L.subW * 0.28, L.subH * 0.31);
    const subConeGeo = makeLatheProfile([
      [0, 0.004 * S], [rSub * 0.30, 0.008 * S], [rSub * 0.92, 0.030 * S],
      [rSub, 0.030 * S], [rSub, 0], [0, 0]
    ], 18);
    const subCone = makeMesh('speaker_sub_cone', subConeGeo, matCone);
    subCone.rotation.x = Math.PI / 2;
    subCone.position.set(0, L.footH + L.subH * 0.52, subBaffleBackZ - 0.004 * S);
    animGroup.add(subCone);
    subConeGeo.dispose();

    const subSurr = makeMesh('speaker_sub_surround', new THREE.TorusGeometry(rSub * 0.94, 0.016 * S, 8, 22), matSurround);
    subSurr.position.set(0, L.footH + L.subH * 0.52, subBaffleBackZ + 0.024 * S);
    const subCap = makeMesh('speaker_sub_dustcap', new THREE.SphereGeometry(rSub * 0.32, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), matSurround);
    subCap.rotation.x = Math.PI / 2;
    subCap.position.set(0, L.footH + L.subH * 0.52, subBaffleBackZ + 0.002 * S);
    animGroup.add(subSurr, subCap);

    // Twin steel stacking coupler posts bridging subwoofer to upper PA cabinet
    const couplerGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.034 * S, L.riserGap + 0.036 * S], [0, L.riserGap + 0.036 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const coupler = makeMesh(`speaker_stack_coupler_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, couplerGeo, matMetal);
        coupler.position.set(sx * (L.cabW * 0.34), L.footH + L.subH - 0.018 * S, sz * (L.cabD * 0.30));
        animGroup.add(coupler);
      }
    }
    couplerGeo.dispose();

    // Lower subwoofer corner guards
    const subCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, 0.064 * S, 0.014 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cBot = makeMesh(`speaker_sub_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, subCornerGeo, matMetal);
        cBot.position.set(sx * (L.subW * 0.5 - 0.018 * S), L.footH + 0.026 * S, sz * (L.subD * 0.5 - 0.018 * S));
        animGroup.add(cBot);
      }
    }
    subCornerGeo.dispose();
  }

  // 3. Main Upper PA Loudspeaker Enclosure
  const mainCabGeo = makeRoundedBox(L.cabW, L.mainH, L.cabD, 0.034 * S, 2, L.smoothness, 0.96);
  const mainCab = markNamedPart(makeMesh('speaker_main_cabinet', mainCabGeo, matCab));
  mainCab.position.set(0, L.mainCenterY, 0);
  animGroup.add(mainCab);
  mainCabGeo.dispose();

  // 4. Front Recessed Acoustic Baffle (+Z)
  const baffleGeo = makeRecessedPanel(
    L.cabW * 0.84, L.mainH * 0.84, L.baffleD, 0.032 * S, L.baffleRecess, 0.010 * S, { upAxis: '+z' }
  );
  const baffleMesh = markNamedPart(makeMesh('speaker_front_baffle', baffleGeo, matTrim));
  baffleMesh.position.set(0, L.mainCenterY + 0.010 * S, L.baffleCenterZ);
  animGroup.add(baffleMesh);
  baffleGeo.dispose();

  // 5. Main 15" Sculpted Woofer Driver
  const coneGeo = makeLatheProfile([
    [0, 0.004 * S], [L.rWoofer * 0.28, 0.009 * S], [L.rWoofer * 0.90, 0.032 * S],
    [L.rWoofer, 0.032 * S], [L.rWoofer, 0], [0, 0]
  ], 20);
  const wooferCone = markNamedPart(makeMesh('speaker_woofer_cone', coneGeo, matCone));
  wooferCone.rotation.x = Math.PI / 2;
  wooferCone.position.set(0, L.wooferY, L.baffleRecessBackZ - 0.004 * S);
  animGroup.add(wooferCone);
  coneGeo.dispose();

  const wooferSurround = makeMesh('speaker_woofer_surround', new THREE.TorusGeometry(L.rWoofer * 0.94, 0.016 * S, 10, 24), matSurround);
  wooferSurround.position.set(0, L.wooferY, L.baffleRecessBackZ + 0.024 * S);
  const wooferTrimRing = makeMesh('speaker_woofer_led_ring', new THREE.TorusGeometry(L.rWoofer * 1.05, 0.006 * S, 6, 24), matLed, false);
  wooferTrimRing.position.set(0, L.wooferY, L.baffleRecessBackZ + 0.018 * S);
  const wooferCap = makeMesh('speaker_woofer_dustcap', new THREE.SphereGeometry(L.rWoofer * 0.30, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), matBrass);
  wooferCap.rotation.x = Math.PI / 2;
  wooferCap.position.set(0, L.wooferY, L.baffleRecessBackZ + 0.002 * S);
  animGroup.add(wooferSurround, wooferTrimRing, wooferCap);

  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 8);
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const bolt = makeMesh(`speaker_woofer_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.rotation.x = Math.PI / 2;
    bolt.position.set(Math.cos(ang) * L.rWoofer * 1.12, L.wooferY + Math.sin(ang) * L.rWoofer * 1.12, L.baffleRecessBackZ + 0.010 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 6. High-Frequency Horn Tweeter Waveguide
  const hornW = L.cabW * 0.54;
  const hornH = L.mainH * 0.16;
  const hornGeo = makeRecessedPanel(hornW, hornH, 0.036 * S, 0.022 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' });
  const hornMesh = markNamedPart(makeMesh('speaker_tweeter_horn', hornGeo, matSurround));
  hornMesh.position.set(0, L.tweeterY, L.baffleRecessBackZ + 0.012 * S);
  animGroup.add(hornMesh);
  hornGeo.dispose();

  const tweeterDome = makeMesh('speaker_tweeter_dome', new THREE.SphereGeometry(hornH * 0.24, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), matBrass);
  tweeterDome.rotation.x = Math.PI / 2;
  tweeterDome.position.set(0, L.tweeterY, L.baffleRecessBackZ + 0.012 * S);
  animGroup.add(tweeterDome);

  const finGeo = makeRoundedBox(hornW - 0.048 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.4);
  for (const [idx, fy] of [[1, -hornH * 0.16], [2, hornH * 0.16]]) {
    const fin = makeMesh(`speaker_tweeter_fin_${idx}`, finGeo, matMetal);
    fin.position.set(0, L.tweeterY + fy, L.baffleRecessBackZ + 0.022 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 7. Twin Bass-Reflex Vent Ports
  const rPort = 0.028 * S;
  const portGeo = new THREE.TorusGeometry(rPort, 0.008 * S, 8, 16);
  const portCoreGeo = new THREE.CylinderGeometry(rPort * 0.85, rPort * 0.85, 0.012 * S, 12);
  for (const sx of [-1, 1]) {
    const px = sx * (L.cabW * 0.26);
    const py = L.mainBaseY + L.mainH * 0.14;
    const pRing = makeMesh(`speaker_bass_port_ring_${sx > 0 ? 'l' : 'r'}`, portGeo, matMetal);
    pRing.position.set(px, py, L.baffleRecessBackZ + 0.014 * S);
    const pCore = makeMesh(`speaker_bass_port_core_${sx > 0 ? 'l' : 'r'}`, portCoreGeo, matSurround);
    pCore.rotation.x = Math.PI / 2;
    pCore.position.set(px, py, L.baffleRecessBackZ + 0.008 * S);
    animGroup.add(pRing, pCore);
  }
  portGeo.dispose(); portCoreGeo.dispose();

  // 8. Front Protective Grille Bars (stepped clear of woofer surround)
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.78, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const barZ = L.baffleCenterZ + L.baffleD * 0.5 + 0.014 * S;
  for (const [bIdx, by] of [[1, L.wooferY - L.rWoofer * 0.58], [2, L.wooferY], [3, L.wooferY + L.rWoofer * 0.58]]) {
    const bar = makeMesh(`speaker_grille_bar_${bIdx}`, barGeo, matMetal);
    bar.position.set(0, by, barZ);
    animGroup.add(bar);
  }
  barGeo.dispose();

  // 9. Front Brand Nameplate Plaque + Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.048 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('speaker_front_plaque', plaqueGeo, matBrass));
  mountOnBounds(plaqueMesh, baffleMesh, '+z', 0.003 * S, [0, -L.mainH * 0.36, 0], animGroup);
  plaqueGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_speaker_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badge;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POLYSOUND PRO', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 96, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('speaker_badge_decal', plaqueMesh, matBadgeDecal, [0.16 * S, 0.038 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 10. Corner Protective Bumpers (8 corners of main cabinet)
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, 0.064 * S, 0.014 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`;
        const corner = makeMesh(`speaker_corner_${tag}`, cornerGeo, matMetal);
        const taperFactor = sy > 0 ? 0.96 : 1.0;
        corner.position.set(
          sx * (L.cabW * 0.5 * taperFactor - 0.018 * S),
          L.mainCenterY + sy * (L.mainH * 0.5 - 0.022 * S),
          sz * (L.cabD * 0.5 * taperFactor - 0.018 * S)
        );
        animGroup.add(corner);
      }
    }
  }
  cornerGeo.dispose();

  // 11. Optional Side Carry Handles & Top Rigging Fly-Points
  if (L.hasSideHandlesAndRigging) {
    const pocketGeoL = makeRecessedPanel(0.044 * S, 0.14 * S, 0.18 * S, 0.020 * S, 0.018 * S, 0.008 * S, { upAxis: '+x' });
    const pocketGeoR = makeRecessedPanel(0.044 * S, 0.14 * S, 0.18 * S, 0.020 * S, 0.018 * S, 0.008 * S, { upAxis: '-x' });
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const px = sx * (L.cabW * 0.5 + 0.008 * S);
      const pocket = markNamedPart(makeMesh(`speaker_handle_pocket_${tag}`, sx > 0 ? pocketGeoL : pocketGeoR, matTrim));
      pocket.position.set(px, L.mainCenterY, 0);
      animGroup.add(pocket);
      makeStrutBetween(
        `speaker_handle_bar_${tag}`,
        [sx * (L.cabW * 0.5 + 0.022 * S), L.mainCenterY, -0.068 * S],
        [sx * (L.cabW * 0.5 + 0.022 * S), L.mainCenterY, 0.068 * S],
        0.012 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
      );
    }
    pocketGeoL.dispose(); pocketGeoR.dispose();

    const rigBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, 0.056 * S, 0.006 * S, 1, 2.6));
    const rigRingGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 14);
    for (const [rIdx, rx, rz] of [[1, -L.cabW * 0.28, 0.08 * S], [2, L.cabW * 0.28, 0.08 * S], [3, 0, -L.cabD * 0.28]]) {
      const rBase = makeMesh(`speaker_rig_base_${rIdx}`, rigBaseGeo, matMetal);
      rBase.position.set(rx, L.totalH + 0.006 * S, rz);
      const rRing = makeMesh(`speaker_rig_eye_${rIdx}`, rigRingGeo, matBrass);
      rRing.position.set(rx, L.totalH + 0.028 * S, rz);
      animGroup.add(rBase, rRing);
    }
    rigBaseGeo.dispose(); rigRingGeo.dispose();
  }

  // 12. Top Molded Stacking Skid Rails (+Y top-down detail)
  const railGeo = makeRoundedBox(0.044 * S, 0.014 * S, L.cabD * 0.68, 0.005 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`speaker_top_skid_${sx > 0 ? 'l' : 'r'}`, railGeo, matSurround);
    rail.position.set(sx * (L.cabW * 0.36), L.totalH + 0.004 * S, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 13. Rear Recessed Amplifier & I/O Panel (-Z back-3/4 detail)
  const ampPanelGeo = makeRecessedPanel(L.ampW, L.ampH, L.ampD, 0.022 * S, L.ampRecess, 0.008 * S, { upAxis: '-z' });
  const ampPanel = markNamedPart(makeMesh('speaker_rear_amp_panel', ampPanelGeo, matTrim));
  ampPanel.position.set(0, L.mainCenterY, L.ampCenterZ);
  animGroup.add(ampPanel);
  ampPanelGeo.dispose();

  // Vertical Aluminum Heatsink Cooling Fins
  const hFinGeo = makeRoundedBox(0.010 * S, L.ampH * 0.36, 0.022 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const fx = (-2 + i) * 0.048 * S;
    const hFin = makeMesh(`speaker_heatsink_fin_${i + 1}`, hFinGeo, matMetal);
    hFin.position.set(fx, L.mainCenterY + L.ampH * 0.22, L.ampRecessBackZ - 0.008 * S);
    animGroup.add(hFin);
  }
  hFinGeo.dispose();

  // 3 Rotary Gain / EQ Knobs
  const rKnob = 0.018 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob, 0], [rKnob, 0.018 * S], [rKnob * 0.85, 0.024 * S], [0, 0.024 * S]
  ], 12);
  for (let i = 0; i < 3; i++) {
    const kx = (-1 + i) * 0.072 * S;
    const knob = makeMesh(`speaker_amp_knob_${i + 1}`, knobGeo, matBrass);
    knob.rotation.x = -Math.PI / 2;
    knob.position.set(kx, L.mainCenterY - L.ampH * 0.04, L.ampRecessBackZ - 0.002 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // Twin XLR / Speakon Input Jacks + Power Rocker Switch
  const xlrGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const xlr = makeMesh(`speaker_xlr_jack_${sx > 0 ? 'l' : 'r'}`, xlrGeo, matMetal);
    xlr.position.set(sx * 0.056 * S, L.mainCenterY - L.ampH * 0.24, L.ampRecessBackZ - 0.006 * S);
    animGroup.add(xlr);
  }
  xlrGeo.dispose();

  const pwrSwitch = makeMesh('speaker_power_switch', makeRoundedBox(0.032 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.4), matSurround);
  pwrSwitch.position.set(0, L.mainCenterY - L.ampH * 0.24, L.ampRecessBackZ - 0.006 * S);
  animGroup.add(pwrSwitch);

  // Rear 3-Bar Emissive VU Level Meter
  const vuGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const vu = makeMesh(`speaker_vu_led_${i + 1}`, vuGeo, matLed, false);
    vu.position.set(L.ampW * 0.34, L.mainCenterY - L.ampH * 0.16 + i * 0.020 * S, L.ampRecessBackZ - 0.005 * S);
    animGroup.add(vu);
  }
  vuGeo.dispose();

  // Rear Amp I/O Technical Graphics Decal
  const matAmpDecal = makeCanvasDecal('mat_speaker_amp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#191D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5B6675';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CLASS-D 1200W ACTIVE PA', w * 0.5, 44, w - 32);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('GAIN   |   LOW   |   HIGH', w * 0.5, 110, w - 36);
    ctx2d.fillText('XLR IN    PWR    LINK OUT', w * 0.5, 200, w - 36);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('speaker_rear_amp_decal', ampPanel, matAmpDecal, [L.ampW * 0.78, L.ampH * 0.44], {
    face: '-z',
    insideRecess: true,
    recessDepth: L.ampRecess,
    offsetUV: [0, -L.ampH * 0.14],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 14. Sockets & Collider
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_sound_front', animGroup, [0, L.wooferY, L.baffleCenterZ + L.baffleD * 0.5 + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_speaker_cabinet',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}