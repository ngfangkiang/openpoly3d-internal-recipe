// Asset: arena_camp_brazier | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Stylized Arena Camp Brazier
export const meta = {
  id: 'arena_camp_brazier',
  name: 'Arena Camp Brazier',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'camp_landmark', 'customizable_colorway'],
  sceneTags: ['arena', 'camp', 'brazier', 'fire', 'iron', 'outdoor', 'prop', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    flame_fx: 'Center of coal bed for dynamic fire, sparks, or smoke VFX emitters',
    top_stack: 'Upper bowl rim center for cooking grates, cauldrons, or floating runes',
    slot_1: 'Side camp station spot beside the plinth for tools or fuel props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_arena',
      options: ['forged_arena', 'bronze_legion', 'frost_camp']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.95,
      max: 1.55,
      step: 0.05
    },
    legCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 4,
      step: 1
    },
    hasCampGear: {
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
      label: 'Forged Arena Brazier',
      values: { colorway: 'forged_arena', accentColor: '', brazierHeight: 1.25, legCount: 4, hasCampGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tripod Campfire',
      values: { colorway: 'frost_camp', accentColor: '', brazierHeight: 0.95, legCount: 3, hasCampGear: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Legion War Brazier',
      values: { colorway: 'bronze_legion', accentColor: '', brazierHeight: 1.55, legCount: 4, hasCampGear: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Ember Brazier',
      values: { colorway: 'forged_arena', accentColor: '#FF9E2C', brazierHeight: 1.30, legCount: 4, hasCampGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Tripod Beacon',
      values: { colorway: 'bronze_legion', accentColor: '#00E5FF', brazierHeight: 1.40, legCount: 3, hasCampGear: false, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'camp_canvas_tent',
    'forged_fire_poker_stand',
    'stacked_camp_firewood'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_arena', 'bronze_legion', 'frost_camp'], 'forged_arena');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 0.95, 1.55, 1.25);
  const legCount = clampInt(options.legCount, 3, 4, 4);
  const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, legCount, hasCampGear, nightMode, scale: scaleVal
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
    forged_arena:  { iron: '#3A414A', brass: '#D4A24C', stone: '#6E7580', wood: '#7D512D', leather: '#5A3A22', coal: '#25282E', ember: '#FF6B1A', flame: '#FF9E2C' },
    bronze_legion: { iron: '#4B3C33', brass: '#E2B452', stone: '#857A6D', wood: '#6E4726', leather: '#8C333B', coal: '#282422', ember: '#FF5E1A', flame: '#FFB338' },
    frost_camp:    { iron: '#424E5C', brass: '#B6C4D4', stone: '#7C8B99', wood: '#7A5B43', leather: '#3B566E', coal: '#222830', ember: '#38B6FF', flame: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_arena;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthH = 0.13 * S;
  const rPlinth = 0.42 * S;
  const waistY = totalH * 0.46;
  const rWaist = 0.16 * S;
  const bowlBotY = totalH * 0.64;
  const bowlH = 0.34 * S;
  const bowlTopY = bowlBotY + bowlH;
  const rBowlBot = 0.21 * S;
  const rBowlOuter = 0.44 * S;
  const rBowlInner = 0.37 * S;
  const innerFloorY = bowlBotY + 0.085 * S;
  const rLeg = 0.032 * S;
  const rLog = 0.048 * S;
  const rLogStack = 0.145 * S;
  const logStackX = -(rPlinth + rLogStack + 0.035 * S);
  const logStackZ = 0.12 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, waistY, rWaist,
    bowlBotY, bowlH, bowlTopY, rBowlBot, rBowlOuter, rBowlInner, innerFloorY,
    rLeg, rLog, rLogStack, logStackX, logStackZ,
    legCount, hasCampGear
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_brazier_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_brazier_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_brazier_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microKind: 'bark'
  });
  const matLeather = makeMat('mat_brazier_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microKind: 'leather'
  });
  const matCoal = makeMat('mat_brazier_coal', 'stone_mineral', {
    color: pal.coal, roughness: 0.90, metalness: 0.02,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex, roughness: 0.32, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_arena;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_wood) matByName.mat_brazier_wood.color.set(p.wood);
    if (matByName.mat_brazier_leather) matByName.mat_brazier_leather.color.set(p.leather);
    if (matByName.mat_brazier_coal) matByName.mat_brazier_coal.color.set(p.coal);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.55);
    }
    if (matByName.mat_brazier_flame) {
      matByName.mat_brazier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_brazier_flame, fHex, 0.65);
      setNightEmissive(matByName.mat_brazier_flame, fHex, 1.85);
    }
  });

  // 1. Stepped Octagonal Stone Plinth & Iron Rim
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.52],
    [L.rPlinth * 0.90, L.plinthH * 0.68],
    [L.rPlinth * 0.82, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('brazier_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.012 * S],
    [L.rPlinth * 0.72, L.plinthH - 0.012 * S],
    [L.rPlinth * 0.74, L.plinthH + 0.022 * S],
    [L.rPlinth * 0.66, L.plinthH + 0.030 * S],
    [0, L.plinthH + 0.024 * S]
  ], 8));
  const plinthRing = makeMesh('brazier_plinth_cap', plinthRingGeo, matIron);
  animGroup.add(plinthRing);
  plinthRingGeo.dispose();

  // 2. Central Waist Collar & Hanging Ash Pan
  const waistGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.waistY - 0.048 * S],
    [L.rWaist * 0.86, L.waistY - 0.048 * S],
    [L.rWaist * 1.06, L.waistY - 0.024 * S],
    [L.rWaist * 1.08, L.waistY + 0.024 * S],
    [L.rWaist * 0.86, L.waistY + 0.048 * S],
    [0, L.waistY + 0.048 * S]
  ], 16));
  const waistMesh = markNamedPart(makeMesh('brazier_waist_hub', waistGeo, matBrass));
  animGroup.add(waistMesh);
  waistGeo.dispose();

  const ashPanY = L.bowlBotY - 0.11 * S;
  const ashPanGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, ashPanY - 0.026 * S],
    [L.rBowlBot * 0.65, ashPanY - 0.020 * S],
    [L.rBowlBot * 0.92, ashPanY + 0.014 * S],
    [L.rBowlBot * 0.84, ashPanY + 0.022 * S],
    [L.rBowlBot * 0.60, ashPanY - 0.004 * S],
    [0, ashPanY - 0.008 * S]
  ], 16));
  const ashPanMesh = markNamedPart(makeMesh('brazier_ash_pan', ashPanGeo, matIron));
  animGroup.add(ashPanMesh);
  ashPanGeo.dispose();

  makeStrutBetween('brazier_center_post', [0, L.plinthH, 0], [0, L.bowlBotY + 0.02 * S, 0], [0.044 * S, 0.036 * S], matIron, {
    embed: 0.016 * S, radialSeg: 10, parent: animGroup
  });

  // 3. Sculpted Deep Fire Bowl & Upper Brass Band
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bowlBotY],
    [L.rBowlBot, L.bowlBotY + 0.015 * S],
    [L.rBowlOuter * 0.82, L.bowlBotY + L.bowlH * 0.34],
    [L.rBowlOuter * 0.98, L.bowlBotY + L.bowlH * 0.78],
    [L.rBowlOuter * 1.05, L.bowlTopY - 0.022 * S],
    [L.rBowlOuter * 1.03, L.bowlTopY + 0.010 * S],
    [L.rBowlInner * 1.02, L.bowlTopY + 0.010 * S],
    [L.rBowlInner * 0.96, L.bowlTopY - 0.032 * S],
    [L.rBowlInner * 0.74, L.bowlBotY + L.bowlH * 0.38],
    [L.rBowlBot * 0.72, L.innerFloorY],
    [0, L.innerFloorY]
  ], 20));
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const collarBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBowlOuter * 1.015, 0.024 * S, 10, 24));
  const collarBand = markNamedPart(makeMesh('brazier_rim_collar', collarBandGeo, matBrass));
  collarBand.rotation.x = Math.PI * 0.5;
  collarBand.position.set(0, L.bowlTopY - 0.045 * S, 0);
  animGroup.add(collarBand);
  collarBandGeo.dispose();

  // 4. Splayed Forged Legs, Claw Feet, Struts, Bowl Ribs & Oversized Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.055 * S, 0.135 * S, 0.014 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  const startAngle = L.legCount === 4 ? Math.PI * 0.25 : Math.PI * 0.1667;

  for (let i = 0; i < L.legCount; i++) {
    const ang = startAngle + (i * Math.PI * 2) / L.legCount;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const footR = L.rPlinth * 0.74;
    const footMesh = makeMesh(`brazier_foot_${i + 1}`, footGeo, matIron);
    footMesh.position.set(ca * footR, L.plinthH + 0.022 * S, sa * footR);
    footMesh.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(footMesh);

    const legPts = [
      [ca * footR, L.plinthH + 0.025 * S, sa * footR],
      [ca * (L.rPlinth * 0.56), L.plinthH + (L.waistY - L.plinthH) * 0.48, sa * (L.rPlinth * 0.56)],
      [ca * (L.rWaist * 0.96), L.waistY, sa * (L.rWaist * 0.96)],
      [ca * (L.rBowlOuter * 0.74), L.bowlBotY + L.bowlH * 0.24, sa * (L.rBowlOuter * 0.74)],
      [ca * (L.rBowlOuter * 1.02), L.bowlTopY - 0.042 * S, sa * (L.rBowlOuter * 1.02)],
      [ca * (L.rBowlOuter * 1.07), L.bowlTopY + 0.036 * S, sa * (L.rBowlOuter * 1.07)]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      legPts,
      [L.rLeg * 1.20, L.rLeg * 1.05, L.rLeg * 0.95, L.rLeg * 1.0, L.rLeg * 1.08, L.rLeg * 0.72],
      14, 8, { profile: 'round', capEnds: true }
    ));
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    makeStrutBetween(
      `brazier_ash_strut_${i + 1}`,
      [ca * (L.rWaist * 0.85), L.waistY + 0.02 * S, sa * (L.rWaist * 0.85)],
      [ca * (L.rBowlBot * 0.75), ashPanY, sa * (L.rBowlBot * 0.75)],
      [0.016 * S, 0.014 * S], matBrass,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const rivetTop = makeMesh(`brazier_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    rivetTop.position.set(ca * (L.rBowlOuter * 1.045), L.bowlTopY - 0.045 * S, sa * (L.rBowlOuter * 1.045));
    animGroup.add(rivetTop);

    const rivetWaist = makeMesh(`brazier_waist_rivet_${i + 1}`, rivetGeo, matIron);
    rivetWaist.position.set(ca * (L.rWaist * 1.08), L.waistY, sa * (L.rWaist * 1.08));
    animGroup.add(rivetWaist);
  }
  footGeo.dispose();
  rivetGeo.dispose();

  // 5. Side Forged Carry Rings & Front/Back Arena Crest Medallions
  const mountBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.068 * S, 0.068 * S, 0.012 * S, 1, 2.6));
  const ringGeo = new THREE.TorusGeometry(0.064 * S, 0.014 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`brazier_ring_boss_${tag}`, mountBossGeo, matBrass);
    boss.position.set(sx * (L.rBowlOuter * 0.94), L.bowlBotY + L.bowlH * 0.62, 0);
    animGroup.add(boss);

    const ring = markNamedPart(makeMesh(`brazier_carry_ring_${tag}`, ringGeo, matIron));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.22;
    ring.position.set(sx * (L.rBowlOuter * 0.99), L.bowlBotY + L.bowlH * 0.44, 0);
    animGroup.add(ring);
  }
  mountBossGeo.dispose();
  ringGeo.dispose();

  const matArenaCrest = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E8C56E';
    ctx2d.lineWidth = 12;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.70);
    ctx2d.lineTo(w * 0.70, h * 0.30);
    ctx2d.moveTo(w * 0.70, h * 0.70);
    ctx2d.lineTo(w * 0.30, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.22);
    ctx2d.quadraticCurveTo(w * 0.64, h * 0.48, w * 0.50, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.36, h * 0.48, w * 0.50, h * 0.22);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.175 * S, 0.036 * S, 0.022 * S, 2, 2.4));
  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const plaque = markNamedPart(makeMesh(`brazier_crest_${tag}`, plaqueGeo, matBrass));
    plaque.position.set(0, L.bowlBotY + L.bowlH * 0.58, sz * (L.rBowlOuter * 0.92));
    animGroup.add(plaque);
    mountSurfaceDecal(`brazier_crest_decal_${tag}`, plaque, matArenaCrest, [0.135 * S, 0.135 * S], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  plaqueGeo.dispose();

  // 6. Charcoal Bed, Ember Chunks, Crossed Charred Logs & Core Pivot Flame
  const coalGeo = makeFaceted(makeSmoothBlob(L.rBowlInner * 0.86, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.4, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 19
  }));
  const coalMound = markNamedPart(makeMesh('brazier_coal_bed', coalGeo, matCoal));
  coalMound.position.set(0, L.innerFloorY + 0.08 * S, 0);
  animGroup.add(coalMound);
  coalGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.044 * S, 0)));
  const emberCoords = [
    [-0.14, 0.05, 0.08], [0.13, 0.06, 0.06], [0.02, 0.08, -0.11],
    [-0.08, 0.07, -0.09], [0.09, 0.05, -0.06]
  ];
  for (const [ei, [ex, ey, ez]] of emberCoords.entries()) {
    const em = makeMesh(`brazier_ember_${ei + 1}`, emberGeo, matEmber, false);
    em.position.set(ex * S, L.innerFloorY + 0.11 * S + ey * S, ez * S);
    em.rotation.set(0.4 * ei, 0.9 * ei, 0.3 * ei);
    animGroup.add(em);
  }
  emberGeo.dispose();

  const bowlLogGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [[0, -0.22 * S, 0], [0.01 * S, 0, 0.01 * S], [0, 0.22 * S, 0]],
    [L.rLog * 0.95, L.rLog, L.rLog * 0.86],
    6, 8, { profile: 'round', capEnds: true }
  ));
  const bowlLogSpecs = [
    { pos: [-0.05 * S, L.bowlTopY - 0.02 * S, 0.04 * S], rot: [1.18, 0.35, 0.28] },
    { pos: [0.07 * S, L.bowlTopY - 0.01 * S, -0.03 * S], rot: [-1.15, -0.45, 0.42] },
    { pos: [0.01 * S, L.bowlTopY + 0.01 * S, 0.02 * S], rot: [0.95, 1.85, -0.35] }
  ];
  for (const [li, spec] of bowlLogSpecs.entries()) {
    const log = makeMesh(`brazier_char_log_${li + 1}`, bowlLogGeo, matWood);
    log.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
    log.rotation.set(spec.rot[0] + (rand() - 0.5) * 0.08, spec.rot[1], spec.rot[2]);
    animGroup.add(log);
  }
  bowlLogGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bowlTopY + 0.02 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 1.8 }
  }));

  const flameMainGeo = makeLatheProfile([
    [0, 0],
    [0.115 * S, 0.03 * S],
    [0.132 * S, 0.11 * S],
    [0.086 * S, 0.23 * S],
    [0.036 * S, 0.33 * S],
    [0, 0.39 * S]
  ], 12);
  const flameMain = markNamedPart(makeMesh('brazier_flame_core', flameMainGeo, matFlame, false));
  corePivot.add(flameMain);
  flameMainGeo.dispose();

  const flameTongueGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0.02 * S],
    [0.078 * S, 0.09 * S],
    [0.044 * S, 0.19 * S],
    [0, 0.26 * S]
  ], 10);
  for (const [fi, fx, fz, rx, rz] of [[1, -0.085, 0.055, 0.14, 0.18], [2, 0.090, -0.040, -0.12, -0.16]]) {
    const tongue = makeMesh(`brazier_flame_tongue_${fi}`, flameTongueGeo, matEmber, false);
    tongue.position.set(fx * S, -0.01 * S, fz * S);
    tongue.rotation.set(rx, fi * 1.1, rz);
    corePivot.add(tongue);
  }
  flameTongueGeo.dispose();

  // 7. Optional Asymmetric Camp Gear: Side Fire Poker & Stacked Ground Firewood Bundle
  let campLogGroup = null;
  if (L.hasCampGear) {
    const hookX = L.rBowlOuter * 1.02;
    const hookY = L.bowlTopY - 0.10 * S;
    const hookZ = 0.18 * S;
    makeStrutBetween('camp_poker_hook', [hookX - 0.05 * S, hookY, hookZ - 0.03 * S], [hookX + 0.05 * S, hookY, hookZ + 0.02 * S], [0.014 * S, 0.012 * S], matBrass, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });

    const pokerLen = Math.min(0.76 * S, hookY - 0.06 * S);
    const pokerShaftGeo = makeLatheProfile([
      [0, -pokerLen],
      [0.014 * S, -pokerLen + 0.04 * S],
      [0.011 * S, -0.14 * S],
      [0.018 * S, -0.12 * S],
      [0.016 * S, 0],
      [0, 0.012 * S]
    ], 8);
    const pokerMesh = markNamedPart(makeMesh('camp_fire_poker', pokerShaftGeo, matIron));
    pokerMesh.position.set(hookX + 0.045 * S, hookY, hookZ + 0.02 * S);
    pokerMesh.rotation.z = -0.05;
    animGroup.add(pokerMesh);
    pokerShaftGeo.dispose();

    const pokerGripGeo = makeLatheProfile([
      [0, -0.12 * S],
      [0.021 * S, -0.11 * S],
      [0.021 * S, -0.01 * S],
      [0, 0]
    ], 10);
    const pokerGrip = makeMesh('camp_poker_grip', pokerGripGeo, matLeather);
    pokerGrip.position.set(hookX + 0.045 * S, hookY, hookZ + 0.02 * S);
    pokerGrip.rotation.z = -0.05;
    animGroup.add(pokerGrip);
    pokerGripGeo.dispose();

    campLogGroup = new THREE.Group();
    campLogGroup.name = 'camp_firewood_bundle';
    const stackLen = 0.42 * S;
    const groundLogGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -stackLen * 0.5],
      [L.rLog, -stackLen * 0.46],
      [L.rLog * 0.96, 0],
      [L.rLog * 1.02, stackLen * 0.46],
      [0, stackLen * 0.5]
    ], 10));
    const pyCoords = [
      [-L.rLog * 1.04, L.rLog],
      [L.rLog * 1.04, L.rLog],
      [0, L.rLog + L.rLog * Math.sqrt(3)]
    ];
    for (const [gi, [lx, ly]] of pyCoords.entries()) {
      const gLog = makeMesh(`camp_ground_log_${gi + 1}`, groundLogGeo, matWood);
      gLog.rotation.x = Math.PI * 0.5;
      gLog.rotation.z = (rand() - 0.5) * 0.05;
      gLog.position.set(L.logStackX + lx, ly, L.logStackZ);
      campLogGroup.add(gLog);
    }
    groundLogGeo.dispose();

    const strapPts = [
      [L.logStackX - L.rLog * 2.05, L.rLog * 0.85, 0],
      [L.logStackX - L.rLog * 1.15, L.rLog * 3.05, 0],
      [L.logStackX + L.rLog * 1.15, L.rLog * 3.05, 0],
      [L.logStackX + L.rLog * 2.05, L.rLog * 0.85, 0],
      [L.logStackX, L.rLog * 0.14, 0]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 16, 6, { closed: true, profile: 'strap' });
    for (const [si, szOff] of [[1, -0.11 * S], [2, 0.11 * S]]) {
      const strap = makeMesh(`camp_log_strap_${si}`, strapGeo, matLeather);
      strap.position.set(0, 0, L.logStackZ + szOff);
      campLogGroup.add(strap);
    }
    strapGeo.dispose();
    animGroup.add(campLogGroup);
  }

  // 8. Standard Sockets & Colliders
  addSocket('flame_fx', corePivot, [0, 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.bowlTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.logStackX, 0.0, L.logStackZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider([plinthMesh, bowlMesh, waistMesh], {
    name: 'col_brazier_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (campLogGroup) {
    addAutoCollider(campLogGroup, {
      name: 'col_camp_logs',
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