// Asset: holographic_menu_display | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Grounded dual-pylon holographic menu totem with optical emitter core, interactive order shelf, and modular wing promo panels.
// Rig: static_diorama + core_pivot (energy_core) | Align: bottom-only | Front: +Z

export const meta = {
  id: 'holographic_menu_display',
  name: 'Holographic Menu Display',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'luminous_signage', 'interactive_kiosk', 'customizable_colorway'],
  sceneTags: ['hologram', 'menu', 'display', 'signage', 'cyberpunk', 'kiosk', 'bistro', 'neon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the emitter canopy or upper rail for mounting status beacons or small signage props',
    slot_1: 'Front ordering shelf surface for placing tabletop flyers, payment terminals, or cup props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_bistro',
      options: ['cyber_bistro', 'sakura_ramen', 'retro_diner']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    displayHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 1.95,
      max: 3.10,
      step: 0.05
    },
    panelCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasCanopyHood: {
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
      label: 'Cyber Bistro Totem',
      values: { colorway: 'cyber_bistro', accentColor: '', displayHeight: 2.45, panelCount: 2, hasCanopyHood: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Counter Stand',
      values: { colorway: 'retro_diner', accentColor: '', displayHeight: 1.95, panelCount: 1, hasCanopyHood: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Triple-Wing Kiosk',
      values: { colorway: 'sakura_ramen', accentColor: '', displayHeight: 3.10, panelCount: 3, hasCanopyHood: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Menu',
      values: { colorway: 'cyber_bistro', accentColor: '#00E5FF', displayHeight: 2.55, panelCount: 3, hasCanopyHood: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Ramen Menu',
      values: { colorway: 'sakura_ramen', accentColor: '#FF9E2C', displayHeight: 2.30, panelCount: 2, hasCanopyHood: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'neon_street_lantern',
    'cyber_ordering_terminal',
    'hologram_table_projector',
    'illuminated_cafe_signboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_bistro', 'sakura_ramen', 'retro_diner'], 'cyber_bistro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const displayHeight = clamp(options.displayHeight, 1.95, 3.10, 2.45);
  const panelCount = clampInt(options.panelCount, 1, 3, 2);
  const hasCanopyHood = options.hasCanopyHood !== undefined ? Boolean(options.hasCanopyHood) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, displayHeight, panelCount, hasCanopyHood, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    cyber_bistro: {
      body: '#353D4A',
      trim: '#B8C4D0',
      metal: '#5A6576',
      rubber: '#262B33',
      screenBg: '#0C1826',
      accent: '#00E5FF',
      secondaryAccent: '#FF9E2C',
      title: 'CYBER BISTRO',
      subTitle: 'HOLOGRAPHIC MENU'
    },
    sakura_ramen: {
      body: '#4A3642',
      trim: '#D4A24C',
      metal: '#524956',
      rubber: '#2B2228',
      screenBg: '#1D101B',
      accent: '#FF3B6B',
      secondaryAccent: '#FF9E2C',
      title: 'SAKURA RAMEN',
      subTitle: 'NIGHT NOODLE BAR'
    },
    retro_diner: {
      body: '#3B5868',
      trim: '#E2C285',
      metal: '#B8C4D0',
      rubber: '#2A3036',
      screenBg: '#10222A',
      accent: '#FF9E2C',
      secondaryAccent: '#00E5FF',
      title: 'STARLIGHT DINER',
      subTitle: '24H HOLO EXPRESS'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_bistro;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalH = displayHeight * S;
  const footH = 0.032 * S;
  const baseW = 1.08 * S;
  const baseH = 0.16 * S;
  const baseD = 0.62 * S;
  const collarW = 0.90 * S;
  const collarH = 0.14 * S;
  const collarD = 0.48 * S;
  const deckTopY = footH + baseH + collarH;
  const pylonHalfX = 0.39 * S;
  const pylonW = 0.095 * S;
  const pylonD = 0.16 * S;
  const canopyH = hasCanopyHood ? 0.14 * S : 0.055 * S;
  const pylonH = Math.max(1.15 * S, totalH - deckTopY - canopyH);
  const pylonTopY = deckTopY + pylonH;
  const screenW = (pylonHalfX * 2 - pylonW - 0.08 * S);
  const screenH = pylonH * 0.60;
  const screenD = 0.042 * S;
  const screenCenterY = deckTopY + pylonH * 0.56;
  const screenZ = 0.025 * S;
  const shelfY = deckTopY + pylonH * 0.19;
  const shelfZ = 0.18 * S;
  const shelfW = 0.56 * S;
  const shelfH = 0.048 * S;
  const shelfD = 0.24 * S;
  const coreY = deckTopY + 0.065 * S;
  const topSocketY = pylonTopY + canopyH;
  const shelfTopY = shelfY + shelfH * 0.5;
  const wingW = 0.36 * S;
  const wingH = screenH * 0.64;
  const wingD = 0.032 * S;

  const L = strictLayout({
    S, totalH, footH, baseW, baseH, baseD, collarW, collarH, collarD,
    deckTopY, pylonHalfX, pylonW, pylonD, canopyH, pylonH, pylonTopY,
    screenW, screenH, screenD, screenCenterY, screenZ,
    shelfY, shelfZ, shelfW, shelfH, shelfD, coreY, topSocketY, shelfTopY,
    wingW, wingH, wingD, panelCount, hasCanopyHood
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_kiosk_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86
  });
  const matMetal = makeMat('mat_kiosk_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_kiosk_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.25
  });
  const matScreenBack = makeMat('mat_holo_back', 'secondary_trim', {
    color: pal.screenBg, roughness: 0.16, metalness: 0.12
  });
  const matGlass = makeMat('mat_holo_glass', 'glass_clear', {
    color: '#A8ECFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matBeam = makeMat('mat_holo_beam', 'glass_clear', {
    color: glowHex, roughness: 0.14, metalness: 0.04,
    transparent: true, opacity: 0.14, depthWrite: false, side: THREE.FrontSide,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  const matEmissive = makeMat('mat_holo_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMenuDecal = makeCanvasDecal('mat_menu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx2d.lineWidth = 2;
    for (let y = 112; y < h - 36; y += 22) {
      ctx2d.beginPath();
      ctx2d.moveTo(26, y);
      ctx2d.lineTo(w - 26, y);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(26, 26, w - 52, 68);
    ctx2d.fillStyle = '#08121C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(pal.title, w * 0.5, 68, w - 76);

    ctx2d.fillStyle = pal.secondaryAccent;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText(pal.subTitle, w * 0.5, 122, w - 76);

    const items = [
      ['01  NEON NOODLE BOWL', '$12'],
      ['02  PLASMA BAO SET', '$09'],
      ['03  SOLAR MATCHA LATTE', '$06'],
      ['04  ORBITAL BENTO BOX', '$15'],
      ['05  CYBER MOCHI TRIO', '$07']
    ];
    ctx2d.textAlign = 'left';
    items.forEach(([label, price], idx) => {
      const rowY = 176 + idx * 58;
      ctx2d.fillStyle = 'rgba(255,255,255,0.08)';
      ctx2d.fillRect(32, rowY - 28, w - 64, 42);
      ctx2d.fillStyle = '#EAF7FF';
      ctx2d.font = 'bold 21px sans-serif';
      ctx2d.fillText(label, 46, rowY, w - 160);
      ctx2d.textAlign = 'right';
      ctx2d.fillStyle = glowHex;
      ctx2d.fillText(price, w - 46, rowY, 80);
      ctx2d.textAlign = 'left';
    });

    ctx2d.fillStyle = pal.secondaryAccent;
    ctx2d.fillRect(32, h - 62, w - 64, 30);
    ctx2d.fillStyle = '#0B1118';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP CONSOLE BELOW TO ORDER', w * 0.5, h - 41, w - 84);
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.18, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  const matWingDecal = makeCanvasDecal('mat_wing_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.secondaryAccent;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.secondaryAccent;
    ctx2d.fillRect(20, 22, w - 40, 44);
    ctx2d.fillStyle = '#08121C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DAILY SPECIAL', w * 0.5, 52, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('-20%', w * 0.5, 134, w - 56);
    ctx2d.fillStyle = '#EAF7FF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('COMBO UPGRADE', w * 0.5, 184, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('NIGHT HOURS', w * 0.5, 220, w - 56);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.78 : 0.20,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.78
  });

  const matTouchDecal = makeCanvasDecal('mat_touch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(18, 22, w * 0.54, h - 44);
    ctx2d.fillStyle = '#08121C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ORDER NOW', 18 + w * 0.27, h * 0.56, w * 0.50);
    ctx2d.fillStyle = '#EAF7FF';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('NFC PAY', w * 0.80, h * 0.55, w * 0.28);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.72 : 0.18,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.72
  });

  const matRearDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HOLO-UNIT MK IV', w * 0.5, 48, w - 36);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('OPTICAL CLASS 2A · 240V', w * 0.5, 84, w - 36);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.36, metalness: 0.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_bistro;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_trim) matByName.mat_kiosk_trim.color.set(p.trim);
    if (matByName.mat_kiosk_metal) matByName.mat_kiosk_metal.color.set(p.metal);
    if (matByName.mat_kiosk_rubber) matByName.mat_kiosk_rubber.color.set(p.rubber);
    if (matByName.mat_holo_back) matByName.mat_holo_back.color.set(p.screenBg);
    if (matByName.mat_holo_emissive) {
      matByName.mat_holo_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_holo_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_holo_emissive, gHex, 1.45);
    }
    if (matByName.mat_holo_beam) {
      matByName.mat_holo_beam.color.set(gHex);
      setDayEmissive(matByName.mat_holo_beam, gHex, 0.18);
      setNightEmissive(matByName.mat_holo_beam, gHex, 0.65);
    }
    if (matByName.mat_menu_decal) {
      setDayEmissive(matByName.mat_menu_decal, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_menu_decal, '#FFFFFF', 0.85);
    }
    if (matByName.mat_wing_decal) {
      setDayEmissive(matByName.mat_wing_decal, '#FFFFFF', 0.20);
      setNightEmissive(matByName.mat_wing_decal, '#FFFFFF', 0.78);
    }
    if (matByName.mat_touch_decal) {
      setDayEmissive(matByName.mat_touch_decal, '#FFFFFF', 0.18);
      setNightEmissive(matByName.mat_touch_decal, '#FFFFFF', 0.72);
    }
  });

  // 1. Grounded Plinth Base, Leveling Feet & Optical Emitter Deck
  const baseGroup = makeGroup('kiosk_base_group');
  animGroup.add(baseGroup);

  const footGeo = makeRoundedBox(0.14 * S, L.footH + 0.012 * S, 0.14 * S, 0.014 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.09 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.baseD * 0.5 - 0.09 * S));
      baseGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, { segments: 2, smoothness: smoothVal, taper: 0.93 }));
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matBody));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeRecessedPanel(L.collarW, L.collarH, L.collarD, 0.075 * S, L.collarH * 0.52, 0.016 * S, { upAxis: '+y' });
  const collarMesh = markNamedPart(makeMesh('emitter_deck_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.footH + L.baseH + L.collarH * 0.5 - 0.008 * S, 0);
  baseGroup.add(collarMesh);
  collarGeo.dispose();

  const baseAccentGeo = makeRoundedBox(L.baseW * 0.78, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const baseAccentFront = makeMesh('base_accent_strip_f', baseAccentGeo, matEmissive, false);
  baseAccentFront.position.set(0, L.footH + L.baseH * 0.52, L.baseD * 0.5 - 0.004 * S);
  baseGroup.add(baseAccentFront);
  baseAccentGeo.dispose();

  const rBolt = 0.013 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.022 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`base_flange_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.collarW * 0.5 - 0.036 * S), L.deckTopY + 0.004 * S, sz * (L.collarD * 0.5 - 0.036 * S));
      baseGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Optical Emitter Core Pivot & Projection Beam
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.8 }
  }));

  const emitterRingGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.145 * S, -0.022 * S],
    [0.160 * S, -0.006 * S],
    [0.148 * S, 0.022 * S],
    [0.105 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 18);
  const emitterRing = markNamedPart(makeMesh('emitter_collimator_ring', emitterRingGeo, matTrim));
  emitterRing.position.set(0, -0.048 * S, 0);
  corePivot.add(emitterRing);
  emitterRingGeo.dispose();

  const rCore = 0.052 * S;
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0)));
  const crystalMesh = markNamedPart(makeMesh('emitter_core_crystal', crystalGeo, matEmissive, false));
  crystalMesh.scale.set(1.0, 1.35, 1.0);
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const beamH = Math.max(0.25 * S, (L.screenCenterY - L.screenH * 0.5) - L.coreY + 0.04 * S);
  const beamGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.24 * S, beamH],
    [0, beamH]
  ], 16);
  const beamMesh = makeMesh('holo_projection_beam', beamGeo, matBeam, false);
  beamMesh.position.set(0, L.coreY - 0.012 * S, 0.01 * S);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  // 3. Twin Sculpted Side Pylons & Rear Service Spine (Back-3/4 Polish)
  const frameGroup = makeGroup('kiosk_frame_group');
  animGroup.add(frameGroup);

  const pylonPts = [
    [-L.pylonD * 0.55, 0],
    [L.pylonD * 0.45, 0],
    [L.pylonD * 0.36, L.pylonH * 0.35],
    [L.pylonD * 0.42, L.pylonH * 0.85],
    [L.pylonD * 0.50, L.pylonH],
    [-L.pylonD * 0.58, L.pylonH],
    [-L.pylonD * 0.68, L.pylonH * 0.55]
  ];
  const pylonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pylonPts, L.pylonW, 0.014 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const pylon = markNamedPart(makeMesh(`side_pylon_${sx > 0 ? 'l' : 'r'}`, pylonGeo, matBody));
    pylon.position.set(sx * L.pylonHalfX, L.deckTopY - 0.02 * S, 0);
    frameGroup.add(pylon);
  }
  pylonGeo.dispose();

  const lowerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonHalfX * 2 - L.pylonW * 0.4, 0.085 * S, 0.11 * S, 0.016 * S, 2, smoothVal));
  const lowerBar = markNamedPart(makeMesh('lower_crossbar', lowerBarGeo, matMetal));
  lowerBar.position.set(0, L.shelfY - 0.02 * S, -0.01 * S);
  frameGroup.add(lowerBar);
  lowerBarGeo.dispose();

  const spineW = L.pylonHalfX * 2 - L.pylonW * 0.75;
  const spineH = L.pylonH * 0.48;
  const spineD = 0.085 * S;
  const spineGeo = makeRecessedPanel(spineW, spineH, spineD, 0.048 * S, 0.028 * S, 0.012 * S, { upAxis: '-z' });
  const spineMesh = markNamedPart(makeMesh('rear_service_spine', spineGeo, matMetal));
  spineMesh.position.set(0, L.deckTopY + L.pylonH * 0.28, -L.pylonD * 0.38);
  frameGroup.add(spineMesh);
  spineGeo.dispose();

  const slatGeo = makeRoundedBox(spineW * 0.72, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`rear_louver_slat_${i + 1}`, slatGeo, matRubber);
    slat.position.set(0, L.deckTopY + L.pylonH * (0.16 + i * 0.055), -L.pylonD * 0.38 - spineD * 0.44);
    slat.rotation.x = 0.28;
    frameGroup.add(slat);
  }
  slatGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-L.pylonHalfX * 0.62, L.deckTopY - 0.015 * S, -L.pylonD * 0.42],
    [-L.pylonHalfX * 0.62, L.deckTopY + L.pylonH * 0.24, -L.pylonD * 0.56],
    [-L.pylonHalfX * 0.22, L.deckTopY + L.pylonH * 0.36, -L.pylonD * 0.56],
    [0, L.deckTopY + L.pylonH * 0.46, -L.pylonD * 0.40]
  ], 0.020 * S, 14, 8);
  const conduitMesh = makeMesh('rear_power_conduit', conduitGeo, matRubber);
  frameGroup.add(conduitMesh);
  conduitGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', spineMesh, matRearDecal, [spineW * 0.46, 0.14 * S], {
    face: '-z',
    offsetUV: [0, spineH * 0.24],
    surfaceOffset: 0.005 * S,
    parent: frameGroup
  });

  // 4. Overhead Canopy Hood OR Minimal Top Bridge Rail
  if (hasCanopyHood) {
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonHalfX * 2 + L.pylonW * 1.45, L.canopyH, L.pylonD * 2.15, 0.028 * S, {
      segments: 2, smoothness: smoothVal, taper: 0.90
    }));
    const hoodMesh = markNamedPart(makeMesh('canopy_hood', hoodGeo, matBody));
    hoodMesh.position.set(0, L.pylonTopY + L.canopyH * 0.5 - 0.016 * S, 0.05 * S);
    frameGroup.add(hoodMesh);
    hoodGeo.dispose();

    const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonHalfX * 2 + L.pylonW * 1.15, 0.036 * S, 0.14 * S, 0.010 * S, 2, smoothVal));
    const visorMesh = makeMesh('canopy_front_visor', visorGeo, matTrim);
    visorMesh.position.set(0, L.pylonTopY + L.canopyH * 0.22, L.pylonD * 1.05 + 0.04 * S);
    visorMesh.rotation.x = 0.20;
    frameGroup.add(visorMesh);
    visorGeo.dispose();

    const hoodStripGeo = makeRoundedBox(L.pylonHalfX * 1.65, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.4);
    const hoodStrip = makeMesh('canopy_accent_bar', hoodStripGeo, matEmissive, false);
    hoodStrip.position.set(0, L.pylonTopY + L.canopyH * 0.62, L.pylonD * 1.08 + 0.045 * S);
    frameGroup.add(hoodStrip);
    hoodStripGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, -0.032 * S],
      [0.036 * S, -0.032 * S],
      [0.046 * S, -0.008 * S],
      [0.046 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const pod = makeMesh(`canopy_projector_lens_${sx > 0 ? 'l' : 'r'}`, lensGeo, matMetal);
      pod.position.set(sx * (L.pylonHalfX * 0.52), L.pylonTopY - 0.018 * S, 0.05 * S);
      frameGroup.add(pod);
    }
    lensGeo.dispose();
  } else {
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonHalfX * 2 + L.pylonW * 1.05, L.canopyH, L.pylonD * 0.85, 0.014 * S, 2, smoothVal));
    const topRail = markNamedPart(makeMesh('top_bridge_rail', topRailGeo, matTrim));
    topRail.position.set(0, L.pylonTopY + L.canopyH * 0.5 - 0.014 * S, 0);
    frameGroup.add(topRail);
    topRailGeo.dispose();
  }

  // 5. Main Holographic Menu Display Panel, Glass & Strut Mounts
  const holoGroup = makeGroup('holo_main_display_group');
  animGroup.add(holoGroup);

  const mainPanelGeo = makeRoundedBox(L.screenW, L.screenH, L.screenD, 0.014 * S, 2, smoothVal);
  const mainPanelMesh = markNamedPart(makeMesh('holo_main_panel', mainPanelGeo, matScreenBack));
  mainPanelMesh.position.set(0, L.screenCenterY, L.screenZ);
  holoGroup.add(mainPanelMesh);
  mainPanelGeo.dispose();

  const railTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW + 0.032 * S, 0.036 * S, L.screenD + 0.022 * S, 0.010 * S, 2, smoothVal));
  const railTop = makeMesh('holo_emitter_rail_top', railTopGeo, matTrim);
  railTop.position.set(0, L.screenCenterY + L.screenH * 0.5 + 0.010 * S, L.screenZ);
  holoGroup.add(railTop);
  const railBot = makeMesh('holo_emitter_rail_bot', railTopGeo, matTrim);
  railBot.position.set(0, L.screenCenterY - L.screenH * 0.5 - 0.010 * S, L.screenZ);
  holoGroup.add(railBot);
  railTopGeo.dispose();

  const glassGeo = makeRoundedBox(L.screenW * 0.96, L.screenH * 0.96, 0.010 * S, 0.004 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('holo_main_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.screenCenterY, L.screenZ + L.screenD * 0.5 + 0.014 * S);
  holoGroup.add(glassMesh);
  glassGeo.dispose();

  mountSurfaceDecal('holo_menu_front_decal', mainPanelMesh, matMenuDecal, [L.screenW * 0.92, L.screenH * 0.92], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: holoGroup
  });

  mountSurfaceDecal('holo_menu_rear_decal', mainPanelMesh, matWingDecal, [L.screenW * 0.58, L.screenH * 0.44], {
    face: '-z',
    offsetUV: [0, L.screenH * 0.14],
    surfaceOffset: 0.005 * S,
    parent: holoGroup
  });

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const mountY = L.screenCenterY + sy * (L.screenH * 0.36);
      makeStrutBetween(
        `panel_mount_strut_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
        [sx * (L.pylonHalfX - L.pylonW * 0.25), mountY, 0],
        [sx * (L.screenW * 0.5 - 0.008 * S), mountY, L.screenZ],
        0.015 * S,
        matMetal,
        { embed: 0.018 * S, parent: holoGroup }
      );
    }
  }

  // 6. Optional Modular Side Wing Promo Panels (panelCount: 2 -> Right Wing; 3 -> Left & Right Wings)
  const wingSides = panelCount === 3 ? [-1, 1] : (panelCount === 2 ? [-1] : []);
  for (const sx of wingSides) {
    const tag = sx > 0 ? 'l' : 'r';
    const wingPivotX = sx * (L.pylonHalfX + L.pylonW * 0.5 + 0.08 * S + L.wingW * 0.5);
    const wingCenterY = L.screenCenterY + 0.04 * S;
    const wingZ = L.screenZ + 0.03 * S;
    const wingGroup = makeGroup(`holo_wing_${tag}_group`);
    wingGroup.position.set(wingPivotX, wingCenterY, wingZ);
    wingGroup.rotation.y = -sx * 0.26;
    holoGroup.add(wingGroup);

    const wPanelGeo = makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.010 * S, 2, smoothVal);
    const wPanel = markNamedPart(makeMesh(`holo_wing_${tag}_panel`, wPanelGeo, matScreenBack));
    wingGroup.add(wPanel);
    wPanelGeo.dispose();

    const wEdgeGeo = makeRoundedBox(L.wingW + 0.018 * S, 0.022 * S, L.wingD + 0.014 * S, 0.006 * S, 1, 2.4);
    const wEdgeTop = makeMesh(`holo_wing_${tag}_cap_t`, wEdgeGeo, matEmissive, false);
    wEdgeTop.position.set(0, L.wingH * 0.5 + 0.006 * S, 0);
    wingGroup.add(wEdgeTop);
    wEdgeGeo.dispose();

    const wGlassGeo = makeRoundedBox(L.wingW * 0.94, L.wingH * 0.94, 0.008 * S, 0.003 * S, 1, 2.2);
    const wGlass = makeMesh(`holo_wing_${tag}_glass`, wGlassGeo, matGlass, false);
    wGlass.position.set(0, 0, L.wingD * 0.5 + 0.012 * S);
    wingGroup.add(wGlass);
    wGlassGeo.dispose();

    mountSurfaceDecal(`holo_wing_${tag}_decal`, wPanel, matWingDecal, [L.wingW * 0.90, L.wingH * 0.90], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: wingGroup
    });

    for (const sy of [-1, 1]) {
      const armY = wingCenterY + sy * (L.wingH * 0.30);
      makeStrutBetween(
        `wing_${tag}_arm_${sy > 0 ? 't' : 'b'}`,
        [sx * (L.pylonHalfX + L.pylonW * 0.22), armY, 0],
        [sx * (L.pylonHalfX + L.pylonW * 0.5 + 0.10 * S), armY, wingZ],
        0.014 * S,
        matTrim,
        { embed: 0.022 * S, parent: holoGroup }
      );
    }
  }

  // 7. Front Interactive Ordering Shelf & Touchpad Console
  const shelfGroup = makeGroup('order_console_group');
  animGroup.add(shelfGroup);

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.014 * S, 2, smoothVal));
  const shelfMesh = markNamedPart(makeMesh('order_shelf', shelfGeo, matBody));
  shelfMesh.position.set(0, L.shelfY, L.shelfZ);
  shelfGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `shelf_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.shelfW * 0.38), L.shelfY - 0.14 * S, 0.01 * S],
      [sx * (L.shelfW * 0.38), L.shelfY - 0.01 * S, L.shelfZ + L.shelfD * 0.22],
      0.016 * S,
      matMetal,
      { embed: 0.02 * S, parent: shelfGroup }
    );
  }

  const padW = 0.34 * S;
  const padH = 0.14 * S;
  const padD = 0.036 * S;
  const padGeo = makeRecessedPanel(padW, padH, padD, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const padMesh = markNamedPart(makeMesh('order_touchpad_bezel', padGeo, matTrim));
  padMesh.position.set(-0.06 * S, L.shelfY + 0.065 * S, L.shelfZ - 0.015 * S);
  padMesh.rotation.x = -0.68;
  shelfGroup.add(padMesh);
  padGeo.dispose();

  mountSurfaceDecal('order_touchpad_ui', padMesh, matTouchDecal, [padW * 0.86, padH * 0.82], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.004 * S,
    parent: shelfGroup
  });

  const nfcGeo = new THREE.TorusGeometry(0.034 * S, 0.007 * S, 8, 16);
  const nfcRing = makeMesh('nfc_tap_ring', nfcGeo, matEmissive, false);
  nfcRing.rotation.x = Math.PI / 2;
  nfcRing.position.set(0.18 * S, L.shelfTopY + 0.005 * S, L.shelfZ + 0.01 * S);
  shelfGroup.add(nfcRing);
  nfcGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.16 * S, L.shelfTopY, L.shelfZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseGroup, {
    name: 'col_kiosk_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([frameGroup, holoGroup], {
    name: 'col_kiosk_display',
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