// Asset: arena_speed_pad | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'arena_speed_pad',
  name: 'Arena Speed Pad',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'speed_boost_trigger', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['arena', 'speed_pad', 'boost', 'trigger', 'gameplay', 'scifi', 'racing', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center boost deck surface for trigger indicators or floating powerup pickups',
    vfx_boost_1: 'Front exit emitter (+Z) for slipstream and speed-burst VFX trails',
    vfx_boost_2: 'Rear intake emitter (-Z) for thruster wake and energy surge VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_cyan',
      options: ['cyber_cyan', 'solar_nitro', 'hyper_magenta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padLength: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.4,
      max: 2.6,
      step: 0.1
    },
    chevronCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSideFins: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Arena Boost Pad',
      values: { colorway: 'cyber_cyan', accentColor: '', padLength: 2.0, chevronCount: 3, hasSideFins: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sprint Strip',
      values: { colorway: 'solar_nitro', accentColor: '', padLength: 1.4, chevronCount: 2, hasSideFins: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Overdrive Runway',
      values: { colorway: 'hyper_magenta', accentColor: '', padLength: 2.6, chevronCount: 4, hasSideFins: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Circuit Overcharge',
      values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', padLength: 2.1, chevronCount: 3, hasSideFins: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Flush Pro Track Strip',
      values: { colorway: 'solar_nitro', accentColor: '#FF9E2C', padLength: 2.2, chevronCount: 4, hasSideFins: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arena_jump_pad',
    'arena_shield_pylon',
    'arena_checkpoint_gate',
    'arena_hazard_bumper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_cyan', 'solar_nitro', 'hyper_magenta'], 'cyber_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padLength = clamp(options.padLength, 1.4, 2.6, 2.0);
  const chevronCount = clampInt(options.chevronCount, 2, 4, 3);
  const hasSideFins = options.hasSideFins !== undefined ? Boolean(options.hasSideFins) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, padLength, chevronCount, hasSideFins, nightMode, scale: scaleVal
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
    cyber_cyan:    { shell: '#3C4A5E', rubber: '#262B33', frame: '#525C6B', trim: '#D4A24C', glow: '#00E5FF', stripe: '#F2C94C' },
    solar_nitro:   { shell: '#474340', rubber: '#282726', frame: '#5A5E66', trim: '#E09F3E', glow: '#FF9E2C', stripe: '#FF6B35' },
    hyper_magenta: { shell: '#3E3654', rubber: '#23202E', frame: '#5C5773', trim: '#B8C4D0', glow: '#FF3B6B', stripe: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const padW = 1.42 * S;
  const padL = padLength * S;
  const plinthH = 0.048 * S;
  const deckH = 0.092 * S;
  const deckTopY = plinthH + deckH - 0.008 * S;
  const recessDepth = 0.036 * S;
  const channelW = padW * 0.62;
  const channelL = padL * 0.72;
  const rampL = 0.24 * S;
  const rampW = padW * 0.70;
  const railW = 0.145 * S;
  const railH = 0.135 * S;
  const railL = padL * 0.78;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const L = strictLayout({
    S, padW, padL, plinthH, deckH, deckTopY, recessDepth,
    channelW, channelL, rampL, rampW, railW, railH, railL,
    chevronCount, hasSideFins, smoothVal
  });

  const matRubber = makeMat('mat_pad_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matShell = makeMat('mat_pad_shell', 'secondary_trim', {
    color: pal.shell,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_pad_frame', 'metal_hardware', {
    color: pal.frame,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_pad_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
    color: '#AEE8FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_cyan;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
    if (matByName.mat_pad_shell) matByName.mat_pad_shell.color.set(p.shell);
    if (matByName.mat_pad_frame) matByName.mat_pad_frame.color.set(p.frame);
    if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
    if (matByName.mat_pad_glow) {
      matByName.mat_pad_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pad_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_pad_glow, gHex, 1.45);
    }
  });

  // 1. Primary Chamfered Octagonal Lower Plinth
  const hw = L.padW * 0.5;
  const hl = L.padL * 0.5;
  const ch = 0.16 * S;
  const plinthPts = [
    [-hw + ch, -hl], [hw - ch, -hl],
    [hw, -hl + ch], [hw, hl - ch],
    [hw - ch, hl], [-hw + ch, hl],
    [-hw, hl - ch], [-hw, -hl + ch]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('pad_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Recessed Upper Armor Deck
  const deckW = L.padW * 0.93;
  const deckL = L.padL * 0.90;
  const deckBorder = Math.min((deckW - L.channelW) * 0.5, (deckL - L.channelL) * 0.5);
  const deckGeo = makeRecessedPanel(deckW, L.deckH, deckL, deckBorder, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('pad_deck_shell', deckGeo, matShell));
  deckMesh.position.set(0, L.plinthH + L.deckH * 0.5 - 0.008 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // 3. Recessed Rubber Grip Bed inside Channel
  const cavityFloorY = L.deckTopY - L.recessDepth;
  const bedGeo = makeRoundedBox(L.channelW - 0.03 * S, 0.014 * S, L.channelL - 0.03 * S, 0.004 * S, 1, L.smoothVal);
  const bedMesh = markNamedPart(makeMesh('pad_channel_bed', bedGeo, matRubber));
  bedMesh.position.set(0, cavityFloorY + 0.005 * S, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  // 4. Front (+Z) & Rear (-Z) Drive-Over Ramps + Anti-Slip Traction Ribs
  const rampPts = [
    [-0.03 * S, 0],
    [L.rampL, 0],
    [L.rampL, 0.016 * S],
    [0.02 * S, L.deckTopY - 0.014 * S],
    [-0.03 * S, L.deckTopY - 0.014 * S]
  ];
  const rampGeo = makeBeveledExtrude(rampPts, L.rampW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  });
  const ribGeo = makeRoundedBox(L.rampW * 0.84, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.2);

  for (const [tag, sz, rotY] of [['front', 1, 0], ['rear', -1, Math.PI]]) {
    const ramp = markNamedPart(makeMesh(`pad_ramp_${tag}`, rampGeo, matRubber));
    ramp.position.set(0, 0, sz * (L.padL * 0.5 - 0.01 * S));
    ramp.rotation.y = rotY;
    animGroup.add(ramp);

    for (const [ri, frac] of [[1, 0.34], [2, 0.68]]) {
      const rib = makeMesh(`pad_ramp_rib_${tag}_${ri}`, ribGeo, matFrame);
      const uDist = L.rampL * frac;
      const ribY = (L.deckTopY - 0.014 * S) * (1 - frac) + 0.018 * S * frac;
      rib.position.set(0, ribY, sz * (L.padL * 0.5 - 0.01 * S + uDist));
      rib.rotation.x = sz * Math.atan2(L.deckTopY - 0.030 * S, L.rampL);
      animGroup.add(rib);
    }
  }
  rampGeo.dispose();
  ribGeo.dispose();

  // 5. Glowing Forward (+Z) Chevron Boost Bars & Housing Cradles
  const chevHalfW = L.channelW * 0.37;
  const chevDepth = Math.min(0.18 * S, (L.channelL / (L.chevronCount + 1)) * 0.55);
  const chevSpanZ = L.channelL * 0.68;
  const chevStartZ = -chevSpanZ * 0.5;
  const chevStepZ = L.chevronCount > 1 ? chevSpanZ / (L.chevronCount - 1) : 0;

  const chevPts = [
    [-chevHalfW, 0, -chevDepth * 0.62],
    [0, 0, chevDepth * 0.55],
    [chevHalfW, 0, -chevDepth * 0.62]
  ];
  const chevFramePts = [
    [-chevHalfW - 0.018 * S, 0, -chevDepth * 0.68],
    [0, 0, chevDepth * 0.62],
    [chevHalfW + 0.018 * S, 0, -chevDepth * 0.68]
  ];
  const chevGeo = makeTaperedTube(chevPts, 0.022 * S, 14, 8, {
    profile: 'rect', aspect: 0.48, normalHint: [0, 1, 0], capEnds: true
  });
  const chevFrameGeo = bakeConvexEdgeHighlight(makeTaperedTube(chevFramePts, 0.032 * S, 14, 8, {
    profile: 'rect', aspect: 0.42, normalHint: [0, 1, 0], capEnds: true
  }));

  for (let i = 0; i < L.chevronCount; i++) {
    const cz = L.chevronCount > 1 ? chevStartZ + i * chevStepZ : 0;
    const cradle = makeMesh(`pad_chevron_frame_${i + 1}`, chevFrameGeo, matFrame);
    cradle.position.set(0, cavityFloorY + 0.014 * S, cz);
    animGroup.add(cradle);

    const bar = markNamedPart(makeMesh(`pad_chevron_${i + 1}`, chevGeo, matGlow, false));
    bar.position.set(0, cavityFloorY + 0.024 * S, cz);
    animGroup.add(bar);
  }
  chevGeo.dispose();
  chevFrameGeo.dispose();

  // 6. Central Energy Core (Mandatory core_pivot Hardware Contract)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, cavityFloorY + 0.018 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreRingGeo = new THREE.TorusGeometry(0.115 * S, 0.014 * S, 8, 16);
  const coreRing = makeMesh('pad_core_ring', coreRingGeo, matTrim);
  coreRing.rotation.x = Math.PI * 0.5;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const coreGem = makeMesh('pad_core_crystal', coreGemGeo, matGlow, false);
  coreGem.scale.set(1.0, 0.36, 1.0);
  coreGem.position.set(0, 0.008 * S, 0);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // 7. Flush Protective Polycarbonate Glass Lens
  const glassGeo = makeRoundedBox(L.channelW - 0.024 * S, 0.008 * S, L.channelL - 0.024 * S, 0.003 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('pad_lens_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.deckTopY - 0.007 * S, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 8. Corner Anchor Clamps & Bolts (All Presets)
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.plinthH + 0.036 * S, 0.14 * S, 0.014 * S, 1, L.smoothVal));
  const boltGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.padW * 0.5 - 0.11 * S);
      const cz = sz * (L.padL * 0.5 - 0.11 * S);
      const clampShoe = makeMesh(`pad_corner_clamp_${tag}`, clampGeo, matFrame);
      clampShoe.position.set(cx, (L.plinthH + 0.036 * S) * 0.5, cz);
      clampShoe.rotation.y = Math.PI * 0.25;
      animGroup.add(clampShoe);

      const bolt = makeMesh(`pad_corner_bolt_${tag}`, boltGeo, matTrim);
      bolt.position.set(cx, L.plinthH + 0.040 * S, cz);
      animGroup.add(bolt);
    }
  }
  clampGeo.dispose();
  boltGeo.dispose();

  // 9. Optional Armored Side Guide Rails & Hinged Aero Vanes (hasSideFins)
  if (L.hasSideFins) {
    const halfRL = L.railL * 0.5;
    const railPts = [
      [-halfRL, 0],
      [halfRL, 0],
      [halfRL - 0.12 * S, L.railH * 0.72],
      [halfRL - 0.24 * S, L.railH],
      [-halfRL + 0.20 * S, L.railH],
      [-halfRL + 0.08 * S, L.railH * 0.65]
    ];
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railPts, L.railW, 0.012 * S, {
      axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }));

    const vanePts = [
      [-L.railL * 0.28, 0],
      [L.railL * 0.30, 0],
      [L.railL * 0.18, 0.105 * S],
      [-L.railL * 0.22, 0.085 * S]
    ];
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vanePts, 0.026 * S, 0.005 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const stripGeo = makeRoundedBox(0.018 * S, 0.020 * S, L.railL * 0.58, 0.005 * S, 1, 2.2);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const rx = sx * (L.padW * 0.5 - L.railW * 0.38);

      const rail = markNamedPart(makeMesh(`pad_side_rail_${side}`, railGeo, matShell));
      rail.position.set(rx, L.plinthH - 0.010 * S, 0);
      animGroup.add(rail);

      const sideGlow = makeMesh(`pad_rail_strip_${side}`, stripGeo, matGlow, false);
      sideGlow.position.set(rx + sx * (L.railW * 0.5 + 0.003 * S), L.plinthH + L.railH * 0.50, 0);
      animGroup.add(sideGlow);

      const vanePivot = markNamedPart(mountPivotAtLocal(`vane_${side}_pivot`, animGroup, [
        rx + sx * 0.02 * S,
        L.plinthH + L.railH - 0.018 * S,
        -0.02 * S
      ], {
        role: 'aero_vane',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: sx > 0 ? [-35, 10] : [-10, 35] }
      }));
      const flareRad = nightMode ? -sx * 0.32 : -sx * 0.16;
      const vaneOffset = makeOffsetGroup(vanePivot, `vane_${side}_offset`, { rot: [0, 0, flareRad] });

      const vaneMesh = makeMesh(`pad_aero_vane_${side}`, vaneGeo, matTrim);
      vaneMesh.position.set(0, 0, 0);
      vaneOffset.add(vaneMesh);

      for (const sz of [-0.26, 0.26]) {
        const strut = makeStrutBetween(
          `pad_rail_strut_${side}_${sz > 0 ? 'f' : 'b'}`,
          [rx - sx * 0.02 * S, L.plinthH + 0.02 * S, sz * L.railL],
          [rx - sx * 0.14 * S, L.deckTopY - 0.01 * S, sz * L.railL],
          0.018 * S, matTrim, { embed: 0.012 * S, radialSeg: 8 }
        );
        animGroup.add(strut);
      }
    }
    railGeo.dispose();
    vaneGeo.dispose();
    stripGeo.dispose();
  }

  // 10. Rear (-Z) Capacitor Pack & Twin Power Conduits (Back-3/4 Polish)
  const capW = L.padW * 0.34;
  const capH = 0.095 * S;
  const capD = 0.115 * S;
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capW, capH, capD, 0.016 * S, 2, L.smoothVal));
  const capPack = markNamedPart(makeMesh('pad_rear_capacitor', capGeo, matFrame));
  capPack.position.set(0, L.deckTopY + capH * 0.30, -L.padL * 0.5 + capD * 0.62);
  animGroup.add(capPack);
  capGeo.dispose();

  const capCellGeo = makeRoundedBox(capW * 0.72, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.2);
  const capCell = makeMesh('pad_rear_status_bar', capCellGeo, matGlow, false);
  capCell.position.set(0, L.deckTopY + capH * 0.42, -L.padL * 0.5 + capD * 0.10);
  animGroup.add(capCell);
  capCellGeo.dispose();

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const cablePts = [
      [sx * (capW * 0.44), L.deckTopY + capH * 0.22, -L.padL * 0.5 + capD * 0.64],
      [sx * (capW * 0.72), L.deckTopY + 0.04 * S, -L.padL * 0.5 + capD * 0.80],
      [sx * (L.padW * 0.38), L.deckTopY - 0.01 * S, -L.padL * 0.5 + capD * 1.15]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.016 * S, 10, 8, { profile: 'round', capEnds: true });
    const cable = makeMesh(`pad_rear_conduit_${side}`, cableGeo, matRubber);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // 11. Directional Hazard & Speed Stencil Decals (Front & Rear Top Deck)
  const matStencilDecal = makeCanvasDecal('mat_pad_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    const stripeW = 22;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.6, 0);
      ctx2d.lineTo(x + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(w * 0.22, h * 0.14, w * 0.56, h * 0.72);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.22, h * 0.14, w * 0.56, h * 0.72);
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOOST >>', w * 0.5, h * 0.52, w * 0.48);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.10 });

  const deckMarginZ = (deckL - L.channelL) * 0.25;
  mountSurfaceDecal('pad_front_stencil', deckMesh, matStencilDecal, [L.channelW * 0.72, Math.max(0.08 * S, deckMarginZ * 1.4)], {
    face: '+y',
    offsetUV: [0, -(L.channelL * 0.5 + deckMarginZ)],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 12. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.deckTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('vfx_boost_1', animGroup, [0, L.deckTopY + 0.04 * S, L.padL * 0.42], [0, 0, 0], {
    accepts: ['vfx_thruster', 'vfx_trail']
  });
  addSocket('vfx_boost_2', animGroup, [0, L.deckTopY + 0.04 * S, -L.padL * 0.42], [0, Math.PI, 0], {
    accepts: ['vfx_thruster', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_speed_pad',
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