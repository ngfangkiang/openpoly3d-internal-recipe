// Asset: collapsed_roof_debris | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Collapsed stylized timber-and-tile roof truss on mortar rubble with toppled chimney & hazard beacon.
// Archetype: interactive_prop | Rig: static_diorama | Alignment: bottom-only

export const meta = {
  id: 'collapsed_roof_debris',
  name: 'Collapsed Roof Debris',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_cover', 'environmental_obstacle', 'customizable_colorway'],
  sceneTags: ['debris', 'ruins', 'roof', 'rubble', 'collapsed', 'destructible', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper collapsed ridge perch for small props, crows, or status VFX',
    slot_1: 'Front rubble apron slot for loot pickups, tools, or hazard flares'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_timber',
      options: ['terracotta_timber', 'slate_industrial', 'charred_ruin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spreadWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.1,
      min: 1.6,
      max: 2.8,
      step: 0.1
    },
    debrisDensity: {
      type: 'select',
      group: 'structure',
      default: 'standard',
      options: ['sparse', 'standard', 'heavy']
    },
    hasChimneyRubble: {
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
      label: 'Terracotta Roof Collapse',
      values: {
        colorway: 'terracotta_timber',
        accentColor: '',
        spreadWidth: 2.1,
        debrisDensity: 'standard',
        hasChimneyRubble: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Sparse Slate Rubble',
      values: {
        colorway: 'slate_industrial',
        accentColor: '',
        spreadWidth: 1.6,
        debrisDensity: 'sparse',
        hasChimneyRubble: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Heavy Ruin Barricade',
      values: {
        colorway: 'terracotta_timber',
        accentColor: '',
        spreadWidth: 2.8,
        debrisDensity: 'heavy',
        hasChimneyRubble: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Hazard Collapse',
      values: {
        colorway: 'slate_industrial',
        accentColor: '#FF9E2C',
        spreadWidth: 2.2,
        debrisDensity: 'standard',
        hasChimneyRubble: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Charred Beam Pile',
      values: {
        colorway: 'charred_ruin',
        accentColor: '#FF3B6B',
        spreadWidth: 2.5,
        debrisDensity: 'heavy',
        hasChimneyRubble: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'crumbled_brick_wall_segment',
    'shattered_wooden_barricade',
    'bent_streetlamp_debris',
    'emergency_hazard_cone_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_timber', 'slate_industrial', 'charred_ruin'], 'terracotta_timber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spreadWidth = clamp(options.spreadWidth, 1.6, 2.8, 2.1);
  const debrisDensity = pick(options.debrisDensity, ['sparse', 'standard', 'heavy'], 'standard');
  const hasChimneyRubble = options.hasChimneyRubble !== undefined ? Boolean(options.hasChimneyRubble) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spreadWidth, debrisDensity, hasChimneyRubble, nightMode, scale: scaleVal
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
    terracotta_timber: {
      tile: '#B85D3B',
      tileAlt: '#9E4B2E',
      wood: '#8E623A',
      woodDark: '#634124',
      rubble: '#8C8982',
      brick: '#9B4F3F',
      iron: '#3E4650',
      brass: '#C99B48',
      beacon: '#FF9E2C',
      signBg: '#E8B730'
    },
    slate_industrial: {
      tile: '#4E5B6B',
      tileAlt: '#3E4956',
      wood: '#7A5B42',
      woodDark: '#523C2B',
      rubble: '#7A818A',
      brick: '#6C5E58',
      iron: '#363E47',
      brass: '#B89452',
      beacon: '#00E5FF',
      signBg: '#E6B832'
    },
    charred_ruin: {
      tile: '#494246',
      tileAlt: '#363034',
      wood: '#4E3B30',
      woodDark: '#2E231D',
      rubble: '#636062',
      brick: '#6E4239',
      iron: '#2E343B',
      brass: '#A67C46',
      beacon: '#FF3B6B',
      signBg: '#D99B2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_timber;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const pileW = spreadWidth * S;
  const pileD = spreadWidth * 0.76 * S;
  const moundH = 0.34 * S;
  const deckD = pileD * 0.56;
  const rafterSpan = pileW * 0.44;
  const ridgeH = 0.56 * S;
  const beamT = 0.092 * S;
  const slopeAng = Math.atan2(ridgeH - 0.02 * S, rafterSpan);
  const rafterLen = Math.hypot(rafterSpan, ridgeH - 0.02 * S);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const looseCount = debrisDensity === 'heavy' ? 10 : (debrisDensity === 'standard' ? 6 : 3);
  const chunkCount = debrisDensity === 'heavy' ? 6 : (debrisDensity === 'standard' ? 4 : 2);
  const plankCount = debrisDensity === 'heavy' ? 4 : (debrisDensity === 'standard' ? 2 : 0);

  const L = strictLayout({
    S, pileW, pileD, moundH, deckD, rafterSpan, ridgeH, beamT, slopeAng, rafterLen,
    smooth, looseCount, chunkCount, plankCount, hasChimneyRubble
  });

  const matTile = makeMat('mat_debris_tile', 'primary_surface', {
    color: pal.tile, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'roof_tiles', weathering: 'subtle'
  });
  const matTileAlt = makeMat('mat_debris_tile_alt', 'secondary_trim', {
    color: pal.tileAlt, roughness: 0.80, metalness: 0.03, microTexture: true, microKind: 'roof_tiles', weathering: 'subtle'
  });
  const matWood = makeMat('mat_debris_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_debris_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matRubble = makeMat('mat_debris_rubble', 'stone_mineral', {
    color: pal.rubble, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBrick = makeMat('mat_debris_brick', 'stone_mineral', {
    color: pal.brick, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_debris_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_debris_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_debris_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_debris_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_timber;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_debris_tile) matByName.mat_debris_tile.color.set(p.tile);
    if (matByName.mat_debris_tile_alt) matByName.mat_debris_tile_alt.color.set(p.tileAlt);
    if (matByName.mat_debris_wood) matByName.mat_debris_wood.color.set(p.wood);
    if (matByName.mat_debris_wood_dark) matByName.mat_debris_wood_dark.color.set(p.woodDark);
    if (matByName.mat_debris_rubble) matByName.mat_debris_rubble.color.set(p.rubble);
    if (matByName.mat_debris_brick) matByName.mat_debris_brick.color.set(p.brick);
    if (matByName.mat_debris_iron) matByName.mat_debris_iron.color.set(p.iron);
    if (matByName.mat_debris_brass) matByName.mat_debris_brass.color.set(p.brass);
    if (matByName.mat_debris_beacon_core) {
      matByName.mat_debris_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_debris_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_debris_beacon_core, bHex, 1.45);
    }
  });

  // 1. Primary Rubble & Plaster Mound Base
  const rMoundMain = L.pileW * 0.36;
  const moundGeo = makeSmoothBlob(rMoundMain, {
    wSeg: 14, hSeg: 10, amp: 0.085, freq: 2.6, scaleX: 1.32, scaleY: 0.34, scaleZ: 0.98, seed: 11
  });
  const moundMesh = markNamedPart(makeMesh('debris_rubble_mound', moundGeo, matRubble));
  moundMesh.position.set(0, L.moundH * 0.42, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const apronGeo = makeSmoothBlob(L.pileW * 0.24, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.1, scaleX: 1.22, scaleY: 0.30, scaleZ: 0.92, seed: 23
  });
  const apronMesh = makeMesh('debris_rubble_apron', apronGeo, matRubble);
  apronMesh.position.set(-L.pileW * 0.15, L.moundH * 0.30, L.pileD * 0.14);
  apronMesh.rotation.y = 0.42;
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // 2. Collapsed Timber Roof Truss & Tilted Shingled Roof Slabs
  const trussGroup = makeGroup('collapsed_truss_group');
  trussGroup.position.set(-0.04 * S, L.moundH * 0.58, -0.04 * S);
  trussGroup.rotation.set(0.14, 0.18, -0.22);
  animGroup.add(trussGroup);

  const rafterLGeo = makeRoundedBox(L.rafterLen, L.beamT, L.beamT * 0.92, 0.012 * S, 1, L.smooth);
  const rafterRGeo = makeRoundedBox(L.rafterLen * 0.62, L.beamT, L.beamT * 0.92, 0.012 * S, 1, L.smooth);
  const collarGeo = makeRoundedBox(L.rafterSpan * 0.92, L.beamT * 0.78, L.beamT * 0.74, 0.010 * S, 1, L.smooth);
  const splinterPts = [
    [-0.045 * S, -0.044 * S], [0.06 * S, -0.036 * S], [0.035 * S, -0.008 * S],
    [0.095 * S, 0.014 * S], [0.025 * S, 0.042 * S], [-0.045 * S, 0.044 * S]
  ];
  const splinterGeo = makeBeveledExtrude(splinterPts, L.beamT * 0.84, 0.005 * S, { axis: 'z', bevelSegments: 1 });

  const gussetPts = [
    [-0.14 * S, -0.06 * S], [0.14 * S, -0.06 * S], [0.06 * S, 0.09 * S], [-0.06 * S, 0.09 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(gussetPts, 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 })
  );
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  const zOffsets = [-L.deckD * 0.38, L.deckD * 0.38];
  for (const [ti, tz] of zOffsets.entries()) {
    const tag = ti === 0 ? 'rear' : 'front';
    const rL = markNamedPart(makeMesh(`truss_rafter_l_${tag}`, rafterLGeo, matWood));
    rL.position.set(-L.rafterSpan * 0.5, L.ridgeH * 0.5 + 0.01 * S, tz);
    rL.rotation.z = L.slopeAng;
    trussGroup.add(rL);

    const rR = markNamedPart(makeMesh(`truss_rafter_r_${tag}`, rafterRGeo, matWood));
    rR.position.set(L.rafterSpan * 0.31, L.ridgeH - Math.sin(L.slopeAng) * L.rafterLen * 0.31, tz);
    rR.rotation.z = -L.slopeAng;
    trussGroup.add(rR);

    const spl = makeMesh(`truss_splinter_r_${tag}`, splinterGeo, matWoodDark);
    spl.position.set(L.rafterSpan * 0.60, L.ridgeH - Math.sin(L.slopeAng) * L.rafterLen * 0.60, tz);
    spl.rotation.z = -L.slopeAng;
    trussGroup.add(spl);

    const collar = makeMesh(`truss_collar_${tag}`, collarGeo, matWoodDark);
    collar.position.set(-0.04 * S, L.ridgeH * 0.48, tz);
    trussGroup.add(collar);

    const gusset = markNamedPart(makeMesh(`truss_gusset_${tag}`, gussetGeo, matIron));
    gusset.position.set(0, L.ridgeH - 0.03 * S, tz + (ti === 0 ? -L.beamT * 0.50 : L.beamT * 0.50));
    trussGroup.add(gusset);

    for (const [ri, rx, ry] of [[1, -0.075, -0.025], [2, 0.075, -0.025], [3, 0, 0.045]]) {
      const rv = makeMesh(`truss_rivet_${tag}_${ri}`, rivetGeo, matBrass);
      rv.position.set(rx * S, L.ridgeH - 0.03 * S + ry * S, tz + (ti === 0 ? -L.beamT * 0.64 : L.beamT * 0.64));
      trussGroup.add(rv);
    }
  }
  rafterLGeo.dispose();
  rafterRGeo.dispose();
  collarGeo.dispose();
  splinterGeo.dispose();
  gussetGeo.dispose();
  rivetGeo.dispose();

  const ridgeBeamGeo = makeRoundedBox(L.beamT * 0.96, L.beamT * 1.04, L.deckD * 1.08, 0.012 * S, 1, L.smooth);
  const ridgeBeam = markNamedPart(makeMesh('truss_ridge_beam', ridgeBeamGeo, matWoodDark));
  ridgeBeam.position.set(0, L.ridgeH, 0);
  trussGroup.add(ridgeBeam);
  ridgeBeamGeo.dispose();

  // Left Roof Deck + Underside Battens + Layered Shingle Courses
  const slopeLGroup = makeGroup('roof_slope_l_group');
  slopeLGroup.position.set(-L.rafterSpan * 0.5, L.ridgeH * 0.5 + 0.01 * S, 0);
  slopeLGroup.rotation.z = L.slopeAng;
  trussGroup.add(slopeLGroup);

  const deckLGeo = makeRoundedBox(L.rafterLen * 1.04, 0.034 * S, L.deckD * 1.04, 0.008 * S, 1, L.smooth);
  const deckL = markNamedPart(makeMesh('roof_deck_l', deckLGeo, matWoodDark));
  deckL.position.set(0, L.beamT * 0.5 + 0.016 * S, 0);
  slopeLGroup.add(deckL);
  deckLGeo.dispose();

  const battenGeo = makeRoundedBox(0.042 * S, 0.026 * S, L.deckD * 1.08, 0.006 * S, 1, 2.5);
  for (const [bi, bx] of [[-0.36, -L.rafterLen * 0.34], [0, 0], [0.36, L.rafterLen * 0.34]].entries()) {
    const bat = makeMesh(`roof_batten_l_${bi + 1}`, battenGeo, matWood);
    bat.position.set(bx[1], L.beamT * 0.5 - 0.006 * S, 0);
    slopeLGroup.add(bat);
  }
  battenGeo.dispose();

  const tileW = (L.rafterLen * 0.96) / 3.1;
  const tileD = (L.deckD * 0.98) / 4.2;
  const tileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tileW, 0.026 * S, tileD, 0.007 * S, 1, 2.4));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      if (row === 2 && col === 3) continue; // Missing shattered corner tile
      const tx = -L.rafterLen * 0.34 + row * (tileW * 0.94);
      const tz = -L.deckD * 0.38 + col * (tileD * 1.06);
      const ty = L.beamT * 0.5 + 0.046 * S + row * 0.008 * S;
      const tMat = (row + col) % 2 === 0 ? matTile : matTileAlt;
      const tile = makeMesh(`roof_tile_l_${row}_${col}`, tileGeo, tMat);
      tile.position.set(tx, ty, tz);
      tile.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.06, -0.055 + (rand() - 0.5) * 0.04);
      slopeLGroup.add(tile);
    }
  }

  // Right Partial Broken Roof Deck + Skewed Tiles
  const slopeRGroup = makeGroup('roof_slope_r_group');
  slopeRGroup.position.set(L.rafterSpan * 0.28, L.ridgeH - Math.sin(L.slopeAng) * L.rafterLen * 0.28, 0);
  slopeRGroup.rotation.z = -L.slopeAng;
  trussGroup.add(slopeRGroup);

  const deckRGeo = makeRoundedBox(L.rafterLen * 0.56, 0.034 * S, L.deckD * 0.96, 0.008 * S, 1, L.smooth);
  const deckR = markNamedPart(makeMesh('roof_deck_r', deckRGeo, matWoodDark));
  deckR.position.set(0, L.beamT * 0.5 + 0.016 * S, -0.02 * S);
  slopeRGroup.add(deckR);
  deckRGeo.dispose();

  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      if (row === 1 && col === 2) continue;
      const tx = -L.rafterLen * 0.14 + row * (tileW * 0.88);
      const tz = -L.deckD * 0.32 + col * (tileD * 1.12);
      const ty = L.beamT * 0.5 + 0.046 * S + (1 - row) * 0.008 * S;
      const tile = makeMesh(`roof_tile_r_${row}_${col}`, tileGeo, (row + col) % 2 === 0 ? matTileAlt : matTile);
      tile.position.set(tx, ty, tz);
      tile.rotation.set((rand() - 0.5) * 0.07, (rand() - 0.5) * 0.10, 0.06 + (rand() - 0.5) * 0.06);
      slopeRGroup.add(tile);
    }
  }
  tileGeo.dispose();

  // Ridge Cap Tiles along Apex
  const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.062 * S, L.deckD * 0.25, 0.016 * S, 1, 2.2));
  for (let rc = 0; rc < 3; rc++) {
    const cap = makeMesh(`roof_ridge_cap_${rc + 1}`, ridgeCapGeo, matTileAlt);
    cap.position.set(0, L.ridgeH + L.beamT * 0.72 + (rc % 2) * 0.007 * S, -L.deckD * 0.32 + rc * L.deckD * 0.30);
    cap.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.05);
    trussGroup.add(cap);
  }
  ridgeCapGeo.dispose();

  // Bent Metal Rain Gutter along Lower Left Eave
  const gutterPts = [
    [-L.rafterLen * 0.54, L.beamT * 0.30, -L.deckD * 0.54],
    [-L.rafterLen * 0.54, L.beamT * 0.28, -L.deckD * 0.12],
    [-L.rafterLen * 0.55, L.beamT * 0.22, L.deckD * 0.24],
    [-L.rafterLen * 0.62, L.beamT * 0.04, L.deckD * 0.56]
  ];
  const gutterGeo = makeTaperedTube(gutterPts, 0.044 * S, 14, 10, { profile: 'd_trim', aspect: 0.72 });
  const gutterMesh = markNamedPart(makeMesh('roof_gutter_bent', gutterGeo, matIron));
  slopeLGroup.add(gutterMesh);
  gutterGeo.dispose();

  // Snapped Right Rafter Lower Half Resting on Rubble
  const fallenBeamGeo = makeRoundedBox(L.rafterLen * 0.54, L.beamT * 0.94, L.beamT * 0.88, 0.012 * S, 1, L.smooth);
  const fallenBeam = markNamedPart(makeMesh('fallen_rafter_piece', fallenBeamGeo, matWood));
  fallenBeam.position.set(L.pileW * 0.24, L.moundH * 0.56, L.pileD * 0.16);
  fallenBeam.rotation.set(0.08, -0.52, -0.18);
  animGroup.add(fallenBeam);
  fallenBeamGeo.dispose();

  // 3. Optional Toppled Masonry Chimney & Brick Stack (Structure Knob)
  if (L.hasChimneyRubble) {
    const chimneyGroup = makeGroup('toppled_chimney_group');
    chimneyGroup.position.set(L.pileW * 0.28, L.moundH * 0.56, -L.pileD * 0.18);
    chimneyGroup.rotation.set(0.36, -0.48, -0.54);
    animGroup.add(chimneyGroup);

    const flueGeo = makeRecessedPanel(0.38 * S, 0.44 * S, 0.38 * S, 0.072 * S, 0.28 * S, 0.016 * S, { upAxis: '+y' });
    const flueMesh = markNamedPart(makeMesh('chimney_flue_drum', flueGeo, matBrick));
    flueMesh.position.set(0, 0.16 * S, 0);
    chimneyGroup.add(flueMesh);
    flueGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.45 * S, 0.072 * S, 0.45 * S, 0.014 * S, 1, 2.5));
    const crownMesh = makeMesh('chimney_stone_crown', crownGeo, matRubble);
    crownMesh.position.set(0, 0.36 * S, 0);
    chimneyGroup.add(crownMesh);
    crownGeo.dispose();

    const brickGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.18 * S, 0.088 * S, 0.11 * S, 0.012 * S, 1, 2.4)));
    const brickSpots = [
      [L.pileW * 0.38, L.moundH * 0.30, -L.pileD * 0.02, 0.15, 0.62, -0.22],
      [L.pileW * 0.18, L.moundH * 0.36, -L.pileD * 0.32, -0.18, 1.15, 0.14],
      [L.pileW * 0.32, L.moundH * 0.24, L.pileD * 0.08, 0.10, -0.35, 0.08],
      [L.pileW * 0.06, L.moundH * 0.32, -L.pileD * 0.34, 0.22, 0.24, -0.16]
    ];
    for (const [bi, bx, by, bz, rx, ry, rz] of brickSpots.map((v, i) => [i + 1, ...v])) {
      const br = makeMesh(`chimney_brick_${bi}`, brickGeo, bi % 2 === 0 ? matRubble : matBrick);
      br.position.set(bx, by, bz);
      br.rotation.set(rx, ry, rz);
      animGroup.add(br);
    }
    brickGeo.dispose();

    // Bent iron rebar rods protruding from crumbled masonry
    const rebar1 = makeStrutBetween(
      'chimney_rebar_1',
      [L.pileW * 0.22, L.moundH * 0.46, -L.pileD * 0.18],
      [L.pileW * 0.42, L.moundH * 0.94, -L.pileD * 0.28],
      0.011 * S, matIron, { parent: animGroup }
    );
    const rebar2 = makeStrutBetween(
      'chimney_rebar_2',
      [L.pileW * 0.26, L.moundH * 0.42, -L.pileD * 0.14],
      [L.pileW * 0.46, L.moundH * 0.78, -L.pileD * 0.06],
      0.010 * S, matIron, { parent: animGroup }
    );
    markNamedPart(rebar1);
    markNamedPart(rebar2);
  }

  // 4. Front Caution Fascia Plank & Hazard Stencil Decal
  const cautionPlankGeo = makeRoundedBox(0.56 * S, 0.24 * S, 0.042 * S, 0.008 * S, 1, L.smooth);
  const cautionPlank = markNamedPart(makeMesh('caution_sign_plank', cautionPlankGeo, matWood));
  cautionPlank.position.set(-L.pileW * 0.18, L.moundH * 0.66, L.pileD * 0.29);
  cautionPlank.rotation.set(-0.34, 0.22, 0.06);
  animGroup.add(cautionPlank);
  cautionPlankGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_debris_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8B730';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#22262B';
    const stripeW = 24;
    for (let sx = -h; sx < w + h; sx += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + stripeW, 0);
      ctx2d.lineTo(sx + stripeW - h * 0.65, h);
      ctx2d.lineTo(sx - h * 0.65, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#22262B';
    ctx2d.fillRect(14, 24, w - 28, h - 48);
    ctx2d.strokeStyle = '#E8B730';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 28, w - 36, h - 56);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION: DEBRIS', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('debris_hazard_decal', cautionPlank, matHazardDecal, [0.46 * S, 0.18 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Industrial Hazard Beacon Lantern (Day/Night Affordance)
  const beaconGroup = makeGroup('hazard_beacon_group');
  beaconGroup.position.set(L.pileW * 0.14, L.moundH * 0.72, L.pileD * 0.24);
  beaconGroup.rotation.set(0.06, -0.24, -0.08);
  animGroup.add(beaconGroup);

  const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.075 * S, 0.18 * S, 0.014 * S, 1, 2.5));
  const beaconBase = markNamedPart(makeMesh('hazard_beacon_base', beaconBaseGeo, matIron));
  beaconBase.position.set(0, 0.036 * S, 0);
  beaconGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const beaconCore = markNamedPart(makeMesh('hazard_beacon_core', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(0, 0.145 * S, 0);
  beaconGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const domePairs = [
    [0, 0.070 * S], [0.068 * S, 0.070 * S], [0.072 * S, 0.125 * S],
    [0.062 * S, 0.195 * S], [0.034 * S, 0.222 * S], [0, 0.230 * S]
  ];
  const domeGeo = makeLatheProfile(domePairs, 14);
  const beaconGlass = makeMesh('hazard_beacon_glass', domeGeo, matGlass, false);
  beaconGroup.add(beaconGlass);
  domeGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.036 * S, 0.15 * S, 0.012 * S, 1, 2.4));
  const beaconCap = makeMesh('hazard_beacon_cap', capGeo, matIron);
  beaconCap.position.set(0, 0.238 * S, 0);
  beaconGroup.add(beaconCap);
  capGeo.dispose();

  for (const [ci, cx, cz] of [[1, 0.076, 0.076], [2, -0.076, 0.076], [3, -0.076, -0.076], [4, 0.076, -0.076]]) {
    makeStrutBetween(
      `hazard_beacon_cage_${ci}`,
      [cx * S, 0.062 * S, cz * S],
      [cx * 0.88 * S, 0.232 * S, cz * 0.88 * S],
      0.008 * S, matBrass, { parent: beaconGroup }
    );
  }

  const bailGeo = new THREE.TorusGeometry(0.044 * S, 0.008 * S, 6, 12, Math.PI);
  const beaconBail = makeMesh('hazard_beacon_handle', bailGeo, matBrass);
  beaconBail.position.set(0, 0.254 * S, 0);
  beaconGroup.add(beaconBail);
  bailGeo.dispose();

  // 6. Density-Driven Loose Shingles, Plaster Chunks & Broken Planks
  const looseTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.024 * S, 0.15 * S, 0.006 * S, 1, 2.3));
  for (let i = 0; i < L.looseCount; i++) {
    const ang = (i / Math.max(1, L.looseCount)) * Math.PI * 2 + 0.35;
    const rDist = L.pileW * (0.30 + (i % 3) * 0.06);
    const lx = Math.cos(ang) * rDist;
    const lz = Math.sin(ang) * rDist * 0.74;
    const ly = L.moundH * (0.22 + (1 - (i % 3) * 0.25) * 0.14);
    const lt = makeMesh(`loose_shingle_${i + 1}`, looseTileGeo, i % 2 === 0 ? matTile : matTileAlt);
    lt.position.set(lx, ly, lz);
    lt.rotation.set((rand() - 0.5) * 0.36, ang + (rand() - 0.5) * 0.8, (rand() - 0.5) * 0.32);
    animGroup.add(lt);
  }
  looseTileGeo.dispose();

  const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 2.4, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 37 })
  ));
  for (let i = 0; i < L.chunkCount; i++) {
    const ang = (i / Math.max(1, L.chunkCount)) * Math.PI * 2 + 1.1;
    const rDist = L.pileW * (0.26 + (i % 2) * 0.11);
    const ch = makeMesh(`plaster_chunk_${i + 1}`, chunkGeo, i % 2 === 0 ? matRubble : matBrick);
    ch.position.set(Math.cos(ang) * rDist, L.moundH * 0.26, Math.sin(ang) * rDist * 0.72);
    ch.rotation.set(rand() * 0.5, rand() * Math.PI, rand() * 0.5);
    animGroup.add(ch);
  }
  chunkGeo.dispose();

  if (L.plankCount > 0) {
    const plankGeo = makeRoundedBox(0.54 * S, 0.032 * S, 0.12 * S, 0.007 * S, 1, L.smooth);
    const plankSpecs = [
      [-L.pileW * 0.32, L.moundH * 0.28, L.pileD * 0.18, 0.12, 0.42, 0.18],
      [L.pileW * 0.04, L.moundH * 0.26, L.pileD * 0.36, -0.08, -0.26, -0.10],
      [-L.pileW * 0.26, L.moundH * 0.34, -L.pileD * 0.26, -0.16, -0.78, 0.20],
      [L.pileW * 0.30, L.moundH * 0.22, L.pileD * 0.24, 0.06, 0.92, -0.14]
    ];
    for (let i = 0; i < L.plankCount; i++) {
      const [px, py, pz, rx, ry, rz] = plankSpecs[i];
      const pl = makeMesh(`broken_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
      pl.position.set(px, py, pz);
      pl.rotation.set(rx, ry, rz);
      animGroup.add(pl);
    }
    plankGeo.dispose();
  }

  // 7. Standard Sockets & Physics Colliders
  addSocket('top_stack', animGroup, [0.02 * S, L.moundH * 0.58 + L.ridgeH + 0.12 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.04 * S, L.moundH * 0.44, L.pileD * 0.34], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_debris_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_roof_slab_obb',
    type: 'box',
    parentNode: trussGroup,
    center: [-L.rafterSpan * 0.46, L.ridgeH * 0.54, 0],
    rot: [0, 0, L.slopeAng],
    halfExtents: [L.rafterLen * 0.52, 0.08 * S, L.deckD * 0.54],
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