// Asset: izakaya_red_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Traditional Japanese izakaya akachochin red paper lantern on carved cedar wall bracket.
// Supports colorway hot-reload, bamboo rib count, optional rain canopy, and warm nightMode glow.

export const meta = {
  id: 'izakaya_red_lantern',
  name: 'Izakaya Red Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'day_night_glow', 'customizable_colorway'],
  sceneTags: ['izakaya', 'lantern', 'akachochin', 'japanese', 'lighting', 'lamp', 'street', 'cozy'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-contact mounting anchor facing +Z outward from the wall',
    top_stack: 'Upper canopy or bracket perch for snow, small birds, or status VFX',
    lantern_vfx: 'Center of lantern chamber for firefly, ember, or warm glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_izakaya',
      options: ['crimson_izakaya', 'imperial_vermilion', 'aged_sake_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.44,
      max: 0.86,
      step: 0.04
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 9,
      min: 5,
      max: 13,
      step: 2
    },
    hasRainCanopy: {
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
      label: 'Classic Izakaya Lantern',
      values: { colorway: 'crimson_izakaya', accentColor: '', lanternHeight: 0.62, ribCount: 9, hasRainCanopy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Chochin',
      values: { colorway: 'imperial_vermilion', accentColor: '', lanternHeight: 0.44, ribCount: 5, hasRainCanopy: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Banquet Lantern',
      values: { colorway: 'crimson_izakaya', accentColor: '', lanternHeight: 0.86, ribCount: 13, hasRainCanopy: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Sake Glow',
      values: { colorway: 'crimson_izakaya', accentColor: '#FF9E2C', lanternHeight: 0.66, ribCount: 9, hasRainCanopy: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Golden Sake Barrel Lantern',
      values: { colorway: 'aged_sake_gold', accentColor: '#FF6B35', lanternHeight: 0.52, ribCount: 7, hasRainCanopy: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'izakaya_noren_curtain',
    'wooden_sake_barrel_stack',
    'japanese_street_signboard',
    'yakitori_charcoal_grill'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFlaredRoof, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_izakaya', 'imperial_vermilion', 'aged_sake_gold'], 'crimson_izakaya');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.44, 0.86, 0.62);
  const ribCount = clampInt(options.ribCount, 5, 13, 9);
  const hasRainCanopy = options.hasRainCanopy !== undefined ? Boolean(options.hasRainCanopy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, ribCount, hasRainCanopy, nightMode, scale: scaleVal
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
    crimson_izakaya: {
      paper: '#C92A2A',
      paperNight: '#FF4B2B',
      wood: '#5E3B24',
      lacquer: '#1F1D21',
      iron: '#343A42',
      brass: '#D4A24C',
      tile: '#3A414A',
      cord: '#A62B2B',
      glow: '#FF9E2C'
    },
    imperial_vermilion: {
      paper: '#E04428',
      paperNight: '#FF6B35',
      wood: '#7A4E2D',
      lacquer: '#1C1B1F',
      iron: '#3A4049',
      brass: '#E0B254',
      tile: '#434A54',
      cord: '#C9A24D',
      glow: '#FFB347'
    },
    aged_sake_gold: {
      paper: '#D99B38',
      paperNight: '#FFC14D',
      wood: '#4E311E',
      lacquer: '#241D1B',
      iron: '#2F343B',
      brass: '#C9963E',
      tile: '#343B43',
      cord: '#8C2D2D',
      glow: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_izakaya;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plateW = 0.14 * S;
  const plateH = 0.44 * S;
  const plateD = 0.036 * S;
  const armW = 0.056 * S;
  const armH = 0.062 * S;
  const armLen = 0.46 * S;
  const armY = 0.12 * S;
  const lanternZ = armLen - 0.065 * S;
  const hookDrop = 0.085 * S;
  const hookTipY = armY - armH * 0.5 - hookDrop;

  const bodyH = lanternHeight * S;
  const rLantern = (0.175 + (lanternHeight - 0.44) * 0.08) * S;
  const collarH = 0.042 * S;
  const rCollarTop = rLantern * 0.62;
  const rCollarBot = rLantern * 0.58;
  const bailH = 0.062 * S;
  const topCollarY = -bailH - collarH * 0.5;
  const bodyTopY = -bailH - collarH + 0.008 * S;
  const bodyBotY = bodyTopY - bodyH;
  const bodyMidY = (bodyTopY + bodyBotY) * 0.5;
  const botCollarY = bodyBotY - collarH * 0.5 + 0.008 * S;
  const tasselTopY = botCollarY - collarH * 0.5;
  const tasselLen = 0.145 * S;

  const canopyW = 0.36 * S;
  const canopyD = 0.48 * S;
  const canopyPitchH = 0.095 * S;
  const canopyBaseY = armY + armH * 0.5 + 0.038 * S;
  const topSocketY = hasRainCanopy ? canopyBaseY + canopyPitchH + 0.025 * S : armY + armH * 0.5;
  const decalW = rLantern * 1.18;
  const decalH = bodyH * 0.68;

  const L = strictLayout({
    S, plateW, plateH, plateD, armW, armH, armLen, armY,
    lanternZ, hookDrop, hookTipY, bodyH, rLantern, collarH,
    rCollarTop, rCollarBot, bailH, topCollarY, bodyTopY, bodyBotY,
    bodyMidY, botCollarY, tasselTopY, tasselLen, canopyW, canopyD,
    canopyPitchH, canopyBaseY, topSocketY, decalW, decalH
  });

  const matPaper = makeMat('mat_lantern_paper', 'primary_surface', {
    color: pal.paper,
    roughness: 0.72,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.28,
    aoMode: 'warm',
    dayEmissive: pal.paper,
    dayEmissiveIntensity: 0.06,
    nightEmissive: pal.paperNight,
    nightEmissiveIntensity: 0.44
  });
  const matLacquer = makeMat('mat_lacquer_rim', 'secondary_trim', {
    color: pal.lacquer,
    roughness: 0.24,
    metalness: 0.08,
    clearcoat: 0.62,
    clearcoatRoughness: 0.18
  });
  const matWood = makeMat('mat_cedar_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matTile = makeMat('mat_roof_tile', 'stone_mineral', {
    color: pal.tile,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'roof_tiles'
  });
  const matCord = makeMat('mat_cord_silk', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_izakaya;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lantern_paper) {
      matByName.mat_lantern_paper.color.set(p.paper);
      setDayEmissive(matByName.mat_lantern_paper, p.paper, 0.06);
      setNightEmissive(matByName.mat_lantern_paper, p.paperNight, 0.44);
    }
    if (matByName.mat_lacquer_rim) matByName.mat_lacquer_rim.color.set(p.lacquer);
    if (matByName.mat_cedar_wood) matByName.mat_cedar_wood.color.set(p.wood);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_roof_tile) matByName.mat_roof_tile.color.set(p.tile);
    if (matByName.mat_cord_silk) matByName.mat_cord_silk.color.set(p.cord);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // 1. Wall Backplate & Cantilever Bracket
  const hw = L.plateW * 0.5;
  const hh = L.plateH * 0.5;
  const notch = 0.022 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-hw + notch, hh], [hw - notch, hh], [hw, hh - notch],
      [hw, -hh + notch], [hw - notch, -hh], [-hw + notch, -hh],
      [-hw, -hh + notch], [-hw, hh - notch]
    ],
    L.plateD, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const wallPlate = markNamedPart(makeMesh('wall_backplate', plateGeo, matWood));
  wallPlate.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(wallPlate);
  plateGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW + 0.012 * S, 0.032 * S, L.plateD + 0.012 * S, 0.006 * S, 2, 2.5));
  const boltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [sIdx, sy] of [[1, hh - 0.055 * S], [2, -hh + 0.055 * S]]) {
    const strap = makeMesh(`wall_iron_strap_${sIdx}`, strapGeo, matIron);
    strap.position.set(0, sy, L.plateD * 0.5 + 0.004 * S);
    animGroup.add(strap);
    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`wall_bolt_${sIdx}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
      bolt.position.set(sx * (hw - 0.022 * S), sy, L.plateD + 0.012 * S);
      animGroup.add(bolt);
    }
  }
  strapGeo.dispose();

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armH, L.armLen, 0.010 * S, 2, 2.4));
  const bracketArm = markNamedPart(makeMesh('bracket_arm', armGeo, matWood));
  bracketArm.position.set(0, L.armY, L.plateD * 0.5 + L.armLen * 0.5 - 0.010 * S);
  animGroup.add(bracketArm);
  armGeo.dispose();

  const kneeBrace = markNamedPart(makeStrutBetween(
    'bracket_knee_brace',
    [0, -hh + 0.095 * S, L.plateD * 0.65],
    [0, L.armY - L.armH * 0.25, L.armLen * 0.56],
    [0.022 * S, 0.020 * S],
    matWood,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  ));
  kneeBrace.rotation.y = 0;

  const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.014 * S, L.armH + 0.014 * S, 0.044 * S, 0.007 * S, 2, 2.6));
  const tipBand = markNamedPart(makeMesh('arm_tip_band', collarBandGeo, matIron));
  tipBand.position.set(0, L.armY, L.lanternZ);
  animGroup.add(tipBand);

  const rootBand = makeMesh('arm_root_band', collarBandGeo, matIron);
  rootBand.position.set(0, L.armY, L.plateD + 0.032 * S);
  animGroup.add(rootBand);
  collarBandGeo.dispose();

  const endCapGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.014 * S], [0.018 * S, 0.028 * S], [0, 0.032 * S]
  ], lodSeg(14, 10));
  const armEndCap = makeMesh('arm_end_finial', endCapGeo, matBrass);
  armEndCap.rotation.x = Math.PI * 0.5;
  armEndCap.position.set(0, L.armY, L.plateD * 0.5 + L.armLen - 0.016 * S);
  animGroup.add(armEndCap);
  endCapGeo.dispose();

  // Hanging iron eye-bolt & S-hook
  const eyeBolt = makeStrutBetween(
    'arm_eye_stem',
    [0, L.armY - L.armH * 0.2, L.lanternZ],
    [0, L.armY - L.armH * 0.5 - 0.028 * S, L.lanternZ],
    0.008 * S,
    matIron,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );
  eyeBolt.castShadow = true;

  const hookRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 14);
  const topHookRing = makeMesh('arm_hook_ring', hookRingGeo, matIron);
  topHookRing.position.set(0, L.armY - L.armH * 0.5 - 0.042 * S, L.lanternZ);
  animGroup.add(topHookRing);

  const sHookGeo = makeTaperedTube([
    [0, L.armY - L.armH * 0.5 - 0.042 * S, L.lanternZ],
    [0.012 * S, L.armY - L.armH * 0.5 - 0.056 * S, L.lanternZ],
    [-0.010 * S, L.hookTipY + 0.012 * S, L.lanternZ],
    [0, L.hookTipY - 0.004 * S, L.lanternZ]
  ], 0.005 * S, 12, 6, { capEnds: true });
  const sHook = makeMesh('arm_s_hook', sHookGeo, matIron);
  animGroup.add(sHook);
  sHookGeo.dispose();
  hookRingGeo.dispose();

  // 2. Optional Miniature Japanese Rain Canopy (Hisashi) & Asymmetric Menu Fuda Tag
  if (hasRainCanopy) {
    const roofGeo = makeFlaredRoof(L.canopyW, L.canopyPitchH, L.canopyD, 0.022 * S, 0.016 * S, { ridgeAxis: 'z' });
    const canopyRoof = markNamedPart(makeMesh('canopy_tile_roof', roofGeo, matTile));
    canopyRoof.position.set(0, L.canopyBaseY, L.plateD * 0.5 + L.canopyD * 0.5 - 0.014 * S);
    animGroup.add(canopyRoof);
    roofGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, L.canopyD + 0.024 * S, 0.007 * S, 2, 2.5));
    const ridgeBeam = markNamedPart(makeMesh('canopy_ridge_beam', ridgeGeo, matTile));
    ridgeBeam.position.set(0, L.canopyBaseY + L.canopyPitchH + 0.008 * S, L.plateD * 0.5 + L.canopyD * 0.5 - 0.014 * S);
    animGroup.add(ridgeBeam);
    ridgeGeo.dispose();

    const rafterGeo = makeRoundedBox(0.024 * S, 0.024 * S, L.canopyD - 0.04 * S, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const rafter = makeMesh(`canopy_rafter_${sx > 0 ? 'l' : 'r'}`, rafterGeo, matWood);
      rafter.position.set(sx * (L.canopyW * 0.28), L.canopyBaseY + 0.012 * S, L.plateD * 0.5 + L.canopyD * 0.5 - 0.014 * S);
      animGroup.add(rafter);
    }
    rafterGeo.dispose();

    const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-L.canopyW * 0.42, 0], [L.canopyW * 0.42, 0], [0, L.canopyPitchH - 0.006 * S]],
      0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const frontGable = makeMesh('canopy_gable_front', gableGeo, matWood);
    frontGable.position.set(0, L.canopyBaseY, L.plateD * 0.5 + L.canopyD - 0.045 * S);
    animGroup.add(frontGable);
    gableGeo.dispose();

    const wadangGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.020 * S], [0, 0.020 * S]
    ], lodSeg(14, 10));
    const wadangFront = makeMesh('canopy_wadang_front', wadangGeo, matBrass);
    wadangFront.rotation.x = Math.PI * 0.5;
    wadangFront.position.set(0, L.canopyBaseY + L.canopyPitchH + 0.008 * S, L.plateD * 0.5 + L.canopyD - 0.004 * S);
    animGroup.add(wadangFront);
    wadangGeo.dispose();

    // Asymmetric hanging cedar menu tag (fuda) on +X side of canopy eave
    const fudaX = L.canopyW * 0.36;
    const fudaZ = L.plateD * 0.5 + L.canopyD * 0.62;
    const fudaTopY = L.canopyBaseY - 0.015 * S;
    const fudaH = 0.14 * S;
    const fudaW = 0.048 * S;
    makeStrutBetween(
      'menu_fuda_cord',
      [fudaX, L.canopyBaseY + 0.012 * S, fudaZ],
      [fudaX, fudaTopY - 0.016 * S, fudaZ],
      0.003 * S,
      matCord,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
    const fudaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fudaW, fudaH, 0.010 * S, 0.003 * S, 1, 2.4));
    const fudaMesh = markNamedPart(makeMesh('izakaya_menu_fuda', fudaGeo, matWood));
    fudaMesh.position.set(fudaX, fudaTopY - 0.016 * S - fudaH * 0.5, fudaZ);
    fudaMesh.rotation.set(0.03, -0.18 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06);
    animGroup.add(fudaMesh);
    fudaGeo.dispose();

    const matFudaDecal = makeCanvasDecal('mat_fuda_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EBD5B3';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3B2314';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#1B1614';
      ctx2d.font = 'bold 42px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('酒', w * 0.5, h * 0.34, w - 22);
      ctx2d.fillText('肴', w * 0.5, h * 0.68, w - 22);
    }, { width: 128, height: 256, roughness: 0.72, metalness: 0.0, transparent: false });
    mountSurfaceDecal('menu_fuda_front', fudaMesh, matFudaDecal, [fudaW * 0.82, fudaH * 0.86], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }

  // 3. Articulated Lantern Sway Pivot (Zeroed Rest Pose)
  const swayPivot = markNamedPart(mountPivotAtLocal('lantern_sway_pivot', animGroup, [0, L.hookTipY, L.lanternZ], {
    role: 'lantern_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
  }));

  // Forged iron bail arch connecting hook to top lacquer collar
  const bailGeo = makeTaperedTube([
    [-L.rCollarTop * 0.72, L.topCollarY + L.collarH * 0.15, 0],
    [-L.rCollarTop * 0.62, -L.bailH * 0.35, 0],
    [0, 0.006 * S, 0],
    [L.rCollarTop * 0.62, -L.bailH * 0.35, 0],
    [L.rCollarTop * 0.72, L.topCollarY + L.collarH * 0.15, 0]
  ], 0.0055 * S, 16, 6, { capEnds: true });
  const lanternBail = markNamedPart(makeMesh('lantern_iron_bail', bailGeo, matIron));
  swayPivot.add(lanternBail);
  bailGeo.dispose();

  // Top & Bottom Black Lacquer Collars (Watertight Lathe Profiles)
  const topCollarGeo = makeLatheProfile([
    [0, -L.collarH * 0.5],
    [L.rCollarTop * 0.94, -L.collarH * 0.5],
    [L.rCollarTop * 1.06, -L.collarH * 0.28],
    [L.rCollarTop * 1.04, L.collarH * 0.22],
    [L.rCollarTop * 0.86, L.collarH * 0.46],
    [L.rCollarTop * 0.42, L.collarH * 0.52],
    [0, L.collarH * 0.52]
  ], lodSeg(22, 14));
  const topCollar = markNamedPart(makeMesh('lantern_top_collar', topCollarGeo, matLacquer));
  topCollar.position.set(0, L.topCollarY, 0);
  swayPivot.add(topCollar);
  topCollarGeo.dispose();

  const botCollarGeo = makeLatheProfile([
    [0, -L.collarH * 0.52],
    [L.rCollarBot * 0.44, -L.collarH * 0.52],
    [L.rCollarBot * 0.88, -L.collarH * 0.42],
    [L.rCollarBot * 1.05, -L.collarH * 0.12],
    [L.rCollarBot * 1.06, L.collarH * 0.34],
    [L.rCollarBot * 0.92, L.collarH * 0.5],
    [0, L.collarH * 0.5]
  ], lodSeg(22, 14));
  const botCollar = markNamedPart(makeMesh('lantern_bot_collar', botCollarGeo, matLacquer));
  botCollar.position.set(0, L.botCollarY, 0);
  swayPivot.add(botCollar);
  botCollarGeo.dispose();

  // Decorative brass studs around top and bottom lacquer collars
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const studTop = makeMesh(`collar_stud_top_${i + 1}`, boltGeo, matBrass);
    studTop.position.set(Math.cos(ang) * (L.rCollarTop * 1.03), L.topCollarY, Math.sin(ang) * (L.rCollarTop * 1.03));
    swayPivot.add(studTop);

    const studBot = makeMesh(`collar_stud_bot_${i + 1}`, boltGeo, matBrass);
    studBot.position.set(Math.cos(ang) * (L.rCollarBot * 1.03), L.botCollarY, Math.sin(ang) * (L.rCollarBot * 1.03));
    swayPivot.add(studBot);
  }
  boltGeo.dispose();

  // Parametric barrel profile for the iconic red washi paper body
  const evalLanternRadius = (t) => {
    const s = Math.sin(Math.PI * t);
    const bulge = Math.pow(Math.max(0, s), 0.52);
    const neckR = L.rCollarBot + (L.rCollarTop - L.rCollarBot) * t;
    return neckR * 0.92 + (L.rLantern - neckR * 0.92) * bulge;
  };

  const bodySegY = 24;
  const bodyPairs = [[0, -L.bodyH * 0.5]];
  for (let i = 0; i <= bodySegY; i++) {
    const t = i / bodySegY;
    const y = -L.bodyH * 0.5 + t * L.bodyH;
    const r = evalLanternRadius(t);
    bodyPairs.push([r, y]);
  }
  bodyPairs.push([0, L.bodyH * 0.5]);

  const bodyGeo = makeLatheProfile(bodyPairs, lodSeg(26, 16));
  const lanternBody = markNamedPart(makeMesh('lantern_paper_body', bodyGeo, matPaper));
  lanternBody.position.set(0, L.bodyMidY, 0);
  swayPivot.add(lanternBody);
  bodyGeo.dispose();

  // Horizontal lacquered bamboo ribs hugging the exact lathe profile
  const rRibTube = 0.0042 * S;
  const ribSeg = lodSeg(20, 12);
  for (let i = 0; i < ribCount; i++) {
    const t = (i + 1) / (ribCount + 1);
    const y = L.bodyBotY + t * L.bodyH;
    const rAtY = evalLanternRadius(t);
    const ribGeo = new THREE.TorusGeometry(rAtY + 0.0018 * S, rRibTube, 6, ribSeg);
    const ribMesh = makeMesh(`lantern_rib_${i + 1}`, ribGeo, matLacquer);
    ribMesh.rotation.x = Math.PI * 0.5;
    ribMesh.position.set(0, y, 0);
    swayPivot.add(ribMesh);
    ribGeo.dispose();
  }

  // 4. Energy Core Pivot (Localized Warm Glow Accents at Upper & Lower Collar Vents)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', swayPivot, [0, L.bodyMidY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const glowRingTopGeo = new THREE.TorusGeometry(L.rCollarTop * 0.96, 0.007 * S, 8, lodSeg(20, 12));
  const glowRingTop = makeMesh('lantern_glow_ring_top', glowRingTopGeo, matCore, false);
  glowRingTop.rotation.x = Math.PI * 0.5;
  glowRingTop.position.set(0, L.bodyH * 0.5 - 0.004 * S, 0);
  corePivot.add(glowRingTop);
  glowRingTopGeo.dispose();

  const glowRingBotGeo = new THREE.TorusGeometry(L.rCollarBot * 0.96, 0.007 * S, 8, lodSeg(20, 12));
  const glowRingBot = makeMesh('lantern_glow_ring_bot', glowRingBotGeo, matCore, false);
  glowRingBot.rotation.x = Math.PI * 0.5;
  glowRingBot.position.set(0, -L.bodyH * 0.5 + 0.004 * S, 0);
  corePivot.add(glowRingBot);
  glowRingBotGeo.dispose();

  // 5. Traditional Japanese Brush Calligraphy Decals (Front +Z & Back -Z)
  const matKanjiFront = makeCanvasDecal('mat_izakaya_kanji_front', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(20, 14, 12, 0.90)';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(24, 18, w - 48, h - 36);
    ctx2d.fillStyle = '#140E0C';
    ctx2d.font = 'bold 118px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('居', w * 0.5, h * 0.24, w - 76);
    ctx2d.fillText('酒', w * 0.5, h * 0.52, w - 76);
    ctx2d.fillText('屋', w * 0.5, h * 0.79, w - 76);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.fillRect(w - 68, h - 78, 30, 42);
    ctx2d.fillStyle = '#8C1D18';
    ctx2d.font = 'bold 24px serif';
    ctx2d.fillText('印', w - 53, h - 57, 24);
  }, { width: 256, height: 512, roughness: 0.68, metalness: 0.0, transparent: true });

  mountSurfaceDecal('lantern_front_kanji', lanternBody, matKanjiFront, [L.decalW, L.decalH], {
    face: '+z',
    surfaceOffset: 0.0075 * S,
    conformToSurface: 'auto',
    parent: swayPivot
  });

  const matCrestBack = makeCanvasDecal('mat_izakaya_crest_back', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = 'rgba(20, 14, 12, 0.88)';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#140E0C';
    ctx2d.font = 'bold 112px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('酒', cx, cy + 4, w * 0.55);
  }, { width: 256, height: 256, roughness: 0.68, metalness: 0.0, transparent: true });

  mountSurfaceDecal('lantern_back_crest', lanternBody, matCrestBack, [L.decalW * 0.88, L.decalW * 0.88], {
    face: '-z',
    surfaceOffset: 0.0075 * S,
    conformToSurface: 'auto',
    parent: swayPivot
  });

  // 6. Bottom Brass Finial & Braided Silk Tassel
  makeStrutBetween(
    'tassel_cord_link',
    [0, L.tasselTopY + 0.010 * S, 0],
    [0, L.tasselTopY - 0.036 * S, 0],
    0.0055 * S,
    matCord,
    { embed: 0.010 * S, radialSeg: 8, parent: swayPivot }
  );

  const beadGeo = makeLatheProfile([
    [0, -0.018 * S], [0.012 * S, -0.014 * S], [0.018 * S, 0], [0.012 * S, 0.014 * S], [0, 0.018 * S]
  ], lodSeg(14, 10));
  const tasselBead = markNamedPart(makeMesh('tassel_brass_bead', beadGeo, matBrass));
  tasselBead.position.set(0, L.tasselTopY - 0.038 * S, 0);
  swayPivot.add(tasselBead);
  beadGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, -L.tasselLen],
    [0.028 * S, -L.tasselLen],
    [0.024 * S, -L.tasselLen * 0.55],
    [0.015 * S, -0.018 * S],
    [0.010 * S, 0],
    [0, 0]
  ], lodSeg(16, 10));
  const tasselSkirt = markNamedPart(makeMesh('lantern_silk_tassel', tasselGeo, matCord));
  tasselSkirt.position.set(0, L.tasselTopY - 0.044 * S, 0);
  swayPivot.add(tasselSkirt);
  tasselGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('wall_mount', animGroup, [0, L.armY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, L.lanternZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('lantern_vfx', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([wallPlate, bracketArm], {
    name: 'col_lantern_bracket',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([topCollar, lanternBody, botCollar], {
    name: 'col_lantern_body',
    type: 'capsule',
    parentNode: swayPivot,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}