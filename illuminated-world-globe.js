// Asset: illuminated_world_globe | Pack: science_edu | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'illuminated_world_globe',
  name: 'Illuminated World Globe',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'customizable_colorway', 'emissive_glow', 'rotary_spin'],
  sceneTags: ['science', 'education', 'globe', 'earth', 'showcase', 'light', 'antique'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating label or hover information socket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_brass',
      options: ['vintage_brass', 'minimal_cyber', 'royal_curator']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.42,
      step: 0.02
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
      label: 'Vintage Brass Antique Globe',
      values: { colorway: 'vintage_brass', accentColor: '', hasPedestal: true, globeRadius: 0.32, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Modern Floating Core',
      values: { colorway: 'minimal_cyber', accentColor: '#00E5FF', hasPedestal: false, globeRadius: 0.24, nightMode: true, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Museum Curator Globe',
      values: { colorway: 'royal_curator', accentColor: '#FF9E2C', hasPedestal: true, globeRadius: 0.42, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Glowing Celestial Cartography',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', hasPedestal: true, globeRadius: 0.34, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cybernetic Earth Terminal',
      values: { colorway: 'minimal_cyber', accentColor: '#FF3B6B', hasPedestal: true, globeRadius: 0.30, nightMode: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'orreries_solar_system',
    'antique_brass_compass',
    'brass_astrolabe',
    'desktop_scholar_telescope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_brass', 'minimal_cyber', 'royal_curator'], 'vintage_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const globeRadius = clamp(options.globeRadius, 0.24, 0.42, 0.32);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasPedestal, globeRadius, nightMode, scale: scaleVal
  });

  const PALETTES = {
    vintage_brass: { ocean: '#2B4A4F', land: '#C99E5C', metal: '#C2983B', wood: '#4E2C1A', glow: '#FF9E2C' },
    minimal_cyber: { ocean: '#0D1527', land: '#2A4A8F', metal: '#637CA3', wood: '#181C26', glow: '#00E5FF' },
    royal_curator: { ocean: '#1E3E62', land: '#E6C687', metal: '#E0AA3E', wood: '#3D1C06', glow: '#FFD700' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rGlobe = globeRadius * S;
  const standH = (hasPedestal ? rGlobe * 1.55 : 0.0) * S;
  const plinthW = (hasPedestal ? rGlobe * 0.95 : 0.0) * S;
  const L = strictLayout({ S, rGlobe, standH, plinthW });

  const matOcean = makeMat('mat_ocean', 'primary_surface', { color: pal.ocean, roughness: 0.24, metalness: 0.12 });
  const matLand = makeMat('mat_land', 'organic_skin', { color: pal.land, roughness: 0.62, metalness: 0.05 });
  const matMetal = makeMat('mat_meridian', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.92 });
  const matWood = makeMat('mat_pedestal', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.02 });
  const matGlow = makeMat('mat_core_glow', 'emissive_core', {
    color: glowHex, roughness: 0.1, metalness: 0.1,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.6,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ocean) matByName.mat_ocean.color.set(p.ocean);
    if (matByName.mat_land) matByName.mat_land.color.set(p.land);
    if (matByName.mat_meridian) matByName.mat_meridian.color.set(p.metal);
    if (matByName.mat_pedestal) matByName.mat_pedestal.color.set(p.wood);
    if (matByName.mat_core_glow) {
      matByName.mat_core_glow.color.set(gHex);
      setDayEmissive(matByName.mat_core_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_core_glow, gHex, 1.6);
    }
  });

  // Base stand & plinth assembly
  let hostGroup = animGroup;
  let pivotY = L.rGlobe + 0.08 * S;

  if (hasPedestal) {
    const plinthProfile = [
      [0.0, 0.0],
      [L.plinthW * 0.5, 0.0],
      [L.plinthW * 0.48, 0.04 * S],
      [L.plinthW * 0.44, 0.05 * S],
      [L.plinthW * 0.28, 0.07 * S],
      [L.plinthW * 0.14, 0.18 * S],
      [L.plinthW * 0.12, 0.28 * S],
      [L.plinthW * 0.15, 0.32 * S],
      [0.0, 0.32 * S]
    ];
    const plinthGeo = makeLatheProfile(plinthProfile, 24);
    const plinth = markNamedPart(makeMesh('globe_plinth', plinthGeo, matWood));
    plinth.position.set(0, 0, 0);
    animGroup.add(plinth);

    const brassCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.35, 0.02 * S, L.plinthW * 0.35, 0.008 * S, 1, 3.2));
    const brassCap = makeMesh('globe_brass_cap', brassCapGeo, matMetal);
    brassCap.position.set(0, 0.33 * S, 0);
    animGroup.add(brassCap);

    pivotY = L.rGlobe + 0.42 * S;
  }

  // Ring frame & Hinge Pivot (Slightly tilted 23.4 degrees)
  const rigPivot = markNamedPart(mountPivotAtLocal('meridian_pivot', animGroup, [0, pivotY, 0], {
    role: 'meridian_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    defaultOpenRatio: 0.0
  }));

  const meridianRingOffset = makeOffsetGroup(rigPivot, 'tilt_offset', { rot: [0.41, 0, 0] }); // 23.4 degrees tilt

  // External physical beveled Meridian Arm
  const innerR = L.rGlobe * 1.08;
  const outerR = L.rGlobe * 1.15;
  const thickness = 0.024 * S;
  
  const armPoints = [];
  const segments = 16;
  for (let i = 0; i <= segments; i++) {
    const rad = -Math.PI / 2 + (Math.PI * i) / segments;
    armPoints.push([Math.cos(rad) * innerR, Math.sin(rad) * innerR]);
  }
  for (let i = segments; i >= 0; i--) {
    const rad = -Math.PI / 2 + (Math.PI * i) / segments;
    armPoints.push([Math.cos(rad) * outerR, Math.sin(rad) * outerR]);
  }
  
  const meridianArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPoints, thickness, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 2
  }));
  const meridianArm = makeMesh('meridian_arm', meridianArmGeo, matMetal);
  meridianArm.position.set(0, 0, -thickness * 0.5);
  meridianRingOffset.add(meridianArm);

  // Globe Core Sphere (Ocean Base)
  const coreSphereGeo = makeSmoothBlob(L.rGlobe, { wSeg: 24, hSeg: 16 });
  const globeCore = markNamedPart(makeMesh('globe_core', coreSphereGeo, matOcean));
  meridianRingOffset.add(globeCore);

  // Stylized procedural 3D landmass layers built onto the globe core
  const continentSpecs = [
    { name: 'americas', size: L.rGlobe * 0.45, pos: [0.2, 0.1, 0.35], rot: [0.1, 0.2, -0.4], amp: 0.06 * S, freq: 2.2, seed: 15 },
    { name: 'eurasia', size: L.rGlobe * 0.52, pos: [-0.18, 0.22, -0.25], rot: [0.4, -0.3, 0.1], amp: 0.08 * S, freq: 2.5, seed: 42 },
    { name: 'africa', size: L.rGlobe * 0.38, pos: [-0.08, -0.05, -0.32], rot: [-0.2, 0.1, 0.5], amp: 0.05 * S, freq: 2.0, seed: 12 },
    { name: 'australia', size: L.rGlobe * 0.24, pos: [0.25, -0.18, -0.22], rot: [0.2, -0.5, 0.2], amp: 0.04 * S, freq: 1.8, seed: 8 }
  ];

  continentSpecs.forEach(cSpec => {
    const landGeo = makeSmoothBlob(cSpec.size, {
      wSeg: 16,
      hSeg: 12,
      amp: cSpec.amp,
      freq: cSpec.freq,
      scaleX: 1.25,
      scaleY: 1.0,
      scaleZ: 0.85,
      seed: cSpec.seed
    });
    const landMesh = makeMesh(`globe_land_${cSpec.name}`, landGeo, matLand);
    landMesh.position.fromArray(cSpec.pos);
    landMesh.rotation.fromArray(cSpec.rot);
    globeCore.add(landMesh);
  });

  // Equator dial band and glowing points
  const equatorGeo = new THREE.TorusGeometry(L.rGlobe * 1.018, 0.006 * S, 6, 32);
  const equatorRing = makeMesh('globe_equator_ring', equatorGeo, matMetal);
  equatorRing.rotation.x = Math.PI / 2;
  globeCore.add(equatorRing);

  // Emissive glowing pin markers representing major research and historical discovery points
  const markerGeo = new THREE.CylinderGeometry(0.012 * S, 0.0, 0.038 * S, 6, 1);
  const discoveryPoints = [
    { id: 'marker_london', pos: [-0.08 * S, L.rGlobe * 0.68, -0.2 * S], rot: [0.2, -0.3, -0.1] },
    { id: 'marker_tokyo', pos: [0.2 * S, L.rGlobe * 0.52, -0.18 * S], rot: [0.3, 0.4, 0.2] },
    { id: 'marker_nyc', pos: [0.18 * S, L.rGlobe * 0.58, 0.18 * S], rot: [0.1, -0.2, -0.2] }
  ];

  discoveryPoints.forEach(pt => {
    const pin = makeMesh(pt.id, markerGeo, matGlow, false);
    pin.position.fromArray(pt.pos);
    pin.rotation.fromArray(pt.rot);
    globeCore.add(pin);
  });

  // Adding the label anchor socket for Web3D interface
  addSocket('label_anchor', meridianRingOffset, [0, L.rGlobe * 1.28, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  // Adding dynamic colliders covering the bounding sphere of the globe and the base
  addAutoCollider(animGroup, {
    name: 'col_globe_body',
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