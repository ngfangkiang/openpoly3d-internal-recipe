// Asset: sieve_basket | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan double-walled woven sieve basket with 3D criss-cross lattice, fine screen decal,
// arched leather-wrapped handles, hanging harvest charm, and optional sifted grain + wooden scoop.

export const meta = {
  id: 'sieve_basket',
  name: 'Artisan Sieve Basket',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'resource_container', 'customizable_colorway'],
  sceneTags: ['crafting', 'sieve', 'basket', 'harvest', 'wicker', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the sieve mesh floor for placing grains, herbs, or sifted pickups',
    top_stack: 'Top rim plane for stacking another sieve basket or small prop',
    slot_1: 'Side rim clip point for hanging tools, tags, or small charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_bamboo',
      options: ['warm_bamboo', 'dark_rattan', 'copper_mill']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.52,
      max: 0.88,
      step: 0.04
    },
    meshDensity: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasHarvestContents: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Bamboo Harvest Sieve',
      values: { colorway: 'warm_bamboo', accentColor: '', basketDiameter: 0.68, meshDensity: 6, hasHarvestContents: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Rattan Sieve',
      values: { colorway: 'dark_rattan', accentColor: '', basketDiameter: 0.52, meshDensity: 4, hasHarvestContents: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Copper Mill Sifter',
      values: { colorway: 'copper_mill', accentColor: '', basketDiameter: 0.88, meshDensity: 8, hasHarvestContents: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Sieve',
      values: { colorway: 'dark_rattan', accentColor: '#00E5FF', basketDiameter: 0.72, meshDensity: 6, hasHarvestContents: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Mill Basket',
      values: { colorway: 'copper_mill', accentColor: '#FF9E2C', basketDiameter: 0.80, meshDensity: 5, hasHarvestContents: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_grain_barrel',
    'herb_drying_rack',
    'stone_flour_mill',
    'woven_harvest_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_bamboo', 'dark_rattan', 'copper_mill'], 'warm_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketDiameter = clamp(options.basketDiameter, 0.52, 0.88, 0.68);
  const meshDensity = clampInt(options.meshDensity, 4, 8, 6);
  const hasHarvestContents = options.hasHarvestContents !== undefined ? Boolean(options.hasHarvestContents) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketDiameter, meshDensity, hasHarvestContents, nightMode, scale: scaleVal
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
    warm_bamboo: {
      wicker: '#C49556',
      rimWood: '#8E5E32',
      mesh: '#A87D44',
      leather: '#5E3B24',
      hardware: '#D4A24C',
      grain: '#E8C56E',
      nugget: '#C97B3A',
      charm: '#FF9E2C'
    },
    dark_rattan: {
      wicker: '#7D5436',
      rimWood: '#563621',
      mesh: '#8F6A4A',
      leather: '#3E281B',
      hardware: '#C69648',
      grain: '#6E9A54',
      nugget: '#B84A5E',
      charm: '#FF9E2C'
    },
    copper_mill: {
      wicker: '#9E7348',
      rimWood: '#6A472B',
      mesh: '#B88452',
      leather: '#4E3120',
      hardware: '#CC7A44',
      grain: '#EFE1B8',
      nugget: '#E5B24C',
      charm: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_bamboo;
  const charmHex = resolveHex(accentColor, pal.charm);

  const S = scaleVal;
  const rOuterTop = basketDiameter * 0.5 * S;
  const rOuterBot = rOuterTop * 0.84;
  const rMid = rOuterBot + (rOuterTop - rOuterBot) * 0.56;
  const wallThick = 0.028 * S;
  const rInnerTop = rOuterTop - wallThick;
  const rInnerBot = rOuterBot - wallThick;
  const footH = 0.026 * S;
  const basketH = 0.22 * S;
  const rimTopY = footH + basketH;
  const meshFloorY = footH + 0.026 * S;
  const rRimTube = 0.021 * S;
  const handleSpanHalf = Math.min(0.125 * S, rOuterTop * 0.38);
  const handleLiftY = 0.088 * S;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, rOuterTop, rOuterBot, rMid, wallThick, rInnerTop, rInnerBot,
    footH, basketH, rimTopY, meshFloorY, rRimTube, handleSpanHalf, handleLiftY,
    meshCount: meshDensity, hasHarvestContents, smoothVal
  });

  const matWicker = makeMat('mat_sieve_wicker', 'wood_natural', {
    color: pal.wicker, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRimWood = makeMat('mat_sieve_rim_wood', 'wood_natural', {
    color: pal.rimWood, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matMesh = makeMat('mat_sieve_mesh', 'secondary_trim', {
    color: pal.mesh, roughness: colorway === 'copper_mill' ? 0.34 : 0.62,
    metalness: colorway === 'copper_mill' ? 0.48 : 0.12,
    hdrMetalness: colorway === 'copper_mill' ? 0.84 : 0.22,
    microTexture: true, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_sieve_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matHardware = makeMat('mat_sieve_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrain = makeMat('mat_sieve_grain', 'primary_surface', {
    color: pal.grain, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cork'
  });
  const matNugget = makeMat('mat_sieve_nugget', 'secondary_trim', {
    color: pal.nugget, roughness: 0.42, metalness: 0.18
  });
  const matCharmGem = makeMat('mat_sieve_charm_gem', 'emissive_core', {
    color: charmHex, roughness: 0.12, metalness: 0.18,
    emissive: charmHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: charmHex, dayEmissiveIntensity: 0.16,
    nightEmissive: charmHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_bamboo;
    const cHex = rHex(applied.accentColor, p.charm);
    if (matByName.mat_sieve_wicker) matByName.mat_sieve_wicker.color.set(p.wicker);
    if (matByName.mat_sieve_rim_wood) matByName.mat_sieve_rim_wood.color.set(p.rimWood);
    if (matByName.mat_sieve_mesh) {
      matByName.mat_sieve_mesh.color.set(p.mesh);
      const isCopper = applied.colorway === 'copper_mill';
      setBasePbr(matByName.mat_sieve_mesh, {
        roughness: isCopper ? 0.34 : 0.62,
        metalness: isCopper ? 0.48 : 0.12,
        hdrMetalness: isCopper ? 0.84 : 0.22
      });
    }
    if (matByName.mat_sieve_leather) matByName.mat_sieve_leather.color.set(p.leather);
    if (matByName.mat_sieve_hardware) matByName.mat_sieve_hardware.color.set(p.hardware);
    if (matByName.mat_sieve_grain) matByName.mat_sieve_grain.color.set(p.grain);
    if (matByName.mat_sieve_nugget) matByName.mat_sieve_nugget.color.set(p.nugget);
    if (matByName.mat_sieve_charm_gem) {
      matByName.mat_sieve_charm_gem.color.set(cHex);
      setDayEmissive(matByName.mat_sieve_charm_gem, cHex, 0.16);
      setNightEmissive(matByName.mat_sieve_charm_gem, cHex, 1.35);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Primary Hollow Double-Walled Woven Basket Body
  const wallProfile = [
    [L.rOuterBot - 0.008 * S, L.footH * 0.25],
    [L.rOuterBot, L.footH],
    [L.rMid, L.footH + L.basketH * 0.50],
    [L.rOuterTop, L.rimTopY - 0.014 * S],
    [L.rOuterTop + 0.006 * S, L.rimTopY],
    [L.rInnerTop - 0.003 * S, L.rimTopY + 0.004 * S],
    [L.rInnerTop, L.rimTopY - 0.016 * S],
    [L.rInnerBot + (L.rInnerTop - L.rInnerBot) * 0.48, L.footH + L.basketH * 0.50],
    [L.rInnerBot, L.meshFloorY + 0.014 * S],
    [L.rInnerBot - 0.016 * S, L.meshFloorY + 0.008 * S],
    [L.rInnerBot - 0.016 * S, L.meshFloorY - 0.016 * S],
    [L.rInnerBot + 0.004 * S, L.footH * 0.25],
    [L.rOuterBot - 0.008 * S, L.footH * 0.25]
  ];
  const basketWallGeo = makeLatheProfile(wallProfile, radialSeg, null, 38);
  const basketWall = markNamedPart(makeMesh('sieve_basket_wall', basketWallGeo, matWicker));
  basketWall.userData.aoOccluder = false;
  animGroup.add(basketWall);
  basketWallGeo.dispose();

  // 2. Structural Rim Hoop, Belly Band & Grounded Foot Ring
  const topHoopGeo = new THREE.TorusGeometry(L.rOuterTop + 0.002 * S, L.rRimTube, lodSeg(10, 6), radialSeg);
  const topHoop = markNamedPart(makeMesh('sieve_top_hoop', topHoopGeo, matRimWood));
  topHoop.rotation.x = Math.PI * 0.5;
  topHoop.position.set(0, L.rimTopY, 0);
  animGroup.add(topHoop);
  topHoopGeo.dispose();

  const midBandGeo = new THREE.TorusGeometry(L.rMid + 0.004 * S, 0.011 * S, lodSeg(8, 6), radialSeg);
  const midBand = markNamedPart(makeMesh('sieve_mid_band', midBandGeo, matRimWood));
  midBand.rotation.x = Math.PI * 0.5;
  midBand.position.set(0, L.footH + L.basketH * 0.50, 0);
  animGroup.add(midBand);
  midBandGeo.dispose();

  const footRingGeo = new THREE.TorusGeometry(L.rOuterBot - 0.002 * S, 0.015 * S, lodSeg(8, 6), radialSeg);
  const footRing = markNamedPart(makeMesh('sieve_foot_ring', footRingGeo, matRimWood));
  footRing.rotation.x = Math.PI * 0.5;
  footRing.position.set(0, 0.015 * S, 0);
  animGroup.add(footRing);
  footRingGeo.dispose();

  // 3. Rim Lashing Wraps & Domed Brass Rivets
  const lashingGeo = new THREE.TorusGeometry(L.rRimTube + 0.005 * S, 0.0065 * S, 6, 12);
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  const lashingAnglesDeg = [22, 62, 118, 158, 202, 242, 298, 338];
  for (let i = 0; i < lashingAnglesDeg.length; i++) {
    const ang = (lashingAnglesDeg[i] * Math.PI) / 180;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const wrap = makeMesh(`sieve_rim_wrap_${i + 1}`, lashingGeo, matLeather);
    wrap.position.set(sa * (L.rOuterTop + 0.002 * S), L.rimTopY, ca * (L.rOuterTop + 0.002 * S));
    wrap.rotation.y = ang + Math.PI * 0.5;
    animGroup.add(wrap);

    const rivet = makeMesh(`sieve_band_rivet_${i + 1}`, rivetGeo, matHardware);
    rivet.position.set(sa * (L.rMid + 0.013 * S), L.footH + L.basketH * 0.50, ca * (L.rMid + 0.013 * S));
    animGroup.add(rivet);
  }
  lashingGeo.dispose();
  rivetGeo.dispose();

  // 4. Sculpted 3D Criss-Cross Sieve Lattice + Recessed Fine Screen Backing
  const innerRingGeo = new THREE.TorusGeometry(L.rInnerBot - 0.008 * S, 0.0095 * S, 8, lodSeg(24, 14));
  const innerRing = markNamedPart(makeMesh('sieve_mesh_retainer', innerRingGeo, matHardware));
  innerRing.rotation.x = Math.PI * 0.5;
  innerRing.position.set(0, L.meshFloorY + 0.009 * S, 0);
  animGroup.add(innerRing);
  innerRingGeo.dispose();

  const screenDiscR = L.rInnerBot - 0.004 * S;
  const screenDiscGeo = new THREE.CylinderGeometry(screenDiscR, screenDiscR, 0.004 * S, lodSeg(24, 14));
  const screenDisc = markNamedPart(makeMesh('sieve_fine_screen', screenDiscGeo, matMesh));
  screenDisc.position.set(0, L.meshFloorY - 0.013 * S, 0);
  animGroup.add(screenDisc);
  screenDiscGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_sieve_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3C2A1A';
    ctx2d.fillRect(0, 0, w, h);
    const step = 16;
    ctx2d.strokeStyle = '#C99E62';
    ctx2d.lineWidth = 3;
    for (let x = 0; x <= w; x += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#A87D44';
    for (let y = 0; y <= h; y += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.66, metalness: 0.14 });

  const decalDiam = screenDiscR * 2 * 0.90;
  mountSurfaceDecal('sieve_screen_mesh_decal', screenDisc, matScreenDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const latticeMaxR = L.rInnerBot - 0.018 * S;
  const slatSpanR = L.rInnerBot - 0.002 * S;
  const slatThickY = 0.005 * S;
  const slatWidth = 0.010 * S;
  for (let i = 0; i < L.meshCount; i++) {
    const frac = ((i + 0.5) / L.meshCount) * 2 - 1;
    const offset = frac * latticeMaxR;
    const halfLen = Math.sqrt(Math.max(0.0009 * S * S, slatSpanR * slatSpanR - offset * offset));

    const slatXGeo = makeRoundedBox(halfLen * 2, slatThickY, slatWidth, 0.0015 * S, 1, 2.4);
    const slatX = makeMesh(`sieve_slat_x_${i + 1}`, slatXGeo, matMesh);
    slatX.position.set(0, L.meshFloorY + 0.0035 * S, offset);
    animGroup.add(slatX);
    slatXGeo.dispose();

    const slatZGeo = makeRoundedBox(slatWidth, slatThickY, halfLen * 2, 0.0015 * S, 1, 2.4);
    const slatZ = makeMesh(`sieve_slat_z_${i + 1}`, slatZGeo, matMesh);
    slatZ.position.set(offset, L.meshFloorY - 0.003 * S, 0);
    animGroup.add(slatZ);
    slatZGeo.dispose();
  }

  // 5. Twin Arched Carry Handles (-X & +X) with Leather Grips & Brass Collars
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.032 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const baseX = sx * (L.rOuterTop - 0.004 * S);
    const apexX = sx * (L.rOuterTop + 0.026 * S);
    const handlePts = [
      [baseX, L.rimTopY - 0.006 * S, -L.handleSpanHalf],
      [sx * (L.rOuterTop + 0.012 * S), L.rimTopY + L.handleLiftY * 0.62, -L.handleSpanHalf * 0.72],
      [apexX, L.rimTopY + L.handleLiftY, 0],
      [sx * (L.rOuterTop + 0.012 * S), L.rimTopY + L.handleLiftY * 0.62, L.handleSpanHalf * 0.72],
      [baseX, L.rimTopY - 0.006 * S, L.handleSpanHalf]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.013 * S, 0.014 * S, 0.015 * S, 0.014 * S, 0.013 * S], lodSeg(18, 10), lodSeg(10, 6), {
      profile: 'round', capEnds: true
    });
    const handleMesh = markNamedPart(makeMesh(`sieve_handle_${tag}`, handleGeo, matRimWood));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const gripPts = [
      [sx * (L.rOuterTop + 0.020 * S), L.rimTopY + L.handleLiftY * 0.88, -L.handleSpanHalf * 0.42],
      [apexX, L.rimTopY + L.handleLiftY + 0.001 * S, 0],
      [sx * (L.rOuterTop + 0.020 * S), L.rimTopY + L.handleLiftY * 0.88, L.handleSpanHalf * 0.42]
    ];
    const gripGeo = makeTaperedTube(gripPts, 0.0185 * S, lodSeg(10, 6), lodSeg(10, 6), {
      profile: 'round', capEnds: true
    });
    const gripMesh = makeMesh(`sieve_handle_grip_${tag}`, gripGeo, matLeather);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    for (const sz of [-1, 1]) {
      const collar = makeMesh(`sieve_handle_collar_${tag}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matHardware);
      collar.position.set(sx * (L.rOuterTop + 0.002 * S), L.rimTopY + 0.002 * S, sz * L.handleSpanHalf);
      animGroup.add(collar);
    }
  }
  collarGeo.dispose();

  // 6. Front Artisan Plaque (+Z) & Back Seam Clasp + Wall-Hang Loop (-Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.036 * S], [0.068 * S, 0.036 * S], [0.056 * S, -0.036 * S], [-0.056 * S, -0.036 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const plaque = markNamedPart(makeMesh('sieve_front_plaque', plaqueGeo, matHardware));
  plaque.position.set(0, L.footH + L.basketH * 0.50, L.rMid + 0.007 * S);
  animGroup.add(plaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_sieve_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A3118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B85C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5D488';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIEVE', w * 0.5, h * 0.52, w - 32);
  }, { width: 160, height: 80, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('sieve_plaque_stamp', plaque, matPlaqueDecal, [0.105 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const backClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.054 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const backClasp = markNamedPart(makeMesh('sieve_back_clasp', backClaspGeo, matHardware));
  backClasp.position.set(0, L.footH + L.basketH * 0.50, -(L.rMid + 0.007 * S));
  animGroup.add(backClasp);
  backClaspGeo.dispose();

  const hangLoopGeo = new THREE.TorusGeometry(0.034 * S, 0.0075 * S, 8, 16);
  const hangLoop = markNamedPart(makeMesh('sieve_back_hang_loop', hangLoopGeo, matLeather));
  hangLoop.position.set(0, L.rimTopY - 0.018 * S, -(L.rOuterTop + 0.018 * S));
  hangLoop.rotation.x = 0.28;
  animGroup.add(hangLoop);
  hangLoopGeo.dispose();

  // 7. Hero Asymmetric Focal Accent: Hanging Brass Harvest Charm Lantern (Front-Right Rim)
  const charmAng = (-34 * Math.PI) / 180;
  const charmRimX = Math.sin(charmAng) * (L.rOuterTop + 0.018 * S);
  const charmRimZ = Math.cos(charmAng) * (L.rOuterTop + 0.018 * S);
  const charmMountY = L.rimTopY - 0.006 * S;
  const charmBodyY = charmMountY - 0.052 * S;

  const charmGroup = makeGroup('sieve_harvest_charm');
  animGroup.add(charmGroup);

  const charmRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
  const charmRing = makeMesh('sieve_charm_ring', charmRingGeo, matHardware);
  charmRing.position.set(charmRimX, charmMountY, charmRimZ);
  charmRing.rotation.y = charmAng;
  charmGroup.add(charmRing);
  charmRingGeo.dispose();

  makeStrutBetween(
    'sieve_charm_link',
    [charmRimX, charmMountY - 0.008 * S, charmRimZ],
    [charmRimX * 1.03, charmBodyY + 0.022 * S, charmRimZ * 1.03],
    0.0042 * S,
    matHardware,
    { embed: 0.006 * S, radialSeg: 6, parent: charmGroup }
  );

  const charmCapGeo = makeLatheProfile([
    [0, 0.028 * S],
    [0.014 * S, 0.024 * S],
    [0.022 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 12);
  const charmCap = makeMesh('sieve_charm_cap', charmCapGeo, matHardware);
  charmCap.position.set(charmRimX * 1.03, charmBodyY, charmRimZ * 1.03);
  charmGroup.add(charmCap);
  charmCapGeo.dispose();

  const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const charmGem = markNamedPart(makeMesh('sieve_charm_gem', charmGemGeo, matCharmGem, false));
  charmGem.position.set(charmRimX * 1.03, charmBodyY - 0.004 * S, charmRimZ * 1.03);
  charmGem.rotation.y = 0.45;
  charmGroup.add(charmGem);
  charmGemGeo.dispose();

  const charmBaseGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.018 * S, -0.022 * S],
    [0.010 * S, -0.032 * S],
    [0, -0.032 * S]
  ], 12);
  const charmBase = makeMesh('sieve_charm_base', charmBaseGeo, matHardware);
  charmBase.position.set(charmRimX * 1.03, charmBodyY, charmRimZ * 1.03);
  charmGroup.add(charmBase);
  charmBaseGeo.dispose();

  // 8. Optional Sifted Harvest Contents & Carved Wooden Grain Scoop
  if (L.hasHarvestContents) {
    const moundGeo = makeSmoothBlob(L.rInnerBot * 0.64, {
      wSeg: 14, hSeg: 10, amp: 0.085, freq: 3.1, scaleX: 1.06, scaleY: 0.34, scaleZ: 0.96, seed: 19
    });
    const grainMound = markNamedPart(makeMesh('sieve_harvest_mound', moundGeo, matGrain));
    grainMound.position.set(-0.028 * S, L.meshFloorY + 0.044 * S, 0.014 * S);
    animGroup.add(grainMound);
    moundGeo.dispose();

    const nuggetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.022 * S, 0)));
    const nuggetSpots = [
      [-0.08, 0.072, 0.04, 1.05],
      [0.02, 0.078, -0.05, 0.92],
      [-0.04, 0.086, -0.01, 1.12],
      [-0.12, 0.056, -0.06, 0.88],
      [0.05, 0.064, 0.07, 0.96]
    ];
    for (let ni = 0; ni < nuggetSpots.length; ni++) {
      const [nx, ny, nz, ns] = nuggetSpots[ni];
      const nug = makeMesh(`sieve_harvest_piece_${ni + 1}`, nuggetGeo, matNugget);
      nug.position.set(nx * S, L.meshFloorY + ny * S, nz * S);
      nug.scale.set(ns, ns * 0.82, ns * 0.94);
      nug.rotation.set(rand() * 1.8, rand() * 3.14, rand() * 1.4);
      animGroup.add(nug);
    }
    nuggetGeo.dispose();

    const scoopGroup = markNamedPart(makeGroup('sieve_wooden_scoop'));
    scoopGroup.position.set(0.082 * S, L.meshFloorY + 0.095 * S, 0.022 * S);
    scoopGroup.rotation.set(-0.24, -0.58, 0.42);
    animGroup.add(scoopGroup);

    const scoopBowlGeo = makeRecessedPanel(0.092 * S, 0.044 * S, 0.135 * S, 0.012 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' });
    const scoopBowl = makeMesh('sieve_scoop_bowl', scoopBowlGeo, matRimWood);
    scoopBowl.position.set(0, 0, -0.045 * S);
    scoopGroup.add(scoopBowl);
    scoopBowlGeo.dispose();

    const scoopHandleGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.012 * S, 0.04 * S],
      [0.016 * S, 0.11 * S],
      [0.011 * S, 0.14 * S],
      [0, 0.145 * S]
    ], 12);
    const scoopHandle = makeMesh('sieve_scoop_handle', scoopHandleGeo, matRimWood);
    scoopHandle.rotation.x = Math.PI * 0.5;
    scoopHandle.position.set(0, 0.004 * S, 0.012 * S);
    scoopGroup.add(scoopHandle);
    scoopHandleGeo.dispose();

    const ferruleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.018 * S, 12);
    const ferrule = makeMesh('sieve_scoop_ferrule', ferruleGeo, matHardware);
    ferrule.rotation.x = Math.PI * 0.5;
    ferrule.position.set(0, 0.004 * S, 0.022 * S);
    scoopGroup.add(ferrule);
    ferruleGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.meshFloorY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rimTopY + L.rRimTube, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [Math.sin(-charmAng) * (L.rOuterTop + 0.022 * S), L.rimTopY, Math.cos(-charmAng) * (L.rOuterTop + 0.022 * S)], [0, -charmAng, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sieve_basket',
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