// Asset: brass_porthole | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Wall-mounted maritime brass porthole with hinged bezel, articulated dog-clamp, removable storm grille, and backlit cabin night glow.

export const meta = {
  id: 'brass_porthole',
  name: 'Maritime Brass Porthole',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_window', 'nautical_fixture', 'customizable_colorway'],
  sceneTags: ['nautical', 'porthole', 'brass', 'ship', 'cabin', 'maritime', 'window', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed inner porthole cavity for lantern glow or maritime diorama props',
    window_sill: 'Lower outer brass rim ledge for small hanging charms or barnacle props',
    top_stack: 'Upper edge of hinged brass bezel for status VFX or nautical accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_brass',
      options: ['aged_brass', 'verdigris_copper', 'naval_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    portholeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    rivetCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasStormGrille: {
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
      label: 'Aged Brass Porthole',
      values: { colorway: 'aged_brass', accentColor: '', portholeRadius: 0.34, rivetCount: 8, hasStormGrille: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Naval Viewport',
      values: { colorway: 'naval_iron', accentColor: '', portholeRadius: 0.26, rivetCount: 6, hasStormGrille: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Captain Porthole',
      values: { colorway: 'aged_brass', accentColor: '', portholeRadius: 0.42, rivetCount: 12, hasStormGrille: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Cabin Porthole',
      values: { colorway: 'verdigris_copper', accentColor: '#FF9E2C', portholeRadius: 0.36, rivetCount: 8, hasStormGrille: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Verdigris Porthole',
      values: { colorway: 'verdigris_copper', accentColor: '#00E5FF', portholeRadius: 0.38, rivetCount: 10, hasStormGrille: false, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'ship_helm_wheel',
    'brass_ship_bell',
    'nautical_bulkhead_lantern',
    'coiled_mooring_rope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_brass', 'verdigris_copper', 'naval_iron'], 'aged_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const portholeRadius = clamp(options.portholeRadius, 0.26, 0.42, 0.34);
  const rivetCount = clampInt(options.rivetCount, 6, 12, 8);
  const evenRivetCount = rivetCount % 2 === 0 ? rivetCount : rivetCount + 1;
  const hasStormGrille = options.hasStormGrille !== undefined ? Boolean(options.hasStormGrille) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, portholeRadius, rivetCount: evenRivetCount, hasStormGrille, openAmount, nightMode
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
    aged_brass:       { brass: '#D4A24C', bright: '#E8BE6B', dark: '#5C4426', rubber: '#2E333B', wood: '#6E4726', glass: '#8FD3F4', glow: '#FF9E2C' },
    verdigris_copper: { brass: '#B8734A', bright: '#6AA898', dark: '#3D5652', rubber: '#2B3238', wood: '#5A3D28', glass: '#7CCCE0', glow: '#00E5FF' },
    naval_iron:       { brass: '#5D6875', bright: '#9AA7B5', dark: '#343B44', rubber: '#252930', wood: '#4D3B2B', glass: '#9BC4E2', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = portholeRadius / 0.34;
  const rOuter = portholeRadius;
  const rCollar = rOuter * 0.78;
  const rInner = rOuter * 0.62;
  const rRivetRing = (rCollar + rOuter) * 0.505;
  const rSashOuter = rOuter * 0.80;
  const rSashInner = rInner * 0.96;
  const rGlass = rInner * 1.03;
  const dFlange = 0.036 * S;
  const dSleeve = 0.088 * S;
  const dBezel = 0.044 * S;
  const rHinge = rOuter + 0.016 * S;
  const zHinge = dSleeve + 0.014 * S;
  const rLatch = rOuter + 0.014 * S;
  const zLatch = dSleeve + 0.016 * S;
  const rPlaque = 0.062 * S;
  const dPlaque = 0.026 * S;

  const L = strictLayout({
    S, rOuter, rCollar, rInner, rRivetRing, rSashOuter, rSashInner, rGlass,
    dFlange, dSleeve, dBezel, rHinge, zHinge, rLatch, zLatch, rPlaque, dPlaque,
    rivetCount: evenRivetCount, hasStormGrille
  });

  const matBrass = makeMat('mat_porthole_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matBright = makeMat('mat_porthole_bright', 'primary_surface', {
    color: pal.bright,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.94,
    weathering: 'none'
  });
  const matDark = makeMat('mat_porthole_dark', 'metal_hardware', {
    color: pal.dark,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_porthole_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_porthole_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_porthole_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.42,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_porthole_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_porthole_brass) matByName.mat_porthole_brass.color.set(p.brass);
    if (matByName.mat_porthole_bright) matByName.mat_porthole_bright.color.set(p.bright);
    if (matByName.mat_porthole_dark) matByName.mat_porthole_dark.color.set(p.dark);
    if (matByName.mat_porthole_rubber) matByName.mat_porthole_rubber.color.set(p.rubber);
    if (matByName.mat_porthole_wood) matByName.mat_porthole_wood.color.set(p.wood);
    if (matByName.mat_porthole_glass) matByName.mat_porthole_glass.color.set(p.glass);
    if (matByName.mat_porthole_glow) {
      matByName.mat_porthole_glow.color.set(gHex);
      setDayEmissive(matByName.mat_porthole_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_porthole_glow, gHex, 1.45);
    }
  });

  // 1. Primary Wall-Mounted Brass Flange & Hollow Sleeve
  const bev = 0.008 * S;
  const flangeProfile = [
    [L.rInner, 0.006 * S],
    [L.rOuter - bev, 0.006 * S],
    [L.rOuter, 0.006 * S + bev],
    [L.rOuter, L.dFlange - bev],
    [L.rOuter - bev, L.dFlange],
    [L.rCollar + bev, L.dFlange],
    [L.rCollar, L.dFlange + bev],
    [L.rCollar, L.dSleeve - bev],
    [L.rCollar - bev, L.dSleeve],
    [L.rInner + bev, L.dSleeve],
    [L.rInner, L.dSleeve - bev],
    [L.rInner, 0.006 * S]
  ];
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile(flangeProfile, 32, null, 38));
  const flangeMesh = markNamedPart(makeMesh('porthole_wall_flange', flangeGeo, matBrass));
  flangeMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  // Rear Rubber Bulkhead Gasket & Backing Ring (back_34 detail, flush at z = 0)
  const gasketProfile = [
    [L.rInner - 0.004 * S, 0],
    [L.rOuter + 0.006 * S, 0],
    [L.rOuter + 0.006 * S, 0.010 * S],
    [L.rOuter - 0.006 * S, 0.012 * S],
    [L.rInner - 0.004 * S, 0.012 * S],
    [L.rInner - 0.004 * S, 0]
  ];
  const gasketGeo = makeLatheProfile(gasketProfile, 32, null, 45);
  const gasketMesh = markNamedPart(makeMesh('porthole_rear_gasket', gasketGeo, matRubber));
  gasketMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const rearClampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rInner * 0.88, 0.002 * S],
    [L.rInner + 0.014 * S, 0.002 * S],
    [L.rInner + 0.014 * S, 0.018 * S],
    [L.rInner * 0.88, 0.018 * S],
    [L.rInner * 0.88, 0.002 * S]
  ], 24, null, 40));
  const rearClampMesh = makeMesh('porthole_rear_clamp_ring', rearClampGeo, matDark);
  rearClampMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(rearClampMesh);
  rearClampGeo.dispose();

  const rearBoltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S], [0.009 * S, 0.014 * S], [0, 0.014 * S]
  ], 6, null, 35));
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * Math.PI * 0.5;
    const rb = makeMesh(`porthole_rear_bolt_${i + 1}`, rearBoltGeo, matDark);
    rb.rotation.x = -Math.PI * 0.5;
    rb.position.set(Math.cos(ang) * L.rRivetRing, Math.sin(ang) * L.rRivetRing, 0.010 * S);
    animGroup.add(rb);
  }
  rearBoltGeo.dispose();

  // 2. Recessed Cabin Bulkhead Backing & Localized Lantern Glow Ring
  const bulkheadGeo = makeLatheProfile([
    [0, 0.010 * S],
    [L.rInner + 0.008 * S, 0.010 * S],
    [L.rInner + 0.008 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 24, null, 45);
  const bulkheadMesh = markNamedPart(makeMesh('porthole_inner_bulkhead', bulkheadGeo, matWood));
  bulkheadMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(bulkheadMesh);
  bulkheadGeo.dispose();

  const glowRingGeo = makeLatheProfile([
    [L.rInner * 0.74, 0.024 * S],
    [L.rInner * 0.94, 0.024 * S],
    [L.rInner * 0.94, 0.036 * S],
    [L.rInner * 0.74, 0.036 * S],
    [L.rInner * 0.74, 0.024 * S]
  ], 24, null, 45);
  const glowRingMesh = markNamedPart(makeMesh('porthole_inner_glow_ring', glowRingGeo, matGlow, false));
  glowRingMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(glowRingMesh);
  glowRingGeo.dispose();

  const innerTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rInner * 0.90, 0.032 * S],
    [L.rInner + 0.004 * S, 0.032 * S],
    [L.rInner + 0.004 * S, 0.056 * S],
    [L.rInner * 0.94, 0.060 * S],
    [L.rInner * 0.90, 0.056 * S],
    [L.rInner * 0.90, 0.032 * S]
  ], 24, null, 40));
  const innerTrimMesh = makeMesh('porthole_inner_trim_ring', innerTrimGeo, matRubber);
  innerTrimMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(innerTrimMesh);
  innerTrimGeo.dispose();

  // 3. Flange Bolt / Rivet Ring (Structure Knob: rivetCount)
  const rivetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.007 * S],
    [0.017 * S, 0.008 * S],
    [0.016 * S, 0.020 * S],
    [0.010 * S, 0.026 * S],
    [0, 0.027 * S]
  ], 8, null, 35));
  for (let i = 0; i < L.rivetCount; i++) {
    const ang = ((i + 0.5) / L.rivetCount) * Math.PI * 2;
    const rx = Math.cos(ang) * L.rRivetRing;
    const ry = Math.sin(ang) * L.rRivetRing;
    const rivet = makeMesh(`porthole_flange_rivet_${i + 1}`, rivetGeo, matBright);
    rivet.rotation.x = Math.PI * 0.5;
    rivet.position.set(rx, ry, L.dFlange - 0.004 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 4. Top Brass Crest Plaque & Circular Compass Medallion Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlaque, 0],
    [L.rPlaque, L.dPlaque * 0.72],
    [L.rPlaque - 0.007 * S, L.dPlaque],
    [0, L.dPlaque]
  ], 20, null, 35));
  const crestPlaque = markNamedPart(makeMesh('porthole_crest_plaque', plaqueGeo, matDark));
  crestPlaque.rotation.x = Math.PI * 0.5;
  crestPlaque.position.set(0, L.rOuter - 0.022 * S, L.dFlange - 0.006 * S);
  animGroup.add(crestPlaque);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_porthole_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#2A2218';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8BE6B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      const len = k % 2 === 0 ? rad * 0.72 : rad * 0.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a - 0.22) * rad * 0.18, cy + Math.sin(a - 0.22) * rad * 0.18);
      ctx2d.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
      ctx2d.lineTo(cx + Math.cos(a + 0.22) * rad * 0.18, cy + Math.sin(a + 0.22) * rad * 0.18);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('porthole_crest_decal', crestPlaque, matCrestDecal, [L.rPlaque * 1.46, L.rPlaque * 1.46], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Fixed Left-Side Hinge Ears & Vertical Pin (-X)
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.026 * S, -0.020 * S],
    [0.068 * S, -0.022 * S],
    [0.068 * S, 0.022 * S],
    [-0.026 * S, 0.020 * S]
  ], 0.026 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (const [tag, ey] of [['top', 0.044 * S], ['bot', -0.044 * S]]) {
    const ear = makeMesh(`porthole_hinge_ear_${tag}`, earGeo, matDark);
    ear.position.set(-L.rHinge + 0.012 * S, ey, L.zHinge - 0.026 * S);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.072 * S],
    [0.018 * S, -0.066 * S],
    [0.014 * S, -0.056 * S],
    [0.014 * S, 0.056 * S],
    [0.018 * S, 0.066 * S],
    [0, 0.072 * S]
  ], 12, null, 35));
  const hingePin = markNamedPart(makeMesh('porthole_hinge_pin', pinGeo, matBright));
  hingePin.position.set(-L.rHinge, 0, L.zHinge);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // 6. Fixed Right-Side Dog-Clamp Anchor Bosses (+X) & Bottom Drain Boss (-Y)
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.076 * S, 0.007 * S, 1, 2.4));
  for (const [tag, by] of [['top', 0.032 * S], ['bot', -0.032 * S]]) {
    const lb = makeMesh(`porthole_latch_boss_${tag}`, bossGeo, matDark);
    lb.position.set(L.rLatch - 0.018 * S, by, L.zLatch - 0.028 * S);
    animGroup.add(lb);
  }
  bossGeo.dispose();

  const latchPinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.050 * S], [0.012 * S, -0.046 * S], [0.012 * S, 0.046 * S], [0, 0.050 * S]
  ], 10, null, 35));
  const latchPin = makeMesh('porthole_latch_pin', latchPinGeo, matBright);
  latchPin.position.set(L.rLatch, 0, L.zLatch);
  animGroup.add(latchPin);
  latchPinGeo.dispose();

  const drainBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.4));
  const drainBoss = makeMesh('porthole_bottom_boss', drainBossGeo, matDark);
  drainBoss.position.set(0, -L.rOuter + 0.016 * S, L.dFlange + 0.006 * S);
  animGroup.add(drainBoss);
  drainBossGeo.dispose();

  const drainPlugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.016 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]
  ], 6, null, 35));
  const drainPlug = makeMesh('porthole_bottom_plug', drainPlugGeo, matBright);
  drainPlug.rotation.x = Math.PI * 0.5;
  drainPlug.position.set(0, -L.rOuter + 0.016 * S, L.dFlange + 0.022 * S);
  animGroup.add(drainPlug);
  drainPlugGeo.dispose();

  // 7. Articulated Hinged Brass Bezel & Convex Glass (door_l_pivot)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.rHinge, 0, L.zHinge], {
    role: 'porthole_sash_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHinge - L.rSashOuter + 0.048 * S, 0.044 * S, 0.032 * S, 0.008 * S, 1, 2.4));
  const knuckleMesh = makeMesh('porthole_sash_knuckle', knuckleGeo, matBrass);
  knuckleMesh.position.set((L.rHinge - L.rSashOuter) * 0.5 + 0.006 * S, 0, 0.002 * S);
  doorOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  const bezelProfile = [
    [L.rSashInner, -0.012 * S],
    [L.rSashOuter - bev, -0.012 * S],
    [L.rSashOuter, -0.012 * S + bev],
    [L.rSashOuter, L.dBezel - 0.012 * S - bev],
    [L.rSashOuter - bev * 1.3, L.dBezel - 0.012 * S],
    [L.rSashInner + 0.016 * S, L.dBezel - 0.012 * S],
    [L.rSashInner + 0.008 * S, L.dBezel - 0.022 * S],
    [L.rSashInner, L.dBezel - 0.022 * S],
    [L.rSashInner, -0.012 * S]
  ];
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile(bezelProfile, 32, null, 38));
  const bezelMesh = markNamedPart(makeMesh('porthole_sash_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(L.rHinge, 0, 0);
  doorOffset.add(bezelMesh);
  bezelGeo.dispose();

  const sashSealGeo = makeLatheProfile([
    [L.rSashInner - 0.004 * S, -0.014 * S],
    [L.rSashInner + 0.012 * S, -0.014 * S],
    [L.rSashInner + 0.012 * S, -0.004 * S],
    [L.rSashInner - 0.004 * S, -0.004 * S],
    [L.rSashInner - 0.004 * S, -0.014 * S]
  ], 24, null, 45);
  const sashSealMesh = makeMesh('porthole_sash_seal', sashSealGeo, matRubber);
  sashSealMesh.rotation.x = Math.PI * 0.5;
  sashSealMesh.position.set(L.rHinge, 0, 0);
  doorOffset.add(sashSealMesh);
  sashSealGeo.dispose();

  // Convex Maritime Glass Lens (FrontSide, depthWrite: false)
  const glassGeo = makeLatheProfile([
    [0, -0.002 * S],
    [L.rGlass, -0.002 * S],
    [L.rGlass, 0.010 * S],
    [L.rGlass * 0.72, 0.019 * S],
    [L.rGlass * 0.36, 0.024 * S],
    [0, 0.026 * S]
  ], 24, null, 60);
  const glassMesh = markNamedPart(makeMesh('porthole_glass_lens', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(L.rHinge, 0, 0);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  // Twin Dog-Ears on +X Edge of Sash (straddling dog-bolt cleanly)
  const dogEarLen = (L.rLatch - L.rSashOuter) + 0.036 * S;
  const dogEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(dogEarLen, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.4));
  for (const [tag, dy] of [['top', 0.024 * S], ['bot', -0.024 * S]]) {
    const ear = makeMesh(`porthole_sash_dog_ear_${tag}`, dogEarGeo, matBrass);
    ear.position.set(L.rHinge + L.rSashOuter + dogEarLen * 0.5 - 0.020 * S, dy, 0.014 * S);
    doorOffset.add(ear);
  }
  dogEarGeo.dispose();

  // Optional Protective Brass Storm Grille (Structure Knob: hasStormGrille)
  if (L.hasStormGrille) {
    const gSpan = L.rSashInner + 0.028 * S;
    const gArchZ = L.dBezel + 0.006 * S;
    const gBaseZ = L.dBezel - 0.016 * S;
    const barHGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [-gSpan, 0, gBaseZ],
      [-gSpan * 0.55, 0, gArchZ],
      [0, 0, gArchZ + 0.006 * S],
      [gSpan * 0.55, 0, gArchZ],
      [gSpan, 0, gBaseZ]
    ], 0.011 * S, 16, 8));
    const barH = markNamedPart(makeMesh('porthole_grille_bar_h', barHGeo, matBright));
    barH.position.set(L.rHinge, 0, 0);
    doorOffset.add(barH);
    barHGeo.dispose();

    const barVGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [0, -gSpan, gBaseZ],
      [0, -gSpan * 0.55, gArchZ],
      [0, 0, gArchZ + 0.006 * S],
      [0, gSpan * 0.55, gArchZ],
      [0, gSpan, gBaseZ]
    ], 0.011 * S, 16, 8));
    const barV = makeMesh('porthole_grille_bar_v', barVGeo, matBright);
    barV.position.set(L.rHinge, 0, 0);
    doorOffset.add(barV);
    barVGeo.dispose();

    const bossGeoG = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.028 * S, 0.010 * S], [0.020 * S, 0.020 * S], [0, 0.024 * S]
    ], 12, null, 35));
    const centerBoss = makeMesh('porthole_grille_center_boss', bossGeoG, matDark);
    centerBoss.rotation.x = Math.PI * 0.5;
    centerBoss.position.set(L.rHinge, 0, gArchZ - 0.004 * S);
    doorOffset.add(centerBoss);
    bossGeoG.dispose();
  }

  // 8. Articulated Right-Side Brass Dog-Clamp (lever_pivot)
  const latchOpenRatio = Math.min(1, openAmount * 1.8);
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rLatch, 0, L.zLatch], {
    role: 'dog_clamp_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: latchOpenRatio
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, latchOpenRatio * 1.35, 0] });

  const boltLen = L.dBezel + 0.036 * S;
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [0.016 * S, -0.010 * S],
    [0.016 * S, 0.012 * S],
    [0.010 * S, 0.014 * S],
    [0.010 * S, boltLen],
    [0, boltLen + 0.004 * S]
  ], 10, null, 35));
  const dogBolt = markNamedPart(makeMesh('porthole_dog_bolt', boltGeo, matDark));
  dogBolt.rotation.x = Math.PI * 0.5;
  leverOffset.add(dogBolt);
  boltGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
  ], 10, null, 35));
  const dogCollar = makeMesh('porthole_dog_collar', collarGeo, matBright);
  dogCollar.rotation.x = Math.PI * 0.5;
  dogCollar.position.set(0, 0, boltLen - 0.034 * S);
  leverOffset.add(dogCollar);
  collarGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.068 * S],
    [0.016 * S, -0.064 * S],
    [0.010 * S, -0.048 * S],
    [0.012 * S, 0],
    [0.010 * S, 0.048 * S],
    [0.016 * S, 0.064 * S],
    [0, 0.068 * S]
  ], 12, null, 35));
  const dogHandle = markNamedPart(makeMesh('porthole_dog_handle', handleBarGeo, matBright));
  dogHandle.position.set(0, 0, boltLen - 0.018 * S);
  leverOffset.add(dogHandle);
  handleBarGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, 0, L.dSleeve * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('window_sill', animGroup, [0, -L.rOuter * 0.72, L.dSleeve + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', doorOffset, [L.rHinge, L.rSashOuter + 0.01 * S, L.dBezel * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_porthole_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}