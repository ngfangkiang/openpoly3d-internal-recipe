// Asset: shaker_tin | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'shaker_tin',
  name: 'Cocktail Shaker Tin',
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
  affordances: ['collectible_pickup', 'beverage_vessel', 'customizable_colorway'],
  sceneTags: ['shaker', 'tin', 'cocktail', 'barware', 'drink', 'food', 'kitchen', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for bartender hand pickup or tabletop placement',
    top_stack: 'Top apex anchor for stacking garnish props or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'copper_bar', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tinHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasStrainerAndGarnish: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGripBand: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Cobbler',
      values: { colorway: 'brushed_steel', accentColor: '', tinHeight: 0.34, hasStrainerAndGarnish: true, hasGripBand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Open Boston Tin',
      values: { colorway: 'matte_obsidian', accentColor: '', tinHeight: 0.30, hasStrainerAndGarnish: false, hasGripBand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Copper Shaker',
      values: { colorway: 'copper_bar', accentColor: '', tinHeight: 0.44, hasStrainerAndGarnish: true, hasGripBand: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Lounge Shaker',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', tinHeight: 0.36, hasStrainerAndGarnish: true, hasGripBand: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sleek Copper Cobbler',
      values: { colorway: 'copper_bar', accentColor: '#FF9E2C', tinHeight: 0.32, hasStrainerAndGarnish: true, hasGripBand: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'double_jigger_measure',
    'martini_coupe_glass',
    'wooden_bar_muddler',
    'ice_bucket_tongs'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'copper_bar', 'matte_obsidian'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tinHeight = clamp(options.tinHeight, 0.28, 0.44, 0.34);
  const hasStrainerAndGarnish = options.hasStrainerAndGarnish !== undefined ? Boolean(options.hasStrainerAndGarnish) : true;
  const hasGripBand = options.hasGripBand !== undefined ? Boolean(options.hasGripBand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tinHeight, hasStrainerAndGarnish, hasGripBand, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    brushed_steel: {
      tin: '#B8C4D0', trim: '#D4A24C', grip: '#5A3A22', cork: '#9C6B3F',
      citrus: '#FF9E2C', citrusPith: '#FFF6E5', liquid: '#FF7043', glow: '#00E5FF'
    },
    copper_bar: {
      tin: '#C97B4B', trim: '#E6B84C', grip: '#3E2A1E', cork: '#8B5A32',
      citrus: '#62C354', citrusPith: '#F2F9E8', liquid: '#E85D75', glow: '#FF9E2C'
    },
    matte_obsidian: {
      tin: '#3A414A', trim: '#B8C4D0', grip: '#242930', cork: '#7D5430',
      citrus: '#FF9E2C', citrusPith: '#FFF6E5', liquid: '#2F81F7', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const coasterH = 0.016 * S;
  const baseH = 0.032 * S;
  const bodyH = tinHeight * S;
  const rCoaster = 0.128 * S;
  const rBot = 0.078 * S;
  const rTop = 0.112 * S;
  const domeH = 0.095 * S;
  const capH = 0.058 * S;
  const rCap = 0.050 * S;
  const rCitrus = 0.046 * S;
  const bodyY0 = coasterH + baseH - 0.004 * S;
  const bodyY1 = bodyY0 + bodyH;
  const totalTopY = hasStrainerAndGarnish ? (bodyY1 + domeH + capH) : (bodyY1 + 0.012 * S);

  const L = strictLayout({
    S, coasterH, baseH, bodyH, rCoaster, rBot, rTop, domeH, capH, rCap, rCitrus,
    bodyY0, bodyY1, totalTopY
  });

  const evalTinR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.bodyY0) / L.bodyH));
    return L.rBot + (L.rTop - L.rBot) * (u * 0.92 + Math.sin(u * Math.PI * 0.5) * 0.08);
  };

  const matTin = makeMat('mat_shaker_tin', 'primary_surface', {
    color: pal.tin, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_shaker_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_shaker_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.78, metalness: 0.03, microKind: 'knurled_grip'
  });
  const matCork = makeMat('mat_shaker_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matCitrus = makeMat('mat_shaker_citrus', 'organic_skin', {
    color: pal.citrus, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
  });
  const matPith = makeMat('mat_shaker_pith', 'organic_skin', {
    color: pal.citrusPith, roughness: 0.54, metalness: 0.0, aoMode: 'warm'
  });
  const matIce = makeMat('mat_shaker_ice', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
  });
  const matLiquid = makeMat('mat_shaker_liquid', 'emissive_core', {
    color: pal.liquid, roughness: 0.14, metalness: 0.04,
    emissive: pal.liquid, emissiveIntensity: nightMode ? 0.65 : 0.10,
    dayEmissive: pal.liquid, dayEmissiveIntensity: 0.10,
    nightEmissive: pal.liquid, nightEmissiveIntensity: 0.65
  });
  const matGlow = makeMat('mat_shaker_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shaker_tin) matByName.mat_shaker_tin.color.set(p.tin);
    if (matByName.mat_shaker_trim) matByName.mat_shaker_trim.color.set(p.trim);
    if (matByName.mat_shaker_grip) matByName.mat_shaker_grip.color.set(p.grip);
    if (matByName.mat_shaker_cork) matByName.mat_shaker_cork.color.set(p.cork);
    if (matByName.mat_shaker_citrus) matByName.mat_shaker_citrus.color.set(p.citrus);
    if (matByName.mat_shaker_pith) matByName.mat_shaker_pith.color.set(p.citrusPith);
    if (matByName.mat_shaker_liquid) {
      matByName.mat_shaker_liquid.color.set(p.liquid);
      setDayEmissive(matByName.mat_shaker_liquid, p.liquid, 0.10);
      setNightEmissive(matByName.mat_shaker_liquid, p.liquid, 0.65);
    }
    if (matByName.mat_shaker_glow) {
      matByName.mat_shaker_glow.color.set(gHex);
      setDayEmissive(matByName.mat_shaker_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_shaker_glow, gHex, 1.35);
    }
  });

  // 1. Cork coaster & weighted base plinth
  const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCoaster * 0.94, 0], [L.rCoaster, 0.004 * S],
    [L.rCoaster, L.coasterH - 0.004 * S], [L.rCoaster * 0.95, L.coasterH], [0, L.coasterH]
  ], 22));
  animGroup.add(markNamedPart(makeMesh('shaker_coaster', coasterGeo, matCork)));
  coasterGeo.dispose();

  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.coasterH - 0.003 * S], [L.rBot * 1.06, L.coasterH - 0.003 * S],
    [L.rBot * 1.12, L.coasterH + L.baseH * 0.28], [L.rBot * 1.12, L.coasterH + L.baseH * 0.72],
    [L.rBot * 1.02, L.coasterH + L.baseH], [0, L.coasterH + L.baseH]
  ], 22));
  animGroup.add(markNamedPart(makeMesh('shaker_weighted_base', baseGeo, matTrim)));
  baseGeo.dispose();

  const glowRingGeo = makeLatheProfile([
    [L.rBot * 1.08, L.coasterH + L.baseH * 0.36], [L.rBot * 1.16, L.coasterH + L.baseH * 0.42],
    [L.rBot * 1.16, L.coasterH + L.baseH * 0.60], [L.rBot * 1.08, L.coasterH + L.baseH * 0.66]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('shaker_base_glow_ring', glowRingGeo, matGlow, false)));
  glowRingGeo.dispose();

  const baseStudGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const stud = makeMesh(`shaker_base_stud_${i + 1}`, baseStudGeo, matTin);
    stud.position.set(Math.cos(ang) * L.rBot * 1.13, L.coasterH + L.baseH * 0.50, Math.sin(ang) * L.rBot * 1.13);
    animGroup.add(stud);
  }
  baseStudGeo.dispose();

  // 2. Main tapered shaker tin
  const tinPts = [[0, L.bodyY0], [L.rBot, L.bodyY0]];
  for (let k = 1; k <= 6; k++) {
    const y = L.bodyY0 + (k / 6) * L.bodyH;
    tinPts.push([evalTinR(y), y]);
  }
  if (hasStrainerAndGarnish) {
    tinPts.push([0, L.bodyY1]);
  } else {
    const liqY = L.bodyY0 + L.bodyH * 0.74;
    tinPts.push([L.rTop * 0.90, L.bodyY1], [L.rTop * 0.86, liqY], [0, liqY]);
  }
  const tinGeo = makeLatheProfile(tinPts, 24);
  const tinMesh = markNamedPart(makeMesh('shaker_main_tin', tinGeo, matTin));
  animGroup.add(tinMesh);
  tinGeo.dispose();

  const rimBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rTop * 0.94, L.bodyY1 - 0.012 * S], [L.rTop * 1.06, L.bodyY1 - 0.008 * S],
    [L.rTop * 1.06, L.bodyY1 + 0.008 * S], [L.rTop * 0.94, L.bodyY1 + 0.010 * S]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('shaker_rim_bead', rimBeadGeo, matTrim)));
  rimBeadGeo.dispose();

  // Rear ounce-measurement pips for back_34 visual richness
  const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const py = L.bodyY0 + L.bodyH * (0.24 + i * 0.18);
    const pr = evalTinR(py) + 0.002 * S;
    const pip = makeMesh(`shaker_measure_pip_${i + 1}`, pipGeo, matTrim);
    pip.position.set(0, py, -pr);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // 3. Cobbler strainer dome, fluted cap, medallion decal & citrus garnish OR open Boston contents
  if (hasStrainerAndGarnish) {
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rTop * 0.96, L.bodyY1 + 0.004 * S], [L.rTop * 1.08, L.bodyY1 + 0.008 * S],
      [L.rTop * 1.08, L.bodyY1 + 0.026 * S], [L.rTop * 0.98, L.bodyY1 + 0.032 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('shaker_collar_seam', collarGeo, matTrim)));
    collarGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, L.bodyY1 + 0.018 * S],
      [L.rTop * 1.01, L.bodyY1 + 0.018 * S],
      [L.rTop * 0.94, L.bodyY1 + L.domeH * 0.42],
      [L.rTop * 0.72, L.bodyY1 + L.domeH * 0.76],
      [L.rCap * 1.08, L.bodyY1 + L.domeH],
      [0, L.bodyY1 + L.domeH]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('shaker_strainer_dome', domeGeo, matTin)));
    domeGeo.dispose();

    const capY0 = L.bodyY1 + L.domeH - 0.004 * S;
    const capY1 = L.bodyY1 + L.domeH + L.capH;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, capY0], [L.rCap * 1.12, capY0], [L.rCap * 1.14, capY0 + 0.010 * S],
      [L.rCap * 1.04, capY1 - 0.008 * S], [L.rCap * 0.92, capY1], [0, capY1]
    ], 20));
    const capMesh = markNamedPart(makeMesh('shaker_cap_lid', capGeo, matTrim));
    animGroup.add(capMesh);
    capGeo.dispose();

    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, L.capH * 0.68, 0.010 * S, 0.003 * S, 1, 2.5));
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const fl = makeMesh(`shaker_cap_flute_${i + 1}`, fluteGeo, matTin);
      fl.position.set(Math.cos(ang) * L.rCap * 1.06, capY0 + L.capH * 0.50, Math.sin(ang) * L.rCap * 1.06);
      fl.rotation.y = -ang;
      animGroup.add(fl);
    }
    fluteGeo.dispose();

    const matCapDecal = makeCanvasDecal('mat_shaker_cap_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B313B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F2C14E';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MIX', w * 0.5, h * 0.52, w * 0.64);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });
    const capDecalDia = L.rCap * 1.56;
    mountSurfaceDecal('shaker_cap_medallion', capMesh, matCapDecal, [capDecalDia, capDecalDia], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Asymmetric citrus garnish wheel & cocktail pick seated cleanly on collar shoulder
    const gAng = 0.62;
    const gR = L.rTop * 1.04 + L.rCitrus * 0.42;
    const gY = L.bodyY1 + L.domeH * 0.28;
    const citrusGeo = makeLatheProfile([
      [0, -0.008 * S], [L.rCitrus, -0.008 * S], [L.rCitrus * 1.04, 0],
      [L.rCitrus, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const citrusMesh = markNamedPart(makeMesh('shaker_citrus_wheel', citrusGeo, matCitrus));
    citrusMesh.position.set(Math.cos(gAng) * gR, gY, Math.sin(gAng) * gR);
    citrusMesh.rotation.set(0.35, -gAng, 1.18);
    animGroup.add(citrusMesh);
    citrusGeo.dispose();

    const pithGeo = makeLatheProfile([
      [0, -0.009 * S], [L.rCitrus * 0.78, -0.009 * S], [L.rCitrus * 0.78, 0.009 * S], [0, 0.009 * S]
    ], 14);
    const pithMesh = makeMesh('shaker_citrus_pith', pithGeo, matPith);
    pithMesh.position.copy(citrusMesh.position);
    pithMesh.rotation.copy(citrusMesh.rotation);
    animGroup.add(pithMesh);
    pithGeo.dispose();

    const pickPts = [
      [Math.cos(gAng) * (L.rTop * 0.88), gY - 0.018 * S, Math.sin(gAng) * (L.rTop * 0.88)],
      [Math.cos(gAng) * (gR + 0.048 * S), gY + 0.056 * S, Math.sin(gAng) * (gR + 0.048 * S)]
    ];
    const pickGeo = makeTaperedTube(pickPts, [0.0045 * S, 0.0035 * S], 6, 6);
    animGroup.add(markNamedPart(makeMesh('shaker_garnish_pick', pickGeo, matTrim)));
    pickGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    const bead = makeMesh('shaker_pick_bead', beadGeo, matGlow, false);
    bead.position.set(pickPts[1][0], pickPts[1][1], pickPts[1][2]);
    animGroup.add(bead);
    beadGeo.dispose();
  } else {
    // Open Boston Shaker interior: opaque glossy cocktail meniscus + frosted ice cubes + barspoon
    const liqY = L.bodyY0 + L.bodyH * 0.78;
    const liqGeo = makeLatheProfile([
      [0, liqY - 0.020 * S], [L.rTop * 0.85, liqY - 0.020 * S],
      [L.rTop * 0.87, liqY], [0, liqY]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('shaker_inner_cocktail', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const iceGeo = makeRoundedBox(0.038 * S, 0.034 * S, 0.038 * S, 0.007 * S, 1, 2.4);
    for (const [idx, ix, iy, iz, rx, ry] of [
      [1, -0.024, 0.006, 0.018, 0.24, 0.55],
      [2, 0.028, 0.010, -0.016, -0.32, 1.15],
      [3, 0.002, 0.014, 0.026, 0.18, -0.70]
    ]) {
      const cube = makeMesh(`shaker_ice_cube_${idx}`, iceGeo, matIce, false);
      cube.position.set(ix * S, liqY + iy * S, iz * S);
      cube.rotation.set(rx, ry, 0.15 * idx);
      animGroup.add(cube);
    }
    iceGeo.dispose();

    const spoonPts = [
      [-0.018 * S, liqY - 0.022 * S, -0.012 * S],
      [0.056 * S, L.bodyY1 + 0.075 * S, 0.032 * S]
    ];
    const spoonGeo = makeTaperedTube(spoonPts, [0.006 * S, 0.0045 * S], 8, 6);
    animGroup.add(markNamedPart(makeMesh('shaker_barspoon_shaft', spoonGeo, matTrim)));
    spoonGeo.dispose();

    const finialGeo = makeSmoothBlob(0.013 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.4, scaleY: 1.35, seed: 5 });
    const finial = makeMesh('shaker_barspoon_finial', finialGeo, matTrim);
    finial.position.set(spoonPts[1][0], spoonPts[1][1], spoonPts[1][2]);
    animGroup.add(finial);
    finialGeo.dispose();
  }

  // 4. Optional knurled grip band, clamping rings, rivets & front badge decal
  if (hasGripBand) {
    const bandY0 = L.bodyY0 + L.bodyH * 0.26;
    const bandY1 = L.bodyY0 + L.bodyH * 0.66;
    const rB0 = evalTinR(bandY0) + 0.006 * S;
    const rB1 = evalTinR(bandY1) + 0.006 * S;
    const bandGeo = makeLatheProfile([
      [evalTinR(bandY0) - 0.002 * S, bandY0], [rB0, bandY0],
      [rB1, bandY1], [evalTinR(bandY1) - 0.002 * S, bandY1]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('shaker_grip_band', bandGeo, matGrip)));
    bandGeo.dispose();

    const ringBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [evalTinR(bandY0) - 0.002 * S, bandY0 - 0.008 * S], [rB0 + 0.005 * S, bandY0 - 0.005 * S],
      [rB0 + 0.005 * S, bandY0 + 0.007 * S], [evalTinR(bandY0) - 0.002 * S, bandY0 + 0.009 * S]
    ], 24));
    animGroup.add(makeMesh('shaker_grip_ring_bot', ringBotGeo, matTrim));
    ringBotGeo.dispose();

    const ringTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [evalTinR(bandY1) - 0.002 * S, bandY1 - 0.009 * S], [rB1 + 0.005 * S, bandY1 - 0.007 * S],
      [rB1 + 0.005 * S, bandY1 + 0.005 * S], [evalTinR(bandY1) - 0.002 * S, bandY1 + 0.008 * S]
    ], 24));
    animGroup.add(makeMesh('shaker_grip_ring_top', ringTopGeo, matTrim));
    ringTopGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const bandMidY = (bandY0 + bandY1) * 0.5;
    const rMidBand = evalTinR(bandMidY) + 0.007 * S;
    for (let i = 0; i < 4; i++) {
      const ang = (i * 0.5 + 0.25) * Math.PI;
      const riv = makeMesh(`shaker_grip_rivet_${i + 1}`, rivetGeo, matTrim);
      riv.position.set(Math.cos(ang) * rMidBand, bandMidY, Math.sin(ang) * rMidBand);
      animGroup.add(riv);
    }
    rivetGeo.dispose();

    const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.044 * S, 0.032 * S], [0.044 * S, 0.032 * S],
      [0.036 * S, -0.026 * S], [0, -0.042 * S], [-0.036 * S, -0.026 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const badgeMesh = markNamedPart(makeMesh('shaker_front_badge', badgeGeo, matTrim));
    badgeMesh.position.set(0, bandMidY, rMidBand + 0.002 * S);
    animGroup.add(badgeMesh);
    badgeGeo.dispose();

    const matBadgeDecal = makeCanvasDecal('mat_shaker_badge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#262C36';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BAR 24', w * 0.5, h * 0.52, w * 0.76);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('shaker_badge_decal', badgeMesh, matBadgeDecal, [0.064 * S, 0.034 * S], {
      face: '+z',
      offsetUV: [0, 0.004 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.bodyY0 + L.bodyH * 0.46, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.totalTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_shaker_tin',
    type: 'capsule',
    axis: 'y',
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