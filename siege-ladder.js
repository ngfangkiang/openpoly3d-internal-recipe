// Asset: siege_ladder | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Primary: inclined ironbound oak rails & sled base | Articulated: hinged pavise bridge flap

export const meta = {
  id: 'siege_ladder',
  name: 'Medieval Siege Ladder',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: [
    'placeable_floor',
    'climbable_siege_prop',
    'articulated_bridge_flap',
    'night_lantern',
    'customizable_colorway'
  ],
  sceneTags: ['dungeon', 'medieval', 'siege', 'ladder', 'castle', 'assault', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper assault bridge lip for wall-crest attachment or small siege gear',
    interior_socket: 'Mid-ladder iron hook rack for hanging torches, coils, or assault packs',
    slot_1: 'Left rail forged iron cleat for secondary grappling ropes or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironbound_oak',
      options: ['ironbound_oak', 'charred_siege', 'royal_vanguard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ladderHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.1,
      min: 2.2,
      max: 4.0,
      step: 0.2
    },
    rungCount: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 6,
      max: 11,
      step: 1
    },
    hasAssaultShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Ironbound Assault Ladder',
      values: {
        colorway: 'ironbound_oak',
        accentColor: '',
        ladderHeight: 3.1,
        rungCount: 8,
        hasAssaultShield: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Scaling Ladder',
      values: {
        colorway: 'charred_siege',
        accentColor: '',
        ladderHeight: 2.2,
        rungCount: 6,
        hasAssaultShield: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Vanguard Siege Ladder',
      values: {
        colorway: 'royal_vanguard',
        accentColor: '',
        ladderHeight: 4.0,
        rungCount: 11,
        hasAssaultShield: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Raid Siege Ladder',
      values: {
        colorway: 'charred_siege',
        accentColor: '#FF9E2C',
        ladderHeight: 3.2,
        rungCount: 9,
        hasAssaultShield: true,
        openAmount: 0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Deployed Bridge Ladder',
      values: {
        colorway: 'royal_vanguard',
        accentColor: '#00E5FF',
        ladderHeight: 2.8,
        rungCount: 7,
        hasAssaultShield: false,
        openAmount: 0.8,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'wooden_battering_ram',
    'medieval_pavise_barricade',
    'iron_grappling_hook',
    'castle_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironbound_oak', 'charred_siege', 'royal_vanguard'], 'ironbound_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ladderHeight = clamp(options.ladderHeight, 2.2, 4.0, 3.1);
  const rungCount = clampInt(options.rungCount, 6, 11, 8);
  const hasAssaultShield = options.hasAssaultShield !== undefined ? Boolean(options.hasAssaultShield) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ladderHeight, rungCount, hasAssaultShield, openAmount, nightMode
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
    ironbound_oak: {
      wood: '#8C5E35',
      darkWood: '#5D3C20',
      iron: '#3A414A',
      brass: '#D4A24C',
      rope: '#C4A472',
      crestBg: '#7A262E',
      glow: '#FF9E2C'
    },
    charred_siege: {
      wood: '#5A4333',
      darkWood: '#382A20',
      iron: '#2E343D',
      brass: '#B88A44',
      rope: '#A99068',
      crestBg: '#3D2A24',
      glow: '#FF6B2B'
    },
    royal_vanguard: {
      wood: '#9A6B40',
      darkWood: '#6A4424',
      iron: '#45505E',
      brass: '#E0B24C',
      rope: '#D4BA8A',
      crestBg: '#234C8A',
      glow: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ironbound_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const leanRad = 0.21;
  const cosLean = Math.cos(leanRad);
  const sinLean = Math.sin(leanRad);
  const footH = 0.11;
  const railW = 0.105;
  const railD = 0.13;
  const halfSpanX = 0.42;
  const railLen = (ladderHeight - footH) / cosLean;
  const baseFrontZ = 0.34;
  const rearSkidZ = -0.58;
  const rearSkidH = 0.095;
  const rearSkidW = halfSpanX * 2 + 0.26;
  const shieldW = halfSpanX * 2 + 0.22;
  const shieldH = 0.66;
  const shieldD = 0.068;
  const bridgeD = 0.36;
  const rRivet = 0.015;
  const rHinge = 0.032;
  const rRope = 0.072;
  const rRopeTube = 0.019;
  const rLantern = 0.068;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    leanRad, cosLean, sinLean, footH, railW, railD, halfSpanX, railLen,
    baseFrontZ, rearSkidZ, rearSkidH, rearSkidW,
    shieldW, shieldH, shieldD, bridgeD,
    rRivet, rHinge, rRope, rRopeTube, rLantern, smooth,
    ladderHeight, rungCount
  });

  const yAt = (t) => L.footH * 0.55 + t * L.railLen * L.cosLean;
  const zAt = (t) => L.baseFrontZ - t * L.railLen * L.sinLean;

  const matWood = makeMat('mat_ladder_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_ladder_dark_wood', 'secondary_trim', {
    color: pal.darkWood,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_ladder_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_ladder_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_ladder_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8ECFA',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironbound_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ladder_wood) matByName.mat_ladder_wood.color.set(p.wood);
    if (matByName.mat_ladder_dark_wood) matByName.mat_ladder_dark_wood.color.set(p.darkWood);
    if (matByName.mat_ladder_iron) matByName.mat_ladder_iron.color.set(p.iron);
    if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.brass);
    if (matByName.mat_ladder_rope) matByName.mat_ladder_rope.color.set(p.rope);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  // 1. Primary Structure: Grounded Base Shoes, Spreader Beam & Inclined Oak Side Rails
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.footH, 0.34, 0.018, {
    segments: 2, smoothness: L.smooth, taper: 0.90
  }));
  const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [0.022, 0.008], [0.024, 0.042], [0.006, 0.088], [0, 0.092]],
    8
  ));
  const railGeo = makeRoundedBox(L.railW, L.railLen, L.railD, 0.018, {
    segments: 2, smoothness: L.smooth, taper: 0.92
  });
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.022, 0.11, L.railD + 0.022, 0.012, {
    segments: 2, smoothness: 2.55
  }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const railMidY = yAt(0.5);
  const railMidZ = zAt(0.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xRail = sx * L.halfSpanX;

    const shoe = markNamedPart(makeMesh(`base_shoe_${tag}`, shoeGeo, matIron));
    shoe.position.set(xRail, L.footH * 0.5, L.baseFrontZ + 0.02);
    animGroup.add(shoe);

    for (const [si, szOff] of [[1, 0.11], [2, -0.09]]) {
      const spike = makeMesh(`shoe_spike_${tag}_${si}`, spikeGeo, matIron);
      spike.position.set(xRail, L.footH * 0.62, L.baseFrontZ + 0.02 + szOff);
      spike.rotation.x = szOff > 0 ? 0.55 : -0.55;
      animGroup.add(spike);
    }

    const rail = markNamedPart(makeMesh(`ladder_rail_${tag}`, railGeo, matWood));
    rail.position.set(xRail, railMidY, railMidZ);
    rail.rotation.x = -L.leanRad;
    animGroup.add(rail);

    for (const [ci, frac] of [[1, 0.08], [2, 0.50], [3, 0.90]]) {
      const collar = makeMesh(`rail_collar_${tag}_${ci}`, collarGeo, matIron);
      collar.position.set(xRail, yAt(frac), zAt(frac));
      collar.rotation.x = -L.leanRad;
      animGroup.add(collar);

      const rvF = makeMesh(`rail_rivet_${tag}_${ci}_f`, rivetGeo, matBrass);
      rvF.position.set(xRail, yAt(frac), zAt(frac) + (L.railD * 0.5 + 0.014) * L.cosLean);
      animGroup.add(rvF);

      const rvS = makeMesh(`rail_rivet_${tag}_${ci}_s`, rivetGeo, matBrass);
      rvS.position.set(xRail + sx * (L.railW * 0.5 + 0.014), yAt(frac), zAt(frac));
      animGroup.add(rvS);
    }
  }
  shoeGeo.dispose();
  spikeGeo.dispose();
  railGeo.dispose();
  collarGeo.dispose();

  const spreaderGeo = makeRoundedBox(L.halfSpanX * 2 + 0.06, 0.095, 0.12, 0.014, {
    segments: 2, smoothness: L.smooth
  });
  const baseSpreader = markNamedPart(makeMesh('base_spreader', spreaderGeo, matDarkWood));
  baseSpreader.position.set(0, L.footH * 0.58, L.baseFrontZ + 0.02);
  animGroup.add(baseSpreader);
  spreaderGeo.dispose();

  const matUnitPlaque = makeCanvasDecal('mat_siege_unit_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D6A2';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIEGE IV', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.42, metalness: 0.22 });
  mountSurfaceDecal('base_unit_plaque', baseSpreader, matUnitPlaque, [0.34, 0.072], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 2. Climbable Rungs with Subtle Artisan Micro-Tilts & Iron End Bands
  const rungSpan = L.halfSpanX * 2 + 0.04;
  const rungGeo = makeRoundedBox(rungSpan, 0.056, 0.068, 0.016, {
    segments: 2, smoothness: 2.25
  });
  const rungBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.066, 0.078, 0.009, {
    segments: 1, smoothness: 2.6
  }));
  const tFirst = 0.13;
  const tLast = 0.87;
  for (let i = 0; i < L.rungCount; i++) {
    const frac = L.rungCount > 1 ? tFirst + (tLast - tFirst) * (i / (L.rungCount - 1)) : 0.5;
    const ry = yAt(frac);
    const rz = zAt(frac);
    const microZ = (rand() - 0.5) * 0.032;

    const rung = markNamedPart(makeMesh(`ladder_rung_${i + 1}`, rungGeo, matDarkWood));
    rung.position.set(0, ry, rz);
    rung.rotation.set(-L.leanRad, 0, microZ);
    animGroup.add(rung);

    if (i === 0 || i === L.rungCount - 1 || i === Math.floor(L.rungCount * 0.5)) {
      for (const sx of [-1, 1]) {
        const band = makeMesh(`rung_band_${i + 1}_${sx > 0 ? 'l' : 'r'}`, rungBandGeo, matIron);
        band.position.set(sx * (L.halfSpanX - 0.075), ry, rz);
        band.rotation.set(-L.leanRad, 0, microZ);
        animGroup.add(band);
      }
    }
  }
  rungGeo.dispose();
  rungBandGeo.dispose();

  // 3. Rear Grounded Stabilizer Skid, Diagonal Timber Braces & X-Cross Ties (Back-3/4 Polish)
  const rearSkidGeo = makeRoundedBox(L.rearSkidW, L.rearSkidH, 0.14, 0.016, {
    segments: 2, smoothness: L.smooth
  });
  const rearSkid = markNamedPart(makeMesh('rear_stabilizer_skid', rearSkidGeo, matDarkWood));
  rearSkid.position.set(0, L.rearSkidH * 0.5, L.rearSkidZ);
  animGroup.add(rearSkid);
  rearSkidGeo.dispose();

  const skidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.rearSkidH + 0.016, 0.156, 0.012, {
    segments: 1, smoothness: 2.55
  }));
  const braceFrac = 0.56;
  const braceTopY = yAt(braceFrac);
  const braceTopZ = zAt(braceFrac);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.halfSpanX;

    const cap = makeMesh(`rear_skid_cap_${tag}`, skidCapGeo, matIron);
    cap.position.set(sx * (L.rearSkidW * 0.5 - 0.045), L.rearSkidH * 0.52, L.rearSkidZ);
    animGroup.add(cap);

    makeStrutBetween(
      `rear_brace_${tag}`,
      [xPos, braceTopY, braceTopZ - 0.02],
      [xPos, L.rearSkidH * 0.55, L.rearSkidZ + 0.01],
      [0.036, 0.042],
      matWood,
      { embed: 0.03, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `base_tie_${tag}`,
      [xPos, L.footH * 0.52, L.baseFrontZ - 0.04],
      [xPos, L.rearSkidH * 0.52, L.rearSkidZ + 0.04],
      [0.024, 0.024],
      matIron,
      { embed: 0.025, radialSeg: 8, parent: animGroup }
    );
  }
  skidCapGeo.dispose();

  makeStrutBetween(
    'rear_x_tie_a',
    [-L.halfSpanX, braceTopY * 0.72, (braceTopZ + L.rearSkidZ) * 0.45],
    [L.halfSpanX, L.rearSkidH * 0.85, L.rearSkidZ + 0.02],
    0.016,
    matIron,
    { embed: 0.02, radialSeg: 6, parent: animGroup }
  );
  makeStrutBetween(
    'rear_x_tie_b',
    [L.halfSpanX, braceTopY * 0.72, (braceTopZ + L.rearSkidZ) * 0.45],
    [-L.halfSpanX, L.rearSkidH * 0.85, L.rearSkidZ + 0.02],
    0.016,
    matIron,
    { embed: 0.02, radialSeg: 6, parent: animGroup }
  );

  // 4. Twin Forged Iron Wall-Grappling Hooks at Top Rear
  const hookPts = [
    [0.04, -0.05],
    [0.04, 0.06],
    [-0.14, 0.14],
    [-0.28, 0.14],
    [-0.35, 0.04],
    [-0.33, -0.11],
    [-0.26, -0.14],
    [-0.24, -0.02],
    [-0.19, 0.05],
    [-0.08, 0.03],
    [-0.02, -0.05]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hookPts, 0.042, 0.008, {
    axis: 'x', cornerRadius: 0.012, bevelSegments: 2
  }));
  const hookY = yAt(0.94);
  const hookZ = zAt(0.94);
  for (const sx of [-1, 1]) {
    const hook = markNamedPart(makeMesh(`grappling_hook_${sx > 0 ? 'l' : 'r'}`, hookGeo, matIron));
    hook.position.set(sx * L.halfSpanX, hookY, hookZ);
    animGroup.add(hook);
  }
  hookGeo.dispose();

  // 5. Articulated Hinge Mechanism: Top Assault Bridge Flap & Optional Pavise Shield
  const hingeY = yAt(0.98);
  const hingeZ = zAt(0.98);
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, hingeY, hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.42, 0, 0]
  });

  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, -L.halfSpanX - 0.07], [L.rHinge, -L.halfSpanX - 0.06], [L.rHinge, L.halfSpanX + 0.06], [0, L.halfSpanX + 0.07]],
    12
  ));
  const hingeBarrel = markNamedPart(makeMesh('top_hinge_barrel', hingeBarrelGeo, matIron));
  hingeBarrel.rotation.z = Math.PI * 0.5;
  lidOffset.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const bridgeGeo = makeRoundedBox(L.halfSpanX * 2 + 0.14, 0.052, L.bridgeD, 0.012, {
    segments: 2, smoothness: L.smooth
  });
  const bridgeLip = markNamedPart(makeMesh('assault_bridge_lip', bridgeGeo, matDarkWood));
  bridgeLip.position.set(0, 0.028, L.bridgeD * 0.42);
  lidOffset.add(bridgeLip);
  bridgeGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.064, L.bridgeD + 0.02, 0.008, {
    segments: 1, smoothness: 2.55
  }));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`bridge_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
    strap.position.set(sx * (L.halfSpanX - 0.08), 0.032, L.bridgeD * 0.42);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  if (hasAssaultShield) {
    const shieldGeo = makeRoundedBox(L.shieldW, L.shieldH, L.shieldD, 0.022, {
      segments: 2, smoothness: L.smooth, taper: 0.94
    });
    const paviseShield = markNamedPart(makeMesh('pavise_assault_shield', shieldGeo, matWood));
    paviseShield.position.set(0, L.shieldH * 0.5 + 0.03, 0.048);
    lidOffset.add(paviseShield);
    shieldGeo.dispose();

    const slitGeo = makeRecessedPanel(0.32, 0.095, 0.032, 0.022, 0.022, 0.006, { face: '+z' });
    const slitPanel = makeMesh('pavise_arrow_slit', slitGeo, matIron);
    slitPanel.position.set(0, L.shieldH * 0.80 + 0.03, 0.048 + L.shieldD * 0.5 + 0.006);
    lidOffset.add(slitPanel);
    slitGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW + 0.024, 0.055, L.shieldD + 0.018, 0.009, {
      segments: 1, smoothness: 2.55
    }));
    for (const [bi, by] of [[1, 0.14], [2, L.shieldH - 0.04]]) {
      const band = makeMesh(`pavise_band_${bi}`, bandGeo, matIron);
      band.position.set(0, by + 0.03, 0.048);
      lidOffset.add(band);
    }
    bandGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.075, 0.026, 0.010, {
      segments: 1, smoothness: 2.5
    }));
    for (const sx of [-1, 1]) {
      for (const sy of [0.14, L.shieldH - 0.04]) {
        const boss = makeMesh(`pavise_boss_${sx > 0 ? 'l' : 'r'}_${sy > 0.3 ? 't' : 'b'}`, bossGeo, matBrass);
        boss.position.set(sx * (L.shieldW * 0.44), sy + 0.03, 0.048 + L.shieldD * 0.5 + 0.008);
        lidOffset.add(boss);
      }
    }
    bossGeo.dispose();

    const matHeraldry = makeCanvasDecal('mat_pavise_heraldry', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: pal.crestBg,
        primaryColor: pal.brass,
        accentColor: '#FFF6E5'
      });
    }, { width: 256, height: 256, roughness: 0.44, metalness: 0.18 });
    mountSurfaceDecal('pavise_front_crest', paviseShield, matHeraldry, [0.34, 0.34], {
      face: '+z',
      offsetUV: [0, -0.04],
      surfaceOffset: 0.005,
      parent: lidOffset
    });
  }

  // 6. Asymmetric Hero Details: Right-Side Hanging Iron Siege Lantern (Night Mode) & Left-Side Coiled Rope
  const lanternFrac = 0.68;
  const lanBaseY = yAt(lanternFrac);
  const lanBaseZ = zAt(lanternFrac);
  const lanX = -L.halfSpanX - 0.24;

  makeStrutBetween(
    'lantern_jib_arm',
    [-L.halfSpanX + 0.01, lanBaseY + 0.04, lanBaseZ],
    [lanX - 0.01, lanBaseY + 0.09, lanBaseZ + 0.02],
    [0.018, 0.015],
    matIron,
    { embed: 0.02, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_jib_strut',
    [-L.halfSpanX + 0.01, lanBaseY - 0.11, lanBaseZ + 0.02],
    [lanX + 0.06, lanBaseY + 0.06, lanBaseZ + 0.02],
    [0.014, 0.014],
    matIron,
    { embed: 0.02, radialSeg: 6, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_chain',
    [lanX, lanBaseY + 0.09, lanBaseZ + 0.02],
    [lanX, lanBaseY - 0.04, lanBaseZ + 0.02],
    0.011,
    matIron,
    { embed: 0.015, radialSeg: 6, parent: animGroup }
  );

  const lanCenterY = lanBaseY - 0.145;
  const lanCenterZ = lanBaseZ + 0.02;

  const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [L.rLantern * 1.18, 0.01], [L.rLantern * 0.88, 0.052], [0.022, 0.088], [0, 0.094]],
    10
  ));
  const lanCap = markNamedPart(makeMesh('siege_lantern_cap', lanCapGeo, matIron));
  lanCap.position.set(lanX, lanCenterY + 0.062, lanCenterZ);
  animGroup.add(lanCap);
  lanCapGeo.dispose();

  const lanPanGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, -0.028], [L.rLantern * 0.85, -0.024], [L.rLantern * 1.12, 0.012], [0, 0.016]],
    10
  ));
  const lanPan = makeMesh('siege_lantern_base', lanPanGeo, matIron);
  lanPan.position.set(lanX, lanCenterY - 0.072, lanCenterZ);
  animGroup.add(lanPan);
  lanPanGeo.dispose();

  const lanGlassGeo = makeLatheProfile(
    [[0, -0.064], [L.rLantern * 0.84, -0.060], [L.rLantern * 0.94, 0.0], [L.rLantern * 0.84, 0.060], [0, 0.064]],
    10
  );
  const lanGlass = makeMesh('siege_lantern_glass', lanGlassGeo, matGlass, false);
  lanGlass.position.set(lanX, lanCenterY, lanCenterZ);
  animGroup.add(lanGlass);
  lanGlassGeo.dispose();

  const lanCoreGeo = makeLatheProfile(
    [[0, -0.042], [L.rLantern * 0.44, -0.026], [L.rLantern * 0.36, 0.012], [0.010, 0.046], [0, 0.052]],
    8
  );
  const lanCore = markNamedPart(makeMesh('siege_lantern_core', lanCoreGeo, matLanternCore, false));
  lanCore.position.set(lanX, lanCenterY - 0.005, lanCenterZ);
  animGroup.add(lanCore);
  lanCoreGeo.dispose();

  for (let b = 0; b < 4; b++) {
    const ang = b * Math.PI * 0.5 + Math.PI * 0.25;
    const bx = lanX + Math.cos(ang) * (L.rLantern * 0.96);
    const bz = lanCenterZ + Math.sin(ang) * (L.rLantern * 0.96);
    makeStrutBetween(
      `lantern_bar_${b + 1}`,
      [bx, lanCenterY - 0.068, bz],
      [bx, lanCenterY + 0.068, bz],
      0.008,
      matIron,
      { embed: 0.012, radialSeg: 6, parent: animGroup }
    );
  }

  // Left-side iron cleat & coiled hemp siege rope
  const ropeFrac = 0.36;
  const ropeY = yAt(ropeFrac);
  const ropeZ = zAt(ropeFrac);
  const cleatPts = [
    [-0.015, -0.085],
    [0.032, -0.095],
    [0.042, -0.062],
    [0.018, -0.022],
    [0.018, 0.022],
    [0.042, 0.062],
    [0.032, 0.095],
    [-0.015, 0.085]
  ];
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cleatPts, 0.028, 0.005, {
    axis: 'z', cornerRadius: 0.006, bevelSegments: 1
  }));
  const ropeCleat = markNamedPart(makeMesh('left_rope_cleat', cleatGeo, matIron));
  ropeCleat.position.set(L.halfSpanX + L.railW * 0.5 + 0.006, ropeY, ropeZ);
  ropeCleat.rotation.x = -L.leanRad;
  animGroup.add(ropeCleat);
  cleatGeo.dispose();

  const ropeCoilGeo = new THREE.TorusGeometry(L.rRope, L.rRopeTube, 8, 16);
  for (let rc = 0; rc < 3; rc++) {
    const coil = makeMesh(`climbing_rope_coil_${rc + 1}`, ropeCoilGeo, matRope);
    coil.position.set(L.halfSpanX + L.railW * 0.5 + 0.042 + rc * 0.028, ropeY - 0.055, ropeZ);
    coil.rotation.set(0.08 * (rc - 1), Math.PI * 0.5, 0);
    animGroup.add(coil);
  }
  ropeCoilGeo.dispose();
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [0, 0.06, L.bridgeD * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, yAt(0.50), zAt(0.50) + 0.08], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.halfSpanX + L.railW * 0.5 + 0.06, ropeY + 0.04, ropeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_ladder_frame',
    type: 'box',
    parentNode: animGroup,
    center: [0, railMidY, railMidZ],
    rot: [-L.leanRad, 0, 0],
    halfExtents: [L.halfSpanX + 0.14, L.railLen * 0.5 + 0.06, 0.14],
    layer: 'prop'
  });
  addCollider({
    name: 'col_ladder_footprint',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.footH * 0.55, (L.baseFrontZ + L.rearSkidZ) * 0.5],
    rot: [0, 0, 0],
    halfExtents: [L.rearSkidW * 0.5, L.footH * 0.55, (L.baseFrontZ - L.rearSkidZ) * 0.5 + 0.14],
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