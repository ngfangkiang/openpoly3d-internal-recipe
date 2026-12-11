// Asset: museum_audio_post | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal curator interactive audio guide post with slanted console, brochure drawer, rear amp service bay, handset & reading light.

export const meta = {
  id: 'museum_audio_post',
  name: 'Museum Audio Guide Post',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'interactive_kiosk', 'openable_drawer', 'service_door', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'audio', 'kiosk', 'lectern', 'plaque', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the slanted audio console deck for small guide cards or props',
    interior_socket: 'Inside the sliding front brochure tray for gallery maps or leaflets',
    top_stack: 'Upper rear console ledge for status indicators or exhibit tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'curator_walnut',
      options: ['curator_walnut', 'gallery_marble', 'modern_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.98,
      max: 1.34,
      step: 0.06
    },
    hasHandset: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasReadingLight: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Curator Walnut Audio Post',
      values: { colorway: 'curator_walnut', accentColor: '', postHeight: 1.16, hasHandset: true, hasReadingLight: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Accessibility Station',
      values: { colorway: 'gallery_marble', accentColor: '', postHeight: 0.98, hasHandset: false, hasReadingLight: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Obsidian Service Open',
      values: { colorway: 'modern_obsidian', accentColor: '', postHeight: 1.34, hasHandset: true, hasReadingLight: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'After-Hours Gallery Glow',
      values: { colorway: 'curator_walnut', accentColor: '#FF9E2C', postHeight: 1.22, hasHandset: true, hasReadingLight: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Minimal Marble Listening Stand',
      values: { colorway: 'gallery_marble', accentColor: '#00E5FF', postHeight: 1.10, hasHandset: true, hasReadingLight: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'museum_glass_vitrine_case',
    'museum_gallery_bench',
    'museum_exhibit_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['curator_walnut', 'gallery_marble', 'modern_obsidian'], 'curator_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.98, 1.34, 1.16);
  const hasHandset = options.hasHandset !== undefined ? Boolean(options.hasHandset) : true;
  const hasReadingLight = options.hasReadingLight !== undefined ? Boolean(options.hasReadingLight) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasHandset, hasReadingLight, openAmount, nightMode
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
    curator_walnut:  { body: '#6E4528', plinth: '#363B44', trim: '#D4A24C', dark: '#292E36', accent: '#8E2B38', glow: '#FF9E2C', screen: '#00E5FF' },
    gallery_marble:  { body: '#D9D3C7', plinth: '#5C626E', trim: '#C8A35A', dark: '#343A44', accent: '#2F6FD6', glow: '#FFF0B8', screen: '#38BDF8' },
    modern_obsidian: { body: '#363C46', plinth: '#23272F', trim: '#B8C4D0', dark: '#1D2128', accent: '#C93B4B', glow: '#00E5FF', screen: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.curator_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);
  const screenGlowHex = resolveHex(accentColor, pal.screen);

  const smoothVal = roleProfile.smoothness || 2.45;
  const footH = 0.018;
  const plinthW = 0.48;
  const plinthD = 0.44;
  const plinthLowH = 0.052;
  const plinthUpH = 0.036;
  const plinthTopY = footH + plinthLowH + plinthUpH - 0.008;
  const pedW = 0.34;
  const pedD = 0.28;
  const consoleW = 0.46;
  const consoleD = 0.34;
  const consoleH = 0.088;
  const consoleTilt = 0.42;
  const colH = postHeight - plinthTopY - 0.14;
  const colTopY = plinthTopY + colH - 0.012;
  const drawerW = 0.24;
  const drawerH = 0.072;
  const drawerD = 0.22;
  const drawerStroke = 0.16;
  const drawerY = plinthTopY + colH * 0.66;
  const rearBayW = 0.24;
  const rearBayH = 0.34;
  const rearBayD = 0.056;
  const rearBayY = plinthTopY + colH * 0.46;
  const rearDoorZ = -pedD * 0.5 - 0.040;
  const rDial = 0.024;
  const rMedallion = 0.058;
  const rButton = 0.012;

  const L = strictLayout({
    postHeight, footH, plinthW, plinthD, plinthLowH, plinthUpH, plinthTopY,
    pedW, pedD, colH, colTopY, consoleW, consoleD, consoleH, consoleTilt,
    drawerW, drawerH, drawerD, drawerStroke, drawerY,
    rearBayW, rearBayH, rearBayD, rearBayY, rearDoorZ,
    rDial, rMedallion, rButton, hasHandset, hasReadingLight
  });

  const matBody = makeMat('mat_post_body', 'wood_natural', {
    color: pal.body, roughness: 0.74, metalness: 0.02,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matPlinth = makeMat('mat_post_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.86, metalness: 0.03
  });
  const matTrim = makeMat('mat_post_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_post_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_post_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_post_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_post_paper', 'primary_surface', {
    color: '#F3EBD8', roughness: 0.85, metalness: 0.01
  });
  const matGlass = makeMat('mat_post_glass', 'glass_clear', {
    color: '#B8E4FA', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_post_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_audio_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('GALLERY 04 · AUDIO GUIDE', 26, 52, w - 52);
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('TRACK 01: ROYAL BRONZE', 26, 92, w - 52);
    const barHeights = [22, 46, 68, 38, 76, 54, 82, 42, 62, 34, 58, 28, 48, 70, 36, 24];
    for (let i = 0; i < barHeights.length; i++) {
      const bh = barHeights[i];
      ctx2d.fillStyle = i < 9 ? '#00E5FF' : '#3B566E';
      ctx2d.fillRect(28 + i * 28, 192 - bh, 18, bh);
    }
    ctx2d.fillStyle = '#9BB8D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('EN   BM   ZH   TA   [PLAY 02:14]', 26, 232, w - 52);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
    emissive: screenGlowHex, emissiveIntensity: nightMode ? 1.10 : 0.28,
    dayEmissive: screenGlowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: screenGlowHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_audio_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2116';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5DDA2';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AUDIO STATION · 04', w * 0.5, h * 0.64, w - 32);
  }, { width: 384, height: 96, transparent: false, roughness: 0.28, metalness: 0.30 });

  const matEmblemDecal = makeCanvasDecal('mat_audio_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2D2418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, w * 0.22, Math.PI, 0);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.fillRect(w * 0.24, h * 0.48, w * 0.10, h * 0.22);
    ctx2d.fillRect(w * 0.66, h * 0.48, w * 0.10, h * 0.22);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.curator_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    const sHex = rHex(applied.accentColor, p.screen);
    if (matByName.mat_post_body) matByName.mat_post_body.color.set(p.body);
    if (matByName.mat_post_plinth) matByName.mat_post_plinth.color.set(p.plinth);
    if (matByName.mat_post_trim) matByName.mat_post_trim.color.set(p.trim);
    if (matByName.mat_post_dark) matByName.mat_post_dark.color.set(p.dark);
    if (matByName.mat_post_accent) matByName.mat_post_accent.color.set(p.accent);
    if (matByName.mat_post_glow) {
      matByName.mat_post_glow.color.set(gHex);
      setDayEmissive(matByName.mat_post_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_post_glow, gHex, 1.55);
    }
    if (matByName.mat_audio_screen_decal) {
      setDayEmissive(matByName.mat_audio_screen_decal, sHex, 0.28);
      setNightEmissive(matByName.mat_audio_screen_decal, sHex, 1.10);
    }
  });

  // 1. Stepped weighted museum plinth + brass leveling feet
  const footGeo = makeLatheProfile([[0, 0], [0.032, 0], [0.032, 0.008], [0.024, L.footH + 0.006], [0, L.footH + 0.006]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`post_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.055), 0, sz * (L.plinthD * 0.5 - 0.055));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthLowH, L.plinthD, 0.014, 2, smoothVal, 0.96));
  const plinthLow = markNamedPart(makeMesh('post_plinth_lower', plinthLowGeo, matPlinth));
  plinthLow.position.set(0, L.footH + L.plinthLowH * 0.5 - 0.004, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthUpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.056, L.plinthUpH, L.plinthD - 0.056, 0.012, 2, smoothVal, 0.95));
  const plinthUp = markNamedPart(makeMesh('post_plinth_upper', plinthUpGeo, matTrim));
  plinthUp.position.set(0, L.footH + L.plinthLowH + L.plinthUpH * 0.5 - 0.008, 0);
  animGroup.add(plinthUp);
  plinthUpGeo.dispose();

  // 2. Tapered main pedestal column + side recessed wainscoting
  const colGeo = makeRoundedBox(L.pedW, L.colH, L.pedD, 0.018, 2, smoothVal, 0.94);
  const colMesh = markNamedPart(makeMesh('post_column_body', colGeo, matBody));
  colMesh.position.set(0, L.plinthTopY + L.colH * 0.5 - 0.012, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.024, 0.032, L.pedD + 0.024, 0.010, 2, 2.5));
  const baseCollar = makeMesh('post_base_collar', collarGeo, matDark);
  baseCollar.position.set(0, L.plinthTopY + 0.010, 0);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const sidePanelH = L.colH * 0.66;
  const sidePanelD = L.pedD * 0.68;
  const sidePanelY = L.plinthTopY + L.colH * 0.48;
  for (const sgn of [-1, 1]) {
    const sideGeo = makeRecessedPanel(0.026, sidePanelH, sidePanelD, 0.028, 0.012, 0.006, { upAxis: sgn > 0 ? '+x' : '-x' });
    const sidePanel = makeMesh(`post_side_panel_${sgn > 0 ? 'l' : 'r'}`, sideGeo, matBody);
    sidePanel.position.set(sgn * (L.pedW * 0.5 + 0.006), sidePanelY, 0);
    animGroup.add(sidePanel);
    sideGeo.dispose();
  }

  // Front lower wainscoting bay + raised brass medallion emblem
  const frontWainH = L.colH * 0.42;
  const frontWainY = L.plinthTopY + frontWainH * 0.5 + 0.042;
  const frontWainGeo = makeRecessedPanel(L.pedW * 0.76, frontWainH, 0.026, 0.026, 0.012, 0.006, { upAxis: '+z' });
  const frontWain = markNamedPart(makeMesh('post_front_wainscot', frontWainGeo, matBody));
  frontWain.position.set(0, frontWainY, L.pedD * 0.5 + 0.006);
  animGroup.add(frontWain);
  frontWainGeo.dispose();

  const medGeo = makeLatheProfile([[0, 0], [L.rMedallion, 0], [L.rMedallion, 0.010], [L.rMedallion * 0.90, 0.014], [0, 0.014]], 18);
  const medMesh = markNamedPart(makeMesh('post_front_medallion', medGeo, matTrim));
  medMesh.rotation.x = Math.PI * 0.5;
  medMesh.position.set(0, frontWainY, L.pedD * 0.5 + 0.012);
  animGroup.add(medMesh);
  medGeo.dispose();

  mountSurfaceDecal('post_medallion_emblem', medMesh, matEmblemDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
  });

  // 3. Sliding front gallery brochure drawer (prismatic_slide)
  const drawerFrameGeo = makeRecessedPanel(L.drawerW + 0.042, L.drawerH + 0.036, 0.026, 0.018, 0.016, 0.006, { upAxis: '+z' });
  const drawerFrame = makeMesh('post_drawer_frame', drawerFrameGeo, matDark);
  drawerFrame.position.set(0, L.drawerY, L.pedD * 0.5 + 0.005);
  animGroup.add(drawerFrame);
  drawerFrameGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_guide_pivot', animGroup, [0, L.drawerY, L.pedD * 0.5 + 0.014], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014, L.drawerH * 0.72, 0.005, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('post_brochure_tray', drawerBoxGeo, matBody));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016, L.drawerH + 0.012, 0.022, 0.006, 2, 2.5));
  const drawerFace = makeMesh('post_drawer_face', drawerFaceGeo, matBody);
  drawerFace.position.set(0, 0, 0.008);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.016, 0.020, 0.005, 1, 2.6));
  const drawerPull = makeMesh('post_drawer_pull', drawerPullGeo, matTrim);
  drawerPull.position.set(0, 0, 0.024);
  drawerOff.add(drawerFace, drawerPull);
  drawerFaceGeo.dispose();
  drawerPullGeo.dispose();

  const brochureGeo = makeRoundedBox(0.11, 0.006, 0.15, 0.002, 1, 2.4);
  for (let bi = 0; bi < 2; bi++) {
    const pamphlet = makeMesh(`post_brochure_${bi + 1}`, brochureGeo, bi === 0 ? matPaper : matAccent);
    pamphlet.position.set((bi - 0.5) * 0.036, -0.014 + bi * 0.008, -L.drawerD * 0.48);
    pamphlet.rotation.y = (bi === 0 ? -0.08 : 0.11) + (rand() - 0.5) * 0.03;
    drawerOff.add(pamphlet);
  }
  brochureGeo.dispose();

  // 4. Back -Z recessed audio amplifier service bay & outward-swinging service door
  const rearBayGeo = makeRecessedPanel(L.rearBayW, L.rearBayH, L.rearBayD, 0.024, 0.040, 0.006, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('post_rear_service_bay', rearBayGeo, matDark));
  rearBay.position.set(0, L.rearBayY, -L.pedD * 0.5 - 0.012);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const ampBoxGeo = makeRoundedBox(L.rearBayW - 0.064, 0.11, 0.028, 0.006, 1, 2.6);
  const ampBox = makeMesh('post_rear_amp_unit', ampBoxGeo, matPlinth);
  ampBox.position.set(0, L.rearBayY + 0.055, -L.pedD * 0.5 - 0.012);
  const ampLed = makeMesh('post_rear_amp_led', new THREE.SphereGeometry(0.008, 8, 6), matGlow, false);
  ampLed.position.set(-0.052, L.rearBayY + 0.072, -L.pedD * 0.5 - 0.026);
  animGroup.add(ampBox, ampLed);
  ampBoxGeo.dispose();

  const ampKnobGeo = makeLatheProfile([[0, 0], [0.012, 0], [0.012, 0.012], [0.009, 0.014], [0, 0.014]], 10);
  for (const kx of [0.018, 0.052]) {
    const knob = makeMesh(`post_rear_amp_knob_${kx > 0.03 ? '2' : '1'}`, ampKnobGeo, matTrim);
    knob.rotation.x = -Math.PI * 0.5;
    knob.position.set(kx, L.rearBayY + 0.052, -L.pedD * 0.5 - 0.022);
    animGroup.add(knob);
  }
  ampKnobGeo.dispose();

  const ventGeo = makeRoundedBox(L.rearBayW - 0.072, 0.012, 0.012, 0.003, 1, 2.4);
  for (let vi = 0; vi < 4; vi++) {
    const vent = makeMesh(`post_rear_vent_${vi + 1}`, ventGeo, matTrim);
    vent.position.set(0, L.rearBayY - 0.035 - vi * 0.024, -L.pedD * 0.5 - 0.012);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const conduitGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.022, 0.022], [0.016, 0.068], [0, 0.068]], 10);
  const conduit = makeMesh('post_rear_conduit_boot', conduitGeo, matRubber);
  conduit.position.set(0, L.plinthTopY - 0.006, -L.pedD * 0.5 - 0.014);
  animGroup.add(conduit);
  conduitGeo.dispose();

  const rearDoorW = L.rearBayW - 0.016;
  const rearDoorH = L.rearBayH - 0.016;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-rearDoorW * 0.5, L.rearBayY, L.rearDoorZ - 0.006], {
    role: 'service_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.48, 0] });

  const doorPanelGeo = makeRecessedPanel(rearDoorW, rearDoorH, 0.018, 0.020, 0.008, 0.004, { upAxis: '-z' });
  const doorPanel = markNamedPart(makeMesh('post_rear_service_door', doorPanelGeo, matBody));
  doorPanel.position.set(rearDoorW * 0.5, 0, -0.006);
  const doorLockGeo = makeLatheProfile([[0, 0], [0.013, 0], [0.013, 0.008], [0, 0.008]], 10);
  const doorLock = makeMesh('post_rear_door_lock', doorLockGeo, matTrim);
  doorLock.rotation.x = -Math.PI * 0.5;
  doorLock.position.set(rearDoorW - 0.032, 0.012, -0.014);
  doorOff.add(doorPanel, doorLock);
  doorPanelGeo.dispose();
  doorLockGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([[0, 0], [0.009, 0], [0.009, 0.032], [0, 0.032]], 8);
  for (const hy of [-rearDoorH * 0.30, rearDoorH * 0.30]) {
    const kn = makeMesh(`post_rear_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matTrim);
    kn.position.set(0, hy - 0.016, 0);
    doorOff.add(kn);
  }
  hingeKnuckleGeo.dispose();

  // 5. Slanted interactive audio console head + support neck & gussets
  const neckGeo = makeLatheProfile([[0, 0], [0.088, 0], [0.072, 0.035], [0.078, 0.095], [0, 0.095]], 14);
  const neckMesh = makeMesh('post_console_neck', neckGeo, matTrim);
  neckMesh.position.set(0, L.colTopY - 0.012, 0.010);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`post_console_gusset_${sx > 0 ? 'l' : 'r'}`, [sx * 0.11, L.colTopY - 0.06, -0.07], [sx * 0.14, L.colTopY + 0.075, -0.07], 0.012, matTrim, { parent: animGroup, embed: 0.016 });
  }

  const consoleGroup = makeGroup('post_console_group');
  consoleGroup.position.set(0, L.colTopY + 0.064, 0.026);
  consoleGroup.rotation.x = L.consoleTilt;
  animGroup.add(consoleGroup);

  const consoleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.018, 2, smoothVal, 0.96));
  const consoleBody = markNamedPart(makeMesh('post_console_head', consoleBodyGeo, matBody));
  consoleGroup.add(consoleBody);
  consoleBodyGeo.dispose();

  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW - 0.024, 0.028, 0.022, 0.006, 1, 2.6));
  const frontLip = makeMesh('post_console_front_lip', lipGeo, matTrim);
  frontLip.position.set(0, L.consoleH * 0.5 + 0.006, L.consoleD * 0.5 - 0.016);
  consoleGroup.add(frontLip);
  lipGeo.dispose();

  // Front exhibit title plaque mounted cleanly in front of console face
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.056, 0.014, 0.004, 1, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('post_console_plaque', plaqueFrameGeo, matTrim));
  mountOnBounds(plaqueFrame, consoleBody, '+z', 0.002, [0, 0, 0], consoleGroup);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('post_plaque_text', plaqueFrame, matPlaqueDecal, [0.215, 0.044], {
    face: '+z', surfaceOffset: 0.0045, parent: consoleGroup
  });

  // Recessed control deck on +Y face of slanted console
  const deckRecessGeo = makeRecessedPanel(L.consoleW - 0.046, 0.024, L.consoleD - 0.056, 0.018, 0.014, 0.005, { upAxis: '+y' });
  const deckRecess = makeMesh('post_console_deck', deckRecessGeo, matDark);
  deckRecess.position.set(0, L.consoleH * 0.5 + 0.004, -0.004);
  consoleGroup.add(deckRecess);
  deckRecessGeo.dispose();

  // Interactive audio display screen + FrontSide protective glass lens
  const screenBackGeo = makeRoundedBox(0.21, 0.008, 0.105, 0.003, 1, 2.4);
  const screenBack = markNamedPart(makeMesh('post_audio_screen_plate', screenBackGeo, matDark));
  screenBack.position.set(-0.072, L.consoleH * 0.5 + 0.006, -0.048);
  consoleGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('post_audio_screen_ui', screenBack, matScreenDecal, [0.198, 0.096], {
    face: '+y', surfaceOffset: 0.0045, parent: consoleGroup
  });

  const screenGlassGeo = makeRoundedBox(0.214, 0.004, 0.108, 0.002, 1, 2.4);
  const screenGlass = makeMesh('post_audio_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(-0.072, L.consoleH * 0.5 + 0.016, -0.048);
  consoleGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Speaker grille slats (right upper side of deck)
  const slatGeo = makeRoundedBox(0.115, 0.008, 0.010, 0.003, 1, 2.4);
  for (let si = 0; si < 5; si++) {
    const slat = makeMesh(`post_speaker_slat_${si + 1}`, slatGeo, matTrim);
    slat.position.set(0.118, L.consoleH * 0.5 + 0.008, -0.092 + si * 0.022);
    consoleGroup.add(slat);
  }
  slatGeo.dispose();

  // Tactile brass playback & language buttons (2x3 grid on lower-left deck)
  const btnGeo = makeLatheProfile([[0, 0], [L.rButton, 0], [L.rButton, 0.008], [L.rButton * 0.78, 0.012], [0, 0.012]], 10);
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const idx = row * 3 + col + 1;
      const btn = makeMesh(`post_keypad_btn_${idx}`, btnGeo, idx === 1 ? matAccent : matTrim);
      btn.position.set(-0.135 + col * 0.044, L.consoleH * 0.5 + 0.006, 0.036 + row * 0.038);
      consoleGroup.add(btn);
    }
  }
  btnGeo.dispose();

  // Tactile rotary volume dial (lower-right deck)
  const dialGeo = makeLatheProfile([[0, 0], [L.rDial, 0], [L.rDial, 0.016], [L.rDial * 0.85, 0.022], [0, 0.022]], 16);
  const dialMesh = markNamedPart(makeMesh('post_volume_dial', dialGeo, matTrim));
  dialMesh.position.set(0.118, L.consoleH * 0.5 + 0.006, 0.056);
  const dialRing = makeMesh('post_volume_ring', new THREE.TorusGeometry(L.rDial + 0.006, 0.004, 8, 18), matGlow, false);
  dialRing.rotation.x = Math.PI * 0.5;
  dialRing.position.set(0.118, L.consoleH * 0.5 + 0.008, 0.056);
  consoleGroup.add(dialMesh, dialRing);
  dialGeo.dispose();

  // 6. Optional Structure 1: Side-mounted museum audio handset + coiled cord + accessibility hook
  if (L.hasHandset) {
    const cradleY = L.colTopY - 0.14;
    const cradleX = L.pedW * 0.5 + 0.028;
    const cradleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.14, 0.072, 0.010, 2, 2.5));
    const cradleBase = markNamedPart(makeMesh('post_handset_cradle', cradleBaseGeo, matTrim));
    cradleBase.position.set(cradleX - 0.008, cradleY, 0.012);
    animGroup.add(cradleBase);
    cradleBaseGeo.dispose();

    const cradleForkGeo = makeRoundedBox(0.058, 0.018, 0.058, 0.005, 1, 2.5);
    const forkTop = makeMesh('post_handset_fork_top', cradleForkGeo, matTrim);
    forkTop.position.set(cradleX + 0.024, cradleY + 0.054, 0.012);
    const forkBot = makeMesh('post_handset_fork_bot', cradleForkGeo, matTrim);
    forkBot.position.set(cradleX + 0.024, cradleY - 0.048, 0.012);
    animGroup.add(forkTop, forkBot);
    cradleForkGeo.dispose();

    const wandPoints = [
      [cradleX + 0.042, cradleY - 0.095, 0.012],
      [cradleX + 0.048, cradleY - 0.015, 0.016],
      [cradleX + 0.044, cradleY + 0.075, 0.014],
      [cradleX + 0.032, cradleY + 0.125, 0.012]
    ];
    const wandGeo = makeTaperedTube(wandPoints, [0.015, 0.019, 0.018, 0.014], 14, 10);
    const wandMesh = markNamedPart(makeMesh('post_audio_handset', wandGeo, matDark));
    animGroup.add(wandMesh);
    wandGeo.dispose();

    const earCupGeo = makeLatheProfile([[0, 0], [0.020, 0], [0.036, 0.016], [0.038, 0.028], [0.028, 0.034], [0, 0.034]], 14);
    const earCup = makeMesh('post_handset_earpiece', earCupGeo, matRubber);
    earCup.rotation.z = Math.PI * 0.5;
    earCup.position.set(cradleX + 0.046, cradleY + 0.118, 0.012);
    animGroup.add(earCup);
    earCupGeo.dispose();

    const cordPts = [];
    const cordSteps = 18;
    for (let ci = 0; ci <= cordSteps; ci++) {
      const t = ci / cordSteps;
      const cx = cradleX + 0.042 * (1 - t) + 0.036 * Math.sin(t * Math.PI) + 0.008 * Math.sin(t * Math.PI * 7);
      const cy = (cradleY - 0.092) * (1 - t) + (cradleY - 0.24) * t - 0.075 * Math.sin(t * Math.PI);
      const cz = 0.012 + 0.012 * Math.cos(t * Math.PI * 7) * Math.sin(t * Math.PI);
      cordPts.push([cx, cy, cz]);
    }
    cordPts[cordPts.length - 1] = [L.pedW * 0.5 - 0.012, cradleY - 0.24, 0.012];
    const cordGeo = makeTaperedTube(cordPts, 0.0065, 28, 8);
    const cordMesh = makeMesh('post_handset_cord', cordGeo, matRubber);
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const grommetGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.016, 0.016], [0.011, 0.022], [0, 0.022]], 10);
    const grommet = makeMesh('post_cord_grommet', grommetGeo, matTrim);
    grommet.rotation.z = -Math.PI * 0.5;
    grommet.position.set(L.pedW * 0.5 - 0.002, cradleY - 0.24, 0.012);
    animGroup.add(grommet);
    grommetGeo.dispose();

    // Secondary accessibility headphone hook on -X side
    const hookPts = [
      [-L.pedW * 0.5 + 0.012, cradleY + 0.02, 0.0],
      [-L.pedW * 0.5 - 0.036, cradleY + 0.02, 0.0],
      [-L.pedW * 0.5 - 0.052, cradleY + 0.044, 0.0]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.0085, 10, 8);
    const hookMesh = makeMesh('post_headphone_hook', hookGeo, matTrim);
    animGroup.add(hookMesh);
    hookGeo.dispose();
  }

  // 7. Optional Structure 2: Arching brass curator reading lamp over console
  if (L.hasReadingLight) {
    const lampBaseGeo = makeLatheProfile([[0, 0], [0.034, 0], [0.030, 0.014], [0.018, 0.028], [0, 0.028]], 12);
    const lampBase = makeMesh('post_lamp_base', lampBaseGeo, matTrim);
    lampBase.position.set(0, L.consoleH * 0.5 - 0.004, -L.consoleD * 0.5 + 0.032);
    consoleGroup.add(lampBase);
    lampBaseGeo.dispose();

    const neckPts = [
      [0, L.consoleH * 0.5 + 0.018, -L.consoleD * 0.5 + 0.032],
      [0, L.consoleH * 0.5 + 0.145, -L.consoleD * 0.5 - 0.028],
      [0, L.consoleH * 0.5 + 0.245, -L.consoleD * 0.5 + 0.045],
      [0, L.consoleH * 0.5 + 0.228, -L.consoleD * 0.5 + 0.145]
    ];
    const lampNeckGeo = makeTaperedTube(neckPts, [0.011, 0.0095, 0.009, 0.0085], 16, 8);
    const lampNeck = markNamedPart(makeMesh('post_lamp_gooseneck', lampNeckGeo, matTrim));
    consoleGroup.add(lampNeck);
    lampNeckGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.036, 0.062, 0.012, 2, 2.4));
    const hoodMesh = markNamedPart(makeMesh('post_lamp_hood', hoodGeo, matTrim));
    hoodMesh.position.set(0, L.consoleH * 0.5 + 0.224, -L.consoleD * 0.5 + 0.156);
    hoodMesh.rotation.x = 0.24;
    consoleGroup.add(hoodMesh);
    hoodGeo.dispose();

    const diffuserGeo = makeRoundedBox(0.188, 0.010, 0.038, 0.004, 1, 2.4);
    const diffuser = makeMesh('post_lamp_diffuser', diffuserGeo, matGlow, false);
    diffuser.position.set(0, L.consoleH * 0.5 + 0.207, -L.consoleD * 0.5 + 0.160);
    diffuser.rotation.x = 0.24;
    consoleGroup.add(diffuser);
    diffuserGeo.dispose();
  }

  // 8. Standard sockets & analytical collider
  addSocket('tabletop_center', consoleGroup, [0, L.consoleH * 0.5 + 0.012, 0.01], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', consoleGroup, [0, L.consoleH * 0.5 + 0.012, -L.consoleD * 0.5 + 0.032], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_museum_audio_post',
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