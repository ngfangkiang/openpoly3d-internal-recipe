// Asset: farm_grain_sack | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'farm_grain_sack',
  name: 'Farm Grain Sack',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'farm_harvest_prop', 'night_lantern_accent', 'customizable_colorway'],
  sceneTags: ['farm', 'grain', 'sack', 'burlap', 'harvest', 'wheat', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach point facing +Z for farmyard layout alignment',
    top_stack: 'Top crown of the primary grain sack for stacking small farm props',
    slot_1: 'Pallet corner or groundside utility slot for tools, scoops, or harvest pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_wheat',
      options: ['golden_wheat', 'roasted_barley', 'heirloom_oat']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sackFullness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    sackLayout: {
      type: 'select',
      group: 'structure',
      default: 'cluster_trio',
      options: ['cluster_trio', 'open_scoop_pair', 'single_hero']
    },
    hasPalletAndLantern: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Golden Harvest Trio',
      values: {
        colorway: 'golden_wheat',
        accentColor: '',
        sackFullness: 1.0,
        sackLayout: 'cluster_trio',
        hasPalletAndLantern: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Single Oat Sack',
      values: {
        colorway: 'heirloom_oat',
        accentColor: '',
        sackFullness: 0.82,
        sackLayout: 'single_hero',
        hasPalletAndLantern: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Bountiful Mill Pallet',
      values: {
        colorway: 'golden_wheat',
        accentColor: '',
        sackFullness: 1.20,
        sackLayout: 'cluster_trio',
        hasPalletAndLantern: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Lantern Lit Barley Pair',
      values: {
        colorway: 'roasted_barley',
        accentColor: '#FF9E2C',
        sackFullness: 1.05,
        sackLayout: 'open_scoop_pair',
        hasPalletAndLantern: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Scoop Pair',
      values: {
        colorway: 'heirloom_oat',
        accentColor: '#E85D3F',
        sackFullness: 1.10,
        sackLayout: 'open_scoop_pair',
        hasPalletAndLantern: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'farm_wooden_wheelbarrow',
    'farm_hay_bale_stack',
    'farm_wooden_barn_crate',
    'farm_scarecrow_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeBeveledExtrude, makeCurvedPatch, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_wheat', 'roasted_barley', 'heirloom_oat'], 'golden_wheat');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sackFullness = clamp(options.sackFullness, 0.80, 1.25, 1.0);
  const sackLayout = pick(options.sackLayout, ['cluster_trio', 'open_scoop_pair', 'single_hero'], 'cluster_trio');
  const hasPalletAndLantern = options.hasPalletAndLantern !== undefined ? Boolean(options.hasPalletAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, sackFullness, sackLayout, hasPalletAndLantern, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'nature_structure',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    golden_wheat: {
      burlap: '#C9A46C',
      burlapAlt: '#B68F57',
      patch: '#8F6A42',
      rope: '#A9824A',
      wood: '#94633A',
      woodDark: '#6A4424',
      grain: '#E8B948',
      wheat: '#E2AC38',
      seal: '#C93B4B',
      glow: '#FF9E2C',
      ink: '#4A311C'
    },
    roasted_barley: {
      burlap: '#B78D5A',
      burlapAlt: '#9C7346',
      patch: '#6F4E32',
      rope: '#8D6A3E',
      wood: '#7A4F2B',
      woodDark: '#54351C',
      grain: '#C78A38',
      wheat: '#D69A3C',
      seal: '#2F6FD6',
      glow: '#FF9E2C',
      ink: '#3A2414'
    },
    heirloom_oat: {
      burlap: '#D7C098',
      burlapAlt: '#C2A87E',
      patch: '#9C825D',
      rope: '#B89B6A',
      wood: '#9E734B',
      woodDark: '#735030',
      grain: '#ECD38E',
      wheat: '#DEC06C',
      seal: '#3B8C5A',
      glow: '#FFBE48',
      ink: '#4E3B26'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_wheat;
  const sealHex = resolveHex(accentColor, pal.seal);
  const glowHex = resolveHex(accentColor, pal.glow);

  const hasOpenSack = sackLayout === 'open_scoop_pair' || sackLayout === 'cluster_trio';
  const hasTrioSack = sackLayout === 'cluster_trio';

  const rMain = 0.255 * sackFullness * S;
  const hMain = 0.68 * (0.90 + 0.10 * sackFullness) * S;
  const rOpen = 0.205 * sackFullness * S;
  const hOpen = 0.44 * S;
  const rLean = 0.175 * sackFullness * S;
  const hLean = 0.46 * S;
  const palletH = hasPalletAndLantern ? 0.088 * S : 0;
  const palletW = (hasTrioSack ? 1.18 : hasOpenSack ? 1.06 : 0.78) * S;
  const palletD = (hasTrioSack ? 0.94 : hasOpenSack ? 0.86 : 0.74) * S;
  const baseY = palletH;

  const mainX = hasOpenSack ? -0.17 * S : 0;
  const mainZ = hasTrioSack ? -0.06 * S : 0;
  const openGap = rMain * 1.06 + rOpen * 1.04 + 0.022 * S;
  const openX = mainX + openGap * 0.92;
  const openZ = mainZ + openGap * 0.36;
  const leanGap = rMain * 1.04 + rLean * 1.04 + 0.020 * S;
  const leanX = mainX - leanGap * 0.56;
  const leanZ = mainZ + leanGap * 0.72;

  const L = strictLayout({
    S,
    rMain,
    hMain,
    rOpen,
    hOpen,
    rLean,
    hLean,
    palletH,
    palletW,
    palletD,
    baseY,
    mainX,
    mainZ,
    openX,
    openZ,
    leanX,
    leanZ,
    rRope: 0.022 * S,
    rLantern: 0.072 * S,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matBurlap = makeMat('mat_sack_burlap', 'cloth_accent', {
    color: pal.burlap,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'cloth_fold',
    aoBottom: 0.62,
    weathering: 'subtle'
  });
  const matBurlapAlt = makeMat('mat_sack_burlap_alt', 'cloth_accent', {
    color: pal.burlapAlt,
    roughness: 0.89,
    metalness: 0.02,
    microKind: 'cloth_fold',
    aoBottom: 0.60,
    weathering: 'subtle'
  });
  const matPatch = makeMat('mat_sack_patch', 'cloth_accent', {
    color: pal.patch,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_sack_rope', 'secondary_trim', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matWood = makeMat('mat_farm_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_farm_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.03
  });
  const matGrain = makeMat('mat_grain_gold', 'primary_surface', {
    color: pal.grain,
    roughness: 0.52,
    metalness: 0.04,
    microKind: 'woven_basket'
  });
  const matWheat = makeMat('mat_wheat_stalk', 'primary_surface', {
    color: pal.wheat,
    roughness: 0.56,
    metalness: 0.03
  });
  const matSeal = makeMat('mat_harvest_seal', 'cloth_accent', {
    color: sealHex,
    roughness: 0.38,
    metalness: 0.08
  });
  const matParchment = makeMat('mat_shipping_tag', 'primary_surface', {
    color: '#F3E7CC',
    roughness: 0.76,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_farm_brass', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_farm_iron', 'metal_hardware', {
    color: '#3A414A',
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_wheat;
    const sHex = rHex(applied.accentColor, p.seal);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sack_burlap) matByName.mat_sack_burlap.color.set(p.burlap);
    if (matByName.mat_sack_burlap_alt) matByName.mat_sack_burlap_alt.color.set(p.burlapAlt);
    if (matByName.mat_sack_patch) matByName.mat_sack_patch.color.set(p.patch);
    if (matByName.mat_sack_rope) matByName.mat_sack_rope.color.set(p.rope);
    if (matByName.mat_farm_wood) matByName.mat_farm_wood.color.set(p.wood);
    if (matByName.mat_farm_wood_dark) matByName.mat_farm_wood_dark.color.set(p.woodDark);
    if (matByName.mat_grain_gold) matByName.mat_grain_gold.color.set(p.grain);
    if (matByName.mat_wheat_stalk) matByName.mat_wheat_stalk.color.set(p.wheat);
    if (matByName.mat_harvest_seal) matByName.mat_harvest_seal.color.set(sHex);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.40);
    }
  });

  // 1. Optional Chunky Slatted Farm Pallet & Brass Barn Lantern
  if (hasPalletAndLantern) {
    const runnerH = 0.056 * S;
    const slatH = L.palletH - runnerH;
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, runnerH, L.palletD - 0.04 * S, 0.012 * S, 2, 2.45));
    for (const [ri, rx] of [-L.palletW * 0.42, 0, L.palletW * 0.42].entries()) {
      const runner = makeMesh(`pallet_runner_${ri + 1}`, runnerGeo, matWoodDark);
      runner.position.set(rx, runnerH * 0.5, 0);
      animGroup.add(runner);
    }
    runnerGeo.dispose();

    const slatCount = 5;
    const slatSpan = L.palletD - 0.06 * S;
    const slatD = (slatSpan / slatCount) * 0.78;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, slatH, slatD, 0.008 * S, 2, 2.4));
    const nailGeo = new THREE.SphereGeometry(0.009 * S, 6, 5);
    for (let i = 0; i < slatCount; i++) {
      const sz = -slatSpan * 0.5 + (i + 0.5) * (slatSpan / slatCount);
      const slat = makeMesh(`pallet_slat_${i + 1}`, slatGeo, i % 2 === 0 ? matWood : matWoodDark);
      slat.position.set(0, runnerH + slatH * 0.5, sz);
      slat.rotation.y = (rand() - 0.5) * 0.025;
      animGroup.add(slat);
      if (i === 0 || i === slatCount - 1) {
        for (const sx of [-L.palletW * 0.42, L.palletW * 0.42]) {
          const nail = makeMesh(`pallet_nail_${i}_${sx > 0 ? 'l' : 'r'}`, nailGeo, matIron);
          nail.position.set(sx, L.palletH + 0.003 * S, sz);
          animGroup.add(nail);
        }
      }
    }
    slatGeo.dispose();
    nailGeo.dispose();

    // Cozy Brass Barn Lantern clamped inside pallet front-left/right open corner
    const lanX = hasOpenSack ? L.palletW * 0.5 - L.rLantern - 0.06 * S : L.palletW * 0.5 - L.rLantern - 0.05 * S;
    const lanZ = hasOpenSack ? -L.palletD * 0.5 + L.rLantern + 0.06 * S : L.palletD * 0.5 - L.rLantern - 0.05 * S;
    const lanBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 1.02, 0.024 * S],
      [L.rLantern * 0.82, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(14, 10));
    const lanBase = markNamedPart(makeMesh('barn_lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(lanX, L.baseY, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, 0.042 * S], [L.rLantern * 0.62, 0.042 * S], [L.rLantern * 0.72, 0.095 * S],
      [L.rLantern * 0.64, 0.145 * S], [0, 0.145 * S]
    ], lodSeg(14, 10));
    const lanCore = markNamedPart(makeMesh('barn_lantern_glow', lanCoreGeo, matLanternGlow, false));
    lanCore.position.set(lanX, L.baseY, lanZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanCapGeo = makeLatheProfile([
      [0, 0.142 * S], [L.rLantern * 1.04, 0.142 * S], [L.rLantern * 0.76, 0.175 * S],
      [L.rLantern * 0.42, 0.205 * S], [0.018 * S, 0.222 * S], [0, 0.226 * S]
    ], lodSeg(14, 10));
    const lanCap = makeMesh('barn_lantern_cap', lanCapGeo, matBrass);
    lanCap.position.set(lanX, L.baseY, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
      const px = lanX + Math.cos(ang) * L.rLantern * 0.84;
      const pz = lanZ + Math.sin(ang) * L.rLantern * 0.84;
      makeStrutBetween(
        `barn_lantern_bar_${k + 1}`,
        [px, L.baseY + 0.036 * S, pz],
        [px, L.baseY + 0.150 * S, pz],
        0.007 * S,
        matIron,
        { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
      );
    }

    const bailPts = [
      [lanX - L.rLantern * 0.88, L.baseY + 0.148 * S, lanZ],
      [lanX - L.rLantern * 0.72, L.baseY + 0.235 * S, lanZ],
      [lanX, L.baseY + 0.268 * S, lanZ],
      [lanX + L.rLantern * 0.72, L.baseY + 0.235 * S, lanZ],
      [lanX + L.rLantern * 0.88, L.baseY + 0.148 * S, lanZ]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, 12, 6);
    const bailMesh = makeMesh('barn_lantern_bail', bailGeo, matIron);
    animGroup.add(bailMesh);
    bailGeo.dispose();
  }

  // 2. Hero Tied Burlap Grain Sack (Primary Silhouette)
  const neckY = L.hMain * 0.74;
  const rNeck = L.rMain * 0.36;
  const mainProfile = [
    [0, 0],
    [L.rMain * 0.78, 0],
    [L.rMain * 0.98, L.hMain * 0.10],
    [L.rMain * 1.06, L.hMain * 0.26],
    [L.rMain * 1.02, L.hMain * 0.44],
    [L.rMain * 0.84, L.hMain * 0.60],
    [rNeck * 1.18, L.hMain * 0.70],
    [rNeck, neckY],
    [rNeck * 1.22, L.hMain * 0.80],
    [0, L.hMain * 0.80]
  ];
  const mainBodyGeo = makeLatheProfile(mainProfile, lodSeg(20, 14), [1.06, 1.0, 0.94]);
  const mainSackMesh = markNamedPart(makeMesh('sack_main_body', mainBodyGeo, matBurlap));
  mainSackMesh.position.set(L.mainX, L.baseY, L.mainZ);
  animGroup.add(mainSackMesh);
  mainBodyGeo.dispose();

  // Flared Ruffled Burlap Crown Collar above the rope cinch
  const collarProfile = [
    [0, neckY - 0.01 * S],
    [rNeck * 0.98, neckY - 0.01 * S],
    [rNeck * 1.38, L.hMain * 0.84],
    [rNeck * 1.82, L.hMain * 0.94],
    [rNeck * 1.72, L.hMain],
    [rNeck * 1.15, L.hMain * 0.96],
    [rNeck * 0.55, L.hMain * 0.87],
    [0, L.hMain * 0.85]
  ];
  const collarGeo = makeLatheProfile(collarProfile, lodSeg(18, 12), [1.08, 1.0, 0.92]);
  const collarMesh = markNamedPart(makeMesh('sack_ruffled_collar', collarGeo, matBurlap));
  collarMesh.position.set(L.mainX, L.baseY, L.mainZ);
  collarMesh.rotation.z = -0.05;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Twin-Wrap Cinched Hemp Rope Collar + Knot + Drooping Tails
  for (let row = 0; row < 2; row++) {
    const ry = L.baseY + neckY + (row - 0.5) * L.rRope * 1.35;
    const ringPts = [];
    for (let k = 0; k < 16; k++) {
      const ang = (k / 16) * Math.PI * 2;
      const radX = (rNeck * 1.08 + L.rRope * 0.65) * 1.06;
      const radZ = (rNeck * 1.08 + L.rRope * 0.65) * 0.94;
      ringPts.push([L.mainX + Math.cos(ang) * radX, ry + Math.sin(ang * 2) * 0.004 * S, L.mainZ + Math.sin(ang) * radZ]);
    }
    const ropeGeo = makeTaperedTube(ringPts, L.rRope * 0.82, 20, 8, { closed: true });
    const ropeMesh = markNamedPart(makeMesh(`sack_rope_loop_${row + 1}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  const knotZ = L.mainZ + (rNeck * 1.08 + L.rRope * 1.1) * 0.94;
  const knotGeo = makeSmoothBlob(L.rRope * 1.35, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.95, scaleZ: 0.95, seed: 3 });
  const knotMesh = markNamedPart(makeMesh('sack_rope_knot', knotGeo, matRope));
  knotMesh.position.set(L.mainX, L.baseY + neckY, knotZ);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tailPts = [
      [L.mainX + sgn * 0.012 * S, L.baseY + neckY - 0.005 * S, knotZ],
      [L.mainX + sgn * 0.055 * S, L.baseY + neckY - 0.065 * S, knotZ + 0.048 * S],
      [L.mainX + sgn * 0.082 * S, L.baseY + neckY - 0.145 * S, knotZ + 0.068 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [L.rRope * 0.68, L.rRope * 0.58, L.rRope * 0.42], 10, 6);
    const tailMesh = makeMesh(`sack_rope_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matRope);
    animGroup.add(tailMesh);
    tailGeo.dispose();
  }

  // Chunky Folded Burlap Bottom Corner Ears & Side Whip-Stitch Seams
  const earGeo = makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.32, scaleY: 0.72, scaleZ: 0.85, seed: 11 });
  for (const sgn of [-1, 1]) {
    const ear = makeMesh(`sack_corner_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matBurlap);
    ear.position.set(L.mainX + sgn * L.rMain * 0.92, L.baseY + 0.044 * S, L.mainZ + 0.015 * S);
    ear.rotation.set(0.08, sgn * 0.25, -sgn * 0.22);
    animGroup.add(ear);

    const seamPts = [
      [L.mainX + sgn * L.rMain * 0.99, L.baseY + L.hMain * 0.10, L.mainZ],
      [L.mainX + sgn * L.rMain * 1.11, L.baseY + L.hMain * 0.28, L.mainZ],
      [L.mainX + sgn * L.rMain * 1.07, L.baseY + L.hMain * 0.46, L.mainZ],
      [L.mainX + sgn * L.rMain * 0.88, L.baseY + L.hMain * 0.62, L.mainZ]
    ];
    const seamGeo = makeTaperedTube(seamPts, 0.011 * S, 12, 6, { profile: 'd_trim' });
    const seamMesh = makeMesh(`sack_side_seam_${sgn > 0 ? 'l' : 'r'}`, seamGeo, matRope);
    animGroup.add(seamMesh);
    seamGeo.dispose();
  }
  earGeo.dispose();

  // Back-3/4 Storytelling Detail: Stitched Fabric Mend Patch + Twine Cross-Stitches
  const patchGeo = makeCurvedPatch(0.145 * S, 0.125 * S, 0.012 * S, -1.65, -0.55, { segX: 6, segY: 6, oval: 0.18 });
  const patchMesh = markNamedPart(makeMesh('sack_back_patch', patchGeo, matPatch));
  patchMesh.position.set(L.mainX + 0.045 * S, L.baseY + L.hMain * 0.36, L.mainZ - L.rMain * 0.96);
  patchMesh.rotation.set(0.06, Math.PI - 0.16, 0.12);
  animGroup.add(patchMesh);
  patchGeo.dispose();

  for (const [si, sx, sy] of [[1, -0.052, 0.036], [2, 0.052, 0.036], [3, -0.050, -0.038], [4, 0.050, -0.038]]) {
    const stPts = [
      [L.mainX + 0.045 * S + sx * S - 0.014 * S, L.baseY + L.hMain * 0.36 + sy * S, L.mainZ - L.rMain * 0.99],
      [L.mainX + 0.045 * S + sx * S + 0.014 * S, L.baseY + L.hMain * 0.36 + sy * S, L.mainZ - L.rMain * 0.99]
    ];
    const stGeo = makeTaperedTube(stPts, 0.0055 * S, 4, 5);
    const stMesh = makeMesh(`sack_patch_stitch_${si}`, stGeo, matRope);
    animGroup.add(stMesh);
    stGeo.dispose();
  }

  // Hanging Harvest Weight Tag & Stamped Wax Seal (Asymmetric Hero Accent)
  const tagX = L.mainX + L.rMain * 0.44;
  const tagY = L.baseY + neckY - 0.135 * S;
  const tagZ = L.mainZ + L.rMain * 0.84;
  makeStrutBetween(
    'sack_tag_twine',
    [L.mainX + 0.04 * S, L.baseY + neckY - 0.01 * S, knotZ - 0.01 * S],
    [tagX, tagY + 0.052 * S, tagZ],
    0.0045 * S,
    matRope,
    { parent: animGroup, embed: 0.008 * S, radialSeg: 5 }
  );

  const tagPts = [
    [-0.042 * S, 0.056 * S], [0.042 * S, 0.056 * S],
    [0.052 * S, 0.028 * S], [0.052 * S, -0.056 * S],
    [-0.052 * S, -0.056 * S], [-0.052 * S, 0.028 * S]
  ];
  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tagPts, 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const tagMesh = markNamedPart(makeMesh('sack_shipping_tag', tagGeo, matParchment));
  tagMesh.position.set(tagX, tagY, tagZ);
  tagMesh.rotation.set(-0.22, 0.38, -0.14);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const sealGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.008 * S], [0.018 * S, 0.013 * S], [0, 0.013 * S]
  ], 12);
  const sealMesh = makeMesh('sack_wax_seal', sealGeo, matSeal);
  sealMesh.position.set(tagX + 0.006 * S, tagY - 0.020 * S, tagZ + 0.008 * S);
  sealMesh.rotation.set(Math.PI * 0.5 - 0.22, 0.0, -0.38);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  // Golden Wheat Stalks tucked asymmetrically into the cinched rope collar
  const wheatEarGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.72, scaleY: 2.35, scaleZ: 0.72, seed: 19 });
  for (const [wi, dx, dz, tiltX, tiltZ] of [
    [1, -0.055, 0.032, 0.26, 0.34],
    [2, -0.024, 0.048, 0.34, 0.14],
    [3, -0.082, 0.012, 0.18, 0.48]
  ]) {
    const stemPts = [
      [L.mainX + dx * 0.4 * S, L.baseY + neckY - 0.02 * S, L.mainZ + dz * 0.5 * S],
      [L.mainX + dx * 1.2 * S, L.baseY + neckY + 0.09 * S, L.mainZ + dz * 1.4 * S],
      [L.mainX + dx * 2.1 * S, L.baseY + neckY + 0.19 * S, L.mainZ + dz * 2.2 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, 0.006 * S, 8, 5);
    const stemMesh = makeMesh(`wheat_stem_${wi}`, stemGeo, matWheat);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const earMesh = makeMesh(`wheat_ear_${wi}`, wheatEarGeo, matGrain);
    earMesh.position.set(stemPts[2][0], stemPts[2][1] + 0.03 * S, stemPts[2][2]);
    earMesh.rotation.set(tiltX, 0.2 * wi, tiltZ);
    animGroup.add(earMesh);
  }
  wheatEarGeo.dispose();

  // 512px Front Burlap Mill Stamp Decal (conformed to belly surface)
  const matMillDecal = makeCanvasDecal('mat_grain_mill_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.ink;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.40, 14, 34, 0, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.43, h * 0.46, 12, 26, -0.45, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.57, h * 0.46, 12, 26, 0.45, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.font = 'bold 52px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST', w * 0.5, h * 0.66, w * 0.62);
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.fillText('50 KG', w * 0.5, h * 0.78, w * 0.46);
  }, { width: 512, height: 512, roughness: 0.88, metalness: 0.02, clipCircle: true });

  mountSurfaceDecal('sack_front_stencil', mainSackMesh, matMillDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.06 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Secondary Open Rolled-Cuff Sack + Overflowing Grain + Wooden Scoop
  if (hasOpenSack) {
    const openProfile = [
      [0, 0],
      [L.rOpen * 0.80, 0],
      [L.rOpen * 1.02, L.hOpen * 0.18],
      [L.rOpen * 1.06, L.hOpen * 0.46],
      [L.rOpen * 0.96, L.hOpen * 0.72],
      [L.rOpen * 1.12, L.hOpen * 0.84],
      [L.rOpen * 1.10, L.hOpen * 0.96],
      [L.rOpen * 0.94, L.hOpen],
      [L.rOpen * 0.80, L.hOpen * 0.92],
      [L.rOpen * 0.76, L.hOpen * 0.68],
      [0, L.hOpen * 0.66]
    ];
    const openGeo = makeLatheProfile(openProfile, lodSeg(18, 12), [1.04, 1.0, 0.96]);
    const openSack = markNamedPart(makeMesh('sack_open_body', openGeo, matBurlapAlt));
    openSack.position.set(L.openX, L.baseY, L.openZ);
    animGroup.add(openSack);
    openGeo.dispose();

    const grainMoundGeo = makeSmoothBlob(L.rOpen * 0.84, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.2, scaleX: 1.02, scaleY: 0.56, scaleZ: 0.96, seed: 23
    });
    const grainMound = markNamedPart(makeMesh('sack_open_grain_mound', grainMoundGeo, matGrain));
    grainMound.position.set(L.openX, L.baseY + L.hOpen * 0.86, L.openZ);
    animGroup.add(grainMound);
    grainMoundGeo.dispose();

    // Wooden Grain Scoop nestled into the grain mound
    const scoopBowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.056 * S, 0.135 * S, 0.018 * S, 2, 2.3, 1.12));
    const scoopBowl = markNamedPart(makeMesh('grain_scoop_bowl', scoopBowlGeo, matWood));
    scoopBowl.position.set(L.openX + 0.03 * S, L.baseY + L.hOpen * 0.99, L.openZ + 0.02 * S);
    scoopBowl.rotation.set(-0.36, 0.42, -0.18);
    animGroup.add(scoopBowl);
    scoopBowlGeo.dispose();

    const scoopHandlePts = [
      [L.openX + 0.065 * S, L.baseY + L.hOpen * 1.03, L.openZ + 0.07 * S],
      [L.openX + 0.125 * S, L.baseY + L.hOpen * 1.14, L.openZ + 0.145 * S]
    ];
    const scoopHandleGeo = makeTaperedTube(scoopHandlePts, [0.016 * S, 0.021 * S], 8, 8);
    const scoopHandle = makeMesh('grain_scoop_handle', scoopHandleGeo, matWoodDark);
    animGroup.add(scoopHandle);
    scoopHandleGeo.dispose();

    const ferruleGeo = new THREE.CylinderGeometry(0.019 * S, 0.018 * S, 0.024 * S, 10);
    const ferrule = makeMesh('grain_scoop_ferrule', ferruleGeo, matBrass);
    ferrule.position.set(L.openX + 0.082 * S, L.baseY + L.hOpen * 1.06, L.openZ + 0.092 * S);
    ferrule.rotation.set(0.68, 0.42, -0.42);
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    // Small spilled grain mound at the base beside the open sack
    const spillGeo = makeSmoothBlob(0.075 * S, { wSeg: 10, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.28, scaleZ: 1.1, seed: 31 });
    const spillMesh = makeMesh('grain_spill_mound', spillGeo, matGrain);
    spillMesh.position.set(L.openX - 0.05 * S, L.baseY + 0.016 * S, L.openZ + L.rOpen * 0.96);
    animGroup.add(spillMesh);
    spillGeo.dispose();
  }

  // 4. Third Compact Tied Sack in Cluster Trio
  if (hasTrioSack) {
    const leanNeckY = L.hLean * 0.74;
    const rLeanNeck = L.rLean * 0.38;
    const leanProfile = [
      [0, 0],
      [L.rLean * 0.80, 0],
      [L.rLean * 1.04, L.hLean * 0.22],
      [L.rLean * 0.98, L.hLean * 0.48],
      [rLeanNeck, leanNeckY],
      [rLeanNeck * 1.55, L.hLean * 0.94],
      [rLeanNeck * 1.25, L.hLean],
      [0, L.hLean * 0.92]
    ];
    const leanGeo = makeLatheProfile(leanProfile, lodSeg(16, 12), [1.05, 1.0, 0.95]);
    const leanSack = markNamedPart(makeMesh('sack_trio_body', leanGeo, matBurlap));
    leanSack.position.set(L.leanX, L.baseY, L.leanZ);
    animGroup.add(leanSack);
    leanGeo.dispose();

    const leanRingPts = [];
    for (let k = 0; k < 14; k++) {
      const ang = (k / 14) * Math.PI * 2;
      const rad = rLeanNeck * 1.14 + 0.012 * S;
      leanRingPts.push([L.leanX + Math.cos(ang) * rad * 1.05, L.baseY + leanNeckY, L.leanZ + Math.sin(ang) * rad * 0.95]);
    }
    const leanRopeGeo = makeTaperedTube(leanRingPts, 0.014 * S, 16, 6, { closed: true });
    const leanRope = makeMesh('sack_trio_rope', leanRopeGeo, matRope);
    animGroup.add(leanRope);
    leanRopeGeo.dispose();
  }

  // 5. Standard Sockets & Physics Collider
  addSocket('front_entry', animGroup, [0, L.baseY, L.palletD * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [L.mainX, L.baseY + L.hMain, L.mainZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [hasOpenSack ? L.openX : L.mainX + L.rMain + 0.10 * S, L.baseY, L.mainZ + 0.16 * S], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_farm_grain_sack',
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