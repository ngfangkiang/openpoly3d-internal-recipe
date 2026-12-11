// Asset: docking_rope_line | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy nautical dock timber plinth with cast-iron mooring bollard, multi-tier coiled hawser,
// spliced eye-loop lead line, optional fender buoy, and day/night brass harbor beacon.

export const meta = {
  id: 'docking_rope_line',
  name: 'Docking Rope Line',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mooring_anchor', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['dock', 'harbor', 'rope', 'mooring', 'nautical', 'fishing', 'pier', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    mooring_tie: 'Mooring bollard wrap point for attaching boat lines or nautical gear',
    top_stack: 'Top center of the coiled docking rope for resting lanterns or small gear',
    front_entry: 'Front eye-splice loop anchor facing the water edge'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hemp_harbor',
      options: ['hemp_harbor', 'navy_marina', 'weathered_pirate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ropeThickness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    coilTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasMooringBuoy: {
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
      label: 'Harbor Hemp Line',
      values: { colorway: 'hemp_harbor', accentColor: '', ropeThickness: 1.0, coilTiers: 3, hasMooringBuoy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Marina Tie',
      values: { colorway: 'navy_marina', accentColor: '', ropeThickness: 0.80, coilTiers: 2, hasMooringBuoy: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Hawser Stack',
      values: { colorway: 'hemp_harbor', accentColor: '', ropeThickness: 1.30, coilTiers: 4, hasMooringBuoy: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Harbor Beacon',
      values: { colorway: 'navy_marina', accentColor: '#00E5FF', ropeThickness: 1.05, coilTiers: 3, hasMooringBuoy: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Pirate Cove Hawser',
      values: { colorway: 'weathered_pirate', accentColor: '#FF9E2C', ropeThickness: 1.20, coilTiers: 4, hasMooringBuoy: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_harbor_pier',
    'brass_ship_lantern',
    'fishing_tackle_box',
    'weathered_anchor_buoy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hemp_harbor', 'navy_marina', 'weathered_pirate'], 'hemp_harbor');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ropeThickness = clamp(options.ropeThickness, 0.75, 1.35, 1.0);
  const coilTiers = clampInt(options.coilTiers, 2, 4, 3);
  const hasMooringBuoy = options.hasMooringBuoy !== undefined ? Boolean(options.hasMooringBuoy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ropeThickness, coilTiers, hasMooringBuoy, nightMode, scale: scaleVal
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
    hemp_harbor:      { wood: '#8F633C', woodDark: '#694527', rope: '#D6B985', whip: '#C93B4B', buoy: '#E64848', iron: '#3A414A', brass: '#D4A24C', beacon: '#FF9E2C' },
    navy_marina:      { wood: '#7D6A58', woodDark: '#56493E', rope: '#E6DFD1', whip: '#2F6FD6', buoy: '#2F6FD6', iron: '#343D48', brass: '#C8A85A', beacon: '#00E5FF' },
    weathered_pirate: { wood: '#6B482C', woodDark: '#4B301B', rope: '#B89763', whip: '#8E2B36', buoy: '#D48A3B', iron: '#2E3238', brass: '#C9903C', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hemp_harbor;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const deckW = 1.30 * S;
  const deckD = 0.90 * S;
  const stringerH = 0.064 * S;
  const plankH = 0.048 * S;
  const deckTopY = stringerH + plankH;
  const rRope = 0.024 * ropeThickness * S;
  const bollardX = 0.34 * S;
  const bollardZ = -0.05 * S;
  const rFlange = 0.145 * S;
  const flangeH = 0.030 * S;
  const rBollardNeck = 0.072 * S;
  const bollardH = 0.33 * S;
  const rBeacon = 0.052 * S;
  const beaconH = 0.084 * S;
  const coilX = -0.17 * S;
  const coilZ = 0.06 * S;
  const rCoilInner = 0.090 * S;
  const rCoilOuter = 0.215 * S;
  const buoyX = -0.47 * S;
  const buoyZ = -0.25 * S;
  const rBuoy = 0.088 * S;
  const buoyH = 0.22 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, deckW, deckD, stringerH, plankH, deckTopY, rRope,
    bollardX, bollardZ, rFlange, flangeH, rBollardNeck, bollardH,
    rBeacon, beaconH, coilX, coilZ, rCoilInner, rCoilOuter,
    buoyX, buoyZ, rBuoy, buoyH, coilTiers, hasMooringBuoy: hasMooringBuoy ? 1 : 0, smooth
  });

  const matWood = makeMat('mat_dock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_dock_stringer', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matRope = makeMat('mat_rope_fiber', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'woven_basket', normalScale: 1.15
  });
  const matWhip = makeMat('mat_rope_whip', 'cloth_accent', {
    color: pal.whip, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBuoy = makeMat('mat_buoy_body', 'primary_surface', {
    color: pal.buoy, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matIron = makeMat('mat_bollard_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microTexture: true, microKind: 'metal'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hemp_harbor;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_dock_wood) matByName.mat_dock_wood.color.set(p.wood);
    if (matByName.mat_dock_stringer) matByName.mat_dock_stringer.color.set(p.woodDark);
    if (matByName.mat_rope_fiber) matByName.mat_rope_fiber.color.set(p.rope);
    if (matByName.mat_rope_whip) matByName.mat_rope_whip.color.set(p.whip);
    if (matByName.mat_buoy_body) matByName.mat_buoy_body.color.set(p.buoy);
    if (matByName.mat_bollard_iron) matByName.mat_bollard_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
  });

  // 1. Primary: Weathered Dock Timber Plinth (stringers + 3 chamfered planks + deck bolts)
  const dockGroup = markNamedPart(new THREE.Group());
  dockGroup.name = 'dock_deck_base';
  animGroup.add(dockGroup);

  const stringerGeo = makeRoundedBox(0.11 * S, L.stringerH + 0.010 * S, L.deckD - 0.06 * S, 0.012 * S, 2, L.smooth);
  for (const [si, sx] of [-0.42 * S, 0.42 * S].entries()) {
    const stringer = makeMesh(`dock_stringer_${si + 1}`, stringerGeo, matWoodDark);
    stringer.position.set(sx, (L.stringerH + 0.010 * S) * 0.5, 0);
    dockGroup.add(stringer);
  }
  stringerGeo.dispose();

  const frontBeamGeo = makeRoundedBox(L.deckW - 0.04 * S, L.stringerH, 0.09 * S, 0.012 * S, 2, L.smooth);
  const frontBeam = markNamedPart(makeMesh('dock_front_beam', frontBeamGeo, matWoodDark));
  frontBeam.position.set(0, L.stringerH * 0.5, L.deckD * 0.5 - 0.065 * S);
  dockGroup.add(frontBeam);
  frontBeamGeo.dispose();

  const plankGap = 0.014 * S;
  const plankD = (L.deckD - plankGap * 2) / 3;
  const plankGeo = makeRoundedBox(L.deckW, L.plankH, plankD, 0.011 * S, 2, L.smooth);
  const deckBoltGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.014 * S, 6);
  let frontPlankMesh = null;

  for (let pi = 0; pi < 3; pi++) {
    const pz = -L.deckD * 0.5 + plankD * 0.5 + pi * (plankD + plankGap);
    const plank = markNamedPart(makeMesh(`dock_plank_${pi + 1}`, plankGeo, matWood));
    plank.position.set(0, L.stringerH + L.plankH * 0.5, pz);
    plank.rotation.z = (rand() - 0.5) * 0.012;
    dockGroup.add(plank);
    if (pi === 2) frontPlankMesh = plank;

    for (const [bi, bx] of [-0.42 * S, 0.42 * S].entries()) {
      const bolt = makeMesh(`dock_plank_bolt_${pi + 1}_${bi + 1}`, deckBoltGeo, matIron);
      bolt.position.set(bx, L.deckTopY + 0.002 * S, pz + (pi === 1 ? 0.02 * S : -0.02 * S));
      dockGroup.add(bolt);
    }
  }
  plankGeo.dispose();
  deckBoltGeo.dispose();

  // Harbor berth stencil decal on front timber beam
  const matBerthDecal = makeCanvasDecal('mat_berth_stencil_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: '#2E2218', primaryColor: '#E6D2A8', accentColor: '#D4A24C', transparentBg: true
    });
    ctx2d.fillStyle = '#F2E5C9';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BERTH 04', w * 0.58, h * 0.52, w * 0.62);
  }, { width: 256, height: 64, roughness: 0.72, metalness: 0.05 });
  mountSurfaceDecal('dock_berth_stencil', frontBeam, matBerthDecal, [0.34 * S, 0.052 * S], {
    face: '+z',
    offsetUV: [-0.26 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Primary: Cast-Iron Mooring Bollard + Twin Cleat Horns + Anchor Bolts
  const bollardGroup = markNamedPart(new THREE.Group());
  bollardGroup.name = 'mooring_bollard_assembly';
  bollardGroup.position.set(L.bollardX, L.deckTopY - 0.008 * S, L.bollardZ);
  animGroup.add(bollardGroup);

  const flangePts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    flangePts.push([Math.cos(ang) * L.rFlange, Math.sin(ang) * L.rFlange]);
  }
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, L.flangeH, 0.006 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const flangeMesh = markNamedPart(makeMesh('bollard_base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.flangeH * 0.5, 0);
  bollardGroup.add(flangeMesh);
  flangeGeo.dispose();

  const bollardProfile = [
    [0, 0],
    [L.rBollardNeck * 1.42, 0],
    [L.rBollardNeck * 1.32, L.bollardH * 0.14],
    [L.rBollardNeck * 1.02, L.bollardH * 0.28],
    [L.rBollardNeck * 0.96, L.bollardH * 0.56],
    [L.rBollardNeck * 1.08, L.bollardH * 0.78],
    [L.rBollardNeck * 1.38, L.bollardH * 0.86],
    [L.rBollardNeck * 1.40, L.bollardH * 0.95],
    [L.rBollardNeck * 1.15, L.bollardH],
    [0, L.bollardH]
  ];
  const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile(bollardProfile, lodSeg(18, 12)));
  const bollardMesh = markNamedPart(makeMesh('mooring_bollard_post', bollardGeo, matIron));
  bollardMesh.position.set(0, L.flangeH * 0.65, 0);
  bollardGroup.add(bollardMesh);
  bollardGeo.dispose();

  const hornPts = [
    [0, L.bollardH * 0.68, -0.175 * S],
    [0, L.bollardH * 0.64, -0.09 * S],
    [0, L.bollardH * 0.62, 0],
    [0, L.bollardH * 0.64, 0.09 * S],
    [0, L.bollardH * 0.68, 0.175 * S]
  ];
  const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    hornPts,
    [0.024 * S, 0.032 * S, 0.036 * S, 0.032 * S, 0.024 * S],
    lodSeg(18, 10), lodSeg(10, 6), { capEnds: true }
  ));
  const hornMesh = markNamedPart(makeMesh('bollard_cleat_horns', hornGeo, matIron));
  hornMesh.position.set(0, L.flangeH * 0.65, 0);
  bollardGroup.add(hornMesh);
  hornGeo.dispose();

  const flangeBoltGeo = new THREE.CylinderGeometry(0.015 * S, 0.016 * S, 0.022 * S, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const fBolt = makeMesh(`bollard_anchor_bolt_${i + 1}`, flangeBoltGeo, matBrass);
    fBolt.position.set(Math.cos(a) * L.rFlange * 0.74, L.flangeH + 0.004 * S, Math.sin(a) * L.rFlange * 0.74);
    bollardGroup.add(fBolt);
  }
  flangeBoltGeo.dispose();

  // 3. Secondary: Brass Harbor Cap-Beacon (localized day/night emissive)
  const beaconBaseY = L.flangeH * 0.65 + L.bollardH - 0.008 * S;
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.24, 0],
    [L.rBeacon * 1.18, 0.016 * S],
    [L.rBeacon * 0.96, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(14, 10)));
  const beaconBase = markNamedPart(makeMesh('harbor_beacon_base', beaconBaseGeo, matBrass));
  beaconBase.position.set(0, beaconBaseY, 0);
  bollardGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.62, 0.006 * S],
    [L.rBeacon * 0.68, L.beaconH * 0.50],
    [L.rBeacon * 0.56, L.beaconH * 0.88],
    [0, L.beaconH * 0.92]
  ], lodSeg(12, 8));
  const beaconCore = markNamedPart(makeMesh('harbor_beacon_core', beaconCoreGeo, matBeaconCore, false));
  beaconCore.position.set(0, beaconBaseY + 0.018 * S, 0);
  bollardGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.92, 0],
    [L.rBeacon * 0.96, L.beaconH * 0.50],
    [L.rBeacon * 0.88, L.beaconH],
    [0, L.beaconH]
  ], lodSeg(14, 10));
  const beaconGlass = makeMesh('harbor_beacon_lens', beaconGlassGeo, matGlass, false);
  beaconGlass.position.set(0, beaconBaseY + 0.018 * S, 0);
  bollardGroup.add(beaconGlass);
  beaconGlassGeo.dispose();

  const beaconCapY = beaconBaseY + 0.018 * S + L.beaconH - 0.004 * S;
  const beaconCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.30, 0],
    [L.rBeacon * 1.15, 0.016 * S],
    [L.rBeacon * 0.58, 0.032 * S],
    [L.rBeacon * 0.24, 0.044 * S],
    [0, 0.048 * S]
  ], lodSeg(14, 10)));
  const beaconCap = markNamedPart(makeMesh('harbor_beacon_cap', beaconCapGeo, matBrass));
  beaconCap.position.set(0, beaconCapY, 0);
  bollardGroup.add(beaconCap);
  beaconCapGeo.dispose();

  for (let gi = 0; gi < 4; gi++) {
    const a = (gi / 4) * Math.PI * 2 + Math.PI / 4;
    const gx = Math.cos(a) * L.rBeacon * 1.06;
    const gz = Math.sin(a) * L.rBeacon * 1.06;
    makeStrutBetween(
      `beacon_guard_rib_${gi + 1}`,
      [gx, beaconBaseY + 0.014 * S, gz],
      [gx, beaconCapY + 0.006 * S, gz],
      0.0055 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: bollardGroup }
    );
  }

  // 4. Primary: Helical Bollard Rope Wraps + Connecting Hawser Bridge
  const wrapPts = [];
  const wrapTurns = 3;
  const wrapSteps = 44;
  const wrapY0 = L.deckTopY + L.flangeH + L.rRope * 0.85;
  const wrapY1 = wrapY0 + L.rRope * 4.4;
  for (let i = 0; i <= wrapSteps; i++) {
    const t = i / wrapSteps;
    const ang = t * Math.PI * 2 * wrapTurns + Math.PI * 0.65;
    const rad = L.rBollardNeck + L.rRope * (0.94 + 0.06 * Math.sin(t * Math.PI));
    const y = wrapY0 + t * (wrapY1 - wrapY0);
    wrapPts.push([L.bollardX + Math.cos(ang) * rad, y, L.bollardZ + Math.sin(ang) * rad]);
  }
  const wrapGeo = makeTaperedTube(wrapPts, L.rRope, lodSeg(44, 24), lodSeg(8, 6), { capEnds: true });
  const wrapMesh = markNamedPart(makeMesh('rope_bollard_wraps', wrapGeo, matRope));
  animGroup.add(wrapMesh);
  wrapGeo.dispose();

  // Connecting hawser from bollard base wrap into the coiled rope stack
  const bridgePts = [
    [L.bollardX - L.rBollardNeck * 0.85, wrapY0 + L.rRope * 0.35, L.bollardZ + L.rBollardNeck * 0.72],
    [L.bollardX - 0.14 * S, L.deckTopY + L.rRope * 1.15, L.bollardZ + 0.14 * S],
    [(L.bollardX + L.coilX) * 0.5, L.deckTopY + L.rRope * 0.92, 0.14 * S],
    [L.coilX + L.rCoilOuter * 0.72, L.deckTopY + L.rRope * 0.92, L.coilZ + L.rCoilOuter * 0.45]
  ];
  const bridgeGeo = makeTaperedTube(bridgePts, L.rRope, lodSeg(18, 10), lodSeg(8, 6), { capEnds: true });
  const bridgeMesh = markNamedPart(makeMesh('rope_coil_bridge', bridgeGeo, matRope));
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  // 5. Primary (Structure Knob): Multi-Tier Coiled Docking Rope Stack
  for (let ti = 0; ti < L.coilTiers; ti++) {
    const tierFrac = ti / Math.max(1, L.coilTiers - 1);
    const tierY = L.deckTopY + L.rRope * 0.86 + ti * (L.rRope * 1.72);
    const loops = ti === 0 ? 2.6 : (ti === 1 ? 2.2 : 1.75);
    const rStart = L.rCoilInner + tierFrac * 0.022 * S;
    const rEnd = L.rCoilOuter - tierFrac * 0.036 * S;
    const steps = 42;
    const tierPts = [];
    const phase = ti * 1.35;
    for (let si = 0; si <= steps; si++) {
      const u = si / steps;
      const ang = phase + u * Math.PI * 2 * loops;
      const rad = rStart + (rEnd - rStart) * u;
      const waveY = Math.sin(ang * 2.0 + ti) * (L.rRope * 0.12);
      tierPts.push([L.coilX + Math.cos(ang) * rad, tierY + waveY, L.coilZ + Math.sin(ang) * rad]);
    }
    const tierGeo = makeTaperedTube(tierPts, L.rRope * (1.0 - tierFrac * 0.04), lodSeg(42, 22), lodSeg(8, 6), { capEnds: true });
    const tierMesh = markNamedPart(makeMesh(`rope_coil_tier_${ti + 1}`, tierGeo, matRope));
    animGroup.add(tierMesh);
    tierGeo.dispose();
  }

  // Whipped tail end tucked atop the rope coil
  const topTierY = L.deckTopY + L.rRope * 0.86 + (L.coilTiers - 1) * (L.rRope * 1.72);
  const tailWhipPts = [
    [L.coilX - 0.08 * S, topTierY + L.rRope * 0.65, L.coilZ - 0.02 * S],
    [L.coilX - 0.02 * S, topTierY + L.rRope * 0.92, L.coilZ + 0.03 * S],
    [L.coilX + 0.05 * S, topTierY + L.rRope * 0.88, L.coilZ + 0.05 * S]
  ];
  const tailWhipGeo = makeTaperedTube(tailWhipPts, L.rRope * 1.08, lodSeg(10, 6), lodSeg(8, 6), { capEnds: true });
  const tailWhipMesh = markNamedPart(makeMesh('rope_coil_whipping', tailWhipGeo, matWhip));
  animGroup.add(tailWhipMesh);
  tailWhipGeo.dispose();

  // 6. Primary: Working Lead Line + Spliced Eye-Loop + Brass Thimble
  const leadPts = [
    [L.bollardX + L.rBollardNeck * 0.65, wrapY1 - L.rRope * 0.4, L.bollardZ + L.rBollardNeck * 0.72],
    [L.bollardX + 0.04 * S, L.deckTopY + L.rRope * 1.65, L.bollardZ + 0.24 * S],
    [0.24 * S, L.deckTopY + L.rRope * 0.92, L.deckD * 0.5 - 0.08 * S],
    [0.18 * S, L.deckTopY * 0.56, L.deckD * 0.5 + 0.045 * S],
    [0.14 * S, L.rRope * 0.92, L.deckD * 0.5 + 0.14 * S]
  ];
  const leadGeo = makeTaperedTube(leadPts, L.rRope, lodSeg(22, 12), lodSeg(8, 6), { capEnds: true });
  const leadMesh = markNamedPart(makeMesh('docking_lead_line', leadGeo, matRope));
  animGroup.add(leadMesh);
  leadGeo.dispose();

  const eyeCenterX = 0.11 * S;
  const eyeCenterZ = L.deckD * 0.5 + 0.24 * S;
  const eyeLoopPts = [];
  const eyeSteps = 22;
  for (let i = 0; i < eyeSteps; i++) {
    const a = (i / eyeSteps) * Math.PI * 2;
    eyeLoopPts.push([
      eyeCenterX + Math.sin(a) * 0.072 * S,
      L.rRope * 0.95 + Math.sin(a * 2) * 0.004 * S,
      eyeCenterZ + Math.cos(a) * 0.102 * S
    ]);
  }
  const eyeLoopGeo = makeTaperedTube(eyeLoopPts, L.rRope * 0.95, lodSeg(24, 14), lodSeg(8, 6), { closed: true });
  const eyeLoopMesh = markNamedPart(makeMesh('docking_eye_splice', eyeLoopGeo, matRope));
  animGroup.add(eyeLoopMesh);
  eyeLoopGeo.dispose();

  const spliceCollarPts = [
    [0.135 * S, L.rRope * 0.94, L.deckD * 0.5 + 0.115 * S],
    [0.125 * S, L.rRope * 0.94, L.deckD * 0.5 + 0.155 * S]
  ];
  const spliceCollarGeo = makeTaperedTube(spliceCollarPts, L.rRope * 1.24, 8, lodSeg(8, 6), { capEnds: true });
  const spliceCollar = markNamedPart(makeMesh('eye_splice_whipping', spliceCollarGeo, matWhip));
  animGroup.add(spliceCollar);
  spliceCollarGeo.dispose();

  const thimbleGeo = new THREE.TorusGeometry(0.052 * S, 0.011 * S, 8, 16);
  const thimbleMesh = markNamedPart(makeMesh('eye_splice_thimble', thimbleGeo, matBrass));
  thimbleMesh.rotation.x = Math.PI / 2;
  thimbleMesh.position.set(eyeCenterX, L.rRope * 0.95, eyeCenterZ + 0.018 * S);
  animGroup.add(thimbleMesh);
  thimbleGeo.dispose();

  // Back-3/4 Polish: Iron Deck Tie-Down Ring on rear-right plank
  const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.016 * S, 0.082 * S, 0.005 * S, 1, 2.8));
  const tiePlate = markNamedPart(makeMesh('deck_tie_plate', tiePlateGeo, matIron));
  tiePlate.position.set(0.44 * S, L.deckTopY + 0.004 * S, -0.32 * S);
  animGroup.add(tiePlate);
  tiePlateGeo.dispose();

  const tieRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);
  const tieRing = makeMesh('deck_tie_ring', tieRingGeo, matBrass);
  tieRing.rotation.x = Math.PI / 2 - 0.18;
  tieRing.position.set(0.44 * S, L.deckTopY + 0.020 * S, -0.30 * S);
  animGroup.add(tieRing);
  tieRingGeo.dispose();

  // 7. Secondary (Structure Knob): Dock Fender Buoy + Tether Line
  if (hasMooringBuoy) {
    const buoyGroup = markNamedPart(new THREE.Group());
    buoyGroup.name = 'mooring_fender_buoy';
    buoyGroup.position.set(L.buoyX, L.deckTopY - 0.004 * S, L.buoyZ);
    animGroup.add(buoyGroup);

    const buoyProfile = [
      [0, 0],
      [L.rBuoy * 0.64, 0],
      [L.rBuoy * 0.94, L.buoyH * 0.18],
      [L.rBuoy * 1.0, L.buoyH * 0.45],
      [L.rBuoy * 0.96, L.buoyH * 0.72],
      [L.rBuoy * 0.70, L.buoyH * 0.90],
      [L.rBuoy * 0.34, L.buoyH],
      [0, L.buoyH]
    ];
    const buoyGeo = makeLatheProfile(buoyProfile, lodSeg(16, 10));
    const buoyMesh = markNamedPart(makeMesh('fender_buoy_body', buoyGeo, matBuoy));
    buoyGroup.add(buoyMesh);
    buoyGeo.dispose();

    const stripeGeo = makeLatheProfile([
      [L.rBuoy * 0.99, L.buoyH * 0.38],
      [L.rBuoy * 1.045, L.buoyH * 0.42],
      [L.rBuoy * 1.045, L.buoyH * 0.56],
      [L.rBuoy * 0.98, L.buoyH * 0.60]
    ], lodSeg(16, 10));
    const stripeMesh = makeMesh('fender_buoy_band', stripeGeo, matWhip);
    buoyGroup.add(stripeMesh);
    stripeGeo.dispose();

    const buoyEyeGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 12);
    const buoyEye = makeMesh('fender_buoy_eye', buoyEyeGeo, matBrass);
    buoyEye.position.set(0, L.buoyH + 0.014 * S, 0);
    buoyGroup.add(buoyEye);
    buoyEyeGeo.dispose();

    const tetherPts = [
      [L.buoyX + 0.012 * S, L.deckTopY + L.buoyH + 0.012 * S, L.buoyZ + 0.012 * S],
      [L.buoyX + 0.11 * S, L.deckTopY + L.buoyH * 0.52, L.buoyZ + 0.08 * S],
      [L.coilX - L.rCoilOuter * 0.78, L.deckTopY + L.rRope * 1.25, L.coilZ - L.rCoilOuter * 0.55]
    ];
    const tetherGeo = makeTaperedTube(tetherPts, L.rRope * 0.55, lodSeg(14, 8), 6, { capEnds: true });
    const tetherMesh = makeMesh('fender_buoy_tether', tetherGeo, matRope);
    animGroup.add(tetherMesh);
    tetherGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('mooring_tie', animGroup, [L.bollardX, wrapY1, L.bollardZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.coilX, topTierY + L.rRope * 1.1, L.coilZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [eyeCenterX, L.rRope * 1.2, eyeCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'tool']
  });

  addAutoCollider(dockGroup, {
    name: 'col_dock_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bollardGroup, {
    name: 'col_mooring_bollard',
    type: 'capsule',
    axis: 'y',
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