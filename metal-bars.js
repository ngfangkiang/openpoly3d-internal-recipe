// Asset: metal_bars | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'metal_bars',
  name: 'Forged Metal Bars',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'stackable_resource', 'customizable_colorway'],
  sceneTags: ['metal', 'bars', 'ingots', 'crafting', 'resource', 'forge', 'prop', 'stylized'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the stacked metal bars for placing forge tools, lanterns, or extra ingots',
    slot_1: 'Front-right corner anchor for small assay tags, tongs, or companion crafting props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_steel',
      options: ['forged_steel', 'royal_gold', 'mythril_cobalt', 'copper_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barLength: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.44,
      max: 0.76,
      step: 0.04
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasTimberPallet: {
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
      label: 'Forged Steel Ingots',
      values: { colorway: 'forged_steel', accentColor: '', barLength: 0.58, tierCount: 3, hasTimberPallet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Copper Bundle',
      values: { colorway: 'copper_bronze', accentColor: '', barLength: 0.44, tierCount: 2, hasTimberPallet: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Bullion',
      values: { colorway: 'royal_gold', accentColor: '', barLength: 0.76, tierCount: 3, hasTimberPallet: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Freshly Smelted Bars',
      values: { colorway: 'mythril_cobalt', accentColor: '#FF9E2C', barLength: 0.62, tierCount: 3, hasTimberPallet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Loose Gold Bullion',
      values: { colorway: 'royal_gold', accentColor: '#00E5FF', barLength: 0.56, tierCount: 2, hasTimberPallet: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_anvil_station',
    'wooden_ore_crate',
    'smelting_forge_furnace',
    'iron_tool_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_steel', 'royal_gold', 'mythril_cobalt', 'copper_bronze'], 'forged_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barLength = clamp(options.barLength, 0.44, 0.76, 0.58);
  const tierCount = clampInt(options.tierCount, 2, 3, 3);
  const hasTimberPallet = options.hasTimberPallet !== undefined ? Boolean(options.hasTimberPallet) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barLength, tierCount, hasTimberPallet, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    forged_steel:   { bar: '#A8B5C4', trim: '#3A414A', wood: '#8B5E38', leather: '#5A3A22', glow: '#FF9E2C', stamp: 'STEEL 995' },
    royal_gold:     { bar: '#E4B444', trim: '#463A2E', wood: '#724928', leather: '#6B2E2E', glow: '#FFCF4A', stamp: 'GOLD 999.9' },
    mythril_cobalt: { bar: '#6FA6D9', trim: '#2E3A4A', wood: '#5E4B3C', leather: '#2E435A', glow: '#00E5FF', stamp: 'MYTHRIL' },
    copper_bronze:  { bar: '#C87846', trim: '#3D3530', wood: '#96683E', leather: '#543824', glow: '#FF7838', stamp: 'COPPER 99' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const barLen = barLength * S;
  const barWBot = 0.165 * S;
  const barWTop = 0.118 * S;
  const barH = 0.104 * S;
  const barBevel = 0.011 * S;
  const skidH = 0.056 * S;
  const deckH = 0.032 * S;
  const yBase = hasTimberPallet ? (skidH + deckH) : 0;
  const rRivet = 0.010 * S;
  const rStrap = 0.009 * S;

  const L = strictLayout({
    S, barLen, barWBot, barWTop, barH, barBevel,
    skidH, deckH, yBase, rRivet, rStrap,
    tierCount, hasTimberPallet: hasTimberPallet ? 1 : 0,
    strapX: barLen * 0.29,
    palletW: barLen + 0.16 * S,
    palletD: (barWBot + barBevel * 2) * 3 + 0.19 * S
  });

  const matBar = makeMat('mat_metal_bar', 'primary_surface', {
    color: pal.bar,
    roughness: Math.min(0.28, roleProfile.roughnessLadder.metal || 0.26),
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matLeather = makeMat('mat_cradle_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matEmber = makeMat('mat_forge_stamp_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_metal_bar) matByName.mat_metal_bar.color.set(p.bar);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.trim);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_cradle_leather) matByName.mat_cradle_leather.color.set(p.leather);
    if (matByName.mat_forge_stamp_glow) {
      matByName.mat_forge_stamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_forge_stamp_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_forge_stamp_glow, gHex, 1.35);
    }
  });

  const barProfile2D = [
    [-L.barWBot * 0.5, -L.barH * 0.5],
    [L.barWBot * 0.5, -L.barH * 0.5],
    [L.barWTop * 0.5, L.barH * 0.5],
    [-L.barWTop * 0.5, L.barH * 0.5]
  ];
  const barGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    barProfile2D,
    L.barLen - L.barBevel * 2,
    L.barBevel,
    { axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2, bevelHighlight: 0.14 }
  ));
  barGeo.computeBoundingBox();
  const barBB = barGeo.boundingBox;
  const actualBarH = barBB.max.y - barBB.min.y;
  const actualBarW = barBB.max.z - barBB.min.z;
  const actualBarL = barBB.max.x - barBB.min.x;
  const pitchZ = actualBarW + 0.018 * S;

  const recessTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    actualBarL * 0.52, 0.012 * S, L.barWTop * 0.56, 0.004 * S, 1, 2.4
  ));
  const endTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.018 * S, actualBarH * 0.42, L.barWTop * 0.54, 0.005 * S, 1, 2.4
  ));

  const tiers = [
    { row: 1, zList: [-pitchZ, 0, pitchZ], y: L.yBase + actualBarH * 0.5 },
    { row: 2, zList: [-pitchZ * 0.5, pitchZ * 0.5], y: L.yBase + actualBarH * 1.5 - 0.004 * S }
  ];
  if (tierCount >= 3) {
    tiers.push({ row: 3, zList: [0], y: L.yBase + actualBarH * 2.5 - 0.008 * S });
  }

  let heroTopBar = null;
  let barIdx = 0;
  for (const tier of tiers) {
    for (let col = 0; col < tier.zList.length; col++) {
      barIdx++;
      const jitterX = (rand() - 0.5) * 0.022 * S;
      const barMesh = makeMesh(`metal_bar_r${tier.row}_${col + 1}`, barGeo, matBar);
      barMesh.position.set(jitterX, tier.y, tier.zList[col]);
      if (tier.row === tiers.length && col === 0) {
        markNamedPart(barMesh);
        heroTopBar = barMesh;
      }
      animGroup.add(barMesh);

      const isTopExposed = (tier.row === tiers.length) || (tier.row === 1 && col !== 1 && tierCount < 3);
      const trayMesh = makeMesh(`bar_hallmark_ridge_${barIdx}`, recessTrayGeo, matBar);
      trayMesh.position.set(jitterX, tier.y + actualBarH * 0.5 + 0.002 * S, tier.zList[col]);
      animGroup.add(trayMesh);

      if (isTopExposed || tier.row === 1) {
        for (const sx of [-1, 1]) {
          const tab = makeMesh(`bar_end_lug_${barIdx}_${sx > 0 ? 'l' : 'r'}`, endTabGeo, matIron);
          tab.position.set(jitterX + sx * (actualBarL * 0.5 - 0.004 * S), tier.y - actualBarH * 0.08, tier.zList[col]);
          animGroup.add(tab);
        }
      }
    }
  }
  barGeo.dispose();
  recessTrayGeo.dispose();
  endTabGeo.dispose();

  const stackTopY = L.yBase + actualBarH * tierCount - (tierCount - 1) * 0.004 * S;
  const botHalfZ = pitchZ + actualBarW * 0.5 + 0.006 * S;
  const topHalfZ = (tierCount >= 3 ? L.barWTop * 0.5 : pitchZ * 0.5 + L.barWTop * 0.5) + 0.008 * S;
  const strapBotY = hasTimberPallet ? (L.skidH + L.deckH * 0.45) : (L.rStrap * 0.9);
  const strapTopY = stackTopY + 0.009 * S;

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.056 * S, 0.006 * S, 1, 2.5));
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.034 * S, 0.006 * S, 1, 2.6));

  for (const [sIdx, sx] of [[1, -L.strapX], [2, L.strapX]]) {
    const loopPts = [
      [sx, strapBotY, -botHalfZ],
      [sx, L.yBase + actualBarH * 0.55, -botHalfZ],
      [sx, strapTopY, -topHalfZ],
      [sx, strapTopY, topHalfZ],
      [sx, L.yBase + actualBarH * 0.55, botHalfZ],
      [sx, strapBotY, botHalfZ]
    ];
    const strapGeo = makeTaperedTube(loopPts, L.rStrap, 26, 6, {
      closed: true, profile: 'strap', aspect: 2.3, normalHint: [1, 0, 0]
    });
    animGroup.add(markNamedPart(makeMesh(`binding_strap_${sIdx}`, strapGeo, matIron)));
    strapGeo.dispose();

    const buckle = makeMesh(`strap_buckle_top_${sIdx}`, buckleGeo, matIron);
    buckle.position.set(sx, strapTopY + 0.004 * S, 0);
    animGroup.add(buckle);

    for (const sz of [-1, 1]) {
      const clip = makeMesh(`strap_corner_clip_${sIdx}_${sz > 0 ? 'f' : 'b'}`, clipGeo, matLeather);
      clip.position.set(sx, L.yBase + 0.024 * S, sz * (botHalfZ - 0.002 * S));
      animGroup.add(clip);
    }
  }
  buckleGeo.dispose();
  clipGeo.dispose();

  const sealBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.068 * S, 0.016 * S, 0.006 * S, 1, 2.4));
  const sealBezel = markNamedPart(makeMesh('assay_seal_bezel', sealBezelGeo, matIron));
  sealBezel.position.set(L.strapX, L.yBase + actualBarH * 0.55, botHalfZ + 0.011 * S);
  animGroup.add(sealBezel);
  sealBezelGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const sealGem = makeMesh('assay_seal_core', sealGemGeo, matEmber, false);
  sealGem.position.set(L.strapX, L.yBase + actualBarH * 0.55, botHalfZ + 0.021 * S);
  sealGem.scale.set(1.0, 1.15, 0.55);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  const rearTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.046 * S, 0.014 * S, 0.005 * S, 1, 2.4));
  const rearTag = makeMesh('rear_foundry_tag', rearTagGeo, matIron);
  rearTag.position.set(-L.strapX, L.yBase + actualBarH * 0.55, -(botHalfZ + 0.010 * S));
  animGroup.add(rearTag);
  rearTagGeo.dispose();

  const matIngotDecal = makeCanvasDecal('mat_ingot_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B313A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.stamp, w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('FORGE MARK', w * 0.5, h * 0.72, w - 44);
  }, {
    width: 256, height: 128, roughness: 0.32, metalness: 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });
  if (heroTopBar) {
    mountSurfaceDecal('top_bar_hallmark', heroTopBar, matIngotDecal, [actualBarL * 0.46, L.barWTop * 0.48], {
      face: '+y', surfaceOffset: 0.010 * S, parent: animGroup
    });
  }

  if (hasTimberPallet) {
    const skidW = 0.072 * S;
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(skidW, L.skidH, L.palletD, 0.009 * S, 1, 2.6));
    const skidSpanX = L.palletW * 0.5 - skidW * 0.5 - 0.022 * S;
    for (const [kIdx, kx] of [[1, -skidSpanX], [2, 0], [3, skidSpanX]]) {
      const skid = makeMesh(`pallet_skid_${kIdx}`, skidGeo, matWood);
      skid.position.set(kx, L.skidH * 0.5, 0);
      animGroup.add(skid);
    }
    skidGeo.dispose();

    const plankCount = 4;
    const plankGap = 0.016 * S;
    const plankD = (L.palletD - plankGap * (plankCount - 1)) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, L.deckH, plankD, 0.007 * S, 1, 2.5));
    let frontPlank = null;
    for (let pi = 0; pi < plankCount; pi++) {
      const pz = -L.palletD * 0.5 + plankD * 0.5 + pi * (plankD + plankGap);
      const plank = makeMesh(`pallet_deck_plank_${pi + 1}`, plankGeo, matWood);
      plank.position.set(0, L.skidH + L.deckH * 0.5, pz);
      if (pi === plankCount - 1) {
        markNamedPart(plank);
        frontPlank = plank;
      }
      animGroup.add(plank);
    }
    plankGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.skidH + L.deckH + 0.006 * S, 0.056 * S, 0.008 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const brk = makeMesh(`pallet_corner_bracket_${tag}`, bracketGeo, matIron);
        brk.position.set(sx * (L.palletW * 0.5 - 0.018 * S), (L.skidH + L.deckH) * 0.5, sz * (L.palletD * 0.5 - 0.018 * S));
        animGroup.add(brk);

        const riv = makeMesh(`pallet_corner_rivet_${tag}`, rivetGeo, matBar);
        riv.position.set(sx * (L.palletW * 0.5 - 0.016 * S), L.skidH + L.deckH + 0.006 * S, sz * (L.palletD * 0.5 - 0.016 * S));
        animGroup.add(riv);
      }

      const handleMesh = makeMesh(`pallet_lift_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 12), matIron);
      handleMesh.rotation.y = Math.PI * 0.5;
      handleMesh.position.set(sx * (L.palletW * 0.5 + 0.012 * S), L.skidH * 0.55, 0);
      animGroup.add(handleMesh);
    }
    bracketGeo.dispose();
    rivetGeo.dispose();

    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barLen * 0.86, 0.036 * S, 0.034 * S, 0.008 * S, 1, 2.5));
    for (const [cIdx, sz] of [[1, 1], [2, -1]]) {
      const chock = makeMesh(`pallet_stop_chock_${cIdx}`, chockGeo, matIron);
      chock.position.set(0, L.yBase + 0.016 * S, sz * (botHalfZ + 0.022 * S));
      animGroup.add(chock);
    }
    chockGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.skidH * 0.84, 0.014 * S, 0.004 * S, 1, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('pallet_front_plaque', plaqueGeo, matIron));
    plaqueMesh.position.set(-0.08 * S, L.skidH * 0.52, L.palletD * 0.5 + 0.004 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_pallet_lot_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#252B33';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F0E6D2';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('LOT 04 · 250KG', w * 0.5, h * 0.52, w - 30);
    }, { width: 256, height: 64, roughness: 0.42, metalness: 0.25, transparent: false });
    mountSurfaceDecal('pallet_lot_stencil', plaqueMesh, matPlaqueDecal, [0.21 * S, L.skidH * 0.68], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (frontPlank) {
      const lampLedGeo = makeRoundedBox(0.034 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.2);
      const lampLed = makeMesh('pallet_status_marker', lampLedGeo, matEmber, false);
      lampLed.position.set(L.palletW * 0.28, L.skidH + L.deckH * 0.5, L.palletD * 0.5 + 0.005 * S);
      animGroup.add(lampLed);
      lampLedGeo.dispose();
    }
  }

  addSocket('top_stack', animGroup, [0, stackTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.palletW * 0.36, L.yBase, botHalfZ * 0.72], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_metal_bars_stack',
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