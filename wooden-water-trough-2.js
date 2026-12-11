// Asset: wooden_water_trough | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow planked wooden water trough on heavy timber trestle skids with iron binding hoops, brass drain plug, optional timber spout post + hanging camp lantern + side bucket + ladle.
export const meta = {
  id: 'wooden_water_trough',
  name: 'Wooden Water Trough',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'water_source', 'camp_fixture', 'customizable_colorway'],
  sceneTags: ['water', 'trough', 'wooden', 'camp', 'ranch', 'farm', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the water basin for drinking VFX, ripples, or floating props',
    top_stack: 'Right-end timber rim anchor for resting a dipper, mug, or small lantern',
    slot_1: 'Ground spot beside the right end of the trough for a bucket or feed sack'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'redwood_ranch', 'mossy_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    troughLength: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.10,
      max: 2.00,
      step: 0.10
    },
    waterLevel: {
      type: 'number',
      group: 'state',
      default: 0.78,
      min: 0.0,
      max: 0.95,
      step: 0.05
    },
    hasSpoutAndBucket: {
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
      label: 'Weathered Oak Camp Trough',
      values: { colorway: 'weathered_oak', accentColor: '', troughLength: 1.50, waterLevel: 0.78, hasSpoutAndBucket: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dry Cedar Trough',
      values: { colorway: 'mossy_cedar', accentColor: '', troughLength: 1.10, waterLevel: 0.0, hasSpoutAndBucket: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Redwood Ranch Trough',
      values: { colorway: 'redwood_ranch', accentColor: '', troughLength: 2.00, waterLevel: 0.90, hasSpoutAndBucket: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Trough',
      values: { colorway: 'weathered_oak', accentColor: '#FF9E2C', troughLength: 1.60, waterLevel: 0.82, hasSpoutAndBucket: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Standalone Basin',
      values: { colorway: 'redwood_ranch', accentColor: '#56A846', troughLength: 1.80, waterLevel: 0.65, hasSpoutAndBucket: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_water_bucket',
    'camp_hand_water_pump',
    'wooden_hitching_post',
    'hay_bale_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'redwood_ranch', 'mossy_cedar'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const troughLength = clamp(options.troughLength, 1.10, 2.00, 1.50);
  const waterLevel = clamp(options.waterLevel, 0.0, 0.95, 0.78);
  const hasSpoutAndBucket = options.hasSpoutAndBucket !== undefined ? Boolean(options.hasSpoutAndBucket) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, troughLength, waterLevel, hasSpoutAndBucket, nightMode, scale: scaleVal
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
    weathered_oak: {
      wood: '#9A6B42', woodDark: '#6C4728', stone: '#7C828A',
      iron: '#3A414A', brass: '#D4A24C', water: '#46A6C8', leaf: '#56A846', glow: '#FF9E2C'
    },
    redwood_ranch: {
      wood: '#8F4C32', woodDark: '#5E2E1D', stone: '#877E74',
      iron: '#383B42', brass: '#E0AE52', water: '#3E9BC2', leaf: '#64AD44', glow: '#FFB347'
    },
    mossy_cedar: {
      wood: '#7E6B4B', woodDark: '#544630', stone: '#6E7970',
      iron: '#343D44', brass: '#C79B4B', water: '#3B9E9C', leaf: '#47944C', glow: '#7FE8A6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.38);
  const troughW = troughLength * S;
  const troughD = 0.64 * S;
  const troughH = 0.44 * S;
  const wallThick = 0.052 * S;
  const skidH = 0.072 * S;
  const legH = 0.24 * S;
  const basinBotY = legH;
  const basinTopY = legH + troughH;
  const innerW = troughW - wallThick * 2;
  const innerD = troughD - wallThick * 2;
  const innerFloorY = basinBotY + 0.068 * S;
  const trestleX = troughW * 0.34;
  const postW = 0.125 * S;
  const postX = -(troughW * 0.5 + postW * 0.62);
  const postH = basinTopY + 0.58 * S;
  const rBucket = 0.142 * S;
  const bucketH = 0.27 * S;
  const bucketX = troughW * 0.5 + rBucket + 0.065 * S;
  const bucketZ = troughD * 0.20;
  const waterY = innerFloorY + (troughH - 0.095 * S) * waterLevel;

  const L = strictLayout({
    S, smooth, troughW, troughD, troughH, wallThick, skidH, legH,
    basinBotY, basinTopY, innerW, innerD, innerFloorY, trestleX,
    postW, postX, postH, rBucket, bucketH, bucketX, bucketZ, waterY
  });

  const matWood = makeMat('mat_trough_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_trough_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_trough_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_trough_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_trough_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matWater = makeMat('mat_trough_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.16,
    clearcoat: 0.85, clearcoatRoughness: 0.10, surfaceFinish: 'glossy'
  });
  const matLeaf = makeMat('mat_trough_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.54, metalness: 0.02
  });
  const matGlow = makeMat('mat_trough_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_trough_wood) matByName.mat_trough_wood.color.set(p.wood);
    if (matByName.mat_trough_wood_dark) matByName.mat_trough_wood_dark.color.set(p.woodDark);
    if (matByName.mat_trough_stone) matByName.mat_trough_stone.color.set(p.stone);
    if (matByName.mat_trough_iron) matByName.mat_trough_iron.color.set(p.iron);
    if (matByName.mat_trough_brass) matByName.mat_trough_brass.color.set(p.brass);
    if (matByName.mat_trough_water) matByName.mat_trough_water.color.set(p.water);
    if (matByName.mat_trough_leaf) matByName.mat_trough_leaf.color.set(p.leaf);
    if (matByName.mat_trough_glow) {
      matByName.mat_trough_glow.color.set(gHex);
      setDayEmissive(matByName.mat_trough_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_trough_glow, gHex, 1.55);
    }
  });

  // 1. Heavy Timber Trestle Base (Skids, Leg Blocks, Cradles & Cross Stretcher)
  const skidGeo = makeRoundedBox(0.115 * S, L.skidH, L.troughD * 1.08, 0.015 * S, { segments: 2, smoothness: L.smooth });
  const legBlockGeo = makeRoundedBox(0.092 * S, L.legH - L.skidH + 0.036 * S, 0.125 * S, 0.012 * S, { segments: 2, smoothness: L.smooth, taper: 0.90 });
  const saddleGeo = makeRoundedBox(0.105 * S, 0.056 * S, L.troughD * 0.96, 0.012 * S, { segments: 2, smoothness: L.smooth });

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const xPos = sx * L.trestleX;

    const skid = markNamedPart(makeMesh(`trough_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(xPos, L.skidH * 0.5, 0);
    animGroup.add(skid);

    const saddle = makeMesh(`trough_saddle_${tag}`, saddleGeo, matWoodDark);
    saddle.position.set(xPos, L.basinBotY - 0.018 * S, 0);
    animGroup.add(saddle);

    for (const sz of [-1, 1]) {
      const leg = makeMesh(`trough_leg_${tag}_${sz > 0 ? 'f' : 'b'}`, legBlockGeo, matWood);
      leg.position.set(xPos, L.skidH + (L.legH - L.skidH) * 0.5, sz * L.troughD * 0.30);
      animGroup.add(leg);
    }
  }
  skidGeo.dispose(); legBlockGeo.dispose(); saddleGeo.dispose();

  const stretcherGeo = makeRoundedBox(L.trestleX * 2 + 0.22 * S, 0.068 * S, 0.072 * S, 0.011 * S, { segments: 2, smoothness: L.smooth });
  const stretcher = markNamedPart(makeMesh('trough_stretcher', stretcherGeo, matWoodDark));
  stretcher.position.set(0, L.skidH + 0.062 * S, 0);
  animGroup.add(stretcher);
  stretcherGeo.dispose();

  const pegGeo = makeRoundedBox(0.022 * S, 0.095 * S, 0.028 * S, 0.005 * S, { segments: 1, smoothness: 2.5, taper: 0.78 });
  for (const sx of [-1, 1]) {
    const peg = makeMesh(`trough_wedge_peg_${sx < 0 ? 'l' : 'r'}`, pegGeo, matWood);
    peg.position.set(sx * (L.trestleX + 0.076 * S), L.skidH + 0.068 * S, 0);
    peg.rotation.z = sx * 0.14;
    animGroup.add(peg);
  }
  pegGeo.dispose();

  // 2. Hollow Concave Wooden Basin + Exterior Stave Planks + Rim Caps
  const basinGeo = makeRecessedPanel(
    L.troughW, L.troughH, L.troughD,
    L.wallThick, L.troughH - 0.068 * S, 0.014 * S,
    { upAxis: '+y' }
  );
  const basinMesh = markNamedPart(makeMesh('trough_basin', basinGeo, matWood));
  basinMesh.position.set(0, L.basinBotY + L.troughH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const plankH = (L.troughH - 0.055 * S) / 3;
  const sidePlankGeo = makeRoundedBox(L.troughW - 0.024 * S, plankH * 0.86, 0.022 * S, 0.007 * S, { segments: 2, smoothness: L.smooth });
  const endPlankGeo = makeRoundedBox(0.022 * S, plankH * 0.86, L.troughD - 0.024 * S, 0.007 * S, { segments: 2, smoothness: L.smooth });

  for (let row = 0; row < 3; row++) {
    const py = L.basinBotY + 0.032 * S + plankH * (row + 0.5);
    const useDark = row === 0;
    const pMat = useDark ? matWoodDark : matWood;
    for (const sz of [-1, 1]) {
      const plank = makeMesh(`trough_plank_${sz > 0 ? 'f' : 'b'}_${row + 1}`, sidePlankGeo, pMat);
      plank.position.set(0, py, sz * (L.troughD * 0.5 + 0.005 * S));
      plank.rotation.z = (rand() - 0.5) * 0.012;
      animGroup.add(plank);
    }
    for (const sx of [-1, 1]) {
      const ePlank = makeMesh(`trough_end_plank_${sx < 0 ? 'l' : 'r'}_${row + 1}`, endPlankGeo, pMat);
      ePlank.position.set(sx * (L.troughW * 0.5 + 0.005 * S), py, 0);
      ePlank.rotation.x = (rand() - 0.5) * 0.012;
      animGroup.add(ePlank);
    }
  }
  sidePlankGeo.dispose(); endPlankGeo.dispose();

  const rimLongGeo = makeRoundedBox(L.troughW + 0.036 * S, 0.038 * S, L.wallThick + 0.024 * S, 0.010 * S, { segments: 2, smoothness: L.smooth });
  const rimShortGeo = makeRoundedBox(L.wallThick + 0.022 * S, 0.032 * S, L.innerD - 0.008 * S, 0.009 * S, { segments: 2, smoothness: L.smooth });
  for (const sz of [-1, 1]) {
    const rimL = makeMesh(`trough_rim_${sz > 0 ? 'f' : 'b'}`, rimLongGeo, matWoodDark);
    rimL.position.set(0, L.basinTopY + 0.010 * S, sz * (L.troughD * 0.5 - L.wallThick * 0.42));
    animGroup.add(rimL);
  }
  for (const sx of [-1, 1]) {
    const rimS = makeMesh(`trough_rim_${sx < 0 ? 'l' : 'r'}`, rimShortGeo, matWoodDark);
    rimS.position.set(sx * (L.troughW * 0.5 - L.wallThick * 0.42), L.basinTopY + 0.006 * S, 0);
    animGroup.add(rimS);
  }
  rimLongGeo.dispose(); rimShortGeo.dispose();

  // 3. Forged Iron Binding Straps, Corner Brackets, Rivets, Drain Plug & Front Nameplate
  const strapVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.troughH - 0.020 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const strapBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, L.troughD + 0.036 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.troughH - 0.035 * S, 0.046 * S, 0.009 * S, { segments: 1, smoothness: 2.6 }));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const bx = sx * L.trestleX;

    const botStrap = makeMesh(`trough_band_bot_${tag}`, strapBotGeo, matIron);
    botStrap.position.set(bx, L.basinBotY - 0.004 * S, 0);
    animGroup.add(botStrap);

    for (const sz of [-1, 1]) {
      const vStrap = markNamedPart(makeMesh(`trough_band_${tag}_${sz > 0 ? 'f' : 'b'}`, strapVertGeo, matIron));
      vStrap.position.set(bx, L.basinBotY + L.troughH * 0.5, sz * (L.troughD * 0.5 + 0.015 * S));
      animGroup.add(vStrap);

      for (const ry of [0.22, 0.78]) {
        const riv = makeMesh(`trough_band_rivet_${tag}_${sz > 0 ? 'f' : 'b'}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(bx, L.basinBotY + L.troughH * ry, sz * (L.troughD * 0.5 + 0.026 * S));
        animGroup.add(riv);
      }

      const corner = makeMesh(`trough_corner_${tag}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      corner.position.set(sx * (L.troughW * 0.5 + 0.002 * S), L.basinBotY + L.troughH * 0.5, sz * (L.troughD * 0.5 + 0.002 * S));
      animGroup.add(corner);
    }
  }
  strapVertGeo.dispose(); strapBotGeo.dispose(); cornerBracketGeo.dispose(); rivetGeo.dispose();

  // Front Wooden Crest Plaque + Carved Decal + Small Brass Marker Gem
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.125 * S, 0.028 * S, 0.008 * S, { segments: 2, smoothness: L.smooth }));
  const plaqueMesh = markNamedPart(makeMesh('trough_nameplate', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(0, L.basinBotY + L.troughH * 0.52, L.troughD * 0.5 + 0.022 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_trough_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8C684';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH WATER', w * 0.5, h * 0.44, w - 44);
    ctx2d.strokeStyle = '#7EC4DC';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.36, h * 0.62, w * 0.50, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.64, h * 0.82, w * 0.78, h * 0.72);
    ctx2d.stroke();
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.14 });
  mountSurfaceDecal('trough_plaque_art', plaqueMesh, matPlaqueDecal, [0.25 * S, 0.095 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const markerGemGeo = new THREE.OctahedronGeometry(0.015 * S, 0);
  const plaqueGem = makeMesh('trough_plaque_gem', markerGemGeo, matGlow, false);
  plaqueGem.position.set(0, L.basinBotY + L.troughH * 0.52 + 0.068 * S, L.troughD * 0.5 + 0.032 * S);
  animGroup.add(plaqueGem);
  markerGemGeo.dispose();

  // Brass Drain Plug (Front-Right Lower Wall)
  const drainFlangeGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.012 * S], [0.022 * S, 0.018 * S],
    [0.024 * S, 0.044 * S], [0.016 * S, 0.052 * S], [0, 0.052 * S]
  ], 14);
  const drainPlug = markNamedPart(makeMesh('trough_drain_plug', drainFlangeGeo, matBrass));
  drainPlug.rotation.x = Math.PI * 0.5;
  drainPlug.position.set(L.troughW * 0.20, L.basinBotY + 0.085 * S, L.troughD * 0.5 + 0.010 * S);
  animGroup.add(drainPlug);
  drainFlangeGeo.dispose();

  // 4. Glossy Stylized Water Surface, Ripple Decal & Floating Leaves
  if (waterLevel > 0.05) {
    const waterGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.024 * S, L.innerD - 0.014 * S, 0.008 * S, { segments: 2, smoothness: 2.5 });
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterY - 0.012 * S, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const matRippleDecal = makeCanvasDecal('mat_water_ripples', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      const cx = w * 0.24;
      const cy = h * 0.50;
      for (let i = 1; i <= 4; i++) {
        ctx2d.strokeStyle = `rgba(235, 252, 255, ${0.58 - i * 0.11})`;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.ellipse(cx, cy, i * 26, i * 18, 0, 0, Math.PI * 2);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = 'rgba(235, 252, 255, 0.34)';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.70, h * 0.44, 48, 22, -0.15, 0, Math.PI * 2);
      ctx2d.stroke();
    }, { width: 256, height: 128, roughness: 0.12, metalness: 0.08 });
    mountSurfaceDecal('water_ripple_art', waterMesh, matRippleDecal, [L.innerW * 0.88, L.innerD * 0.82], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const leafPts = [[0, -0.042 * S], [0.028 * S, -0.012 * S], [0.024 * S, 0.026 * S], [0, 0.048 * S], [-0.024 * S, 0.026 * S], [-0.028 * S, -0.012 * S]];
    const leafGeo = makeBeveledExtrude(leafPts, 0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 });
    for (const [li, lx, lz, lyaw] of [[1, 0.22, -0.06, 0.5], [2, 0.34, 0.09, 2.1], [3, -0.08, 0.12, -1.2]]) {
      const leaf = makeMesh(`water_leaf_${li}`, leafGeo, matLeaf, false);
      leaf.position.set(lx * S, L.waterY + 0.006 * S, lz * S);
      leaf.rotation.y = lyaw;
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  // 5. Optional Asymmetric Spout Post, Brass Spigot, Hanging Camp Lantern, Dipper Ladle & Side Bucket
  let postMesh = null;
  if (hasSpoutAndBucket) {
    const plinthGeo = makeRoundedBox(L.postW * 1.48, 0.095 * S, L.postW * 1.48, 0.016 * S, { segments: 2, smoothness: L.smooth, taper: 0.88 });
    const postPlinth = makeMesh('spout_post_plinth', plinthGeo, matStone);
    postPlinth.position.set(L.postX, 0.0475 * S, 0);
    animGroup.add(postPlinth);
    plinthGeo.dispose();

    const postGeo = makeRoundedBox(L.postW, L.postH, L.postW, 0.016 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 });
    postMesh = markNamedPart(makeMesh('spout_post', postGeo, matWoodDark));
    postMesh.position.set(L.postX, L.postH * 0.5, 0);
    animGroup.add(postMesh);
    postGeo.dispose();

    const postCapGeo = makeRoundedBox(L.postW * 1.24, 0.042 * S, L.postW * 1.24, 0.010 * S, { segments: 2, smoothness: L.smooth, taper: 0.80 });
    const postCap = makeMesh('spout_post_cap', postCapGeo, matWood);
    postCap.position.set(L.postX, L.postH + 0.014 * S, 0);
    animGroup.add(postCap);
    postCapGeo.dispose();

    // Twin iron mounting brackets physically bridging post to trough left wall
    for (const [bi, by] of [[1, L.basinBotY + 0.12 * S], [2, L.basinTopY - 0.10 * S]]) {
      makeStrutBetween(`spout_post_brace_${bi}`, [L.postX, by, 0], [-L.troughW * 0.5 + 0.02 * S, by, 0], 0.018 * S, matIron, {
        embed: 0.018 * S, radialSeg: 8, parent: animGroup
      });
    }

    // Brass Spout Pipe & Curved Nozzle
    const spoutBaseY = L.basinTopY + 0.24 * S;
    const spoutPts = [
      [L.postX, spoutBaseY, 0],
      [L.postX + 0.14 * S, spoutBaseY, 0],
      [L.postX + 0.26 * S, spoutBaseY - 0.02 * S, 0],
      [L.postX + 0.30 * S, spoutBaseY - 0.085 * S, 0]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.026 * S, 0.024 * S, 0.022 * S, 0.019 * S], 14, 10, { capEnds: true });
    const spoutMesh = markNamedPart(makeMesh('spout_pipe', spoutGeo, matBrass));
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    const spoutCollarGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.042 * S, 0.016 * S], [0.032 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const spoutCollar = makeMesh('spout_collar', spoutCollarGeo, matIron);
    spoutCollar.rotation.z = -Math.PI * 0.5;
    spoutCollar.position.set(L.postX + L.postW * 0.44, spoutBaseY, 0);
    animGroup.add(spoutCollar);
    spoutCollarGeo.dispose();

    // Valve Handle Wheel on Front (+Z) of Post
    const valveStem = makeStrutBetween('valve_stem', [L.postX, spoutBaseY, 0], [L.postX, spoutBaseY, L.postW * 0.5 + 0.055 * S], 0.011 * S, matBrass, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });
    const wheelRimGeo = new THREE.TorusGeometry(0.052 * S, 0.010 * S, 8, 16);
    const valveWheel = markNamedPart(makeMesh('valve_wheel', wheelRimGeo, matBrass));
    valveWheel.position.set(L.postX, spoutBaseY, L.postW * 0.5 + 0.058 * S);
    animGroup.add(valveWheel);
    wheelRimGeo.dispose();

    for (let si = 0; si < 4; si++) {
      const ang = (si * Math.PI) * 0.5;
      makeStrutBetween(
        `valve_spoke_${si + 1}`,
        [L.postX, spoutBaseY, L.postW * 0.5 + 0.058 * S],
        [L.postX + Math.cos(ang) * 0.048 * S, spoutBaseY + Math.sin(ang) * 0.048 * S, L.postW * 0.5 + 0.058 * S],
        0.006 * S, matIron, { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Flowing Water Stream Arc into Basin when Filled
    if (waterLevel > 0.05) {
      const tipX = L.postX + 0.30 * S;
      const tipY = spoutBaseY - 0.08 * S;
      const streamPts = [
        [tipX, tipY, 0],
        [tipX + 0.025 * S, (tipY + L.waterY) * 0.55, 0],
        [tipX + 0.045 * S, L.waterY - 0.010 * S, 0]
      ];
      const streamGeo = makeTaperedTube(streamPts, [0.013 * S, 0.016 * S, 0.022 * S], 10, 8, { capEnds: true });
      const streamMesh = makeMesh('spout_water_stream', streamGeo, matWater, false);
      animGroup.add(streamMesh);
      streamGeo.dispose();
    }

    // Hanging Brass Camp Lantern on Post Arm (Hero Night Emissive Anchor)
    const armY = L.postH - 0.08 * S;
    const lanternX = L.postX;
    const lanternZ = L.postW * 0.5 + 0.14 * S;
    makeStrutBetween('lantern_arm_top', [L.postX, armY, 0], [lanternX, armY, lanternZ], 0.012 * S, matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('lantern_arm_brace', [L.postX, armY - 0.12 * S, L.postW * 0.40], [lanternX, armY, lanternZ * 0.65], 0.009 * S, matIron, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });

    const lanternTopY = armY - 0.065 * S;
    makeStrutBetween('lantern_chain', [lanternX, armY, lanternZ], [lanternX, lanternTopY, lanternZ], 0.007 * S, matIron, {
      embed: 0.010 * S, radialSeg: 6, parent: animGroup
    });

    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.068 * S, 0.014 * S], [0.036 * S, 0.042 * S], [0.018 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('camp_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(lanternX, lanternTopY - 0.048 * S, lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternCoreGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.052 * S, 0.052 * S], [0.044 * S, 0.105 * S], [0, 0.105 * S]
    ], 12);
    const lanternCore = markNamedPart(makeMesh('camp_lantern_core', lanternCoreGeo, matGlow, false));
    lanternCore.position.set(lanternX, lanternTopY - 0.150 * S, lanternZ);
    animGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.062 * S, 0.018 * S], [0.048 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const lanternBase = makeMesh('camp_lantern_base', lanternBaseGeo, matIron);
    lanternBase.position.set(lanternX, lanternTopY - 0.172 * S, lanternZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    // Wooden Dipper Ladle Resting Across Right End Rim
    const ladleX = L.troughW * 0.5 - L.wallThick * 0.55;
    const ladleCupGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.064 * S, 0.056 * S], [0.054 * S, 0.060 * S],
      [0.046 * S, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const ladleCup = markNamedPart(makeMesh('wooden_ladle_cup', ladleCupGeo, matWood));
    ladleCup.position.set(ladleX - 0.02 * S, L.basinTopY + 0.024 * S, -0.05 * S);
    animGroup.add(ladleCup);
    ladleCupGeo.dispose();

    makeStrutBetween(
      'wooden_ladle_handle',
      [ladleX - 0.02 * S, L.basinTopY + 0.064 * S, -0.01 * S],
      [ladleX + 0.03 * S, L.basinTopY + 0.042 * S, 0.20 * S],
      [0.010 * S, 0.013 * S], matWoodDark,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    // Side Wooden Bucket (Ground-Seated, Sum-of-Radii Spaced Clear of Trough)
    const bucketGeo = makeLatheProfile([
      [0, 0], [L.rBucket * 0.80, 0], [L.rBucket, L.bucketH],
      [L.rBucket * 0.88, L.bucketH], [L.rBucket * 0.72, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const bucketMesh = markNamedPart(makeMesh('side_wooden_bucket', bucketGeo, matWood));
    bucketMesh.position.set(L.bucketX, 0, L.bucketZ);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    for (const [hi, hy, hr] of [[1, L.bucketH * 0.26, L.rBucket * 0.86], [2, L.bucketH * 0.74, L.rBucket * 0.96]]) {
      const hoopGeo = new THREE.TorusGeometry(hr, 0.008 * S, 8, 18);
      const hoop = makeMesh(`bucket_hoop_${hi}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(L.bucketX, hy, L.bucketZ);
      animGroup.add(hoop);
      hoopGeo.dispose();
    }

    const bailPts = [
      [L.bucketX - L.rBucket * 0.95, L.bucketH - 0.02 * S, L.bucketZ],
      [L.bucketX - L.rBucket * 0.72, L.bucketH + 0.11 * S, L.bucketZ + 0.03 * S],
      [L.bucketX, L.bucketH + 0.155 * S, L.bucketZ + 0.04 * S],
      [L.bucketX + L.rBucket * 0.72, L.bucketH + 0.11 * S, L.bucketZ + 0.03 * S],
      [L.bucketX + L.rBucket * 0.95, L.bucketH - 0.02 * S, L.bucketZ]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.007 * S, 14, 8, { capEnds: true });
    const bailMesh = makeMesh('bucket_handle_bail', bailGeo, matIron);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    if (waterLevel > 0.05) {
      const bWaterGeo = makeLatheProfile([
        [0, 0], [L.rBucket * 0.84, 0], [L.rBucket * 0.84, 0.014 * S], [0, 0.014 * S]
      ], 14);
      const bWater = makeMesh('bucket_water_fill', bWaterGeo, matWater, false);
      bWater.position.set(L.bucketX, L.bucketH * 0.76, L.bucketZ);
      animGroup.add(bWater);
      bWaterGeo.dispose();
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, waterLevel > 0.05 ? L.waterY : L.innerFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.troughW * 0.5 - L.wallThick * 0.5, L.basinTopY + 0.028 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bucketX, 0, L.bucketZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(basinMesh, {
    name: 'col_trough_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (postMesh) {
    addAutoCollider(postMesh, {
      name: 'col_spout_post',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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