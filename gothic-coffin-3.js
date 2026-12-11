// Asset: gothic_coffin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'gothic_coffin',
  name: 'Gothic Vampire Coffin',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gothic', 'coffin', 'vampire', 'crypt', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow velvet-lined coffin cavity for relics, loot, or status VFX',
    top_stack: 'Top center of the hinged gothic lid for stacking candelabras, skulls, or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ebony_crimson',
      options: ['ebony_crimson', 'weathered_crypt', 'gilded_cathedral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coffinLength: {
      type: 'number',
      group: 'proportion',
      default: 1.72,
      min: 1.40,
      max: 2.05,
      step: 0.05
    },
    hasStonePlinth: {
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
      label: 'Ebony Crimson Bier',
      values: { colorway: 'ebony_crimson', accentColor: '', coffinLength: 1.72, hasStonePlinth: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Casket',
      values: { colorway: 'weathered_crypt', accentColor: '', coffinLength: 1.40, hasStonePlinth: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cathedral Sarcophagus',
      values: { colorway: 'gilded_cathedral', accentColor: '', coffinLength: 2.05, hasStonePlinth: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Blood Crypt',
      values: { colorway: 'ebony_crimson', accentColor: '#FF2E54', coffinLength: 1.78, hasStonePlinth: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Claw-Foot Reliquary',
      values: { colorway: 'gilded_cathedral', accentColor: '#00E5FF', coffinLength: 1.85, hasStonePlinth: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gothic_iron_candelabra',
    'crypt_stone_pedestal',
    'vampire_goblet_relic',
    'wall_mounted_crypt_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ebony_crimson', 'weathered_crypt', 'gilded_cathedral'], 'ebony_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coffinLength = clamp(options.coffinLength, 1.40, 2.05, 1.72);
  const hasStonePlinth = options.hasStonePlinth !== undefined ? Boolean(options.hasStonePlinth) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coffinLength, hasStonePlinth, openAmount, nightMode, scale: scaleVal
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
    ebony_crimson:    { wood: '#3A2824', stone: '#585E6A', velvet: '#8C1D2E', brass: '#C89B45', iron: '#2F343D', wax: '#E8DEC8', gem: '#FF2E54', flame: '#FF9E2C' },
    weathered_crypt:  { wood: '#5B534B', stone: '#4E565E', velvet: '#4C2657', brass: '#A6B1BD', iron: '#282D35', wax: '#D8D4C5', gem: '#00E5FF', flame: '#70E4FF' },
    gilded_cathedral: { wood: '#5C2A22', stone: '#8C8375', velvet: '#23335C', brass: '#E0B24C', iron: '#4D3A2B', wax: '#F2E7CF', gem: '#FF9E2C', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.ebony_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const len = coffinLength * S;
  const halfLen = len * 0.5;
  const headHalfW = 0.25 * S;
  const shoulderHalfW = 0.41 * S;
  const footHalfW = 0.21 * S;
  const shoulderZ = -0.18 * len;
  const plinthBotH = hasStonePlinth ? 0.095 * S : 0;
  const plinthTopH = hasStonePlinth ? 0.075 * S : 0;
  const clawFootH = hasStonePlinth ? 0 : 0.085 * S;
  const baseBotY = plinthBotH + plinthTopH + clawFootH;
  const floorThick = 0.045 * S;
  const wallH = 0.34 * S;
  const wallThick = 0.058 * S;
  const interiorFloorY = baseBotY + floorThick + 0.032 * S;
  const lidHingeY = baseBotY + floorThick + wallH - 0.006 * S;
  const lidRimH = 0.068 * S;
  const lidCapH = 0.072 * S;

  const L = strictLayout({
    S, len, halfLen, headHalfW, shoulderHalfW, footHalfW, shoulderZ,
    plinthBotH, plinthTopH, clawFootH, baseBotY, floorThick, wallH,
    wallThick, interiorFloorY, lidHingeY, lidRimH, lidCapH, hasStonePlinth
  });

  const matWood = makeMat('mat_coffin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStone = makeMat('mat_coffin_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_coffin_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_coffin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_coffin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
    color: pal.wax, roughness: 0.48, metalness: 0.02
  });
  const matGem = makeMat('mat_coffin_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.14, metalness: 0.05,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.60 : 0.35,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.35,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.60
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ebony_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_coffin_wood) matByName.mat_coffin_wood.color.set(p.wood);
    if (matByName.mat_coffin_stone) matByName.mat_coffin_stone.color.set(p.stone);
    if (matByName.mat_coffin_velvet) matByName.mat_coffin_velvet.color.set(p.velvet);
    if (matByName.mat_coffin_brass) matByName.mat_coffin_brass.color.set(p.brass);
    if (matByName.mat_coffin_iron) matByName.mat_coffin_iron.color.set(p.iron);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_coffin_gem) {
      matByName.mat_coffin_gem.color.set(gHex);
      setDayEmissive(matByName.mat_coffin_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_coffin_gem, gHex, 1.40);
    }
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_candle_flame, p.flame, 0.35);
      setNightEmissive(matByName.mat_candle_flame, p.flame, 1.60);
    }
  });

  const makeHexPts = (inset = 0) => {
    const hwHead = Math.max(0.05 * S, L.headHalfW - inset);
    const hwSh = Math.max(0.07 * S, L.shoulderHalfW - inset);
    const hwFoot = Math.max(0.05 * S, L.footHalfW - inset);
    const vHead = L.halfLen - inset;
    const vSh = -L.shoulderZ;
    const vFoot = -L.halfLen + inset;
    return [
      [-hwHead, vHead],
      [-hwSh, vSh],
      [-hwFoot, vFoot],
      [hwFoot, vFoot],
      [hwSh, vSh],
      [hwHead, vHead]
    ];
  };

  if (L.hasStonePlinth) {
    const pBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
      makeHexPts(-0.18 * S), L.plinthBotH, 0.012 * S,
      { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 1 }
    )));
    const pBotMesh = markNamedPart(makeMesh('coffin_plinth_lower', pBotGeo, matStone));
    pBotMesh.rotation.x = -Math.PI * 0.5;
    pBotMesh.position.set(0, L.plinthBotH * 0.5, 0);
    animGroup.add(pBotMesh);
    pBotGeo.dispose();

    const pTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
      makeHexPts(-0.10 * S), L.plinthTopH, 0.010 * S,
      { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 1 }
    )));
    const pTopMesh = markNamedPart(makeMesh('coffin_plinth_upper', pTopGeo, matStone));
    pTopMesh.rotation.x = -Math.PI * 0.5;
    pTopMesh.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, 0);
    animGroup.add(pTopMesh);
    pTopGeo.dispose();

    const saucerGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.064 * S, 0.014 * S], [0.048 * S, 0.018 * S], [0, 0.014 * S]
    ], 12);
    const candleGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.025 * S, 0.05 * S], [0.021 * S, 0.11 * S], [0.024 * S, 0.13 * S], [0, 0.125 * S]
    ], 10);
    const flameGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0.012 * S], [0.008 * S, 0.032 * S], [0, 0.048 * S]
    ], 8);

    const candleSlots = [
      { id: 'fl', x: L.footHalfW + 0.065 * S, z: L.halfLen - 0.06 * S, hScale: 1.0 },
      { id: 'br', x: -(L.headHalfW + 0.068 * S), z: -L.halfLen + 0.07 * S, hScale: 0.82 }
    ];
    for (const c of candleSlots) {
      const cBaseY = L.plinthBotH + L.plinthTopH - 0.004 * S;
      const saucer = makeMesh(`plinth_candle_saucer_${c.id}`, saucerGeo, matBrass);
      saucer.position.set(c.x, cBaseY, c.z);
      animGroup.add(saucer);

      const wax = makeMesh(`plinth_candle_wax_${c.id}`, candleGeo, matWax);
      wax.position.set(c.x, cBaseY + 0.012 * S, c.z);
      wax.scale.set(1, c.hScale, 1);
      wax.rotation.z = (rand() - 0.5) * 0.05;
      animGroup.add(wax);

      const flame = makeMesh(`plinth_candle_flame_${c.id}`, flameGeo, matFlame, false);
      flame.position.set(c.x, cBaseY + 0.012 * S + 0.128 * S * c.hScale, c.z);
      animGroup.add(flame);
    }
    saucerGeo.dispose(); candleGeo.dispose(); flameGeo.dispose();
  } else {
    const pawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.clawFootH + 0.012 * S, 0.13 * S, 0.018 * S, 2, 2.4, 0.82));
    const clawFeet = [
      ['hl', L.headHalfW - 0.04 * S, -L.halfLen + 0.12 * S],
      ['hr', -(L.headHalfW - 0.04 * S), -L.halfLen + 0.12 * S],
      ['fl', L.footHalfW - 0.03 * S, L.halfLen - 0.12 * S],
      ['fr', -(L.footHalfW - 0.03 * S), L.halfLen - 0.12 * S]
    ];
    for (const [tag, fx, fz] of clawFeet) {
      const foot = makeMesh(`coffin_claw_foot_${tag}`, pawGeo, matIron);
      foot.position.set(fx, L.clawFootH * 0.5, fz);
      animGroup.add(foot);
    }
    pawGeo.dispose();
  }

  const skirtGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHexPts(-0.024 * S), 0.056 * S, 0.010 * S,
    { axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2 }
  ));
  const skirtMesh = markNamedPart(makeMesh('coffin_base_skirt', skirtGeo, matWood));
  skirtMesh.rotation.x = -Math.PI * 0.5;
  skirtMesh.position.set(0, L.baseBotY + 0.026 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const floorGeo = makeBeveledExtrude(
    makeHexPts(0.010 * S), L.floorThick, 0.008 * S,
    { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }
  );
  const floorMesh = makeMesh('coffin_base_floor', floorGeo, matWood);
  floorMesh.rotation.x = -Math.PI * 0.5;
  floorMesh.position.set(0, L.baseBotY + L.floorThick * 0.5, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const wallGeo = makeBeveledExtrude(
    makeHexPts(0), L.wallH, 0.012 * S,
    { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2, holes: [makeHexPts(L.wallThick)] }
  );
  const wallMesh = markNamedPart(makeMesh('coffin_base_walls', wallGeo, matWood));
  wallMesh.rotation.x = -Math.PI * 0.5;
  wallMesh.position.set(0, L.baseBotY + L.floorThick + L.wallH * 0.5 - 0.006 * S, 0);
  wallMesh.userData.aoOccluder = false;
  animGroup.add(wallMesh);
  wallGeo.dispose();

  const rimTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHexPts(-0.014 * S), 0.028 * S, 0.006 * S,
    { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 1, holes: [makeHexPts(L.wallThick - 0.008 * S)] }
  ));
  const rimTrimMesh = markNamedPart(makeMesh('coffin_rim_trim', rimTrimGeo, matBrass));
  rimTrimMesh.rotation.x = -Math.PI * 0.5;
  rimTrimMesh.position.set(0, L.lidHingeY - 0.014 * S, 0);
  rimTrimMesh.userData.aoOccluder = false;
  animGroup.add(rimTrimMesh);
  rimTrimGeo.dispose();

  const liningGeo = makeBeveledExtrude(
    makeHexPts(L.wallThick + 0.010 * S), 0.032 * S, 0.008 * S,
    { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
  );
  const liningMesh = markNamedPart(makeMesh('coffin_velvet_lining', liningGeo, matVelvet));
  liningMesh.rotation.x = -Math.PI * 0.5;
  liningMesh.position.set(0, L.baseBotY + L.floorThick + 0.016 * S, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  const pillowGeo = makeRoundedBox(L.headHalfW * 1.24, 0.082 * S, 0.22 * S, 0.034 * S, 2, 2.2);
  const pillowMesh = markNamedPart(makeMesh('coffin_velvet_pillow', pillowGeo, matVelvet));
  pillowMesh.position.set(0, L.interiorFloorY + 0.044 * S, -L.halfLen + 0.21 * S);
  pillowMesh.rotation.x = 0.14;
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  const gobletGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.040 * S, 0.014 * S], [0.014 * S, 0.028 * S],
    [0.012 * S, 0.085 * S], [0.022 * S, 0.098 * S], [0.050 * S, 0.135 * S],
    [0.054 * S, 0.185 * S], [0.044 * S, 0.185 * S], [0.036 * S, 0.135 * S], [0, 0.120 * S]
  ], 14);
  const gobletMesh = markNamedPart(makeMesh('coffin_interior_goblet', gobletGeo, matBrass));
  gobletMesh.position.set(0.05 * S, L.interiorFloorY + 0.054 * S, 0.12 * S);
  gobletMesh.rotation.set(Math.PI * 0.44, 0.35, 0.22);
  animGroup.add(gobletMesh);
  gobletGeo.dispose();

  const relicGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.040 * S, 0)));
  const relicGem = makeMesh('coffin_interior_gem', relicGemGeo, matGem, false);
  relicGem.position.set(-0.07 * S, L.interiorFloorY + 0.036 * S, 0.24 * S);
  relicGem.rotation.set(0.35, 0.80, 0.20);
  animGroup.add(relicGem);
  relicGemGeo.dispose();

  const cornerStraps = [
    ['hl', L.headHalfW, -L.halfLen],
    ['hr', -L.headHalfW, -L.halfLen],
    ['sl', L.shoulderHalfW, L.shoulderZ],
    ['sr', -L.shoulderHalfW, L.shoulderZ],
    ['fl', L.footHalfW, L.halfLen],
    ['fr', -L.footHalfW, L.halfLen]
  ];
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.wallH + 0.016 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [tag, cx, cz] of cornerStraps) {
    const strap = makeMesh(`coffin_corner_strap_${tag}`, strapGeo, matIron);
    strap.position.set(cx, L.baseBotY + L.floorThick + L.wallH * 0.5 - 0.006 * S, cz);
    animGroup.add(strap);

    const rivetTop = makeMesh(`coffin_corner_rivet_${tag}`, rivetGeo, matBrass);
    rivetTop.position.set(cx * 1.03, L.lidHingeY - 0.045 * S, cz * 1.015);
    animGroup.add(rivetTop);
  }
  strapGeo.dispose(); rivetGeo.dispose();

  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.068 * S, 0.11 * S, 0.006 * S, 1, 2.8));
  const handleRingGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14);
  const sideY = L.baseBotY + L.floorThick + L.wallH * 0.50;

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const segs = [
      { id: 'upper', x0: sx * L.headHalfW, z0: -L.halfLen, x1: sx * L.shoulderHalfW, z1: L.shoulderZ, ts: [0.52] },
      { id: 'lower', x0: sx * L.shoulderHalfW, z0: L.shoulderZ, x1: sx * L.footHalfW, z1: L.halfLen, ts: [0.28, 0.72] }
    ];
    for (const seg of segs) {
      const dx = seg.x1 - seg.x0;
      const dz = seg.z1 - seg.z0;
      const segLen = Math.hypot(dx, dz) || 1;
      const nx = sx * (dz / segLen);
      const nz = -sx * (dx / segLen);
      const yaw = Math.atan2(dx, dz);

      seg.ts.forEach((t, idx) => {
        const hx = seg.x0 + dx * t + nx * 0.008 * S;
        const hz = seg.z0 + dz * t + nz * 0.008 * S;
        const plate = makeMesh(`coffin_handle_plate_${sideTag}_${seg.id}_${idx + 1}`, handlePlateGeo, matIron);
        plate.position.set(hx, sideY, hz);
        plate.rotation.y = yaw;
        animGroup.add(plate);

        const ring = makeMesh(`coffin_handle_ring_${sideTag}_${seg.id}_${idx + 1}`, handleRingGeo, matBrass);
        ring.position.set(hx + nx * 0.018 * S, sideY - 0.022 * S, hz + nz * 0.018 * S);
        ring.rotation.y = yaw + Math.PI * 0.5;
        animGroup.add(ring);
      });
    }
  }
  handlePlateGeo.dispose(); handleRingGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.052 * S], [0.068 * S, 0.052 * S], [0.054 * S, -0.062 * S], [0, -0.096 * S], [-0.054 * S, -0.062 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('coffin_front_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.055 * S, L.halfLen + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockGem = makeMesh('coffin_front_lock_gem', lockGemGeo, matGem, false);
  lockGem.position.set(0, L.lidHingeY - 0.050 * S, L.halfLen + 0.026 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const frontPlaqueGeo = makeRoundedBox(0.24 * S, 0.11 * S, 0.018 * S, 0.006 * S, 1, 2.8);
  const frontPlaque = makeMesh('coffin_front_plaque', frontPlaqueGeo, matIron);
  frontPlaque.position.set(0, L.baseBotY + L.floorThick + L.wallH * 0.30, L.halfLen + 0.004 * S);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_coffin_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241A1C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C89B45';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8C1D2E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#E0B24C';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEMENTO', w * 0.5, h * 0.52, w - 64);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.22 });
  mountSurfaceDecal('coffin_front_crest_decal', frontPlaque, matCrestDecal, [0.20 * S, 0.088 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.085 * S, 8);
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.12 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hx = sx * L.headHalfW * 0.54;
    const tag = sx > 0 ? 'l' : 'r';
    const barrel = makeMesh(`coffin_hinge_barrel_${tag}`, hingeBarrelGeo, matIron);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, -L.halfLen - 0.008 * S);
    animGroup.add(barrel);

    const rearStrap = makeMesh(`coffin_rear_hinge_strap_${tag}`, rearStrapGeo, matIron);
    rearStrap.position.set(hx, L.lidHingeY - 0.068 * S, -L.halfLen - 0.006 * S);
    animGroup.add(rearStrap);
  }
  hingeBarrelGeo.dispose(); rearStrapGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, -L.halfLen], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidRimGeo = makeBeveledExtrude(
    makeHexPts(-0.018 * S), L.lidRimH, 0.010 * S,
    { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2, holes: [makeHexPts(L.wallThick + 0.004 * S)] }
  );
  const lidRimMesh = markNamedPart(makeMesh('coffin_lid_rim', lidRimGeo, matWood));
  lidRimMesh.rotation.x = -Math.PI * 0.5;
  lidRimMesh.position.set(0, L.lidRimH * 0.5, L.halfLen);
  lidRimMesh.userData.aoOccluder = false;
  lidOffset.add(lidRimMesh);
  lidRimGeo.dispose();

  const lidCapGeo = makeBeveledExtrude(
    makeHexPts(0.036 * S), L.lidCapH, 0.016 * S,
    { axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2 }
  );
  const lidCapMesh = markNamedPart(makeMesh('coffin_lid_cap', lidCapGeo, matWood));
  lidCapMesh.rotation.x = -Math.PI * 0.5;
  lidCapMesh.position.set(0, L.lidRimH + L.lidCapH * 0.5 - 0.004 * S, L.halfLen);
  lidOffset.add(lidCapMesh);
  lidCapGeo.dispose();

  const lidInlayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHexPts(0.072 * S), 0.014 * S, 0.004 * S,
    { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1, holes: [makeHexPts(0.098 * S)] }
  ));
  const lidInlayMesh = makeMesh('coffin_lid_brass_inlay', lidInlayGeo, matBrass);
  lidInlayMesh.rotation.x = -Math.PI * 0.5;
  lidInlayMesh.position.set(0, L.lidRimH + L.lidCapH + 0.003 * S, L.halfLen);
  lidOffset.add(lidInlayMesh);
  lidInlayGeo.dispose();

  const lidTopY = L.lidRimH + L.lidCapH + 0.012 * S;
  const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, L.len * 0.56, 0.008 * S, 1, 2.8));
  const crossV = markNamedPart(makeMesh('coffin_lid_cross_v', crossVGeo, matBrass));
  crossV.position.set(0, lidTopY, L.halfLen + 0.04 * S);
  lidOffset.add(crossV);
  crossVGeo.dispose();

  const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderHalfW * 1.05, 0.028 * S, 0.058 * S, 0.008 * S, 1, 2.8));
  const crossH = markNamedPart(makeMesh('coffin_lid_cross_h', crossHGeo, matBrass));
  crossH.position.set(0, lidTopY + 0.003 * S, L.halfLen + L.shoulderZ);
  lidOffset.add(crossH);
  crossHGeo.dispose();

  const lidGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const lidGem = markNamedPart(makeMesh('coffin_lid_crest_gem', lidGemGeo, matGem, false));
  lidGem.position.set(0, lidTopY + 0.024 * S, L.halfLen + L.shoulderZ);
  lidGem.scale.set(1.0, 0.65, 1.25);
  lidOffset.add(lidGem);
  lidGemGeo.dispose();

  const lidHingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, 0.16 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`coffin_lid_hinge_strap_${tag}`, lidHingeStrapGeo, matIron);
    strap.position.set(sx * L.headHalfW * 0.54, L.lidRimH + 0.006 * S, 0.072 * S);
    lidOffset.add(strap);
  }
  lidHingeStrapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.088 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const hasp = makeMesh('coffin_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, 0.004 * S, L.len + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.interiorFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidTopY + 0.028 * S, L.halfLen + 0.06 * S], [0, 0, 0], {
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