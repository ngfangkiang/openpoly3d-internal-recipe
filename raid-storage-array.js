// Asset: raid_storage_array | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Multi-bay hot-swap enterprise RAID storage array with prismatic drive sleds, hinged latch, OLED telemetry, and rear cooling I/O.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)

export const meta = {
  id: 'raid_storage_array',
  name: 'RAID Storage Array',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_storage', 'openable_drawer', 'hot_swap_bays', 'status_telemetry'],
  sceneTags: ['raid', 'nas', 'storage', 'server', 'office_tech', 'hardware', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center deck for stacking secondary drives, hubs, or small office props',
    interior_socket: 'Inside top hot-swap drive caddy for removable storage modules or pickups',
    slot_1: 'Rear expansion I/O bay for fiber, network, or power cable routing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'space_slate',
      options: ['space_slate', 'enterprise_silver', 'obsidian_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bayCount: {
      type: 'select',
      group: 'structure',
      default: '4_bay',
      options: ['4_bay', '6_bay']
    },
    hasCarryRails: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '4-Bay Space Slate RAID',
      values: { colorway: 'space_slate', accentColor: '', bayCount: '4_bay', hasCarryRails: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 4-Bay Desktop NAS',
      values: { colorway: 'enterprise_silver', accentColor: '', bayCount: '4_bay', hasCarryRails: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: '6-Bay Enterprise Tower (Open)',
      values: { colorway: 'obsidian_pro', accentColor: '', bayCount: '6_bay', hasCarryRails: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops 6-Bay Array',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bayCount: '6_bay', hasCarryRails: false, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Silver 4-Bay Studio',
      values: { colorway: 'enterprise_silver', accentColor: '#FF9E2C', bayCount: '4_bay', hasCarryRails: false, openAmount: 0.3, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'network_patch_switch',
    'ups_battery_backup',
    'server_rack_cabinet',
    'dual_monitor_workstation'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['space_slate', 'enterprise_silver', 'obsidian_pro'], 'space_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bayCount = pick(options.bayCount, ['4_bay', '6_bay'], '4_bay');
  const hasCarryRails = options.hasCarryRails !== undefined ? Boolean(options.hasCarryRails) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bayCount, hasCarryRails, openAmount, nightMode, scale: scaleVal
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
    space_slate: {
      chassis: '#4A5260',
      bezel: '#2B303A',
      hardware: '#B8C4D0',
      rubber: '#23272F',
      hddBody: '#353C46',
      led: '#00E5FF',
      ledWarn: '#3FB950'
    },
    enterprise_silver: {
      chassis: '#B4BECB',
      bezel: '#3A414D',
      hardware: '#D6DFE8',
      rubber: '#2A2F38',
      hddBody: '#404854',
      led: '#2F6FD6',
      ledWarn: '#3FB950'
    },
    obsidian_pro: {
      chassis: '#2F343E',
      bezel: '#1D2128',
      hardware: '#9AA6B4',
      rubber: '#171A20',
      hddBody: '#282D36',
      led: '#FF9E2C',
      ledWarn: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.space_slate;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const numBays = bayCount === '6_bay' ? 6 : 4;
  const smooth = roleProfile.smoothness || 2.5;
  const footH = 0.026 * S;
  const bayPitchY = 0.060 * S;
  const bayCavityW = 0.278 * S;
  const ctrlColW = 0.098 * S;
  const colGapX = 0.012 * S;
  const marginX = 0.022 * S;
  const marginY = 0.028 * S;
  const bayCavityH = numBays * bayPitchY + 0.032 * S;
  const chassisW = marginX * 2 + bayCavityW + colGapX + ctrlColW;
  const chassisH = marginY * 2 + bayCavityH;
  const chassisD = 0.44 * S;
  const chassisMidY = footH + chassisH * 0.5;
  const chassisTopY = footH + chassisH;
  const frontZ = chassisD * 0.5;
  const backZ = -chassisD * 0.5;
  const bayCenterX = (chassisW * 0.5) - marginX - bayCavityW * 0.5;
  const ctrlCenterX = -(chassisW * 0.5) + marginX + ctrlColW * 0.5;
  const sledW = bayCavityW - 0.036 * S;
  const sledH = bayPitchY - 0.008 * S;
  const sledD = 0.165 * S;
  const sledStroke = 0.135 * S;
  const railH = hasCarryRails ? 0.052 * S : 0;

  const L = strictLayout({
    S, numBays, smooth, footH, bayPitchY, bayCavityW, bayCavityH, ctrlColW, colGapX,
    marginX, marginY, chassisW, chassisH, chassisD, chassisMidY, chassisTopY,
    frontZ, backZ, bayCenterX, ctrlCenterX, sledW, sledH, sledD, sledStroke, railH
  });

  const matChassis = makeMat('mat_raid_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.86,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBezel = makeMat('mat_raid_bezel', 'secondary_trim', {
    color: pal.bezel,
    roughness: 0.66,
    metalness: 0.06,
    microKind: 'panel_lines'
  });
  const matHardware = makeMat('mat_raid_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_raid_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matHdd = makeMat('mat_raid_hdd', 'metal_hardware', {
    color: pal.hddBody,
    roughness: 0.44,
    metalness: 0.42,
    hdrMetalness: 0.72
  });
  const matLed = makeMat('mat_raid_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedLink = makeMat('mat_raid_led_link', 'emissive_core', {
    color: pal.ledWarn,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.ledWarn,
    emissiveIntensity: nightMode ? 1.25 : 0.24,
    dayEmissive: pal.ledWarn,
    dayEmissiveIntensity: 0.24,
    nightEmissive: pal.ledWarn,
    nightEmissiveIntensity: 1.25
  });

  const matOledDecal = makeCanvasDecal('mat_raid_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A111A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A52';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(numBays === 6 ? 'RAID-6' : 'RAID-5', w * 0.5, 58, w - 36);

    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('HEALTHY', w * 0.5, 96, w - 36);

    ctx2d.strokeStyle = '#1F3448';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(22, 118);
    ctx2d.lineTo(w - 22, 118);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E6F1FF';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText(numBays === 6 ? '96.0 TB' : '48.0 TB', w * 0.5, 162, w - 36);

    ctx2d.fillStyle = '#8FA7BF';
    ctx2d.font = '22px monospace';
    ctx2d.fillText('TEMP 34C', w * 0.5, 198, w - 36);

    const barCount = numBays;
    const padX = 26;
    const gap = 8;
    const barW = (w - padX * 2 - gap * (barCount - 1)) / barCount;
    const heights = [0.68, 0.86, 0.54, 0.92, 0.74, 0.62];
    for (let i = 0; i < barCount; i++) {
      const bh = 90 * heights[i];
      const bx = padX + i * (barW + gap);
      const by = h - 34 - bh;
      ctx2d.fillStyle = '#142636';
      ctx2d.fillRect(bx, h - 124, barW, 90);
      ctx2d.fillStyle = i === 0 ? '#00E5FF' : '#3FB950';
      ctx2d.fillRect(bx, by, barW, bh);
    }
  }, {
    width: 256,
    height: 352,
    transparent: false,
    roughness: 0.14,
    metalness: 0.10,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 1.05 : 0.32,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 1.05
  });

  const matSpecDecal = makeCanvasDecal('mat_raid_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A8798';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OP3D STORAGE ARRAY', 20, 44, w - 40);
    ctx2d.fillStyle = '#8FA0B5';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('10GbE / SAS-12G / REDUNDANT PSU', 20, 82, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('HOT-SWAP CERTIFIED · 100-240V', 20, 112, w - 40);
  }, {
    width: 384,
    height: 128,
    transparent: false,
    roughness: 0.36,
    metalness: 0.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.space_slate;
    const aHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_raid_chassis) matByName.mat_raid_chassis.color.set(p.chassis);
    if (matByName.mat_raid_bezel) matByName.mat_raid_bezel.color.set(p.bezel);
    if (matByName.mat_raid_hardware) matByName.mat_raid_hardware.color.set(p.hardware);
    if (matByName.mat_raid_rubber) matByName.mat_raid_rubber.color.set(p.rubber);
    if (matByName.mat_raid_hdd) matByName.mat_raid_hdd.color.set(p.hddBody);
    if (matByName.mat_raid_led) {
      matByName.mat_raid_led.color.set(aHex);
      setDayEmissive(matByName.mat_raid_led, aHex, 0.32);
      setNightEmissive(matByName.mat_raid_led, aHex, 1.55);
    }
    if (matByName.mat_raid_led_link) {
      matByName.mat_raid_led_link.color.set(p.ledWarn);
      setDayEmissive(matByName.mat_raid_led_link, p.ledWarn, 0.24);
      setNightEmissive(matByName.mat_raid_led_link, p.ledWarn, 1.25);
    }
    if (matByName.mat_raid_oled) {
      setDayEmissive(matByName.mat_raid_oled, '#FFFFFF', 0.32);
      setNightEmissive(matByName.mat_raid_oled, '#FFFFFF', 1.05);
    }
  });

  // 1. Primary Chassis Core (inset from front & rear recessed panels so cavities never Z-fight)
  const coreDepth = L.chassisD - 0.092 * S;
  const coreCenterZ = -0.008 * S;
  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, coreDepth, 0.016 * S, 2, L.smooth));
  const chassisBody = markNamedPart(makeMesh('raid_chassis_body', coreGeo, matChassis));
  chassisBody.position.set(0, L.chassisMidY, coreCenterZ);
  animGroup.add(chassisBody);
  coreGeo.dispose();

  // Front Structural Collar Frame around the drive & control cavities
  const frontFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.006 * S, L.chassisH - 0.006 * S, 0.020 * S, 0.012 * S, 2, L.smooth));
  const frontFrame = makeMesh('raid_front_frame', frontFrameGeo, matBezel);
  frontFrame.position.set(0, L.chassisMidY, L.frontZ - 0.056 * S);
  animGroup.add(frontFrame);
  frontFrameGeo.dispose();

  // 2. Vibration-Damping Rubber Feet (4x watertight LatheProfile)
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, L.footH * 0.45],
    [0.026 * S, L.footH],
    [0, L.footH]
  ], 12);
  const footRingGeo = makeLatheProfile([
    [0, 0],
    [0.029 * S, 0],
    [0.029 * S, 0.007 * S],
    [0, 0.007 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.chassisW * 0.5 - 0.052 * S);
      const fz = sz * (L.chassisD * 0.5 - 0.068 * S);
      const foot = markNamedPart(makeMesh(`raid_foot_${tag}`, footGeo, matRubber));
      foot.position.set(fx, 0, fz);
      const fRing = makeMesh(`raid_foot_ring_${tag}`, footRingGeo, matHardware);
      fRing.position.set(fx, L.footH - 0.006 * S, fz);
      animGroup.add(foot, fRing);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 3. True Recessed Front Drive Bay Cavity (+Z)
  const bayCavityGeo = makeRecessedPanel(L.bayCavityW, L.bayCavityH, 0.062 * S, 0.014 * S, 0.044 * S, 0.006 * S, { upAxis: '+z' });
  const bayCavity = markNamedPart(makeMesh('raid_bay_cavity', bayCavityGeo, matBezel));
  bayCavity.position.set(L.bayCenterX, L.chassisMidY, L.frontZ - 0.031 * S);
  animGroup.add(bayCavity);
  bayCavityGeo.dispose();

  // Internal SATA/SAS Backplane Strip visible inside cavity when sleds slide out
  const backplaneGeo = makeRoundedBox(L.bayCavityW - 0.048 * S, L.bayCavityH - 0.044 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const backplaneMesh = makeMesh('raid_sata_backplane', backplaneGeo, matHdd);
  backplaneMesh.position.set(L.bayCenterX, L.chassisMidY, L.frontZ - 0.041 * S);
  animGroup.add(backplaneMesh);
  backplaneGeo.dispose();

  // 4. Hot-Swap Drive Bays (Bay 1 & Bay 2 are Prismatic Slides; Bay 1 includes Hinged Release Latch)
  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW, L.sledH, 0.016 * S, 0.004 * S, 1, 2.6));
  const ventBarGeo = makeRoundedBox(L.sledW * 0.44, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const latchStaticGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW * 0.56, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const ledGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const trayGeo = makeRecessedPanel(L.sledW - 0.012 * S, L.sledH - 0.010 * S, L.sledD, 0.008 * S, (L.sledH - 0.010 * S) * 0.62, 0.003 * S, { upAxis: '+y' });
  const hddBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW - 0.034 * S, L.sledH - 0.018 * S, L.sledD - 0.022 * S, 0.004 * S, 1, 2.6));
  const hddLidGeo = makeRoundedBox(L.sledW - 0.048 * S, 0.005 * S, L.sledD - 0.036 * S, 0.002 * S, 1, 2.4);

  let bay1OffRef = null;
  const topBayY = L.chassisMidY + ((L.numBays - 1) * 0.5) * L.bayPitchY;

  for (let i = 0; i < L.numBays; i++) {
    const by = topBayY - i * L.bayPitchY;
    const isSlide1 = i === 0;
    const isSlide2 = i === 1;

    let hostNode = animGroup;
    let basePosX = L.bayCenterX;
    let basePosY = by;
    let basePosZ = L.frontZ - 0.010 * S;

    if (isSlide1 || isSlide2) {
      const idx = isSlide1 ? 1 : 2;
      const slideFactor = isSlide1 ? 1.0 : 0.42;
      const bayPivot = markNamedPart(mountPivotAtLocal(`drawer_bay_${idx}_pivot`, animGroup, [L.bayCenterX, by, L.frontZ - 0.010 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.sledStroke] },
        defaultOpenRatio: isSlide1 ? openAmount : openAmount * 0.42
      }));
      const bayOff = makeOffsetGroup(bayPivot, `drawer_bay_${idx}_offset`, {
        pos: [0, 0, openAmount * slideFactor * L.sledStroke]
      });
      if (isSlide1) bay1OffRef = bayOff;

      const tray = markNamedPart(makeMesh(`raid_bay_${idx}_tray`, trayGeo, matHardware));
      tray.position.set(0, 0, -L.sledD * 0.5 - 0.004 * S);
      const hdd = makeMesh(`raid_bay_${idx}_hdd`, hddBlockGeo, matHdd);
      hdd.position.set(0, 0.002 * S, -L.sledD * 0.5 - 0.004 * S);
      const hddLid = makeMesh(`raid_bay_${idx}_hdd_lid`, hddLidGeo, matHardware);
      hddLid.position.set(0, (L.sledH - 0.018 * S) * 0.5 + 0.004 * S, -L.sledD * 0.5 - 0.004 * S);
      bayOff.add(tray, hdd, hddLid);

      hostNode = bayOff;
      basePosX = 0;
      basePosY = 0;
      basePosZ = 0;
    }

    const faceMesh = markNamedPart(makeMesh(`raid_bay_${i + 1}_face`, faceGeo, matBezel));
    faceMesh.position.set(basePosX, basePosY, basePosZ);
    hostNode.add(faceMesh);

    const ventTop = makeMesh(`raid_bay_${i + 1}_vent_t`, ventBarGeo, matChassis);
    ventTop.position.set(basePosX + 0.022 * S, basePosY + 0.012 * S, basePosZ + 0.008 * S);
    const ventBot = makeMesh(`raid_bay_${i + 1}_vent_b`, ventBarGeo, matChassis);
    ventBot.position.set(basePosX + 0.022 * S, basePosY - 0.012 * S, basePosZ + 0.008 * S);
    hostNode.add(ventTop, ventBot);

    const bayLed = makeMesh(`raid_bay_${i + 1}_led`, ledGeo, i === 0 ? matLed : matLedLink, false);
    bayLed.position.set(basePosX + L.sledW * 0.42, basePosY, basePosZ + 0.009 * S);
    hostNode.add(bayLed);

    if (isSlide1) {
      const latchPivot = markNamedPart(mountPivotAtLocal('latch_bay_1_pivot', hostNode, [-L.sledW * 0.36, 0, 0.010 * S], {
        role: 'latch_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-65, 0] },
        defaultOpenRatio: openAmount
      }));
      const latchOff = makeOffsetGroup(latchPivot, 'latch_bay_1_offset', {
        rot: [0, -openAmount * 0.92, 0]
      });
      const latchArm = makeMesh('raid_bay_1_latch_arm', latchStaticGeo, matHardware);
      latchArm.position.set(L.sledW * 0.28, 0, 0.003 * S);
      const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.5));
      const latchTab = makeMesh('raid_bay_1_latch_tab', latchTabGeo, matChassis);
      latchTab.position.set(L.sledW * 0.56, 0, 0.006 * S);
      latchOff.add(latchArm, latchTab);
      latchTabGeo.dispose();
    } else {
      const staticLatch = makeMesh(`raid_bay_${i + 1}_latch`, latchStaticGeo, matHardware);
      staticLatch.position.set(basePosX - L.sledW * 0.08, basePosY, basePosZ + 0.011 * S);
      hostNode.add(staticLatch);
    }
  }
  faceGeo.dispose();
  ventBarGeo.dispose();
  latchStaticGeo.dispose();
  ledGeo.dispose();
  trayGeo.dispose();
  hddBlockGeo.dispose();
  hddLidGeo.dispose();

  // 5. Front Right Control Column (OLED Telemetry Display + Power Button + USB-C)
  const ctrlColGeo = makeRecessedPanel(L.ctrlColW, L.bayCavityH, 0.062 * S, 0.011 * S, 0.020 * S, 0.005 * S, { upAxis: '+z' });
  const ctrlCol = markNamedPart(makeMesh('raid_ctrl_column', ctrlColGeo, matBezel));
  ctrlCol.position.set(L.ctrlCenterX, L.chassisMidY, L.frontZ - 0.031 * S);
  animGroup.add(ctrlCol);
  ctrlColGeo.dispose();

  const oledW = L.ctrlColW - 0.028 * S;
  const oledH = 0.105 * S;
  const oledY = L.chassisMidY + L.bayCavityH * 0.22;
  const oledBackGeo = makeRoundedBox(oledW, oledH, 0.010 * S, 0.003 * S, 1, 2.4);
  const oledBacking = markNamedPart(makeMesh('raid_oled_backing', oledBackGeo, matRubber));
  oledBacking.position.set(L.ctrlCenterX, oledY, L.frontZ - 0.015 * S);
  animGroup.add(oledBacking);
  oledBackGeo.dispose();

  mountSurfaceDecal('raid_oled_screen', oledBacking, matOledDecal, [oledW * 0.92, oledH * 0.92], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Chunky Power Button + Glowing Accent Halo Ring
  const btnY = L.chassisMidY - L.bayCavityH * 0.16;
  const rBtn = 0.017 * S;
  const btnGeo = makeLatheProfile([
    [0, 0],
    [rBtn, 0],
    [rBtn, 0.010 * S],
    [rBtn * 0.84, 0.014 * S],
    [0, 0.014 * S]
  ], 14);
  const pwrBtn = markNamedPart(makeMesh('raid_power_button', btnGeo, matHardware));
  pwrBtn.rotation.x = Math.PI * 0.5;
  pwrBtn.position.set(L.ctrlCenterX, btnY, L.frontZ - 0.019 * S);
  animGroup.add(pwrBtn);
  btnGeo.dispose();

  const pwrRingGeo = new THREE.TorusGeometry(rBtn * 1.12, 0.0032 * S, 8, 16);
  const pwrRing = makeMesh('raid_power_ring', pwrRingGeo, matLed, false);
  pwrRing.position.set(L.ctrlCenterX, btnY, L.frontZ - 0.012 * S);
  animGroup.add(pwrRing);
  pwrRingGeo.dispose();

  // Front Maintenance USB-C & Status Bar
  const usbPortGeo = makeRoundedBox(0.022 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const usbPort = makeMesh('raid_front_usbc', usbPortGeo, matHardware);
  usbPort.position.set(L.ctrlCenterX, btnY - 0.044 * S, L.frontZ - 0.016 * S);
  animGroup.add(usbPort);
  usbPortGeo.dispose();

  // 6. Side Recessed Ventilation Grilles (+X and -X)
  const sideVentH = L.chassisH * 0.54;
  const sideVentD = L.chassisD * 0.50;
  const louverGeo = makeRoundedBox(0.007 * S, 0.010 * S, sideVentD - 0.036 * S, 0.002 * S, 1, 2.2);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const upAxis = sgn > 0 ? '+x' : '-x';
    const ventGeo = makeRecessedPanel(0.024 * S, sideVentH, sideVentD, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis });
    const ventMesh = markNamedPart(makeMesh(`raid_side_vent_${tag}`, ventGeo, matBezel));
    ventMesh.position.set(sgn * (L.chassisW * 0.5 + 0.006 * S), L.chassisMidY, -0.015 * S);
    animGroup.add(ventMesh);
    ventGeo.dispose();

    for (let li = -1; li <= 1; li++) {
      const louver = makeMesh(`raid_side_louver_${tag}_${li + 2}`, louverGeo, matHardware);
      louver.position.set(sgn * (L.chassisW * 0.5 + 0.012 * S), L.chassisMidY + li * (sideVentH * 0.24), -0.015 * S);
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  // 7. Top Accent Channel & Optional Brushed-Steel Carry Rails
  const topChannelGeo = makeRoundedBox(L.chassisW * 0.62, 0.010 * S, L.chassisD * 0.68, 0.004 * S, 1, 2.4);
  const topChannel = makeMesh('raid_top_deck_trim', topChannelGeo, matBezel);
  topChannel.position.set(0, L.chassisTopY + 0.004 * S, -0.008 * S);
  animGroup.add(topChannel);
  topChannelGeo.dispose();

  if (hasCarryRails) {
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.railH, 0.038 * S, 0.006 * S, 1, 2.6));
    const railX = L.chassisW * 0.5 - 0.044 * S;
    const railFrontZ = L.frontZ - 0.095 * S;
    const railRearZ = L.backZ + 0.095 * S;
    const railTopY = L.chassisTopY + L.railH - 0.008 * S;

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const stF = makeMesh(`raid_rail_stanchion_${tag}_f`, stanchionGeo, matHardware);
      stF.position.set(sgn * railX, L.chassisTopY + L.railH * 0.5 - 0.006 * S, railFrontZ);
      const stB = makeMesh(`raid_rail_stanchion_${tag}_b`, stanchionGeo, matHardware);
      stB.position.set(sgn * railX, L.chassisTopY + L.railH * 0.5 - 0.006 * S, railRearZ);
      animGroup.add(stF, stB);

      makeStrutBetween(`raid_carry_rail_${tag}`, [sgn * railX, railTopY, railRearZ], [sgn * railX, railTopY, railFrontZ], 0.012 * S, matHardware, {
        parent: animGroup,
        embed: 0.010 * S,
        radialSeg: 10
      });
    }
    stanchionGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.chassisH * 0.42, 0.028 * S, 0.006 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
      const bumper = makeMesh(`raid_rear_bumper_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
      bumper.position.set(sgn * (L.chassisW * 0.5 - 0.022 * S), L.chassisMidY, L.backZ - 0.010 * S);
      animGroup.add(bumper);
    }
    bumperGeo.dispose();
  }

  // 8. Rear Cooling Fans, Redundant PSU & 10GbE I/O Panel (-Z Back 3/4 Polish)
  const rearPanelGeo = makeRecessedPanel(L.chassisW - 0.024 * S, L.chassisH - 0.024 * S, 0.048 * S, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('raid_rear_panel', rearPanelGeo, matBezel));
  rearPanel.position.set(0, L.chassisMidY, L.backZ + 0.024 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rFan = 0.064 * S;
  const fanShroudGeo = new THREE.TorusGeometry(rFan, 0.009 * S, 8, 18);
  const fanHubGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, 0.014 * S], [0, 0.014 * S]], 10);
  const fanBladeGeo = makeRoundedBox(0.016 * S, rFan * 0.78, 0.004 * S, 0.0015 * S, 1, 2.2);
  const fanPositions = L.numBays === 6
    ? [[0.072 * S, L.chassisMidY + 0.078 * S], [0.072 * S, L.chassisMidY - 0.078 * S]]
    : [[0.076 * S, L.chassisMidY + 0.032 * S]];

  for (let fi = 0; fi < fanPositions.length; fi++) {
    const [fx, fy] = fanPositions[fi];
    const fz = L.backZ + 0.016 * S;
    const shroud = markNamedPart(makeMesh(`raid_rear_fan_${fi + 1}_shroud`, fanShroudGeo, matHardware));
    shroud.position.set(fx, fy, fz);
    const hub = makeMesh(`raid_rear_fan_${fi + 1}_hub`, fanHubGeo, matChassis);
    hub.rotation.x = -Math.PI * 0.5;
    hub.position.set(fx, fy, fz + 0.008 * S);
    animGroup.add(shroud, hub);

    for (let bi = 0; bi < 5; bi++) {
      const ang = (bi / 5) * Math.PI * 2;
      const blade = makeMesh(`raid_rear_fan_${fi + 1}_blade_${bi + 1}`, fanBladeGeo, matRubber);
      blade.position.set(fx + Math.cos(ang) * (rFan * 0.48), fy + Math.sin(ang) * (rFan * 0.48), fz + 0.003 * S);
      blade.rotation.set(0.32, 0, ang - Math.PI * 0.5);
      animGroup.add(blade);
    }

    makeStrutBetween(`raid_fan_guard_${fi + 1}_h`, [fx - rFan, fy, fz - 0.006 * S], [fx + rFan, fy, fz - 0.006 * S], 0.0032 * S, matHardware, { parent: animGroup, embed: 0.004 * S, radialSeg: 6 });
    makeStrutBetween(`raid_fan_guard_${fi + 1}_v`, [fx, fy - rFan, fz - 0.006 * S], [fx, fy + rFan, fz - 0.006 * S], 0.0032 * S, matHardware, { parent: animGroup, embed: 0.004 * S, radialSeg: 6 });
  }
  fanShroudGeo.dispose();
  fanHubGeo.dispose();
  fanBladeGeo.dispose();

  // Rear PSU Block + 10GbE I/O Shield + Spec Plate
  const psuW = 0.132 * S;
  const psuH = 0.088 * S;
  const psuX = -0.086 * S;
  const psuY = L.footH + 0.086 * S;
  const psuGeo = bakeConvexEdgeHighlight(makeRoundedBox(psuW, psuH, 0.018 * S, 0.004 * S, 1, 2.5));
  const psuMesh = markNamedPart(makeMesh('raid_rear_psu', psuGeo, matChassis));
  psuMesh.position.set(psuX, psuY, L.backZ + 0.016 * S);
  animGroup.add(psuMesh);
  psuGeo.dispose();

  const iecGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const iecInlet = makeMesh('raid_rear_iec_inlet', iecGeo, matRubber);
  iecInlet.position.set(psuX - 0.026 * S, psuY, L.backZ + 0.007 * S);
  const psuSwitchGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  const psuSwitch = makeMesh('raid_rear_psu_switch', psuSwitchGeo, matLed, false);
  psuSwitch.position.set(psuX + 0.032 * S, psuY, L.backZ + 0.007 * S);
  animGroup.add(iecInlet, psuSwitch);
  iecGeo.dispose();
  psuSwitchGeo.dispose();

  const ioPlateW = 0.132 * S;
  const ioPlateH = 0.072 * S;
  const ioY = psuY + psuH * 0.5 + ioPlateH * 0.5 + 0.018 * S;
  const ioPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(ioPlateW, ioPlateH, 0.014 * S, 0.004 * S, 1, 2.5));
  const ioPlate = markNamedPart(makeMesh('raid_rear_io_shield', ioPlateGeo, matHardware));
  ioPlate.position.set(psuX, ioY, L.backZ + 0.017 * S);
  animGroup.add(ioPlate);
  ioPlateGeo.dispose();

  const portGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const linkLedGeo = new THREE.SphereGeometry(0.0038 * S, 6, 6);
  for (let pi = 0; pi < 3; pi++) {
    const px = psuX - 0.036 * S + pi * 0.036 * S;
    const port = makeMesh(`raid_rear_port_${pi + 1}`, portGeo, matRubber);
    port.position.set(px, ioY - 0.006 * S, L.backZ + 0.009 * S);
    const lLed = makeMesh(`raid_rear_link_led_${pi + 1}`, linkLedGeo, matLedLink, false);
    lLed.position.set(px, ioY + 0.014 * S, L.backZ + 0.009 * S);
    animGroup.add(port, lLed);
  }
  portGeo.dispose();
  linkLedGeo.dispose();

  mountSurfaceDecal('raid_rear_spec_decal', psuMesh, matSpecDecal, [psuW * 0.86, 0.026 * S], {
    face: '-z',
    offsetUV: [0, psuH * 0.30],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 9. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.chassisTopY + 0.009 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (bay1OffRef) {
    addSocket('interior_socket', bay1OffRef, [0, 0.008 * S, -L.sledD * 0.48], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }
  addSocket('slot_1', animGroup, [psuX, ioY, L.backZ - 0.006 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_raid_chassis',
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