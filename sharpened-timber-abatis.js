// Asset: sharpened_timber_abatis | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m sharpened timber abatis barricade with A-frame trestles, dual-rank stakes, rope lashings, iron collars & warning lantern.
export const meta = {
  id: 'sharpened_timber_abatis',
  name: 'Sharpened Timber Abatis',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'defensive_barricade', 'customizable_colorway'],
  sceneTags: ['abatis', 'barricade', 'timber', 'stakes', 'fence', 'fortification', 'medieval', 'defense'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular barricade snap seam at x = -1.0m',
    snap_right: 'Right 2.0m modular barricade snap seam at x = +1.0m',
    top_stack: 'Center spine beam mount for banners, torches, or tactical signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charred_oak',
      options: ['charred_oak', 'pine_palisade', 'mossy_timber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barricadeHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.10,
      max: 1.60,
      step: 0.10
    },
    stakeCount: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 1
    },
    hasIronReinforcement: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWarningLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Charred Oak Abatis',
      values: {
        colorway: 'charred_oak',
        accentColor: '',
        barricadeHeight: 1.35,
        stakeCount: 7,
        hasIronReinforcement: true,
        hasWarningLantern: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Field Pine Barricade',
      values: {
        colorway: 'pine_palisade',
        accentColor: '',
        barricadeHeight: 1.10,
        stakeCount: 5,
        hasIronReinforcement: false,
        hasWarningLantern: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Heavy Siege Abatis',
      values: {
        colorway: 'charred_oak',
        accentColor: '',
        barricadeHeight: 1.60,
        stakeCount: 9,
        hasIronReinforcement: true,
        hasWarningLantern: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Watch Abatis',
      values: {
        colorway: 'charred_oak',
        accentColor: '#FF9E2C',
        barricadeHeight: 1.40,
        stakeCount: 7,
        hasIronReinforcement: true,
        hasWarningLantern: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Mossy Border Stakes',
      values: {
        colorway: 'mossy_timber',
        accentColor: '#3FB950',
        barricadeHeight: 1.25,
        stakeCount: 6,
        hasIronReinforcement: true,
        hasWarningLantern: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'timber_palisade_wall',
    'wooden_watchtower_post',
    'iron_spiked_cheval_de_frise',
    'sandbag_field_bunker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['charred_oak', 'pine_palisade', 'mossy_timber'], 'charred_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barricadeHeight = clamp(options.barricadeHeight, 1.10, 1.60, 1.35);
  const stakeCount = clampInt(options.stakeCount, 5, 9, 7);
  const hasIronReinforcement = options.hasIronReinforcement !== undefined ? Boolean(options.hasIronReinforcement) : true;
  const hasWarningLantern = options.hasWarningLantern !== undefined ? Boolean(options.hasWarningLantern) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barricadeHeight, stakeCount,
    hasIronReinforcement, hasWarningLantern, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    charred_oak: {
      bark: '#5E4028',
      tip: '#C9A172',
      rope: '#B89B6A',
      stone: '#737B86',
      iron: '#3A414A',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    pine_palisade: {
      bark: '#8C6239',
      tip: '#DFC191',
      rope: '#C4A878',
      stone: '#838991',
      iron: '#454D57',
      brass: '#C99B49',
      glow: '#FFAE42'
    },
    mossy_timber: {
      bark: '#524938',
      tip: '#B49A74',
      rope: '#8D8668',
      stone: '#5E6E64',
      iron: '#343B42',
      brass: '#B89852',
      glow: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.charred_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    wallW: 2.0,
    barricadeH: barricadeHeight,
    stakeCount,
    sillH: 0.14,
    sillD: 0.15,
    frontSillZ: 0.32,
    rearSillZ: -0.34,
    spineY: barricadeHeight * 0.44,
    spineZ: -0.02,
    spineH: 0.17,
    spineD: 0.17,
    upperRailY: barricadeHeight * 0.44 + 0.24,
    upperRailZ: -0.16,
    trestleSpanX: 0.74,
    stakeSpanX: 1.66,
    rStake: 0.056,
    rLowerStake: 0.044,
    rRope: 0.022,
    rRivet: 0.011,
    rLantern: 0.072,
    hasIronReinforcement,
    hasWarningLantern
  });

  const aoRange = [0, L.barricadeH + 0.20];
  const matBark = makeMat('mat_abatis_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset,
    aoYRange: aoRange
  });
  const matTip = makeMat('mat_abatis_tip', 'wood_natural', {
    color: pal.tip, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'wood', aoYRange: aoRange
  });
  const matRope = makeMat('mat_abatis_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', aoYRange: aoRange
  });
  const matStone = makeMat('mat_abatis_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone', aoYRange: [0, 0.45]
  });
  const matIron = makeMat('mat_abatis_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', aoYRange: aoRange
  });
  const matBrass = makeMat('mat_abatis_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_abatis_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_abatis_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charred_oak;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_abatis_bark) matByName.mat_abatis_bark.color.set(p.bark);
    if (matByName.mat_abatis_tip) matByName.mat_abatis_tip.color.set(p.tip);
    if (matByName.mat_abatis_rope) matByName.mat_abatis_rope.color.set(p.rope);
    if (matByName.mat_abatis_stone) matByName.mat_abatis_stone.color.set(p.stone);
    if (matByName.mat_abatis_iron) matByName.mat_abatis_iron.color.set(p.iron);
    if (matByName.mat_abatis_brass) matByName.mat_abatis_brass.color.set(p.brass);
    if (matByName.mat_abatis_glow) {
      matByName.mat_abatis_glow.color.set(g);
      setDayEmissive(matByName.mat_abatis_glow, g, 0.22);
      setNightEmissive(matByName.mat_abatis_glow, g, 1.55);
    }
  });

  // 1. Primary 2.000m Mating Sill Timbers & Spine Beam (flat x = ±1.000m)
  const sillGeo = makeRoundedBox(L.wallW, L.sillH, L.sillD, 0.018, {
    segments: 2, smoothness: 2.45, flatAxes: ['x']
  });
  const sillFront = markNamedPart(makeMesh('abatis_sill_front', sillGeo, matBark));
  sillFront.position.set(0, L.sillH * 0.5, L.frontSillZ);
  animGroup.add(sillFront);

  const sillRear = markNamedPart(makeMesh('abatis_sill_rear', sillGeo, matBark));
  sillRear.position.set(0, L.sillH * 0.5, L.rearSillZ);
  animGroup.add(sillRear);
  sillGeo.dispose();

  const spineGeo = makeRoundedBox(L.wallW, L.spineH, L.spineD, 0.028, {
    segments: 2, smoothness: 2.35, flatAxes: ['x']
  });
  const spineBeam = markNamedPart(makeMesh('abatis_spine_beam', spineGeo, matBark));
  spineBeam.position.set(0, L.spineY, L.spineZ);
  animGroup.add(spineBeam);
  spineGeo.dispose();

  const upperRailGeo = makeRoundedBox(L.wallW - 0.08, 0.095, 0.095, 0.016, 2, 2.45);
  const upperRail = markNamedPart(makeMesh('abatis_upper_rail', upperRailGeo, matBark));
  upperRail.position.set(0, L.upperRailY, L.upperRailZ);
  animGroup.add(upperRail);
  upperRailGeo.dispose();

  // 2. Three Heavy A-Frame Timber Trestles & Ground Cross-Ties
  const tieGeo = makeRoundedBox(0.125, L.sillH - 0.02, L.frontSillZ - L.rearSillZ - 0.06, 0.014, 1, 2.5);
  const trestleXs = [-L.trestleSpanX, 0, L.trestleSpanX];
  for (let i = 0; i < trestleXs.length; i++) {
    const tx = trestleXs[i];
    const idx = i + 1;
    const tie = makeMesh(`trestle_tie_${idx}`, tieGeo, matBark);
    tie.position.set(tx, (L.sillH - 0.02) * 0.5, (L.frontSillZ + L.rearSillZ) * 0.5);
    animGroup.add(tie);

    makeStrutBetween(
      `trestle_leg_front_${idx}`,
      [tx, 0.08, L.frontSillZ],
      [tx, L.spineY, L.spineZ],
      [0.060, 0.052], matBark, { embed: 0.025, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `trestle_leg_rear_${idx}`,
      [tx, 0.08, L.rearSillZ],
      [tx, L.upperRailY, L.upperRailZ],
      [0.062, 0.052], matBark, { embed: 0.025, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `trestle_brace_mid_${idx}`,
      [tx, L.spineY, L.upperRailZ - 0.04],
      [tx, L.spineY, L.spineZ],
      [0.042, 0.042], matBark, { embed: 0.022, radialSeg: 8, parent: animGroup }
    );
  }
  tieGeo.dispose();

  // 3. Sharpened Timber Stakes (Primary Upper Rank + Staggered Lower Anti-Cavalry Rank)
  const upVec = new THREE.Vector3(0, 1, 0);
  const buildStakePair = (prefix, pStartArr, pEndArr, rBase, addCollar) => {
    const pA = new THREE.Vector3(pStartArr[0], pStartArr[1], pStartArr[2]);
    const pB = new THREE.Vector3(pEndArr[0], pEndArr[1], pEndArr[2]);
    const delta = new THREE.Vector3().subVectors(pB, pA);
    const totalLen = delta.length();
    const dir = delta.clone().normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(upVec, dir);

    const shaftLen = totalLen * 0.74;
    const tipStart = totalLen * 0.70;
    const tipLen = totalLen - tipStart;

    const shaftGeo = makeLatheProfile([
      [0, 0],
      [rBase * 1.06, 0.02],
      [rBase * 1.02, shaftLen * 0.35],
      [rBase * 0.94, shaftLen * 0.78],
      [rBase * 0.84, shaftLen],
      [0, shaftLen]
    ], 8);
    const shaftMesh = makeMesh(`${prefix}_shaft`, shaftGeo, matBark);
    shaftMesh.position.copy(pA);
    shaftMesh.quaternion.copy(quat);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const rawTipGeo = makeLatheProfile([
      [0, 0],
      [rBase * 0.86, 0.012],
      [rBase * 0.72, tipLen * 0.36],
      [rBase * 0.36, tipLen * 0.76],
      [0.008, tipLen * 0.98],
      [0, tipLen]
    ], 6);
    const tipGeo = bakeConvexEdgeHighlight(makeFaceted(rawTipGeo), 0.16, 0.28);
    const tipPos = pA.clone().addScaledVector(dir, tipStart);
    const tipMesh = makeMesh(`${prefix}_tip`, tipGeo, matTip);
    tipMesh.position.copy(tipPos);
    tipMesh.quaternion.copy(quat);
    animGroup.add(tipMesh);
    tipGeo.dispose();

    if (addCollar) {
      const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [rBase * 0.94, 0.005],
        [rBase * 0.96, 0.055],
        [rBase * 0.88, 0.062],
        [0, 0.065]
      ], 8));
      const collarPos = pA.clone().addScaledVector(dir, tipStart - 0.025);
      const collarMesh = makeMesh(`${prefix}_collar`, collarGeo, matIron);
      collarMesh.position.copy(collarPos);
      collarMesh.quaternion.copy(quat);
      animGroup.add(collarMesh);
      collarGeo.dispose();
    }
  };

  const ropeGeo = new THREE.TorusGeometry(0.115, L.rRope, 6, 12);
  for (let i = 0; i < L.stakeCount; i++) {
    const t = L.stakeCount === 1 ? 0.5 : i / (L.stakeCount - 1);
    const sx = -L.stakeSpanX * 0.5 + t * L.stakeSpanX;
    const jx = (rand() - 0.5) * 0.024;
    const tipY = L.barricadeH + (rand() - 0.5) * 0.14;
    const tipZ = 0.62 + (rand() - 0.5) * 0.10;
    const endX = clamp(sx + jx + (rand() - 0.5) * 0.04, -0.88, 0.88, sx);
    const rLog = L.rStake * (0.94 + rand() * 0.14);

    buildStakePair(
      `stake_main_${i + 1}`,
      [sx + jx, 0.075, L.rearSillZ],
      [endX, tipY, tipZ],
      rLog,
      L.hasIronReinforcement
    );

    // Braided rope lashing binding each stake to the main spine beam
    const lash = makeMesh(`stake_lash_${i + 1}`, ropeGeo, matRope);
    lash.position.set(sx + jx * 0.5, L.spineY + 0.01, L.spineZ + 0.01);
    lash.rotation.set(0.55 + (i % 2 === 0 ? 0.22 : -0.22), 0.35 * (i % 2 === 0 ? 1 : -1), 0.25);
    animGroup.add(lash);
  }
  ropeGeo.dispose();

  const lowerXs = [-0.50, 0.03, 0.52];
  for (let i = 0; i < lowerXs.length; i++) {
    const lx = lowerXs[i];
    const lTipY = L.barricadeH * (0.50 + (rand() - 0.5) * 0.08);
    const lTipZ = 0.78 + (rand() - 0.5) * 0.06;
    buildStakePair(
      `stake_low_${i + 1}`,
      [lx, 0.075, L.frontSillZ - 0.02],
      [lx + (rand() - 0.5) * 0.04, lTipY, lTipZ],
      L.rLowerStake,
      false
    );
  }

  // 4. Ballast Anchor Stones Wedged Against Sills (Zero Floor Dip)
  const stonePlacements = [
    [-0.64, 0.11, -0.42, 0.125, 1.15, 0.78, 0.95, 11],
    [0.34, 0.095, -0.43, 0.105, 1.25, 0.72, 0.88, 23],
    [-0.24, 0.09, 0.42, 0.100, 1.20, 0.70, 0.85, 37],
    [0.62, 0.105, 0.41, 0.115, 1.10, 0.76, 0.92, 51]
  ];
  for (let i = 0; i < stonePlacements.length; i++) {
    const [bx, by, bz, br, sx, sy, sz, bSeed] = stonePlacements[i];
    const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(br, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: bSeed
    })), 0.14, 0.25);
    const boulder = makeMesh(`anchor_stone_${i + 1}`, bGeo, matStone);
    boulder.position.set(bx, by, bz);
    boulder.rotation.set(0.1 * i, 0.8 * i, 0.06 * i);
    animGroup.add(boulder);
    bGeo.dispose();
  }

  // 5. Optional Forged Iron Hardware Bands, Rivets & Ground Anchors
  if (L.hasIronReinforcement) {
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.spineH + 0.024, L.spineD + 0.024, 0.012, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < trestleXs.length; i++) {
      const tx = trestleXs[i];
      const idx = i + 1;
      const band = markNamedPart(makeMesh(`spine_iron_band_${idx}`, bandGeo, matIron));
      band.position.set(tx, L.spineY, L.spineZ);
      animGroup.add(band);

      for (const sz of [-1, 1]) {
        const rivet = makeMesh(`spine_rivet_${idx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(tx, L.spineY + 0.03, L.spineZ + sz * (L.spineD * 0.5 + 0.014));
        animGroup.add(rivet);
      }
    }
    bandGeo.dispose();
    rivetGeo.dispose();

    const anchorSpikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.024, 0.01], [0.022, 0.24], [0.034, 0.26], [0.032, 0.30], [0, 0.31]
    ], 6));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const anchor = makeMesh(`iron_ground_anchor_${tag}`, anchorSpikeGeo, matIron);
      anchor.position.set(sgn * 0.86, 0.01, L.frontSillZ + 0.08);
      anchor.rotation.x = -0.26;
      animGroup.add(anchor);
    }
    anchorSpikeGeo.dispose();
  }

  // 6. Optional Asymmetric Warning Lantern & Stenciled Hazard Placard
  if (L.hasWarningLantern) {
    const postX = 0.80;
    const postTopY = L.barricadeH + 0.14;
    const postMesh = markNamedPart(makeStrutBetween(
      'lantern_post',
      [postX, 0.07, L.rearSillZ],
      [postX, postTopY, L.rearSillZ],
      [0.044, 0.036], matBark, { embed: 0.02, radialSeg: 8, parent: animGroup }
    ));

    const hookGeo = makeTaperedTube([
      [postX, postTopY - 0.06, L.rearSillZ],
      [postX, postTopY + 0.02, L.rearSillZ + 0.10],
      [postX, postTopY + 0.04, L.rearSillZ + 0.26],
      [postX, postTopY - 0.02, L.rearSillZ + 0.28]
    ], [0.014, 0.012, 0.011, 0.009], 12, 6);
    const hookMesh = makeMesh('lantern_iron_hook', hookGeo, matIron);
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lanternZ = L.rearSillZ + 0.28;
    const lanternCenterY = postTopY - 0.16;
    const chainRing = makeMesh('lantern_chain_ring', new THREE.TorusGeometry(0.022, 0.006, 6, 10), matIron);
    chainRing.position.set(postX, postTopY - 0.045, lanternZ);
    animGroup.add(chainRing);

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 1.15, 0.005], [L.rLantern * 0.82, 0.048], [0.022, 0.082], [0, 0.090]
    ], 6));
    const lanternCap = markNamedPart(makeMesh('lantern_cap', capGeo, matIron));
    lanternCap.position.set(postX, lanternCenterY + 0.065, lanternZ);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 0.96, 0.006], [L.rLantern * 1.05, 0.032], [L.rLantern * 0.85, 0.042], [0, 0.045]
    ], 6));
    const lanternBase = makeMesh('lantern_base', baseGeo, matIron);
    lanternBase.position.set(postX, lanternCenterY - 0.095, lanternZ);
    animGroup.add(lanternBase);
    baseGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.78, 0.004], [L.rLantern * 0.84, 0.065], [L.rLantern * 0.78, 0.122], [0, 0.125]
    ], 6);
    const lanternGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(postX, lanternCenterY - 0.058, lanternZ);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034, 0)));
    const lanternCore = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matGlow, false));
    lanternCore.position.set(postX, lanternCenterY + 0.005, lanternZ);
    animGroup.add(lanternCore);
    coreGeo.dispose();

    // Unobstructed front-right warning placard bridged cleanly to front sill
    const signX = -0.68;
    const signY = 0.25;
    const signZ = L.frontSillZ + 0.11;
    const signBoardGeo = makeRoundedBox(0.36, 0.18, 0.028, 0.008, 1, 2.6);
    const signBoard = markNamedPart(makeMesh('abatis_warning_board', signBoardGeo, matBark));
    signBoard.position.set(signX, signY, signZ);
    animGroup.add(signBoard);
    signBoardGeo.dispose();

    for (const bx of [-0.11, 0.11]) {
      makeStrutBetween(
        `warning_bracket_${bx < 0 ? 'r' : 'l'}`,
        [signX + bx, 0.09, L.frontSillZ + 0.04],
        [signX + bx, signY - 0.02, signZ - 0.008],
        [0.012, 0.012], matIron, { embed: 0.014, radialSeg: 6, parent: animGroup }
      );
    }

    const matSignDecal = makeCanvasDecal('mat_abatis_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3C2818';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#E8C06A';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('KEEP OUT', w * 0.5, h * 0.44, w - 44);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(36, h * 0.72, w - 72, 10);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.05 });

    mountSurfaceDecal('abatis_warning_decal', signBoard, matSignDecal, [0.32, 0.145], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    void postMesh;
  }

  // 7. Modular 2.0m Snap Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.spineY + L.spineH * 0.5, L.spineZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_abatis_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addCollider({
    name: 'col_abatis_stakes_obb',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.barricadeH * 0.54, 0.22],
    rot: [0.68, 0, 0],
    halfExtents: [0.92, L.barricadeH * 0.52, 0.14],
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}