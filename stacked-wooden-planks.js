// Asset: stacked_wooden_planks | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Grounded lumber-yard plank stack with kiln sleepers, dunnage stickers, steel bundling straps,
// brass tension buckles, resting carpenter mallet, stamped mill decals, and localized night yard beacon.

export const meta = {
  id: 'stacked_wooden_planks',
  name: 'Stacked Wooden Planks',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'resource_node', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['wood', 'planks', 'lumber', 'timber', 'crafting', 'resource', 'carpentry', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the lumber stack for placing tools, lanterns, or extra timber bundles',
    front_entry: 'Front center gathering clearance point for characters collecting wood',
    slot_1: 'Upper-left resting surface slot for small carpentry tools or supplies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_pine',
      options: ['warm_pine', 'aged_oak', 'weathered_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plankLength: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.15,
      max: 1.95,
      step: 0.05
    },
    stackLayers: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasStrapsAndTag: {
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
      label: 'Fresh Pine Lumber Stack',
      values: {
        colorway: 'warm_pine',
        accentColor: '',
        plankLength: 1.56,
        stackLayers: 4,
        hasStrapsAndTag: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Small Unstrapped Pile',
      values: {
        colorway: 'aged_oak',
        accentColor: '',
        plankLength: 1.20,
        stackLayers: 2,
        hasStrapsAndTag: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Tall Mill Timber Bundle',
      values: {
        colorway: 'warm_pine',
        accentColor: '',
        plankLength: 1.90,
        stackLayers: 5,
        hasStrapsAndTag: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Night Yard Marker Stack',
      values: {
        colorway: 'weathered_cedar',
        accentColor: '#FF9E2C',
        plankLength: 1.60,
        stackLayers: 4,
        hasStrapsAndTag: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Loose Planks',
      values: {
        colorway: 'aged_oak',
        accentColor: '#00E5FF',
        plankLength: 1.75,
        stackLayers: 3,
        hasStrapsAndTag: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'carpenter_workbench',
    'chopped_firewood_pile',
    'iron_woodcutting_axe',
    'wooden_shipping_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_pine', 'aged_oak', 'weathered_cedar'], 'warm_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plankLength = clamp(options.plankLength, 1.15, 1.95, 1.56);
  const stackLayers = clampInt(options.stackLayers, 2, 5, 4);
  const hasStrapsAndTag = options.hasStrapsAndTag !== undefined ? Boolean(options.hasStrapsAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plankLength, stackLayers, hasStrapsAndTag, nightMode, scale: scaleVal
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
    warm_pine: {
      woodMain: '#B9854C',
      woodAlt: '#A36F3A',
      sleeper: '#6E4726',
      sticker: '#C99B63',
      iron: '#3A414A',
      brass: '#D4A24C',
      leather: '#5A3A22',
      glow: '#FF9E2C'
    },
    aged_oak: {
      woodMain: '#8E623B',
      woodAlt: '#78502E',
      sleeper: '#51341D',
      sticker: '#A67A4F',
      iron: '#343A42',
      brass: '#C99640',
      leather: '#4C301C',
      glow: '#FF9E2C'
    },
    weathered_cedar: {
      woodMain: '#945B40',
      woodAlt: '#7D4B34',
      sleeper: '#4D3327',
      sticker: '#AE7656',
      iron: '#39404A',
      brass: '#D6A452',
      leather: '#523426',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plankLen = plankLength * S;
  const plankH = 0.056 * S;
  const plankD = 0.215 * S;
  const plankGapZ = 0.015 * S;
  const planksPerRow = 3;
  const stackD = planksPerRow * plankD + (planksPerRow - 1) * plankGapZ;
  const sleeperW = 0.105 * S;
  const sleeperH = 0.086 * S;
  const sleeperD = stackD + 0.08 * S;
  const sleeperX = plankLen * 0.35;
  const stickerW = 0.044 * S;
  const stickerH = 0.022 * S;
  const stickerD = stackD - 0.028 * S;
  const stickerX = plankLen * 0.25;
  const layerPitchY = plankH + stickerH - 0.004 * S;
  const stackBaseY = sleeperH - 0.003 * S;
  const stackTopY = stackBaseY + (stackLayers - 1) * layerPitchY + plankH;
  const strapX = plankLen * 0.30;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, plankLen, plankH, plankD, plankGapZ, planksPerRow, stackD,
    sleeperW, sleeperH, sleeperD, sleeperX,
    stickerW, stickerH, stickerD, stickerX,
    layerPitchY, stackBaseY, stackTopY, strapX, smooth,
    stackLayers, hasStrapsAndTag
  });

  const matWoodMain = makeMat('mat_plank_main', 'wood_natural', {
    color: pal.woodMain, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodAlt = makeMat('mat_plank_alt', 'wood_natural', {
    color: pal.woodAlt, roughness: 0.81, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matSleeper = makeMat('mat_sleeper_wood', 'wood_natural', {
    color: pal.sleeper, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matSticker = makeMat('mat_dunnage_wood', 'wood_natural', {
    color: pal.sticker, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_strap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_leather_pad', 'secondary_trim', {
    color: pal.leather, roughness: 0.64, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matMarkerGlow = makeMat('mat_yard_marker_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_pine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plank_main) matByName.mat_plank_main.color.set(p.woodMain);
    if (matByName.mat_plank_alt) matByName.mat_plank_alt.color.set(p.woodAlt);
    if (matByName.mat_sleeper_wood) matByName.mat_sleeper_wood.color.set(p.sleeper);
    if (matByName.mat_dunnage_wood) matByName.mat_dunnage_wood.color.set(p.sticker);
    if (matByName.mat_strap_iron) matByName.mat_strap_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_leather_pad) matByName.mat_leather_pad.color.set(p.leather);
    if (matByName.mat_yard_marker_glow) {
      matByName.mat_yard_marker_glow.color.set(gHex);
      setDayEmissive(matByName.mat_yard_marker_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_yard_marker_glow, gHex, 1.45);
    }
  });

  // 1. Primary Base: 3 Grounded Timber Sleepers with Forged End Bolts
  const sleeperGeo = makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.014 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.96
  });
  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const sleeperXs = [-L.sleeperX, 0, L.sleeperX];
  for (const [si, sx] of sleeperXs.entries()) {
    const sleeper = markNamedPart(makeMesh(`timber_sleeper_${si + 1}`, sleeperGeo, matSleeper));
    sleeper.position.set(sx, L.sleeperH * 0.5, 0);
    animGroup.add(sleeper);

    for (const [zi, sz] of [-1, 1].entries()) {
      const bolt = makeMesh(`sleeper_bolt_${si + 1}_${zi === 0 ? 'b' : 'f'}`, boltGeo, matIron);
      bolt.position.set(sx, L.sleeperH * 0.52, sz * (L.sleeperD * 0.5 + 0.002 * S));
      animGroup.add(bolt);
    }
  }
  sleeperGeo.dispose();
  boltGeo.dispose();

  // 2. Primary Massing: Multi-Layer Stacked Wooden Planks + Kiln Dunnage Stickers
  const stickerGeo = makeRoundedBox(L.stickerW, L.stickerH, L.stickerD, 0.004 * S, {
    segments: 1, smoothness: 2.5
  });

  let heroFrontPlank = null;
  let heroBackPlank = null;
  let heroEndPlankA = null;
  let heroEndPlankB = null;
  const frontRowIdx = L.planksPerRow - 1;
  const heroLayerIdx = Math.max(0, L.stackLayers - 2);

  for (let layer = 0; layer < L.stackLayers; layer++) {
    const rowY = L.stackBaseY + layer * L.layerPitchY + L.plankH * 0.5;

    for (let col = 0; col < L.planksPerRow; col++) {
      const isHeroFront = (layer === heroLayerIdx && col === frontRowIdx);
      const isHeroBack = (layer === heroLayerIdx && col === 0);
      const lenJitter = (isHeroFront || isHeroBack) ? 0 : (rand() - 0.5) * 0.065 * S;
      const xShift = (isHeroFront || isHeroBack) ? 0 : (rand() - 0.5) * 0.045 * S;
      const yawJitter = (isHeroFront || isHeroBack) ? 0 : (rand() - 0.5) * 0.026;
      const curLen = L.plankLen + lenJitter;
      const zPos = (col - (L.planksPerRow - 1) * 0.5) * (L.plankD + L.plankGapZ);

      const plankGeo = makeRoundedBox(curLen, L.plankH, L.plankD, 0.009 * S, {
        segments: 2, smoothness: L.smooth
      });
      const useAlt = ((layer + col) % 2 === 1);
      const plankMesh = makeMesh(`wooden_plank_l${layer + 1}_c${col + 1}`, plankGeo, useAlt ? matWoodAlt : matWoodMain);
      plankMesh.position.set(xShift, rowY, zPos);
      plankMesh.rotation.y = yawJitter;
      if (isHeroFront || isHeroBack) markNamedPart(plankMesh);
      animGroup.add(plankMesh);
      plankGeo.dispose();

      if (isHeroFront) heroFrontPlank = plankMesh;
      if (isHeroBack) heroBackPlank = plankMesh;
      if (layer === 0 && col === frontRowIdx) heroEndPlankA = plankMesh;
      if (layer === L.stackLayers - 1 && col === 1) heroEndPlankB = plankMesh;
    }

    if (layer < L.stackLayers - 1) {
      const stickerY = rowY + L.plankH * 0.5 + L.stickerH * 0.5 - 0.002 * S;
      for (const [sti, stSign] of [-1, 1].entries()) {
        const sticker = makeMesh(`dunnage_sticker_l${layer + 1}_${sti === 0 ? 'l' : 'r'}`, stickerGeo, matSticker);
        sticker.position.set(stSign * L.stickerX, stickerY, (rand() - 0.5) * 0.012 * S);
        animGroup.add(sticker);
      }
    }
  }
  stickerGeo.dispose();

  // 3. Asymmetric Top Loose Plank (Flat-Rested for Zero Floor Lift & Rich 3/4 Silhouette)
  const loosePlankLen = L.plankLen * 0.86;
  const loosePlankGeo = makeRoundedBox(loosePlankLen, L.plankH * 0.94, L.plankD * 0.94, 0.009 * S, {
    segments: 2, smoothness: L.smooth
  });
  const loosePlank = markNamedPart(makeMesh('top_loose_plank', loosePlankGeo, matWoodAlt));
  loosePlank.position.set(L.plankLen * 0.04, L.stackTopY + L.plankH * 0.44, -L.stackD * 0.04);
  loosePlank.rotation.y = 0.14;
  animGroup.add(loosePlank);
  loosePlankGeo.dispose();

  // 4. Always-Present Yard Marker Beacon Clip on Front-Right Sleeper (Guarantees NightMode Roundtrip)
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const beaconBase = markNamedPart(makeMesh('yard_marker_housing', beaconBaseGeo, matIron));
  beaconBase.position.set(L.sleeperX, L.sleeperH * 0.52, L.sleeperD * 0.5 + 0.020 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.040 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const beaconRim = makeMesh('yard_marker_bezel', beaconRimGeo, matBrass);
  beaconRim.position.set(L.sleeperX, L.sleeperH * 0.52, L.sleeperD * 0.5 + 0.040 * S);
  animGroup.add(beaconRim);
  beaconRimGeo.dispose();

  const beaconLensGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const beaconLens = markNamedPart(makeMesh('yard_marker_lens', beaconLensGeo, matMarkerGlow, false));
  beaconLens.position.set(L.sleeperX, L.sleeperH * 0.52, L.sleeperD * 0.5 + 0.046 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 5. Secondary Structure (Toggled by hasStrapsAndTag): Steel Bundling Straps, Brackets, Buckles, Tag & Resting Mallet
  if (L.hasStrapsAndTag) {
    const rStrap = 0.009 * S;
    const strapHalfD = L.stackD * 0.5 + rStrap * 0.9;
    const strapYBot = L.stackBaseY - rStrap * 0.8;
    const strapYTop = L.stackTopY + rStrap * 0.9;
    const ch = 0.018 * S;
    const strapLoopPts = [
      [0, strapYBot, -strapHalfD + ch],
      [0, strapYBot, strapHalfD - ch],
      [0, strapYBot + ch, strapHalfD],
      [0, strapYTop - ch, strapHalfD],
      [0, strapYTop, strapHalfD - ch],
      [0, strapYTop, -strapHalfD + ch],
      [0, strapYTop - ch, -strapHalfD],
      [0, strapYBot + ch, -strapHalfD]
    ];
    const strapGeo = makeTaperedTube(strapLoopPts, rStrap, 32, 8, {
      closed: true,
      profile: 'strap',
      aspect: 2.8,
      normalHint: [1, 0, 0]
    });

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.038 * S, 0.044 * S, 0.007 * S, 1, 2.8));
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.026 * S, 0.007 * S, 1, 2.8));
    const crimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.056 * S, 0.020 * S, 0.006 * S, 1, 2.8));
    const rRivet = 0.009 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

    for (const [bi, sSign] of [-1, 1].entries()) {
      const bx = sSign * L.strapX;
      const strapMesh = markNamedPart(makeMesh(`bundling_strap_${bi === 0 ? 'l' : 'r'}`, strapGeo, matIron));
      strapMesh.position.set(bx, 0, 0);
      animGroup.add(strapMesh);

      const corners = [
        ['tf', strapYTop - 0.006 * S, strapHalfD - 0.006 * S],
        ['tb', strapYTop - 0.006 * S, -strapHalfD + 0.006 * S],
        ['bf', strapYBot + 0.006 * S, strapHalfD - 0.006 * S],
        ['bb', strapYBot + 0.006 * S, -strapHalfD + 0.006 * S]
      ];
      for (const [cTag, cy, cz] of corners) {
        const brk = makeMesh(`strap_corner_${bi === 0 ? 'l' : 'r'}_${cTag}`, bracketGeo, matBrass);
        brk.position.set(bx, cy, cz);
        animGroup.add(brk);
      }

      const midY = (strapYBot + strapYTop) * 0.5;
      const buckle = markNamedPart(makeMesh(`strap_buckle_${bi === 0 ? 'l' : 'r'}`, buckleGeo, matBrass));
      buckle.position.set(bx, midY, strapHalfD + 0.008 * S);
      animGroup.add(buckle);

      for (const [ri, ryOff] of [-0.018 * S, 0.018 * S].entries()) {
        const riv = makeMesh(`buckle_rivet_${bi === 0 ? 'l' : 'r'}_${ri + 1}`, rivetGeo, matIron);
        riv.position.set(bx, midY + ryOff, strapHalfD + 0.020 * S);
        animGroup.add(riv);
      }

      const rearCrimp = makeMesh(`strap_rear_crimp_${bi === 0 ? 'l' : 'r'}`, crimpGeo, matBrass);
      rearCrimp.position.set(bx, midY, -strapHalfD - 0.006 * S);
      animGroup.add(rearCrimp);
    }
    strapGeo.dispose();
    bracketGeo.dispose();
    buckleGeo.dispose();
    crimpGeo.dispose();
    rivetGeo.dispose();

    // Hanging Mill-Grade Brass Inspection Tag on Front-Left Strap
    const tagPts = [
      [-0.042 * S, 0.056 * S],
      [0.042 * S, 0.056 * S],
      [0.050 * S, -0.042 * S],
      [0, -0.068 * S],
      [-0.050 * S, -0.042 * S]
    ];
    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tagPts, 0.012 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const tagMesh = markNamedPart(makeMesh('lumber_grade_tag', tagGeo, matBrass));
    tagMesh.position.set(-L.strapX, (strapYBot + strapYTop) * 0.5 - 0.072 * S, strapHalfD + 0.016 * S);
    tagMesh.rotation.z = 0.08;
    animGroup.add(tagMesh);
    tagGeo.dispose();

    // Resting Carpenter's Wooden Mallet on Top-Left of Stack (Asymmetric Craft Focal Accent)
    const malletHeadGeo = makeRoundedBox(0.115 * S, 0.074 * S, 0.074 * S, 0.014 * S, {
      segments: 2, smoothness: L.smooth, taper: 0.94
    });
    const malletHead = markNamedPart(makeMesh('carpenter_mallet_head', malletHeadGeo, matSleeper));
    const malletX = -L.plankLen * 0.24;
    const malletZ = L.stackD * 0.14;
    const malletY = L.stackTopY + 0.034 * S;
    malletHead.position.set(malletX, malletY, malletZ);
    malletHead.rotation.y = 0.42;
    animGroup.add(malletHead);
    malletHeadGeo.dispose();

    const malletBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.080 * S, 0.080 * S, 0.008 * S, 1, 2.8));
    const malletBand = makeMesh('carpenter_mallet_ferrule', malletBandGeo, matBrass);
    malletBand.position.set(malletX, malletY, malletZ);
    malletBand.rotation.y = 0.42;
    animGroup.add(malletBand);
    malletBandGeo.dispose();

    const handleProfile = [
      [0, 0],
      [0.015 * S, 0.004 * S],
      [0.017 * S, 0.055 * S],
      [0.013 * S, 0.14 * S],
      [0.016 * S, 0.23 * S],
      [0.012 * S, 0.255 * S],
      [0, 0.26 * S]
    ];
    const handleGeo = makeLatheProfile(handleProfile, 10);
    const malletHandle = markNamedPart(makeMesh('carpenter_mallet_handle', handleGeo, matLeather));
    malletHandle.position.set(malletX, malletY, malletZ);
    malletHandle.rotation.set(Math.PI * 0.5, 0, -0.42);
    animGroup.add(malletHandle);
    handleGeo.dispose();
  }

  // 6. Tertiary Surface Decals: Mill Stencil Front, Rear Chalk Lot Mark & Cut End-Grain Rings
  const matFrontStencil = makeCanvasDecal('mat_mill_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B1B10';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 10, w - 24, h - 20);
    ctx2d.fillStyle = '#2B1B10';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KD-HT · GRADE A', w * 0.5, h * 0.38, w - 48);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('LOT #04-MILL · 2x8', w * 0.5, h * 0.72, w - 48);
  }, { width: 512, height: 128, roughness: 0.82, metalness: 0.02 });

  if (heroFrontPlank) {
    mountSurfaceDecal('plank_front_stencil', heroFrontPlank, matFrontStencil, [0.36 * S, 0.042 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const matRearChalk = makeCanvasDecal('mat_rear_chalk_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#EDE4D3';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRY · 14%', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.88, metalness: 0.0 });

  if (heroBackPlank) {
    mountSurfaceDecal('plank_rear_chalk', heroBackPlank, matRearChalk, [0.24 * S, 0.038 * S], {
      face: '-z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const matEndGrain = makeCanvasDecal('mat_end_grain_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(66, 38, 18, 0.65)';
    ctx2d.lineWidth = 4;
    for (let r = 18; r <= 120; r += 16) {
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.68, r * 1.15, r * 0.55, 0, Math.PI, Math.PI * 2);
      ctx2d.stroke();
    }
  }, { width: 256, height: 96, roughness: 0.84, metalness: 0.0 });

  if (heroEndPlankA) {
    mountSurfaceDecal('plank_end_grain_r', heroEndPlankA, matEndGrain, [L.plankD * 0.82, L.plankH * 0.78], {
      face: '+x',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  if (heroEndPlankB) {
    mountSurfaceDecal('plank_end_grain_l', heroEndPlankB, matEndGrain, [L.plankD * 0.82, L.plankH * 0.78], {
      face: '-x',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 7. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.stackTopY + L.plankH * 0.88, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('front_entry', animGroup, [0, 0, L.sleeperD * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.plankLen * 0.34, L.stackTopY, L.stackD * 0.14], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_stacked_wooden_planks',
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