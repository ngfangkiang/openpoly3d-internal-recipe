// Asset: gothic_wood_coffin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted hollow gothic oak coffin with stepped hinged lid, iron hardware, velvet lining & interior relic

export const meta = {
  id: 'gothic_wood_coffin',
  name: 'Gothic Wood Coffin',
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
  sceneTags: ['dungeon', 'gothic', 'coffin', 'crypt', 'vampire', 'prop', 'wood', 'halloween'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow coffin cavity for spectral relics, loot pickups, or status VFX',
    top_stack: 'Top center of closed coffin lid for stacking candelabras, skulls, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ebony_crypt',
      options: ['ebony_crypt', 'aged_walnut', 'crimson_vampire']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coffinLength: {
      type: 'number',
      group: 'proportion',
      default: 1.88,
      min: 1.50,
      max: 2.20,
      step: 0.05
    },
    hasLidCross: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ebony Crypt Coffin',
      values: { colorway: 'ebony_crypt', accentColor: '', coffinLength: 1.88, hasLidCross: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Walnut Casket',
      values: { colorway: 'aged_walnut', accentColor: '', coffinLength: 1.50, hasLidCross: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Vampire Sarcophagus',
      values: { colorway: 'crimson_vampire', accentColor: '', coffinLength: 2.20, hasLidCross: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Spectral Crypt Awakening',
      values: { colorway: 'ebony_crypt', accentColor: '#00E5FF', coffinLength: 1.95, hasLidCross: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Plain Reliquary Casket',
      values: { colorway: 'crimson_vampire', accentColor: '#FF9E2C', coffinLength: 1.75, hasLidCross: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_iron_candelabra',
    'crypt_stone_pedestal',
    'wall_mounted_crypt_torch',
    'ornate_vampire_chalice'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ebony_crypt', 'aged_walnut', 'crimson_vampire'], 'ebony_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coffinLength = clamp(options.coffinLength, 1.50, 2.20, 1.88);
  const hasLidCross = options.hasLidCross !== undefined ? Boolean(options.hasLidCross) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, coffinLength, hasLidCross, openAmount, nightMode, scale: scaleVal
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
    ebony_crypt:     { wood: '#4A3933', woodDark: '#332622', iron: '#353C46', brass: '#C79B4B', velvet: '#7E1F2E', gem: '#00E5FF' },
    aged_walnut:     { wood: '#6E4A2E', woodDark: '#4D321E', iron: '#3D444E', brass: '#D4A24C', velvet: '#5A2438', gem: '#FF9E2C' },
    crimson_vampire: { wood: '#3A2328', woodDark: '#261519', iron: '#2B303A', brass: '#E0B24F', velvet: '#A11D2D', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.ebony_crypt;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const halfL = coffinLength * 0.5 * S;
  const halfD = 0.37 * S;
  const footH = 0.055 * S;
  const floorT = 0.052 * S;
  const baseH = 0.40 * S;
  const wallH = baseH - floorT;
  const wallT = 0.058 * S;
  const lidRimH = 0.064 * S;
  const lidCapH = 0.074 * S;
  const lidTotalH = lidRimH + lidCapH;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -halfD;
  const xHead = -halfL;
  const xShL = -halfL * 0.42;
  const xShR = halfL * 0.24;
  const xFoot = halfL;
  const xMidPlateau = (xShL + xShR) * 0.5;
  const zHead = halfD * 0.58;
  const zSh = halfD;
  const zFoot = halfD * 0.46;

  const L = strictLayout({
    S, halfL, halfD, footH, floorT, baseH, wallH, wallT,
    lidRimH, lidCapH, lidTotalH, lidHingeY, lidHingeZ,
    xHead, xShL, xShR, xFoot, xMidPlateau, zHead, zSh, zFoot
  });

  const weatheringPreset = roleProfile.weatheringPreset || 'subtle';
  const matWood = makeMat('mat_coffin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: weatheringPreset
  });
  const matWoodDark = makeMat('mat_coffin_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: weatheringPreset
  });
  const matIron = makeMat('mat_coffin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, weathering: weatheringPreset
  });
  const matBrass = makeMat('mat_coffin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_coffin_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_coffin_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ebony_crypt;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_coffin_wood) matByName.mat_coffin_wood.color.set(p.wood);
    if (matByName.mat_coffin_wood_dark) matByName.mat_coffin_wood_dark.color.set(p.woodDark);
    if (matByName.mat_coffin_iron) matByName.mat_coffin_iron.color.set(p.iron);
    if (matByName.mat_coffin_brass) matByName.mat_coffin_brass.color.set(p.brass);
    if (matByName.mat_coffin_velvet) matByName.mat_coffin_velvet.color.set(p.velvet);
    if (matByName.mat_coffin_gem) {
      matByName.mat_coffin_gem.color.set(gHex);
      setDayEmissive(matByName.mat_coffin_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_coffin_gem, gHex, 1.4);
    }
  });

  const makeHexContour = (padX, padZ) => [
    [L.xHead - padX, -(L.zHead + padZ * 0.85)],
    [L.xShL - padX * 0.35, -(L.zSh + padZ)],
    [L.xShR + padX * 0.35, -(L.zSh + padZ)],
    [L.xFoot + padX, -(L.zFoot + padZ * 0.85)],
    [L.xFoot + padX, L.zFoot + padZ * 0.85],
    [L.xShR + padX * 0.35, L.zSh + padZ],
    [L.xShL - padX * 0.35, L.zSh + padZ],
    [L.xHead - padX, L.zHead + padZ * 0.85]
  ];

  const outerPts = makeHexContour(0, 0);
  const plinthPts = makeHexContour(0.020 * S, 0.020 * S);
  const innerPts = makeHexContour(-L.wallT, -L.wallT);
  const linerPts = makeHexContour(-(L.wallT + 0.008 * S), -(L.wallT + 0.008 * S));
  const lidRimPts = makeHexContour(0.018 * S, 0.018 * S);
  const lidCrownPts = makeHexContour(-0.048 * S, -0.046 * S);
  const lidInsetPts = makeHexContour(-0.115 * S, -0.105 * S);

  const plinthGeo = makeBeveledExtrude(plinthPts, L.floorT, 0.010 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
  });
  const plinthMesh = markNamedPart(makeMesh('coffin_base_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.floorT * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = makeBeveledExtrude(outerPts, L.wallH, 0.010 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2, holes: [innerPts]
  });
  const bodyMesh = markNamedPart(makeMesh('coffin_body_walls', bodyGeo, matWood));
  bodyMesh.position.set(0, L.footH + L.floorT + L.wallH * 0.5, 0);
  bodyMesh.userData.aoOccluder = false;
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const linerGeo = makeBeveledExtrude(linerPts, 0.042 * S, 0.008 * S, {
    axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1
  });
  const linerMesh = markNamedPart(makeMesh('coffin_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.footH + L.floorT + 0.022 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const pillowGeo = makeRoundedBox(0.30 * S, 0.092 * S, (L.zHead - L.wallT) * 1.42, 0.036 * S, 2, 2.25);
  const pillowMesh = markNamedPart(makeMesh('coffin_head_pillow', pillowGeo, matVelvet));
  pillowMesh.position.set(L.xHead + L.wallT + 0.20 * S, L.footH + L.floorT + 0.072 * S, 0);
  pillowMesh.rotation.z = -0.14;
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  const bookGeo = makeRoundedBox(0.24 * S, 0.052 * S, 0.18 * S, 0.010 * S, 2, 2.6);
  const bookMesh = markNamedPart(makeMesh('coffin_interior_grimoire', bookGeo, matWoodDark));
  bookMesh.position.set(0.06 * L.halfL, L.footH + L.floorT + 0.068 * S, -0.04 * S);
  bookMesh.rotation.y = 0.18;
  animGroup.add(bookMesh);
  bookGeo.dispose();

  const chaliceGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.050 * S, 0.014 * S], [0.022 * S, 0.032 * S],
    [0.016 * S, 0.078 * S], [0.028 * S, 0.095 * S], [0.054 * S, 0.145 * S],
    [0.058 * S, 0.185 * S], [0.044 * S, 0.185 * S], [0.036 * S, 0.125 * S], [0, 0.115 * S]
  ], 14);
  const chaliceMesh = markNamedPart(makeMesh('coffin_interior_chalice', chaliceGeo, matBrass));
  chaliceMesh.position.set(0.36 * L.halfL, L.footH + L.floorT + 0.044 * S, 0.03 * S);
  animGroup.add(chaliceMesh);
  chaliceGeo.dispose();

  const relicGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const relicMesh = markNamedPart(makeMesh('coffin_interior_relic_gem', relicGeo, matGem, false));
  relicMesh.position.set(0.06 * L.halfL, L.footH + L.floorT + 0.124 * S, -0.04 * S);
  relicMesh.rotation.set(0.25, 0.55, 0.18);
  animGroup.add(relicMesh);
  relicGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.11 * S, 0.016 * S, 1, 3.0, 0.82));
  const footCoords = [
    ['head_b', L.xHead + 0.08 * S, -(L.zHead - 0.04 * S)],
    ['head_f', L.xHead + 0.08 * S, L.zHead - 0.04 * S],
    ['sh_b', L.xShL + 0.02 * S, -(L.zSh - 0.05 * S)],
    ['sh_f', L.xShL + 0.02 * S, L.zSh - 0.05 * S],
    ['foot_b', L.xFoot - 0.08 * S, -(L.zFoot - 0.04 * S)],
    ['foot_f', L.xFoot - 0.08 * S, L.zFoot - 0.04 * S]
  ];
  for (const [fTag, fx, fz] of footCoords) {
    const foot = makeMesh(`coffin_foot_${fTag}`, footGeo, matIron);
    foot.position.set(fx, L.footH * 0.5 + 0.004 * S, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.wallH + 0.012 * S, 0.046 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const cornerCoords = [
    ['head_b', L.xHead + 0.010 * S, -(L.zHead - 0.010 * S)],
    ['head_f', L.xHead + 0.010 * S, L.zHead - 0.010 * S],
    ['shl_b', L.xShL, -(L.zSh - 0.012 * S)],
    ['shl_f', L.xShL, L.zSh - 0.012 * S],
    ['shr_b', L.xShR, -(L.zSh - 0.012 * S)],
    ['shr_f', L.xShR, L.zSh - 0.012 * S],
    ['foot_b', L.xFoot - 0.010 * S, -(L.zFoot - 0.010 * S)],
    ['foot_f', L.xFoot - 0.010 * S, L.zFoot - 0.010 * S]
  ];
  for (const [cTag, cx, cz] of cornerCoords) {
    const br = makeMesh(`coffin_corner_${cTag}`, cornerBracketGeo, matIron);
    br.position.set(cx, L.footH + L.floorT + L.wallH * 0.5, cz);
    animGroup.add(br);

    const rv = makeMesh(`coffin_rivet_${cTag}`, rivetGeo, matBrass);
    rv.position.set(cx, L.footH + L.floorT + L.wallH * 0.84, cz + (cz > 0 ? 0.022 * S : -0.022 * S));
    animGroup.add(rv);
  }
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.068 * S, 0.022 * S, 0.008 * S, 1, 3.0));
  const handleRingGeo = new THREE.TorusGeometry(0.048 * S, 0.010 * S, 8, 16);
  for (const sz of [-1, 1]) {
    for (const [hIdx, hx] of [[1, L.xMidPlateau - 0.24 * L.halfL], [2, L.xMidPlateau + 0.24 * L.halfL]]) {
      const sideTag = sz > 0 ? 'f' : 'b';
      const plate = makeMesh(`coffin_handle_plate_${sideTag}_${hIdx}`, handlePlateGeo, matIron);
      plate.position.set(hx, L.footH + L.floorT + L.wallH * 0.54, sz * (L.zSh + 0.006 * S));
      animGroup.add(plate);

      const ring = makeMesh(`coffin_handle_ring_${sideTag}_${hIdx}`, handleRingGeo, matBrass);
      ring.position.set(hx, L.footH + L.floorT + L.wallH * 0.44, sz * (L.zSh + 0.024 * S));
      ring.rotation.x = sz * 0.24;
      animGroup.add(ring);
    }
  }
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.056 * S], [0.068 * S, 0.056 * S], [0.054 * S, -0.068 * S], [0, -0.105 * S], [-0.054 * S, -0.068 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('coffin_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(L.xMidPlateau, L.lidHingeY - 0.052 * S, L.zSh + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const lockGem = markNamedPart(makeMesh('coffin_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(L.xMidPlateau, L.lidHingeY - 0.048 * S, L.zSh + 0.026 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_coffin_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#24181A';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#C79B4B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 20);
    ctx2d.lineTo(w * 0.5, h - 20);
    ctx2d.moveTo(w * 0.28, h * 0.42);
    ctx2d.lineTo(w * 0.72, h * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEMENTO', w * 0.5, h - 32, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('coffin_front_crest', bodyMesh, matCrestDecal, [0.28 * S, 0.12 * S], {
    face: '+z',
    offsetUV: [L.xMidPlateau, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hingeLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.13 * S, 0.022 * S, 0.006 * S, 1, 3.0));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.084 * S, 10);
  const hingeXs = [L.xMidPlateau - 0.21 * L.halfL, L.xMidPlateau + 0.21 * L.halfL];
  for (const [hi, hx] of hingeXs.entries()) {
    const strapLo = makeMesh(`coffin_hinge_base_${hi + 1}`, hingeLowerGeo, matIron);
    strapLo.position.set(hx, L.lidHingeY - 0.068 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(strapLo);

    const barrel = makeMesh(`coffin_hinge_knuckle_${hi + 1}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(barrel);
  }
  hingeLowerGeo.dispose();
  hingeBarrelGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidRimGeo = makeBeveledExtrude(lidRimPts, L.lidRimH, 0.010 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [innerPts]
  });
  const lidRimMesh = markNamedPart(makeMesh('coffin_lid_rim', lidRimGeo, matWoodDark));
  lidRimMesh.position.set(0, L.lidRimH * 0.5, L.halfD);
  lidOffset.add(lidRimMesh);
  lidRimGeo.dispose();

  const lidCrownGeo = makeBeveledExtrude(lidCrownPts, L.lidCapH, 0.016 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
  });
  const lidCrownMesh = markNamedPart(makeMesh('coffin_lid_crown', lidCrownGeo, matWood));
  lidCrownMesh.position.set(0, L.lidRimH + L.lidCapH * 0.5, L.halfD);
  lidOffset.add(lidCrownMesh);
  lidCrownGeo.dispose();

  const lidInsetGeo = makeBeveledExtrude(lidInsetPts, 0.020 * S, 0.006 * S, {
    axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1
  });
  const lidInsetMesh = markNamedPart(makeMesh('coffin_lid_inset', lidInsetGeo, matWoodDark));
  lidInsetMesh.position.set(0, L.lidTotalH + 0.008 * S, L.halfD);
  lidOffset.add(lidInsetMesh);
  lidInsetGeo.dispose();

  const hingeUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.022 * S, 0.14 * S, 0.006 * S, 1, 3.0));
  for (const [hi, hx] of hingeXs.entries()) {
    const strapHi = makeMesh(`coffin_hinge_lid_${hi + 1}`, hingeUpperGeo, matIron);
    strapHi.position.set(hx, L.lidRimH + 0.006 * S, 0.065 * S);
    lidOffset.add(strapHi);
  }
  hingeUpperGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.098 * S, 0.024 * S, 0.008 * S, 1, 3.0));
  const haspMesh = markNamedPart(makeMesh('coffin_lid_hasp', haspGeo, matBrass));
  haspMesh.position.set(L.xMidPlateau, -0.012 * S, L.halfD * 2 + 0.018 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  if (hasLidCross) {
    const crossCenterX = -0.22 * L.halfL;
    const crossY = L.lidTotalH + 0.032 * S;
    const crossLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfL * 1.12, 0.026 * S, 0.066 * S, 0.008 * S, 1, 3.0));
    const crossLong = markNamedPart(makeMesh('coffin_lid_cross_stem', crossLongGeo, matBrass));
    crossLong.position.set(-0.04 * L.halfL, crossY, L.halfD);
    lidOffset.add(crossLong);
    crossLongGeo.dispose();

    const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.028 * S, L.halfD * 1.10, 0.008 * S, 1, 3.0));
    const crossBar = markNamedPart(makeMesh('coffin_lid_cross_bar', crossBarGeo, matBrass));
    crossBar.position.set(crossCenterX, crossY + 0.002 * S, L.halfD);
    lidOffset.add(crossBar);
    crossBarGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const finialCoords = [
      ['head', -0.04 * L.halfL - L.halfL * 0.56, L.halfD],
      ['foot', -0.04 * L.halfL + L.halfL * 0.56, L.halfD],
      ['left', crossCenterX, L.halfD - L.halfD * 0.55],
      ['right', crossCenterX, L.halfD + L.halfD * 0.55]
    ];
    for (const [fName, fx, fz] of finialCoords) {
      const fin = makeMesh(`coffin_cross_finial_${fName}`, finialGeo, matIron);
      fin.scale.set(1.0, 0.55, 1.0);
      fin.position.set(fx, crossY + 0.006 * S, fz);
      lidOffset.add(fin);
    }
    finialGeo.dispose();

    const lidGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const lidGem = markNamedPart(makeMesh('coffin_lid_core_gem', lidGemGeo, matGem, false));
    lidGem.scale.set(1.0, 0.65, 1.0);
    lidGem.position.set(crossCenterX, crossY + 0.024 * S, L.halfD);
    lidOffset.add(lidGem);
    lidGemGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0.16 * L.halfL, L.footH + L.floorT + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0.22 * L.halfL, L.lidTotalH + 0.020 * S, L.halfD], [0, 0, 0], {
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