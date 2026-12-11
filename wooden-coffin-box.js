// Asset: wooden_coffin_box | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Hexagonal timber coffin with hollow velvet-lined cavity, iron straps, hinged lid, and crypt relic.

export const meta = {
  id: 'wooden_coffin_box',
  name: 'Wooden Coffin Box',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'coffin', 'crypt', 'wooden', 'prop', 'gothic', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of velvet-lined coffin cavity for relics, scrolls, or loot pickups',
    slot_1: 'Foot-end interior slot for secondary offerings or small props',
    top_stack: 'Top center of hinged lid for stacking candles, lanterns, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'gothic_ebony', 'crypt_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coffinLength: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.25,
      step: 0.05
    },
    ironBandCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
    },
    hasInteriorRelic: {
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
      label: 'Aged Oak Crypt Coffin',
      values: { colorway: 'aged_oak', accentColor: '', coffinLength: 1.85, ironBandCount: 2, hasInteriorRelic: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Simple Pine Box',
      values: { colorway: 'crypt_pine', accentColor: '', coffinLength: 1.45, ironBandCount: 0, hasInteriorRelic: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Ebony Reliquary',
      values: { colorway: 'gothic_ebony', accentColor: '', coffinLength: 2.25, ironBandCount: 3, hasInteriorRelic: true, openAmount: 0.55, nightMode: false }
    },
    night_or_state: {
      label: 'Cursed Midnight Coffin',
      values: { colorway: 'gothic_ebony', accentColor: '#00E5FF', coffinLength: 1.90, ironBandCount: 2, hasInteriorRelic: true, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Reinforced Empty Casket',
      values: { colorway: 'aged_oak', accentColor: '#FF9E2C', coffinLength: 1.70, ironBandCount: 3, hasInteriorRelic: false, openAmount: 0.25, nightMode: false }
    }
  },
  relatedAssets: [
    'iron_crypt_candelabra',
    'stone_graveyard_headstone',
    'dungeon_hanging_lantern',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeLatheProfile,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'gothic_ebony', 'crypt_pine'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coffinLength = clamp(options.coffinLength, 1.45, 2.25, 1.85);
  const ironBandCount = clampInt(options.ironBandCount, 0, 3, 2);
  const hasInteriorRelic = options.hasInteriorRelic !== undefined ? Boolean(options.hasInteriorRelic) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, coffinLength, ironBandCount, hasInteriorRelic, openAmount, nightMode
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
    aged_oak:     { wood: '#7D5130', woodDark: '#56361E', velvet: '#6E1E2B', iron: '#383F49', brass: '#CFA049', rune: '#FF9E2C', parchment: '#E8D6B3' },
    gothic_ebony: { wood: '#3A3338', woodDark: '#262126', velvet: '#472158', iron: '#2C313A', brass: '#D6B15C', rune: '#00E5FF', parchment: '#DDD2C0' },
    crypt_pine:   { wood: '#9C734B', woodDark: '#725132', velvet: '#344B3A', iron: '#4B525C', brass: '#B89452', rune: '#FF3B6B', parchment: '#EFE1C6' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = 1.0;
  const halfL = coffinLength * 0.5;
  const zHead = -halfL;
  const zShoulder = -halfL * 0.36;
  const zFoot = halfL;
  const hwHead = 0.21 * S;
  const hwShoulder = 0.36 * S;
  const hwFoot = 0.16 * S;
  const footH = 0.044 * S;
  const boxH = 0.38 * S;
  const wallT = 0.042 * S;
  const floorT = 0.046 * S;
  const lidH = 0.088 * S;
  const lidHingeY = footH + boxH;
  const lidHingeZ = zHead;
  const rRivet = 0.011 * S;
  const rHandle = 0.046 * S;
  const rKnuckle = 0.016 * S;
  const rScroll = 0.024 * S;

  const L = strictLayout({
    S, coffinLength, halfL, zHead, zShoulder, zFoot,
    hwHead, hwShoulder, hwFoot, footH, boxH, wallT, floorT, lidH,
    lidHingeY, lidHingeZ, rRivet, rHandle, rKnuckle, rScroll,
    ironBandCount, hasInteriorRelic, openAmount
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_coffin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: weatherVal
  });
  const matWoodDark = makeMat('mat_coffin_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: weatherVal
  });
  const matVelvet = makeMat('mat_coffin_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_coffin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: weatherVal
  });
  const matBrass = makeMat('mat_coffin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matParchment = makeMat('mat_coffin_parchment', 'secondary_trim', {
    color: pal.parchment, roughness: 0.82, metalness: 0.0
  });
  const matRune = makeMat('mat_coffin_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.16,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_coffin_wood) matByName.mat_coffin_wood.color.set(p.wood);
    if (matByName.mat_coffin_wood_dark) matByName.mat_coffin_wood_dark.color.set(p.woodDark);
    if (matByName.mat_coffin_velvet) matByName.mat_coffin_velvet.color.set(p.velvet);
    if (matByName.mat_coffin_iron) matByName.mat_coffin_iron.color.set(p.iron);
    if (matByName.mat_coffin_brass) matByName.mat_coffin_brass.color.set(p.brass);
    if (matByName.mat_coffin_parchment) matByName.mat_coffin_parchment.color.set(p.parchment);
    if (matByName.mat_coffin_rune) {
      matByName.mat_coffin_rune.color.set(gHex);
      setDayEmissive(matByName.mat_coffin_rune, gHex, 0.18);
      setNightEmissive(matByName.mat_coffin_rune, gHex, 1.35);
    }
  });

  const evalHalfW = (z) => {
    if (z <= L.zShoulder) {
      const t = (z - L.zHead) / (L.zShoulder - L.zHead);
      return L.hwHead + t * (L.hwShoulder - L.hwHead);
    }
    const t = (z - L.zShoulder) / (L.zFoot - L.zShoulder);
    return L.hwShoulder + t * (L.hwFoot - L.hwShoulder);
  };

  const tShoulder = (L.zShoulder - L.zHead) / L.coffinLength;

  // Hexagonal base floor slab & lower plinth molding
  const rectProf = [[-1, 0], [1, 0], [1, 1], [-1, 1]];
  const floorGeo = makeLoftSurface(
    [[0, L.footH, L.zHead], [0, L.footH, L.zShoulder], [0, L.footH, L.zFoot]],
    [
      { t: 0, profile: rectProf, scaleX: L.hwHead, scaleY: L.floorT },
      { t: tShoulder, profile: rectProf, scaleX: L.hwShoulder, scaleY: L.floorT },
      { t: 1, profile: rectProf, scaleX: L.hwFoot, scaleY: L.floorT }
    ],
    { tubularSeg: 12, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false }
  );
  const floorMesh = markNamedPart(makeMesh('coffin_floor', floorGeo, matWoodDark));
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [[0, L.footH - 0.012 * S, L.zHead - 0.014 * S], [0, L.footH - 0.012 * S, L.zShoulder], [0, L.footH - 0.012 * S, L.zFoot + 0.014 * S]],
    [
      { t: 0, profile: rectProf, scaleX: L.hwHead + 0.018 * S, scaleY: 0.044 * S },
      { t: tShoulder, profile: rectProf, scaleX: L.hwShoulder + 0.018 * S, scaleY: 0.044 * S },
      { t: 1, profile: rectProf, scaleX: L.hwFoot + 0.018 * S, scaleY: 0.044 * S }
    ],
    { tubularSeg: 12, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false }
  ));
  const plinthMesh = markNamedPart(makeMesh('coffin_plinth_trim', plinthGeo, matWoodDark));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 4 carved wooden corner feet grounded at y = 0
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.008 * S, 0.11 * S, 0.012 * S, 1, 2.8));
  const footCoords = [
    ['fl', L.hwFoot * 0.62, L.zFoot - 0.12 * S],
    ['fr', -L.hwFoot * 0.62, L.zFoot - 0.12 * S],
    ['bl', L.hwHead * 0.68, L.zHead + 0.12 * S],
    ['br', -L.hwHead * 0.68, L.zHead + 0.12 * S]
  ];
  for (const [tag, fx, fz] of footCoords) {
    const fMesh = makeMesh(`coffin_foot_${tag}`, footGeo, matIron);
    fMesh.position.set(fx, (L.footH + 0.008 * S) * 0.5, fz);
    animGroup.add(fMesh);
  }
  footGeo.dispose();

  // 6 sculpted perimeter timber walls forming a true hollow hexagonal cavity
  const hexVerts = [
    [-L.hwHead, L.zHead],
    [L.hwHead, L.zHead],
    [L.hwShoulder, L.zShoulder],
    [L.hwFoot, L.zFoot],
    [-L.hwFoot, L.zFoot],
    [-L.hwShoulder, L.zShoulder]
  ];
  const wallNames = ['head', 'shoulder_l', 'side_l', 'foot', 'side_r', 'shoulder_r'];
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const handleBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.056 * S, 0.018 * S, 0.007 * S, 1, 2.8));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.011 * S, 8, 16);

  for (let i = 0; i < 6; i++) {
    const pA = hexVerts[i];
    const pB = hexVerts[(i + 1) % 6];
    const dx = pB[0] - pA[0];
    const dz = pB[1] - pA[1];
    const edgeLen = Math.hypot(dx, dz);
    const nx = dz / edgeLen;
    const nz = -dx / edgeLen;
    const yaw = Math.atan2(nx, nz);

    const cx = (pA[0] + pB[0]) * 0.5 - nx * L.wallT * 0.5;
    const cz = (pA[1] + pB[1]) * 0.5 - nz * L.wallT * 0.5;

    const wallGeo = makeRoundedBox(edgeLen + L.wallT * 0.34, L.boxH, L.wallT, 0.009 * S, 2, smoothVal);
    const wallMesh = markNamedPart(makeMesh(`coffin_wall_${wallNames[i]}`, wallGeo, matWood));
    wallMesh.position.set(cx, L.footH + L.boxH * 0.5, cz);
    wallMesh.rotation.y = yaw;
    wallMesh.rotation.z = (rand() - 0.5) * 0.012;
    wallMesh.userData.aoOccluder = false;
    animGroup.add(wallMesh);
    wallGeo.dispose();

    // Horizontal recessed plank seam trim rib on exterior
    const seamGeo = makeRoundedBox(edgeLen - 0.02 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6);
    const seamMesh = makeMesh(`coffin_seam_${wallNames[i]}`, seamGeo, matWoodDark);
    seamMesh.position.set(cx + nx * (L.wallT * 0.5 + 0.002 * S), L.footH + L.boxH * 0.5, cz + nz * (L.wallT * 0.5 + 0.002 * S));
    seamMesh.rotation.y = yaw;
    animGroup.add(seamMesh);
    seamGeo.dispose();

    // Wrought-iron carry handles on the long left/right walls & shoulder walls
    if (i === 1 || i === 2 || i === 4 || i === 5) {
      const mountPos = (i === 2 || i === 4) ? 0.42 : 0.52;
      const hx = pA[0] + dx * mountPos + nx * 0.008 * S;
      const hz = pA[1] + dz * mountPos + nz * 0.008 * S;
      const hy = L.footH + L.boxH * 0.56;

      const plate = makeMesh(`coffin_handle_plate_${wallNames[i]}`, handleBackGeo, matIron);
      plate.position.set(hx, hy, hz);
      plate.rotation.y = yaw;
      animGroup.add(plate);

      const ring = makeMesh(`coffin_handle_ring_${wallNames[i]}`, handleRingGeo, matBrass);
      ring.position.set(hx + nx * 0.014 * S, hy - 0.024 * S, hz + nz * 0.014 * S);
      ring.rotation.y = yaw;
      ring.rotation.x = 0.24;
      animGroup.add(ring);
    }
  }
  handleBackGeo.dispose();
  handleRingGeo.dispose();

  // 6 Forged iron corner reinforcement brackets + chunky rivets
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.boxH + 0.012 * S, 0.054 * S, 0.010 * S, 1, 3.0));
  for (let i = 0; i < 6; i++) {
    const [vx, vz] = hexVerts[i];
    const dist = Math.hypot(vx, vz) || 1;
    const ox = (vx / dist) * 0.006 * S;
    const oz = (vz / dist) * 0.006 * S;

    const bracket = makeMesh(`coffin_corner_bracket_${i + 1}`, cornerBracketGeo, matIron);
    bracket.position.set(vx + ox, L.footH + L.boxH * 0.5, vz + oz);
    bracket.rotation.y = Math.atan2(vx, vz);
    animGroup.add(bracket);

    for (const [rTag, ry] of [['top', L.footH + L.boxH * 0.84], ['bot', L.footH + L.boxH * 0.18]]) {
      const riv = makeMesh(`coffin_corner_rivet_${i + 1}_${rTag}`, rivetGeo, matBrass);
      riv.position.set(vx + ox * 3.8, ry, vz + oz * 3.8);
      animGroup.add(riv);
    }
  }
  cornerBracketGeo.dispose();

  // Interior plush velvet cushion lining + tufted head pillow
  const velvetY = L.footH + L.floorT - 0.004 * S;
  const velvetH = 0.036 * S;
  const velvetGeo = makeLoftSurface(
    [[0, velvetY, L.zHead + L.wallT + 0.008 * S], [0, velvetY, L.zShoulder], [0, velvetY, L.zFoot - L.wallT - 0.008 * S]],
    [
      { t: 0, profile: rectProf, scaleX: L.hwHead - L.wallT - 0.006 * S, scaleY: velvetH },
      { t: tShoulder, profile: rectProf, scaleX: L.hwShoulder - L.wallT - 0.008 * S, scaleY: velvetH },
      { t: 1, profile: rectProf, scaleX: L.hwFoot - L.wallT - 0.006 * S, scaleY: velvetH }
    ],
    { tubularSeg: 12, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false }
  );
  const velvetMesh = markNamedPart(makeMesh('coffin_velvet_lining', velvetGeo, matVelvet));
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const pillowGeo = makeRoundedBox(L.hwHead * 1.38, 0.078 * S, 0.24 * S, 0.032 * S, 2, 2.2);
  const pillowMesh = markNamedPart(makeMesh('coffin_head_pillow', pillowGeo, matVelvet));
  pillowMesh.position.set(0, velvetY + velvetH + 0.026 * S, L.zHead + 0.21 * S);
  pillowMesh.rotation.x = 0.12;
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  const pillowBtn = makeMesh('coffin_pillow_button', rivetGeo, matBrass);
  pillowBtn.position.set(0, velvetY + velvetH + 0.064 * S, L.zHead + 0.21 * S);
  animGroup.add(pillowBtn);

  // Optional interior crypt relic (gilded chalice + parchment scroll + glowing soul crystal)
  if (L.hasInteriorRelic) {
    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.052 * S, 0.016 * S], [0.016 * S, 0.035 * S],
      [0.014 * S, 0.095 * S], [0.056 * S, 0.125 * S], [0.064 * S, 0.185 * S],
      [0.052 * S, 0.185 * S], [0.042 * S, 0.132 * S], [0, 0.122 * S]
    ], 14);
    const chalice = markNamedPart(makeMesh('coffin_relic_chalice', chaliceGeo, matBrass));
    chalice.position.set(-0.075 * S, velvetY + velvetH + 0.048 * S, L.zShoulder + 0.14 * S);
    chalice.rotation.set(Math.PI * 0.46, 0.28, -0.18);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const scrollGeo = makeLatheProfile([
      [0, -0.11 * S], [L.rScroll, -0.11 * S], [L.rScroll * 0.96, 0], [L.rScroll, 0.11 * S], [0, 0.11 * S]
    ], 12);
    const scroll = markNamedPart(makeMesh('coffin_relic_scroll', scrollGeo, matParchment));
    scroll.position.set(0.085 * S, velvetY + velvetH + L.rScroll * 0.85, L.zShoulder + 0.26 * S);
    scroll.rotation.set(Math.PI * 0.5, 0.36, 0.18);
    animGroup.add(scroll);
    scrollGeo.dispose();

    const sealGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.012 * S, 10);
    const seal = makeMesh('coffin_scroll_seal', sealGeo, matVelvet);
    seal.position.set(0.085 * S, velvetY + velvetH + L.rScroll * 1.68, L.zShoulder + 0.26 * S);
    animGroup.add(seal);
    sealGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
    const crystal = markNamedPart(makeMesh('coffin_soul_crystal', crystalGeo, matRune, false));
    crystal.position.set(0.0, velvetY + velvetH + 0.042 * S, L.zShoulder + 0.48 * S);
    crystal.scale.set(0.85, 0.72, 1.45);
    crystal.rotation.set(0.18, 0.42, 0.14);
    animGroup.add(crystal);
    crystalGeo.dispose();
  }

  // Front (+Z) ornate lock plate + focal glowing rune gem
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.056 * S], [0.068 * S, 0.056 * S], [0.052 * S, -0.064 * S], [0, -0.092 * S], [-0.052 * S, -0.064 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('coffin_lock_plate', lockPlateGeo, matIron));
  lockPlate.position.set(0, L.lidHingeY - 0.058 * S, L.zFoot + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const lockGem = markNamedPart(makeMesh('coffin_lock_gem', lockGemGeo, matRune, false));
  lockGem.position.set(0, L.lidHingeY - 0.056 * S, L.zFoot + 0.024 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // Rear (-Z) base hinge leaf plates for back_34 visual richness
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.11 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(L.rKnuckle, L.rKnuckle, 0.064 * S, 10);
  for (const [hTag, hx] of [['l', L.hwHead * 0.56], ['r', -L.hwHead * 0.56]]) {
    const leafBase = makeMesh(`coffin_hinge_base_${hTag}`, hingeLeafGeo, matIron);
    leafBase.position.set(hx, L.lidHingeY - 0.058 * S, L.zHead - 0.008 * S);
    animGroup.add(leafBase);

    const knuckle = makeMesh(`coffin_hinge_knuckle_${hTag}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.zHead - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeLeafGeo.dispose();
  knuckleGeo.dispose();

  // Hinged Lid Pivot (Zeroed Rest Pose at upper-rear rim Z = zHead)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: L.openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAmount * 1.38, 0, 0] });

  // Sculpted beveled hexagonal coffin lid
  const lidProf = [
    [-1.04, 0.0],
    [1.04, 0.0],
    [1.04, 0.36],
    [0.74, 1.0],
    [-0.74, 1.0],
    [-1.04, 0.36]
  ];
  const zLocShoulder = L.zShoulder - L.zHead;
  const zLocFoot = L.zFoot - L.zHead;
  const lidGeo = makeLoftSurface(
    [[0, 0, 0], [0, 0, zLocShoulder], [0, 0, zLocFoot]],
    [
      { t: 0, profile: lidProf, scaleX: L.hwHead, scaleY: L.lidH },
      { t: tShoulder, profile: lidProf, scaleX: L.hwShoulder, scaleY: L.lidH },
      { t: 1, profile: lidProf, scaleX: L.hwFoot, scaleY: L.lidH }
    ],
    { tubularSeg: 14, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false }
  );
  const lidMesh = markNamedPart(makeMesh('coffin_lid', lidGeo, matWood));
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Underside wooden joinery battens (visible when lid is opened)
  const battenGeo = makeRoundedBox(L.hwHead * 1.4, 0.022 * S, 0.056 * S, 0.006 * S, 1, 2.5);
  for (const [bTag, bz] of [['head', 0.24 * S], ['foot', zLocFoot - 0.28 * S]]) {
    const batten = makeMesh(`coffin_lid_batten_${bTag}`, battenGeo, matWoodDark);
    batten.position.set(0, -0.008 * S, bz);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  // Raised ornate Gothic emblem cross & center glowing rune crystal on top of lid
  const crossLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.022 * S, L.coffinLength * 0.56, 0.006 * S, 1, 2.8));
  const crossLong = markNamedPart(makeMesh('coffin_lid_emblem_long', crossLongGeo, matBrass));
  crossLong.position.set(0, L.lidH + 0.008 * S, zLocShoulder + 0.16 * S);
  lidOffset.add(crossLong);
  crossLongGeo.dispose();

  const crossArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hwShoulder * 1.12, 0.022 * S, 0.062 * S, 0.006 * S, 1, 2.8));
  const crossArm = markNamedPart(makeMesh('coffin_lid_emblem_arm', crossArmGeo, matBrass));
  crossArm.position.set(0, L.lidH + 0.008 * S, zLocShoulder);
  lidOffset.add(crossArm);
  crossArmGeo.dispose();

  const lidRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const lidRune = markNamedPart(makeMesh('coffin_lid_rune_gem', lidRuneGeo, matRune, false));
  lidRune.position.set(0, L.lidH + 0.024 * S, zLocShoulder);
  lidRune.scale.set(1.0, 0.55, 1.0);
  lidOffset.add(lidRune);
  lidRuneGeo.dispose();

  // Top-surface etched crypt epitaph plaque decal
  const matPlaqueDecal = makeCanvasDecal('mat_coffin_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#CFA049';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8C6B32';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#E8D6B3';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('R · I · P', w * 0.5, h * 0.5, w - 56);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('coffin_lid_plaque', lidMesh, matPlaqueDecal, [0.22 * S, 0.105 * S], {
    face: '+y',
    offsetUV: [0, -(zLocFoot * 0.34)],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Configurable forged iron lid reinforcement straps (0..3) + rivets
  const bandZList = L.ironBandCount === 1
    ? [zLocShoulder]
    : L.ironBandCount === 2
      ? [0.22 * S, zLocFoot - 0.30 * S]
      : L.ironBandCount === 3
        ? [0.20 * S, zLocShoulder + 0.16 * S, zLocFoot - 0.24 * S]
        : [];

  for (const [bIdx, bzLoc] of bandZList.entries()) {
    const zWorld = L.zHead + bzLoc;
    const hw = evalHalfW(zWorld);
    const strapW = hw * 2.12;
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapW, 0.018 * S, 0.054 * S, 0.006 * S, 1, 2.8));
    const strap = makeMesh(`coffin_lid_strap_${bIdx + 1}`, strapGeo, matIron);
    strap.position.set(0, L.lidH * 0.62, bzLoc);
    lidOffset.add(strap);
    strapGeo.dispose();

    const topBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(hw * 1.54, 0.016 * S, 0.056 * S, 0.005 * S, 1, 2.8));
    const topBridge = makeMesh(`coffin_lid_strap_top_${bIdx + 1}`, topBridgeGeo, matIron);
    topBridge.position.set(0, L.lidH + 0.004 * S, bzLoc);
    lidOffset.add(topBridge);
    topBridgeGeo.dispose();

    for (const sx of [-1, 1]) {
      const riv = makeMesh(`coffin_strap_rivet_${bIdx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      riv.position.set(sx * hw * 0.64, L.lidH + 0.014 * S, bzLoc);
      lidOffset.add(riv);
    }
  }
  rivetGeo.dispose();

  // Rear lid hinge leaf plates + Front locking hasp
  const lidHingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.12 * S, 0.005 * S, 1, 2.8));
  for (const [hTag, hx] of [['l', L.hwHead * 0.56], ['r', -L.hwHead * 0.56]]) {
    const leafLid = makeMesh(`coffin_hinge_lid_${hTag}`, lidHingeLeafGeo, matIron);
    leafLid.position.set(hx, L.lidH + 0.004 * S, 0.065 * S);
    lidOffset.add(leafLid);
  }
  lidHingeLeafGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.092 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('coffin_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.012 * S, zLocFoot + 0.014 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, velvetY + velvetH + 0.05 * S, L.zShoulder + 0.18 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, velvetY + velvetH + 0.05 * S, L.zFoot - 0.34 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.022 * S, zLocShoulder + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_coffin_body',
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