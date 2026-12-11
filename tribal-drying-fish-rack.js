// Asset: tribal_drying_fish_rack | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Tribal A-frame timber fish-drying rack with hanging smoked fish, thatch canopy, stone smoker pit, catch basket & gourd lantern.

export const meta = {
  id: 'tribal_drying_fish_rack',
  name: 'Tribal Drying Fish Rack',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'camp_prop', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['tribal', 'fishing', 'drying_rack', 'fish', 'camp', 'cozy', 'village', 'smoker', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left crossbar drying hook for hanging fish, herbs, or pelts',
    slot_2: 'Right crossbar drying hook for hanging fish, lanterns, or charms',
    interior_socket: 'Center of stone smoker pit for rising smoke or ember VFX',
    top_stack: 'Top ridge apex for perched seabirds or camp signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'driftwood_coastal',
      options: ['driftwood_coastal', 'redwood_totem', 'obsidian_volcanic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    fishCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasThatchCanopy: {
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
      label: 'Coastal Driftwood Rack',
      values: { colorway: 'driftwood_coastal', accentColor: '', rackWidth: 1.48, fishCount: 4, hasThatchCanopy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Shore Rack',
      values: { colorway: 'driftwood_coastal', accentColor: '', rackWidth: 1.15, fishCount: 3, hasThatchCanopy: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Chief Smokehouse Rack',
      values: { colorway: 'redwood_totem', accentColor: '', rackWidth: 1.85, fishCount: 6, hasThatchCanopy: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Volcanic Night Smoker',
      values: { colorway: 'obsidian_volcanic', accentColor: '#FF9E2C', rackWidth: 1.50, fishCount: 5, hasThatchCanopy: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Redwood Harvest Rack',
      values: { colorway: 'redwood_totem', accentColor: '#00E5FF', rackWidth: 1.65, fishCount: 5, hasThatchCanopy: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tribal_bamboo_fishing_trap',
    'wooden_pier_bait_bucket',
    'stone_ring_camp_firepit',
    'carved_driftwood_canoe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFlaredRoof, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['driftwood_coastal', 'redwood_totem', 'obsidian_volcanic'], 'driftwood_coastal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.15, 1.85, 1.48);
  const fishCount = clampInt(options.fishCount, 3, 6, 4);
  const hasThatchCanopy = options.hasThatchCanopy !== undefined ? Boolean(options.hasThatchCanopy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, fishCount, hasThatchCanopy, nightMode, scale: scaleVal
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
    driftwood_coastal: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      rope: '#C9A875',
      thatch: '#C29B57',
      stone: '#7A828E',
      fish: '#6D8C9E',
      fishBelly: '#D9C5A3',
      cloth: '#C93B4B',
      hardware: '#D4A24C',
      ember: '#FF8A2B'
    },
    redwood_totem: {
      wood: '#85442A',
      woodDark: '#522818',
      rope: '#D4B483',
      thatch: '#B88940',
      stone: '#6D6B68',
      fish: '#B86A4B',
      fishBelly: '#E8CFA8',
      cloth: '#2E8B7D',
      hardware: '#E0B24C',
      ember: '#FF9E2C'
    },
    obsidian_volcanic: {
      wood: '#5E4B3E',
      woodDark: '#3A2E28',
      rope: '#9E8768',
      thatch: '#8F754B',
      stone: '#4B505A',
      fish: '#5D6E7E',
      fishBelly: '#B8B4A8',
      cloth: '#D64550',
      hardware: '#C49A48',
      ember: '#FF6A1A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.driftwood_coastal;
  const accentHex = resolveHex(accentColor, pal.cloth);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const halfW = (rackWidth * 0.5) * S;
  const rackH = 1.42 * S;
  const spreadZ = 0.44 * S;
  const rPole = 0.036 * S;
  const rCrossbar = 0.030 * S;
  const overhangX = 0.24 * S;
  const crossY = rackH - 0.14 * S;
  const lowBarY = 0.34 * S;
  const canopyW = rackWidth * S + overhangX * 2.1;
  const canopyD = spreadZ * 2.15;
  const canopyPitchH = 0.28 * S;
  const canopyBaseY = rackH + 0.04 * S;
  const rPit = 0.26 * S;
  const rBasket = 0.19 * S;
  const basketH = 0.26 * S;
  const basketX = -(halfW + rPole + rBasket + 0.14 * S);
  const basketZ = 0.14 * S;
  const lanternX = halfW + overhangX * 0.72;
  const lanternTopY = crossY - rCrossbar * 0.8;

  const L = strictLayout({
    S, halfW, rackH, spreadZ, rPole, rCrossbar, overhangX, crossY, lowBarY,
    canopyW, canopyD, canopyPitchH, canopyBaseY,
    rPit, rBasket, basketH, basketX, basketZ, lanternX, lanternTopY,
    fishCount, hasThatchCanopy
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark', weathering: weatherVal
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: weatherVal
  });
  const matRope = makeMat('mat_rack_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
  });
  const matThatch = makeMat('mat_rack_thatch', 'cloth_accent', {
    color: pal.thatch, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matStone = makeMat('mat_smoker_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: weatherVal
  });
  const matFish = makeMat('mat_dried_fish', 'organic_skin', {
    color: pal.fish, roughness: 0.42, metalness: 0.08, microKind: 'scales'
  });
  const matFishAlt = makeMat('mat_dried_fish_alt', 'organic_skin', {
    color: pal.fishBelly, roughness: 0.48, metalness: 0.04, microKind: 'scales'
  });
  const matFishEye = makeMat('mat_fish_eye', 'glass_clear', {
    color: '#1E242B', roughness: 0.10, metalness: 0.14
  });
  const matCloth = makeMat('mat_tribal_cloth', 'cloth_accent', {
    color: accentHex, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matHardware = makeMat('mat_tribal_brass', 'metal_hardware', {
    color: pal.hardware, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matEmber = makeMat('mat_smoker_ember', 'emissive_core', {
    color: emberHex, roughness: 0.30, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF2CC', roughness: 0.14, metalness: 0.10,
    transparent: true, opacity: 0.46, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.driftwood_coastal;
    const cHex = rHex(applied.accentColor, p.cloth);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_rope) matByName.mat_rack_rope.color.set(p.rope);
    if (matByName.mat_rack_thatch) matByName.mat_rack_thatch.color.set(p.thatch);
    if (matByName.mat_smoker_stone) matByName.mat_smoker_stone.color.set(p.stone);
    if (matByName.mat_dried_fish) matByName.mat_dried_fish.color.set(p.fish);
    if (matByName.mat_dried_fish_alt) matByName.mat_dried_fish_alt.color.set(p.fishBelly);
    if (matByName.mat_tribal_cloth) matByName.mat_tribal_cloth.color.set(cHex);
    if (matByName.mat_tribal_brass) matByName.mat_tribal_brass.color.set(p.hardware);
    if (matByName.mat_smoker_ember) {
      matByName.mat_smoker_ember.color.set(eHex);
      setDayEmissive(matByName.mat_smoker_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_smoker_ember, eHex, 1.45);
    }
  });

  const rackFrameGroup = makeGroup('rack_frame_group');
  animGroup.add(rackFrameGroup);

  // 1. Primary Timber A-Frames (Left & Right) + Lashings
  const apexExtend = 0.18 * S;
  const lashGeo = new THREE.TorusGeometry(L.rPole * 1.45, 0.015 * S, 8, 16);
  const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.085 * S, 0.022 * S, 0.005 * S, 1, smoothVal));

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx < 0 ? 'l' : 'r';
    const px = sx * L.halfW;

    // Front-leaning and back-leaning timber poles forming an X at the apex
    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const bowX = (rand() - 0.5) * 0.016 * S;
      const pBot = [px, 0.0, sz * L.spreadZ];
      const pMid = [px + bowX, L.crossY * 0.52, sz * L.spreadZ * 0.48];
      const pApex = [px, L.crossY, 0.0];
      const pTip = [px, L.crossY + apexExtend, -sz * (L.spreadZ * (apexExtend / L.crossY))];
      const poleGeo = makeTaperedTube(
        [pBot, pMid, pApex, pTip],
        [L.rPole * 1.15, L.rPole * 0.98, L.rPole * 0.88, L.rPole * 0.72],
        14, 9
      );
      const pole = markNamedPart(makeMesh(`rack_pole_${tag}_${fTag}`, poleGeo, matWood));
      rackFrameGroup.add(pole);
      poleGeo.dispose();
    }

    // Lower horizontal A-frame foot brace
    const braceZ = L.spreadZ * (1.0 - L.lowBarY / L.crossY);
    const brace = makeStrutBetween(
      `rack_side_brace_${tag}`,
      [px, L.lowBarY, -braceZ - 0.06 * S],
      [px, L.lowBarY, braceZ + 0.06 * S],
      [L.rPole * 0.68, L.rPole * 0.68],
      matWoodDark,
      { embed: 0.0, radialSeg: 8, parent: rackFrameGroup }
    );
    markNamedPart(brace);

    // Chunky X-lashing rope wraps at apex
    for (const [wIdx, ry] of [0.35, -0.35, 1.57].entries()) {
      const wrap = makeMesh(`rack_apex_lash_${tag}_${wIdx}`, lashGeo, matRope);
      wrap.position.set(px, L.crossY - 0.015 * S, 0);
      wrap.rotation.set(0.55 * (wIdx === 2 ? 0 : 1), ry, wIdx === 2 ? 0.2 : 0);
      rackFrameGroup.add(wrap);
    }

    // Side brace rope wraps
    for (const sz of [-1, 1]) {
      const bWrap = makeMesh(`rack_brace_lash_${tag}_${sz > 0 ? 'f' : 'b'}`, lashGeo, matRope);
      bWrap.position.set(px, L.lowBarY, sz * braceZ);
      bWrap.scale.set(0.78, 0.78, 0.78);
      bWrap.rotation.set(0.4, 0.5, 0);
      rackFrameGroup.add(bWrap);
    }

    // Tribal cloth pennant dangling from outer apex tip
    const penPts = [
      [-0.032 * S, 0], [0.032 * S, 0], [0.026 * S, -0.13 * S], [0, -0.18 * S], [-0.026 * S, -0.13 * S]
    ];
    const penGeo = makeBeveledExtrude(penPts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    const pen = makeMesh(`rack_pennant_${tag}`, penGeo, matCloth);
    pen.position.set(px + sx * (L.rPole * 1.1), L.crossY - 0.04 * S, 0.02 * S);
    pen.rotation.set(0.08, sx * 0.35, sx * -0.12);
    rackFrameGroup.add(pen);
    penGeo.dispose();

    // Wooden end-stop peg on crossbar overhang
    const peg = makeMesh(`rack_crossbar_peg_${tag}_${sideIdx}`, pegGeo, matHardware);
    peg.position.set(sx * (L.halfW + L.overhangX * 0.85), L.crossY + L.rCrossbar * 0.6, 0);
    peg.rotation.z = sx * 0.18;
    rackFrameGroup.add(peg);
  }
  lashGeo.dispose();
  pegGeo.dispose();

  // 2. Main Ridge Crossbar (resting in A-frame V-notches) + Rear Stabilizer Bar
  const barLenHalf = L.halfW + L.overhangX;
  const mainBarGeo = makeTaperedTube(
    [[-barLenHalf, L.crossY + L.rCrossbar * 0.7, 0], [0, L.crossY + L.rCrossbar * 0.85, 0.008 * S], [barLenHalf, L.crossY + L.rCrossbar * 0.7, 0]],
    [L.rCrossbar * 0.86, L.rCrossbar * 1.04, L.rCrossbar * 0.86],
    14, 10
  );
  const mainBar = markNamedPart(makeMesh('rack_main_crossbar', mainBarGeo, matWoodDark));
  rackFrameGroup.add(mainBar);
  mainBarGeo.dispose();

  const rearBarZ = -(L.spreadZ * (1.0 - L.lowBarY / L.crossY));
  const rearBar = makeStrutBetween(
    'rack_rear_stabilizer',
    [-L.halfW - 0.05 * S, L.lowBarY, rearBarZ],
    [L.halfW + 0.05 * S, L.lowBarY, rearBarZ],
    [L.rPole * 0.62, L.rPole * 0.62],
    matWoodDark,
    { embed: 0.0, radialSeg: 8, parent: rackFrameGroup }
  );
  markNamedPart(rearBar);

  // 3. Optional Palm-Thatch Sun Canopy (Structure Knob)
  if (L.hasThatchCanopy) {
    const canopyGroup = makeGroup('thatch_canopy_group');
    rackFrameGroup.add(canopyGroup);

    const roofGeo = makeFlaredRoof(L.canopyW, L.canopyPitchH, L.canopyD, 0.048 * S, 0.09, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('rack_thatch_canopy', roofGeo, matThatch));
    roofMesh.position.set(0, L.canopyBaseY, 0);
    canopyGroup.add(roofMesh);
    roofGeo.dispose();

    // Bamboo ridge cap pole along canopy top
    const ridgeY = L.canopyBaseY + L.canopyPitchH + 0.015 * S;
    const ridgePole = makeStrutBetween(
      'canopy_ridge_pole',
      [-L.canopyW * 0.52, ridgeY, 0],
      [L.canopyW * 0.52, ridgeY, 0],
      [0.026 * S, 0.026 * S],
      matWoodDark,
      { embed: 0.0, radialSeg: 8, parent: canopyGroup }
    );
    markNamedPart(ridgePole);

    // Support struts bridging A-frame apexes cleanly up into the canopy underside
    for (const sx of [-1, 1]) {
      const tag = sx < 0 ? 'l' : 'r';
      makeStrutBetween(
        `canopy_king_post_${tag}`,
        [sx * L.halfW, L.crossY, 0],
        [sx * L.halfW, ridgeY - 0.01 * S, 0],
        [0.024 * S, 0.022 * S],
        matWood,
        { embed: 0.02 * S, radialSeg: 8, parent: canopyGroup }
      );
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `canopy_eave_strut_${tag}_${sz > 0 ? 'f' : 'b'}`,
          [sx * L.halfW, L.crossY + 0.02 * S, 0],
          [sx * L.halfW, L.canopyBaseY + 0.05 * S, sz * (L.canopyD * 0.34)],
          [0.018 * S, 0.016 * S],
          matWoodDark,
          { embed: 0.02 * S, radialSeg: 7, parent: canopyGroup }
        );
      }
    }
  }

  // 4. Hanging Sculpted Dried Fish (Structure Knob: 3..6 fish)
  const buildFishMeshGroup = (idx, isFresh) => {
    const fg = makeGroup(`dried_fish_${idx}`);
    const fLen = (isFresh ? 0.25 : (0.31 + (idx % 2) * 0.04)) * S;
    const fMat = idx % 2 === 0 ? matFish : matFishAlt;

    // Watertight lathe body along +Y (head at bottom -Y, tail at top +Y for hanging)
    const bodyProfile = [
      [0, -fLen * 0.52],
      [0.028 * S, -fLen * 0.44],
      [0.058 * S, -fLen * 0.20],
      [0.062 * S, 0.0],
      [0.048 * S, fLen * 0.24],
      [0.022 * S, fLen * 0.46],
      [0, fLen * 0.52]
    ];
    const bodyGeo = makeLatheProfile(bodyProfile, 12, [0.54, 1.0, 1.0]);
    const bodyMesh = makeMesh(`fish_body_${idx}`, bodyGeo, fMat);
    fg.add(bodyMesh);
    bodyGeo.dispose();

    // Forked tail fin at +Y end
    const tailPts = [
      [0, 0],
      [0.055 * S, 0.075 * S],
      [0.018 * S, 0.055 * S],
      [0, 0.028 * S],
      [-0.018 * S, 0.055 * S],
      [-0.055 * S, 0.075 * S]
    ];
    const tailGeo = makeBeveledExtrude(tailPts, 0.010 * S, 0.0025 * S, { axis: 'x', bevelSegments: 1 });
    const tailMesh = makeMesh(`fish_tail_${idx}`, tailGeo, fMat);
    tailMesh.position.set(0, fLen * 0.44, 0);
    fg.add(tailMesh);
    tailGeo.dispose();

    // Dorsal fin along +Z spine
    const dorsalPts = [
      [0, -fLen * 0.16],
      [0.042 * S, -fLen * 0.04],
      [0.030 * S, fLen * 0.18],
      [0, fLen * 0.22]
    ];
    const dorsalGeo = makeBeveledExtrude(dorsalPts, 0.008 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 });
    const dorsalMesh = makeMesh(`fish_dorsal_${idx}`, dorsalGeo, matWoodDark);
    dorsalMesh.position.set(0, 0, 0.046 * S);
    fg.add(dorsalMesh);
    dorsalGeo.dispose();

    // Glossy eyes on both sides
    const rEye = 0.011 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 8, 6);
    for (const ex of [-1, 1]) {
      const eye = makeMesh(`fish_eye_${idx}_${ex > 0 ? 'l' : 'r'}`, eyeGeo, matFishEye);
      eye.position.set(ex * 0.026 * S, -fLen * 0.28, 0.020 * S);
      fg.add(eye);
    }
    eyeGeo.dispose();

    // Tail tie rope loop on hanging fish
    if (!isFresh) {
      const tieGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
      const tie = makeMesh(`fish_tie_${idx}`, tieGeo, matRope);
      tie.rotation.x = Math.PI * 0.5;
      tie.position.set(0, fLen * 0.44, 0);
      fg.add(tie);
      tieGeo.dispose();
    }

    return { group: fg, length: fLen };
  };

  const innerSpan = (L.halfW - 0.16 * S) * 2.0;
  const cordRingGeo = new THREE.TorusGeometry(L.rCrossbar * 1.18, 0.008 * S, 6, 12);
  for (let i = 0; i < L.fishCount; i++) {
    const t = L.fishCount === 1 ? 0.5 : i / (L.fishCount - 1);
    const fx = -innerSpan * 0.5 + t * innerSpan;
    const dropLen = (0.18 + (i % 2) * 0.07 + (rand() - 0.5) * 0.03) * S;
    const barTopY = L.crossY + L.rCrossbar * 0.78;
    const fishHookY = barTopY - dropLen;

    const ring = makeMesh(`fish_bar_ring_${i}`, cordRingGeo, matRope);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(fx, barTopY, 0);
    animGroup.add(ring);

    makeStrutBetween(
      `fish_hang_cord_${i}`,
      [fx, barTopY - L.rCrossbar * 0.5, 0],
      [fx, fishHookY + 0.02 * S, 0],
      [0.006 * S, 0.006 * S],
      matRope,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );

    const { group: fishGrp, length: fLen } = buildFishMeshGroup(i, false);
    fishGrp.position.set(fx, fishHookY - fLen * 0.44, 0);
    fishGrp.rotation.set(
      (rand() - 0.5) * 0.08,
      (i % 2 === 0 ? 0.35 : -0.35) + (rand() - 0.5) * 0.25,
      (rand() - 0.5) * 0.06
    );
    markNamedPart(fishGrp);
    animGroup.add(fishGrp);
  }
  cordRingGeo.dispose();

  // 5. Central Stone-Ring Smoker Brazier Pit (directly below drying fish)
  const pitGroup = makeGroup('smoker_pit_group');
  animGroup.add(pitGroup);

  const ashGeo = makeLatheProfile([
    [0, 0],
    [L.rPit * 0.92, 0],
    [L.rPit * 0.85, 0.045 * S],
    [L.rPit * 0.48, 0.068 * S],
    [0, 0.075 * S]
  ], 14);
  const ashMesh = markNamedPart(makeMesh('smoker_ash_bed', ashGeo, matStone));
  pitGroup.add(ashMesh);
  ashGeo.dispose();

  const stoneCount = 8;
  for (let s = 0; s < stoneCount; s++) {
    const ang = (s / stoneCount) * Math.PI * 2 + 0.15;
    const rStone = (0.068 + (s % 3) * 0.010) * S;
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone, {
      wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.5, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.0, seed: 20 + s
    })));
    const st = makeMesh(`smoker_ring_stone_${s}`, stoneGeo, matStone);
    st.position.set(Math.cos(ang) * L.rPit, rStone * 0.52, Math.sin(ang) * L.rPit);
    st.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
    pitGroup.add(st);
    stoneGeo.dispose();
  }

  // Charred logs + glowing ember core
  for (let lg = 0; lg < 3; lg++) {
    const ang = (lg / 3) * Math.PI * 2 + 0.4;
    const pA = [Math.cos(ang) * L.rPit * 0.72, 0.032 * S, Math.sin(ang) * L.rPit * 0.72];
    const pB = [-Math.cos(ang) * L.rPit * 0.35, 0.088 * S, -Math.sin(ang) * L.rPit * 0.35];
    makeStrutBetween(`smoker_log_${lg}`, pA, pB, [0.028 * S, 0.022 * S], matWoodDark, {
      embed: 0.0, radialSeg: 7, parent: pitGroup
    });
  }

  const emberGeo = makeSmoothBlob(0.085 * S, {
    wSeg: 10, hSeg: 7, amp: 0.18, freq: 3.2, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.25, seed: 91
  });
  const emberMesh = markNamedPart(makeMesh('smoker_ember_core', emberGeo, matEmber, false));
  emberMesh.position.set(0, 0.058 * S, 0);
  pitGroup.add(emberMesh);
  emberGeo.dispose();

  // 6. Left-Side Woven Rattan Catch Basket (Sum-of-Radii Spaced, Zero Clipping)
  const basketGroup = makeGroup('catch_basket_group');
  basketGroup.position.set(L.basketX, 0, L.basketZ);
  animGroup.add(basketGroup);

  const basketProfile = [
    [0, 0],
    [L.rBasket * 0.78, 0],
    [L.rBasket * 1.02, L.basketH * 0.48],
    [L.rBasket * 0.94, L.basketH],
    [L.rBasket * 0.80, L.basketH],
    [L.rBasket * 0.84, L.basketH * 0.48],
    [L.rBasket * 0.64, 0.04 * S],
    [0, 0.04 * S]
  ];
  const basketGeo = makeLatheProfile(basketProfile, 16);
  const basketMesh = markNamedPart(makeMesh('woven_catch_basket', basketGeo, matRope));
  basketGroup.add(basketMesh);
  basketGeo.dispose();

  const basketRimGeo = new THREE.TorusGeometry(L.rBasket * 0.88, 0.018 * S, 8, 18);
  const basketRim = makeMesh('catch_basket_rim', basketRimGeo, matWoodDark);
  basketRim.rotation.x = Math.PI * 0.5;
  basketRim.position.set(0, L.basketH, 0);
  basketGroup.add(basketRim);
  basketRimGeo.dispose();

  // Two fresh catch fish poking out of the basket
  for (const [ci, cx, cz, rx, rz] of [[10, -0.04, 0.02, 0.42, 0.25], [11, 0.045, -0.03, -0.35, -0.30]]) {
    const { group: freshFish } = buildFishMeshGroup(ci, true);
    freshFish.position.set(cx * S, L.basketH * 0.78, cz * S);
    freshFish.rotation.set(rx, 0.8 * ci, rz);
    basketGroup.add(freshFish);
  }

  // 7. Right-Side Hanging Firefly Gourd Lantern + Carved Tribal Sign Plaque
  const lanternGroup = makeGroup('tribal_lantern_group');
  animGroup.add(lanternGroup);

  const cordLen = 0.16 * S;
  const lanternCapY = L.lanternTopY - cordLen;
  makeStrutBetween(
    'lantern_cord',
    [L.lanternX, L.lanternTopY + 0.02 * S, 0],
    [L.lanternX, lanternCapY, 0],
    [0.007 * S, 0.007 * S],
    matRope,
    { embed: 0.008 * S, radialSeg: 6, parent: lanternGroup }
  );

  const capGeo = makeLatheProfile([
    [0, 0],
    [0.058 * S, 0],
    [0.048 * S, 0.022 * S],
    [0.018 * S, 0.042 * S],
    [0, 0.045 * S]
  ], 12);
  const capMesh = makeMesh('lantern_cap', capGeo, matHardware);
  capMesh.position.set(L.lanternX, lanternCapY - 0.038 * S, 0);
  lanternGroup.add(capMesh);
  capGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, -0.11 * S],
    [0.042 * S, -0.095 * S],
    [0.068 * S, -0.045 * S],
    [0.056 * S, 0.0],
    [0, 0.005 * S]
  ], 14);
  const bulbMesh = markNamedPart(makeMesh('lantern_gourd_glass', bulbGeo, matLanternGlass, false));
  bulbMesh.position.set(L.lanternX, lanternCapY - 0.035 * S, 0);
  lanternGroup.add(bulbMesh);
  bulbGeo.dispose();

  const flameGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 1.45, seed: 44 });
  const flameMesh = makeMesh('lantern_ember_flame', flameGeo, matEmber, false);
  flameMesh.position.set(L.lanternX, lanternCapY - 0.088 * S, 0);
  lanternGroup.add(flameMesh);
  flameGeo.dispose();

  // Carved tribal fish emblem plaque lashed to right front A-frame pole
  const plaqueY = L.crossY * 0.62;
  const plaqueZ = L.spreadZ * (1.0 - plaqueY / L.crossY) + L.rPole * 1.15;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.026 * S, 0.008 * S, 1, smoothVal));
  const plaqueMesh = markNamedPart(makeMesh('tribal_emblem_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(L.halfW, plaqueY, plaqueZ);
  plaqueMesh.rotation.x = -0.30;
  rackFrameGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matTribalDecal = makeCanvasDecal('mat_tribal_fish_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2C18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Stylized tribal fish & wave glyph
    ctx2d.fillStyle = '#F2E3C6';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.44, h * 0.46, w * 0.22, h * 0.17, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.62, h * 0.46);
    ctx2d.lineTo(w * 0.80, h * 0.26);
    ctx2d.lineTo(w * 0.80, h * 0.66);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#4A2C18';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.30, h * 0.44, 7, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#6DC6D9';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.78);
    ctx2d.quadraticCurveTo(w * 0.35, h * 0.68, w * 0.5, h * 0.78);
    ctx2d.quadraticCurveTo(w * 0.65, h * 0.88, w - 28, h * 0.78);
    ctx2d.stroke();
  }, { width: 256, height: 160, roughness: 0.46, metalness: 0.08 });
  mountSurfaceDecal('tribal_plaque_emblem', plaqueMesh, matTribalDecal, [0.18 * S, 0.11 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plaqueMesh
  });

  // 8. Grounding Shoreline Pebbles near A-frame feet
  for (const [pi, px, pz, pr] of [
    [1, -L.halfW + 0.08 * S, L.spreadZ + 0.07 * S, 0.042 * S],
    [2, L.halfW - 0.09 * S, L.spreadZ + 0.06 * S, 0.048 * S],
    [3, L.halfW + 0.09 * S, -L.spreadZ - 0.05 * S, 0.038 * S]
  ]) {
    const pebGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(pr, {
      wSeg: 6, hSeg: 5, amp: 0.14, scaleX: 1.2, scaleY: 0.55, scaleZ: 0.95, seed: 60 + pi
    })));
    const peb = makeMesh(`shore_pebble_${pi}`, pebGeo, matStone);
    peb.position.set(px, pr * 0.36, pz);
    animGroup.add(peb);
    pebGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [-L.halfW * 0.45, L.crossY + L.rCrossbar * 0.7, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.halfW * 0.45, L.crossY + L.rCrossbar * 0.7, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.hasThatchCanopy ? (L.canopyBaseY + L.canopyPitchH + 0.04 * S) : (L.crossY + L.rCrossbar * 1.6), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(rackFrameGroup, {
    name: 'col_fish_rack_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(basketGroup, {
    name: 'col_catch_basket',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pitGroup, {
    name: 'col_smoker_pit',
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