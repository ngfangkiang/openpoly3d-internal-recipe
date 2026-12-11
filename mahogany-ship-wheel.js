// Asset: mahogany_ship_wheel | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (rotor_pivot Z-roll helm) | Style: vinyl_chibi Maritime

export const meta = {
  id: 'mahogany_ship_wheel',
  name: 'Mahogany Ship Wheel',
  pack: 'pirate_cove',
  archetype: 'nature_structure',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotatable_helm', 'nautical_prop', 'customizable_colorway'],
  sceneTags: ['pirate', 'ship', 'wheel', 'helm', 'mahogany', 'nautical', 'maritime', 'brass', 'compass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    port_a: 'Rear rudder linkage port at pedestal base for steering chain or pipe connections',
    top_stack: 'Top crown of the helm pedestal or binnacle cap for placing a small lantern or nautical prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'weathered_galleon', 'corsair_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    spokeCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasCompassBinnacle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    wheelTurn: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Captain Mahogany Helm',
      values: { colorway: 'royal_mahogany', accentColor: '', wheelRadius: 0.46, spokeCount: 8, hasCompassBinnacle: true, wheelTurn: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Sloop Six-Spoke Wheel',
      values: { colorway: 'weathered_galleon', accentColor: '', wheelRadius: 0.36, spokeCount: 6, hasCompassBinnacle: false, wheelTurn: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Flagship Ten-Spoke Helm',
      values: { colorway: 'royal_mahogany', accentColor: '', wheelRadius: 0.58, spokeCount: 10, hasCompassBinnacle: true, wheelTurn: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Watch Helm',
      values: { colorway: 'corsair_ebony', accentColor: '#FF9E2C', wheelRadius: 0.48, spokeCount: 8, hasCompassBinnacle: true, wheelTurn: -0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Corsair Bare-Post Helm',
      values: { colorway: 'corsair_ebony', accentColor: '#00E5FF', wheelRadius: 0.52, spokeCount: 8, hasCompassBinnacle: false, wheelTurn: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'pirate_brass_spyglass',
    'ship_deck_cannon',
    'weathered_harbor_lantern',
    'oak_anchor_capstan'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg, rand,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'weathered_galleon', 'corsair_ebony'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.36, 0.58, 0.46);
  const rawSpokes = clampInt(options.spokeCount, 6, 10, 8);
  const spokeCount = rawSpokes % 2 === 0 ? rawSpokes : clampInt(rawSpokes + 1, 6, 10, 8);
  const hasCompassBinnacle = options.hasCompassBinnacle !== undefined ? Boolean(options.hasCompassBinnacle) : true;
  const wheelTurn = clamp(options.wheelTurn, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, spokeCount, hasCompassBinnacle, wheelTurn, nightMode
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_mahogany:    { wood: '#6E2C1B', darkWood: '#471D13', brass: '#D4A24C', iron: '#3A414A', rope: '#C8A870', glow: '#FF9E2C' },
    weathered_galleon: { wood: '#7D5438', darkWood: '#523826', brass: '#B8924C', iron: '#464E58', rope: '#AE956C', glow: '#FFB74D' },
    corsair_ebony:     { wood: '#3F2722', darkWood: '#261816', brass: '#CFA046', iron: '#2C323B', rope: '#9A8664', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rRim = wheelRadius;
  const handleLen = 0.145;
  const rOuterTip = rRim + handleLen;
  const rHub = 0.095;
  const plinthW = 0.74;
  const plinthD = 0.64;
  const plinthH = 0.068;
  const axleY = Math.max(0.92, plinthH + rOuterTip + 0.25);
  const pedZ = -0.105;
  const pedW = 0.30;
  const pedD = 0.25;
  const pedBotY = plinthH - 0.014;
  const pedTopY = axleY + 0.145;
  const pedH = pedTopY - pedBotY;
  const capH = 0.044;
  const wheelZ = 0.148;
  const rimThick = 0.034;
  const binnacleBaseY = pedTopY + capH;
  const binnacleBowlY = binnacleBaseY + 0.118;
  const rBowl = 0.088;

  const L = strictLayout({
    rRim, handleLen, rOuterTip, rHub,
    plinthW, plinthD, plinthH,
    axleY, pedZ, pedW, pedD, pedBotY, pedTopY, pedH, capH,
    wheelZ, rimThick, binnacleBaseY, binnacleBowlY, rBowl,
    spokeCount, hasCompassBinnacle: hasCompassBinnacle ? 1 : 0
  });

  const matMahogany = makeMat('mat_helm_mahogany', 'wood_natural', {
    color: pal.wood, roughness: 0.62, metalness: 0.03,
    microTexture: true, microKind: 'wood', aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_helm_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_helm_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_helm_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal'
  });
  const matRope = makeMat('mat_helm_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', aoMode: 'warm'
  });
  const matPortRed = makeMat('mat_helm_port_red', 'primary_surface', {
    color: '#C93B4B', roughness: 0.36, metalness: 0.08
  });
  const matStbdGreen = makeMat('mat_helm_stbd_green', 'primary_surface', {
    color: '#2E8B57', roughness: 0.36, metalness: 0.08
  });
  const matGlass = makeMat('mat_helm_glass', 'glass_clear', {
    color: '#AEE3FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLampGlow = makeMat('mat_helm_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_helm_mahogany) matByName.mat_helm_mahogany.color.set(p.wood);
    if (matByName.mat_helm_dark_wood) matByName.mat_helm_dark_wood.color.set(p.darkWood);
    if (matByName.mat_helm_brass) matByName.mat_helm_brass.color.set(p.brass);
    if (matByName.mat_helm_iron) matByName.mat_helm_iron.color.set(p.iron);
    if (matByName.mat_helm_rope) matByName.mat_helm_rope.color.set(p.rope);
    if (matByName.mat_helm_lamp_glow) {
      matByName.mat_helm_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_helm_lamp_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_helm_lamp_glow, gHex, 1.45);
    }
  });

  // ---- Primary: Deck Plinth & Sculpted Mahogany Pedestal ----
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022, 2, 2.45, 0.96)
  );
  const plinthMesh = markNamedPart(makeMesh('helm_deck_plinth', plinthGeo, matDarkWood));
  plinthMesh.position.set(0, L.plinthH * 0.5, -0.04);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW - 0.075, 0.026, L.plinthD - 0.075, 0.012, 1, 2.6)
  );
  const plinthTrim = makeMesh('helm_plinth_step', plinthTrimGeo, matMahogany);
  plinthTrim.position.set(0, L.plinthH + 0.008, -0.04);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.012, lodSeg(8, 6), 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.055), L.plinthH + 0.002, -0.04 + sz * (L.plinthD * 0.5 - 0.055));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.024, 2, 2.45, 0.88)
  );
  const pedMesh = markNamedPart(makeMesh('helm_pedestal_column', pedGeo, matMahogany));
  pedMesh.position.set(0, L.pedBotY + L.pedH * 0.5, L.pedZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const pedCollarBotGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.pedW + 0.055, 0.068, L.pedD + 0.055, 0.016, 2, 2.5, 0.90)
  );
  const pedCollarBot = makeMesh('helm_pedestal_base_collar', pedCollarBotGeo, matDarkWood);
  pedCollarBot.position.set(0, L.plinthH + 0.036, L.pedZ);
  animGroup.add(pedCollarBot);
  pedCollarBotGeo.dispose();

  const pedCapGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.pedW + 0.032, L.capH, L.pedD + 0.032, 0.014, 2, 2.5, 1.04)
  );
  const pedCap = markNamedPart(makeMesh('helm_pedestal_cap', pedCapGeo, matDarkWood));
  pedCap.position.set(0, L.pedTopY + L.capH * 0.5, L.pedZ);
  animGroup.add(pedCap);
  pedCapGeo.dispose();

  const brassBandGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.pedW * 0.96, 0.024, L.pedD * 0.96, 0.008, 1, 2.8)
  );
  const brassBand = makeMesh('helm_pedestal_brass_band', brassBandGeo, matBrass);
  brassBand.position.set(0, L.pedTopY - 0.018, L.pedZ);
  animGroup.add(brassBand);
  brassBandGeo.dispose();

  // ---- Secondary: Side Knee Braces & Rear Steering Gear Drum ----
  const bracePts = [
    [-0.08, 0.0],
    [0.09, 0.0],
    [0.09, 0.075],
    [-0.015, 0.24],
    [-0.08, 0.34]
  ];
  const braceGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(bracePts, 0.042, 0.008, { axis: 'x', cornerRadius: 0.010, bevelSegments: 1 })
  );
  for (const sx of [-1, 1]) {
    const brace = makeMesh(`helm_knee_brace_${sx > 0 ? 'l' : 'r'}`, braceGeo, matDarkWood);
    brace.position.set(sx * (L.pedW * 0.5 + 0.012), L.plinthH + 0.012, L.pedZ + 0.03);
    brace.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    animGroup.add(brace);
  }
  braceGeo.dispose();

  const gearBoxGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.21, 0.34, 0.14, 0.018, 2, 2.5)
  );
  const gearBox = markNamedPart(makeMesh('helm_steering_gearbox', gearBoxGeo, matIron));
  gearBox.position.set(0, L.axleY - 0.04, L.pedZ - L.pedD * 0.5 - 0.045);
  animGroup.add(gearBox);
  gearBoxGeo.dispose();

  const drumGeo = makeLatheProfile([
    [0.0, -0.075], [0.072, -0.075], [0.076, -0.060], [0.058, -0.052],
    [0.058, 0.052], [0.076, 0.060], [0.072, 0.075], [0.0, 0.075]
  ], lodSeg(18, 12));
  const chainDrum = markNamedPart(makeMesh('helm_chain_drum', drumGeo, matBrass));
  chainDrum.rotation.z = Math.PI * 0.5;
  chainDrum.position.set(0, L.axleY - 0.24, L.pedZ - L.pedD * 0.5 - 0.055);
  animGroup.add(chainDrum);
  drumGeo.dispose();

  for (const sx of [-1, 1]) {
    const chainStrut = makeStrutBetween(
      `helm_rudder_rod_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.052, L.axleY - 0.24, L.pedZ - L.pedD * 0.5 - 0.055],
      [sx * 0.052, L.plinthH + 0.012, L.pedZ - L.pedD * 0.5 - 0.055],
      0.012, matIron, { embed: 0.018, radialSeg: 8, parent: animGroup }
    );
    chainStrut.castShadow = true;
  }

  // ---- Axle Shaft Bridge (Pedestal -> Wheel Hub, Zero Floating) ----
  const shaftLen = L.wheelZ - L.pedZ + 0.04;
  const shaftGeo = makeLatheProfile([
    [0.0, 0.0], [0.072, 0.0], [0.072, 0.036], [0.052, 0.052],
    [0.044, shaftLen * 0.55], [0.058, shaftLen * 0.85], [0.058, shaftLen], [0.0, shaftLen]
  ], lodSeg(18, 12));
  const axleShaft = markNamedPart(makeMesh('helm_axle_shaft', shaftGeo, matBrass));
  axleShaft.rotation.x = Math.PI * 0.5;
  axleShaft.position.set(0, L.axleY, L.pedZ + 0.02);
  animGroup.add(axleShaft);
  shaftGeo.dispose();

  // ---- Rotary Mechanism: Ship Wheel (Zeroed rotor_pivot + wheel_turn_offset) ----
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
    role: 'helm_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-720, 720] },
    idleMotion: { spinRpm: 0, spinAxis: 'z' }
  }));
  const wheelOffset = makeOffsetGroup(rotorPivot, 'wheel_turn_offset', {
    rot: [0, 0, wheelTurn * Math.PI * 0.5]
  });

  // Central Mahogany & Brass Hub (Centered at Local [0, 0, 0])
  const hubWoodGeo = makeLatheProfile([
    [0.0, -0.068], [L.rHub * 0.78, -0.068], [L.rHub * 0.96, -0.052],
    [L.rHub, -0.018], [L.rHub, 0.018], [L.rHub * 0.96, 0.052],
    [L.rHub * 0.78, 0.068], [0.0, 0.068]
  ], lodSeg(22, 14));
  const hubWood = markNamedPart(makeMesh('wheel_hub_body', hubWoodGeo, matMahogany));
  hubWood.rotation.x = Math.PI * 0.5;
  wheelOffset.add(hubWood);
  hubWoodGeo.dispose();

  const hubCapGeo = makeLatheProfile([
    [0.0, 0.048], [L.rHub * 0.86, 0.048], [L.rHub * 0.88, 0.064],
    [L.rHub * 0.72, 0.078], [L.rHub * 0.48, 0.088], [0.0, 0.094]
  ], lodSeg(20, 14));
  const hubCap = markNamedPart(makeMesh('wheel_hub_brass_cap', hubCapGeo, matBrass));
  hubCap.rotation.x = Math.PI * 0.5;
  wheelOffset.add(hubCap);
  hubCapGeo.dispose();

  const hubRearRing = makeMesh('wheel_hub_rear_collar', new THREE.TorusGeometry(L.rHub * 0.84, 0.012, 8, lodSeg(20, 12)), matBrass);
  hubRearRing.position.set(0, 0, -0.056);
  wheelOffset.add(hubRearRing);

  // Sculpted 3D Brass Compass Rose Star on Front Hub Boss
  const starRayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.046], [0.011, 0], [0, -0.046], [-0.011, 0]],
    0.012, 0.003, { axis: 'z', bevelSegments: 1 }
  ));
  for (let si = 0; si < 4; si++) {
    const ray = makeMesh(`wheel_hub_star_${si + 1}`, starRayGeo, matBrass);
    ray.position.set(0, 0, 0.086);
    ray.rotation.z = (si * Math.PI) / 4;
    wheelOffset.add(ray);
  }
  starRayGeo.dispose();

  const hubGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018, 0)));
  const hubGem = makeMesh('wheel_hub_center_gem', hubGemGeo, matLampGlow, false);
  hubGem.position.set(0, 0, 0.096);
  wheelOffset.add(hubGem);
  hubGemGeo.dispose();

  // Mahogany Felloe Rim + Twin Brass Inlay Rings
  const rimSegs = lodSeg(40, 24);
  const rimPts = [];
  for (let i = 0; i < rimSegs; i++) {
    const a = (i / rimSegs) * Math.PI * 2;
    rimPts.push([Math.cos(a) * L.rRim, Math.sin(a) * L.rRim, 0]);
  }
  const rimGeo = makeTaperedTube(rimPts, L.rimThick, {
    closed: true, profile: 'rect', aspect: 0.92,
    normalHint: [0, 0, 1], tubularSeg: rimSegs, radialSeg: lodSeg(12, 8)
  });
  const rimMesh = markNamedPart(makeMesh('wheel_mahogany_rim', rimGeo, matMahogany));
  wheelOffset.add(rimMesh);
  rimGeo.dispose();

  const brassInlayGeo = new THREE.TorusGeometry(L.rRim, 0.0085, 8, lodSeg(36, 20));
  for (const [sideTag, zOff] of [['f', 0.030], ['b', -0.030]]) {
    const inlay = makeMesh(`wheel_brass_inlay_${sideTag}`, brassInlayGeo, matBrass);
    inlay.position.set(0, 0, zOff);
    wheelOffset.add(inlay);
  }
  brassInlayGeo.dispose();

  const innerRingGeo = new THREE.TorusGeometry(L.rRim - L.rimThick * 0.92, 0.009, 8, lodSeg(32, 18));
  const innerRing = makeMesh('wheel_inner_brass_ring', innerRingGeo, matBrass);
  wheelOffset.add(innerRing);
  innerRingGeo.dispose();

  // Turned Mahogany Spokes, Ergonomic Handles, Brass Ferrules & King Spoke
  const spokeProfile = [
    [0.0, L.rHub * 0.55],
    [0.022, L.rHub * 0.55],
    [0.025, L.rHub + 0.022],
    [0.017, L.rHub + 0.048],
    [0.024, L.rHub + (L.rRim - L.rHub) * 0.36],
    [0.016, L.rRim - L.rimThick - 0.028],
    [0.022, L.rRim - L.rimThick + 0.004],
    [0.022, L.rRim + L.rimThick],
    [0.016, L.rRim + L.rimThick + 0.024],
    [0.026, L.rRim + L.handleLen * 0.64],
    [0.022, L.rRim + L.handleLen * 0.88],
    [0.013, L.rRim + L.handleLen * 0.98],
    [0.0, L.rRim + L.handleLen]
  ];
  const spokeGeo = makeLatheProfile(spokeProfile, lodSeg(14, 10));
  const ferruleGeo = makeLatheProfile([
    [0.0, L.rRim + L.rimThick - 0.006],
    [0.025, L.rRim + L.rimThick - 0.006],
    [0.026, L.rRim + L.rimThick + 0.014],
    [0.021, L.rRim + L.rimThick + 0.024],
    [0.0, L.rRim + L.rimThick + 0.024]
  ], lodSeg(12, 8));
  const rimRivetGeo = new THREE.SphereGeometry(0.010, 8, 6);

  for (let i = 0; i < spokeCount; i++) {
    const ang = (i / spokeCount) * Math.PI * 2;
    const spoke = makeMesh(`wheel_spoke_${i + 1}`, spokeGeo, matMahogany);
    spoke.rotation.z = ang;
    wheelOffset.add(spoke);

    const ferrule = makeMesh(`wheel_ferrule_${i + 1}`, ferruleGeo, matBrass);
    ferrule.rotation.z = ang;
    wheelOffset.add(ferrule);

    const rx = -Math.sin(ang) * L.rRim;
    const ry = Math.cos(ang) * L.rRim;
    for (const [tag, zSign] of [['f', 1], ['b', -1]]) {
      const rv = makeMesh(`wheel_rim_rivet_${i + 1}_${tag}`, rimRivetGeo, matBrass);
      rv.position.set(rx, ry, zSign * 0.036);
      wheelOffset.add(rv);
    }
  }
  spokeGeo.dispose();
  ferruleGeo.dispose();
  rimRivetGeo.dispose();

  // Authentic King Spoke Brass Crown Ring at 12 o'clock (ang = 0, +Y)
  const kingRingGeo = new THREE.TorusGeometry(0.025, 0.0065, 8, 14);
  const kingRing = markNamedPart(makeMesh('wheel_king_spoke_ring', kingRingGeo, matBrass));
  kingRing.rotation.x = Math.PI * 0.5;
  kingRing.position.set(0, L.rRim + L.handleLen * 0.64, 0);
  wheelOffset.add(kingRing);
  kingRingGeo.dispose();

  // ---- Optional Brass Compass Binnacle & Kelvin Spheres (Structure Knob) ----
  if (hasCompassBinnacle) {
    const binnacleBaseGeo = makeLatheProfile([
      [0.0, 0.0], [0.105, 0.0], [0.108, 0.022], [0.082, 0.044],
      [0.076, 0.072], [L.rBowl + 0.016, 0.096], [L.rBowl + 0.016, 0.120],
      [L.rBowl, 0.120], [0.0, 0.120]
    ], lodSeg(22, 14));
    const binnacleBase = markNamedPart(makeMesh('binnacle_brass_housing', binnacleBaseGeo, matBrass));
    binnacleBase.position.set(0, L.binnacleBaseY - 0.008, L.pedZ);
    animGroup.add(binnacleBase);
    binnacleBaseGeo.dispose();

    const matCompassDecal = makeCanvasDecal('mat_binnacle_compass_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
        bgColor: '#F5E8C7', primaryColor: '#2B2218', accentColor: '#C93B4B'
      });
    }, {
      width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.12,
      dayEmissive: '#FFE4B5', dayEmissiveIntensity: 0.08,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
      nightUseAccent: true
    });
    mountSurfaceDecal('binnacle_compass_dial', binnacleBase, matCompassDecal, [L.rBowl * 1.72, L.rBowl * 1.72], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    const domeGeo = new THREE.SphereGeometry(L.rBowl * 0.96, lodSeg(18, 12), 10, 0, Math.PI * 2, 0, Math.PI * 0.48);
    const domeMesh = markNamedPart(makeMesh('binnacle_glass_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.binnacleBowlY - 0.004, L.pedZ);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const bezelRingGeo = new THREE.TorusGeometry(L.rBowl + 0.006, 0.011, 8, lodSeg(22, 14));
    const bezelRing = makeMesh('binnacle_bezel_ring', bezelRingGeo, matBrass);
    bezelRing.rotation.x = Math.PI * 0.5;
    bezelRing.position.set(0, L.binnacleBowlY, L.pedZ);
    animGroup.add(bezelRing);
    bezelRingGeo.dispose();

    // Rear Binnacle Hood Lantern Lamp (illuminates compass dial at night)
    const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.072, 0.056, 0.012, 1, 2.6));
    const lampHood = makeMesh('binnacle_lamp_hood', lampHoodGeo, matBrass);
    lampHood.position.set(0, L.binnacleBowlY + 0.026, L.pedZ - L.rBowl - 0.014);
    animGroup.add(lampHood);
    lampHoodGeo.dispose();

    const lampLensGeo = new THREE.SphereGeometry(0.022, 10, 8);
    const lampLens = makeMesh('binnacle_lamp_lens', lampLensGeo, matLampGlow, false);
    lampLens.position.set(0, L.binnacleBowlY + 0.024, L.pedZ - L.rBowl + 0.012);
    animGroup.add(lampLens);
    lampLensGeo.dispose();

    // Port (+X, Red) & Starboard (-X, Green) Kelvin Magnetic Correction Spheres
    const sphereGeo = new THREE.SphereGeometry(0.036, lodSeg(14, 10), 10);
    for (const [sx, tag, sMat] of [[1, 'l', matPortRed], [-1, 'r', matStbdGreen]]) {
      makeStrutBetween(
        `binnacle_kelvin_arm_${tag}`,
        [sx * 0.074, L.binnacleBaseY + 0.068, L.pedZ],
        [sx * 0.162, L.binnacleBaseY + 0.068, L.pedZ],
        0.011, matBrass, { embed: 0.012, radialSeg: 8, parent: animGroup }
      );
      const ball = makeMesh(`binnacle_kelvin_sphere_${tag}`, sphereGeo, sMat);
      ball.position.set(sx * 0.165, L.binnacleBaseY + 0.068, L.pedZ);
      animGroup.add(ball);
    }
    sphereGeo.dispose();
  }

  // ---- Tertiary & Hero Asymmetry: Coiled Hemp Rope (+X), Brass Deck Cleat (-X) & Front Plaque ----
  const ropePts = [];
  const ropeTurns = 3.25;
  const ropeSamples = 42;
  for (let i = 0; i <= ropeSamples; i++) {
    const t = i / ropeSamples;
    const a = t * Math.PI * 2 * ropeTurns;
    const r = 0.026 + t * 0.062;
    const y = L.plinthH + 0.016 + Math.floor(t * 2.0) * 0.015;
    ropePts.push([0.235 + Math.cos(a) * r, y, -0.155 + Math.sin(a) * r]);
  }
  const ropeGeo = makeTaperedTube(ropePts, 0.0145, {
    profile: 'round', tubularSeg: lodSeg(38, 22), radialSeg: 7, capEnds: true
  });
  const ropeCoil = markNamedPart(makeMesh('deck_hemp_rope_coil', ropeGeo, matRope));
  animGroup.add(ropeCoil);
  ropeGeo.dispose();

  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.024, 0.044, 0.008, 1, 2.8));
  const cleatBase = markNamedPart(makeMesh('deck_brass_cleat_base', cleatBaseGeo, matBrass));
  cleatBase.position.set(-0.24, L.plinthH + 0.016, -0.15);
  cleatBase.rotation.y = (rand() - 0.5) * 0.06;
  animGroup.add(cleatBase);
  cleatBaseGeo.dispose();

  const cleatHornGeo = makeTaperedTube(
    [[-0.072, 0.036, 0], [-0.035, 0.042, 0], [0.035, 0.042, 0], [0.072, 0.036, 0]],
    [0.008, 0.013, 0.013, 0.008],
    { profile: 'round', tubularSeg: 14, radialSeg: 8, capEnds: true }
  );
  const cleatHorn = makeMesh('deck_brass_cleat_horn', cleatHornGeo, matBrass);
  cleatHorn.position.set(-0.24, L.plinthH + 0.016, -0.15);
  cleatHorn.rotation.y = cleatBase.rotation.y;
  animGroup.add(cleatHorn);
  cleatHornGeo.dispose();

  makeStrutBetween(
    'deck_cleat_neck',
    [-0.24, L.plinthH + 0.018, -0.15],
    [-0.24, L.plinthH + 0.056, -0.15],
    [0.014, 0.012], matBrass, { embed: 0.008, radialSeg: 8, parent: animGroup }
  );

  // Front Brass Nameplate Decal on Plinth Face (+Z)
  const matPlaqueDecal = makeCanvasDecal('mat_helm_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HELM · 1718', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('helm_plinth_plaque', plinthMesh, matPlaqueDecal, [0.22, 0.044], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  // ---- Standard Sockets & Analytical Colliders ----
  addSocket('port_a', animGroup, [0, L.plinthH + 0.14, L.pedZ - L.pedD * 0.5 - 0.11], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, hasCompassBinnacle ? L.binnacleBowlY + L.rBowl * 0.96 : L.binnacleBaseY, L.pedZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, pedMesh, gearBox], {
    name: 'col_helm_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(wheelOffset, {
    name: 'col_helm_wheel',
    type: 'box',
    parentNode: rotorPivot,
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