// Asset: isometric_waypoint_shrine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Isometric diorama wayshrine prop with stepped stone plinth, flared roof canopy, flanking stone lanterns, and levitating spirit core.

export const meta = {
  id: 'isometric_waypoint_shrine',
  name: 'Isometric Waypoint Shrine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'waypoint_trigger',
    'blessing_altar',
    'emissive_night_glow',
    'customizable_colorway'
  ],
  sceneTags: ['isometric', 'shrine', 'prop', 'altar', 'waypoint', 'fantasy', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the front offering tray for relics, incense, or pickup offerings',
    top_stack: 'Apex of the shrine finial or stele for floating waypoint VFX signifiers',
    slot_1: 'Front step activation point for ground aura rings or interaction prompts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'moss_granite',
      options: ['moss_granite', 'vermilion_sanctum', 'obsidian_eclipse']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shrineHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.70,
      max: 2.65,
      step: 0.05
    },
    hasSideLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRoofCanopy: {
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
      label: 'Mossy Waypoint Shrine',
      values: {
        colorway: 'moss_granite',
        accentColor: '',
        shrineHeight: 2.15,
        hasSideLanterns: true,
        hasRoofCanopy: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Open Waystone',
      values: {
        colorway: 'moss_granite',
        accentColor: '',
        shrineHeight: 1.70,
        hasSideLanterns: false,
        hasRoofCanopy: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Vermilion Sanctum',
      values: {
        colorway: 'vermilion_sanctum',
        accentColor: '',
        shrineHeight: 2.65,
        hasSideLanterns: true,
        hasRoofCanopy: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Eclipse Night Shrine',
      values: {
        colorway: 'obsidian_eclipse',
        accentColor: '#00E5FF',
        shrineHeight: 2.25,
        hasSideLanterns: true,
        hasRoofCanopy: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Lantern-Flanked Spirit Altar',
      values: {
        colorway: 'vermilion_sanctum',
        accentColor: '#FF9E2C',
        shrineHeight: 2.00,
        hasSideLanterns: true,
        hasRoofCanopy: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'stone_pathway_lantern',
    'wooden_offering_box',
    'mossy_torii_arch',
    'spirit_blessing_orb'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFlaredRoof, evalFlaredRoofY,
    makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['moss_granite', 'vermilion_sanctum', 'obsidian_eclipse'], 'moss_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shrineHeight = clamp(options.shrineHeight, 1.70, 2.65, 2.15);
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const hasRoofCanopy = options.hasRoofCanopy !== undefined ? Boolean(options.hasRoofCanopy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    shrineHeight,
    hasSideLanterns,
    hasRoofCanopy,
    nightMode,
    scale: scaleVal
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
    moss_granite: {
      stone: '#7E8690',
      stoneDark: '#555D68',
      wood: '#8A5B36',
      roof: '#3F5C58',
      cloth: '#C93B4B',
      brass: '#D4A24C',
      iron: '#3A414A',
      moss: '#4E8B46',
      core: '#00E5FF',
      lantern: '#FF9E2C'
    },
    vermilion_sanctum: {
      stone: '#938C82',
      stoneDark: '#635E58',
      wood: '#B83A2D',
      roof: '#2D3742',
      cloth: '#F2E5C6',
      brass: '#E2B44B',
      iron: '#323842',
      moss: '#5C9148',
      core: '#FF9E2C',
      lantern: '#FFB84D'
    },
    obsidian_eclipse: {
      stone: '#484E5C',
      stoneDark: '#2E333E',
      wood: '#5A3E36',
      roof: '#252A36',
      cloth: '#7A2E5E',
      brass: '#C6994B',
      iron: '#262B34',
      moss: '#366858',
      core: '#FF3B6B',
      lantern: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.moss_granite;
  const coreHex = resolveHex(accentColor, pal.core);
  const lanternHex = resolveHex(accentColor, pal.lantern);

  const S = scaleVal;
  const totalH = shrineHeight * S;
  const plinthW1 = 1.38 * S;
  const plinthD1 = 1.24 * S;
  const plinthH1 = 0.14 * S;
  const plinthW2 = 1.12 * S;
  const plinthD2 = 1.00 * S;
  const plinthH2 = 0.12 * S;
  const plinthTopY = plinthH1 + plinthH2 - 0.012 * S;

  const altarW = 0.68 * S;
  const altarD = 0.56 * S;
  const altarH = 0.50 * S;
  const altarCapH = 0.068 * S;
  const altarTopY = plinthTopY + altarH + altarCapH - 0.016 * S;

  const trayW = altarW * 0.72;
  const trayH = 0.065 * S;
  const trayD = 0.24 * S;
  const trayY = plinthTopY + altarH * 0.44;
  const trayZ = altarD * 0.5 + trayD * 0.42;
  const trayTopY = trayY + trayH * 0.5;

  const steleW = 0.54 * S;
  const steleH = 0.62 * S;
  const steleD = 0.11 * S;
  const steleZ = -0.14 * S;
  const coreY = altarTopY + 0.27 * S;

  const pillarX = plinthW2 * 0.41;
  const pillarZ = plinthD2 * 0.39;
  const roofPitchH = 0.38 * S;
  const eaveY = Math.max(altarTopY + steleH + 0.14 * S, totalH - roofPitchH - 0.20 * S);
  const roofW = 1.56 * S;
  const roofD = 1.42 * S;
  const roofSag = 0.16;

  const lanternX = plinthW1 * 0.5 + 0.23 * S;
  const lanternZ = 0.22 * S;
  const apexY = hasRoofCanopy
    ? eaveY + evalFlaredRoofY(0, 0, roofW, roofPitchH, roofD, roofSag, 'x') + 0.24 * S
    : altarTopY + steleH + 0.08 * S;

  const L = strictLayout({
    S,
    totalH,
    plinthW1,
    plinthD1,
    plinthH1,
    plinthW2,
    plinthD2,
    plinthH2,
    plinthTopY,
    altarW,
    altarD,
    altarH,
    altarCapH,
    altarTopY,
    trayW,
    trayH,
    trayD,
    trayY,
    trayZ,
    trayTopY,
    steleW,
    steleH,
    steleD,
    steleZ,
    coreY,
    pillarX,
    pillarZ,
    roofPitchH,
    eaveY,
    roofW,
    roofD,
    roofSag,
    lanternX,
    lanternZ,
    apexY,
    hasSideLanterns,
    hasRoofCanopy
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: weatherMode
  });
  const matStoneDark = makeMat('mat_shrine_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: weatherMode
  });
  const matWood = makeMat('mat_shrine_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: weatherMode
  });
  const matRoof = makeMat('mat_shrine_roof', 'primary_surface', {
    color: pal.roof,
    roughness: 0.64,
    metalness: 0.06,
    microTexture: true,
    microKind: 'roof_tiles',
    weathering: weatherMode
  });
  const matCloth = makeMat('mat_shrine_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.82,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matMoss = makeMat('mat_shrine_moss', 'secondary_trim', {
    color: pal.moss,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matCore = makeMat('mat_shrine_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLanternGlow = makeMat('mat_shrine_lantern_glow', 'emissive_core', {
    color: lanternHex,
    roughness: 0.16,
    metalness: 0.06,
    emissive: lanternHex,
    emissiveIntensity: nightMode ? 1.32 : 0.16,
    dayEmissive: lanternHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: lanternHex,
    nightEmissiveIntensity: 1.32,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.moss_granite;
    const cHex = rHex(applied.accentColor, p.core);
    const lHex = rHex(applied.accentColor, p.lantern);
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_shrine_wood) matByName.mat_shrine_wood.color.set(p.wood);
    if (matByName.mat_shrine_roof) matByName.mat_shrine_roof.color.set(p.roof);
    if (matByName.mat_shrine_cloth) matByName.mat_shrine_cloth.color.set(p.cloth);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shrine_iron) matByName.mat_shrine_iron.color.set(p.iron);
    if (matByName.mat_shrine_moss) matByName.mat_shrine_moss.color.set(p.moss);
    if (matByName.mat_shrine_core) {
      matByName.mat_shrine_core.color.set(cHex);
      setDayEmissive(matByName.mat_shrine_core, cHex, 0.24);
      setNightEmissive(matByName.mat_shrine_core, cHex, 1.45);
    }
    if (matByName.mat_shrine_lantern_glow) {
      matByName.mat_shrine_lantern_glow.color.set(lHex);
      setDayEmissive(matByName.mat_shrine_lantern_glow, lHex, 0.16);
      setNightEmissive(matByName.mat_shrine_lantern_glow, lHex, 1.32);
    }
  });

  // 1. Stepped Stone Plinth & Approach Stairs
  const plinth1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW1, L.plinthH1, L.plinthD1, 0.022 * S, 2, smoothVal, 0.96));
  const plinth1Mesh = markNamedPart(makeMesh('shrine_plinth_lower', plinth1Geo, matStoneDark));
  plinth1Mesh.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinth1Mesh);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW2, L.plinthH2, L.plinthD2, 0.020 * S, 2, smoothVal, 0.97));
  const plinth2Mesh = markNamedPart(makeMesh('shrine_plinth_upper', plinth2Geo, matStone));
  plinth2Mesh.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.012 * S, 0);
  animGroup.add(plinth2Mesh);
  plinth2Geo.dispose();

  const step1Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, L.plinthH1 * 0.62, 0.22 * S, 0.016 * S, 2, smoothVal));
  const step1Mesh = makeMesh('shrine_step_lower', step1Geo, matStone);
  step1Mesh.position.set(0, L.plinthH1 * 0.31, L.plinthD1 * 0.5 + 0.08 * S);
  animGroup.add(step1Mesh);
  step1Geo.dispose();

  const step2Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, L.plinthH2 * 0.92, 0.18 * S, 0.014 * S, 2, smoothVal));
  const step2Mesh = makeMesh('shrine_step_upper', step2Geo, matStoneDark);
  step2Mesh.position.set(0, L.plinthH1 + L.plinthH2 * 0.42 - 0.012 * S, L.plinthD2 * 0.5 + 0.06 * S);
  animGroup.add(step2Mesh);
  step2Geo.dispose();

  const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.11 * S, 0.018 * S, 2, smoothVal, 0.88));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bollard = makeMesh(`shrine_curb_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matStone);
      bollard.position.set(
        sx * (L.plinthW1 * 0.5 - 0.075 * S),
        L.plinthH1 + 0.06 * S,
        sz * (L.plinthD1 * 0.5 - 0.075 * S)
      );
      bollard.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.05);
      animGroup.add(bollard);
    }
  }
  bollardGeo.dispose();

  // Asymmetric Moss Clusters on Plinth Seams
  const mossGeoA = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.35, scaleY: 0.45, scaleZ: 0.95, seed: 11 });
  const mossA = makeMesh('shrine_moss_cluster_fl', mossGeoA, matMoss);
  mossA.position.set(L.plinthW2 * 0.46, L.plinthH1 + 0.015 * S, L.plinthD2 * 0.42);
  mossA.rotation.y = 0.45;
  animGroup.add(mossA);
  mossGeoA.dispose();

  const mossGeoB = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 7, amp: 0.15, freq: 3.8, scaleX: 1.20, scaleY: 0.42, scaleZ: 1.10, seed: 29 });
  const mossB = makeMesh('shrine_moss_cluster_rb', mossGeoB, matMoss);
  mossB.position.set(-L.plinthW2 * 0.44, L.plinthH1 + 0.012 * S, -L.plinthD2 * 0.44);
  mossB.rotation.y = -0.7;
  animGroup.add(mossB);
  mossGeoB.dispose();

  // 2. Central Altar Body, Rear Relief & Offering Tray
  const altarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.altarW, L.altarH, L.altarD, 0.024 * S, 2, smoothVal, 0.92));
  const altarMesh = markNamedPart(makeMesh('shrine_altar_body', altarGeo, matStone));
  altarMesh.position.set(0, L.plinthTopY + L.altarH * 0.5 - 0.012 * S, 0);
  animGroup.add(altarMesh);
  altarGeo.dispose();

  const altarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.altarW + 0.09 * S, L.altarCapH, L.altarD + 0.09 * S, 0.018 * S, 2, smoothVal, 1.04));
  const altarCapMesh = markNamedPart(makeMesh('shrine_altar_cap', altarCapGeo, matStoneDark));
  altarCapMesh.position.set(0, L.altarTopY - L.altarCapH * 0.5, 0);
  animGroup.add(altarCapMesh);
  altarCapGeo.dispose();

  // Back-3/4 sculpted relief panel & spirit grate
  const rearReliefGeo = makeRecessedPanel(L.altarW * 0.66, L.altarH * 0.64, 0.055 * S, 0.045 * S, 0.028 * S, 0.010 * S, { upAxis: '-z' });
  const rearRelief = makeMesh('shrine_rear_relief', rearReliefGeo, matStoneDark);
  rearRelief.position.set(0, L.plinthTopY + L.altarH * 0.50, -L.altarD * 0.5 - 0.016 * S);
  animGroup.add(rearRelief);
  rearReliefGeo.dispose();

  for (const bx of [-0.10 * S, 0, 0.10 * S]) {
    const bar = makeStrutBetween(
      `shrine_rear_grate_${bx === 0 ? 'c' : (bx > 0 ? 'l' : 'r')}`,
      [bx, L.plinthTopY + L.altarH * 0.25, -L.altarD * 0.5 - 0.022 * S],
      [bx, L.plinthTopY + L.altarH * 0.75, -L.altarD * 0.5 - 0.022 * S],
      0.010 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    bar.castShadow = true;
  }

  // Front offering tray + corbels + incense bowl
  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.014 * S, 2, smoothVal));
  const trayMesh = markNamedPart(makeMesh('shrine_offering_tray', trayGeo, matWood));
  trayMesh.position.set(0, L.trayY, L.trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `shrine_tray_corbel_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.trayW * 0.34), L.plinthTopY + 0.06 * S, L.altarD * 0.46],
      [sx * (L.trayW * 0.34), L.trayY - L.trayH * 0.35, L.trayZ + L.trayD * 0.24],
      [0.026 * S, 0.020 * S],
      matStoneDark,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const bowlGeo = makeLatheProfile([
    [0, 0],
    [0.055 * S, 0],
    [0.088 * S, 0.028 * S],
    [0.095 * S, 0.062 * S],
    [0.078 * S, 0.066 * S],
    [0.062 * S, 0.024 * S],
    [0, 0.022 * S]
  ], 16, null, 28);
  const bowlMesh = markNamedPart(makeMesh('shrine_incense_bowl', bowlGeo, matBrass));
  bowlMesh.position.set(0, L.trayTopY - 0.008 * S, L.trayZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  for (const [idx, ox, oz, tiltX, tiltZ] of [
    [1, -0.022 * S, 0.010 * S, 0.14, 0.18],
    [2, 0.004 * S, -0.012 * S, -0.10, -0.06],
    [3, 0.024 * S, 0.008 * S, 0.12, -0.20]
  ]) {
    makeStrutBetween(
      `shrine_incense_stick_${idx}`,
      [ox, L.trayTopY + 0.012 * S, L.trayZ + oz],
      [ox + tiltZ * 0.11 * S, L.trayTopY + 0.13 * S, L.trayZ + oz + tiltX * 0.11 * S],
      0.005 * S,
      matWood,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Front Plaque Decal
  const matPlaqueDecal = makeCanvasDecal('mat_shrine_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B342D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SANCTUM', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.22 });
  mountSurfaceDecal('shrine_front_plaque', altarMesh, matPlaqueDecal, [0.30 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, -0.14 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Carved Stone Stele, Rune Medallion & Levitating Core Pivot
  const stelePts = [
    [-L.steleW * 0.5, 0],
    [L.steleW * 0.5, 0],
    [L.steleW * 0.45, L.steleH * 0.72],
    [L.steleW * 0.24, L.steleH * 0.94],
    [0, L.steleH],
    [-L.steleW * 0.24, L.steleH * 0.94],
    [-L.steleW * 0.45, L.steleH * 0.72]
  ];
  const steleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stelePts, L.steleD, 0.016 * S, {
    axis: 'z',
    cornerRadius: 0.022 * S,
    bevelSegments: 2
  }));
  const steleMesh = markNamedPart(makeMesh('shrine_relic_stele', steleGeo, matStone));
  steleMesh.position.set(0, L.altarTopY - 0.018 * S, L.steleZ);
  animGroup.add(steleMesh);
  steleGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_shrine_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.64, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.22, cy + Math.sin(a) * rOuter * 0.22);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.82, cy + Math.sin(a) * rOuter * 0.82);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('shrine_stele_rune', steleMesh, matRuneDecal, [0.30 * S, 0.30 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Brass Lotus Cradle under the floating core
  const cradleGeo = makeLatheProfile([
    [0, 0],
    [0.12 * S, 0],
    [0.14 * S, 0.024 * S],
    [0.16 * S, 0.056 * S],
    [0.11 * S, 0.062 * S],
    [0.07 * S, 0.032 * S],
    [0, 0.028 * S]
  ], 16, null, 26);
  const cradleMesh = markNamedPart(makeMesh('shrine_core_cradle', cradleGeo, matBrass));
  cradleMesh.position.set(0, L.altarTopY - 0.010 * S, 0.04 * S);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  // Levitating Energy Core Pivot (Hardware Contract: core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0.04 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.65 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.105 * S, 0)));
  crystalGeo.scale(0.76, 1.38, 0.76);
  const crystalMesh = markNamedPart(makeMesh('shrine_spirit_crystal', crystalGeo, matCore, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const haloRingGeo = new THREE.TorusGeometry(0.155 * S, 0.011 * S, 8, 22);
  const haloRing1 = makeMesh('shrine_core_halo_1', haloRingGeo, matBrass, false);
  haloRing1.rotation.set(0.42, 0.25, 0.30);
  haloRing1.userData.allowFloat = true;
  corePivot.add(haloRing1);

  const haloRing2 = makeMesh('shrine_core_halo_2', haloRingGeo, matBrass, false);
  haloRing2.rotation.set(-0.55, 0.90, -0.35);
  haloRing2.userData.allowFloat = true;
  corePivot.add(haloRing2);
  haloRingGeo.dispose();

  // 4. Conditional Roof Canopy & Hanging Shrine Bell
  let roofMesh = null;
  if (L.hasRoofCanopy) {
    const pillarH = L.eaveY - L.plinthTopY + 0.06 * S;
    const pillarGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.068 * S, 0.06 * S],
      [0.056 * S, 0.09 * S],
      [0.050 * S, pillarH - 0.07 * S],
      [0.062 * S, pillarH - 0.04 * S],
      [0.062 * S, pillarH],
      [0, pillarH]
    ], 14, null, 30);
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.08 * S, 0.15 * S, 0.014 * S, 2, smoothVal, 0.90));

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const shoe = makeMesh(`shrine_pillar_shoe_${tag}`, shoeGeo, matStoneDark);
        shoe.position.set(sx * L.pillarX, L.plinthTopY + 0.028 * S, sz * L.pillarZ);
        animGroup.add(shoe);

        const pillar = makeMesh(`shrine_pillar_${tag}`, pillarGeo, matWood);
        pillar.position.set(sx * L.pillarX, L.plinthTopY - 0.010 * S, sz * L.pillarZ);
        animGroup.add(pillar);
      }
    }
    pillarGeo.dispose();
    shoeGeo.dispose();

    const beamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarX * 2 + 0.18 * S, 0.095 * S, 0.095 * S, 0.012 * S, 2, smoothVal));
    for (const sz of [-1, 1]) {
      const bx = makeMesh(`shrine_tie_beam_${sz > 0 ? 'f' : 'b'}`, beamXGeo, matWood);
      bx.position.set(0, L.eaveY - 0.045 * S, sz * L.pillarZ);
      animGroup.add(bx);
    }
    beamXGeo.dispose();

    const beamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.082 * S, L.pillarZ * 2 + 0.16 * S, 0.010 * S, 2, smoothVal));
    for (const sx of [-1, 1]) {
      const bz = makeMesh(`shrine_tie_beam_${sx > 0 ? 'l' : 'r'}`, beamZGeo, matWood);
      bz.position.set(sx * L.pillarX, L.eaveY - 0.056 * S, 0);
      animGroup.add(bz);
    }
    beamZGeo.dispose();

    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.058 * S, L.roofSag, { ridgeAxis: 'x' });
    roofMesh = markNamedPart(makeMesh('shrine_flared_roof', roofGeo, matRoof));
    roofMesh.position.set(0, L.eaveY, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeTopY = L.eaveY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x');
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW * 0.96, 0.085 * S, 0.105 * S, 0.016 * S, 2, smoothVal));
    const ridgeMesh = markNamedPart(makeMesh('shrine_roof_ridge', ridgeGeo, matStoneDark));
    ridgeMesh.position.set(0, ridgeTopY + 0.025 * S, 0);
    animGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const capEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.13 * S, 0.125 * S, 0.016 * S, 2, smoothVal, 1.12));
    for (const sx of [-1, 1]) {
      const endCap = makeMesh(`shrine_ridge_ornament_${sx > 0 ? 'l' : 'r'}`, capEndGeo, matBrass);
      endCap.position.set(sx * (L.roofW * 0.46), ridgeTopY + 0.055 * S, 0);
      animGroup.add(endCap);
    }
    capEndGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.082 * S, 0],
      [0.095 * S, 0.035 * S],
      [0.048 * S, 0.075 * S],
      [0.068 * S, 0.135 * S],
      [0.028 * S, 0.195 * S],
      [0, 0.245 * S]
    ], 16, null, 28);
    const finialMesh = markNamedPart(makeMesh('shrine_roof_finial', finialGeo, matBrass));
    finialMesh.position.set(0, ridgeTopY + 0.055 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    // Hanging Brass Bell & Braided Cloth Rope on Front Beam
    makeStrutBetween(
      'shrine_bell_chain',
      [0, L.eaveY - 0.06 * S, L.pillarZ],
      [0, L.eaveY - 0.20 * S, L.pillarZ],
      0.011 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    const bellGeo = makeLatheProfile([
      [0, 0],
      [0.058 * S, 0.008 * S],
      [0.072 * S, 0.045 * S],
      [0.062 * S, 0.095 * S],
      [0.032 * S, 0.118 * S],
      [0, 0.124 * S]
    ], 14, null, 28);
    const bellMesh = markNamedPart(makeMesh('shrine_hanging_bell', bellGeo, matBrass));
    bellMesh.position.set(0, L.eaveY - 0.30 * S, L.pillarZ);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const ropePts = [
      [-L.pillarX * 0.86, L.eaveY - 0.09 * S, L.pillarZ + 0.042 * S],
      [-L.pillarX * 0.42, L.eaveY - 0.16 * S, L.pillarZ + 0.052 * S],
      [0, L.eaveY - 0.19 * S, L.pillarZ + 0.055 * S],
      [L.pillarX * 0.42, L.eaveY - 0.16 * S, L.pillarZ + 0.052 * S],
      [L.pillarX * 0.86, L.eaveY - 0.09 * S, L.pillarZ + 0.042 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, [0.016 * S, 0.026 * S, 0.034 * S, 0.026 * S, 0.016 * S], 18, 8, {
      capEnds: true
    });
    const ropeMesh = makeMesh('shrine_sacred_rope', ropeGeo, matCloth);
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  // 5. Conditional Flanking Stone Lanterns (Sum-of-Radii Spaced Outside Plinth)
  const lanternGroups = [];
  if (L.hasSideLanterns) {
    const lBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.10 * S, 0.30 * S, 0.016 * S, 2, smoothVal, 0.90));
    const lShaftGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.072 * S, 0.06 * S],
      [0.064 * S, 0.38 * S],
      [0.098 * S, 0.44 * S],
      [0, 0.44 * S]
    ], 12, null, 28);
    const lDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.06 * S, 0.28 * S, 0.014 * S, 2, smoothVal, 1.06));
    const lCoreGeo = makeRoundedBox(0.145 * S, 0.18 * S, 0.145 * S, 0.018 * S, 2, 2.2);
    const lCapGeo = makeFlaredRoof(0.36 * S, 0.13 * S, 0.36 * S, 0.032 * S, 0.18, { ridgeAxis: 'x' });
    const lOrbGeo = makeLatheProfile([
      [0, 0],
      [0.038 * S, 0],
      [0.044 * S, 0.032 * S],
      [0.022 * S, 0.064 * S],
      [0, 0.084 * S]
    ], 10, null, 26);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const lGroup = markNamedPart(makeGroup(`shrine_lantern_${sideTag}`));
      lGroup.position.set(sx * L.lanternX, 0, L.lanternZ);
      animGroup.add(lGroup);
      lanternGroups.push({ tag: sideTag, group: lGroup });

      const lb = makeMesh(`shrine_lantern_base_${sideTag}`, lBaseGeo, matStoneDark);
      lb.position.set(0, 0.05 * S, 0);
      lGroup.add(lb);

      const ls = makeMesh(`shrine_lantern_shaft_${sideTag}`, lShaftGeo, matStone);
      ls.position.set(0, 0.088 * S, 0);
      lGroup.add(ls);

      const ld = makeMesh(`shrine_lantern_deck_${sideTag}`, lDeckGeo, matStoneDark);
      ld.position.set(0, 0.545 * S, 0);
      lGroup.add(ld);

      const lc = makeMesh(`shrine_lantern_glow_${sideTag}`, lCoreGeo, matLanternGlow, false);
      lc.position.set(0, 0.665 * S, 0);
      lGroup.add(lc);

      for (const mx of [-1, 1]) {
        for (const mz of [-1, 1]) {
          makeStrutBetween(
            `shrine_lantern_mullion_${sideTag}_${mx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`,
            [mx * 0.095 * S, 0.56 * S, mz * 0.095 * S],
            [mx * 0.095 * S, 0.77 * S, mz * 0.095 * S],
            0.015 * S,
            matStone,
            { embed: 0.014 * S, radialSeg: 6, parent: lGroup }
          );
        }
      }

      const lcap = makeMesh(`shrine_lantern_cap_${sideTag}`, lCapGeo, matRoof);
      lcap.position.set(0, 0.76 * S, 0);
      lGroup.add(lcap);

      const lorb = makeMesh(`shrine_lantern_finial_${sideTag}`, lOrbGeo, matBrass);
      lorb.position.set(0, 0.76 * S + evalFlaredRoofY(0, 0, 0.36 * S, 0.13 * S, 0.36 * S, 0.18, 'x') - 0.006 * S, 0);
      lGroup.add(lorb);

      // Asymmetric hanging cloth charm on left lantern only
      if (sx > 0) {
        const charmGeo = makeRoundedBox(0.055 * S, 0.16 * S, 0.012 * S, 0.005 * S, 1, 2.2);
        const charm = makeMesh('shrine_lantern_talisman_l', charmGeo, matCloth);
        charm.position.set(0.11 * S, 0.45 * S, 0.08 * S);
        charm.rotation.set(0.08, 0.25, -0.06);
        lGroup.add(charm);
        charmGeo.dispose();
      }
    }

    lBaseGeo.dispose();
    lShaftGeo.dispose();
    lDeckGeo.dispose();
    lCoreGeo.dispose();
    lCapGeo.dispose();
    lOrbGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.trayTopY + 0.006 * S, L.trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.apexY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, 0, L.plinthD1 * 0.5 + 0.34 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(plinth1Mesh, {
    name: 'col_shrine_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([altarMesh, steleMesh], {
    name: 'col_shrine_altar',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (roofMesh) {
    addAutoCollider(roofMesh, {
      name: 'col_shrine_roof',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
    });
  }
  for (const item of lanternGroups) {
    addAutoCollider(item.group, {
      name: `col_shrine_lantern_${item.tag}`,
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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