// Asset: holo_street_ad | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized cyberpunk holographic street ad totem with recessed 512px display,
// upper optical emitter + floating holo-banner, asymmetric side neon blade, and rear cooling spine.

export const meta = {
  id: 'holo_street_ad',
  name: 'Holo Street Ad',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'luminaire_signage', 'hologram_projector', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'hologram', 'billboard', 'signage', 'street', 'neon', 'ad', 'kiosk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level sidewalk interaction point in front of the display kiosk',
    slot_1: 'Front lower console ledge for placing a small scanner, flyer box, or pickup',
    top_stack: 'Upper emitter bridge deck for mounting a rooftop beacon or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_slate',
      options: ['cyber_slate', 'neo_ivory', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.9,
      min: 2.4,
      max: 3.6,
      step: 0.1
    },
    hasSideHoloWings: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Slate Totem',
      values: { colorway: 'cyber_slate', accentColor: '', kioskHeight: 2.9, hasSideHoloWings: true, hasCanopyHood: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Kiosk',
      values: { colorway: 'neo_ivory', accentColor: '', kioskHeight: 2.4, hasSideHoloWings: false, hasCanopyHood: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Hazard Pylon',
      values: { colorway: 'hazard_amber', accentColor: '', kioskHeight: 3.6, hasSideHoloWings: true, hasCanopyHood: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Neon Midnight Ad',
      values: { colorway: 'cyber_slate', accentColor: '#FF3B6B', kioskHeight: 3.1, hasSideHoloWings: true, hasCanopyHood: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Neo Ivory',
      values: { colorway: 'neo_ivory', accentColor: '#00E5FF', kioskHeight: 2.8, hasSideHoloWings: true, hasCanopyHood: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'neon_street_lantern',
    'cyber_bus_shelter_sign',
    'digital_wayfinding_totem',
    'street_vending_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_slate', 'neo_ivory', 'hazard_amber'], 'cyber_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskHeight = clamp(options.kioskHeight, 2.4, 3.6, 2.9);
  const hasSideHoloWings = options.hasSideHoloWings !== undefined ? Boolean(options.hasSideHoloWings) : true;
  const hasCanopyHood = options.hasCanopyHood !== undefined ? Boolean(options.hasCanopyHood) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskHeight, hasSideHoloWings, hasCanopyHood, nightMode, scale: scaleVal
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
    cyber_slate: {
      chassis: '#3B4250',
      trim: '#252A34',
      metal: '#8F9AA8',
      stone: '#525864',
      accent: '#00E5FF',
      secondaryAccent: '#FF3B6B',
      screenBg: '#0E172A'
    },
    neo_ivory: {
      chassis: '#DCE2EB',
      trim: '#3C4656',
      metal: '#B2BECB',
      stone: '#6B7280',
      accent: '#2F6FD6',
      secondaryAccent: '#00E5FF',
      screenBg: '#101B2E'
    },
    hazard_amber: {
      chassis: '#4A433B',
      trim: '#2B2825',
      metal: '#C79B42',
      stone: '#5C5852',
      accent: '#FF9E2C',
      secondaryAccent: '#00E5FF',
      screenBg: '#1C140C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_slate;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalH = kioskHeight * S;
  const plinthW = 1.24 * S;
  const plinthH = 0.16 * S;
  const plinthD = 0.66 * S;
  const collarW = 1.08 * S;
  const collarH = 0.12 * S;
  const collarD = 0.52 * S;
  const collarTopY = plinthH + collarH - 0.015 * S;

  const pylonW = 0.15 * S;
  const pylonD = 0.34 * S;
  const pylonX = 0.44 * S;
  const structTopY = totalH * 0.78;
  const pylonH = structTopY - collarTopY + 0.025 * S;

  const innerW = pylonX * 2 - pylonW;
  const consoleH = 0.56 * S;
  const consoleD = 0.28 * S;
  const consoleY = collarTopY + consoleH * 0.5 - 0.012 * S;

  const screenFrameW = innerW + 0.05 * S;
  const screenFrameH = Math.max(0.88 * S, structTopY - (collarTopY + consoleH) - 0.18 * S);
  const screenFrameD = 0.24 * S;
  const screenFrameY = collarTopY + consoleH + screenFrameH * 0.5 + 0.03 * S;
  const frameBorder = 0.055 * S;
  const frameRecessD = 0.065 * S;
  const screenW = screenFrameW - frameBorder * 2.15;
  const screenH = screenFrameH - frameBorder * 2.15;

  const topBeamW = pylonX * 2 + pylonW + 0.06 * S;
  const topBeamH = 0.13 * S;
  const topBeamD = 0.38 * S;
  const topBeamY = structTopY + topBeamH * 0.5 - 0.02 * S;

  const emitterW = 0.72 * S;
  const emitterH = 0.11 * S;
  const emitterD = 0.26 * S;
  const emitterY = topBeamY + topBeamH * 0.5 + emitterH * 0.5 - 0.016 * S;

  const holoGapY = 0.18 * S;
  const holoPanelW = 0.96 * S;
  const holoPanelH = Math.max(0.32 * S, totalH - (emitterY + emitterH * 0.5 + holoGapY) - 0.04 * S);
  const holoCenterY = emitterY + emitterH * 0.5 + holoGapY + holoPanelH * 0.5;

  const rearBoxW = screenFrameW * 0.76;
  const rearBoxH = screenFrameH * 0.68;
  const rearBoxD = 0.14 * S;

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const rBolt = 0.022 * S;
  const rLens = 0.042 * S;
  const rCable = 0.022 * S;
  const rAnt = 0.012 * S;

  const L = strictLayout({
    S, totalH, plinthW, plinthH, plinthD, collarW, collarH, collarD, collarTopY,
    pylonW, pylonD, pylonX, structTopY, pylonH, innerW,
    consoleH, consoleD, consoleY,
    screenFrameW, screenFrameH, screenFrameD, screenFrameY, frameBorder, frameRecessD, screenW, screenH,
    topBeamW, topBeamH, topBeamD, topBeamY,
    emitterW, emitterH, emitterD, emitterY,
    holoGapY, holoPanelW, holoPanelH, holoCenterY,
    rearBoxW, rearBoxH, rearBoxD, smooth,
    rBolt, rLens, rCable, rAnt,
    hasSideHoloWings, hasCanopyHood
  });

  const matChassis = makeMat('mat_ad_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.44,
    metalness: 0.16,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_ad_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.58,
    metalness: 0.10,
    weathering: 'subtle'
  });
  const matMetal = makeMat('mat_ad_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_ad_plinth_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matGlass = makeMat('mat_ad_glass', 'glass_clear', {
    color: '#9BE4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matHoloCore = makeMat('mat_ad_holo_core', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matHoloBeam = makeMat('mat_ad_holo_beam', 'emissive_core', {
    color: accentHex,
    roughness: 0.18,
    metalness: 0.0,
    transparent: true,
    opacity: nightMode ? 0.30 : 0.16,
    depthWrite: false,
    side: THREE.DoubleSide,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  registerMaterialEffect(matHoloBeam, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });

  const matScreenDecal = makeCanvasDecal('mat_ad_main_screen', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
      bgColor: pal.screenBg,
      primaryColor: accentHex,
      accentColor: pal.secondaryAccent,
      transparentBg: false
    });
    ctx2d.fillStyle = 'rgba(8, 14, 28, 0.72)';
    ctx2d.fillRect(28, 28, w - 56, h - 56);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.fillStyle = pal.secondaryAccent;
    ctx2d.fillRect(52, 54, w - 104, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEO PULSE 24H', w * 0.5, 84, w - 124);

    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, 86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 + 14, h * 0.48 - 54);
    ctx2d.lineTo(w * 0.5 - 38, h * 0.48 + 6);
    ctx2d.lineTo(w * 0.5 + 4, h * 0.48 + 6);
    ctx2d.lineTo(w * 0.5 - 14, h * 0.48 + 54);
    ctx2d.lineTo(w * 0.5 + 38, h * 0.48 - 6);
    ctx2d.lineTo(w * 0.5 - 4, h * 0.48 - 6);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#EAF6FF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('SYNTH ENERGY', w * 0.5, h * 0.74, w - 110);

    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SECTOR 07 // OPEN NOW', w * 0.5, h * 0.83, w - 110);

    ctx2d.fillStyle = '#FFFFFF';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(56 + i * 22, h - 72, 14, 18);
    }
    ctx2d.fillStyle = pal.secondaryAccent;
    ctx2d.fillRect(w - 136, h - 74, 80, 22);
  }, {
    width: 512,
    height: 512,
    transparent: false,
    roughness: 0.22,
    metalness: 0.08,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.20,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 1.15
  });

  const matHoloBanner = makeCanvasDecal('mat_ad_holo_banner', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(0, 229, 255, 0.22)';
    ctx2d.fillRect(14, 18, w - 28, h - 36);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 22, w - 36, h - 44);

    ctx2d.fillStyle = pal.secondaryAccent;
    ctx2d.fillRect(34, 36, 16, h - 72);
    ctx2d.fillRect(w - 50, 36, 16, h - 72);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOLO AD', w * 0.5, h * 0.42, w - 128);

    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('LIVE STREAM // 04', w * 0.5, h * 0.74, w - 128);
  }, {
    width: 512,
    height: 256,
    transparent: true,
    alphaTest: 0.18,
    doubleSide: true,
    roughness: 0.16,
    metalness: 0.05,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.35 : 0.26,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matSideDecal = makeCanvasDecal('mat_ad_side_blade', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#101828';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.secondaryAccent;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const chars = ['N', 'E', 'O', '2', '4', 'H'];
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < chars.length; i++) {
      ctx2d.fillStyle = i < 3 ? accentHex : pal.secondaryAccent;
      ctx2d.fillText(chars[i], w * 0.5, 62 + i * 74, w - 24);
    }
  }, {
    width: 128,
    height: 512,
    transparent: false,
    roughness: 0.20,
    metalness: 0.10,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 1.20 : 0.22,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 1.20
  });

  const matKeypadDecal = makeCanvasDecal('mat_ad_keypad', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18202E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6D7A8C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(18, 20, 96, 36);
    ctx2d.fillStyle = '#0D131F';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SCAN QR', 66, 38, 88);
    ctx2d.fillStyle = '#C9D6E3';
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        ctx2d.fillRect(132 + c * 26, 22 + r * 36, 18, 24);
      }
    }
    ctx2d.fillStyle = '#4B5565';
    ctx2d.fillRect(18, 72, 96, 34);
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.32,
    metalness: 0.15,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 0.65 : 0.12,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 0.65
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_slate;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_ad_chassis) matByName.mat_ad_chassis.color.set(p.chassis);
    if (matByName.mat_ad_trim) matByName.mat_ad_trim.color.set(p.trim);
    if (matByName.mat_ad_metal) matByName.mat_ad_metal.color.set(p.metal);
    if (matByName.mat_ad_plinth_stone) matByName.mat_ad_plinth_stone.color.set(p.stone);
    if (matByName.mat_ad_holo_core) {
      matByName.mat_ad_holo_core.color.set(aHex);
      setDayEmissive(matByName.mat_ad_holo_core, aHex, 0.28);
      setNightEmissive(matByName.mat_ad_holo_core, aHex, 1.55);
    }
    if (matByName.mat_ad_holo_beam) {
      matByName.mat_ad_holo_beam.color.set(aHex);
      matByName.mat_ad_holo_beam.opacity = applied.nightMode ? 0.30 : 0.16;
      setDayEmissive(matByName.mat_ad_holo_beam, aHex, 0.22);
      setNightEmissive(matByName.mat_ad_holo_beam, aHex, 1.15);
    }
    if (matByName.mat_ad_main_screen) {
      setDayEmissive(matByName.mat_ad_main_screen, '#FFFFFF', 0.20);
      setNightEmissive(matByName.mat_ad_main_screen, '#FFFFFF', 1.15);
    }
    if (matByName.mat_ad_holo_banner) {
      setDayEmissive(matByName.mat_ad_holo_banner, aHex, 0.26);
      setNightEmissive(matByName.mat_ad_holo_banner, aHex, 1.35);
    }
    if (matByName.mat_ad_side_blade) {
      setDayEmissive(matByName.mat_ad_side_blade, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_ad_side_blade, '#FFFFFF', 1.20);
    }
    if (matByName.mat_ad_keypad) {
      setDayEmissive(matByName.mat_ad_keypad, aHex, 0.12);
      setNightEmissive(matByName.mat_ad_keypad, aHex, 0.65);
    }
  });

  // 1. Grounded Plinth, Collar, Corner Bolts & Side Bumper Rails
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 2, L.smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('ad_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.022 * S, 2, L.smooth, 0.95));
  const collarMesh = markNamedPart(makeMesh('ad_plinth_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.015 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.018 * S], [L.rBolt * 0.65, 0.026 * S], [0, 0.026 * S]], 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`ad_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.065 * S), L.plinthH - 0.008 * S, sz * (L.plinthD * 0.5 - 0.065 * S));
      animGroup.add(bolt);
    }
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.075 * S, L.plinthD * 0.72, 0.014 * S, 1, 2.6));
    const bumper = makeMesh(`ad_side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matMetal);
    bumper.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.plinthH * 0.55, 0);
    animGroup.add(bumper);
    bumperGeo.dispose();
  }
  boltGeo.dispose();

  // 2. Twin Sculpted Pylons & Upper Crossbeam
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.024 * S, 2, L.smooth, 0.96));
  const pylonL = markNamedPart(makeMesh('ad_pylon_l', pylonGeo, matChassis));
  pylonL.position.set(L.pylonX, L.collarTopY + L.pylonH * 0.5 - 0.025 * S, 0);
  animGroup.add(pylonL);

  const pylonR = markNamedPart(makeMesh('ad_pylon_r', pylonGeo, matChassis));
  pylonR.position.set(-L.pylonX, L.collarTopY + L.pylonH * 0.5 - 0.025 * S, 0);
  animGroup.add(pylonR);
  pylonGeo.dispose();

  const accentStripGeo = makeRoundedBox(0.018 * S, L.screenFrameH * 0.78, 0.022 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`ad_pylon_glow_${sx > 0 ? 'l' : 'r'}`, accentStripGeo, matHoloCore, false);
    strip.position.set(sx * (L.pylonX + L.pylonW * 0.5 - 0.002 * S), L.screenFrameY, L.pylonD * 0.30);
    animGroup.add(strip);
  }
  accentStripGeo.dispose();

  const topBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topBeamW, L.topBeamH, L.topBeamD, 0.022 * S, 2, L.smooth, 0.96));
  const topBeam = markNamedPart(makeMesh('ad_top_crossbeam', topBeamGeo, matChassis));
  topBeam.position.set(0, L.topBeamY, 0);
  animGroup.add(topBeam);
  topBeamGeo.dispose();

  // 3. Lower Console Bay & Recessed Keypad
  const consoleGeo = makeRecessedPanel(L.innerW + 0.04 * S, L.consoleH, L.consoleD, 0.045 * S, 0.045 * S, 0.014 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('ad_lower_console', consoleGeo, matTrim));
  consoleMesh.position.set(0, L.consoleY, 0);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const keypadBackingGeo = makeRoundedBox(L.innerW * 0.62, L.consoleH * 0.46, 0.016 * S, 0.005 * S, 1, 2.6);
  const keypadBacking = makeMesh('ad_keypad_backing', keypadBackingGeo, matMetal);
  keypadBacking.position.set(0, L.consoleY + 0.04 * S, L.consoleD * 0.5 - 0.045 * S + 0.008 * S);
  animGroup.add(keypadBacking);
  keypadBackingGeo.dispose();

  mountSurfaceDecal('ad_keypad_decal', keypadBacking, matKeypadDecal, [L.innerW * 0.56, L.consoleH * 0.40], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.84, 0.036 * S, 0.11 * S, 0.010 * S, 1, 2.6));
  const ledgeMesh = markNamedPart(makeMesh('ad_console_ledge', ledgeGeo, matMetal));
  ledgeMesh.position.set(0, L.consoleY - L.consoleH * 0.28, L.consoleD * 0.5 + 0.036 * S);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  // 4. Main Recessed Ad Display Housing, 512px Screen Decal & Protective Glass
  const frameGeo = makeRecessedPanel(L.screenFrameW, L.screenFrameH, L.screenFrameD, L.frameBorder, L.frameRecessD, 0.016 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('ad_display_frame', frameGeo, matChassis));
  frameMesh.position.set(0, L.screenFrameY, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const screenBackingGeo = makeRoundedBox(L.screenW + 0.02 * S, L.screenH + 0.02 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const screenBacking = markNamedPart(makeMesh('ad_screen_backing', screenBackingGeo, matTrim));
  screenBacking.position.set(0, L.screenFrameY, L.screenFrameD * 0.5 - L.frameRecessD + 0.010 * S);
  animGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('ad_main_screen_decal', screenBacking, matScreenDecal, [L.screenW, L.screenH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW + 0.012 * S, L.screenH + 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const frontGlass = markNamedPart(makeMesh('ad_screen_glass', glassGeo, matGlass, false));
  frontGlass.position.set(0, L.screenFrameY, L.screenFrameD * 0.5 - 0.014 * S);
  animGroup.add(frontGlass);
  glassGeo.dispose();

  // 5. Rear 3/4 Polish: Power Junction Box, Cooling Radiator Fins & Braided Conduit
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearBoxW, L.rearBoxH, L.rearBoxD, 0.018 * S, 2, L.smooth));
  const rearBox = markNamedPart(makeMesh('ad_rear_junction_box', rearBoxGeo, matTrim));
  rearBox.position.set(0, L.screenFrameY, -L.screenFrameD * 0.5 - L.rearBoxD * 0.5 + 0.018 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearBoxW * 0.78, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`ad_rear_cooling_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(
      0,
      L.screenFrameY + L.rearBoxH * 0.28 - i * 0.085 * S,
      -L.screenFrameD * 0.5 - L.rearBoxD + 0.010 * S
    );
    animGroup.add(fin);
  }
  finGeo.dispose();

  const cablePts = [
    [-0.16 * S, L.collarTopY - 0.02 * S, -L.collarD * 0.34],
    [-0.18 * S, L.consoleY, -L.consoleD * 0.5 - 0.055 * S],
    [-0.14 * S, L.screenFrameY - L.rearBoxH * 0.36, -L.screenFrameD * 0.5 - L.rearBoxD * 0.55],
    [-0.10 * S, L.screenFrameY - L.rearBoxH * 0.24, -L.screenFrameD * 0.5 - L.rearBoxD * 0.35]
  ];
  const cableGeo = makeTaperedTube(cablePts, [L.rCable, L.rCable * 0.95, L.rCable * 0.95, L.rCable], 14, 8);
  const cableMesh = markNamedPart(makeMesh('ad_rear_power_cable', cableGeo, matMetal));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  const rearLedGeo = makeRoundedBox(0.09 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const rearLed = makeMesh('ad_rear_status_led', rearLedGeo, matHoloCore, false);
  rearLed.position.set(L.rearBoxW * 0.24, L.screenFrameY - L.rearBoxH * 0.30, -L.screenFrameD * 0.5 - L.rearBoxD + 0.012 * S);
  animGroup.add(rearLed);
  rearLedGeo.dispose();

  // 6. Upper Optical Emitter Bar & 3 Lenses (Top-Down Detail)
  const emitterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.emitterW, L.emitterH, L.emitterD, 0.020 * S, 2, L.smooth, 0.92));
  const emitterBar = markNamedPart(makeMesh('ad_holo_emitter_bar', emitterGeo, matTrim));
  emitterBar.position.set(0, L.emitterY, 0);
  animGroup.add(emitterBar);
  emitterGeo.dispose();

  const lensRingGeo = makeLatheProfile([
    [0, 0], [L.rLens * 1.25, 0], [L.rLens * 1.25, 0.026 * S], [L.rLens * 0.95, 0.034 * S], [0, 0.034 * S]
  ], 14);
  const lensCoreGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.78, 0], [L.rLens * 0.78, 0.016 * S], [0, 0.022 * S]
  ], 12);
  for (const [idx, lx] of [[-0.22 * S], [0], [0.22 * S]].map((v, i) => [i + 1, v[0]])) {
    const ring = makeMesh(`ad_emitter_bezel_${idx}`, lensRingGeo, matMetal);
    ring.position.set(lx, L.emitterY + L.emitterH * 0.5 - 0.008 * S, 0);
    animGroup.add(ring);

    const core = makeMesh(`ad_emitter_lens_${idx}`, lensCoreGeo, matHoloCore, false);
    core.position.set(lx, L.emitterY + L.emitterH * 0.5 + 0.022 * S, 0);
    animGroup.add(core);
  }
  lensRingGeo.dispose();
  lensCoreGeo.dispose();

  // 7. Holographic Core Pivot, Projection Beam & Floating Holo-Banner
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.holoCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] },
    idleMotion: { bobAmpMeters: 0.025, bobHz: 0.65 }
  }));

  const beamH = L.holoGapY + L.holoPanelH * 0.35;
  const beamGeo = makeLatheProfile([
    [0, 0], [L.emitterW * 0.32, 0], [L.holoPanelW * 0.44, beamH], [0, beamH]
  ], 16);
  const beamMesh = markNamedPart(makeMesh('ad_holo_beam_cone', beamGeo, matHoloBeam, false));
  beamMesh.position.set(0, -(L.holoPanelH * 0.5 + L.holoGapY) + 0.01 * S, 0);
  beamMesh.userData.allowFloat = true;
  corePivot.add(beamMesh);
  beamGeo.dispose();

  const holoCardGeo = makeRoundedBox(L.holoPanelW, L.holoPanelH, 0.012 * S, 0.004 * S, 1, 2.2);
  const holoCard = markNamedPart(makeMesh('ad_holo_banner_card', holoCardGeo, matHoloBanner, false));
  holoCard.userData.allowFloat = true;
  corePivot.add(holoCard);
  holoCardGeo.dispose();

  const holoBracketGeo = makeRoundedBox(0.024 * S, L.holoPanelH * 1.08, 0.026 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const hBracket = makeMesh(`ad_holo_bracket_${sx > 0 ? 'l' : 'r'}`, holoBracketGeo, matHoloCore, false);
    hBracket.position.set(sx * (L.holoPanelW * 0.5 + 0.028 * S), 0, 0);
    hBracket.userData.allowFloat = true;
    corePivot.add(hBracket);
  }
  holoBracketGeo.dispose();

  // 8. Structure Knob A: Asymmetric Side Neon Blade Sign + Opposite Sensor Pod
  if (L.hasSideHoloWings) {
    const bladeW = 0.24 * S;
    const bladeH = L.screenFrameH * 0.86;
    const bladeD = 0.056 * S;
    const bladeX = L.pylonX + L.pylonW * 0.5 + 0.14 * S + bladeW * 0.5;
    const bladeY = L.screenFrameY + 0.06 * S;

    const bladeHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(bladeW, bladeH, bladeD, 0.014 * S, 2, L.smooth));
    const bladeHousing = markNamedPart(makeMesh('ad_side_blade_sign', bladeHousingGeo, matTrim));
    bladeHousing.position.set(bladeX, bladeY, 0);
    animGroup.add(bladeHousing);
    bladeHousingGeo.dispose();

    mountSurfaceDecal('ad_side_blade_front_decal', bladeHousing, matSideDecal, [bladeW * 0.82, bladeH * 0.88], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('ad_side_blade_back_decal', bladeHousing, matSideDecal, [bladeW * 0.82, bladeH * 0.88], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    for (const [bIdx, by] of [[1, bladeY + bladeH * 0.30], [2, bladeY - bladeH * 0.30]]) {
      makeStrutBetween(
        `ad_side_blade_strut_${bIdx}`,
        [L.pylonX + L.pylonW * 0.42, by, 0],
        [bladeX - bladeW * 0.44, by, 0],
        0.020 * S,
        matMetal,
        { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const podX = -(L.pylonX + L.pylonW * 0.5 + 0.12 * S);
    const podY = L.topBeamY - 0.14 * S;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.16 * S, 0.018 * S, 2, L.smooth));
    const podMesh = markNamedPart(makeMesh('ad_sensor_pod', podGeo, matChassis));
    podMesh.position.set(podX, podY, 0.03 * S);
    animGroup.add(podMesh);
    podGeo.dispose();

    const podLensGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.020 * S], [0, 0.024 * S]], 10);
    const podLens = makeMesh('ad_sensor_lens', podLensGeo, matHoloCore, false);
    podLens.rotation.x = Math.PI * 0.5;
    podLens.position.set(podX, podY, 0.105 * S);
    animGroup.add(podLens);
    podLensGeo.dispose();

    makeStrutBetween(
      'ad_sensor_pod_arm',
      [-(L.pylonX + L.pylonW * 0.42), podY, 0.02 * S],
      [podX + 0.03 * S, podY, 0.03 * S],
      0.018 * S,
      matMetal,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 9. Structure Knob B: Cantilevered Glare Canopy Hood & Top Antenna Array
  if (L.hasCanopyHood) {
    const hoodPts = [
      [-0.02 * S, 0.06 * S],
      [0.34 * S, 0.02 * S],
      [0.36 * S, -0.025 * S],
      [-0.02 * S, -0.015 * S]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.topBeamW * 0.94, 0.012 * S, {
      axis: 'x',
      cornerRadius: 0.010 * S,
      bevelSegments: 2
    }));
    const hoodMesh = markNamedPart(makeMesh('ad_canopy_hood', hoodGeo, matTrim));
    hoodMesh.position.set(0, L.topBeamY - 0.01 * S, L.topBeamD * 0.5 - 0.01 * S);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `ad_hood_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.pylonX, L.topBeamY - 0.18 * S, L.pylonD * 0.44],
        [sx * L.pylonX, L.topBeamY - 0.01 * S, L.topBeamD * 0.5 + 0.24 * S],
        0.014 * S,
        matMetal,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const antMastGeo = makeLatheProfile([
      [0, 0], [L.rAnt * 1.4, 0], [L.rAnt, 0.28 * S], [L.rAnt * 0.5, 0.34 * S], [0, 0.34 * S]
    ], 8);
    const antL = markNamedPart(makeMesh('ad_top_antenna_l', antMastGeo, matMetal));
    antL.position.set(L.pylonX, L.topBeamY + L.topBeamH * 0.5 - 0.015 * S, -L.topBeamD * 0.26);
    animGroup.add(antL);

    const antTipGeo = new THREE.SphereGeometry(L.rAnt * 1.35, 8, 6);
    const antTip = makeMesh('ad_top_antenna_tip', antTipGeo, matHoloCore, false);
    antTip.position.set(L.pylonX, L.topBeamY + L.topBeamH * 0.5 + 0.325 * S, -L.topBeamD * 0.26);
    animGroup.add(antTip);
    antMastGeo.dispose();
    antTipGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.consoleY - L.consoleH * 0.28 + 0.018 * S, L.consoleD * 0.5 + 0.036 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topBeamY + L.topBeamH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, pylonL, pylonR, frameMesh, topBeam], {
    name: 'col_holo_street_ad',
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