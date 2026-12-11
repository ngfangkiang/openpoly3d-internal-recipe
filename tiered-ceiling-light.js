// Asset: tiered_ceiling_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'tiered_ceiling_light',
  name: 'Tiered Ceiling Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_luminaire', 'night_emissive_light', 'customizable_colorway', 'modular_tier_count'],
  sceneTags: ['lighting', 'chandelier', 'ceiling_light', 'lamp', 'interior', 'deco', 'luminaire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of ceiling rose canopy for mounting flush to ceilings or rafters',
    interior_socket: 'Central luminaire core for attaching point-light VFX or warm ambient glow halos'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_brass',
      options: ['warm_brass', 'nordic_cream', 'midnight_deco']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasCrystalDrops: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    dropLength: {
      type: 'number',
      group: 'proportion',
      default: 0.55,
      min: 0.25,
      max: 0.95,
      step: 0.05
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Brass 3-Tier',
      values: { colorway: 'warm_brass', accentColor: '', tierCount: 3, hasCrystalDrops: true, dropLength: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic 2-Tier',
      values: { colorway: 'nordic_cream', accentColor: '', tierCount: 2, hasCrystalDrops: false, dropLength: 0.25, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Deco 4-Tier',
      values: { colorway: 'midnight_deco', accentColor: '', tierCount: 4, hasCrystalDrops: true, dropLength: 0.90, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Amber Glow',
      values: { colorway: 'warm_brass', accentColor: '#FF9E2C', tierCount: 3, hasCrystalDrops: true, dropLength: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Nordic Crystal Drum',
      values: { colorway: 'nordic_cream', accentColor: '#00E5FF', tierCount: 2, hasCrystalDrops: true, dropLength: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_wall_sconce',
    'stained_glass_table_lamp',
    'standing_brass_floor_lamp',
    'lantern_pendant_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_brass', 'nordic_cream', 'midnight_deco'], 'warm_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const hasCrystalDrops = options.hasCrystalDrops !== undefined ? Boolean(options.hasCrystalDrops) : true;
  const dropLength = clamp(options.dropLength, 0.25, 0.95, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierCount, hasCrystalDrops, dropLength, nightMode, scale: scaleVal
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
    warm_brass:    { shade: '#F6E9D2', inner: '#FFF6E5', metal: '#D4A24C', dark: '#5A412A', glass: '#E6F4FA', glow: '#FFAE42' },
    nordic_cream:  { shade: '#EDE6DB', inner: '#FAF4EA', metal: '#B8C4D0', dark: '#4A525D', glass: '#DDF2FC', glow: '#FFD27D' },
    midnight_deco: { shade: '#2D3A4E', inner: '#E8C684', metal: '#E0B152', dark: '#232933', glass: '#B5E4F7', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const finialH = 0.14 * S;
  const tierH = 0.175 * S;
  const tierStepY = 0.135 * S;
  const rBaseTier = 0.22 * S;
  const rTierDelta = 0.105 * S;
  const tierWallThick = 0.018 * S;
  const rCol = 0.028 * S;
  const tiersStartY = finialH + 0.03 * S;
  const tiersTopY = tiersStartY + (tierCount - 1) * tierStepY + tierH;
  const collarH = 0.095 * S;
  const collarTopY = tiersTopY + collarH;
  const dropSpan = dropLength * S;
  const canopyH = 0.11 * S;
  const canopyBotY = collarTopY + dropSpan;
  const canopyTopY = canopyBotY + canopyH;
  const rCanopy = 0.155 * S;
  const coreY = tiersStartY + (tiersTopY - tiersStartY) * 0.44;

  const L = strictLayout({
    S, tierCount, hasCrystalDrops,
    finialH, tierH, tierStepY, rBaseTier, rTierDelta, tierWallThick, rCol,
    tiersStartY, tiersTopY, collarH, collarTopY, dropSpan, canopyH, canopyBotY, canopyTopY, rCanopy, coreY
  });

  const matShade = makeMat('mat_light_shade', 'cloth_accent', {
    color: pal.shade,
    roughness: Math.max(0.76, roleProfile.roughnessLadder.fabricOrWood || 0.78),
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matInner = makeMat('mat_light_inner', 'secondary_trim', {
    color: pal.inner,
    roughness: 0.48,
    metalness: 0.08
  });
  const matMetal = makeMat('mat_light_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_light_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_light_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.68,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_light_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_light_shade) matByName.mat_light_shade.color.set(p.shade);
    if (matByName.mat_light_inner) matByName.mat_light_inner.color.set(p.inner);
    if (matByName.mat_light_metal) matByName.mat_light_metal.color.set(p.metal);
    if (matByName.mat_light_dark) matByName.mat_light_dark.color.set(p.dark);
    if (matByName.mat_light_glass) matByName.mat_light_glass.color.set(p.glass);
    if (matByName.mat_light_glow) {
      matByName.mat_light_glow.color.set(gHex);
      setDayEmissive(matByName.mat_light_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_light_glow, gHex, 1.65);
    }
  });

  const radialMain = lodSeg(24, 16);
  const radialTrim = lodSeg(16, 10);

  // 1. Bottom Finial & Continuous Central Fluted Column
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0.012 * S],
    [0.032 * S, 0.038 * S],
    [0.018 * S, 0.068 * S],
    [0.048 * S, 0.095 * S],
    [0.068 * S, L.finialH * 0.86],
    [0.056 * S, L.finialH],
    [0, L.finialH]
  ], radialTrim, null, 38);
  const finialMesh = markNamedPart(makeMesh('bottom_finial', finialGeo, matMetal));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, L.finialH - 0.015 * S],
    [L.rCol * 1.35, L.finialH - 0.015 * S],
    [L.rCol * 1.15, L.tiersStartY],
    [L.rCol, L.tiersStartY + 0.04 * S],
    [L.rCol, L.tiersTopY - 0.03 * S],
    [L.rCol * 1.45, L.tiersTopY + 0.01 * S],
    [L.rCol * 1.85, L.tiersTopY + L.collarH * 0.45],
    [L.rCol * 1.25, L.collarTopY - 0.015 * S],
    [L.rCol * 1.45, L.collarTopY],
    [0, L.collarTopY]
  ], radialTrim, null, 38);
  const colMesh = markNamedPart(makeMesh('center_column', colGeo, matDark));
  animGroup.add(colMesh);
  colGeo.dispose();

  // Bottom frosted diffuser bowl tucked inside the lowest tier
  const rDiffuser = L.rBaseTier - L.tierWallThick - 0.012 * S;
  const diffGeo = makeLatheProfile([
    [0, L.finialH + 0.006 * S],
    [rDiffuser * 0.45, L.finialH + 0.012 * S],
    [rDiffuser * 0.88, L.tiersStartY + 0.018 * S],
    [rDiffuser, L.tiersStartY + 0.042 * S],
    [rDiffuser * 0.94, L.tiersStartY + 0.046 * S],
    [0, L.tiersStartY + 0.028 * S]
  ], radialMain, null, 45);
  const diffMesh = markNamedPart(makeMesh('lower_diffuser_bowl', diffGeo, matGlass, false));
  animGroup.add(diffMesh);
  diffGeo.dispose();

  // 2. Sculpted Tiered Shades + Radial Brass Arms + Rim Studs + Optional Crystal Drops
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const dropPrismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  dropPrismGeo.scale(0.85, 1.85, 0.85);
  const jumpRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0035 * S, 6, 10);

  for (let i = 0; i < L.tierCount; i++) {
    const rOuter = L.rBaseTier + i * L.rTierDelta;
    const rInner = rOuter - L.tierWallThick;
    const yBot = L.tiersStartY + i * L.tierStepY;
    const yTop = yBot + L.tierH;
    const rOuterTop = rOuter * 0.965;
    const rInnerTop = rInner * 0.965;

    // Double-walled closed shade profile
    const shadeGeo = makeLatheProfile([
      [rInner, yBot + 0.008 * S],
      [rOuter - 0.004 * S, yBot],
      [rOuter, yBot + 0.012 * S],
      [rOuterTop, yTop - 0.012 * S],
      [rOuterTop - 0.005 * S, yTop],
      [rInnerTop + 0.004 * S, yTop],
      [rInnerTop, yTop - 0.010 * S],
      [rInner, yBot + 0.008 * S]
    ], radialMain, null, 38);
    const shadeMesh = markNamedPart(makeMesh(`shade_tier_${i + 1}`, shadeGeo, matShade));
    animGroup.add(shadeMesh);
    shadeGeo.dispose();

    // Inner reflector lining slightly inset
    const innerRingGeo = makeLatheProfile([
      [rInner - 0.003 * S, yBot + 0.014 * S],
      [rInner - 0.001 * S, yBot + 0.016 * S],
      [rInnerTop - 0.001 * S, yTop - 0.016 * S],
      [rInnerTop - 0.003 * S, yTop - 0.014 * S],
      [rInner - 0.003 * S, yBot + 0.014 * S]
    ], radialMain, null, 45);
    const innerMesh = makeMesh(`shade_liner_${i + 1}`, innerRingGeo, matInner, false);
    animGroup.add(innerMesh);
    innerRingGeo.dispose();

    // Top and bottom brass rim trim rings (stepped outward by 0.008 * S to prevent Z-fighting)
    const rimBotGeo = new THREE.TorusGeometry(rOuter + 0.006 * S, 0.0095 * S, 8, radialMain);
    const rimBot = makeMesh(`tier_rim_bot_${i + 1}`, rimBotGeo, matMetal);
    rimBot.rotation.x = Math.PI * 0.5;
    rimBot.position.set(0, yBot + 0.008 * S, 0);
    animGroup.add(rimBot);
    rimBotGeo.dispose();

    const rimTopGeo = new THREE.TorusGeometry(rOuterTop + 0.006 * S, 0.0085 * S, 8, radialMain);
    const rimTop = makeMesh(`tier_rim_top_${i + 1}`, rimTopGeo, matMetal);
    rimTop.rotation.x = Math.PI * 0.5;
    rimTop.position.set(0, yTop - 0.008 * S, 0);
    animGroup.add(rimTop);
    rimTopGeo.dispose();

    // Hub collar on central column for this tier
    const hubGeo = makeLatheProfile([
      [0, yBot + L.tierH * 0.34],
      [L.rCol * 1.75, yBot + L.tierH * 0.36],
      [L.rCol * 1.95, yBot + L.tierH * 0.50],
      [L.rCol * 1.75, yBot + L.tierH * 0.64],
      [0, yBot + L.tierH * 0.66]
    ], radialTrim, null, 38);
    const hubMesh = makeMesh(`tier_hub_${i + 1}`, hubGeo, matMetal);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    // Radial spider arms connecting central hub to inner shade wall + exterior rim studs
    const spokeCount = i === 0 ? 4 : 6;
    const spokeY = yBot + L.tierH * 0.50;
    for (let k = 0; k < spokeCount; k++) {
      const ang = (k / spokeCount) * Math.PI * 2 + (i % 2) * (Math.PI / spokeCount);
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      makeStrutBetween(
        `tier_${i + 1}_spoke_${k + 1}`,
        [cx * (L.rCol * 1.3), spokeY, cz * (L.rCol * 1.3)],
        [cx * (rInner + 0.006 * S), spokeY, cz * (rInner + 0.006 * S)],
        [0.0075 * S, 0.0065 * S],
        matMetal,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );

      const stud = makeMesh(`tier_${i + 1}_stud_${k + 1}`, rivetGeo, matMetal);
      stud.position.set(cx * (rOuter + 0.008 * S), spokeY, cz * (rOuter + 0.008 * S));
      animGroup.add(stud);
    }

    // Optional hanging crystal prisms under the bottom two tiers
    if (L.hasCrystalDrops && i < 2) {
      const dropCount = i === 0 ? 8 : 10;
      const rDropRing = rOuter - 0.008 * S;
      for (let d = 0; d < dropCount; d++) {
        const ang = (d / dropCount) * Math.PI * 2 + i * 0.25;
        const dx = Math.cos(ang) * rDropRing;
        const dz = Math.sin(ang) * rDropRing;

        const ring = makeMesh(`tier_${i + 1}_drop_ring_${d + 1}`, jumpRingGeo, matMetal, false);
        ring.position.set(dx, yBot - 0.006 * S, dz);
        ring.rotation.y = ang;
        animGroup.add(ring);

        const prism = makeMesh(`tier_${i + 1}_crystal_drop_${d + 1}`, dropPrismGeo, matGlass, false);
        prism.position.set(dx, yBot - 0.042 * S, dz);
        prism.rotation.y = ang;
        animGroup.add(prism);
      }
    }
  }
  rivetGeo.dispose();
  dropPrismGeo.dispose();
  jumpRingGeo.dispose();

  // 3. Internal Luminaire Bulbs on Swan-Neck Brass Arms (Localized Emissive Core)
  const bulbCount = 4;
  const rBulbOrbit = L.rBaseTier * 0.56;
  const bulbGeo = new THREE.SphereGeometry(0.036 * S, 12, 10);
  const socketCupGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.018 * S, -0.020 * S],
    [0.026 * S, 0.006 * S],
    [0.022 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 12, null, 38);

  for (let b = 0; b < bulbCount; b++) {
    const ang = (b / bulbCount) * Math.PI * 2 + Math.PI * 0.25;
    const bx = Math.cos(ang);
    const bz = Math.sin(ang);
    const armGeo = makeTaperedTube([
      [bx * (L.rCol * 0.8), L.coreY - 0.03 * S, bz * (L.rCol * 0.8)],
      [bx * (rBulbOrbit * 0.65), L.coreY - 0.045 * S, bz * (rBulbOrbit * 0.65)],
      [bx * rBulbOrbit, L.coreY - 0.012 * S, bz * rBulbOrbit]
    ], [0.0085 * S, 0.007 * S, 0.0075 * S], 10, 6, { capEnds: true });
    const arm = makeMesh(`bulb_arm_${b + 1}`, armGeo, matMetal);
    animGroup.add(arm);
    armGeo.dispose();

    const cup = makeMesh(`bulb_cup_${b + 1}`, socketCupGeo, matDark);
    cup.position.set(bx * rBulbOrbit, L.coreY, bz * rBulbOrbit);
    animGroup.add(cup);

    const bulb = markNamedPart(makeMesh(`luminaire_bulb_${b + 1}`, bulbGeo, matGlow, false));
    bulb.position.set(bx * rBulbOrbit, L.coreY + 0.036 * S, bz * rBulbOrbit);
    animGroup.add(bulb);
  }
  bulbGeo.dispose();
  socketCupGeo.dispose();

  // Asymmetric artisan detail: brass dimmer pull-chain with acorn weight off-axis
  const pullX = L.rBaseTier * 0.42;
  const pullZ = L.rBaseTier * 0.42;
  const pullStartY = L.tiersStartY + 0.018 * S;
  const pullEndY = 0.045 * S;
  const pullCordGeo = makeTaperedTube([
    [pullX, pullStartY, pullZ],
    [pullX + 0.008 * S, (pullStartY + pullEndY) * 0.5, pullZ + 0.006 * S],
    [pullX + 0.012 * S, pullEndY, pullZ + 0.008 * S]
  ], 0.004 * S, 8, 6, { capEnds: true });
  const pullCord = makeMesh('dimmer_pull_cord', pullCordGeo, matMetal);
  animGroup.add(pullCord);
  pullCordGeo.dispose();

  const pullAcornGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.010 * S, -0.020 * S],
    [0.016 * S, -0.004 * S],
    [0.015 * S, 0.010 * S],
    [0.008 * S, 0.018 * S],
    [0, 0.020 * S]
  ], 10, null, 38);
  const pullAcorn = markNamedPart(makeMesh('dimmer_pull_acorn', pullAcornGeo, matMetal));
  pullAcorn.position.set(pullX + 0.012 * S, pullEndY - 0.006 * S, pullZ + 0.008 * S);
  animGroup.add(pullAcorn);
  pullAcornGeo.dispose();

  // 4. Suspension Downrod & Interlocking Decorative Chain Links
  makeStrutBetween(
    'suspension_downrod',
    [0, L.collarTopY, 0],
    [0, L.canopyBotY + 0.018 * S, 0],
    [0.014 * S, 0.014 * S],
    matDark,
    { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
  );

  const linkStep = 0.048 * S;
  const linkCount = Math.max(3, Math.floor(L.dropSpan / linkStep));
  const chainLinkGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 6, 12);
  chainLinkGeo.scale(0.75, 1.32, 0.75);
  for (let c = 0; c < linkCount; c++) {
    const t = (c + 0.5) / linkCount;
    const ly = L.collarTopY + t * L.dropSpan;
    const link = makeMesh(`suspension_chain_link_${c + 1}`, chainLinkGeo, matMetal);
    link.position.set(0, ly, 0);
    link.rotation.y = (c % 2) * (Math.PI * 0.5);
    animGroup.add(link);
  }
  chainLinkGeo.dispose();

  // 5. Stepped Art-Deco Ceiling Canopy, Mounting Bolts & Circular Maker Seal Decal
  const canopyGeo = makeLatheProfile([
    [0, L.canopyBotY],
    [L.rCanopy * 0.34, L.canopyBotY],
    [L.rCanopy * 0.42, L.canopyBotY + L.canopyH * 0.25],
    [L.rCanopy * 0.78, L.canopyBotY + L.canopyH * 0.52],
    [L.rCanopy * 0.96, L.canopyBotY + L.canopyH * 0.76],
    [L.rCanopy, L.canopyBotY + L.canopyH * 0.90],
    [L.rCanopy * 0.95, L.canopyTopY],
    [0, L.canopyTopY]
  ], radialMain, null, 38);
  const canopyMesh = markNamedPart(makeMesh('ceiling_canopy', canopyGeo, matDark));
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const canopyRingGeo = new THREE.TorusGeometry(L.rCanopy * 0.80, 0.009 * S, 8, radialMain);
  const canopyRing = makeMesh('canopy_trim_ring', canopyRingGeo, matMetal);
  canopyRing.rotation.x = Math.PI * 0.5;
  canopyRing.position.set(0, L.canopyBotY + L.canopyH * 0.52, 0);
  animGroup.add(canopyRing);
  canopyRingGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 6);
  for (let m = 0; m < 4; m++) {
    const ang = (m / 4) * Math.PI * 2 + Math.PI * 0.25;
    const bolt = makeMesh(`canopy_bolt_${m + 1}`, boltGeo, matMetal);
    bolt.position.set(Math.cos(ang) * (L.rCanopy * 0.78), L.canopyBotY + L.canopyH * 0.76, Math.sin(ang) * (L.rCanopy * 0.78));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const matCanopySeal = makeCanvasDecal('mat_canopy_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B303A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2CA6B';
    ctx2d.lineWidth = 4;
    for (let r = 0; r < 8; r++) {
      const a = (r / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * w * 0.14);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.34, cy + Math.sin(a) * w * 0.34);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

  mountSurfaceDecal('canopy_top_medallion', canopyMesh, matCanopySeal, [L.rCanopy * 1.4, L.rCanopy * 1.4], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.coreY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addAutoCollider(animGroup, {
    name: 'col_tiered_ceiling_light',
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