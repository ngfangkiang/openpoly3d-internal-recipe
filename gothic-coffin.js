// Asset: gothic_coffin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'gothic_coffin',
  name: 'Gothic Coffin',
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
  sceneTags: ['dungeon', 'gothic', 'coffin', 'crypt', 'vampire', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside velvet-lined coffin cavity for relics, scrolls, or spectral VFX',
    top_stack: 'Top center of the stepped gothic lid for candelabra or ritual props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_ebony',
      options: ['obsidian_ebony', 'bloodwood_crypt', 'weathered_stone']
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
    hasInteriorRelics: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Crypt Coffin',
      values: { colorway: 'obsidian_ebony', accentColor: '', coffinLength: 1.88, hasInteriorRelics: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stone Ossuary Casket',
      values: { colorway: 'weathered_stone', accentColor: '', coffinLength: 1.50, hasInteriorRelics: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Bloodwood Sarcophagus',
      values: { colorway: 'bloodwood_crypt', accentColor: '', coffinLength: 2.20, hasInteriorRelics: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Awakened Vampire Coffin',
      values: { colorway: 'obsidian_ebony', accentColor: '#FF3B6B', coffinLength: 1.95, hasInteriorRelics: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Sealed Reliquary',
      values: { colorway: 'bloodwood_crypt', accentColor: '#00E5FF', coffinLength: 1.70, hasInteriorRelics: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_iron_candelabra',
    'crypt_stone_pedestal',
    'wall_mounted_torch',
    'dungeon_iron_key'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_ebony', 'bloodwood_crypt', 'weathered_stone'], 'obsidian_ebony');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coffinLength = clamp(options.coffinLength, 1.50, 2.20, 1.88);
  const hasInteriorRelics = options.hasInteriorRelics !== undefined ? Boolean(options.hasInteriorRelics) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coffinLength, hasInteriorRelics, openAmount, nightMode, scale: scaleVal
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
    obsidian_ebony: {
      wood: '#3E3342',
      plinth: '#4C525E',
      velvet: '#7E1E32',
      iron: '#343A44',
      brass: '#D4A24C',
      sigil: '#FF3B6B'
    },
    bloodwood_crypt: {
      wood: '#632B2E',
      plinth: '#4A434A',
      velvet: '#4B1F4E',
      iron: '#3A363E',
      brass: '#E0B254',
      sigil: '#FF9E2C'
    },
    weathered_stone: {
      wood: '#727986',
      plinth: '#545B66',
      velvet: '#3F2A3E',
      iron: '#38404B',
      brass: '#B8C4D0',
      sigil: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_ebony;
  const sigilHex = resolveHex(accentColor, pal.sigil);

  const S = scaleVal;
  const totalLen = coffinLength * S;
  const halfLen = totalLen * 0.5;
  const shoulderW = 0.80 * S;
  const headW = 0.48 * S;
  const footW = 0.38 * S;
  const shoulderZ = -halfLen * 0.36;
  const plinthH = 0.075 * S;
  const floorH = 0.045 * S;
  const velvetH = 0.024 * S;
  const bodyH = 0.40 * S;
  const wallThick = 0.058 * S;
  const lidRimH = 0.072 * S;
  const lidCapH = 0.046 * S;
  const lidCrownH = 0.054 * S;
  const lidTotalH = lidRimH + lidCapH + lidCrownH;
  const lidHingeY = plinthH + bodyH;
  const interiorFloorY = plinthH + floorH + velvetH;
  const L = strictLayout({
    S, totalLen, halfLen, shoulderW, headW, footW, shoulderZ,
    plinthH, floorH, velvetH, bodyH, wallThick,
    lidRimH, lidCapH, lidCrownH, lidTotalH, lidHingeY, interiorFloorY,
    hasInteriorRelics
  });

  const isStonePrimary = colorway === 'weathered_stone';
  const matBody = makeMat('mat_coffin_body', isStonePrimary ? 'stone_mineral' : 'wood_natural', {
    color: pal.wood,
    roughness: isStonePrimary ? 0.86 : 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: isStonePrimary ? 'stone' : 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_coffin_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_coffin_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_coffin_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_coffin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matParchment = makeMat('mat_coffin_parchment', 'secondary_trim', {
    color: '#E8D8B8',
    roughness: 0.68,
    metalness: 0.02
  });
  const matSigil = makeMat('mat_coffin_sigil', 'emissive_core', {
    color: sigilHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: sigilHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: sigilHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: sigilHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_ebony;
    const gHex = rHex(applied.accentColor, p.sigil);
    if (matByName.mat_coffin_body) matByName.mat_coffin_body.color.set(p.wood);
    if (matByName.mat_coffin_plinth) matByName.mat_coffin_plinth.color.set(p.plinth);
    if (matByName.mat_coffin_velvet) matByName.mat_coffin_velvet.color.set(p.velvet);
    if (matByName.mat_coffin_iron) matByName.mat_coffin_iron.color.set(p.iron);
    if (matByName.mat_coffin_brass) matByName.mat_coffin_brass.color.set(p.brass);
    if (matByName.mat_coffin_sigil) {
      matByName.mat_coffin_sigil.color.set(gHex);
      setDayEmissive(matByName.mat_coffin_sigil, gHex, 0.18);
      setNightEmissive(matByName.mat_coffin_sigil, gHex, 1.45);
    }
  });

  const makeHex2D = (expandX = 0, expandZ = 0) => [
    [-(L.headW * 0.5 + expandX), L.halfLen + expandZ],
    [-(L.shoulderW * 0.5 + expandX), -L.shoulderZ],
    [-(L.footW * 0.5 + expandX), -(L.halfLen + expandZ)],
    [L.footW * 0.5 + expandX, -(L.halfLen + expandZ)],
    [L.shoulderW * 0.5 + expandX, -L.shoulderZ],
    [L.headW * 0.5 + expandX, L.halfLen + expandZ]
  ];

  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHex2D(0.055 * S, 0.055 * S), L.plinthH, 0.012 * S, {
    axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('coffin_plinth', plinthGeo, matPlinth));
  plinthMesh.rotation.x = -Math.PI / 2;
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const floorGeo = makeBeveledExtrude(makeHex2D(-0.012 * S, -0.012 * S), L.floorH, 0.004 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1
  });
  const floorMesh = makeMesh('coffin_floor', floorGeo, matBody);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.set(0, L.plinthH + L.floorH * 0.5, 0);
  floorMesh.userData.aoOccluder = false;
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const bodyOuterPts = makeHex2D(0, 0);
  const bodyInnerPts = makeHex2D(-L.wallThick, -L.wallThick).reverse();
  const bodyGeo = makeBeveledExtrude(bodyOuterPts, L.bodyH, 0.014 * S, {
    axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2, holes: [bodyInnerPts]
  });
  const bodyMesh = markNamedPart(makeMesh('coffin_body', bodyGeo, matBody));
  bodyMesh.rotation.x = -Math.PI / 2;
  bodyMesh.position.set(0, L.plinthH + L.bodyH * 0.5, 0);
  bodyMesh.userData.aoOccluder = false;
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const velvetGeo = makeBeveledExtrude(makeHex2D(-(L.wallThick + 0.008 * S), -(L.wallThick + 0.008 * S)), L.velvetH, 0.006 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  });
  const velvetMesh = markNamedPart(makeMesh('coffin_velvet_lining', velvetGeo, matVelvet));
  velvetMesh.rotation.x = -Math.PI / 2;
  velvetMesh.position.set(0, L.plinthH + L.floorH + L.velvetH * 0.5, 0);
  velvetMesh.userData.aoOccluder = false;
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const pillowGeo = makeRoundedBox(L.headW * 0.66, 0.075 * S, 0.24 * S, 0.032 * S, 2, 2.2);
  const pillowMesh = markNamedPart(makeMesh('coffin_velvet_pillow', pillowGeo, matVelvet));
  pillowMesh.position.set(0, L.interiorFloorY + 0.032 * S, -L.halfLen * 0.64);
  pillowMesh.rotation.x = 0.14;
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  const cornerCoords = [
    ['head_l', -L.headW * 0.5, -L.halfLen],
    ['head_r', L.headW * 0.5, -L.halfLen],
    ['shld_l', -L.shoulderW * 0.5, L.shoulderZ],
    ['shld_r', L.shoulderW * 0.5, L.shoulderZ],
    ['foot_l', -L.footW * 0.5, L.halfLen],
    ['foot_r', L.footW * 0.5, L.halfLen]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bodyH + 0.014 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [tag, cx, cz] of cornerCoords) {
    const outDirX = cx >= 0 ? 1 : -1;
    const outDirZ = cz >= 0 ? 1 : -1;
    const brk = makeMesh(`coffin_bracket_${tag}`, bracketGeo, matIron);
    brk.position.set(cx + outDirX * 0.004 * S, L.plinthH + L.bodyH * 0.5, cz + outDirZ * 0.004 * S);
    animGroup.add(brk);

    for (const [rIdx, ry] of [[1, L.plinthH + L.bodyH * 0.22], [2, L.plinthH + L.bodyH * 0.78]]) {
      const rv = makeMesh(`coffin_rivet_${tag}_${rIdx}`, rivetGeo, matBrass);
      rv.position.set(cx + outDirX * 0.030 * S, ry, cz + outDirZ * 0.012 * S);
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.072 * S, 0.095 * S, 0.007 * S, 1, 2.6));
  const ringGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14);
  const sideSegments = [
    ['upper', L.headW * 0.5, -L.halfLen, L.shoulderW * 0.5, L.shoulderZ, 0.5],
    ['mid', L.shoulderW * 0.5, L.shoulderZ, L.footW * 0.5, L.halfLen, 0.28],
    ['lower', L.shoulderW * 0.5, L.shoulderZ, L.footW * 0.5, L.halfLen, 0.72]
  ];
  for (const sideSign of [-1, 1]) {
    const sTag = sideSign < 0 ? 'l' : 'r';
    for (const [segTag, x0, z0, x1, z1, t] of sideSegments) {
      const mx = sideSign * (x0 + (x1 - x0) * t);
      const mz = z0 + (z1 - z0) * t;
      const dx = sideSign * (x1 - x0);
      const dz = z1 - z0;
      const wallYaw = Math.atan2(dx, dz);
      const nx = sideSign * dz;
      const nz = -sideSign * (x1 - x0);
      const nLen = Math.hypot(nx, nz) || 1;
      const ux = nx / nLen;
      const uz = nz / nLen;

      const esc = makeMesh(`coffin_handle_esc_${sTag}_${segTag}`, escGeo, matIron);
      esc.position.set(mx + ux * 0.006 * S, L.plinthH + L.bodyH * 0.54, mz + uz * 0.006 * S);
      esc.rotation.y = wallYaw;
      animGroup.add(esc);

      const ring = makeMesh(`coffin_handle_ring_${sTag}_${segTag}`, ringGeo, matBrass);
      ring.position.set(mx + ux * 0.022 * S, L.plinthH + L.bodyH * 0.48, mz + uz * 0.022 * S);
      ring.rotation.y = wallYaw + Math.PI * 0.5;
      animGroup.add(ring);
    }
  }
  escGeo.dispose();
  ringGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.095 * S, 10);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (const [hIdx, hx] of [[1, -L.headW * 0.28], [2, L.headW * 0.28]]) {
    const knuckle = makeMesh(`coffin_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, -L.halfLen - 0.016 * S);
    animGroup.add(knuckle);

    const strap = makeMesh(`coffin_hinge_strap_${hIdx}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.075 * S, -L.halfLen - 0.010 * S);
    animGroup.add(strap);
  }
  hingeKnuckleGeo.dispose();
  hingeStrapGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0.058 * S], [0.072 * S, 0.058 * S], [0.056 * S, -0.064 * S], [0, -0.098 * S], [-0.056 * S, -0.064 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('coffin_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.halfLen + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockGem = markNamedPart(makeMesh('coffin_lock_gem', lockGemGeo, matSigil, false));
  lockGem.position.set(0, L.lidHingeY - 0.052 * S, L.halfLen + 0.026 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.088 * S, 0.016 * S, 0.006 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('coffin_front_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.plinthH + 0.115 * S, L.halfLen + 0.007 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_coffin_epitaph_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241D28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C476';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEMENTO', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('coffin_front_epitaph', plaqueMesh, matCrestDecal, [0.175 * S, 0.072 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasInteriorRelics) {
    const chaliceGeo = makeLatheProfile([
      [0, 0],
      [0.058 * S, 0],
      [0.052 * S, 0.018 * S],
      [0.018 * S, 0.032 * S],
      [0.022 * S, 0.075 * S],
      [0.016 * S, 0.105 * S],
      [0.068 * S, 0.155 * S],
      [0.072 * S, 0.205 * S],
      [0.058 * S, 0.205 * S],
      [0.048 * S, 0.155 * S],
      [0, 0.135 * S]
    ], 14);
    const chalice = markNamedPart(makeMesh('relic_gothic_chalice', chaliceGeo, matBrass));
    chalice.position.set(-0.12 * S, L.interiorFloorY + 0.048 * S, -0.02 * S);
    chalice.rotation.set(0.0, 0.4, Math.PI * 0.44);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.010 * S, 1, 2.8));
    const cradle = makeMesh('relic_crystal_cradle', cradleGeo, matIron);
    cradle.position.set(0.11 * S, L.interiorFloorY + 0.014 * S, 0.14 * S);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 0)));
    const crystal = markNamedPart(makeMesh('relic_soul_crystal', crystalGeo, matSigil, false));
    crystal.scale.set(0.85, 1.45, 0.85);
    crystal.position.set(0.11 * S, L.interiorFloorY + 0.088 * S, 0.14 * S);
    crystal.rotation.y = 0.45;
    animGroup.add(crystal);
    crystalGeo.dispose();

    const scrollGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.24 * S, 10);
    const scrollMesh = markNamedPart(makeMesh('relic_crypt_scroll', scrollGeo, matParchment));
    scrollMesh.rotation.set(0.0, 0.32, Math.PI * 0.5);
    scrollMesh.position.set(-0.04 * S, L.interiorFloorY + 0.024 * S, 0.42 * S);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const sealGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.45, seed: 11 });
    const sealMesh = makeMesh('relic_scroll_seal', sealGeo, matVelvet);
    sealMesh.position.set(-0.04 * S, L.interiorFloorY + 0.046 * S, 0.42 * S);
    animGroup.add(sealMesh);
    sealGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, -L.halfLen], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidRimOuter = makeHex2D(0.022 * S, 0.022 * S);
  const lidRimInner = makeHex2D(-0.048 * S, -0.048 * S).reverse();
  const lidRimGeo = makeBeveledExtrude(lidRimOuter, L.lidRimH, 0.012 * S, {
    axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2, holes: [lidRimInner]
  });
  const lidRimMesh = markNamedPart(makeMesh('coffin_lid_rim', lidRimGeo, matBody));
  lidRimMesh.rotation.x = -Math.PI / 2;
  lidRimMesh.position.set(0, L.lidRimH * 0.5, L.halfLen);
  lidRimMesh.userData.aoOccluder = false;
  lidOffset.add(lidRimMesh);
  lidRimGeo.dispose();

  const lidCapGeo = makeBeveledExtrude(makeHex2D(0.014 * S, 0.014 * S), L.lidCapH, 0.010 * S, {
    axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2
  });
  const lidCapMesh = markNamedPart(makeMesh('coffin_lid_cap', lidCapGeo, matBody));
  lidCapMesh.rotation.x = -Math.PI / 2;
  lidCapMesh.position.set(0, L.lidRimH + L.lidCapH * 0.5, L.halfLen);
  lidOffset.add(lidCapMesh);
  lidCapGeo.dispose();

  const lidCrownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHex2D(-0.078 * S, -0.088 * S), L.lidCrownH, 0.014 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const lidCrownMesh = markNamedPart(makeMesh('coffin_lid_crown', lidCrownGeo, matPlinth));
  lidCrownMesh.rotation.x = -Math.PI / 2;
  lidCrownMesh.position.set(0, L.lidRimH + L.lidCapH + L.lidCrownH * 0.5, L.halfLen);
  lidOffset.add(lidCrownMesh);
  lidCrownGeo.dispose();

  const crossZCenter = L.halfLen + L.shoulderZ * 0.35;
  const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, L.totalLen * 0.62, 0.008 * S, 1, 2.6));
  const crossV = markNamedPart(makeMesh('coffin_lid_cross_v', crossVGeo, matBrass));
  crossV.position.set(0, L.lidTotalH + 0.010 * S, L.halfLen + 0.04 * S);
  lidOffset.add(crossV);
  crossVGeo.dispose();

  const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderW * 0.56, 0.028 * S, 0.072 * S, 0.008 * S, 1, 2.6));
  const crossH = markNamedPart(makeMesh('coffin_lid_cross_h', crossHGeo, matBrass));
  crossH.position.set(0, L.lidTotalH + 0.013 * S, crossZCenter);
  lidOffset.add(crossH);
  crossHGeo.dispose();

  const medallionGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.082 * S, 0.092 * S, 0.024 * S, 8));
  const medallion = markNamedPart(makeMesh('coffin_lid_medallion', medallionGeo, matIron));
  medallion.position.set(0, L.lidTotalH + 0.022 * S, crossZCenter);
  lidOffset.add(medallion);
  medallionGeo.dispose();

  const lidGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const lidGem = markNamedPart(makeMesh('coffin_lid_sigil_gem', lidGemGeo, matSigil, false));
  lidGem.scale.set(1.0, 0.55, 1.0);
  lidGem.position.set(0, L.lidTotalH + 0.042 * S, crossZCenter);
  lidOffset.add(lidGem);
  lidGemGeo.dispose();

  const lidCornerOffsets = [
    ['hl', -(L.headW * 0.5 - 0.045 * S), 0.08 * S],
    ['hr', L.headW * 0.5 - 0.045 * S, 0.08 * S],
    ['fl', -(L.footW * 0.5 - 0.040 * S), L.totalLen - 0.08 * S],
    ['fr', L.footW * 0.5 - 0.040 * S, L.totalLen - 0.08 * S]
  ];
  for (const [fTag, fx, fz] of lidCornerOffsets) {
    const finial = makeMesh(`coffin_lid_rivet_${fTag}`, rivetGeo, matBrass);
    finial.scale.set(1.35, 1.1, 1.35);
    finial.position.set(fx, L.lidRimH + L.lidCapH + 0.008 * S, fz);
    lidOffset.add(finial);
  }
  rivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const haspMesh = markNamedPart(makeMesh('coffin_lid_hasp', haspGeo, matBrass));
  haspMesh.position.set(0, 0.010 * S, L.totalLen + 0.022 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.interiorFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTotalH + 0.024 * S, L.halfLen + 0.25 * S], [0, 0, 0], {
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