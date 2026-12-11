// Asset: contractable_spring | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Kinetic industrial coil spring pad with prismatic compression slide, dynamic helix contraction, and optional guide rails.
// Pivot: bottom-center | Rig: hinge_mechanism (prismatic_slide) | Align: bottom-only

export const meta = {
  id: 'contractable_spring',
  name: 'Contractable Mechanical Spring',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'kinetic_trigger', 'prismatic_compression', 'customizable_colorway'],
  sceneTags: ['spring', 'coil', 'mechanical', 'trigger', 'bounce', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the spring bumper pad for stacking props, crates, or launch triggers',
    interior_socket: 'Center housing bay inside the lower spring seat for status VFX or core modules',
    slot_1: 'Front baseplate mount for pressure sensors, wiring conduits, or trigger switches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_amber',
      options: ['hazard_amber', 'factory_steel', 'arcane_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilTurns: {
      type: 'number',
      group: 'proportion',
      default: 6,
      min: 4,
      max: 9,
      step: 1
    },
    hasGuideRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    compression: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      label: 'Hazard Coil Spring',
      values: { colorway: 'hazard_amber', accentColor: '', coilTurns: 6, hasGuideRails: true, compression: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compressed Mini Spring',
      values: { colorway: 'factory_steel', accentColor: '', coilTurns: 4, hasGuideRails: false, compression: 0.75, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Industrial Booster',
      values: { colorway: 'hazard_amber', accentColor: '', coilTurns: 9, hasGuideRails: true, compression: 0.15, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Charged Arcane Spring',
      values: { colorway: 'arcane_cobalt', accentColor: '#00E5FF', coilTurns: 7, hasGuideRails: true, compression: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Coil Workshop Spring',
      values: { colorway: 'factory_steel', accentColor: '#FF9E2C', coilTurns: 5, hasGuideRails: false, compression: 0.35, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'pressure_floor_plate',
    'hydraulic_wall_bumper',
    'industrial_lever_switch',
    'hazard_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_amber', 'factory_steel', 'arcane_cobalt'], 'hazard_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilTurns = clampInt(options.coilTurns, 4, 9, 6);
  const hasGuideRails = options.hasGuideRails !== undefined ? Boolean(options.hasGuideRails) : true;
  const compression = clamp(options.compression, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilTurns, hasGuideRails, compression, nightMode, scale: scaleVal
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
    hazard_amber:  { base: '#D98B2B', rubber: '#2D323A', coil: '#AEB8C4', chrome: '#DCE4EC', brass: '#D4A24C', glow: '#FF9E2C' },
    factory_steel: { base: '#505966', rubber: '#2A2E35', coil: '#B8C4D0', chrome: '#E2E9F0', brass: '#C99642', glow: '#3FB950' },
    arcane_cobalt: { base: '#2F5FA8', rubber: '#262C3A', coil: '#9EB3CC', chrome: '#D6E6F5', brass: '#DFB15B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.032 * S;
  const baseH = 0.095 * S;
  const rBase = 0.34 * S;
  const lowerSeatH = 0.042 * S;
  const springSeatY = footH + baseH + lowerSeatH * 0.65;
  const rCoil = 0.168 * S;
  const rWire = (0.023 - (coilTurns - 6) * 0.0012) * S;
  const restSpringH = (0.46 + (coilTurns - 4) * 0.055) * S;
  const minSpringH = coilTurns * rWire * 2.25;
  const maxStroke = Math.max(0.08 * S, restSpringH - minSpringH);
  const curSpringH = restSpringH - compression * maxStroke;
  const lowerSleeveH = Math.max(0.08 * S, minSpringH - 0.022 * S);
  const upperRodLen = maxStroke + 0.055 * S;
  const rLowerSleeve = 0.064 * S;
  const rUpperRod = 0.042 * S;
  const upperSeatH = 0.038 * S;
  const capH = 0.086 * S;
  const rCap = 0.262 * S;
  const rCapTop = 0.215 * S;
  const railX = rBase - 0.052 * S;
  const rRail = 0.017 * S;

  const L = strictLayout({
    S, footH, baseH, rBase, lowerSeatH, springSeatY,
    rCoil, rWire, restSpringH, minSpringH, maxStroke, curSpringH,
    lowerSleeveH, upperRodLen, rLowerSleeve, rUpperRod,
    upperSeatH, capH, rCap, rCapTop, railX, rRail,
    coilTurns, hasGuideRails
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBase = makeMat('mat_spring_base', 'primary_surface', {
    color: pal.base, roughness: 0.56, metalness: 0.12,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_spring_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matCoil = makeMat('mat_spring_coil', 'metal_hardware', {
    color: pal.coil, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matChrome = makeMat('mat_spring_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_spring_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_spring_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_spring_base) matByName.mat_spring_base.color.set(p.base);
    if (matByName.mat_spring_rubber) matByName.mat_spring_rubber.color.set(p.rubber);
    if (matByName.mat_spring_coil) matByName.mat_spring_coil.color.set(p.coil);
    if (matByName.mat_spring_chrome) matByName.mat_spring_chrome.color.set(p.chrome);
    if (matByName.mat_spring_brass) matByName.mat_spring_brass.color.set(p.brass);
    if (matByName.mat_spring_glow) {
      matByName.mat_spring_glow.color.set(gHex);
      setDayEmissive(matByName.mat_spring_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_spring_glow, gHex, 1.35);
    }
  });

  const latheSeg = lodSeg(24, 14);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.012 * S, 2, smoothVal));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.072 * S, 0], [0.022 * S, L.baseH * 0.88], [0, L.baseH * 0.88]],
    0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const boltGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.014 * S], [0.016 * S, 0.022 * S], [0, 0.022 * S]
  ], 6);

  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const fx = Math.cos(ang) * (L.rBase - 0.068 * S);
    const fz = Math.sin(ang) * (L.rBase - 0.068 * S);

    const foot = makeMesh(`spring_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, L.footH * 0.5, fz);
    foot.rotation.y = -ang;
    animGroup.add(foot);

    const gusset = makeMesh(`spring_gusset_${i + 1}`, gussetGeo, matRubber);
    gusset.position.set(Math.cos(ang) * (L.rBase * 0.72), L.footH + 0.008 * S, Math.sin(ang) * (L.rBase * 0.72));
    gusset.rotation.y = -ang;
    animGroup.add(gusset);

    const bolt = makeMesh(`spring_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (L.rBase - 0.048 * S), L.footH + L.baseH * 0.78, Math.sin(ang) * (L.rBase - 0.048 * S));
    animGroup.add(bolt);
  }
  footGeo.dispose(); gussetGeo.dispose(); boltGeo.dispose();

  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, L.baseH * 0.38],
    [L.rBase * 0.94, L.baseH * 0.78],
    [L.rBase * 0.85, L.baseH],
    [0, L.baseH]
  ], latheSeg));
  const baseMesh = markNamedPart(makeMesh('spring_base_plate', baseGeo, matBase));
  baseMesh.position.set(0, L.footH - 0.006 * S, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const lowerSeatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCoil + L.rWire * 1.65, 0],
    [L.rCoil + L.rWire * 1.55, L.lowerSeatH * 0.62],
    [L.rCoil + L.rWire * 1.15, L.lowerSeatH],
    [0, L.lowerSeatH]
  ], latheSeg));
  const lowerSeat = markNamedPart(makeMesh('spring_lower_seat', lowerSeatGeo, matRubber));
  lowerSeat.position.set(0, L.footH + L.baseH - 0.010 * S, 0);
  animGroup.add(lowerSeat);
  lowerSeatGeo.dispose();

  const lowerSleeveGeo = makeLatheProfile([
    [0, 0],
    [L.rLowerSleeve * 1.16, 0],
    [L.rLowerSleeve * 1.16, 0.028 * S],
    [L.rLowerSleeve, 0.042 * S],
    [L.rLowerSleeve, L.lowerSleeveH],
    [L.rLowerSleeve * 0.88, L.lowerSleeveH + 0.012 * S],
    [0, L.lowerSleeveH + 0.012 * S]
  ], lodSeg(16, 10));
  const lowerSleeve = markNamedPart(makeMesh('spring_lower_sleeve', lowerSleeveGeo, matRubber));
  lowerSleeve.position.set(0, L.springSeatY - 0.016 * S, 0);
  animGroup.add(lowerSleeve);
  lowerSleeveGeo.dispose();

  const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLowerSleeve * 1.24, 0],
    [L.rLowerSleeve * 1.24, 0.026 * S],
    [L.rLowerSleeve * 1.05, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(16, 10)));
  const lowerCollar = makeMesh('spring_lower_collar', lowerCollarGeo, matBrass);
  lowerCollar.position.set(0, L.springSeatY + L.lowerSleeveH - 0.028 * S, 0);
  animGroup.add(lowerCollar);
  lowerCollarGeo.dispose();

  const bezelGeo = makeRecessedPanel(0.18 * S, 0.070 * S, 0.048 * S, 0.014 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  const frontBezel = markNamedPart(makeMesh('spring_front_bezel', bezelGeo, matRubber));
  frontBezel.position.set(0, L.footH + L.baseH * 0.50, L.rBase * 0.92 + 0.014 * S);
  animGroup.add(frontBezel);
  bezelGeo.dispose();

  const ledGeo = makeRoundedBox(0.115 * S, 0.024 * S, 0.014 * S, 0.005 * S, 1, 2.2);
  const statusLed = markNamedPart(makeMesh('spring_status_led', ledGeo, matGlow, false));
  statusLed.position.set(0, L.footH + L.baseH * 0.50, L.rBase * 0.92 + 0.028 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const rearJunctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.068 * S, 0.056 * S, 0.010 * S, 2, smoothVal));
  const rearJunction = markNamedPart(makeMesh('spring_rear_junction', rearJunctionGeo, matRubber));
  rearJunction.position.set(0, L.footH + L.baseH * 0.48, -(L.rBase * 0.92 + 0.010 * S));
  animGroup.add(rearJunction);
  rearJunctionGeo.dispose();

  const helixSteps = clampInt(L.coilTurns * 14, 56, 128, 84);
  const helixPts = [];
  const yStart = L.springSeatY + L.rWire * 0.65;
  const ySpan = Math.max(0.04 * S, L.curSpringH - L.rWire * 1.30);
  for (let i = 0; i <= helixSteps; i++) {
    const t = i / helixSteps;
    const ang = t * L.coilTurns * Math.PI * 2;
    let uY;
    if (t < 0.08) {
      const k = t / 0.08;
      uY = k * k * 0.04;
    } else if (t > 0.92) {
      const k = (1 - t) / 0.08;
      uY = 1 - k * k * 0.04;
    } else {
      uY = 0.04 + ((t - 0.08) / 0.84) * 0.92;
    }
    helixPts.push([Math.cos(ang) * L.rCoil, yStart + uY * ySpan, Math.sin(ang) * L.rCoil]);
  }
  const helixGeo = makeTaperedTube(helixPts, L.rWire, helixSteps, lodSeg(10, 6), {
    profile: 'round',
    capEnds: true
  });
  const coilMesh = markNamedPart(makeMesh('spring_coil_helix', helixGeo, matCoil));
  animGroup.add(coilMesh);
  helixGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.5));
  const lowerClip = makeMesh('spring_lower_clip', clipGeo, matBrass);
  lowerClip.position.set(L.rCoil, L.springSeatY + L.rWire * 0.55, 0);
  animGroup.add(lowerClip);

  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.springSeatY + L.restSpringH, 0], {
    role: 'spring_compression',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.maxStroke, 0] },
    defaultOpenRatio: compression
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_offset', {
    rot: [0, 0, 0],
    pos: [0, -compression * L.maxStroke, 0]
  });

  const upperClip = makeMesh('spring_upper_clip', clipGeo, matBrass);
  upperClip.position.set(L.rCoil, -L.rWire * 0.55, 0);
  plungerOffset.add(upperClip);
  clipGeo.dispose();

  const upperSeatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCoil + L.rWire * 1.45, 0],
    [L.rCoil + L.rWire * 1.58, L.upperSeatH],
    [0, L.upperSeatH]
  ], latheSeg));
  const upperSeat = markNamedPart(makeMesh('spring_upper_seat', upperSeatGeo, matRubber));
  upperSeat.position.set(0, -0.008 * S, 0);
  plungerOffset.add(upperSeat);
  upperSeatGeo.dispose();

  const upperRodGeo = makeLatheProfile([
    [0, -L.upperRodLen],
    [L.rUpperRod * 0.85, -L.upperRodLen],
    [L.rUpperRod, -L.upperRodLen + 0.015 * S],
    [L.rUpperRod, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(14, 10));
  const upperRod = markNamedPart(makeMesh('spring_upper_rod', upperRodGeo, matChrome));
  plungerOffset.add(upperRod);
  upperRodGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCap * 0.92, 0],
    [L.rCap, L.capH * 0.25],
    [L.rCap, L.capH * 0.72],
    [L.rCapTop, L.capH],
    [0, L.capH]
  ], latheSeg));
  const capMesh = markNamedPart(makeMesh('spring_bumper_cap', capGeo, matBase));
  capMesh.position.set(0, L.upperSeatH - 0.010 * S, 0);
  plungerOffset.add(capMesh);
  capGeo.dispose();

  const rubberRingGeo = new THREE.TorusGeometry(L.rCap + 0.008 * S, 0.018 * S, 8, latheSeg);
  const rubberRing = markNamedPart(makeMesh('spring_rubber_ring', rubberRingGeo, matRubber));
  rubberRing.rotation.x = Math.PI * 0.5;
  rubberRing.position.set(0, L.upperSeatH + L.capH * 0.62, 0);
  plungerOffset.add(rubberRing);
  rubberRingGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rCap + 0.002 * S, 0.009 * S, 8, latheSeg);
  const glowRing = markNamedPart(makeMesh('spring_glow_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.upperSeatH + L.capH * 0.28, 0);
  plungerOffset.add(glowRing);
  glowRingGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.042 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const lug = makeMesh(`spring_cap_lug_${i + 1}`, lugGeo, matBrass);
    lug.position.set(Math.cos(ang) * (L.rCap - 0.008 * S), L.upperSeatH + L.capH * 0.44, Math.sin(ang) * (L.rCap - 0.008 * S));
    lug.rotation.y = -ang;
    plungerOffset.add(lug);
  }
  lugGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_spring_top_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6A835';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    for (const dy of [-28, 12, 52]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 46, cy + dy);
      ctx2d.lineTo(cx, cy + dy - 34);
      ctx2d.lineTo(cx + 46, cy + dy);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.12 });

  const decalDiam = L.rCapTop * 1.72;
  mountSurfaceDecal('spring_top_decal', capMesh, matTopDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plungerOffset
  });

  if (L.hasGuideRails) {
    const railH = L.restSpringH + L.upperSeatH + 0.045 * S;
    const railGeo = makeLatheProfile([
      [0, 0], [L.rRail, 0], [L.rRail, railH], [0, railH]
    ], lodSeg(12, 8));
    const baseBushGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rRail * 2.2, 0], [L.rRail * 2.0, 0.048 * S], [L.rRail * 1.45, 0.062 * S], [0, 0.062 * S]
    ], lodSeg(12, 8)));
    const stopCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rRail * 1.9, 0], [L.rRail * 1.9, 0.022 * S], [L.rRail * 1.3, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(12, 8)));
    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railX - L.rCap * 0.72, 0.036 * S, 0.056 * S, 0.008 * S, 1, 2.6));
    const slideCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rRail * 2.05, 0], [L.rRail * 2.05, 0.062 * S], [L.rRail * 1.65, 0.072 * S], [0, 0.072 * S]
    ], lodSeg(12, 8)));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const bush = makeMesh(`spring_rail_bushing_${sideTag}`, baseBushGeo, matBrass);
      bush.position.set(sx * L.railX, L.footH + L.baseH * 0.78, 0);
      animGroup.add(bush);

      const rail = markNamedPart(makeMesh(`spring_guide_rail_${sideTag}`, railGeo, matChrome));
      rail.position.set(sx * L.railX, L.footH + L.baseH * 0.78, 0);
      animGroup.add(rail);

      const stopCap = makeMesh(`spring_rail_cap_${sideTag}`, stopCapGeo, matBrass);
      stopCap.position.set(sx * L.railX, L.footH + L.baseH * 0.78 + railH - 0.006 * S, 0);
      animGroup.add(stopCap);

      const armSpan = L.railX - L.rCap * 0.72;
      const yokeArm = makeMesh(`spring_yoke_arm_${sideTag}`, yokeArmGeo, matBase);
      yokeArm.position.set(sx * (L.rCap * 0.72 + armSpan * 0.5), L.upperSeatH + L.capH * 0.35, 0);
      plungerOffset.add(yokeArm);

      const slideCollar = markNamedPart(makeMesh(`spring_slide_collar_${sideTag}`, slideCollarGeo, matBrass));
      slideCollar.position.set(sx * L.railX, L.upperSeatH + L.capH * 0.35 - 0.036 * S, 0);
      plungerOffset.add(slideCollar);
    }
    railGeo.dispose(); baseBushGeo.dispose(); stopCapGeo.dispose(); yokeArmGeo.dispose(); slideCollarGeo.dispose();
  }

  addSocket('top_stack', plungerOffset, [0, L.upperSeatH + L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.springSeatY + L.lowerSleeveH * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.baseH * 0.50, L.rBase + 0.035 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([baseMesh, lowerSeat, coilMesh], {
    name: 'col_spring_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(plungerOffset, {
    name: 'col_spring_plunger',
    type: 'box',
    parentNode: plungerOffset,
    layer: 'mechanism'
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