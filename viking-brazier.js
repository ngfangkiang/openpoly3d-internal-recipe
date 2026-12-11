// Asset: viking_brazier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Stylized Norse forged-iron standing fire brazier with runic stone plinth, sculpted flames & day/night emissives.

export const meta = {
  id: 'viking_brazier',
  name: 'Viking Runic Fire Brazier',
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
  affordances: ['placeable_floor', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['viking', 'norse', 'brazier', 'fire', 'dungeon', 'lighting', 'lamp', 'rune'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of fire basin for dynamic flame, smoke, or ember VFX emitters',
    front_entry: 'Front plinth apron for ground offerings, firewood, or prop alignment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'valhalla_bronze', 'frost_runestone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.65,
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
    hasDragonFinials: {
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
      label: 'Forged Iron Hearth Brazier',
      values: { colorway: 'forged_iron', accentColor: '', brazierHeight: 1.28, legCount: 4, hasDragonFinials: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Runestone Tripod',
      values: { colorway: 'frost_runestone', accentColor: '', brazierHeight: 0.95, legCount: 3, hasDragonFinials: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Valhalla Bronze Beacon',
      values: { colorway: 'valhalla_bronze', accentColor: '', brazierHeight: 1.60, legCount: 4, hasDragonFinials: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Blazing Night Watch Brazier',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', brazierHeight: 1.32, legCount: 4, hasDragonFinials: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Frost-Flame Tripod',
      values: { colorway: 'valhalla_bronze', accentColor: '#00E5FF', brazierHeight: 1.15, legCount: 3, hasDragonFinials: true, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'viking_wall_torch',
    'nordic_runestone_pillar',
    'viking_mead_keg',
    'iron_hearth_cauldron'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'valhalla_bronze', 'frost_runestone'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 0.95, 1.65, 1.28);
  const legCount = clampInt(options.legCount, 3, 4, 4);
  const hasDragonFinials = options.hasDragonFinials !== undefined ? Boolean(options.hasDragonFinials) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, legCount, hasDragonFinials, nightMode, scale: scaleVal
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
    forged_iron:     { iron: '#383F49', brass: '#D4A24C', stone: '#6D7580', wood: '#4A3222', coal: '#25282E', ember: '#FF6A1A', flame: '#FFB32C' },
    valhalla_bronze: { iron: '#4B3C32', brass: '#E0AE52', stone: '#7C776E', wood: '#5A3A24', coal: '#282524', ember: '#FF7B24', flame: '#FFD048' },
    frost_runestone: { iron: '#424E5E', brass: '#9AB2C9', stone: '#7A8899', wood: '#483B33', coal: '#242B34', ember: '#00C8FF', flame: '#5AE8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthH = 0.16 * S;
  const collarH = 0.065 * S;
  const rPlinth = 0.40 * S;
  const rCollar = 0.31 * S;
  const bowlH = 0.25 * S;
  const rBowlOuter = 0.37 * S;
  const rBowlInner = 0.305 * S;
  const bowlTopY = totalH;
  const bowlBotY = totalH - bowlH;
  const waistY = plinthH + collarH + (bowlBotY - plinthH - collarH) * 0.46;
  const rWaist = 0.155 * S;
  const rFootAnchor = rPlinth * 0.78;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, totalH, plinthH, collarH, rPlinth, rCollar, bowlH,
    rBowlOuter, rBowlInner, bowlTopY, bowlBotY, waistY, rWaist,
    rFootAnchor, legCount, hasDragonFinials, smoothness
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_brazier_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brazier_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microTexture: true, microKind: 'metal'
  });
  const matWood = makeMat('mat_brazier_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matCoal = makeMat('mat_brazier_coal', 'stone_mineral', {
    color: pal.coal, roughness: 0.92, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex, roughness: 0.22, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_brazier_flame_outer', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.02,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.95 : 0.60,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.60,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.95,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_brazier_flame_core', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.02,
    emissive: flameHex, emissiveIntensity: nightMode ? 2.25 : 0.80,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.80,
    nightEmissive: flameHex, nightEmissiveIntensity: 2.25,
    nightUseAccent: true
  });
  registerMaterialEffect(matFlameOuter, { pulseHz: 2.2, pulseAmpRange: [0.85, 1.15] });
  registerMaterialEffect(matFlameCore, { pulseHz: 2.8, pulseAmpRange: [0.90, 1.20] });

  const matRuneDecal = makeCanvasDecal('mat_viking_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B424D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 9;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    const cy = h * 0.5;
    // Left rune (Algiz)
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, cy + 30);
    ctx2d.lineTo(w * 0.24, cy - 30);
    ctx2d.moveTo(w * 0.24, cy - 6);
    ctx2d.lineTo(w * 0.16, cy - 28);
    ctx2d.moveTo(w * 0.24, cy - 6);
    ctx2d.lineTo(w * 0.32, cy - 28);
    ctx2d.stroke();
    // Center Norse diamond knot (Othala)
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, cy - 34);
    ctx2d.lineTo(w * 0.60, cy - 4);
    ctx2d.lineTo(w * 0.50, cy + 16);
    ctx2d.lineTo(w * 0.40, cy - 4);
    ctx2d.closePath();
    ctx2d.moveTo(w * 0.46, cy + 10);
    ctx2d.lineTo(w * 0.38, cy + 34);
    ctx2d.moveTo(w * 0.54, cy + 10);
    ctx2d.lineTo(w * 0.62, cy + 34);
    ctx2d.stroke();
    // Right rune (Sowilo)
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.80, cy - 30);
    ctx2d.lineTo(w * 0.72, cy - 4);
    ctx2d.lineTo(w * 0.82, cy + 4);
    ctx2d.lineTo(w * 0.74, cy + 30);
    ctx2d.stroke();
  }, {
    width: 256, height: 128, roughness: 0.42, metalness: 0.22,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.25 : 0.10,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.10,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_wood) matByName.mat_brazier_wood.color.set(p.wood);
    if (matByName.mat_brazier_coal) matByName.mat_brazier_coal.color.set(p.coal);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.85);
    }
    if (matByName.mat_brazier_flame_outer) {
      matByName.mat_brazier_flame_outer.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_flame_outer, eHex, 0.60);
      setNightEmissive(matByName.mat_brazier_flame_outer, eHex, 1.95);
    }
    if (matByName.mat_brazier_flame_core) {
      matByName.mat_brazier_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_brazier_flame_core, fHex, 0.80);
      setNightEmissive(matByName.mat_brazier_flame_core, fHex, 2.25);
    }
    if (matByName.mat_viking_rune_decal) {
      setDayEmissive(matByName.mat_viking_rune_decal, eHex, 0.10);
      setNightEmissive(matByName.mat_viking_rune_decal, eHex, 1.25);
    }
  });

  // 1. Stepped Runic Stone Plinth (Watertight Lathe Profiles, 8-sided Norse chamfer)
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 1.01, L.plinthH * 0.22],
    [L.rPlinth * 0.94, L.plinthH * 0.86],
    [L.rPlinth * 0.86, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('brazier_stone_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [L.rCollar, L.plinthH - 0.01 * S],
    [L.rCollar * 0.96, L.plinthH + L.collarH * 0.78],
    [L.rCollar * 0.88, L.plinthH + L.collarH],
    [0, L.plinthH + L.collarH]
  ], 8)));
  const collarMesh = markNamedPart(makeMesh('brazier_stone_collar', collarGeo, matStone));
  collarMesh.rotation.y = Math.PI / 8;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Front & Back Carved Rune Tablets on Plinth
  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.115 * S, 0.036 * S, 0.010 * S, 1, L.smoothness));
  const frontTablet = markNamedPart(makeMesh('brazier_rune_tablet_f', tabletGeo, matIron));
  frontTablet.position.set(0, L.plinthH * 0.54, L.rPlinth * 0.91);
  frontTablet.rotation.x = -0.10;
  animGroup.add(frontTablet);
  mountSurfaceDecal('brazier_rune_decal_f', frontTablet, matRuneDecal, [0.20 * S, 0.092 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  const backTablet = markNamedPart(makeMesh('brazier_rune_tablet_b', tabletGeo, matIron));
  backTablet.position.set(0, L.plinthH * 0.54, -L.rPlinth * 0.91);
  backTablet.rotation.x = 0.10;
  animGroup.add(backTablet);
  mountSurfaceDecal('brazier_rune_decal_b', backTablet, matRuneDecal, [0.20 * S, 0.092 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });
  tabletGeo.dispose();

  // 2. Central Forged-Iron Spindle & Waist Tension Ring
  const spindleGeo = makeLatheProfile([
    [0, L.plinthH + L.collarH - 0.015 * S],
    [0.088 * S, L.plinthH + L.collarH - 0.015 * S],
    [0.064 * S, L.plinthH + L.collarH + 0.04 * S],
    [0.044 * S, L.waistY - 0.06 * S],
    [0.066 * S, L.waistY],
    [0.044 * S, L.waistY + 0.06 * S],
    [0.072 * S, L.bowlBotY - 0.02 * S],
    [0.105 * S, L.bowlBotY + 0.035 * S],
    [0, L.bowlBotY + 0.035 * S]
  ], 10);
  const spindleMesh = markNamedPart(makeMesh('brazier_center_spindle', spindleGeo, matIron));
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const waistRingGeo = new THREE.TorusGeometry(L.rWaist, 0.022 * S, 8, 20);
  const waistRing = markNamedPart(makeMesh('brazier_waist_ring', waistRingGeo, matBrass));
  waistRing.rotation.x = Math.PI / 2;
  waistRing.position.set(0, L.waistY, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  // 3. Forged-Iron Stand Legs, Foot Shoes, Cross-Braces & Rim Cradle Ribs
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.052 * S, 0.098 * S, 0.012 * S, 1, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const startAngle = L.legCount === 4 ? Math.PI * 0.25 : Math.PI * 0.5;

  for (let i = 0; i < L.legCount; i++) {
    const ang = startAngle + (i * Math.PI * 2) / L.legCount;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const pFoot = [ca * L.rFootAnchor, L.plinthH - 0.01 * S, sa * L.rFootAnchor];
    const pKnee = [ca * (L.rFootAnchor * 0.88), L.plinthH + L.collarH + 0.09 * S, sa * (L.rFootAnchor * 0.88)];
    const pWaist = [ca * L.rWaist, L.waistY, sa * L.rWaist];
    const pFlare = [ca * (L.rBowlOuter * 0.86), L.bowlBotY + L.bowlH * 0.34, sa * (L.rBowlOuter * 0.86)];
    const pRim = [ca * (L.rBowlOuter * 1.01), L.bowlTopY - 0.018 * S, sa * (L.rBowlOuter * 1.01)];

    const legGeo = makeTaperedTube(
      [pFoot, pKnee, pWaist, pFlare, pRim],
      [0.032 * S, 0.027 * S, 0.024 * S, 0.026 * S, 0.024 * S],
      18, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [ca, 0, sa] }
    );
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const shoe = makeMesh(`brazier_foot_shoe_${i + 1}`, footShoeGeo, matBrass);
    shoe.position.set(ca * L.rFootAnchor, L.plinthH + 0.014 * S, sa * L.rFootAnchor);
    shoe.rotation.y = Math.atan2(ca, sa);
    animGroup.add(shoe);

    makeStrutBetween(
      `brazier_waist_strut_${i + 1}`,
      [0, L.waistY, 0],
      [ca * L.rWaist, L.waistY, sa * L.rWaist],
      0.016 * S, matIron, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    const waistBolt = makeMesh(`brazier_waist_rivet_${i + 1}`, rivetGeo, matBrass);
    waistBolt.position.set(ca * (L.rWaist + 0.018 * S), L.waistY, sa * (L.rWaist + 0.018 * S));
    animGroup.add(waistBolt);

    if (L.hasDragonFinials) {
      const f0 = [ca * (L.rBowlOuter * 0.99), L.bowlTopY - 0.02 * S, sa * (L.rBowlOuter * 0.99)];
      const f1 = [ca * (L.rBowlOuter * 1.13), L.bowlTopY + 0.06 * S, sa * (L.rBowlOuter * 1.13)];
      const f2 = [ca * (L.rBowlOuter * 1.06), L.bowlTopY + 0.145 * S, sa * (L.rBowlOuter * 1.06)];
      const f3 = [ca * (L.rBowlOuter * 0.95), L.bowlTopY + 0.175 * S, sa * (L.rBowlOuter * 0.95)];
      const finialGeo = makeTaperedTube(
        [f0, f1, f2, f3],
        [0.024 * S, 0.020 * S, 0.015 * S, 0.009 * S],
        12, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [ca, 0, sa] }
      );
      const finialMesh = markNamedPart(makeMesh(`brazier_dragon_finial_${i + 1}`, finialGeo, matIron));
      animGroup.add(finialMesh);
      finialGeo.dispose();

      const tipCap = makeMesh(`brazier_finial_cap_${i + 1}`, capGeo, matBrass);
      tipCap.position.set(f3[0], f3[1], f3[2]);
      tipCap.rotation.y = ang;
      animGroup.add(tipCap);
    }
  }
  footShoeGeo.dispose();
  capGeo.dispose();

  // 4. Sculpted Concave Iron Fire Bowl & Studded Perimeter Hoop
  const bowlGeo = makeLatheProfile([
    [0, L.bowlBotY - 0.02 * S],
    [L.rBowlOuter * 0.34, L.bowlBotY - 0.01 * S],
    [L.rBowlOuter * 0.74, L.bowlBotY + L.bowlH * 0.24],
    [L.rBowlOuter * 0.96, L.bowlBotY + L.bowlH * 0.68],
    [L.rBowlOuter * 1.03, L.bowlTopY - 0.024 * S],
    [L.rBowlOuter * 1.02, L.bowlTopY],
    [L.rBowlInner * 1.01, L.bowlTopY],
    [L.rBowlInner * 0.95, L.bowlBotY + L.bowlH * 0.62],
    [L.rBowlInner * 0.68, L.bowlBotY + L.bowlH * 0.28],
    [0, L.bowlBotY + L.bowlH * 0.22]
  ], 16);
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const hoopGeo = makeLatheProfile([
    [L.rBowlOuter * 0.95, L.bowlTopY - 0.088 * S],
    [L.rBowlOuter * 1.025, L.bowlTopY - 0.088 * S],
    [L.rBowlOuter * 1.045, L.bowlTopY - 0.056 * S],
    [L.rBowlOuter * 1.025, L.bowlTopY - 0.028 * S],
    [L.rBowlOuter * 0.95, L.bowlTopY - 0.028 * S]
  ], 16);
  const hoopMesh = markNamedPart(makeMesh('brazier_rim_hoop', hoopGeo, matBrass));
  animGroup.add(hoopMesh);
  hoopGeo.dispose();

  const studCount = 8;
  for (let sIdx = 0; sIdx < studCount; sIdx++) {
    const sAng = (sIdx * Math.PI * 2) / studCount;
    const stud = makeMesh(`brazier_rim_stud_${sIdx + 1}`, rivetGeo, matBrass);
    stud.position.set(
      Math.cos(sAng) * (L.rBowlOuter * 1.042),
      L.bowlTopY - 0.056 * S,
      Math.sin(sAng) * (L.rBowlOuter * 1.042)
    );
    animGroup.add(stud);
  }
  rivetGeo.dispose();

  // Side Hanging Iron Carry Rings (when dragon finials enabled)
  if (L.hasDragonFinials) {
    const ringMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.058 * S, 0.058 * S, 0.010 * S, 1, L.smoothness));
    const carryRingGeo = new THREE.TorusGeometry(0.058 * S, 0.012 * S, 8, 16);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const rMount = makeMesh(`brazier_ring_mount_${tag}`, ringMountGeo, matBrass);
      rMount.position.set(sx * (L.rBowlOuter * 1.015), L.bowlTopY - 0.060 * S, 0);
      animGroup.add(rMount);

      const cRing = markNamedPart(makeMesh(`brazier_carry_ring_${tag}`, carryRingGeo, matIron));
      cRing.rotation.y = Math.PI / 2;
      cRing.rotation.z = sx * 0.18;
      cRing.position.set(sx * (L.rBowlOuter * 1.048), L.bowlTopY - 0.112 * S, 0);
      animGroup.add(cRing);
    }
    ringMountGeo.dispose();
    carryRingGeo.dispose();
  }

  // 5. Charcoal Bed, Crossed Charred Firewood Logs & Glowing Embers
  const coalBedY = L.bowlBotY + L.bowlH * 0.62;
  const coalGeo = makeSmoothBlob(L.rBowlInner * 0.88, {
    wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
  });
  const coalMesh = markNamedPart(makeMesh('brazier_charcoal_bed', coalGeo, matCoal));
  coalMesh.position.set(0, coalBedY, 0);
  animGroup.add(coalMesh);
  coalGeo.dispose();

  const logSpecs = [
    { a: 0.18, len: 0.42, tilt: 0.18, yOff: 0.015 },
    { a: 1.38, len: 0.40, tilt: 0.22, yOff: 0.028 },
    { a: 2.52, len: 0.39, tilt: 0.16, yOff: 0.022 },
    { a: 3.85, len: 0.41, tilt: 0.24, yOff: 0.036 },
    { a: 5.05, len: 0.37, tilt: 0.20, yOff: 0.044 }
  ];
  for (let li = 0; li < logSpecs.length; li++) {
    const ls = logSpecs[li];
    const halfLen = ls.len * 0.5 * S;
    const ca = Math.cos(ls.a);
    const sa = Math.sin(ls.a);
    const jitter = (rand() - 0.5) * 0.04;
    const logGeo = makeTaperedTube(
      [
        [-ca * halfLen, -halfLen * Math.sin(ls.tilt + jitter), -sa * halfLen],
        [0, 0.014 * S, 0],
        [ca * halfLen, halfLen * Math.sin(ls.tilt - jitter), sa * halfLen]
      ],
      [0.034 * S, 0.039 * S, 0.030 * S],
      8, 7
    );
    const logMesh = makeMesh(`brazier_firewood_${li + 1}`, logGeo, matWood);
    logMesh.position.set((rand() - 0.5) * 0.03 * S, coalBedY + ls.yOff * S, (rand() - 0.5) * 0.03 * S);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  const emberCoords = [
    [-0.11, 0.048, 0.08], [0.12, 0.052, 0.06], [0.02, 0.062, -0.12],
    [-0.10, 0.045, -0.09], [0.08, 0.058, -0.04], [-0.02, 0.066, 0.05]
  ];
  for (let ei = 0; ei < emberCoords.length; ei++) {
    const [ex, ey, ez] = emberCoords[ei];
    const ember = makeMesh(`brazier_ember_${ei + 1}`, emberGeo, matEmber, false);
    ember.position.set(ex * S, coalBedY + ey * S, ez * S);
    ember.rotation.set(ei * 0.7, ei * 1.1, ei * 0.5);
    ember.scale.set(1.15, 0.72, 0.95);
    animGroup.add(ember);
  }
  emberGeo.dispose();

  // 6. Sculpted Multi-Tongue Flame Core under Zeroed core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coalBedY + 0.055 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 1.8 }
  }));

  const flameSpecs = [
    { name: 'brazier_flame_center', x: 0, z: 0, h: 0.34, r: 0.095, leanX: 0.02, leanZ: -0.015, mat: matFlameCore },
    { name: 'brazier_flame_tongue_1', x: 0.075, z: 0.045, h: 0.25, r: 0.068, leanX: 0.05, leanZ: 0.03, mat: matFlameOuter },
    { name: 'brazier_flame_tongue_2', x: -0.080, z: 0.035, h: 0.27, r: 0.072, leanX: -0.045, leanZ: 0.025, mat: matFlameOuter },
    { name: 'brazier_flame_tongue_3', x: 0.025, z: -0.082, h: 0.24, r: 0.064, leanX: 0.02, leanZ: -0.05, mat: matFlameOuter },
    { name: 'brazier_flame_tongue_4', x: -0.045, z: -0.065, h: 0.21, r: 0.056, leanX: -0.03, leanZ: -0.04, mat: matFlameCore }
  ];
  for (const fs of flameSpecs) {
    const fGeo = makeTaperedTube(
      [
        [fs.x * S, -0.02 * S, fs.z * S],
        [(fs.x + fs.leanX * 0.35) * S, fs.h * 0.38 * S, (fs.z + fs.leanZ * 0.35) * S],
        [(fs.x - fs.leanX * 0.25) * S, fs.h * 0.72 * S, (fs.z - fs.leanZ * 0.25) * S],
        [(fs.x + fs.leanX * 0.65) * S, fs.h * S, (fs.z + fs.leanZ * 0.65) * S]
      ],
      [fs.r * 0.72 * S, fs.r * S, fs.r * 0.56 * S, 0.006 * S],
      12, 8
    );
    const fMesh = markNamedPart(makeMesh(fs.name, fGeo, fs.mat, false));
    corePivot.add(fMesh);
    fGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', corePivot, [0, 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_thruster', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, collarMesh], {
    name: 'col_brazier_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_brazier_body',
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