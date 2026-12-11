// Asset: gold_bullion_pallet | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Industrial reserve bullion pallet with cross-stacked trapezoidal ingots, tension straps & RFID vault beacon.
export const meta = {
  id: 'gold_bullion_pallet',
  name: 'Gold Bullion Pallet',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'loot_source', 'stackable_cargo', 'customizable_colorway'],
  sceneTags: ['gold', 'bullion', 'pallet', 'vault', 'bank', 'treasure', 'cargo', 'heist', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center top of the bullion stack for placing manifest clipboards, small crates, or extra ingots',
    slot_1: 'Left top stacking slot on the bullion surface',
    slot_2: 'Right top stacking slot on the bullion surface',
    front_entry: 'Front forklift tine bay and security scanner docking point'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'central_bank',
      options: ['central_bank', 'heist_timber', 'platinum_reserve']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasSecurityStraps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasVaultBeacon: {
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
      label: 'Central Bank Bullion Pallet',
      values: { colorway: 'central_bank', accentColor: '', tierCount: 4, hasSecurityStraps: true, hasVaultBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unstrapped Half-Pallet',
      values: { colorway: 'heist_timber', accentColor: '', tierCount: 2, hasSecurityStraps: false, hasVaultBeacon: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sovereign Reserve Stack',
      values: { colorway: 'central_bank', accentColor: '#FF9E2C', tierCount: 5, hasSecurityStraps: true, hasVaultBeacon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Vault Night Pallet',
      values: { colorway: 'platinum_reserve', accentColor: '#00E5FF', tierCount: 4, hasSecurityStraps: true, hasVaultBeacon: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Inspection Bullion Stack',
      values: { colorway: 'heist_timber', accentColor: '#3FB950', tierCount: 3, hasSecurityStraps: false, hasVaultBeacon: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vault_forklift_jack',
    'armored_cash_cart',
    'gold_ingot_crate',
    'bank_vault_door'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['central_bank', 'heist_timber', 'platinum_reserve'], 'central_bank');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 2, 5, 4);
  const hasSecurityStraps = options.hasSecurityStraps !== undefined ? Boolean(options.hasSecurityStraps) : true;
  const hasVaultBeacon = options.hasVaultBeacon !== undefined ? Boolean(options.hasVaultBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierCount, hasSecurityStraps, hasVaultBeacon, nightMode, scale: scaleVal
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
    central_bank: {
      bullion: '#F2B83B',
      bullionStamp: '#D99B26',
      pallet: '#9A6B3E',
      palletTrim: '#754D29',
      steel: '#3A424D',
      strap: '#2F3640',
      rubber: '#282C33',
      accent: '#3FB950'
    },
    heist_timber: {
      bullion: '#FFCA3A',
      bullionStamp: '#E0A422',
      pallet: '#8C5E35',
      palletTrim: '#634022',
      steel: '#49505C',
      strap: '#C98A2C',
      rubber: '#2D2B2A',
      accent: '#FF9E2C'
    },
    platinum_reserve: {
      bullion: '#D8E2EC',
      bullionStamp: '#B2C0CE',
      pallet: '#4F5A68',
      palletTrim: '#39424E',
      steel: '#2C333D',
      strap: '#222831',
      rubber: '#20242A',
      accent: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.central_bank;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const palletW = 1.18 * S;
  const palletD = 1.02 * S;
  const skidH = 0.026 * S;
  const blockH = 0.088 * S;
  const stringerH = 0.024 * S;
  const deckH = 0.028 * S;
  const deckTopY = skidH + blockH + stringerH + deckH;
  const rubberH = 0.010 * S;
  const matTopY = deckTopY + rubberH;
  const stackSpan = 0.86 * S;
  const barGap = 0.018 * S;
  const barL = (stackSpan - barGap) * 0.5;
  const barW = (stackSpan - 3 * barGap) * 0.25;
  const barH = 0.094 * S;
  const tierStepY = barH + 0.0015 * S;
  const stackTopY = matTopY + tierCount * tierStepY;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, palletW, palletD, skidH, blockH, stringerH, deckH, deckTopY,
    rubberH, matTopY, stackSpan, barGap, barL, barW, barH, tierStepY, stackTopY,
    tierCount, hasSecurityStraps, hasVaultBeacon, smooth
  });

  const matBullion = makeMat('mat_gold_bullion', 'primary_surface', {
    color: pal.bullion,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.94,
    hdrClearcoat: 0.25,
    hdrClearcoatRoughness: 0.16,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.18
  });
  const matBullionStamp = makeMat('mat_gold_stamp', 'secondary_trim', {
    color: pal.bullionStamp,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPallet = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.pallet,
    roughness: 0.78,
    metalness: 0.03,
    weathering: 'subtle'
  });
  const matPalletTrim = makeMat('mat_pallet_trim', 'wood_natural', {
    color: pal.palletTrim,
    roughness: 0.82,
    metalness: 0.03,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.24
  });
  const matStrap = makeMat('mat_security_strap', 'metal_hardware', {
    color: pal.strap,
    roughness: 0.38,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.32
  });
  const matLed = makeMat('mat_beacon_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLens = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#CFEFFF',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.central_bank;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_gold_bullion) matByName.mat_gold_bullion.color.set(p.bullion);
    if (matByName.mat_gold_stamp) matByName.mat_gold_stamp.color.set(p.bullionStamp);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.pallet);
    if (matByName.mat_pallet_trim) matByName.mat_pallet_trim.color.set(p.palletTrim);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_security_strap) matByName.mat_security_strap.color.set(p.strap);
    if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
    if (matByName.mat_beacon_led) {
      matByName.mat_beacon_led.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_led, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_led, gHex, 1.45);
    }
  });

  const palletGroup = new THREE.Group();
  palletGroup.name = 'pallet_base_group';
  animGroup.add(palletGroup);

  const runnerW = 0.145 * S;
  const runnerGeo = makeRoundedBox(runnerW, L.skidH, L.palletD, 0.006 * S, 1, L.smooth);
  const runnerXs = [-L.palletW * 0.5 + runnerW * 0.5, 0, L.palletW * 0.5 - runnerW * 0.5];
  for (const [ri, rx] of runnerXs.entries()) {
    const runner = markNamedPart(makeMesh(`pallet_runner_${ri + 1}`, runnerGeo, matPalletTrim));
    runner.position.set(rx, L.skidH * 0.5, 0);
    palletGroup.add(runner);
  }
  runnerGeo.dispose();

  const blockW = 0.132 * S;
  const blockD = 0.132 * S;
  const blockGeo = makeRoundedBox(blockW, L.blockH + 0.008 * S, blockD, 0.008 * S, 1, L.smooth);
  const blockZs = [-L.palletD * 0.5 + blockD * 0.5 + 0.006 * S, 0, L.palletD * 0.5 - blockD * 0.5 - 0.006 * S];
  let bIdx = 0;
  for (const rx of runnerXs) {
    for (const bz of blockZs) {
      bIdx += 1;
      const block = makeMesh(`pallet_block_${bIdx}`, blockGeo, matPalletTrim);
      block.position.set(rx, L.skidH + L.blockH * 0.5, bz);
      palletGroup.add(block);
    }
  }
  blockGeo.dispose();

  const stringerD = 0.136 * S;
  const stringerGeo = makeRoundedBox(L.palletW - 0.012 * S, L.stringerH, stringerD, 0.006 * S, 1, L.smooth);
  for (const [si, sz] of blockZs.entries()) {
    const stringer = makeMesh(`pallet_stringer_${si + 1}`, stringerGeo, matPallet);
    stringer.position.set(0, L.skidH + L.blockH + L.stringerH * 0.5, sz);
    palletGroup.add(stringer);
  }
  stringerGeo.dispose();

  const plankCount = 5;
  const plankGap = 0.022 * S;
  const plankD = (L.palletD - (plankCount - 1) * plankGap) / plankCount;
  const plankGeo = makeRoundedBox(L.palletW, L.deckH, plankD, 0.007 * S, 1, L.smooth);
  for (let pi = 0; pi < plankCount; pi += 1) {
    const pz = -L.palletD * 0.5 + plankD * 0.5 + pi * (plankD + plankGap);
    const plank = markNamedPart(makeMesh(`pallet_deck_plank_${pi + 1}`, plankGeo, matPallet));
    plank.position.set(0, L.skidH + L.blockH + L.stringerH + L.deckH * 0.5, pz);
    plank.rotation.z = (rand() - 0.5) * 0.006;
    palletGroup.add(plank);
  }
  plankGeo.dispose();

  const rubberPadGeo = makeRoundedBox(L.stackSpan + 0.044 * S, L.rubberH, L.stackSpan + 0.044 * S, 0.004 * S, 1, 2.5);
  const rubberPad = markNamedPart(makeMesh('pallet_antislip_mat', rubberPadGeo, matRubber));
  rubberPad.position.set(0, L.deckTopY + L.rubberH * 0.5, 0);
  palletGroup.add(rubberPad);
  rubberPadGeo.dispose();

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.deckH + L.stringerH + 0.016 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const guard = makeMesh(`pallet_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matSteel);
      guard.position.set(
        sx * (L.palletW * 0.5 - 0.022 * S),
        L.skidH + L.blockH + (L.stringerH + L.deckH) * 0.5,
        sz * (L.palletD * 0.5 - 0.022 * S)
      );
      palletGroup.add(guard);

      const rivet = makeMesh(`pallet_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      rivet.position.set(
        sx * (L.palletW * 0.5 + 0.008 * S),
        L.skidH + L.blockH + (L.stringerH + L.deckH) * 0.5,
        sz * (L.palletD * 0.5 - 0.018 * S)
      );
      palletGroup.add(rivet);
    }
  }
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  const stencilPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const frontPlate = markNamedPart(makeMesh('pallet_front_plate', stencilPlateGeo, matSteel));
  frontPlate.position.set(0, L.skidH + L.blockH * 0.54, L.palletD * 0.5 + 0.004 * S);
  palletGroup.add(frontPlate);

  const backPlate = makeMesh('pallet_back_plate', stencilPlateGeo, matSteel);
  backPlate.position.set(0, L.skidH + L.blockH * 0.54, -L.palletD * 0.5 - 0.004 * S);
  palletGroup.add(backPlate);
  stencilPlateGeo.dispose();

  const matReserveDecal = makeCanvasDecal('mat_pallet_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let i = -h; i < w; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 14, 0);
      ctx2d.lineTo(i + 14 - 16, 16);
      ctx2d.lineTo(i - 16, 16);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 20, w - 12, h - 26);
    ctx2d.fillStyle = '#F5C443';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AU 999.9 RESERVE', w * 0.5, h * 0.52, w - 36);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('LOT-04 // HEAVY CARGO', w * 0.5, h * 0.78, w - 36);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('pallet_front_stencil', frontPlate, matReserveDecal, [0.29 * S, 0.060 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: palletGroup
  });
  mountSurfaceDecal('pallet_back_stencil', backPlate, matReserveDecal, [0.29 * S, 0.060 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: palletGroup
  });

  const stackGroup = new THREE.Group();
  stackGroup.name = 'bullion_stack_group';
  animGroup.add(stackGroup);

  const barGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.barW, L.barH, L.barL, 0.014 * S, 1, 2.35, 0.76)
  );
  const stampGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.barW * 0.48, 0.006 * S, L.barL * 0.54, 0.002 * S, 1, 2.6)
  );

  let barCount = 0;
  for (let t = 0; t < L.tierCount; t += 1) {
    const isEven = t % 2 === 0;
    const tierY = L.matTopY + t * L.tierStepY + L.barH * 0.5;
    const isTopTier = t === L.tierCount - 1;

    for (let r = 0; r < 2; r += 1) {
      const majorCoord = -L.stackSpan * 0.5 + L.barL * 0.5 + r * (L.barL + L.barGap);
      for (let c = 0; c < 4; c += 1) {
        const minorCoord = -L.stackSpan * 0.5 + L.barW * 0.5 + c * (L.barW + L.barGap);
        barCount += 1;
        const bx = (isEven ? minorCoord : majorCoord) + (rand() - 0.5) * 0.004 * S;
        const bz = (isEven ? majorCoord : minorCoord) + (rand() - 0.5) * 0.004 * S;
        const yaw = (isEven ? 0 : Math.PI * 0.5) + (rand() - 0.5) * 0.016;

        const bar = makeMesh(`bullion_bar_${barCount}`, barGeo, matBullion);
        bar.position.set(bx, tierY, bz);
        bar.rotation.y = yaw;
        stackGroup.add(bar);

        if (isTopTier) {
          const stamp = makeMesh(`bullion_stamp_${barCount}`, stampGeo, matBullionStamp);
          stamp.position.set(bx, tierY + L.barH * 0.5 + 0.0015 * S, bz);
          stamp.rotation.y = yaw;
          stackGroup.add(stamp);
        }
      }
    }
  }

  if (!L.hasSecurityStraps) {
    const looseBar = markNamedPart(makeMesh('bullion_loose_hero_bar', barGeo, matBullion));
    looseBar.position.set(0.08 * S, L.stackTopY + L.barH * 0.5, 0.06 * S);
    looseBar.rotation.y = 0.42;
    stackGroup.add(looseBar);

    const looseStamp = makeMesh('bullion_loose_hero_stamp', stampGeo, matBullionStamp);
    looseStamp.position.set(0.08 * S, L.stackTopY + L.barH + 0.0015 * S, 0.06 * S);
    looseStamp.rotation.y = 0.42;
    stackGroup.add(looseStamp);
  }
  barGeo.dispose();
  stampGeo.dispose();

  if (L.hasSecurityStraps) {
    const strapHalfZ = L.stackSpan * 0.5 + 0.012 * S;
    const strapBotY = L.skidH + L.blockH + L.stringerH * 0.45;
    const strapTopY = L.stackTopY + 0.010 * S;
    const strapXs = [-L.stackSpan * 0.26, L.stackSpan * 0.26];

    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.022 * S, 0.062 * S, 0.005 * S, 1, 2.8));
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.072 * S, 0.004 * S, 1, 2.8));

    for (const [si, sx] of strapXs.entries()) {
      const loopPts = [
        [sx, strapBotY, -strapHalfZ],
        [sx, strapTopY, -strapHalfZ],
        [sx, strapTopY, strapHalfZ],
        [sx, strapBotY, strapHalfZ]
      ];
      const strapGeo = makeTaperedTube(loopPts, 0.006 * S, 32, 6, {
        closed: true,
        profile: 'strap',
        aspect: 3.8,
        normalHint: [1, 0, 0]
      });
      const strapMesh = markNamedPart(makeMesh(`security_strap_${si + 1}`, strapGeo, matStrap));
      animGroup.add(strapMesh);
      strapGeo.dispose();

      const topBuckle = makeMesh(`strap_top_buckle_${si + 1}`, buckleGeo, matSteel);
      topBuckle.position.set(sx, strapTopY + 0.004 * S, 0);
      animGroup.add(topBuckle);

      const frontBuckle = makeMesh(`strap_front_buckle_${si + 1}`, buckleGeo, matSteel);
      frontBuckle.position.set(sx, L.matTopY + L.tierCount * L.tierStepY * 0.5, strapHalfZ + 0.004 * S);
      frontBuckle.rotation.x = Math.PI * 0.5;
      animGroup.add(frontBuckle);

      for (const sz of [-1, 1]) {
        const cap = makeMesh(`strap_corner_cap_${si + 1}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matRubber);
        cap.position.set(sx, L.stackTopY + 0.002 * S, sz * (L.stackSpan * 0.5 - 0.012 * S));
        animGroup.add(cap);
      }
    }
    cornerCapGeo.dispose();
    buckleGeo.dispose();

    const sealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.075 * S, 0.045 * S], [0.075 * S, 0.045 * S], [0.090 * S, 0], [0.075 * S, -0.045 * S], [-0.075 * S, -0.045 * S], [-0.090 * S, 0]],
      0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const topSeal = markNamedPart(makeMesh('reserve_top_seal', sealGeo, matSteel));
    topSeal.position.set(0, L.stackTopY + 0.008 * S, 0);
    animGroup.add(topSeal);
    sealGeo.dispose();
  }

  if (L.hasVaultBeacon) {
    const beaconX = -L.stackSpan * 0.5 - 0.072 * S;
    const beaconZ = L.stackSpan * 0.5 - 0.068 * S;

    const beaconPodGeo = makeRecessedPanel(0.115 * S, 0.145 * S, 0.092 * S, 0.014 * S, 0.012 * S, 0.008 * S, { upAxis: '+z' });
    const beaconPod = markNamedPart(makeMesh('vault_beacon_pod', beaconPodGeo, matSteel));
    beaconPod.position.set(beaconX, L.deckTopY + 0.072 * S, beaconZ);
    animGroup.add(beaconPod);
    beaconPodGeo.dispose();

    const beaconBaseGeo = makeRoundedBox(0.128 * S, 0.018 * S, 0.106 * S, 0.005 * S, 1, 2.8);
    const beaconBase = makeMesh('vault_beacon_base', beaconBaseGeo, matRubber);
    beaconBase.position.set(beaconX, L.deckTopY + 0.007 * S, beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const ledCoreGeo = new THREE.SphereGeometry(0.022 * S, 12, 8);
    const ledCore = markNamedPart(makeMesh('vault_beacon_led', ledCoreGeo, matLed, false));
    ledCore.position.set(beaconX, L.deckTopY + 0.156 * S, beaconZ);
    animGroup.add(ledCore);
    ledCoreGeo.dispose();

    const lensDomeGeo = new THREE.SphereGeometry(0.032 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.65);
    const lensDome = makeMesh('vault_beacon_lens', lensDomeGeo, matLens, false);
    lensDome.position.set(beaconX, L.deckTopY + 0.145 * S, beaconZ);
    animGroup.add(lensDome);
    lensDomeGeo.dispose();

    const stripGeo = makeRoundedBox(0.072 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.6);
    const statusStrip = makeMesh('vault_beacon_strip', stripGeo, matLed, false);
    statusStrip.position.set(beaconX, L.deckTopY + 0.118 * S, beaconZ + 0.044 * S);
    animGroup.add(statusStrip);
    stripGeo.dispose();

    const matScreenDecal = makeCanvasDecal('mat_beacon_screen_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D171F';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3FB950';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#3FB950';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SEALED', w * 0.5, h * 0.34, w - 28);
      ctx2d.fillStyle = '#E2E8F0';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.fillText('12.4 TON', w * 0.5, h * 0.68, w - 28);
    }, {
      width: 256,
      height: 160,
      roughness: 0.24,
      metalness: 0.1,
      transparent: false,
      dayEmissive: '#1D4D2B',
      dayEmissiveIntensity: 0.16,
      nightEmissive: ledHex,
      nightEmissiveIntensity: 0.72,
      nightUseAccent: true
    });

    mountSurfaceDecal('vault_beacon_screen', beaconPod, matScreenDecal, [0.078 * S, 0.056 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.010 * S,
      offsetUV: [0, -0.018 * S],
      parent: animGroup
    });

    const tubeGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.165 * S, 10);
    const manifestTube = markNamedPart(makeMesh('manifest_seal_tube', tubeGeo, matSteel));
    manifestTube.position.set(L.stackSpan * 0.5 + 0.068 * S, L.deckTopY + 0.080 * S, -L.stackSpan * 0.5 + 0.072 * S);
    animGroup.add(manifestTube);
    tubeGeo.dispose();

    const tubeCapGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.024 * S, 10);
    const tubeCap = makeMesh('manifest_seal_cap', tubeCapGeo, matBullionStamp);
    tubeCap.position.set(L.stackSpan * 0.5 + 0.068 * S, L.deckTopY + 0.165 * S, -L.stackSpan * 0.5 + 0.072 * S);
    animGroup.add(tubeCap);
    tubeCapGeo.dispose();
  }

  const topSocketY = L.hasSecurityStraps ? L.stackTopY + 0.015 * S : L.stackTopY + L.barH;
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.stackSpan * 0.25, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.stackSpan * 0.25, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, L.skidH + L.blockH * 0.5, L.palletD * 0.5], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });

  addAutoCollider(palletGroup, {
    name: 'col_pallet_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(stackGroup, {
    name: 'col_bullion_stack',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}