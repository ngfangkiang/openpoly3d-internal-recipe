// Asset: stainless_saucepan | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stainless_saucepan',
  name: 'Stainless Saucepan',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'cooking_vessel', 'customizable_colorway'],
  sceneTags: ['kitchen', 'cookware', 'saucepan', 'stainless', 'cooking', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside saucepan cavity for simmering ingredients, broth, or steam VFX',
    top_stack: 'Top center of lid arch for stacking lightweight kitchen props or utensils'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'copper_clad', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.38,
      step: 0.02
    },
    hasSimmerBroth: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Chef Brushed Steel',
      values: { colorway: 'brushed_steel', accentColor: '', panWidth: 0.28, hasSimmerBroth: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Milk Pan',
      values: { colorway: 'matte_obsidian', accentColor: '', panWidth: 0.22, hasSimmerBroth: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Copper-Clad Stockpan',
      values: { colorway: 'copper_clad', accentColor: '', panWidth: 0.38, hasSimmerBroth: true, openAmount: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Evening Simmer Glow',
      values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', panWidth: 0.30, hasSimmerBroth: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Copper Saucier',
      values: { colorway: 'copper_clad', accentColor: '#00E5FF', panWidth: 0.34, hasSimmerBroth: false, openAmount: 0.3, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'cast_iron_skillet',
    'wooden_soup_ladle',
    'spice_jar_rack',
    'portable_induction_burner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'copper_clad', 'matte_obsidian'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panWidth = clamp(options.panWidth, 0.22, 0.38, 0.28);
  const hasSimmerBroth = options.hasSimmerBroth !== undefined ? Boolean(options.hasSimmerBroth) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, panWidth, hasSimmerBroth, openAmount, nightMode, scale: scaleVal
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
    brushed_steel:  { steel: '#C2CCD6', clad: '#9AA6B4', hardware: '#D4DCE4', grip: '#363C44', broth: '#D9822B', accent: '#FF9E2C' },
    copper_clad:    { steel: '#C6CED6', clad: '#C87544', hardware: '#D4A24C', grip: '#4A3426', broth: '#C94E28', accent: '#FF9E2C' },
    matte_obsidian: { steel: '#3A414A', clad: '#8A94A0', hardware: '#B8C4D0', grip: '#24282E', broth: '#E09A36', accent: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rBody = panWidth * 0.5 * S;
  const rBase = rBody * 0.90;
  const rRim = rBody * 1.04;
  const wallT = Math.max(0.008 * S, rBody * 0.065);
  const rInner = rBody - wallT;
  const potH = (0.145 + (panWidth - 0.28) * 0.32) * S;
  const baseThick = 0.022 * S;
  const cladH = 0.024 * S;
  const rimY = potH;
  const handleLen = (0.215 + (panWidth - 0.28) * 0.25) * S;
  const handleAttachY = potH * 0.74;
  const lidDomeH = 0.046 * S;
  const brothY = potH * 0.66;

  const L = strictLayout({
    S, rBody, rBase, rRim, wallT, rInner, potH, baseThick, cladH,
    rimY, handleLen, handleAttachY, lidDomeH, brothY, hasSimmerBroth
  });

  const matSteel = makeMat('mat_pan_steel', 'primary_surface', {
    color: pal.steel,
    roughness: colorway === 'matte_obsidian' ? 0.52 : 0.26,
    metalness: colorway === 'matte_obsidian' ? 0.28 : 0.56,
    hdrMetalness: colorway === 'matte_obsidian' ? 0.45 : 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matClad = makeMat('mat_pan_clad', 'secondary_trim', {
    color: pal.clad,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matHardware = makeMat('mat_pan_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_pan_grip', 'wood_natural', {
    color: pal.grip,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_lid_glass', 'glass_clear', {
    color: '#C8E6F5',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matBroth = makeMat('mat_pan_broth', 'emissive_core', {
    color: pal.broth,
    roughness: 0.16,
    metalness: 0.04,
    emissive: pal.broth,
    emissiveIntensity: nightMode ? 0.75 : 0.08,
    dayEmissive: pal.broth,
    dayEmissiveIntensity: 0.08,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 0.75,
    nightUseAccent: true
  });
  const matVeg = makeMat('mat_garnish_veg', 'organic_skin', {
    color: '#E07A38',
    roughness: 0.58,
    metalness: 0.02
  });
  const matHerb = makeMat('mat_garnish_herb', 'cloth_accent', {
    color: '#3B8C5A',
    roughness: 0.74,
    metalness: 0.02
  });
  const matHeatDot = makeMat('mat_thermal_indicator', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.16,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_pan_steel) {
      matByName.mat_pan_steel.color.set(p.steel);
      setBasePbr(matByName.mat_pan_steel, applied.colorway === 'matte_obsidian'
        ? { roughness: 0.52, metalness: 0.28, hdrMetalness: 0.45 }
        : { roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    }
    if (matByName.mat_pan_clad) matByName.mat_pan_clad.color.set(p.clad);
    if (matByName.mat_pan_hardware) matByName.mat_pan_hardware.color.set(p.hardware);
    if (matByName.mat_pan_grip) matByName.mat_pan_grip.color.set(p.grip);
    if (matByName.mat_pan_broth) {
      matByName.mat_pan_broth.color.set(p.broth);
      setDayEmissive(matByName.mat_pan_broth, p.broth, 0.08);
      setNightEmissive(matByName.mat_pan_broth, aHex, 0.75);
    }
    if (matByName.mat_thermal_indicator) {
      matByName.mat_thermal_indicator.color.set(aHex);
      setDayEmissive(matByName.mat_thermal_indicator, aHex, 0.18);
      setNightEmissive(matByName.mat_thermal_indicator, aHex, 1.35);
    }
  });

  // 1. Hollow Watertight Tri-Ply Pot Body
  const potProfile = [
    [0, 0.002 * S],
    [L.rBase * 0.92, 0.002 * S],
    [L.rBase, 0.008 * S],
    [L.rBody * 0.985, L.cladH],
    [L.rBody, L.potH * 0.48],
    [L.rBody * 1.015, L.potH * 0.90],
    [L.rRim, L.potH * 0.97],
    [L.rRim * 1.01, L.rimY],
    [L.rInner + L.wallT * 0.35, L.rimY],
    [L.rInner, L.potH * 0.94],
    [L.rInner * 0.985, L.baseThick + 0.014 * S],
    [L.rInner * 0.90, L.baseThick],
    [0, L.baseThick]
  ];
  const potGeo = makeLatheProfile(potProfile, 32, null, 38);
  const potMesh = markNamedPart(makeMesh('pan_body', potGeo, matSteel));
  animGroup.add(potMesh);
  potGeo.dispose();

  // 2. Stepped Encapsulated Induction Base
  const cladProfile = [
    [0, 0],
    [L.rBase * 0.86, 0],
    [L.rBase * 0.96, 0.004 * S],
    [L.rBody * 0.996 + 0.0035 * S, 0.011 * S],
    [L.rBody * 0.996 + 0.0035 * S, L.cladH - 0.003 * S],
    [L.rBody * 0.975, L.cladH + 0.002 * S],
    [0, L.cladH * 0.45]
  ];
  const cladGeo = makeLatheProfile(cladProfile, 32, null, 32);
  const cladMesh = markNamedPart(makeMesh('pan_clad_base', cladGeo, matClad));
  animGroup.add(cladMesh);
  cladGeo.dispose();

  // 3. Rolled Rim Accent Collar & Front Pouring Spout
  const rimCollarGeo = new THREE.TorusGeometry(L.rRim * 0.992, 0.0048 * S, 10, 32);
  rimCollarGeo.rotateX(Math.PI / 2);
  const rimCollar = markNamedPart(makeMesh('pan_rim_collar', rimCollarGeo, matHardware));
  rimCollar.position.set(0, L.rimY - 0.003 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.056 * S, 0.026 * S, 0.007 * S, 0.42, 0.18, { segX: 8, segY: 4, oval: 0.45 }));
  const spoutMesh = markNamedPart(makeMesh('pan_pouring_spout', spoutGeo, matHardware));
  spoutMesh.position.set(0, L.rimY - 0.009 * S, L.rRim + 0.002 * S);
  spoutMesh.rotation.set(0.38, 0, 0);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // 4. Front Brand Medallion & Canvas Decal
  const badgeRadius = Math.min(0.028 * S, L.potH * 0.22);
  const badgePlateGeo = makeLatheProfile([
    [0, 0],
    [badgeRadius, 0],
    [badgeRadius, 0.0055 * S],
    [badgeRadius * 0.92, 0.0075 * S],
    [0, 0.0075 * S]
  ], 20, null, 30);
  badgePlateGeo.rotateX(Math.PI / 2);
  const badgePlate = markNamedPart(makeMesh('pan_brand_plate', badgePlateGeo, matHardware));
  badgePlate.position.set(0, L.potH * 0.50, L.rBody - 0.002 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_pan_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('18/10', w * 0.5, h * 0.42, w * 0.68);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('TRI-PLY', w * 0.5, h * 0.65, w * 0.64);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('pan_brand_decal', badgePlate, matBrandDecal, [badgeRadius * 1.72, badgeRadius * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 5. Long Ergonomic Handle Assembly (-X Side)
  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.068 * S, 0.007 * S, 2, 2.4, 0.92));
  const handleBolster = markNamedPart(makeMesh('handle_bolster', bolsterGeo, matHardware));
  handleBolster.position.set(-(L.rBody - 0.004 * S), L.handleAttachY, 0);
  animGroup.add(handleBolster);
  bolsterGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
  for (const [idx, rz] of [[1, -0.018 * S], [2, 0.018 * S]]) {
    const outerRivet = makeMesh(`handle_rivet_${idx}`, rivetGeo, matHardware);
    outerRivet.position.set(-(L.rBody + 0.007 * S), L.handleAttachY, rz);
    animGroup.add(outerRivet);

    const innerRivet = makeMesh(`handle_inner_rivet_${idx}`, rivetGeo, matHardware);
    innerRivet.position.set(-(L.rInner - 0.002 * S), L.handleAttachY, rz);
    animGroup.add(innerRivet);
  }

  const thermalDotGeo = new THREE.CylinderGeometry(0.0062 * S, 0.0062 * S, 0.005 * S, 12);
  thermalDotGeo.rotateZ(Math.PI / 2);
  const thermalDot = markNamedPart(makeMesh('handle_thermal_indicator', thermalDotGeo, matHeatDot, false));
  thermalDot.position.set(-(L.rBody + 0.009 * S), L.handleAttachY + 0.013 * S, 0);
  animGroup.add(thermalDot);
  thermalDotGeo.dispose();

  const hStartX = -(L.rBody + 0.002 * S);
  const hEndX = -(L.rBody + L.handleLen);
  const hMidX = hStartX - L.handleLen * 0.42;
  const hLiftEnd = L.handleLen * 0.24;

  const neckGeo = makeTaperedTube(
    [
      [hStartX + 0.010 * S, L.handleAttachY, 0],
      [hStartX - L.handleLen * 0.16, L.handleAttachY + hLiftEnd * 0.34, 0],
      [hMidX, L.handleAttachY + hLiftEnd * 0.62, 0],
      [hEndX + 0.012 * S, L.handleAttachY + hLiftEnd, 0]
    ],
    [0.014 * S, 0.012 * S, 0.013 * S, 0.014 * S],
    16, 12,
    { profile: 'strap', aspect: 0.48, normalHint: [0, 1, 0], capEnds: true }
  );
  const handleNeck = markNamedPart(makeMesh('handle_neck', neckGeo, matHardware));
  animGroup.add(handleNeck);
  neckGeo.dispose();

  const gripGeo = makeTaperedTube(
    [
      [hMidX + 0.012 * S, L.handleAttachY + hLiftEnd * 0.56, 0],
      [hMidX - L.handleLen * 0.22, L.handleAttachY + hLiftEnd * 0.78, 0],
      [hEndX + 0.018 * S, L.handleAttachY + hLiftEnd * 0.96, 0]
    ],
    [0.0155 * S, 0.0175 * S, 0.0165 * S],
    14, 14,
    { profile: 'round', aspect: 0.78, normalHint: [0, 1, 0], capEnds: true }
  );
  const handleGrip = markNamedPart(makeMesh('handle_grip_sleeve', gripGeo, matGrip));
  animGroup.add(handleGrip);
  gripGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.5));
  const handleCap = markNamedPart(makeMesh('handle_end_cap', capGeo, matHardware));
  handleCap.position.set(hEndX + 0.010 * S, L.handleAttachY + hLiftEnd, 0);
  handleCap.rotation.z = -0.22;
  animGroup.add(handleCap);
  capGeo.dispose();

  const hangLoopGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 16);
  hangLoopGeo.rotateX(Math.PI / 2);
  const hangLoop = markNamedPart(makeMesh('handle_hang_loop', hangLoopGeo, matHardware));
  hangLoop.position.set(hEndX - 0.008 * S, L.handleAttachY + hLiftEnd + 0.004 * S, 0);
  hangLoop.rotation.z = -0.22;
  animGroup.add(hangLoop);
  hangLoopGeo.dispose();

  // 6. Helper Loop Handle (+X Side)
  const helperBolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.072 * S, 0.006 * S, 2, 2.4));
  const helperBolster = markNamedPart(makeMesh('helper_bolster', helperBolsterGeo, matHardware));
  helperBolster.position.set(L.rBody - 0.003 * S, L.handleAttachY, 0);
  animGroup.add(helperBolster);
  helperBolsterGeo.dispose();

  for (const [idx, rz] of [[1, -0.022 * S], [2, 0.022 * S]]) {
    const hRivet = makeMesh(`helper_rivet_${idx}`, rivetGeo, matHardware);
    hRivet.position.set(L.rBody + 0.006 * S, L.handleAttachY, rz);
    animGroup.add(hRivet);
  }
  rivetGeo.dispose();

  const helperLoopGeo = makeTaperedTube(
    [
      [L.rBody - 0.004 * S, L.handleAttachY, -0.026 * S],
      [L.rBody + 0.036 * S, L.handleAttachY + 0.014 * S, -0.022 * S],
      [L.rBody + 0.044 * S, L.handleAttachY + 0.018 * S, 0],
      [L.rBody + 0.036 * S, L.handleAttachY + 0.014 * S, 0.022 * S],
      [L.rBody - 0.004 * S, L.handleAttachY, 0.026 * S]
    ],
    0.0065 * S,
    18, 10,
    { profile: 'round', capEnds: true }
  );
  const helperLoop = markNamedPart(makeMesh('helper_loop', helperLoopGeo, matHardware));
  animGroup.add(helperLoop);
  helperLoopGeo.dispose();

  // 7. Interior Simmering Broth & Floating Garnishes (Structure Knob)
  if (L.hasSimmerBroth) {
    const brothProfile = [
      [0, L.brothY - 0.008 * S],
      [L.rInner * 0.985, L.brothY - 0.008 * S],
      [L.rInner * 0.992, L.brothY + 0.002 * S],
      [L.rInner * 0.85, L.brothY],
      [0, L.brothY + 0.001 * S]
    ];
    const brothGeo = makeLatheProfile(brothProfile, 28, null, 35);
    const brothMesh = markNamedPart(makeMesh('pan_broth_surface', brothGeo, matBroth, false));
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const carrotGeo = makeLatheProfile([
      [0, -0.004 * S],
      [0.018 * S, -0.004 * S],
      [0.020 * S, 0],
      [0.017 * S, 0.004 * S],
      [0, 0.004 * S]
    ], 14, null, 32);
    const carrotCoords = [
      [-L.rInner * 0.34, L.rInner * 0.24],
      [L.rInner * 0.32, -L.rInner * 0.18],
      [-L.rInner * 0.06, -L.rInner * 0.38]
    ];
    for (const [ci, [cx, cz]] of carrotCoords.entries()) {
      const cMesh = makeMesh(`broth_carrot_${ci + 1}`, carrotGeo, matVeg, false);
      cMesh.position.set(cx, L.brothY + 0.0025 * S, cz);
      cMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
      animGroup.add(cMesh);
    }
    carrotGeo.dispose();

    const herbGeo = makeCurvedPatch(0.028 * S, 0.016 * S, 0.003 * S, 0.35, 0.25, { segX: 6, segY: 4, oval: 0.75 });
    const herbCoords = [
      [L.rInner * 0.14, L.rInner * 0.28],
      [-L.rInner * 0.28, -L.rInner * 0.12]
    ];
    for (const [hi, [hx, hz]] of herbCoords.entries()) {
      const hMesh = makeMesh(`broth_herb_${hi + 1}`, herbGeo, matHerb, false);
      hMesh.position.set(hx, L.brothY + 0.004 * S, hz);
      hMesh.rotation.set(-Math.PI / 2 + (rand() - 0.5) * 0.16, rand() * Math.PI * 2, 0);
      animGroup.add(hMesh);
    }
    herbGeo.dispose();
  }

  // 8. Articulated Lid Assembly (Zeroed Rest Pose at Upper-Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.rRim], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidCenterZ = L.rRim;
  const rLidOuter = L.rRim * 1.015;
  const rLidGlass = L.rBody * 0.94;

  const lidRimProfile = [
    [L.rInner - 0.004 * S, -0.008 * S],
    [L.rInner + 0.003 * S, -0.008 * S],
    [L.rInner + 0.003 * S, 0.001 * S],
    [rLidOuter, 0.001 * S],
    [rLidOuter, 0.011 * S],
    [rLidGlass, 0.014 * S],
    [rLidGlass - 0.006 * S, 0.007 * S],
    [L.rInner - 0.004 * S, 0.003 * S],
    [L.rInner - 0.004 * S, -0.008 * S]
  ];
  const lidRimGeo = makeLatheProfile(lidRimProfile, 32, null, 34);
  const lidRimMesh = markNamedPart(makeMesh('lid_steel_rim', lidRimGeo, matHardware));
  lidRimMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRimMesh);
  lidRimGeo.dispose();

  const glassDomeProfile = [
    [0, L.lidDomeH - 0.004 * S],
    [rLidGlass * 0.45, L.lidDomeH * 0.84],
    [rLidGlass * 0.82, L.lidDomeH * 0.46],
    [rLidGlass + 0.002 * S, 0.009 * S],
    [rLidGlass + 0.002 * S, 0.014 * S],
    [rLidGlass * 0.82, L.lidDomeH * 0.52],
    [rLidGlass * 0.45, L.lidDomeH * 0.92],
    [0, L.lidDomeH]
  ];
  const glassDomeGeo = makeLatheProfile(glassDomeProfile, 32, null, 45);
  const glassDomeMesh = markNamedPart(makeMesh('lid_glass_dome', glassDomeGeo, matGlass, false));
  glassDomeMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(glassDomeMesh);
  glassDomeGeo.dispose();

  const ventGeo = new THREE.TorusGeometry(0.0065 * S, 0.0022 * S, 8, 14);
  ventGeo.rotateX(Math.PI / 2);
  const steamVent = markNamedPart(makeMesh('lid_steam_vent', ventGeo, matHardware));
  steamVent.position.set(rLidGlass * 0.42, L.lidDomeH * 0.72, lidCenterZ + rLidGlass * 0.34);
  steamVent.rotation.set(0.24, 0, -0.26);
  lidOffset.add(steamVent);
  ventGeo.dispose();

  const knobBaseGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.024 * S, -0.004 * S],
    [0.026 * S, 0.005 * S],
    [0.020 * S, 0.009 * S],
    [0, 0.009 * S]
  ], 20, null, 32);
  const knobBase = markNamedPart(makeMesh('lid_knob_base', knobBaseGeo, matHardware));
  knobBase.position.set(0, L.lidDomeH - 0.002 * S, lidCenterZ);
  lidOffset.add(knobBase);
  knobBaseGeo.dispose();

  const archSpan = Math.min(0.068 * S, rLidGlass * 0.52);
  const archH = 0.036 * S;
  const lidArchGeo = makeTaperedTube(
    [
      [-archSpan, L.lidDomeH - 0.004 * S, lidCenterZ],
      [-archSpan * 0.72, L.lidDomeH + archH * 0.85, lidCenterZ],
      [0, L.lidDomeH + archH, lidCenterZ],
      [archSpan * 0.72, L.lidDomeH + archH * 0.85, lidCenterZ],
      [archSpan, L.lidDomeH - 0.004 * S, lidCenterZ]
    ],
    [0.0068 * S, 0.0075 * S, 0.0085 * S, 0.0075 * S, 0.0068 * S],
    20, 12,
    { profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0], capEnds: true }
  );
  const lidArch = markNamedPart(makeMesh('lid_arch_handle', lidArchGeo, matHardware));
  lidOffset.add(lidArch);
  lidArchGeo.dispose();

  const lidPostGeo = new THREE.CylinderGeometry(0.008 * S, 0.010 * S, 0.012 * S, 12);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const post = makeMesh(`lid_arch_post_${sideTag}`, lidPostGeo, matHardware);
    post.position.set(sx * archSpan, L.lidDomeH - 0.005 * S, lidCenterZ);
    lidOffset.add(post);
  }
  lidPostGeo.dispose();

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.potH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + archH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_saucepan_body',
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