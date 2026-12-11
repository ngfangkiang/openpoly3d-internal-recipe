// Asset: southeast_giant_iron_pot_lid | Pack: southeast_asia | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center
// Description: A massive, rustic, and weathered traditional Southeast Asian cast iron giant pot lid
// featuring heavy bronze-banded wooden segments, hand-forged dark iron rivets, and a chunky arched dual-ring handle.

export const meta = {
  id: 'southeast_giant_iron_pot_lid',
  name: 'Southeast Giant Iron Pot Lid',
  pack: 'southeast_asia',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.10,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['southeast_asia', 'kitchen', 'rustic', 'prop', 'cooking', 'giant_pot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    handle_top: 'Center top of the main wooden handle grip',
    steam_vent: 'Lid steam escape hole for spawning steam particle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_teak',
      options: ['weathered_teak', 'charred_bamboo', 'gilded_palace']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lidDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.20,
      max: 2.20,
      step: 0.10
    },
    handleHeft: {
      type: 'number',
      group: 'proportion',
      default: 0.12,
      min: 0.08,
      max: 0.18,
      step: 0.02
    },
    hasSteamVent: {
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
      label: 'Weathered Teak Giant Lid',
      values: { colorway: 'weathered_teak', accentColor: '', lidDiameter: 1.65, handleHeft: 0.12, hasSteamVent: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Domestic Pot Lid',
      values: { colorway: 'charred_bamboo', accentColor: '', lidDiameter: 1.20, handleHeft: 0.08, hasSteamVent: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Gargantuan Banquet Pot Lid',
      values: { colorway: 'gilded_palace', accentColor: '', lidDiameter: 2.20, handleHeft: 0.18, hasSteamVent: true, openAmount: 0.45, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminescent Royal Banquet Lid',
      values: { colorway: 'gilded_palace', accentColor: '#FF9E2C', lidDiameter: 1.70, handleHeft: 0.13, hasSteamVent: true, openAmount: 0.20, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Flat Teak Lid',
      values: { colorway: 'weathered_teak', accentColor: '#00E5FF', lidDiameter: 1.90, handleHeft: 0.10, hasSteamVent: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'southeast_giant_clay_pot',
    'rustic_cooking_ladle',
    'hearth_fire_pit',
    'bamboo_steamer_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_teak', 'charred_bamboo', 'gilded_palace'], 'weathered_teak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lidDiameter = clamp(options.lidDiameter, 1.20, 2.20, 1.65);
  const handleHeft = clamp(options.handleHeft, 0.08, 0.18, 0.12);
  const hasSteamVent = options.hasSteamVent !== undefined ? Boolean(options.hasSteamVent) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lidDiameter, handleHeft, hasSteamVent, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    weathered_teak: { wood: '#7A5230', bronze: '#8C6F4F', iron: '#2A2E33', glow: '#FF9E2C' },
    charred_bamboo: { wood: '#3E342F', bronze: '#5E5245', iron: '#1F2124', glow: '#FF3B6B' },
    gilded_palace:  { wood: '#8F3622', bronze: '#D4A24C', iron: '#3D352E', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_teak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rLid = (lidDiameter * 0.5) * S;
  const hPlate = 0.045 * S;
  const rimThick = 0.035 * S;
  const handleW = 0.38 * S;
  const handleH = 0.22 * S;
  const L = strictLayout({ S, rLid, hPlate, rimThick, handleW, handleH });

  const matWood = makeMat('mat_lid_wood', 'wood_natural', { color: pal.wood, roughness: 0.82, metalness: 0.03 });
  const matBronze = makeMat('mat_lid_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.35, metalness: 0.55, hdrMetalness: 0.88 });
  const matIron = makeMat('mat_lid_iron', 'metal_hardware', { color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82 });
  const matGlow = makeMat('mat_lid_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.20,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_teak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lid_wood) matByName.mat_lid_wood.color.set(p.wood);
    if (matByName.mat_lid_bronze) matByName.mat_lid_bronze.color.set(p.bronze);
    if (matByName.mat_lid_iron) matByName.mat_lid_iron.color.set(p.iron);
    if (matByName.mat_lid_glow) {
      matByName.mat_lid_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lid_glow, gHex, 0.10);
      setNightEmissive(matByName.mat_lid_glow, gHex, 1.50);
    }
  });

  // Root Setup
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, 0, -L.rLid], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0], pos: [0, 0, L.rLid] });

  // 1. Giant Dome-Shaped Lid Body (Multi-segment traditional Southeast Asian style)
  const lidPoints = [];
  const segments = 12;
  const heightRise = 0.08 * S;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const r = t * L.rLid;
    const y = Math.sin(t * Math.PI * 0.5) * heightRise;
    lidPoints.push([r, y]);
  }
  lidPoints.push([L.rLid, -L.rimThick]);
  lidPoints.push([L.rLid - 0.02 * S, -L.rimThick]);
  lidPoints.push([0, 0]); // watertight core closing

  const lidBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidPoints, 24));
  const lidBody = markNamedPart(makeMesh('lid_body', lidBaseGeo, matWood));
  lidOffset.add(lidBody);
  lidBaseGeo.dispose();

  // 2. Giant Cast Iron Outer Protective Bands & Rivet Spikes
  const bandSegments = 4;
  const rivetGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.015 * S, 8);
  for (let b = 0; b < bandSegments; b++) {
    const angle = (b / bandSegments) * Math.PI * 2;
    const bandLengthPoints = [
      [0, heightRise + 0.005 * S, 0],
      [Math.cos(angle) * L.rLid * 0.5, heightRise * 0.7 + 0.005 * S, Math.sin(angle) * L.rLid * 0.5],
      [Math.cos(angle) * L.rLid * 0.95, 0.005 * S, Math.sin(angle) * L.rLid * 0.95]
    ];
    const bandGeo = makeTaperedTube(bandLengthPoints, [0.04 * S, 0.035 * S, 0.03 * S], 6, 6, { profile: 'strap', capEnds: true });
    const ironBand = makeMesh(`iron_radial_band_${b}`, bandGeo, matIron);
    lidOffset.add(ironBand);

    // Domed rivets along each strap
    for (let r = 1; r <= 3; r++) {
      const frac = r / 4;
      const rx = Math.cos(angle) * L.rLid * frac;
      const rz = Math.sin(angle) * L.rLid * frac;
      const ry = Math.sin(frac * Math.PI * 0.5) * heightRise + 0.015 * S;

      const rivet = makeMesh(`radial_rivet_${b}_${r}`, rivetGeo, matBronze);
      rivet.position.set(rx, ry, rz);
      rivet.rotation.set(0.1, angle, 0);
      lidOffset.add(rivet);
    }
  }
  rivetGeo.dispose();

  // 3. Thick Outer Bronze Ring Trim
  const rimProfile = [
    [L.rLid - 0.01 * S, 0.02 * S],
    [L.rLid + 0.015 * S, 0.02 * S],
    [L.rLid + 0.015 * S, -L.rimThick],
    [L.rLid - 0.01 * S, -L.rimThick],
    [L.rLid - 0.01 * S, 0.02 * S]
  ];
  const outerRimGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimProfile, 32));
  const outerRim = makeMesh('lid_outer_rim', outerRimGeo, matBronze);
  lidOffset.add(outerRim);
  outerRimGeo.dispose();

  // 4. Chunky Central Arched Wooden Grip with Bronze Band Support
  const handleArchPoints = [];
  const handleSteps = 10;
  for (let i = 0; i <= handleSteps; i++) {
    const t = i / handleSteps;
    const rad = (t - 0.5) * Math.PI;
    const x = Math.sin(rad) * (L.handleW * 0.5);
    const y = heightRise + Math.cos(rad) * L.handleH + 0.01 * S;
    handleArchPoints.push([x, y, 0]);
  }
  const handleGeo = makeTaperedTube(handleArchPoints, handleHeft, 8, 8, { profile: 'round', capEnds: true });
  const mainHandle = markNamedPart(makeMesh('lid_main_handle', handleGeo, matWood));
  lidOffset.add(mainHandle);
  handleGeo.dispose();

  // Cast Iron Handle Bases with Heavy Flanges
  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleHeft * 1.8, 0.08 * S, handleHeft * 1.8, 0.015 * S, 1, 3.2));
  const ringGeo = new THREE.TorusGeometry(0.045 * S, 0.012 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const posX = sx * (L.handleW * 0.5);
    const posY = heightRise + 0.03 * S;

    const brace = makeMesh(`handle_brace_${sx > 0 ? 'l' : 'r'}`, braceGeo, matIron);
    brace.position.set(posX, posY, 0);
    lidOffset.add(brace);

    const metalRing = makeMesh(`handle_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matBronze);
    metalRing.position.set(posX, posY + 0.05 * S, 0);
    metalRing.rotation.y = Math.PI / 2;
    lidOffset.add(metalRing);
  }
  braceGeo.dispose(); ringGeo.dispose();

  // 5. Traditional Southeast Asian Sunburst Engraving Centerpiece (Glow Core)
  const sunburstGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, heightRise + 0.008 * S],
    [0.15 * S, heightRise + 0.006 * S],
    [0.15 * S, heightRise - 0.005 * S],
    [0, heightRise - 0.005 * S]
  ], 8));
  const sunburstCore = makeMesh('lid_sunburst_center', sunburstGeo, matGlow, false);
  lidOffset.add(sunburstCore);
  sunburstGeo.dispose();

  // Ambient Engraving Pattern
  const engravingGeo = makeTaperedTube([
    [-0.18 * S, heightRise + 0.005 * S, 0],
    [0, heightRise + 0.012 * S, 0.18 * S],
    [0.18 * S, heightRise + 0.005 * S, 0],
    [0, heightRise + 0.012 * S, -0.18 * S],
    [-0.18 * S, heightRise + 0.005 * S, 0]
  ], 0.01 * S, 12, 4, { profile: 'rect', closed: true });
  const engravingPattern = makeMesh('lid_engraving_pattern', engravingGeo, matBronze);
  lidOffset.add(engravingPattern);
  engravingGeo.dispose();

  // 6. Practical Steam Vent (With subtle emissive chamber if nightMode is active)
  if (hasSteamVent) {
    const ventHoleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0.025 * S, heightRise + 0.015 * S],
      [0.040 * S, heightRise + 0.015 * S],
      [0.032 * S, heightRise - 0.010 * S],
      [0.022 * S, heightRise - 0.010 * S]
    ], 12));
    const steamVent = makeMesh('lid_steam_vent_rim', ventHoleGeo, matBronze);
    steamVent.position.set(0.28 * S, 0, 0.28 * S); // placed offset from center handle
    lidOffset.add(steamVent);
    ventHoleGeo.dispose();

    // Small interior glow chamber inside the escape hole
    const chamberGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.02 * S, 8);
    const glowChamber = makeMesh('lid_vent_glow_chamber', chamberGeo, matGlow, false);
    glowChamber.position.set(0.28 * S, heightRise - 0.008 * S, 0.28 * S);
    lidOffset.add(glowChamber);
    chamberGeo.dispose();
  }

  // Sockets
  addSocket('handle_top', lidOffset, [0, heightRise + L.handleH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status', 'prop_small']
  });
  if (hasSteamVent) {
    addSocket('steam_vent', lidOffset, [0.28 * S, heightRise + 0.02 * S, 0.28 * S], [0, 0, 0], {
      accepts: ['vfx_status', 'particle_emitter']
    });
  }

  // Physics Collider
  addAutoCollider(animGroup, {
    name: 'col_giant_lid_body',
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