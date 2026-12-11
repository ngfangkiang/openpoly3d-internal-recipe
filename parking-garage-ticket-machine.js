// Asset: parking_garage_ticket_machine | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'parking_garage_ticket_machine',
  name: 'Parking Garage Ticket Machine',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_kiosk', 'openable_service_door', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['parking', 'garage', 'ticket', 'kiosk', 'signage', 'urban', 'civic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower recessed service bay behind hinged maintenance door for receipt roll or controller module',
    slot_1: 'Ticket dispenser output chute for dispensed parking ticket pickup',
    top_stack: 'Top mounting pad on kiosk roof for status beacon, camera dome, or parking sign topper'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_yellow',
      options: ['civic_yellow', 'metro_blue', 'slate_modern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.42,
      min: 1.18,
      max: 1.68,
      step: 0.05
    },
    hasRainHood: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Civic Yellow Entry Kiosk',
      values: { colorway: 'civic_yellow', accentColor: '', kioskHeight: 1.42, hasRainHood: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Indoor Terminal',
      values: { colorway: 'slate_modern', accentColor: '', kioskHeight: 1.20, hasRainHood: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Metro Plaza Kiosk',
      values: { colorway: 'metro_blue', accentColor: '', kioskHeight: 1.65, hasRainHood: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift Illuminated Kiosk',
      values: { colorway: 'civic_yellow', accentColor: '#00E5FF', kioskHeight: 1.45, hasRainHood: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Service Hoodless Kiosk',
      values: { colorway: 'metro_blue', accentColor: '#FF9E2C', kioskHeight: 1.52, hasRainHood: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'parking_barrier_boom_gate',
    'parking_pay_station_kiosk',
    'striped_concrete_bollard',
    'overhead_parking_level_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_yellow', 'metro_blue', 'slate_modern'], 'civic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskHeight = clamp(options.kioskHeight, 1.18, 1.68, 1.42);
  const hasRainHood = options.hasRainHood !== undefined ? Boolean(options.hasRainHood) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskHeight, hasRainHood, openAmount, nightMode, scale: scaleVal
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
    civic_yellow: { body: '#E5A924', trim: '#2E343D', metal: '#B8C4D0', plinth: '#7A828E', glow: '#39D98A', screen: '#00E5FF', signBg: '#1D5FD6' },
    metro_blue:   { body: '#2F6FD6', trim: '#262C36', metal: '#C2CDD8', plinth: '#737B87', glow: '#39D98A', screen: '#4FD1FF', signBg: '#1B4FA8' },
    slate_modern: { body: '#525B68', trim: '#252A32', metal: '#BFCAD6', plinth: '#6E7682', glow: '#00E5FF', screen: '#39D98A', signBg: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);
  const screenHex = resolveHex(accentColor, pal.screen);

  const S = scaleVal;
  const plinthW = 0.62 * S;
  const plinthH = 0.11 * S;
  const plinthD = 0.56 * S;
  const flangeH = 0.024 * S;
  const bodyW = 0.44 * S;
  const bodyD = 0.36 * S;
  const totalH = kioskHeight * S;
  const bodyBaseY = plinthH + flangeH;
  const colTotalH = Math.max(0.88 * S, totalH - bodyBaseY);
  const lowerH = colTotalH * 0.49;
  const upperH = colTotalH - lowerH;
  const lowerCenterY = bodyBaseY + lowerH * 0.5;
  const midSeamY = bodyBaseY + lowerH;
  const upperCenterY = midSeamY + upperH * 0.5;
  const topY = midSeamY + upperH;
  const serviceWall = 0.044 * S;
  const serviceRecessD = bodyD * 0.62;
  const doorW = bodyW - serviceWall * 1.15;
  const doorH = lowerH - serviceWall * 1.15;
  const doorT = 0.024 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = bodyD * 0.5 + 0.008 * S;
  const fasciaW = bodyW * 0.84;
  const fasciaH = upperH * 0.78;
  const fasciaD = 0.042 * S;
  const fasciaZ = bodyD * 0.5 + 0.008 * S;
  const fasciaCenterY = upperCenterY - upperH * 0.02;
  const ticketSlotY = fasciaCenterY - fasciaH * 0.32;
  const ticketSlideMax = 0.072 * S;
  const rBolt = 0.011 * S;
  const rButton = 0.036 * S;
  const rPipe = 0.018 * S;
  const rSpindle = 0.012 * S;
  const rBeacon = 0.048 * S;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, flangeH, bodyW, bodyD, totalH, bodyBaseY,
    colTotalH, lowerH, upperH, lowerCenterY, midSeamY, upperCenterY, topY,
    serviceWall, serviceRecessD, doorW, doorH, doorT, doorHingeX, doorHingeZ,
    fasciaW, fasciaH, fasciaD, fasciaZ, fasciaCenterY, ticketSlotY, ticketSlideMax,
    rBolt, rButton, rPipe, rSpindle, rBeacon, smoothness, hasRainHood
  });

  const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_kiosk_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.18
  });
  const matMetal = makeMat('mat_kiosk_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPlinth = makeMat('mat_kiosk_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matRubber = makeMat('mat_kiosk_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#A9E2F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.28, depthWrite: false
  });
  const matGlow = makeMat('mat_kiosk_button_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matHelpRed = makeMat('mat_kiosk_help_red', 'emissive_core', {
    color: '#E04343', roughness: 0.22, metalness: 0.06,
    emissive: '#FF3B3B', emissiveIntensity: nightMode ? 0.95 : 0.12,
    dayEmissive: '#FF3B3B', dayEmissiveIntensity: 0.12,
    nightEmissive: '#FF3B3B', nightEmissiveIntensity: 0.95
  });
  const matPaper = makeMat('mat_kiosk_paper', 'cloth_accent', {
    color: '#F6F4EC', roughness: 0.86, metalness: 0.0
  });
  const matPcb = makeMat('mat_kiosk_pcb', 'secondary_trim', {
    color: '#256B45', roughness: 0.48, metalness: 0.24
  });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1A2C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#15385C';
    ctx2d.fillRect(14, 14, w - 28, 52);
    ctx2d.fillStyle = '#4FD1FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PARKING ENTRY', w * 0.5, 49, w - 48);
    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PRESS FOR TICKET', w * 0.5, 114, w - 48);
    ctx2d.fillStyle = '#8FB7D4';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('RATE: $3.00 / HR · TAP OR PUSH', w * 0.5, 152, w - 48);
    ctx2d.fillStyle = '#143326';
    ctx2d.fillRect(28, 178, w - 56, 48);
    ctx2d.strokeStyle = '#39D98A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 178, w - 56, 48);
    ctx2d.fillStyle = '#39D98A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('LANE OPEN · READY', w * 0.5, 210, w - 72);
  }, {
    width: 512, height: 256, roughness: 0.20, metalness: 0.06, transparent: false,
    emissive: screenHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: screenHex, dayEmissiveIntensity: 0.32,
    nightEmissive: screenHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matNfcDecal = makeCanvasDecal('mat_kiosk_nfc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#161B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4FD1FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    const cx = w * 0.44;
    const cy = h * 0.45;
    for (const rArc of [18, 32, 46]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rArc, -0.75, 0.75);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP CARD', w * 0.5, h - 22, w - 28);
  }, {
    width: 192, height: 144, roughness: 0.24, metalness: 0.08, transparent: false,
    emissive: screenHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: screenHex, dayEmissiveIntensity: 0.22,
    nightEmissive: screenHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_kiosk_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5A924';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1F2329';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 24, h);
      ctx2d.lineTo(x + 24 + h * 0.7, 0);
      ctx2d.lineTo(x + h * 0.7, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 64, roughness: 0.62, metalness: 0.04, transparent: false });

  const matServiceDecal = makeCanvasDecal('mat_kiosk_service_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SERVICE ACCESS', w * 0.5, 42, w - 32);
    ctx2d.fillStyle = '#D0D8E2';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('AUTHORIZED TECH ONLY', w * 0.5, 72, w - 32);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.14, transparent: false });

  const matTopperDecal = makeCanvasDecal('mat_kiosk_topper_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 148px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('P', w * 0.5, 166, w - 64);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('TICKETS', w * 0.5, 214, w - 64);
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.06, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.14,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  const matTicketDecal = makeCanvasDecal('mat_kiosk_ticket_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF8F0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D5FD6';
    ctx2d.fillRect(0, 0, w, 24);
    ctx2d.fillStyle = '#1C2026';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PARK TICKET', w * 0.5, 48, w - 16);
    for (let bx = 18; bx < w - 18; bx += 7) {
      ctx2d.fillRect(bx, 62, (bx % 14 === 0) ? 4 : 2, 46);
    }
  }, { width: 128, height: 128, roughness: 0.84, metalness: 0.0, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    const sHex = rHex(applied.accentColor, p.screen);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_trim) matByName.mat_kiosk_trim.color.set(p.trim);
    if (matByName.mat_kiosk_metal) matByName.mat_kiosk_metal.color.set(p.metal);
    if (matByName.mat_kiosk_plinth) matByName.mat_kiosk_plinth.color.set(p.plinth);
    if (matByName.mat_kiosk_button_glow) {
      matByName.mat_kiosk_button_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kiosk_button_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_kiosk_button_glow, gHex, 1.35);
    }
    if (matByName.mat_kiosk_help_red) {
      setDayEmissive(matByName.mat_kiosk_help_red, '#FF3B3B', 0.12);
      setNightEmissive(matByName.mat_kiosk_help_red, '#FF3B3B', 0.95);
    }
    if (matByName.mat_kiosk_screen_decal) {
      setDayEmissive(matByName.mat_kiosk_screen_decal, sHex, 0.32);
      setNightEmissive(matByName.mat_kiosk_screen_decal, sHex, 1.15);
    }
    if (matByName.mat_kiosk_nfc_decal) {
      setDayEmissive(matByName.mat_kiosk_nfc_decal, sHex, 0.22);
      setNightEmissive(matByName.mat_kiosk_nfc_decal, sHex, 0.95);
    }
    if (matByName.mat_kiosk_topper_decal) {
      setDayEmissive(matByName.mat_kiosk_topper_decal, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_kiosk_topper_decal, '#FFFFFF', 0.85);
    }
  });

  // 1. Concrete Island Plinth & Anchor Base Flange
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.smoothness, 0.94));
  const plinthMesh = markNamedPart(makeMesh('kiosk_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  mountSurfaceDecal('kiosk_plinth_hazard', plinthMesh, matHazardDecal, [L.plinthW * 0.82, L.plinthH * 0.48], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.07 * S, L.flangeH, L.bodyD + 0.07 * S, 0.008 * S, 1, 2.8));
  const flangeMesh = markNamedPart(makeMesh('kiosk_base_flange', flangeGeo, matTrim));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`kiosk_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), L.bodyBaseY + 0.006 * S, sz * (L.bodyD * 0.5 + 0.016 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Lower Hollow Service Column & Interior Mechanisms
  const lowerGeo = makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, L.serviceWall, L.serviceRecessD, 0.014 * S, { upAxis: '+z' });
  const lowerMesh = markNamedPart(makeMesh('kiosk_lower_column', lowerGeo, matBody));
  lowerMesh.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const shelfGeo = makeRoundedBox(L.bodyW - L.serviceWall * 2.2, 0.016 * S, L.serviceRecessD * 0.78, 0.004 * S, 1, 2.8);
  const serviceShelf = makeMesh('service_bay_shelf', shelfGeo, matTrim);
  serviceShelf.position.set(0, L.lowerCenterY - L.lowerH * 0.04, L.bodyD * 0.5 - L.serviceRecessD * 0.52);
  animGroup.add(serviceShelf);
  shelfGeo.dispose();

  const rollGeo = makeLatheProfile([
    [0, -0.055 * S], [0.068 * S, -0.055 * S], [0.068 * S, 0.055 * S], [0, 0.055 * S]
  ], 16);
  const paperRoll = markNamedPart(makeMesh('service_receipt_roll', rollGeo, matPaper));
  paperRoll.rotation.z = Math.PI * 0.5;
  paperRoll.position.set(-0.04 * S, L.lowerCenterY + L.lowerH * 0.14, L.bodyD * 0.5 - L.serviceRecessD * 0.48);
  animGroup.add(paperRoll);
  rollGeo.dispose();

  const spindleGeo = new THREE.CylinderGeometry(L.rSpindle, L.rSpindle, 0.16 * S, 8);
  const spindle = makeMesh('service_roll_spindle', spindleGeo, matMetal);
  spindle.rotation.z = Math.PI * 0.5;
  spindle.position.set(-0.04 * S, L.lowerCenterY + L.lowerH * 0.14, L.bodyD * 0.5 - L.serviceRecessD * 0.48);
  animGroup.add(spindle);
  spindleGeo.dispose();

  const pcbGeo = makeRoundedBox(0.11 * S, 0.13 * S, 0.014 * S, 0.004 * S, 1, 2.8);
  const pcb = makeMesh('service_controller_pcb', pcbGeo, matPcb);
  pcb.position.set(0.08 * S, L.lowerCenterY + L.lowerH * 0.14, L.bodyD * 0.5 - L.serviceRecessD + 0.022 * S);
  animGroup.add(pcb);
  pcbGeo.dispose();

  const hopperGeo = makeRoundedBox(0.18 * S, 0.11 * S, 0.14 * S, 0.008 * S, 1, 2.8);
  const hopper = makeMesh('service_cash_hopper', hopperGeo, matMetal);
  hopper.position.set(0, L.lowerCenterY - L.lowerH * 0.24, L.bodyD * 0.5 - L.serviceRecessD * 0.48);
  animGroup.add(hopper);
  hopperGeo.dispose();

  // 3. Hinged Front Service Access Door (Zeroed Rest Pose)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.lowerCenterY, L.doorHingeZ], {
    role: 'service_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.008 * S, 1, 2.6));
  const doorMesh = markNamedPart(makeMesh('kiosk_service_door', doorGeo, matBody));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorT * 0.5);
  doorLOffset.add(doorMesh);
  doorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.082 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const doorLatch = makeMesh('service_door_latch', latchGeo, matTrim);
  doorLatch.position.set(L.doorW - 0.036 * S, 0.02 * S, L.doorT + 0.006 * S);
  doorLOffset.add(doorLatch);
  latchGeo.dispose();

  const lockCylGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 10);
  const doorLock = makeMesh('service_door_lock', lockCylGeo, matMetal);
  doorLock.rotation.x = Math.PI * 0.5;
  doorLock.position.set(L.doorW - 0.036 * S, 0.036 * S, L.doorT + 0.014 * S);
  doorLOffset.add(doorLock);
  lockCylGeo.dispose();

  mountSurfaceDecal('service_door_badge', doorMesh, matServiceDecal, [L.doorW * 0.62, L.doorH * 0.24], {
    face: '+z',
    offsetUV: [0, -L.doorH * 0.14],
    surfaceOffset: 0.0045 * S,
    parent: doorLOffset
  });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.052 * S, 8);
  for (const hy of [-L.doorH * 0.30, L.doorH * 0.30]) {
    const knuckle = makeMesh(`service_hinge_knuckle_${hy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(L.doorHingeX, L.lowerCenterY + hy, L.doorHingeZ + 0.004 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 4. Mid Waist Collar & Upper Sculpted Kiosk Head
  const waistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.026 * S, 0.032 * S, L.bodyD + 0.026 * S, 0.009 * S, 1, 2.8));
  const waistCollar = markNamedPart(makeMesh('kiosk_waist_collar', waistGeo, matTrim));
  waistCollar.position.set(0, L.midSeamY, 0);
  animGroup.add(waistCollar);
  waistGeo.dispose();

  const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, L.upperH, L.bodyD + 0.018 * S, 0.022 * S, 2, L.smoothness, 0.94));
  const upperMesh = markNamedPart(makeMesh('kiosk_upper_housing', upperGeo, matBody));
  upperMesh.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  // 5. Recessed Front Control Fascia (+Z)
  const fasciaGeo = makeRecessedPanel(L.fasciaW, L.fasciaH, L.fasciaD, 0.024 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const fasciaMesh = markNamedPart(makeMesh('kiosk_control_fascia', fasciaGeo, matTrim));
  fasciaMesh.position.set(0, L.fasciaCenterY, L.fasciaZ);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  // LCD Screen Bezel, Illuminated Display & Protective Glass
  const screenW = L.fasciaW * 0.78;
  const screenH = L.fasciaH * 0.31;
  const screenY = L.fasciaCenterY + L.fasciaH * 0.25;
  const screenBackZ = L.fasciaZ + L.fasciaD * 0.5 - 0.012 * S;

  const screenPlateGeo = makeRoundedBox(screenW, screenH, 0.012 * S, 0.004 * S, 1, 2.8);
  const screenPlate = markNamedPart(makeMesh('kiosk_lcd_backing', screenPlateGeo, matTrim));
  screenPlate.position.set(0, screenY, screenBackZ);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('kiosk_lcd_display', screenPlate, matScreenDecal, [screenW * 0.92, screenH * 0.88], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenW * 0.96, screenH * 0.92, 0.006 * S, 0.003 * S, 1, 2.6);
  const screenGlass = makeMesh('kiosk_lcd_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, screenY, screenBackZ + 0.014 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // High-Contrast Illuminated Ticket Push Button + Collar
  const btnX = -L.fasciaW * 0.21;
  const btnY = L.fasciaCenterY - L.fasciaH * 0.05;
  const btnCollarGeo = makeLatheProfile([
    [0, 0], [L.rButton * 1.28, 0], [L.rButton * 1.18, 0.018 * S], [L.rButton * 0.98, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const btnCollar = markNamedPart(makeMesh('kiosk_button_collar', btnCollarGeo, matMetal));
  btnCollar.rotation.x = Math.PI * 0.5;
  btnCollar.position.set(btnX, btnY, screenBackZ + 0.004 * S);
  animGroup.add(btnCollar);
  btnCollarGeo.dispose();

  const btnCapGeo = makeLatheProfile([
    [0, 0], [L.rButton * 0.92, 0], [L.rButton * 0.92, 0.022 * S], [L.rButton * 0.72, 0.032 * S], [0, 0.035 * S]
  ], 16);
  const btnCap = markNamedPart(makeMesh('kiosk_ticket_button', btnCapGeo, matGlow, false));
  btnCap.rotation.x = Math.PI * 0.5;
  btnCap.position.set(btnX, btnY, screenBackZ + 0.008 * S);
  animGroup.add(btnCap);
  btnCapGeo.dispose();

  // Contactless NFC Card Tap Pad
  const nfcW = L.fasciaW * 0.36;
  const nfcH = L.fasciaH * 0.22;
  const nfcX = L.fasciaW * 0.21;
  const nfcPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(nfcW, nfcH, 0.020 * S, 0.006 * S, 1, 2.8));
  const nfcPad = markNamedPart(makeMesh('kiosk_nfc_reader', nfcPadGeo, matTrim));
  nfcPad.position.set(nfcX, btnY, screenBackZ + 0.010 * S);
  animGroup.add(nfcPad);
  nfcPadGeo.dispose();

  mountSurfaceDecal('kiosk_nfc_icon', nfcPad, matNfcDecal, [nfcW * 0.86, nfcH * 0.84], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Intercom Speaker Slats & Emergency Help Button
  const helpX = L.fasciaW * 0.26;
  const helpY = L.ticketSlotY;
  const helpBtnGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.018 * S, 12);
  const helpBtn = makeMesh('kiosk_help_button', helpBtnGeo, matHelpRed, false);
  helpBtn.rotation.x = Math.PI * 0.5;
  helpBtn.position.set(helpX, helpY, screenBackZ + 0.012 * S);
  animGroup.add(helpBtn);
  helpBtnGeo.dispose();

  const grilleBarGeo = makeRoundedBox(0.072 * S, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let gi = 0; gi < 3; gi++) {
    const gBar = makeMesh(`kiosk_intercom_slat_${gi + 1}`, grilleBarGeo, matMetal);
    gBar.position.set(helpX - 0.068 * S, helpY + (gi - 1) * 0.015 * S, screenBackZ + 0.008 * S);
    animGroup.add(gBar);
  }
  grilleBarGeo.dispose();

  // Ticket Dispenser Chute & Prismatic Sliding Ticket
  const chuteX = -L.fasciaW * 0.16;
  const chuteGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.13 * S, 0.056 * S, 0.032 * S, 0.012 * S, 0.022 * S, 0.005 * S, { upAxis: '+z' }));
  const chuteMesh = markNamedPart(makeMesh('kiosk_ticket_chute', chuteGeo, matMetal));
  chuteMesh.position.set(chuteX, L.ticketSlotY, screenBackZ + 0.014 * S);
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  const ticketPivot = markNamedPart(mountPivotAtLocal('ticket_slide_pivot', animGroup, [chuteX, L.ticketSlotY, screenBackZ + 0.016 * S], {
    role: 'ticket_dispenser_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.ticketSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const ticketSlideOffset = makeOffsetGroup(ticketPivot, 'ticket_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.ticketSlideMax]
  });

  const ticketGeo = makeRoundedBox(0.068 * S, 0.004 * S, 0.088 * S, 0.001 * S, 1, 2.2);
  const ticketMesh = markNamedPart(makeMesh('kiosk_dispensed_ticket', ticketGeo, matPaper));
  ticketMesh.position.set(0, 0, -0.024 * S);
  ticketSlideOffset.add(ticketMesh);
  ticketGeo.dispose();

  mountSurfaceDecal('kiosk_ticket_print', ticketMesh, matTicketDecal, [0.060 * S, 0.076 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.003 * S,
    parent: ticketSlideOffset
  });

  // 6. Conditional Rain Hood & Illuminated "P" Topper vs Low-Profile Roof Cap
  let topSocketY = L.topY + 0.032 * S;
  if (hasRainHood) {
    const hoodPts = [
      [-L.bodyD * 0.48, 0],
      [L.bodyD * 0.52 + 0.16 * S, 0],
      [L.bodyD * 0.52 + 0.14 * S, 0.048 * S],
      [L.bodyD * 0.40, 0.072 * S],
      [-L.bodyD * 0.48, 0.072 * S]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.bodyW + 0.064 * S, 0.010 * S, {
      axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const hoodMesh = markNamedPart(makeMesh('kiosk_rain_hood', hoodGeo, matTrim));
    hoodMesh.position.set(0, L.topY - 0.010 * S, 0);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const cheekPts = [
      [L.bodyD * 0.42, -0.14 * S],
      [L.bodyD * 0.52 + 0.14 * S, -0.02 * S],
      [L.bodyD * 0.52 + 0.14 * S, 0.014 * S],
      [L.bodyD * 0.42, 0.014 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.018 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`kiosk_hood_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
      cheek.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), L.topY - 0.008 * S, 0);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.bodyW * 0.78, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
    const ledStrip = makeMesh('kiosk_hood_led_strip', ledStripGeo, matGlow, false);
    ledStrip.position.set(0, L.topY - 0.014 * S, L.bodyD * 0.52 + 0.11 * S);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.036 * S, 0.044 * S, 0.068 * S, 12);
    const topperNeck = makeMesh('kiosk_topper_neck', neckGeo, matMetal);
    topperNeck.position.set(0, L.topY + 0.088 * S, 0);
    animGroup.add(topperNeck);
    neckGeo.dispose();

    const topperW = 0.28 * S;
    const topperH = 0.26 * S;
    const topperD = 0.068 * S;
    const topperY = L.topY + 0.118 * S + topperH * 0.5;
    const topperGeo = bakeConvexEdgeHighlight(makeRoundedBox(topperW, topperH, topperD, 0.018 * S, 2, 2.5));
    const topperMesh = markNamedPart(makeMesh('kiosk_p_sign_topper', topperGeo, matTrim));
    topperMesh.position.set(0, topperY, 0);
    animGroup.add(topperMesh);
    topperGeo.dispose();

    mountSurfaceDecal('kiosk_topper_front', topperMesh, matTopperDecal, [topperW * 0.84, topperH * 0.84], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('kiosk_topper_back', topperMesh, matTopperDecal, [topperW * 0.84, topperH * 0.84], {
      face: '-z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    topSocketY = topperY + topperH * 0.5;
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.028 * S, 0.036 * S, L.bodyD + 0.032 * S, 0.012 * S, 2, 2.5));
    const roofCap = markNamedPart(makeMesh('kiosk_flat_roof_cap', capGeo, matTrim));
    roofCap.position.set(0, L.topY + 0.012 * S, 0);
    animGroup.add(roofCap);
    capGeo.dispose();

    const beaconBaseGeo = new THREE.CylinderGeometry(L.rBeacon * 1.15, L.rBeacon * 1.25, 0.026 * S, 14);
    const beaconBase = makeMesh('kiosk_beacon_collar', beaconBaseGeo, matMetal);
    beaconBase.position.set(0, L.topY + 0.040 * S, 0);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.036 * S], [L.rBeacon * 0.72, 0.062 * S], [0, 0.072 * S]
    ], 16);
    const beaconDome = markNamedPart(makeMesh('kiosk_status_beacon', beaconDomeGeo, matGlow, false));
    beaconDome.position.set(0, L.topY + 0.050 * S, 0);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();
    topSocketY = L.topY + 0.122 * S;
  }

  // 7. Rear Service Louvers, Power Conduit & Side Guard Rails (back_34 & top_down polish)
  const ventGeo = makeRecessedPanel(L.bodyW * 0.68, L.upperH * 0.42, 0.028 * S, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('kiosk_rear_vent_panel', ventGeo, matTrim));
  rearVent.position.set(0, L.upperCenterY, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearVent);
  ventGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.56, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    const lv = makeMesh(`kiosk_rear_louver_${li + 1}`, louverGeo, matMetal);
    lv.position.set(0, L.upperCenterY + (li - 1.5) * 0.044 * S, -L.bodyD * 0.5 - 0.010 * S);
    lv.rotation.x = 0.28;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.048 * S, 0.008 * S, 1, 2.6));
  const jbox = markNamedPart(makeMesh('kiosk_rear_junction_box', jboxGeo, matTrim));
  jbox.position.set(0.08 * S, L.lowerCenterY - 0.06 * S, -L.bodyD * 0.5 - 0.020 * S);
  animGroup.add(jbox);
  jboxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0.08 * S, L.lowerCenterY - 0.11 * S, -L.bodyD * 0.5 - 0.024 * S],
    [0.08 * S, L.bodyBaseY + 0.06 * S, -L.bodyD * 0.5 - 0.048 * S],
    [0.08 * S, L.plinthH - 0.012 * S, -L.bodyD * 0.5 - 0.036 * S]
  ], 0.014 * S, 10, 8, { profile: 'round' });
  const conduit = makeMesh('kiosk_power_conduit', conduitGeo, matRubber);
  animGroup.add(conduit);
  conduitGeo.dispose();

  // Side Protective Steel U-Bumper Rails mounted on the concrete plinth flanks
  for (const sx of [-1, 1]) {
    const railX = sx * (L.bodyW * 0.5 + 0.056 * S);
    const railGeo = makeTaperedTube([
      [railX, L.plinthH - 0.010 * S, -L.bodyD * 0.36],
      [railX, L.plinthH + 0.24 * S, -L.bodyD * 0.36],
      [railX, L.plinthH + 0.27 * S, -L.bodyD * 0.28],
      [railX, L.plinthH + 0.27 * S, L.bodyD * 0.28],
      [railX, L.plinthH + 0.24 * S, L.bodyD * 0.36],
      [railX, L.plinthH - 0.010 * S, L.bodyD * 0.36]
    ], L.rPipe, 16, 8, { profile: 'round' });
    const rail = markNamedPart(makeMesh(`kiosk_guard_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal));
    animGroup.add(rail);
    railGeo.dispose();

    makeStrutBetween(`kiosk_rail_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.bodyW * 0.5 - 0.010 * S), L.plinthH + 0.20 * S, 0],
      [railX, L.plinthH + 0.20 * S, 0],
      0.012 * S, matTrim, { embed: 0.010 * S, parent: animGroup });
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.lowerCenterY, L.bodyD * 0.5 - L.serviceRecessD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', ticketSlideOffset, [0, 0.008 * S, 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ticket_machine_body',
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