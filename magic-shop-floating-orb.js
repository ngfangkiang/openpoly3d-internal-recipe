// Asset: magic_shop_floating_orb | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Arcane shop crystal orb levitating above a fluted stone-and-brass pedestal with counter-rotating astrolabe rings.

export const meta = {
  id: 'magic_shop_floating_orb',
  name: 'Magic Shop Floating Orb',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'arcane_focus', 'customizable_colorway'],
  sceneTags: ['magic_shop', 'orb', 'arcane', 'lamp', 'crystal', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    arcane_orb_slot: 'Center of the levitating crystal orb for status auras or spell VFX',
    vfx_origin: 'Core emitter anchor inside the floating orb for pulse and trail effects',
    top_stack: 'Pedestal front ledge slot for small magic shop trinkets or potions'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_cobalt',
      options: ['arcane_cobalt', 'alchemist_amber', 'crimson_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    orbRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.16,
      max: 0.28,
      step: 0.02
    },
    ringCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 0,
      max: 2,
      step: 1
    },
    hasShopProps: {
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
      label: 'Arcane Cobalt Orb',
      values: { colorway: 'arcane_cobalt', accentColor: '', orbRadius: 0.22, ringCount: 2, hasShopProps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Apprentice Table Orb',
      values: { colorway: 'alchemist_amber', accentColor: '', orbRadius: 0.16, ringCount: 0, hasShopProps: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Archmage Grand Orrery',
      values: { colorway: 'crimson_velvet', accentColor: '', orbRadius: 0.28, ringCount: 2, hasShopProps: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Seer Beacon',
      values: { colorway: 'arcane_cobalt', accentColor: '#00E5FF', orbRadius: 0.24, ringCount: 2, hasShopProps: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single-Ring Alchemist Focus',
      values: { colorway: 'alchemist_amber', accentColor: '#FF9E2C', orbRadius: 0.20, ringCount: 1, hasShopProps: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_potion_shelf',
    'alchemist_brewing_cauldron',
    'spellbook_lectern_stand',
    'hanging_magic_shop_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeVfxAlphaGradient,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_cobalt', 'alchemist_amber', 'crimson_velvet'], 'arcane_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const orbRadius = clamp(options.orbRadius, 0.16, 0.28, 0.22);
  const ringCount = clampInt(options.ringCount, 0, 2, 2);
  const hasShopProps = options.hasShopProps !== undefined ? Boolean(options.hasShopProps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, orbRadius, ringCount, hasShopProps, nightMode, scale: scaleVal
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
    arcane_cobalt:   { stone: '#687082', wood: '#5A3A28', brass: '#D8A648', iron: '#343B47', cloth: '#2B4C8C', glass: '#9CE3FF', core: '#00D8FF', wax: '#FFF2D6', flame: '#FF9E2C' },
    alchemist_amber: { stone: '#7C746A', wood: '#6E4726', brass: '#E0AE4C', iron: '#3E3834', cloth: '#3B6E4C', glass: '#FFE4A8', core: '#FF9E2C', wax: '#FFF6E5', flame: '#FF7034' },
    crimson_velvet:  { stone: '#5E5866', wood: '#4D2B24', brass: '#E2B452', iron: '#2F2C36', cloth: '#9E2A3B', glass: '#F5B8FF', core: '#FF3B6B', wax: '#FBEBD4', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_cobalt;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const footH = 0.044 * S;
  const plinthW = 0.48 * S;
  const plinthLowerH = 0.15 * S;
  const plinthStepY = footH + plinthLowerH;
  const plinthUpperH = 0.085 * S;
  const rPlinthUpper = 0.21 * S;
  const colBotY = plinthStepY + plinthUpperH;
  const colH = 0.42 * S;
  const rCol = 0.095 * S;
  const capitalBotY = colBotY + colH;
  const capitalH = 0.125 * S;
  const dishRimY = capitalBotY + capitalH;
  const rDish = 0.195 * S;
  const rOrb = orbRadius * S;
  const rCore = rOrb * 0.60;
  const rRingInner = rOrb + 0.038 * S;
  const rRingOuter = rOrb + 0.078 * S;
  const orbCenterY = dishRimY + 0.078 * S + rOrb;
  const rCandle = 0.034 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthLowerH, plinthStepY, plinthUpperH, rPlinthUpper,
    colBotY, colH, rCol, capitalBotY, capitalH, dishRimY, rDish,
    rOrb, rCore, rRingInner, rRingOuter, orbCenterY, rCandle, ringCount, hasShopProps
  });

  const matStone = makeMat('mat_orb_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_orb_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matBrass = makeMat('mat_orb_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_orb_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCloth = makeMat('mat_orb_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_orb_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.52, metalness: 0.0
  });
  const matGlass = makeMat('mat_orb_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide,
    renderOrder: 6
  });
  const matCore = makeMat('mat_orb_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_orb_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.18, metalness: 0.05,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.45 : 0.48,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.48,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.45
  });

  const glyphTex = makeVfxAlphaGradient('arcane_glyph_band', {
    size: 256, wrap: 'repeat', seed: 19, colorRamp: ['#FFFFFF', coreHex, pal.brass, coreHex]
  });
  const matGlyphBand = makeMat('mat_orb_glyph_band', 'emissive_core', {
    color: '#FFFFFF', map: glyphTex, alphaTest: 0.35, transparent: false,
    side: THREE.DoubleSide, roughness: 0.22, metalness: 0.1,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  registerMaterialEffect(matGlyphBand, {
    scrollUV: [0.16, 0],
    pulseHz: 0.65,
    pulseAmpRange: [0.78, 1.22]
  });

  const matShopPlaque = makeCanvasDecal('mat_orb_shop_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#9E7532';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#F3D27A';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCANA', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.35 });

  const matRuneSeal = makeCanvasDecal('mat_orb_rune_seal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#232734';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#6CE5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      const a0 = (i / 6) * Math.PI * 2;
      const a1 = ((i + 2) / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * r * 0.68, cy + Math.sin(a0) * r * 0.68);
      ctx2d.lineTo(cx + Math.cos(a1) * r * 0.68, cy + Math.sin(a1) * r * 0.68);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.25,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_cobalt;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_orb_stone) matByName.mat_orb_stone.color.set(p.stone);
    if (matByName.mat_orb_wood) matByName.mat_orb_wood.color.set(p.wood);
    if (matByName.mat_orb_brass) matByName.mat_orb_brass.color.set(p.brass);
    if (matByName.mat_orb_iron) matByName.mat_orb_iron.color.set(p.iron);
    if (matByName.mat_orb_cloth) matByName.mat_orb_cloth.color.set(p.cloth);
    if (matByName.mat_orb_wax) matByName.mat_orb_wax.color.set(p.wax);
    if (matByName.mat_orb_glass) matByName.mat_orb_glass.color.set(p.glass);
    if (matByName.mat_orb_core) {
      matByName.mat_orb_core.color.set(cHex);
      setDayEmissive(matByName.mat_orb_core, cHex, 0.42);
      setNightEmissive(matByName.mat_orb_core, cHex, 1.55);
    }
    if (matByName.mat_orb_glyph_band) {
      setDayEmissive(matByName.mat_orb_glyph_band, cHex, 0.35);
      setNightEmissive(matByName.mat_orb_glyph_band, cHex, 1.25);
    }
    if (matByName.mat_orb_rune_seal) {
      setDayEmissive(matByName.mat_orb_rune_seal, cHex, 0.28);
      setNightEmissive(matByName.mat_orb_rune_seal, cHex, 1.15);
    }
    if (matByName.mat_orb_flame) {
      matByName.mat_orb_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_orb_flame, p.flame, 0.48);
      setNightEmissive(matByName.mat_orb_flame, p.flame, 1.45);
    }
  });

  const pedestalMeshes = [];

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, L.footH + 0.014 * S, 0.092 * S, 0.014 * S, 2, 2.4, 0.84));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pedestal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.062 * S), (L.footH + 0.014 * S) * 0.5, sz * (L.plinthW * 0.5 - 0.062 * S));
      animGroup.add(foot);
      pedestalMeshes.push(foot);
    }
  }
  footGeo.dispose();

  const plinthLowerGeo = makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthW, 0.018 * S, 2, roleProfile.smoothness, 0.94);
  const plinthLower = markNamedPart(makeMesh('pedestal_plinth_lower', plinthLowerGeo, matStone));
  plinthLower.position.set(0, L.footH + L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLower);
  pedestalMeshes.push(plinthLower);
  plinthLowerGeo.dispose();

  mountSurfaceDecal('pedestal_shop_plaque', plinthLower, matShopPlaque, [0.24 * S, 0.098 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const plinthUpperGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinthUpper, 0],
    [L.rPlinthUpper, L.plinthUpperH * 0.55],
    [L.rPlinthUpper * 0.84, L.plinthUpperH],
    [0, L.plinthUpperH]
  ], 8);
  const plinthUpper = markNamedPart(makeMesh('pedestal_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthStepY - 0.012 * S, 0);
  plinthUpper.rotation.y = Math.PI / 8;
  animGroup.add(plinthUpper);
  pedestalMeshes.push(plinthUpper);
  plinthUpperGeo.dispose();

  const lowerBrassCollarGeo = new THREE.TorusGeometry(L.rPlinthUpper * 0.86, 0.014 * S, 8, 16);
  const lowerBrassCollar = makeMesh('pedestal_lower_brass_collar', lowerBrassCollarGeo, matBrass);
  lowerBrassCollar.rotation.x = Math.PI / 2;
  lowerBrassCollar.position.set(0, L.colBotY - 0.004 * S, 0);
  animGroup.add(lowerBrassCollar);
  pedestalMeshes.push(lowerBrassCollar);
  lowerBrassCollarGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rCol * 1.38, 0],
    [L.rCol * 1.18, L.colH * 0.14],
    [L.rCol * 0.84, L.colH * 0.38],
    [L.rCol * 1.12, L.colH * 0.54],
    [L.rCol * 0.78, L.colH * 0.74],
    [L.rCol * 1.08, L.colH * 0.92],
    [L.rCol * 1.24, L.colH],
    [0, L.colH]
  ], 12);
  const colMesh = markNamedPart(makeMesh('pedestal_column', colGeo, matStone));
  colMesh.position.set(0, L.colBotY - 0.014 * S, 0);
  animGroup.add(colMesh);
  pedestalMeshes.push(colMesh);
  colGeo.dispose();

  const midRingGeo = new THREE.TorusGeometry(L.rCol * 1.16, 0.016 * S, 8, 18);
  const midRing = makeMesh('pedestal_mid_brass_ring', midRingGeo, matBrass);
  midRing.rotation.x = Math.PI / 2;
  midRing.position.set(0, L.colBotY + L.colH * 0.53, 0);
  animGroup.add(midRing);
  pedestalMeshes.push(midRing);
  midRingGeo.dispose();

  const backDialGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.044 * S, 0.018 * S],
    [0.032 * S, 0.026 * S],
    [0.016 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 12);
  const backDial = markNamedPart(makeMesh('pedestal_rear_tuner_dial', backDialGeo, matBrass));
  backDial.rotation.x = -Math.PI / 2;
  backDial.position.set(0, L.colBotY + L.colH * 0.53, -(L.rCol * 1.06));
  animGroup.add(backDial);
  pedestalMeshes.push(backDial);
  backDialGeo.dispose();

  const capitalGeo = makeLatheProfile([
    [0, 0],
    [L.rCol * 1.18, 0],
    [L.rDish * 0.88, L.capitalH * 0.48],
    [L.rDish, L.capitalH * 0.86],
    [L.rDish * 0.94, L.capitalH],
    [L.rDish * 0.78, L.capitalH * 0.76],
    [0, L.capitalH * 0.76]
  ], 8);
  const capitalMesh = markNamedPart(makeMesh('pedestal_capital_bowl', capitalGeo, matStone));
  capitalMesh.position.set(0, L.capitalBotY - 0.012 * S, 0);
  capitalMesh.rotation.y = Math.PI / 8;
  animGroup.add(capitalMesh);
  pedestalMeshes.push(capitalMesh);
  capitalGeo.dispose();

  const dishFloorR = L.rDish * 0.74;
  const dishFloorGeo = makeLatheProfile([
    [0, 0],
    [dishFloorR, 0],
    [dishFloorR, 0.014 * S],
    [0, 0.014 * S]
  ], 16);
  const dishFloor = markNamedPart(makeMesh('pedestal_dish_floor', dishFloorGeo, matIron));
  dishFloor.position.set(0, L.capitalBotY + L.capitalH * 0.72, 0);
  animGroup.add(dishFloor);
  pedestalMeshes.push(dishFloor);
  dishFloorGeo.dispose();

  mountSurfaceDecal('pedestal_rune_seal', dishFloor, matRuneSeal, [dishFloorR * 1.72, dishFloorR * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const riv = makeMesh(`pedestal_capital_rivet_${i + 1}`, rivetGeo, matBrass);
    riv.position.set(Math.cos(a) * L.rDish * 0.96, L.capitalBotY + L.capitalH * 0.82, Math.sin(a) * L.rDish * 0.96);
    animGroup.add(riv);
    pedestalMeshes.push(riv);
  }
  rivetGeo.dispose();

  const clawGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const clawCupGeo = new THREE.CylinderGeometry(0.019 * S, 0.012 * S, 0.022 * S, 8);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const r0 = L.rDish * 0.82;
    const r1 = L.rDish * 1.18;
    const r2 = L.rOrb + 0.072 * S;
    const y0 = L.dishRimY - 0.028 * S;
    const y1 = L.dishRimY + 0.065 * S;
    const y2 = L.orbCenterY - L.rOrb * 0.36;
    const clawPts = [
      [ca * r0, y0, sa * r0],
      [ca * r1, y1, sa * r1],
      [ca * (r2 + 0.025 * S), (y1 + y2) * 0.55, sa * (r2 + 0.025 * S)],
      [ca * r2, y2, sa * r2]
    ];
    const clawGeo = makeTaperedTube(clawPts, [0.022 * S, 0.018 * S, 0.013 * S, 0.009 * S], 12, 8, { profile: 'd_trim', aspect: 1.25 });
    const clawMesh = makeMesh(`cradle_claw_${i + 1}`, clawGeo, matIron);
    animGroup.add(clawMesh);
    pedestalMeshes.push(clawMesh);
    clawGeo.dispose();

    const cup = makeMesh(`cradle_claw_cup_${i + 1}`, clawCupGeo, matBrass);
    cup.position.set(ca * r2, y2 + 0.008 * S, sa * r2);
    animGroup.add(cup);
    pedestalMeshes.push(cup);

    const gem = makeMesh(`cradle_claw_gem_${i + 1}`, clawGemGeo, matCore, false);
    gem.position.set(ca * r2, y2 + 0.026 * S, sa * r2);
    animGroup.add(gem);
    pedestalMeshes.push(gem);
  }
  clawGemGeo.dispose();
  clawCupGeo.dispose();

  const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.orbCenterY, 0], {
    role: 'float_bob',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-0.06, 0.06] },
    idleMotion: { bobAmpMeters: 0.045, bobHz: 0.72 }
  }));

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y' }
  }));

  const orbCoreGeo = new THREE.SphereGeometry(L.rCore, 18, 14);
  const orbCoreMesh = markNamedPart(makeMesh('orb_arcane_core', orbCoreGeo, matCore, false));
  orbCoreMesh.userData.allowFloat = true;
  corePivot.add(orbCoreMesh);
  orbCoreGeo.dispose();

  const innerShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.76, 0)));
  const innerShard = makeMesh('orb_inner_crystal', innerShardGeo, matBrass, false);
  innerShard.scale.set(0.75, 1.38, 0.75);
  innerShard.userData.allowFloat = true;
  corePivot.add(innerShard);
  innerShardGeo.dispose();

  const glyphBandGeo = new THREE.CylinderGeometry(L.rOrb * 0.84, L.rOrb * 0.84, L.rOrb * 0.42, 24, 1, true);
  const glyphBand = markNamedPart(makeMesh('orb_glyph_band', glyphBandGeo, matGlyphBand, false));
  glyphBand.rotation.z = 0.22;
  glyphBand.userData.allowFloat = true;
  corePivot.add(glyphBand);
  glyphBandGeo.dispose();

  const glassGeo = new THREE.SphereGeometry(L.rOrb, 24, 18);
  const glassShell = markNamedPart(makeMesh('orb_crystal_shell', glassGeo, matGlass, false));
  glassShell.userData.allowFloat = true;
  floatPivot.add(glassShell);
  glassGeo.dispose();

  const orbColliderNodes = [glassShell];

  if (L.ringCount >= 1) {
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, 0, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'y' }
    }));
    const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_tilt_offset', { rot: [0.34, 0, 0.16] });

    const outerPts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      outerPts.push([Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter]);
    }
    const outerRingGeo = makeTaperedTube(outerPts, 0.013 * S, 28, 8, { closed: true, profile: 'd_trim', aspect: 1.45 });
    const outerRingMesh = markNamedPart(makeMesh('astrolabe_ring_outer', outerRingGeo, matBrass));
    outerRingMesh.userData.allowFloat = true;
    ringOuterOffset.add(outerRingMesh);
    orbColliderNodes.push(outerRingMesh);
    outerRingGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const pip = makeMesh(`astrolabe_outer_pip_${i + 1}`, pipGeo, i % 2 === 0 ? matCore : matBrass, false);
      pip.position.set(Math.cos(a) * (L.rRingOuter + 0.016 * S), 0, Math.sin(a) * (L.rRingOuter + 0.016 * S));
      pip.userData.allowFloat = true;
      ringOuterOffset.add(pip);
    }
    pipGeo.dispose();
  }

  if (L.ringCount >= 2) {
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] },
      idleMotion: { spinRpm: -22, spinAxis: 'x' }
    }));
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt_offset', { rot: [0, 0.45, -0.42] });

    const innerPts = [];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      innerPts.push([Math.cos(a) * L.rRingInner, Math.sin(a) * L.rRingInner, 0]);
    }
    const innerRingGeo = makeTaperedTube(innerPts, 0.010 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.5 });
    const innerRingMesh = markNamedPart(makeMesh('astrolabe_ring_inner', innerRingGeo, matBrass));
    innerRingMesh.userData.allowFloat = true;
    ringInnerOffset.add(innerRingMesh);
    innerRingGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const stud = makeMesh(`astrolabe_inner_stud_${i + 1}`, studGeo, matBrass);
      stud.position.set(Math.cos(a) * L.rRingInner, Math.sin(a) * L.rRingInner, 0);
      stud.userData.allowFloat = true;
      ringInnerOffset.add(stud);
    }
    studGeo.dispose();
  }

  if (L.hasShopProps) {
    const bookW = 0.17 * S;
    const bookH = 0.044 * S;
    const bookD = 0.22 * S;
    const bookX = -(L.plinthW * 0.5 + bookW * 0.5 + 0.038 * S);
    const bookZ = L.plinthW * 0.22;
    const bookYaw = 0.28 + (rand() - 0.5) * 0.08;

    const bookCoverGeo = makeRoundedBox(bookW, bookH, bookD, 0.008 * S, 2, 2.5);
    const bookCover = markNamedPart(makeMesh('shop_spellbook_cover', bookCoverGeo, matCloth));
    bookCover.position.set(bookX, bookH * 0.5, bookZ);
    bookCover.rotation.y = bookYaw;
    animGroup.add(bookCover);
    bookCoverGeo.dispose();

    const bookPagesGeo = makeRoundedBox(bookW * 0.88, bookH * 0.64, bookD * 0.90, 0.004 * S, 1, 2.8);
    const bookPages = makeMesh('shop_spellbook_pages', bookPagesGeo, matWax);
    bookPages.position.set(bookX + Math.cos(bookYaw) * 0.008 * S, bookH * 0.5, bookZ - Math.sin(bookYaw) * 0.008 * S);
    bookPages.rotation.y = bookYaw;
    animGroup.add(bookPages);
    bookPagesGeo.dispose();

    const bookClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, bookH * 0.42, 0.024 * S, 0.004 * S, 1, 2.8));
    const bookClasp = makeMesh('shop_spellbook_clasp', bookClaspGeo, matBrass);
    bookClasp.position.set(bookX + Math.cos(bookYaw) * (bookW * 0.5 + 0.004 * S), bookH * 0.5, bookZ - Math.sin(bookYaw) * (bookW * 0.5 + 0.004 * S));
    bookClasp.rotation.y = bookYaw;
    animGroup.add(bookClasp);
    bookClaspGeo.dispose();

    const candleX = L.plinthW * 0.5 + L.rCandle * 1.9 + 0.036 * S;
    const candleZ = L.plinthW * 0.26;
    const holderH = 0.032 * S;
    const candleH = 0.125 * S;

    const holderGeo = makeLatheProfile([
      [0, 0],
      [L.rCandle * 1.85, 0],
      [L.rCandle * 1.65, holderH * 0.45],
      [L.rCandle * 1.15, holderH],
      [0, holderH]
    ], 12);
    const holderMesh = markNamedPart(makeMesh('shop_candle_holder', holderGeo, matBrass));
    holderMesh.position.set(candleX, 0, candleZ);
    animGroup.add(holderMesh);
    holderGeo.dispose();

    const waxGeo = makeLatheProfile([
      [0, 0],
      [L.rCandle, 0],
      [L.rCandle * 0.94, candleH * 0.85],
      [L.rCandle * 0.78, candleH],
      [0, candleH]
    ], 10);
    const waxMesh = makeMesh('shop_candle_wax', waxGeo, matWax);
    waxMesh.position.set(candleX, holderH - 0.008 * S, candleZ);
    animGroup.add(waxMesh);
    waxGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0.012 * S],
      [0.009 * S, 0.028 * S],
      [0, 0.048 * S]
    ], 8);
    const flameMesh = makeMesh('shop_candle_flame', flameGeo, matFlame, false);
    flameMesh.position.set(candleX, holderH + candleH - 0.010 * S, candleZ);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    const drapeGeo = makeRoundedBox(0.14 * S, 0.016 * S, 0.20 * S, 0.006 * S, 2, 2.4);
    const drapeMesh = makeMesh('shop_velvet_runner', drapeGeo, matCloth);
    drapeMesh.position.set(-L.plinthW * 0.22, L.plinthStepY + 0.004 * S, -L.plinthW * 0.34);
    drapeMesh.rotation.y = -0.18;
    animGroup.add(drapeMesh);
    drapeGeo.dispose();
  }

  addSocket('arcane_orb_slot', floatPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.plinthStepY, L.plinthW * 0.38], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(pedestalMeshes, {
    name: 'col_orb_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(orbColliderNodes, {
    name: 'col_floating_orb',
    type: 'sphere',
    parentNode: floatPivot,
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