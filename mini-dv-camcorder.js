// Asset: mini_dv_camcorder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'mini_dv_camcorder',
  name: 'Retro Mini DV Camcorder',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'retro_electronics', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'camcorder', 'minidv', 'camera', 'video', 'y2k', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cold-shoe accessory mount for external shotgun mic or video light',
    interior_socket: 'Left-side recessed LCD control bay status anchor',
    slot_1: 'Front optical lens filter thread for matte box or wide-angle adapter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_handycam',
      options: ['silver_handycam', 'obsidian_pro', 'y2k_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.52,
      max: 0.76,
      step: 0.04
    },
    hasTopHandleAndMic: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Silver Handycam Pro',
      values: { colorway: 'silver_handycam', accentColor: '', bodyLength: 0.62, hasTopHandleAndMic: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Palm MiniDV',
      values: { colorway: 'y2k_cobalt', accentColor: '', bodyLength: 0.52, hasTopHandleAndMic: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Broadcast Obsidian Rig',
      values: { colorway: 'obsidian_pro', accentColor: '', bodyLength: 0.76, hasTopHandleAndMic: true, openAmount: 0.90, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'NightShot IR Recording',
      values: { colorway: 'obsidian_pro', accentColor: '#3FB950', bodyLength: 0.66, hasTopHandleAndMic: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Consumer Handycam',
      values: { colorway: 'silver_handycam', accentColor: '#FF9E2C', bodyLength: 0.58, hasTopHandleAndMic: false, openAmount: 0.65, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_minidv_cassette_pack',
    'retro_crt_field_monitor',
    'retro_boombox_stereo',
    'retro_tripod_dolly_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_handycam', 'obsidian_pro', 'y2k_cobalt'], 'silver_handycam');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.52, 0.76, 0.62);
  const hasTopHandleAndMic = options.hasTopHandleAndMic !== undefined ? Boolean(options.hasTopHandleAndMic) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasTopHandleAndMic, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    silver_handycam: {
      body: '#C6CED8',
      trim: '#4A525E',
      grip: '#2B3038',
      metal: '#B8C4D0',
      darkMetal: '#343B44',
      strap: '#3D3530',
      accent: '#E63946',
      lcdTint: '#00E5FF'
    },
    obsidian_pro: {
      body: '#363C46',
      trim: '#525A66',
      grip: '#1E2228',
      metal: '#9CA6B2',
      darkMetal: '#262B33',
      strap: '#2B2624',
      accent: '#FF3B4E',
      lcdTint: '#3FB950'
    },
    y2k_cobalt: {
      body: '#3668B8',
      trim: '#D2DBE6',
      grip: '#262C36',
      metal: '#C4CFD9',
      darkMetal: '#2E3642',
      strap: '#2E3440',
      accent: '#FF9E2C',
      lcdTint: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_handycam;
  const tallyHex = resolveHex(accentColor, pal.accent);
  const hudHex = resolveHex(accentColor, pal.lcdTint);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const bodyL = bodyLength * S;
  const bodyW = 0.25 * S;
  const bodyH = 0.28 * S;
  const footH = 0.024 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const rLens = 0.105 * S;
  const lensLen = 0.16 * S;
  const lensY = bodyCenterY + 0.015 * S;
  const lensStartZ = bodyL * 0.5 - 0.012 * S;
  const bayW = bodyL * 0.56;
  const bayH = bodyH * 0.68;
  const bayZ = -bodyL * 0.02;
  const bayY = bodyCenterY - 0.008 * S;
  const lcdW = bayW * 0.96;
  const lcdH = bayH * 0.94;
  const lcdThick = 0.028 * S;
  const lcdHingeZ = bayZ + bayW * 0.5 - 0.008 * S;
  const evfHingeY = footH + bodyH - 0.012 * S;
  const evfHingeZ = -bodyL * 0.34;
  const handleTopY = footH + bodyH + 0.165 * S;

  const L = strictLayout({
    S, bodyL, bodyW, bodyH, footH, bodyCenterY,
    rLens, lensLen, lensY, lensStartZ,
    bayW, bayH, bayZ, bayY,
    lcdW, lcdH, lcdThick, lcdHingeZ,
    evfHingeY, evfHingeZ, handleTopY,
    hasTopHandleAndMic
  });

  const matBody = makeMat('mat_cam_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_cam_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.18, hdrMetalness: 0.45
  });
  const matGrip = makeMat('mat_cam_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
  });
  const matDarkMetal = makeMat('mat_cam_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matBrass = makeMat('mat_cam_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStrap = makeMat('mat_cam_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
    color: '#3A7CA5', roughness: 0.08, metalness: 0.28,
    transparent: true, opacity: 0.54, depthWrite: false
  });
  const matTally = makeMat('mat_cam_tally', 'emissive_core', {
    color: tallyHex, roughness: 0.14, metalness: 0.08,
    emissive: tallyHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: tallyHex, dayEmissiveIntensity: 0.42,
    nightEmissive: tallyHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matLcdScreen = makeCanvasDecal('mat_cam_lcd_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B141D';
    ctx2d.fillRect(0, 0, w, h);
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#12263A');
    grad.addColorStop(0.55, '#0F1C2A');
    grad.addColorStop(1, '#1A2D3B');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.35)';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 22, h * 0.5);
    ctx2d.lineTo(w * 0.5 + 22, h * 0.5);
    ctx2d.moveTo(w * 0.5, h * 0.5 - 22);
    ctx2d.lineTo(w * 0.5, h * 0.5 + 22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF3B4E';
    ctx2d.beginPath();
    ctx2d.arc(54, 54, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('REC', 76, 63, 90);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('SP  DV', 180, 63, 140);
    ctx2d.fillStyle = '#E6F1FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('00:14:28:09', 42, h - 42, 220);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(w - 116, 40, 62, 26);
    ctx2d.fillRect(w - 52, 47, 8, 12);
    ctx2d.fillStyle = '#0B141D';
    ctx2d.fillRect(w - 110, 46, 16, 14);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('12.08.2002', w - 180, h - 42, 140);
    for (let i = 0; i < 8; i++) {
      ctx2d.fillStyle = i < 5 ? '#3FB950' : (i < 7 ? '#FF9E2C' : '#FF3B4E');
      ctx2d.fillRect(42 + i * 20, h - 88, 14, 14);
    }
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.08,
    dayEmissive: hudHex, dayEmissiveIntensity: 0.34,
    nightEmissive: hudHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matLcdLidBadge = makeCanvasDecal('mat_cam_lcd_lid_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('MiniDV', 32, 66, w - 64);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('3CCD · DIGITAL HANDY', 32, 106, w - 64);
  }, { width: 384, height: 128, transparent: false, roughness: 0.28, metalness: 0.35 });

  const matBayDecal = makeCanvasDecal('mat_cam_bay_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#525964';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#9BA4B0';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('VCR / MENU / VOLUME', 28, 44, w - 56);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 6; c++) {
        ctx2d.fillStyle = '#0F1318';
        ctx2d.beginPath();
        ctx2d.arc(w - 150 + c * 20, 96 + r * 20, 5, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    ctx2d.fillStyle = '#3A414A';
    ctx2d.fillRect(28, 76, 176, 92);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 76, 176, 92);
    ctx2d.fillStyle = '#E6F1FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('DV IN / OUT', 46, 128, 140);
  }, { width: 384, height: 224, transparent: false, roughness: 0.58, metalness: 0.12 });

  const matTapeBadge = makeCanvasDecal('mat_cam_tape_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#11161C';
    ctx2d.fillRect(28, 28, w - 56, 78);
    ctx2d.strokeStyle = '#5C6773';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, 78);
    for (const cx of [w * 0.34, w * 0.66]) {
      ctx2d.fillStyle = '#DCE4EC';
      ctx2d.beginPath();
      ctx2d.arc(cx, 67, 22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#252B33';
      ctx2d.beginPath();
      ctx2d.arc(cx, 67, 9, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MiniDV  20x ZOOM', 28, 152, w - 56);
  }, { width: 256, height: 180, transparent: false, roughness: 0.30, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_handycam;
    const tHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.lcdTint);
    if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
    if (matByName.mat_cam_trim) matByName.mat_cam_trim.color.set(p.trim);
    if (matByName.mat_cam_grip) matByName.mat_cam_grip.color.set(p.grip);
    if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
    if (matByName.mat_cam_dark_metal) matByName.mat_cam_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_cam_strap) matByName.mat_cam_strap.color.set(p.strap);
    if (matByName.mat_cam_tally) {
      matByName.mat_cam_tally.color.set(tHex);
      setDayEmissive(matByName.mat_cam_tally, tHex, 0.42);
      setNightEmissive(matByName.mat_cam_tally, tHex, 1.55);
    }
    if (matByName.mat_cam_lcd_screen) {
      setDayEmissive(matByName.mat_cam_lcd_screen, lHex, 0.34);
      setNightEmissive(matByName.mat_cam_lcd_screen, lHex, 1.25);
    }
  });

  // 1. Primary Chassis, Bottom Feet & Tripod Mount Plate
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyL, 0.036 * S, 3, roleProfile.smoothness);
  const bodyMesh = markNamedPart(makeMesh('cam_main_chassis', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const lowerSkirtGeo = makeRoundedBox(L.bodyW + 0.012 * S, 0.048 * S, L.bodyL * 0.92, 0.016 * S, 2, 2.5);
  const lowerSkirt = makeMesh('cam_lower_chassis_trim', lowerSkirtGeo, matTrim);
  lowerSkirt.position.set(0, L.footH + 0.026 * S, 0);
  animGroup.add(lowerSkirt);
  lowerSkirtGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, L.footH], [0, L.footH]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cam_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
      foot.position.set(sx * (L.bodyW * 0.36), 0, sz * (L.bodyL * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const tripodPlateGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.040 * S, 0.012 * S], [0, 0.012 * S]], 16);
  const tripodPlate = makeMesh('cam_tripod_mount_plate', tripodPlateGeo, matBrass);
  tripodPlate.position.set(0, L.footH - 0.008 * S, 0.02 * S);
  animGroup.add(tripodPlate);
  tripodPlateGeo.dispose();

  // 2. Front Multi-Stage Optical Lens Barrel, Rings, Hood & Glass (+Z)
  const lensCollarGeo = makeLatheProfile([
    [0, 0], [L.rLens * 1.14, 0], [L.rLens * 1.12, 0.036 * S],
    [L.rLens * 0.98, 0.042 * S], [L.rLens * 0.96, L.lensLen],
    [L.rLens * 0.78, L.lensLen], [L.rLens * 0.76, L.lensLen - 0.028 * S], [0, L.lensLen - 0.028 * S]
  ], 24);
  const lensBarrel = markNamedPart(makeMesh('cam_lens_barrel', lensCollarGeo, matDarkMetal));
  lensBarrel.rotation.x = Math.PI * 0.5;
  lensBarrel.position.set(0, L.lensY, L.lensStartZ);
  animGroup.add(lensBarrel);
  lensCollarGeo.dispose();

  const focusRingGeo = makeLatheProfile([
    [0, 0], [L.rLens * 1.06, 0], [L.rLens * 1.09, 0.008 * S],
    [L.rLens * 1.09, 0.036 * S], [L.rLens * 1.06, 0.044 * S], [0, 0.044 * S]
  ], 24);
  const focusRing = markNamedPart(makeMesh('cam_focus_ring', focusRingGeo, matMetal));
  focusRing.rotation.x = Math.PI * 0.5;
  focusRing.position.set(0, L.lensY, L.lensStartZ + 0.045 * S);
  animGroup.add(focusRing);
  focusRingGeo.dispose();

  const zoomRingGeo = makeLatheProfile([
    [0, 0], [L.rLens * 1.03, 0], [L.rLens * 1.06, 0.006 * S],
    [L.rLens * 1.06, 0.024 * S], [L.rLens * 1.03, 0.030 * S], [0, 0.030 * S]
  ], 24);
  const zoomRing = makeMesh('cam_zoom_ring', zoomRingGeo, matGrip);
  zoomRing.rotation.x = Math.PI * 0.5;
  zoomRing.position.set(0, L.lensY, L.lensStartZ + 0.098 * S);
  animGroup.add(zoomRing);
  zoomRingGeo.dispose();

  const hoodOuterGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.rLens * 2.15, L.rLens * 1.92, 0.072 * S, 0.022 * S, 0.052 * S, 0.012 * S, { upAxis: '+z' }
  ));
  const lensHood = markNamedPart(makeMesh('cam_lens_hood', hoodOuterGeo, matDarkMetal));
  lensHood.position.set(0, L.lensY, L.lensStartZ + L.lensLen + 0.022 * S);
  animGroup.add(lensHood);
  hoodOuterGeo.dispose();

  const innerOpticGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.72, 0], [L.rLens * 0.72, 0.014 * S], [0, 0.014 * S]
  ], 20);
  const innerOptic = makeMesh('cam_lens_inner_core', innerOpticGeo, matGrip);
  innerOptic.rotation.x = Math.PI * 0.5;
  innerOptic.position.set(0, L.lensY, L.lensStartZ + L.lensLen - 0.030 * S);
  animGroup.add(innerOptic);
  innerOpticGeo.dispose();

  const glassLensGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.74, 0], [L.rLens * 0.72, 0.010 * S],
    [L.rLens * 0.48, 0.020 * S], [0, 0.024 * S]
  ], 22);
  const frontGlass = markNamedPart(makeMesh('cam_lens_front_glass', glassLensGeo, matGlass, false));
  frontGlass.rotation.x = Math.PI * 0.5;
  frontGlass.position.set(0, L.lensY, L.lensStartZ + L.lensLen - 0.018 * S);
  animGroup.add(frontGlass);
  glassLensGeo.dispose();

  // Front Tally LED, IR NightShot Emitter & Built-In Stereo Mic Grille
  const tallyBezelGeo = new THREE.CylinderGeometry(0.015 * S, 0.017 * S, 0.018 * S, 10);
  const tallyBezel = makeMesh('cam_front_tally_bezel', tallyBezelGeo, matMetal);
  tallyBezel.rotation.x = Math.PI * 0.5;
  tallyBezel.position.set(L.bodyW * 0.34, L.footH + L.bodyH - 0.042 * S, L.bodyL * 0.5 + 0.004 * S);
  animGroup.add(tallyBezel);
  tallyBezelGeo.dispose();

  const tallyLedGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const tallyLed = markNamedPart(makeMesh('cam_front_tally_led', tallyLedGeo, matTally, false));
  tallyLed.position.set(L.bodyW * 0.34, L.footH + L.bodyH - 0.042 * S, L.bodyL * 0.5 + 0.013 * S);
  animGroup.add(tallyLed);
  tallyLedGeo.dispose();

  const irPodGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.022 * S, 0.008 * S, 2, 2.4);
  const irPod = makeMesh('cam_front_ir_sensor', irPodGeo, matGrip);
  irPod.position.set(-L.bodyW * 0.30, L.footH + L.bodyH - 0.044 * S, L.bodyL * 0.5 + 0.004 * S);
  animGroup.add(irPod);
  irPodGeo.dispose();

  const builtInMicGeo = makeRoundedBox(0.095 * S, 0.034 * S, 0.042 * S, 0.010 * S, 2, 2.5);
  const builtInMic = makeMesh('cam_front_stereo_mic', builtInMicGeo, matMetal);
  builtInMic.position.set(0, L.footH + 0.060 * S, L.bodyL * 0.5 + 0.006 * S);
  animGroup.add(builtInMic);
  builtInMicGeo.dispose();

  // 3. Left Side (+X): Recessed Control Bay & Articulated Flip-Out LCD Screen (door_l_pivot)
  const bayGeo = makeRecessedPanel(0.036 * S, L.bayH, L.bayW, 0.018 * S, 0.022 * S, 0.006 * S, { upAxis: '+x' });
  const bayMesh = markNamedPart(makeMesh('cam_lcd_recessed_bay', bayGeo, matDarkMetal));
  bayMesh.position.set(L.bodyW * 0.5 - 0.006 * S, L.bayY, L.bayZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  mountSurfaceDecal('cam_bay_controls_decal', bayMesh, matBayDecal, [L.bayW * 0.78, L.bayH * 0.72], {
    face: '+x', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const btnGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.014 * S, 8);
  for (let i = 0; i < 4; i++) {
    const btn = makeMesh(`cam_bay_btn_${i + 1}`, btnGeo, i === 0 ? matTally : matMetal);
    btn.rotation.z = Math.PI * 0.5;
    btn.position.set(L.bodyW * 0.5 - 0.006 * S, L.bayY - L.bayH * 0.34, L.bayZ - L.bayW * 0.28 + i * 0.036 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Flip-out LCD Hinge (Zeroed Rest Pose -> preview angle sunk into door_l_offset)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.bodyW * 0.5 + 0.006 * S, L.bayY, L.lcdHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.48, 0] });

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, L.lcdH * 0.42, 12);
  const hingeBarrel = makeMesh('cam_lcd_hinge_barrel', hingeBarrelGeo, matMetal);
  hingeBarrel.position.set(0, 0, 0);
  doorLOffset.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const lcdBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lcdThick, L.lcdH, L.lcdW, 0.012 * S, 2, 2.5));
  const lcdBezel = markNamedPart(makeMesh('cam_lcd_housing', lcdBezelGeo, matBody));
  lcdBezel.position.set(L.lcdThick * 0.5 + 0.004 * S, 0, -L.lcdW * 0.5 - 0.006 * S);
  doorLOffset.add(lcdBezel);
  lcdBezelGeo.dispose();

  const lcdInnerFrameGeo = makeRecessedPanel(0.012 * S, L.lcdH * 0.86, L.lcdW * 0.88, 0.012 * S, 0.006 * S, 0.004 * S, { upAxis: '-x' });
  const lcdInnerFrame = makeMesh('cam_lcd_screen_bezel', lcdInnerFrameGeo, matGrip);
  lcdInnerFrame.position.set(0.005 * S, 0, -L.lcdW * 0.5 - 0.006 * S);
  doorLOffset.add(lcdInnerFrame);
  lcdInnerFrameGeo.dispose();

  mountSurfaceDecal('cam_lcd_liveview_screen', lcdInnerFrame, matLcdScreen, [L.lcdW * 0.80, L.lcdH * 0.74], {
    face: '-x', insideRecess: true, recessDepth: 0.006 * S, surfaceOffset: 0.0045 * S, parent: doorLOffset
  });

  mountSurfaceDecal('cam_lcd_outer_badge', lcdBezel, matLcdLidBadge, [L.lcdW * 0.74, L.lcdH * 0.36], {
    face: '+x', surfaceOffset: 0.0045 * S, parent: doorLOffset
  });

  // 4. Right Side (-X): MiniDV Cassette Door, Grip Pad & Sculpted Padded Hand Strap
  const tapeDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.bodyH * 0.74, L.bodyL * 0.52, 0.010 * S, 2, 2.5));
  const tapeDoor = markNamedPart(makeMesh('cam_minidv_tape_door', tapeDoorGeo, matTrim));
  tapeDoor.position.set(-L.bodyW * 0.5 - 0.006 * S, L.bodyCenterY + 0.004 * S, 0.02 * S);
  animGroup.add(tapeDoor);
  tapeDoorGeo.dispose();

  mountSurfaceDecal('cam_tape_door_badge', tapeDoor, matTapeBadge, [L.bodyL * 0.40, L.bodyH * 0.48], {
    face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const strapGeo = makeTaperedTube([
    [-L.bodyW * 0.5 + 0.004 * S, L.bodyCenterY + 0.048 * S, L.bodyL * 0.28],
    [-L.bodyW * 0.5 - 0.068 * S, L.bodyCenterY + 0.010 * S, L.bodyL * 0.12],
    [-L.bodyW * 0.5 - 0.078 * S, L.bodyCenterY - 0.015 * S, -L.bodyL * 0.08],
    [-L.bodyW * 0.5 + 0.004 * S, L.bodyCenterY - 0.056 * S, -L.bodyL * 0.28]
  ], [0.022 * S, 0.036 * S, 0.022 * S], 18, 10, {
    profile: 'strap', aspect: 0.28, widthHint: [0, 1, 0]
  });
  const handStrap = markNamedPart(makeMesh('cam_padded_hand_strap', strapGeo, matStrap));
  animGroup.add(handStrap);
  strapGeo.dispose();

  const lugGeo = makeRoundedBox(0.022 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.4);
  const lugFront = makeMesh('cam_strap_lug_front', lugGeo, matMetal);
  lugFront.position.set(-L.bodyW * 0.5 - 0.006 * S, L.bodyCenterY + 0.048 * S, L.bodyL * 0.28);
  const lugRear = makeMesh('cam_strap_lug_rear', lugGeo, matMetal);
  lugRear.position.set(-L.bodyW * 0.5 - 0.006 * S, L.bodyCenterY - 0.056 * S, -L.bodyL * 0.28);
  animGroup.add(lugFront, lugRear);
  lugGeo.dispose();

  // 5. Rear (-Z): Chunky Lithium Battery Pack, Thumb REC Trigger, Port Cover & Tilting EVF (lid_pivot)
  const batteryGeo = makeRoundedBox(L.bodyW * 0.62, L.bodyH * 0.54, 0.095 * S, 0.016 * S, 2, 2.5);
  const batteryPack = markNamedPart(makeMesh('cam_battery_pack', batteryGeo, matGrip));
  batteryPack.position.set(0.018 * S, L.bodyCenterY - 0.030 * S, -L.bodyL * 0.5 - 0.034 * S);
  animGroup.add(batteryPack);
  batteryGeo.dispose();

  const battRibGeo = makeRoundedBox(L.bodyW * 0.54, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const ry of [-0.032, 0.0, 0.032]) {
    const rib = makeMesh(`cam_battery_rib_${ry > 0 ? 't' : (ry < 0 ? 'b' : 'm')}`, battRibGeo, matDarkMetal);
    rib.position.set(0.018 * S, L.bodyCenterY - 0.030 * S + ry * S, -L.bodyL * 0.5 - 0.080 * S);
    animGroup.add(rib);
  }
  battRibGeo.dispose();

  const recBtnGeo = new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.020 * S, 12);
  const rearRecBtn = markNamedPart(makeMesh('cam_rear_rec_button', recBtnGeo, matTally, false));
  rearRecBtn.rotation.x = Math.PI * 0.5;
  rearRecBtn.position.set(-L.bodyW * 0.34, L.bodyCenterY + 0.022 * S, -L.bodyL * 0.5 - 0.006 * S);
  animGroup.add(rearRecBtn);
  recBtnGeo.dispose();

  const rearDialGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.018 * S], [0.024 * S, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const rearDial = makeMesh('cam_rear_mode_dial', rearDialGeo, matMetal);
  rearDial.rotation.x = -Math.PI * 0.5;
  rearDial.position.set(-L.bodyW * 0.34, L.bodyCenterY - 0.052 * S, -L.bodyL * 0.5 - 0.002 * S);
  animGroup.add(rearDial);
  rearDialGeo.dispose();

  // Rear Tilting Electronic Viewfinder (lid_pivot at Z <= 0, swings upward around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.evfHingeY, L.evfHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 0] },
    defaultOpenRatio: 0.25
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_evf_offset', { rot: [-0.20, 0, 0] });

  const evfBodyGeo = makeRoundedBox(0.082 * S, 0.068 * S, 0.135 * S, 0.016 * S, 2, 2.5);
  const evfBody = markNamedPart(makeMesh('cam_evf_housing', evfBodyGeo, matDarkMetal));
  evfBody.position.set(0, 0.024 * S, -0.055 * S);
  lidOffset.add(evfBody);
  evfBodyGeo.dispose();

  const eyecupGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, 0.028 * S], [0.044 * S, 0.048 * S],
    [0.038 * S, 0.052 * S], [0.026 * S, 0.034 * S], [0, 0.020 * S]
  ], 18);
  const evfEyecup = markNamedPart(makeMesh('cam_evf_eyecup', eyecupGeo, matGrip));
  evfEyecup.rotation.x = -Math.PI * 0.5;
  evfEyecup.position.set(0, 0.024 * S, -0.118 * S);
  lidOffset.add(evfEyecup);
  eyecupGeo.dispose();

  const evfGlassGeo = new THREE.CylinderGeometry(0.020 * S, 0.008 * S, 12);
  const evfGlass = makeMesh('cam_evf_glass', evfGlassGeo, matGlass, false);
  evfGlass.rotation.x = Math.PI * 0.5;
  evfGlass.position.set(0, 0.024 * S, -0.138 * S);
  lidOffset.add(evfGlass);
  evfGlassGeo.dispose();

  // 6. Top Deck Controls (+Y): Zoom Rocker, Photo Shutter, Cold Shoe & Optional Pro Top Handle + Shotgun Mic
  const topRockerGeo = makeBeveledExtrude(
    [[-0.018 * S, -0.036 * S], [0.018 * S, -0.036 * S], [0.022 * S, 0.036 * S], [-0.022 * S, 0.036 * S]],
    0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 }
  );
  const zoomRocker = markNamedPart(makeMesh('cam_top_zoom_rocker', topRockerGeo, matMetal));
  zoomRocker.position.set(-L.bodyW * 0.30, L.footH + L.bodyH + 0.006 * S, 0.05 * S);
  animGroup.add(zoomRocker);
  topRockerGeo.dispose();

  const shutterGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.016 * S, 12);
  const shutterBtn = makeMesh('cam_top_photo_shutter', shutterGeo, matMetal);
  shutterBtn.position.set(-L.bodyW * 0.30, L.footH + L.bodyH + 0.006 * S, -0.045 * S);
  animGroup.add(shutterBtn);
  shutterGeo.dispose();

  const coldShoeGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.068 * S, 0.020 * S, 0.068 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }
  ));
  const coldShoe = markNamedPart(makeMesh('cam_top_cold_shoe', coldShoeGeo, matDarkMetal));
  coldShoe.position.set(0, L.footH + L.bodyH + 0.006 * S, 0.08 * S);
  animGroup.add(coldShoe);
  coldShoeGeo.dispose();

  let topStackY = L.footH + L.bodyH + 0.018 * S;
  let topStackZ = 0.08 * S;

  if (L.hasTopHandleAndMic) {
    const handleBarGeo = makeRoundedBox(0.072 * S, 0.046 * S, L.bodyL * 0.56, 0.016 * S, 2, 2.5);
    const handleBar = markNamedPart(makeMesh('cam_pro_top_handle', handleBarGeo, matBody));
    handleBar.position.set(0, L.handleTopY - 0.022 * S, 0.02 * S);
    animGroup.add(handleBar);
    handleBarGeo.dispose();

    const handleGripGeo = makeRoundedBox(0.078 * S, 0.032 * S, L.bodyL * 0.32, 0.012 * S, 2, 2.4);
    const handleGrip = makeMesh('cam_pro_handle_grip', handleGripGeo, matGrip);
    handleGrip.position.set(0, L.handleTopY - 0.032 * S, 0.01 * S);
    animGroup.add(handleGrip);
    handleGripGeo.dispose();

    makeStrutBetween('cam_handle_stanchion_front',
      [0, L.footH + L.bodyH - 0.015 * S, L.bodyL * 0.24],
      [0, L.handleTopY - 0.022 * S, L.bodyL * 0.24],
      [0.028 * S, 0.024 * S], matDarkMetal, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
    makeStrutBetween('cam_handle_stanchion_rear',
      [0, L.footH + L.bodyH - 0.015 * S, -L.bodyL * 0.20],
      [0, L.handleTopY - 0.022 * S, -L.bodyL * 0.20],
      [0.028 * S, 0.024 * S], matDarkMetal, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );

    const micClampGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.056 * S, 0.010 * S, 2, 2.4);
    const micClamp = makeMesh('cam_shotgun_mic_clamp', micClampGeo, matMetal);
    micClamp.position.set(-0.046 * S, L.handleTopY + 0.010 * S, L.bodyL * 0.20);
    animGroup.add(micClamp);
    micClampGeo.dispose();

    const micBarrelGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.022 * S, 0.14 * S], [0.026 * S, 0.145 * S], [0, 0.145 * S]
    ], 16);
    const micBarrel = markNamedPart(makeMesh('cam_shotgun_mic_barrel', micBarrelGeo, matDarkMetal));
    micBarrel.rotation.x = Math.PI * 0.5;
    micBarrel.position.set(-0.046 * S, L.handleTopY + 0.018 * S, L.bodyL * 0.12);
    animGroup.add(micBarrel);
    micBarrelGeo.dispose();

    const foamGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.036 * S, 0.018 * S], [0.036 * S, 0.14 * S],
      [0.028 * S, 0.165 * S], [0, 0.172 * S]
    ], 18);
    const micFoam = markNamedPart(makeMesh('cam_shotgun_mic_windscreen', foamGeo, matGrip));
    micFoam.rotation.x = Math.PI * 0.5;
    micFoam.position.set(-0.046 * S, L.handleTopY + 0.018 * S, L.bodyL * 0.12 + 0.135 * S);
    animGroup.add(micFoam);
    foamGeo.dispose();

    const handleShoeGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      0.058 * S, 0.018 * S, 0.058 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' }
    ));
    const handleShoe = makeMesh('cam_handle_top_shoe', handleShoeGeo, matMetal);
    handleShoe.position.set(0, L.handleTopY + 0.004 * S, -0.02 * S);
    animGroup.add(handleShoe);
    handleShoeGeo.dispose();

    topStackY = L.handleTopY + 0.016 * S;
    topStackZ = -0.02 * S;
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topStackY, topStackZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.bodyW * 0.5 - 0.005 * S, L.bayY, L.bayZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.lensY, L.lensStartZ + L.lensLen + 0.058 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(bodyMesh, { name: 'col_camcorder_body', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(doorLOffset, { name: 'col_camcorder_lcd', type: 'box', parentNode: doorLOffset, layer: 'prop' });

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