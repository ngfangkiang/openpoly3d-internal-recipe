// Asset: terminal_info_kiosk | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Profile: apple_minimal_saas

export const meta = {
  id: 'terminal_info_kiosk',
  name: 'Terminal Info Kiosk',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'interactive_display',
    'openable_service_bay',
    'day_night_emissive',
    'customizable_colorway'
  ],
  sceneTags: ['terminal', 'kiosk', 'signage', 'airport', 'metro', 'information', 'modern', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower-front maintenance bay for diagnostic modules or pickup items',
    slot_1: 'Ergonomic console shelf surface for boarding passes, handheld scanners, or small props',
    top_stack: 'Top center of kiosk canopy or roof cap for status beacons or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aero_silver',
      options: ['aero_silver', 'transit_navy', 'cyber_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.25,
      min: 1.85,
      max: 2.75,
      step: 0.05
    },
    hasHeaderCanopy: {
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
      label: 'Aero Silver Terminal Kiosk',
      values: {
        colorway: 'aero_silver',
        accentColor: '',
        kioskHeight: 2.25,
        hasHeaderCanopy: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Concourse Stand',
      values: {
        colorway: 'transit_navy',
        accentColor: '',
        kioskHeight: 1.85,
        hasHeaderCanopy: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Hub Flagship Kiosk',
      values: {
        colorway: 'aero_silver',
        accentColor: '#FF9E2C',
        kioskHeight: 2.70,
        hasHeaderCanopy: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Night Terminal Active Mode',
      values: {
        colorway: 'cyber_graphite',
        accentColor: '#00E5FF',
        kioskHeight: 2.35,
        hasHeaderCanopy: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Service Open Metro Unit',
      values: {
        colorway: 'transit_navy',
        accentColor: '#3FB950',
        kioskHeight: 2.10,
        hasHeaderCanopy: false,
        openAmount: 0.7,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'airport_departures_board',
    'metro_ticket_gate',
    'wayfinding_pylon_sign',
    'terminal_charging_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aero_silver', 'transit_navy', 'cyber_graphite'], 'aero_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskHeight = clamp(options.kioskHeight, 1.85, 2.75, 2.25);
  const hasHeaderCanopy = options.hasHeaderCanopy !== undefined ? Boolean(options.hasHeaderCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskHeight, hasHeaderCanopy, openAmount, nightMode, scale: scaleVal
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
    aero_silver: {
      chassis: '#CBD4DF',
      trim: '#4A5568',
      plinth: '#2E3440',
      metal: '#B8C4D0',
      accent: '#00E5FF',
      screenBg: '#0E1C2F'
    },
    transit_navy: {
      chassis: '#35507A',
      trim: '#D9E2EC',
      plinth: '#252C38',
      metal: '#A6B5C6',
      accent: '#FF9E2C',
      screenBg: '#102138'
    },
    cyber_graphite: {
      chassis: '#3E4652',
      trim: '#242A33',
      plinth: '#1D222B',
      metal: '#9AA8B8',
      accent: '#00E5FF',
      screenBg: '#0B1624'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aero_silver;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);
  const totalBodyH = (hasHeaderCanopy ? kioskHeight - 0.36 : kioskHeight) * S;
  const plinthH = 0.075 * S;
  const plinthDeckH = 0.042 * S;
  const plinthW = 0.94 * S;
  const plinthD = 0.66 * S;
  const bodyW = 0.76 * S;
  const bodyD = 0.38 * S;
  const waistY = plinthH + plinthDeckH + Math.min(0.84 * S, totalBodyH * 0.44);
  const bodyTopY = plinthH + plinthDeckH + totalBodyH;
  const shelfW = bodyW + 0.06 * S;
  const shelfD = 0.28 * S;
  const shelfH = 0.078 * S;
  const bayW = bodyW * 0.68;
  const bayH = Math.max(0.42 * S, (waistY - plinthH - plinthDeckH) * 0.68);
  const bayD = 0.16 * S;
  const bayCenterY = plinthH + plinthDeckH + (waistY - plinthH - plinthDeckH) * 0.48;
  const bayFrontZ = bodyD * 0.5 + 0.012 * S;
  const screenAvailH = Math.max(0.68 * S, bodyTopY - waistY - 0.14 * S);
  const screenW = bodyW * 0.80;
  const screenH = Math.min(screenAvailH * 0.84, 0.92 * S);
  const screenCenterY = waistY + shelfH * 0.5 + (bodyTopY - waistY - shelfH * 0.5) * 0.52;
  const canopyPostH = 0.14 * S;
  const canopyW = bodyW + 0.14 * S;
  const canopyH = 0.22 * S;
  const canopyD = 0.20 * S;
  const canopyCenterY = bodyTopY + canopyPostH + canopyH * 0.5 - 0.02 * S;
  const topStackY = hasHeaderCanopy ? (canopyCenterY + canopyH * 0.5) : (bodyTopY + 0.036 * S);

  const L = strictLayout({
    S, smooth, totalBodyH, plinthH, plinthDeckH, plinthW, plinthD,
    bodyW, bodyD, waistY, bodyTopY, shelfW, shelfD, shelfH,
    bayW, bayH, bayD, bayCenterY, bayFrontZ,
    screenW, screenH, screenCenterY,
    canopyPostH, canopyW, canopyH, canopyD, canopyCenterY, topStackY
  });

  const matChassis = makeMat('mat_kiosk_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.36,
    metalness: 0.44,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_kiosk_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.50,
    metalness: 0.18,
    hdrMetalness: 0.38
  });
  const matPlinth = makeMat('mat_kiosk_plinth', 'secondary_trim', {
    color: pal.plinth,
    roughness: 0.86,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_kiosk_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBayDark = makeMat('mat_kiosk_bay_dark', 'secondary_trim', {
    color: '#202630',
    roughness: 0.84,
    metalness: 0.08
  });
  const matPcb = makeMat('mat_kiosk_pcb', 'secondary_trim', {
    color: '#256B45',
    roughness: 0.54,
    metalness: 0.14
  });
  const matPaper = makeMat('mat_kiosk_paper', 'cloth_accent', {
    color: '#F4F1EA',
    roughness: 0.88,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_kiosk_emissive', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_ui', (ctx, w, h) => {
    ctx.fillStyle = pal.screenBg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#162C46';
    ctx.fillRect(16, 16, w - 32, 68);
    ctx.fillStyle = accentHex;
    ctx.fillRect(16, 80, w - 32, 6);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 30px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('TERMINAL INFO', 34, 58, w - 180);

    ctx.fillStyle = accentHex;
    ctx.font = 'bold 22px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('GATE A1-A18', w - 34, 56, 150);

    const rows = [
      ['A04', 'KUALA LUMPUR', 'BOARDING', '#3FB950'],
      ['A09', 'SINGAPORE', 'ON TIME', '#00E5FF'],
      ['B12', 'TOKYO HANEDA', '14:40', '#FF9E2C'],
      ['C02', 'SYDNEY INTL', '15:15', '#8FD3F4']
    ];
    for (let i = 0; i < rows.length; i++) {
      const ry = 104 + i * 56;
      ctx.fillStyle = i % 2 === 0 ? '#13263D' : '#18304D';
      ctx.fillRect(20, ry, w - 40, 46);
      ctx.fillStyle = rows[i][3];
      ctx.fillRect(20, ry, 8, 46);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 20px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(rows[i][0], 40, ry + 30, 62);
      ctx.font = 'bold 19px sans-serif';
      ctx.fillText(rows[i][1], 112, ry + 30, 210);

      ctx.fillStyle = rows[i][3];
      ctx.font = 'bold 18px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(rows[i][2], w - 34, ry + 30, 124);
    }

    ctx.fillStyle = '#12243A';
    ctx.fillRect(20, 340, 310, 146);
    ctx.strokeStyle = '#2B4C70';
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 340, 310, 146);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(46, 452);
    ctx.lineTo(130, 452);
    ctx.lineTo(190, 392);
    ctx.lineTo(295, 392);
    ctx.stroke();
    ctx.fillStyle = '#FF9E2C';
    ctx.beginPath();
    ctx.arc(130, 452, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3FB950';
    ctx.beginPath();
    ctx.arc(295, 392, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#CBD4DF';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('YOU ARE HERE · CONCOURSE A', 36, 368, 280);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(350, 340, 142, 146);
    ctx.fillStyle = '#101824';
    for (let gx = 0; gx < 5; gx++) {
      for (let gy = 0; gy < 5; gy++) {
        if ((gx + gy * 2) % 2 === 0 || gx === 0 || gy === 0) {
          ctx.fillRect(366 + gx * 22, 354 + gy * 20, 16, 15);
        }
      }
    }
    ctx.fillStyle = '#101824';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCAN MAP', 421, 476, 126);
  }, {
    width: 512,
    height: 512,
    roughness: 0.24,
    metalness: 0.05,
    transparent: false,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.85 : 0.28,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.85
  });

  const matHeaderDecal = makeCanvasDecal('mat_kiosk_header_sign', (ctx, w, h) => {
    ctx.fillStyle = '#132238';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = accentHex;
    ctx.fillRect(14, 14, 92, h - 28);
    ctx.fillStyle = '#0D1726';
    ctx.font = 'bold 64px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('i', 60, h * 0.72, 74);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 46px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('INFORMATION', 128, h * 0.64, w - 150);
  }, {
    width: 512,
    height: 128,
    roughness: 0.26,
    metalness: 0.06,
    transparent: false,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.90 : 0.25,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.90
  });

  const matRearBadgeDecal = makeCanvasDecal('mat_kiosk_rear_plate', (ctx, w, h) => {
    ctx.fillStyle = '#2A313D';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#9AA8B8';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#FF9E2C';
    ctx.fillRect(16, 16, w - 32, 26);
    ctx.fillStyle = '#14181F';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('AUTHORIZED SERVICE ONLY', w * 0.5, 35, w - 44);
    ctx.fillStyle = '#DCE4EE';
    ctx.font = 'bold 15px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('UNIT: T-INFO-04A', 20, 68, w - 40);
    ctx.fillText('240V · 50Hz · IP54', 20, 92, w - 40);
    for (let bi = 0; bi < 18; bi++) {
      ctx.fillStyle = bi % 3 === 0 ? '#FFFFFF' : '#B8C4D0';
      ctx.fillRect(20 + bi * 11, 102, bi % 2 === 0 ? 6 : 3, 14);
    }
  }, {
    width: 256,
    height: 128,
    roughness: 0.42,
    metalness: 0.25,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aero_silver;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_kiosk_chassis) matByName.mat_kiosk_chassis.color.set(p.chassis);
    if (matByName.mat_kiosk_trim) matByName.mat_kiosk_trim.color.set(p.trim);
    if (matByName.mat_kiosk_plinth) matByName.mat_kiosk_plinth.color.set(p.plinth);
    if (matByName.mat_kiosk_metal) matByName.mat_kiosk_metal.color.set(p.metal);
    if (matByName.mat_kiosk_emissive) {
      matByName.mat_kiosk_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_kiosk_emissive, aHex, 0.32);
      setNightEmissive(matByName.mat_kiosk_emissive, aHex, 1.45);
    }
    if (matByName.mat_kiosk_screen_ui) {
      setDayEmissive(matByName.mat_kiosk_screen_ui, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_kiosk_screen_ui, '#FFFFFF', 0.85);
    }
    if (matByName.mat_kiosk_header_sign) {
      setDayEmissive(matByName.mat_kiosk_header_sign, '#FFFFFF', 0.25);
      setNightEmissive(matByName.mat_kiosk_header_sign, '#FFFFFF', 0.90);
    }
  });

  // 1. Ground Plinth & Floor Anchor Bolts
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, {
    segments: 2, smoothness: L.smooth, flatAxes: ['y']
  });
  const plinthMesh = markNamedPart(makeMesh('kiosk_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0.04 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.06 * S, L.plinthDeckH, L.plinthD - 0.06 * S, 0.014 * S, {
    segments: 2, smoothness: L.smooth, flatAxes: ['y']
  }));
  const deckMesh = markNamedPart(makeMesh('kiosk_plinth_deck', deckGeo, matTrim));
  deckMesh.position.set(0, L.plinthH + L.plinthDeckH * 0.5, 0.03 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const rBolt = 0.014 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(
        sx * (L.plinthW * 0.5 - 0.085 * S),
        L.plinthH + L.plinthDeckH + 0.006 * S,
        0.03 * S + sz * (L.plinthD * 0.5 - 0.085 * S)
      );
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main Monolith Chassis
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.totalBodyH, L.bodyD, 0.038 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.96
  }));
  const chassisMesh = markNamedPart(makeMesh('kiosk_main_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.plinthH + L.plinthDeckH + L.totalBodyH * 0.5 - 0.012 * S, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const sideFinPts = [
    [-L.bodyD * 0.42, 0],
    [L.bodyD * 0.44, 0],
    [L.bodyD * 0.48, L.totalBodyH * 0.96],
    [-L.bodyD * 0.36, L.totalBodyH * 0.96]
  ];
  const sideFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideFinPts, 0.032 * S, 0.009 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const sideLedGeo = makeRoundedBox(0.014 * S, L.totalBodyH * 0.72, 0.014 * S, 0.004 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`kiosk_side_fin_${sx > 0 ? 'l' : 'r'}`, sideFinGeo, matTrim);
    fin.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.plinthH + L.plinthDeckH, 0);
    animGroup.add(fin);

    const ledStrip = makeMesh(`kiosk_side_led_${sx > 0 ? 'l' : 'r'}`, sideLedGeo, matEmissive, false);
    ledStrip.position.set(
      sx * (L.bodyW * 0.5 + 0.016 * S),
      L.plinthH + L.plinthDeckH + L.totalBodyH * 0.54,
      L.bodyD * 0.36
    );
    animGroup.add(ledStrip);
  }
  sideFinGeo.dispose();
  sideLedGeo.dispose();

  // 3. Recessed Lower-Front Maintenance Bay & Hinged Service Door (door_l_pivot)
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.036 * S, L.bayD * 0.78, 0.010 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('kiosk_service_bay', bayGeo, matBayDark));
  bayMesh.position.set(0, L.bayCenterY, L.bayFrontZ - L.bayD * 0.5);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const pcbGeo = makeRoundedBox(L.bayW * 0.42, L.bayH * 0.56, 0.018 * S, 0.004 * S, 1, 2.2);
  const pcbMesh = makeMesh('service_bay_pcb', pcbGeo, matPcb);
  pcbMesh.position.set(-L.bayW * 0.16, L.bayCenterY + L.bayH * 0.04, L.bayFrontZ - L.bayD * 0.68);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const rRoll = 0.056 * S;
  const rollGeo = makeLatheProfile([
    [0, -0.055 * S], [rRoll, -0.055 * S], [rRoll, 0.055 * S], [0, 0.055 * S]
  ], 14);
  const rollMesh = makeMesh('service_receipt_roll', rollGeo, matPaper);
  rollMesh.rotation.z = Math.PI * 0.5;
  rollMesh.position.set(L.bayW * 0.18, L.bayCenterY + L.bayH * 0.10, L.bayFrontZ - L.bayD * 0.52);
  animGroup.add(rollMesh);
  rollGeo.dispose();

  const bayLedGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const bayLed = makeMesh('service_bay_status_led', bayLedGeo, matEmissive, false);
  bayLed.position.set(-L.bayW * 0.24, L.bayCenterY + L.bayH * 0.22, L.bayFrontZ - L.bayD * 0.58);
  animGroup.add(bayLed);
  bayLedGeo.dispose();

  const doorW = L.bayW - 0.032 * S;
  const doorH = L.bayH - 0.032 * S;
  const doorThick = 0.024 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal(
    'door_l_pivot',
    animGroup,
    [-doorW * 0.5, L.bayCenterY, L.bayFrontZ + 0.012 * S],
    {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-105, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.008 * S, 2, L.smooth));
  const doorLeaf = markNamedPart(makeMesh('service_door_leaf', doorLeafGeo, matChassis));
  doorLeaf.position.set(doorW * 0.5, 0, doorThick * 0.5);
  doorOffset.add(doorLeaf);
  doorLeafGeo.dispose();

  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.095 * S, 0.020 * S, 0.006 * S, 1, 2.4));
  const doorHandle = makeMesh('service_door_handle', doorHandleGeo, matMetal);
  doorHandle.position.set(doorW - 0.048 * S, 0.02 * S, doorThick + 0.008 * S);
  doorOffset.add(doorHandle);
  doorHandleGeo.dispose();

  const hingeKnuckleGeo = makeRoundedBox(0.020 * S, 0.044 * S, 0.022 * S, 0.005 * S, 1, 2.2);
  for (const hy of [-doorH * 0.30, doorH * 0.30]) {
    const kn = makeMesh(`service_door_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matMetal);
    kn.position.set(0.006 * S, hy, doorThick * 0.5);
    doorOffset.add(kn);
  }
  hingeKnuckleGeo.dispose();

  // 4. Ergonomic Interaction Console Shelf, NFC Reader & Keypad
  const shelfProfile = [
    [-0.03 * S, -L.shelfH * 0.55],
    [L.shelfD, -L.shelfH * 0.15],
    [L.shelfD + 0.015 * S, L.shelfH * 0.45],
    [-0.03 * S, L.shelfH * 0.55]
  ];
  const shelfGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shelfProfile, L.shelfW, 0.012 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const shelfMesh = markNamedPart(makeMesh('kiosk_console_shelf', shelfGeo, matTrim));
  shelfMesh.position.set(0, L.waistY, L.bodyD * 0.5 - 0.01 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const nfcPadGeo = makeRecessedPanel(0.15 * S, 0.024 * S, 0.15 * S, 0.018 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const nfcPad = markNamedPart(makeMesh('console_nfc_pad', nfcPadGeo, matBayDark));
  nfcPad.position.set(-L.shelfW * 0.26, L.waistY + L.shelfH * 0.52, L.bodyD * 0.5 + L.shelfD * 0.50);
  animGroup.add(nfcPad);
  nfcPadGeo.dispose();

  const nfcRingGeo = new THREE.TorusGeometry(0.042 * S, 0.0055 * S, 8, 20);
  const nfcRing = makeMesh('console_nfc_ring', nfcRingGeo, matEmissive, false);
  nfcRing.rotation.x = Math.PI * 0.5;
  nfcRing.position.set(-L.shelfW * 0.26, L.waistY + L.shelfH * 0.52 + 0.006 * S, L.bodyD * 0.5 + L.shelfD * 0.50);
  animGroup.add(nfcRing);
  nfcRingGeo.dispose();

  const keypadBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.13 * S, 0.006 * S, 1, 2.4));
  const keypadBase = markNamedPart(makeMesh('console_tactile_keypad', keypadBaseGeo, matMetal));
  keypadBase.position.set(0.02 * S, L.waistY + L.shelfH * 0.52, L.bodyD * 0.5 + L.shelfD * 0.48);
  animGroup.add(keypadBase);
  keypadBaseGeo.dispose();

  const keyCapGeo = makeRoundedBox(0.024 * S, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.2);
  for (let kx = -1; kx <= 1; kx++) {
    for (let kz = -1; kz <= 1; kz++) {
      const key = makeMesh(`keypad_btn_${kx + 1}_${kz + 1}`, keyCapGeo, matPlinth);
      key.position.set(
        0.02 * S + kx * 0.036 * S,
        L.waistY + L.shelfH * 0.52 + 0.015 * S,
        L.bodyD * 0.5 + L.shelfD * 0.48 + kz * 0.032 * S
      );
      animGroup.add(key);
    }
  }
  keyCapGeo.dispose();

  const receiptLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.032 * S, 0.042 * S, 0.006 * S, 1, 2.4));
  const receiptLip = makeMesh('console_receipt_slot', receiptLipGeo, matMetal);
  receiptLip.position.set(L.shelfW * 0.26, L.waistY + L.shelfH * 0.48, L.bodyD * 0.5 + 0.055 * S);
  animGroup.add(receiptLip);
  receiptLipGeo.dispose();

  // 5. Recessed Primary Touch Display, Screen UI Decal & Protective Glass
  const screenBezelD = 0.072 * S;
  const screenBayGeo = makeRecessedPanel(L.screenW + 0.08 * S, L.screenH + 0.08 * S, screenBezelD, 0.040 * S, 0.042 * S, 0.012 * S, { upAxis: '+z' });
  const screenBay = markNamedPart(makeMesh('kiosk_display_bezel', screenBayGeo, matTrim));
  screenBay.position.set(0, L.screenCenterY, L.bodyD * 0.5 - 0.014 * S);
  animGroup.add(screenBay);
  screenBayGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.screenW, L.screenH, 0.014 * S, 0.004 * S, 1, 2.2);
  const screenBack = markNamedPart(makeMesh('kiosk_display_panel', screenBackGeo, matBayDark));
  screenBack.position.set(0, L.screenCenterY, L.bodyD * 0.5 - 0.010 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('kiosk_screen_ui_decal', screenBack, matScreenDecal, [L.screenW * 0.96, L.screenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW + 0.012 * S, L.screenH + 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('kiosk_display_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.screenCenterY, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const rLens = 0.014 * S;
  const sensorBarGeo = makeRoundedBox(0.14 * S, 0.028 * S, 0.022 * S, 0.006 * S, 1, 2.2);
  const sensorBar = makeMesh('kiosk_camera_bar', sensorBarGeo, matPlinth);
  sensorBar.position.set(0, L.screenCenterY + L.screenH * 0.5 + 0.024 * S, L.bodyD * 0.5 + 0.016 * S);
  animGroup.add(sensorBar);
  sensorBarGeo.dispose();

  const camLensGeo = new THREE.SphereGeometry(rLens, 10, 8);
  const camLens = makeMesh('kiosk_camera_lens', camLensGeo, matGlass, false);
  camLens.position.set(0, L.screenCenterY + L.screenH * 0.5 + 0.024 * S, L.bodyD * 0.5 + 0.026 * S);
  animGroup.add(camLens);
  camLensGeo.dispose();

  // 6. Macro Asymmetric Side Modules (+X Scanner Pod & -X Accessibility Grab Rail)
  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.18 * S, 0.020 * S, 2, L.smooth));
  const podMesh = markNamedPart(makeMesh('kiosk_side_scanner_pod', podGeo, matChassis));
  podMesh.position.set(L.bodyW * 0.5 + 0.095 * S, L.waistY + 0.06 * S, 0.04 * S);
  animGroup.add(podMesh);
  podGeo.dispose();

  makeStrutBetween(
    'scanner_pod_mount_arm',
    [L.bodyW * 0.5 - 0.02 * S, L.waistY + 0.06 * S, 0.04 * S],
    [L.bodyW * 0.5 + 0.06 * S, L.waistY + 0.06 * S, 0.04 * S],
    0.032 * S,
    matMetal,
    { embed: 0.015 * S, parent: animGroup }
  );

  const scanWellGeo = makeRecessedPanel(0.12 * S, 0.028 * S, 0.12 * S, 0.014 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' });
  const scanWell = makeMesh('scanner_pod_well', scanWellGeo, matBayDark);
  scanWell.position.set(L.bodyW * 0.5 + 0.095 * S, L.waistY + 0.185 * S, 0.04 * S);
  animGroup.add(scanWell);
  scanWellGeo.dispose();

  const scanSlitGeo = makeRoundedBox(0.072 * S, 0.008 * S, 0.016 * S, 0.002 * S, 1, 2.2);
  const scanSlit = makeMesh('scanner_laser_slit', scanSlitGeo, matEmissive, false);
  scanSlit.position.set(L.bodyW * 0.5 + 0.095 * S, L.waistY + 0.194 * S, 0.04 * S);
  animGroup.add(scanSlit);
  scanSlitGeo.dispose();

  const railPts = [
    [-L.bodyW * 0.5 + 0.02 * S, L.waistY + 0.22 * S, 0.04 * S],
    [-L.bodyW * 0.5 - 0.075 * S, L.waistY + 0.20 * S, 0.04 * S],
    [-L.bodyW * 0.5 - 0.082 * S, L.waistY - 0.12 * S, 0.04 * S],
    [-L.bodyW * 0.5 + 0.02 * S, L.waistY - 0.14 * S, 0.04 * S]
  ];
  const railGeo = makeTaperedTube(railPts, 0.016 * S, 18, 10);
  const railMesh = markNamedPart(makeMesh('kiosk_assist_grab_rail', railGeo, matMetal));
  animGroup.add(railMesh);
  railGeo.dispose();

  // 7. Top Crown Cap & Optional Illuminated Header Canopy
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, 0.042 * S, L.bodyD * 0.92, 0.012 * S, 2, L.smooth));
  const topCap = markNamedPart(makeMesh('kiosk_top_cap', topCapGeo, matTrim));
  topCap.position.set(0, L.bodyTopY + 0.010 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  if (hasHeaderCanopy) {
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `canopy_stanchion_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.bodyW * 0.34, L.bodyTopY - 0.02 * S, 0],
        [sx * L.bodyW * 0.34, L.canopyCenterY - L.canopyH * 0.42, 0],
        0.028 * S,
        matMetal,
        { embed: 0.02 * S, parent: animGroup }
      );
    }

    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.026 * S, 2, L.smooth));
    const canopyBox = markNamedPart(makeMesh('kiosk_header_canopy', canopyGeo, matTrim));
    canopyBox.position.set(0, L.canopyCenterY, 0);
    animGroup.add(canopyBox);
    canopyGeo.dispose();

    const crownLedGeo = makeRoundedBox(L.canopyW * 0.86, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.2);
    const crownLed = makeMesh('header_crown_led', crownLedGeo, matEmissive, false);
    crownLed.position.set(0, L.canopyCenterY + L.canopyH * 0.5 + 0.006 * S, 0);
    animGroup.add(crownLed);
    crownLedGeo.dispose();

    mountSurfaceDecal('header_sign_front', canopyBox, matHeaderDecal, [L.canopyW * 0.88, L.canopyH * 0.74], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('header_sign_back', canopyBox, matHeaderDecal, [L.canopyW * 0.88, L.canopyH * 0.74], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const rDome = 0.042 * S;
    const domeGeo = makeLatheProfile([
      [0, 0], [rDome, 0], [rDome * 0.96, 0.025 * S], [rDome * 0.65, 0.052 * S], [0, 0.062 * S]
    ], 14);
    const domeMesh = makeMesh('header_telemetry_dome', domeGeo, matChassis);
    domeMesh.position.set(-L.canopyW * 0.34, L.canopyCenterY + L.canopyH * 0.5 - 0.008 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();
  } else {
    const rPuck = 0.068 * S;
    const puckGeo = makeLatheProfile([
      [0, 0], [rPuck, 0], [rPuck * 0.92, 0.026 * S], [rPuck * 0.65, 0.042 * S], [0, 0.046 * S]
    ], 14);
    const puckMesh = makeMesh('top_telemetry_puck', puckGeo, matMetal);
    puckMesh.position.set(-L.bodyW * 0.24, L.bodyTopY + 0.026 * S, 0);
    animGroup.add(puckMesh);
    puckGeo.dispose();

    const compactLedGeo = makeRoundedBox(L.bodyW * 0.56, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.2);
    const compactLed = makeMesh('top_compact_status_bar', compactLedGeo, matEmissive, false);
    compactLed.position.set(0.08 * S, L.bodyTopY + 0.036 * S, L.bodyD * 0.22);
    animGroup.add(compactLed);
    compactLedGeo.dispose();
  }

  // 8. Back-3/4 Polish: Rear Spine, Louvers, Spec Plate & Conduit Elbow
  const rearPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, L.totalBodyH * 0.76, 0.028 * S, 0.010 * S, 2, L.smooth));
  const rearPanel = markNamedPart(makeMesh('kiosk_rear_service_spine', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.plinthH + L.plinthDeckH + L.totalBodyH * 0.50, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.52, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.2);
  for (let li = 0; li < 5; li++) {
    const lv = makeMesh(`rear_cooling_louver_${li + 1}`, louverGeo, matPlinth);
    lv.position.set(0, L.screenCenterY + 0.14 * S - li * 0.046 * S, -L.bodyD * 0.5 - 0.022 * S);
    lv.rotation.x = 0.28;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  mountSurfaceDecal('kiosk_rear_spec_plate', rearPanel, matRearBadgeDecal, [0.24 * S, 0.12 * S], {
    face: '-z',
    offsetUV: [0, -L.totalBodyH * 0.16],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const conduitPts = [
    [0, L.plinthH + L.plinthDeckH + 0.18 * S, -L.bodyD * 0.5 + 0.02 * S],
    [0, L.plinthH + L.plinthDeckH + 0.16 * S, -L.bodyD * 0.5 - 0.08 * S],
    [0, L.plinthH + 0.02 * S, -L.bodyD * 0.5 - 0.09 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.024 * S, 14, 10);
  const conduitMesh = makeMesh('rear_power_conduit', conduitGeo, matPlinth);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bayCenterY, L.bayFrontZ - L.bayD * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.16 * S, L.waistY + L.shelfH * 0.55, L.bodyD * 0.5 + L.shelfD * 0.52], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_kiosk_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_service_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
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