// Asset: hanging_shade_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: bottom-center
// Stylized workshop pendant lamp with double-walled dome shade, brass gallery, Edison bulb, and toggleable wire guard.

export const meta = {
  id: 'hanging_shade_lamp',
  name: 'Hanging Shade Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_mounted', 'toggleable_light', 'ambient_sway', 'customizable_colorway'],
  sceneTags: ['lamp', 'pendant', 'lighting', 'shade', 'ceiling', 'interior', 'workshop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the ceiling canopy rosette for flush ceiling or beam attachment',
    interior_socket: 'Center of the Edison bulb filament inside the shade for light or glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_brass',
      options: ['emerald_brass', 'terracotta_copper', 'industrial_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shadeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.40,
      max: 0.78,
      step: 0.04
    },
    dropLength: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.42,
      max: 1.10,
      step: 0.06
    },
    hasWireGuard: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Emerald Brass Pendant',
      values: { colorway: 'emerald_brass', accentColor: '', shadeWidth: 0.56, dropLength: 0.72, hasWireGuard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Pendant',
      values: { colorway: 'industrial_enamel', accentColor: '', shadeWidth: 0.40, dropLength: 0.42, hasWireGuard: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Bistro Shade',
      values: { colorway: 'terracotta_copper', accentColor: '', shadeWidth: 0.78, dropLength: 1.08, hasWireGuard: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Warm Glow Night Lamp',
      values: { colorway: 'emerald_brass', accentColor: '#FF9E2C', shadeWidth: 0.60, dropLength: 0.78, hasWireGuard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Enamel Dome',
      values: { colorway: 'industrial_enamel', accentColor: '#00E5FF', shadeWidth: 0.72, dropLength: 0.54, hasWireGuard: false, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_wall_sconce',
    'brass_banker_desk_lamp',
    'industrial_cage_lantern',
    'tripod_floor_shade_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_brass', 'terracotta_copper', 'industrial_enamel'], 'emerald_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shadeWidth = clamp(options.shadeWidth, 0.40, 0.78, 0.56);
  const dropLength = clamp(options.dropLength, 0.42, 1.10, 0.72);
  const hasWireGuard = options.hasWireGuard !== undefined ? Boolean(options.hasWireGuard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, shadeWidth, dropLength, hasWireGuard, nightMode, scale: scaleVal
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
    emerald_brass:     { shade: '#2A6F56', inner: '#FFF4DC', hardware: '#D4A24C', iron: '#3A414A', cord: '#4A392E', glow: '#FFB347' },
    terracotta_copper: { shade: '#C45C3E', inner: '#FFF2D9', hardware: '#C87A52', iron: '#3B3638', cord: '#3A3D45', glow: '#FFA43B' },
    industrial_enamel: { shade: '#324256', inner: '#F5F0E4', hardware: '#B8C4D0', iron: '#2B3038', cord: '#2E333B', glow: '#FFE08A' }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rShade = shadeWidth * 0.5 * S;
  const shadeH = Math.max(0.20 * S, shadeWidth * 0.45 * S);
  const guardDrop = hasWireGuard ? 0.115 * S : 0.0;
  const shadeBotY = 0.06 * S + guardDrop;
  const shadeTopY = shadeBotY + shadeH;
  const socketH = 0.095 * S;
  const rSocket = Math.max(0.052 * S, rShade * 0.22);
  const cordBotY = shadeTopY + socketH * 0.78;
  const cordLen = dropLength * S;
  const canopyBotY = cordBotY + cordLen;
  const canopyH = 0.068 * S;
  const canopyTopY = canopyBotY + canopyH;
  const rCanopy = Math.max(0.092 * S, rShade * 0.34);
  const swayPivotY = canopyBotY + 0.012 * S;
  const rCord = 0.0085 * S;
  const rBulb = Math.min(0.056 * S, rShade * 0.24);
  const bulbCenterY = shadeBotY + shadeH * 0.24;
  const rGuardTop = rShade * 0.54;
  const rGuardBot = rBulb * 1.18;
  const guardBotY = shadeBotY - guardDrop + 0.018 * S;

  const L = strictLayout({
    S, rShade, shadeH, guardDrop, shadeBotY, shadeTopY, socketH, rSocket,
    cordBotY, cordLen, canopyBotY, canopyH, canopyTopY, rCanopy, swayPivotY,
    rCord, rBulb, bulbCenterY, rGuardTop, rGuardBot, guardBotY
  });

  const matShadeOuter = makeMat('mat_lamp_shade_outer', 'primary_surface', {
    color: pal.shade,
    roughness: 0.40,
    metalness: 0.08,
    clearcoat: 0.28,
    clearcoatRoughness: 0.24,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matShadeInner = makeMat('mat_lamp_shade_inner', 'secondary_trim', {
    color: pal.inner,
    roughness: 0.80,
    metalness: 0.02,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.28 : 0.03,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.03,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });
  const matHardware = makeMat('mat_lamp_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matDarkIron = makeMat('mat_lamp_dark_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matCord = makeMat('mat_lamp_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matGlassBulb = makeMat('mat_lamp_bulb_glass', 'glass_clear', {
    color: '#FFFDF5',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFilament = makeMat('mat_lamp_filament', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.26,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_shade_outer) matByName.mat_lamp_shade_outer.color.set(p.shade);
    if (matByName.mat_lamp_shade_inner) {
      matByName.mat_lamp_shade_inner.color.set(p.inner);
      setDayEmissive(matByName.mat_lamp_shade_inner, gHex, 0.03);
      setNightEmissive(matByName.mat_lamp_shade_inner, gHex, 0.28);
    }
    if (matByName.mat_lamp_hardware) matByName.mat_lamp_hardware.color.set(p.hardware);
    if (matByName.mat_lamp_dark_iron) matByName.mat_lamp_dark_iron.color.set(p.iron);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_filament) {
      matByName.mat_lamp_filament.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_filament, gHex, 0.26);
      setNightEmissive(matByName.mat_lamp_filament, gHex, 1.65);
    }
  });

  // 1. Ceiling Canopy Assembly (stationary on animGroup)
  const segRadial = lodSeg(24, 14);
  const canopyGeo = makeLatheProfile([
    [0, 0],
    [L.rCanopy * 0.30, 0],
    [L.rCanopy * 0.44, L.canopyH * 0.18],
    [L.rCanopy * 0.78, L.canopyH * 0.48],
    [L.rCanopy * 0.96, L.canopyH * 0.78],
    [L.rCanopy, L.canopyH * 0.92],
    [L.rCanopy * 0.98, L.canopyH],
    [0, L.canopyH]
  ], segRadial);
  const canopyMesh = markNamedPart(makeMesh('ceiling_canopy_rose', canopyGeo, matShadeOuter));
  canopyMesh.position.set(0, L.canopyBotY, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const canopyBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rCanopy * 1.04, 0],
    [L.rCanopy * 1.07, 0.008 * S],
    [L.rCanopy * 1.04, 0.016 * S],
    [0, 0.016 * S]
  ], segRadial);
  const canopyBezel = markNamedPart(makeMesh('ceiling_trim_bezel', canopyBezelGeo, matHardware));
  canopyBezel.position.set(0, L.canopyTopY - 0.014 * S, 0);
  animGroup.add(canopyBezel);
  canopyBezelGeo.dispose();

  const strainGlandGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rCord * 1.85, -0.022 * S],
    [L.rCord * 2.15, -0.012 * S],
    [L.rCord * 2.40, 0.004 * S],
    [L.rCord * 2.60, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(14, 8));
  const strainGland = markNamedPart(makeMesh('canopy_strain_gland', strainGlandGeo, matDarkIron));
  strainGland.position.set(0, L.canopyBotY + 0.006 * S, 0);
  animGroup.add(strainGland);
  strainGlandGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rBolt = L.rCanopy * 0.80;
    const bolt = makeMesh(`ceiling_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(Math.cos(ang) * rBolt, L.canopyBotY + L.canopyH * 0.56, Math.sin(ang) * rBolt);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Pendulum Sway Pivot (zeroed rest pose)
  const swayPivot = markNamedPart(mountPivotAtLocal('lamp_sway_pivot', animGroup, [0, L.swayPivotY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.45 }
  }));

  const localY = (worldY) => worldY - L.swayPivotY;

  // Suspension braided cord & ferrules
  const cordTopLocalY = 0.004 * S;
  const cordBotLocalY = localY(L.cordBotY) - 0.018 * S;
  const cordGeo = makeTaperedTube(
    [[0, cordTopLocalY, 0], [0, (cordTopLocalY + cordBotLocalY) * 0.5, 0], [0, cordBotLocalY, 0]],
    L.rCord,
    { tubularSeg: 10, radialSeg: lodSeg(10, 6), capEnds: true }
  );
  const cordMesh = markNamedPart(makeMesh('suspension_cord', cordGeo, matCord));
  swayPivot.add(cordMesh);
  cordGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rCord * 1.9, -0.016 * S],
    [L.rCord * 2.2, -0.006 * S],
    [L.rCord * 2.2, 0.008 * S],
    [L.rCord * 1.7, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(12, 8));
  const upperFerrule = makeMesh('cord_clamp_upper', ferruleGeo, matHardware);
  upperFerrule.position.set(0, -0.022 * S, 0);
  swayPivot.add(upperFerrule);

  const lowerFerrule = makeMesh('cord_clamp_lower', ferruleGeo, matHardware);
  lowerFerrule.position.set(0, localY(L.cordBotY) + 0.010 * S, 0);
  swayPivot.add(lowerFerrule);
  ferruleGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 16);
  const upperRing = makeMesh('suspension_ring_upper', ringGeo, matHardware);
  upperRing.position.set(0, -0.036 * S, 0);
  swayPivot.add(upperRing);

  const lowerRing = makeMesh('suspension_ring_lower', ringGeo, matHardware);
  lowerRing.position.set(0, localY(L.cordBotY) + 0.026 * S, 0);
  swayPivot.add(lowerRing);
  ringGeo.dispose();

  // 3. Ventilated Brass Socket Gallery & Hardware
  const socketBellGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rSocket * 1.24, -0.012 * S],
    [L.rSocket * 1.28, 0.010 * S],
    [L.rSocket * 1.06, L.socketH * 0.28],
    [L.rSocket * 0.98, L.socketH * 0.62],
    [L.rSocket * 0.86, L.socketH * 0.82],
    [L.rSocket * 0.46, L.socketH],
    [0, L.socketH]
  ], lodSeg(20, 12));
  const socketBell = markNamedPart(makeMesh('lamp_socket_bell', socketBellGeo, matHardware));
  socketBell.position.set(0, localY(L.shadeTopY) - 0.006 * S, 0);
  swayPivot.add(socketBell);
  socketBellGeo.dispose();

  const collarNutGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rSocket * 1.38, 0],
    [L.rSocket * 1.38, 0.022 * S],
    [L.rSocket * 1.26, 0.028 * S],
    [0, 0.028 * S]
  ], 6)));
  const collarNut = markNamedPart(makeMesh('shade_collar_nut', collarNutGeo, matDarkIron));
  collarNut.position.set(0, localY(L.shadeTopY) - 0.008 * S, 0);
  swayPivot.add(collarNut);
  collarNutGeo.dispose();

  const ventFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, L.socketH * 0.44, 0.016 * S, 0.003 * S, 1, 2.8));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6;
    const fin = makeMesh(`lamp_vent_fin_${i + 1}`, ventFinGeo, matDarkIron);
    const rFin = L.rSocket * 1.00;
    fin.position.set(Math.sin(ang) * rFin, localY(L.shadeTopY) + L.socketH * 0.44, Math.cos(ang) * rFin);
    fin.rotation.y = ang;
    swayPivot.add(fin);
  }
  ventFinGeo.dispose();

  // Rotary dimmer key on +X side of socket bell (tactile focal affordance)
  const switchStemGeo = makeRoundedBox(0.028 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  const switchStem = makeMesh('rotary_switch_stem', switchStemGeo, matDarkIron);
  switchStem.position.set(L.rSocket * 1.02, localY(L.shadeTopY) + L.socketH * 0.46, 0);
  swayPivot.add(switchStem);
  switchStemGeo.dispose();

  const switchKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.032 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  const switchKey = markNamedPart(makeMesh('rotary_switch_knob', switchKeyGeo, matHardware));
  switchKey.position.set(L.rSocket * 1.24, localY(L.shadeTopY) + L.socketH * 0.46, 0);
  swayPivot.add(switchKey);
  switchKeyGeo.dispose();

  // Front maker's nameplate & 256x128 decal
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  const badgePlate = markNamedPart(makeMesh('shade_badge_plate', badgePlateGeo, matHardware));
  badgePlate.position.set(0, localY(L.shadeTopY) + L.socketH * 0.44, L.rSocket * 1.04);
  swayPivot.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_lamp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('NO. 04', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('shade_badge_decal', badgePlate, matBadgeDecal, [0.056 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: swayPivot
  });

  // 4. Sculpted Double-Walled Hanging Dome Shade
  const shadeProfileOuter = [
    [0, L.shadeH],
    [L.rSocket * 1.24, L.shadeH],
    [L.rShade * 0.42, L.shadeH * 0.94],
    [L.rShade * 0.62, L.shadeH * 0.78],
    [L.rShade * 0.79, L.shadeH * 0.54],
    [L.rShade * 0.92, L.shadeH * 0.26],
    [L.rShade, L.shadeH * 0.06],
    [L.rShade * 0.99, 0],
    [L.rShade * 0.95, 0],
    [L.rShade * 0.86, L.shadeH * 0.28],
    [L.rShade * 0.60, L.shadeH * 0.72],
    [L.rSocket * 1.05, L.shadeH * 0.92],
    [0, L.shadeH * 0.92]
  ];
  const shadeOuterGeo = makeLatheProfile(shadeProfileOuter, lodSeg(28, 16));
  const shadeOuterMesh = markNamedPart(makeMesh('lamp_shade_outer', shadeOuterGeo, matShadeOuter));
  shadeOuterMesh.position.set(0, localY(L.shadeBotY), 0);
  swayPivot.add(shadeOuterMesh);
  shadeOuterGeo.dispose();

  const innerInset = 0.009 * S;
  const shadeProfileInner = [
    [0, L.shadeH * 0.90],
    [L.rSocket * 1.02, L.shadeH * 0.90],
    [L.rShade * 0.58 - innerInset, L.shadeH * 0.71],
    [L.rShade * 0.84 - innerInset, L.shadeH * 0.28],
    [L.rShade * 0.94 - innerInset, 0.006 * S],
    [L.rShade * 0.92 - innerInset, 0.006 * S],
    [L.rShade * 0.81 - innerInset, L.shadeH * 0.29],
    [L.rShade * 0.55 - innerInset, L.shadeH * 0.70],
    [L.rSocket * 0.96, L.shadeH * 0.87],
    [0, L.shadeH * 0.87]
  ];
  const shadeInnerGeo = makeLatheProfile(shadeProfileInner, lodSeg(24, 14));
  const shadeInnerMesh = markNamedPart(makeMesh('lamp_shade_inner', shadeInnerGeo, matShadeInner));
  shadeInnerMesh.position.set(0, localY(L.shadeBotY), 0);
  swayPivot.add(shadeInnerMesh);
  shadeInnerGeo.dispose();

  const shadeRimGeo = new THREE.TorusGeometry(L.rShade * 0.985, 0.011 * S, 10, lodSeg(28, 16));
  const shadeRim = markNamedPart(makeMesh('lamp_shade_rim_trim', shadeRimGeo, matHardware));
  shadeRim.rotation.x = Math.PI / 2;
  shadeRim.position.set(0, localY(L.shadeBotY) + 0.005 * S, 0);
  swayPivot.add(shadeRim);
  shadeRimGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rRiv = L.rShade * 0.51;
    const rivet = makeMesh(`shade_shoulder_rivet_${i + 1}`, rivetGeo, matHardware);
    rivet.position.set(Math.cos(ang) * rRiv, localY(L.shadeBotY) + L.shadeH * 0.86, Math.sin(ang) * rRiv);
    swayPivot.add(rivet);
  }
  rivetGeo.dispose();

  // 5. Edison Bulb & Glowing Filament Assembly
  const bulbScrewGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rBulb * 0.44, -0.022 * S],
    [L.rBulb * 0.48, 0],
    [L.rBulb * 0.46, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(14, 8));
  const bulbScrew = markNamedPart(makeMesh('bulb_screw_base', bulbScrewGeo, matHardware));
  bulbScrew.position.set(0, localY(L.shadeBotY) + L.shadeH * 0.80, 0);
  swayPivot.add(bulbScrew);
  bulbScrewGeo.dispose();

  const bulbStemH = Math.max(0.03 * S, (L.shadeBotY + L.shadeH * 0.78) - (L.bulbCenterY + L.rBulb * 1.05));
  const bulbNeckGeo = makeLatheProfile([
    [0, -bulbStemH - 0.012 * S],
    [L.rBulb * 0.34, -bulbStemH - 0.012 * S],
    [L.rBulb * 0.40, 0.006 * S],
    [0, 0.006 * S]
  ], lodSeg(12, 8));
  const bulbNeck = makeMesh('bulb_holder_neck', bulbNeckGeo, matDarkIron);
  bulbNeck.position.set(0, localY(L.shadeBotY) + L.shadeH * 0.78, 0);
  swayPivot.add(bulbNeck);
  bulbNeckGeo.dispose();

  const filTopY = localY(L.bulbCenterY) + L.rBulb * 0.72;
  const filBotY = localY(L.bulbCenterY) - L.rBulb * 0.46;
  const filPts = [
    [-L.rBulb * 0.22, filTopY, 0],
    [-L.rBulb * 0.28, (filTopY + filBotY) * 0.5, L.rBulb * 0.14],
    [0, filBotY, 0],
    [L.rBulb * 0.28, (filTopY + filBotY) * 0.5, -L.rBulb * 0.14],
    [L.rBulb * 0.22, filTopY, 0]
  ];
  const filamentGeo = makeTaperedTube(filPts, 0.0065 * S, { tubularSeg: 14, radialSeg: 6, capEnds: true });
  const filamentMesh = markNamedPart(makeMesh('bulb_filament_core', filamentGeo, matFilament, false));
  swayPivot.add(filamentMesh);
  filamentGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, -L.rBulb * 1.12],
    [L.rBulb * 0.46, -L.rBulb * 1.06],
    [L.rBulb * 0.86, -L.rBulb * 0.72],
    [L.rBulb, -L.rBulb * 0.22],
    [L.rBulb * 0.92, L.rBulb * 0.30],
    [L.rBulb * 0.62, L.rBulb * 0.74],
    [L.rBulb * 0.42, L.rBulb * 1.12],
    [0, L.rBulb * 1.12]
  ], lodSeg(20, 12));
  const bulbMesh = markNamedPart(makeMesh('bulb_glass_globe', bulbGeo, matGlassBulb, false));
  bulbMesh.position.set(0, localY(L.bulbCenterY), 0);
  swayPivot.add(bulbMesh);
  bulbGeo.dispose();

  // 6. Structure Knob: Protective Wire Guard Cage & Asymmetric Pull-Chain
  if (hasWireGuard) {
    const guardTopLocalY = localY(L.shadeBotY) + 0.022 * S;
    const guardBotLocalY = localY(L.guardBotY);
    const guardMidLocalY = (guardTopLocalY + guardBotLocalY) * 0.52;

    const guardTopRingGeo = new THREE.TorusGeometry(L.rGuardTop, 0.0065 * S, 8, lodSeg(22, 14));
    const guardTopRing = markNamedPart(makeMesh('guard_top_ring', guardTopRingGeo, matHardware));
    guardTopRing.rotation.x = Math.PI / 2;
    guardTopRing.position.set(0, guardTopLocalY, 0);
    swayPivot.add(guardTopRing);
    guardTopRingGeo.dispose();

    const guardBotRingGeo = new THREE.TorusGeometry(L.rGuardBot, 0.0065 * S, 8, lodSeg(18, 12));
    const guardBotRing = markNamedPart(makeMesh('guard_bot_ring', guardBotRingGeo, matHardware));
    guardBotRing.rotation.x = Math.PI / 2;
    guardBotRing.position.set(0, guardBotLocalY, 0);
    swayPivot.add(guardBotRing);
    guardBotRingGeo.dispose();

    const rGuardMid = (L.rGuardTop + L.rGuardBot) * 0.56;
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI * 2) / 6;
      const cx = Math.cos(ang);
      const sz = Math.sin(ang);
      const ribPts = [
        [cx * (L.rGuardTop * 1.04), guardTopLocalY + 0.028 * S, sz * (L.rGuardTop * 1.04)],
        [cx * L.rGuardTop, guardTopLocalY, sz * L.rGuardTop],
        [cx * rGuardMid, guardMidLocalY, sz * rGuardMid],
        [cx * L.rGuardBot, guardBotLocalY, sz * L.rGuardBot],
        [0, guardBotLocalY - 0.008 * S, 0]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0052 * S, { tubularSeg: 10, radialSeg: 6, capEnds: true });
      const ribMesh = makeMesh(`guard_rib_${i + 1}`, ribGeo, matHardware);
      swayPivot.add(ribMesh);
      ribGeo.dispose();
    }

    const capGeo = makeLatheProfile([
      [0, -0.024 * S],
      [0.011 * S, -0.016 * S],
      [0.018 * S, -0.004 * S],
      [0.016 * S, 0.008 * S],
      [0, 0.008 * S]
    ], lodSeg(12, 8));
    const guardCap = markNamedPart(makeMesh('guard_bot_cap', capGeo, matHardware));
    guardCap.position.set(0, guardBotLocalY - 0.006 * S, 0);
    swayPivot.add(guardCap);
    capGeo.dispose();

    // Asymmetric pull-chain + turned brass fob
    const chainX = L.rGuardTop * 0.72;
    const chainZ = L.rGuardTop * 0.42;
    const chainTopY = guardTopLocalY + 0.032 * S;
    const chainBotY = guardBotLocalY - 0.020 * S;
    const chainGeo = makeTaperedTube(
      [[chainX * 0.86, chainTopY, chainZ * 0.86], [chainX, (chainTopY + chainBotY) * 0.5, chainZ], [chainX, chainBotY, chainZ]],
      0.0038 * S,
      { tubularSeg: 8, radialSeg: 6, capEnds: true }
    );
    const pullChain = markNamedPart(makeMesh('pull_chain_cord', chainGeo, matHardware));
    swayPivot.add(pullChain);
    chainGeo.dispose();

    const fobGeo = makeLatheProfile([
      [0, -0.026 * S],
      [0.011 * S, -0.020 * S],
      [0.014 * S, -0.008 * S],
      [0.009 * S, 0.008 * S],
      [0, 0.012 * S]
    ], lodSeg(12, 8));
    const pullFob = markNamedPart(makeMesh('pull_chain_fob', fobGeo, matHardware));
    pullFob.position.set(chainX, chainBotY - 0.006 * S, chainZ);
    swayPivot.add(pullFob);
    fobGeo.dispose();
  }

  // Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('interior_socket', swayPivot, [0, localY(L.bulbCenterY), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([shadeOuterMesh, socketBell, bulbMesh], {
    name: 'col_lamp_shade',
    type: 'box',
    parentNode: swayPivot,
    layer: 'prop'
  });
  addAutoCollider([canopyMesh, canopyBezel], {
    name: 'col_lamp_canopy',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}