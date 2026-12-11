// Asset: artisan_mixing_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'artisan_mixing_bowl',
  name: 'Artisan Mixing Bowl',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_prop', 'customizable_colorway'],
  sceneTags: ['kitchen', 'cooking', 'baking', 'bowl', 'culinary', 'food', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup grip center for carrying or displaying the mixing bowl',
    interior_socket: 'Center of the bowl cavity above the batter surface for extra ingredients or garnishes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_ceramic',
      options: ['cream_ceramic', 'brushed_steel', 'cobalt_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.30,
      max: 0.85,
      step: 0.05
    },
    hasUtensils: {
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
      label: 'Cream Stoneware Bowl',
      values: { colorway: 'cream_ceramic', accentColor: '', bowlWidth: 0.36, fillRatio: 0.62, hasUtensils: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Steel Prep Bowl',
      values: { colorway: 'brushed_steel', accentColor: '', bowlWidth: 0.28, fillRatio: 0.35, hasUtensils: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Cobalt Baker Bowl',
      values: { colorway: 'cobalt_enamel', accentColor: '', bowlWidth: 0.46, fillRatio: 0.82, hasUtensils: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Warm Kitchen Night Bowl',
      values: { colorway: 'cobalt_enamel', accentColor: '#FF9E2C', bowlWidth: 0.38, fillRatio: 0.68, hasUtensils: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Mixing Basin',
      values: { colorway: 'brushed_steel', accentColor: '#E07A5F', bowlWidth: 0.42, fillRatio: 0.50, hasUtensils: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_rolling_pin',
    'ceramic_measuring_cups',
    'artisan_flour_sack',
    'copper_saucepan'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile, makeGroup,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_ceramic', 'brushed_steel', 'cobalt_enamel'], 'cream_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlWidth = clamp(options.bowlWidth, 0.28, 0.46, 0.36);
  const fillRatio = clamp(options.fillRatio, 0.30, 0.85, 0.62);
  const hasUtensils = options.hasUtensils !== undefined ? Boolean(options.hasUtensils) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlWidth, fillRatio, hasUtensils, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    cream_ceramic: {
      bowl: '#F4E9D8',
      bowlRough: 0.42,
      bowlMetal: 0.04,
      bowlHdrMetal: 0.06,
      rim: '#C86D51',
      foot: '#8E3B3B',
      metal: '#B8C4D0',
      wood: '#9C6B3F',
      batter: '#F7E3A8',
      glow: '#FF9E2C'
    },
    brushed_steel: {
      bowl: '#C2CCD6',
      bowlRough: 0.26,
      bowlMetal: 0.54,
      bowlHdrMetal: 0.90,
      rim: '#3E4652',
      foot: '#2F3540',
      metal: '#D6DFE8',
      wood: '#B58453',
      batter: '#7A4628',
      glow: '#00E5FF'
    },
    cobalt_enamel: {
      bowl: '#2F5FA8',
      bowlRough: 0.34,
      bowlMetal: 0.08,
      bowlHdrMetal: 0.14,
      rim: '#FFF6E5',
      foot: '#D4A24C',
      metal: '#D4A24C',
      wood: '#8B5A32',
      batter: '#F2A6B3',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_ceramic;
  const glowHex = resolveHex(accentColor, pal.glow);
  const rimHex = resolveHex(accentColor, pal.rim);

  const S = scaleVal;
  const rRim = bowlWidth * 0.5 * S;
  const rBase = rRim * 0.58;
  const bowlH = bowlWidth * 0.56 * S;
  const footH = 0.016 * S;
  const wallThick = 0.015 * S;
  const innerFloorY = footH + 0.014 * S;
  const rimTopY = footH + bowlH;
  const batterY = innerFloorY + (rimTopY - innerFloorY - 0.024 * S) * fillRatio;

  const L = strictLayout({
    S, rRim, rBase, bowlH, footH, wallThick, innerFloorY, rimTopY, batterY
  });

  const evalOuterR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.footH) / L.bowlH));
    return L.rBase + (L.rRim - L.rBase) * Math.pow(u, 0.58);
  };
  const evalInnerR = (y) => Math.max(0.02 * S, evalOuterR(y) - L.wallThick);

  const matBowl = makeMat('mat_bowl_body', 'primary_surface', {
    color: pal.bowl,
    roughness: pal.bowlRough,
    metalness: pal.bowlMetal,
    hdrMetalness: pal.bowlHdrMetal
  });
  const matRim = makeMat('mat_bowl_trim', 'secondary_trim', {
    color: rimHex,
    roughness: 0.38,
    metalness: 0.10
  });
  const matFoot = makeMat('mat_bowl_foot', 'secondary_trim', {
    color: pal.foot,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_bowl_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_bowl_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matBatter = makeMat('mat_bowl_batter', 'organic_skin', {
    color: pal.batter,
    roughness: 0.16,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matGlow = makeMat('mat_bowl_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_ceramic;
    const gHex = rHex(applied.accentColor, p.glow);
    const rTrim = rHex(applied.accentColor, p.rim);
    if (matByName.mat_bowl_body) {
      matByName.mat_bowl_body.color.set(p.bowl);
      setBasePbr(matByName.mat_bowl_body, { roughness: p.bowlRough, metalness: p.bowlMetal, hdrMetalness: p.bowlHdrMetal });
    }
    if (matByName.mat_bowl_trim) matByName.mat_bowl_trim.color.set(rTrim);
    if (matByName.mat_bowl_foot) matByName.mat_bowl_foot.color.set(p.foot);
    if (matByName.mat_bowl_metal) matByName.mat_bowl_metal.color.set(p.metal);
    if (matByName.mat_bowl_wood) matByName.mat_bowl_wood.color.set(p.wood);
    if (matByName.mat_bowl_batter) matByName.mat_bowl_batter.color.set(p.batter);
    if (matByName.mat_bowl_glow) {
      matByName.mat_bowl_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bowl_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_bowl_glow, gHex, 1.35);
    }
  });

  // 1. Non-slip silicone base foot ring (watertight)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase * 1.03, L.footH * 0.45],
    [L.rBase * 1.00, L.footH * 1.08],
    [0, L.footH * 1.08]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('bowl_silicone_foot', footGeo, matFoot)));
  footGeo.dispose();

  // 2. Double-walled watertight sculpted mixing bowl
  const bowlPts = [
    [0, L.footH * 0.72],
    [L.rBase * 0.95, L.footH * 0.72],
    [L.rBase, L.footH]
  ];
  for (let i = 1; i <= 7; i++) {
    const u = (i / 7) * 0.92;
    const y = L.footH + u * L.bowlH;
    bowlPts.push([evalOuterR(y), y]);
  }
  bowlPts.push(
    [L.rRim + 0.008 * S, L.rimTopY - 0.005 * S],
    [L.rRim + 0.011 * S, L.rimTopY + 0.004 * S],
    [L.rRim - 0.001 * S, L.rimTopY + 0.010 * S],
    [L.rRim - L.wallThick, L.rimTopY + 0.003 * S]
  );
  for (let i = 6; i >= 1; i--) {
    const u = (i / 7) * 0.90;
    const y = L.footH + u * L.bowlH;
    bowlPts.push([evalInnerR(y), y]);
  }
  bowlPts.push(
    [Math.max(0.02 * S, L.rBase - L.wallThick * 1.15), L.innerFloorY],
    [0, L.innerFloorY]
  );
  const bowlGeo = makeLatheProfile(bowlPts, 28);
  const bowlMesh = markNamedPart(makeMesh('bowl_body', bowlGeo, matBowl));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // 3. Proud decorative stoneware belly bands (stepped cleanly outside outer wall)
  for (const [bName, uMid, bandH, protrude] of [
    ['bowl_band_lower', 0.34, 0.016 * S, 0.006 * S],
    ['bowl_band_upper', 0.72, 0.014 * S, 0.0055 * S]
  ]) {
    const y0 = L.footH + uMid * L.bowlH - bandH * 0.5;
    const y1 = L.footH + uMid * L.bowlH + bandH * 0.5;
    const r0 = evalOuterR(y0);
    const r1 = evalOuterR(y1);
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [r0 - 0.004 * S, y0],
      [r0 + protrude, y0 + bandH * 0.22],
      [r1 + protrude, y1 - bandH * 0.22],
      [r1 - 0.004 * S, y1]
    ], 24));
    animGroup.add(makeMesh(bName, bandGeo, matRim));
    bandGeo.dispose();
  }

  // 4. Asymmetric pouring spout on +X rim
  const spoutPts = [
    [-0.036 * S, 0],
    [-0.022 * S, 0.034 * S],
    [0, 0.044 * S],
    [0.022 * S, 0.034 * S],
    [0.036 * S, 0]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.018 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.007 * S, bevelSegments: 2
  }));
  const spoutMesh = markNamedPart(makeMesh('bowl_pour_spout', spoutGeo, matRim));
  spoutMesh.rotation.y = Math.PI * 0.5;
  spoutMesh.position.set(L.rRim - 0.004 * S, L.rimTopY + 0.001 * S, 0);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // 5. Ergonomic side loop handle on -X wall + escutcheon collars + rivets
  const yHandleTop = L.footH + L.bowlH * 0.80;
  const yHandleBot = L.footH + L.bowlH * 0.36;
  const rHT = evalOuterR(yHandleTop);
  const rHB = evalOuterR(yHandleBot);
  const handlePts = [
    [-(rHT - 0.012 * S), yHandleTop, 0],
    [-(rHT + 0.028 * S), yHandleTop + 0.008 * S, 0],
    [-(rHT + 0.056 * S), (yHandleTop + yHandleBot) * 0.5 + 0.010 * S, 0],
    [-(rHB + 0.044 * S), yHandleBot - 0.006 * S, 0],
    [-(rHB - 0.012 * S), yHandleBot, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.011 * S, 0.014 * S, 0.015 * S, 0.013 * S, 0.011 * S], 14, 10, {
    profile: 'round'
  });
  animGroup.add(markNamedPart(makeMesh('bowl_side_handle', handleGeo, matRim)));
  handleGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.034 * S, 0.034 * S, 0.007 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (const [cTag, cy, cr] of [['top', yHandleTop, rHT], ['bot', yHandleBot, rHB]]) {
    const col = makeMesh(`bowl_handle_collar_${cTag}`, collarGeo, matMetal);
    col.position.set(-(cr + 0.001 * S), cy, 0);
    animGroup.add(col);
    const riv = makeMesh(`bowl_handle_rivet_${cTag}`, rivetGeo, matMetal);
    riv.position.set(-(cr + 0.009 * S), cy + 0.011 * S, 0);
    animGroup.add(riv);
  }
  collarGeo.dispose();

  // 6. Front +Z measuring plaque, canvas decal, and night indicator jewel
  const yFront = L.footH + L.bowlH * 0.53;
  const rFront = evalOuterR(yFront);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.058 * S, 0.018 * S, 0.007 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('bowl_front_plaque', plaqueGeo, matRim));
  plaqueMesh.position.set(0, yFront, rFront - 0.002 * S);
  plaqueMesh.rotation.x = -0.22;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matMeasureDecal = makeCanvasDecal('mat_bowl_measure_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#6E4726';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAKE CO.', w * 0.5, h * 0.34, w - 36);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#C86D51';
    ctx2d.fillText('750 ML', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.05 });

  mountSurfaceDecal('bowl_measure_decal', plaqueMesh, matMeasureDecal, [0.082 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: plaqueMesh
  });

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const statusGem = markNamedPart(makeMesh('bowl_status_gem', gemGeo, matGlow, false));
  statusGem.position.set(0, 0.030 * S, 0.009 * S);
  plaqueMesh.add(statusGem);
  gemGeo.dispose();

  // 7. Back -Z stoneware capacity crest + studs (back_34 view detail)
  const backCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.016 * S, 0.007 * S, 2, 2.4));
  const backCrest = makeMesh('bowl_back_crest', backCrestGeo, matRim);
  backCrest.position.set(0, yFront, -(rFront - 0.002 * S));
  backCrest.rotation.x = 0.22;
  animGroup.add(backCrest);
  backCrestGeo.dispose();

  for (const sx of [-1, 1]) {
    const bStud = makeMesh(`bowl_back_stud_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    bStud.position.set(sx * 0.024 * S, 0, -0.008 * S);
    backCrest.add(bStud);
  }
  rivetGeo.dispose();

  // 8. Creamy swirled batter interior (opaque glossy, strictly inside inner wall)
  const rBatterBot = Math.max(0.02 * S, L.rBase - L.wallThick * 1.25);
  const yBatterMid = L.innerFloorY + (L.batterY - L.innerFloorY) * 0.55;
  const rBatterMid = evalInnerR(yBatterMid) - 0.004 * S;
  const rBatterTop = evalInnerR(L.batterY) - 0.003 * S;
  const batterGeo = makeLatheProfile([
    [0, L.innerFloorY + 0.004 * S],
    [rBatterBot, L.innerFloorY + 0.004 * S],
    [rBatterMid, yBatterMid],
    [rBatterTop, L.batterY - 0.004 * S],
    [rBatterTop * 0.94, L.batterY],
    [0, L.batterY]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('bowl_batter_fill', batterGeo, matBatter)));
  batterGeo.dispose();

  for (const [sIdx, rStart, rEnd, angStart] of [
    [1, rBatterTop * 0.72, rBatterTop * 0.18, 0.2],
    [2, rBatterTop * 0.58, rBatterTop * 0.10, Math.PI + 0.4]
  ]) {
    const swPts = [];
    for (let k = 0; k <= 9; k++) {
      const t = k / 9;
      const a = angStart + t * Math.PI * 1.65;
      const rr = rStart + (rEnd - rStart) * t;
      swPts.push([Math.cos(a) * rr, L.batterY + 0.003 * S + Math.sin(t * Math.PI) * 0.007 * S, Math.sin(a) * rr]);
    }
    const swGeo = makeTaperedTube(swPts, [0.007 * S, 0.011 * S, 0.009 * S, 0.005 * S], 14, 7, { profile: 'round' });
    animGroup.add(makeMesh(`bowl_batter_swirl_${sIdx}`, swGeo, matBatter));
    swGeo.dispose();
  }

  const peakGeo = makeSmoothBlob(0.024 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.10, seed: 11
  });
  const peakMesh = makeMesh('bowl_batter_peak', peakGeo, matBatter);
  peakMesh.position.set(0.010 * S, L.batterY + 0.008 * S, 0.012 * S);
  animGroup.add(peakMesh);
  peakGeo.dispose();

  // 9. Optional culinary utensils (Wooden Mixing Spoon + Balloon Wire Whisk)
  if (hasUtensils) {
    const rContact = L.rRim - L.wallThick - 0.010 * S;
    const yContact = L.rimTopY + 0.013 * S;
    const yBot = L.innerFloorY + 0.026 * S;

    const placeUtensilGroup = (grp, azRad, rBotOffset, latOffset) => {
      const dR = rContact - rBotOffset;
      const dY = yContact - yBot;
      const tilt = Math.atan2(dR, dY);
      const cx = Math.cos(azRad);
      const sz = Math.sin(azRad);
      const px = -sz * latOffset;
      const pz = cx * latOffset;
      grp.position.set(cx * rBotOffset + px, yBot, sz * rBotOffset + pz);
      grp.rotation.order = 'YXZ';
      grp.rotation.y = Math.atan2(cx, sz);
      grp.rotation.x = tilt;
      return Math.hypot(dR, dY);
    };

    // 9A. Carved Wooden Mixing Spoon (leaning rear-right)
    const spoonGroup = makeGroup('wooden_spoon_group');
    const spoonSpan = placeUtensilGroup(spoonGroup, -Math.PI * 0.72 + (rand() - 0.5) * 0.06, -0.022 * S, -0.018 * S);
    const spoonTotalLen = spoonSpan + 0.105 * S;

    const spoonHandleGeo = makeTaperedTube(
      [[0, 0.048 * S, 0], [0, spoonSpan * 0.55, 0], [0, spoonTotalLen, 0]],
      [0.0075 * S, 0.009 * S, 0.0115 * S],
      10, 8, { profile: 'round' }
    );
    spoonGroup.add(markNamedPart(makeMesh('spoon_handle', spoonHandleGeo, matWood)));
    spoonHandleGeo.dispose();

    const spoonHeadGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.92, scaleY: 1.38, scaleZ: 0.36, seed: 5
    });
    const spoonHead = markNamedPart(makeMesh('spoon_head', spoonHeadGeo, matWood));
    spoonHead.position.set(0, 0.026 * S, 0);
    spoonGroup.add(spoonHead);
    spoonHeadGeo.dispose();

    const dripGeo = makeSmoothBlob(0.018 * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.4, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.52, seed: 9
    });
    const dripMesh = makeMesh('spoon_batter_drip', dripGeo, matBatter);
    dripMesh.position.set(0, 0.022 * S, 0.009 * S);
    spoonGroup.add(dripMesh);
    dripGeo.dispose();

    animGroup.add(spoonGroup);

    // 9B. Balloon Wire Whisk (leaning rear-left)
    const whiskGroup = makeGroup('balloon_whisk_group');
    const whiskSpan = placeUtensilGroup(whiskGroup, -Math.PI * 0.28 + (rand() - 0.5) * 0.06, -0.018 * S, 0.020 * S);
    const handleStart = whiskSpan - 0.025 * S;
    const handleLen = 0.125 * S;

    const whiskHandleGeo = makeLatheProfile([
      [0, handleStart],
      [0.012 * S, handleStart],
      [0.016 * S, handleStart + handleLen * 0.55],
      [0.014 * S, handleStart + handleLen * 0.92],
      [0, handleStart + handleLen]
    ], 14);
    whiskGroup.add(markNamedPart(makeMesh('whisk_handle', whiskHandleGeo, matWood)));
    whiskHandleGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, handleStart - 0.018 * S],
      [0.011 * S, handleStart - 0.018 * S],
      [0.0135 * S, handleStart + 0.012 * S],
      [0, handleStart + 0.012 * S]
    ], 12));
    whiskGroup.add(makeMesh('whisk_ferrule', ferruleGeo, matMetal));
    ferruleGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, handleStart + handleLen - 0.008 * S],
      [0.013 * S, handleStart + handleLen - 0.008 * S],
      [0.010 * S, handleStart + handleLen + 0.008 * S],
      [0, handleStart + handleLen + 0.008 * S]
    ], 12));
    whiskGroup.add(makeMesh('whisk_end_cap', capGeo, matMetal));
    capGeo.dispose();

    const loopMesh = makeMesh('whisk_hang_loop', new THREE.TorusGeometry(0.011 * S, 0.003 * S, 6, 12), matMetal);
    loopMesh.position.set(0, handleStart + handleLen + 0.015 * S, 0);
    whiskGroup.add(loopMesh);

    const wireLen = handleStart - 0.014 * S;
    const rBalloon = 0.036 * S;
    for (let wIdx = 0; wIdx < 5; wIdx++) {
      const wAng = (wIdx / 5) * Math.PI;
      const ca = Math.cos(wAng);
      const sa = Math.sin(wAng);
      const wirePts = [
        [ca * 0.005 * S, handleStart - 0.010 * S, sa * 0.005 * S],
        [ca * rBalloon * 0.72, wireLen * 0.62, sa * rBalloon * 0.72],
        [ca * rBalloon, wireLen * 0.24, sa * rBalloon],
        [0, 0.004 * S, 0],
        [-ca * rBalloon, wireLen * 0.24, -sa * rBalloon],
        [-ca * rBalloon * 0.72, wireLen * 0.62, -sa * rBalloon * 0.72],
        [-ca * 0.005 * S, handleStart - 0.010 * S, -sa * 0.005 * S]
      ];
      const wireGeo = makeTaperedTube(wirePts, 0.0024 * S, 16, 6, { profile: 'round' });
      whiskGroup.add(makeMesh(`whisk_wire_${wIdx + 1}`, wireGeo, matMetal));
      wireGeo.dispose();
    }

    animGroup.add(whiskGroup);
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.bowlH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.batterY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_mixing_bowl',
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