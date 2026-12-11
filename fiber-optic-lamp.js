// Asset: fiber_optic_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Tabletop ambient fiber optic luminaire with sculpted tulip pedestal, rotary prism core, and tiered light-piped spray.

export const meta = {
  id: 'fiber_optic_lamp',
  name: 'Fiber Optic Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'emissive_lamp', 'toggle_switch', 'customizable_colorway'],
  sceneTags: ['lamp', 'lighting', 'fiber_optic', 'retro', 'ambient', 'tabletop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Optical spray crown center for floating sparkle or ambient glow VFX',
    table_contact: 'Bottom center contact anchor for tabletop or pedestal snapping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_chrome',
      options: ['retro_chrome', 'midnight_obsidian', 'pastel_vinyl']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spraySpread: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.65,
      max: 1.35,
      step: 0.05
    },
    fiberTier: {
      type: 'select',
      group: 'structure',
      default: 'double_bloom',
      options: ['classic_fountain', 'double_bloom', 'crystal_crown']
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
      label: 'Retro Chrome Bloom',
      values: { colorway: 'retro_chrome', accentColor: '', spraySpread: 1.0, fiberTier: 'double_bloom', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pastel Fountain',
      values: { colorway: 'pastel_vinyl', accentColor: '', spraySpread: 0.70, fiberTier: 'classic_fountain', nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Crown',
      values: { colorway: 'midnight_obsidian', accentColor: '', spraySpread: 1.30, fiberTier: 'crystal_crown', nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Midnight Glow',
      values: { colorway: 'midnight_obsidian', accentColor: '#00E5FF', spraySpread: 1.05, fiberTier: 'double_bloom', nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Magenta Crystal Crown',
      values: { colorway: 'retro_chrome', accentColor: '#FF3B6B', spraySpread: 1.20, fiberTier: 'crystal_crown', nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'retro_lava_lamp',
    'neon_desk_sign',
    'plasma_globe_lamp',
    'vintage_table_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_chrome', 'midnight_obsidian', 'pastel_vinyl'], 'retro_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spraySpread = clamp(options.spraySpread, 0.65, 1.35, 1.0);
  const fiberTier = pick(options.fiberTier, ['classic_fountain', 'double_bloom', 'crystal_crown'], 'double_bloom');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, spraySpread, fiberTier, nightMode, scale: scaleVal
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
    retro_chrome: {
      body: '#C8D2DC', trim: '#D4A24C', dark: '#3A414A', rubber: '#282D34',
      fiber: '#DDF6FF', glowA: '#00E5FF', glowB: '#FF3B6B'
    },
    midnight_obsidian: {
      body: '#353C48', trim: '#B8C4D0', dark: '#232830', rubber: '#1C2026',
      fiber: '#E3ECFF', glowA: '#7C4DFF', glowB: '#00E5FF'
    },
    pastel_vinyl: {
      body: '#F4DFD0', trim: '#E5B268', dark: '#5A4D58', rubber: '#453B44',
      fiber: '#FFF4FA', glowA: '#FF6EA8', glowB: '#FFBE3B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_chrome;
  const glowHexA = resolveHex(accentColor, pal.glowA);
  const glowHexB = pal.glowB;

  const S = scaleVal;
  const footH = 0.018 * S;
  const rFoot = 0.118 * S;
  const rBaseBot = 0.122 * S;
  const rWaist = 0.068 * S;
  const rCollar = 0.088 * S;
  const rFerrule = 0.044 * S;
  const baseH = 0.215 * S;
  const baseTopY = footH + baseH;
  const collarH = 0.056 * S;
  const collarTopY = baseTopY + collarH;
  const ferruleH = 0.034 * S;
  const ferruleTopY = collarTopY + ferruleH;
  const sprayH = 0.275 * S * (0.85 + 0.15 * spraySpread);
  const sprayRadius = 0.235 * S * spraySpread;
  const rFiberRoot = 0.0046 * S;
  const rFiberTip = 0.0022 * S;
  const rTipBead = 0.0092 * S;
  const hasRibs = fiberTier !== 'classic_fountain';
  const hasCrystalCrown = fiberTier === 'crystal_crown';

  const L = strictLayout({
    S, footH, rFoot, rBaseBot, rWaist, rCollar, rFerrule,
    baseH, baseTopY, collarH, collarTopY, ferruleH, ferruleTopY,
    sprayH, sprayRadius, rFiberRoot, rFiberTip, rTipBead,
    hasRibs, hasCrystalCrown
  });

  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBody = makeMat('mat_lamp_body', 'primary_surface', {
    color: pal.body, roughness: colorway === 'retro_chrome' ? 0.32 : 0.44,
    metalness: colorway === 'retro_chrome' ? 0.42 : 0.08,
    hdrMetalness: colorway === 'retro_chrome' ? 0.78 : 0.12,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_lamp_metal', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_lamp_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.56, metalness: 0.18, microTexture: true, microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matFiber = makeMat('mat_lamp_fiber_strand', 'glass_clear', {
    color: pal.fiber, roughness: 0.14, metalness: 0.10,
    transparent: true, opacity: 0.78, depthWrite: true,
    emissive: glowHexA, emissiveIntensity: nightMode ? 0.26 : 0.05,
    dayEmissive: glowHexA, dayEmissiveIntensity: 0.05,
    nightEmissive: glowHexA, nightEmissiveIntensity: 0.26,
    nightUseAccent: true
  });
  const matGlowA = makeMat('mat_lamp_glow_primary', 'emissive_core', {
    color: glowHexA, roughness: 0.12, metalness: 0.14,
    emissive: glowHexA, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHexA, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHexA, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlowB = makeMat('mat_lamp_glow_secondary', 'emissive_core', {
    color: glowHexB, roughness: 0.12, metalness: 0.14,
    emissive: glowHexB, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHexB, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHexB, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_chrome;
    const gA = rHex(applied.accentColor, p.glowA);
    const gB = p.glowB;
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_body) matByName.mat_lamp_body.color.set(p.body);
    if (matByName.mat_lamp_metal) matByName.mat_lamp_metal.color.set(p.trim);
    if (matByName.mat_lamp_dark) matByName.mat_lamp_dark.color.set(p.dark);
    if (matByName.mat_lamp_fiber_strand) {
      matByName.mat_lamp_fiber_strand.color.set(p.fiber);
      setDayEmissive(matByName.mat_lamp_fiber_strand, gA, 0.05);
      setNightEmissive(matByName.mat_lamp_fiber_strand, gA, 0.26);
    }
    if (matByName.mat_lamp_glow_primary) {
      matByName.mat_lamp_glow_primary.color.set(gA);
      setDayEmissive(matByName.mat_lamp_glow_primary, gA, 0.28);
      setNightEmissive(matByName.mat_lamp_glow_primary, gA, 1.55);
    }
    if (matByName.mat_lamp_glow_secondary) {
      matByName.mat_lamp_glow_secondary.color.set(gB);
      setDayEmissive(matByName.mat_lamp_glow_secondary, gB, 0.24);
      setNightEmissive(matByName.mat_lamp_glow_secondary, gB, 1.45);
    }
  });

  const baseGroup = makeGroup('lamp_base_group');
  const sprayGroup = makeGroup('lamp_spray_group');
  animGroup.add(baseGroup);
  animGroup.add(sprayGroup);

  // 1. Weighted Non-Slip Foot Pad
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.98, L.footH],
    [0, L.footH]
  ], 24);
  const footMesh = markNamedPart(makeMesh('lamp_rubber_foot', footGeo, matRubber));
  baseGroup.add(footMesh);
  footGeo.dispose();

  // 2. Sculpted Tulip Pedestal Housing (Watertight S-Curve Profile)
  const plinthGeo = makeLatheProfile([
    [0, L.footH - 0.004 * S],
    [L.rBaseBot * 0.96, L.footH - 0.004 * S],
    [L.rBaseBot, L.footH + 0.018 * S],
    [L.rBaseBot * 0.94, L.footH + 0.058 * S],
    [L.rWaist * 1.08, L.footH + 0.112 * S],
    [L.rWaist, L.footH + 0.148 * S],
    [L.rCollar * 0.96, L.footH + 0.192 * S],
    [L.rCollar, L.baseTopY],
    [L.rCollar * 0.80, L.baseTopY + 0.006 * S],
    [0, L.baseTopY + 0.006 * S]
  ], 28);
  const plinthMesh = markNamedPart(makeMesh('lamp_pedestal_body', plinthGeo, matBody));
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Lower and Upper Metallic Trim Rings
  const botRingGeo = new THREE.TorusGeometry(L.rBaseBot * 0.995, 0.0075 * S, 8, 28);
  const botRing = markNamedPart(makeMesh('lamp_trim_ring_bot', botRingGeo, matMetal));
  botRing.rotation.x = Math.PI / 2;
  botRing.position.set(0, L.footH + 0.016 * S, 0);
  baseGroup.add(botRing);
  botRingGeo.dispose();

  const topRingGeo = new THREE.TorusGeometry(L.rCollar * 0.98, 0.0085 * S, 8, 28);
  const topRing = markNamedPart(makeMesh('lamp_trim_ring_top', topRingGeo, matMetal));
  topRing.rotation.x = Math.PI / 2;
  topRing.position.set(0, L.baseTopY, 0);
  baseGroup.add(topRing);
  topRingGeo.dispose();

  // 3. Front Recessed Control Switch Console (+Z)
  const ctrlBezelGeo = makeRecessedPanel(0.068 * S, 0.044 * S, 0.026 * S, 0.009 * S, 0.010 * S, 0.005 * S, { face: '+z' });
  const ctrlBezel = markNamedPart(makeMesh('lamp_switch_bezel', ctrlBezelGeo, matDark));
  ctrlBezel.position.set(0, L.footH + 0.044 * S, L.rBaseBot * 0.92);
  ctrlBezel.rotation.x = -0.18;
  baseGroup.add(ctrlBezel);
  ctrlBezelGeo.dispose();

  const switchPivot = markNamedPart(mountPivotAtLocal('switch_pivot', baseGroup, [
    -0.009 * S, L.footH + 0.044 * S, L.rBaseBot * 0.92 + 0.007 * S
  ], {
    role: 'toggle_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const switchOffset = makeOffsetGroup(switchPivot, 'switch_toggle_offset', {
    rot: [nightMode ? -0.32 : 0.32, 0, 0]
  });
  const switchKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4));
  const switchKnob = makeMesh('lamp_power_rocker', switchKnobGeo, matMetal);
  switchKnob.position.set(0, 0, 0.004 * S);
  switchOffset.add(switchKnob);
  switchKnobGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.0065 * S, 10, 8);
  const statusLed = makeMesh('lamp_status_led', statusLedGeo, matGlowA, false);
  statusLed.position.set(0.016 * S, L.footH + 0.044 * S, L.rBaseBot * 0.92 + 0.009 * S);
  baseGroup.add(statusLed);
  statusLedGeo.dispose();

  // Front Branded Nameplate Decal
  const matBadgeDecal = makeCanvasDecal('mat_lamp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5FAFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUMEN-77', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('lamp_front_badge', plinthMesh, matBadgeDecal, [0.068 * S, 0.024 * S], {
    face: '+z',
    offsetUV: [0, 0.046 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: baseGroup
  });

  // 4. Back-3/4 Industrial Detail (-Z: Power Jack, Strain Relief & Vent Louvers)
  const jackHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.024 * S, 0.006 * S, 2, 2.4));
  const jackHousing = markNamedPart(makeMesh('lamp_power_jack', jackHousingGeo, matDark));
  jackHousing.position.set(0, L.footH + 0.034 * S, -L.rBaseBot * 0.94);
  baseGroup.add(jackHousing);
  jackHousingGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.footH + 0.030 * S, -L.rBaseBot * 0.96],
    [0, L.footH + 0.022 * S, -L.rBaseBot * 1.14],
    [0.018 * S, L.footH * 0.72, -L.rBaseBot * 1.28],
    [0.048 * S, L.footH * 0.55, -L.rBaseBot * 1.36]
  ], [0.0085 * S, 0.0062 * S, 0.0055 * S, 0.0052 * S], 10, 8, { capEnds: true });
  const cordMesh = makeMesh('lamp_cord_stub', cordGeo, matRubber);
  baseGroup.add(cordMesh);
  cordGeo.dispose();

  const ventGeo = makeRoundedBox(0.042 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.2);
  for (let vi = 0; vi < 3; vi++) {
    const vent = makeMesh(`lamp_rear_vent_${vi + 1}`, ventGeo, matDark);
    vent.position.set(0, L.footH + 0.072 * S + vi * 0.014 * S, -L.rBaseBot * 0.80 + vi * 0.007 * S);
    baseGroup.add(vent);
  }
  ventGeo.dispose();

  // 5. Structural Accent Fins & Collar Rivets (Tier-Dependent)
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let ri = 0; ri < 6; ri++) {
    const ang = (ri / 6) * Math.PI * 2 + Math.PI / 6;
    const rivet = makeMesh(`lamp_collar_rivet_${ri + 1}`, rivetGeo, matMetal);
    rivet.position.set(Math.sin(ang) * (L.rCollar * 0.97), L.baseTopY - 0.012 * S, Math.cos(ang) * (L.rCollar * 0.97));
    baseGroup.add(rivet);
  }
  rivetGeo.dispose();

  if (L.hasRibs) {
    const ribPts = [
      [0, -0.068 * S],
      [0.018 * S, -0.056 * S],
      [0.012 * S, 0.008 * S],
      [0.020 * S, 0.062 * S],
      [0, 0.068 * S]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.010 * S, 0.003 * S, {
      axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    }));
    for (let fi = 0; fi < 4; fi++) {
      const ang = (fi / 4) * Math.PI * 2 + Math.PI / 4;
      const rib = makeMesh(`lamp_waist_fin_${fi + 1}`, ribGeo, matMetal);
      rib.position.set(Math.sin(ang) * (L.rWaist * 0.98), L.footH + 0.125 * S, Math.cos(ang) * (L.rWaist * 0.98));
      rib.rotation.y = ang;
      baseGroup.add(rib);
    }
    ribGeo.dispose();
  }

  // 6. Optical Reflector Well, Rotary Color Wheel Core (`core_pivot`) & Acrylic Lens Collar
  const wellGeo = makeLatheProfile([
    [0, L.baseTopY - 0.010 * S],
    [L.rCollar * 0.72, L.baseTopY - 0.010 * S],
    [L.rCollar * 0.76, L.baseTopY + 0.010 * S],
    [0, L.baseTopY + 0.010 * S]
  ], 20);
  const wellMesh = markNamedPart(makeMesh('lamp_optical_well', wellGeo, matDark));
  baseGroup.add(wellMesh);
  wellGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.baseTopY + L.collarH * 0.45, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y' }
  }));

  const prismCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 1)));
  const prismCore = markNamedPart(makeMesh('lamp_prism_core', prismCoreGeo, matGlowA, false));
  prismCore.scale.set(1.0, 0.72, 1.0);
  corePivot.add(prismCore);
  prismCoreGeo.dispose();

  const wheelRingGeo = new THREE.TorusGeometry(0.046 * S, 0.0065 * S, 8, 20);
  const wheelRing = makeMesh('lamp_color_wheel_ring', wheelRingGeo, matGlowB, false);
  wheelRing.rotation.x = Math.PI / 2;
  wheelRing.position.set(0, -0.006 * S, 0);
  corePivot.add(wheelRing);
  wheelRingGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.baseTopY - 0.006 * S],
    [L.rCollar * 0.86, L.baseTopY - 0.006 * S],
    [L.rCollar * 0.90, L.baseTopY + L.collarH * 0.42],
    [L.rCollar * 0.72, L.collarTopY],
    [0, L.collarTopY]
  ], 24);
  const collarMesh = markNamedPart(makeMesh('lamp_crystal_collar', collarGeo, matGlass, false));
  baseGroup.add(collarMesh);
  collarGeo.dispose();

  // Brushed Metal Fiber Clamping Ferrule
  const ferruleGeo = makeLatheProfile([
    [0, L.collarTopY - 0.008 * S],
    [L.rFerrule * 1.18, L.collarTopY - 0.008 * S],
    [L.rFerrule * 1.14, L.collarTopY + L.ferruleH * 0.35],
    [L.rFerrule, L.ferruleTopY],
    [L.rFerrule * 0.84, L.ferruleTopY + 0.004 * S],
    [0, L.ferruleTopY + 0.004 * S]
  ], 20);
  const ferruleMesh = markNamedPart(makeMesh('lamp_fiber_ferrule', ferruleGeo, matMetal));
  baseGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  // Optional Crystal Crown Prisms (`crystal_crown` tier)
  if (L.hasCrystalCrown) {
    const crownPrismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
    const crownRingGeo = new THREE.TorusGeometry(L.rCollar * 0.82, 0.0048 * S, 6, 24);
    const crownRing = markNamedPart(makeMesh('lamp_crown_halo_ring', crownRingGeo, matMetal));
    crownRing.rotation.x = Math.PI / 2;
    crownRing.position.set(0, L.collarTopY + 0.006 * S, 0);
    baseGroup.add(crownRing);
    crownRingGeo.dispose();

    for (let ci = 0; ci < 6; ci++) {
      const ang = (ci / 6) * Math.PI * 2;
      const pMat = ci % 2 === 0 ? matGlowA : matGlowB;
      const prism = makeMesh(`lamp_crown_prism_${ci + 1}`, crownPrismGeo, pMat, false);
      prism.scale.set(0.62, 1.55, 0.62);
      prism.position.set(Math.sin(ang) * (L.rCollar * 0.82), L.collarTopY + 0.014 * S, Math.cos(ang) * (L.rCollar * 0.82));
      prism.rotation.set(Math.cos(ang) * 0.32, ang, -Math.sin(ang) * 0.32);
      baseGroup.add(prism);
    }
    crownPrismGeo.dispose();
  }

  // 7. Tiered Fiber Optic Fountain Spray + Pinpoint Glowing Tips
  const tipBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rTipBead, 0)));
  const rootAnchorY = L.ferruleTopY - 0.016 * S;

  const TIERS = fiberTier === 'classic_fountain'
    ? [
        { count: 6, rStart: 0.008 * S, reachR: L.sprayRadius * 0.42, peakH: L.sprayH * 0.98, droop: 0.032 * S },
        { count: 12, rStart: 0.020 * S, reachR: L.sprayRadius * 0.95, peakH: L.sprayH * 0.78, droop: 0.068 * S }
      ]
    : fiberTier === 'double_bloom'
      ? [
          { count: 5, rStart: 0.006 * S, reachR: L.sprayRadius * 0.30, peakH: L.sprayH * 1.06, droop: 0.022 * S },
          { count: 10, rStart: 0.015 * S, reachR: L.sprayRadius * 0.68, peakH: L.sprayH * 0.92, droop: 0.048 * S },
          { count: 16, rStart: 0.024 * S, reachR: L.sprayRadius * 1.04, peakH: L.sprayH * 0.70, droop: 0.082 * S }
        ]
      : [
          { count: 6, rStart: 0.006 * S, reachR: L.sprayRadius * 0.32, peakH: L.sprayH * 1.12, droop: 0.024 * S },
          { count: 12, rStart: 0.015 * S, reachR: L.sprayRadius * 0.72, peakH: L.sprayH * 0.96, droop: 0.052 * S },
          { count: 18, rStart: 0.025 * S, reachR: L.sprayRadius * 1.08, peakH: L.sprayH * 0.72, droop: 0.090 * S }
        ];

  let strandIdx = 0;
  for (let ti = 0; ti < TIERS.length; ti++) {
    const tier = TIERS[ti];
    const phaseOff = ti * 0.47;
    for (let si = 0; si < tier.count; si++) {
      strandIdx += 1;
      const jitterAng = (rand() - 0.5) * 0.14;
      const jitterLen = 0.93 + rand() * 0.14;
      const ang = (si / tier.count) * Math.PI * 2 + phaseOff + jitterAng;
      const dx = Math.sin(ang);
      const dz = Math.cos(ang);
      const reach = tier.reachR * jitterLen;
      const peak = tier.peakH * jitterLen;
      const droop = tier.droop * jitterLen;

      const p0 = [dx * tier.rStart, rootAnchorY, dz * tier.rStart];
      const p1 = [dx * (tier.rStart + reach * 0.24), L.ferruleTopY + peak * 0.56, dz * (tier.rStart + reach * 0.24)];
      const p2 = [dx * (tier.rStart + reach * 0.68), L.ferruleTopY + peak * 0.98, dz * (tier.rStart + reach * 0.68)];
      const p3 = [dx * (tier.rStart + reach), L.ferruleTopY + peak - droop, dz * (tier.rStart + reach)];

      const strandGeo = makeTaperedTube([p0, p1, p2, p3], [L.rFiberRoot, L.rFiberRoot * 0.78, L.rFiberTip], 8, 5, {
        capEnds: true
      });
      const strandMesh = makeMesh(`lamp_fiber_strand_${strandIdx}`, strandGeo, matFiber, false);
      sprayGroup.add(strandMesh);
      strandGeo.dispose();

      const tipMat = (strandIdx + ti) % 2 === 0 ? matGlowA : matGlowB;
      const tipBead = makeMesh(`lamp_fiber_tip_${strandIdx}`, tipBeadGeo, tipMat, false);
      tipBead.position.set(p3[0], p3[1], p3[2]);
      tipBead.rotation.set(rand() * Math.PI, rand() * Math.PI, 0);
      sprayGroup.add(tipBead);
    }
  }
  tipBeadGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('vfx_emitter', corePivot, [0, L.collarH + L.ferruleH + L.sprayH * 0.52, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('table_contact', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });

  addAutoCollider(baseGroup, {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(sprayGroup, {
    name: 'col_lamp_spray',
    type: 'sphere',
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