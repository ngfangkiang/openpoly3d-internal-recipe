// Asset: sharpened_log_stakes | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Defensive timber barricade with whittled pale-wood stakes, hemp lashings, earthen berm,
// asymmetric left warning plaque, and right-side caged warning lantern with day/night glow.

export const meta = {
  id: 'sharpened_log_stakes',
  name: 'Sharpened Log Stakes',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'defensive_barricade', 'hazard_obstacle', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['barricade', 'stakes', 'defense', 'timber', 'medieval', 'trap', 'obstacle', 'fortification'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front hazard approach zone facing incoming attackers (+Z)',
    snap_left: 'Left crossbar end for chaining adjacent barricade segments',
    snap_right: 'Right crossbar end for chaining adjacent barricade segments',
    top_stack: 'Crossbar center mount for small banners, trophies, or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_timber',
      options: ['pine_timber', 'charred_oak', 'frost_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barricadeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.10,
      max: 2.10,
      step: 0.10
    },
    stakeCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 2
    },
    hasIronTipsAndLantern: {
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
      label: 'Fortified Pine Stakes',
      values: {
        colorway: 'pine_timber',
        accentColor: '',
        barricadeWidth: 1.60,
        stakeCount: 5,
        hasIronTipsAndLantern: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Survivalist Barrier',
      values: {
        colorway: 'charred_oak',
        accentColor: '',
        barricadeWidth: 1.10,
        stakeCount: 3,
        hasIronTipsAndLantern: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Siege Palisade',
      values: {
        colorway: 'pine_timber',
        accentColor: '',
        barricadeWidth: 2.10,
        stakeCount: 7,
        hasIronTipsAndLantern: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Watch Lantern Stakes',
      values: {
        colorway: 'charred_oak',
        accentColor: '#FF9E2C',
        barricadeWidth: 1.70,
        stakeCount: 5,
        hasIronTipsAndLantern: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Birch Spiked Line',
      values: {
        colorway: 'frost_birch',
        accentColor: '#00E5FF',
        barricadeWidth: 1.80,
        stakeCount: 7,
        hasIronTipsAndLantern: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'wooden_watchtower_post',
    'ironbound_supply_crate',
    'sandbag_bunker_wall',
    'camp_warning_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_timber', 'charred_oak', 'frost_birch'], 'pine_timber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barricadeWidth = clamp(options.barricadeWidth, 1.10, 2.10, 1.60);
  const rawStakes = clampInt(options.stakeCount, 3, 7, 5);
  const stakeCount = rawStakes % 2 === 0 ? rawStakes + 1 : rawStakes;
  const hasIronTipsAndLantern = options.hasIronTipsAndLantern !== undefined ? Boolean(options.hasIronTipsAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    barricadeWidth,
    stakeCount,
    hasIronTipsAndLantern,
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
    pine_timber: {
      bark: '#7A4E2D',
      heartwood: '#D9B07A',
      rope: '#C4A46B',
      soil: '#6E5640',
      rock: '#7B828C',
      iron: '#3A414A',
      brass: '#D4A24C',
      flame: '#FF9E2C'
    },
    charred_oak: {
      bark: '#4A3628',
      heartwood: '#B88D5E',
      rope: '#9E8558',
      soil: '#52443A',
      rock: '#636A73',
      iron: '#2E343D',
      brass: '#C99342',
      flame: '#FF6B2C'
    },
    frost_birch: {
      bark: '#B9B3A8',
      heartwood: '#E8D6B9',
      rope: '#B09D78',
      soil: '#788490',
      rock: '#8D98A4',
      iron: '#45505E',
      brass: '#D9B45B',
      flame: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_timber;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const barW = barricadeWidth * S;
  const bermH = 0.11 * S;
  const bermD = 0.74 * S;
  const crossbarY = 0.44 * S;
  const rCrossbar = 0.078 * S;
  const rSleeper = 0.062 * S;
  const rStake = 0.054 * S;
  const rTrestle = 0.056 * S;
  const rRope = 0.017 * S;
  const rPeg = 0.036 * S;
  const rLantern = 0.072 * S;
  const trestleX = barW * 0.41;
  const trestleSpreadZ = 0.25 * S;
  const stakeSpanX = barW * 0.36;
  const stakeTiltX = 0.56;
  const buttLen = (crossbarY - 0.03 * S) / Math.cos(stakeTiltX);
  const lanternPostH = 1.06 * S;
  const lanternX = trestleX + 0.075 * S;
  const lanternHangX = lanternX + 0.17 * S;
  const lanternY = lanternPostH - 0.23 * S;
  const plaqueX = -trestleX - 0.02 * S;
  const plaqueY = crossbarY * 0.62;
  const plaqueZ = trestleSpreadZ * 0.68 + 0.055 * S;

  const L = strictLayout({
    S, barW, bermH, bermD, crossbarY,
    rCrossbar, rSleeper, rStake, rTrestle, rRope, rPeg, rLantern,
    trestleX, trestleSpreadZ, stakeSpanX, stakeTiltX, buttLen,
    lanternPostH, lanternX, lanternHangX, lanternY,
    plaqueX, plaqueY, plaqueZ
  });

  const matBark = makeMat('mat_stake_bark', 'wood_natural', {
    color: pal.bark,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark',
    weathering: roleProfile.weatheringPreset
  });
  const matHeartwood = makeMat('mat_stake_heartwood', 'primary_surface', {
    color: pal.heartwood,
    roughness: 0.66,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matRope = makeMat('mat_stake_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.85,
    metalness: 0.01,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matSoil = makeMat('mat_stake_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matRock = makeMat('mat_stake_rock', 'stone_mineral', {
    color: pal.rock,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_stake_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_stake_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matGlass = makeMat('mat_stake_glass', 'glass_clear', {
    color: '#D6F0FF',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_stake_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_timber;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_stake_bark) matByName.mat_stake_bark.color.set(p.bark);
    if (matByName.mat_stake_heartwood) matByName.mat_stake_heartwood.color.set(p.heartwood);
    if (matByName.mat_stake_rope) matByName.mat_stake_rope.color.set(p.rope);
    if (matByName.mat_stake_soil) matByName.mat_stake_soil.color.set(p.soil);
    if (matByName.mat_stake_rock) matByName.mat_stake_rock.color.set(p.rock);
    if (matByName.mat_stake_iron) matByName.mat_stake_iron.color.set(p.iron);
    if (matByName.mat_stake_brass) matByName.mat_stake_brass.color.set(p.brass);
    if (matByName.mat_stake_flame) {
      matByName.mat_stake_flame.color.set(fHex);
      setDayEmissive(matByName.mat_stake_flame, fHex, 0.26);
      setNightEmissive(matByName.mat_stake_flame, fHex, 1.55);
    }
  });

  // 1. Earthen berm base & anchor boulders
  const bermGeo = makeRoundedBox(L.barW * 0.96, L.bermH, L.bermD, L.bermH * 0.42, 2, 2.25, 0.88);
  const bermMesh = markNamedPart(makeMesh('earthen_berm', bermGeo, matSoil));
  bermMesh.position.set(0, L.bermH * 0.5, -0.02 * S);
  animGroup.add(bermMesh);
  bermGeo.dispose();

  const rockSpecs = [
    [-L.barW * 0.42, 0.26 * S, 0.085 * S, 11],
    [-L.barW * 0.14, 0.30 * S, 0.072 * S, 23],
    [L.barW * 0.19, 0.28 * S, 0.078 * S, 37],
    [L.barW * 0.41, 0.22 * S, 0.088 * S, 51],
    [-L.barW * 0.26, -0.31 * S, 0.082 * S, 67],
    [L.barW * 0.24, -0.30 * S, 0.076 * S, 83]
  ];
  for (const [idx, spec] of rockSpecs.entries()) {
    const [rx, rz, rRock, rSeed] = spec;
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
      wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.4, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: rSeed
    })), 0.12);
    const rock = makeMesh(`anchor_rock_${idx + 1}`, rockGeo, matRock);
    rock.position.set(rx, rRock * 0.48 + 0.012 * S, rz);
    rock.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
    animGroup.add(rock);
    rockGeo.dispose();
  }

  // 2. Ground sleeper logs (front and rear)
  const sleeperHalf = L.barW * 0.46;
  const sleeperGeo = makeLatheProfile([
    [0, -sleeperHalf],
    [L.rSleeper * 0.84, -sleeperHalf],
    [L.rSleeper, -sleeperHalf + 0.024 * S],
    [L.rSleeper * 1.03, -sleeperHalf * 0.35],
    [L.rSleeper * 0.98, sleeperHalf * 0.35],
    [L.rSleeper, sleeperHalf - 0.024 * S],
    [L.rSleeper * 0.84, sleeperHalf],
    [0, sleeperHalf]
  ], 10);
  for (const [tag, sz] of [['front', 0.21 * S], ['rear', -0.24 * S]]) {
    const sleeper = markNamedPart(makeMesh(`sleeper_log_${tag}`, sleeperGeo, matBark));
    sleeper.rotation.z = -Math.PI * 0.5;
    sleeper.position.set(0, L.rSleeper + 0.015 * S, sz);
    animGroup.add(sleeper);
  }
  sleeperGeo.dispose();

  // 3. Main horizontal crossbar log + cut end-grain caps + iron bands
  const crossHalf = L.barW * 0.5;
  const crossbarGeo = makeLatheProfile([
    [0, -crossHalf],
    [L.rCrossbar * 0.86, -crossHalf],
    [L.rCrossbar, -crossHalf + 0.028 * S],
    [L.rCrossbar * 1.04, -crossHalf * 0.38],
    [L.rCrossbar * 0.97, 0],
    [L.rCrossbar * 1.03, crossHalf * 0.38],
    [L.rCrossbar, crossHalf - 0.028 * S],
    [L.rCrossbar * 0.86, crossHalf],
    [0, crossHalf]
  ], 12);
  const crossbarMesh = markNamedPart(makeMesh('main_crossbar_log', crossbarGeo, matBark));
  crossbarMesh.rotation.z = -Math.PI * 0.5;
  crossbarMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const endCapGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rCrossbar * 0.82, -0.008 * S],
    [L.rCrossbar * 0.80, 0.008 * S],
    [0, 0.008 * S]
  ], 10);
  const ironBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S],
    [L.rCrossbar + 0.012 * S, -0.024 * S],
    [L.rCrossbar + 0.014 * S, 0],
    [L.rCrossbar + 0.012 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 12), 0.14);
  for (const sx of [-1, 1]) {
    const endCap = makeMesh(`crossbar_endgrain_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matHeartwood);
    endCap.rotation.z = -Math.PI * 0.5;
    endCap.position.set(sx * (crossHalf + 0.003 * S), L.crossbarY, 0);
    animGroup.add(endCap);

    const endBand = makeMesh(`crossbar_iron_band_${sx > 0 ? 'l' : 'r'}`, ironBandGeo, matIron);
    endBand.rotation.z = -Math.PI * 0.5;
    endBand.position.set(sx * (crossHalf - 0.055 * S), L.crossbarY, 0);
    animGroup.add(endBand);
  }
  endCapGeo.dispose();
  ironBandGeo.dispose();

  // 4. A-frame trestle legs, rear diagonal braces & hammered ground pegs
  const pegGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.02 * S],
    [L.rPeg * 0.82, -0.02 * S],
    [L.rPeg * 1.04, 0.18 * S],
    [L.rPeg * 0.72, 0.22 * S],
    [0, 0.23 * S]
  ], 7)), 0.12);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'r' : 'l';
    const tx = sx * L.trestleX;
    const legF = makeStrutBetween(
      `trestle_leg_front_${sideTag}`,
      [tx, 0.02 * S, L.trestleSpreadZ],
      [tx, L.crossbarY + 0.075 * S, -0.02 * S],
      [L.rTrestle, L.rTrestle * 0.88],
      matBark,
      { embedA: 0.014 * S, embedB: 0.022 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(legF);

    const legB = makeStrutBetween(
      `trestle_leg_rear_${sideTag}`,
      [tx, 0.02 * S, -L.trestleSpreadZ],
      [tx, L.crossbarY + 0.075 * S, 0.02 * S],
      [L.rTrestle, L.rTrestle * 0.88],
      matBark,
      { embedA: 0.014 * S, embedB: 0.022 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(legB);

    const braceX = sx * (L.trestleX * 0.58);
    makeStrutBetween(
      `rear_brace_${sideTag}`,
      [braceX, 0.04 * S, -0.31 * S],
      [braceX, L.crossbarY - 0.01 * S, -0.01 * S],
      [L.rTrestle * 0.72, L.rTrestle * 0.66],
      matBark,
      { embedA: 0.016 * S, embedB: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const peg = makeMesh(`ground_peg_${sideTag}`, pegGeo, matHeartwood);
    peg.position.set(braceX, 0.025 * S, -0.33 * S);
    peg.rotation.set(-0.22, sx * 0.18, 0);
    animGroup.add(peg);

    const trestleLoopPts = [];
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      trestleLoopPts.push([
        tx + Math.cos(a) * (L.rTrestle * 1.38),
        L.crossbarY + Math.sin(a) * (L.rCrossbar * 1.18),
        Math.sin(a * 2) * 0.024 * S
      ]);
    }
    const trestleRopeGeo = makeTaperedTube(trestleLoopPts, L.rRope, 14, 7, { closed: true, profile: 'round' });
    animGroup.add(makeMesh(`trestle_lashing_${sideTag}`, trestleRopeGeo, matRope));
    trestleRopeGeo.dispose();
  }
  pegGeo.dispose();

  // 5. Row of sharpened angled log stakes + whittled pale heartwood tips + rope lashings + optional iron ferrules
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const ironCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S],
    [L.rStake * 1.14, -0.026 * S],
    [L.rStake * 1.16, 0],
    [L.rStake * 1.10, 0.026 * S],
    [0, 0.026 * S]
  ], 10), 0.14);

  for (let i = 0; i < stakeCount; i++) {
    const u = stakeCount > 1 ? (i / (stakeCount - 1)) * 2 - 1 : 0;
    const sxPos = u * L.stakeSpanX;
    const archBonus = (1 - Math.abs(u)) * 0.12 * S;
    const altStep = (i % 2 === 0 ? 0.055 : -0.035) * S;
    const upperBarkLen = 0.36 * S + archBonus + altStep;
    const tipLen = 0.24 * S + (i % 2 === 0 ? 0.03 * S : 0);
    const rLocal = L.rStake * (0.94 + rand() * 0.12);

    const stakeGrp = makeGroup(`log_stake_${i + 1}_grp`);
    stakeGrp.position.set(sxPos, L.crossbarY, L.rCrossbar * 0.62);
    stakeGrp.rotation.set(
      L.stakeTiltX + (rand() - 0.5) * 0.06,
      (rand() - 0.5) * 0.07,
      (rand() - 0.5) * 0.05
    );

    const shaftGeo = makeLatheProfile([
      [0, -L.buttLen],
      [rLocal * 0.90, -L.buttLen],
      [rLocal * 1.06, -L.buttLen * 0.45],
      [rLocal * 0.98, 0],
      [rLocal * 1.02, upperBarkLen * 0.55],
      [rLocal * 0.92, upperBarkLen],
      [0, upperBarkLen]
    ], 10);
    const shaftMesh = markNamedPart(makeMesh(`log_stake_shaft_${i + 1}`, shaftGeo, matBark));
    stakeGrp.add(shaftMesh);
    shaftGeo.dispose();

    const tipBaseY = upperBarkLen - 0.018 * S;
    const tipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, tipBaseY],
      [rLocal * 0.88, tipBaseY],
      [rLocal * 0.72, tipBaseY + tipLen * 0.34],
      [rLocal * 0.40, tipBaseY + tipLen * 0.72],
      [0.008 * S, tipBaseY + tipLen - 0.012 * S],
      [0, tipBaseY + tipLen]
    ], 7)), 0.16);
    const tipMesh = makeMesh(`log_stake_tip_${i + 1}`, tipGeo, matHeartwood);
    stakeGrp.add(tipMesh);
    tipGeo.dispose();

    if (hasIronTipsAndLantern) {
      const collar = makeMesh(`stake_iron_collar_${i + 1}`, ironCollarGeo, matIron);
      collar.position.set(0, upperBarkLen - 0.008 * S, 0);
      stakeGrp.add(collar);

      if (i % 2 === 0) {
        const capStart = tipBaseY + tipLen * 0.46;
        const capEnd = tipBaseY + tipLen + 0.032 * S;
        const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
          [0, capStart],
          [rLocal * 0.64, capStart],
          [rLocal * 0.44, capStart + (capEnd - capStart) * 0.45],
          [0.006 * S, capEnd - 0.008 * S],
          [0, capEnd]
        ], 6)), 0.20);
        stakeGrp.add(makeMesh(`stake_iron_spearcap_${i + 1}`, capGeo, matIron));
        capGeo.dispose();

        const rv = makeMesh(`stake_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(0, upperBarkLen - 0.008 * S, rLocal * 1.15);
        stakeGrp.add(rv);
      }
    }

    animGroup.add(stakeGrp);

    // Rope lashing wrapping stake to crossbar
    const lashPts = [];
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      lashPts.push([
        sxPos + Math.cos(a) * (rLocal + 0.018 * S),
        L.crossbarY + Math.sin(a) * (L.rCrossbar + 0.016 * S),
        0.022 * S + Math.sin(a) * (L.rCrossbar * 0.85)
      ]);
    }
    const lashGeo = makeTaperedTube(lashPts, L.rRope * 0.92, 14, 6, { closed: true, profile: 'round' });
    animGroup.add(makeMesh(`stake_lashing_${i + 1}`, lashGeo, matRope));
    lashGeo.dispose();
  }
  ironCollarGeo.dispose();

  // 6. Asymmetric Left Focal Accent: Warning Plaque mounted cleanly on left trestle front
  const plaqueW = 0.30 * S;
  const plaqueH = 0.16 * S;
  const plaqueD = 0.032 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.008 * S, 1, 2.8), 0.12);
  const plaqueMesh = markNamedPart(makeMesh('warning_plaque', plaqueGeo, matHeartwood));
  plaqueMesh.position.set(L.plaqueX, L.plaqueY, L.plaqueZ);
  plaqueMesh.rotation.set(-0.14, -0.10, 0.04);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  makeStrutBetween(
    'plaque_mount_bracket',
    [-L.trestleX, L.plaqueY + 0.01 * S, L.trestleSpreadZ * 0.56],
    [L.plaqueX, L.plaqueY, L.plaqueZ - plaqueD * 0.35],
    [0.018 * S, 0.016 * S],
    matIron,
    { embedA: 0.018 * S, embedB: 0.014 * S, radialSeg: 6, parent: animGroup }
  );

  for (const [rIdx, rxOff] of [[1, -plaqueW * 0.36], [2, plaqueW * 0.36]]) {
    const pRiv = makeMesh(`plaque_rivet_${rIdx}`, rivetGeo, matBrass);
    pRiv.position.set(L.plaqueX + rxOff, L.plaqueY + plaqueH * 0.28, L.plaqueZ + plaqueD * 0.52);
    animGroup.add(pRiv);
  }

  const matSignDecal = makeCanvasDecal('mat_stake_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6A832';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6A832';
    for (let cx = 20; cx < w - 24; cx += 28) {
      ctx2d.fillRect(cx, 16, 14, 10);
      ctx2d.fillRect(cx, h - 26, 14, 10);
    }
    ctx2d.fillStyle = '#FFF3D1';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HALT!', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('warning_plaque_decal', plaqueMesh, matSignDecal, [plaqueW * 0.86, plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Asymmetric Right Focal Accent (when hasIronTipsAndLantern): Tall Lantern Post + Caged Warning Lantern
  if (hasIronTipsAndLantern) {
    const postGeo = makeLatheProfile([
      [0, 0.015 * S],
      [L.rTrestle * 0.92, 0.015 * S],
      [L.rTrestle * 0.84, L.lanternPostH * 0.65],
      [L.rTrestle * 0.72, L.lanternPostH],
      [0, L.lanternPostH + 0.025 * S]
    ], 10);
    const lanternPost = markNamedPart(makeMesh('lantern_post', postGeo, matBark));
    lanternPost.position.set(L.lanternX, 0, -0.02 * S);
    animGroup.add(lanternPost);
    postGeo.dispose();

    makeStrutBetween(
      'lantern_post_collar_brace',
      [L.trestleX, L.crossbarY, 0],
      [L.lanternX, L.crossbarY, -0.02 * S],
      [0.026 * S, 0.026 * S],
      matIron,
      { embedA: 0.02 * S, embedB: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const armGeo = makeTaperedTube([
      [L.lanternX - 0.01 * S, L.lanternPostH - 0.06 * S, -0.02 * S],
      [L.lanternX + 0.07 * S, L.lanternPostH + 0.02 * S, 0.0],
      [L.lanternHangX, L.lanternPostH - 0.02 * S, 0.02 * S],
      [L.lanternHangX, L.lanternPostH - 0.095 * S, 0.02 * S]
    ], [0.018 * S, 0.016 * S, 0.014 * S, 0.012 * S], 14, 8, { profile: 'round' });
    animGroup.add(makeMesh('lantern_iron_hook', armGeo, matIron));
    armGeo.dispose();

    const ringMesh = makeMesh('lantern_hang_ring', new THREE.TorusGeometry(0.022 * S, 0.007 * S, 6, 12), matBrass);
    ringMesh.position.set(L.lanternHangX, L.lanternPostH - 0.115 * S, 0.02 * S);
    animGroup.add(ringMesh);

    const lanGrp = makeGroup('warning_lantern_grp');
    lanGrp.position.set(L.lanternHangX, L.lanternY, 0.02 * S);

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.055 * S],
      [L.rLantern * 1.18, 0.055 * S],
      [L.rLantern * 0.96, 0.095 * S],
      [L.rLantern * 0.36, 0.125 * S],
      [0, 0.13 * S]
    ], 8), 0.15);
    lanGrp.add(markNamedPart(makeMesh('lantern_cap', lanCapGeo, matIron)));
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.095 * S],
      [L.rLantern * 0.78, -0.095 * S],
      [L.rLantern * 1.08, -0.055 * S],
      [0, -0.055 * S]
    ], 8), 0.15);
    lanGrp.add(makeMesh('lantern_base', lanBaseGeo, matIron));
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, -0.052 * S],
      [L.rLantern * 0.78, -0.052 * S],
      [L.rLantern * 0.86, 0],
      [L.rLantern * 0.76, 0.052 * S],
      [0, 0.052 * S]
    ], 10);
    lanGrp.add(makeMesh('lantern_glass', lanGlassGeo, matGlass, false));
    lanGlassGeo.dispose();

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.036 * S],
      [L.rLantern * 0.34, -0.022 * S],
      [L.rLantern * 0.38, 0.006 * S],
      [L.rLantern * 0.18, 0.036 * S],
      [0, 0.048 * S]
    ], 7)), 0.12);
    lanGrp.add(markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false)));
    flameGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ca = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = Math.cos(ca) * L.rLantern * 0.94;
      const cz = Math.sin(ca) * L.rLantern * 0.94;
      makeStrutBetween(
        `lantern_cage_bar_${c + 1}`,
        [cx, -0.06 * S, cz],
        [cx, 0.06 * S, cz],
        0.008 * S,
        matBrass,
        { embedA: 0.008 * S, embedB: 0.008 * S, radialSeg: 6, parent: lanGrp }
      );
    }
    animGroup.add(lanGrp);
  }
  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0.45 * S, 0.46 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [-L.barW * 0.5, L.crossbarY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small'],
    provides: 'barricade_end'
  });
  addSocket('snap_right', animGroup, [L.barW * 0.5, L.crossbarY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small'],
    provides: 'barricade_end'
  });
  addSocket('top_stack', animGroup, [0, L.crossbarY + L.rCrossbar + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bermMesh, {
    name: 'col_barricade_base',
    type: 'box',
    parentNode: animGroup,
    pad: 0.02 * S,
    layer: 'prop'
  });
  addCollider({
    name: 'col_stakes_hazard',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.crossbarY + 0.14 * S, 0.12 * S],
    rot: [L.stakeTiltX, 0, 0],
    halfExtents: [L.barW * 0.46, 0.46 * S, 0.11 * S],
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