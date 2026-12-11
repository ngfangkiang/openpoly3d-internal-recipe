// Asset: quintain_rotating_target | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Grounded medieval jousting quintain with octagonal plinth, 360-deg rotary crossbar, heraldic shield & sandbag counterweight.
// Rig: rotary_mechanism (rotor_pivot -> rotor_offset) | alignMode: bottom-only | Vinyl Chibi Diorama PBR

export const meta = {
  id: 'quintain_rotating_target',
  name: 'Quintain Rotating Target',
  pack: 'medieval_kingdom',
  archetype: 'nature_structure',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_target', 'combat_training', 'customizable_colorway'],
  sceneTags: ['medieval', 'quintain', 'jousting', 'target', 'training', 'tournament', 'knight', 'rotary'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    target_impact: 'Front center of the heraldic jousting shield for lance impact sparks or status VFX',
    vfx_origin: 'Top of the rotary swivel hub for spin trails or training combo indicators',
    top_stack: 'Open stone plinth pad beside the post for stacking spare lances, helmets, or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_tournament',
      options: ['royal_tournament', 'iron_barrack', 'emerald_ranger']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 1.95,
      step: 0.05
    },
    hasPennantAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    spinAngleDeg: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -180,
      max: 180,
      step: 15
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
      label: 'Royal Tournament Quintain',
      values: {
        colorway: 'royal_tournament',
        accentColor: '',
        armSpan: 1.55,
        hasPennantAndLantern: true,
        spinAngleDeg: 0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Barrack Post',
      values: {
        colorway: 'iron_barrack',
        accentColor: '',
        armSpan: 1.20,
        hasPennantAndLantern: false,
        spinAngleDeg: 0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Jousting List Target',
      values: {
        colorway: 'royal_tournament',
        accentColor: '#FF9E2C',
        armSpan: 1.95,
        hasPennantAndLantern: true,
        spinAngleDeg: 30,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Yard',
      values: {
        colorway: 'emerald_ranger',
        accentColor: '#FF9E2C',
        armSpan: 1.60,
        hasPennantAndLantern: true,
        spinAngleDeg: -45,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Unadorned Heavy Arm',
      values: {
        colorway: 'iron_barrack',
        accentColor: '#2F6FD6',
        armSpan: 1.80,
        hasPennantAndLantern: false,
        spinAngleDeg: 60,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'medieval_jousting_lance_rack',
    'tournament_pavilion_tent',
    'wooden_archery_butt_target',
    'knight_training_straw_dummy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_tournament', 'iron_barrack', 'emerald_ranger'], 'royal_tournament');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armSpan = clamp(options.armSpan, 1.20, 1.95, 1.55);
  const hasPennantAndLantern = options.hasPennantAndLantern !== undefined ? Boolean(options.hasPennantAndLantern) : true;
  const spinAngleDeg = clamp(options.spinAngleDeg, -180, 180, 0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    armSpan,
    hasPennantAndLantern,
    spinAngleDeg,
    nightMode,
    scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    royal_tournament: {
      stone: '#808894',
      wood: '#9C6B3F',
      darkWood: '#6B4526',
      iron: '#3A414A',
      brass: '#D8A64A',
      cloth: '#C93B4B',
      clothAlt: '#FFF6E5',
      leather: '#6A4226',
      glow: '#FF9E2C'
    },
    iron_barrack: {
      stone: '#737B86',
      wood: '#825B3B',
      darkWood: '#523823',
      iron: '#343A44',
      brass: '#B89552',
      cloth: '#2F6FD6',
      clothAlt: '#E9EFF7',
      leather: '#5A3A24',
      glow: '#FFB347'
    },
    emerald_ranger: {
      stone: '#7D877E',
      wood: '#94673E',
      darkWood: '#5D3E24',
      iron: '#3C4449',
      brass: '#CFA24E',
      cloth: '#3B8C5A',
      clothAlt: '#FFF5DF',
      leather: '#6E4628',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_tournament;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPlinth = 0.58 * S;
  const plinthH = 0.11 * S;
  const rCurb = 0.44 * S;
  const curbH = 0.06 * S;
  const timberH = 0.085 * S;
  const timberW = 0.13 * S;
  const timberLen = 0.88 * S;
  const rPostBot = 0.118 * S;
  const rPostTop = 0.088 * S;
  const postH = 1.66 * S;
  const rotorY = plinthH + postH;
  const fullSpan = armSpan * S;
  const halfSpan = fullSpan * 0.5;
  const armH = 0.125 * S;
  const armD = 0.115 * S;
  const rHub = 0.125 * S;
  const hubH = 0.24 * S;
  const hubTopY = hubH * 0.52;
  const shieldW = 0.44 * S;
  const shieldH = 0.56 * S;
  const shieldD = 0.056 * S;
  const shieldX = halfSpan - 0.06 * S;
  const shieldZ = armD * 0.5 + 0.055 * S;
  const bagX = -(halfSpan - 0.08 * S);
  const chainDrop = 0.28 * S;
  const rBag = 0.115 * S;
  const bagH = 0.30 * S;
  const lanternX = -0.33 * S;
  const lanternZ = 0.24 * S;
  const bollardH = 0.36 * S;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, rPlinth, plinthH, rCurb, curbH, timberH, timberW, timberLen,
    rPostBot, rPostTop, postH, rotorY, fullSpan, halfSpan, armH, armD,
    rHub, hubH, hubTopY, shieldW, shieldH, shieldD, shieldX, shieldZ,
    bagX, chainDrop, rBag, bagH, lanternX, lanternZ, bollardH, smoothVal
  });

  const matStone = makeMat('mat_quintain_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_quintain_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_quintain_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood'
  });
  const matIron = makeMat('mat_quintain_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_quintain_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_quintain_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matLeather = makeMat('mat_quintain_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matGlass = makeMat('mat_quintain_glass', 'glass_clear', {
    color: '#DDF3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_quintain_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_tournament;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_quintain_stone) matByName.mat_quintain_stone.color.set(p.stone);
    if (matByName.mat_quintain_wood) matByName.mat_quintain_wood.color.set(p.wood);
    if (matByName.mat_quintain_dark_wood) matByName.mat_quintain_dark_wood.color.set(p.darkWood);
    if (matByName.mat_quintain_iron) matByName.mat_quintain_iron.color.set(p.iron);
    if (matByName.mat_quintain_brass) matByName.mat_quintain_brass.color.set(p.brass);
    if (matByName.mat_quintain_cloth) matByName.mat_quintain_cloth.color.set(p.cloth);
    if (matByName.mat_quintain_leather) matByName.mat_quintain_leather.color.set(p.leather);
    if (matByName.mat_quintain_glow) {
      matByName.mat_quintain_glow.color.set(gHex);
      setDayEmissive(matByName.mat_quintain_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_quintain_glow, gHex, 1.45);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinth), L.plinthH, 0.018 * S,
    { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2 }
  ));
  const plinthMesh = markNamedPart(makeMesh('quintain_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rCurb), L.curbH, 0.014 * S,
    { axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2 }
  ));
  const curbMesh = markNamedPart(makeMesh('quintain_upper_curb', curbGeo, matStone));
  curbMesh.position.set(0, L.plinthH + L.curbH * 0.45, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const timberXGeo = makeRoundedBox(L.timberLen, L.timberH, L.timberW, 0.014 * S, 2, L.smoothVal);
  const timberX = markNamedPart(makeMesh('quintain_cross_timber_x', timberXGeo, matDarkWood));
  timberX.position.set(0, L.plinthH + L.curbH + L.timberH * 0.36, 0);
  animGroup.add(timberX);
  timberXGeo.dispose();

  const timberZGeo = makeRoundedBox(L.timberW - 0.012 * S, L.timberH - 0.012 * S, L.timberLen, 0.014 * S, 2, L.smoothVal);
  const timberZ = markNamedPart(makeMesh('quintain_cross_timber_z', timberZGeo, matDarkWood));
  timberZ.position.set(0, L.plinthH + L.curbH + L.timberH * 0.42, 0);
  animGroup.add(timberZ);
  timberZGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPostBot * 1.12, 0],
    [L.rPostBot * 1.08, 0.14 * S],
    [L.rPostBot, 0.24 * S],
    [L.rPostTop * 1.04, L.postH - 0.12 * S],
    [L.rPostTop, L.postH],
    [L.rPostTop * 0.65, L.postH + 0.08 * S],
    [0, L.postH + 0.08 * S]
  ], 16);
  const postMesh = markNamedPart(makeMesh('quintain_main_post', postGeo, matWood));
  postMesh.position.set(0, L.plinthH - 0.02 * S, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.072 * S, 0.085 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const braceYTop = L.plinthH + L.curbH + 0.56 * S;
  const braceYBot = L.plinthH + L.curbH + L.timberH * 0.55;
  const braceDirs = [
    ['px', 1, 0],
    ['nx', -1, 0],
    ['pz', 0, 1],
    ['nz', 0, -1]
  ];
  for (const [tag, dx, dz] of braceDirs) {
    const pFoot = [dx * 0.34 * S, braceYBot, dz * 0.34 * S];
    const pTop = [dx * (L.rPostBot * 0.72), braceYTop, dz * (L.rPostBot * 0.72)];
    makeStrutBetween(`quintain_brace_${tag}`, pFoot, pTop, [0.036 * S, 0.032 * S], matWood, {
      embed: 0.025 * S,
      radialSeg: 8,
      parent: animGroup
    });

    const shoe = makeMesh(`quintain_brace_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(dx * 0.37 * S, braceYBot + 0.012 * S, dz * 0.37 * S);
    animGroup.add(shoe);

    const bolt = makeMesh(`quintain_brace_bolt_${tag}`, rivetGeo, matBrass);
    bolt.position.set(dx * 0.37 * S, braceYBot + 0.052 * S, dz * 0.37 * S);
    animGroup.add(bolt);
  }
  shoeGeo.dispose();

  for (const [bIdx, by, br] of [[1, L.plinthH + 0.62 * S, L.rPostBot * 0.99], [2, L.plinthH + 1.24 * S, L.rPostTop * 1.08]]) {
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.028 * S],
      [br + 0.014 * S, -0.028 * S],
      [br + 0.018 * S, 0],
      [br + 0.014 * S, 0.028 * S],
      [0, 0.028 * S]
    ], 16));
    const bandMesh = makeMesh(`quintain_post_band_${bIdx}`, bandGeo, matIron);
    bandMesh.position.set(0, by, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    for (let r = 0; r < 4; r++) {
      const ang = (r / 4) * Math.PI * 2 + Math.PI / 4;
      const rv = makeMesh(`quintain_band_${bIdx}_rivet_${r}`, rivetGeo, matBrass);
      rv.position.set(Math.cos(ang) * (br + 0.018 * S), by, Math.sin(ang) * (br + 0.018 * S));
      animGroup.add(rv);
    }
  }

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.065 * S],
    [L.rPostTop + 0.026 * S, -0.065 * S],
    [L.rPostTop + 0.042 * S, -0.025 * S],
    [L.rPostTop + 0.046 * S, 0.015 * S],
    [L.rPostTop + 0.032 * S, 0.045 * S],
    [0, 0.045 * S]
  ], 18));
  const collarMesh = markNamedPart(makeMesh('quintain_bearing_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.rotorY - 0.105 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  if (hasPennantAndLantern) {
    const bollardGeo = makeLatheProfile([
      [0, 0],
      [0.072 * S, 0],
      [0.064 * S, L.bollardH * 0.72],
      [0.078 * S, L.bollardH * 0.88],
      [0.060 * S, L.bollardH],
      [0, L.bollardH]
    ], 12);
    const bollard = markNamedPart(makeMesh('quintain_lantern_bollard', bollardGeo, matDarkWood));
    bollard.position.set(L.lanternX, L.plinthH - 0.015 * S, L.lanternZ);
    animGroup.add(bollard);
    bollardGeo.dispose();

    const lanternBaseY = L.plinthH + L.bollardH - 0.015 * S;
    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.078 * S, 0],
      [0.084 * S, 0.028 * S],
      [0.068 * S, 0.045 * S],
      [0, 0.045 * S]
    ], 12));
    const lanBase = makeMesh('quintain_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(L.lanternX, lanternBaseY, L.lanternZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.066 * S, 0.145 * S],
      [0, 0.145 * S]
    ], 8);
    const lanGlass = markNamedPart(makeMesh('quintain_lantern_glass', lanGlassGeo, matGlass, false));
    lanGlass.position.set(L.lanternX, lanternBaseY + 0.040 * S, L.lanternZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0.012 * S],
      [0.028 * S, 0.048 * S],
      [0.014 * S, 0.095 * S],
      [0, 0.115 * S]
    ], 10);
    const lanCore = markNamedPart(makeMesh('quintain_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(L.lanternX, lanternBaseY + 0.052 * S, L.lanternZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.092 * S, 0],
      [0.086 * S, 0.024 * S],
      [0.044 * S, 0.088 * S],
      [0.018 * S, 0.105 * S],
      [0, 0.112 * S]
    ], 12));
    const lanCap = makeMesh('quintain_lantern_cap', lanCapGeo, matBrass);
    lanCap.position.set(L.lanternX, lanternBaseY + 0.180 * S, L.lanternZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    for (let p = 0; p < 4; p++) {
      const pa = (p / 4) * Math.PI * 2 + Math.PI / 4;
      makeStrutBetween(
        `quintain_lantern_rib_${p}`,
        [L.lanternX + Math.cos(pa) * 0.062 * S, lanternBaseY + 0.036 * S, L.lanternZ + Math.sin(pa) * 0.062 * S],
        [L.lanternX + Math.cos(pa) * 0.072 * S, lanternBaseY + 0.186 * S, L.lanternZ + Math.sin(pa) * 0.072 * S],
        0.008 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const lanRing = makeMesh('quintain_lantern_ring', new THREE.TorusGeometry(0.026 * S, 0.006 * S, 6, 12), matBrass);
    lanRing.position.set(L.lanternX, lanternBaseY + 0.308 * S, L.lanternZ);
    animGroup.add(lanRing);
  }

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'quintain_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));
  const spinRad = THREE.MathUtils.degToRad(spinAngleDeg);
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_offset', { rot: [0, spinRad, 0] });

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.hubH * 0.48],
    [L.rHub * 0.94, -L.hubH * 0.48],
    [L.rHub, -L.hubH * 0.30],
    [L.rHub * 1.04, 0],
    [L.rHub, L.hubH * 0.32],
    [L.rHub * 0.88, L.hubH * 0.50],
    [0, L.hubH * 0.52]
  ], 18));
  const hubMesh = markNamedPart(makeMesh('quintain_swivel_hub', hubGeo, matIron));
  rotorOffset.add(hubMesh);
  hubGeo.dispose();

  const hubCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHub * 0.82, 0],
    [L.rHub * 0.72, 0.042 * S],
    [L.rHub * 0.35, 0.068 * S],
    [0, 0.074 * S]
  ], 16));
  const hubCap = makeMesh('quintain_hub_cap', hubCapGeo, matBrass);
  hubCap.position.set(0, L.hubH * 0.48, 0);
  rotorOffset.add(hubCap);
  hubCapGeo.dispose();

  const armGeo = makeRoundedBox(L.fullSpan, L.armH, L.armD, 0.018 * S, 2, L.smoothVal);
  const armMesh = markNamedPart(makeMesh('quintain_crossbar', armGeo, matWood));
  rotorOffset.add(armMesh);
  armGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.armH + 0.018 * S, L.armD + 0.018 * S, 0.014 * S, 1, 2.8));
  for (const [sideTag, sx] of [['r', 1], ['l', -1]]) {
    const cap = makeMesh(`quintain_arm_cap_${sideTag}`, endCapGeo, matIron);
    cap.position.set(sx * (L.halfSpan - 0.036 * S), 0, 0);
    rotorOffset.add(cap);

    makeStrutBetween(
      `quintain_arm_gusset_${sideTag}`,
      [sx * (L.rHub * 0.78), -L.hubH * 0.36, 0],
      [sx * (L.halfSpan * 0.42), -L.armH * 0.42, 0],
      0.018 * S,
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: rotorOffset }
    );
  }
  endCapGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.09 * S, 0.012 * S, 1, 2.8));
  const shieldBracket = markNamedPart(makeMesh('quintain_shield_bracket', bracketGeo, matIron));
  shieldBracket.position.set(L.shieldX, 0, L.armD * 0.5 + 0.025 * S);
  rotorOffset.add(shieldBracket);
  bracketGeo.dispose();

  const shieldPts = [
    [-L.shieldW * 0.48, L.shieldH * 0.48],
    [0, L.shieldH * 0.52],
    [L.shieldW * 0.48, L.shieldH * 0.48],
    [L.shieldW * 0.46, 0.04 * S],
    [L.shieldW * 0.30, -L.shieldH * 0.28],
    [0, -L.shieldH * 0.50],
    [-L.shieldW * 0.30, -L.shieldH * 0.28],
    [-L.shieldW * 0.46, 0.04 * S]
  ];
  const shieldRimPts = shieldPts.map(([px, py]) => [px * 1.07, py * 1.06]);

  const shieldRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    shieldRimPts, L.shieldD * 0.72, 0.012 * S,
    { axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2 }
  ));
  const shieldRim = markNamedPart(makeMesh('quintain_shield_rim', shieldRimGeo, matIron));
  shieldRim.position.set(L.shieldX, 0, L.shieldZ - 0.012 * S);
  rotorOffset.add(shieldRim);
  shieldRimGeo.dispose();

  const shieldBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    shieldPts, L.shieldD, 0.014 * S,
    { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const shieldBody = markNamedPart(makeMesh('quintain_shield_body', shieldBodyGeo, matDarkWood));
  shieldBody.position.set(L.shieldX, 0, L.shieldZ + 0.008 * S);
  rotorOffset.add(shieldBody);
  shieldBodyGeo.dispose();

  const matShieldDecal = makeCanvasDecal('mat_quintain_shield_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.clothAlt,
      primaryColor: pal.cloth,
      accentColor: pal.brass
    });
    const cx = w * 0.5;
    const cy = h * 0.46;
    const rings = [
      [w * 0.34, pal.cloth],
      [w * 0.24, pal.clothAlt],
      [w * 0.14, pal.brass]
    ];
    for (const [rad, col] of rings) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.strokeStyle = col;
      ctx2d.lineWidth = 14;
      ctx2d.stroke();
    }
  }, { width: 512, height: 512, roughness: 0.48, metalness: 0.08 });

  mountSurfaceDecal('quintain_shield_crest', shieldBody, matShieldDecal, [L.shieldW * 0.80, L.shieldH * 0.76], {
    face: '+z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.005 * S,
    parent: rotorOffset
  });

  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.062 * S, 0.018 * S],
    [0.044 * S, 0.044 * S],
    [0.020 * S, 0.062 * S],
    [0, 0.068 * S]
  ], 16));
  const shieldBoss = markNamedPart(makeMesh('quintain_shield_boss', bossGeo, matBrass));
  shieldBoss.rotation.x = Math.PI / 2;
  shieldBoss.position.set(L.shieldX, 0.02 * S, L.shieldZ + L.shieldD * 0.5 + 0.010 * S);
  rotorOffset.add(shieldBoss);
  bossGeo.dispose();

  const bossRingGeo = new THREE.TorusGeometry(0.052 * S, 0.009 * S, 8, 18);
  const bossRing = makeMesh('quintain_target_ring_glow', bossRingGeo, matGlow, false);
  bossRing.position.set(L.shieldX, 0.02 * S, L.shieldZ + L.shieldD * 0.5 + 0.028 * S);
  rotorOffset.add(bossRing);
  bossRingGeo.dispose();

  const shieldRivets = [
    [-L.shieldW * 0.38, L.shieldH * 0.40],
    [L.shieldW * 0.38, L.shieldH * 0.40],
    [-L.shieldW * 0.38, 0.02 * S],
    [L.shieldW * 0.38, 0.02 * S],
    [0, -L.shieldH * 0.40]
  ];
  for (const [ri, [rx, ry]] of shieldRivets.entries()) {
    const sr = makeMesh(`quintain_shield_rivet_${ri}`, rivetGeo, matBrass);
    sr.position.set(L.shieldX + rx, ry, L.shieldZ + L.shieldD * 0.5 + 0.014 * S);
    rotorOffset.add(sr);
  }

  const backBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW * 0.72, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  for (const [bi, by] of [[1, 0.14 * S], [2, -0.14 * S]]) {
    const bar = makeMesh(`quintain_shield_backbar_${bi}`, backBarGeo, matIron);
    bar.position.set(L.shieldX, by, L.shieldZ - L.shieldD * 0.5 - 0.014 * S);
    rotorOffset.add(bar);
  }
  backBarGeo.dispose();

  const strapGeo = makeTaperedTube([
    [L.shieldX - 0.10 * S, 0.08 * S, L.shieldZ - L.shieldD * 0.5 - 0.010 * S],
    [L.shieldX - 0.10 * S, 0.00, L.shieldZ - L.shieldD * 0.5 - 0.056 * S],
    [L.shieldX - 0.10 * S, -0.08 * S, L.shieldZ - L.shieldD * 0.5 - 0.010 * S]
  ], 0.014 * S, 10, 6, { profile: 'strap', aspect: 0.45 });
  const shieldStrap = makeMesh('quintain_shield_back_strap', strapGeo, matLeather);
  rotorOffset.add(shieldStrap);
  strapGeo.dispose();

  const eyeRingGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 8, 14);
  const chainHook = markNamedPart(makeMesh('quintain_chain_hook', eyeRingGeo, matIron));
  chainHook.position.set(L.bagX, -L.armH * 0.5 - 0.014 * S, 0);
  rotorOffset.add(chainHook);

  const linkGeo = new THREE.TorusGeometry(0.034 * S, 0.010 * S, 7, 12);
  const linkStep = 0.056 * S;
  for (let i = 0; i < 4; i++) {
    const link = makeMesh(`quintain_chain_link_${i + 1}`, linkGeo, matIron);
    link.position.set(L.bagX, -L.armH * 0.5 - 0.055 * S - i * linkStep, 0);
    link.rotation.y = (i % 2) * (Math.PI / 2);
    rotorOffset.add(link);
  }
  eyeRingGeo.dispose();
  linkGeo.dispose();

  const bagTopY = -L.armH * 0.5 - L.chainDrop;
  const bagGeo = makeLatheProfile([
    [0, 0.055 * S],
    [0.052 * S, 0.050 * S],
    [0.036 * S, 0.015 * S],
    [0.048 * S, -0.015 * S],
    [L.rBag * 0.84, -0.075 * S],
    [L.rBag, -L.bagH * 0.52],
    [L.rBag * 0.96, -L.bagH * 0.78],
    [L.rBag * 0.62, -L.bagH * 0.95],
    [0, -L.bagH]
  ], 16);
  const bagMesh = markNamedPart(makeMesh('quintain_sandbag_body', bagGeo, matLeather));
  bagMesh.position.set(L.bagX, bagTopY, 0);
  bagMesh.rotation.z = (rand() - 0.5) * 0.06;
  rotorOffset.add(bagMesh);
  bagGeo.dispose();

  const cinchGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [0.046 * S, -0.016 * S],
    [0.050 * S, 0],
    [0.046 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 14));
  const bagCinch = makeMesh('quintain_sandbag_cinch', cinchGeo, matBrass);
  bagCinch.position.set(L.bagX, bagTopY + 0.012 * S, 0);
  rotorOffset.add(bagCinch);
  cinchGeo.dispose();

  const bagStudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S],
    [0.036 * S, -0.020 * S],
    [0.048 * S, 0.008 * S],
    [0, 0.014 * S]
  ], 12));
  const bagStud = makeMesh('quintain_sandbag_weight', bagStudGeo, matIron);
  bagStud.position.set(L.bagX, bagTopY - L.bagH + 0.012 * S, 0);
  rotorOffset.add(bagStud);
  bagStudGeo.dispose();

  if (hasPennantAndLantern) {
    const mastH = 0.58 * S;
    const mastGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.020 * S, mastH * 0.82],
      [0.034 * S, mastH * 0.88],
      [0.046 * S, mastH * 0.95],
      [0.028 * S, mastH * 1.02],
      [0, mastH * 1.06]
    ], 12);
    const mast = markNamedPart(makeMesh('quintain_pennant_mast', mastGeo, matBrass));
    mast.position.set(0, L.hubTopY + 0.03 * S, 0);
    rotorOffset.add(mast);
    mastGeo.dispose();

    const flagGeo = makeSubdividedSheet(0.46 * S, 0.22 * S, 0.010 * S, {
      segX: 10,
      segY: 4,
      topWidthRatio: 1.0,
      bottomWidthRatio: 0.72,
      curveZ: 0.055 * S,
      pleatAmp: 0.014 * S,
      pleatCount: 2,
      centered: false
    });
    const flagMesh = markNamedPart(makeMesh('quintain_tournament_pennant', flagGeo, matCloth));
    flagMesh.receiveShadow = false;
    flagMesh.position.set(-0.24 * S, L.hubTopY + mastH * 0.82, 0);
    flagMesh.rotation.y = 0.14;
    rotorOffset.add(flagMesh);
    flagGeo.dispose();

    const flagRingGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 6, 12);
    for (const [fi, fy] of [[1, 0.78], [2, 0.48]]) {
      const fRing = makeMesh(`quintain_pennant_ring_${fi}`, flagRingGeo, matBrass);
      fRing.rotation.x = Math.PI / 2;
      fRing.position.set(0, L.hubTopY + mastH * fy, 0);
      rotorOffset.add(fRing);
    }
    flagRingGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('target_impact', rotorOffset, [L.shieldX, 0.02 * S, L.shieldZ + L.shieldD * 0.5 + 0.035 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('vfx_origin', rotorOffset, [0, L.hubTopY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0.34 * S, L.plinthH, 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_quintain_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.plinthH + L.curbH + L.timberH) * 0.5, 0],
    halfExtents: [L.rPlinth * 0.94, (L.plinthH + L.curbH + L.timberH) * 0.5, L.rPlinth * 0.94],
    layer: 'prop'
  });
  addCollider({
    name: 'col_quintain_post',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.plinthH + L.postH * 0.5, 0],
    radius: L.rPostBot * 1.15,
    height: L.postH,
    axis: 'y',
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_quintain_arm',
    type: 'box',
    parentNode: rotorOffset,
    center: [0, -0.06 * S, 0.06 * S],
    halfExtents: [L.halfSpan + 0.14 * S, 0.34 * S, 0.22 * S],
    layer: 'mechanism'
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