// Asset: gothic_coffin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (articulated gothic lid + velvet cavity)
// Features: hollow octagonal casket, wrought-iron sconces & candles, interior relics, night glow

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
  sceneTags: ['dungeon', 'gothic', 'coffin', 'crypt', 'vampire', 'prop', 'casket'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside velvet-lined coffin cavity for relics, weapons, or status VFX',
    top_stack: 'Top center of the gothic coffin lid for candelabras, scrolls, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vampire_ebony',
      options: ['vampire_ebony', 'weathered_crypt', 'gilded_cathedral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coffinLength: {
      type: 'number',
      group: 'proportion',
      default: 1.92,
      min: 1.50,
      max: 2.30,
      step: 0.08
    },
    hasRelicInterior: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCandles: {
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
      label: 'Vampire Ebony Coffin',
      values: {
        colorway: 'vampire_ebony',
        accentColor: '',
        coffinLength: 1.92,
        hasRelicInterior: true,
        hasCandles: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Crypt Urn Casket',
      values: {
        colorway: 'weathered_crypt',
        accentColor: '',
        coffinLength: 1.50,
        hasRelicInterior: false,
        hasCandles: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Cathedral Sarcophagus',
      values: {
        colorway: 'gilded_cathedral',
        accentColor: '',
        coffinLength: 2.30,
        hasRelicInterior: true,
        hasCandles: true,
        openAmount: 0.5,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Midnight Ritual Coffin',
      values: {
        colorway: 'weathered_crypt',
        accentColor: '#00E5FF',
        coffinLength: 2.00,
        hasRelicInterior: true,
        hasCandles: true,
        openAmount: 0.6,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Unsealed Relic Casket',
      values: {
        colorway: 'gilded_cathedral',
        accentColor: '#FF9E2C',
        coffinLength: 1.84,
        hasRelicInterior: true,
        hasCandles: false,
        openAmount: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'gothic_iron_candelabra',
    'crypt_stone_altar',
    'ornate_gargoyle_pedestal',
    'wrought_iron_crypt_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vampire_ebony', 'weathered_crypt', 'gilded_cathedral'], 'vampire_ebony');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coffinLength = clamp(options.coffinLength, 1.50, 2.30, 1.92);
  const hasRelicInterior = options.hasRelicInterior !== undefined ? Boolean(options.hasRelicInterior) : true;
  const hasCandles = options.hasCandles !== undefined ? Boolean(options.hasCandles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, coffinLength, hasRelicInterior, hasCandles, openAmount, nightMode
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
    vampire_ebony: {
      wood: '#3A2B30',
      woodDark: '#261C20',
      trim: '#C89B4B',
      iron: '#2F353E',
      velvet: '#8B1E2F',
      stone: '#585F6B',
      wax: '#EFE6D5',
      gem: '#FF2A55',
      flame: '#FF9E2C'
    },
    weathered_crypt: {
      wood: '#5A4F47',
      woodDark: '#3E3631',
      trim: '#9BA7B6',
      iron: '#2A3038',
      velvet: '#4D265A',
      stone: '#525B60',
      wax: '#E5DFD2',
      gem: '#00E5FF',
      flame: '#6EE7FF'
    },
    gilded_cathedral: {
      wood: '#6B3428',
      woodDark: '#4B221A',
      trim: '#E5B64C',
      iron: '#453830',
      velvet: '#6F1828',
      stone: '#888176',
      wax: '#FFF5E1',
      gem: '#FF9E2C',
      flame: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vampire_ebony;
  const gemHex = resolveHex(accentColor, pal.gem);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = coffinLength / 1.92;
  const halfL = coffinLength * 0.5;
  const shoulderZ = halfL * 0.34;
  const shoulderHalfW = 0.38 * S;
  const endHalfW = 0.23 * S;
  const wallThick = 0.056 * S;
  const footH = 0.048 * S;
  const plinthH = 0.056 * S;
  const floorH = 0.042 * S;
  const bodyH = 0.36 * S;
  const rimH = 0.030 * S;
  const lidLipH = 0.058 * S;
  const lidCrownH = 0.078 * S;
  const lidHingeY = footH + plinthH + floorH + bodyH + rimH * 0.5;
  const lidHingeZ = -halfL;
  const cavityFloorY = footH + plinthH + floorH;

  const L = strictLayout({
    S,
    coffinLength,
    halfL,
    shoulderZ,
    shoulderHalfW,
    endHalfW,
    wallThick,
    footH,
    plinthH,
    floorH,
    bodyH,
    rimH,
    lidLipH,
    lidCrownH,
    lidHingeY,
    lidHingeZ,
    cavityFloorY,
    hasRelicInterior,
    hasCandles,
    openAmount
  });

  const makeOctagonPts = (hL, sZ, sW, eW) => [
    [-eW, hL],
    [eW, hL],
    [sW, sZ],
    [sW, -sZ],
    [eW, -hL],
    [-eW, -hL],
    [-sW, -sZ],
    [-sW, sZ]
  ];

  const matWood = makeMat('mat_coffin_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_coffin_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02
  });
  const matTrim = makeMat('mat_coffin_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_coffin_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matVelvet = makeMat('mat_coffin_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matStone = makeMat('mat_coffin_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.90,
    metalness: 0.02
  });
  const matWax = makeMat('mat_coffin_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.48,
    metalness: 0.02
  });
  const matGem = makeMat('mat_coffin_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_coffin_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vampire_ebony;
    const gHex = rHex(applied.accentColor, p.gem);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_coffin_wood) matByName.mat_coffin_wood.color.set(p.wood);
    if (matByName.mat_coffin_wood_dark) matByName.mat_coffin_wood_dark.color.set(p.woodDark);
    if (matByName.mat_coffin_trim) matByName.mat_coffin_trim.color.set(p.trim);
    if (matByName.mat_coffin_iron) matByName.mat_coffin_iron.color.set(p.iron);
    if (matByName.mat_coffin_velvet) matByName.mat_coffin_velvet.color.set(p.velvet);
    if (matByName.mat_coffin_stone) matByName.mat_coffin_stone.color.set(p.stone);
    if (matByName.mat_coffin_wax) matByName.mat_coffin_wax.color.set(p.wax);
    if (matByName.mat_coffin_gem) {
      matByName.mat_coffin_gem.color.set(gHex);
      setDayEmissive(matByName.mat_coffin_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_coffin_gem, gHex, 1.45);
    }
    if (matByName.mat_coffin_flame) {
      matByName.mat_coffin_flame.color.set(fHex);
      setDayEmissive(matByName.mat_coffin_flame, fHex, 0.45);
      setNightEmissive(matByName.mat_coffin_flame, fHex, 1.65);
    }
  });

  // 1. Stepped Gothic Stone Plinth & 4 Iron Claw Feet
  const plinthPts = makeOctagonPts(L.halfL + 0.036 * S, L.shoulderZ + 0.014 * S, L.shoulderHalfW + 0.036 * S, L.endHalfW + 0.032 * S);
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('coffin_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.13 * S, 0.016 * S, 2, 2.4, 0.84));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`coffin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.endHalfW * 0.86), (L.footH + 0.012 * S) * 0.5, sz * (L.halfL - 0.12 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Solid Lower Floor Slab & Hollow Octagonal Coffin Walls
  const bodyOuterPts = makeOctagonPts(L.halfL, L.shoulderZ, L.shoulderHalfW, L.endHalfW);
  const bodyInnerPts = makeOctagonPts(
    L.halfL - L.wallThick,
    L.shoulderZ - L.wallThick * 0.35,
    L.shoulderHalfW - L.wallThick,
    L.endHalfW - L.wallThick * 0.92
  );

  const floorGeo = makeBeveledExtrude(bodyOuterPts, L.floorH, 0.008 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 1
  });
  const floorMesh = makeMesh('coffin_floor', floorGeo, matWoodDark);
  floorMesh.position.set(0, L.footH + L.plinthH + L.floorH * 0.5, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const wallsGeo = makeBeveledExtrude(bodyOuterPts, L.bodyH, 0.010 * S, {
    axis: 'y',
    holes: [bodyInnerPts],
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  });
  const wallsMesh = markNamedPart(makeMesh('coffin_body_walls', wallsGeo, matWood));
  wallsMesh.position.set(0, L.cavityFloorY + L.bodyH * 0.5, 0);
  wallsMesh.userData._isConcave = true;
  wallsMesh.userData.aoOccluder = false;
  animGroup.add(wallsMesh);
  wallsGeo.dispose();

  // Upper Rim Collar (stepped outward +0.012*S to avoid coplanar overlap)
  const rimOuterPts = makeOctagonPts(L.halfL + 0.014 * S, L.shoulderZ + 0.006 * S, L.shoulderHalfW + 0.014 * S, L.endHalfW + 0.012 * S);
  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, L.rimH, 0.008 * S, {
    axis: 'y',
    holes: [bodyInnerPts],
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  }));
  const rimMesh = markNamedPart(makeMesh('coffin_rim_molding', rimGeo, matTrim));
  rimMesh.position.set(0, L.cavityFloorY + L.bodyH + L.rimH * 0.25, 0);
  rimMesh.userData._isConcave = true;
  rimMesh.userData.aoOccluder = false;
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // 3. Tufted Interior Velvet Lining & Head Pillow
  const velvetPts = makeOctagonPts(
    L.halfL - L.wallThick - 0.012 * S,
    L.shoulderZ - L.wallThick * 0.35,
    L.shoulderHalfW - L.wallThick - 0.012 * S,
    L.endHalfW - L.wallThick * 0.92 - 0.010 * S
  );
  const velvetGeo = makeBeveledExtrude(velvetPts, 0.036 * S, 0.008 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1
  });
  const velvetMesh = markNamedPart(makeMesh('coffin_velvet_lining', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.018 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const pillowGeo = makeRoundedBox(L.endHalfW * 1.48, 0.068 * S, 0.24 * S, 0.026 * S, 2, 2.2);
  const pillowMesh = markNamedPart(makeMesh('coffin_velvet_pillow', pillowGeo, matVelvet));
  pillowMesh.position.set(0, L.cavityFloorY + 0.064 * S, -L.halfL + L.wallThick + 0.16 * S);
  pillowMesh.rotation.x = 0.22;
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  // 4. Exterior Gothic Ribs, Rivets, Side Carry Handles, Lock Plate & Rear Hinges
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH + 0.016 * S, 0.036 * S, 0.008 * S, 1, 3.0));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  const cornerAnchors = [
    ['sl_f', L.shoulderHalfW - 0.004 * S, L.shoulderZ],
    ['sl_b', L.shoulderHalfW - 0.004 * S, -L.shoulderZ],
    ['sr_f', -(L.shoulderHalfW - 0.004 * S), L.shoulderZ],
    ['sr_b', -(L.shoulderHalfW - 0.004 * S), -L.shoulderZ],
    ['fl', L.endHalfW - 0.006 * S, L.halfL - 0.006 * S],
    ['fr', -(L.endHalfW - 0.006 * S), L.halfL - 0.006 * S],
    ['bl', L.endHalfW - 0.006 * S, -(L.halfL - 0.006 * S)],
    ['br', -(L.endHalfW - 0.006 * S), -(L.halfL - 0.006 * S)]
  ];
  for (const [tag, cx, cz] of cornerAnchors) {
    const rib = makeMesh(`coffin_rib_${tag}`, ribGeo, matIron);
    rib.position.set(cx, L.cavityFloorY + L.bodyH * 0.5, cz);
    animGroup.add(rib);

    for (const ryFrac of [0.22, 0.78]) {
      const rv = makeMesh(`coffin_rivet_${tag}_${ryFrac > 0.5 ? 't' : 'b'}`, rivetGeo, matTrim);
      rv.position.set(cx + Math.sign(cx) * 0.014 * S, L.cavityFloorY + L.bodyH * ryFrac, cz + Math.sign(cz) * 0.010 * S);
      animGroup.add(rv);
    }
  }
  ribGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.072 * S, 0.088 * S, 0.006 * S, 1, 2.8));
  const rHandle = 0.044 * S;
  const handleRingGeo = new THREE.TorusGeometry(rHandle, 0.010 * S, 8, 14);
  for (const sx of [-1, 1]) {
    for (const [hIdx, hz] of [[1, -L.shoulderZ * 0.48], [2, L.shoulderZ * 0.48]]) {
      const plate = makeMesh(`coffin_handle_plate_${sx > 0 ? 'l' : 'r'}_${hIdx}`, plateGeo, matTrim);
      plate.position.set(sx * (L.shoulderHalfW + 0.006 * S), L.cavityFloorY + L.bodyH * 0.54, hz);
      animGroup.add(plate);

      const ring = makeMesh(`coffin_handle_${sx > 0 ? 'l' : 'r'}_${hIdx}`, handleRingGeo, matIron);
      ring.rotation.y = Math.PI * 0.5;
      ring.rotation.x = 0.14;
      ring.position.set(sx * (L.shoulderHalfW + 0.022 * S), L.cavityFloorY + L.bodyH * 0.44, hz);
      animGroup.add(ring);
    }
  }
  plateGeo.dispose();
  handleRingGeo.dispose();

  // Front Lock Escutcheon + Glowing Seal Gem (+Z)
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.056 * S], [0.068 * S, 0.056 * S], [0.056 * S, -0.058 * S], [0, -0.098 * S], [-0.056 * S, -0.058 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('coffin_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.halfL + 0.012 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockGem = markNamedPart(makeMesh('coffin_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.048 * S, L.halfL + 0.028 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // Front Gothic Crest Decal (+Z)
  const matCrestDecal = makeCanvasDecal('mat_coffin_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24181D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C89B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#8B1E2F';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#E5B64C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REQUIESCAT', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('coffin_front_crest', wallsMesh, matCrestDecal, [0.24 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.075 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Rear Wrought-Iron Strap Hinges (-Z, Back-3/4 Polish)
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.14 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.068 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const hx = sx * (L.endHalfW * 0.56);
    const strap = makeMesh(`coffin_hinge_strap_${sx > 0 ? 'l' : 'r'}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.075 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(strap);

    const knuckle = makeMesh(`coffin_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeStrapGeo.dispose();
  hingeKnuckleGeo.dispose();

  // 5. Optional Interior Gothic Relics (Ceremonial Broadsword + Gilded Chalice + Crystal)
  if (L.hasRelicInterior) {
    const relicGroup = markNamedPart(makeGroup('coffin_relic_set'));
    const relicY = L.cavityFloorY + 0.056 * S;

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.014 * S, 0.78 * S, 0.005 * S, 1, 2.8));
    const blade = makeMesh('relic_sword_blade', bladeGeo, matTrim);
    blade.position.set(-0.02 * S, relicY, 0.14 * S);
    blade.rotation.y = 0.06;
    relicGroup.add(blade);
    bladeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.024 * S, 0.032 * S, 0.007 * S, 1, 2.8));
    const guard = makeMesh('relic_sword_guard', guardGeo, matIron);
    guard.position.set(-0.04 * S, relicY + 0.006 * S, -0.25 * S);
    guard.rotation.y = 0.06;
    relicGroup.add(guard);
    guardGeo.dispose();

    const hiltGeo = new THREE.CylinderGeometry(0.015 * S, 0.018 * S, 0.16 * S, 10);
    hiltGeo.rotateX(Math.PI * 0.5);
    const hilt = makeMesh('relic_sword_hilt', hiltGeo, matWoodDark);
    hilt.position.set(-0.045 * S, relicY + 0.004 * S, -0.34 * S);
    hilt.rotation.y = 0.06;
    relicGroup.add(hilt);
    hiltGeo.dispose();

    const pommel = makeMesh('relic_sword_pommel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matGem, false);
    pommel.position.set(-0.05 * S, relicY + 0.008 * S, -0.43 * S);
    relicGroup.add(pommel);

    const chaliceGeo = makeLatheProfile([
      [0, 0],
      [0.046 * S, 0],
      [0.042 * S, 0.016 * S],
      [0.014 * S, 0.032 * S],
      [0.016 * S, 0.072 * S],
      [0.052 * S, 0.105 * S],
      [0.058 * S, 0.155 * S],
      [0.044 * S, 0.155 * S],
      [0.036 * S, 0.115 * S],
      [0, 0.105 * S]
    ], 14);
    const chalice = makeMesh('relic_gilded_chalice', chaliceGeo, matTrim);
    chalice.position.set(0.14 * S, relicY + 0.024 * S, 0.36 * S);
    chalice.rotation.z = Math.PI * 0.48;
    chalice.rotation.y = -0.45;
    relicGroup.add(chalice);
    chaliceGeo.dispose();

    animGroup.add(relicGroup);
  }

  // 6. Optional Wrought-Iron Side Sconces & Glowing Wax Pillar Candles (Clear of Lid Sweep)
  if (L.hasCandles) {
    const rCandle = 0.030 * S;
    const rFlame = 0.014 * S;
    const dishGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.056 * S, 0.018 * S],
      [0.060 * S, 0.030 * S],
      [0.046 * S, 0.032 * S],
      [0, 0.020 * S]
    ], 12);
    const flameGeo = makeLatheProfile([
      [0, 0],
      [rFlame * 0.95, 0.014 * S],
      [rFlame * 0.65, 0.036 * S],
      [0, 0.056 * S]
    ], 10);

    const sconceConfigs = [
      { tag: 'l', sx: 1, z: -0.14 * S, candleH: 0.17 * S, tiltZ: 0.025 + rand() * 0.02 },
      { tag: 'r', sx: -1, z: 0.12 * S, candleH: 0.135 * S, tiltZ: -(0.02 + rand() * 0.02) }
    ];
    for (const sc of sconceConfigs) {
      const mountY = L.cavityFloorY + L.bodyH * 0.66;
      const dishX = sc.sx * (L.shoulderHalfW + 0.072 * S);
      const dishY = mountY + 0.045 * S;

      makeStrutBetween(
        `coffin_sconce_arm_${sc.tag}`,
        [sc.sx * (L.shoulderHalfW - 0.010 * S), mountY - 0.04 * S, sc.z],
        [dishX, dishY + 0.008 * S, sc.z],
        [0.012 * S, 0.010 * S],
        matIron,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );

      const dish = markNamedPart(makeMesh(`coffin_sconce_dish_${sc.tag}`, dishGeo, matIron));
      dish.position.set(dishX, dishY, sc.z);
      animGroup.add(dish);

      const candleGeo = makeLatheProfile([
        [0, 0],
        [rCandle, 0],
        [rCandle * 0.96, sc.candleH * 0.72],
        [rCandle * 1.06, sc.candleH * 0.88],
        [rCandle * 0.92, sc.candleH],
        [0, sc.candleH - 0.008 * S]
      ], 12);
      const candle = makeMesh(`coffin_candle_${sc.tag}`, candleGeo, matWax);
      candle.position.set(dishX, dishY + 0.018 * S, sc.z);
      candle.rotation.z = sc.tiltZ;
      animGroup.add(candle);
      candleGeo.dispose();

      const flame = makeMesh(`coffin_candle_flame_${sc.tag}`, flameGeo, matFlame, false);
      flame.position.set(dishX - Math.sin(sc.tiltZ) * sc.candleH, dishY + 0.022 * S + sc.candleH, sc.z);
      animGroup.add(flame);
    }
    dishGeo.dispose();
    flameGeo.dispose();
  }

  // 7. Articulated Gothic Coffin Lid (Zeroed Rest Pose -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: L.openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAmount * 1.38, 0, 0] });

  const lidLipOuterPts = makeOctagonPts(L.halfL + 0.016 * S, L.shoulderZ + 0.006 * S, L.shoulderHalfW + 0.016 * S, L.endHalfW + 0.014 * S);
  const lidLipInnerPts = makeOctagonPts(
    L.halfL - L.wallThick * 0.88,
    L.shoulderZ - L.wallThick * 0.30,
    L.shoulderHalfW - L.wallThick * 0.88,
    L.endHalfW - L.wallThick * 0.84
  );
  const lidLipGeo = makeBeveledExtrude(lidLipOuterPts, L.lidLipH, 0.010 * S, {
    axis: 'y',
    holes: [lidLipInnerPts],
    cornerRadius: 0.015 * S,
    bevelSegments: 2
  });
  const lidLipMesh = markNamedPart(makeMesh('coffin_lid_lip', lidLipGeo, matWood));
  lidLipMesh.position.set(0, L.lidLipH * 0.5, L.halfL);
  lidLipMesh.userData._isConcave = true;
  lidLipMesh.userData.aoOccluder = false;
  lidOffset.add(lidLipMesh);
  lidLipGeo.dispose();

  const lidCrownPts = makeOctagonPts(L.halfL - 0.048 * S, L.shoulderZ - 0.018 * S, L.shoulderHalfW - 0.048 * S, L.endHalfW - 0.042 * S);
  const lidCrownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lidCrownPts, L.lidCrownH, 0.018 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const lidCrownMesh = markNamedPart(makeMesh('coffin_lid_crown', lidCrownGeo, matWood));
  lidCrownMesh.position.set(0, L.lidLipH + L.lidCrownH * 0.42, L.halfL);
  lidOffset.add(lidCrownMesh);
  lidCrownGeo.dispose();

  const lidTrimOuterPts = makeOctagonPts(L.halfL - 0.022 * S, L.shoulderZ - 0.008 * S, L.shoulderHalfW - 0.022 * S, L.endHalfW - 0.018 * S);
  const lidTrimInnerPts = makeOctagonPts(L.halfL - 0.056 * S, L.shoulderZ - 0.022 * S, L.shoulderHalfW - 0.056 * S, L.endHalfW - 0.050 * S);
  const lidTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lidTrimOuterPts, 0.024 * S, 0.006 * S, {
    axis: 'y',
    holes: [lidTrimInnerPts],
    cornerRadius: 0.012 * S,
    bevelSegments: 1
  }));
  const lidTrimMesh = makeMesh('coffin_lid_trim_frame', lidTrimGeo, matTrim);
  lidTrimMesh.position.set(0, L.lidLipH + 0.014 * S, L.halfL);
  lidOffset.add(lidTrimMesh);
  lidTrimGeo.dispose();

  // Central Sculpted Gothic Cross & Crown Jewel on Lid Top (+Y)
  const lidTopY = L.lidLipH + L.lidCrownH * 0.92;
  const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.032 * S, L.halfL * 1.12, 0.010 * S, 2, 2.6));
  const crossV = markNamedPart(makeMesh('coffin_lid_cross_v', crossVGeo, matTrim));
  crossV.position.set(0, lidTopY + 0.012 * S, L.halfL);
  lidOffset.add(crossV);
  crossVGeo.dispose();

  const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderHalfW * 1.08, 0.032 * S, 0.066 * S, 0.010 * S, 2, 2.6));
  const crossH = markNamedPart(makeMesh('coffin_lid_cross_h', crossHGeo, matTrim));
  crossH.position.set(0, lidTopY + 0.014 * S, L.halfL - L.shoulderZ * 0.52);
  lidOffset.add(crossH);
  crossHGeo.dispose();

  const crossGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const crossGem = markNamedPart(makeMesh('coffin_lid_cross_gem', crossGemGeo, matGem, false));
  crossGem.position.set(0, lidTopY + 0.034 * S, L.halfL - L.shoulderZ * 0.52);
  crossGem.scale.set(1.0, 0.65, 1.0);
  lidOffset.add(crossGem);
  crossGemGeo.dispose();

  // Lid Corner Boss Rivets & Front Latch Hasp
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`coffin_lid_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      stud.scale.setScalar(1.35);
      stud.position.set(sx * (L.endHalfW * 0.72), lidTopY + 0.008 * S, L.halfL + sz * (L.halfL - 0.14 * S));
      lidOffset.add(stud);
    }
  }
  rivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.092 * S, 0.022 * S, 0.007 * S, 1, 3.0));
  const hasp = makeMesh('coffin_lid_hasp', haspGeo, matTrim);
  hasp.position.set(0, -0.010 * S, L.halfL * 2 + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidTopY + 0.044 * S, L.halfL], [0, 0, 0], {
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