// Asset: ship_captains_wheel | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Hero maritime steering helm with zeroed rotary wheel rig, turned spokes, rope drum, and optional brass binnacle compass.
// Supports 3 nautical colorways, 6-10 spokes, steer preview offset, and localized night binnacle illumination.

export const meta = {
  id: 'ship_captains_wheel',
  name: "Ship Captain's Wheel",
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
  affordances: ['placeable_floor', 'rotary_steering', 'nautical_helm', 'customizable_colorway'],
  sceneTags: ['pirate', 'ship', 'wheel', 'helm', 'nautical', 'compass', 'maritime', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Starboard rudder chain fairlead port on pedestal base',
    port_b: 'Portside rudder chain fairlead port on pedestal base',
    top_stack: 'Top center of pedestal or binnacle hood for ship lantern or spyglass'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galleon_teak',
      options: ['galleon_teak', 'royal_navy', 'cursed_barnacle']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spokeCount: {
      type: 'number',
      group: 'proportion',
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
    steerAngleDeg: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -45,
      max: 45,
      step: 15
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Galleon Teak Helm',
      values: { colorway: 'galleon_teak', accentColor: '', spokeCount: 8, hasCompassBinnacle: true, steerAngleDeg: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sloop Wheel',
      values: { colorway: 'royal_navy', accentColor: '', spokeCount: 6, hasCompassBinnacle: false, steerAngleDeg: 0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Flagship Ten-Spoke Helm',
      values: { colorway: 'galleon_teak', accentColor: '#FF9E2C', spokeCount: 10, hasCompassBinnacle: true, steerAngleDeg: 30, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Ghost Ship Night Helm',
      values: { colorway: 'cursed_barnacle', accentColor: '#00E5FF', spokeCount: 8, hasCompassBinnacle: true, steerAngleDeg: -30, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Deck Navy Helm',
      values: { colorway: 'royal_navy', accentColor: '#D4A24C', spokeCount: 10, hasCompassBinnacle: false, steerAngleDeg: 15, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'pirate_deck_cannon',
    'brass_ship_lantern',
    'nautical_anchor_winch',
    'pirate_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galleon_teak', 'royal_navy', 'cursed_barnacle'], 'galleon_teak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spokeCount = clampInt(options.spokeCount, 6, 10, 8);
  const hasCompassBinnacle = options.hasCompassBinnacle !== undefined ? Boolean(options.hasCompassBinnacle) : true;
  const steerAngleDeg = clamp(options.steerAngleDeg, -45, 45, 0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, spokeCount, hasCompassBinnacle, steerAngleDeg, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    galleon_teak: {
      wood: '#8E5A32', darkWood: '#5E381D', brass: '#D4A24C', iron: '#38404A',
      rope: '#C9AD7F', portBall: '#C93B4B', stbdBall: '#2E8B57', glow: '#FF9E2C'
    },
    royal_navy: {
      wood: '#6B4226', darkWood: '#22354D', brass: '#E2B857', iron: '#2F3640',
      rope: '#D6C29F', portBall: '#C93B4B', stbdBall: '#2E8B57', glow: '#FFD166'
    },
    cursed_barnacle: {
      wood: '#4B574F', darkWood: '#2E3A36', brass: '#8D9E7A', iron: '#2A3138',
      rope: '#8A917E', portBall: '#8E3B5A', stbdBall: '#247A68', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galleon_teak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    spokeCount,
    hasCompassBinnacle,
    steerRad: (steerAngleDeg * Math.PI) / 180,
    plinthW: 0.78 * S,
    plinthH: 0.085 * S,
    plinthD: 0.72 * S,
    flangeH: 0.032 * S,
    pedW: 0.34 * S,
    pedH: 0.84 * S,
    pedD: 0.30 * S,
    pedZ: -0.10 * S,
    axleY: 0.86 * S,
    wheelZ: 0.175 * S,
    rRim: 0.42 * S,
    rRimTube: 0.036 * S,
    rBandTube: 0.014 * S,
    rHub: 0.095 * S,
    handleLen: 0.145 * S,
    rDrum: 0.092 * S,
    drumLen: 0.24 * S,
    binnacleBaseY: 0.95 * S,
    rDial: 0.095 * S,
    rSphere: 0.056 * S,
    rBell: 0.052 * S
  });

  const matWood = makeMat('mat_helm_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_helm_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_helm_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_helm_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRope = makeMat('mat_helm_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_z'
  });
  const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.23, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matPortBall = makeMat('mat_binnacle_port', 'primary_surface', {
    color: pal.portBall, roughness: 0.34, metalness: 0.14
  });
  const matStbdBall = makeMat('mat_binnacle_stbd', 'secondary_trim', {
    color: pal.stbdBall, roughness: 0.34, metalness: 0.14
  });
  const matGlass = makeMat('mat_binnacle_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_binnacle_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galleon_teak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_helm_wood) matByName.mat_helm_wood.color.set(p.wood);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_helm_dark_wood) matByName.mat_helm_dark_wood.color.set(p.darkWood);
    if (matByName.mat_helm_brass) matByName.mat_helm_brass.color.set(p.brass);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_helm_iron) matByName.mat_helm_iron.color.set(p.iron);
    if (matByName.mat_helm_rope) matByName.mat_helm_rope.color.set(p.rope);
    if (matByName.mat_binnacle_port) matByName.mat_binnacle_port.color.set(p.portBall);
    if (matByName.mat_binnacle_stbd) matByName.mat_binnacle_stbd.color.set(p.stbdBall);
    if (matByName.mat_binnacle_glow) {
      matByName.mat_binnacle_glow.color.set(gHex);
      setDayEmissive(matByName.mat_binnacle_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_binnacle_glow, gHex, 1.55);
    }
    if (matByName.mat_compass_dial) {
      setDayEmissive(matByName.mat_compass_dial, gHex, 0.12);
      setNightEmissive(matByName.mat_compass_dial, gHex, 0.95);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, 2.4, 0.94);
  const plinthMesh = markNamedPart(makeMesh('helm_deck_plinth', plinthGeo, matDarkWood));
  plinthMesh.position.set(0, L.plinthH * 0.5, L.pedZ + 0.03 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.16 * S, L.flangeH, L.pedD + 0.16 * S, 0.012 * S, 2, 2.5, 0.92));
  const flangeMesh = markNamedPart(makeMesh('helm_base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 - 0.008 * S, L.pedZ);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const deckBoltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.014 * S], [0.018 * S, 0.024 * S], [0, 0.026 * S]
  ], 6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`helm_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, deckBoltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.39), L.plinthH - 0.006 * S, L.pedZ + 0.03 * S + sz * (L.plinthD * 0.37));
      animGroup.add(bolt);
    }
  }
  deckBoltGeo.dispose();

  const pedGeo = makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.030 * S, 2, 2.45, 0.88);
  const pedMesh = markNamedPart(makeMesh('helm_pedestal_column', pedGeo, matWood));
  pedMesh.position.set(0, L.plinthH + L.flangeH + L.pedH * 0.5 - 0.022 * S, L.pedZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 1.04, 0.055 * S, L.pedD * 1.04, 0.014 * S, 2, 2.45));
  const capMesh = markNamedPart(makeMesh('helm_pedestal_cap', capGeo, matBrass));
  capMesh.position.set(0, L.binnacleBaseY - 0.018 * S, L.pedZ);
  animGroup.add(capMesh);
  capGeo.dispose();

  const sidePanelLGeo = makeRecessedPanel(0.036 * S, 0.44 * S, 0.18 * S, 0.026 * S, 0.018 * S, 0.006 * S, { upAxis: '+x' });
  const sidePanelL = makeMesh('helm_side_panel_l', sidePanelLGeo, matDarkWood);
  sidePanelL.position.set(L.pedW * 0.46, L.plinthH + 0.42 * S, L.pedZ);
  animGroup.add(sidePanelL);
  sidePanelLGeo.dispose();

  const sidePanelRGeo = makeRecessedPanel(0.036 * S, 0.44 * S, 0.18 * S, 0.026 * S, 0.018 * S, 0.006 * S, { upAxis: '-x' });
  const sidePanelR = makeMesh('helm_side_panel_r', sidePanelRGeo, matDarkWood);
  sidePanelR.position.set(-L.pedW * 0.46, L.plinthH + 0.42 * S, L.pedZ);
  animGroup.add(sidePanelR);
  sidePanelRGeo.dispose();

  const backHatchGeo = makeRecessedPanel(0.22 * S, 0.36 * S, 0.038 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' });
  const backHatch = markNamedPart(makeMesh('helm_rear_access_hatch', backHatchGeo, matIron));
  backHatch.position.set(0, L.plinthH + 0.36 * S, L.pedZ - L.pedD * 0.48);
  animGroup.add(backHatch);
  backHatchGeo.dispose();

  const matAnchorCrest = makeCanvasDecal('mat_helm_anchor_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: '#222831', primaryColor: pal.brass, accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('helm_rear_anchor_plaque', backHatch, matAnchorCrest, [0.14 * S, 0.14 * S], {
    face: '-z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const bracePts = [
    [-0.02 * S, 0], [0.16 * S, 0], [0.14 * S, 0.06 * S], [0.05 * S, 0.26 * S], [-0.02 * S, 0.32 * S]
  ];
  const braceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracePts, 0.044 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  for (const sgn of [-1, 1]) {
    const brace = makeMesh(`helm_knee_brace_${sgn > 0 ? 'l' : 'r'}`, braceGeo, matIron);
    if (sgn < 0) brace.rotation.y = Math.PI;
    brace.position.set(sgn * (L.pedW * 0.44), L.plinthH + L.flangeH - 0.014 * S, L.pedZ);
    animGroup.add(brace);
  }
  braceGeo.dispose();

  const portCollarGeo = makeLatheProfile([
    [0.032 * S, 0], [0.062 * S, 0], [0.062 * S, 0.026 * S], [0.046 * S, 0.034 * S], [0.046 * S, 0.075 * S], [0.032 * S, 0.075 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const portMesh = makeMesh(`helm_chain_port_${sgn > 0 ? 'l' : 'r'}`, portCollarGeo, matBrass);
    portMesh.rotation.z = -sgn * Math.PI * 0.5;
    portMesh.position.set(sgn * (L.pedW * 0.50), L.plinthH + 0.14 * S, L.pedZ);
    animGroup.add(portMesh);
  }
  portCollarGeo.dispose();

  const drumGeo = makeLatheProfile([
    [0, -L.drumLen * 0.5], [L.rDrum * 1.18, -L.drumLen * 0.5], [L.rDrum * 1.18, -L.drumLen * 0.40],
    [L.rDrum, -L.drumLen * 0.36], [L.rDrum, L.drumLen * 0.36],
    [L.rDrum * 1.18, L.drumLen * 0.40], [L.rDrum * 1.18, L.drumLen * 0.5], [0, L.drumLen * 0.5]
  ], 16);
  drumGeo.rotateX(Math.PI * 0.5);
  const drumMesh = markNamedPart(makeMesh('helm_rudder_drum', drumGeo, matDarkWood));
  drumMesh.position.set(0, L.axleY, L.pedZ - 0.14 * S);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const ropeWrapGeo = wrapRibbonOnSurface(L.rDrum, -L.drumLen * 0.34, L.drumLen * 0.34, {
    turns: 5.5, samples: 64, thickness: 0.018 * S, width: 0.022 * S, embed: 0.004 * S, profile: 'round'
  });
  ropeWrapGeo.rotateX(Math.PI * 0.5);
  const ropeWrapMesh = markNamedPart(makeMesh('helm_drum_rope_coil', ropeWrapGeo, matRope));
  ropeWrapMesh.position.set(0, L.axleY, L.pedZ - 0.14 * S);
  animGroup.add(ropeWrapMesh);
  ropeWrapGeo.dispose();

  const axleGeo = makeLatheProfile([
    [0, -0.34 * S], [0.036 * S, -0.34 * S], [0.036 * S, 0.24 * S], [0, 0.24 * S]
  ], 12);
  axleGeo.rotateX(Math.PI * 0.5);
  const axleMesh = markNamedPart(makeMesh('helm_main_axle', axleGeo, matIron));
  axleMesh.position.set(0, L.axleY, L.pedZ + 0.06 * S);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const bearingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S], [0.068 * S, -0.028 * S], [0.062 * S, 0.028 * S], [0, 0.028 * S]
  ], 14));
  bearingGeo.rotateX(Math.PI * 0.5);
  const bearingFront = makeMesh('helm_bearing_front', bearingGeo, matBrass);
  bearingFront.position.set(0, L.axleY, L.pedZ + L.pedD * 0.5 + 0.010 * S);
  const bearingRear = makeMesh('helm_bearing_rear', bearingGeo, matBrass);
  bearingRear.position.set(0, L.axleY, L.pedZ - L.pedD * 0.5 - 0.13 * S);
  animGroup.add(bearingFront, bearingRear);
  bearingGeo.dispose();

  const rearYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.07 * S, 0.014 * S, 2, 2.5));
  const rearYoke = makeMesh('helm_rear_yoke', rearYokeGeo, matIron);
  rearYoke.position.set(0, L.axleY - 0.04 * S, L.pedZ - L.pedD * 0.5 - 0.16 * S);
  animGroup.add(rearYoke);
  rearYokeGeo.dispose();
  makeStrutBetween('helm_yoke_brace_l', [-0.06 * S, L.axleY - 0.08 * S, L.pedZ - L.pedD * 0.5 - 0.16 * S], [-0.08 * S, L.axleY - 0.24 * S, L.pedZ - L.pedD * 0.42], 0.018 * S, matIron, { parent: animGroup });
  makeStrutBetween('helm_yoke_brace_r', [0.06 * S, L.axleY - 0.08 * S, L.pedZ - L.pedD * 0.5 - 0.16 * S], [0.08 * S, L.axleY - 0.24 * S, L.pedZ - L.pedD * 0.42], 0.018 * S, matIron, { parent: animGroup });

  const bellArmPos = [-L.pedW * 0.48, L.plinthH + 0.64 * S, L.pedZ + 0.02 * S];
  const bellHangPos = [-L.pedW * 0.48 - 0.11 * S, L.plinthH + 0.66 * S, L.pedZ + 0.02 * S];
  makeStrutBetween('helm_bell_bracket', bellArmPos, bellHangPos, [0.016 * S, 0.012 * S], matBrass, { embed: 0.015 * S, parent: animGroup });
  const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.095 * S], [0.018 * S, 0.095 * S], [0.026 * S, 0.072 * S],
    [0.036 * S, 0.036 * S], [L.rBell, 0.008 * S], [L.rBell * 1.08, 0],
    [L.rBell * 0.86, 0], [0.020 * S, 0.055 * S], [0, 0.065 * S]
  ], 14));
  const bellMesh = markNamedPart(makeMesh('helm_brass_bell', bellGeo, matBrass));
  bellMesh.position.set(bellHangPos[0], bellHangPos[1] - 0.092 * S, bellHangPos[2]);
  animGroup.add(bellMesh);
  bellGeo.dispose();
  const lanyardGeo = makeTaperedTube([
    [bellHangPos[0], bellHangPos[1] - 0.065 * S, bellHangPos[2]],
    [bellHangPos[0] - 0.008 * S, bellHangPos[1] - 0.145 * S, bellHangPos[2] + 0.012 * S],
    [bellHangPos[0] + 0.004 * S, bellHangPos[1] - 0.205 * S, bellHangPos[2] + 0.018 * S]
  ], [0.007 * S, 0.007 * S, 0.013 * S], 10, 8);
  animGroup.add(makeMesh('helm_bell_lanyard', lanyardGeo, matRope));
  lanyardGeo.dispose();

  const coilX = L.plinthW * 0.30;
  const coilZ = L.pedZ + 0.18 * S;
  const deckCoilGeo = new THREE.TorusGeometry(0.068 * S, 0.018 * S, 8, 18);
  deckCoilGeo.rotateX(Math.PI * 0.5);
  for (let c = 0; c < 3; c++) {
    const ring = makeMesh(`helm_deck_rope_ring_${c + 1}`, deckCoilGeo, matRope);
    ring.scale.set(1 - c * 0.08, 1, 1 - c * 0.08);
    ring.position.set(coilX, L.plinthH + 0.014 * S + c * 0.026 * S, coilZ);
    animGroup.add(ring);
  }
  deckCoilGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
    role: 'helm_wheel_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const wheelOffset = makeOffsetGroup(rotorPivot, 'wheel_steer_offset', { rot: [0, 0, L.steerRad] });

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.068 * S], [L.rHub * 0.86, -0.068 * S], [L.rHub * 1.04, -0.042 * S],
    [L.rHub, 0.042 * S], [L.rHub * 0.88, 0.064 * S], [L.rHub * 0.62, 0.092 * S],
    [L.rHub * 0.36, 0.105 * S], [0, 0.112 * S]
  ], 18));
  hubGeo.rotateX(Math.PI * 0.5);
  wheelOffset.add(markNamedPart(makeMesh('wheel_brass_hub', hubGeo, matWheelBrass)));
  hubGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rRim, L.rRimTube, 14, 32);
  wheelOffset.add(markNamedPart(makeMesh('wheel_wooden_rim', rimGeo, matWheelWood)));
  rimGeo.dispose();

  const bandGeo = new THREE.TorusGeometry(L.rRim, L.rBandTube, 10, 32);
  for (const [bIdx, bz] of [[-1, -L.rRimTube * 0.72], [1, L.rRimTube * 0.72]]) {
    const band = makeMesh(`wheel_brass_band_${bIdx > 0 ? 'f' : 'b'}`, bandGeo, matWheelBrass);
    band.position.set(0, 0, bz);
    wheelOffset.add(band);
  }
  bandGeo.dispose();

  const innerRingGeo = new THREE.TorusGeometry(L.rRim * 0.62, 0.015 * S, 10, 28);
  wheelOffset.add(makeMesh('wheel_inner_brace_ring', innerRingGeo, matWheelBrass));
  innerRingGeo.dispose();

  const spokeTotalLen = L.rRim + L.handleLen;
  const spokeGeo = makeLatheProfile([
    [0, 0.055 * S],
    [0.022 * S, 0.055 * S],
    [0.026 * S, L.rRim * 0.34],
    [0.018 * S, L.rRim * 0.60],
    [0.025 * S, L.rRim * 0.90],
    [0.022 * S, L.rRim + 0.022 * S],
    [0.029 * S, L.rRim + 0.055 * S],
    [0.026 * S, L.rRim + 0.105 * S],
    [0.032 * S, spokeTotalLen - 0.016 * S],
    [0.022 * S, spokeTotalLen - 0.004 * S],
    [0, spokeTotalLen]
  ], 12);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);

  for (let i = 0; i < L.spokeCount; i++) {
    const ang = Math.PI * 0.5 + (i * Math.PI * 2) / L.spokeCount;
    const isKingSpoke = i === 0;
    const spoke = makeMesh(`wheel_spoke_${i + 1}`, spokeGeo, matWheelWood);
    spoke.rotation.z = ang - Math.PI * 0.5;
    wheelOffset.add(spoke);

    const ferrule = makeMesh(`wheel_ferrule_${i + 1}`, ferruleGeo, matWheelBrass);
    ferrule.rotation.z = ang - Math.PI * 0.5;
    const rFerrule = isKingSpoke ? L.rRim + 0.042 * S : L.rRim + 0.018 * S;
    ferrule.position.set(Math.cos(ang) * rFerrule, Math.sin(ang) * rFerrule, 0);
    if (isKingSpoke) ferrule.scale.set(1.18, 1.85, 1.18);
    wheelOffset.add(ferrule);
  }
  spokeGeo.dispose();
  ferruleGeo.dispose();

  const hubBoltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let b = 0; b < 6; b++) {
    const ba = (b * Math.PI * 2) / 6;
    const hb = makeMesh(`wheel_hub_bolt_${b + 1}`, hubBoltGeo, matIron);
    hb.position.set(Math.cos(ba) * L.rHub * 0.72, Math.sin(ba) * L.rHub * 0.72, 0.072 * S);
    wheelOffset.add(hb);
  }
  hubBoltGeo.dispose();

  let topSocketY = L.binnacleBaseY + 0.012 * S;
  if (L.hasCompassBinnacle) {
    const binnacleBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.115 * S, 0], [0.105 * S, 0.032 * S], [0.088 * S, 0.075 * S],
      [0.122 * S, 0.125 * S], [0.128 * S, 0.165 * S], [0.110 * S, 0.172 * S], [0, 0.172 * S]
    ], 18));
    const binnacleBowl = markNamedPart(makeMesh('binnacle_compass_bowl', binnacleBowlGeo, matBrass));
    binnacleBowl.position.set(0, L.binnacleBaseY + 0.004 * S, L.pedZ);
    animGroup.add(binnacleBowl);
    binnacleBowlGeo.dispose();

    const dialBedGeo = makeLatheProfile([
      [0, 0], [L.rDial, 0], [L.rDial, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const dialBed = markNamedPart(makeMesh('binnacle_dial_bed', dialBedGeo, matIron));
    dialBed.position.set(0, L.binnacleBaseY + 0.168 * S, L.pedZ);
    animGroup.add(dialBed);
    dialBedGeo.dispose();

    const matCompassDial = makeCanvasDecal('mat_compass_dial', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
        bgColor: '#1B222C', primaryColor: '#FFF6E5', accentColor: glowHex
      });
    }, {
      width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.10,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const dialDiam = L.rDial * 2 * 0.90;
    mountSurfaceDecal('binnacle_compass_rose', dialBed, matCompassDial, [dialDiam, dialDiam], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const glassDomeGeo = new THREE.SphereGeometry(L.rDial * 1.02, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.48);
    const glassDome = makeMesh('binnacle_glass_dome', glassDomeGeo, matGlass, false);
    glassDome.position.set(0, L.binnacleBaseY + 0.180 * S, L.pedZ);
    animGroup.add(glassDome);
    glassDomeGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.115 * S], [0.022 * S, 0.128 * S], [0.048 * S, 0.112 * S],
      [0.122 * S, 0.072 * S], [0.132 * S, 0.022 * S], [0.118 * S, 0.022 * S],
      [0.108 * S, 0.068 * S], [0.036 * S, 0.098 * S], [0, 0.102 * S]
    ], 16));
    const hoodMesh = markNamedPart(makeMesh('binnacle_brass_hood', hoodGeo, matBrass));
    hoodMesh.position.set(0, L.binnacleBaseY + 0.165 * S, L.pedZ - 0.015 * S);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const lampGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    const lampMesh = markNamedPart(makeMesh('binnacle_night_lamp', lampGeo, matGlow, false));
    lampMesh.position.set(0, L.binnacleBaseY + 0.252 * S, L.pedZ + 0.032 * S);
    animGroup.add(lampMesh);
    lampGeo.dispose();

    const sphereGeo = new THREE.SphereGeometry(L.rSphere, 14, 10);
    for (const sgn of [-1, 1]) {
      const armStart = [sgn * 0.095 * S, L.binnacleBaseY + 0.115 * S, L.pedZ];
      const armEnd = [sgn * 0.205 * S, L.binnacleBaseY + 0.125 * S, L.pedZ];
      makeStrutBetween(`binnacle_sphere_arm_${sgn > 0 ? 'l' : 'r'}`, armStart, armEnd, 0.014 * S, matBrass, { embed: 0.014 * S, parent: animGroup });
      const ball = makeMesh(`binnacle_kelvin_sphere_${sgn > 0 ? 'l' : 'r'}`, sphereGeo, sgn > 0 ? matPortBall : matStbdBall);
      ball.position.set(armEnd[0], armEnd[1] + L.rSphere * 0.72, armEnd[2]);
      animGroup.add(ball);
    }
    sphereGeo.dispose();

    topSocketY = L.binnacleBaseY + 0.295 * S;
  }

  addSocket('port_a', animGroup, [-L.pedW * 0.50 - 0.075 * S, L.plinthH + 0.14 * S, L.pedZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.pedW * 0.50 + 0.075 * S, L.plinthH + 0.14 * S, L.pedZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, L.pedZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_helm_station',
    type: 'box',
    parentNode: animGroup,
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