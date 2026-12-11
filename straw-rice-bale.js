// Asset: straw_rice_bale | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi compressed rice straw bale (rectangular flakes or cylindrical roll)
// with cinched hemp twine, harvest tag decal, optional pallet/chocks, leaning rice sheaf, iron sickle & brass lantern.

export const meta = {
  id: 'straw_rice_bale',
  name: 'Straw Rice Bale',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'stackable_prop', 'harvest_resource', 'customizable_colorway'],
  sceneTags: ['straw', 'rice', 'bale', 'harvest', 'farm', 'agriculture', 'resource', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the straw rice bale for stacking additional bales, grain sacks, or small farm props',
    side_tool_slot: 'Side twine loop on the bale flank for resting a harvest sickle or small farm tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_harvest',
      options: ['golden_harvest', 'sun_bleached', 'autumn_paddy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baleStyle: {
      type: 'select',
      group: 'structure',
      default: 'rectangular',
      options: ['rectangular', 'round_roll']
    },
    baleLength: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasHarvestBundle: {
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
      label: 'Golden Harvest Bale',
      values: {
        colorway: 'golden_harvest',
        accentColor: '',
        baleStyle: 'rectangular',
        baleLength: 1.08,
        hasHarvestBundle: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Bare Bale',
      values: {
        colorway: 'sun_bleached',
        accentColor: '',
        baleStyle: 'rectangular',
        baleLength: 0.85,
        hasHarvestBundle: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Autumn Harvest Stack',
      values: {
        colorway: 'autumn_paddy',
        accentColor: '',
        baleStyle: 'rectangular',
        baleLength: 1.30,
        hasHarvestBundle: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Lantern-Lit Harvest Bale',
      values: {
        colorway: 'golden_harvest',
        accentColor: '#FF9E2C',
        baleStyle: 'rectangular',
        baleLength: 1.10,
        hasHarvestBundle: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Rolled Rice Straw Cylinder',
      values: {
        colorway: 'autumn_paddy',
        accentColor: '#E85D4A',
        baleStyle: 'round_roll',
        baleLength: 1.00,
        hasHarvestBundle: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_harvest_cart',
    'woven_rice_basket',
    'iron_harvest_sickle',
    'bamboo_grain_sack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_harvest', 'sun_bleached', 'autumn_paddy'], 'golden_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baleStyle = pick(options.baleStyle, ['rectangular', 'round_roll'], 'rectangular');
  const baleLength = clamp(options.baleLength, 0.85, 1.30, 1.08);
  const hasHarvestBundle = options.hasHarvestBundle !== undefined ? Boolean(options.hasHarvestBundle) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, baleStyle, baleLength, hasHarvestBundle, nightMode, scale: S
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
    golden_harvest: {
      straw: '#DFB657',
      strawDeep: '#C49539',
      twine: '#8C6239',
      wood: '#8A5C35',
      ribbon: '#C9423B',
      brass: '#D4A24C',
      iron: '#3E4652',
      glow: '#FF9E2C'
    },
    sun_bleached: {
      straw: '#E5D29A',
      strawDeep: '#C8B074',
      twine: '#9B7B54',
      wood: '#9A744E',
      ribbon: '#3B7EA1',
      brass: '#C9A45A',
      iron: '#48505C',
      glow: '#FFB84D'
    },
    autumn_paddy: {
      straw: '#CE923C',
      strawDeep: '#A86E28',
      twine: '#6E4627',
      wood: '#6B4224',
      ribbon: '#B83A2D',
      brass: '#D99E3E',
      iron: '#353C46',
      glow: '#FF8A2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_harvest;
  const ribbonHex = resolveHex(accentColor, pal.ribbon);
  const glowHex = resolveHex(accentColor, pal.glow);

  const isRound = baleStyle === 'round_roll';
  const palletH = hasHarvestBundle && !isRound ? 0.085 * S : 0;
  const baleW = baleLength * S;
  const baleH = (isRound ? 0.68 : 0.54) * S;
  const baleD = (isRound ? 0.68 : 0.62) * S;
  const rBale = baleH * 0.5;
  const baleBaseY = palletH;
  const baleTopY = baleBaseY + baleH;
  const rTwine = 0.015 * S;
  const smoothK = clamp(roleProfile.smoothness, 2.25, 2.55, 2.38);

  const L = strictLayout({
    S,
    palletH,
    baleW,
    baleH,
    baleD,
    rBale,
    baleBaseY,
    baleTopY,
    rTwine,
    smoothK
  });

  const matStraw = makeMat('mat_straw_primary', 'primary_surface', {
    color: pal.straw,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'woven_basket',
    aoMode: 'warm',
    aoBottom: 0.64
  });
  const matStrawDeep = makeMat('mat_straw_inner', 'secondary_trim', {
    color: pal.strawDeep,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'cloth_fold',
    aoMode: 'warm',
    aoBottom: 0.60
  });
  const matTwine = makeMat('mat_twine_rope', 'cloth_accent', {
    color: pal.twine,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matWood = makeMat('mat_wood_pallet', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microKind: 'wood'
  });
  const matRibbon = makeMat('mat_harvest_ribbon', 'cloth_accent', {
    color: ribbonHex,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_sickle_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_lantern', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FA',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_harvest;
    const rCol = rHex(applied.accentColor, p.ribbon);
    const gCol = rHex(applied.accentColor, p.glow);
    if (matByName.mat_straw_primary) matByName.mat_straw_primary.color.set(p.straw);
    if (matByName.mat_straw_inner) matByName.mat_straw_inner.color.set(p.strawDeep);
    if (matByName.mat_twine_rope) matByName.mat_twine_rope.color.set(p.twine);
    if (matByName.mat_wood_pallet) matByName.mat_wood_pallet.color.set(p.wood);
    if (matByName.mat_harvest_ribbon) matByName.mat_harvest_ribbon.color.set(rCol);
    if (matByName.mat_sickle_iron) matByName.mat_sickle_iron.color.set(p.iron);
    if (matByName.mat_brass_lantern) matByName.mat_brass_lantern.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gCol);
      setDayEmissive(matByName.mat_lantern_glow, gCol, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gCol, 1.55);
    }
  });

  // --- Base Support: Wooden Harvest Pallet (Rectangular) or Chock Wedges (Round Roll) ---
  if (hasHarvestBundle && !isRound) {
    const palletW = L.baleW + 0.16 * S;
    const palletD = L.baleD + 0.14 * S;
    const runnerH = 0.052 * S;
    const slatH = 0.036 * S;
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(palletW, runnerH, 0.088 * S, 0.012 * S, 1, 2.6));
    for (const [ri, rz] of [[1, -palletD * 0.34], [2, palletD * 0.34]]) {
      const runner = markNamedPart(makeMesh(`pallet_runner_${ri}`, runnerGeo, matWood));
      runner.position.set(0, runnerH * 0.5, rz);
      animGroup.add(runner);
    }
    runnerGeo.dispose();

    const slatCount = 5;
    const slatW = (palletW - 0.12 * S) / slatCount - 0.025 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, slatH, palletD, 0.009 * S, 1, 2.5));
    for (let si = 0; si < slatCount; si++) {
      const sx = -palletW * 0.42 + (si / (slatCount - 1)) * palletW * 0.84;
      const slat = makeMesh(`pallet_slat_${si + 1}`, slatGeo, matWood);
      slat.position.set(sx, runnerH + slatH * 0.5 - 0.004 * S, 0);
      slat.rotation.y = (rand() - 0.5) * 0.035;
      animGroup.add(slat);
    }
    slatGeo.dispose();
  } else if (isRound) {
    const chockPts = [
      [-0.085 * S, 0],
      [0.085 * S, 0],
      [0.065 * S, 0.095 * S],
      [-0.075 * S, 0.035 * S]
    ];
    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chockPts, L.baleW * 0.78, 0.010 * S, {
      axis: 'x',
      cornerRadius: 0.012 * S,
      bevelSegments: 1
    }));
    for (const [ci, sz] of [[1, 1], [2, -1]]) {
      const chock = markNamedPart(makeMesh(`roll_chock_${ci}`, chockGeo, matWood));
      chock.position.set(0, 0, sz * (L.rBale * 0.62));
      if (sz < 0) chock.rotation.y = Math.PI;
      animGroup.add(chock);
    }
    chockGeo.dispose();
  }

  // --- Primary Mass: Straw Rice Bale ---
  const twineXs = baleLength >= 1.15
    ? [-L.baleW * 0.31, 0, L.baleW * 0.31]
    : [-L.baleW * 0.27, L.baleW * 0.27];

  if (!isRound) {
    const flakeCount = 3;
    const flakeW = L.baleW / flakeCount + 0.025 * S;
    for (let fi = 0; fi < flakeCount; fi++) {
      const fx = (fi - 1) * (L.baleW / flakeCount - 0.008 * S);
      const isCenter = fi === 1;
      const fh = L.baleH * (isCenter ? 1.02 : 0.985);
      const fd = L.baleD * (isCenter ? 1.02 : 0.99);
      const fGeo = makeRoundedBox(flakeW, fh, fd, 0.085 * S, 2, L.smoothK, 0.96);
      const fMesh = markNamedPart(makeMesh(`bale_straw_flake_${fi + 1}`, fGeo, isCenter ? matStraw : matStrawDeep));
      fMesh.position.set(fx, L.baleBaseY + fh * 0.5 - 0.006 * S, (rand() - 0.5) * 0.012 * S);
      fMesh.rotation.set((rand() - 0.5) * 0.02, (rand() - 0.5) * 0.025, (rand() - 0.5) * 0.02);
      animGroup.add(fMesh);
      fGeo.dispose();
    }

    // Layered horizontal compressed straw ribs along front & back faces for tactile reads
    const ribGeo = makeRoundedBox(L.baleW * 0.96, 0.055 * S, L.baleD + 0.018 * S, 0.022 * S, 2, 2.3);
    for (const [ri, ryFrac] of [[1, 0.28], [2, 0.68]]) {
      const rib = makeMesh(`bale_straw_layer_${ri}`, ribGeo, ri === 1 ? matStraw : matStrawDeep);
      rib.position.set(0, L.baleBaseY + L.baleH * ryFrac, 0);
      animGroup.add(rib);
    }
    ribGeo.dispose();

    // Organic tufted straw end-caps poking out of left & right cut faces
    const tuftGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.6, scaleX: 0.72, scaleY: 1.12, scaleZ: 1.38, seed: 11
    });
    for (const sx of [-1, 1]) {
      for (const [ti, tyOff, tzOff] of [[1, -0.10, -0.13], [2, 0.08, 0.12], [3, -0.04, 0.15], [4, 0.11, -0.11]]) {
        const tuft = makeMesh(`bale_end_tuft_${sx > 0 ? 'l' : 'r'}_${ti}`, tuftGeo, ti % 2 === 0 ? matStraw : matStrawDeep);
        tuft.position.set(
          sx * (L.baleW * 0.50 - 0.015 * S),
          L.baleBaseY + L.baleH * 0.5 + tyOff * S,
          tzOff * S
        );
        tuft.rotation.set(0.2 * ti, 0.3 * sx, 0.15 * ti);
        animGroup.add(tuft);
      }
    }
    tuftGeo.dispose();

    // Tightly cinched hemp twine loops + knots
    for (const [bi, bx] of twineXs.entries()) {
      const halfH = L.baleH * 0.5 + 0.008 * S;
      const halfD = L.baleD * 0.5 + 0.008 * S;
      const cy = L.baleBaseY + L.baleH * 0.5;
      const loopPts = [];
      const steps = 16;
      for (let k = 0; k < steps; k++) {
        const ang = (k / steps) * Math.PI * 2;
        const cs = Math.cos(ang);
        const sn = Math.sin(ang);
        const sgnZ = cs >= 0 ? 1 : -1;
        const sgnY = sn >= 0 ? 1 : -1;
        const pz = sgnZ * Math.pow(Math.abs(cs), 0.52) * halfD;
        const py = cy + sgnY * Math.pow(Math.abs(sn), 0.52) * halfH;
        loopPts.push([bx, py, pz]);
      }
      const ropeGeo = makeTaperedTube(loopPts, L.rTwine, 24, 8, { closed: true, profile: 'round' });
      const ropeMesh = markNamedPart(makeMesh(`bale_twine_loop_${bi + 1}`, ropeGeo, matTwine));
      animGroup.add(ropeMesh);
      ropeGeo.dispose();

      const knotGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.0, seed: 20 + bi });
      const knot = makeMesh(`bale_twine_knot_${bi + 1}`, knotGeo, matTwine);
      knot.position.set(bx, L.baleTopY + 0.008 * S, L.baleD * 0.36);
      animGroup.add(knot);
      knotGeo.dispose();

      const tailPts = [
        [bx, L.baleTopY + 0.008 * S, L.baleD * 0.36],
        [bx + 0.035 * S, L.baleTopY + 0.022 * S, L.baleD * 0.44],
        [bx + 0.068 * S, L.baleTopY - 0.015 * S, L.baleD * 0.51]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.011 * S, 0.009 * S, 0.005 * S], 8, 6);
      animGroup.add(makeMesh(`bale_twine_tail_${bi + 1}`, tailGeo, matTwine));
      tailGeo.dispose();
    }
  } else {
    // Round rolled straw cylinder along X with pinched twine grooves
    const halfL = L.baleW * 0.5;
    const rollPairs = [
      [0, -halfL],
      [L.rBale * 0.84, -halfL + 0.012 * S],
      [L.rBale * 0.98, -halfL * 0.86],
      [L.rBale * 1.02, -halfL * 0.62],
      [L.rBale * 0.94, -halfL * 0.52],
      [L.rBale * 1.03, -halfL * 0.22],
      [L.rBale * 1.04, 0],
      [L.rBale * 1.03, halfL * 0.22],
      [L.rBale * 0.94, halfL * 0.52],
      [L.rBale * 1.02, halfL * 0.62],
      [L.rBale * 0.98, halfL * 0.86],
      [L.rBale * 0.84, halfL - 0.012 * S],
      [0, halfL]
    ];
    const rollGeo = makeLatheProfile(rollPairs, 24);
    const rollMesh = markNamedPart(makeMesh('bale_straw_roll', rollGeo, matStraw));
    rollMesh.rotation.z = -Math.PI * 0.5;
    rollMesh.position.set(0, L.baleBaseY + L.rBale, 0);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    // Spiral straw roll ridges on both end caps
    for (const sx of [-1, 1]) {
      const spiralPts = [];
      const turns = 2.4;
      const segs = 22;
      for (let k = 0; k <= segs; k++) {
        const u = k / segs;
        const ang = u * Math.PI * 2 * turns;
        const rad = (0.045 + u * 0.245) * S;
        spiralPts.push([
          sx * (halfL + 0.004 * S),
          L.baleBaseY + L.rBale + Math.sin(ang) * rad,
          Math.cos(ang) * rad
        ]);
      }
      const spGeo = makeTaperedTube(spiralPts, 0.014 * S, 24, 6);
      animGroup.add(makeMesh(`bale_roll_spiral_${sx > 0 ? 'l' : 'r'}`, spGeo, matStrawDeep));
      spGeo.dispose();
    }

    // Cinched circular twine bands around the roll grooves
    for (const [bi, bx] of [[-halfL * 0.52], [halfL * 0.52]].map((v, i) => [i, v[0]])) {
      const ringPts = [];
      const steps = 18;
      const rLoop = L.rBale * 0.96 + 0.008 * S;
      for (let k = 0; k < steps; k++) {
        const ang = (k / steps) * Math.PI * 2;
        ringPts.push([bx, L.baleBaseY + L.rBale + Math.sin(ang) * rLoop, Math.cos(ang) * rLoop]);
      }
      const ropeGeo = makeTaperedTube(ringPts, L.rTwine, 24, 8, { closed: true, profile: 'round' });
      animGroup.add(markNamedPart(makeMesh(`bale_twine_loop_${bi + 1}`, ropeGeo, matTwine)));
      ropeGeo.dispose();

      const knotGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.9, scaleZ: 1.0, seed: 30 + bi });
      const knot = makeMesh(`bale_twine_knot_${bi + 1}`, knotGeo, matTwine);
      knot.position.set(bx, L.baleBaseY + L.rBale + rLoop * 0.86, rLoop * 0.52);
      animGroup.add(knot);
      knotGeo.dispose();
    }
  }

  // --- Front Harvest Stamp Tag mounted on the right twine band ---
  const tagX = twineXs[twineXs.length - 1];
  const tagY = L.baleBaseY + L.baleH * 0.56;
  const tagZ = L.baleD * 0.5 + 0.024 * S;
  const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.105 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const tagPlate = markNamedPart(makeMesh('harvest_tag_plate', tagPlateGeo, matWood));
  tagPlate.position.set(tagX, tagY, tagZ);
  tagPlate.rotation.z = -0.10;
  animGroup.add(tagPlate);
  tagPlateGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_harvest_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5E7C6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A4E24';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#C9423B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(42, h - 24);
    ctx2d.quadraticCurveTo(56, h * 0.42, 86, 26);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D49B2A';
    for (let k = 0; k < 4; k++) {
      ctx2d.beginPath();
      ctx2d.ellipse(62 + k * 9, 44 + k * 11, 9, 4, -0.5, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#4A2E14';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PADI', w * 0.64, h * 0.42, w * 0.50);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#9C3B2B';
    ctx2d.fillText('GRADE A', w * 0.64, h * 0.72, w * 0.50);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.04 });
  mountSurfaceDecal('harvest_tag_label', tagPlate, matTagDecal, [0.138 * S, 0.086 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Always-Present Loose Rice Straw Stalks (Top, Back & Floor Scatter) ---
  const stalkSpecs = [
    [[-0.32, L.baleTopY + 0.004, -0.08], [-0.14, L.baleTopY + 0.022, 0.04], [0.06, L.baleTopY + 0.006, 0.14]],
    [[0.12, L.baleTopY + 0.004, -0.16], [0.26, L.baleTopY + 0.020, -0.06], [0.40, L.baleTopY + 0.008, 0.05]],
    [[-0.24, L.baleTopY + 0.005, -0.18], [-0.08, L.baleTopY + 0.018, -0.22], [0.10, L.baleTopY + 0.005, -0.16]],
    [[-0.44, 0.010, L.baleD * 0.56], [-0.26, 0.016, L.baleD * 0.62], [-0.08, 0.010, L.baleD * 0.58]],
    [[0.10, 0.010, -L.baleD * 0.58], [0.26, 0.015, -L.baleD * 0.63], [0.42, 0.010, -L.baleD * 0.55]],
    [[-0.36, 0.010, -L.baleD * 0.56], [-0.18, 0.016, -L.baleD * 0.60], [-0.02, 0.010, -L.baleD * 0.56]]
  ];
  for (const [si, ptsRaw] of stalkSpecs.entries()) {
    const pts = ptsRaw.map(([px, py, pz]) => [px * S, py, pz]);
    const stGeo = makeTaperedTube(pts, [0.009 * S, 0.008 * S, 0.005 * S], 8, 6);
    animGroup.add(makeMesh(`loose_straw_stalk_${si + 1}`, stGeo, si % 2 === 0 ? matStraw : matStrawDeep));
    stGeo.dispose();
  }

  // --- Hero Asymmetric Harvest Bundle: Propped Rice Sheaf, Iron Sickle & Brass Farm Lantern ---
  if (hasHarvestBundle) {
    // 1. Propped Rice Sheaf Bundle resting cleanly against front-right flank (sum-of-radii spacing, y >= 0)
    const rSheaf = 0.125 * S;
    const sheafH = 0.56 * S;
    const sheafX = L.baleW * 0.34;
    const sheafZ = L.baleD * 0.5 + rSheaf + 0.022 * S;
    const sheafTiltX = -0.24;
    const sheafLiftY = rSheaf * Math.sin(Math.abs(sheafTiltX)) + 0.004 * S;

    const sheafPairs = [
      [0, 0],
      [rSheaf * 1.04, 0.015 * S],
      [rSheaf * 0.92, sheafH * 0.24],
      [rSheaf * 0.52, sheafH * 0.52],
      [rSheaf * 0.88, sheafH * 0.80],
      [rSheaf * 0.72, sheafH * 0.96],
      [0, sheafH]
    ];
    const sheafGeo = makeLatheProfile(sheafPairs, 14);
    const sheafMesh = markNamedPart(makeMesh('harvest_rice_sheaf', sheafGeo, matStraw));
    sheafMesh.position.set(sheafX, sheafLiftY, sheafZ);
    sheafMesh.rotation.set(sheafTiltX, 0.18, 0.08);
    animGroup.add(sheafMesh);
    sheafGeo.dispose();

    // Red harvest cloth ribbon around the sheaf waist
    const sashPts = [];
    const rWaist = rSheaf * 0.56 + 0.010 * S;
    for (let k = 0; k < 14; k++) {
      const ang = (k / 14) * Math.PI * 2;
      sashPts.push([Math.cos(ang) * rWaist, sheafH * 0.52, Math.sin(ang) * rWaist]);
    }
    const sashGeo = makeTaperedTube(sashPts, 0.016 * S, 16, 6, { closed: true, profile: 'strap', aspect: 1.8 });
    const sashMesh = makeMesh('sheaf_harvest_ribbon', sashGeo, matRibbon);
    sashMesh.position.copy(sheafMesh.position);
    sashMesh.rotation.copy(sheafMesh.rotation);
    animGroup.add(sashMesh);
    sashGeo.dispose();

    // 5 drooping golden rice grain panicles crowning the sheaf
    const grainGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.65, scaleY: 1.75, scaleZ: 0.65, seed: 44 });
    for (let pi = 0; pi < 5; pi++) {
      const pAng = (pi / 5) * Math.PI * 2 + 0.35;
      const pDirX = Math.cos(pAng);
      const pDirZ = Math.sin(pAng);
      const pPts = [
        [pDirX * 0.03 * S, sheafH * 0.88, pDirZ * 0.03 * S],
        [pDirX * 0.08 * S, sheafH + 0.07 * S, pDirZ * 0.08 * S],
        [pDirX * 0.15 * S, sheafH + 0.02 * S, pDirZ * 0.15 * S]
      ];
      const stemGeo = makeTaperedTube(pPts, [0.008 * S, 0.006 * S, 0.004 * S], 8, 6);
      const stem = makeMesh(`rice_panicle_stem_${pi + 1}`, stemGeo, matStrawDeep);
      stem.position.copy(sheafMesh.position);
      stem.rotation.copy(sheafMesh.rotation);
      animGroup.add(stem);
      stemGeo.dispose();

      const grainHead = makeMesh(`rice_panicle_grain_${pi + 1}`, grainGeo, matStraw);
      const localTip = new THREE.Vector3(pDirX * 0.15 * S, sheafH + 0.01 * S, pDirZ * 0.15 * S);
      localTip.applyEuler(sheafMesh.rotation).add(sheafMesh.position);
      grainHead.position.copy(localTip);
      grainHead.rotation.set(pDirZ * 0.85, pAng, -pDirX * 0.85);
      animGroup.add(grainHead);
    }
    grainGeo.dispose();

    // 2. Forged Iron Harvest Sickle tucked into the top-left of the bale
    const sickleX = -L.baleW * 0.24;
    const sickleY = L.baleTopY + 0.016 * S;
    const sickleZ = 0.02 * S;
    const handlePairs = [
      [0, 0],
      [0.020 * S, 0.010 * S],
      [0.024 * S, 0.09 * S],
      [0.019 * S, 0.18 * S],
      [0, 0.19 * S]
    ];
    const handleGeo = makeLatheProfile(handlePairs, 12);
    const handleMesh = markNamedPart(makeMesh('sickle_wood_handle', handleGeo, matWood));
    handleMesh.position.set(sickleX, sickleY, sickleZ);
    handleMesh.rotation.set(Math.PI * 0.5, 0.35, -0.18);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.003 * S], [0.022 * S, 0.028 * S], [0, 0.030 * S]
    ], 12);
    const ferruleMesh = makeMesh('sickle_brass_ferrule', ferruleGeo, matBrass);
    ferruleMesh.position.set(sickleX - 0.012 * S, sickleY + 0.004 * S, sickleZ + 0.175 * S);
    ferruleMesh.rotation.copy(handleMesh.rotation);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const bladePts = [
      [0, 0],
      [0.030 * S, 0.055 * S],
      [0.105 * S, 0.130 * S],
      [0.195 * S, 0.155 * S],
      [0.245 * S, 0.115 * S],
      [0.210 * S, 0.088 * S],
      [0.140 * S, 0.096 * S],
      [0.068 * S, 0.055 * S],
      [0.022 * S, -0.008 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.010 * S, 0.003 * S, {
      axis: 'y',
      cornerRadius: 0.006 * S,
      bevelSegments: 1
    }));
    const bladeMesh = markNamedPart(makeMesh('sickle_iron_blade', bladeGeo, matIron));
    bladeMesh.position.set(sickleX - 0.012 * S, sickleY + 0.010 * S, sickleZ + 0.185 * S);
    bladeMesh.rotation.set(0.06, -0.25, 0.04);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // 3. Cozy Brass Harvest Lantern seated on the ground/pallet front-left for warm night illumination
    const rLantern = 0.072 * S;
    const lanX = -L.baleW * 0.42;
    const lanZ = L.baleD * 0.5 + rLantern + 0.042 * S;
    const lanBaseY = 0;

    const lanBaseGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 1.05, 0.006 * S],
      [rLantern * 0.96, 0.048 * S],
      [rLantern * 0.72, 0.064 * S],
      [0, 0.066 * S]
    ], 16);
    const lanBase = markNamedPart(makeMesh('harvest_lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(lanX, lanBaseY, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.68, 0.004 * S],
      [rLantern * 0.76, 0.065 * S],
      [rLantern * 0.66, 0.128 * S],
      [0, 0.130 * S]
    ], 16);
    const lanGlass = makeMesh('harvest_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanBaseY + 0.062 * S, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.78, scaleY: 1.45, scaleZ: 0.78, seed: 51 });
    const lanCore = markNamedPart(makeMesh('harvest_lantern_flame', lanCoreGeo, matGlow, false));
    lanCore.position.set(lanX, lanBaseY + 0.122 * S, lanZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 1.08, 0.005 * S],
      [rLantern * 0.84, 0.036 * S],
      [rLantern * 0.44, 0.066 * S],
      [rLantern * 0.22, 0.082 * S],
      [0, 0.088 * S]
    ], 16);
    const lanCap = makeMesh('harvest_lantern_cap', lanCapGeo, matBrass);
    lanCap.position.set(lanX, lanBaseY + 0.188 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const cAng = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = lanX + Math.cos(cAng) * rLantern * 0.84;
      const cz = lanZ + Math.sin(cAng) * rLantern * 0.84;
      makeStrutBetween(
        `lantern_guard_${ci + 1}`,
        [cx, lanBaseY + 0.056 * S, cz],
        [cx, lanBaseY + 0.196 * S, cz],
        0.007 * S,
        matBrass,
        { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
      );
    }

    const bailPts = [
      [lanX - rLantern * 0.55, lanBaseY + 0.230 * S, lanZ],
      [lanX - rLantern * 0.42, lanBaseY + 0.305 * S, lanZ],
      [lanX, lanBaseY + 0.328 * S, lanZ],
      [lanX + rLantern * 0.42, lanBaseY + 0.305 * S, lanZ],
      [lanX + rLantern * 0.55, lanBaseY + 0.230 * S, lanZ]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.007 * S, 14, 6);
    animGroup.add(makeMesh('harvest_lantern_bail', bailGeo, matIron));
    bailGeo.dispose();
  }

  // --- Standard Sockets & Physics Collider ---
  addSocket('top_stack', animGroup, [0, L.baleTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('side_tool_slot', animGroup, [-(L.baleW * 0.5 + 0.02 * S), L.baleBaseY + L.baleH * 0.55, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_straw_rice_bale',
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