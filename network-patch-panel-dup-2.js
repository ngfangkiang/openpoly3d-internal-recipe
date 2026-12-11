// Asset: network_patch_panel | Pack: office_tech | OpenPoly3D V1.0 Recipe
// 19-inch modular RJ45 network patch panel with hinged inspection lid, internal IDC 110 backplane,
// optional Cat6 patch cables, rear strain-relief bar, and day/night link activity LEDs.

export const meta = {
  id: 'network_patch_panel',
  name: 'Network Patch Panel',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rack_mountable', 'openable_cover', 'cable_management', 'customizable_colorway'],
  sceneTags: ['network', 'patch_panel', 'server', 'office_tech', 'rack', 'ethernet', 'datacenter'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top surface of closed service lid for stacking switches, routers, or meters',
    interior_socket: 'Internal PCB bay for diagnostic modules or status indicators',
    slot_1: 'Rear cable strain-relief entry for structured trunk cabling'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'datacenter_slate',
      options: ['datacenter_slate', 'enterprise_silver', 'telecom_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackUnits: {
      type: 'select',
      group: 'proportion',
      default: '2u',
      options: ['1u', '2u', '3u']
    },
    hasPatchCables: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '2U Datacenter Panel',
      values: { colorway: 'datacenter_slate', accentColor: '', rackUnits: '2u', hasPatchCables: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: '1U Compact Silver',
      values: { colorway: 'enterprise_silver', accentColor: '', rackUnits: '1u', hasPatchCables: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: '3U Populated Core',
      values: { colorway: 'datacenter_slate', accentColor: '', rackUnits: '3u', hasPatchCables: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Rack',
      values: { colorway: 'datacenter_slate', accentColor: '#00E5FF', rackUnits: '2u', hasPatchCables: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: '3U Open Telecom Bay',
      values: { colorway: 'telecom_ivory', accentColor: '#FF9E2C', rackUnits: '3u', hasPatchCables: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'server_rack_cabinet',
    'managed_network_switch',
    'fiber_optic_router',
    'ups_battery_backup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['datacenter_slate', 'enterprise_silver', 'telecom_ivory'], 'datacenter_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackUnits = pick(options.rackUnits, ['1u', '2u', '3u'], '2u');
  const hasPatchCables = options.hasPatchCables !== undefined ? Boolean(options.hasPatchCables) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({ colorway, accentColor, rackUnits, hasPatchCables, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    datacenter_slate: {
      chassis: '#353C47', bezel: '#232830', metal: '#B8C4D0', copper: '#D4A24C',
      pcb: '#265C4B', cableA: '#2F6FD6', cableB: '#E69F2C', cableC: '#3B8C5A',
      ledPrimary: '#00E5FF', ledOk: '#3FB950'
    },
    enterprise_silver: {
      chassis: '#A7B2BE', bezel: '#323842', metal: '#CFD9E3', copper: '#D4A24C',
      pcb: '#2A6352', cableA: '#2563EB', cableB: '#C93B4B', cableC: '#3B8C5A',
      ledPrimary: '#00E5FF', ledOk: '#3FB950'
    },
    telecom_ivory: {
      chassis: '#D8D2C5', bezel: '#454C56', metal: '#B8C4D0', copper: '#D9A74A',
      pcb: '#2D6A4F', cableA: '#D97706', cableB: '#2F6FD6', cableC: '#7C3AED',
      ledPrimary: '#FF9E2C', ledOk: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.datacenter_slate;
  const ledHex = resolveHex(accentColor, pal.ledPrimary);

  const rowCount = rackUnits === '1u' ? 1 : rackUnits === '3u' ? 3 : 2;
  const rowPitch = 0.068 * S;
  const chassisW = 0.56 * S;
  const chassisH = (0.044 + rowCount * 0.068) * S;
  const chassisD = 0.26 * S;
  const footH = 0.018 * S;
  const earW = 0.048 * S;
  const earThick = 0.014 * S;
  const lidThick = 0.022 * S;
  const lidHingeY = footH + chassisH;
  const lidHingeZ = -chassisD * 0.5 + 0.014 * S;
  const rearBarZ = -chassisD * 0.5 - 0.068 * S;
  const smooth = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, rowCount, rowPitch, chassisW, chassisH, chassisD,
    footH, earW, earThick, lidThick, lidHingeY, lidHingeZ, rearBarZ, smooth
  });

  const matChassis = makeMat('mat_panel_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.70,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBezel = makeMat('mat_panel_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_panel_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_panel_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPcb = makeMat('mat_panel_pcb', 'secondary_trim', {
    color: pal.pcb, roughness: 0.66, metalness: 0.08
  });
  const matCableA = makeMat('mat_cable_a', 'cloth_accent', {
    color: pal.cableA, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matCableB = makeMat('mat_cable_b', 'cloth_accent', {
    color: pal.cableB, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matCableC = makeMat('mat_cable_c', 'cloth_accent', {
    color: pal.cableC, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_lid_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_led_primary', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedOk = makeMat('mat_led_ok', 'emissive_core', {
    color: pal.ledOk, roughness: 0.14, metalness: 0.08,
    emissive: pal.ledOk, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: pal.ledOk, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.ledOk, nightEmissiveIntensity: 1.25
  });

  const totalPorts = L.rowCount * 12;
  const matOled = makeCanvasDecal('mat_oled_telemetry', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText(`${totalPorts}P CAT6A`, 18, 42, w - 36);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('10GbE LINK OK', 18, 76, w - 36);
    for (let i = 0; i < 8; i++) {
      ctx2d.fillStyle = i < 6 ? '#3FB950' : '#FF9E2C';
      ctx2d.fillRect(18 + i * 26, 92, 18, 20);
    }
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.datacenter_slate;
    const lHex = rHex(applied.accentColor, p.ledPrimary);
    if (matByName.mat_panel_chassis) matByName.mat_panel_chassis.color.set(p.chassis);
    if (matByName.mat_panel_bezel) matByName.mat_panel_bezel.color.set(p.bezel);
    if (matByName.mat_panel_metal) matByName.mat_panel_metal.color.set(p.metal);
    if (matByName.mat_panel_copper) matByName.mat_panel_copper.color.set(p.copper);
    if (matByName.mat_panel_pcb) matByName.mat_panel_pcb.color.set(p.pcb);
    if (matByName.mat_cable_a) matByName.mat_cable_a.color.set(p.cableA);
    if (matByName.mat_cable_b) matByName.mat_cable_b.color.set(p.cableB);
    if (matByName.mat_cable_c) matByName.mat_cable_c.color.set(p.cableC);
    if (matByName.mat_led_primary) {
      matByName.mat_led_primary.color.set(lHex);
      setDayEmissive(matByName.mat_led_primary, lHex, 0.28);
      setNightEmissive(matByName.mat_led_primary, lHex, 1.55);
    }
    if (matByName.mat_led_ok) {
      matByName.mat_led_ok.color.set(p.ledOk);
      setDayEmissive(matByName.mat_led_ok, p.ledOk, 0.22);
      setNightEmissive(matByName.mat_led_ok, p.ledOk, 1.25);
    }
    if (matByName.mat_oled_telemetry) {
      setDayEmissive(matByName.mat_oled_telemetry, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_oled_telemetry, '#FFFFFF', 0.95);
    }
  });

  // 1. Hollow Main Chassis & Anti-Vibration Rubber Feet
  const chassisGeo = makeRecessedPanel(L.chassisW, L.chassisH, L.chassisD, 0.020 * S, L.chassisH * 0.74, 0.008 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('panel_chassis_body', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.chassisH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.006 * S], [0.018 * S, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`panel_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBezel);
      foot.position.set(sx * (L.chassisW * 0.5 - 0.045 * S), 0, sz * (L.chassisD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. 19-Inch Rack-Mount Flanged Ears & Knurled Thumbscrews
  const earShape = [
    [-L.earW * 0.5, -L.chassisH * 0.48],
    [L.earW * 0.5, -L.chassisH * 0.48],
    [L.earW * 0.5, L.chassisH * 0.48],
    [-L.earW * 0.5, L.chassisH * 0.48]
  ];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earShape, L.earThick, 0.004 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const screwGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.011 * S, 0.008 * S], [0.009 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  const slotPadGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.006 * S, 0.003 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const earX = sx * (L.chassisW * 0.5 + L.earW * 0.5 - 0.006 * S);
    const earZ = L.chassisD * 0.5 - L.earThick * 0.5 - 0.004 * S;
    const ear = markNamedPart(makeMesh(`rack_ear_${sideTag}`, earGeo, matMetal));
    ear.position.set(earX, L.footH + L.chassisH * 0.5, earZ);
    animGroup.add(ear);

    const gusset = makeMesh(`rack_ear_gusset_${sideTag}`, makeRoundedBox(0.010 * S, L.chassisH * 0.86, 0.048 * S, 0.003 * S, 1, 2.4), matMetal);
    gusset.position.set(sx * (L.chassisW * 0.5 + 0.003 * S), L.footH + L.chassisH * 0.5, L.chassisD * 0.5 - 0.028 * S);
    animGroup.add(gusset);

    for (const [syIdx, sy] of [-0.30, 0.30].entries()) {
      const holeY = L.footH + L.chassisH * (0.5 + sy);
      const slotPad = makeMesh(`rack_slot_${sideTag}_${syIdx + 1}`, slotPadGeo, matBezel);
      slotPad.position.set(earX + sx * 0.004 * S, holeY, earZ + L.earThick * 0.5 + 0.002 * S);
      animGroup.add(slotPad);

      const screw = makeMesh(`rack_screw_${sideTag}_${syIdx + 1}`, screwGeo, matCopper);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(earX + sx * 0.004 * S, holeY, earZ + L.earThick * 0.5 + 0.001 * S);
      animGroup.add(screw);
    }
  }
  earGeo.dispose();
  screwGeo.dispose();
  slotPadGeo.dispose();

  // 3. Front Recessed Faceplate, Shielded RJ45 Port Banks, Number Strips & Telemetry OLED
  const faceW = L.chassisW - 0.028 * S;
  const faceH = L.chassisH - 0.020 * S;
  const faceD = 0.020 * S;
  const faceZ = L.chassisD * 0.5 + 0.004 * S;
  const faceplate = markNamedPart(makeMesh(
    'front_faceplate',
    makeRecessedPanel(faceW, faceH, faceD, 0.012 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }),
    matBezel
  ));
  faceplate.position.set(0, L.footH + L.chassisH * 0.5, faceZ);
  animGroup.add(faceplate);

  const portZoneLeftX = -faceW * 0.45;
  const bankW = 0.168 * S;
  const bankH = 0.036 * S;
  const bankGap = 0.016 * S;
  const bankCentersX = [portZoneLeftX + bankW * 0.5 + 0.006 * S, portZoneLeftX + bankW * 1.5 + bankGap + 0.006 * S];
  const portSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.021 * S, 0.021 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  const portCavityGeo = new THREE.BoxGeometry(0.014 * S, 0.013 * S, 0.006 * S);
  const pinBarGeo = new THREE.BoxGeometry(0.011 * S, 0.003 * S, 0.004 * S);
  const ledGeo = new THREE.BoxGeometry(0.006 * S, 0.004 * S, 0.005 * S);
  const bankFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(bankW, bankH, 0.012 * S, 0.004 * S, 1, 2.5));

  const activePortAnchors = [];

  for (let r = 0; r < L.rowCount; r++) {
    const rowY = L.footH + 0.052 * S + r * L.rowPitch;
    const labelStart = r * 12 + 1;
    const matRowLabel = makeCanvasDecal(`mat_row_label_${r + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(2, 2, w - 4, h - 4);
      ctx2d.fillStyle = '#1F2937';
      ctx2d.font = 'bold 24px monospace';
      for (let i = 0; i < 6; i++) {
        const numL = String(labelStart + i).padStart(2, '0');
        const numR = String(labelStart + 6 + i).padStart(2, '0');
        ctx2d.fillText(numL, 14 + i * 38, 42, 34);
        ctx2d.fillText(numR, 276 + i * 38, 42, 34);
      }
    }, { width: 512, height: 64, roughness: 0.42, metalness: 0.04 });

    const labelPlate = makeMesh(
      `port_label_strip_${r + 1}`,
      makeRoundedBox(bankW * 2 + bankGap, 0.016 * S, 0.006 * S, 0.002 * S, 1, 2.4),
      matMetal
    );
    const labelCenterX = (bankCentersX[0] + bankCentersX[1]) * 0.5;
    labelPlate.position.set(labelCenterX, rowY + 0.027 * S, faceZ + 0.004 * S);
    animGroup.add(labelPlate);

    mountSurfaceDecal(`port_label_decal_${r + 1}`, labelPlate, matRowLabel, [bankW * 2 + bankGap - 0.006 * S, 0.013 * S], {
      face: '+z', surfaceOffset: 0.0038 * S, parent: animGroup
    });

    for (const [bIdx, bx] of bankCentersX.entries()) {
      const bankFrame = markNamedPart(makeMesh(`rj45_bank_${r + 1}_${bIdx + 1}`, bankFrameGeo, matMetal));
      bankFrame.position.set(bx, rowY, faceZ + 0.004 * S);
      animGroup.add(bankFrame);

      for (let p = 0; p < 6; p++) {
        const px = bx - bankW * 0.5 + 0.016 * S + p * 0.0272 * S;
        const portNum = r * 12 + bIdx * 6 + p + 1;
        const portHousing = makeMesh(`rj45_port_${portNum}`, portSlotGeo, matMetal);
        portHousing.position.set(px, rowY - 0.002 * S, faceZ + 0.009 * S);
        animGroup.add(portHousing);

        const cavity = makeMesh(`rj45_cavity_${portNum}`, portCavityGeo, matBezel, false);
        cavity.position.set(px, rowY - 0.002 * S, faceZ + 0.014 * S);
        animGroup.add(cavity);

        const pinBar = makeMesh(`rj45_pins_${portNum}`, pinBarGeo, matCopper, false);
        pinBar.position.set(px, rowY + 0.002 * S, faceZ + 0.0155 * S);
        animGroup.add(pinBar);

        const isPrimaryLed = (p + r) % 2 === 0;
        const led = makeMesh(`rj45_led_${portNum}`, ledGeo, isPrimaryLed ? matLed : matLedOk, false);
        led.position.set(px, rowY + 0.013 * S, faceZ + 0.011 * S);
        animGroup.add(led);

        if ((bIdx === 0 && (p === 1 || p === 4)) || (bIdx === 1 && (p === 1 || p === 4))) {
          activePortAnchors.push({ x: px, y: rowY - 0.002 * S, z: faceZ + 0.015 * S, side: bIdx === 0 ? -1 : 1, idx: portNum });
        }
      }
    }
  }
  portSlotGeo.dispose();
  portCavityGeo.dispose();
  pinBarGeo.dispose();
  ledGeo.dispose();
  bankFrameGeo.dispose();

  // Right-Side Front Telemetry OLED Module & Power/Test Controls
  const rightModuleX = faceW * 0.5 - 0.072 * S;
  const oledFrameW = 0.108 * S;
  const oledFrameH = Math.min(0.062 * S, faceH - 0.028 * S);
  const oledFrame = markNamedPart(makeMesh(
    'front_oled_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(oledFrameW, oledFrameH, 0.014 * S, 0.004 * S, 2, L.smooth)),
    matMetal
  ));
  oledFrame.position.set(rightModuleX, L.footH + L.chassisH * 0.5 + (L.rowCount > 1 ? 0.018 * S : 0), faceZ + 0.005 * S);
  animGroup.add(oledFrame);

  mountSurfaceDecal('front_oled_screen', oledFrame, matOled, [oledFrameW - 0.012 * S, oledFrameH - 0.012 * S], {
    face: '+z', surfaceOffset: 0.0042 * S, parent: animGroup
  });

  if (L.rowCount > 1) {
    const btnGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.007 * S, 0.010 * S], [0, 0.010 * S]], 10);
    for (const [bi, bxOff] of [-0.026 * S, 0.004 * S, 0.034 * S].entries()) {
      const btn = makeMesh(`front_ctrl_btn_${bi + 1}`, btnGeo, bi === 0 ? matLed : matMetal);
      btn.rotation.x = Math.PI * 0.5;
      btn.position.set(rightModuleX + bxOff, L.footH + 0.044 * S, faceZ + 0.006 * S);
      animGroup.add(btn);
    }
    btnGeo.dispose();
  }

  // Front D-Ring Cable Management Guides
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ringX = sx * (L.chassisW * 0.5 - 0.022 * S);
    const ringY = L.footH + L.chassisH * 0.5;
    const dRingPts = [
      [ringX, ringY + 0.022 * S, faceZ + 0.002 * S],
      [ringX, ringY + 0.022 * S, faceZ + 0.056 * S],
      [ringX, ringY - 0.022 * S, faceZ + 0.056 * S],
      [ringX, ringY - 0.022 * S, faceZ + 0.002 * S]
    ];
    const dRing = markNamedPart(makeMesh(`front_cable_dring_${tag}`, makeTaperedTube(dRingPts, 0.0055 * S, 16, 8), matMetal));
    animGroup.add(dRing);
  }

  // 4. Optional Cat6 Braided Patch Cables (Structure Knob)
  if (hasPatchCables) {
    const cableMats = [matCableA, matCableB, matCableC];
    const bootGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.4);
    const maxCables = Math.min(activePortAnchors.length, L.rowCount * 2 + 2);

    for (let i = 0; i < maxCables; i++) {
      const a = activePortAnchors[i];
      const cMat = cableMats[i % cableMats.length];
      const boot = makeMesh(`patch_boot_${i + 1}`, bootGeo, cMat);
      boot.position.set(a.x, a.y, a.z + 0.010 * S);
      animGroup.add(boot);

      const sgn = a.side;
      const guideX = sgn * (L.chassisW * 0.5 - 0.024 * S);
      const guideY = L.footH + L.chassisH * 0.5 + (i % 2 === 0 ? 0.008 * S : -0.008 * S);
      const loopOutZ = faceZ + 0.044 * S + (i % 3) * 0.007 * S;
      const sideX = sgn * (L.chassisW * 0.5 + 0.014 * S);

      const cablePts = [
        [a.x, a.y, a.z + 0.020 * S],
        [a.x + sgn * 0.024 * S, a.y - 0.006 * S, loopOutZ],
        [guideX, guideY, faceZ + 0.042 * S],
        [sideX, guideY - 0.008 * S, faceZ - 0.016 * S],
        [sideX, L.footH + 0.036 * S + (i % 2) * 0.014 * S, -L.chassisD * 0.25],
        [sgn * (L.chassisW * 0.34), L.footH + 0.036 * S + (i % 2) * 0.014 * S, L.rearBarZ + 0.008 * S]
      ];
      const cableMesh = markNamedPart(makeMesh(`patch_cable_${i + 1}`, makeTaperedTube(cablePts, 0.0052 * S, 20, 8), cMat));
      animGroup.add(cableMesh);
    }
    bootGeo.dispose();
  }

  // 5. Internal PCB Backplane, IDC 110 Punch-Down Blocks & Copper Busbar (Inside Hollow Chassis)
  const pcbY = L.footH + 0.030 * S;
  const pcbMesh = markNamedPart(makeMesh(
    'internal_pcb_board',
    makeRoundedBox(L.chassisW - 0.052 * S, 0.010 * S, L.chassisD - 0.056 * S, 0.003 * S, 1, 2.4),
    matPcb
  ));
  pcbMesh.position.set(0, pcbY, 0);
  animGroup.add(pcbMesh);

  const idcGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.028 * S, 0.032 * S, 0.004 * S, 1, 2.5));
  const capGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.024 * S], [0, 0.024 * S]], 8);
  for (const [bi, bx] of [-0.14 * S, 0.06 * S].entries()) {
    for (const [zi, bz] of [-0.048 * S, 0.026 * S].entries()) {
      const idc = makeMesh(`internal_idc_block_${bi + 1}_${zi + 1}`, idcGeo, matBezel);
      idc.position.set(bx, pcbY + 0.018 * S, bz);
      animGroup.add(idc);

      const pinStrip = makeMesh(`internal_idc_pins_${bi + 1}_${zi + 1}`, new THREE.BoxGeometry(0.128 * S, 0.006 * S, 0.010 * S), matCopper, false);
      pinStrip.position.set(bx, pcbY + 0.033 * S, bz);
      animGroup.add(pinStrip);
    }
  }
  for (let c = 0; c < 4; c++) {
    const cap = makeMesh(`internal_capacitor_${c + 1}`, capGeo, matMetal);
    cap.position.set(0.18 * S + (c % 2) * 0.026 * S, pcbY + 0.004 * S, -0.045 * S + Math.floor(c / 2) * 0.042 * S);
    animGroup.add(cap);
  }
  idcGeo.dispose();
  capGeo.dispose();

  makeStrutBetween(
    'internal_ground_busbar',
    [-L.chassisW * 0.42, pcbY + 0.016 * S, -L.chassisD * 0.34],
    [L.chassisW * 0.42, pcbY + 0.016 * S, -L.chassisD * 0.34],
    0.005 * S, matCopper, { parent: animGroup, embed: 0.008 * S }
  );

  // 6. Back 3/4 Detail: Rear Cable Strain-Relief Bar, Trunk Bundles, Louvers, Ground Lug & Spec Plate
  const rearZ = -L.chassisD * 0.5;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const brX = sx * (L.chassisW * 0.44);
    const brY = L.footH + L.chassisH * 0.46;
    makeStrutBetween(
      `rear_bar_arm_${tag}`,
      [brX, brY, rearZ + 0.010 * S],
      [brX, brY, L.rearBarZ],
      0.0075 * S, matMetal, { parent: animGroup, embed: 0.008 * S }
    );
  }
  makeStrutBetween(
    'rear_strain_relief_bar',
    [-L.chassisW * 0.44, L.footH + L.chassisH * 0.46, L.rearBarZ],
    [L.chassisW * 0.44, L.footH + L.chassisH * 0.46, L.rearBarZ],
    0.0085 * S, matMetal, { parent: animGroup, embed: 0.010 * S }
  );

  const strapGeo = makeRoundedBox(0.018 * S, 0.026 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  for (const [ti, tx] of [-0.14 * S, 0.14 * S].entries()) {
    const trunkPts = [
      [tx, L.footH + L.chassisH * 0.46, rearZ + 0.012 * S],
      [tx, L.footH + L.chassisH * 0.46, L.rearBarZ - 0.004 * S],
      [tx * 1.15, L.footH + 0.022 * S, L.rearBarZ - 0.032 * S]
    ];
    const trunk = markNamedPart(makeMesh(`rear_trunk_bundle_${ti + 1}`, makeTaperedTube(trunkPts, 0.012 * S, 14, 8), ti === 0 ? matCableA : matCableC));
    animGroup.add(trunk);

    const strap = makeMesh(`rear_velcro_strap_${ti + 1}`, strapGeo, matBezel);
    strap.position.set(tx, L.footH + L.chassisH * 0.46, L.rearBarZ);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  const lugGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.010 * S], [0.008 * S, 0.018 * S], [0, 0.018 * S]], 10);
  const groundLug = markNamedPart(makeMesh('rear_ground_lug', lugGeo, matCopper));
  groundLug.rotation.x = -Math.PI * 0.5;
  groundLug.position.set(-L.chassisW * 0.36, L.footH + 0.034 * S, rearZ - 0.002 * S);
  animGroup.add(groundLug);
  lugGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText(`OPENPOLY NET-${totalPorts}P`, 16, 36, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('T568A/B 500MHz SHIELDED', 16, 68, w - 32);
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.25 });

  mountSurfaceDecal('rear_spec_decal', chassisMesh, matRearPlate, [0.16 * S, 0.056 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 7. Hinged Top Service Lid with Inspection Window & Rear Barrel Hinges (hinge_mechanism)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidCenterZ = L.chassisD * 0.5 - 0.014 * S;
  const lidFrame = markNamedPart(makeMesh(
    'service_lid_frame',
    makeRecessedPanel(L.chassisW + 0.008 * S, L.lidThick, L.chassisD, 0.044 * S, L.lidThick * 0.55, 0.006 * S, { upAxis: '+y' }),
    matChassis
  ));
  lidFrame.position.set(0, L.lidThick * 0.5, lidCenterZ);
  lidOffset.add(lidFrame);

  const glassW = L.chassisW - 0.11 * S;
  const glassD = L.chassisD - 0.10 * S;
  const lidGlass = markNamedPart(makeMesh(
    'service_lid_window',
    makeRoundedBox(glassW, 0.006 * S, glassD, 0.002 * S, 1, 2.4),
    matGlass, false
  ));
  lidGlass.position.set(0, L.lidThick * 0.72, lidCenterZ);
  lidOffset.add(lidGlass);

  const louverGeo = makeRoundedBox(0.022 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (let v = 0; v < 4; v++) {
      const vent = makeMesh(`lid_vent_${sx > 0 ? 'l' : 'r'}_${v + 1}`, louverGeo, matBezel);
      vent.position.set(sx * (L.chassisW * 0.5 - 0.026 * S), L.lidThick + 0.002 * S, lidCenterZ - 0.054 * S + v * 0.036 * S);
      lidOffset.add(vent);
    }
  }
  louverGeo.dispose();

  const hingeGeo = makeLatheProfile([[0, -0.022 * S], [0.009 * S, -0.022 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]], 10);
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`lid_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sx * (L.chassisW * 0.34), 0.004 * S, -0.010 * S);
    lidOffset.add(hinge);
  }
  hingeGeo.dispose();

  const latchMesh = markNamedPart(makeMesh(
    'service_lid_latch',
    bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.5)),
    matCopper
  ));
  latchMesh.position.set(0, L.lidThick * 0.55, L.chassisD - 0.010 * S);
  lidOffset.add(latchMesh);

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', lidOffset, [0, L.lidThick, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, pcbY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.chassisH * 0.46, L.rearBarZ], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_patch_panel_body',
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