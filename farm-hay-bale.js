// Asset: farm_hay_bale | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi
// Primary: slatted farm pallet + stacked/round sculpted hay bales | Secondary: sisal twine & straw tufts | Tertiary: pitchfork, brass barn lantern & harvest decal

export const meta = {
  id: 'farm_hay_bale',
  name: 'Farm Hay Bale',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_prop', 'farm_harvest', 'customizable_colorway'],
  sceneTags: ['farm', 'hay', 'bale', 'harvest', 'agriculture', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of hay bale stack for placing buckets, pumpkins, or farm props',
    front_entry: 'Front ground approach point in front of the farm pallet'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_harvest',
      options: ['golden_harvest', 'sunbleached_straw', 'autumn_clover']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baleStyle: {
      type: 'select',
      group: 'structure',
      default: 'stacked_rect',
      options: ['stacked_rect', 'round_roll', 'single_rect']
    },
    hasPitchforkAndLantern: {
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
      label: 'Golden Harvest Stack',
      values: {
        colorway: 'golden_harvest',
        accentColor: '',
        baleStyle: 'stacked_rect',
        hasPitchforkAndLantern: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Single Field Bale',
      values: {
        colorway: 'sunbleached_straw',
        accentColor: '',
        baleStyle: 'single_rect',
        hasPitchforkAndLantern: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Round Hay Roll',
      values: {
        colorway: 'autumn_clover',
        accentColor: '',
        baleStyle: 'round_roll',
        hasPitchforkAndLantern: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Lantern-Lit Barn Stack',
      values: {
        colorway: 'golden_harvest',
        accentColor: '#FF9E2C',
        baleStyle: 'stacked_rect',
        hasPitchforkAndLantern: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Bare Round Roll',
      values: {
        colorway: 'sunbleached_straw',
        accentColor: '#D95B43',
        baleStyle: 'round_roll',
        hasPitchforkAndLantern: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'farm_wooden_wheelbarrow',
    'farm_red_barn_silo',
    'farm_scarecrow_post',
    'farm_water_trough'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_harvest', 'sunbleached_straw', 'autumn_clover'], 'golden_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baleStyle = pick(options.baleStyle, ['stacked_rect', 'round_roll', 'single_rect'], 'stacked_rect');
  const hasPitchforkAndLantern = options.hasPitchforkAndLantern !== undefined ? Boolean(options.hasPitchforkAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, baleStyle, hasPitchforkAndLantern, nightMode, scale: S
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
    golden_harvest: {
      hay: '#D8A648',
      tuft: '#E8C068',
      twine: '#8E6136',
      wood: '#8C5B34',
      iron: '#3B424D',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    sunbleached_straw: {
      hay: '#E2C67E',
      tuft: '#F0DCA0',
      twine: '#9B754B',
      wood: '#9A6E46',
      iron: '#454C56',
      brass: '#CFA452',
      glow: '#FFB74D'
    },
    autumn_clover: {
      hay: '#C78E3B',
      tuft: '#DDA854',
      twine: '#7A4330',
      wood: '#6E4526',
      iron: '#363C45',
      brass: '#D89B3C',
      glow: '#FF8A2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_harvest;
  const glowHex = resolveHex(accentColor, pal.glow);

  const isStacked = baleStyle === 'stacked_rect';
  const isRound = baleStyle === 'round_roll';
  const palletW = (isStacked ? 1.48 : isRound ? 1.36 : 1.24) * S;
  const palletD = (isStacked ? 1.08 : isRound ? 1.16 : 0.86) * S;
  const runnerH = 0.056 * S;
  const slatH = 0.028 * S;
  const deckY = runnerH + slatH - 0.004 * S;

  const rectBaleW = (isStacked ? 0.84 : 1.02) * S;
  const rectBaleH = (isStacked ? 0.46 : 0.52) * S;
  const rectBaleD = (isStacked ? 0.52 : 0.62) * S;
  const rRoll = 0.44 * S;
  const rollLen = 0.96 * S;

  const L = strictLayout({
    S,
    palletW,
    palletD,
    runnerH,
    slatH,
    deckY,
    rectBaleW,
    rectBaleH,
    rectBaleD,
    rRoll,
    rollLen,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matHay = makeMat('mat_hay_primary', 'primary_surface', {
    color: pal.hay,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'woven_basket',
    normalScale: 0.65,
    aoBottom: 0.58,
    aoTop: 1.06
  });
  const matTuft = makeMat('mat_hay_tuft', 'secondary_trim', {
    color: pal.tuft,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'cloth_fold',
    normalScale: 0.45
  });
  const matTwine = makeMat('mat_twine_rope', 'cloth_accent', {
    color: pal.twine,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'woven_basket',
    normalScale: 0.55
  });
  const matWood = makeMat('mat_farm_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    aoBottom: 0.56
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_barn_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF4DC',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.50 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_harvest;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hay_primary) matByName.mat_hay_primary.color.set(p.hay);
    if (matByName.mat_hay_tuft) matByName.mat_hay_tuft.color.set(p.tuft);
    if (matByName.mat_twine_rope) matByName.mat_twine_rope.color.set(p.twine);
    if (matByName.mat_farm_wood) matByName.mat_farm_wood.color.set(p.wood);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_barn_brass) matByName.mat_barn_brass.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.50);
    }
  });

  // 1. Slatted wooden farm pallet base (keeps hay dry & grounded at y = 0)
  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.runnerH, L.palletD - 0.04 * S, 0.014 * S, 1, 2.5));
  for (const [rIdx, rx] of [-L.palletW * 0.42, 0, L.palletW * 0.42].entries()) {
    const runner = makeMesh(`pallet_runner_${rIdx + 1}`, runnerGeo, matWood);
    runner.position.set(rx, L.runnerH * 0.5, 0);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  const slatCount = 5;
  const slatDepth = (L.palletD * 0.78) / slatCount;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, L.slatH, slatDepth, 0.010 * S, 1, 2.5));
  const nailGeo = new THREE.SphereGeometry(0.011 * S, 6, 5);
  let frontSlatMesh = null;
  for (let i = 0; i < slatCount; i++) {
    const frac = i / (slatCount - 1) - 0.5;
    const sz = frac * (L.palletD - slatDepth - 0.02 * S);
    const slat = makeMesh(`pallet_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(0, L.runnerH + L.slatH * 0.5 - 0.004 * S, sz);
    slat.rotation.y = (rand() - 0.5) * 0.018;
    animGroup.add(slat);
    if (i === slatCount - 1) frontSlatMesh = slat;
    if (i === 0 || i === slatCount - 1) {
      for (const sx of [-1, 1]) {
        const nail = makeMesh(`pallet_nail_${i}_${sx > 0 ? 'l' : 'r'}`, nailGeo, matBrass);
        nail.position.set(sx * L.palletW * 0.42, L.deckY + 0.003 * S, sz);
        animGroup.add(nail);
      }
    }
  }
  slatGeo.dispose();
  nailGeo.dispose();

  const frontPlaque = markNamedPart(makeMesh(
    'pallet_harvest_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.072 * S, 0.026 * S, 0.008 * S, 1, 2.5)),
    matWood
  ));
  frontPlaque.position.set(0, L.runnerH * 0.62, L.palletD * 0.5 + 0.004 * S);
  animGroup.add(frontPlaque);

  const matHarvestDecal = makeCanvasDecal('mat_harvest_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5E3B1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F6D87A';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST #04', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.10 });
  mountSurfaceDecal('pallet_harvest_label', frontPlaque, matHarvestDecal, [0.28 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Helper to add a sculpted rectangular hay bale with twine straps, bolster puffs, and straw tufts
  const addRectBale = (prefix, cx, botY, cz, rotY, bw, bh, bd) => {
    const baleGroup = new THREE.Group();
    baleGroup.name = `${prefix}_group`;
    baleGroup.position.set(cx, botY, cz);
    baleGroup.rotation.y = rotY;
    animGroup.add(baleGroup);

    const bodyGeo = makeRoundedBox(bw, bh, bd, 0.082 * S, 2, L.smoothness, 0.96);
    const body = markNamedPart(makeMesh(`${prefix}_body`, bodyGeo, matHay));
    body.position.set(0, bh * 0.5, 0);
    baleGroup.add(body);
    bodyGeo.dispose();

    const puffGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.55, scaleY: 0.65, scaleZ: 1.05, seed: Math.floor(rand() * 99) + 1
    });
    for (const [pIdx, px, py, pz] of [
      [1, -bw * 0.24, bh * 0.88, bd * 0.14],
      [2, bw * 0.22, bh * 0.86, -bd * 0.12],
      [3, 0, bh * 0.48, bd * 0.44]
    ]) {
      const puff = makeMesh(`${prefix}_bolster_${pIdx}`, puffGeo, matHay);
      puff.position.set(px, py, pz);
      puff.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.12);
      baleGroup.add(puff);
    }
    puffGeo.dispose();

    const rLoopH = bh * 0.5 + 0.008 * S;
    const rLoopD = bd * 0.5 + 0.008 * S;
    const strapPts = [];
    const segs = 20;
    for (let k = 0; k < segs; k++) {
      const ang = (k / segs) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const sqZ = Math.sign(ca) * Math.pow(Math.abs(ca), 0.55) * rLoopD;
      const sqY = bh * 0.5 + Math.sign(sa) * Math.pow(Math.abs(sa), 0.55) * rLoopH;
      strapPts.push([0, sqY, sqZ]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.015 * S, 24, 6, {
      closed: true,
      profile: 'strap',
      aspect: 0.48,
      normalHint: [1, 0, 0]
    });
    const knotGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.25 });
    for (const [tIdx, tx] of [-bw * 0.28, bw * 0.28].entries()) {
      const strap = makeMesh(`${prefix}_twine_${tIdx + 1}`, strapGeo, matTwine);
      strap.position.set(tx, 0, 0);
      baleGroup.add(strap);

      const knot = makeMesh(`${prefix}_knot_${tIdx + 1}`, knotGeo, matTwine);
      knot.position.set(tx, bh * 0.99, bd * 0.16);
      baleGroup.add(knot);
    }
    strapGeo.dispose();
    knotGeo.dispose();

    const tuftGeo = makeTaperedTube(
      [[0, 0, 0], [0.025 * S, 0.012 * S, 0.065 * S], [0.042 * S, -0.006 * S, 0.125 * S]],
      [0.022 * S, 0.015 * S, 0.004 * S],
      8, 6,
      { profile: 'ribbon', aspect: 0.55 }
    );
    const tuftPlacements = [
      [-bw * 0.44, bh * 0.62, bd * 0.22, 0.1, -1.2, 0.2],
      [bw * 0.44, bh * 0.42, -bd * 0.18, -0.1, 1.4, -0.15],
      [-bw * 0.16, bh * 0.72, bd * 0.46, 0.2, -0.15, 0.1],
      [bw * 0.20, bh * 0.34, -bd * 0.46, -0.15, 3.05, 0.12],
      [bw * 0.34, bh * 0.88, bd * 0.12, -0.75, 0.4, 0.2],
      [-bw * 0.30, bh * 0.86, -bd * 0.20, -0.82, -2.5, -0.15]
    ];
    for (let ti = 0; ti < tuftPlacements.length; ti++) {
      const [tx, ty, tz, rx, ry, rz] = tuftPlacements[ti];
      const tuft = makeMesh(`${prefix}_tuft_${ti + 1}`, tuftGeo, matTuft);
      tuft.position.set(tx, ty, tz);
      tuft.rotation.set(rx + (rand() - 0.5) * 0.18, ry + (rand() - 0.5) * 0.25, rz);
      baleGroup.add(tuft);
    }
    tuftGeo.dispose();

    return baleGroup;
  };

  let topStackY = L.deckY;
  let forkEmbedPos = [0.22 * S, L.deckY + 0.42 * S, 0.06 * S];

  if (baleStyle === 'stacked_rect') {
    addRectBale('bale_lower_l', -L.rectBaleW * 0.32, L.deckY - 0.010 * S, -0.14 * S, 0.08, L.rectBaleW, L.rectBaleH, L.rectBaleD);
    addRectBale('bale_lower_r', L.rectBaleW * 0.34, L.deckY - 0.010 * S, 0.12 * S, -0.09, L.rectBaleW, L.rectBaleH, L.rectBaleD);
    const upperBotY = L.deckY + L.rectBaleH - 0.022 * S;
    addRectBale('bale_upper', 0.02 * S, upperBotY, -0.02 * S, -0.16, L.rectBaleW * 0.96, L.rectBaleH * 0.96, L.rectBaleD * 0.96);
    topStackY = upperBotY + L.rectBaleH * 0.96;
    forkEmbedPos = [0.28 * S, upperBotY + L.rectBaleH * 0.72, 0.04 * S];
  } else if (baleStyle === 'single_rect') {
    addRectBale('bale_main', 0, L.deckY - 0.010 * S, 0, 0.04, L.rectBaleW, L.rectBaleH, L.rectBaleD);
    topStackY = L.deckY + L.rectBaleH - 0.010 * S;
    forkEmbedPos = [0.30 * S, L.deckY + L.rectBaleH * 0.78, 0.04 * S];
  } else {
    // Round hay roll with concentric end coils, twine bands, and wooden wheel chocks
    const halfLen = L.rollLen * 0.5;
    const rollProfile = [
      [0, -halfLen],
      [L.rRoll * 0.86, -halfLen],
      [L.rRoll * 0.98, -halfLen + 0.055 * S],
      [L.rRoll * 1.03, -halfLen * 0.35],
      [L.rRoll * 1.04, 0],
      [L.rRoll * 1.03, halfLen * 0.35],
      [L.rRoll * 0.98, halfLen - 0.055 * S],
      [L.rRoll * 0.86, halfLen],
      [0, halfLen]
    ];
    const rollGeo = makeLatheProfile(rollProfile, 24, [1, 1, 1], 36);
    const rollCy = L.deckY + L.rRoll - 0.018 * S;
    const rollMesh = markNamedPart(makeMesh('hay_round_roll', rollGeo, matHay));
    rollMesh.rotation.z = -Math.PI * 0.5;
    rollMesh.position.set(0, rollCy, 0);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    // Concentric 3D spiral coils on both flat ends of the round roll
    for (const sgn of [-1, 1]) {
      for (const [cIdx, rFrac] of [0.34, 0.64].entries()) {
        const coil = makeMesh(
          `roll_end_coil_${sgn > 0 ? 'l' : 'r'}_${cIdx + 1}`,
          new THREE.TorusGeometry(L.rRoll * rFrac, 0.022 * S, 6, 18),
          matTuft
        );
        coil.rotation.y = Math.PI * 0.5;
        coil.position.set(sgn * (halfLen - 0.004 * S), rollCy, 0);
        animGroup.add(coil);
      }
    }

    // 3 encircling twine bands
    const bandGeo = new THREE.TorusGeometry(L.rRoll * 1.035, 0.013 * S, 6, 24);
    for (const [bIdx, bx] of [-halfLen * 0.62, 0, halfLen * 0.62].entries()) {
      const band = makeMesh(`roll_twine_band_${bIdx + 1}`, bandGeo, matTwine);
      band.rotation.y = Math.PI * 0.5;
      band.position.set(bx, rollCy, 0);
      animGroup.add(band);
    }
    bandGeo.dispose();

    // Twin wooden wedge chocks preventing roll movement
    const chockPts = [
      [-0.08 * S, 0],
      [0.08 * S, 0],
      [0.08 * S, 0.095 * S],
      [-0.04 * S, 0.025 * S]
    ];
    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chockPts, L.rollLen * 0.72, 0.012 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    for (const sgn of [-1, 1]) {
      const chock = makeMesh(`roll_chock_${sgn > 0 ? 'f' : 'b'}`, chockGeo, matWood);
      chock.position.set(0, L.deckY - 0.006 * S, sgn * (L.rRoll * 0.68));
      if (sgn > 0) chock.rotation.y = Math.PI;
      animGroup.add(chock);
    }
    chockGeo.dispose();

    // Organic straw tufts around the round roll
    const rollTuftGeo = makeTaperedTube(
      [[0, 0, 0], [0.02 * S, 0.015 * S, 0.07 * S], [0.035 * S, -0.01 * S, 0.13 * S]],
      [0.022 * S, 0.014 * S, 0.004 * S],
      8, 6,
      { profile: 'ribbon', aspect: 0.55 }
    );
    for (let ti = 0; ti < 6; ti++) {
      const ang = (ti / 6) * Math.PI * 2 + 0.35;
      const bx = (rand() - 0.5) * L.rollLen * 0.72;
      const tuft = makeMesh(`roll_tuft_${ti + 1}`, rollTuftGeo, matTuft);
      tuft.position.set(bx, rollCy + Math.sin(ang) * (L.rRoll * 0.95), Math.cos(ang) * (L.rRoll * 0.95));
      tuft.rotation.set(-ang * 0.45, (rand() - 0.5) * 0.6, (rand() - 0.5) * 0.4);
      animGroup.add(tuft);
    }
    rollTuftGeo.dispose();

    topStackY = rollCy + L.rRoll * 1.03;
    forkEmbedPos = [0.22 * S, rollCy + L.rRoll * 0.72, 0.14 * S];
  }

  // 2. Hero Asymmetric Accents: Forged Pitchfork & Brass Barn Lantern
  if (hasPitchforkAndLantern) {
    // Pitchfork embedded diagonally into the hay bale
    const forkGroup = new THREE.Group();
    forkGroup.name = 'farm_pitchfork_group';
    forkGroup.position.set(forkEmbedPos[0], forkEmbedPos[1], forkEmbedPos[2]);
    forkGroup.rotation.set(0.18, -0.32, -0.26);
    animGroup.add(forkGroup);

    const shaftLen = 0.88 * S;
    const shaftGeo = makeLatheProfile([
      [0, 0],
      [0.019 * S, 0.01 * S],
      [0.017 * S, shaftLen * 0.5],
      [0.020 * S, shaftLen * 0.92],
      [0.024 * S, shaftLen * 0.97],
      [0, shaftLen]
    ], 12);
    const forkShaft = markNamedPart(makeMesh('pitchfork_shaft', shaftGeo, matWood));
    forkShaft.position.set(0, 0.03 * S, 0);
    forkGroup.add(forkShaft);
    shaftGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, -0.01 * S],
      [0.025 * S, -0.01 * S],
      [0.024 * S, 0.075 * S],
      [0, 0.075 * S]
    ], 12);
    const forkFerrule = makeMesh('pitchfork_ferrule', ferruleGeo, matIron);
    forkGroup.add(forkFerrule);
    ferruleGeo.dispose();

    const crossGeo = makeTaperedTube(
      [[-0.105 * S, -0.035 * S, 0], [0, -0.008 * S, 0], [0.105 * S, -0.035 * S, 0]],
      [0.011 * S, 0.015 * S, 0.011 * S],
      12, 8
    );
    const forkCross = makeMesh('pitchfork_crossbar', crossGeo, matIron);
    forkGroup.add(forkCross);
    crossGeo.dispose();

    const tineGeo = makeTaperedTube(
      [[0, -0.028 * S, 0], [0, -0.14 * S, 0.018 * S], [0, -0.25 * S, 0.048 * S]],
      [0.010 * S, 0.008 * S, 0.003 * S],
      10, 6
    );
    for (const [ti, tx] of [-0.098 * S, 0, 0.098 * S].entries()) {
      const tine = makeMesh(`pitchfork_tine_${ti + 1}`, tineGeo, matIron);
      tine.position.set(tx, ti === 1 ? 0.012 * S : 0, 0);
      forkGroup.add(tine);
    }
    tineGeo.dispose();

    // Corner lantern post bolted into front-left pallet corner + brass barn lantern
    const postX = -L.palletW * 0.43;
    const postZ = L.palletD * 0.40;
    const postH = 0.64 * S;
    const lanternPost = markNamedPart(makeMesh(
      'lantern_corner_post',
      bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, postH, 0.068 * S, 0.012 * S, 1, 2.5)),
      matWood
    ));
    lanternPost.position.set(postX, L.deckY + postH * 0.5 - 0.02 * S, postZ);
    animGroup.add(lanternPost);

    const hookTopY = L.deckY + postH - 0.06 * S;
    const lanternX = postX - 0.02 * S;
    const lanternZ = postZ + 0.16 * S;
    makeStrutBetween(
      'lantern_bracket_arm',
      [postX, hookTopY, postZ],
      [lanternX, hookTopY + 0.015 * S, lanternZ],
      0.012 * S,
      matIron,
      { parent: animGroup, embed: 0.02 * S }
    );
    makeStrutBetween(
      'lantern_bracket_brace',
      [postX, hookTopY - 0.12 * S, postZ + 0.02 * S],
      [lanternX, hookTopY + 0.005 * S, lanternZ - 0.04 * S],
      0.009 * S,
      matIron,
      { parent: animGroup, embed: 0.015 * S }
    );

    const lanternCenterY = hookTopY - 0.145 * S;
    makeStrutBetween(
      'lantern_hang_link',
      [lanternX, hookTopY + 0.012 * S, lanternZ],
      [lanternX, lanternCenterY + 0.095 * S, lanternZ],
      0.008 * S,
      matBrass,
      { parent: animGroup, embed: 0.012 * S }
    );

    const lanternBaseGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.074 * S, 0.024 * S],
      [0.056 * S, 0.046 * S],
      [0, 0.046 * S]
    ], 14);
    const lanternBase = markNamedPart(makeMesh('barn_lantern_base', lanternBaseGeo, matBrass));
    lanternBase.position.set(lanternX, lanternCenterY - 0.095 * S, lanternZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
      [0, 0],
      [0.072 * S, 0],
      [0.058 * S, 0.036 * S],
      [0.028 * S, 0.056 * S],
      [0, 0.062 * S]
    ], 14);
    const lanternCap = makeMesh('barn_lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(lanternX, lanternCenterY + 0.045 * S, lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const flameGeo = makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85 });
    const lanternFlame = markNamedPart(makeMesh('barn_lantern_flame', flameGeo, matGlow, false));
    lanternFlame.position.set(lanternX, lanternCenterY - 0.005 * S, lanternZ);
    animGroup.add(lanternFlame);
    flameGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.052 * S],
      [0.048 * S, -0.052 * S],
      [0.054 * S, 0],
      [0.046 * S, 0.050 * S],
      [0, 0.050 * S]
    ], 14);
    const lanternGlass = makeMesh('barn_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, lanternCenterY, lanternZ);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    for (let g = 0; g < 3; g++) {
      const ang = (g / 3) * Math.PI * 2 + 0.4;
      const gx = lanternX + Math.cos(ang) * 0.060 * S;
      const gz = lanternZ + Math.sin(ang) * 0.060 * S;
      makeStrutBetween(
        `lantern_guard_${g + 1}`,
        [gx, lanternCenterY - 0.062 * S, gz],
        [gx, lanternCenterY + 0.052 * S, gz],
        0.0055 * S,
        matIron,
        { parent: animGroup, embed: 0.010 * S }
      );
    }
  }

  // 3. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.palletD * 0.5 + 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_hay_bale_main',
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