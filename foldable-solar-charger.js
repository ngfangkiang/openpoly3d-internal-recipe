// Asset: foldable_solar_charger | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Tri-panel portable camping solar charger with hinged wings, grounded kickstand, and rear USB controller.

export const meta = {
  id: 'foldable_solar_charger',
  name: 'Foldable Solar Charger',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_panels', 'power_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'solar', 'charger', 'power', 'gadget', 'survival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Rear USB-C power controller port dock for charging cables or small portable devices',
    top_stack: 'Top carry handle and upper rail anchor for lightweight clip-on camping accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'expedition_orange',
      options: ['expedition_orange', 'tactical_olive', 'alpine_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.60,
      step: 0.02
    },
    hasPowerBank: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Expedition Solar Array',
      values: { colorway: 'expedition_orange', accentColor: '', panelWidth: 0.46, hasPowerBank: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Folded Panel',
      values: { colorway: 'alpine_slate', accentColor: '', panelWidth: 0.38, hasPowerBank: false, openAmount: 0.15, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Basecamp Array',
      values: { colorway: 'tactical_olive', accentColor: '', panelWidth: 0.60, hasPowerBank: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Charge Telemetry',
      values: { colorway: 'expedition_orange', accentColor: '#00E5FF', panelWidth: 0.48, hasPowerBank: true, openAmount: 0.80, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tactical Winged Charger',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', panelWidth: 0.54, hasPowerBank: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_power_station',
    'rugged_led_lantern',
    'insulated_camp_thermos',
    'portable_camp_stove'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['expedition_orange', 'tactical_olive', 'alpine_slate'], 'expedition_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 0.38, 0.60, 0.46);
  const hasPowerBank = options.hasPowerBank !== undefined ? Boolean(options.hasPowerBank) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, hasPowerBank, openAmount, nightMode, scale: scaleVal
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
    expedition_orange: {
      fabric: '#363C44',
      bumper: '#252A31',
      accent: '#E86A28',
      metal: '#B4BFC9',
      cell: '#182A4A',
      led: '#2EE67A'
    },
    tactical_olive: {
      fabric: '#46523F',
      bumper: '#2A3027',
      accent: '#C99A3B',
      metal: '#8A949E',
      cell: '#162540',
      led: '#FF9E2C'
    },
    alpine_slate: {
      fabric: '#4A5766',
      bumper: '#29313B',
      accent: '#3B9ED8',
      metal: '#C4CFD9',
      cell: '#172C52',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.expedition_orange;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const centerW = panelWidth * S;
  const wingW = centerW * 0.84;
  const panelH = 0.56 * S;
  const panelD = 0.038 * S;
  const borderW = 0.036 * S;
  const recessD = 0.014 * S;
  const rBumper = 0.022 * S;
  const hingeGap = 0.014 * S;
  const rHinge = 0.012 * S;
  const rKickFoot = 0.016 * S;
  const tiltRad = 0.36;
  const foldAngleRad = (1.0 - openAmount) * 1.24;
  const kickHingeLocalY = panelH * 0.66;
  const kickHingeLocalZ = -panelD * 0.5 - 0.014 * S;
  const kickHingeWorldY = rBumper + kickHingeLocalY * Math.cos(tiltRad) + kickHingeLocalZ * Math.sin(tiltRad);
  const kickHingeWorldZ = -kickHingeLocalY * Math.sin(tiltRad) + kickHingeLocalZ * Math.cos(tiltRad);
  const kickSpreadZ = 0.24 * S;
  const kickDropY = Math.max(0.12 * S, kickHingeWorldY - rKickFoot);
  const kickLen = Math.hypot(kickDropY, kickSpreadZ);
  const kickAngleRad = Math.atan2(kickSpreadZ, kickDropY);
  const kickHalfW = centerW * 0.30;

  const L = strictLayout({
    S,
    centerW,
    wingW,
    panelH,
    panelD,
    borderW,
    recessD,
    rBumper,
    hingeGap,
    rHinge,
    rKickFoot,
    tiltRad,
    foldAngleRad,
    kickHingeLocalY,
    kickHingeLocalZ,
    kickHingeWorldY,
    kickHingeWorldZ,
    kickSpreadZ,
    kickDropY,
    kickLen,
    kickAngleRad,
    kickHalfW,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matFabric = makeMat('mat_solar_fabric', 'cloth_accent', {
    color: pal.fabric,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBumper = makeMat('mat_solar_bumper', 'secondary_trim', {
    color: pal.bumper,
    roughness: 0.76,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_solar_accent', 'secondary_trim', {
    color: pal.accent,
    roughness: 0.48,
    metalness: 0.05
  });
  const matMetal = makeMat('mat_solar_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matCell = makeMat('mat_solar_cell', 'primary_surface', {
    color: pal.cell,
    roughness: 0.16,
    metalness: 0.26,
    hdrMetalness: 0.48,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14
  });
  const matLed = makeMat('mat_solar_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSolarGridDecal = makeCanvasDecal('mat_solar_grid_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#10213D');
    grad.addColorStop(0.5, '#193561');
    grad.addColorStop(1, '#0F1E36');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    const cols = 4;
    const rows = 6;
    const pad = 10;
    const cellW = (w - pad * (cols + 1)) / cols;
    const cellH = (h - pad * (rows + 1)) / rows;
    const cham = 9;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = pad + c * (cellW + pad);
        const y = pad + r * (cellH + pad);
        ctx2d.fillStyle = (r + c) % 2 === 0 ? '#142B50' : '#18335E';
        ctx2d.beginPath();
        ctx2d.moveTo(x + cham, y);
        ctx2d.lineTo(x + cellW - cham, y);
        ctx2d.lineTo(x + cellW, y + cham);
        ctx2d.lineTo(x + cellW, y + cellH - cham);
        ctx2d.lineTo(x + cellW - cham, y + cellH);
        ctx2d.lineTo(x + cham, y + cellH);
        ctx2d.lineTo(x, y + cellH - cham);
        ctx2d.lineTo(x, y + cham);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.strokeStyle = 'rgba(180, 210, 240, 0.28)';
        ctx2d.lineWidth = 1.5;
        for (let f = 1; f < 5; f++) {
          const fy = y + (cellH * f) / 5;
          ctx2d.beginPath();
          ctx2d.moveTo(x + 3, fy);
          ctx2d.lineTo(x + cellW - 3, fy);
          ctx2d.stroke();
        }
        ctx2d.strokeStyle = 'rgba(220, 235, 250, 0.62)';
        ctx2d.lineWidth = 2.2;
        for (const bx of [x + cellW * 0.28, x + cellW * 0.72]) {
          ctx2d.beginPath();
          ctx2d.moveTo(bx, y + 2);
          ctx2d.lineTo(bx, y + cellH - 2);
          ctx2d.stroke();
        }
      }
    }
    ctx2d.strokeStyle = '#9FB2C8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 512, height: 512, roughness: 0.14, metalness: 0.28, transparent: false });

  const matLcdDecal = makeCanvasDecal('mat_solar_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B5B78';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#38E8A0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('84W PD', 18, 48, w - 36);

    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('SOLAR IN  92%', 18, 82, w - 36);

    for (let i = 0; i < 5; i++) {
      ctx2d.fillStyle = i < 4 ? '#38E8A0' : '#244052';
      ctx2d.fillRect(18 + i * 42, 96, 34, 16);
    }
  }, {
    width: 256,
    height: 128,
    roughness: 0.18,
    metalness: 0.08,
    transparent: false,
    emissive: '#22B88A',
    emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: '#22B88A',
    dayEmissiveIntensity: 0.18,
    nightEmissive: '#38E8A0',
    nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.expedition_orange;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_solar_fabric) matByName.mat_solar_fabric.color.set(p.fabric);
    if (matByName.mat_solar_bumper) matByName.mat_solar_bumper.color.set(p.bumper);
    if (matByName.mat_solar_accent) matByName.mat_solar_accent.color.set(p.accent);
    if (matByName.mat_solar_metal) matByName.mat_solar_metal.color.set(p.metal);
    if (matByName.mat_solar_cell) matByName.mat_solar_cell.color.set(p.cell);
    if (matByName.mat_solar_led) {
      matByName.mat_solar_led.color.set(lHex);
      setDayEmissive(matByName.mat_solar_led, lHex, 0.24);
      setNightEmissive(matByName.mat_solar_led, lHex, 1.45);
    }
    if (matByName.mat_solar_lcd_decal) {
      setDayEmissive(matByName.mat_solar_lcd_decal, '#22B88A', 0.18);
      setNightEmissive(matByName.mat_solar_lcd_decal, '#38E8A0', 0.95);
    }
  });

  // Ground-resting rubber foot rail under the center panel
  const bottomRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerW * 0.94, L.rBumper * 1.45, L.panelD * 1.35, 0.008 * S, 2, L.smoothness));
  const bottomRail = markNamedPart(makeMesh('solar_bottom_rail', bottomRailGeo, matBumper));
  bottomRail.position.set(0, L.rBumper * 0.725, 0);
  animGroup.add(bottomRail);
  bottomRailGeo.dispose();

  // Tilted center panel host
  const panelTiltOffset = makeOffsetGroup(animGroup, 'center_panel_tilt_offset', {
    rot: [-L.tiltRad, 0, 0],
    pos: [0, L.rBumper, 0]
  });

  const centerColliderHost = makeGroup('center_collider_host');
  panelTiltOffset.add(centerColliderHost);

  const centerFrameGeo = makeRecessedPanel(L.centerW, L.panelH, L.panelD, L.borderW, L.recessD, 0.008 * S, { upAxis: '+z' });
  const centerFrame = markNamedPart(makeMesh('center_panel_chassis', centerFrameGeo, matFabric));
  centerFrame.position.set(0, L.panelH * 0.5, 0);
  centerColliderHost.add(centerFrame);
  centerFrameGeo.dispose();

  const centerWaferW = L.centerW - L.borderW * 2.08;
  const centerWaferH = L.panelH - L.borderW * 2.08;
  const centerWaferGeo = makeRoundedBox(centerWaferW, centerWaferH, 0.010 * S, 0.004 * S, 1, 2.6);
  const centerWafer = markNamedPart(makeMesh('center_solar_wafer', centerWaferGeo, matCell));
  centerWafer.position.set(0, L.panelH * 0.5, L.panelD * 0.5 - L.recessD + 0.005 * S);
  centerColliderHost.add(centerWafer);
  centerWaferGeo.dispose();

  mountSurfaceDecal('center_solar_grid', centerWafer, matSolarGridDecal, [centerWaferW * 0.96, centerWaferH * 0.96], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: centerColliderHost
  });

  // Chunky corner TPU shock bumpers on center panel
  const cornerBumpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, L.panelD + 0.014 * S, 0.010 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    for (const sy of [0, 1]) {
      const bMesh = makeMesh(`center_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerBumpGeo, matBumper);
      bMesh.position.set(
        sx * (L.centerW * 0.5 - 0.018 * S),
        sy === 1 ? L.panelH - 0.018 * S : 0.018 * S,
        0
      );
      centerColliderHost.add(bMesh);
    }
  }
  cornerBumpGeo.dispose();

  // Front-top status LED strip housing & 4 charge pips
  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const ledHousing = markNamedPart(makeMesh('status_led_housing', ledHousingGeo, matBumper));
  ledHousing.position.set(0, L.panelH - L.borderW * 0.52, L.panelD * 0.5 + 0.004 * S);
  centerColliderHost.add(ledHousing);
  ledHousingGeo.dispose();

  const ledPipGeo = makeRoundedBox(0.015 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const pip = makeMesh(`charge_led_${i + 1}`, ledPipGeo, matLed, false);
    pip.position.set((-0.033 + i * 0.022) * S, L.panelH - L.borderW * 0.52, L.panelD * 0.5 + 0.010 * S);
    centerColliderHost.add(pip);
  }
  ledPipGeo.dispose();

  // Top padded ergonomic carry handle + twin brackets
  const handlePts = [
    [-0.088 * S, L.panelH - 0.006 * S, 0],
    [-0.072 * S, L.panelH + 0.048 * S, 0],
    [0, L.panelH + 0.056 * S, 0],
    [0.072 * S, L.panelH + 0.048 * S, 0],
    [0.088 * S, L.panelH - 0.006 * S, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 16, 8, { profile: 'strap', aspect: 0.72 });
  const handleMesh = markNamedPart(makeMesh('carry_handle_strap', handleGeo, matAccent));
  centerColliderHost.add(handleMesh);
  handleGeo.dispose();

  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hm = makeMesh(`carry_handle_mount_${sx > 0 ? 'l' : 'r'}`, handleMountGeo, matMetal);
    hm.position.set(sx * 0.088 * S, L.panelH + 0.004 * S, 0);
    centerColliderHost.add(hm);
  }
  handleMountGeo.dispose();

  // Rear structural spine rib (ensures clean back_34 silhouette even without power bank)
  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerW * 0.78, 0.036 * S, 0.016 * S, 0.006 * S, 1, 2.6));
  for (const [idx, ry] of [L.panelH * 0.24, L.panelH * 0.76].entries()) {
    const spine = makeMesh(`center_rear_rib_${idx + 1}`, rearSpineGeo, matBumper);
    spine.position.set(0, ry, -L.panelD * 0.5 - 0.006 * S);
    centerColliderHost.add(spine);
  }
  rearSpineGeo.dispose();

  // Optional rear Smart USB-C / DC Power Controller & Battery Pack (structure knob)
  if (hasPowerBank) {
    const boxW = Math.min(0.20 * S, L.centerW * 0.48);
    const boxH = 0.135 * S;
    const boxD = 0.042 * S;
    const boxY = L.panelH * 0.46;
    const boxZ = -L.panelD * 0.5 - boxD * 0.5 + 0.006 * S;

    const ctrlGeo = makeRecessedPanel(boxW, boxH, boxD, 0.016 * S, 0.008 * S, 0.007 * S, { upAxis: '-z' });
    const ctrlMesh = markNamedPart(makeMesh('power_controller_box', ctrlGeo, matBumper));
    ctrlMesh.position.set(0, boxY, boxZ);
    centerColliderHost.add(ctrlMesh);
    ctrlGeo.dispose();

    const lcdW = boxW * 0.68;
    const lcdH = boxH * 0.52;
    const lcdPlateGeo = makeRoundedBox(lcdW, lcdH, 0.008 * S, 0.003 * S, 1, 2.5);
    const lcdPlate = makeMesh('controller_lcd_plate', lcdPlateGeo, matCell);
    lcdPlate.position.set(0, boxY + 0.010 * S, boxZ - boxD * 0.5 + 0.006 * S);
    centerColliderHost.add(lcdPlate);
    lcdPlateGeo.dispose();

    mountSurfaceDecal('controller_lcd_screen', lcdPlate, matLcdDecal, [lcdW * 0.94, lcdH * 0.92], {
      face: '-z',
      surfaceOffset: 0.003 * S,
      parent: centerColliderHost
    });

    const accentBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW + 0.010 * S, 0.018 * S, boxD * 0.72, 0.005 * S, 1, 2.6));
    const accentBezel = makeMesh('controller_accent_band', accentBezelGeo, matAccent);
    accentBezel.position.set(0, boxY - boxH * 0.38, boxZ + 0.003 * S);
    centerColliderHost.add(accentBezel);
    accentBezelGeo.dispose();

    const portGeo = makeRoundedBox(0.018 * S, 0.010 * S, 0.012 * S, 0.002 * S, 1, 2.2);
    for (let p = 0; p < 3; p++) {
      const port = makeMesh(`usb_port_${p + 1}`, portGeo, matMetal);
      port.position.set((-0.032 + p * 0.032) * S, boxY - boxH * 0.38, boxZ - boxD * 0.5 + 0.002 * S);
      centerColliderHost.add(port);
    }
    portGeo.dispose();

    const tetherPts = [
      [boxW * 0.42, boxY + 0.012 * S, boxZ + 0.004 * S],
      [boxW * 0.56, boxY + 0.035 * S, -L.panelD * 0.5 - 0.018 * S],
      [boxW * 0.52, boxY + 0.078 * S, -L.panelD * 0.5 + 0.006 * S]
    ];
    const tetherGeo = makeTaperedTube(tetherPts, 0.007 * S, 12, 8);
    const tether = makeMesh('power_tether_cable', tetherGeo, matBumper);
    centerColliderHost.add(tether);
    tetherGeo.dispose();
  }

  // Barrel hinge knuckles (lathe closed solid) + folding side wings (door_l_pivot / door_r_pivot)
  const knuckleH = 0.068 * S;
  const knuckleGeo = makeLatheProfile([
    [0, -knuckleH * 0.5],
    [L.rHinge * 0.85, -knuckleH * 0.5],
    [L.rHinge, -knuckleH * 0.38],
    [L.rHinge, knuckleH * 0.38],
    [L.rHinge * 0.85, knuckleH * 0.5],
    [0, knuckleH * 0.5]
  ], 12);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hingeGap * 2.8, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const wingFrameGeo = makeRecessedPanel(L.wingW, L.panelH * 0.96, L.panelD * 0.92, L.borderW * 0.92, L.recessD * 0.90, 0.007 * S, { upAxis: '+z' });
  const wingWaferW = L.wingW - L.borderW * 1.92;
  const wingWaferH = L.panelH * 0.96 - L.borderW * 1.92;
  const wingWaferGeo = makeRoundedBox(wingWaferW, wingWaferH, 0.010 * S, 0.004 * S, 1, 2.6);
  const wingBumpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.050 * S, L.panelD * 0.92 + 0.012 * S, 0.009 * S, 2, L.smoothness));
  const wingRearTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW * 0.72, L.panelH * 0.42, 0.010 * S, 0.004 * S, 1, 2.6));
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.064 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const grommetGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 14);

  const wingOffsets = {};
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const hingeX = sgn * (L.centerW * 0.5 + L.hingeGap * 0.5);
    for (const [kIdx, ky] of [L.panelH * 0.24, L.panelH * 0.76].entries()) {
      const knuckle = makeMesh(`hinge_knuckle_${side}_${kIdx + 1}`, knuckleGeo, matMetal);
      knuckle.position.set(hingeX, ky, 0);
      centerColliderHost.add(knuckle);

      const strap = makeMesh(`hinge_strap_${side}_${kIdx + 1}`, hingeStrapGeo, matAccent);
      strap.position.set(hingeX, ky, -L.panelD * 0.46);
      centerColliderHost.add(strap);
    }

    const wingPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, panelTiltOffset, [hingeX, L.panelH * 0.5, 0], {
      role: 'wing_fold_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [-85, 10] } : { y: [-10, 85] },
      defaultOpenRatio: openAmount
    }));

    const wingOffset = makeOffsetGroup(wingPivot, `door_${side}_offset`, {
      rot: [0, -sgn * L.foldAngleRad, 0]
    });
    wingOffsets[side] = wingOffset;

    const wingCenterX = sgn * (L.wingW * 0.5 + L.hingeGap * 0.5);
    const wingFrame = markNamedPart(makeMesh(`wing_${side}_chassis`, wingFrameGeo, matFabric));
    wingFrame.position.set(wingCenterX, 0, 0);
    wingOffset.add(wingFrame);

    const wingWafer = makeMesh(`wing_${side}_solar_wafer`, wingWaferGeo, matCell);
    wingWafer.position.set(wingCenterX, 0, (L.panelD * 0.92) * 0.5 - L.recessD * 0.90 + 0.005 * S);
    wingOffset.add(wingWafer);

    mountSurfaceDecal(`wing_${side}_solar_grid`, wingWafer, matSolarGridDecal, [wingWaferW * 0.96, wingWaferH * 0.96], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: wingOffset
    });

    const outerEdgeX = sgn * (L.wingW + L.hingeGap * 0.5 - 0.016 * S);
    for (const sy of [-1, 1]) {
      const wb = makeMesh(`wing_${side}_bumper_${sy > 0 ? 't' : 'b'}`, wingBumpGeo, matBumper);
      wb.position.set(outerEdgeX, sy * (L.panelH * 0.48 - 0.016 * S), 0);
      wingOffset.add(wb);
    }

    const rearTrim = makeMesh(`wing_${side}_rear_trim`, wingRearTrimGeo, matAccent);
    rearTrim.position.set(wingCenterX, 0, -(L.panelD * 0.92) * 0.5 - 0.003 * S);
    wingOffset.add(rearTrim);

    const latch = makeMesh(`wing_${side}_latch`, latchGeo, matMetal);
    latch.position.set(sgn * (L.wingW + L.hingeGap * 0.5 + 0.004 * S), 0, 0);
    wingOffset.add(latch);

    const grommet = makeMesh(`wing_${side}_grommet`, grommetGeo, matMetal);
    grommet.position.set(sgn * (L.wingW + L.hingeGap * 0.5 - 0.012 * S), L.panelH * 0.48 + 0.006 * S, 0);
    wingOffset.add(grommet);
  }
  knuckleGeo.dispose();
  hingeStrapGeo.dispose();
  wingFrameGeo.dispose();
  wingWaferGeo.dispose();
  wingBumpGeo.dispose();
  wingRearTrimGeo.dispose();
  latchGeo.dispose();
  grommetGeo.dispose();

  // Rear hinged kickstand assembly (mounted at exact world hinge, grounded flat on y = 0)
  const kickBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.032 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const kb = makeMesh(`kickstand_bracket_${sx > 0 ? 'l' : 'r'}`, kickBracketGeo, matMetal);
    kb.position.set(sx * L.kickHalfW, L.kickHingeLocalY, -L.panelD * 0.5 - 0.008 * S);
    centerColliderHost.add(kb);
  }
  kickBracketGeo.dispose();

  const kickPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', animGroup, [0, L.kickHingeWorldY, L.kickHingeWorldZ], {
    role: 'kickstand_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 25] },
    defaultOpenRatio: 1.0
  }));
  const kickOffset = makeOffsetGroup(kickPivot, 'kickstand_offset', {
    rot: [L.kickAngleRad, 0, 0]
  });

  const kickAxleLen = L.kickHalfW * 2.15;
  const kickAxleGeo = makeLatheProfile([
    [0, -kickAxleLen * 0.5],
    [0.010 * S, -kickAxleLen * 0.5],
    [0.010 * S, kickAxleLen * 0.5],
    [0, kickAxleLen * 0.5]
  ], 10);
  const kickAxle = makeMesh('kickstand_axle_bar', kickAxleGeo, matMetal);
  kickAxle.rotation.z = Math.PI * 0.5;
  kickOffset.add(kickAxle);
  kickAxleGeo.dispose();

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `kickstand_leg_${side}`,
      [sx * L.kickHalfW, 0, 0],
      [sx * L.kickHalfW, -L.kickLen, 0],
      0.010 * S,
      matMetal,
      { embed: 0.008 * S, radialSeg: 10, parent: kickOffset }
    );
  }

  const kickCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kickHalfW * 2.02, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const kickCross = makeMesh('kickstand_crossbar', kickCrossGeo, matAccent);
  kickCross.position.set(0, -L.kickLen * 0.52, 0);
  kickOffset.add(kickCross);
  kickCrossGeo.dispose();

  const kickFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kickHalfW * 2.24, L.rKickFoot * 1.9, 0.032 * S, 0.007 * S, 2, L.smoothness));
  const kickFoot = markNamedPart(makeMesh('kickstand_foot_bar', kickFootGeo, matBumper));
  kickFoot.position.set(0, -L.kickLen, 0);
  kickOffset.add(kickFoot);
  kickFootGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('slot_1', panelTiltOffset, [0, L.panelH * 0.42, -L.panelD * 0.5 - (hasPowerBank ? 0.048 * S : 0.016 * S)], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', panelTiltOffset, [0, L.panelH + 0.056 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(centerColliderHost, {
    name: 'col_solar_center',
    type: 'box',
    parentNode: panelTiltOffset,
    layer: 'prop'
  });
  addAutoCollider(wingOffsets.l, {
    name: 'col_solar_wing_l',
    type: 'box',
    parentNode: wingOffsets.l,
    layer: 'prop'
  });
  addAutoCollider(wingOffsets.r, {
    name: 'col_solar_wing_r',
    type: 'box',
    parentNode: wingOffsets.r,
    layer: 'prop'
  });
  addAutoCollider(kickOffset, {
    name: 'col_solar_kickstand',
    type: 'box',
    parentNode: kickOffset,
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