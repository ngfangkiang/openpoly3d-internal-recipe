// Asset: soup_ladle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan culinary soup ladle with hollow double-walled bowl, gooseneck stem, ergonomic handle, optional simmering broth & ceramic spoon rest.

export const meta = {
  id: 'soup_ladle',
  name: 'Artisan Soup Ladle',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_utensil', 'customizable_colorway'],
  sceneTags: ['food', 'kitchen', 'utensil', 'ladle', 'soup', 'culinary', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of mass for pickup floating, inventory display, or table placement',
    grip: 'Ergonomic handle midpoint for handheld character culinary equipping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'copper_oak',
      options: ['copper_oak', 'steel_walnut', 'enamel_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.03
    },
    hasSoupBroth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSpoonRest: {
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
      label: 'Copper & Oak Ladle',
      values: { colorway: 'copper_oak', accentColor: '', handleLength: 0.34, hasSoupBroth: true, hasSpoonRest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Steel Ladle',
      values: { colorway: 'steel_walnut', accentColor: '', handleLength: 0.26, hasSoupBroth: false, hasSpoonRest: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Feast Copper Ladle',
      values: { colorway: 'copper_oak', accentColor: '', handleLength: 0.44, hasSoupBroth: true, hasSpoonRest: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Hearthside Night Broth',
      values: { colorway: 'enamel_cream', accentColor: '#FF9E2C', handleLength: 0.36, hasSoupBroth: true, hasSpoonRest: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Enamel Herb Ladle',
      values: { colorway: 'enamel_cream', accentColor: '#3FB950', handleLength: 0.38, hasSoupBroth: true, hasSpoonRest: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cast_iron_soup_pot',
    'ceramic_ramen_bowl',
    'wooden_cutting_board',
    'artisan_bread_loaf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeGroup,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeRoundedBox, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['copper_oak', 'steel_walnut', 'enamel_cream'], 'copper_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.26, 0.44, 0.34);
  const hasSoupBroth = options.hasSoupBroth !== undefined ? Boolean(options.hasSoupBroth) : true;
  const hasSpoonRest = options.hasSpoonRest !== undefined ? Boolean(options.hasSpoonRest) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasSoupBroth, hasSpoonRest, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    copper_oak:   { metal: '#C97A4A', trim: '#D9A74A', handle: '#8E5B34', leather: '#5A3A22', ceramic: '#EFE8DC', ceramicRim: '#3E5A68', broth: '#E59636', carrot: '#E86C2C', herb: '#499E48', mushroom: '#D9C5A8' },
    steel_walnut: { metal: '#C0CAD4', trim: '#7A8592', handle: '#5C3B24', leather: '#422C1D', ceramic: '#DCE5EC', ceramicRim: '#2F465C', broth: '#D98630', carrot: '#E06428', herb: '#3E8E46', mushroom: '#CFC0AA' },
    enamel_cream: { metal: '#F2EAE0', trim: '#C89844', handle: '#C94B3B', leather: '#634028', ceramic: '#4B6874', ceramicRim: '#E6D8C3', broth: '#EC9E38', carrot: '#ED722C', herb: '#4EA84C', mushroom: '#DFCEB4' }
  };
  const pal = PALETTES[colorway] || PALETTES.copper_oak;
  const brothHex = resolveHex(accentColor, pal.broth);

  const S = scaleVal;
  const rBowl = 0.068 * S;
  const bowlH = 0.058 * S;
  const wallT = 0.008 * S;
  const restFloorY = 0.016 * S;
  const restRimH = 0.032 * S;
  const rRest = rBowl * 1.42;
  const bowlBaseY = hasSpoonRest ? (restFloorY - 0.003 * S) : 0;
  const bowlZ = 0.048 * S;
  const stemLen = handleLength * 0.45 * S;
  const gripLen = handleLength * 0.55 * S;
  const handlePitch = -0.26;
  const stemTopY = bowlBaseY + bowlH + stemLen;
  const stemTopZ = bowlZ - rBowl - 0.056 * S;
  const rHandle = 0.0175 * S;
  const rStem = 0.009 * S;

  const L = strictLayout({
    S, rBowl, bowlH, wallT, restFloorY, restRimH, rRest, bowlBaseY, bowlZ,
    stemLen, gripLen, handlePitch, stemTopY, stemTopZ, rHandle, rStem,
    hasSoupBroth, hasSpoonRest
  });

  const isEnamel = colorway === 'enamel_cream';
  const matMetal = makeMat('mat_ladle_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: isEnamel ? 0.36 : 0.26,
    metalness: isEnamel ? 0.12 : 0.56,
    hdrMetalness: isEnamel ? 0.18 : 0.90
  });
  const matTrim = makeMat('mat_ladle_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHandle = makeMat('mat_ladle_handle', 'wood_natural', {
    color: pal.handle, roughness: isEnamel ? 0.46 : 0.72, metalness: 0.02
  });
  const matLeather = makeMat('mat_ladle_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matCeramic = makeMat('mat_ladle_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.42, metalness: 0.04
  });
  const matCeramicRim = makeMat('mat_ladle_ceramic_rim', 'secondary_trim', {
    color: pal.ceramicRim, roughness: 0.34, metalness: 0.06
  });
  const matBroth = makeMat('mat_ladle_broth', 'emissive_core', {
    color: brothHex, roughness: 0.14, metalness: 0.04,
    emissive: brothHex, emissiveIntensity: nightMode ? 0.85 : 0.08,
    dayEmissive: brothHex, dayEmissiveIntensity: 0.08,
    nightEmissive: brothHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matCarrot = makeMat('mat_ladle_carrot', 'organic_skin', { color: pal.carrot, roughness: 0.46, metalness: 0.02 });
  const matHerb = makeMat('mat_ladle_herb', 'organic_skin', { color: pal.herb, roughness: 0.64, metalness: 0.02 });
  const matMushroom = makeMat('mat_ladle_mushroom', 'organic_skin', { color: pal.mushroom, roughness: 0.76, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.copper_oak;
    const enamel = applied.colorway === 'enamel_cream';
    const bHex = rHex(applied.accentColor, p.broth);
    if (matByName.mat_ladle_metal) {
      matByName.mat_ladle_metal.color.set(p.metal);
      setBasePbr(matByName.mat_ladle_metal, {
        roughness: enamel ? 0.36 : 0.26,
        metalness: enamel ? 0.12 : 0.56,
        hdrMetalness: enamel ? 0.18 : 0.90
      });
    }
    if (matByName.mat_ladle_trim) matByName.mat_ladle_trim.color.set(p.trim);
    if (matByName.mat_ladle_handle) {
      matByName.mat_ladle_handle.color.set(p.handle);
      setBasePbr(matByName.mat_ladle_handle, { roughness: enamel ? 0.46 : 0.72 });
    }
    if (matByName.mat_ladle_leather) matByName.mat_ladle_leather.color.set(p.leather);
    if (matByName.mat_ladle_ceramic) matByName.mat_ladle_ceramic.color.set(p.ceramic);
    if (matByName.mat_ladle_ceramic_rim) matByName.mat_ladle_ceramic_rim.color.set(p.ceramicRim);
    if (matByName.mat_ladle_broth) {
      matByName.mat_ladle_broth.color.set(bHex);
      setDayEmissive(matByName.mat_ladle_broth, bHex, 0.08);
      setNightEmissive(matByName.mat_ladle_broth, bHex, 0.85);
    }
  });

  if (L.hasSpoonRest) {
    const restGeo = makeLatheProfile([
      [0, 0],
      [L.rRest * 0.68, 0],
      [L.rRest * 0.74, 0.008 * S],
      [L.rRest * 0.96, L.restRimH * 0.65],
      [L.rRest, L.restRimH],
      [L.rRest - 0.011 * S, L.restRimH + 0.003 * S],
      [L.rRest * 0.84, L.restFloorY + 0.005 * S],
      [L.rRest * 0.62, L.restFloorY],
      [0, L.restFloorY]
    ], 22);
    const restMesh = markNamedPart(makeMesh('ladle_spoon_rest', restGeo, matCeramic));
    restMesh.position.set(0, 0, L.bowlZ);
    animGroup.add(restMesh);
    restGeo.dispose();

    const restRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rRest - 0.013 * S, L.restRimH - 0.001 * S],
      [L.rRest + 0.002 * S, L.restRimH - 0.001 * S],
      [L.rRest + 0.001 * S, L.restRimH + 0.005 * S],
      [L.rRest - 0.012 * S, L.restRimH + 0.005 * S]
    ], 22));
    const restRim = makeMesh('ladle_rest_rim_band', restRimGeo, matCeramicRim);
    restRim.position.set(0, 0, L.bowlZ);
    animGroup.add(restRim);
    restRimGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.026 * S, 0], [0.026 * S, 0], [0.022 * S, 0.036 * S],
      [0.011 * S, 0.036 * S], [0.009 * S, 0.022 * S], [-0.009 * S, 0.022 * S],
      [-0.011 * S, 0.036 * S], [-0.022 * S, 0.036 * S]
    ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }));
    const cradle = makeMesh('ladle_rest_cradle', cradleGeo, matCeramic);
    cradle.position.set(0, L.restRimH * 0.55, L.bowlZ - L.rRest * 0.86);
    animGroup.add(cradle);
    cradleGeo.dispose();
  }

  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBowl * 0.48, 0],
    [L.rBowl * 0.78, L.bowlH * 0.16],
    [L.rBowl * 0.96, L.bowlH * 0.48],
    [L.rBowl, L.bowlH * 0.86],
    [L.rBowl * 1.06, L.bowlH],
    [L.rBowl * 0.97, L.bowlH + 0.005 * S],
    [L.rBowl - L.wallT, L.bowlH * 0.90],
    [L.rBowl * 0.88 - L.wallT, L.bowlH * 0.48],
    [L.rBowl * 0.58 - L.wallT, L.bowlH * 0.16 + L.wallT],
    [0, L.wallT]
  ], 24);
  const bowlMesh = markNamedPart(makeMesh('ladle_bowl', bowlGeo, matMetal));
  bowlMesh.position.set(0, L.bowlBaseY, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBowl * 0.42, 0],
    [L.rBowl * 0.60, 0],
    [L.rBowl * 0.64, 0.008 * S],
    [L.rBowl * 0.44, 0.008 * S]
  ], 18));
  const footRing = makeMesh('ladle_foot_ring', footRingGeo, matTrim);
  footRing.position.set(0, L.bowlBaseY + 0.001 * S, L.bowlZ);
  animGroup.add(footRing);
  footRingGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.016 * S, 0], [0.016 * S, 0], [0.011 * S, 0.022 * S], [0, 0.026 * S], [-0.011 * S, 0.022 * S]
  ], 0.012 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 2 }));
  const spout = makeMesh('ladle_pour_spout', spoutGeo, matMetal);
  spout.position.set(L.rBowl * 0.96, L.bowlBaseY + L.bowlH - 0.006 * S, L.bowlZ);
  spout.rotation.y = Math.PI * 0.5;
  spout.rotation.z = -0.22;
  animGroup.add(spout);
  spoutGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.017 * S, 0.014 * S], [0.017 * S, 0.014 * S],
    [0.014 * S, -0.020 * S], [0, -0.032 * S], [-0.014 * S, -0.020 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }));
  const bolster = markNamedPart(makeMesh('ladle_bowl_bolster', bolsterGeo, matTrim));
  bolster.position.set(0, L.bowlBaseY + L.bowlH * 0.76, L.bowlZ - L.rBowl + 0.003 * S);
  bolster.rotation.x = 0.24;
  animGroup.add(bolster);
  bolsterGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [ri, rx, ry] of [[1, -0.008, 0.002], [2, 0.008, 0.002], [3, 0, -0.014]]) {
    const riv = makeMesh(`ladle_bolster_rivet_${ri}`, rivetGeo, matMetal);
    riv.position.set(rx * S, L.bowlBaseY + L.bowlH * 0.76 + ry * S, L.bowlZ - L.rBowl - 0.006 * S);
    animGroup.add(riv);
  }
  rivetGeo.dispose();

  if (L.hasSoupBroth) {
    const brothTopY = L.bowlBaseY + L.bowlH * 0.78;
    const brothBotY = L.bowlBaseY + L.wallT + 0.002 * S;
    const rBroth = (L.rBowl - L.wallT) * 0.96;
    const brothGeo = makeLatheProfile([
      [0, brothBotY],
      [rBroth * 0.56, brothBotY],
      [rBroth * 0.94, (brothBotY + brothTopY) * 0.55],
      [rBroth, brothTopY],
      [rBroth * 0.72, brothTopY + 0.002 * S],
      [0, brothTopY + 0.001 * S]
    ], 20);
    const brothMesh = markNamedPart(makeMesh('ladle_soup_broth', brothGeo, matBroth, false));
    brothMesh.position.set(0, 0, L.bowlZ);
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const carrotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.005 * S], [0.013 * S, -0.005 * S], [0.014 * S, 0], [0.013 * S, 0.005 * S], [0, 0.005 * S]
    ], 12));
    for (const [ci, cx, cz] of [[1, -0.020, 0.014], [2, 0.022, -0.010], [3, 0.004, 0.024]]) {
      const car = makeMesh(`ladle_carrot_${ci}`, carrotGeo, matCarrot);
      car.position.set(cx * S, brothTopY - 0.001 * S, L.bowlZ + cz * S);
      car.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
      animGroup.add(car);
    }
    carrotGeo.dispose();

    const mushGeo = makeSmoothBlob(0.014 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.15, scaleY: 0.58, scaleZ: 0.95, seed: 11
    });
    for (const [mi, mx, mz] of [[1, 0.016, 0.012], [2, -0.016, -0.016]]) {
      const mush = makeMesh(`ladle_mushroom_${mi}`, mushGeo, matMushroom);
      mush.position.set(mx * S, brothTopY - 0.002 * S, L.bowlZ + mz * S);
      mush.rotation.set((rand() - 0.5) * 0.22, rand() * Math.PI, (rand() - 0.5) * 0.22);
      animGroup.add(mush);
    }
    mushGeo.dispose();

    const scalGeo = new THREE.TorusGeometry(0.0075 * S, 0.0026 * S, 6, 12);
    for (const [si, sx, sz] of [[1, -0.005, -0.002], [2, 0.026, 0.004], [3, -0.024, 0.001], [4, 0.002, -0.024]]) {
      const scal = makeMesh(`ladle_scallion_${si}`, scalGeo, matHerb);
      scal.position.set(sx * S, brothTopY + 0.001 * S, L.bowlZ + sz * S);
      scal.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.2, 0, (rand() - 0.5) * 0.2);
      animGroup.add(scal);
    }
    scalGeo.dispose();

    const leafGeo = makeBeveledExtrude([
      [0, -0.012 * S], [0.008 * S, -0.003 * S], [0.006 * S, 0.009 * S], [0, 0.014 * S],
      [-0.006 * S, 0.009 * S], [-0.008 * S, -0.003 * S]
    ], 0.003 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 });
    for (const [li, lx, lz, lRot] of [[1, -0.006, 0.012, 0.5], [2, 0.010, -0.006, -1.2]]) {
      const leaf = makeMesh(`ladle_herb_${li}`, leafGeo, matHerb);
      leaf.position.set(lx * S, brothTopY + 0.002 * S, L.bowlZ + lz * S);
      leaf.rotation.set(0.08, lRot, -0.06);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  const stemPts = [
    [0, L.bowlBaseY + L.bowlH * 0.72, L.bowlZ - L.rBowl + 0.008 * S],
    [0, L.bowlBaseY + L.bowlH * 1.18, L.bowlZ - L.rBowl - 0.018 * S],
    [0, L.bowlBaseY + L.bowlH + L.stemLen * 0.52, L.bowlZ - L.rBowl - 0.038 * S],
    [0, L.stemTopY + 0.006 * S, L.stemTopZ - 0.002 * S]
  ];
  const stemGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    stemPts,
    [L.rStem * 1.15, L.rStem * 0.92, L.rStem * 0.98, L.rStem * 1.12],
    18, 10,
    { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] }
  ));
  animGroup.add(markNamedPart(makeMesh('ladle_stem', stemGeo, matMetal)));
  stemGeo.dispose();

  const hookBaseY = L.bowlBaseY + L.bowlH + L.stemLen * 0.62;
  const hookBaseZ = L.bowlZ - L.rBowl - 0.042 * S;
  const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube([
    [0, hookBaseY + 0.012 * S, hookBaseZ + 0.004 * S],
    [0, hookBaseY + 0.008 * S, hookBaseZ - 0.020 * S],
    [0, hookBaseY - 0.014 * S, hookBaseZ - 0.026 * S],
    [0, hookBaseY - 0.022 * S, hookBaseZ - 0.014 * S]
  ], [0.007 * S, 0.0065 * S, 0.006 * S, 0.0045 * S], 12, 8, { profile: 'strap', aspect: 0.5, normalHint: [0, 0, 1] }));
  animGroup.add(makeMesh('ladle_pot_hook', hookGeo, matTrim));
  hookGeo.dispose();

  const handleGroup = makeGroup('ladle_handle_group');
  handleGroup.position.set(0, L.stemTopY, L.stemTopZ);
  handleGroup.rotation.set(L.handlePitch, 0, 0);
  animGroup.add(handleGroup);

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rHandle * 0.62, -0.012 * S],
    [L.rHandle * 0.88, 0.004 * S],
    [L.rHandle * 1.04, 0.018 * S],
    [L.rHandle * 1.10, 0.026 * S],
    [L.rHandle * 0.96, 0.032 * S],
    [0, 0.032 * S]
  ], 16));
  handleGroup.add(markNamedPart(makeMesh('ladle_handle_ferrule', ferruleGeo, matTrim)));
  ferruleGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0.026 * S],
    [L.rHandle * 0.88, 0.026 * S],
    [L.rHandle * 0.96, L.gripLen * 0.28],
    [L.rHandle * 1.12, L.gripLen * 0.56],
    [L.rHandle * 1.04, L.gripLen * 0.82],
    [L.rHandle * 0.86, L.gripLen],
    [0, L.gripLen]
  ], 18);
  handleGroup.add(markNamedPart(makeMesh('ladle_handle_grip', gripGeo, matHandle)));
  gripGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHandle * 0.92, -0.006 * S],
    [L.rHandle * 1.12, -0.004 * S],
    [L.rHandle * 1.12, 0.004 * S],
    [L.rHandle * 0.92, 0.006 * S]
  ], 16));
  for (const [bi, frac] of [[1, 0.24], [2, 0.80]]) {
    const band = makeMesh(`ladle_handle_ring_${bi}`, bandGeo, matTrim);
    band.position.set(0, L.gripLen * frac, 0);
    handleGroup.add(band);
  }
  bandGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.040 * S, 0.008 * S, 0.003 * S, 2, 2.5));
  const badgeMesh = makeMesh('ladle_badge_plate', badgeGeo, matTrim);
  badgeMesh.position.set(0, L.gripLen * 0.52, L.rHandle * 0.96);
  handleGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_ladle_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, w * 0.18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHEF', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 384, roughness: 0.32, metalness: 0.28 });
  mountSurfaceDecal('ladle_maker_crest', badgeMesh, matMakerDecal, [0.016 * S, 0.030 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: handleGroup
  });

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.gripLen - 0.008 * S],
    [L.rHandle * 0.94, L.gripLen - 0.008 * S],
    [L.rHandle * 0.98, L.gripLen + 0.006 * S],
    [L.rHandle * 0.62, L.gripLen + 0.018 * S],
    [0, L.gripLen + 0.020 * S]
  ], 16));
  handleGroup.add(markNamedPart(makeMesh('ladle_hang_cap', endCapGeo, matTrim)));
  endCapGeo.dispose();

  const hangLoopGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 8, 16);
  const hangLoop = makeMesh('ladle_hang_loop', hangLoopGeo, matTrim);
  hangLoop.position.set(0, L.gripLen + 0.030 * S, 0);
  handleGroup.add(hangLoop);
  hangLoopGeo.dispose();

  const cordY0 = L.gripLen + 0.042 * S;
  const cordGeo = makeTaperedTube([
    [0, cordY0, 0],
    [0.014 * S, cordY0 + 0.024 * S, -0.010 * S],
    [0, cordY0 + 0.046 * S, -0.018 * S],
    [-0.014 * S, cordY0 + 0.024 * S, -0.010 * S]
  ], 0.0034 * S, 16, 6, { closed: true, profile: 'round' });
  handleGroup.add(makeMesh('ladle_cord_loop', cordGeo, matLeather));
  cordGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.bowlBaseY + (L.stemTopY - L.bowlBaseY) * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', handleGroup, [0, L.gripLen * 0.52, 0], [0, 0, 0], {
    provides: 'tool'
  });
  addAutoCollider(animGroup, {
    name: 'col_soup_ladle',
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