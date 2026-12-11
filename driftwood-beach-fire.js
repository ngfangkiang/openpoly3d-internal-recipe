// Asset: driftwood_beach_fire | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (crafting_outdoor_station) | Rig: static_diorama | Vinyl Chibi Coastal Hearth

export const meta = {
  id: 'driftwood_beach_fire',
  name: 'Driftwood Beach Fire',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.96,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'light_source',
    'cooking_station',
    'warming_hearth',
    'customizable_colorway'
  ],
  sceneTags: ['beach', 'campfire', 'driftwood', 'bonfire', 'camping', 'coastal', 'firepit', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    fire_center: 'Center of the ember bed for custom flame, spark, or smoke VFX',
    cook_mount: 'Over-fire tripod hook mount for kettles, pots, or roasting skewers',
    seating_front: 'Front driftwood resting spot for small camp props or mugs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunbleached_driftwood',
      options: ['sunbleached_driftwood', 'sunset_ember', 'moonlit_cove']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.46,
      max: 0.74,
      step: 0.04
    },
    hasCookingTripod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeachProps: {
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
      label: 'Sunset Beach Bonfire',
      values: {
        colorway: 'sunbleached_driftwood',
        accentColor: '',
        pitRadius: 0.58,
        hasCookingTripod: true,
        hasBeachProps: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Fire Ring',
      values: {
        colorway: 'sunbleached_driftwood',
        accentColor: '',
        pitRadius: 0.46,
        hasCookingTripod: false,
        hasBeachProps: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Luau Hearth',
      values: {
        colorway: 'sunset_ember',
        accentColor: '',
        pitRadius: 0.74,
        hasCookingTripod: true,
        hasBeachProps: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Moonlit Cove Fire',
      values: {
        colorway: 'moonlit_cove',
        accentColor: '#FF9E2C',
        pitRadius: 0.62,
        hasCookingTripod: true,
        hasBeachProps: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Driftwood Teepee',
      values: {
        colorway: 'sunset_ember',
        accentColor: '#FF5A2C',
        pitRadius: 0.66,
        hasCookingTripod: false,
        hasBeachProps: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'coastal_driftwood_bench',
    'brass_beach_lantern',
    'woven_picnic_cooler',
    'seashell_wind_chime'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['sunbleached_driftwood', 'sunset_ember', 'moonlit_cove'],
    'sunbleached_driftwood'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitRadius = clamp(options.pitRadius, 0.46, 0.74, 0.58);
  const hasCookingTripod = options.hasCookingTripod !== undefined ? Boolean(options.hasCookingTripod) : true;
  const hasBeachProps = options.hasBeachProps !== undefined ? Boolean(options.hasBeachProps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    pitRadius,
    hasCookingTripod,
    hasBeachProps,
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
    sunbleached_driftwood: {
      sand: '#E2C285',
      stone: '#7E8690',
      wood: '#B09A80',
      char: '#3E332C',
      rope: '#C9AA7A',
      iron: '#3A414A',
      brass: '#D4A24C',
      shell: '#F2B59B',
      ember: '#FF6B24',
      flame: '#FFAE34'
    },
    sunset_ember: {
      sand: '#DCB076',
      stone: '#786D68',
      wood: '#9C734B',
      char: '#382B24',
      rope: '#C49A64',
      iron: '#373C44',
      brass: '#DFAA4E',
      shell: '#F59B82',
      ember: '#FF541F',
      flame: '#FF9E2C'
    },
    moonlit_cove: {
      sand: '#C6B99B',
      stone: '#667180',
      wood: '#8D877E',
      char: '#2D2A2E',
      rope: '#B49E7C',
      iron: '#323A46',
      brass: '#CCA052',
      shell: '#E8B8B0',
      ember: '#FF7B29',
      flame: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunbleached_driftwood;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rPit = pitRadius * S;
  const rSand = rPit + 0.34 * S;
  const sandRimH = 0.085 * S;
  const ashY = 0.045 * S;
  const rStoneRing = rPit * 0.92;
  const rStoneBase = 0.095 * S;
  const tripodRadius = rPit + 0.14 * S;
  const tripodApexY = 1.24 * S;
  const kettleHangY = 0.62 * S;
  const rKettle = 0.165 * S;
  const benchDist = rPit + 0.32 * S;
  const rLantern = 0.082 * S;

  const L = strictLayout({
    S,
    rPit,
    rSand,
    sandRimH,
    ashY,
    rStoneRing,
    rStoneBase,
    tripodRadius,
    tripodApexY,
    kettleHangY,
    rKettle,
    benchDist,
    rLantern,
    hasCookingTripod,
    hasBeachProps
  });

  const matSand = makeMat('mat_sand_mound', 'stone_mineral', {
    color: pal.sand,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone',
    aoMode: 'warm'
  });
  const matStone = makeMat('mat_beach_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWood = makeMat('mat_driftwood_main', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark',
    weathering: 'subtle'
  });
  const matChar = makeMat('mat_driftwood_char', 'wood_natural', {
    color: pal.char,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matRope = makeMat('mat_rope_twine', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.82,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_cast_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matShell = makeMat('mat_shell_coral', 'organic_skin', {
    color: pal.shell,
    roughness: 0.44,
    metalness: 0.04
  });
  const matMarshmallow = makeMat('mat_marshmallow', 'organic_skin', {
    color: '#FFF6E5',
    roughness: 0.46,
    metalness: 0.0
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex,
    roughness: 0.32,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.60 : 0.42,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_flame_outer', 'emissive_core', {
    color: flameHex,
    roughness: 0.22,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.48 : 0.52,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.52,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.48,
    nightUseAccent: true
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunbleached_driftwood;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_sand_mound) matByName.mat_sand_mound.color.set(p.sand);
    if (matByName.mat_beach_stone) matByName.mat_beach_stone.color.set(p.stone);
    if (matByName.mat_driftwood_main) matByName.mat_driftwood_main.color.set(p.wood);
    if (matByName.mat_driftwood_char) matByName.mat_driftwood_char.color.set(p.char);
    if (matByName.mat_rope_twine) matByName.mat_rope_twine.color.set(p.rope);
    if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.iron);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_shell_coral) matByName.mat_shell_coral.color.set(p.shell);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.42);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.60);
    }
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_flame_outer, fHex, 0.52);
      setNightEmissive(matByName.mat_flame_outer, fHex, 1.48);
    }
  });

  // 1. Primary Base: Sculpted Sand Mound & Recessed Ash Bed
  const sandProfile = [
    [0, 0],
    [L.rSand, 0],
    [L.rSand * 0.96, 0.022 * S],
    [L.rSand * 0.80, L.sandRimH * 0.68],
    [L.rPit * 0.96, L.sandRimH],
    [L.rPit * 0.72, L.sandRimH * 0.82],
    [L.rPit * 0.48, L.ashY * 0.78],
    [0, L.ashY * 0.72]
  ];
  const sandGeo = makeLatheProfile(sandProfile, lodSeg(24, 14), [1.04, 1.0, 0.96], 35);
  const sandMesh = markNamedPart(makeMesh('sand_mound_base', sandGeo, matSand));
  animGroup.add(sandMesh);
  sandGeo.dispose();

  const ashGeo = makeSmoothBlob(L.rPit * 0.56, {
    wSeg: lodSeg(14, 10),
    hSeg: lodSeg(8, 6),
    amp: 0.07,
    freq: 3.2,
    scaleX: 1.0,
    scaleY: 0.14,
    scaleZ: 0.96,
    seed: 11
  });
  const ashMesh = markNamedPart(makeMesh('charred_ash_bed', ashGeo, matChar));
  ashMesh.position.set(0, L.ashY, 0);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  // 2. Beach Cobble Stone Ring
  const stoneCount = 11;
  for (let i = 0; i < stoneCount; i++) {
    const ang = (i / stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.12;
    const radJitter = (rand() - 0.5) * 0.045 * S;
    const sx = 0.88 + rand() * 0.34;
    const sy = 0.62 + rand() * 0.24;
    const sz = 0.84 + rand() * 0.32;
    const sGeo = bakeConvexEdgeHighlight(
      makeSmoothBlob(L.rStoneBase, {
        wSeg: lodSeg(10, 8),
        hSeg: lodSeg(7, 5),
        amp: 0.11,
        freq: 2.6,
        scaleX: sx,
        scaleY: sy,
        scaleZ: sz,
        seed: 20 + i * 7
      })
    );
    const stone = makeMesh(`beach_stone_${i + 1}`, sGeo, matStone);
    const dist = L.rStoneRing + radJitter;
    stone.position.set(
      Math.cos(ang) * dist,
      L.sandRimH * 0.68 + L.rStoneBase * sy * 0.36,
      Math.sin(ang) * dist
    );
    stone.rotation.set(
      (rand() - 0.5) * 0.14,
      ang + (rand() - 0.5) * 0.5,
      (rand() - 0.5) * 0.14
    );
    animGroup.add(stone);
    sGeo.dispose();
  }

  // 3. Driftwood Teepee Logs & Charred Base Logs
  const baseLogSpecs = [
    { ang: 0.25, len: L.rPit * 0.84, r: 0.042 * S },
    { ang: 1.32, len: L.rPit * 0.80, r: 0.038 * S },
    { ang: 2.38, len: L.rPit * 0.78, r: 0.040 * S }
  ];
  for (let i = 0; i < baseLogSpecs.length; i++) {
    const sp = baseLogSpecs[i];
    const ca = Math.cos(sp.ang);
    const sa = Math.sin(sp.ang);
    const half = sp.len * 0.5;
    const yBase = L.ashY + 0.025 * S + i * 0.016 * S;
    const pts = [
      [-ca * half, yBase, -sa * half],
      [0, yBase + 0.018 * S, 0],
      [ca * half, yBase + 0.006 * S, sa * half]
    ];
    const logGeo = makeTaperedTube(pts, [sp.r * 0.92, sp.r, sp.r * 0.82], lodSeg(8, 6), lodSeg(8, 6), {
      capEnds: true
    });
    const logMesh = makeMesh(`charred_base_log_${i + 1}`, logGeo, matChar);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const teepeeCount = 6;
  for (let i = 0; i < teepeeCount; i++) {
    const ang = (i / teepeeCount) * Math.PI * 2 + 0.22 + (rand() - 0.5) * 0.16;
    const rOuter = L.rPit * (0.70 + rand() * 0.14);
    const rTop = 0.038 * S + rand() * 0.028 * S;
    const topH = (0.40 + rand() * 0.14) * S;
    const bendAng = ang + (i % 2 === 0 ? 0.18 : -0.18);
    const pts = [
      [Math.cos(ang) * rOuter, L.sandRimH * 0.82, Math.sin(ang) * rOuter],
      [Math.cos(bendAng) * (rOuter * 0.50), topH * 0.54, Math.sin(bendAng) * (rOuter * 0.50)],
      [Math.cos(ang + 0.35) * rTop, topH, Math.sin(ang + 0.35) * rTop]
    ];
    const rStart = (0.044 + rand() * 0.012) * S;
    const rMid = rStart * 0.82;
    const rTip = rStart * 0.52;
    const logGeo = bakeConvexEdgeHighlight(
      makeTaperedTube(pts, [rStart, rMid, rTip], lodSeg(10, 6), lodSeg(8, 6), { capEnds: true })
    );
    const logMesh = i === 0
      ? markNamedPart(makeMesh('driftwood_teepee_log_1', logGeo, matWood))
      : makeMesh(`driftwood_teepee_log_${i + 1}`, logGeo, matWood);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  // 4. Focal Core: Energy Core Pivot, Glowing Embers & Sculpted Stylized Vinyl Flames
  const corePivot = markNamedPart(
    mountPivotAtLocal('core_pivot', animGroup, [0, L.ashY + 0.04 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { bobAmpMeters: 0.012 * S, bobHz: 1.4 }
    })
  );

  const emberCoords = [
    [-0.10, 0.015, 0.08, 0.044],
    [0.11, 0.018, 0.06, 0.040],
    [0.02, 0.024, -0.09, 0.048],
    [-0.08, 0.016, -0.07, 0.038],
    [0.08, 0.014, -0.04, 0.036]
  ];
  for (let i = 0; i < emberCoords.length; i++) {
    const [ex, ey, ez, er] = emberCoords[i];
    const eGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(er * S, 0)));
    const ember = makeMesh(`glowing_ember_${i + 1}`, eGeo, matEmber, false);
    ember.position.set(ex * S, ey * S, ez * S);
    ember.rotation.set(0.4 * i, 0.8 * i, 0.3 * i);
    corePivot.add(ember);
    eGeo.dispose();
  }

  const flameCoreGeo = makeLatheProfile(
    [
      [0, 0],
      [0.095 * S, 0.03 * S],
      [0.125 * S, 0.11 * S],
      [0.092 * S, 0.22 * S],
      [0.042 * S, 0.33 * S],
      [0.012 * S, 0.40 * S],
      [0, 0.43 * S]
    ],
    lodSeg(14, 10)
  );
  const flameCore = markNamedPart(makeMesh('fire_flame_core', flameCoreGeo, matEmber, false));
  flameCore.position.set(0, 0.02 * S, 0);
  corePivot.add(flameCore);
  flameCoreGeo.dispose();

  const tongueSpecs = [
    { ang: 0.35, h: 0.46 * S, lean: 0.055 * S, r: 0.058 * S },
    { ang: 1.92, h: 0.40 * S, lean: 0.048 * S, r: 0.050 * S },
    { ang: 3.45, h: 0.43 * S, lean: 0.052 * S, r: 0.052 * S },
    { ang: 5.05, h: 0.36 * S, lean: 0.044 * S, r: 0.046 * S }
  ];
  for (let i = 0; i < tongueSpecs.length; i++) {
    const ts = tongueSpecs[i];
    const ca = Math.cos(ts.ang);
    const sa = Math.sin(ts.ang);
    const pts = [
      [ca * 0.065 * S, 0.02 * S, sa * 0.065 * S],
      [ca * 0.095 * S, ts.h * 0.46, sa * 0.095 * S],
      [ca * ts.lean, ts.h * 0.80, sa * ts.lean],
      [ca * 0.018 * S, ts.h, sa * 0.018 * S]
    ];
    const tGeo = makeTaperedTube(
      pts,
      [ts.r * 0.85, ts.r, ts.r * 0.56, 0.008 * S],
      lodSeg(10, 6),
      lodSeg(8, 6),
      { capEnds: true }
    );
    const tongue = makeMesh(`fire_flame_tongue_${i + 1}`, tGeo, matFlame, false);
    corePivot.add(tongue);
    tGeo.dispose();
  }

  // 5. Optional Structure: Lashed Driftwood Cooking Tripod & Cast-Iron Kettle
  if (L.hasCookingTripod) {
    const poleAngles = [Math.PI * 0.16, Math.PI * 0.84, Math.PI * 1.52];
    const poleRadius = 0.032 * S;
    for (let i = 0; i < poleAngles.length; i++) {
      const a = poleAngles[i];
      const bx = Math.cos(a) * L.tripodRadius;
      const bz = Math.sin(a) * L.tripodRadius;
      const tx = -Math.cos(a) * 0.09 * S;
      const tz = -Math.sin(a) * 0.09 * S;
      const mx = bx * 0.48 + (rand() - 0.5) * 0.02 * S;
      const mz = bz * 0.48 + (rand() - 0.5) * 0.02 * S;
      const polePts = [
        [bx, 0.012 * S, bz],
        [mx, L.tripodApexY * 0.52, mz],
        [0, L.tripodApexY, 0],
        [tx, L.tripodApexY + 0.17 * S, tz]
      ];
      const pGeo = makeTaperedTube(
        polePts,
        [poleRadius * 1.12, poleRadius, poleRadius * 0.88, poleRadius * 0.72],
        lodSeg(12, 8),
        lodSeg(8, 6),
        { capEnds: true }
      );
      const pole = i === 0
        ? markNamedPart(makeMesh('tripod_pole_1', pGeo, matWood))
        : makeMesh(`tripod_pole_${i + 1}`, pGeo, matWood);
      animGroup.add(pole);
      pGeo.dispose();
    }

    // Rope lashing coils at apex
    const lashPoints = [];
    const lashTurns = 4;
    const lashSamples = 32;
    for (let j = 0; j <= lashSamples; j++) {
      const t = j / lashSamples;
      const theta = t * lashTurns * Math.PI * 2;
      const rLash = 0.062 * S;
      const yLash = L.tripodApexY - 0.045 * S + t * 0.095 * S;
      lashPoints.push([Math.cos(theta) * rLash, yLash, Math.sin(theta) * rLash]);
    }
    const lashGeo = makeTaperedTube(lashPoints, 0.013 * S, lodSeg(28, 16), lodSeg(6, 5), { capEnds: true });
    const lashMesh = markNamedPart(makeMesh('tripod_rope_lashing', lashGeo, matRope));
    animGroup.add(lashMesh);
    lashGeo.dispose();

    // Suspension chain & hook
    const chainTopY = L.tripodApexY - 0.03 * S;
    const chainBotY = L.kettleHangY + 0.19 * S;
    const chainRod = makeStrutBetween(
      'tripod_chain_rod',
      [0, chainTopY, 0],
      [0, chainBotY, 0],
      0.008 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
    markNamedPart(chainRod);

    const hookRing = makeMesh(
      'tripod_kettle_hook',
      new THREE.TorusGeometry(0.028 * S, 0.007 * S, 6, 12),
      matIron
    );
    hookRing.position.set(0, chainBotY, 0);
    animGroup.add(hookRing);

    // Sculpted Cast-Iron Camp Kettle
    const kettleProfile = [
      [0, 0],
      [L.rKettle * 0.72, 0.005 * S],
      [L.rKettle * 0.98, 0.065 * S],
      [L.rKettle, 0.115 * S],
      [L.rKettle * 0.86, 0.175 * S],
      [L.rKettle * 0.74, 0.205 * S],
      [L.rKettle * 0.80, 0.222 * S],
      [L.rKettle * 0.68, 0.226 * S],
      [0, 0.215 * S]
    ];
    const kettleGeo = makeLatheProfile(kettleProfile, lodSeg(18, 12), null, 40);
    const kettleMesh = markNamedPart(makeMesh('camp_iron_kettle', kettleGeo, matIron));
    kettleMesh.position.set(0, L.kettleHangY - 0.11 * S, 0);
    animGroup.add(kettleMesh);
    kettleGeo.dispose();

    const lidGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rKettle * 0.70, 0],
        [L.rKettle * 0.56, 0.032 * S],
        [0.022 * S, 0.044 * S],
        [0, 0.046 * S]
      ],
      lodSeg(14, 10)
    );
    const lidMesh = makeMesh('camp_kettle_lid', lidGeo, matIron);
    lidMesh.position.set(0, L.kettleHangY + 0.11 * S, 0);
    animGroup.add(lidMesh);
    lidGeo.dispose();

    const lidKnob = makeMesh('camp_kettle_knob', new THREE.SphereGeometry(0.022 * S, 8, 6), matBrass);
    lidKnob.position.set(0, L.kettleHangY + 0.165 * S, 0);
    animGroup.add(lidKnob);

    const bailPts = [
      [-L.rKettle * 0.82, L.kettleHangY + 0.095 * S, 0],
      [-L.rKettle * 0.68, L.kettleHangY + 0.24 * S, 0],
      [0, chainBotY - 0.005 * S, 0],
      [L.rKettle * 0.68, L.kettleHangY + 0.24 * S, 0],
      [L.rKettle * 0.82, L.kettleHangY + 0.095 * S, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.009 * S, lodSeg(14, 10), 6, { capEnds: true });
    const bailMesh = makeMesh('camp_kettle_bail', bailGeo, matBrass);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const spoutPts = [
      [L.rKettle * 0.84, L.kettleHangY - 0.01 * S, 0],
      [L.rKettle * 1.18, L.kettleHangY + 0.05 * S, 0],
      [L.rKettle * 1.32, L.kettleHangY + 0.115 * S, 0]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.028 * S, 0.021 * S, 0.015 * S], 8, 8, { capEnds: true });
    const spoutMesh = makeMesh('camp_kettle_spout', spoutGeo, matIron);
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    // Carved Beach Camp Wooden Sign Tag on Front-Right Tripod Leg
    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.09 * S, 0.022 * S, 0.007 * S, 2, 2.5));
    const tagMesh = markNamedPart(makeMesh('tripod_camp_tag', tagGeo, matWood));
    const tagLegAng = poleAngles[0];
    tagMesh.position.set(
      Math.cos(tagLegAng) * L.tripodRadius * 0.56,
      L.tripodApexY * 0.44,
      Math.sin(tagLegAng) * L.tripodRadius * 0.56 + 0.028 * S
    );
    tagMesh.rotation.set(0, -0.35, -0.06);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal(
      'mat_camp_tag_decal',
      (ctx2d, w, h) => {
        ctx2d.fillStyle = '#5A3E24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E2C285';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('COVE CAMP', w * 0.5, h * 0.52, w - 32);
      },
      { width: 256, height: 128, roughness: 0.68, metalness: 0.02 }
    );
    mountSurfaceDecal('tripod_camp_tag_decal', tagMesh, matTagDecal, [0.15 * S, 0.072 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: tagMesh
    });
  }

  // 6. Optional Beach Storytelling Props (Asymmetric Log Bench, Brass Lantern, Roasting Stick, Shells)
  if (L.hasBeachProps) {
    // Curved Driftwood Sitting Log (Front-Left Asymmetric Focal)
    const rBench = 0.105 * S;
    const benchPts = [
      [-L.benchDist * 0.86, rBench + 0.02 * S, L.benchDist * 0.42],
      [-L.benchDist * 0.54, rBench + 0.032 * S, L.benchDist * 0.72],
      [-L.benchDist * 0.14, rBench + 0.024 * S, L.benchDist * 0.90]
    ];
    const benchGeo = bakeConvexEdgeHighlight(
      makeTaperedTube(benchPts, [rBench * 1.08, rBench, rBench * 0.90], lodSeg(12, 8), lodSeg(10, 8), {
        capEnds: true
      })
    );
    const benchMesh = markNamedPart(makeMesh('driftwood_sitting_log', benchGeo, matWood));
    animGroup.add(benchMesh);
    benchGeo.dispose();

    // Twin chock wedges grounding the sitting log cleanly to y = 0
    const chockGeo = makeRoundedBox(0.08 * S, 0.07 * S, 0.14 * S, 0.014 * S, 1, 2.4);
    for (const [ci, cx, cz] of [
      [1, -L.benchDist * 0.76, L.benchDist * 0.50],
      [2, -L.benchDist * 0.24, L.benchDist * 0.84]
    ]) {
      const chock = makeMesh(`bench_chock_${ci}`, chockGeo, matChar);
      chock.position.set(cx, 0.035 * S, cz);
      chock.rotation.y = 0.55;
      animGroup.add(chock);
    }
    chockGeo.dispose();

    // Brass Hurricane Beach Lantern (Front-Right)
    const lx = L.rPit + 0.22 * S;
    const lz = L.rPit * 0.66;
    const lanBaseGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rLantern, 0],
        [L.rLantern * 0.94, 0.045 * S],
        [L.rLantern * 0.74, 0.078 * S],
        [0, 0.078 * S]
      ],
      lodSeg(14, 10)
    );
    const lanBase = markNamedPart(makeMesh('beach_lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(lx, 0.008 * S, lz);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rLantern * 0.64, 0],
        [L.rLantern * 0.78, 0.075 * S],
        [L.rLantern * 0.60, 0.155 * S],
        [0, 0.155 * S]
      ],
      lodSeg(14, 10)
    );
    const lanGlass = makeMesh('beach_lantern_glass', lanGlassGeo, matLanternGlass, false);
    lanGlass.position.set(lx, 0.082 * S, lz);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanWick = makeMesh(
      'beach_lantern_wick',
      new THREE.SphereGeometry(0.024 * S, 8, 6),
      matFlame,
      false
    );
    lanWick.position.set(lx, 0.145 * S, lz);
    animGroup.add(lanWick);

    const lanCapGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rLantern * 0.92, 0],
        [L.rLantern * 0.68, 0.036 * S],
        [L.rLantern * 0.36, 0.068 * S],
        [0, 0.074 * S]
      ],
      lodSeg(14, 10)
    );
    const lanCap = makeMesh('beach_lantern_cap', lanCapGeo, matBrass);
    lanCap.position.set(lx, 0.232 * S, lz);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `beach_lantern_guard_${sgn > 0 ? 'l' : 'r'}`,
        [lx + sgn * L.rLantern * 0.82, 0.065 * S, lz],
        [lx + sgn * L.rLantern * 0.76, 0.242 * S, lz],
        0.006 * S,
        matBrass,
        { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const lanRing = makeMesh(
      'beach_lantern_ring',
      new THREE.TorusGeometry(0.026 * S, 0.006 * S, 6, 12),
      matBrass
    );
    lanRing.position.set(lx, 0.32 * S, lz);
    animGroup.add(lanRing);

    // Roasting Stick with Toasted Marshmallows
    const stickPts = [
      [L.rPit * 0.92, 0.045 * S, L.rPit * 0.88],
      [L.rPit * 0.56, 0.22 * S, L.rPit * 0.50],
      [L.rPit * 0.24, 0.35 * S, L.rPit * 0.18]
    ];
    const stickGeo = makeTaperedTube(stickPts, [0.013 * S, 0.010 * S, 0.007 * S], 8, 6, { capEnds: true });
    const stickMesh = markNamedPart(makeMesh('marshmallow_roasting_stick', stickGeo, matWood));
    animGroup.add(stickMesh);
    stickGeo.dispose();

    const mallowGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.044 * S, 0.010 * S, 1, 2.6);
    for (const [mi, tPos] of [
      [1, 0.84],
      [2, 0.96]
    ]) {
      const mallow = makeMesh(`toasted_marshmallow_${mi}`, mallowGeo, matMarshmallow);
      mallow.position.set(
        L.rPit * (0.92 + (0.24 - 0.92) * tPos),
        (0.045 + (0.35 - 0.045) * tPos) * S,
        L.rPit * (0.88 + (0.18 - 0.88) * tPos)
      );
      mallow.rotation.set(0.35, 0.78, 0.2);
      animGroup.add(mallow);
    }
    mallowGeo.dispose();

    // Rear-Side Coastal Scatter: Coiled Rope, Starfish & Scallop Shells (Back-3/4 & Top-Down Polish)
    const coilPts = [];
    for (let j = 0; j <= 24; j++) {
      const t = j / 24;
      const a = t * Math.PI * 5.0;
      const rC = (0.045 + t * 0.075) * S;
      coilPts.push([-L.rPit * 0.76 + Math.cos(a) * rC, 0.022 * S + t * 0.012 * S, -L.rPit * 0.88 + Math.sin(a) * rC]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.014 * S, lodSeg(22, 14), 6, { capEnds: true });
    const coilMesh = makeMesh('coiled_beach_rope', coilGeo, matRope);
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const starPts = [];
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      const rad = (k % 2 === 0 ? 0.075 : 0.032) * S;
      starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(starPts, 0.018 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 })
    );
    const starMesh = makeMesh('coastal_starfish', starGeo, matShell);
    starMesh.position.set(L.rPit * 0.82, 0.026 * S, -L.rPit * 0.78);
    starMesh.rotation.y = 0.6;
    animGroup.add(starMesh);
    starGeo.dispose();

    const shellGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(
        [
          [0, -0.035 * S],
          [0.048 * S, 0.010 * S],
          [0.032 * S, 0.042 * S],
          [0, 0.050 * S],
          [-0.032 * S, 0.042 * S],
          [-0.048 * S, 0.010 * S]
        ],
        0.016 * S,
        0.005 * S,
        { axis: 'y', bevelSegments: 1 }
      )
    );
    for (const [si, sx, sz, syRot] of [
      [1, L.rPit * 0.62, -L.rPit * 0.94, 1.1],
      [2, -L.rPit * 0.94, -L.rPit * 0.42, -0.7]
    ]) {
      const shell = makeMesh(`beach_scallop_shell_${si}`, shellGeo, matShell);
      shell.position.set(sx, 0.022 * S, sz);
      shell.rotation.y = syRot;
      animGroup.add(shell);
    }
    shellGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('fire_center', corePivot, [0, 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  if (L.hasCookingTripod) {
    addSocket('cook_mount', animGroup, [0, L.kettleHangY + 0.18 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'tool']
    });
  }
  addSocket(
    'seating_front',
    animGroup,
    [-L.benchDist * 0.54, 0.24 * S, L.benchDist * 0.72],
    [0, 0.55, 0],
    {
      accepts: ['prop_small', 'pickup']
    }
  );

  addAutoCollider([sandMesh, ashMesh], {
    name: 'col_firepit_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasCookingTripod) {
    addAutoCollider(animGroup, {
      name: 'col_firepit_full_envelope',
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