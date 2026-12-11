// Asset: chip_rack_tray | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop casino chip rack tray with recessed velvet lanes, multi-denomination chips & optional dealer puck dock.
export const meta = {
  id: 'chip_rack_tray',
  name: 'Chip Rack Tray',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_game_prop', 'customizable_colorway'],
  sceneTags: ['boardgame', 'casino', 'poker', 'chips', 'tray', 'rack', 'tabletop', 'pickup'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying or placing the chip rack tray on a table'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_club',
      options: ['mahogany_club', 'emerald_vip', 'obsidian_acrylic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    laneCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.35,
      max: 1.0,
      step: 0.05
    },
    hasDealerButton: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mahogany Club Rack',
      values: { colorway: 'mahogany_club', accentColor: '', laneCount: 4, fillRatio: 0.78, hasDealerButton: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Lane Rack',
      values: { colorway: 'obsidian_acrylic', accentColor: '', laneCount: 3, fillRatio: 0.40, hasDealerButton: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand VIP 5-Lane Rack',
      values: { colorway: 'emerald_vip', accentColor: '', laneCount: 5, fillRatio: 1.0, hasDealerButton: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'High-Roller Lounge Night',
      values: { colorway: 'obsidian_acrylic', accentColor: '#00E5FF', laneCount: 4, fillRatio: 0.85, hasDealerButton: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Emerald Tray',
      values: { colorway: 'emerald_vip', accentColor: '#FF9E2C', laneCount: 5, fillRatio: 0.55, hasDealerButton: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'poker_card_shoe',
    'casino_dealer_puck',
    'polyhedral_dice_tray',
    'felt_poker_table_mat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_club', 'emerald_vip', 'obsidian_acrylic'], 'mahogany_club');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const laneCount = clampInt(options.laneCount, 3, 5, 4);
  const fillRatio = clamp(options.fillRatio, 0.35, 1.0, 0.78);
  const hasDealerButton = options.hasDealerButton !== undefined ? Boolean(options.hasDealerButton) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, laneCount, fillRatio, hasDealerButton, nightMode, scale: S });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'rare'
  });

  const PALETTES = {
    mahogany_club: {
      frame: '#6E3B26',
      velvet: '#1E6B47',
      brass: '#D4A24C',
      rubber: '#2A2F38',
      puck: '#FFF6E5',
      led: '#FF9E2C',
      chips: ['#C93B4B', '#2F6FD6', '#2E7D4F', '#E09F3E', '#3A414A']
    },
    emerald_vip: {
      frame: '#234A38',
      velvet: '#15523B',
      brass: '#E2B652',
      rubber: '#232830',
      puck: '#FBF2DE',
      led: '#3FB950',
      chips: ['#D63E4D', '#2D7DD2', '#8B45B8', '#E8A838', '#4A5568']
    },
    obsidian_acrylic: {
      frame: '#2E3440',
      velvet: '#2A233A',
      brass: '#B8C4D0',
      rubber: '#1E222A',
      puck: '#EEF5FB',
      led: '#00E5FF',
      chips: ['#E04365', '#00A8E8', '#38B000', '#FF9E2C', '#7B2CBF']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_club;
  const ledHex = resolveHex(accentColor, pal.led);

  const laneW = 0.088 * S;
  const divThick = 0.012 * S;
  const wallThick = 0.024 * S;
  const innerW = laneCount * laneW + (laneCount - 1) * divThick;
  const trayW = innerW + wallThick * 2;
  const trayD = 0.34 * S;
  const innerD = trayD - wallThick * 2;
  const trayH = 0.070 * S;
  const footH = 0.014 * S;
  const recessDepth = 0.048 * S;
  const cavityFloorY = footH + trayH - recessDepth;
  const velvetH = 0.005 * S;
  const velvetTopY = cavityFloorY + velvetH;
  const rChip = 0.036 * S;
  const chipThick = 0.0155 * S;
  const chipPitch = 0.0192 * S;
  const maxChipsPerLane = 12;
  const chipsPerLane = Math.max(4, Math.min(maxChipsPerLane, Math.round(maxChipsPerLane * fillRatio)));
  const chipCenterY = velvetTopY + rChip - 0.002 * S;
  const rPuck = 0.044 * S;
  const puckH = 0.016 * S;
  const dockW = rPuck * 2.45;
  const dockD = rPuck * 2.45;
  const dockH = 0.026 * S;

  const L = strictLayout({
    S, laneW, divThick, wallThick, innerW, trayW, trayD, innerD, trayH,
    footH, recessDepth, cavityFloorY, velvetH, velvetTopY,
    rChip, chipThick, chipPitch, maxChipsPerLane, chipsPerLane, chipCenterY,
    rPuck, puckH, dockW, dockD, dockH
  });

  const matFrame = makeMat('mat_tray_frame', 'wood_natural', {
    color: pal.frame,
    roughness: colorway === 'obsidian_acrylic' ? 0.36 : 0.66,
    metalness: 0.04,
    microKind: colorway === 'obsidian_acrylic' ? 'panel_lines' : 'wood'
  });
  const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_tray_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_tray_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matSpot = makeMat('mat_chip_edge_spot', 'secondary_trim', {
    color: '#FFF6E5',
    roughness: 0.34,
    metalness: 0.06
  });
  const matPuck = makeMat('mat_dealer_puck', 'primary_surface', {
    color: pal.puck,
    roughness: 0.30,
    metalness: 0.04
  });
  const matLed = makeMat('mat_tray_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const chipMats = [];
  for (let i = 0; i < 5; i++) {
    chipMats.push(makeMat(`mat_chip_lane_${i + 1}`, i < 2 ? 'primary_surface' : 'secondary_trim', {
      color: pal.chips[i],
      roughness: 0.42,
      metalness: 0.04
    }));
  }

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_club;
    const glow = rHex(applied.accentColor, p.led);
    if (matByName.mat_tray_frame) {
      matByName.mat_tray_frame.color.set(p.frame);
      setBasePbr(matByName.mat_tray_frame, { roughness: applied.colorway === 'obsidian_acrylic' ? 0.36 : 0.66 });
    }
    if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
    if (matByName.mat_tray_brass) matByName.mat_tray_brass.color.set(p.brass);
    if (matByName.mat_tray_rubber) matByName.mat_tray_rubber.color.set(p.rubber);
    if (matByName.mat_dealer_puck) matByName.mat_dealer_puck.color.set(p.puck);
    if (matByName.mat_tray_led) {
      matByName.mat_tray_led.color.set(glow);
      setDayEmissive(matByName.mat_tray_led, glow, 0.20);
      setNightEmissive(matByName.mat_tray_led, glow, 1.45);
    }
    for (let i = 0; i < 5; i++) {
      const cm = matByName[`mat_chip_lane_${i + 1}`];
      if (cm) cm.color.set(p.chips[i]);
    }
  });

  const baseGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallThick, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chip_tray_body', baseGeo, matFrame));
  baseMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const velvetGeo = makeRoundedBox(L.innerW - 0.004 * S, L.velvetH, L.innerD - 0.004 * S, 0.002 * S, 1, 2.4);
  const velvetMesh = markNamedPart(makeMesh('tray_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + L.velvetH * 0.5, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, L.footH * 0.65], [0.024 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], lodSeg(12, 8));
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.trayH + 0.006 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.trayW * 0.5 - 0.038 * S);
      const fz = sz * (L.trayD * 0.5 - 0.038 * S);
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const guard = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matBrass);
      guard.position.set(sx * (L.trayW * 0.5 - 0.011 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.011 * S));
      animGroup.add(guard);

      const rivet = makeMesh(`tray_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.trayW * 0.5 - 0.010 * S), L.footH + L.trayH + 0.003 * S, sz * (L.trayD * 0.5 - 0.010 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  const handlePts = [
    [0, 0, -0.055 * S],
    [0.022 * S, -0.004 * S, -0.042 * S],
    [0.028 * S, -0.006 * S, 0],
    [0.022 * S, -0.004 * S, 0.042 * S],
    [0, 0, 0.055 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.0065 * S, lodSeg(12, 8), 6, { profile: 'round' });
  const handleLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    if (sx > 0 && hasDealerButton) continue;
    const hMesh = markNamedPart(makeMesh(`tray_side_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass));
    hMesh.position.set(sx * (L.trayW * 0.5 - 0.004 * S), L.footH + L.trayH * 0.54, 0);
    if (sx < 0) hMesh.rotation.y = Math.PI;
    animGroup.add(hMesh);
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`tray_handle_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, handleLugGeo, matBrass);
      lug.position.set(sx * (L.trayW * 0.5 + 0.002 * S), L.footH + L.trayH * 0.54, sz * 0.055 * S);
      animGroup.add(lug);
    }
  }
  handleGeo.dispose();
  handleLugGeo.dispose();

  const frontPlaqueW = Math.min(L.trayW * 0.44, 0.19 * S);
  const frontPlaqueH = L.trayH * 0.56;
  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontPlaqueW, frontPlaqueH, 0.012 * S, 0.004 * S, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('tray_front_plaque', frontPlaqueGeo, matBrass));
  frontPlaque.position.set(0, L.footH + L.trayH * 0.50, L.trayD * 0.5 + 0.004 * S);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_tray_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B652';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6D365';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL CHIP RACK', w * 0.5, h * 0.52, w - 44);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.24 });
  mountSurfaceDecal('tray_front_label', frontPlaque, matFrontDecal, [frontPlaqueW * 0.88, frontPlaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.34, L.trayH * 0.44, 0.010 * S, 0.003 * S, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('tray_rear_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.footH + L.trayH * 0.50, -L.trayD * 0.5 - 0.003 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearBumperGeo = makeRoundedBox(0.036 * S, L.trayH * 0.52, 0.012 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`tray_rear_bumper_${sx > 0 ? 'l' : 'r'}`, rearBumperGeo, matRubber);
    bumper.position.set(sx * (L.trayW * 0.32), L.footH + L.trayH * 0.48, -L.trayD * 0.5 - 0.004 * S);
    animGroup.add(bumper);
  }
  rearBumperGeo.dispose();

  const divH = L.recessDepth * 0.88;
  const divGeo = makeRoundedBox(L.divThick, divH, L.innerD + 0.008 * S, 0.003 * S, 1, 2.5);
  const divTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.divThick * 0.72, 0.006 * S, L.innerD - 0.012 * S, 0.002 * S, 1, 2.6));
  for (let d = 1; d < laneCount; d++) {
    const dx = -L.innerW * 0.5 + d * L.laneW + (d - 0.5) * L.divThick;
    const divMesh = markNamedPart(makeMesh(`tray_divider_${d}`, divGeo, matFrame));
    divMesh.position.set(dx, L.cavityFloorY + divH * 0.5, 0);
    animGroup.add(divMesh);

    const trimMesh = makeMesh(`tray_divider_trim_${d}`, divTrimGeo, matBrass);
    trimMesh.position.set(dx, L.cavityFloorY + divH + 0.002 * S, 0);
    animGroup.add(trimMesh);
  }
  divGeo.dispose();
  divTrimGeo.dispose();

  const railGeo = makeRoundedBox(0.008 * S, 0.006 * S, L.innerD - 0.016 * S, 0.002 * S, 1, 2.4);
  const ledPipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  const chipSeg = lodSeg(12, 8);
  const halfT = L.chipThick * 0.5;
  const chipGeo = makeLatheProfile([
    [0, -halfT],
    [L.rChip * 0.90, -halfT],
    [L.rChip, -halfT * 0.62],
    [L.rChip, halfT * 0.62],
    [L.rChip * 0.90, halfT],
    [0, halfT]
  ], chipSeg);
  const spotGeo = new THREE.BoxGeometry(0.011 * S, 0.0045 * S, L.chipThick * 0.92);
  const inlayGeo = makeLatheProfile([
    [0, 0], [L.rChip * 0.54, 0], [L.rChip * 0.54, 0.003 * S], [0, 0.003 * S]
  ], chipSeg);

  const zStart = -L.innerD * 0.5 + 0.022 * S;
  for (let lane = 0; lane < laneCount; lane++) {
    const laneX = -L.innerW * 0.5 + (lane + 0.5) * L.laneW + lane * L.divThick;
    const matChip = chipMats[lane % chipMats.length];

    for (const rs of [-1, 1]) {
      const rail = makeMesh(`lane_${lane + 1}_rail_${rs > 0 ? 'l' : 'r'}`, railGeo, matFrame);
      rail.position.set(laneX + rs * 0.021 * S, L.velvetTopY + 0.002 * S, 0);
      animGroup.add(rail);
    }

    const ledPip = makeMesh(`lane_${lane + 1}_led_pip`, ledPipGeo, matLed, false);
    ledPip.position.set(laneX, L.footH + L.trayH + 0.0025 * S, L.trayD * 0.5 - L.wallThick * 0.5);
    animGroup.add(ledPip);

    const laneFill = Math.max(3, Math.min(L.maxChipsPerLane, L.chipsPerLane - (lane % 2 === 1 && L.chipsPerLane > 5 ? 1 : 0)));
    for (let c = 0; c < laneFill; c++) {
      const zPos = zStart + c * L.chipPitch;
      const chip = makeMesh(`chip_l${lane + 1}_n${c + 1}`, chipGeo, matChip);
      chip.position.set(laneX, L.chipCenterY, zPos);
      chip.rotation.set(Math.PI * 0.5, 0, (rand() - 0.5) * 0.26);
      animGroup.add(chip);

      const spot = makeMesh(`chip_spot_l${lane + 1}_n${c + 1}`, spotGeo, matSpot, false);
      spot.position.set(laneX, L.chipCenterY + L.rChip - 0.0012 * S, zPos);
      animGroup.add(spot);

      if (c === laneFill - 1) {
        const inlay = makeMesh(`chip_inlay_l${lane + 1}`, inlayGeo, matSpot, false);
        inlay.position.set(laneX, L.chipCenterY, zPos + halfT - 0.0005 * S);
        inlay.rotation.x = Math.PI * 0.5;
        animGroup.add(inlay);
      }
    }
  }
  railGeo.dispose();
  ledPipGeo.dispose();
  chipGeo.dispose();
  spotGeo.dispose();
  inlayGeo.dispose();

  if (hasDealerButton) {
    const dockX = L.trayW * 0.5 + L.dockW * 0.5 - 0.008 * S;
    const dockZ = L.trayD * 0.5 - L.dockD * 0.5 - 0.010 * S;

    const dockGeo = makeRecessedPanel(L.dockW, L.dockH, L.dockD, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' });
    const dockMesh = markNamedPart(makeMesh('dealer_puck_dock', dockGeo, matFrame));
    dockMesh.position.set(dockX, L.footH + L.dockH * 0.5, dockZ);
    animGroup.add(dockMesh);
    dockGeo.dispose();

    const dockBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, L.dockD * 0.66, 0.003 * S, 1, 2.6));
    const dockBracket = makeMesh('dealer_dock_bracket', dockBracketGeo, matBrass);
    dockBracket.position.set(L.trayW * 0.5, L.footH + L.dockH * 0.55, dockZ);
    animGroup.add(dockBracket);
    dockBracketGeo.dispose();

    const dockFootGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.022 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
    ], lodSeg(10, 8));
    const dockFoot = makeMesh('dealer_dock_foot', dockFootGeo, matRubber);
    dockFoot.position.set(dockX + L.dockW * 0.14, 0, dockZ);
    animGroup.add(dockFoot);
    dockFootGeo.dispose();

    const puckBaseY = L.footH + L.dockH - 0.011 * S;
    const puckGeo = makeLatheProfile([
      [0, 0],
      [L.rPuck * 0.94, 0],
      [L.rPuck, L.puckH * 0.25],
      [L.rPuck, L.puckH * 0.78],
      [L.rPuck * 0.92, L.puckH],
      [0, L.puckH]
    ], lodSeg(18, 12));
    const puckMesh = markNamedPart(makeMesh('dealer_button_puck', puckGeo, matPuck));
    puckMesh.position.set(dockX, puckBaseY, dockZ);
    animGroup.add(puckMesh);
    puckGeo.dispose();

    const puckRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rPuck * 0.92, L.puckH * 0.20],
      [L.rPuck * 1.04, L.puckH * 0.26],
      [L.rPuck * 1.04, L.puckH * 0.74],
      [L.rPuck * 0.92, L.puckH * 0.80]
    ], lodSeg(18, 12)));
    const puckRing = makeMesh('dealer_puck_brass_ring', puckRingGeo, matBrass);
    puckRing.position.set(dockX, puckBaseY, dockZ);
    animGroup.add(puckRing);
    puckRingGeo.dispose();

    const matDealerDecal = makeCanvasDecal('mat_dealer_puck_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#1E222A';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DEALER', w * 0.5, h * 0.52, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.08 });
    mountSurfaceDecal('dealer_puck_face', puckMesh, matDealerDecal, [L.rPuck * 1.62, L.rPuck * 1.62], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });
  }

  void roleProfile;

  addSocket('pickup_center', animGroup, [0, L.footH + L.trayH * 0.65, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_chip_rack_tray',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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