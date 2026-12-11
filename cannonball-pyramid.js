// Asset: cannonball_pyramid | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy timber naval shot garland cradle + analytically packed square cannonball pyramid + chocked spare shot & coiled hemp rope.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'cannonball_pyramid',
  name: 'Cannonball Pyramid',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_prop', 'ammo_cache', 'customizable_colorway'],
  sceneTags: ['cannonball', 'pyramid', 'ordnance', 'pirate', 'naval', 'fortress', 'ammo', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex point above the top cannonball for status markers or small VFX',
    slot_1: 'Front-right deck slot beside the shot cradle for a loose ball, torch, or powder keg',
    slot_2: 'Front-left deck slot beside the shot cradle for a rammer, bucket, or ammo pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'naval_iron',
      options: ['naval_iron', 'fortress_bronze', 'heated_shot']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    ballRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.115,
      min: 0.085,
      max: 0.145,
      step: 0.01
    },
    hasDeckProps: {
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
      label: 'Naval 3-Tier Shot Pyramid',
      values: { colorway: 'naval_iron', accentColor: '', tierCount: 3, ballRadius: 0.115, hasDeckProps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Tier Deck Rack',
      values: { colorway: 'naval_iron', accentColor: '', tierCount: 2, ballRadius: 0.095, hasDeckProps: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Fortress 4-Tier Stack',
      values: { colorway: 'fortress_bronze', accentColor: '', tierCount: 4, ballRadius: 0.135, hasDeckProps: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Heated Shot Brazier Night',
      values: { colorway: 'heated_shot', accentColor: '#FF6B1A', tierCount: 3, ballRadius: 0.125, hasDeckProps: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Heavy Siege 2-Tier Bronze',
      values: { colorway: 'fortress_bronze', accentColor: '#00E5FF', tierCount: 2, ballRadius: 0.145, hasDeckProps: true, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'black_powder_keg_cluster',
    'naval_deck_cannon',
    'wooden_ammo_supply_crate',
    'iron_shot_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['naval_iron', 'fortress_bronze', 'heated_shot'], 'naval_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const ballRadius = clamp(options.ballRadius, 0.085, 0.145, 0.115);
  const hasDeckProps = options.hasDeckProps !== undefined ? Boolean(options.hasDeckProps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierCount, ballRadius, hasDeckProps, nightMode, scale: scaleVal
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
    naval_iron:      { wood: '#875933', shot: '#3B424C', strap: '#2A3038', brass: '#D4A24C', rope: '#C7A672', ember: '#FF9E2C' },
    fortress_bronze: { wood: '#6B4426', shot: '#5E4E3B', strap: '#342C26', brass: '#E2B454', rope: '#BFA06E', ember: '#FFB833' },
    heated_shot:     { wood: '#573927', shot: '#363238', strap: '#25262C', brass: '#C98A3C', rope: '#A88A5E', ember: '#FF5E1A' }
  };
  const pal = PALETTES[colorway] || PALETTES.naval_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBall = ballRadius * S;
  const pitch = rBall * 1.98;
  const layerStepY = pitch * Math.SQRT1_2;
  const baseBallsSpan = (tierCount - 1) * pitch + rBall * 2.0;
  const railBorder = 0.068 * S;
  const innerSpan = baseBallsSpan + 0.016 * S;
  const cradleW = innerSpan + railBorder * 2.0;
  const cradleD = cradleW;
  const footH = 0.042 * S;
  const cradleH = Math.max(0.115 * S, rBall * 0.94);
  const recessDepth = cradleH * 0.56;
  const pocketFloorY = footH + cradleH - recessDepth;
  const yLayer0 = pocketFloorY + rBall - 0.010 * S;
  const apexY = yLayer0 + (tierCount - 1) * layerStepY + rBall;
  const plaqueW = Math.min(cradleW * 0.46, 0.28 * S);
  const plaqueH = Math.min(cradleH * 0.72, 0.095 * S);
  const rRopeOuter = 0.105 * S;
  const rRopeTube = 0.022 * S;
  const rRing = 0.044 * S;
  const rRivet = 0.011 * S;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, tierCount, rBall, pitch, layerStepY, baseBallsSpan, railBorder, innerSpan,
    cradleW, cradleD, footH, cradleH, recessDepth, pocketFloorY, yLayer0, apexY,
    plaqueW, plaqueH, rRopeOuter, rRopeTube, rRing, rRivet, smoothness
  });

  const matWood = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matShot = makeMat('mat_shot_iron', 'primary_surface', {
    color: pal.shot,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matStrap = makeMat('mat_strap_iron', 'metal_hardware', {
    color: pal.strap,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_trim', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.naval_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
    if (matByName.mat_shot_iron) matByName.mat_shot_iron.color.set(p.shot);
    if (matByName.mat_strap_iron) matByName.mat_strap_iron.color.set(p.strap);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.20);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.45);
    }
  });

  // 1. Timber Shot Garland Cradle (Hollow Upward Pocket)
  const cradleGeo = makeRecessedPanel(L.cradleW, L.cradleH, L.cradleD, L.railBorder, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const cradleMesh = markNamedPart(makeMesh('shot_garland_cradle', cradleGeo, matWood));
  cradleMesh.position.set(0, L.footH + L.cradleH * 0.5, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  // 2. Deck Skids, Corner Iron Brackets & Rim Rivets
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.010 * S, L.cradleD - 0.08 * S, 0.012 * S, { segments: 2, smoothness: L.smoothness }));
  for (const [sIdx, sx] of [-1, 1].entries()) {
    const skid = markNamedPart(makeMesh(`deck_skid_${sIdx === 0 ? 'r' : 'l'}`, skidGeo, matWood));
    skid.position.set(sx * (L.cradleW * 0.5 - 0.085 * S), (L.footH + 0.010 * S) * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.cradleH + 0.014 * S, 0.068 * S, 0.012 * S, { segments: 2, smoothness: 2.6 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const strapH = 0.026 * S;
  const strapThick = 0.014 * S;
  const strapXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW - 0.09 * S, strapH, strapThick, 0.005 * S, { segments: 1, smoothness: 2.8 }));
  const strapZGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapThick, strapH, L.cradleD - 0.09 * S, 0.005 * S, { segments: 1, smoothness: 2.8 }));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`cradle_corner_${tag}`, cornerGeo, matStrap);
      corner.position.set(sx * (L.cradleW * 0.5 - 0.024 * S), L.footH + L.cradleH * 0.5, sz * (L.cradleD * 0.5 - 0.024 * S));
      animGroup.add(corner);

      const topRivet = makeMesh(`cradle_rim_rivet_${tag}`, rivetGeo, matBrass);
      topRivet.position.set(sx * (L.cradleW * 0.5 - 0.032 * S), L.footH + L.cradleH + 0.006 * S, sz * (L.cradleD * 0.5 - 0.032 * S));
      animGroup.add(topRivet);

      const sideRivet = makeMesh(`cradle_side_rivet_${tag}`, rivetGeo, matBrass);
      sideRivet.position.set(sx * (L.cradleW * 0.5 - 0.022 * S), L.footH + L.cradleH * 0.52, sz * (L.cradleD * 0.5 + 0.010 * S));
      animGroup.add(sideRivet);
    }
  }

  for (const sz of [-1, 1]) {
    const strapFB = makeMesh(`iron_strap_${sz > 0 ? 'front' : 'back'}`, strapXGeo, matStrap);
    strapFB.position.set(0, L.footH + L.cradleH * 0.5, sz * (L.cradleD * 0.5 + strapThick * 0.35));
    animGroup.add(strapFB);
  }
  for (const sx of [-1, 1]) {
    const strapLR = makeMesh(`iron_strap_${sx > 0 ? 'left' : 'right'}`, strapZGeo, matStrap);
    strapLR.position.set(sx * (L.cradleW * 0.5 + strapThick * 0.35), L.footH + L.cradleH * 0.5, 0);
    animGroup.add(strapLR);
  }
  cornerGeo.dispose(); strapXGeo.dispose(); strapZGeo.dispose();

  // 3. Side Forged Lifting Rings (+X / -X)
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.056 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.010 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const staple = makeMesh(`carry_staple_${side}`, stapleGeo, matStrap);
    staple.position.set(sx * (L.cradleW * 0.5 + 0.008 * S), L.footH + L.cradleH * 0.52, 0);
    animGroup.add(staple);

    const ring = markNamedPart(makeMesh(`carry_ring_${side}`, ringGeo, matBrass));
    ring.rotation.set(0, Math.PI * 0.5, sx * 0.22);
    ring.position.set(sx * (L.cradleW * 0.5 + 0.024 * S), L.footH + L.cradleH * 0.42, 0);
    animGroup.add(ring);
  }
  stapleGeo.dispose(); ringGeo.dispose();

  // 4. Front Brass Ordnance Plaque (+Z) + Decal & Localized Indicator Gem
  const pw = L.plaqueW * 0.5;
  const ph = L.plaqueH * 0.5;
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-pw, -ph], [pw, -ph], [pw * 0.92, ph], [-pw * 0.92, ph]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const plaqueMesh = markNamedPart(makeMesh('ordnance_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.footH + L.cradleH * 0.52, L.cradleD * 0.5 + 0.010 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matOrdnanceDecal = makeCanvasDecal('mat_ordnance_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('24-PDR SHOT', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ORDNANCE RACK', w * 0.5, h * 0.74, w - 42);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('ordnance_plaque_decal', plaqueMesh, matOrdnanceDecal, [L.plaqueW * 0.84, L.plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const indicatorGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const indicatorGem = markNamedPart(makeMesh('ordnance_ember_pip', indicatorGeo, matEmber, false));
  indicatorGem.position.set(0, L.footH + L.cradleH * 0.52 + ph + 0.008 * S, L.cradleD * 0.5 + 0.016 * S);
  animGroup.add(indicatorGem);
  indicatorGeo.dispose();

  // 5. Rear Deck Lashing Cleat (-Z Detail for back_34)
  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.048 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const cleatBase = markNamedPart(makeMesh('rear_lashing_cleat', cleatBaseGeo, matStrap));
  cleatBase.position.set(0, L.footH + L.cradleH * 0.52, -(L.cradleD * 0.5 + 0.010 * S));
  animGroup.add(cleatBase);
  cleatBaseGeo.dispose();

  const cleatHornGeo = makeTaperedTube(
    [[-0.085 * S, 0.008 * S, -0.026 * S], [-0.036 * S, 0, -0.022 * S], [0.036 * S, 0, -0.022 * S], [0.085 * S, 0.008 * S, -0.026 * S]],
    [0.010 * S, 0.014 * S, 0.014 * S, 0.010 * S],
    10, 8
  );
  const cleatHorn = makeMesh('rear_cleat_horn', cleatHornGeo, matBrass);
  cleatHorn.position.set(0, L.footH + L.cradleH * 0.52, -(L.cradleD * 0.5 + 0.006 * S));
  animGroup.add(cleatHorn);
  cleatHornGeo.dispose();

  // 6. Analytically Packed Square Cannonball Pyramid
  const ballGeos = [11, 23, 37].map((sd) =>
    makeSmoothBlob(L.rBall, {
      wSeg: lodSeg(14, 10),
      hSeg: lodSeg(10, 8),
      amp: 0.016,
      freq: 4.4,
      seed: sd
    })
  );

  let ballIndex = 0;
  for (let layer = 0; layer < L.tierCount; layer++) {
    const count = L.tierCount - layer;
    const yPos = L.yLayer0 + layer * L.layerStepY;
    const halfGrid = (count - 1) * 0.5;
    for (let ix = 0; ix < count; ix++) {
      for (let iz = 0; iz < count; iz++) {
        ballIndex += 1;
        const bx = (ix - halfGrid) * L.pitch;
        const bz = (iz - halfGrid) * L.pitch;
        const isApex = layer === L.tierCount - 1;
        const ballMesh = makeMesh(
          isApex ? 'cannonball_apex' : `cannonball_l${layer + 1}_${ballIndex}`,
          ballGeos[ballIndex % ballGeos.length],
          matShot
        );
        if (isApex) markNamedPart(ballMesh);
        ballMesh.position.set(bx, yPos, bz);
        ballMesh.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI * 2, (rand() - 0.5) * 0.6);
        animGroup.add(ballMesh);
      }
    }
  }

  // 7. Optional Deck Props (Sum-of-Radii Spaced, Floor-Seated, Zero Clipping)
  const slot1X = L.cradleW * 0.5 + L.rBall + 0.048 * S;
  const slot1Z = L.cradleD * 0.24;
  const slot2X = -(L.cradleW * 0.5 + L.rRopeOuter + 0.042 * S);
  const slot2Z = L.cradleD * 0.22;

  if (hasDeckProps) {
    // 7A. Chocked Spare Cannonball on Front-Right Deck (+X)
    const chockW = L.rBall * 1.45;
    const chockH = L.rBall * 0.42;
    const chockD = L.rBall * 1.10;
    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-chockW * 0.5, 0], [chockW * 0.5, 0], [chockW * 0.36, chockH], [-chockW * 0.36, chockH]],
      chockD, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const chockMesh = markNamedPart(makeMesh('spare_ball_chock', chockGeo, matWood));
    chockMesh.position.set(slot1X, 0, slot1Z);
    chockMesh.rotation.y = -0.28;
    animGroup.add(chockMesh);
    chockGeo.dispose();

    const spareBall = markNamedPart(makeMesh('cannonball_spare', ballGeos[0], matShot));
    spareBall.position.set(slot1X, chockH + L.rBall - 0.016 * S, slot1Z);
    spareBall.rotation.set(0.3, 1.1, -0.2);
    animGroup.add(spareBall);

    // 7B. Coiled Hemp Rope on Front-Left Deck (-X)
    const ropePts = [];
    const ropeSegs = 16;
    for (let i = 0; i < ropeSegs; i++) {
      const a = (i / ropeSegs) * Math.PI * 2;
      ropePts.push([Math.cos(a) * L.rRopeOuter, 0, Math.sin(a) * L.rRopeOuter]);
    }
    const ropeGeo = makeTaperedTube(ropePts, L.rRopeTube, 20, 8, { closed: true });
    for (let ci = 0; ci < 2; ci++) {
      const coil = makeMesh(`hemp_rope_coil_${ci + 1}`, ropeGeo, matRope);
      if (ci === 0) markNamedPart(coil);
      const scaleCoil = ci === 0 ? 1.0 : 0.86;
      coil.scale.set(scaleCoil, 1.0, scaleCoil);
      coil.position.set(slot2X, L.rRopeTube + ci * (L.rRopeTube * 1.65), slot2Z);
      coil.rotation.y = ci * 0.55;
      animGroup.add(coil);
    }
    ropeGeo.dispose();

    // 7C. Compact Slow-Match Ember Cup on Front-Left Cradle Corner
    const cupX = -(L.cradleW * 0.5 - 0.036 * S);
    const cupZ = L.cradleD * 0.5 - 0.036 * S;
    const cupY = L.footH + L.cradleH;
    const cupGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.042 * S, 0.072 * S, 0.012 * S, { segments: 2, smoothness: 2.3 }));
    const cupMesh = markNamedPart(makeMesh('slow_match_cup', cupGeo, matBrass));
    cupMesh.position.set(cupX, cupY + 0.016 * S, cupZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    const emberMesh = markNamedPart(makeMesh('slow_match_ember', emberGeo, matEmber, false));
    emberMesh.position.set(cupX, cupY + 0.042 * S, cupZ);
    emberMesh.rotation.set(0.25, 0.65, 0.15);
    animGroup.add(emberMesh);
    emberGeo.dispose();
  }

  for (const g of ballGeos) g.dispose();
  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.apexY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [slot1X, 0, slot1Z], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [slot2X, 0, slot2Z], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cannonball_pyramid',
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