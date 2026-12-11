// Asset: arena_camp_brazier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'arena_camp_brazier',
  name: 'Arena Camp Brazier',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'camp_hearth', 'customizable_colorway'],
  sceneTags: ['arena', 'camp', 'brazier', 'fire', 'lighting', 'gladiator', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Center of brazier fire pit for attaching dynamic particle flames or smoke',
    top_stack: 'Upper rim center for resting a camp cauldron or cooking grate'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_iron',
      options: ['gladiator_iron', 'legion_bronze', 'obsidian_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.95,
      max: 1.85,
      step: 0.05
    },
    legCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 3,
      max: 4,
      step: 1
    },
    hasFlamePlume: {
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
      label: 'Gladiator Iron Brazier',
      values: { colorway: 'gladiator_iron', accentColor: '', brazierHeight: 1.35, legCount: 3, hasFlamePlume: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Smoldering Hearth',
      values: { colorway: 'obsidian_ash', accentColor: '', brazierHeight: 0.95, legCount: 3, hasFlamePlume: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Legion War Brazier',
      values: { colorway: 'legion_bronze', accentColor: '', brazierHeight: 1.80, legCount: 4, hasFlamePlume: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Arena Fire',
      values: { colorway: 'gladiator_iron', accentColor: '#FF6B1A', brazierHeight: 1.45, legCount: 4, hasFlamePlume: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Arcane Blue Camp Brazier',
      values: { colorway: 'legion_bronze', accentColor: '#00E5FF', brazierHeight: 1.15, legCount: 3, hasFlamePlume: true, nightMode: true, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'gladiator_camp_banner',
    'camp_firewood_bundle',
    'hanging_arena_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_iron', 'legion_bronze', 'obsidian_ash'], 'gladiator_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 0.95, 1.85, 1.35);
  const legCount = clampInt(options.legCount, 3, 4, 3);
  const hasFlamePlume = options.hasFlamePlume !== undefined ? Boolean(options.hasFlamePlume) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, legCount, hasFlamePlume, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    gladiator_iron: { iron: '#3A414A', trim: '#D4A24C', stone: '#78808A', wood: '#5A3A22', ember: '#FF5E1A', flame: '#FF9E2C', core: '#FFF0B8' },
    legion_bronze:  { iron: '#4B3E36', trim: '#E0AE52', stone: '#8B8175', wood: '#664126', ember: '#FF6A1A', flame: '#FFB338', core: '#FFF4C4' },
    obsidian_ash:   { iron: '#2A2F38', trim: '#98A4B3', stone: '#5A616C', wood: '#463122', ember: '#FF4522', flame: '#FF8426', core: '#FFE6A8' }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_iron;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);
  const coreHex = accentColor ? resolveHex(accentColor, pal.core) : pal.core;

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthH = 0.14 * S;
  const rPlinthBot = 0.48 * S;
  const rPlinthTop = 0.41 * S;
  const rLegFoot = 0.32 * S;
  const bowlH = 0.30 * S;
  const bowlTopY = totalH - 0.10 * S;
  const bowlBotY = bowlTopY - bowlH;
  const waistY = plinthH + (bowlBotY - plinthH) * 0.50;
  const rWaist = 0.14 * S;
  const rBowlBot = 0.17 * S;
  const rBowlMid = 0.34 * S;
  const rBowlOuter = 0.43 * S;
  const rBowlLip = 0.46 * S;
  const rBowlInner = 0.37 * S;
  const bowlBandY = bowlBotY + bowlH * 0.56;
  const rBowlBand = 0.395 * S;
  const coalBaseY = bowlBotY + bowlH * 0.36;
  const bossW = 0.16 * S;
  const bossH = 0.16 * S;
  const bossD = 0.036 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinthBot, rPlinthTop, rLegFoot,
    bowlH, bowlTopY, bowlBotY, waistY, rWaist,
    rBowlBot, rBowlMid, rBowlOuter, rBowlLip, rBowlInner,
    bowlBandY, rBowlBand, coalBaseY, bossW, bossH, bossD,
    legCount, hasFlamePlume
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_brazier_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_brazier_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_brazier_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'bark'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex, roughness: 0.46, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_brazier_flame_outer', 'emissive_core', {
    color: flameHex, roughness: 0.24, metalness: 0.02,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.48,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.48,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_brazier_flame_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.02,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.65,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_brazier_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E0AE52';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 48, cy + 44);
    ctx2d.lineTo(cx + 48, cy - 44);
    ctx2d.moveTo(cx + 48, cy + 44);
    ctx2d.lineTo(cx - 48, cy - 44);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 58);
    ctx2d.quadraticCurveTo(cx + 36, cy - 4, cx, cy + 42);
    ctx2d.quadraticCurveTo(cx - 36, cy - 4, cx, cy - 58);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF0B8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 8, 13, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.25,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    const cHex = applied.accentColor ? rHex(applied.accentColor, p.core) : p.core;
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_trim) matByName.mat_brazier_trim.color.set(p.trim);
    if (matByName.mat_brazier_wood) matByName.mat_brazier_wood.color.set(p.wood);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.55);
    }
    if (matByName.mat_brazier_flame_outer) {
      matByName.mat_brazier_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_brazier_flame_outer, fHex, 0.48);
      setNightEmissive(matByName.mat_brazier_flame_outer, fHex, 1.45);
    }
    if (matByName.mat_brazier_flame_core) {
      matByName.mat_brazier_flame_core.color.set(cHex);
      setDayEmissive(matByName.mat_brazier_flame_core, cHex, 0.65);
      setNightEmissive(matByName.mat_brazier_flame_core, cHex, 1.85);
    }
    if (matByName.mat_brazier_crest_decal) {
      setDayEmissive(matByName.mat_brazier_crest_decal, fHex, 0.14);
      setNightEmissive(matByName.mat_brazier_crest_decal, fHex, 0.72);
    }
  });

  // 1. Stepped octagonal arena stone plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.48],
    [L.rPlinthBot * 0.91, L.plinthH * 0.56],
    [L.rPlinthTop * 1.03, L.plinthH * 0.62],
    [L.rPlinthTop, L.plinthH * 0.94],
    [L.rPlinthTop * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('brazier_stone_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Central forged waist hub & bowl support hub
  const waistHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.062 * S],
    [L.rWaist * 1.18, -0.062 * S],
    [L.rWaist * 1.26, -0.036 * S],
    [L.rWaist * 1.12, 0],
    [L.rWaist * 1.26, 0.036 * S],
    [L.rWaist * 1.18, 0.062 * S],
    [0, 0.062 * S]
  ], 14));
  const waistHub = markNamedPart(makeMesh('brazier_waist_collar', waistHubGeo, matIron));
  waistHub.position.set(0, L.waistY, 0);
  animGroup.add(waistHub);
  waistHubGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(L.rWaist * 1.23, 0.015 * S, 8, 16);
  for (const [ci, cyOff] of [[1, -0.042 * S], [2, 0.042 * S]]) {
    const cRing = makeMesh(`brazier_waist_band_${ci}`, collarRingGeo, matTrim);
    cRing.rotation.x = Math.PI * 0.5;
    cRing.position.set(0, L.waistY + cyOff, 0);
    animGroup.add(cRing);
  }
  collarRingGeo.dispose();

  const underHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.045 * S],
    [0.095 * S, -0.045 * S],
    [0.135 * S, 0.010 * S],
    [0.155 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 12));
  const underHub = markNamedPart(makeMesh('brazier_under_hub', underHubGeo, matIron));
  underHub.position.set(0, L.bowlBotY - 0.012 * S, 0);
  animGroup.add(underHub);
  underHubGeo.dispose();

  // 3. Tripod / Quadrupod curved iron legs, foot pads, diagonal struts & hanging arena rings
  const legStartAng = L.legCount === 3 ? Math.PI / 3 : Math.PI / 4;
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.068 * S, 0.135 * S, 0.016 * S, 1, 2.4, 0.82));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.048 * S, 0.010 * S, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(0.062 * S, 0.013 * S, 8, 14);
  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);

  const legGroupMeshes = [plinthMesh, waistHub, underHub];
  for (let i = 0; i < L.legCount; i++) {
    const ang = legStartAng + (i * Math.PI * 2) / L.legCount;
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);

    const foot = makeMesh(`brazier_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(sx * L.rLegFoot, L.plinthH + 0.019 * S, sz * L.rLegFoot);
    foot.rotation.y = ang;
    animGroup.add(foot);
    legGroupMeshes.push(foot);

    const footRivet = makeMesh(`brazier_foot_rivet_${i + 1}`, rivetGeo, matTrim);
    footRivet.position.set(sx * (L.rLegFoot + 0.042 * S), L.plinthH + 0.048 * S, sz * (L.rLegFoot + 0.042 * S));
    animGroup.add(footRivet);

    const legPts = [
      [sx * L.rLegFoot, L.plinthH + 0.022 * S, sz * L.rLegFoot],
      [sx * (L.rLegFoot * 0.80), L.plinthH + (L.waistY - L.plinthH) * 0.56, sz * (L.rLegFoot * 0.80)],
      [sx * (L.rWaist * 1.06), L.waistY, sz * (L.rWaist * 1.06)],
      [sx * (L.rBowlMid * 0.90), L.bowlBotY + L.bowlH * 0.14, sz * (L.rBowlMid * 0.90)],
      [sx * (L.rBowlOuter + 0.016 * S), L.bowlBotY + L.bowlH * 0.82, sz * (L.rBowlOuter + 0.016 * S)],
      [sx * (L.rBowlLip + 0.048 * S), L.bowlTopY + 0.062 * S, sz * (L.rBowlLip + 0.048 * S)]
    ];
    const legRadii = [0.036 * S, 0.032 * S, 0.030 * S, 0.030 * S, 0.028 * S, 0.016 * S];
    const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(legPts, legRadii, 18, 8, {
      profile: 'rect', squareness: 0.72, aspect: 1.25, normalHint: [sx, 0, sz]
    }));
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGroupMeshes.push(legMesh);
    legGeo.dispose();

    const braceA = [sx * (L.rWaist * 1.08), L.waistY + 0.025 * S, sz * (L.rWaist * 1.08)];
    const braceB = [sx * 0.08 * S, L.bowlBotY - 0.008 * S, sz * 0.08 * S];
    makeStrutBetween(`brazier_hub_strut_${i + 1}`, braceA, braceB, 0.016 * S, matIron, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });

    const ringMountR = L.rBowlOuter + 0.028 * S;
    const ringMountY = L.bowlBotY + L.bowlH * 0.64;
    const bracket = makeMesh(`brazier_ring_bracket_${i + 1}`, bracketGeo, matTrim);
    bracket.position.set(sx * ringMountR, ringMountY, sz * ringMountR);
    bracket.rotation.y = ang;
    animGroup.add(bracket);

    const hangRing = makeMesh(`brazier_hang_ring_${i + 1}`, ringGeo, matTrim);
    hangRing.position.set(sx * (ringMountR + 0.024 * S), ringMountY - 0.056 * S, sz * (ringMountR + 0.024 * S));
    hangRing.rotation.y = ang;
    hangRing.rotation.x = 0.14;
    animGroup.add(hangRing);
  }
  footGeo.dispose();
  bracketGeo.dispose();
  ringGeo.dispose();

  // 4. Asymmetric camp detail: hanging forged-iron fire poker on leg 1
  const pokerAng = legStartAng;
  const pxDir = Math.sin(pokerAng);
  const pzDir = Math.cos(pokerAng);
  const hookY = L.waistY + (L.bowlBotY - L.waistY) * 0.25;
  const hookR = L.rWaist * 1.48;
  const hookPinA = [pxDir * (L.rWaist * 0.95), hookY, pzDir * (L.rWaist * 0.95)];
  const hookPinB = [pxDir * (hookR + 0.055 * S), hookY + 0.012 * S, pzDir * (hookR + 0.055 * S)];
  makeStrutBetween('brazier_poker_hook', hookPinA, hookPinB, 0.012 * S, matTrim, {
    embed: 0.015 * S, radialSeg: 8, parent: animGroup
  });

  const pokerLen = Math.min(0.46 * S, Math.max(0.24 * S, hookY - L.plinthH - 0.06 * S));
  const pokerX = pxDir * (hookR + 0.042 * S);
  const pokerZ = pzDir * (hookR + 0.042 * S);
  const pokerGeo = makeTaperedTube([
    [pokerX, hookY + 0.018 * S, pokerZ],
    [pokerX, hookY - pokerLen * 0.55, pokerZ],
    [pokerX, hookY - pokerLen, pokerZ],
    [pokerX + pxDir * 0.048 * S, hookY - pokerLen - 0.022 * S, pokerZ + pzDir * 0.048 * S]
  ], [0.016 * S, 0.011 * S, 0.010 * S, 0.006 * S], 12, 8);
  const pokerMesh = markNamedPart(makeMesh('brazier_fire_poker', pokerGeo, matIron));
  animGroup.add(pokerMesh);
  pokerGeo.dispose();

  // 5. Watertight hollow cast-iron fire bowl & brass belly band
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBowlBot, 0],
    [L.rBowlMid, L.bowlH * 0.34],
    [L.rBowlOuter, L.bowlH * 0.84],
    [L.rBowlLip, L.bowlH * 0.95],
    [L.rBowlLip * 0.95, L.bowlH],
    [L.rBowlInner, L.bowlH * 0.96],
    [L.rBowlInner * 0.92, L.bowlH * 0.72],
    [L.rBowlInner * 0.68, L.bowlH * 0.36],
    [0, L.bowlH * 0.24]
  ], 18));
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
  bowlMesh.position.set(0, L.bowlBotY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const bandPts = [];
  const bandSegs = 18;
  for (let bi = 0; bi < bandSegs; bi++) {
    const ba = (bi / bandSegs) * Math.PI * 2;
    bandPts.push([Math.sin(ba) * L.rBowlBand, L.bowlBandY, Math.cos(ba) * L.rBowlBand]);
  }
  const bowlBandGeo = bakeConvexEdgeHighlight(makeTaperedTube(bandPts, 0.022 * S, 24, 8, {
    closed: true, profile: 'd_trim', aspect: 1.5, normalHint: [0, 1, 0]
  }));
  const bowlBand = markNamedPart(makeMesh('brazier_bowl_band', bowlBandGeo, matTrim));
  animGroup.add(bowlBand);
  bowlBandGeo.dispose();

  const bowlRivetCount = L.legCount * 2;
  for (let ri = 0; ri < bowlRivetCount; ri++) {
    const ra = legStartAng + (ri * Math.PI * 2) / bowlRivetCount;
    const bRivet = makeMesh(`brazier_bowl_rivet_${ri + 1}`, rivetGeo, matTrim);
    bRivet.position.set(Math.sin(ra) * (L.rBowlBand + 0.020 * S), L.bowlBandY, Math.cos(ra) * (L.rBowlBand + 0.020 * S));
    animGroup.add(bRivet);
  }
  rivetGeo.dispose();

  // 6. Front +Z arena crest medallion & circular decal
  const shieldBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bossW, L.bossH, L.bossD, 0.014 * S, 1, 2.6));
  const shieldBoss = markNamedPart(makeMesh('brazier_front_crest_boss', shieldBossGeo, matTrim));
  shieldBoss.position.set(0, L.bowlBandY, L.rBowlBand + 0.014 * S);
  animGroup.add(shieldBoss);
  shieldBossGeo.dispose();

  const crestSize = Math.min(L.bossW, L.bossH) * 0.78;
  mountSurfaceDecal('brazier_arena_crest_decal', shieldBoss, matCrestDecal, [crestSize, crestSize], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Interior grate, glowing coal bed & stacked charred firewood logs
  const grateRingGeo = new THREE.TorusGeometry(L.rBowlInner * 0.74, 0.011 * S, 6, 14);
  const grateRing = makeMesh('brazier_fire_grate_ring', grateRingGeo, matIron);
  grateRing.rotation.x = Math.PI * 0.5;
  grateRing.position.set(0, L.coalBaseY, 0);
  animGroup.add(grateRing);
  grateRingGeo.dispose();

  const grateSpan = L.rBowlInner * 0.72;
  makeStrutBetween('brazier_grate_bar_x', [-grateSpan, L.coalBaseY, 0], [grateSpan, L.coalBaseY, 0], 0.009 * S, matIron, {
    embed: 0.010 * S, radialSeg: 6, parent: animGroup
  });
  makeStrutBetween('brazier_grate_bar_z', [0, L.coalBaseY + 0.010 * S, -grateSpan], [0, L.coalBaseY + 0.010 * S, grateSpan], 0.009 * S, matIron, {
    embed: 0.010 * S, radialSeg: 6, parent: animGroup
  });

  const coalMoundGeo = makeSmoothBlob(L.rBowlInner * 0.78, {
    wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.4, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 19
  });
  const coalMound = markNamedPart(makeMesh('brazier_coal_mound', coalMoundGeo, matEmber, false));
  coalMound.position.set(0, L.coalBaseY + 0.042 * S, 0);
  animGroup.add(coalMound);
  coalMoundGeo.dispose();

  const emberChunkGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0));
  for (let ei = 0; ei < 6; ei++) {
    const ea = (ei / 6) * Math.PI * 2 + 0.35;
    const er = (0.10 + (ei % 2) * 0.085) * S;
    const chunk = makeMesh(`brazier_ember_chunk_${ei + 1}`, emberChunkGeo, matEmber, false);
    chunk.position.set(Math.sin(ea) * er, L.coalBaseY + 0.088 * S + (ei % 2) * 0.018 * S, Math.cos(ea) * er);
    chunk.rotation.set(rand() * 0.8, rand() * 1.4, rand() * 0.8);
    chunk.scale.set(1.15, 0.78, 0.95);
    animGroup.add(chunk);
  }
  emberChunkGeo.dispose();

  for (let li = 0; li < 4; li++) {
    const la = (li / 4) * Math.PI * 2 + 0.42;
    const lx = Math.sin(la);
    const lz = Math.cos(la);
    const logPts = [
      [lx * 0.24 * S, L.coalBaseY + 0.055 * S, lz * 0.24 * S],
      [lx * 0.06 * S, L.coalBaseY + 0.145 * S + (li % 2) * 0.016 * S, lz * 0.06 * S],
      [-lx * 0.07 * S, L.coalBaseY + 0.195 * S + (li % 2) * 0.016 * S, -lz * 0.07 * S]
    ];
    const logGeo = makeTaperedTube(logPts, [0.036 * S, 0.032 * S, 0.026 * S], 8, 7);
    const logMesh = makeMesh(`brazier_charred_log_${li + 1}`, logGeo, matWood);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  // 8. Sculpted flame plume & floating sparks inside zeroed beacon_core pivot
  const beaconCore = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.coalBaseY + 0.085 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 1.4 }
  }));

  if (L.hasFlamePlume) {
    const coreFlameGeo = makeTaperedTube([
      [0, -0.02 * S, 0],
      [0.012 * S, 0.08 * S, 0.010 * S],
      [-0.014 * S, 0.20 * S, -0.008 * S],
      [0.006 * S, 0.30 * S, 0.004 * S]
    ], [0.095 * S, 0.082 * S, 0.044 * S, 0.005 * S], 12, 8);
    const coreFlame = markNamedPart(makeMesh('brazier_flame_core', coreFlameGeo, matFlameCore, false));
    beaconCore.add(coreFlame);
    coreFlameGeo.dispose();

    for (let fi = 0; fi < 4; fi++) {
      const fa = (fi / 4) * Math.PI * 2 + 0.3;
      const fx = Math.sin(fa);
      const fz = Math.cos(fa);
      const fH = (0.30 + (fi % 2) * 0.09) * S;
      const fGeo = makeTaperedTube([
        [fx * 0.11 * S, -0.01 * S, fz * 0.11 * S],
        [fx * 0.13 * S - fz * 0.03 * S, fH * 0.38, fz * 0.13 * S + fx * 0.03 * S],
        [fx * 0.06 * S + fz * 0.02 * S, fH * 0.74, fz * 0.06 * S - fx * 0.02 * S],
        [fx * 0.015 * S, fH, fz * 0.015 * S]
      ], [0.062 * S, 0.056 * S, 0.030 * S, 0.004 * S], 12, 7);
      const fMesh = makeMesh(`brazier_flame_tongue_${fi + 1}`, fGeo, matFlameOuter, false);
      beaconCore.add(fMesh);
      fGeo.dispose();
    }

    const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    for (let si = 0; si < 4; si++) {
      const sa = (si / 4) * Math.PI * 2 + 0.75;
      const sr = (0.09 + (si % 2) * 0.07) * S;
      const spark = makeMesh(`brazier_ember_spark_${si + 1}`, sparkGeo, matFlameCore, false);
      spark.position.set(Math.sin(sa) * sr, (0.36 + si * 0.055) * S, Math.cos(sa) * sr);
      spark.rotation.set(rand(), rand(), rand());
      spark.userData.allowFloat = true;
      beaconCore.add(spark);
    }
    sparkGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('vfx_emitter', animGroup, [0, L.bowlTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_thruster']
  });
  addSocket('top_stack', animGroup, [0, L.bowlTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(legGroupMeshes, {
    name: 'col_brazier_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bowlMesh, bowlBand, shieldBoss], {
    name: 'col_brazier_bowl',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}