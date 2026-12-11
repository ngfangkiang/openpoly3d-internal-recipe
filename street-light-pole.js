// Asset: street_light_pole | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Sculpted urban street lamp with fluted cast-iron column, recessed service hatch,
// swan-neck luminaire arm(s), day/night emissive lantern core, and optional civic side banner.

export const meta = {
  id: 'street_light_pole',
  name: 'Street Light Pole',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['street', 'lamp', 'light', 'pole', 'urban', 'lantern', 'luminaire', 'city'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    lamp_fx_1: 'Primary luminaire emitter point under the front lantern glass for light cones or moth VFX',
    wall_mount: 'Mid-pole side bracket anchor for civic banners, flower baskets, or street signs',
    top_stack: 'Crown finial perch for perched birds or aerial status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_iron',
      options: ['classic_iron', 'municipal_steel', 'heritage_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    armStyle: {
      type: 'select',
      group: 'structure',
      default: 'single_swan',
      options: ['single_swan', 'double_avenue']
    },
    hasStreetBanner: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Avenue Lamp',
      values: { colorway: 'classic_iron', accentColor: '', poleHeight: 3.6, armStyle: 'single_swan', hasStreetBanner: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Post',
      values: { colorway: 'municipal_steel', accentColor: '', poleHeight: 2.6, armStyle: 'single_swan', hasStreetBanner: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Boulevard Twin Lamp',
      values: { colorway: 'heritage_bronze', accentColor: '', poleHeight: 4.2, armStyle: 'double_avenue', hasStreetBanner: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Boulevard Glow',
      values: { colorway: 'classic_iron', accentColor: '#FF9E2C', poleHeight: 3.8, armStyle: 'double_avenue', hasStreetBanner: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Modern Twin Plaza Lamp',
      values: { colorway: 'municipal_steel', accentColor: '#00E5FF', poleHeight: 3.2, armStyle: 'double_avenue', hasStreetBanner: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'urban_park_bench',
    'street_traffic_bollard',
    'corner_wayfinding_signpost',
    'cast_iron_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_iron', 'municipal_steel', 'heritage_bronze'], 'classic_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.6, 4.2, 3.6);
  const armStyle = pick(options.armStyle, ['single_swan', 'double_avenue'], 'single_swan');
  const hasStreetBanner = options.hasStreetBanner !== undefined ? Boolean(options.hasStreetBanner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, armStyle, hasStreetBanner, nightMode, scale: scaleVal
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
    classic_iron:    { body: '#363E48', trim: '#C89B4B', stone: '#7C848E', banner: '#2E629E', glow: '#FFAD42', glass: '#D8EEFF' },
    municipal_steel: { body: '#6D7A89', trim: '#B8C4D0', stone: '#868D96', banner: '#2F7A5B', glow: '#FFF0C2', glass: '#E2F4FF' },
    heritage_bronze: { body: '#4C3D31', trim: '#D4A24C', stone: '#8A8176', banner: '#A83846', glow: '#FF9E2C', glass: '#FFEAD2' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = poleHeight * S;
  const plinthH = 0.16 * S;
  const plinthR = 0.28 * S;
  const pedH = 0.68 * S;
  const pedRBot = 0.18 * S;
  const pedRTop = 0.115 * S;
  const shaftBotY = plinthH + pedH;
  const capitalY = totalH - 0.34 * S;
  const shaftH = Math.max(1.2 * S, capitalY - shaftBotY);
  const rShaftBot = 0.088 * S;
  const rShaftTop = 0.056 * S;
  const armMountY = capitalY - 0.08 * S;
  const armReach = 0.78 * S;
  const armPeakY = capitalY + 0.24 * S;
  const lanternTopY = capitalY + 0.08 * S;
  const lanternH = 0.42 * S;
  const rHood = 0.175 * S;
  const rGlass = 0.118 * S;
  const rBulb = 0.056 * S;
  const bannerMidY = shaftBotY + shaftH * 0.56;
  const bannerW = 0.38 * S;
  const bannerH = 0.68 * S;
  const bannerCenterX = rShaftBot + 0.08 * S + bannerW * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, totalH, plinthH, plinthR, pedH, pedRBot, pedRTop,
    shaftBotY, capitalY, shaftH, rShaftBot, rShaftTop,
    armMountY, armReach, armPeakY, lanternTopY, lanternH,
    rHood, rGlass, rBulb, bannerMidY, bannerW, bannerH, bannerCenterX, smooth
  });

  const matStone = makeMat('mat_pole_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_pole_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.72,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pole_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBanner = makeMat('mat_pole_banner', 'cloth_accent', {
    color: pal.banner, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lamp_core', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pole_stone) matByName.mat_pole_stone.color.set(p.stone);
    if (matByName.mat_pole_body) matByName.mat_pole_body.color.set(p.body);
    if (matByName.mat_pole_trim) matByName.mat_pole_trim.color.set(p.trim);
    if (matByName.mat_pole_banner) matByName.mat_pole_banner.color.set(p.banner);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_core) {
      matByName.mat_lamp_core.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_core, gHex, 0.18);
      setNightEmissive(matByName.mat_lamp_core, gHex, 1.65);
    }
  });

  const poleGroup = makeGroup('pole_column_group');
  animGroup.add(poleGroup);

  // 1. Concrete octagonal curb plinth + cast-iron stepped pedestal
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.plinthR, 0],
    [L.plinthR, L.plinthH * 0.72],
    [L.plinthR * 0.88, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('pole_stone_plinth', plinthGeo, matStone));
  poleGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [L.pedRBot * 1.18, L.plinthH - 0.01 * S],
    [L.pedRBot * 1.18, L.plinthH + 0.045 * S],
    [L.pedRBot * 1.02, L.plinthH + 0.075 * S],
    [L.pedRBot * 0.96, L.plinthH + L.pedH * 0.62],
    [L.pedRTop * 1.24, L.plinthH + L.pedH * 0.78],
    [L.pedRTop * 1.32, L.plinthH + L.pedH * 0.85],
    [L.pedRTop * 1.05, L.shaftBotY + 0.015 * S],
    [0, L.shaftBotY + 0.015 * S]
  ], 16, null, 34);
  const pedMesh = markNamedPart(makeMesh('pole_iron_pedestal', pedGeo, matBody));
  poleGroup.add(pedMesh);
  pedGeo.dispose();

  // 4 anchor bolts around pedestal base flange
  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rBolt = L.pedRBot * 1.08;
    const bolt = makeMesh(`pole_anchor_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(Math.cos(ang) * rBolt, L.plinthH + 0.052 * S, Math.sin(ang) * rBolt);
    bolt.rotation.y = ang;
    poleGroup.add(bolt);
  }
  boltGeo.dispose();

  // Recessed front electrical inspection hatch (+Z) + decal label
  const hatchW = 0.13 * S;
  const hatchH = 0.24 * S;
  const hatchD = 0.032 * S;
  const hatchY = L.plinthH + L.pedH * 0.36;
  const hatchGeo = makeRecessedPanel(hatchW, hatchH, hatchD, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const hatchMesh = markNamedPart(makeMesh('pole_service_hatch', hatchGeo, matBody));
  hatchMesh.position.set(0, hatchY, L.pedRBot * 0.94);
  poleGroup.add(hatchMesh);
  hatchGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const latchMesh = makeMesh('pole_hatch_latch', latchGeo, matTrim);
  latchMesh.position.set(hatchW * 0.26, hatchY, L.pedRBot * 0.94 + hatchD * 0.5 + 0.004 * S);
  poleGroup.add(latchMesh);
  latchGeo.dispose();

  const matHatchDecal = makeCanvasDecal('mat_pole_hatch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.72, h * 0.56);
    ctx2d.lineTo(w * 0.28, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1D2228';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('!', w * 0.5, h * 0.51, w * 0.36);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('240V', w * 0.5, h * 0.80, w - 32);
  }, { width: 128, height: 192, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('pole_hatch_label', hatchMesh, matHatchDecal, [hatchW * 0.62, hatchH * 0.66], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.012 * S,
    parent: poleGroup
  });

  // Rear (-Z) utility conduit junction box + cable pipe for back-3/4 detail
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.15 * S, 0.068 * S, 0.012 * S, 2, L.smooth));
  const jboxMesh = markNamedPart(makeMesh('pole_rear_junction_box', jboxGeo, matBody));
  jboxMesh.position.set(0, L.plinthH + L.pedH * 0.34, -(L.pedRBot * 0.94));
  poleGroup.add(jboxMesh);
  jboxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0, L.plinthH * 0.75, -(L.pedRBot * 1.02)],
    [0, L.plinthH + L.pedH * 0.32, -(L.pedRBot * 1.02)]
  ], [0.016 * S, 0.016 * S], 8, 8, { profile: 'round' });
  const conduitMesh = makeMesh('pole_rear_conduit', conduitGeo, matTrim);
  poleGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 2. Main tapered column shaft, decorative collars, and top finial
  const shaftGeo = makeLatheProfile([
    [0, L.shaftBotY - 0.02 * S],
    [L.rShaftBot, L.shaftBotY - 0.02 * S],
    [L.rShaftBot * 0.92, L.shaftBotY + L.shaftH * 0.35],
    [L.rShaftBot * 0.78, L.shaftBotY + L.shaftH * 0.72],
    [L.rShaftTop, L.capitalY + 0.02 * S],
    [0, L.capitalY + 0.02 * S]
  ], 16, null, 38);
  const shaftMesh = markNamedPart(makeMesh('pole_main_shaft', shaftGeo, matBody));
  poleGroup.add(shaftMesh);
  shaftGeo.dispose();

  // Mid-shaft and capital brass trim collars
  const midCollarY = L.shaftBotY + L.shaftH * 0.36;
  const collarMidGeo = makeLatheProfile([
    [0, midCollarY - 0.032 * S],
    [L.rShaftBot * 1.02, midCollarY - 0.032 * S],
    [L.rShaftBot * 1.24, midCollarY],
    [L.rShaftBot * 1.02, midCollarY + 0.032 * S],
    [0, midCollarY + 0.032 * S]
  ], 16, null, 36);
  const collarMid = makeMesh('pole_mid_collar', collarMidGeo, matTrim);
  poleGroup.add(collarMid);
  collarMidGeo.dispose();

  const capitalGeo = makeLatheProfile([
    [0, L.capitalY - 0.045 * S],
    [L.rShaftTop * 1.15, L.capitalY - 0.045 * S],
    [L.rShaftTop * 1.65, L.capitalY],
    [L.rShaftTop * 1.50, L.capitalY + 0.055 * S],
    [L.rShaftTop * 1.15, L.capitalY + 0.09 * S],
    [0, L.capitalY + 0.09 * S]
  ], 16, null, 34);
  const capitalMesh = markNamedPart(makeMesh('pole_capital_collar', capitalGeo, matTrim));
  poleGroup.add(capitalMesh);
  capitalGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.capitalY + 0.075 * S],
    [L.rShaftTop * 1.08, L.capitalY + 0.075 * S],
    [L.rShaftTop * 0.85, L.capitalY + 0.15 * S],
    [L.rShaftTop * 1.12, L.capitalY + 0.21 * S],
    [L.rShaftTop * 0.45, L.capitalY + 0.28 * S],
    [0.012 * S, L.totalH - 0.015 * S],
    [0, L.totalH]
  ], 14, null, 34);
  const finialMesh = markNamedPart(makeMesh('pole_top_finial', finialGeo, matBody));
  poleGroup.add(finialMesh);
  finialGeo.dispose();

  // 3. Cantilevered Swan-Neck Arm(s) & Lantern Luminaire Assembly
  const armHeadGroup = makeGroup('luminaire_assembly_group');
  animGroup.add(armHeadGroup);

  const armDirs = armStyle === 'double_avenue' ? [1, -1] : [1];
  const hoodGeo = makeLatheProfile([
    [0, 0.095 * S],
    [0.022 * S, 0.095 * S],
    [0.046 * S, 0.068 * S],
    [L.rHood * 0.56, 0.036 * S],
    [L.rHood * 0.96, -0.025 * S],
    [L.rHood * 1.08, -0.052 * S],
    [L.rHood * 0.88, -0.065 * S],
    [0, -0.042 * S]
  ], 16, null, 34);
  const lowerRimGeo = makeLatheProfile([
    [0, -L.lanternH + 0.055 * S],
    [L.rGlass * 0.78, -L.lanternH + 0.055 * S],
    [L.rGlass * 0.96, -L.lanternH + 0.032 * S],
    [L.rGlass * 0.62, -L.lanternH + 0.008 * S],
    [0.022 * S, -L.lanternH - 0.028 * S],
    [0, -L.lanternH - 0.038 * S]
  ], 14, null, 34);
  const glassGeo = makeLatheProfile([
    [0, -0.045 * S],
    [L.rGlass * 0.98, -0.045 * S],
    [L.rGlass * 1.04, -0.14 * S],
    [L.rGlass * 0.90, -0.27 * S],
    [L.rGlass * 0.72, -L.lanternH + 0.052 * S],
    [0, -L.lanternH + 0.052 * S]
  ], 14, null, 45);
  const bulbGeo = makeLatheProfile([
    [0, -0.068 * S],
    [L.rBulb * 0.62, -0.068 * S],
    [L.rBulb * 1.0, -0.15 * S],
    [L.rBulb * 0.88, -0.23 * S],
    [0, -0.27 * S]
  ], 12, null, 45);

  for (const [idx, dirZ] of armDirs.entries()) {
    const tag = idx === 0 ? 'front' : 'rear';
    const armPts = [
      [0, L.armMountY, 0],
      [0, L.armMountY + 0.08 * S, dirZ * L.armReach * 0.24],
      [0, L.armPeakY, dirZ * L.armReach * 0.56],
      [0, L.armPeakY - 0.04 * S, dirZ * L.armReach * 0.84],
      [0, L.lanternTopY + 0.06 * S, dirZ * L.armReach]
    ];
    const armGeo = makeTaperedTube(armPts, [0.032 * S, 0.028 * S, 0.024 * S, 0.021 * S, 0.020 * S], 18, 10, { profile: 'round' });
    const armMesh = markNamedPart(makeMesh(`pole_swan_arm_${tag}`, armGeo, matBody));
    armHeadGroup.add(armMesh);
    armGeo.dispose();

    // Decorative cast-iron scroll brace under the cantilevered arm
    const scrollPts = [
      [0, L.armMountY - 0.22 * S, dirZ * (L.rShaftTop * 0.82)],
      [0, L.armMountY - 0.14 * S, dirZ * L.armReach * 0.22],
      [0, L.armMountY + 0.02 * S, dirZ * L.armReach * 0.34],
      [0, L.armPeakY - 0.05 * S, dirZ * L.armReach * 0.48]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.015 * S, 0.013 * S, 0.013 * S, 0.015 * S], 14, 8, { profile: 'round' });
    const scrollMesh = makeMesh(`pole_arm_scroll_${tag}`, scrollGeo, matTrim);
    armHeadGroup.add(scrollMesh);
    scrollGeo.dispose();

    const lanternRoot = makeGroup(`lantern_head_${tag}`);
    lanternRoot.position.set(0, L.lanternTopY, dirZ * L.armReach);
    armHeadGroup.add(lanternRoot);

    const hoodMesh = markNamedPart(makeMesh(`lantern_hood_${tag}`, hoodGeo, matBody));
    lanternRoot.add(hoodMesh);

    const rimMesh = makeMesh(`lantern_lower_cap_${tag}`, lowerRimGeo, matTrim);
    lanternRoot.add(rimMesh);

    const bulbMesh = markNamedPart(makeMesh(`lantern_bulb_core_${tag}`, bulbGeo, matGlow, false));
    lanternRoot.add(bulbMesh);

    const glassMesh = markNamedPart(makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false));
    glassMesh.renderOrder = 3;
    lanternRoot.add(glassMesh);

    // 4 vertical cage ribs connecting hood rim to lower cap
    for (let rIdx = 0; rIdx < 4; rIdx++) {
      const rAng = (rIdx * Math.PI) / 2 + Math.PI / 4;
      const topPt = [Math.cos(rAng) * (L.rGlass * 1.12), -0.052 * S, Math.sin(rAng) * (L.rGlass * 1.12)];
      const botPt = [Math.cos(rAng) * (L.rGlass * 0.88), -L.lanternH + 0.042 * S, Math.sin(rAng) * (L.rGlass * 0.88)];
      makeStrutBetween(`lantern_rib_${tag}_${rIdx + 1}`, topPt, botPt, [0.008 * S, 0.007 * S], matTrim, {
        embed: 0.012 * S,
        radialSeg: 6,
        parent: lanternRoot
      });
    }

    addSocket(`lamp_fx_${idx + 1}`, lanternRoot, [0, -L.lanternH - 0.05 * S, 0], [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }
  hoodGeo.dispose(); lowerRimGeo.dispose(); glassGeo.dispose(); bulbGeo.dispose();

  // 4. Optional Civic Street Banner on +X Side (Asymmetric Focal Accent)
  if (hasStreetBanner) {
    const bannerTopY = L.bannerMidY + L.bannerH * 0.5;
    const bannerBotY = L.bannerMidY - L.bannerH * 0.5;
    const rodEndX = L.bannerCenterX + L.bannerW * 0.5 + 0.05 * S;

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.048 * S, 0.16 * S, 0.010 * S, 1, 2.8));
    const finialBallGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);

    for (const [bTag, by] of [['top', bannerTopY], ['bot', bannerBotY]]) {
      const clampMesh = makeMesh(`banner_clamp_${bTag}`, clampGeo, matTrim);
      clampMesh.position.set(0, by, 0);
      poleGroup.add(clampMesh);

      makeStrutBetween(`banner_rod_${bTag}`, [0, by, 0], [rodEndX, by, 0], 0.012 * S, matTrim, {
        embed: 0.015 * S,
        radialSeg: 8,
        parent: poleGroup
      });

      const tipBall = makeMesh(`banner_finial_${bTag}`, finialBallGeo, matTrim);
      tipBall.position.set(rodEndX + 0.012 * S, by, 0);
      poleGroup.add(tipBall);
    }
    clampGeo.dispose(); finialBallGeo.dispose();

    const bannerGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.010 * S, {
      segX: 8,
      segY: 10,
      topWidthRatio: 1.0,
      bottomWidthRatio: 0.94,
      curveZ: 0.014 * S,
      pleatAmp: 0.005 * S,
      pleatCount: 2,
      centered: true
    });
    const bannerMesh = markNamedPart(makeMesh('pole_civic_banner', bannerGeo, matBanner));
    bannerMesh.position.set(L.bannerCenterX, L.bannerMidY, 0);
    poleGroup.add(bannerMesh);
    bannerGeo.dispose();

    const matBannerDecal = makeCanvasDecal('mat_pole_banner_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F4D37A';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.fillStyle = '#F4D37A';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.36, w * 0.22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#23354A';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.36, w * 0.13, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CITY', w * 0.5, h * 0.68, w - 56);
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('PLAZA', w * 0.5, h * 0.80, w - 56);
    }, { width: 256, height: 448, roughness: 0.72, metalness: 0.04, transparent: true });

    mountSurfaceDecal('banner_emblem_front', bannerMesh, matBannerDecal, [L.bannerW * 0.82, L.bannerH * 0.84], {
      face: '+z',
      surfaceOffset: 0.006 * S,
      conformToSurface: 'auto',
      parent: poleGroup
    });
    mountSurfaceDecal('banner_emblem_back', bannerMesh, matBannerDecal, [L.bannerW * 0.82, L.bannerH * 0.84], {
      face: '-z',
      surfaceOffset: 0.006 * S,
      conformToSurface: 'auto',
      parent: poleGroup
    });
  }

  // Standard sockets & analytical physics colliders
  addSocket('wall_mount', poleGroup, [L.rShaftBot + 0.02 * S, L.bannerMidY, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', poleGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(poleGroup, {
    name: 'col_pole_column',
    type: 'capsule',
    axis: 'y',
    parentNode: poleGroup,
    layer: 'prop'
  });
  addAutoCollider(armHeadGroup, {
    name: 'col_luminaire_arms',
    type: 'box',
    parentNode: armHeadGroup,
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