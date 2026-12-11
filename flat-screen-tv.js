// Asset: flat_screen_tv | Pack: interior | OpenPoly3D V1.0 Recipe
// Ultra-slim 16:9 widescreen flat screen TV with articulated swivel pedestal, rear I/O bay, and optional soundbar.

export const meta = {
  id: 'flat_screen_tv',
  name: 'Flat Screen TV',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['media_display', 'swivel_screen', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['tv', 'television', 'flat_screen', 'interior', 'living_room', 'electronics', 'media'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the display bezel for webcams, sensor bars, or monitor lightbars',
    wall_mount: 'Rear VESA bracket interface facing -Z for wall-mount arms',
    slot_1: 'Front plinth deck for media receivers, remotes, or decorative props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_oled',
      options: ['obsidian_oled', 'silver_gallery', 'champagne_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    screenWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.90,
      max: 1.56,
      step: 0.11
    },
    hasSoundbar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swivelAngle: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -30,
      max: 30,
      step: 5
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian 55" OLED',
      values: { colorway: 'obsidian_oled', accentColor: '', screenWidth: 1.22, hasSoundbar: true, swivelAngle: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bedroom TV',
      values: { colorway: 'silver_gallery', accentColor: '', screenWidth: 0.90, hasSoundbar: false, swivelAngle: 0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Cinema 65" Setup',
      values: { colorway: 'champagne_studio', accentColor: '', screenWidth: 1.56, hasSoundbar: true, swivelAngle: 15, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Cinema Night Ambilight',
      values: { colorway: 'obsidian_oled', accentColor: '#00E5FF', screenWidth: 1.22, hasSoundbar: true, swivelAngle: -10, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Gallery Display',
      values: { colorway: 'silver_gallery', accentColor: '#FF9E2C', screenWidth: 1.34, hasSoundbar: false, swivelAngle: 20, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'modern_media_console',
    'wireless_tv_remote',
    'living_room_sofa',
    'floor_standing_speaker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_oled', 'silver_gallery', 'champagne_studio'], 'obsidian_oled');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const screenWidth = clamp(options.screenWidth, 0.90, 1.56, 1.22);
  const hasSoundbar = options.hasSoundbar !== undefined ? Boolean(options.hasSoundbar) : true;
  const swivelAngle = clamp(options.swivelAngle, -30, 30, 0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, screenWidth, hasSoundbar, swivelAngle, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);

  const PALETTES = {
    obsidian_oled:    { chassis: '#242933', trim: '#7D899B', plinth: '#1C2028', fabric: '#2E3440', dark: '#171A21', led: '#00E5FF' },
    silver_gallery:   { chassis: '#434B57', trim: '#C6D0DC', plinth: '#343B46', fabric: '#525B68', dark: '#232831', led: '#5AC8FA' },
    champagne_studio: { chassis: '#353136', trim: '#D4B47A', plinth: '#28252A', fabric: '#4A4346', dark: '#1D1B1F', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_oled;
  const ledHex = resolveHex(accentColor, pal.led);

  const screenW = screenWidth * S;
  const screenH = screenW * 0.5625;
  const bezelD = 0.030 * S;
  const bezelBorder = 0.020 * S;
  const recessD = 0.012 * S;
  const innerW = screenW - bezelBorder * 2.0;
  const innerH = screenH - bezelBorder * 2.0;
  const chinH = 0.032 * S;

  const footH = 0.010 * S;
  const plinthH = 0.026 * S;
  const standW = Math.min(screenW * 0.52, 0.64 * S);
  const standD = 0.28 * S;
  const neckW = 0.14 * S;
  const neckD = 0.056 * S;
  const neckZ = -0.045 * S;
  const screenBottomY = footH + plinthH + 0.105 * S;
  const screenCenterY = screenBottomY + chinH + screenH * 0.5;
  const swivelY = screenBottomY + screenH * 0.34;
  const housingW = screenW * 0.78;
  const housingH = screenH * 0.52;
  const housingD = 0.042 * S;
  const screenZOffset = 0.052 * S;

  const soundbarW = Math.min(screenW * 0.72, 0.86 * S);
  const soundbarH = 0.054 * S;
  const soundbarD = 0.074 * S;
  const soundbarZ = standD * 0.5 - soundbarD * 0.5 - 0.014 * S;

  const L = strictLayout({
    S, screenW, screenH, bezelD, bezelBorder, recessD, innerW, innerH, chinH,
    footH, plinthH, standW, standD, neckW, neckD, neckZ,
    screenBottomY, screenCenterY, swivelY, housingW, housingH, housingD, screenZOffset,
    soundbarW, soundbarH, soundbarD, soundbarZ
  });

  const matChassis = makeMat('mat_tv_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.18, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_tv_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPlinth = makeMat('mat_tv_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.74, metalness: 0.06, microKind: 'rubber'
  });
  const matFabric = makeMat('mat_tv_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matDark = makeMat('mat_tv_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.60, metalness: 0.24, microKind: 'rubber'
  });
  const matLed = makeMat('mat_tv_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_tv_screen_decal', (ctx2d, w, h) => {
    const sky = ctx2d.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0.0, '#0B162C');
    sky.addColorStop(0.48, '#173A5E');
    sky.addColorStop(0.78, '#2C7A8C');
    sky.addColorStop(1.0, '#0E1726');
    ctx2d.fillStyle = sky;
    ctx2d.fillRect(0, 0, w, h);

    const glow = ctx2d.createRadialGradient(w * 0.68, h * 0.42, 8, w * 0.68, h * 0.42, w * 0.34);
    glow.addColorStop(0.0, 'rgba(255, 198, 112, 0.90)');
    glow.addColorStop(0.35, 'rgba(255, 128, 88, 0.38)');
    glow.addColorStop(1.0, 'rgba(255, 128, 88, 0.0)');
    ctx2d.fillStyle = glow;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#142942';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.76);
    ctx2d.lineTo(w * 0.20, h * 0.48);
    ctx2d.lineTo(w * 0.42, h * 0.66);
    ctx2d.lineTo(w * 0.66, h * 0.44);
    ctx2d.lineTo(w * 0.88, h * 0.62);
    ctx2d.lineTo(w, h * 0.54);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#0D1B2E';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.84);
    ctx2d.lineTo(w * 0.28, h * 0.62);
    ctx2d.lineTo(w * 0.54, h * 0.78);
    ctx2d.lineTo(w * 0.78, h * 0.58);
    ctx2d.lineTo(w, h * 0.72);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = 'rgba(12, 18, 28, 0.72)';
    ctx2d.fillRect(w * 0.08, h * 0.77, w * 0.84, h * 0.16);
    const tileColors = ['#00C2FF', '#FF5E7E', '#FFB547', '#38D39F', '#8E7CFF'];
    for (let i = 0; i < 5; i++) {
      ctx2d.fillStyle = tileColors[i];
      ctx2d.fillRect(w * (0.12 + i * 0.158), h * 0.80, w * 0.125, h * 0.10);
    }

    ctx2d.fillStyle = 'rgba(235, 245, 255, 0.88)';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('4K UHD HDR', w * 0.05, h * 0.13, w * 0.42);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('20:45', w * 0.95, h * 0.13, w * 0.30);
  }, {
    width: 512, height: 256,
    roughness: 0.12, metalness: 0.08, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.26,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.26,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_oled;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tv_chassis) matByName.mat_tv_chassis.color.set(p.chassis);
    if (matByName.mat_tv_trim) matByName.mat_tv_trim.color.set(p.trim);
    if (matByName.mat_tv_plinth) matByName.mat_tv_plinth.color.set(p.plinth);
    if (matByName.mat_tv_fabric) matByName.mat_tv_fabric.color.set(p.fabric);
    if (matByName.mat_tv_dark) matByName.mat_tv_dark.color.set(p.dark);
    if (matByName.mat_tv_led) {
      matByName.mat_tv_led.color.set(gHex);
      setDayEmissive(matByName.mat_tv_led, gHex, 0.28);
      setNightEmissive(matByName.mat_tv_led, gHex, 1.45);
    }
    if (matByName.mat_tv_screen_decal) {
      setDayEmissive(matByName.mat_tv_screen_decal, '#FFFFFF', 0.26);
      setNightEmissive(matByName.mat_tv_screen_decal, '#FFFFFF', 0.95);
    }
  });

  // ---- 1. Weighted Pedestal Base & Neck (y = 0) ----
  const baseGroup = markNamedPart(new THREE.Group());
  baseGroup.name = 'tv_stand_base_group';
  animGroup.add(baseGroup);

  const footGeo = makeRoundedBox(0.056 * S, L.footH, 0.056 * S, 0.004 * S, 1, smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`tv_base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      f.position.set(sx * (L.standW * 0.5 - 0.045 * S), L.footH * 0.5, sz * (L.standD * 0.5 - 0.045 * S));
      baseGroup.add(f);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.plinthH, L.standD, 0.009 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('tv_base_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.002 * S, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW - 0.028 * S, 0.006 * S, L.standD - 0.028 * S, 0.003 * S, 1, smooth));
  const plinthTrim = makeMesh('tv_base_trim_plate', plinthTrimGeo, matTrim);
  plinthTrim.position.set(0, L.footH + L.plinthH + 0.001 * S, 0);
  baseGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const neckBotY = L.footH + L.plinthH * 0.4;
  const neckH = L.swivelY - neckBotY + 0.012 * S;
  const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckW, neckH, L.neckD, 0.012 * S, 2, smooth, 0.88));
  const neckMesh = markNamedPart(makeMesh('tv_stand_neck', neckGeo, matChassis));
  neckMesh.position.set(0, neckBotY + neckH * 0.5, L.neckZ);
  baseGroup.add(neckMesh);
  neckGeo.dispose();

  const cableClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.024 * S, 0.006 * S, 1, smooth));
  const cableClip = makeMesh('tv_rear_cable_clip', cableClipGeo, matDark);
  cableClip.position.set(0, L.footH + L.plinthH + 0.075 * S, L.neckZ - L.neckD * 0.5 - 0.006 * S);
  baseGroup.add(cableClip);
  cableClipGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.010 * S], [0.042 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const swivelCollar = makeMesh('tv_swivel_collar', collarGeo, matTrim);
  swivelCollar.position.set(0, L.swivelY - 0.016 * S, L.neckZ);
  baseGroup.add(swivelCollar);
  collarGeo.dispose();

  // ---- 2. Articulated Swivel/Tilt Screen Assembly (Zeroed Rest Pose) ----
  const swivelPivot = markNamedPart(mountPivotAtLocal('screen_swivel_pivot', animGroup, [0, L.swivelY, L.neckZ], {
    role: 'screen_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y', 'x'],
    limitsDeg: { y: [-35, 35], x: [-10, 8] }
  }));
  const swivelRad = THREE.MathUtils.degToRad(swivelAngle);
  const screenOffset = makeOffsetGroup(swivelPivot, 'screen_swivel_offset', { rot: [0, swivelRad, 0] });

  const relCenterY = L.screenCenterY - L.swivelY;
  const relScreenZ = L.screenZOffset;
  const housingZ = relScreenZ - L.bezelD * 0.5 - L.housingD * 0.5 + 0.008 * S;
  const housingY = relCenterY - L.screenH * 0.16;

  // VESA Mount Bridge & 4 Bolts
  const vesaDepth = Math.max(0.032 * S, housingZ - L.housingD * 0.5 + 0.016 * S);
  const vesaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, vesaDepth, 0.008 * S, 2, smooth));
  const vesaBracket = markNamedPart(makeMesh('tv_vesa_bracket', vesaGeo, matTrim));
  vesaBracket.position.set(0, 0, vesaDepth * 0.5 - 0.012 * S);
  screenOffset.add(vesaBracket);
  vesaGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0.005 * S, 0.013 * S], [0, 0.013 * S]], 8);
  for (const [bi, bx, by] of [[1, -0.068, 0.056], [2, 0.068, 0.056], [3, -0.068, -0.056], [4, 0.068, -0.056]]) {
    const bolt = makeMesh(`tv_vesa_bolt_${bi}`, boltGeo, matDark);
    bolt.rotation.x = -Math.PI * 0.5;
    bolt.position.set(bx * S, by * S, -0.010 * S);
    screenOffset.add(bolt);
  }
  boltGeo.dispose();

  // Main Recessed Display Frame & Backing Panel
  const bezelGeo = makeRecessedPanel(L.screenW, L.screenH, L.bezelD, L.bezelBorder, L.recessD, 0.007 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('tv_bezel_frame', bezelGeo, matChassis));
  bezelMesh.position.set(0, relCenterY, relScreenZ);
  screenOffset.add(bezelMesh);
  bezelGeo.dispose();

  const rimThick = 0.008 * S;
  const rimTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW + 0.008 * S, rimThick, L.bezelD - 0.006 * S, 0.003 * S, 1, smooth));
  const rimTop = makeMesh('tv_rim_top', rimTopGeo, matTrim);
  rimTop.position.set(0, relCenterY + L.screenH * 0.5 + rimThick * 0.5 - 0.002 * S, relScreenZ);
  screenOffset.add(rimTop);
  rimTopGeo.dispose();

  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, L.screenH + L.chinH, L.bezelD - 0.006 * S, 0.003 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const rimSide = makeMesh(`tv_rim_${sx > 0 ? 'l' : 'r'}`, rimSideGeo, matTrim);
    rimSide.position.set(sx * (L.screenW * 0.5 + rimThick * 0.5 - 0.002 * S), relCenterY - L.chinH * 0.5, relScreenZ);
    screenOffset.add(rimSide);
  }
  rimSideGeo.dispose();

  const panelBackingGeo = makeRoundedBox(L.innerW, L.innerH, 0.006 * S, 0.002 * S, 1, smooth);
  const panelBacking = markNamedPart(makeMesh('tv_panel_backing', panelBackingGeo, matDark));
  panelBacking.position.set(0, relCenterY, relScreenZ + L.bezelD * 0.5 - L.recessD + 0.004 * S);
  screenOffset.add(panelBacking);
  panelBackingGeo.dispose();

  mountSurfaceDecal('tv_screen_display', panelBacking, matScreenDecal, [L.innerW * 0.992, L.innerH * 0.992], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: screenOffset
  });

  // Lower Chin Bar, Acoustic Strip, Badge & Standby Status LED
  const chinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW, L.chinH, L.bezelD + 0.004 * S, 0.006 * S, 2, smooth));
  const chinMesh = markNamedPart(makeMesh('tv_lower_chin', chinGeo, matTrim));
  chinMesh.position.set(0, relCenterY - L.screenH * 0.5 - L.chinH * 0.5 + 0.004 * S, relScreenZ + 0.002 * S);
  screenOffset.add(chinMesh);
  chinGeo.dispose();

  const chinSpeakerGeo = makeRoundedBox(L.screenW * 0.72, L.chinH * 0.42, 0.006 * S, 0.002 * S, 1, smooth);
  const chinSpeaker = makeMesh('tv_chin_speaker_grille', chinSpeakerGeo, matFabric);
  chinSpeaker.position.set(0, relCenterY - L.screenH * 0.5 - L.chinH * 0.52, relScreenZ + L.bezelD * 0.5 + 0.005 * S);
  screenOffset.add(chinSpeaker);
  chinSpeakerGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.011 * S, 0.006 * S, 0.002 * S, 1, smooth));
  const chinBadge = makeMesh('tv_chin_badge', badgeGeo, matDark);
  chinBadge.position.set(0, relCenterY - L.screenH * 0.5 - L.chinH * 0.52, relScreenZ + L.bezelD * 0.5 + 0.009 * S);
  screenOffset.add(chinBadge);
  badgeGeo.dispose();

  const ledPillGeo = makeRoundedBox(0.024 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, smooth);
  const powerLed = markNamedPart(makeMesh('tv_power_led', ledPillGeo, matLed, false));
  powerLed.position.set(0, relCenterY - L.screenH * 0.5 - L.chinH - 0.003 * S, relScreenZ + L.bezelD * 0.5 - 0.002 * S);
  screenOffset.add(powerLed);
  ledPillGeo.dispose();

  const irSensorGeo = makeRoundedBox(0.048 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, smooth);
  const irSensor = makeMesh('tv_ir_sensor_pod', irSensorGeo, matDark);
  irSensor.position.set(0, relCenterY - L.screenH * 0.5 - L.chinH - 0.003 * S, relScreenZ + L.bezelD * 0.5 - 0.014 * S);
  screenOffset.add(irSensor);
  irSensorGeo.dispose();

  // ---- 3. Rear Electronics Housing, I/O Port Bay, Louvers & Ambilight ----
  const rearHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.014 * S, 2, smooth, 0.96));
  const rearHousing = markNamedPart(makeMesh('tv_rear_electronics_housing', rearHousingGeo, matChassis));
  rearHousing.position.set(0, housingY, housingZ);
  screenOffset.add(rearHousing);
  rearHousingGeo.dispose();

  const ioBayW = 0.22 * S;
  const ioBayH = 0.14 * S;
  const ioBayD = 0.020 * S;
  const ioBayX = -L.housingW * 0.28;
  const ioBayY = housingY - 0.012 * S;
  const ioBayZ = housingZ - L.housingD * 0.5 + ioBayD * 0.5 - 0.008 * S;
  const ioBayGeo = makeRecessedPanel(ioBayW, ioBayH, ioBayD, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const ioBay = markNamedPart(makeMesh('tv_rear_io_bay', ioBayGeo, matDark));
  ioBay.position.set(ioBayX, ioBayY, ioBayZ);
  screenOffset.add(ioBay);
  ioBayGeo.dispose();

  const hdmiGeo = makeRoundedBox(0.026 * S, 0.011 * S, 0.010 * S, 0.002 * S, 1, smooth);
  for (let i = 0; i < 3; i++) {
    const hdmi = makeMesh(`tv_io_hdmi_${i + 1}`, hdmiGeo, matTrim);
    hdmi.position.set(ioBayX - 0.048 * S + i * 0.036 * S, ioBayY + 0.024 * S, ioBayZ - 0.003 * S);
    screenOffset.add(hdmi);
  }
  hdmiGeo.dispose();

  const usbGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.010 * S, 0.002 * S, 1, smooth);
  const usbPort = makeMesh('tv_io_usb', usbGeo, matTrim);
  usbPort.position.set(ioBayX + 0.062 * S, ioBayY + 0.024 * S, ioBayZ - 0.003 * S);
  screenOffset.add(usbPort);
  usbGeo.dispose();

  const acGeo = makeRoundedBox(0.042 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, smooth);
  const acInlet = makeMesh('tv_rear_ac_inlet', acGeo, matDark);
  acInlet.position.set(L.housingW * 0.30, housingY - 0.028 * S, housingZ - L.housingD * 0.5 - 0.004 * S);
  screenOffset.add(acInlet);
  acGeo.dispose();

  const slatGeo = makeRoundedBox(L.housingW * 0.56, 0.007 * S, 0.008 * S, 0.002 * S, 1, smooth);
  for (let i = 0; i < 5; i++) {
    const slat = makeMesh(`tv_rear_vent_slat_${i + 1}`, slatGeo, matDark);
    slat.position.set(0, housingY + L.housingH * 0.5 - 0.022 * S - i * 0.014 * S, housingZ - L.housingD * 0.5 - 0.002 * S);
    screenOffset.add(slat);
  }
  slatGeo.dispose();

  // Localized Rear Ambilight Diffuser Bars (<= 10% emissive accent budget)
  const ambiTopGeo = makeRoundedBox(L.screenW * 0.68, 0.010 * S, 0.010 * S, 0.003 * S, 1, smooth);
  const ambiTop = makeMesh('tv_ambilight_top', ambiTopGeo, matLed, false);
  ambiTop.position.set(0, relCenterY + L.screenH * 0.5 - 0.036 * S, relScreenZ - L.bezelD * 0.5 - 0.005 * S);
  screenOffset.add(ambiTop);
  ambiTopGeo.dispose();

  const ambiSideGeo = makeRoundedBox(0.010 * S, L.screenH * 0.64, 0.010 * S, 0.003 * S, 1, smooth);
  for (const sx of [-1, 1]) {
    const ambiSide = makeMesh(`tv_ambilight_${sx > 0 ? 'l' : 'r'}`, ambiSideGeo, matLed, false);
    ambiSide.position.set(sx * (L.screenW * 0.5 - 0.036 * S), relCenterY + 0.02 * S, relScreenZ - L.bezelD * 0.5 - 0.005 * S);
    screenOffset.add(ambiSide);
  }
  ambiSideGeo.dispose();

  // ---- 4. Optional Companion Dolby Soundbar (Structure Toggle) ----
  if (hasSoundbar) {
    const sbFootH = 0.008 * S;
    const sbBaseY = L.footH + L.plinthH + 0.004 * S;
    const sbFootGeo = makeRoundedBox(0.044 * S, sbFootH, 0.044 * S, 0.003 * S, 1, smooth);
    for (const sx of [-1, 1]) {
      const sbf = makeMesh(`tv_soundbar_foot_${sx > 0 ? 'l' : 'r'}`, sbFootGeo, matDark);
      sbf.position.set(sx * (L.standW * 0.36), sbBaseY + sbFootH * 0.5 - 0.002 * S, L.soundbarZ);
      animGroup.add(sbf);
    }
    sbFootGeo.dispose();

    const sbBodyY = sbBaseY + sbFootH + L.soundbarH * 0.5 - 0.002 * S;
    const sbBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.soundbarW, L.soundbarH, L.soundbarD, 0.012 * S, 2, smooth));
    const sbBody = markNamedPart(makeMesh('tv_soundbar_body', sbBodyGeo, matChassis));
    sbBody.position.set(0, sbBodyY, L.soundbarZ);
    animGroup.add(sbBody);
    sbBodyGeo.dispose();

    const sbGrilleGeo = makeRoundedBox(L.soundbarW - 0.044 * S, L.soundbarH - 0.012 * S, 0.010 * S, 0.004 * S, 1, smooth);
    const sbGrille = makeMesh('tv_soundbar_grille', sbGrilleGeo, matFabric);
    sbGrille.position.set(0, sbBodyY, L.soundbarZ + L.soundbarD * 0.5 + 0.001 * S);
    animGroup.add(sbGrille);
    sbGrilleGeo.dispose();

    const sbCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.soundbarH - 0.004 * S, L.soundbarD - 0.004 * S, 0.005 * S, 1, smooth));
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`tv_soundbar_cap_${sx > 0 ? 'l' : 'r'}`, sbCapGeo, matTrim);
      cap.position.set(sx * (L.soundbarW * 0.5 + 0.002 * S), sbBodyY, L.soundbarZ);
      animGroup.add(cap);
    }
    sbCapGeo.dispose();

    const sbBtnGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.004 * S], [0, 0.004 * S]], 8);
    for (let i = -1; i <= 1; i++) {
      const btn = makeMesh(`tv_soundbar_btn_${i + 2}`, sbBtnGeo, matTrim);
      btn.position.set(i * 0.026 * S, sbBodyY + L.soundbarH * 0.5 - 0.001 * S, L.soundbarZ);
      animGroup.add(btn);
    }
    sbBtnGeo.dispose();

    const sbLedGeo = makeRoundedBox(0.042 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, smooth);
    const sbLed = makeMesh('tv_soundbar_led', sbLedGeo, matLed, false);
    sbLed.position.set(0, sbBodyY, L.soundbarZ + L.soundbarD * 0.5 + 0.005 * S);
    animGroup.add(sbLed);
    sbLedGeo.dispose();
  }

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('top_stack', screenOffset, [0, relCenterY + L.screenH * 0.5 + rimThick, relScreenZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('wall_mount', screenOffset, [0, 0, -0.012 * S], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.plinthH + (hasSoundbar ? L.soundbarH + 0.012 * S : 0.004 * S), L.standD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseGroup, {
    name: 'col_tv_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(screenOffset, {
    name: 'col_tv_screen',
    type: 'box',
    parentNode: screenOffset,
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