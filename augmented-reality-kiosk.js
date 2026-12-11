// Asset: augmented_reality_kiosk | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'augmented_reality_kiosk',
  name: 'Augmented Reality Kiosk',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'interactive_display',
    'holographic_emitter',
    'night_illuminated',
    'customizable_colorway'
  ],
  sceneTags: ['kiosk', 'augmented_reality', 'ar', 'signage', 'smart_city', 'hologram', 'tech', 'wayfinding'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front angled touch console deck for NFC card, badge, or handheld prop',
    interior_socket: 'Center of the AR projection stage for custom holographic preview meshes or status VFX',
    top_stack: 'Upper crown mount for signage toppers, antennas, or beacon VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_pearl',
      options: ['civic_pearl', 'obsidian_cyber', 'solar_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 2.10,
      max: 2.90,
      step: 0.05
    },
    hasOverheadCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHologramStage: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Smart City AR Kiosk',
      values: {
        colorway: 'civic_pearl',
        accentColor: '',
        kioskHeight: 2.45,
        hasOverheadCanopy: true,
        hasHologramStage: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Wayfinding Totem',
      values: {
        colorway: 'solar_titanium',
        accentColor: '',
        kioskHeight: 2.10,
        hasOverheadCanopy: false,
        hasHologramStage: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Expo AR Pavilion',
      values: {
        colorway: 'obsidian_cyber',
        accentColor: '#FF3B6B',
        kioskHeight: 2.90,
        hasOverheadCanopy: true,
        hasHologramStage: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Plaza AR Beacon',
      values: {
        colorway: 'obsidian_cyber',
        accentColor: '#00E5FF',
        kioskHeight: 2.55,
        hasOverheadCanopy: true,
        hasHologramStage: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open-Air Holo Pedestal',
      values: {
        colorway: 'civic_pearl',
        accentColor: '#FF9E2C',
        kioskHeight: 2.25,
        hasOverheadCanopy: false,
        hasHologramStage: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'smart_wayfinding_pylon',
    'holographic_directory_table',
    'solar_bus_shelter_sign',
    'nfc_transit_ticket_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_pearl', 'obsidian_cyber', 'solar_titanium'], 'civic_pearl');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskHeight = clamp(options.kioskHeight, 2.10, 2.90, 2.45);
  const hasOverheadCanopy = options.hasOverheadCanopy !== undefined ? Boolean(options.hasOverheadCanopy) : true;
  const hasHologramStage = options.hasHologramStage !== undefined ? Boolean(options.hasHologramStage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskHeight, hasOverheadCanopy, hasHologramStage, nightMode, scale: scaleVal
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
    civic_pearl: {
      shell: '#E8EEF4',
      frame: '#343C48',
      metal: '#B8C4D0',
      base: '#525964',
      accent: '#00E5FF',
      glass: '#8FD3F4'
    },
    obsidian_cyber: {
      shell: '#2B313C',
      frame: '#1C212A',
      metal: '#8A96A6',
      base: '#3A414A',
      accent: '#FF3B6B',
      glass: '#7EC8F2'
    },
    solar_titanium: {
      shell: '#D8CFC2',
      frame: '#3F4650',
      metal: '#D4A24C',
      base: '#5C616B',
      accent: '#FF9E2C',
      glass: '#9AD8F6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_pearl;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalH = kioskHeight * S;
  const plinthW = 1.06 * S;
  const plinthH = 0.085 * S;
  const plinthD = 0.76 * S;
  const collarH = 0.048 * S;
  const deckTopY = plinthH + collarH - 0.008 * S;

  const bodyW = 0.80 * S;
  const bodyD = 0.28 * S;
  const bodyZ = -0.06 * S;
  const bodyH = totalH - deckTopY - (hasOverheadCanopy ? 0.16 * S : 0.06 * S);
  const bodyTopY = deckTopY + bodyH - 0.02 * S;
  const bodyFrontZ = bodyZ + bodyD * 0.5;
  const bodyBackZ = bodyZ - bodyD * 0.5;

  const dispW = 0.68 * S;
  const dispH = Math.min(0.96 * S, bodyH * 0.46);
  const dispD = 0.056 * S;
  const dispRecess = 0.026 * S;
  const dispBorder = 0.042 * S;
  const dispCenterY = deckTopY + bodyH * 0.62;
  const dispCenterZ = bodyFrontZ + dispD * 0.5 - 0.014 * S;

  const consoleY = deckTopY + 0.80 * S;
  const consoleW = 0.64 * S;
  const consoleH = 0.064 * S;
  const consoleD = 0.34 * S;
  const consoleZ = bodyFrontZ + consoleD * 0.5 - 0.03 * S;
  const consoleTiltX = 0.18;

  const holoY = consoleY + 0.24 * S;
  const holoZ = consoleZ + 0.03 * S;

  const canopyY = bodyTopY + 0.07 * S;
  const canopyW = bodyW + 0.16 * S;
  const canopyH = 0.072 * S;
  const canopyD = 0.64 * S;
  const canopyZ = bodyZ + 0.17 * S;

  const L = strictLayout({
    S, totalH, plinthW, plinthH, plinthD, collarH, deckTopY,
    bodyW, bodyD, bodyZ, bodyH, bodyTopY, bodyFrontZ, bodyBackZ,
    dispW, dispH, dispD, dispRecess, dispBorder, dispCenterY, dispCenterZ,
    consoleY, consoleW, consoleH, consoleD, consoleZ, consoleTiltX,
    holoY, holoZ,
    canopyY, canopyW, canopyH, canopyD, canopyZ,
    hasOverheadCanopy, hasHologramStage
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matShell = makeMat('mat_kiosk_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.42,
    metalness: 0.12,
    hdrMetalness: 0.34,
    microTexture: true,
    microKind: 'panel_lines',
    normalScale: 0.22
  });
  const matFrame = makeMat('mat_kiosk_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.76,
    metalness: 0.08,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.25
  });
  const matMetal = makeMat('mat_kiosk_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.18
  });
  const matBase = makeMat('mat_kiosk_base', 'stone_mineral', {
    color: pal.base,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.30
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matAccent = makeMat('mat_kiosk_accent', 'emissive_core', {
    color: accentHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matHolo = makeMat('mat_kiosk_holo', 'emissive_core', {
    color: accentHex,
    roughness: 0.12,
    metalness: 0.06,
    transparent: true,
    opacity: 0.76,
    depthWrite: false,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_ui', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#091829');
    grad.addColorStop(0.55, '#0F2A44');
    grad.addColorStop(1, '#081320');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.24)';
    ctx2d.lineWidth = 2;
    for (let x = 32; x < w; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 24);
      ctx2d.lineTo(x, h - 24);
      ctx2d.stroke();
    }
    for (let y = 32; y < h; y += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(24, y);
      ctx2d.lineTo(w - 24, y);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(36, 40, w - 72, 46);
    ctx2d.fillStyle = '#06131F';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AR SMART WAYFINDER', w * 0.5, 63, w - 96);

    ctx2d.strokeStyle = '#38F2FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.45, 96, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.45, 62, 0.3, Math.PI * 1.65);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.45, 14, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = 'rgba(0, 229, 255, 0.16)';
    ctx2d.fillRect(38, h - 148, w - 76, 44);
    ctx2d.fillRect(38, h - 92, (w - 92) * 0.5, 44);
    ctx2d.fillRect(54 + (w - 92) * 0.5, h - 92, (w - 92) * 0.5, 44);

    ctx2d.fillStyle = '#E6F9FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('SCAN QR OR TAP NFC PAD', w * 0.5, h - 126, w - 100);
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.fillText('3D MAP', 38 + (w - 92) * 0.25, h - 70, (w - 110) * 0.5);
    ctx2d.fillText('AR GUIDE', 54 + (w - 92) * 0.75, h - 70, (w - 110) * 0.5);
  }, {
    width: 512,
    height: 512,
    transparent: false,
    roughness: 0.24,
    metalness: 0.05,
    emissive: '#B8F6FF',
    emissiveIntensity: nightMode ? 1.05 : 0.22,
    dayEmissive: '#B8F6FF',
    dayEmissiveIntensity: 0.22,
    nightEmissive: '#B8F6FF',
    nightEmissiveIntensity: 1.05
  });

  const matConsoleDecal = makeCanvasDecal('mat_kiosk_nfc_pad', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.24, h * 0.5, 22, -0.7, 0.7);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.24, h * 0.5, 34, -0.7, 0.7);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DFF8FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NFC · AR SYNC', w * 0.40, h * 0.5, w * 0.52);
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.34,
    metalness: 0.08,
    emissive: '#7CEEFF',
    emissiveIntensity: nightMode ? 0.75 : 0.14,
    dayEmissive: '#7CEEFF',
    dayEmissiveIntensity: 0.14,
    nightEmissive: '#7CEEFF',
    nightEmissiveIntensity: 0.75
  });

  const matBackDecal = makeCanvasDecal('mat_kiosk_back_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242B35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8FA0B5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6EEF7';
    ctx2d.fillRect(24, 24, 68, 68);
    ctx2d.fillStyle = '#18202A';
    ctx2d.fillRect(32, 32, 20, 20);
    ctx2d.fillRect(64, 32, 20, 20);
    ctx2d.fillRect(32, 64, 20, 20);
    ctx2d.fillRect(58, 58, 12, 12);
    ctx2d.fillStyle = '#D4E0EE';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AR-NODE V4', 106, 44, w - 122);
    ctx2d.font = '14px sans-serif';
    ctx2d.fillStyle = '#9FB0C4';
    ctx2d.fillText('OPTICAL UNIT', 106, 72, w - 122);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(24, h - 38, w - 48, 14);
  }, {
    width: 256,
    height: 160,
    transparent: false,
    roughness: 0.46,
    metalness: 0.18
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_pearl;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_kiosk_shell) matByName.mat_kiosk_shell.color.set(p.shell);
    if (matByName.mat_kiosk_frame) matByName.mat_kiosk_frame.color.set(p.frame);
    if (matByName.mat_kiosk_metal) matByName.mat_kiosk_metal.color.set(p.metal);
    if (matByName.mat_kiosk_base) matByName.mat_kiosk_base.color.set(p.base);
    if (matByName.mat_kiosk_glass) matByName.mat_kiosk_glass.color.set(p.glass);
    if (matByName.mat_kiosk_accent) {
      matByName.mat_kiosk_accent.color.set(aHex);
      setDayEmissive(matByName.mat_kiosk_accent, aHex, 0.22);
      setNightEmissive(matByName.mat_kiosk_accent, aHex, 1.45);
    }
    if (matByName.mat_kiosk_holo) {
      matByName.mat_kiosk_holo.color.set(aHex);
      setDayEmissive(matByName.mat_kiosk_holo, aHex, 0.42);
      setNightEmissive(matByName.mat_kiosk_holo, aHex, 1.55);
    }
    if (matByName.mat_kiosk_screen_ui) {
      setDayEmissive(matByName.mat_kiosk_screen_ui, '#B8F6FF', 0.22);
      setNightEmissive(matByName.mat_kiosk_screen_ui, '#B8F6FF', 1.05);
    }
    if (matByName.mat_kiosk_nfc_pad) {
      setDayEmissive(matByName.mat_kiosk_nfc_pad, '#7CEEFF', 0.14);
      setNightEmissive(matByName.mat_kiosk_nfc_pad, '#7CEEFF', 0.75);
    }
  });

  // 1. Weighted Ground Plinth & Collar
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smoothVal, 0.96));
  const plinthMesh = markNamedPart(makeMesh('kiosk_plinth_base', plinthGeo, matBase));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.12 * S, L.collarH, L.plinthD - 0.10 * S, 0.016 * S, 2, smoothVal, 0.95));
  const collarMesh = makeMesh('kiosk_plinth_collar', collarGeo, matFrame);
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.008 * S, -0.02 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rBolt = 0.018 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.024 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`kiosk_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.055 * S), L.plinthH + 0.006 * S, sz * (L.plinthD * 0.5 - 0.055 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const baseStripGeo = makeRoundedBox(L.plinthW * 0.62, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const baseStrip = makeMesh('kiosk_plinth_led', baseStripGeo, matAccent, false);
  baseStrip.position.set(0, L.plinthH * 0.52, L.plinthD * 0.5 + 0.002 * S);
  animGroup.add(baseStrip);
  baseStripGeo.dispose();

  // 2. Main Structural Monolith & Twin Sculpted Side Pylons
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.036 * S, 2, smoothVal, 0.96));
  const bodyMesh = markNamedPart(makeMesh('kiosk_monolith_body', bodyGeo, matShell));
  bodyMesh.position.set(0, L.deckTopY + L.bodyH * 0.5 - 0.02 * S, L.bodyZ);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const pylonH = L.bodyH * 0.90;
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, pylonH, L.bodyD * 0.86, 0.024 * S, 2, smoothVal, 0.92));
  const sideLedGeo = makeRoundedBox(0.016 * S, pylonH * 0.78, 0.018 * S, 0.005 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pylon = markNamedPart(makeMesh(`kiosk_side_pylon_${tag}`, pylonGeo, matFrame));
    pylon.position.set(sx * (L.bodyW * 0.5 + 0.022 * S), L.deckTopY + pylonH * 0.5 - 0.012 * S, L.bodyZ);
    animGroup.add(pylon);

    const sideLed = makeMesh(`kiosk_side_led_${tag}`, sideLedGeo, matAccent, false);
    sideLed.position.set(sx * (L.bodyW * 0.5 + 0.062 * S), L.deckTopY + pylonH * 0.52, L.bodyZ + L.bodyD * 0.34);
    animGroup.add(sideLed);
  }
  pylonGeo.dispose();
  sideLedGeo.dispose();

  // 3. Recessed Front AR Display & Protective Glass
  const dispFrameGeo = makeRecessedPanel(L.dispW, L.dispH, L.dispD, L.dispBorder, L.dispRecess, 0.012 * S, { upAxis: '+z' });
  const dispFrame = markNamedPart(makeMesh('kiosk_display_bezel', dispFrameGeo, matFrame));
  dispFrame.position.set(0, L.dispCenterY, L.dispCenterZ);
  animGroup.add(dispFrame);
  dispFrameGeo.dispose();

  mountSurfaceDecal('kiosk_ar_screen', dispFrame, matScreenDecal, [L.dispW - L.dispBorder * 2.1, L.dispH - L.dispBorder * 2.1], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.dispRecess - 0.004 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.dispW - L.dispBorder * 1.9, L.dispH - L.dispBorder * 1.9, 0.006 * S, 0.003 * S, 1, 2.5);
  const glassMesh = markNamedPart(makeMesh('kiosk_display_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.dispCenterY, L.dispCenterZ + L.dispD * 0.5 - L.dispRecess + 0.014 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 4. Angled Interactive Console Shelf, Gusset Struts & NFC Pad
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.018 * S, 2, smoothVal, 0.94));
  const consoleMesh = markNamedPart(makeMesh('kiosk_touch_console', consoleGeo, matShell));
  consoleMesh.position.set(0, L.consoleY, L.consoleZ);
  consoleMesh.rotation.x = L.consoleTiltX;
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `kiosk_console_gusset_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.consoleW * 0.34), L.consoleY - 0.22 * S, L.bodyFrontZ - 0.015 * S],
      [sx * (L.consoleW * 0.34), L.consoleY - 0.025 * S, L.consoleZ + L.consoleD * 0.22],
      [0.022 * S, 0.018 * S],
      matMetal,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const nfcPadGeo = makeRoundedBox(0.24 * S, 0.016 * S, 0.13 * S, 0.006 * S, 1, 2.6);
  const nfcPad = markNamedPart(makeMesh('kiosk_nfc_pad', nfcPadGeo, matFrame));
  nfcPad.position.set(0.16 * S, L.consoleY + 0.036 * S, L.consoleZ + 0.015 * S);
  nfcPad.rotation.x = L.consoleTiltX;
  animGroup.add(nfcPad);
  nfcPadGeo.dispose();

  mountSurfaceDecal('kiosk_nfc_graphic', nfcPad, matConsoleDecal, [0.21 * S, 0.105 * S], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Hero Asymmetry: Right-Side Optical Scanner / Badge Reader Holster
  const scannerPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.26 * S, 0.13 * S, 0.020 * S, 2, smoothVal));
  const scannerPod = markNamedPart(makeMesh('kiosk_side_scanner_pod', scannerPodGeo, matMetal));
  scannerPod.position.set(-(L.bodyW * 0.5 + 0.068 * S), L.consoleY + 0.14 * S, L.bodyZ + 0.04 * S);
  animGroup.add(scannerPod);
  scannerPodGeo.dispose();

  const scannerLedGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const scannerLed = makeMesh('kiosk_scanner_status_led', scannerLedGeo, matAccent, false);
  scannerLed.position.set(-(L.bodyW * 0.5 + 0.068 * S), L.consoleY + 0.21 * S, L.bodyZ + 0.102 * S);
  animGroup.add(scannerLed);
  scannerLedGeo.dispose();

  // 5. Rear Service Bay, Cooling Louvers & Back-3/4 Polish
  const rearBoxW = L.bodyW * 0.72;
  const rearBoxH = L.bodyH * 0.44;
  const rearBoxD = 0.052 * S;
  const rearBayGeo = makeRecessedPanel(rearBoxW, rearBoxH, rearBoxD, 0.036 * S, 0.022 * S, 0.010 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('kiosk_rear_service_bay', rearBayGeo, matFrame));
  rearBay.position.set(0, L.deckTopY + L.bodyH * 0.46, L.bodyBackZ - rearBoxD * 0.5 + 0.012 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  mountSurfaceDecal('kiosk_rear_spec_plate', rearBay, matBackDecal, [rearBoxW * 0.62, rearBoxH * 0.28], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    offsetUV: [0, rearBoxH * 0.20],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearBoxW * 0.66, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`kiosk_rear_louver_${i + 1}`, louverGeo, matMetal);
    louver.position.set(0, L.deckTopY + L.bodyH * 0.30 + i * 0.042 * S, L.bodyBackZ - rearBoxD + 0.024 * S);
    louver.rotation.x = -0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 6. Holographic AR Projection Stage (Structure Knob: hasHologramStage)
  if (L.hasHologramStage) {
    const rEmitter = 0.095 * S;
    const emitterGeo = makeLatheProfile([
      [0, 0],
      [rEmitter * 1.15, 0],
      [rEmitter * 1.05, 0.024 * S],
      [rEmitter * 0.78, 0.030 * S],
      [rEmitter * 0.62, 0.020 * S],
      [0, 0.020 * S]
    ], 20);
    const emitterMesh = markNamedPart(makeMesh('kiosk_holo_emitter', emitterGeo, matMetal));
    emitterMesh.position.set(-0.14 * S, L.consoleY + 0.024 * S, L.consoleZ + 0.015 * S);
    emitterMesh.rotation.x = L.consoleTiltX;
    animGroup.add(emitterMesh);
    emitterGeo.dispose();

    const emitterLensGeo = new THREE.CylinderGeometry(rEmitter * 0.56, rEmitter * 0.56, 0.008 * S, 16);
    const emitterLens = makeMesh('kiosk_holo_emitter_lens', emitterLensGeo, matAccent, false);
    emitterLens.position.set(-0.14 * S, L.consoleY + 0.044 * S, L.consoleZ + 0.018 * S);
    emitterLens.rotation.x = L.consoleTiltX;
    animGroup.add(emitterLens);
    emitterLensGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-0.14 * S, L.holoY, L.holoZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.85 }
    }));

    const rHolo = 0.068 * S;
    const holoCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rHolo, 0)));
    const holoCore = markNamedPart(makeMesh('kiosk_holo_core', holoCoreGeo, matHolo, false));
    holoCore.userData.allowFloat = true;
    corePivot.add(holoCore);
    holoCoreGeo.dispose();

    const rRingOuter = 0.115 * S;
    const ringGeo1 = new THREE.TorusGeometry(rRingOuter, 0.0065 * S, 8, 24);
    const ring1 = makeMesh('kiosk_holo_ring_1', ringGeo1, matAccent, false);
    ring1.rotation.set(Math.PI * 0.36, 0.25, 0);
    ring1.userData.allowFloat = true;
    corePivot.add(ring1);
    ringGeo1.dispose();

    const ringGeo2 = new THREE.TorusGeometry(rRingOuter * 0.82, 0.0055 * S, 8, 20);
    const ring2 = makeMesh('kiosk_holo_ring_2', ringGeo2, matHolo, false);
    ring2.rotation.set(-Math.PI * 0.30, -0.45, 0.3);
    ring2.userData.allowFloat = true;
    corePivot.add(ring2);
    ringGeo2.dispose();

    const nodeGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4);
    for (let k = 0; k < 3; k++) {
      const ang = (k / 3) * Math.PI * 2;
      const node = makeMesh(`kiosk_holo_node_${k + 1}`, nodeGeo, matAccent, false);
      node.position.set(Math.cos(ang) * rRingOuter * 1.12, Math.sin(ang * 2) * 0.03 * S, Math.sin(ang) * rRingOuter * 1.12);
      node.userData.allowFloat = true;
      corePivot.add(node);
    }
    nodeGeo.dispose();
  }

  // 7. Cantilevered AR Optical Canopy & LiDAR Bar (Structure Knob: hasOverheadCanopy)
  if (L.hasOverheadCanopy) {
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.024 * S, 2, smoothVal, 0.94));
    const canopyMesh = markNamedPart(makeMesh('kiosk_overhead_canopy', canopyGeo, matShell));
    canopyMesh.position.set(0, L.canopyY, L.canopyZ);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    for (const sx of [-1, 1]) {
      const ribPts = [
        [sx * (L.bodyW * 0.38), L.bodyTopY - 0.16 * S, L.bodyZ + 0.02 * S],
        [sx * (L.bodyW * 0.40), L.bodyTopY + 0.02 * S, L.bodyZ + 0.12 * S],
        [sx * (L.bodyW * 0.40), L.canopyY - 0.01 * S, L.canopyZ + L.canopyD * 0.34]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.028 * S, 0.024 * S, 0.018 * S], 12, 8, {
        profile: 'd_trim',
        normalHint: [0, 1, 0],
        capEnds: true
      });
      const rib = makeMesh(`kiosk_canopy_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matMetal);
      animGroup.add(rib);
      ribGeo.dispose();
    }

    const lidarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, 2.5));
    const lidarBar = markNamedPart(makeMesh('kiosk_lidar_sensor_bar', lidarGeo, matFrame));
    lidarBar.position.set(0, L.canopyY - L.canopyH * 0.5 - 0.014 * S, L.canopyZ + L.canopyD * 0.36);
    animGroup.add(lidarBar);
    lidarGeo.dispose();

    const rLens = 0.014 * S;
    const lensGeo = new THREE.CylinderGeometry(rLens, rLens, 0.014 * S, 12);
    for (const sx of [-1, 1]) {
      const lens = makeMesh(`kiosk_ar_camera_${sx > 0 ? 'l' : 'r'}`, lensGeo, matGlass, false);
      lens.rotation.x = Math.PI * 0.5;
      lens.position.set(sx * 0.11 * S, L.canopyY - L.canopyH * 0.5 - 0.014 * S, L.canopyZ + L.canopyD * 0.36 + 0.032 * S);
      animGroup.add(lens);
    }
    lensGeo.dispose();

    const downlightGeo = makeRoundedBox(0.46 * S, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.4);
    const downlight = makeMesh('kiosk_canopy_downlight', downlightGeo, matAccent, false);
    downlight.position.set(0, L.canopyY - L.canopyH * 0.5 - 0.002 * S, L.canopyZ + 0.06 * S);
    animGroup.add(downlight);
    downlightGeo.dispose();
  }

  // 8. Top Crown Beacon & Roof Detail (Top-Down Polish)
  const crownBaseY = L.hasOverheadCanopy ? (L.canopyY + L.canopyH * 0.5 - 0.008 * S) : (L.bodyTopY - 0.01 * S);
  const crownZ = L.hasOverheadCanopy ? (L.canopyZ - 0.04 * S) : L.bodyZ;
  const rCrown = 0.12 * S;
  const crownGeo = makeLatheProfile([
    [0, 0],
    [rCrown, 0],
    [rCrown * 0.92, 0.032 * S],
    [rCrown * 0.65, 0.056 * S],
    [0, 0.056 * S]
  ], 18);
  const crownMesh = markNamedPart(makeMesh('kiosk_crown_beacon_base', crownGeo, matMetal));
  crownMesh.position.set(0, crownBaseY, crownZ);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const beaconRingGeo = new THREE.TorusGeometry(rCrown * 0.72, 0.011 * S, 8, 20);
  const beaconRing = makeMesh('kiosk_crown_beacon_led', beaconRingGeo, matAccent, false);
  beaconRing.rotation.x = Math.PI * 0.5;
  beaconRing.position.set(0, crownBaseY + 0.038 * S, crownZ);
  animGroup.add(beaconRing);
  beaconRingGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0.16 * S, L.consoleY + 0.05 * S, L.consoleZ + 0.015 * S], [L.consoleTiltX, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [-0.14 * S, L.holoY, L.holoZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, crownBaseY + 0.058 * S, crownZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, bodyMesh, consoleMesh], {
    name: 'col_kiosk_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  if (L.hasOverheadCanopy) {
    addCollider({
      name: 'col_kiosk_canopy',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.canopyY, L.canopyZ],
      halfExtents: [L.canopyW * 0.5, L.canopyH * 0.55, L.canopyD * 0.5],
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