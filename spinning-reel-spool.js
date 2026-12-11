// Asset: spinning_reel_spool | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// CNC-machined spinning fishing reel spool with ported skirt, spring line clip, braided line lay, clicker ratchet, and knurled front-drag knob.

export const meta = {
  id: 'spinning_reel_spool',
  name: 'Spinning Reel Spool',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_mechanism', 'fishing_tackle', 'customizable_colorway'],
  sceneTags: ['fishing', 'reel', 'spool', 'tackle', 'cozy', 'prop', 'machined'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of drag knob cap for small fishing lures, bobbers, or status signifiers',
    port_a: 'Bottom central spindle bore for mounting onto a spinning reel rotor shaft',
    slot_1: 'Front spring-loaded line clip anchor for fishing line or leader VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_ocean',
      options: ['cobalt_ocean', 'crimson_tournament', 'champagne_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoolSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasFishingLine: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    portCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 0,
      max: 8,
      step: 2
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt 2500S Tournament Spool',
      values: { colorway: 'cobalt_ocean', accentColor: '', spoolSize: 1.0, hasFishingLine: true, portCount: 6, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Bare Classic Spool',
      values: { colorway: 'champagne_brass', accentColor: '', spoolSize: 0.80, hasFishingLine: false, portCount: 0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Offshore 5000 Ported Spool',
      values: { colorway: 'crimson_tournament', accentColor: '', spoolSize: 1.25, hasFishingLine: true, portCount: 8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night-Bite Luminous Spool',
      values: { colorway: 'cobalt_ocean', accentColor: '#00E5FF', spoolSize: 1.05, hasFishingLine: true, portCount: 6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Tournament Drum',
      values: { colorway: 'crimson_tournament', accentColor: '#FF9E2C', spoolSize: 1.15, hasFishingLine: false, portCount: 4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'telescopic_fishing_rod',
    'wooden_tackle_box',
    'brass_fishing_lure_kit',
    'woven_fish_creel_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_ocean', 'crimson_tournament', 'champagne_brass'], 'cobalt_ocean');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoolSize = clamp(options.spoolSize, 0.75, 1.30, 1.0);
  const hasFishingLine = options.hasFishingLine !== undefined ? Boolean(options.hasFishingLine) : true;
  const portCountRaw = clampInt(options.portCount, 0, 8, 6);
  const portCount = portCountRaw === 0 ? 0 : Math.max(4, portCountRaw - (portCountRaw % 2));
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, spoolSize, hasFishingLine, portCount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    cobalt_ocean: {
      anodized: '#255B9E',
      trim: '#D4A24C',
      darkAlloy: '#2C3440',
      steel: '#B8C4D0',
      line: '#59C3A8',
      rubber: '#262B33',
      glow: '#00E5FF'
    },
    crimson_tournament: {
      anodized: '#B53342',
      trim: '#E6B84C',
      darkAlloy: '#2B2F38',
      steel: '#C4CED8',
      line: '#E8D258',
      rubber: '#23262E',
      glow: '#FF9E2C'
    },
    champagne_brass: {
      anodized: '#C2A36B',
      trim: '#E8C97E',
      darkAlloy: '#3B3630',
      steel: '#BCC6CE',
      line: '#4A8E6E',
      rubber: '#342D28',
      glow: '#FFB74D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_ocean;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rSkirt = 0.23 * spoolSize * S;
  const rBase = rSkirt * 0.78;
  const rRatchetOuter = rSkirt * 0.68;
  const rRatchetInner = rSkirt * 0.56;
  const rShaft = 0.036 * S;
  const rArbor = rSkirt * 0.62;
  const rLip = rSkirt * 0.96;
  const rLineOuter = rArbor + (rLip - rArbor) * 0.76;
  const rWell = rSkirt * 0.54;
  const rKnob = rWell * 0.80;
  const rCap = rKnob * 0.56;

  const baseH = 0.048 * S;
  const skirtH = 0.165 * S;
  const bedH = 0.185 * S;
  const lipH = 0.046 * S;
  const spoolTotalH = skirtH + bedH + lipH;
  const wellFloorY = spoolTotalH - 0.056 * S;
  const knobH = 0.078 * S;
  const knobBaseY = wellFloorY + 0.008 * S;

  const L = strictLayout({
    S, spoolSize, hasFishingLine, portCount,
    rSkirt, rBase, rRatchetOuter, rRatchetInner, rShaft,
    rArbor, rLip, rLineOuter, rWell, rKnob, rCap,
    baseH, skirtH, bedH, lipH, spoolTotalH, wellFloorY, knobH, knobBaseY
  });

  const matAnodized = makeMat('mat_spool_anodized', 'primary_surface', {
    color: pal.anodized,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.25,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_spool_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matDarkAlloy = makeMat('mat_spool_dark_alloy', 'secondary_trim', {
    color: pal.darkAlloy,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matSteel = makeMat('mat_spool_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matLine = makeMat('mat_spool_line', 'cloth_accent', {
    color: pal.line,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.55
  });
  const matRubber = makeMat('mat_spool_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'knurled_grip',
    normalScale: 0.65
  });
  const matGlow = makeMat('mat_spool_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_ocean;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_spool_anodized) matByName.mat_spool_anodized.color.set(p.anodized);
    if (matByName.mat_spool_trim) matByName.mat_spool_trim.color.set(p.trim);
    if (matByName.mat_spool_dark_alloy) matByName.mat_spool_dark_alloy.color.set(p.darkAlloy);
    if (matByName.mat_spool_steel) matByName.mat_spool_steel.color.set(p.steel);
    if (matByName.mat_spool_line) matByName.mat_spool_line.color.set(p.line);
    if (matByName.mat_spool_rubber) matByName.mat_spool_rubber.color.set(p.rubber);
    if (matByName.mat_spool_glow) {
      matByName.mat_spool_glow.color.set(gHex);
      setDayEmissive(matByName.mat_spool_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_spool_glow, gHex, 1.45);
    }
  });

  const segMain = lodSeg(32, 18);
  const segMed = lodSeg(24, 14);
  const segSmall = lodSeg(12, 8);

  // 1. Fixed lower seat, clicker ratchet gear, and central spindle shaft on animGroup
  const baseSeatGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase, 0.008 * S],
    [L.rBase, L.baseH * 0.56],
    [L.rBase * 0.92, L.baseH * 0.68],
    [L.rBase * 0.74, L.baseH * 0.68],
    [L.rBase * 0.70, L.baseH + 0.018 * S],
    [0, L.baseH + 0.018 * S]
  ], segMain);
  const baseSeatMesh = markNamedPart(makeMesh('spool_base_seat', baseSeatGeo, matDarkAlloy));
  animGroup.add(baseSeatMesh);
  baseSeatGeo.dispose();

  const ratchetPts = makeCogPoints(12, L.rRatchetOuter, L.rRatchetInner, 0.45);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetPts, 0.022 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const ratchetMesh = markNamedPart(makeMesh('spool_clicker_ratchet', ratchetGeo, matTrim));
  ratchetMesh.position.set(0, L.baseH * 0.68 + 0.011 * S, 0);
  animGroup.add(ratchetMesh);
  ratchetGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, L.baseH * 0.5],
    [L.rShaft * 1.45, L.baseH * 0.5],
    [L.rShaft * 1.45, L.baseH + 0.03 * S],
    [L.rShaft, L.baseH + 0.04 * S],
    [L.rShaft, L.baseH + L.wellFloorY + 0.024 * S],
    [L.rShaft * 0.78, L.baseH + L.wellFloorY + 0.032 * S],
    [0, L.baseH + L.wellFloorY + 0.032 * S]
  ], segSmall);
  const shaftMesh = markNamedPart(makeMesh('spool_main_shaft', shaftGeo, matSteel));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // 2. Rotating spool body under zeroed rotor_pivot
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.baseH, 0], {
    role: 'spool_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_offset', { rot: [0, 0, 0] });

  const spoolShellGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rSkirt * 0.86, 0.008 * S],
    [L.rSkirt * 0.96, 0.014 * S],
    [L.rSkirt, 0.026 * S],
    [L.rSkirt, L.skirtH - 0.016 * S],
    [L.rSkirt * 0.95, L.skirtH],
    [L.rArbor * 1.04, L.skirtH + 0.014 * S],
    [L.rArbor, L.skirtH + 0.022 * S],
    [L.rArbor, L.skirtH + L.bedH - 0.018 * S],
    [L.rLip * 0.92, L.skirtH + L.bedH + 0.006 * S],
    [L.rLip, L.skirtH + L.bedH + L.lipH * 0.45],
    [L.rLip * 0.97, L.spoolTotalH - 0.008 * S],
    [L.rLip * 0.88, L.spoolTotalH],
    [L.rWell * 1.06, L.spoolTotalH],
    [L.rWell, L.spoolTotalH - 0.012 * S],
    [L.rWell, L.wellFloorY],
    [0, L.wellFloorY]
  ], segMain);
  const spoolShellMesh = markNamedPart(makeMesh('spool_body_shell', spoolShellGeo, matAnodized));
  rotorOffset.add(spoolShellMesh);
  spoolShellGeo.dispose();

  // Machined metallic trim rings stepped cleanly proud of outer walls
  const botRingGeo = makeLatheProfile([
    [0, 0.018 * S],
    [L.rSkirt + 0.008 * S, 0.018 * S],
    [L.rSkirt + 0.010 * S, 0.026 * S],
    [L.rSkirt + 0.008 * S, 0.036 * S],
    [0, 0.036 * S]
  ], segMain);
  const botRingMesh = markNamedPart(makeMesh('spool_accent_ring_bot', botRingGeo, matTrim));
  rotorOffset.add(botRingMesh);
  botRingGeo.dispose();

  const midRingGeo = makeLatheProfile([
    [0, L.skirtH - 0.022 * S],
    [L.rSkirt + 0.009 * S, L.skirtH - 0.022 * S],
    [L.rSkirt + 0.011 * S, L.skirtH - 0.012 * S],
    [L.rSkirt + 0.006 * S, L.skirtH - 0.002 * S],
    [0, L.skirtH - 0.002 * S]
  ], segMain);
  const midRingMesh = markNamedPart(makeMesh('spool_accent_ring_mid', midRingGeo, matTrim));
  rotorOffset.add(midRingMesh);
  midRingGeo.dispose();

  const lipRingGeo = makeLatheProfile([
    [0, L.skirtH + L.bedH + L.lipH * 0.22],
    [L.rLip + 0.008 * S, L.skirtH + L.bedH + L.lipH * 0.42],
    [L.rLip + 0.006 * S, L.spoolTotalH - 0.006 * S],
    [L.rLip * 0.90, L.spoolTotalH + 0.006 * S],
    [L.rWell * 1.04, L.spoolTotalH + 0.006 * S],
    [L.rWell * 1.04, L.spoolTotalH - 0.008 * S],
    [0, L.spoolTotalH - 0.008 * S]
  ], segMain);
  const lipRingMesh = markNamedPart(makeMesh('spool_lip_ring', lipRingGeo, matTrim));
  rotorOffset.add(lipRingMesh);
  lipRingGeo.dispose();

  // Inner arbor retaining collars
  const arborFlangeGeo = makeLatheProfile([
    [0, 0],
    [L.rArbor + 0.014 * S, 0],
    [L.rArbor + 0.014 * S, 0.014 * S],
    [0, 0.014 * S]
  ], segMed);
  const arborFlangeBot = makeMesh('spool_arbor_flange_bot', arborFlangeGeo, matDarkAlloy);
  arborFlangeBot.position.set(0, L.skirtH + 0.016 * S, 0);
  rotorOffset.add(arborFlangeBot);

  const arborFlangeTop = makeMesh('spool_arbor_flange_top', arborFlangeGeo, matDarkAlloy);
  arborFlangeTop.position.set(0, L.skirtH + L.bedH - 0.028 * S, 0);
  rotorOffset.add(arborFlangeTop);
  arborFlangeGeo.dispose();

  // 3. Machined skirt weight-reduction ports (evenly spaced, clearing +Z line clip)
  if (L.portCount > 0) {
    const portW = Math.min(0.044 * S, (2 * Math.PI * L.rSkirt) / (L.portCount * 2.55));
    const portH = L.skirtH * 0.44;
    const outerPill = [
      [-portW * 0.56, -portH * 0.50],
      [portW * 0.56, -portH * 0.50],
      [portW * 0.56, portH * 0.50],
      [-portW * 0.56, portH * 0.50]
    ];
    const innerHole = [
      [-portW * 0.34, -portH * 0.32],
      [portW * 0.34, -portH * 0.32],
      [portW * 0.34, portH * 0.32],
      [-portW * 0.34, portH * 0.32]
    ];
    const portBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPill, 0.016 * S, 0.004 * S, {
      axis: 'z', cornerRadius: portW * 0.42, bevelSegments: 1, holes: [innerHole]
    }));
    const portCoreGeo = makeBeveledExtrude(innerHole, 0.014 * S, 0.002 * S, {
      axis: 'z', cornerRadius: portW * 0.28, bevelSegments: 1
    });

    for (let i = 0; i < L.portCount; i++) {
      const ang = ((i + 0.5) / L.portCount) * Math.PI * 2;
      const sx = Math.sin(ang);
      const cz = Math.cos(ang);

      const bezel = makeMesh(`spool_port_bezel_${i + 1}`, portBezelGeo, matTrim);
      bezel.position.set(sx * (L.rSkirt + 0.003 * S), L.skirtH * 0.52, cz * (L.rSkirt + 0.003 * S));
      bezel.rotation.y = ang;
      rotorOffset.add(bezel);

      const core = makeMesh(`spool_port_recess_${i + 1}`, portCoreGeo, matDarkAlloy);
      core.position.set(sx * (L.rSkirt - 0.001 * S), L.skirtH * 0.52, cz * (L.rSkirt - 0.001 * S));
      core.rotation.y = ang;
      rotorOffset.add(core);
    }
    portBezelGeo.dispose();
    portCoreGeo.dispose();
  }

  // 4. Hero asymmetric spring-loaded shield line clip on +Z front skirt
  const clipW = 0.044 * S;
  const clipH = 0.072 * S;
  const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-clipW * 0.50, clipH * 0.46],
    [clipW * 0.50, clipH * 0.46],
    [clipW * 0.44, -clipH * 0.18],
    [0, -clipH * 0.54],
    [-clipW * 0.44, -clipH * 0.18]
  ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const clipMesh = markNamedPart(makeMesh('spool_line_clip', clipGeo, matSteel));
  clipMesh.position.set(0, L.skirtH * 0.53, L.rSkirt + 0.006 * S);
  rotorOffset.add(clipMesh);
  clipGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, segSmall, 6);
  const clipRivet = makeMesh('spool_clip_rivet', rivetGeo, matTrim);
  clipRivet.position.set(0, L.skirtH * 0.53 + 0.012 * S, L.rSkirt + 0.018 * S);
  rotorOffset.add(clipRivet);
  rivetGeo.dispose();

  const clipPipGeo = new THREE.SphereGeometry(0.009 * S, segSmall, 6);
  const clipPip = makeMesh('spool_clip_pip', clipPipGeo, matGlow, false);
  clipPip.position.set(0, L.skirtH * 0.53 - 0.018 * S, L.rSkirt + 0.018 * S);
  rotorOffset.add(clipPip);
  clipPipGeo.dispose();

  // 5. Braided fishing line lay OR exposed knurled rubber arbor band
  if (L.hasFishingLine) {
    const yBot = L.skirtH + 0.018 * S;
    const yTop = L.skirtH + L.bedH - 0.016 * S;
    const yMid = (yBot + yTop) * 0.5;
    const lineBodyGeo = makeLatheProfile([
      [0, yBot],
      [L.rLineOuter * 0.96, yBot],
      [L.rLineOuter, yBot + 0.018 * S],
      [L.rLineOuter * 1.015, yMid],
      [L.rLineOuter, yTop - 0.018 * S],
      [L.rLineOuter * 0.96, yTop],
      [0, yTop]
    ], segMain);
    const lineBodyMesh = markNamedPart(makeMesh('spool_braid_line', lineBodyGeo, matLine));
    rotorOffset.add(lineBodyMesh);
    lineBodyGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
      (_y, t) => L.rLineOuter * (0.995 + Math.sin(t * Math.PI) * 0.022),
      yBot + 0.012 * S,
      yTop - 0.012 * S,
      { turns: 5, samples: 48, thickness: 0.006 * S, width: 0.012 * S, embed: 0.002 * S, profile: 'round' }
    );
    const wrapMesh = makeMesh('spool_line_wraps', wrapGeo, matLine);
    rotorOffset.add(wrapMesh);
    wrapGeo.dispose();

    const leaderGeo = makeTaperedTube([
      [0.024 * S, yBot + 0.025 * S, L.rLineOuter - 0.004 * S],
      [0.014 * S, L.skirtH + 0.006 * S, L.rSkirt + 0.014 * S],
      [0.004 * S, L.skirtH * 0.68, L.rSkirt + 0.015 * S],
      [0, L.skirtH * 0.52, L.rSkirt + 0.011 * S]
    ], [0.005 * S, 0.005 * S, 0.0045 * S, 0.004 * S], 12, 6, { capEnds: true });
    const leaderMesh = makeMesh('spool_line_leader', leaderGeo, matLine);
    rotorOffset.add(leaderMesh);
    leaderGeo.dispose();
  } else {
    const arborGripGeo = makeLatheProfile([
      [0, L.skirtH + 0.036 * S],
      [L.rArbor + 0.011 * S, L.skirtH + 0.036 * S],
      [L.rArbor + 0.013 * S, L.skirtH + L.bedH * 0.5],
      [L.rArbor + 0.011 * S, L.skirtH + L.bedH - 0.036 * S],
      [0, L.skirtH + L.bedH - 0.036 * S]
    ], segMed);
    const arborGripMesh = markNamedPart(makeMesh('spool_arbor_grip', arborGripGeo, matRubber));
    rotorOffset.add(arborGripMesh);
    arborGripGeo.dispose();
  }

  // Countersunk rim bolts on upper lip flange (top-down mechanical detail)
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.012 * S, 6);
  const boltRingR = (L.rWell * 1.06 + L.rLip * 0.88) * 0.5;
  for (let bi = 0; bi < 3; bi++) {
    const bAng = (bi / 3) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`spool_top_bolt_${bi + 1}`, boltGeo, matSteel);
    bolt.position.set(Math.sin(bAng) * boltRingR, L.spoolTotalH + 0.004 * S, Math.cos(bAng) * boltRingR);
    rotorOffset.add(bolt);
  }
  boltGeo.dispose();

  // 6. Articulated top front-drag adjustment knob under zeroed gear_pivot
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', rotorOffset, [0, L.knobBaseY, 0], {
    role: 'drag_knob',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const knobOffset = makeOffsetGroup(gearPivot, 'drag_knob_offset', { rot: [0, 0, 0] });

  const knobDrumGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.92, 0],
    [L.rKnob, 0.012 * S],
    [L.rKnob, L.knobH * 0.62],
    [L.rKnob * 0.90, L.knobH * 0.82],
    [L.rCap * 1.08, L.knobH * 0.82],
    [0, L.knobH * 0.82]
  ], segMed);
  const knobDrumMesh = markNamedPart(makeMesh('drag_knob_drum', knobDrumGeo, matDarkAlloy));
  knobOffset.add(knobDrumMesh);
  knobDrumGeo.dispose();

  const glowRingGeo = makeLatheProfile([
    [0, L.knobH * 0.58],
    [L.rKnob * 0.98, L.knobH * 0.58],
    [L.rKnob * 0.98, L.knobH * 0.70],
    [0, L.knobH * 0.70]
  ], segMed);
  const glowRingMesh = markNamedPart(makeMesh('drag_knob_glow_ring', glowRingGeo, matGlow, false));
  knobOffset.add(glowRingMesh);
  glowRingGeo.dispose();

  const wingLen = L.rKnob * 2.18;
  const wingThick = L.rKnob * 0.56;
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-wingLen * 0.50, -wingThick * 0.38],
    [-wingLen * 0.24, -wingThick * 0.50],
    [wingLen * 0.24, -wingThick * 0.50],
    [wingLen * 0.50, -wingThick * 0.38],
    [wingLen * 0.50, wingThick * 0.38],
    [wingLen * 0.24, wingThick * 0.50],
    [-wingLen * 0.24, wingThick * 0.50],
    [-wingLen * 0.50, wingThick * 0.38]
  ], L.knobH * 0.44, 0.006 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const wingMesh = markNamedPart(makeMesh('drag_knob_wing', wingGeo, matAnodized));
  wingMesh.position.set(0, L.knobH * 0.76, 0);
  knobOffset.add(wingMesh);
  wingGeo.dispose();

  const padGeo = makeRoundedBox(L.rKnob * 0.46, L.knobH * 0.34, wingThick * 0.94, 0.008 * S, 1, 2.4);
  for (const [pTag, sx] of [['l', 1], ['r', -1]]) {
    const pad = makeMesh(`drag_knob_pad_${pTag}`, padGeo, matRubber);
    pad.position.set(sx * (wingLen * 0.34), L.knobH * 0.76, 0);
    knobOffset.add(pad);
  }
  padGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rCap, 0],
    [L.rCap, 0.014 * S],
    [L.rCap * 0.94, 0.018 * S],
    [0, 0.018 * S]
  ], segMed);
  const capMesh = markNamedPart(makeMesh('drag_knob_cap', capGeo, matTrim));
  capMesh.position.set(0, L.knobH * 0.94, 0);
  knobOffset.add(capMesh);
  capGeo.dispose();

  // Circular top drag-tension dial medallion
  const matDialDecal = makeCanvasDecal('mat_drag_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#1E242D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    for (let t = 0; t < 16; t++) {
      const a = (t / 16) * Math.PI * 2;
      const r0 = rad - (t % 4 === 0 ? 28 : 18);
      const r1 = rad - 10;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRAG', cx, cy - 22, w * 0.55);

    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('2500S', cx, cy + 16, w * 0.55);

    ctx2d.fillStyle = '#59C3A8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MAX 8KG', cx, cy + 48, w * 0.52);
  }, {
    width: 256,
    height: 256,
    roughness: 0.30,
    metalness: 0.25,
    clipCircle: true
  });

  const dialDiam = L.rCap * 1.66;
  mountSurfaceDecal('drag_knob_dial_decal', capMesh, matDialDecal, [dialDiam, dialDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: knobOffset
  });

  // 7. Standard sockets & analytical colliders
  addSocket('top_stack', knobOffset, [0, L.knobH * 0.94 + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('port_a', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['pipe_port', 'tool']
  });
  addSocket('slot_1', rotorOffset, [0, L.skirtH * 0.53, L.rSkirt + 0.024 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_spool_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(knobOffset, {
    name: 'col_drag_knob',
    type: 'box',
    parentNode: knobOffset,
    layer: 'mechanism'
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