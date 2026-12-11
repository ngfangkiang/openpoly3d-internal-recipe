// Asset: laserdisc | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Retro Hi-Fi LaserDisc Player with Motorized Prismatic Disc Tray & 12-Inch Optical LaserDisc
export const meta = {
  id: 'laserdisc',
  name: 'Retro Hi-Fi LaserDisc Player',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'retro_media_player', 'customizable_colorway'],
  sceneTags: ['retro', 'laserdisc', 'hifi', 'player', 'optical', 'media', 'vintage', 'electronics'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center turntable spindle of the sliding disc tray for 12-inch LaserDisc or CD media',
    top_stack: 'Top deck surface for stacking a CRT monitor, stereo amplifier, or LaserDisc sleeve',
    slot_1: 'Rear analog AV terminal bay for composite RCA or S-Video cable connections'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gold',
      options: ['obsidian_gold', 'champagne_silver', 'studio_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.48,
      max: 0.68,
      step: 0.02
    },
    hasDiscLoaded: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    trayOpen: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Elite Player',
      values: { colorway: 'obsidian_gold', accentColor: '', chassisWidth: 0.56, hasDiscLoaded: true, trayOpen: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Deck (Closed)',
      values: { colorway: 'studio_titanium', accentColor: '', chassisWidth: 0.48, hasDiscLoaded: false, trayOpen: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Champagne Reference',
      values: { colorway: 'champagne_silver', accentColor: '', chassisWidth: 0.68, hasDiscLoaded: true, trayOpen: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Hi-Fi Glow',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', chassisWidth: 0.58, hasDiscLoaded: true, trayOpen: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Tray Deck',
      values: { colorway: 'champagne_silver', accentColor: '#FF9E2C', chassisWidth: 0.62, hasDiscLoaded: false, trayOpen: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'crt_television_monitor',
    'vhs_videocassette_deck',
    'hi_fi_stereo_amplifier',
    'laserdisc_gatefold_sleeve'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gold', 'champagne_silver', 'studio_titanium'], 'obsidian_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.48, 0.68, 0.56);
  const hasDiscLoaded = options.hasDiscLoaded !== undefined ? Boolean(options.hasDiscLoaded) : true;
  const trayOpen = clamp(options.trayOpen, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasDiscLoaded, trayOpen, nightMode, scale: scaleVal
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
    obsidian_gold: {
      chassis: '#303640',
      faceplate: '#232830',
      wood: '#7A4B2A',
      hardware: '#D4A24C',
      trimLight: '#B8C4D0',
      rubber: '#262A30',
      disc: '#D6E2EE',
      vfd: '#00E5FF',
      led: '#FF3B6B'
    },
    champagne_silver: {
      chassis: '#B4AA9A',
      faceplate: '#C8BEB0',
      wood: '#6A3B28',
      hardware: '#D9AE57',
      trimLight: '#DCE2E8',
      rubber: '#343840',
      disc: '#DCE6F0',
      vfd: '#FF9E2C',
      led: '#FF3B6B'
    },
    studio_titanium: {
      chassis: '#3E4652',
      faceplate: '#4C5562',
      wood: '#2F3540',
      hardware: '#B8C4D0',
      trimLight: '#D0D8E2',
      rubber: '#22262C',
      disc: '#D2DEE8',
      vfd: '#39FF88',
      led: '#FF5C5C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
  const vfdHex = resolveHex(accentColor, pal.vfd);

  const S = scaleVal;
  const bodyW = chassisWidth * S;
  const bodyH = 0.168 * S;
  const bodyD = 0.44 * S;
  const footH = 0.026 * S;
  const rFoot = 0.036 * S;
  const bodyBottomY = footH;
  const bodyTopY = footH + bodyH;
  const bodyCenterY = footH + bodyH * 0.5;
  const frontZ = bodyD * 0.5;
  const rearZ = -bodyD * 0.5;

  const lowerSlabH = 0.068 * S;
  const upperSlabH = 0.048 * S;
  const bayH = bodyH - lowerSlabH - upperSlabH;
  const bayFloorY = bodyBottomY + lowerSlabH;
  const bayCenterY = bayFloorY + bayH * 0.5;

  const leftPierW = 0.028 * S;
  const trayClearance = 0.006 * S;
  const trayW = Math.min(0.344 * S, bodyW - 0.146 * S);
  const bayInnerW = trayW + trayClearance * 2;
  const bayCenterX = -bodyW * 0.5 + leftPierW + bayInnerW * 0.5;
  const bayRightX = bayCenterX + bayInnerW * 0.5;
  const rightColW = bodyW * 0.5 - bayRightX;
  const rightColX = bayRightX + rightColW * 0.5;

  const rDisc = trayW * 0.452;
  const trayD = Math.min(rDisc * 2 + 0.036 * S, bodyD - 0.095 * S);
  const trayThick = 0.016 * S;
  const trayY = bayFloorY + 0.012 * S;
  const maxTraySlide = rDisc * 1.72;
  const rearBulkheadD = bodyD - trayD - 0.014 * S;

  const sideCheekW = 0.022 * S;
  const rJog = Math.min(0.032 * S, rightColW * 0.31);
  const jogY = bodyBottomY + 0.098 * S;
  const vfdW = Math.min(trayW * 0.64, 0.22 * S);
  const vfdH = 0.036 * S;
  const vfdY = bodyBottomY + 0.036 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.5);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, rFoot,
    bodyBottomY, bodyTopY, bodyCenterY, frontZ, rearZ,
    lowerSlabH, upperSlabH, bayH, bayFloorY, bayCenterY,
    leftPierW, trayClearance, trayW, bayInnerW, bayCenterX, bayRightX,
    rightColW, rightColX, rDisc, trayD, trayThick, trayY,
    maxTraySlide, rearBulkheadD, sideCheekW, rJog, jogY,
    vfdW, vfdH, vfdY, smooth, hasDiscLoaded: hasDiscLoaded ? 1 : 0
  });

  const matChassis = makeMat('mat_ld_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.46, metalness: 0.28, hdrMetalness: 0.55,
    microTexture: true, microKind: 'panel_lines'
  });
  const matFaceplate = makeMat('mat_ld_faceplate', 'secondary_trim', {
    color: pal.faceplate, roughness: 0.30, metalness: 0.42, hdrMetalness: 0.72,
    microTexture: true, microKind: 'metal'
  });
  const matSideWood = makeMat('mat_ld_wood_cheek', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matHardware = makeMat('mat_ld_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_ld_steel', 'metal_hardware', {
    color: pal.trimLight, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_ld_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matChamber = makeMat('mat_ld_chamber', 'secondary_trim', {
    color: '#1A1E24', roughness: 0.82, metalness: 0.08
  });
  const matDisc = makeMat('mat_ld_optical_disc', 'metal_hardware', {
    color: pal.disc, roughness: 0.14, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_ld_vfd_glass', 'glass_clear', {
    color: '#1C2836', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false
  });
  const matVfdGlow = makeMat('mat_ld_vfd_accent', 'emissive_core', {
    color: vfdHex, roughness: 0.16, metalness: 0.08,
    emissive: vfdHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
    dayEmissive: vfdHex, dayEmissiveIntensity: 0.28,
    nightEmissive: vfdHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });
  const matLedRed = makeMat('mat_ld_led_power', 'emissive_core', {
    color: pal.led, roughness: 0.16, metalness: 0.08,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.35 : 0.25,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.25,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.35
  });
  const matRcaYellow = makeMat('mat_ld_rca_yellow', 'cloth_accent', { color: '#E8C538', roughness: 0.42, metalness: 0.04 });
  const matRcaWhite = makeMat('mat_ld_rca_white', 'cloth_accent', { color: '#EEF2F6', roughness: 0.42, metalness: 0.04 });
  const matRcaRed = makeMat('mat_ld_rca_red', 'cloth_accent', { color: '#D63848', roughness: 0.42, metalness: 0.04 });

  const matVfdScreen = makeCanvasDecal('mat_ld_vfd_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#08121A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#183848';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = vfdHex;
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CH 04  01:24:18', 22, h * 0.42, w - 150);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CLV  SIDE A  DIGITAL', 22, h * 0.78, w - 160);

    for (let i = 0; i < 8; i++) {
      const bx = w - 118 + i * 13;
      const bh = 12 + ((i * 7 + 5) % 5) * 9;
      ctx2d.fillStyle = i >= 6 ? '#FF3B6B' : vfdHex;
      ctx2d.fillRect(bx, h - 20 - bh, 8, bh);
    }
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.06,
    transparent: false,
    emissive: vfdHex, emissiveIntensity: nightMode ? 1.15 : 0.34,
    dayEmissive: vfdHex, dayEmissiveIntensity: 0.34,
    nightEmissive: vfdHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matTrayBadge = makeCanvasDecal('mat_ld_tray_badge', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(18, h * 0.26, 74, h * 0.48);
    ctx2d.fillStyle = '#141820';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LD', 55, h * 0.51, 64);

    ctx2d.fillStyle = '#EAEFF5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('LASERDISC · AUTO REVERSE', 108, h * 0.51, w - 124);
  }, { width: 512, height: 64, roughness: 0.32, metalness: 0.28 });

  const matDiscDecal = makeCanvasDecal('mat_ld_disc_surface', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.49;
    ctx2d.clearRect(0, 0, w, h);

    const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.12, cx, cy, rMax);
    grad.addColorStop(0.0, '#D8E4F0');
    grad.addColorStop(0.32, '#B6CCE0');
    grad.addColorStop(0.55, '#E4D2F4');
    grad.addColorStop(0.75, '#B6EEF2');
    grad.addColorStop(0.92, '#D8E6F2');
    grad.addColorStop(1.0, '#9EB0C2');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    // Iridescent specular wedges
    const wedges = [
      { a0: -0.55, a1: -0.12, c: 'rgba(0, 229, 255, 0.32)' },
      { a0: -0.12, a1: 0.22, c: 'rgba(255, 92, 180, 0.28)' },
      { a0: 0.22, a1: 0.55, c: 'rgba(255, 220, 90, 0.26)' },
      { a0: Math.PI - 0.55, a1: Math.PI - 0.10, c: 'rgba(0, 229, 255, 0.30)' },
      { a0: Math.PI - 0.10, a1: Math.PI + 0.32, c: 'rgba(180, 120, 255, 0.28)' }
    ];
    for (const wg of wedges) {
      ctx2d.fillStyle = wg.c;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rMax * 0.96, wg.a0, wg.a1);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Concentric optical track rings
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx2d.lineWidth = 1.5;
    for (let r = rMax * 0.38; r <= rMax * 0.94; r += rMax * 0.08) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.stroke();
    }

    // Center vintage LaserDisc paper label
    ctx2d.fillStyle = '#1E2634';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.34, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.31, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LASERDISC', cx, cy - rMax * 0.18, rMax * 0.44);

    ctx2d.fillStyle = '#D8E8F8';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('SIDE A · CLV', cx, cy + rMax * 0.18, rMax * 0.42);

    ctx2d.fillStyle = '#10141C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 512, roughness: 0.14, metalness: 0.48, clipCircle: true });

  const matRearPlate = makeCanvasDecal('mat_ld_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E98A6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL LD-9000 PRO', 16, h * 0.32, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('CLASS 1 LASER PRODUCT', 16, h * 0.68, w - 32);
  }, { width: 256, height: 96, roughness: 0.44, metalness: 0.18, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
    const vHex = rHex(applied.accentColor, p.vfd);
    if (matByName.mat_ld_chassis) matByName.mat_ld_chassis.color.set(p.chassis);
    if (matByName.mat_ld_faceplate) matByName.mat_ld_faceplate.color.set(p.faceplate);
    if (matByName.mat_ld_wood_cheek) matByName.mat_ld_wood_cheek.color.set(p.wood);
    if (matByName.mat_ld_hardware) matByName.mat_ld_hardware.color.set(p.hardware);
    if (matByName.mat_ld_steel) matByName.mat_ld_steel.color.set(p.trimLight);
    if (matByName.mat_ld_rubber) matByName.mat_ld_rubber.color.set(p.rubber);
    if (matByName.mat_ld_optical_disc) matByName.mat_ld_optical_disc.color.set(p.disc);
    if (matByName.mat_ld_vfd_accent) {
      matByName.mat_ld_vfd_accent.color.set(vHex);
      setDayEmissive(matByName.mat_ld_vfd_accent, vHex, 0.28);
      setNightEmissive(matByName.mat_ld_vfd_accent, vHex, 1.4);
    }
    if (matByName.mat_ld_vfd_screen) {
      setDayEmissive(matByName.mat_ld_vfd_screen, vHex, 0.34);
      setNightEmissive(matByName.mat_ld_vfd_screen, vHex, 1.15);
    }
    if (matByName.mat_ld_led_power) {
      matByName.mat_ld_led_power.color.set(p.led);
      setDayEmissive(matByName.mat_ld_led_power, p.led, 0.25);
      setNightEmissive(matByName.mat_ld_led_power, p.led, 1.35);
    }
  });

  const chassisGroup = makeGroup('chassis_assembly');
  animGroup.add(chassisGroup);

  // 1. Audiophile Isolation Feet (4x)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.22],
    [L.rFoot * 0.98, L.footH * 0.72],
    [L.rFoot * 0.84, L.footH],
    [0, L.footH]
  ], 16);
  const footRingGeo = new THREE.TorusGeometry(L.rFoot * 0.98, 0.0035 * S, 8, 18);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.bodyW * 0.5 - 0.062 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.062 * S);
      const foot = makeMesh(`isolation_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      chassisGroup.add(foot);

      const ring = makeMesh(`foot_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footRingGeo, matHardware);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(fx, L.footH * 0.45, fz);
      chassisGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 2. Primary Multi-Part Hollow-Chamber Chassis (Zero Blind-Sealed Tray)
  const lowerSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.lowerSlabH, L.bodyD, 0.009 * S, 2, L.smooth));
  const lowerSlab = markNamedPart(makeMesh('chassis_lower_deck', lowerSlabGeo, matFaceplate));
  lowerSlab.position.set(0, L.bodyBottomY + L.lowerSlabH * 0.5, 0);
  chassisGroup.add(lowerSlab);
  lowerSlabGeo.dispose();

  const upperSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.upperSlabH, L.bodyD, 0.009 * S, 2, L.smooth));
  const upperSlab = markNamedPart(makeMesh('chassis_upper_deck', upperSlabGeo, matChassis));
  upperSlab.position.set(0, L.bodyTopY - L.upperSlabH * 0.5, 0);
  chassisGroup.add(upperSlab);
  upperSlabGeo.dispose();

  const rearBulkGeo = makeRoundedBox(L.bodyW - 0.012 * S, L.bayH + 0.008 * S, L.rearBulkheadD, 0.006 * S, 1, L.smooth);
  const rearBulk = markNamedPart(makeMesh('chassis_rear_bulkhead', rearBulkGeo, matChassis));
  rearBulk.position.set(0, L.bayCenterY, L.rearZ + L.rearBulkheadD * 0.5 + 0.002 * S);
  chassisGroup.add(rearBulk);
  rearBulkGeo.dispose();

  const chamberDepth = L.bodyD - L.rearBulkheadD - 0.006 * S;
  const chamberCenterZ = L.frontZ - chamberDepth * 0.5;

  const leftPierGeo = makeRoundedBox(L.leftPierW, L.bayH + 0.008 * S, chamberDepth, 0.005 * S, 1, L.smooth);
  const leftPier = makeMesh('chassis_left_pier', leftPierGeo, matFaceplate);
  leftPier.position.set(-L.bodyW * 0.5 + L.leftPierW * 0.5 + 0.003 * S, L.bayCenterY, chamberCenterZ);
  chassisGroup.add(leftPier);
  leftPierGeo.dispose();

  const rightColGeo = makeRoundedBox(L.rightColW, L.bayH + 0.008 * S, chamberDepth, 0.005 * S, 1, L.smooth);
  const rightCol = markNamedPart(makeMesh('chassis_right_control_column', rightColGeo, matFaceplate));
  rightCol.position.set(L.rightColX - 0.003 * S, L.bayCenterY, chamberCenterZ);
  chassisGroup.add(rightCol);
  rightColGeo.dispose();

  // Internal dark bay liner + laser pickup sled inside the chamber
  const chamberFloorGeo = makeRoundedBox(L.bayInnerW - 0.008 * S, 0.008 * S, chamberDepth - 0.016 * S, 0.002 * S, 1, 2.4);
  const chamberFloor = makeMesh('bay_chamber_floor', chamberFloorGeo, matChamber);
  chamberFloor.position.set(L.bayCenterX, L.bayFloorY + 0.003 * S, chamberCenterZ);
  chassisGroup.add(chamberFloor);
  chamberFloorGeo.dispose();

  const pickupSledGeo = makeRoundedBox(0.056 * S, 0.010 * S, 0.072 * S, 0.003 * S, 1, 2.4);
  const pickupSled = makeMesh('laser_pickup_sled', pickupSledGeo, matSteel);
  pickupSled.position.set(L.bayCenterX, L.bayFloorY + 0.009 * S, chamberCenterZ - 0.02 * S);
  chassisGroup.add(pickupSled);
  pickupSledGeo.dispose();

  const laserLens = makeMesh('laser_optical_lens', new THREE.CylinderGeometry(0.007 * S, 0.008 * S, 0.006 * S, 10), matLedRed, false);
  laserLens.position.set(L.bayCenterX, L.bayFloorY + 0.014 * S, chamberCenterZ - 0.01 * S);
  chassisGroup.add(laserLens);

  // 3. Bolted Audiophile Side Wood Cheek Panels (Left & Right)
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideCheekW, L.bodyH - 0.010 * S, L.bodyD - 0.022 * S, 0.007 * S, 2, L.smooth));
  const screwGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.004 * S, 8);
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`side_cheek_panel_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matSideWood));
    cheek.position.set(sx * (L.bodyW * 0.5 + L.sideCheekW * 0.5 - 0.004 * S), L.bodyCenterY, 0);
    chassisGroup.add(cheek);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`cheek_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matHardware);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(sx * (L.bodyW * 0.5 + L.sideCheekW - 0.003 * S), L.bodyCenterY, sz * (L.bodyD * 0.34));
      chassisGroup.add(bolt);
    }
  }
  cheekGeo.dispose();
  screwGeo.dispose();

  // 4. Top Deck Stepped Cover & Cooling Louvers (Top-Down Polish)
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.044 * S, 0.010 * S, L.bodyD - 0.044 * S, 0.004 * S, 1, L.smooth));
  const topCap = markNamedPart(makeMesh('chassis_top_cover', topCapGeo, matChassis));
  topCap.position.set(0, L.bodyTopY + 0.003 * S, 0);
  chassisGroup.add(topCap);
  topCapGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.34, 0.005 * S, 0.009 * S, 0.0015 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const slat = makeMesh(`top_vent_louver_${sx > 0 ? 'l' : 'r'}_${i + 1}`, louverGeo, matRubber);
      slat.position.set(sx * L.bodyW * 0.22, L.bodyTopY + 0.008 * S, L.rearZ + 0.072 * S + i * 0.020 * S);
      chassisGroup.add(slat);
    }
  }
  louverGeo.dispose();

  // Front Gold Accent Pinstripe Bar
  const stripeGeo = makeRoundedBox(L.bodyW - 0.016 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const stripe = makeMesh('front_gold_pinstripe', stripeGeo, matHardware);
  stripe.position.set(0, L.bodyTopY - 0.012 * S, L.frontZ + 0.002 * S);
  chassisGroup.add(stripe);
  stripeGeo.dispose();

  // 5. Recessed Front VFD Fluorescent Display Window
  const vfdBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.vfdW, L.vfdH, 0.014 * S, 0.006 * S, 0.008 * S, 0.0025 * S, { upAxis: '+z' }));
  const vfdBezel = markNamedPart(makeMesh('front_vfd_bezel', vfdBezelGeo, matHardware));
  vfdBezel.position.set(L.bayCenterX - 0.018 * S, L.vfdY, L.frontZ + 0.002 * S);
  chassisGroup.add(vfdBezel);
  vfdBezelGeo.dispose();

  mountSurfaceDecal('vfd_display_screen', vfdBezel, matVfdScreen, [L.vfdW - 0.016 * S, L.vfdH - 0.012 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.007 * S,
    surfaceOffset: 0.0015 * S,
    parent: chassisGroup
  });

  const vfdGlassGeo = makeRoundedBox(L.vfdW - 0.012 * S, L.vfdH - 0.010 * S, 0.003 * S, 0.001 * S, 1, 2.2);
  const vfdGlass = makeMesh('vfd_smoked_glass', vfdGlassGeo, matGlass, false);
  vfdGlass.position.set(L.bayCenterX - 0.018 * S, L.vfdY, L.frontZ + 0.008 * S);
  chassisGroup.add(vfdGlass);
  vfdGlassGeo.dispose();

  // Power Button + Standby LED (Far Left Lower Faceplate)
  const powerX = -L.bodyW * 0.5 + 0.044 * S;
  const pwrBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  const pwrBtn = markNamedPart(makeMesh('front_power_button', pwrBtnGeo, matFaceplate));
  pwrBtn.position.set(powerX, L.vfdY - 0.004 * S, L.frontZ + 0.005 * S);
  chassisGroup.add(pwrBtn);
  pwrBtnGeo.dispose();

  const pwrLedGeo = makeRoundedBox(0.014 * S, 0.004 * S, 0.006 * S, 0.001 * S, 1, 2.2);
  const pwrLed = makeMesh('front_power_led', pwrLedGeo, matLedRed, false);
  pwrLed.position.set(powerX, L.vfdY + 0.014 * S, L.frontZ + 0.004 * S);
  chassisGroup.add(pwrLed);
  pwrLedGeo.dispose();

  // Tactile Transport Buttons (PLAY / PAUSE / STOP / EJECT) + Play Accent Bar
  const transportBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.011 * S, 0.0025 * S, 1, 2.6));
  const btnStartX = L.bayCenterX + L.vfdW * 0.5 + 0.008 * S;
  const btnSpacing = Math.min(0.028 * S, (L.bodyW * 0.5 - 0.028 * S - btnStartX) / 3.2);
  for (let bi = 0; bi < 4; bi++) {
    const bx = btnStartX + bi * btnSpacing;
    const btn = makeMesh(`transport_btn_${bi + 1}`, transportBtnGeo, bi === 3 ? matHardware : matSteel);
    btn.position.set(bx, L.vfdY - 0.004 * S, L.frontZ + 0.005 * S);
    chassisGroup.add(btn);
  }
  transportBtnGeo.dispose();

  const playGlowGeo = makeRoundedBox(0.020 * S, 0.004 * S, 0.006 * S, 0.001 * S, 1, 2.2);
  const playGlow = makeMesh('transport_play_led', playGlowGeo, matVfdGlow, false);
  playGlow.position.set(btnStartX, L.vfdY + 0.011 * S, L.frontZ + 0.004 * S);
  chassisGroup.add(playGlow);
  playGlowGeo.dispose();

  // 6. Articulated Rotary Jog/Shuttle Dial (Right Control Column)
  const jogPivot = markNamedPart(mountPivotAtLocal('jog_dial_pivot', animGroup, [L.rightColX, L.jogY, L.frontZ + 0.004 * S], {
    role: 'jog_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const jogOuterGeo = makeLatheProfile([
    [0, 0],
    [L.rJog, 0],
    [L.rJog, 0.014 * S],
    [L.rJog * 0.88, 0.020 * S],
    [L.rJog * 0.72, 0.020 * S],
    [L.rJog * 0.68, 0.024 * S],
    [0, 0.024 * S]
  ], 20);
  const jogMesh = markNamedPart(makeMesh('jog_shuttle_wheel', jogOuterGeo, matHardware));
  jogMesh.rotation.x = Math.PI * 0.5;
  jogPivot.add(jogMesh);
  jogOuterGeo.dispose();

  const jogDimple = makeMesh('jog_finger_dimple', new THREE.SphereGeometry(0.0055 * S, 8, 6), matFaceplate);
  jogDimple.position.set(L.rJog * 0.42, L.rJog * 0.25, 0.022 * S);
  jogPivot.add(jogDimple);

  // 7. Articulated Motorized Prismatic Disc Tray + 12-Inch Optical LaserDisc
  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [L.bayCenterX, L.trayY, L.frontZ - L.trayD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.maxTraySlide] },
    defaultOpenRatio: trayOpen
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'tray_slide_offset', { rot: [0, 0, 0], pos: [0, 0, trayOpen * L.maxTraySlide] });

  const trayBaseGeo = makeRecessedPanel(L.trayW, L.trayThick, L.trayD, 0.016 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' });
  const trayBase = markNamedPart(makeMesh('disc_tray_cradle', trayBaseGeo, matRubber));
  trayOffset.add(trayBase);
  trayBaseGeo.dispose();

  // Twin steel slide rails extending into chassis chamber
  const railGeo = makeRoundedBox(0.008 * S, 0.010 * S, L.trayD + 0.03 * S, 0.002 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`tray_slide_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matSteel);
    rail.position.set(sx * (L.trayW * 0.5 - 0.005 * S), 0, -0.015 * S);
    trayOffset.add(rail);
  }
  railGeo.dispose();

  // Tray Front Bezel Door (Seals Bay Flush When Closed)
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.006 * S, L.bayH - 0.006 * S, 0.014 * S, 0.004 * S, 2, L.smooth));
  const trayBezel = markNamedPart(makeMesh('tray_front_bezel', bezelGeo, matFaceplate));
  trayBezel.position.set(0, L.bayCenterY - L.trayY, L.trayD * 0.5 + 0.007 * S);
  trayOffset.add(trayBezel);
  bezelGeo.dispose();

  mountSurfaceDecal('tray_front_logo_decal', trayBezel, matTrayBadge, [L.trayW * 0.78, (L.bayH - 0.016 * S) * 0.72], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: trayOffset
  });

  // Turntable Spindle Hub
  const rSpindle = 0.022 * S;
  const spindleGeo = makeLatheProfile([
    [0, 0],
    [rSpindle * 1.45, 0],
    [rSpindle * 1.38, 0.004 * S],
    [rSpindle * 0.52, 0.006 * S],
    [rSpindle * 0.42, 0.012 * S],
    [0, 0.013 * S]
  ], 16);
  const spindleHub = markNamedPart(makeMesh('tray_spindle_hub', spindleGeo, matSteel));
  spindleHub.position.set(0, 0.001 * S, 0);
  trayOffset.add(spindleHub);
  spindleGeo.dispose();

  if (hasDiscLoaded) {
    const discThick = 0.0045 * S;
    const discGeo = makeLatheProfile([
      [0, 0],
      [L.rDisc * 0.985, 0],
      [L.rDisc, discThick * 0.45],
      [L.rDisc * 0.985, discThick],
      [rSpindle * 1.4, discThick],
      [rSpindle * 1.2, discThick * 1.35],
      [0, discThick * 1.35]
    ], 32);
    const discMesh = markNamedPart(makeMesh('laserdisc_platter_12in', discGeo, matDisc));
    discMesh.position.set(0, 0.004 * S, 0);
    trayOffset.add(discMesh);
    discGeo.dispose();

    const discDecalDia = L.rDisc * 2 * 0.92;
    mountSurfaceDecal('laserdisc_iridescent_face', discMesh, matDiscDecal, [discDecalDia, discDecalDia], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.002 * S,
      parent: trayOffset
    });

    const clampCap = makeMesh('laserdisc_center_ring', new THREE.TorusGeometry(rSpindle * 0.72, 0.0028 * S, 8, 16), matHardware);
    clampCap.rotation.x = Math.PI * 0.5;
    clampCap.position.set(0, 0.0105 * S, 0);
    trayOffset.add(clampCap);
  }

  // 8. Rear AV Terminal Panel, RCA Jacks & AC Inlet (Back-3/4 Polish)
  const rearBayW = L.bodyW * 0.42;
  const rearBayH = L.bodyH * 0.56;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, 0.012 * S, 0.007 * S, 0.006 * S, 0.0025 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_av_jack_panel', rearBayGeo, matChamber));
  rearBay.position.set(-L.bodyW * 0.16, L.bodyCenterY, L.rearZ - 0.002 * S);
  chassisGroup.add(rearBay);
  rearBayGeo.dispose();

  const rRca = 0.0085 * S;
  const rcaCollarGeo = makeLatheProfile([
    [0, 0],
    [rRca, 0],
    [rRca, 0.011 * S],
    [rRca * 0.75, 0.013 * S],
    [0, 0.013 * S]
  ], 12);
  const rcaCoreGeo = new THREE.CylinderGeometry(rRca * 0.46, rRca * 0.46, 0.015 * S, 10);
  const rcaSpecs = [
    { name: 'rca_video_out', dx: -0.048, mat: matRcaYellow },
    { name: 'rca_audio_l', dx: -0.016, mat: matRcaWhite },
    { name: 'rca_audio_r', dx: 0.016, mat: matRcaRed },
    { name: 'svideo_din', dx: 0.052, mat: matRubber }
  ];
  for (const spec of rcaSpecs) {
    const jx = -L.bodyW * 0.16 + spec.dx * S;
    const collar = makeMesh(`${spec.name}_collar`, rcaCollarGeo, matHardware);
    collar.rotation.x = -Math.PI * 0.5;
    collar.position.set(jx, L.bodyCenterY, L.rearZ - 0.005 * S);
    chassisGroup.add(collar);

    const core = makeMesh(`${spec.name}_core`, rcaCoreGeo, spec.mat);
    core.rotation.x = -Math.PI * 0.5;
    core.position.set(jx, L.bodyCenterY, L.rearZ - 0.006 * S);
    chassisGroup.add(core);
  }
  rcaCollarGeo.dispose();
  rcaCoreGeo.dispose();

  // Rear IEC AC Power Inlet + Rating Spec Decal
  const acInletGeo = makeRecessedPanel(0.048 * S, 0.032 * S, 0.012 * S, 0.005 * S, 0.007 * S, 0.002 * S, { upAxis: '-z' });
  const acInlet = markNamedPart(makeMesh('rear_ac_power_inlet', acInletGeo, matRubber));
  acInlet.position.set(L.bodyW * 0.30, L.bodyCenterY - 0.018 * S, L.rearZ - 0.002 * S);
  chassisGroup.add(acInlet);
  acInletGeo.dispose();

  const prongGeo = makeRoundedBox(0.004 * S, 0.010 * S, 0.008 * S, 0.001 * S, 1, 2.2);
  for (const px of [-0.010, 0.010]) {
    const prong = makeMesh(`rear_ac_prong_${px > 0 ? 'l' : 'r'}`, prongGeo, matHardware);
    prong.position.set(L.bodyW * 0.30 + px * S, L.bodyCenterY - 0.018 * S, L.rearZ - 0.004 * S);
    chassisGroup.add(prong);
  }
  prongGeo.dispose();

  mountSurfaceDecal('rear_model_rating_plate', rearBulk, matRearPlate, [0.11 * S, 0.038 * S], {
    face: '-z',
    offsetUV: [L.bodyW * 0.24, 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: chassisGroup
  });

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', trayOffset, [0, 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyTopY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.16, L.bodyCenterY, L.rearZ - 0.016 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(chassisGroup, {
    name: 'col_laserdisc_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(trayOffset, {
    name: 'col_laserdisc_tray',
    type: 'box',
    parentNode: trayOffset,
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