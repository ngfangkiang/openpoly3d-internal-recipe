// Asset: studio_bass_trap | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Studio acoustic corner bass trap with recessed mineral-wool core, parametric diffuser slats, rear air-gap cleats, and night bias LEDs.

export const meta = {
  id: 'studio_bass_trap',
  name: 'Studio Acoustic Bass Trap',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'acoustic_treatment', 'stackable_column', 'customizable_colorway'],
  sceneTags: ['studio', 'acoustic', 'bass_trap', 'audio', 'creator_studio', 'music', 'soundproofing'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center deck for stacking a second bass trap module or placing small studio accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_charcoal',
      options: ['walnut_charcoal', 'birch_slate', 'obsidian_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trapHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.90,
      max: 1.80,
      step: 0.10
    },
    slatStyle: {
      type: 'select',
      group: 'structure',
      default: 'vertical_slats',
      options: ['vertical_slats', 'horizontal_louvers', 'open_fabric']
    },
    hasTopDiffuserCap: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Studio Trap',
      values: { colorway: 'walnut_charcoal', accentColor: '', trapHeight: 1.28, slatStyle: 'vertical_slats', hasTopDiffuserCap: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Broadband Cube',
      values: { colorway: 'birch_slate', accentColor: '', trapHeight: 0.90, slatStyle: 'open_fabric', hasTopDiffuserCap: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Mastering Column',
      values: { colorway: 'obsidian_crimson', accentColor: '', trapHeight: 1.80, slatStyle: 'vertical_slats', hasTopDiffuserCap: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Mix Bias Glow',
      values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', trapHeight: 1.40, slatStyle: 'horizontal_louvers', hasTopDiffuserCap: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Birch Louvered Panel',
      values: { colorway: 'birch_slate', accentColor: '#FF9E2C', trapHeight: 1.20, slatStyle: 'horizontal_louvers', hasTopDiffuserCap: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_monitor_speaker',
    'acoustic_wall_diffuser',
    'podcast_condenser_mic',
    'studio_mixing_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_charcoal', 'birch_slate', 'obsidian_crimson'], 'walnut_charcoal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trapHeight = clamp(options.trapHeight, 0.90, 1.80, 1.28);
  const slatStyle = pick(options.slatStyle, ['vertical_slats', 'horizontal_louvers', 'open_fabric'], 'vertical_slats');
  const hasTopDiffuserCap = options.hasTopDiffuserCap !== undefined ? Boolean(options.hasTopDiffuserCap) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trapHeight, slatStyle, hasTopDiffuserCap, nightMode, scale: S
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
    walnut_charcoal:  { wood: '#7C4F2B', fabric: '#343A42', plinth: '#2A2E35', brass: '#D4A24C', steel: '#8B96A4', rubber: '#22262C', led: '#FF9E2C' },
    birch_slate:      { wood: '#D4B489', fabric: '#4B5563', plinth: '#374151', brass: '#C2CDD8', steel: '#64748B', rubber: '#252A32', led: '#00E5FF' },
    obsidian_crimson: { wood: '#2B3038', fabric: '#8F2936', plinth: '#1E2229', brass: '#D4A24C', steel: '#7A8492', rubber: '#181B20', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_charcoal;
  const ledHex = resolveHex(accentColor, pal.led);

  const footH = 0.042 * S;
  const plinthH = 0.056 * S;
  const capH = hasTopDiffuserCap ? 0.072 * S : 0.028 * S;
  const bodyW = 0.56 * S;
  const bodyD = 0.34 * S;
  const bodyH = Math.max(0.68 * S, trapHeight * S - footH - plinthH - capH);
  const frameBorder = 0.044 * S;
  const frontRecessD = 0.072 * S;
  const innerW = bodyW - frameBorder * 2;
  const innerH = bodyH - frameBorder * 2;
  const bodyCenterY = footH + plinthH + bodyH * 0.5;
  const topBaseY = footH + plinthH + bodyH;
  const topSurfaceY = topBaseY + capH;

  const L = strictLayout({
    S, footH, plinthH, capH, bodyW, bodyD, bodyH,
    frameBorder, frontRecessD, innerW, innerH,
    bodyCenterY, topBaseY, topSurfaceY,
    plinthW: bodyW + 0.052 * S,
    plinthD: bodyD + 0.044 * S,
    smooth: roleProfile.smoothness || 2.45
  });

  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matFabric = makeMat('mat_trap_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPlinth = makeMat('mat_trap_plinth', 'primary_surface', {
    color: pal.plinth, roughness: 0.46, metalness: 0.08
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_trap_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_trap_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matLed = makeMat('mat_trap_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_charcoal;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_fabric) matByName.mat_trap_fabric.color.set(p.fabric);
    if (matByName.mat_trap_plinth) matByName.mat_trap_plinth.color.set(p.plinth);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_steel) matByName.mat_trap_steel.color.set(p.steel);
    if (matByName.mat_trap_rubber) matByName.mat_trap_rubber.color.set(p.rubber);
    if (matByName.mat_trap_led) {
      matByName.mat_trap_led.color.set(gHex);
      setDayEmissive(matByName.mat_trap_led, gHex, 0.16);
      setNightEmissive(matByName.mat_trap_led, gHex, 1.45);
    }
  });

  // 1. Isolation feet & weighted plinth
  const rFootPad = 0.030 * S;
  const padGeo = makeLatheProfile([
    [0, 0], [rFootPad, 0], [rFootPad, 0.011 * S], [rFootPad * 0.82, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const spikeGeo = makeLatheProfile([
    [0, 0.010 * S], [0.014 * S, 0.010 * S], [0.022 * S, L.footH * 0.65], [0.028 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.068 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.058 * S);
      const pad = makeMesh(`trap_foot_pad_${tag}`, padGeo, matRubber);
      pad.position.set(fx, 0, fz);
      const spike = makeMesh(`trap_foot_spike_${tag}`, spikeGeo, matBrass);
      spike.position.set(fx, 0, fz);
      animGroup.add(pad, spike);
    }
  }
  padGeo.dispose();
  spikeGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('trap_base_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.018 * S, 0.014 * S, L.bodyD + 0.018 * S, 0.005 * S, 1, 2.6));
  const collarMesh = markNamedPart(makeMesh('trap_plinth_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.footH + L.plinthH + 0.005 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Primary recessed acoustic cabinet body & mineral-wool core
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.frameBorder, L.frontRecessD, 0.014 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('trap_acoustic_frame', bodyGeo, matWood));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const coreThick = L.frontRecessD * 0.52;
  const coreGeo = makeRoundedBox(L.innerW - 0.012 * S, L.innerH - 0.012 * S, coreThick, 0.010 * S, 2, 2.3);
  const coreMesh = markNamedPart(makeMesh('trap_mineral_core', coreGeo, matFabric));
  coreMesh.position.set(0, L.bodyCenterY, L.bodyD * 0.5 - L.frontRecessD + coreThick * 0.5 + 0.006 * S);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // Side decorative acoustic chamfer ribs (adds profile depth from 3/4 views)
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.bodyH - 0.10 * S, 0.044 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [rIdx, rz] of [[1, -L.bodyD * 0.24], [2, L.bodyD * 0.22]]) {
      const rib = makeMesh(`trap_side_rib_${tag}_${rIdx}`, sideRibGeo, matPlinth);
      rib.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY, rz);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  // 3. Parametric front acoustic diffuser / slat face
  const slatPlaneZ = L.bodyD * 0.5 - 0.018 * S;
  if (slatStyle === 'vertical_slats') {
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.008 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.6));
    for (const [rIdx, ry] of [[1, L.bodyCenterY - L.innerH * 0.5 + 0.016 * S], [2, L.bodyCenterY + L.innerH * 0.5 - 0.016 * S]]) {
      const rail = makeMesh(`trap_slat_rail_${rIdx}`, railGeo, matBrass);
      rail.position.set(0, ry, slatPlaneZ - 0.006 * S);
      animGroup.add(rail);
    }
    railGeo.dispose();

    const slatCount = 7;
    const slatW = (L.innerW * 0.56) / slatCount;
    const slatSpan = L.innerW - 0.064 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, L.innerH - 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.5));
    for (let i = 0; i < slatCount; i++) {
      const u = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
      const slat = makeMesh(`trap_v_slat_${i + 1}`, slatGeo, matWood);
      slat.position.set(u * slatSpan, L.bodyCenterY, slatPlaneZ);
      animGroup.add(slat);
    }
    slatGeo.dispose();
  } else if (slatStyle === 'horizontal_louvers') {
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.innerH - 0.010 * S, 0.024 * S, 0.005 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const stile = makeMesh(`trap_louver_stile_${sx > 0 ? 'l' : 'r'}`, stileGeo, matBrass);
      stile.position.set(sx * (L.innerW * 0.5 - 0.018 * S), L.bodyCenterY, slatPlaneZ - 0.004 * S);
      animGroup.add(stile);
    }
    stileGeo.dispose();

    const louverCount = Math.max(6, Math.round(L.innerH / (0.14 * S)));
    const louverSpan = L.innerH - 0.095 * S;
    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.036 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.5));
    for (let i = 0; i < louverCount; i++) {
      const u = louverCount > 1 ? i / (louverCount - 1) - 0.5 : 0;
      const louver = makeMesh(`trap_h_louver_${i + 1}`, louverGeo, matWood);
      louver.position.set(0, L.bodyCenterY + u * louverSpan, slatPlaneZ);
      louver.rotation.x = -0.24;
      animGroup.add(louver);
    }
    louverGeo.dispose();
  } else {
    // open_fabric: exposed sculpted acoustic ribs + 3 horizontal brass tension bands
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.008 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const [bIdx, yFrac] of [[1, -0.32], [2, 0.0], [3, 0.32]]) {
      const by = L.bodyCenterY + L.innerH * yFrac;
      const band = makeMesh(`trap_tension_band_${bIdx}`, bandGeo, matBrass);
      band.position.set(0, by, slatPlaneZ - 0.006 * S);
      animGroup.add(band);
      for (const sx of [-1, 1]) {
        const stud = makeMesh(`trap_band_stud_${bIdx}_${sx > 0 ? 'l' : 'r'}`, studGeo, matSteel);
        stud.position.set(sx * (L.innerW * 0.5 - 0.024 * S), by, slatPlaneZ + 0.002 * S);
        animGroup.add(stud);
      }
    }
    bandGeo.dispose();
    studGeo.dispose();
  }

  // 4. Front lower brand badge decal + calibration status LED
  const badgeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const badgeFrame = markNamedPart(makeMesh('trap_front_badge', badgeFrameGeo, matPlinth));
  mountOnBounds(badgeFrame, bodyMesh, '+z', 0.002 * S, [0, -L.bodyH * 0.5 + L.frameBorder * 0.5, 0], animGroup);
  badgeFrameGeo.dispose();

  const matFrontBadgeDecal = makeCanvasDecal('mat_trap_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F3E5C8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BASS TRAP 60Hz', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('trap_badge_label', badgeFrame, matFrontBadgeDecal, [0.142 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const frontLedGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const frontLed = markNamedPart(makeMesh('trap_status_led', frontLedGeo, matLed, false));
  frontLed.position.set(0.105 * S, L.footH + L.plinthH + L.frameBorder * 0.5, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(frontLed);
  frontLedGeo.dispose();

  // 5. Top cap: either 5-well QRD acoustic diffuser crown or clean stack deck
  if (hasTopDiffuserCap) {
    const capBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, 0.024 * S, L.bodyD + 0.016 * S, 0.008 * S, 2, L.smooth));
    const capBase = markNamedPart(makeMesh('trap_diffuser_cap_base', capBaseGeo, matPlinth));
    capBase.position.set(0, L.topBaseY + 0.010 * S, 0);
    animGroup.add(capBase);
    capBaseGeo.dispose();

    const wellHeights = [0.022, 0.044, 0.032, 0.048, 0.026];
    const wellCount = wellHeights.length;
    const wellW = (L.bodyW - 0.072 * S) / wellCount;
    for (let i = 0; i < wellCount; i++) {
      const wh = wellHeights[i] * S;
      const wx = ((i + 0.5) / wellCount - 0.5) * (L.bodyW - 0.056 * S);
      const wellGeo = bakeConvexEdgeHighlight(makeRoundedBox(wellW - 0.008 * S, wh, L.bodyD - 0.052 * S, 0.006 * S, 1, 2.5));
      const well = makeMesh(`trap_qrd_well_${i + 1}`, wellGeo, i % 2 === 0 ? matWood : matFabric);
      well.position.set(wx, L.topBaseY + 0.022 * S + wh * 0.5, 0);
      animGroup.add(well);
      wellGeo.dispose();
    }

    const capTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.016 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    for (const sz of [-1, 1]) {
      const trim = makeMesh(`trap_cap_trim_${sz > 0 ? 'f' : 'b'}`, capTrimGeo, matBrass);
      trim.position.set(0, L.topBaseY + 0.026 * S, sz * (L.bodyD * 0.5 - 0.010 * S));
      animGroup.add(trim);
    }
    capTrimGeo.dispose();
  } else {
    const flatCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, L.capH, L.bodyD + 0.012 * S, 0.008 * S, 2, L.smooth));
    const flatCap = markNamedPart(makeMesh('trap_top_deck', flatCapGeo, matWood));
    flatCap.position.set(0, L.topBaseY + L.capH * 0.5 - 0.002 * S, 0);
    animGroup.add(flatCap);
    flatCapGeo.dispose();

    const deckRingGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.068 * S, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const deckRing = makeMesh('trap_stack_medallion', deckRingGeo, matBrass);
    deckRing.position.set(0, L.topSurfaceY - 0.003 * S, 0);
    animGroup.add(deckRing);
    deckRingGeo.dispose();
  }

  // 6. Back-3/4 detail: rear tuning bay, French cleat rails, rubber air-gap standoffs, spec decal & bias LEDs
  const rearBayD = 0.024 * S;
  const rearBayGeo = makeRecessedPanel(L.bodyW - 0.095 * S, L.bodyH - 0.14 * S, rearBayD, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const rearBay = markNamedPart(makeMesh('trap_rear_vent_panel', rearBayGeo, matPlinth));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 - rearBayD * 0.5 + 0.008 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.14 * S, 0.036 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.010 * S, 6);
  boltGeo.rotateX(Math.PI / 2);
  for (const [cIdx, yFrac] of [[1, 0.28], [2, -0.28]]) {
    const cy = L.bodyCenterY + L.bodyH * yFrac;
    const cleat = markNamedPart(makeMesh(`trap_rear_cleat_${cIdx}`, cleatGeo, matSteel));
    cleat.position.set(0, cy, -L.bodyD * 0.5 - 0.014 * S);
    animGroup.add(cleat);
    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`trap_cleat_bolt_${cIdx}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.bodyW * 0.5 - 0.11 * S), cy, -L.bodyD * 0.5 - 0.024 * S);
      animGroup.add(bolt);
    }
  }
  cleatGeo.dispose();
  boltGeo.dispose();

  const rBumper = 0.018 * S;
  const bumperGeo = makeLatheProfile([
    [0, 0], [rBumper, 0], [rBumper * 0.85, 0.022 * S], [0, 0.022 * S]
  ], 10);
  bumperGeo.rotateX(-Math.PI / 2);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const bumper = makeMesh(`trap_rear_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.045 * S), L.bodyCenterY + sy * (L.bodyH * 0.5 - 0.065 * S), -L.bodyD * 0.5 + 0.004 * S);
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const specPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.11 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const specPlate = markNamedPart(makeMesh('trap_rear_spec_plate', specPlateGeo, matSteel));
  specPlate.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 - 0.012 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_trap_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8B96A4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5E7EB';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('NRC 0.95 · 50-500Hz', 22, 36, w - 44);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(24, h - 26);
    ctx2d.quadraticCurveTo(w * 0.42, 54, w - 24, 58);
    ctx2d.stroke();
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.20 });
  mountSurfaceDecal('trap_rear_spec_label', specPlate, matSpecDecal, [0.184 * S, 0.096 * S], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Subtle rear-edge studio bias LED diffuser strips (<= 10% accent area)
  const ledStripGeo = makeRoundedBox(0.010 * S, L.bodyH - 0.16 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const strip = markNamedPart(makeMesh(`trap_bias_led_${sx > 0 ? 'l' : 'r'}`, ledStripGeo, matLed, false));
    strip.position.set(sx * (L.bodyW * 0.5 - 0.018 * S), L.bodyCenterY, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(strip);
  }
  ledStripGeo.dispose();

  // 7. Sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bass_trap_body',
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