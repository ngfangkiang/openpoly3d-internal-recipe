// Asset: arctic_campfire | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Arctic tundra campfire hearth with snow-capped basalt stone ring, interlocking logs,
// glowing ember bed, stylized flames, optional forged-iron tripod & stew kettle, and camp supplies.

export const meta = {
  id: 'arctic_campfire',
  name: 'Arctic Campfire',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'light_source', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['arctic', 'campfire', 'snow', 'camping', 'outdoor', 'hearth', 'survival', 'winter'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front hearth approach point for seated characters or camp gear',
    flame_core: 'Center of the firepit for dynamic fire, smoke, or ember VFX emitters',
    top_stack: 'Top of the hanging stew kettle lid or open hearth cooking zone',
    slot_1: 'Top surface of the side expedition tinder crate for mugs, lanterns, or tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'glacier_camp',
      options: ['glacier_camp', 'aurora_expedition', 'frostbite_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.82,
      step: 0.02
    },
    hasCookingTripod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    logCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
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
      label: 'Glacier Camp Hearth',
      values: {
        colorway: 'glacier_camp',
        accentColor: '',
        pitRadius: 0.62,
        hasCookingTripod: true,
        logCount: 5,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Scout Firepit',
      values: {
        colorway: 'frostbite_hearth',
        accentColor: '',
        pitRadius: 0.48,
        hasCookingTripod: false,
        logCount: 3,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Expedition Bonfire',
      values: {
        colorway: 'aurora_expedition',
        accentColor: '',
        pitRadius: 0.80,
        hasCookingTripod: true,
        logCount: 7,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Aurora Night Blaze',
      values: {
        colorway: 'aurora_expedition',
        accentColor: '#00E5FF',
        pitRadius: 0.66,
        hasCookingTripod: true,
        logCount: 6,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Open Tundra Fire Ring',
      values: {
        colorway: 'glacier_camp',
        accentColor: '#FF6B2B',
        pitRadius: 0.72,
        hasCookingTripod: false,
        logCount: 5,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'arctic_canvas_tent',
    'expedition_sled_crate',
    'brass_storm_lantern',
    'snowy_pine_log_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['glacier_camp', 'aurora_expedition', 'frostbite_hearth'], 'glacier_camp');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitRadius = clamp(options.pitRadius, 0.48, 0.82, 0.62);
  const hasCookingTripod = options.hasCookingTripod !== undefined ? Boolean(options.hasCookingTripod) : true;
  const logCount = clampInt(options.logCount, 3, 7, 5);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pitRadius, hasCookingTripod, logCount, nightMode, scale: scaleVal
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
    glacier_camp: {
      snow: '#EEF5FB',
      stone: '#64707E',
      ash: '#2C313A',
      bark: '#6E4726',
      woodCut: '#C99B6D',
      crate: '#8C5B34',
      leather: '#5A3A22',
      iron: '#363E48',
      brass: '#D4A24C',
      ice: '#9BE0FA',
      ember: '#FF5B1F',
      flame: '#FF9E2C',
      core: '#FFF0A8',
      mug: '#C93B4B'
    },
    aurora_expedition: {
      snow: '#E6F2FA',
      stone: '#526072',
      ash: '#252B36',
      bark: '#5E3F28',
      woodCut: '#BA9068',
      crate: '#3B6E5C',
      leather: '#4B3220',
      iron: '#2E3642',
      brass: '#D8B254',
      ice: '#82E8F5',
      ember: '#2AD8FF',
      flame: '#48E5C2',
      core: '#D6FFF8',
      mug: '#2F6FD6'
    },
    frostbite_hearth: {
      snow: '#F2F6FA',
      stone: '#737B87',
      ash: '#31343C',
      bark: '#5B4030',
      woodCut: '#B89578',
      crate: '#7A5438',
      leather: '#4E3524',
      iron: '#3D424A',
      brass: '#C99846',
      ice: '#B4E6FF',
      ember: '#FF4E1A',
      flame: '#FF8A24',
      core: '#FFE599',
      mug: '#3B8C5A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.glacier_camp;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rPit = pitRadius * S;
  const rOuter = rPit + 0.34 * S;
  const snowBaseH = 0.085 * S;
  const hearthY = 0.048 * S;
  const rStone = 0.125 * S;
  const stoneCount = Math.max(9, Math.min(14, Math.round(7 + pitRadius * 8.5)));
  const rLog = 0.056 * S;
  const logLen = rPit * 0.96;
  const rTripod = rPit + 0.16 * S;
  const tripodApexY = 1.24 * S + (pitRadius - 0.62) * 0.45 * S;
  const rKettle = 0.175 * S;
  const kettleH = 0.19 * S;
  const kettleBottomY = hearthY + 0.44 * S;
  const kettleLidTopY = kettleBottomY + kettleH + 0.055 * S;
  const crateW = 0.34 * S;
  const crateH = 0.24 * S;
  const crateD = 0.26 * S;
  const crateX = rOuter + 0.06 * S;
  const crateZ = 0.14 * S;
  const stackX = rOuter + 0.08 * S;
  const stackZ = -0.26 * S;
  const stumpX = -(rOuter + 0.02 * S);
  const stumpZ = 0.22 * S;
  const rStump = 0.145 * S;
  const stumpH = 0.22 * S;

  const L = strictLayout({
    S, rPit, rOuter, snowBaseH, hearthY, rStone, stoneCount,
    rLog, logLen, rTripod, tripodApexY,
    rKettle, kettleH, kettleBottomY, kettleLidTopY,
    crateW, crateH, crateD, crateX, crateZ,
    stackX, stackZ, stumpX, stumpZ, rStump, stumpH,
    hasCookingTripod, logCount
  });

  const matSnow = makeMat('mat_snow', 'primary_surface', {
    color: pal.snow, roughness: 0.88, metalness: 0.0, aoMode: 'cool'
  });
  const matStone = makeMat('mat_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matAsh = makeMat('mat_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.92, metalness: 0.0, microTexture: true, microKind: 'stone'
  });
  const matBark = makeMat('mat_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matWoodCut = makeMat('mat_wood_cut', 'wood_natural', {
    color: pal.woodCut, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matCrate = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.crate, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMug = makeMat('mat_enamel_mug', 'secondary_trim', {
    color: pal.mug, roughness: 0.32, metalness: 0.14, surfaceFinish: 'glossy'
  });
  const matIce = makeMat('mat_frost_ice', 'glass_clear', {
    color: pal.ice, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.78, depthWrite: false
  });
  const matEmber = makeMat('mat_fire_ember', 'emissive_core', {
    color: emberHex, roughness: 0.42, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_fire_flame', 'emissive_core', {
    color: flameHex, roughness: 0.24, metalness: 0.02,
    emissive: flameHex, emissiveIntensity: nightMode ? 2.05 : 0.75,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.75,
    nightEmissive: flameHex, nightEmissiveIntensity: 2.05,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_fire_core', 'emissive_core', {
    color: pal.core, roughness: 0.20, metalness: 0.0,
    emissive: pal.core, emissiveIntensity: nightMode ? 2.25 : 0.85,
    dayEmissive: pal.core, dayEmissiveIntensity: 0.85,
    nightEmissive: pal.core, nightEmissiveIntensity: 2.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.glacier_camp;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_snow) matByName.mat_snow.color.set(p.snow);
    if (matByName.mat_stone) matByName.mat_stone.color.set(p.stone);
    if (matByName.mat_ash) matByName.mat_ash.color.set(p.ash);
    if (matByName.mat_bark) matByName.mat_bark.color.set(p.bark);
    if (matByName.mat_wood_cut) matByName.mat_wood_cut.color.set(p.woodCut);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.crate);
    if (matByName.mat_leather) matByName.mat_leather.color.set(p.leather);
    if (matByName.mat_iron) matByName.mat_iron.color.set(p.iron);
    if (matByName.mat_brass) matByName.mat_brass.color.set(p.brass);
    if (matByName.mat_enamel_mug) matByName.mat_enamel_mug.color.set(p.mug);
    if (matByName.mat_frost_ice) matByName.mat_frost_ice.color.set(p.ice);
    if (matByName.mat_fire_ember) {
      matByName.mat_fire_ember.color.set(eHex);
      setDayEmissive(matByName.mat_fire_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_fire_ember, eHex, 1.75);
    }
    if (matByName.mat_fire_flame) {
      matByName.mat_fire_flame.color.set(fHex);
      setDayEmissive(matByName.mat_fire_flame, fHex, 0.75);
      setNightEmissive(matByName.mat_fire_flame, fHex, 2.05);
    }
    if (matByName.mat_fire_core) {
      matByName.mat_fire_core.color.set(p.core);
      setDayEmissive(matByName.mat_fire_core, p.core, 0.85);
      setNightEmissive(matByName.mat_fire_core, p.core, 2.25);
    }
  });

  // 1. Primary Base: Packed Snow Mound & Recessed Hearth Floor
  const hearthGroup = makeGroup('hearth_assembly');
  animGroup.add(hearthGroup);

  const snowBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rOuter * 0.96, 0],
    [L.rOuter * 1.02, L.snowBaseH * 0.42],
    [L.rOuter * 0.92, L.snowBaseH * 0.88],
    [L.rPit * 1.06, L.snowBaseH],
    [L.rPit * 0.92, L.hearthY],
    [0, L.hearthY]
  ], 24);
  const snowBase = markNamedPart(makeMesh('snow_mound_base', snowBaseGeo, matSnow));
  hearthGroup.add(snowBase);
  snowBaseGeo.dispose();

  const driftSpecs = [
    [-L.rOuter * 0.72, -L.rOuter * 0.58, 0.28 * S, 1.35, 0.42, 0.95, 0.4],
    [L.rOuter * 0.65, -L.rOuter * 0.68, 0.24 * S, 1.25, 0.38, 0.90, -0.5],
    [-L.rOuter * 0.82, L.rOuter * 0.36, 0.22 * S, 1.15, 0.36, 1.05, 0.9],
    [L.rOuter * 0.28, L.rOuter * 0.84, 0.20 * S, 1.40, 0.32, 0.82, 0.15]
  ];
  for (const [di, [dx, dz, dr, sx, sy, sz, rotY]] of driftSpecs.entries()) {
    const driftGeo = makeSmoothBlob(dr, {
      wSeg: 10, hSeg: 7, amp: 0.09, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + di * 5
    });
    const drift = makeMesh(`snow_drift_${di + 1}`, driftGeo, matSnow);
    drift.position.set(dx, dr * sy * 0.58, dz);
    drift.rotation.y = rotY;
    hearthGroup.add(drift);
    driftGeo.dispose();
  }

  const ashBedGeo = makeLatheProfile([
    [0, L.hearthY * 0.5],
    [L.rPit * 0.86, L.hearthY * 0.5],
    [L.rPit * 0.84, L.hearthY + 0.018 * S],
    [L.rPit * 0.46, L.hearthY + 0.048 * S],
    [0, L.hearthY + 0.062 * S]
  ], 18);
  const ashBed = markNamedPart(makeMesh('hearth_ash_bed', ashBedGeo, matAsh));
  hearthGroup.add(ashBed);
  ashBedGeo.dispose();

  // Glowing ember bed + faceted hot coals
  const emberMoundGeo = makeSmoothBlob(L.rPit * 0.36, {
    wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.4, scaleX: 1.08, scaleY: 0.30, scaleZ: 1.02, seed: 23
  });
  const emberMound = markNamedPart(makeMesh('hearth_ember_core', emberMoundGeo, matEmber, false));
  emberMound.position.set(0, L.hearthY + 0.052 * S, 0);
  hearthGroup.add(emberMound);
  emberMoundGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  for (let ci = 0; ci < 7; ci++) {
    const ang = (ci / 7) * Math.PI * 2 + 0.25;
    const rad = L.rPit * (0.14 + (ci % 3) * 0.09);
    const coal = makeMesh(`ember_coal_${ci + 1}`, coalGeo, ci % 2 === 0 ? matEmber : matAsh, ci % 2 !== 0);
    coal.position.set(Math.cos(ang) * rad, L.hearthY + 0.068 * S, Math.sin(ang) * rad);
    coal.rotation.set(0.4 * ci, 0.9 * ci, 0.3 * ci);
    coal.scale.set(1.15, 0.68, 0.92);
    hearthGroup.add(coal);
  }
  coalGeo.dispose();

  // 2. Secondary: Faceted Basalt Stone Ring + Snow Caps + Frost Ice Shards
  const stoneRingGroup = makeGroup('stone_ring_group');
  hearthGroup.add(stoneRingGroup);
  for (let si = 0; si < L.stoneCount; si++) {
    const theta = (si / L.stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
    const radJitter = L.rPit + (rand() - 0.5) * 0.032 * S;
    const sx = 1.08 + (rand() - 0.5) * 0.26;
    const sy = 0.72 + (rand() - 0.5) * 0.22;
    const sz = 0.92 + (rand() - 0.5) * 0.22;
    const stoneRaw = makeSmoothBlob(L.rStone, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 40 + si * 7
    });
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(stoneRaw));
    const stone = makeMesh(`ring_stone_${si + 1}`, stoneGeo, matStone);
    const px = Math.cos(theta) * radJitter;
    const pz = Math.sin(theta) * radJitter;
    const py = L.snowBaseH * 0.62 + L.rStone * sy * 0.54;
    stone.position.set(px, py, pz);
    stone.rotation.set((rand() - 0.5) * 0.14, -theta + Math.PI * 0.5, (rand() - 0.5) * 0.14);
    stoneRingGroup.add(stone);
    stoneGeo.dispose();

    if (si % 2 === 0) {
      const capGeo = makeSmoothBlob(L.rStone * 0.72, {
        wSeg: 8, hSeg: 5, amp: 0.08, freq: 2.2, scaleX: sx * 0.92, scaleY: 0.34, scaleZ: sz * 0.86, seed: 90 + si
      });
      const cap = makeMesh(`stone_snowcap_${si + 1}`, capGeo, matSnow);
      cap.position.set(px, py + L.rStone * sy * 0.74, pz);
      cap.rotation.y = -theta + Math.PI * 0.5;
      stoneRingGroup.add(cap);
      capGeo.dispose();
    }
  }

  // Windward crystalline frost shards on back-left stones
  const shardSpecs = [
    [-L.rPit * 0.86, L.snowBaseH + 0.12 * S, -L.rPit * 0.62, 0.048 * S, 0.15 * S, -0.22, 0.18],
    [-L.rPit * 0.76, L.snowBaseH + 0.09 * S, -L.rPit * 0.74, 0.036 * S, 0.11 * S, -0.35, -0.15],
    [L.rPit * 0.58, L.snowBaseH + 0.10 * S, -L.rPit * 0.82, 0.038 * S, 0.12 * S, 0.24, 0.28]
  ];
  for (const [fi, [fx, fy, fz, fr, fh, rx, rz]] of shardSpecs.entries()) {
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [fr, fh * 0.22],
      [fr * 0.78, fh * 0.72],
      [0, fh]
    ], 5)));
    const shard = makeMesh(`frost_shard_${fi + 1}`, shardGeo, matIce, false);
    shard.position.set(fx, fy, fz);
    shard.rotation.set(rx, fi * 1.1, rz);
    hearthGroup.add(shard);
    shardGeo.dispose();
  }

  // 3. Secondary: Interlocking Tepee Firewood Logs
  const logsGroup = makeGroup('campfire_logs_group');
  hearthGroup.add(logsGroup);
  for (let li = 0; li < L.logCount; li++) {
    const ang = (li / L.logCount) * Math.PI * 2 + 0.35;
    const outerR = L.rPit * 0.72;
    const innerR = 0.045 * S;
    const dirX = Math.cos(ang);
    const dirZ = Math.sin(ang);
    const p0 = [dirX * outerR, L.hearthY + L.rLog * 0.65, dirZ * outerR];
    const pMid = [
      dirX * outerR * 0.52 + (rand() - 0.5) * 0.025 * S,
      L.hearthY + 0.17 * S + (li % 2) * 0.024 * S,
      dirZ * outerR * 0.52 + (rand() - 0.5) * 0.025 * S
    ];
    const p1 = [
      dirX * innerR - dirZ * 0.03 * S,
      L.hearthY + 0.28 * S + (li % 3) * 0.022 * S,
      dirZ * innerR + dirX * 0.03 * S
    ];
    const logGeo = makeTaperedTube([p0, pMid, p1], [L.rLog, L.rLog * 0.88, L.rLog * 0.62], 8, 8, {
      capEnds: true
    });
    const logMesh = makeMesh(`fire_log_${li + 1}`, logGeo, matBark);
    logsGroup.add(logMesh);
    logGeo.dispose();

    // Pale cut-wood outer end cap
    const endCapGeo = new THREE.CylinderGeometry(L.rLog * 0.84, L.rLog * 0.84, 0.012 * S, 8);
    const endCap = makeMesh(`fire_log_cut_${li + 1}`, endCapGeo, matWoodCut);
    endCap.position.set(p0[0], p0[1], p0[2]);
    const dirVec = new THREE.Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
    endCap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirVec);
    logsGroup.add(endCap);
    endCapGeo.dispose();
  }

  // 4. Hero Focal Centerpiece: Multi-Layered Stylized Sculpted Flames
  const flameGroup = markNamedPart(makeGroup('stylized_flames_group'));
  hearthGroup.add(flameGroup);

  const flameSpecs = [
    { x: 0, z: 0, h: 0.42 * S, r: 0.115 * S, leanX: 0.03 * S, leanZ: -0.02 * S, mat: matFlame },
    { x: 0.08 * S, z: 0.06 * S, h: 0.30 * S, r: 0.078 * S, leanX: 0.05 * S, leanZ: 0.03 * S, mat: matFlame },
    { x: -0.09 * S, z: 0.04 * S, h: 0.28 * S, r: 0.074 * S, leanX: -0.04 * S, leanZ: 0.02 * S, mat: matFlame },
    { x: -0.02 * S, z: -0.08 * S, h: 0.32 * S, r: 0.080 * S, leanX: 0.02 * S, leanZ: -0.05 * S, mat: matFlame },
    { x: 0.02 * S, z: 0.02 * S, h: 0.24 * S, r: 0.064 * S, leanX: -0.01 * S, leanZ: 0.01 * S, mat: matFlameCore },
    { x: -0.04 * S, z: -0.02 * S, h: 0.19 * S, r: 0.052 * S, leanX: 0.02 * S, leanZ: -0.01 * S, mat: matFlameCore }
  ];
  for (const [fi, f] of flameSpecs.entries()) {
    const fPts = [
      [f.x, L.hearthY + 0.08 * S, f.z],
      [f.x + f.leanX * 0.45, L.hearthY + 0.08 * S + f.h * 0.42, f.z + f.leanZ * 0.45],
      [f.x - f.leanX * 0.25, L.hearthY + 0.08 * S + f.h * 0.78, f.z + f.leanZ * 0.85],
      [f.x + f.leanX * 0.65, L.hearthY + 0.08 * S + f.h, f.z - f.leanZ * 0.35]
    ];
    const fGeo = makeTaperedTube(fPts, [f.r * 0.72, f.r, f.r * 0.56, 0.006 * S], 10, 8, { capEnds: true });
    const fMesh = makeMesh(`flame_tongue_${fi + 1}`, fGeo, f.mat, false);
    flameGroup.add(fMesh);
    fGeo.dispose();
  }

  // 5. Optional Structure Knob: Forged Iron Cooking Tripod & Hanging Stew Kettle
  const tripodGroup = makeGroup('cooking_tripod_group');
  if (L.hasCookingTripod) {
    animGroup.add(tripodGroup);
    const apex = [0, L.tripodApexY, 0];
    const legAngles = [Math.PI * 0.5 - 2.094, Math.PI * 0.5 + 2.094, -Math.PI * 0.5];
    for (const [ti, ang] of legAngles.entries()) {
      const foot = [Math.cos(ang) * L.rTripod, 0.012 * S, Math.sin(ang) * L.rTripod];
      const leg = makeStrutBetween(`tripod_leg_${ti + 1}`, foot, apex, [0.024 * S, 0.018 * S], matIron, {
        embedA: 0.02 * S,
        embedB: 0.025 * S,
        radialSeg: 8,
        parent: tripodGroup
      });
      if (ti === 0) markNamedPart(leg);

      // Decorative brass foot ferrule near snow line
      const ferruleGeo = new THREE.CylinderGeometry(0.028 * S, 0.030 * S, 0.042 * S, 8);
      const ferrule = makeMesh(`tripod_ferrule_${ti + 1}`, ferruleGeo, matBrass);
      ferrule.position.set(foot[0] * 0.94, 0.085 * S, foot[2] * 0.94);
      tripodGroup.add(ferrule);
      ferruleGeo.dispose();
    }

    // Apex lashed collar + suspension ring
    const apexCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.035 * S],
      [0.048 * S, -0.032 * S],
      [0.056 * S, 0],
      [0.046 * S, 0.038 * S],
      [0, 0.042 * S]
    ], 12));
    const apexCollar = markNamedPart(makeMesh('tripod_apex_collar', apexCollarGeo, matBrass));
    apexCollar.position.set(0, L.tripodApexY, 0);
    tripodGroup.add(apexCollar);
    apexCollarGeo.dispose();

    // Suspension chain from apex to kettle bail
    const bailTopY = L.kettleBottomY + L.kettleH + 0.145 * S;
    const chainSpan = Math.max(0.08 * S, L.tripodApexY - 0.035 * S - bailTopY);
    const linkCount = Math.max(3, Math.round(chainSpan / (0.045 * S)));
    const linkGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 6, 10);
    for (let ci = 0; ci < linkCount; ci++) {
      const t = (ci + 0.5) / linkCount;
      const link = makeMesh(`tripod_chain_link_${ci + 1}`, linkGeo, matIron);
      link.position.set(0, L.tripodApexY - 0.035 * S - t * chainSpan, 0);
      link.rotation.y = (ci % 2) * (Math.PI * 0.5);
      tripodGroup.add(link);
    }
    linkGeo.dispose();

    // Cast-iron stew kettle body (watertight lathe)
    const kettleGeo = makeLatheProfile([
      [0, 0],
      [L.rKettle * 0.62, 0.008 * S],
      [L.rKettle * 0.96, L.kettleH * 0.34],
      [L.rKettle, L.kettleH * 0.62],
      [L.rKettle * 0.88, L.kettleH * 0.92],
      [L.rKettle * 0.95, L.kettleH],
      [0, L.kettleH]
    ], 18);
    const kettle = markNamedPart(makeMesh('cast_iron_kettle', kettleGeo, matIron));
    kettle.position.set(0, L.kettleBottomY, 0);
    tripodGroup.add(kettle);
    kettleGeo.dispose();

    // Domed lid + brass knob
    const lidGeo = makeLatheProfile([
      [0, 0],
      [L.rKettle * 0.90, 0],
      [L.rKettle * 0.86, 0.018 * S],
      [L.rKettle * 0.52, 0.042 * S],
      [0, 0.048 * S]
    ], 16);
    const kettleLid = makeMesh('kettle_lid', lidGeo, matIron);
    kettleLid.position.set(0, L.kettleBottomY + L.kettleH - 0.004 * S, 0);
    tripodGroup.add(kettleLid);
    lidGeo.dispose();

    const knobGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const knob = makeMesh('kettle_lid_knob', knobGeo, matBrass);
    knob.position.set(0, L.kettleBottomY + L.kettleH + 0.048 * S, 0);
    tripodGroup.add(knob);
    knobGeo.dispose();

    // Arched bail handle + side lugs
    const bailPts = [
      [-L.rKettle * 0.92, L.kettleBottomY + L.kettleH * 0.86, 0],
      [-L.rKettle * 0.78, L.kettleBottomY + L.kettleH + 0.095 * S, 0],
      [0, bailTopY, 0],
      [L.rKettle * 0.78, L.kettleBottomY + L.kettleH + 0.095 * S, 0],
      [L.rKettle * 0.92, L.kettleBottomY + L.kettleH * 0.86, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.009 * S, 12, 6, { capEnds: true });
    const bail = makeMesh('kettle_bail_handle', bailGeo, matIron);
    tripodGroup.add(bail);
    bailGeo.dispose();
  }

  // 6. Asymmetric Side Camp Supplies (Back/Side 3/4 Storytelling & Decal)
  const suppliesGroup = makeGroup('camp_supplies_group');
  animGroup.add(suppliesGroup);

  // Expedition tinder crate (+X, +Z flank) with corner iron brackets & front stencil decal
  const crateGeo = makeRoundedBox(L.crateW, L.crateH, L.crateD, 0.014 * S, 2, 2.5, 0.97);
  const crateMesh = markNamedPart(makeMesh('expedition_tinder_crate', crateGeo, matCrate));
  crateMesh.position.set(L.crateX, L.crateH * 0.5, L.crateZ);
  crateMesh.rotation.y = -0.32;
  suppliesGroup.add(crateMesh);
  crateGeo.dispose();

  const crateLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW + 0.018 * S, 0.032 * S, L.crateD + 0.018 * S, 0.008 * S, 1, 2.8));
  const crateLid = makeMesh('tinder_crate_lid', crateLidGeo, matCrate);
  crateLid.position.set(0, L.crateH * 0.5 + 0.010 * S, 0);
  crateMesh.add(crateLid);
  crateLidGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.crateH + 0.022 * S, L.crateD + 0.026 * S, 0.005 * S, 1, 3.0));
  for (const [si, sx] of [[-L.crateW * 0.34, 'l'], [L.crateW * 0.34, 'r']]) {
    const strap = makeMesh(`crate_iron_strap_${sx}`, strapGeo, matIron);
    strap.position.set(si, 0.004 * S, 0);
    crateMesh.add(strap);
  }
  strapGeo.dispose();

  const matCampDecal = makeCanvasDecal('mat_camp_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C478';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCTIC 07', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('tinder_crate_stencil', crateMesh, matCampDecal, [L.crateW * 0.56, L.crateH * 0.46], {
    face: '+z',
    offsetUV: [0, -0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: crateMesh
  });

  // Pyramid-stacked reserve firewood bundle (+X, -Z flank) with leather cinch strap
  const stackGroup = makeGroup('reserve_wood_stack');
  stackGroup.position.set(L.stackX, 0, L.stackZ);
  stackGroup.rotation.y = 0.42;
  suppliesGroup.add(stackGroup);

  const rSpare = 0.044 * S;
  const spareLen = 0.38 * S;
  const spareGeo = makeLatheProfile([
    [0, -spareLen * 0.5],
    [rSpare, -spareLen * 0.5],
    [rSpare * 1.04, 0],
    [rSpare * 0.96, spareLen * 0.5],
    [0, spareLen * 0.5]
  ], 9);
  const stackCoords = [
    [-rSpare * 1.05, rSpare],
    [rSpare * 1.05, rSpare],
    [0, rSpare + rSpare * Math.sqrt(3)]
  ];
  for (const [wi, [wx, wy]] of stackCoords.entries()) {
    const wLog = makeMesh(`reserve_log_${wi + 1}`, spareGeo, matBark);
    wLog.rotation.x = Math.PI * 0.5;
    wLog.position.set(wx, wy, 0);
    stackGroup.add(wLog);
  }
  spareGeo.dispose();

  const bundleLoopPts = [
    [-rSpare * 2.15, rSpare * 0.35, 0],
    [-rSpare * 1.85, rSpare * 1.95, 0],
    [0, rSpare * 3.85, 0],
    [rSpare * 1.85, rSpare * 1.95, 0],
    [rSpare * 2.15, rSpare * 0.35, 0],
    [0, rSpare * 0.12, 0]
  ];
  const bundleStrapGeo = makeTaperedTube(bundleLoopPts, 0.011 * S, 16, 6, { closed: true, profile: 'strap' });
  const bundleStrap = makeMesh('reserve_wood_strap', bundleStrapGeo, matLeather);
  stackGroup.add(bundleStrap);
  bundleStrapGeo.dispose();

  // Sitting birch stump + enamel expedition mug (-X, +Z flank)
  const stumpGeo = makeLatheProfile([
    [0, 0],
    [L.rStump * 1.12, 0],
    [L.rStump * 1.02, L.stumpH * 0.35],
    [L.rStump * 0.96, L.stumpH],
    [0, L.stumpH]
  ], 14);
  const stump = markNamedPart(makeMesh('camp_sitting_stump', stumpGeo, matBark));
  stump.position.set(L.stumpX, 0, L.stumpZ);
  suppliesGroup.add(stump);
  stumpGeo.dispose();

  const stumpTopGeo = new THREE.CylinderGeometry(L.rStump * 0.88, L.rStump * 0.88, 0.014 * S, 12);
  const stumpTop = makeMesh('camp_stump_top', stumpTopGeo, matWoodCut);
  stumpTop.position.set(L.stumpX, L.stumpH, L.stumpZ);
  suppliesGroup.add(stumpTop);
  stumpTopGeo.dispose();

  const rMug = 0.044 * S;
  const mugH = 0.092 * S;
  const mugGeo = makeLatheProfile([
    [0, 0],
    [rMug, 0],
    [rMug * 1.02, mugH * 0.88],
    [rMug * 1.08, mugH],
    [rMug * 0.88, mugH],
    [rMug * 0.86, mugH * 0.18],
    [0, mugH * 0.18]
  ], 14);
  const mug = makeMesh('expedition_enamel_mug', mugGeo, matMug);
  mug.position.set(L.stumpX + 0.02 * S, L.stumpH + 0.005 * S, L.stumpZ - 0.015 * S);
  mug.rotation.y = 0.65;
  suppliesGroup.add(mug);
  mugGeo.dispose();

  const mugHandleGeo = makeTaperedTube([
    [rMug * 0.94, mugH * 0.78, 0],
    [rMug * 1.56, mugH * 0.68, 0],
    [rMug * 1.54, mugH * 0.32, 0],
    [rMug * 0.94, mugH * 0.24, 0]
  ], 0.008 * S, 10, 6, { capEnds: true });
  const mugHandle = makeMesh('enamel_mug_handle', mugHandleGeo, matBrass);
  mug.add(mugHandle);
  mugHandleGeo.dispose();

  // Sockets (Standard SocketTag Enum)
  addSocket('front_entry', animGroup, [0, 0, L.rOuter + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('flame_core', animGroup, [0, L.hearthY + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket(
    'top_stack',
    animGroup,
    [0, L.hasCookingTripod ? L.kettleLidTopY : L.hearthY + 0.38 * S, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket('slot_1', crateMesh, [0, L.crateH * 0.5 + 0.026 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  // Analytical Colliders (1–6 total)
  addAutoCollider(hearthGroup, {
    name: 'col_campfire_hearth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasCookingTripod) {
    addAutoCollider(tripodGroup, {
      name: 'col_cooking_tripod',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  addAutoCollider(suppliesGroup, {
    name: 'col_camp_supplies',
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