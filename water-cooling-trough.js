// Asset: water_cooling_trough | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized blacksmith quenching trough with hollowed basin, forged iron straps, drain spigot lever_pivot, and optional quench tools.
// Rig: hinge_mechanism | Align: bottom-only | 4-view vinyl_chibi craftsmanship.

export const meta = {
  id: 'water_cooling_trough',
  name: 'Water Cooling Trough',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.82,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'interactive_valve', 'customizable_colorway'],
  sceneTags: ['blacksmith', 'forge', 'trough', 'quenching', 'water', 'crafting', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of cooling water basin for quenching blades or steam VFX',
    slot_1: 'Left rim tool rest for blacksmith tongs, hammers, or hot ingots',
    top_stack: 'Right rim edge for small crafting props or oil flasks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'blacksmith_oak',
      options: ['blacksmith_oak', 'charred_ironwood', 'dwarven_granite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    troughWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.85,
      max: 1.55,
      step: 0.05
    },
    hasQuenchTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    valveOpen: {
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
      label: 'Blacksmith Oak Trough',
      values: { colorway: 'blacksmith_oak', accentColor: '', troughWidth: 1.18, hasQuenchTools: true, valveOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Basin',
      values: { colorway: 'charred_ironwood', accentColor: '', troughWidth: 0.86, hasQuenchTools: false, valveOpen: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Dwarven Quench Tank',
      values: { colorway: 'dwarven_granite', accentColor: '', troughWidth: 1.50, hasQuenchTools: true, valveOpen: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Forge Quench',
      values: { colorway: 'charred_ironwood', accentColor: '#FF6B1A', troughWidth: 1.22, hasQuenchTools: true, valveOpen: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Draining Stone Trough',
      values: { colorway: 'dwarven_granite', accentColor: '#00E5FF', troughWidth: 1.38, hasQuenchTools: false, valveOpen: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'blacksmith_stone_anvil',
    'forge_bellows_stand',
    'blacksmith_tool_rack',
    'coal_hearth_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['blacksmith_oak', 'charred_ironwood', 'dwarven_granite'], 'blacksmith_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const troughWidth = clamp(options.troughWidth, 0.85, 1.55, 1.18);
  const hasQuenchTools = options.hasQuenchTools !== undefined ? Boolean(options.hasQuenchTools) : true;
  const valveOpen = clamp(options.valveOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, troughWidth, hasQuenchTools, valveOpen, nightMode, scale: scaleVal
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
    blacksmith_oak: {
      body: '#9C6B3F', trim: '#6E4726', iron: '#3A414A', brass: '#D4A24C',
      grip: '#C93B4B', water: '#4FC3E8', waterDeep: '#1D6B8A', ember: '#FF8A24', stone: '#7A828E'
    },
    charred_ironwood: {
      body: '#5E4433', trim: '#3D2B1F', iron: '#2E343D', brass: '#C99646',
      grip: '#D6453A', water: '#3FB4D6', waterDeep: '#17546E', ember: '#FF6B1A', stone: '#616873'
    },
    dwarven_granite: {
      body: '#7A828E', trim: '#525964', iron: '#333A44', brass: '#E0AE52',
      grip: '#2F6FD6', water: '#5CD6EC', waterDeep: '#1E6E8C', ember: '#FF9E2C', stone: '#8B94A1'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.blacksmith_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const troughW = troughWidth * S;
  const troughH = 0.46 * S;
  const troughD = 0.64 * S;
  const wallThick = 0.068 * S;
  const basinDepth = troughH * 0.74;
  const innerW = troughW - wallThick * 2;
  const innerD = troughD - wallThick * 2;
  const legH = 0.30 * S;
  const skidH = 0.072 * S;
  const basinBottomY = legH - 0.02 * S;
  const basinCenterY = basinBottomY + troughH * 0.5;
  const rimTopY = basinBottomY + troughH;
  const basinFloorY = rimTopY - basinDepth;
  const waterLevelY = rimTopY - (0.075 + valveOpen * 0.085) * S;
  const legX = troughW * 0.5 - 0.145 * S;
  const spigotY = basinBottomY + 0.135 * S;
  const spigotZ = 0.055 * S;
  const spigotValveX = troughW * 0.5 + 0.068 * S;
  const shelfX = -troughW * 0.5 - 0.105 * S;
  const shelfY = rimTopY - 0.125 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, troughW, troughH, troughD, wallThick, basinDepth, innerW, innerD,
    legH, skidH, basinBottomY, basinCenterY, rimTopY, basinFloorY,
    waterLevelY, legX, spigotY, spigotZ, spigotValveX, shelfX, shelfY, smoothness
  });

  const isStone = colorway === 'dwarven_granite';
  const matBody = makeMat('mat_trough_body', isStone ? 'stone_mineral' : 'wood_natural', {
    color: pal.body,
    roughness: isStone ? 0.86 : 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: isStone ? 'stone' : 'wood',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_trough_trim', isStone ? 'stone_mineral' : 'wood_natural', {
    color: pal.trim,
    roughness: isStone ? 0.84 : 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: isStone ? 'stone' : 'wood'
  });
  const matIron = makeMat('mat_trough_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_trough_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_trough_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.44,
    metalness: 0.05,
    microTexture: true,
    microKind: 'leather'
  });
  const matWaterDeep = makeMat('mat_trough_water_deep', 'primary_surface', {
    color: pal.waterDeep,
    roughness: 0.18,
    metalness: 0.08
  });
  const matWater = makeMat('mat_trough_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.78,
    depthWrite: false
  });
  const matRipple = makeMat('mat_trough_ripple', 'glass_clear', {
    color: '#DDF6FF',
    roughness: 0.14,
    metalness: 0.06,
    transparent: true,
    opacity: 0.68,
    depthWrite: false
  });
  const matStoneProp = makeMat('mat_trough_stone_prop', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_trough_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.22,
    metalness: 0.18,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.blacksmith_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_trough_body) matByName.mat_trough_body.color.set(p.body);
    if (matByName.mat_trough_trim) matByName.mat_trough_trim.color.set(p.trim);
    if (matByName.mat_trough_iron) matByName.mat_trough_iron.color.set(p.iron);
    if (matByName.mat_trough_brass) matByName.mat_trough_brass.color.set(p.brass);
    if (matByName.mat_trough_grip) matByName.mat_trough_grip.color.set(p.grip);
    if (matByName.mat_trough_water) matByName.mat_trough_water.color.set(p.water);
    if (matByName.mat_trough_water_deep) matByName.mat_trough_water_deep.color.set(p.waterDeep);
    if (matByName.mat_trough_stone_prop) matByName.mat_trough_stone_prop.color.set(p.stone);
    if (matByName.mat_trough_ember) {
      matByName.mat_trough_ember.color.set(eHex);
      setDayEmissive(matByName.mat_trough_ember, eHex, 0.32);
      setNightEmissive(matByName.mat_trough_ember, eHex, 1.45);
    }
  });

  // 1. Primary Hollowed Basin
  const basinGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, L.wallThick, L.basinDepth, 0.018 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('trough_basin', basinGeo, matBody));
  basinMesh.position.set(0, L.basinCenterY, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // 2. Heavy Trestle Leg Frames & Cross-Stretcher
  const skidGeo = makeRoundedBox(0.115 * S, L.skidH, L.troughD * 0.96, 0.014 * S, 2, L.smoothness, 0.94);
  const legPostGeo = makeRoundedBox(0.088 * S, L.legH - L.skidH * 0.45, 0.095 * S, 0.012 * S, 2, L.smoothness);
  const cradleGeo = makeRoundedBox(0.105 * S, 0.056 * S, L.troughD * 0.88, 0.011 * S, 2, L.smoothness);
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.022 * S, 0.125 * S, 0.006 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.legX;

    const skid = markNamedPart(makeMesh(`trough_skid_${tag}`, skidGeo, matTrim));
    skid.position.set(xPos, L.skidH * 0.5, 0);
    animGroup.add(skid);

    const cradle = makeMesh(`trough_cradle_${tag}`, cradleGeo, matTrim);
    cradle.position.set(xPos, L.basinBottomY - 0.012 * S, 0);
    animGroup.add(cradle);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const post = makeMesh(`trough_leg_post_${tag}_${zTag}`, legPostGeo, matTrim);
      post.position.set(xPos, L.skidH * 0.55 + (L.legH - L.skidH * 0.45) * 0.5, sz * L.troughD * 0.29);
      animGroup.add(post);

      const pad = makeMesh(`trough_foot_shoe_${tag}_${zTag}`, footPadGeo, matIron);
      pad.position.set(xPos, 0.011 * S, sz * (L.troughD * 0.48 - 0.068 * S));
      animGroup.add(pad);
    }

    makeStrutBetween(
      `trough_knee_brace_${tag}`,
      [sx * (L.legX - 0.15 * S), 0.135 * S, 0],
      [sx * (L.legX - 0.02 * S), L.basinBottomY + 0.008 * S, 0],
      [0.024 * S, 0.022 * S],
      matTrim,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }
  skidGeo.dispose(); legPostGeo.dispose(); cradleGeo.dispose(); footPadGeo.dispose();

  const stretcherGeo = makeRoundedBox(L.legX * 2 + 0.04 * S, 0.062 * S, 0.088 * S, 0.012 * S, 2, L.smoothness);
  const stretcher = markNamedPart(makeMesh('trough_stretcher', stretcherGeo, matTrim));
  stretcher.position.set(0, 0.135 * S, 0);
  animGroup.add(stretcher);
  stretcherGeo.dispose();

  // 3. Forged Iron Horizontal Straps, Corner L-Brackets, Rim Caps & Domed Rivets
  const strapH = 0.048 * S;
  const strapT = 0.016 * S;
  const strapFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughW + 0.026 * S, strapH, strapT, 0.005 * S, 1, 2.8));
  const strapLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapT, strapH, L.troughD - 0.006 * S, 0.005 * S, 1, 2.8));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.troughH + 0.008 * S, 0.058 * S, 0.009 * S, 1, 2.9));
  const rimCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.020 * S, 0.082 * S, 0.006 * S, 1, 2.9));
  const rivetGeo = new THREE.SphereGeometry(0.0115 * S, 8, 6);

  const strapYs = [L.basinBottomY + 0.095 * S, L.rimTopY - 0.088 * S];
  for (const [si, sy] of strapYs.entries()) {
    for (const sz of [-1, 1]) {
      const barFB = makeMesh(`trough_strap_fb_${si + 1}_${sz > 0 ? 'f' : 'b'}`, strapFBGeo, matIron);
      barFB.position.set(0, sy, sz * (L.troughD * 0.5 + strapT * 0.45));
      animGroup.add(barFB);

      for (const rx of [-0.36, 0, 0.36]) {
        const riv = makeMesh(`trough_rivet_fb_${si + 1}_${sz > 0 ? 'f' : 'b'}_${Math.round((rx + 1) * 10)}`, rivetGeo, matBrass);
        riv.position.set(rx * L.troughW, sy, sz * (L.troughD * 0.5 + strapT * 0.92));
        animGroup.add(riv);
      }
    }
    for (const sx of [-1, 1]) {
      const barLR = makeMesh(`trough_strap_lr_${si + 1}_${sx > 0 ? 'l' : 'r'}`, strapLRGeo, matIron);
      barLR.position.set(sx * (L.troughW * 0.5 + strapT * 0.45), sy, 0);
      animGroup.add(barLR);
    }
  }

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`trough_corner_${tag}`, cornerGeo, matIron);
      corner.position.set(sx * (L.troughW * 0.5 - 0.010 * S), L.basinCenterY, sz * (L.troughD * 0.5 - 0.010 * S));
      animGroup.add(corner);

      const cap = makeMesh(`trough_rim_cap_${tag}`, rimCapGeo, matBrass);
      cap.position.set(sx * (L.troughW * 0.5 - 0.022 * S), L.rimTopY + 0.008 * S, sz * (L.troughD * 0.5 - 0.022 * S));
      animGroup.add(cap);
    }
  }
  strapFBGeo.dispose(); strapLRGeo.dispose(); cornerGeo.dispose(); rimCapGeo.dispose(); rivetGeo.dispose();

  // 4. Water Surface, Deep Under-Layer, Submerged Grate & Concentric Ripples
  const grateBarGeo = makeRoundedBox(L.innerW * 0.86, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.5);
  for (const [gi, gz] of [-0.14, 0, 0.14].entries()) {
    const bar = makeMesh(`trough_drain_grate_${gi + 1}`, grateBarGeo, matIron);
    bar.position.set(0, L.basinFloorY + 0.010 * S, gz * S);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  const deepWaterGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.022 * S, L.innerD - 0.008 * S, 0.005 * S, 1, 2.4);
  const deepWater = makeMesh('trough_water_deep', deepWaterGeo, matWaterDeep, false);
  deepWater.position.set(0, L.waterLevelY - 0.022 * S, 0);
  animGroup.add(deepWater);
  deepWaterGeo.dispose();

  const topWaterGeo = makeRoundedBox(L.innerW - 0.004 * S, 0.014 * S, L.innerD - 0.004 * S, 0.004 * S, 1, 2.4);
  const topWater = markNamedPart(makeMesh('trough_water_surface', topWaterGeo, matWater, false));
  topWater.position.set(0, L.waterLevelY, 0);
  animGroup.add(topWater);
  topWaterGeo.dispose();

  const rippleX = -L.innerW * 0.14;
  const rippleZ = 0.015 * S;
  for (const [ri, rRing] of [0.068 * S, 0.125 * S].entries()) {
    const ripGeo = new THREE.TorusGeometry(rRing, 0.0055 * S, 6, 20);
    const rip = makeMesh(`trough_water_ripple_${ri + 1}`, ripGeo, matRipple, false);
    rip.rotation.x = Math.PI * 0.5;
    rip.position.set(rippleX, L.waterLevelY + 0.007 * S, rippleZ);
    animGroup.add(rip);
    ripGeo.dispose();
  }

  // 5. Front Guild Crest Decal & Back Tie Rings (4-View Polish)
  const matCrestDecal = makeCanvasDecal('mat_trough_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B211A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.5 + 24, 58);
    ctx2d.lineTo(w * 0.5 - 24, 58);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('QUENCH', w * 0.5, h * 0.72, w * 0.78);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('trough_front_crest', basinMesh, matCrestDecal, [0.24 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const bossGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.018 * S], [0.014 * S, 0.026 * S], [0, 0.026 * S]], 12);
  const ringGeo = new THREE.TorusGeometry(0.044 * S, 0.0095 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * L.troughW * 0.26;
    const boss = makeMesh(`trough_back_boss_${tag}`, bossGeo, matIron);
    boss.rotation.x = -Math.PI * 0.5;
    boss.position.set(bx, L.basinCenterY + 0.02 * S, -L.troughD * 0.5 + 0.006 * S);
    animGroup.add(boss);

    const ring = makeMesh(`trough_back_ring_${tag}`, ringGeo, matIron);
    ring.position.set(bx, L.basinCenterY - 0.018 * S, -L.troughD * 0.5 - 0.020 * S);
    animGroup.add(ring);
  }
  bossGeo.dispose(); ringGeo.dispose();

  // 6. Right-Side (+X) Brass Drain Spigot & Articulated lever_pivot
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.016 * S],
    [0.036 * S, 0.024 * S], [0.034 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);
  const flange = markNamedPart(makeMesh('trough_spigot_flange', flangeGeo, matBrass));
  flange.rotation.z = -Math.PI * 0.5;
  flange.position.set(L.troughW * 0.5 - 0.010 * S, L.spigotY, L.spigotZ);
  animGroup.add(flange);
  flangeGeo.dispose();

  const spoutPts = [
    [L.troughW * 0.5 + 0.012 * S, L.spigotY, L.spigotZ],
    [L.spigotValveX, L.spigotY, L.spigotZ],
    [L.spigotValveX + 0.052 * S, L.spigotY - 0.006 * S, L.spigotZ],
    [L.spigotValveX + 0.068 * S, L.spigotY - 0.048 * S, L.spigotZ]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.022 * S, 0.021 * S, 0.019 * S, 0.017 * S], 14, 10, { capEnds: true });
  const spout = markNamedPart(makeMesh('trough_drain_spout', spoutGeo, matBrass));
  animGroup.add(spout);
  spoutGeo.dispose();

  const bonnetGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.026 * S], [0.018 * S, 0.038 * S], [0, 0.038 * S]
  ], 12);
  const bonnet = makeMesh('trough_valve_bonnet', bonnetGeo, matBrass);
  bonnet.position.set(L.spigotValveX, L.spigotY + 0.014 * S, L.spigotZ);
  animGroup.add(bonnet);
  bonnetGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.spigotValveX, L.spigotY + 0.048 * S, L.spigotZ], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-75, 0] },
    defaultOpenRatio: valveOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -valveOpen * 1.25] });

  const hubGeo = makeRoundedBox(0.034 * S, 0.028 * S, 0.034 * S, 0.007 * S, 1, 2.8);
  const leverHub = makeMesh('trough_lever_hub', hubGeo, matIron);
  leverHub.position.set(0, 0.004 * S, 0);
  leverOffset.add(leverHub);
  hubGeo.dispose();

  makeStrutBetween('trough_lever_arm', [0, 0.008 * S, 0], [0.026 * S, 0.115 * S, 0], [0.009 * S, 0.008 * S], matBrass, {
    embed: 0.008 * S, radialSeg: 8, parent: leverOffset
  });

  const gripGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0.004 * S], [0.021 * S, 0.026 * S],
    [0.022 * S, 0.068 * S], [0.015 * S, 0.090 * S], [0, 0.094 * S]
  ], 12);
  const leverGrip = markNamedPart(makeMesh('trough_lever_grip', gripGeo, matGrip));
  leverGrip.position.set(0.026 * S, 0.105 * S, 0);
  leverGrip.rotation.z = -0.22;
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const valveGem = makeMesh('trough_valve_indicator', new THREE.OctahedronGeometry(0.014 * S, 0), matEmber, false);
  valveGem.position.set(0.046 * S, 0.200 * S, 0);
  leverOffset.add(valveGem);

  // 7. Optional Quenching Forge Tools, Side Drying Shelf & Hot Blade (Structure Knob)
  if (hasQuenchTools) {
    const shelfGeo = makeRoundedBox(0.185 * S, 0.036 * S, L.troughD * 0.66, 0.009 * S, 2, L.smoothness);
    const shelf = markNamedPart(makeMesh('trough_side_shelf', shelfGeo, matTrim));
    shelf.position.set(L.shelfX, L.shelfY, 0);
    animGroup.add(shelf);
    shelfGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `trough_shelf_bracket_${sz > 0 ? 'f' : 'b'}`,
        [-L.troughW * 0.5 + 0.012 * S, L.shelfY - 0.12 * S, sz * L.troughD * 0.20],
        [L.shelfX - 0.04 * S, L.shelfY - 0.010 * S, sz * L.troughD * 0.20],
        [0.013 * S, 0.011 * S],
        matIron,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const whetGeo = makeRoundedBox(0.105 * S, 0.042 * S, 0.195 * S, 0.010 * S, 2, 2.4);
    const whetstone = markNamedPart(makeMesh('trough_whetstone', whetGeo, matStoneProp));
    whetstone.position.set(L.shelfX, L.shelfY + 0.036 * S, 0.035 * S);
    whetstone.rotation.y = 0.08;
    animGroup.add(whetstone);
    whetGeo.dispose();

    const tongArmPtsA = [
      [-L.troughW * 0.34, L.rimTopY + 0.016 * S, 0.28 * S],
      [-L.troughW * 0.31, L.rimTopY + 0.018 * S, 0.06 * S],
      [-L.troughW * 0.28, L.rimTopY + 0.016 * S, -0.11 * S]
    ];
    const tongArmPtsB = [
      [-L.troughW * 0.26, L.rimTopY + 0.016 * S, 0.28 * S],
      [-L.troughW * 0.31, L.rimTopY + 0.024 * S, 0.06 * S],
      [-L.troughW * 0.34, L.rimTopY + 0.016 * S, -0.11 * S]
    ];
    const tongGeoA = makeTaperedTube(tongArmPtsA, [0.0085 * S, 0.010 * S, 0.0075 * S], 12, 8, { capEnds: true });
    const tongGeoB = makeTaperedTube(tongArmPtsB, [0.0085 * S, 0.010 * S, 0.0075 * S], 12, 8, { capEnds: true });
    const tongA = markNamedPart(makeMesh('trough_tongs_arm_a', tongGeoA, matIron));
    const tongB = makeMesh('trough_tongs_arm_b', tongGeoB, matIron);
    animGroup.add(tongA, tongB);
    tongGeoA.dispose(); tongGeoB.dispose();

    const tongPin = makeMesh('trough_tongs_pin', new THREE.SphereGeometry(0.012 * S, 8, 6), matBrass);
    tongPin.position.set(-L.troughW * 0.31, L.rimTopY + 0.022 * S, 0.06 * S);
    animGroup.add(tongPin);

    // Diagonally dipped quenching blade blank resting on rear rim & dipping into ripple center
    const bladeShape = [
      [-0.024 * S, 0], [0.024 * S, 0], [0.020 * S, 0.26 * S], [0, 0.31 * S], [-0.020 * S, 0.26 * S]
    ];
    const bladeColdGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeShape, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    const bladeCold = markNamedPart(makeMesh('trough_quench_blade_tang', bladeColdGeo, matIron));
    bladeCold.position.set(rippleX - 0.05 * S, L.rimTopY + 0.025 * S, -L.troughD * 0.26);
    bladeCold.rotation.set(0.72, 0.18, -0.12);
    animGroup.add(bladeCold);
    bladeColdGeo.dispose();

    const hotTipGeo = makeRoundedBox(0.046 * S, 0.145 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    const hotTip = markNamedPart(makeMesh('trough_quench_ember_tip', hotTipGeo, matEmber, false));
    hotTip.position.set(rippleX, L.waterLevelY + 0.018 * S, rippleZ - 0.02 * S);
    hotTip.rotation.set(0.72, 0.18, -0.12);
    animGroup.add(hotTip);
    hotTipGeo.dispose();

    const steamPts1 = [
      [rippleX - 0.015 * S, L.waterLevelY + 0.045 * S, rippleZ],
      [rippleX + 0.025 * S, L.waterLevelY + 0.135 * S, rippleZ - 0.015 * S],
      [rippleX - 0.018 * S, L.waterLevelY + 0.225 * S, rippleZ + 0.012 * S]
    ];
    const steamPts2 = [
      [rippleX + 0.032 * S, L.waterLevelY + 0.055 * S, rippleZ + 0.025 * S],
      [rippleX + 0.005 * S, L.waterLevelY + 0.125 * S, rippleZ + 0.040 * S],
      [rippleX + 0.036 * S, L.waterLevelY + 0.195 * S, rippleZ + 0.015 * S]
    ];
    const steamGeo1 = makeTaperedTube(steamPts1, [0.008 * S, 0.014 * S, 0.005 * S], 10, 7, { capEnds: true });
    const steamGeo2 = makeTaperedTube(steamPts2, [0.007 * S, 0.012 * S, 0.004 * S], 10, 7, { capEnds: true });
    const steam1 = makeMesh('trough_steam_wisp_1', steamGeo1, matRipple, false);
    const steam2 = makeMesh('trough_steam_wisp_2', steamGeo2, matRipple, false);
    steam1.userData.allowFloat = true;
    steam2.userData.allowFloat = true;
    animGroup.add(steam1, steam2);
    steamGeo1.dispose(); steamGeo2.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.waterLevelY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.troughW * 0.30, L.rimTopY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.troughW * 0.34, L.rimTopY + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_trough_body',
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