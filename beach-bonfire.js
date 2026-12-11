// Asset: beach_bonfire | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Coastal vinyl-chibi bonfire with stone ring, teepee driftwood, layered flames, brass lantern, and optional roasting bench kit.

export const meta = {
  id: 'beach_bonfire',
  name: 'Beach Bonfire',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.18,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['beach', 'bonfire', 'campfire', 'camping', 'outdoor', 'coastal', 'fire', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    fire_core: 'Center of the bonfire hearth for flame VFX or cooking props',
    top_stack: 'Above the hearth center for hanging kettles or status icons',
    slot_1: 'Front-right coastal sand spot near the storm lantern for small props',
    slot_2: 'Back-left seating zone for camping mugs, snacks, or gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunset_driftwood',
      options: ['sunset_driftwood', 'volcanic_basalt', 'coral_lagoon']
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
      max: 0.80,
      step: 0.04
    },
    hasRoastingKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    flameIntensity: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sunset Beach Bonfire',
      values: {
        colorway: 'sunset_driftwood',
        accentColor: '',
        pitRadius: 0.62,
        hasRoastingKit: true,
        flameIntensity: 0.85,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Ember Ring',
      values: {
        colorway: 'volcanic_basalt',
        accentColor: '',
        pitRadius: 0.48,
        hasRoastingKit: false,
        flameIntensity: 0.35,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Luau Bonfire',
      values: {
        colorway: 'coral_lagoon',
        accentColor: '',
        pitRadius: 0.80,
        hasRoastingKit: true,
        flameIntensity: 1.0,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Beach Glow',
      values: {
        colorway: 'sunset_driftwood',
        accentColor: '#FF9E2C',
        pitRadius: 0.66,
        hasRoastingKit: true,
        flameIntensity: 0.95,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Coastal Firepit',
      values: {
        colorway: 'volcanic_basalt',
        accentColor: '#FF5722',
        pitRadius: 0.72,
        hasRoastingKit: false,
        flameIntensity: 0.75,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'coastal_driftwood_bench',
    'brass_beach_lantern',
    'camping_cooler_box',
    'woven_beach_umbrella'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunset_driftwood', 'volcanic_basalt', 'coral_lagoon'], 'sunset_driftwood');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitRadius = clamp(options.pitRadius, 0.48, 0.80, 0.62);
  const hasRoastingKit = options.hasRoastingKit !== undefined ? Boolean(options.hasRoastingKit) : true;
  const flameIntensity = clamp(options.flameIntensity, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pitRadius, hasRoastingKit, flameIntensity, nightMode, scale: scaleVal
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
    sunset_driftwood: {
      sand: '#E4C68D',
      stone: '#8B9096',
      stoneAlt: '#A89F91',
      driftwood: '#A98A68',
      darkWood: '#5D4029',
      ash: '#3B3C40',
      brass: '#D4A24C',
      towel: '#D94E4E',
      towelStripe: '#FFF6E5',
      mug: '#2F6FD6',
      starfish: '#EB6B40',
      shell: '#F4E4CE',
      flameOuter: '#FF6B1A',
      flameInner: '#FFD147',
      ember: '#E64217'
    },
    volcanic_basalt: {
      sand: '#C9B491',
      stone: '#4D525A',
      stoneAlt: '#686E78',
      driftwood: '#8F7356',
      darkWood: '#463222',
      ash: '#2E3034',
      brass: '#C48F44',
      towel: '#2E7D6B',
      towelStripe: '#F4EBD9',
      mug: '#C93B4B',
      starfish: '#E07A38',
      shell: '#E8D9C5',
      flameOuter: '#FF5722',
      flameInner: '#FFC83D',
      ember: '#D93814'
    },
    coral_lagoon: {
      sand: '#EFE0B8',
      stone: '#9EA5AD',
      stoneAlt: '#C5B8A5',
      driftwood: '#BCA07D',
      darkWood: '#6E4C30',
      ash: '#46474B',
      brass: '#E2B456',
      towel: '#2B8EAD',
      towelStripe: '#FFF8EB',
      mug: '#E67E22',
      starfish: '#FF6F61',
      shell: '#FAF0E2',
      flameOuter: '#FF7B24',
      flameInner: '#FFE05C',
      ember: '#EE4B1F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunset_driftwood;
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rPit = pitRadius * S;
  const rSand = rPit * 1.62;
  const sandH = 0.072 * S;
  const ashY = 0.048 * S;
  const stoneCount = Math.max(9, Math.min(14, Math.round(pitRadius * 18)));
  const rStoneBase = 0.115 * S;
  const logLen = rPit * 1.18 + 0.12 * S;
  const flameH = (0.24 + 0.44 * flameIntensity) * S;
  const lanternX = rPit + 0.28 * S;
  const lanternZ = rPit * 0.56;
  const benchAngle = -Math.PI * 0.72;
  const benchDist = rPit + 0.42 * S;
  const benchLen = 0.96 * S;
  const rBench = 0.125 * S;

  const L = strictLayout({
    S, rPit, rSand, sandH, ashY, stoneCount, rStoneBase, logLen, flameH,
    lanternX, lanternZ, benchAngle, benchDist, benchLen, rBench
  });

  const weatherMode = roleProfile.weatheringPreset || 'subtle';
  const matSand = makeMat('mat_bonfire_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.90, metalness: 0.0, microKind: 'stone', weathering: 'none'
  });
  const matStone = makeMat('mat_bonfire_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: weatherMode
  });
  const matStoneAlt = makeMat('mat_bonfire_stone_alt', 'stone_mineral', {
    color: pal.stoneAlt, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: weatherMode
  });
  const matAsh = makeMat('mat_bonfire_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.92, metalness: 0.0, microKind: 'stone', weathering: 'none'
  });
  const matDriftwood = makeMat('mat_bonfire_driftwood', 'wood_natural', {
    color: pal.driftwood, roughness: 0.74, metalness: 0.02, microKind: 'bark', weathering: weatherMode
  });
  const matCharWood = makeMat('mat_bonfire_charwood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.82, metalness: 0.02, microKind: 'bark', weathering: 'none'
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matStarfish = makeMat('mat_beach_starfish', 'organic_skin', {
    color: pal.starfish, roughness: 0.52, metalness: 0.02
  });
  const matShell = makeMat('mat_beach_shell', 'secondary_trim', {
    color: pal.shell, roughness: 0.44, metalness: 0.04
  });
  const matTowel = makeMat('mat_beach_towel', 'cloth_accent', {
    color: pal.towel, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matMug = makeMat('mat_camp_mug', 'primary_surface', {
    color: pal.mug, roughness: 0.32, metalness: 0.18
  });
  const matMarshmallow = makeMat('mat_marshmallow', 'secondary_trim', {
    color: '#FFF5E1', roughness: 0.62, metalness: 0.0
  });

  const fScale = Math.max(0.25, flameIntensity);
  const matEmber = makeMat('mat_bonfire_ember', 'emissive_core', {
    color: emberHex, roughness: 0.55, metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: (nightMode ? 1.10 : 0.26) * fScale,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.26 * fScale,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.10 * fScale,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_bonfire_flame_outer', 'emissive_core', {
    color: flameOuterHex, roughness: 0.34, metalness: 0.0,
    emissive: flameOuterHex,
    emissiveIntensity: (nightMode ? 1.18 : 0.38) * fScale,
    dayEmissive: flameOuterHex, dayEmissiveIntensity: 0.38 * fScale,
    nightEmissive: flameOuterHex, nightEmissiveIntensity: 1.18 * fScale,
    nightUseAccent: true
  });
  const matFlameInner = makeMat('mat_bonfire_flame_inner', 'emissive_core', {
    color: pal.flameInner, roughness: 0.26, metalness: 0.0,
    emissive: pal.flameInner,
    emissiveIntensity: (nightMode ? 1.48 : 0.52) * fScale,
    dayEmissive: pal.flameInner, dayEmissiveIntensity: 0.52 * fScale,
    nightEmissive: pal.flameInner, nightEmissiveIntensity: 1.48 * fScale
  });
  const matLanternWick = makeMat('mat_lantern_wick', 'emissive_core', {
    color: '#FFE082', roughness: 0.18, metalness: 0.0,
    emissive: '#FF9E2C',
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunset_driftwood;
    const fHex = rHex(applied.accentColor, p.flameOuter);
    const eHex = rHex(applied.accentColor, p.ember);
    const fi = Math.max(0.25, typeof applied.flameIntensity === 'number' ? applied.flameIntensity : 0.85);

    if (matByName.mat_bonfire_sand) matByName.mat_bonfire_sand.color.set(p.sand);
    if (matByName.mat_bonfire_stone) matByName.mat_bonfire_stone.color.set(p.stone);
    if (matByName.mat_bonfire_stone_alt) matByName.mat_bonfire_stone_alt.color.set(p.stoneAlt);
    if (matByName.mat_bonfire_ash) matByName.mat_bonfire_ash.color.set(p.ash);
    if (matByName.mat_bonfire_driftwood) matByName.mat_bonfire_driftwood.color.set(p.driftwood);
    if (matByName.mat_bonfire_charwood) matByName.mat_bonfire_charwood.color.set(p.darkWood);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_beach_starfish) matByName.mat_beach_starfish.color.set(p.starfish);
    if (matByName.mat_beach_shell) matByName.mat_beach_shell.color.set(p.shell);
    if (matByName.mat_beach_towel) matByName.mat_beach_towel.color.set(p.towel);
    if (matByName.mat_camp_mug) matByName.mat_camp_mug.color.set(p.mug);

    if (matByName.mat_bonfire_ember) {
      matByName.mat_bonfire_ember.color.set(eHex);
      setDayEmissive(matByName.mat_bonfire_ember, eHex, 0.26 * fi);
      setNightEmissive(matByName.mat_bonfire_ember, eHex, 1.10 * fi);
    }
    if (matByName.mat_bonfire_flame_outer) {
      matByName.mat_bonfire_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_bonfire_flame_outer, fHex, 0.38 * fi);
      setNightEmissive(matByName.mat_bonfire_flame_outer, fHex, 1.18 * fi);
    }
    if (matByName.mat_bonfire_flame_inner) {
      matByName.mat_bonfire_flame_inner.color.set(p.flameInner);
      setDayEmissive(matByName.mat_bonfire_flame_inner, p.flameInner, 0.52 * fi);
      setNightEmissive(matByName.mat_bonfire_flame_inner, p.flameInner, 1.48 * fi);
    }
    if (matByName.mat_lantern_wick) {
      setDayEmissive(matByName.mat_lantern_wick, '#FF9E2C', 0.20);
      setNightEmissive(matByName.mat_lantern_wick, '#FF9E2C', 1.45);
    }
  });

  // 1. Primary Beach Sand Mound & Recessed Ash Hearth
  const sandGeo = makeLatheProfile([
    [0, 0],
    [L.rSand, 0],
    [L.rSand * 0.96, L.sandH * 0.38],
    [L.rPit * 1.14, L.sandH * 0.96],
    [L.rPit * 0.86, L.sandH * 0.82],
    [L.rPit * 0.65, L.sandH * 0.45],
    [0, L.sandH * 0.35]
  ], lodSeg(26, 16), [1.04, 1.0, 0.96]);
  const sandMound = markNamedPart(makeMesh('beach_sand_mound', sandGeo, matSand));
  animGroup.add(sandMound);
  sandGeo.dispose();

  const ashGeo = makeSmoothBlob(L.rPit * 0.74, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(8, 6), amp: 0.06, freq: 2.8,
    scaleX: 1.0, scaleY: 0.14, scaleZ: 0.98, seed: 11
  });
  const ashBed = markNamedPart(makeMesh('bonfire_ash_bed', ashGeo, matAsh));
  ashBed.position.set(0, L.ashY, 0);
  animGroup.add(ashBed);
  ashGeo.dispose();

  // 2. Glowing Cracked Embers inside Hearth
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.056 * S, 0)));
  const emberCoords = [
    [0.0, 0.062, 0.0, 1.15],
    [0.14, 0.058, 0.08, 0.92],
    [-0.13, 0.060, 0.10, 1.0],
    [0.09, 0.056, -0.14, 0.88],
    [-0.12, 0.058, -0.11, 0.96],
    [0.02, 0.064, 0.16, 0.84]
  ];
  for (const [idx, [ex, ey, ez, es]] of emberCoords.entries()) {
    const ember = makeMesh(`hearth_ember_${idx + 1}`, emberGeo, matEmber, false);
    ember.position.set(ex * S, ey * S, ez * S);
    ember.scale.set(es * 1.18, es * 0.65, es * 1.05);
    ember.rotation.set(0.4 * idx, 1.1 * idx, 0.25 * idx);
    animGroup.add(ember);
  }
  emberGeo.dispose();

  // 3. Chunky Rounded Beach Cobblestone Fire Ring
  const stoneBaseGeoA = makeSmoothBlob(L.rStoneBase, {
    wSeg: lodSeg(10, 8), hSeg: lodSeg(7, 6), amp: 0.10, freq: 2.2,
    scaleX: 1.24, scaleY: 0.72, scaleZ: 0.92, seed: 3
  });
  const stoneBaseGeoB = makeSmoothBlob(L.rStoneBase * 0.94, {
    wSeg: lodSeg(10, 8), hSeg: lodSeg(7, 6), amp: 0.12, freq: 2.6,
    scaleX: 1.12, scaleY: 0.82, scaleZ: 1.02, seed: 19
  });
  for (let i = 0; i < L.stoneCount; i++) {
    const ang = (i / L.stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
    const radJitter = L.rPit + (rand() - 0.5) * 0.032 * S;
    const sx = Math.cos(ang) * radJitter;
    const sz = Math.sin(ang) * radJitter;
    const useAlt = i % 2 === 1;
    const st = makeMesh(`fire_ring_stone_${i + 1}`, useAlt ? stoneBaseGeoB : stoneBaseGeoA, useAlt ? matStoneAlt : matStone);
    const vScale = 0.88 + rand() * 0.26;
    st.scale.set(vScale, 0.90 + rand() * 0.22, vScale);
    st.position.set(sx, L.sandH * 0.82, sz);
    st.rotation.set((rand() - 0.5) * 0.12, -ang + Math.PI * 0.5 + (rand() - 0.5) * 0.18, (rand() - 0.5) * 0.12);
    animGroup.add(st);
  }
  stoneBaseGeoA.dispose();
  stoneBaseGeoB.dispose();

  // 4. Bottom Sleeper Logs & Teepee-Stacked Bleached Driftwood
  const sleeperGeo = makeTaperedTube(
    [[-L.rPit * 0.66, 0, -0.02 * S], [-L.rPit * 0.2, 0.014 * S, 0.01 * S], [L.rPit * 0.25, 0.008 * S, -0.01 * S], [L.rPit * 0.66, 0, 0.02 * S]],
    [0.068 * S, 0.062 * S, 0.058 * S, 0.052 * S],
    lodSeg(10, 6), lodSeg(8, 6), { capEnds: true }
  );
  for (const [idx, rotY, yOff] of [[1, 0.35, 0.078 * S], [2, 1.92, 0.092 * S]]) {
    const sleeper = makeMesh(`sleeper_log_${idx}`, sleeperGeo, matCharWood);
    sleeper.position.set(0, yOff, 0);
    sleeper.rotation.y = rotY;
    animGroup.add(sleeper);
  }
  sleeperGeo.dispose();

  const teepeeCount = 6;
  for (let i = 0; i < teepeeCount; i++) {
    const ang = (i / teepeeCount) * Math.PI * 2 + 0.22 + (rand() - 0.5) * 0.14;
    const baseRad = L.rPit * (0.58 + (i % 2) * 0.08);
    const tipRad = 0.055 * S + (i % 3) * 0.018 * S;
    const topH = (0.42 + (i % 3) * 0.065) * S;
    const bow = (i % 2 === 0 ? 1 : -1) * 0.032 * S;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const px = -cz;
    const pz = cx;
    const p0 = [cx * baseRad, L.ashY + 0.01 * S, cz * baseRad];
    const p1 = [cx * (baseRad * 0.55) + px * bow, topH * 0.48, cz * (baseRad * 0.55) + pz * bow];
    const p2 = [-cx * tipRad + px * (bow * 0.5), topH, -cz * tipRad + pz * (bow * 0.5)];
    const rBot = (0.056 + (i % 2) * 0.010) * S;
    const rTop = (0.032 + (i % 2) * 0.006) * S;
    const logGeo = makeTaperedTube([p0, p1, p2], [rBot, (rBot + rTop) * 0.52, rTop], lodSeg(10, 6), lodSeg(8, 6), { capEnds: true });
    const logMesh = makeMesh(`driftwood_teepee_${i + 1}`, logGeo, i % 3 === 0 ? matCharWood : matDriftwood);
    if (i === 0) markNamedPart(logMesh);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  // 5. Stylized Multi-Layer Flames & Rising Sparks under core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ashY + 0.04 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.4 }
  }));

  if (flameIntensity > 0.05) {
    const mainFlameGeo = makeTaperedTube(
      [
        [0, 0, 0],
        [0.025 * S, L.flameH * 0.32, 0.015 * S],
        [-0.022 * S, L.flameH * 0.68, -0.018 * S],
        [0.012 * S, L.flameH, 0.008 * S]
      ],
      [0.145 * S, 0.165 * S, 0.088 * S, 0.008 * S],
      lodSeg(12, 8), lodSeg(10, 8), { capEnds: true }
    );
    const mainFlame = markNamedPart(makeMesh('bonfire_flame_main', mainFlameGeo, matFlameOuter, false));
    corePivot.add(mainFlame);
    mainFlameGeo.dispose();

    const innerFlameGeo = makeTaperedTube(
      [
        [0, 0.015 * S, 0],
        [-0.012 * S, L.flameH * 0.28, 0.012 * S],
        [0.014 * S, L.flameH * 0.56, -0.008 * S],
        [0, L.flameH * 0.72, 0]
      ],
      [0.088 * S, 0.102 * S, 0.052 * S, 0.006 * S],
      lodSeg(10, 8), lodSeg(8, 6), { capEnds: true }
    );
    const innerFlame = makeMesh('bonfire_flame_core', innerFlameGeo, matFlameInner, false);
    corePivot.add(innerFlame);
    innerFlameGeo.dispose();

    const tongueAngles = [0.4, 2.5, 4.6];
    for (const [ti, tang] of tongueAngles.entries()) {
      const tx = Math.cos(tang);
      const tz = Math.sin(tang);
      const tH = L.flameH * (0.64 + (ti % 2) * 0.14);
      const tongueGeo = makeTaperedTube(
        [
          [tx * 0.11 * S, 0.01 * S, tz * 0.11 * S],
          [tx * 0.15 * S - tz * 0.03 * S, tH * 0.42, tz * 0.15 * S + tx * 0.03 * S],
          [tx * 0.08 * S + tz * 0.04 * S, tH * 0.78, tz * 0.08 * S - tx * 0.04 * S],
          [tx * 0.11 * S, tH, tz * 0.11 * S]
        ],
        [0.072 * S, 0.082 * S, 0.042 * S, 0.005 * S],
        lodSeg(10, 6), lodSeg(8, 6), { capEnds: true }
      );
      const tongue = makeMesh(`bonfire_flame_tongue_${ti + 1}`, tongueGeo, matFlameOuter, false);
      corePivot.add(tongue);
      tongueGeo.dispose();
    }

    if (flameIntensity >= 0.45) {
      const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
      const sparkOffsets = [
        [0.09, L.flameH + 0.08 * S, 0.05, 1.0],
        [-0.10, L.flameH + 0.15 * S, -0.04, 0.85],
        [0.02, L.flameH + 0.22 * S, -0.09, 0.72]
      ];
      for (const [si, [spx, spy, spz, sps]] of sparkOffsets.entries()) {
        const spark = makeMesh(`bonfire_spark_${si + 1}`, sparkGeo, matFlameInner, false);
        spark.position.set(spx * S, spy, spz * S);
        spark.scale.set(sps * 0.7, sps * 1.4, sps * 0.7);
        spark.userData.allowFloat = true;
        corePivot.add(spark);
      }
      sparkGeo.dispose();
    }
  }

  // 6. Front-Right Brass Beach Storm Lantern on Flat Coaster Stone
  const lanternGroup = markNamedPart(K.makeGroup('beach_storm_lantern'));
  lanternGroup.position.set(L.lanternX, 0, L.lanternZ);
  lanternGroup.rotation.y = -0.55;
  animGroup.add(lanternGroup);

  const coasterGeo = makeSmoothBlob(0.145 * S, {
    wSeg: lodSeg(10, 8), hSeg: lodSeg(6, 5), amp: 0.05, freq: 2.2,
    scaleX: 1.08, scaleY: 0.24, scaleZ: 1.04, seed: 31
  });
  const coaster = makeMesh('lantern_coaster_stone', coasterGeo, matStoneAlt);
  coaster.position.set(0, 0.024 * S, 0);
  lanternGroup.add(coaster);
  coasterGeo.dispose();

  const lanBaseY = 0.042 * S;
  const lanBaseGeo = makeLatheProfile([
    [0, 0],
    [0.088 * S, 0],
    [0.094 * S, 0.028 * S],
    [0.072 * S, 0.064 * S],
    [0, 0.064 * S]
  ], lodSeg(14, 10));
  const lanBase = makeMesh('lantern_base', lanBaseGeo, matBrass);
  lanBase.position.set(0, lanBaseY, 0);
  lanternGroup.add(lanBase);
  lanBaseGeo.dispose();

  const lanGlassGeo = makeLatheProfile([
    [0, 0],
    [0.062 * S, 0],
    [0.074 * S, 0.065 * S],
    [0.060 * S, 0.135 * S],
    [0, 0.135 * S]
  ], lodSeg(14, 10));
  const lanGlass = makeMesh('lantern_glass', lanGlassGeo, matGlass, false);
  lanGlass.position.set(0, lanBaseY + 0.058 * S, 0);
  lanternGroup.add(lanGlass);
  lanGlassGeo.dispose();

  const lanWickGeo = makeSmoothBlob(0.026 * S, {
    wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.0, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 5
  });
  const lanWick = makeMesh('lantern_wick', lanWickGeo, matLanternWick, false);
  lanWick.position.set(0, lanBaseY + 0.115 * S, 0);
  lanternGroup.add(lanWick);
  lanWickGeo.dispose();

  const lanCapGeo = makeLatheProfile([
    [0, 0],
    [0.088 * S, 0],
    [0.096 * S, 0.016 * S],
    [0.058 * S, 0.056 * S],
    [0.026 * S, 0.082 * S],
    [0, 0.088 * S]
  ], lodSeg(14, 10));
  const lanCap = makeMesh('lantern_cap', lanCapGeo, matBrass);
  lanCap.position.set(0, lanBaseY + 0.188 * S, 0);
  lanternGroup.add(lanCap);
  lanCapGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ca = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rx = Math.cos(ca) * 0.076 * S;
    const rz = Math.sin(ca) * 0.076 * S;
    makeStrutBetween(
      `lantern_guard_${i + 1}`,
      [rx, lanBaseY + 0.052 * S, rz],
      [rx * 0.96, lanBaseY + 0.196 * S, rz * 0.96],
      0.007 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 6, parent: lanternGroup }
    );
  }

  const bailGeo = makeTaperedTube(
    [
      [-0.068 * S, lanBaseY + 0.21 * S, 0],
      [-0.078 * S, lanBaseY + 0.30 * S, 0],
      [0, lanBaseY + 0.34 * S, 0],
      [0.078 * S, lanBaseY + 0.30 * S, 0],
      [0.068 * S, lanBaseY + 0.21 * S, 0]
    ],
    0.008 * S, lodSeg(12, 8), 6, { capEnds: true }
  );
  const lanBail = makeMesh('lantern_bail_handle', bailGeo, matBrass);
  lanternGroup.add(lanBail);
  bailGeo.dispose();

  // 7. Coastal Starfish & Beach Shells on Sand Rim
  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const rad = (i % 2 === 0 ? 0.105 : 0.044) * S;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const starGeo = makeBeveledExtrude(starPts, 0.022 * S, 0.009 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
  });
  const starfish = markNamedPart(makeMesh('beach_starfish', starGeo, matStarfish));
  starfish.position.set(-L.rPit * 0.88, L.sandH * 0.42, L.rPit * 0.96);
  starfish.rotation.set(0.14, 0.45, -0.10);
  animGroup.add(starfish);
  starGeo.dispose();

  const shellGeo = makeSmoothBlob(0.064 * S, {
    wSeg: 10, hSeg: 7, amp: 0.11, freq: 3.4, scaleX: 1.18, scaleY: 0.56, scaleZ: 0.96, seed: 23
  });
  for (const [si, sx, sy, sz, ry] of [
    [1, L.rPit * 0.55, L.sandH * 0.36, -L.rPit * 1.12, 0.8],
    [2, -L.rPit * 0.38, L.sandH * 0.38, L.rPit * 1.16, 2.3]
  ]) {
    const sh = makeMesh(`beach_shell_${si}`, shellGeo, matShell);
    sh.position.set(sx, sy, sz);
    sh.rotation.set(0.08, ry, -0.06);
    animGroup.add(sh);
  }
  shellGeo.dispose();

  // 8. Optional Roasting Kit: Driftwood Seating Log, Striped Beach Towel, Camp Mug & Marshmallow Skewers
  let benchGroup = null;
  if (hasRoastingKit) {
    benchGroup = markNamedPart(K.makeGroup('driftwood_bench_assembly'));
    const bx = Math.cos(L.benchAngle) * L.benchDist;
    const bz = Math.sin(L.benchAngle) * L.benchDist;
    benchGroup.position.set(bx, 0, bz);
    benchGroup.rotation.y = -L.benchAngle + Math.PI * 0.5;
    animGroup.add(benchGroup);

    const chockGeo = makeSmoothBlob(0.095 * S, {
      wSeg: 10, hSeg: 6, amp: 0.08, freq: 2.2, scaleX: 1.1, scaleY: 0.58, scaleZ: 1.18, seed: 41
    });
    for (const [ci, cx] of [[1, -L.benchLen * 0.32], [2, L.benchLen * 0.32]]) {
      const chock = makeMesh(`bench_chock_stone_${ci}`, chockGeo, matStone);
      chock.position.set(cx, 0.044 * S, 0);
      benchGroup.add(chock);
    }
    chockGeo.dispose();

    const benchLogGeo = makeTaperedTube(
      [
        [-L.benchLen * 0.5, L.rBench + 0.032 * S, 0.015 * S],
        [-L.benchLen * 0.16, L.rBench + 0.042 * S, -0.012 * S],
        [L.benchLen * 0.18, L.rBench + 0.038 * S, 0.010 * S],
        [L.benchLen * 0.5, L.rBench + 0.030 * S, -0.014 * S]
      ],
      [L.rBench * 1.06, L.rBench, L.rBench * 0.96, L.rBench * 0.90],
      lodSeg(12, 8), lodSeg(10, 8), { capEnds: true }
    );
    const benchLog = markNamedPart(makeMesh('driftwood_bench_log', benchLogGeo, matDriftwood));
    benchGroup.add(benchLog);
    benchLogGeo.dispose();

    const towelGeo = makeRoundedBox(0.32 * S, 0.036 * S, L.rBench * 1.92, 0.014 * S, 2, 2.4);
    const towel = markNamedPart(makeMesh('bench_folded_towel', towelGeo, matTowel));
    towel.position.set(-L.benchLen * 0.18, L.rBench * 2.0 + 0.034 * S, 0);
    towel.rotation.y = 0.08;
    benchGroup.add(towel);
    towelGeo.dispose();

    const matTowelDecal = makeCanvasDecal('mat_towel_stripe_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = pal.towelStripe;
      ctx2d.fillRect(0, h * 0.18, w, h * 0.14);
      ctx2d.fillRect(0, h * 0.68, w, h * 0.14);
      ctx2d.fillStyle = pal.brass;
      ctx2d.fillRect(0, h * 0.44, w, h * 0.12);
    }, { width: 256, height: 128, roughness: 0.78, metalness: 0.0 });
    mountSurfaceDecal('towel_stripe_pattern', towel, matTowelDecal, [0.27 * S, L.rBench * 1.56], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: benchGroup
    });

    const mugY = L.rBench * 2.0 + 0.018 * S;
    const mugX = L.benchLen * 0.24;
    const mugGeo = makeLatheProfile([
      [0, 0],
      [0.046 * S, 0],
      [0.048 * S, 0.082 * S],
      [0.042 * S, 0.088 * S],
      [0.036 * S, 0.082 * S],
      [0.036 * S, 0.018 * S],
      [0, 0.018 * S]
    ], lodSeg(14, 10));
    const mug = markNamedPart(makeMesh('enamel_camp_mug', mugGeo, matMug));
    mug.position.set(mugX, mugY, 0);
    benchGroup.add(mug);
    mugGeo.dispose();

    const mugHandleGeo = makeTaperedTube(
      [
        [mugX + 0.042 * S, mugY + 0.068 * S, 0],
        [mugX + 0.074 * S, mugY + 0.062 * S, 0],
        [mugX + 0.074 * S, mugY + 0.026 * S, 0],
        [mugX + 0.042 * S, mugY + 0.020 * S, 0]
      ],
      0.008 * S, 8, 6, { capEnds: true }
    );
    const mugHandle = makeMesh('enamel_camp_mug_handle', mugHandleGeo, matMug);
    benchGroup.add(mugHandle);
    mugHandleGeo.dispose();

    // Two planted marshmallow roasting sticks leaning over the fire ring
    const stickAngles = [0.68, -0.42];
    const mallowGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0.004 * S],
      [0.028 * S, 0.056 * S],
      [0, 0.060 * S]
    ], 10);
    for (const [ri, rang] of stickAngles.entries()) {
      const rx = Math.cos(rang);
      const rz = Math.sin(rang);
      const baseDist = L.rPit + 0.16 * S;
      const tipDist = L.rPit * 0.34;
      const tipY = 0.38 * S + ri * 0.06 * S;
      const pStart = [rx * baseDist, 0.02 * S, rz * baseDist];
      const pMid = [rx * (baseDist * 0.68), tipY * 0.56, rz * (baseDist * 0.68)];
      const pEnd = [rx * tipDist, tipY, rz * tipDist];

      const stickGeo = makeTaperedTube([pStart, pMid, pEnd], [0.015 * S, 0.012 * S, 0.009 * S], 8, 6, { capEnds: true });
      const stick = makeMesh(`roasting_stick_${ri + 1}`, stickGeo, matDriftwood);
      animGroup.add(stick);
      stickGeo.dispose();

      const mallow = makeMesh(`toasted_marshmallow_${ri + 1}`, mallowGeo, matMarshmallow);
      mallow.position.set(pEnd[0], pEnd[1] - 0.012 * S, pEnd[2]);
      mallow.rotation.set(rz * 0.72, 0, -rx * 0.72);
      animGroup.add(mallow);
    }
    mallowGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('fire_core', corePivot, [0, 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.ashY + L.flameH + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.lanternX - 0.18 * S, L.sandH * 0.45, L.lanternZ + 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [
    Math.cos(L.benchAngle) * L.benchDist,
    hasRoastingKit ? L.rBench * 2.0 + 0.05 * S : L.sandH * 0.5,
    Math.sin(L.benchAngle) * L.benchDist
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([sandMound, ashBed], {
    name: 'col_bonfire_pit',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (benchGroup) {
    addAutoCollider(benchGroup, {
      name: 'col_driftwood_bench',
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