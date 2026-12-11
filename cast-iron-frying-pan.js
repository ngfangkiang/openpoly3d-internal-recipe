// Asset: cast_iron_frying_pan | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Pivot: bottom-center
// Stylized vinyl_chibi cast-iron / copper / enamel frying pan with optional sizzling breakfast & helper handle.

export const meta = {
  id: 'cast_iron_frying_pan',
  name: 'Cast Iron Frying Pan',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_prop', 'customizable_colorway'],
  sceneTags: ['kitchen', 'frying_pan', 'skillet', 'food', 'breakfast', 'cooking', 'culinary', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of pan bowl for character pickup or tabletop placement',
    interior_socket: 'Center of cooking surface for plating extra food items or steam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron',
      options: ['cast_iron', 'copper_chef', 'enamel_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.40,
      step: 0.02
    },
    hasSizzlingBreakfast: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHelperHandle: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cast Iron Breakfast Skillet',
      values: { colorway: 'cast_iron', accentColor: '', panDiameter: 0.32, hasSizzlingBreakfast: true, hasHelperHandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Empty Camp Pan',
      values: { colorway: 'cast_iron', accentColor: '', panDiameter: 0.24, hasSizzlingBreakfast: false, hasHelperHandle: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Copper Chef Skillet',
      values: { colorway: 'copper_chef', accentColor: '', panDiameter: 0.40, hasSizzlingBreakfast: true, hasHelperHandle: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Hearth-Warmed Red Enamel',
      values: { colorway: 'enamel_red', accentColor: '#FF9E2C', panDiameter: 0.34, hasSizzlingBreakfast: true, hasHelperHandle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Copper Saute Pan',
      values: { colorway: 'copper_chef', accentColor: '#D4A24C', panDiameter: 0.36, hasSizzlingBreakfast: false, hasHelperHandle: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_kitchen_spatula',
    'ceramic_soup_pot',
    'butcher_chopping_board',
    'stack_of_butter_pancakes'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron', 'copper_chef', 'enamel_red'], 'cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panDiameter = clamp(options.panDiameter, 0.24, 0.40, 0.32);
  const hasSizzlingBreakfast = options.hasSizzlingBreakfast !== undefined ? Boolean(options.hasSizzlingBreakfast) : true;
  const hasHelperHandle = options.hasHelperHandle !== undefined ? Boolean(options.hasHelperHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, panDiameter, hasSizzlingBreakfast, hasHelperHandle, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    cast_iron:   { body: '#363C45', interior: '#262B33', hardware: '#D4A24C', wood: '#8B5A32', glow: '#FF9E2C', bodyRough: 0.56, bodyMetal: 0.48, bodyHdrMetal: 0.82 },
    copper_chef: { body: '#C87448', interior: '#303640', hardware: '#E2B45A', wood: '#6E4726', glow: '#FF8A3D', bodyRough: 0.28, bodyMetal: 0.56, bodyHdrMetal: 0.90 },
    enamel_red:  { body: '#C93B4B', interior: '#2B3038', hardware: '#B8C4D0', wood: '#9C6B3F', glow: '#FF9E2C', bodyRough: 0.22, bodyMetal: 0.14, bodyHdrMetal: 0.22 }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rRim = panDiameter * 0.5 * S;
  const wallT = 0.011 * S;
  const rRimIn = rRim - wallT;
  const rBot = rRim * 0.80;
  const baseRingH = 0.008 * S;
  const floorT = 0.012 * S;
  const floorTopY = baseRingH + floorT;
  const plateT = 0.006 * S;
  const floorSurfaceY = floorTopY + plateT;
  const panH = 0.068 * S;
  const rCook = rBot - wallT - 0.016 * S;
  const handleTilt = 0.24;
  const neckLen = 0.082 * S;
  const gripLen = 0.155 * S;
  const L = strictLayout({
    S, rRim, wallT, rRimIn, rBot, baseRingH, floorT, floorTopY, plateT,
    floorSurfaceY, panH, rCook, handleTilt, neckLen, gripLen,
    hasSizzlingBreakfast: hasSizzlingBreakfast ? 1 : 0,
    hasHelperHandle: hasHelperHandle ? 1 : 0
  });

  const matBody = makeMat('mat_pan_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal, microKind: 'metal'
  });
  const matInterior = makeMat('mat_pan_interior', 'secondary_trim', {
    color: pal.interior, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68
  });
  const matHardware = makeMat('mat_pan_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matHeatRing = makeMat('mat_heat_ring', 'emissive_core', {
    color: glowHex, roughness: 0.28, metalness: 0.22,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.06,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matEggWhite = makeMat('mat_egg_white', 'organic_skin', {
    color: '#FFF6E5', roughness: 0.34, metalness: 0.02, aoMode: 'warm'
  });
  const matEggYolk = makeMat('mat_egg_yolk', 'organic_skin', {
    color: '#FFA726', roughness: 0.12, metalness: 0.04, clearcoat: 0.65, aoMode: 'warm'
  });
  const matBacon = makeMat('mat_bacon', 'organic_skin', {
    color: '#91382B', roughness: 0.56, metalness: 0.02, aoMode: 'warm'
  });
  const matTomato = makeMat('mat_tomato', 'organic_skin', {
    color: '#D93829', roughness: 0.14, metalness: 0.04, clearcoat: 0.5, aoMode: 'warm'
  });
  const matHerb = makeMat('mat_herb', 'cloth_accent', {
    color: '#439642', roughness: 0.80, metalness: 0.0
  });
  const matButter = makeMat('mat_butter', 'organic_skin', {
    color: '#F7DC6F', roughness: 0.26, metalness: 0.02, aoMode: 'warm'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pan_body) {
      matByName.mat_pan_body.color.set(p.body);
      setBasePbr(matByName.mat_pan_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_pan_interior) matByName.mat_pan_interior.color.set(p.interior);
    if (matByName.mat_pan_hardware) matByName.mat_pan_hardware.color.set(p.hardware);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.wood);
    if (matByName.mat_heat_ring) {
      matByName.mat_heat_ring.color.set(gHex);
      setDayEmissive(matByName.mat_heat_ring, gHex, 0.06);
      setNightEmissive(matByName.mat_heat_ring, gHex, 1.35);
    }
  });

  const bowlGeo = makeLatheProfile([
    [0, L.baseRingH],
    [L.rBot * 0.94, L.baseRingH],
    [L.rBot, L.baseRingH + 0.008 * S],
    [L.rRim * 0.96, L.panH * 0.62],
    [L.rRim, L.panH - 0.006 * S],
    [L.rRim + 0.007 * S, L.panH],
    [L.rRimIn + 0.003 * S, L.panH + 0.002 * S],
    [L.rRimIn, L.panH - 0.008 * S],
    [L.rBot - L.wallT, L.floorTopY + 0.004 * S],
    [L.rBot - L.wallT - 0.008 * S, L.floorTopY],
    [0, L.floorTopY]
  ], 24);
  const bowlMesh = markNamedPart(makeMesh('pan_bowl', bowlGeo, matBody));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const plateR = L.rBot - L.wallT - 0.006 * S;
  const plateGeo = makeLatheProfile([
    [0, L.floorTopY],
    [plateR, L.floorTopY],
    [plateR * 0.98, L.floorSurfaceY],
    [0, L.floorSurfaceY]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('pan_cooking_plate', plateGeo, matInterior)));
  plateGeo.dispose();

  const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBot * 0.86, 0],
    [L.rBot * 0.90, L.baseRingH + 0.003 * S],
    [L.rBot * 0.72, L.baseRingH + 0.003 * S],
    [0, L.baseRingH + 0.003 * S]
  ], 22));
  animGroup.add(markNamedPart(makeMesh('pan_base_ring', baseRingGeo, matHardware)));
  baseRingGeo.dispose();

  const heatRingGeo = new THREE.TorusGeometry(L.rBot * 0.93, 0.0055 * S, 8, 24);
  const heatRing = markNamedPart(makeMesh('pan_heat_ring', heatRingGeo, matHeatRing, false));
  heatRing.rotation.x = Math.PI * 0.5;
  heatRing.position.set(0, L.baseRingH + 0.004 * S, 0);
  animGroup.add(heatRing);
  heatRingGeo.dispose();

  const rimCollarGeo = new THREE.TorusGeometry(L.rRim + 0.001 * S, 0.0045 * S, 8, 28);
  const rimCollar = markNamedPart(makeMesh('pan_rim_collar', rimCollarGeo, matHardware));
  rimCollar.rotation.x = Math.PI * 0.5;
  rimCollar.position.set(0, L.panH + 0.001 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0], [0.024 * S, 0], [0.011 * S, 0.022 * S], [-0.011 * S, 0.022 * S]],
    0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const spout = makeMesh(`pan_spout_${side}`, spoutGeo, matBody);
    spout.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    spout.position.set(sx * (L.rRim - 0.006 * S), L.panH - 0.008 * S, 0);
    animGroup.add(spout);
  }
  spoutGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.034 * S, 0.008 * S, 2, 2.4));
  const bolster = markNamedPart(makeMesh('handle_bolster', bolsterGeo, matHardware));
  bolster.position.set(0, L.panH * 0.68, L.rRim + 0.004 * S);
  animGroup.add(bolster);
  bolsterGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.010 * S, 0.028 * S, 0.003 * S, 1, 2.6));
  const bolsterCap = markNamedPart(makeMesh('handle_bolster_cap', capGeo, matBody));
  bolsterCap.position.set(0, L.panH * 0.68 + 0.020 * S, L.rRim + 0.006 * S);
  animGroup.add(bolsterCap);
  capGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_pan_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHEF', w * 0.5, h * 0.52, w * 0.68);
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('handle_brand_decal', bolsterCap, matBrandDecal, [0.022 * S, 0.022 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const studGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const rivet = makeMesh(`handle_rivet_${side}`, rivetGeo, matHardware);
    rivet.position.set(sx * 0.016 * S, L.panH * 0.66, L.rRimIn - 0.003 * S);
    animGroup.add(rivet);

    const stud = makeMesh(`handle_stud_${side}`, studGeo, matHardware);
    stud.position.set(sx * 0.017 * S, L.panH * 0.68, L.rRim + 0.020 * S);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const neckStart = [0, L.panH * 0.68, L.rRim - 0.004 * S];
  const neckMid = [0, L.panH * 0.68 + Math.sin(L.handleTilt) * L.neckLen * 0.52, L.rRim + Math.cos(L.handleTilt) * L.neckLen * 0.52];
  const neckEnd = [0, L.panH * 0.68 + Math.sin(L.handleTilt) * L.neckLen, L.rRim + Math.cos(L.handleTilt) * L.neckLen];
  const neckGeo = makeTaperedTube([neckStart, neckMid, neckEnd], [0.016 * S, 0.013 * S, 0.014 * S], 10, 8, {
    profile: 'strap', aspect: 0.44, normalHint: [0, 1, 0]
  });
  animGroup.add(markNamedPart(makeMesh('handle_metal_neck', neckGeo, matHardware)));
  neckGeo.dispose();

  const gripRotX = Math.PI * 0.5 - L.handleTilt;
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S], [0.014 * S, -0.010 * S], [0.017 * S, 0.012 * S], [0.015 * S, 0.018 * S], [0, 0.018 * S]
  ], 14));
  const ferrule = makeMesh('handle_ferrule', ferruleGeo, matHardware);
  ferrule.position.set(neckEnd[0], neckEnd[1], neckEnd[2]);
  ferrule.rotation.x = gripRotX;
  animGroup.add(ferrule);
  ferruleGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0.006 * S],
    [0.015 * S, 0.006 * S],
    [0.019 * S, L.gripLen * 0.25],
    [0.016 * S, L.gripLen * 0.52],
    [0.021 * S, L.gripLen * 0.82],
    [0.017 * S, L.gripLen * 0.96],
    [0, L.gripLen]
  ], 16, [1.08, 1.0, 0.86]);
  const gripMesh = markNamedPart(makeMesh('handle_wood_grip', gripGeo, matWood));
  gripMesh.position.set(neckEnd[0], neckEnd[1], neckEnd[2]);
  gripMesh.rotation.x = gripRotX;
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const tipY = neckEnd[1] + Math.sin(L.handleTilt) * (L.gripLen - 0.006 * S);
  const tipZ = neckEnd[2] + Math.cos(L.handleTilt) * (L.gripLen - 0.006 * S);
  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S], [0.016 * S, -0.006 * S], [0.015 * S, 0.008 * S], [0.008 * S, 0.014 * S], [0, 0.014 * S]
  ], 14));
  const endCap = makeMesh('handle_end_cap', endCapGeo, matHardware);
  endCap.position.set(0, tipY, tipZ);
  endCap.rotation.x = gripRotX;
  animGroup.add(endCap);
  endCapGeo.dispose();

  const loopGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 16);
  const hangLoop = makeMesh('handle_hang_loop', loopGeo, matHardware);
  hangLoop.rotation.x = gripRotX + Math.PI * 0.5;
  hangLoop.position.set(0, tipY + Math.sin(L.handleTilt) * 0.022 * S, tipZ + Math.cos(L.handleTilt) * 0.022 * S);
  animGroup.add(hangLoop);
  loopGeo.dispose();

  if (hasHelperHandle) {
    const hBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.028 * S, 0.020 * S, 0.006 * S, 1, 2.5));
    const hBracket = markNamedPart(makeMesh('helper_bracket', hBracketGeo, matHardware));
    hBracket.position.set(0, L.panH * 0.70, -(L.rRim - 0.002 * S));
    animGroup.add(hBracket);
    hBracketGeo.dispose();

    const helperPts = [
      [-0.026 * S, L.panH * 0.72, -(L.rRim - 0.004 * S)],
      [-0.036 * S, L.panH * 0.84, -(L.rRim + 0.036 * S)],
      [0, L.panH * 0.90, -(L.rRim + 0.050 * S)],
      [0.036 * S, L.panH * 0.84, -(L.rRim + 0.036 * S)],
      [0.026 * S, L.panH * 0.72, -(L.rRim - 0.004 * S)]
    ];
    const helperLoopGeo = makeTaperedTube(helperPts, 0.0075 * S, 14, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('helper_loop', helperLoopGeo, matHardware)));
    helperLoopGeo.dispose();

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const hRivet = makeMesh(`helper_rivet_${side}`, rivetGeo, matHardware);
      hRivet.position.set(sx * 0.020 * S, L.panH * 0.68, -(L.rRimIn - 0.003 * S));
      animGroup.add(hRivet);
    }
  }
  rivetGeo.dispose();

  if (hasSizzlingBreakfast) {
    const rEgg = Math.min(0.056 * S, L.rCook * 0.56);
    const eggWhiteGeo = makeSmoothBlob(rEgg, {
      wSeg: 14, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.12, scaleY: 0.16, scaleZ: 0.96, seed: 11
    });
    const eggWhite = markNamedPart(makeMesh('egg_white', eggWhiteGeo, matEggWhite));
    eggWhite.position.set(-L.rCook * 0.28, L.floorSurfaceY + 0.004 * S, L.rCook * 0.18);
    eggWhite.rotation.y = (rand() - 0.5) * 0.35;
    animGroup.add(eggWhite);
    eggWhiteGeo.dispose();

    const rYolk = rEgg * 0.44;
    const eggYolkGeo = makeSmoothBlob(rYolk, {
      wSeg: 12, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0, seed: 17
    });
    const eggYolk = markNamedPart(makeMesh('egg_yolk', eggYolkGeo, matEggYolk));
    eggYolk.position.set(-L.rCook * 0.24, L.floorSurfaceY + 0.011 * S, L.rCook * 0.20);
    animGroup.add(eggYolk);
    eggYolkGeo.dispose();

    const baconSpan = L.rCook * 0.66;
    for (const [bi, bxOff, zShift, yaw] of [[1, 0.30, -0.04, 0.16], [2, 0.54, 0.04, -0.10]]) {
      const bx = L.rCook * bxOff;
      const pts = [];
      for (let k = 0; k <= 5; k++) {
        const u = k / 5 - 0.5;
        const z = u * baconSpan * 1.45 + zShift * L.rCook;
        const x = bx + Math.sin(u * Math.PI * 2.0 + bi) * 0.008 * S;
        const y = L.floorSurfaceY + 0.005 * S + (0.5 + 0.5 * Math.sin(u * Math.PI * 3.0 + bi * 1.4)) * 0.007 * S;
        pts.push([x, y, z]);
      }
      const baconGeo = makeTaperedTube(pts, 0.013 * S, 12, 6, { profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0] });
      const bacon = makeMesh(`bacon_strip_${bi}`, baconGeo, matBacon);
      bacon.rotation.y = yaw;
      animGroup.add(bacon);
      baconGeo.dispose();
    }

    const rTomato = Math.min(0.018 * S, L.rCook * 0.20);
    const tomGeo = makeSmoothBlob(rTomato, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 1.04, scaleY: 0.90, scaleZ: 1.02, seed: 23 });
    const stemGeo = new THREE.ConeGeometry(rTomato * 0.34, rTomato * 0.45, 5);
    for (const [ti, tx, tz] of [
      [1, -L.rCook * 0.44, -L.rCook * 0.42],
      [2, -L.rCook * 0.16, -L.rCook * 0.56],
      [3, -L.rCook * 0.52, -L.rCook * 0.14]
    ]) {
      const tom = makeMesh(`tomato_${ti}`, tomGeo, matTomato);
      tom.position.set(tx, L.floorSurfaceY + rTomato * 0.78, tz);
      tom.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.2);
      animGroup.add(tom);

      const stem = makeMesh(`tomato_stem_${ti}`, stemGeo, matHerb);
      stem.position.set(tx, L.floorSurfaceY + rTomato * 1.55, tz);
      stem.rotation.z = Math.PI;
      animGroup.add(stem);
    }
    tomGeo.dispose();
    stemGeo.dispose();

    const butterGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.2);
    const butter = makeMesh('butter_pat', butterGeo, matButter);
    butter.position.set(L.rCook * 0.02, L.floorSurfaceY + 0.0045 * S, -L.rCook * 0.20);
    butter.rotation.y = 0.42;
    animGroup.add(butter);
    butterGeo.dispose();

    for (const [hi, hx, hz, hAng] of [[1, -L.rCook * 0.06, L.rCook * 0.42, 0.5], [2, L.rCook * 0.18, -L.rCook * 0.34, -0.7]]) {
      const herbGeo = makeTaperedTube([
        [0, 0, -0.018 * S], [0.004 * S, 0.004 * S, 0], [-0.003 * S, 0.002 * S, 0.018 * S]
      ], [0.0025 * S, 0.0042 * S, 0.002 * S], 8, 5, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] });
      const herb = makeMesh(`herb_sprig_${hi}`, herbGeo, matHerb);
      herb.position.set(hx, L.floorSurfaceY + 0.006 * S, hz);
      herb.rotation.y = hAng;
      animGroup.add(herb);
      herbGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.panH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.floorSurfaceY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_frying_pan_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}