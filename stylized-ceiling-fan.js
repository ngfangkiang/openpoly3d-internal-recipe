// Asset: stylized_ceiling_fan | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stylized_ceiling_fan',
  name: 'Stylized Ceiling Fan',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['mount_ceiling', 'rotary_blades', 'toggle_light', 'customizable_colorway'],
  sceneTags: ['ceiling', 'fan', 'lamp', 'lighting', 'interior', 'rotary', 'appliance'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of ceiling canopy for flush ceiling mounting',
    interior_socket: 'Under-motor hub for attaching alternate chandelier bulbs or hanging ornaments',
    vfx_origin: 'Below rotor blades for downward airflow rings or warm light halo VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'brushed_brass', 'coastal_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.96,
      max: 1.60,
      step: 0.08
    },
    bladeCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasLightKit: {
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
      label: 'Warm Walnut 5-Blade',
      values: { colorway: 'warm_walnut', accentColor: '', bladeSpan: 1.28, bladeCount: 5, hasLightKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Blade Flush',
      values: { colorway: 'coastal_cream', accentColor: '', bladeSpan: 0.96, bladeCount: 3, hasLightKit: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Brass 6-Blade',
      values: { colorway: 'brushed_brass', accentColor: '', bladeSpan: 1.60, bladeCount: 6, hasLightKit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Night Glow Fan',
      values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', bladeSpan: 1.36, bladeCount: 5, hasLightKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Industrial 4-Blade Fan',
      values: { colorway: 'brushed_brass', accentColor: '#00E5FF', bladeSpan: 1.20, bladeCount: 4, hasLightKit: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_wall_sconce',
    'pendant_ceiling_lamp',
    'vintage_table_lamp',
    'rotary_wall_switch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, rand, strictLayout,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeLoftSurface, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'brushed_brass', 'coastal_cream'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeSpan = clamp(options.bladeSpan, 0.96, 1.60, 1.28);
  const bladeCount = clampInt(options.bladeCount, 3, 6, 5);
  const hasLightKit = options.hasLightKit !== undefined ? Boolean(options.hasLightKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeSpan, bladeCount, hasLightKit, nightMode, scale: scaleVal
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
    warm_walnut: {
      wood: '#7E4D2B',
      woodTrim: '#5A341B',
      housing: '#3A414A',
      brass: '#D4A24C',
      iron: '#2E343C',
      glass: '#FFF4DD',
      glow: '#FF9E2C'
    },
    brushed_brass: {
      wood: '#9C6B3F',
      woodTrim: '#6E4726',
      housing: '#B5893D',
      brass: '#E2B95E',
      iron: '#453A2E',
      glass: '#F5F8FA',
      glow: '#FFB84D'
    },
    coastal_cream: {
      wood: '#E6D8C3',
      woodTrim: '#BFA98E',
      housing: '#EEEAE2',
      brass: '#A8B6C4',
      iron: '#4C5663',
      glass: '#EAF6FA',
      glow: '#FFD28A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rSpan = bladeSpan * 0.5 * S;
  const rCanopy = 0.095 * S;
  const canopyH = 0.082 * S;
  const rRod = 0.017 * S;
  const rodH = 0.24 * S;
  const rMotor = 0.148 * S;
  const motorH = 0.126 * S;
  const rSwitchCup = 0.086 * S;
  const switchCupH = 0.052 * S;
  const rGallery = 0.074 * S;
  const galleryH = 0.040 * S;
  const rGlobe = 0.102 * S;
  const globeH = 0.128 * S;
  const rFinial = 0.018 * S;
  const finialH = 0.028 * S;
  const chainLen = 0.165 * S;

  const bottomClearY = hasLightKit
    ? (finialH + globeH + galleryH + switchCupH + 0.02 * S)
    : (chainLen + switchCupH + 0.02 * S);
  const motorBotY = bottomClearY;
  const motorCenterY = motorBotY + motorH * 0.5;
  const motorTopY = motorBotY + motorH;
  const bladeY = motorCenterY - 0.008 * S;
  const rodBotY = motorTopY - 0.015 * S;
  const rodTopY = motorTopY + rodH;
  const canopyBotY = rodTopY - 0.014 * S;
  const canopyTopY = canopyBotY + canopyH;
  const switchCupTopY = motorBotY + 0.010 * S;
  const switchCupBotY = switchCupTopY - switchCupH;
  const galleryBotY = switchCupBotY - galleryH;
  const globeBotY = galleryBotY - globeH;

  const L = strictLayout({
    S, bladeCount, hasLightKit,
    rSpan, rCanopy, canopyH, rRod, rodH, rMotor, motorH,
    rSwitchCup, switchCupH, rGallery, galleryH, rGlobe, globeH,
    rFinial, finialH, chainLen,
    motorBotY, motorCenterY, motorTopY, bladeY,
    rodBotY, rodTopY, canopyBotY, canopyTopY,
    switchCupTopY, switchCupBotY, galleryBotY, globeBotY
  });

  const matWood = makeMat('mat_fan_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodTrim = makeMat('mat_fan_wood_trim', 'secondary_trim', {
    color: pal.woodTrim,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matHousing = makeMat('mat_fan_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.44,
    metalness: 0.28,
    hdrMetalness: 0.68
  });
  const matBrass = makeMat('mat_fan_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_fan_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_fan_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.14,
    metalness: 0.08,
    transparent: true,
    opacity: 0.74,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.52 : 0.04,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.52,
    nightUseAccent: true
  });
  const matBulbCore = makeMat('mat_fan_bulb_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fan_wood) matByName.mat_fan_wood.color.set(p.wood);
    if (matByName.mat_fan_wood_trim) matByName.mat_fan_wood_trim.color.set(p.woodTrim);
    if (matByName.mat_fan_housing) matByName.mat_fan_housing.color.set(p.housing);
    if (matByName.mat_fan_brass) matByName.mat_fan_brass.color.set(p.brass);
    if (matByName.mat_fan_iron) matByName.mat_fan_iron.color.set(p.iron);
    if (matByName.mat_fan_glass) {
      matByName.mat_fan_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_fan_glass, gHex, 0.04);
      setNightEmissive(matByName.mat_fan_glass, gHex, 0.52);
    }
    if (matByName.mat_fan_bulb_core) {
      matByName.mat_fan_bulb_core.color.set(gHex);
      setDayEmissive(matByName.mat_fan_bulb_core, gHex, 0.16);
      setNightEmissive(matByName.mat_fan_bulb_core, gHex, 1.65);
    }
  });

  const staticGroup = makeGroup('fan_static_assembly');
  animGroup.add(staticGroup);

  const latheSeg = lodSeg(22, 14);

  // 1. Ceiling Canopy, Gasket, Mounting Screws & Spec Medallion
  const canopyGeo = makeLatheProfile([
    [0, 0],
    [L.rRod * 1.65, 0],
    [L.rCanopy * 0.56, L.canopyH * 0.18],
    [L.rCanopy * 0.84, L.canopyH * 0.48],
    [L.rCanopy * 0.96, L.canopyH * 0.78],
    [L.rCanopy, L.canopyH * 0.90],
    [L.rCanopy, L.canopyH],
    [0, L.canopyH]
  ], latheSeg);
  const canopyMesh = markNamedPart(makeMesh('fan_canopy_bell', canopyGeo, matHousing));
  canopyMesh.position.set(0, L.canopyBotY, 0);
  staticGroup.add(canopyMesh);
  canopyGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, 0],
    [L.rCanopy * 1.03, 0],
    [L.rCanopy * 1.03, 0.010 * S],
    [0, 0.010 * S]
  ], latheSeg);
  const gasketMesh = makeMesh('fan_canopy_gasket', gasketGeo, matIron);
  gasketMesh.position.set(0, L.canopyTopY - 0.006 * S, 0);
  staticGroup.add(gasketMesh);
  gasketGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const screw = makeMesh(`fan_canopy_screw_${i + 1}`, screwGeo, matBrass);
    screw.position.set(
      Math.cos(a) * (L.rCanopy * 0.86),
      L.canopyTopY - 0.018 * S,
      Math.sin(a) * (L.rCanopy * 0.86)
    );
    staticGroup.add(screw);
  }
  screwGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_fan_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8C67A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AERO-V1', w * 0.5, h * 0.42, w * 0.58);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('240 RPM', w * 0.5, h * 0.60, w * 0.52);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.35, clipCircle: true });
  mountSurfaceDecal('fan_canopy_spec_plate', gasketMesh, matSpecDecal, [L.rCanopy * 1.35, L.rCanopy * 1.35], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: staticGroup
  });

  // 2. Downrod, Collars & Asymmetric Wire Clip
  const rodCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rRod * 1.55, 0],
    [L.rRod * 1.85, 0.012 * S],
    [L.rRod * 1.65, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(16, 10));
  const topCollar = makeMesh('fan_canopy_collar', rodCollarGeo, matBrass);
  topCollar.position.set(0, L.canopyBotY - 0.014 * S, 0);
  staticGroup.add(topCollar);
  rodCollarGeo.dispose();

  const rodGeo = makeLatheProfile([
    [0, 0],
    [L.rRod * 1.15, 0],
    [L.rRod, 0.02 * S],
    [L.rRod, L.rodH + 0.015 * S],
    [L.rRod * 1.15, L.rodH + 0.03 * S],
    [0, L.rodH + 0.03 * S]
  ], lodSeg(14, 10));
  const rodMesh = markNamedPart(makeMesh('fan_downrod', rodGeo, matBrass));
  rodMesh.position.set(0, L.rodBotY, 0);
  staticGroup.add(rodMesh);
  rodGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.034 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  const rodClip = makeMesh('fan_rod_wire_clip', clipGeo, matIron);
  rodClip.position.set(-L.rRod * 0.95, L.rodBotY + L.rodH * 0.56, -L.rRod * 0.55);
  staticGroup.add(rodClip);
  clipGeo.dispose();

  // 3. Motor Yoke Coupling, Sculpted Motor Housing, Trim Rings & Cooling Vents
  const yokeGeo = makeLatheProfile([
    [0, 0],
    [L.rMotor * 0.44, 0],
    [L.rMotor * 0.40, 0.022 * S],
    [L.rRod * 1.75, 0.052 * S],
    [L.rRod * 1.55, 0.064 * S],
    [0, 0.064 * S]
  ], latheSeg);
  const yokeMesh = markNamedPart(makeMesh('fan_motor_yoke', yokeGeo, matHousing));
  yokeMesh.position.set(0, L.motorTopY - 0.014 * S, 0);
  staticGroup.add(yokeMesh);
  yokeGeo.dispose();

  const motorGeo = makeLatheProfile([
    [0, 0],
    [L.rMotor * 0.72, 0],
    [L.rMotor * 0.94, L.motorH * 0.14],
    [L.rMotor, L.motorH * 0.34],
    [L.rMotor, L.motorH * 0.68],
    [L.rMotor * 0.92, L.motorH * 0.88],
    [L.rMotor * 0.68, L.motorH],
    [0, L.motorH]
  ], latheSeg);
  const motorMesh = markNamedPart(makeMesh('fan_motor_housing', motorGeo, matHousing));
  motorMesh.position.set(0, L.motorBotY, 0);
  staticGroup.add(motorMesh);
  motorGeo.dispose();

  const ringGeo = makeLatheProfile([
    [L.rMotor * 0.94, 0],
    [L.rMotor * 1.035, 0.004 * S],
    [L.rMotor * 1.035, 0.014 * S],
    [L.rMotor * 0.94, 0.018 * S]
  ], latheSeg);
  const topRing = makeMesh('fan_motor_ring_top', ringGeo, matBrass);
  topRing.position.set(0, L.motorTopY - 0.028 * S, 0);
  staticGroup.add(topRing);

  const botRing = makeMesh('fan_motor_ring_bot', ringGeo, matBrass);
  botRing.position.set(0, L.motorBotY + 0.010 * S, 0);
  staticGroup.add(botRing);
  ringGeo.dispose();

  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.052 * S, 0.004 * S, 1, 2.4));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const vent = makeMesh(`fan_cooling_vent_${i + 1}`, ventGeo, matIron);
    const rv = L.rMotor * 0.66;
    vent.position.set(Math.cos(a) * rv, L.motorTopY - 0.002 * S, Math.sin(a) * rv);
    vent.rotation.y = -a + Math.PI * 0.5;
    staticGroup.add(vent);
  }
  ventGeo.dispose();

  // 4. Lower Switch Cup & Asymmetric Reversing Switch
  const cupGeo = makeLatheProfile([
    [0, 0],
    [L.rSwitchCup * 0.78, 0],
    [L.rSwitchCup, L.switchCupH * 0.35],
    [L.rSwitchCup * 0.96, L.switchCupH * 0.85],
    [L.rSwitchCup * 0.84, L.switchCupH],
    [0, L.switchCupH]
  ], latheSeg);
  const switchCupMesh = markNamedPart(makeMesh('fan_switch_cup', cupGeo, matHousing));
  switchCupMesh.position.set(0, L.switchCupBotY, 0);
  staticGroup.add(switchCupMesh);
  cupGeo.dispose();

  const revBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const revBezel = makeMesh('fan_reverse_switch_bezel', revBezelGeo, matBrass);
  revBezel.position.set(0.022 * S, L.switchCupBotY + L.switchCupH * 0.50, L.rSwitchCup * 0.94);
  revBezel.rotation.y = 0.24;
  staticGroup.add(revBezel);
  revBezelGeo.dispose();

  const revTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  const revTab = makeMesh('fan_reverse_switch_tab', revTabGeo, matIron);
  revTab.position.set(0.026 * S, L.switchCupBotY + L.switchCupH * 0.50, L.rSwitchCup * 0.99);
  revTab.rotation.y = 0.24;
  staticGroup.add(revTab);
  revTabGeo.dispose();

  // 5. Optional Light Kit (Gallery, Thumb Screws, Milk-Glass Globe, Glowing Bulb Core & Finial)
  if (hasLightKit) {
    const galleryGeo = makeLatheProfile([
      [0, 0],
      [L.rGallery * 1.05, 0],
      [L.rGallery * 1.08, L.galleryH * 0.35],
      [L.rGallery * 0.86, L.galleryH * 0.80],
      [L.rGallery * 0.78, L.galleryH + 0.012 * S],
      [0, L.galleryH + 0.012 * S]
    ], latheSeg);
    const galleryMesh = markNamedPart(makeMesh('fan_light_gallery', galleryGeo, matBrass));
    galleryMesh.position.set(0, L.galleryBotY, 0);
    staticGroup.add(galleryMesh);
    galleryGeo.dispose();

    const thumbGeo = makeLatheProfile([
      [0, 0],
      [0.007 * S, 0],
      [0.007 * S, 0.014 * S],
      [0.011 * S, 0.016 * S],
      [0.011 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 10);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.4;
      const thumb = makeMesh(`fan_gallery_screw_${i + 1}`, thumbGeo, matBrass);
      thumb.position.set(
        Math.cos(a) * (L.rGallery * 0.96),
        L.galleryBotY + L.galleryH * 0.26,
        Math.sin(a) * (L.rGallery * 0.96)
      );
      thumb.rotation.z = -Math.PI * 0.5;
      thumb.rotation.y = -a;
      staticGroup.add(thumb);
    }
    thumbGeo.dispose();

    const globeGeo = makeLatheProfile([
      [0, 0],
      [L.rGlobe * 0.36, L.globeH * 0.03],
      [L.rGlobe * 0.78, L.globeH * 0.16],
      [L.rGlobe, L.globeH * 0.46],
      [L.rGlobe * 0.94, L.globeH * 0.76],
      [L.rGallery * 0.94, L.globeH],
      [L.rGallery * 0.94, L.globeH + 0.014 * S],
      [0, L.globeH + 0.014 * S]
    ], latheSeg);
    const globeMesh = markNamedPart(makeMesh('fan_light_globe', globeGeo, matGlass, false));
    globeMesh.position.set(0, L.globeBotY, 0);
    staticGroup.add(globeMesh);
    globeGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, 0],
      [L.rGlobe * 0.34, L.globeH * 0.12],
      [L.rGlobe * 0.42, L.globeH * 0.38],
      [L.rGlobe * 0.26, L.globeH * 0.64],
      [L.rGlobe * 0.18, L.globeH * 0.84],
      [0, L.globeH * 0.84]
    ], lodSeg(16, 10));
    const bulbCore = markNamedPart(makeMesh('fan_bulb_core', bulbGeo, matBulbCore, false));
    bulbCore.position.set(0, L.globeBotY + L.globeH * 0.14, 0);
    staticGroup.add(bulbCore);
    bulbGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0],
      [L.rFinial * 0.45, L.finialH * 0.16],
      [L.rFinial, L.finialH * 0.50],
      [L.rFinial * 0.72, L.finialH * 0.85],
      [L.rFinial * 1.15, L.finialH],
      [L.rFinial * 1.15, L.finialH + 0.012 * S],
      [0, L.finialH + 0.012 * S]
    ], lodSeg(14, 10));
    const finialMesh = markNamedPart(makeMesh('fan_bottom_finial', finialGeo, matBrass));
    finialMesh.position.set(0, L.globeBotY - L.finialH, 0);
    staticGroup.add(finialMesh);
    finialGeo.dispose();
  } else {
    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rSwitchCup * 0.34, 0.008 * S],
      [L.rSwitchCup * 0.72, 0.022 * S],
      [L.rSwitchCup * 0.72, 0.032 * S],
      [0, 0.032 * S]
    ], latheSeg);
    const bottomCap = markNamedPart(makeMesh('fan_switch_cap', capGeo, matBrass));
    bottomCap.position.set(0, L.switchCupBotY - 0.018 * S, 0);
    staticGroup.add(bottomCap);
    capGeo.dispose();
  }

  // 6. Tactile Pull Chains (Fan Speed + Optional Light Chain)
  const chainDefs = hasLightKit
    ? [
        { tag: 'speed', angle: -0.45, len: L.chainLen * 1.05, fobMat: matWood },
        { tag: 'light', angle: 0.55, len: L.chainLen * 0.78, fobMat: matBrass }
      ]
    : [
        { tag: 'speed', angle: -0.35, len: L.chainLen * 0.92, fobMat: matWood }
      ];

  const fobGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0.007 * S],
    [0.013 * S, 0.019 * S],
    [0.009 * S, 0.033 * S],
    [0.005 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 10);

  for (const cd of chainDefs) {
    const rExit = L.rSwitchCup * 0.78;
    const x0 = Math.cos(cd.angle) * rExit;
    const z0 = Math.sin(cd.angle) * rExit;
    const y0 = L.switchCupBotY + 0.014 * S;
    const swayX = (rand() - 0.5) * 0.008 * S;
    const swayZ = (rand() - 0.5) * 0.008 * S;
    const cordPts = [
      [x0, y0 + 0.010 * S, z0],
      [x0 * 1.06, y0 - cd.len * 0.25, z0 * 1.06],
      [x0 * 1.04 + swayX, y0 - cd.len * 0.65, z0 * 1.04 + swayZ],
      [x0 * 1.02 + swayX * 1.2, y0 - cd.len, z0 * 1.02 + swayZ * 1.2]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0032 * S, 10, 6, { capEnds: true });
    const cordMesh = makeMesh(`fan_pull_cord_${cd.tag}`, cordGeo, matBrass);
    staticGroup.add(cordMesh);
    cordGeo.dispose();

    const fob = makeMesh(`fan_pull_fob_${cd.tag}`, fobGeo, cd.fobMat);
    fob.position.set(
      x0 * 1.02 + swayX * 1.2,
      y0 - cd.len - 0.036 * S,
      z0 * 1.02 + swayZ * 1.2
    );
    staticGroup.add(fob);
  }
  fobGeo.dispose();

  // 7. Rotary Blade Assembly (Zeroed Rest Pose `rotor_pivot` centered on Y axis)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.bladeY, 0], {
    role: 'fan_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 42, spinAxis: 'y' }
  }));

  const hubGeo = makeLatheProfile([
    [0, 0],
    [L.rMotor * 1.03, 0],
    [L.rMotor * 1.04, 0.012 * S],
    [L.rMotor * 1.03, 0.024 * S],
    [0, 0.024 * S]
  ], latheSeg);
  const rotorHub = markNamedPart(makeMesh('fan_rotor_hub', hubGeo, matIron));
  rotorHub.position.set(0, -0.012 * S, 0);
  rotorPivot.add(rotorHub);
  hubGeo.dispose();

  const bladeInnerX = L.rMotor * 0.96;
  const bladeLen = Math.max(0.24 * S, L.rSpan - bladeInnerX);
  const bladeGeo = makeLoftSurface(
    [
      [bladeInnerX, 0, 0],
      [bladeInnerX + bladeLen * 0.14, 0, 0],
      [bladeInnerX + bladeLen * 0.55, 0, 0],
      [bladeInnerX + bladeLen * 0.88, 0, 0],
      [L.rSpan, 0, 0]
    ],
    [
      { t: 0.0, profile: 'airfoil', thickness: 0.015 * S, chord: 0.092 * S },
      { t: 0.18, profile: 'airfoil', thickness: 0.014 * S, chord: 0.126 * S },
      { t: 0.58, profile: 'airfoil', thickness: 0.012 * S, chord: 0.158 * S },
      { t: 0.88, profile: 'airfoil', thickness: 0.010 * S, chord: 0.146 * S },
      { t: 1.0, profile: 'airfoil', thickness: 0.007 * S, chord: 0.088 * S }
    ],
    {
      tubularSeg: 10,
      radialSeg: 10,
      normalHint: [0, 1, 0],
      binormalHint: [0, 0, 1],
      planarAirfoil: true,
      smoothCapNormals: true
    }
  );

  const bracketLen = 0.125 * S;
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [L.rMotor * 0.72, -0.038 * S],
      [L.rMotor + bracketLen * 0.42, -0.026 * S],
      [L.rMotor + bracketLen, -0.044 * S],
      [L.rMotor + bracketLen * 1.08, 0],
      [L.rMotor + bracketLen, 0.044 * S],
      [L.rMotor + bracketLen * 0.42, 0.026 * S],
      [L.rMotor * 0.72, 0.038 * S]
    ],
    0.012 * S,
    0.003 * S,
    { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));

  const tipTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.015 * S, 0.142 * S, 0.004 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 6, 5);
  const pitchRad = 0.19;

  for (let i = 0; i < bladeCount; i++) {
    const yawAng = (i / bladeCount) * Math.PI * 2;
    const armGroup = makeGroup(`fan_blade_arm_${i + 1}`);
    armGroup.rotation.y = yawAng;
    rotorPivot.add(armGroup);

    const pitchGroup = makeGroup(`fan_blade_pitch_${i + 1}`);
    pitchGroup.rotation.x = pitchRad;
    armGroup.add(pitchGroup);

    const bracket = makeMesh(`fan_blade_iron_${i + 1}`, bracketGeo, matBrass);
    bracket.position.set(0, -0.010 * S, 0);
    pitchGroup.add(bracket);

    const blade = makeMesh(`fan_blade_${i + 1}`, bladeGeo, matWood);
    blade.position.set(0, 0, 0);
    pitchGroup.add(blade);

    const tipTrim = makeMesh(`fan_blade_tip_trim_${i + 1}`, tipTrimGeo, matWoodTrim);
    tipTrim.position.set(bladeInnerX + bladeLen * 0.84, 0, 0);
    pitchGroup.add(tipTrim);

    for (const [rIdx, rx, rz] of [
      [1, L.rMotor + bracketLen * 0.82, -0.024 * S],
      [2, L.rMotor + bracketLen * 0.82, 0.024 * S],
      [3, L.rMotor + bracketLen * 0.46, 0]
    ]) {
      const rv = makeMesh(`fan_blade_rivet_${i + 1}_${rIdx}`, rivetGeo, matBrass);
      rv.position.set(rx, -0.016 * S, rz);
      pitchGroup.add(rv);
    }
  }
  bladeGeo.dispose();
  bracketGeo.dispose();
  tipTrimGeo.dispose();
  rivetGeo.dispose();

  // 8. Standard Hardware Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });
  addSocket('interior_socket', animGroup, [0, L.motorBotY - 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('vfx_origin', animGroup, [0, L.bladeY - 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(staticGroup, {
    name: 'col_fan_stem_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_fan_rotor_disc',
    type: 'box',
    parentNode: rotorPivot,
    layer: 'mechanism'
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