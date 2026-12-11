// Asset: solar_charger_panel | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Rugged folding solar charger station with hinged monocrystalline array, recessed power deck, and optional detachable battery pack.
// Rig: hinge_mechanism (lid_pivot, zeroed rest pose) | Align: bottom-only | PBR: vinyl_chibi 5-tier roughness ladder.

export const meta = {
  id: 'solar_charger_panel',
  name: 'Solar Charger Panel',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'adjustable_tilt', 'power_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'solar', 'charger', 'panel', 'energy', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed power controller dock inside the base for small rechargeable devices',
    top_stack: 'Outer top surface of the hinged solar lid for mounting a beacon or weather sensor',
    slot_1: 'Side power utility slot for attaching a portable cell or camp accessory'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'expedition_olive',
      options: ['expedition_olive', 'alpine_orange', 'stealth_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    hasBatteryPack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.88,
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
      label: 'Expedition Solar Station',
      values: { colorway: 'expedition_olive', accentColor: '', panelWidth: 0.96, hasBatteryPack: true, tiltAmount: 0.88, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Panel',
      values: { colorway: 'stealth_slate', accentColor: '', panelWidth: 0.72, hasBatteryPack: false, tiltAmount: 0.25, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Basecamp Max Array',
      values: { colorway: 'alpine_orange', accentColor: '', panelWidth: 1.24, hasBatteryPack: true, tiltAmount: 0.95, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Telemetry Active',
      values: { colorway: 'stealth_slate', accentColor: '#00E5FF', panelWidth: 1.00, hasBatteryPack: true, tiltAmount: 0.80, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Folded Alpine Briefcase',
      values: { colorway: 'alpine_orange', accentColor: '#FF9E2C', panelWidth: 1.12, hasBatteryPack: false, tiltAmount: 0.0, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'camping_power_station',
    'led_camp_lantern',
    'rugged_storage_case',
    'collapsible_camp_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['expedition_olive', 'alpine_orange', 'stealth_slate'], 'expedition_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 0.72, 1.24, 0.96);
  const hasBatteryPack = options.hasBatteryPack !== undefined ? Boolean(options.hasBatteryPack) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.88);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, hasBatteryPack, tiltAmount, nightMode, scale: scaleVal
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
    expedition_olive: { body: '#4A6B4E', trim: '#323942', rubber: '#262B33', metal: '#B8C4D0', solar: '#1B3B6F', led: '#3FB950', lcd: '#26E0B8' },
    alpine_orange:    { body: '#D96B27', trim: '#2E333B', rubber: '#22262D', metal: '#C5CFD9', solar: '#183463', led: '#FF9E2C', lcd: '#FFB84D' },
    stealth_slate:    { body: '#48525E', trim: '#252B34', rubber: '#1D2229', metal: '#9AA7B5', solar: '#152B52', led: '#00E5FF', lcd: '#38E8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.expedition_olive;
  const ledHex = resolveHex(accentColor, pal.led);
  const lcdHex = resolveHex(accentColor, pal.lcd);

  const S = scaleVal;
  const baseW = panelWidth * S;
  const baseD = 0.56 * S;
  const footH = 0.040 * S;
  const chassisH = 0.145 * S;
  const chassisY = footH + chassisH * 0.5;
  const deckY = footH + chassisH;
  const cavityDepth = chassisH * 0.56;
  const cavityFloorY = deckY - cavityDepth;
  const panelW = baseW * 0.96;
  const panelD = baseD * 0.96;
  const panelThick = 0.044 * S;
  const lidHingeY = deckY + 0.008 * S;
  const lidHingeZ = -baseD * 0.48;
  const openAng = tiltAmount * (120 * Math.PI / 180);
  const battW = 0.22 * S;
  const battH = 0.24 * S;
  const battD = 0.34 * S;
  const battGap = 0.028 * S;
  const battX = baseW * 0.5 + battW * 0.5 + battGap;
  const rHinge = 0.022 * S;
  const rCable = 0.013 * S;
  const rPort = 0.016 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, chassisH, chassisY, deckY, cavityDepth, cavityFloorY,
    panelW, panelD, panelThick, lidHingeY, lidHingeZ, openAng,
    battW, battH, battD, battGap, battX, rHinge, rCable, rPort,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBody = makeMat('mat_solar_body', 'primary_surface', {
    color: pal.body, roughness: 0.76, metalness: 0.04, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_solar_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.16, microTexture: true, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_solar_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_solar_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matSolar = makeMat('mat_solar_glass', 'glass_clear', {
    color: pal.solar, roughness: 0.13, metalness: 0.36, hdrMetalness: 0.62, clearcoat: 0.85, clearcoatRoughness: 0.12
  });
  const matLed = makeMat('mat_solar_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const drawSolarGrid = (ctx2d, w, h, cols, rows) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#10254A');
    grad.addColorStop(0.5, '#1B3E78');
    grad.addColorStop(1, '#122952');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    const pad = 16;
    const gap = 7;
    const cellW = (w - pad * 2 - gap * (cols - 1)) / cols;
    const cellH = (h - pad * 2 - gap * (rows - 1)) / rows;
    const cham = Math.min(cellW, cellH) * 0.14;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = pad + c * (cellW + gap);
        const y = pad + r * (cellH + gap);
        ctx2d.fillStyle = (r + c) % 2 === 0 ? '#183A72' : '#1E4484';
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

        ctx2d.strokeStyle = 'rgba(184, 212, 240, 0.35)';
        ctx2d.lineWidth = 1.5;
        ctx2d.stroke();

        ctx2d.strokeStyle = 'rgba(216, 232, 248, 0.55)';
        ctx2d.lineWidth = 2;
        for (const frac of [0.33, 0.67]) {
          ctx2d.beginPath();
          ctx2d.moveTo(x + cellW * frac, y + 2);
          ctx2d.lineTo(x + cellW * frac, y + cellH - 2);
          ctx2d.stroke();
        }
        ctx2d.strokeStyle = 'rgba(175, 205, 235, 0.22)';
        ctx2d.lineWidth = 1;
        for (let k = 1; k <= 5; k++) {
          const ly = y + (cellH * k) / 6;
          ctx2d.beginPath();
          ctx2d.moveTo(x + 2, ly);
          ctx2d.lineTo(x + cellW - 2, ly);
          ctx2d.stroke();
        }
      }
    }

    ctx2d.strokeStyle = '#C9D6E2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
  };

  const matInnerSolarDecal = makeCanvasDecal('mat_inner_solar_decal', (ctx2d, w, h) => {
    drawSolarGrid(ctx2d, w, h, 6, 4);
  }, { width: 512, height: 320, roughness: 0.14, metalness: 0.34, transparent: false });

  const matOuterSolarDecal = makeCanvasDecal('mat_outer_solar_decal', (ctx2d, w, h) => {
    drawSolarGrid(ctx2d, w, h, 4, 2);
  }, { width: 384, height: 224, roughness: 0.18, metalness: 0.30, transparent: false });

  const matTelemetryLcd = makeCanvasDecal('mat_telemetry_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B5B78';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#38E8FF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillText('120W MPPT', 26, 72, w - 52);

    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('94% CHARGED', 26, 126, w - 52);

    for (let i = 0; i < 8; i++) {
      ctx2d.fillStyle = i < 7 ? '#3FB950' : '#1E3440';
      ctx2d.fillRect(26 + i * 44, 152, 34, 34);
    }
    ctx2d.fillStyle = '#9FC5D8';
    ctx2d.font = '24px monospace';
    ctx2d.fillText('18.6V · 6.4A · USB-PD', 26, 224, w - 52);
  }, {
    width: 448, height: 256, roughness: 0.16, metalness: 0.12, transparent: false,
    emissive: lcdHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: lcdHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lcdHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matSpecPlateDecal = makeCanvasDecal('mat_spec_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('SOLAR-X120', 22, 46, w - 44);
    ctx2d.fillStyle = '#C5CFD9';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('IP67 · 120W · 24V DC', 22, 84, w - 44);
  }, { width: 288, height: 112, roughness: 0.36, metalness: 0.32, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.expedition_olive;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.lcd);
    if (matByName.mat_solar_body) matByName.mat_solar_body.color.set(p.body);
    if (matByName.mat_solar_trim) matByName.mat_solar_trim.color.set(p.trim);
    if (matByName.mat_solar_rubber) matByName.mat_solar_rubber.color.set(p.rubber);
    if (matByName.mat_solar_metal) matByName.mat_solar_metal.color.set(p.metal);
    if (matByName.mat_solar_glass) matByName.mat_solar_glass.color.set(p.solar);
    if (matByName.mat_solar_led) {
      matByName.mat_solar_led.color.set(lHex);
      setDayEmissive(matByName.mat_solar_led, lHex, 0.24);
      setNightEmissive(matByName.mat_solar_led, lHex, 1.45);
    }
    if (matByName.mat_telemetry_lcd) {
      setDayEmissive(matByName.mat_telemetry_lcd, sHex, 0.22);
      setNightEmissive(matByName.mat_telemetry_lcd, sHex, 1.15);
    }
  });

  // 1. Base Chassis & Recessed Charge-Controller Deck
  const baseGeo = makeRecessedPanel(L.baseW, L.chassisH, L.baseD, 0.052 * S, L.cavityDepth, 0.015 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('charger_base', baseGeo, matBody));
  baseMesh.position.set(0, L.chassisY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.012 * S, 0.115 * S, 0.014 * S, 2, L.smoothness));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.chassisH + 0.016 * S, 0.088 * S, 0.016 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`base_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.075 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.baseD * 0.5 - 0.075 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`base_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.032 * S), L.chassisY, sz * (L.baseD * 0.5 - 0.032 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  const handlePts = [
    [-0.14 * S, L.chassisY, L.baseD * 0.5 - 0.014 * S],
    [-0.14 * S, L.chassisY, L.baseD * 0.5 + 0.064 * S],
    [0, L.chassisY, L.baseD * 0.5 + 0.072 * S],
    [0.14 * S, L.chassisY, L.baseD * 0.5 + 0.064 * S],
    [0.14 * S, L.chassisY, L.baseD * 0.5 - 0.014 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.016 * S, 18, 8, { profile: 'strap', aspect: 1.35, normalHint: [0, 1, 0] });
  const handleMesh = markNamedPart(makeMesh('front_carry_handle', handleGeo, matTrim));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.062 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`front_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matMetal);
    latch.position.set(sx * (L.baseW * 0.30), L.deckY - 0.028 * S, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  // Recessed interior controller floor plate, LCD telemetry console, port manifold, and LED charge bar
  const deckPlateGeo = makeRoundedBox(L.baseW - 0.14 * S, 0.018 * S, L.baseD - 0.14 * S, 0.006 * S, 1, 2.4);
  const deckPlate = markNamedPart(makeMesh('controller_deck_plate', deckPlateGeo, matTrim));
  deckPlate.position.set(0, L.cavityFloorY + 0.009 * S, 0);
  animGroup.add(deckPlate);
  deckPlateGeo.dispose();

  const lcdW = Math.min(0.32 * S, L.baseW * 0.38);
  const lcdD = 0.19 * S;
  const lcdBezelGeo = makeRoundedBox(lcdW + 0.028 * S, 0.026 * S, lcdD + 0.028 * S, 0.008 * S, 1, 2.6);
  const lcdBezel = markNamedPart(makeMesh('telemetry_lcd_bezel', lcdBezelGeo, matRubber));
  lcdBezel.position.set(-L.baseW * 0.16, L.cavityFloorY + 0.022 * S, -0.01 * S);
  animGroup.add(lcdBezel);
  lcdBezelGeo.dispose();

  mountSurfaceDecal('telemetry_lcd_screen', lcdBezel, matTelemetryLcd, [lcdW, lcdD], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const portHubW = Math.min(0.24 * S, L.baseW * 0.28);
  const portHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(portHubW, 0.032 * S, 0.21 * S, 0.009 * S, 1, 2.6));
  const portHub = markNamedPart(makeMesh('power_port_hub', portHubGeo, matMetal));
  portHub.position.set(L.baseW * 0.20, L.cavityFloorY + 0.025 * S, -0.01 * S);
  animGroup.add(portHub);
  portHubGeo.dispose();

  const usbGeo = makeRoundedBox(0.044 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.4);
  for (const [idx, uz] of [[-0.06 * S], [0], [0.06 * S]].map((v, i) => [i + 1, v[0]])) {
    const usb = makeMesh(`usb_port_${idx}`, usbGeo, matRubber);
    usb.position.set(L.baseW * 0.20 - portHubW * 0.22, L.cavityFloorY + 0.043 * S, -0.01 * S + uz);
    animGroup.add(usb);
  }
  usbGeo.dispose();

  const dcRingGeo = new THREE.CylinderGeometry(L.rPort, L.rPort, 0.014 * S, 10);
  const dcRing = makeMesh('dc_outlet_collar', dcRingGeo, matLed, false);
  dcRing.position.set(L.baseW * 0.20 + portHubW * 0.22, L.cavityFloorY + 0.042 * S, -0.01 * S);
  animGroup.add(dcRing);
  dcRingGeo.dispose();

  const ledPillGeo = makeRoundedBox(0.038 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const pill = makeMesh(`charge_led_${i + 1}`, ledPillGeo, matLed, false);
    pill.position.set((-0.09 + i * 0.06) * S, L.cavityFloorY + 0.024 * S, L.baseD * 0.24);
    animGroup.add(pill);
  }
  ledPillGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', baseMesh, matSpecPlateDecal, [0.24 * S, 0.09 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Heavy-duty dual-barrel rear hinge knuckles (watertight lathe)
  const hingeGeo = makeLatheProfile([
    [0, -0.068 * S],
    [L.rHinge * 0.92, -0.068 * S],
    [L.rHinge, -0.056 * S],
    [L.rHinge, 0.056 * S],
    [L.rHinge * 0.92, 0.068 * S],
    [0, 0.068 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`rear_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.baseW * 0.30), L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // 2. Articulated Solar Panel Lid (Zeroed Rest Pose lid_pivot + makeOffsetGroup preview tilt)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-125, 0] },
    defaultOpenRatio: tiltAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAng, 0, 0] });

  const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW, L.panelThick, L.panelD, 0.014 * S, 2, L.smoothness));
  const panelFrame = markNamedPart(makeMesh('solar_panel_frame', frameGeo, matMetal));
  panelFrame.position.set(0, L.panelThick * 0.5, L.panelD * 0.5);
  lidOffset.add(panelFrame);
  frameGeo.dispose();

  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.panelThick + 0.012 * S, 0.072 * S, 0.014 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const cap = makeMesh(`lid_corner_${sx > 0 ? 'l' : 'r'}_${sz === 1 ? 'f' : 'b'}`, lidCornerGeo, matRubber);
      cap.position.set(
        sx * (L.panelW * 0.5 - 0.024 * S),
        L.panelThick * 0.5,
        sz === 1 ? L.panelD - 0.024 * S : 0.024 * S
      );
      lidOffset.add(cap);
    }
  }
  lidCornerGeo.dispose();

  // Primary monocrystalline solar array on inner face (-Y, faces +Z and +Y when open)
  const innerPlateW = L.panelW - 0.09 * S;
  const innerPlateD = L.panelD - 0.09 * S;
  const innerPlateGeo = makeRoundedBox(innerPlateW, 0.014 * S, innerPlateD, 0.005 * S, 1, 2.4);
  const innerSolarPlate = markNamedPart(makeMesh('inner_solar_array', innerPlateGeo, matSolar));
  innerSolarPlate.position.set(0, -0.004 * S, L.panelD * 0.5);
  lidOffset.add(innerSolarPlate);
  innerPlateGeo.dispose();

  mountSurfaceDecal('inner_solar_cells', innerSolarPlate, matInnerSolarDecal, [innerPlateW - 0.014 * S, innerPlateD - 0.014 * S], {
    face: '-y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Secondary armored solar array + structural ribs + junction box on outer face (+Y, visible closed & back_34)
  const outerPlateW = L.panelW - 0.14 * S;
  const outerPlateD = L.panelD - 0.15 * S;
  const outerPlateGeo = makeRoundedBox(outerPlateW, 0.014 * S, outerPlateD, 0.005 * S, 1, 2.4);
  const outerSolarPlate = markNamedPart(makeMesh('outer_solar_array', outerPlateGeo, matSolar));
  outerSolarPlate.position.set(0, L.panelThick + 0.004 * S, L.panelD * 0.52);
  lidOffset.add(outerSolarPlate);
  outerPlateGeo.dispose();

  mountSurfaceDecal('outer_solar_cells', outerSolarPlate, matOuterSolarDecal, [outerPlateW - 0.014 * S, outerPlateD - 0.014 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, L.panelD - 0.08 * S, 0.006 * S, 1, 2.6));
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.095 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`lid_back_rib_${sx > 0 ? 'l' : 'r'}`, backRibGeo, matTrim);
    rib.position.set(sx * (L.panelW * 0.42), L.panelThick + 0.008 * S, L.panelD * 0.5);
    lidOffset.add(rib);

    const strap = makeMesh(`lid_hinge_strap_${sx > 0 ? 'l' : 'r'}`, hingeStrapGeo, matMetal);
    strap.position.set(sx * (L.baseW * 0.30), L.panelThick * 0.5, 0.036 * S);
    lidOffset.add(strap);
  }
  backRibGeo.dispose();
  hingeStrapGeo.dispose();

  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.028 * S, 0.085 * S, 0.008 * S, 1, 2.5));
  const jbox = markNamedPart(makeMesh('lid_junction_box', jboxGeo, matBody));
  jbox.position.set(0, L.panelThick + 0.012 * S, 0.078 * S);
  lidOffset.add(jbox);
  jboxGeo.dispose();

  const lidLedGeo = makeRoundedBox(0.068 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const lidLed = makeMesh('lid_status_led', lidLedGeo, matLed, false);
  lidLed.position.set(0, L.panelThick * 0.5, L.panelD + 0.005 * S);
  lidOffset.add(lidLed);
  lidLedGeo.dispose();

  // 3. Optional Detachable Rugged Battery Pack (Structure Toggle)
  let battBody = null;
  if (hasBatteryPack) {
    const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.battW, L.battH, L.battD, 0.022 * S, 2, L.smoothness, 0.96));
    battBody = markNamedPart(makeMesh('aux_battery_pack', battGeo, matBody));
    battBody.position.set(L.battX, L.battH * 0.5, 0.02 * S);
    animGroup.add(battBody);
    battGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.battW + 0.016 * S, L.battH + 0.012 * S, 0.044 * S, 0.010 * S, 1, 2.6));
    for (const [idx, bz] of [[1, -L.battD * 0.32], [2, L.battD * 0.32]]) {
      const band = makeMesh(`battery_shock_band_${idx}`, bandGeo, matRubber);
      band.position.set(L.battX, L.battH * 0.5, 0.02 * S + bz);
      animGroup.add(band);
    }
    bandGeo.dispose();

    const battHandlePts = [
      [L.battX, L.battH - 0.014 * S, -0.07 * S],
      [L.battX, L.battH + 0.048 * S, -0.06 * S],
      [L.battX, L.battH + 0.054 * S, 0.02 * S],
      [L.battX, L.battH + 0.048 * S, 0.10 * S],
      [L.battX, L.battH - 0.014 * S, 0.11 * S]
    ];
    const battHandleGeo = makeTaperedTube(battHandlePts, 0.015 * S, 16, 8, { profile: 'strap', aspect: 1.3, normalHint: [1, 0, 0] });
    const battHandle = markNamedPart(makeMesh('battery_top_handle', battHandleGeo, matTrim));
    animGroup.add(battHandle);
    battHandleGeo.dispose();

    const dockBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.battGap + 0.042 * S, 0.054 * S, 0.14 * S, 0.008 * S, 1, 2.6));
    const dockBracket = makeMesh('battery_dock_bracket', dockBracketGeo, matMetal);
    dockBracket.position.set(L.baseW * 0.5 + L.battGap * 0.5, L.chassisY, 0.02 * S);
    animGroup.add(dockBracket);
    dockBracketGeo.dispose();

    const cablePts = [
      [L.baseW * 0.5 - 0.016 * S, L.chassisY + 0.025 * S, -0.08 * S],
      [L.baseW * 0.5 + L.battGap * 0.45, L.battH * 0.88, -0.10 * S],
      [L.battX - L.battW * 0.35, L.battH + 0.022 * S, -0.09 * S],
      [L.battX - L.battW * 0.12, L.battH - 0.014 * S, -0.08 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, L.rCable, 16, 8, { profile: 'round' });
    const cableMesh = markNamedPart(makeMesh('battery_power_cable', cableGeo, matRubber));
    animGroup.add(cableMesh);
    cableGeo.dispose();

    const battLedGeo = makeRoundedBox(0.032 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
      const bLed = makeMesh(`battery_led_${i + 1}`, battLedGeo, matLed, false);
      bLed.position.set(L.battX + (-0.042 + i * 0.042) * S, L.battH * 0.76, 0.02 * S + L.battD * 0.5 + 0.004 * S);
      animGroup.add(bLed);
    }
    battLedGeo.dispose();
  }

  // 4. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.022 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.panelThick + 0.014 * S, L.panelD * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [
    hasBatteryPack ? L.battX : L.baseW * 0.5 - 0.08 * S,
    hasBatteryPack ? L.battH + 0.056 * S : L.deckY,
    0.02 * S
  ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseMesh, {
    name: 'col_charger_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(panelFrame, {
    name: 'col_solar_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });
  if (battBody) {
    addAutoCollider(battBody, {
      name: 'col_battery_pack',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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