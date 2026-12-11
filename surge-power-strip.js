// Asset: surge_power_strip | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Style: vinyl_chibi

export const meta = {
  id: 'surge_power_strip',
  name: 'Surge Power Strip',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_switch', 'openable_cover', 'customizable_colorway'],
  sceneTags: ['electronics', 'power_strip', 'surge_protector', 'retro_tech', 'prop', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed master outlet bay for plug-in adapters or spark VFX',
    slot_1: 'Outlet socket 1 for power plugs or small tech accessories',
    slot_2: 'Outlet socket 2 for power plugs or small tech accessories',
    slot_3: 'Outlet socket 3 for power plugs or small tech accessories',
    top_stack: 'Top of protective splash cover for stacking small gadgets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_yellow',
      options: ['industrial_yellow', 'studio_matte_black', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stripLength: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.62,
      max: 1.08,
      step: 0.04
    },
    hasUsbAndCordModule: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Heavy-Duty Workshop Strip',
      values: { colorway: 'industrial_yellow', accentColor: '', stripLength: 0.84, hasUsbAndCordModule: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Brick',
      values: { colorway: 'retro_beige', accentColor: '', stripLength: 0.62, hasUsbAndCordModule: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Server Rack Master PDU',
      values: { colorway: 'studio_matte_black', accentColor: '', stripLength: 1.08, hasUsbAndCordModule: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Surge Night Glow',
      values: { colorway: 'studio_matte_black', accentColor: '#00E5FF', stripLength: 0.88, hasUsbAndCordModule: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Lab Strip (Cover Open)',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', stripLength: 0.96, hasUsbAndCordModule: false, openAmount: 0.4, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'desktop_ups_battery_backup',
    'vintage_cathode_monitor',
    'coiled_extension_cord_reel',
    'modular_cable_organizer_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_yellow', 'studio_matte_black', 'retro_beige'], 'industrial_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stripLength = clamp(options.stripLength, 0.62, 1.08, 0.84);
  const hasUsbAndCordModule = options.hasUsbAndCordModule !== undefined ? Boolean(options.hasUsbAndCordModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stripLength, hasUsbAndCordModule, openAmount, nightMode, scale: scaleVal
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
    industrial_yellow: {
      housing: '#E6B84C',
      bumper: '#2E333B',
      socketFace: '#3A414A',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      switchRed: '#C93B4B',
      ledGlow: '#00E5FF'
    },
    studio_matte_black: {
      housing: '#3A414A',
      bumper: '#2E333B',
      socketFace: '#525964',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      switchRed: '#FF3B6B',
      ledGlow: '#00E5FF'
    },
    retro_beige: {
      housing: '#E2C285',
      bumper: '#6E4726',
      socketFace: '#525964',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      switchRed: '#C93B4B',
      ledGlow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_yellow;
  const glowHex = resolveHex(accentColor, pal.ledGlow);

  const S = scaleVal;
  const bodyW = stripLength * S;
  const bodyH = 0.145 * S;
  const bodyD = 0.285 * S;
  const footH = 0.022 * S;
  const bumperW = 0.048 * S;
  const recessBorder = 0.032 * S;
  const recessDepth = 0.042 * S;
  const deckY = footH + bodyH;
  const cavityFloorY = deckY - recessDepth;
  const lidW = bodyW * 0.56;
  const lidH = 0.046 * S;
  const lidD = bodyD - 0.036 * S;
  const lidArchH = 0.028 * S;
  const lidCenterX = bodyW * 0.10;
  const lidHingeY = deckY;
  const lidHingeZ = -lidD * 0.5;
  const switchCenterX = -bodyW * 0.33;
  const switchCenterZ = 0.025 * S;
  const rBolt = 0.011 * S;
  const rCord = 0.022 * S;

  const L = strictLayout({
    S,
    bodyW,
    bodyH,
    bodyD,
    footH,
    bumperW,
    recessBorder,
    recessDepth,
    deckY,
    cavityFloorY,
    lidW,
    lidH,
    lidD,
    lidArchH,
    lidCenterX,
    lidHingeY,
    lidHingeZ,
    switchCenterX,
    switchCenterZ,
    rBolt,
    rCord,
    hasUsbAndCordModule,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matHousing = makeMat('mat_strip_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.44,
    metalness: 0.06,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matBumper = makeMat('mat_strip_bumper', 'secondary_trim', {
    color: pal.bumper,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSocketFace = makeMat('mat_strip_socket_face', 'secondary_trim', {
    color: pal.socketFace,
    roughness: 0.52,
    metalness: 0.05
  });
  const matMetal = makeMat('mat_strip_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_strip_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCover = makeMat('mat_strip_cover', 'primary_surface', {
    color: pal.socketFace,
    roughness: 0.36,
    metalness: 0.12
  });
  const matSwitchGlow = makeMat('mat_strip_switch_glow', 'emissive_core', {
    color: pal.switchRed,
    roughness: 0.16,
    metalness: 0.12,
    emissive: pal.switchRed,
    emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: pal.switchRed,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.switchRed,
    nightEmissiveIntensity: 1.25
  });
  const matLedGlow = makeMat('mat_strip_led_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_yellow;
    const gHex = rHex(applied.accentColor, p.ledGlow);
    if (matByName.mat_strip_housing) matByName.mat_strip_housing.color.set(p.housing);
    if (matByName.mat_strip_bumper) matByName.mat_strip_bumper.color.set(p.bumper);
    if (matByName.mat_strip_socket_face) matByName.mat_strip_socket_face.color.set(p.socketFace);
    if (matByName.mat_strip_metal) matByName.mat_strip_metal.color.set(p.metal);
    if (matByName.mat_strip_brass) matByName.mat_strip_brass.color.set(p.brass);
    if (matByName.mat_strip_cover) matByName.mat_strip_cover.color.set(p.socketFace);
    if (matByName.mat_strip_switch_glow) {
      matByName.mat_strip_switch_glow.color.set(p.switchRed);
      setDayEmissive(matByName.mat_strip_switch_glow, p.switchRed, 0.22);
      setNightEmissive(matByName.mat_strip_switch_glow, p.switchRed, 1.25);
    }
    if (matByName.mat_strip_led_glow) {
      matByName.mat_strip_led_glow.color.set(gHex);
      setDayEmissive(matByName.mat_strip_led_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_strip_led_glow, gHex, 1.45);
    }
  });

  // 1. Primary Chassis with Upward Recessed Outlet Trough
  const chassisGeo = makeRecessedPanel(
    L.bodyW,
    L.bodyH,
    L.bodyD,
    L.recessBorder,
    L.recessDepth,
    0.014 * S,
    { upAxis: '+y' }
  );
  const chassisMesh = markNamedPart(makeMesh('strip_chassis_base', chassisGeo, matHousing));
  chassisMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // 2. Anti-Slip Rubber Feet, Shock Bumpers, Mounting Tabs & Corner Bolts
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.footH + 0.010 * S, 0.072 * S, 0.010 * S, 2, L.smoothness));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bumperW, L.bodyH + 0.012 * S, L.bodyD + 0.018 * S, 0.016 * S, 2, L.smoothness));
  const earTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.028 * S, -0.048 * S],
      [0.028 * S, -0.048 * S],
      [0.022 * S, 0.048 * S],
      [-0.022 * S, 0.048 * S]
    ],
    0.018 * S,
    0.004 * S,
    { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 8);

  for (const [xi, sx] of [-1, 1].entries()) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const bumper = markNamedPart(makeMesh(`strip_bumper_${sideTag}`, bumperGeo, matBumper));
    bumper.position.set(sx * (L.bodyW * 0.5 + L.bumperW * 0.32), L.footH + L.bodyH * 0.5, 0);
    animGroup.add(bumper);

    const earTab = makeMesh(`strip_mount_ear_${sideTag}`, earTabGeo, matMetal);
    earTab.position.set(sx * (L.bodyW * 0.5 + L.bumperW * 0.72), L.footH + 0.009 * S, 0);
    animGroup.add(earTab);

    for (const [zi, sz] of [-1, 1].entries()) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`strip_foot_${sideTag}_${fbTag}`, footGeo, matBumper);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.075 * S), (L.footH + 0.010 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.055 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`strip_corner_bolt_${xi}_${zi}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.bodyW * 0.5 - 0.016 * S), L.deckY + 0.004 * S, sz * (L.bodyD * 0.5 - 0.016 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();
  earTabGeo.dispose();
  boltGeo.dispose();

  // 3. Three Grounded AC Outlet Bays Inside Recessed Trough
  const outletBlockW = 0.095 * S;
  const outletBlockH = 0.032 * S;
  const outletBlockD = 0.135 * S;
  const outletBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(outletBlockW, outletBlockH, outletBlockD, 0.010 * S, 2, L.smoothness));
  const contactSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.012 * S, 0.034 * S, 0.003 * S, 1, 2.2));
  const groundPinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.014 * S, 8);

  const outletSpanStart = -L.bodyW * 0.06;
  const outletSpanStep = L.bodyW * 0.16;
  const outletPositionsX = [
    outletSpanStart,
    outletSpanStart + outletSpanStep,
    outletSpanStart + outletSpanStep * 2
  ];

  for (const [idx, ox] of outletPositionsX.entries()) {
    const slotNum = idx + 1;
    const block = markNamedPart(makeMesh(`outlet_module_${slotNum}`, outletBlockGeo, matSocketFace));
    block.position.set(ox, L.cavityFloorY + outletBlockH * 0.5 - 0.004 * S, 0);
    animGroup.add(block);

    for (const [pIdx, px] of [-0.022 * S, 0.022 * S].entries()) {
      const contact = makeMesh(`outlet_contact_${slotNum}_${pIdx + 1}`, contactSlotGeo, matBrass);
      contact.position.set(ox + px, L.cavityFloorY + outletBlockH + 0.001 * S, -0.016 * S);
      animGroup.add(contact);
    }

    const groundPin = makeMesh(`outlet_ground_${slotNum}`, groundPinGeo, matBrass);
    groundPin.position.set(ox, L.cavityFloorY + outletBlockH + 0.001 * S, 0.032 * S);
    animGroup.add(groundPin);
  }
  outletBlockGeo.dispose();
  contactSlotGeo.dispose();
  groundPinGeo.dispose();

  // 4. Master Surge Rocker Switch & Thermal Breaker Cluster
  const switchBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.030 * S, 0.118 * S, 0.009 * S, 2, L.smoothness));
  const switchBezel = markNamedPart(makeMesh('master_switch_bezel', switchBezelGeo, matBumper));
  switchBezel.position.set(L.switchCenterX, L.cavityFloorY + 0.012 * S, L.switchCenterZ);
  animGroup.add(switchBezel);
  switchBezelGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [L.switchCenterX, L.cavityFloorY + 0.026 * S, L.switchCenterZ],
    {
      role: 'trigger_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-26, 26] },
      defaultOpenRatio: openAmount
    }
  ));
  const leverTiltRad = (openAmount - 0.5) * 0.44;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [leverTiltRad, 0, 0] });

  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.082 * S, 0.007 * S, 2, L.smoothness));
  const rockerMesh = markNamedPart(makeMesh('master_rocker_switch', rockerGeo, matSwitchGlow));
  rockerMesh.position.set(0, 0.008 * S, 0);
  leverOffset.add(rockerMesh);
  rockerGeo.dispose();

  const breakerBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.008 * S, 2, L.smoothness));
  const breakerBtn = markNamedPart(makeMesh('thermal_breaker_button', breakerBtnGeo, matMetal));
  breakerBtn.position.set(L.switchCenterX, L.cavityFloorY + 0.014 * S, -0.068 * S);
  animGroup.add(breakerBtn);
  breakerBtnGeo.dispose();

  const ledPillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.2));
  for (const [lIdx, lx] of [-0.022 * S, 0.022 * S].entries()) {
    const ledMesh = makeMesh(`status_led_${lIdx + 1}`, ledPillGeo, matLedGlow, false);
    ledMesh.position.set(L.switchCenterX + lx, L.cavityFloorY + 0.006 * S, -0.095 * S);
    animGroup.add(ledMesh);
  }
  ledPillGeo.dispose();

  // 5. Hinged Protective Splash & Dust Cover (`lid_pivot` at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal(
    'lid_pivot',
    animGroup,
    [L.lidCenterX, L.lidHingeY, L.lidHingeZ],
    {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-95, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.lidW,
    L.lidW * 0.98,
    L.lidH,
    L.lidD,
    L.lidD * 0.98,
    L.lidArchH,
    { hollow: true, wallThickness: 0.014 * S }
  );
  const lidMesh = markNamedPart(makeMesh('safety_cover_lid', lidGeo, matCover));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.032 * S,
    0.034 * S,
    L.lidH + 0.008 * S,
    L.lidD + 0.012 * S,
    L.lidD + 0.014 * S,
    L.lidArchH + 0.008 * S,
    { hollow: true, wallThickness: 0.012 * S }
  ));
  for (const [rIdx, rx] of [-L.lidW * 0.32, L.lidW * 0.32].entries()) {
    const rib = makeMesh(`safety_cover_rib_${rIdx + 1}`, lidRibGeo, matMetal);
    rib.position.set(rx, L.lidH * 0.5, L.lidD * 0.5);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.018 * S, 0.028 * S, 0.006 * S, 2, L.smoothness));
  const liftTab = makeMesh('safety_cover_lift_tab', liftTabGeo, matHousing);
  liftTab.position.set(0, 0.014 * S, L.lidD + 0.008 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  // 6. Front Surge Rating Stencil Decal
  const matFrontDecal = makeCanvasDecal('mat_strip_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SURGE 4200J · 15A', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('strip_front_rating_label', chassisMesh, matFrontDecal, [0.28 * S, 0.052 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Optional Structure Knob: Dual-USB PD Charger Block + Heavy-Duty Braided Cord & Plug
  if (L.hasUsbAndCordModule) {
    const usbTowerW = 0.092 * S;
    const usbTowerH = 0.044 * S;
    const usbTowerD = 0.145 * S;
    const usbTowerX = -L.bodyW * 0.19;
    const usbTowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(usbTowerW, usbTowerH, usbTowerD, 0.010 * S, 2, L.smoothness));
    const usbTower = markNamedPart(makeMesh('usb_charger_module', usbTowerGeo, matSocketFace));
    usbTower.position.set(usbTowerX, L.cavityFloorY + usbTowerH * 0.5 - 0.004 * S, 0);
    animGroup.add(usbTower);
    usbTowerGeo.dispose();

    const usbPortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.2));
    for (const [uIdx, uz] of [0.026 * S, 0.052 * S].entries()) {
      const usbPort = makeMesh(`usb_port_${uIdx + 1}`, usbPortGeo, matMetal);
      usbPort.position.set(usbTowerX, L.cavityFloorY + usbTowerH + 0.001 * S, uz);
      animGroup.add(usbPort);
    }
    usbPortGeo.dispose();

    const matMeterDecal = makeCanvasDecal('mat_usb_meter_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#11161C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 38px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('240V OK', w * 0.5, h * 0.5, w - 24);
    }, {
      width: 128,
      height: 64,
      transparent: false,
      roughness: 0.18,
      metalness: 0.12,
      emissive: glowHex,
      emissiveIntensity: nightMode ? 1.15 : 0.28,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.28,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.15
    });

    mountSurfaceDecal('usb_voltage_screen', usbTower, matMeterDecal, [0.068 * S, 0.048 * S], {
      face: '+y',
      offsetUV: [0, 0.026 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    // Strain-relief collar on left bumper (-X)
    const glandGeo = makeLatheProfile(
      [
        [0, 0],
        [0.036 * S, 0],
        [0.034 * S, 0.025 * S],
        [0.026 * S, 0.055 * S],
        [0.022 * S, 0.082 * S],
        [0, 0.082 * S]
      ],
      12
    );
    const glandMesh = markNamedPart(makeMesh('cord_strain_relief', glandGeo, matBumper));
    glandMesh.rotation.z = Math.PI * 0.5;
    glandMesh.position.set(-(L.bodyW * 0.5 + L.bumperW * 0.45), L.footH + L.bodyH * 0.42, 0);
    animGroup.add(glandMesh);
    glandGeo.dispose();

    // Floor-resting braided cord & heavy-duty plug
    const cordStartX = -(L.bodyW * 0.5 + L.bumperW + 0.015 * S);
    const plugX = -(L.bodyW * 0.5 + 0.165 * S);
    const plugZ = 0.095 * S;
    const plugH = 0.058 * S;
    const cordGeo = makeTaperedTube(
      [
        [cordStartX + 0.020 * S, L.footH + L.bodyH * 0.42, 0],
        [cordStartX - 0.055 * S, L.footH + L.bodyH * 0.34, -0.045 * S],
        [cordStartX - 0.105 * S, L.rCord, 0.015 * S],
        [plugX, L.rCord, plugZ - 0.025 * S]
      ],
      [0.022 * S, 0.021 * S, 0.020 * S, 0.020 * S],
      16,
      10,
      { capEnds: true }
    );
    const cordMesh = markNamedPart(makeMesh('braided_power_cord', cordGeo, matBumper));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const plugBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, plugH, 0.082 * S, 0.012 * S, 2, L.smoothness));
    const plugBody = markNamedPart(makeMesh('angled_nema_plug', plugBodyGeo, matHousing));
    plugBody.position.set(plugX, plugH * 0.5, plugZ);
    animGroup.add(plugBody);
    plugBodyGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.018 * S, 0.036 * S, 0.002 * S, 1, 2.2));
    for (const [pIdx, px] of [-0.016 * S, 0.016 * S].entries()) {
      const prong = makeMesh(`plug_prong_${pIdx + 1}`, prongGeo, matBrass);
      prong.position.set(plugX + px, plugH * 0.55, plugZ + 0.052 * S);
      animGroup.add(prong);
    }
    prongGeo.dispose();
  }

  // 8. Standard Hardware Interface Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [L.lidCenterX, L.cavityFloorY + 0.030 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  for (const [idx, ox] of outletPositionsX.entries()) {
    addSocket(`slot_${idx + 1}`, animGroup, [ox, L.cavityFloorY + 0.032 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup', 'vfx_status']
    });
  }
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_surge_power_strip',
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