// Asset: utility_cord | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Heavy-duty coiled industrial utility extension cord with molded grounded 3-prong plug,
// illuminated tri-tap receptacle head, cinch straps, and optional workshop carry reel.

export const meta = {
  id: 'utility_cord',
  name: 'Utility Cord',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'power_conduit', 'workshop_utility', 'customizable_colorway'],
  sceneTags: ['utility', 'cord', 'extension', 'cable', 'workshop', 'power', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    plug_male_port: 'Grounded 3-prong male plug end for wall outlet or portable generator connection',
    outlet_female_port: 'Illuminated female receptacle end for powering workshop tools or work lights',
    top_stack: 'Top center of the coiled cord or carry reel for stacking small workshop tools or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'hazard_yellow', 'tactical_black', 'arctic_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilLoops: {
      type: 'number',
      group: 'proportion',
      default: 6,
      min: 4,
      max: 9,
      step: 1
    },
    hasCarryReel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTriTapHead: {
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
      label: 'Safety Orange Reel Cord',
      values: { colorway: 'safety_orange', accentColor: '', coilLoops: 6, hasCarryReel: true, hasTriTapHead: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Loose Coil',
      values: { colorway: 'tactical_black', accentColor: '', coilLoops: 4, hasCarryReel: false, hasTriTapHead: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy 100ft Hazard Reel',
      values: { colorway: 'hazard_yellow', accentColor: '', coilLoops: 9, hasCarryReel: true, hasTriTapHead: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Live Powered Work Cord',
      values: { colorway: 'safety_orange', accentColor: '#00E5FF', coilLoops: 6, hasCarryReel: true, hasTriTapHead: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Arctic Loose Tri-Tap Cord',
      values: { colorway: 'arctic_teal', accentColor: '#FF9E2C', coilLoops: 7, hasCarryReel: false, hasTriTapHead: true, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'portable_work_light',
    'heavy_duty_power_strip',
    'workshop_toolbox_kit',
    'portable_site_generator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_orange', 'hazard_yellow', 'tactical_black', 'arctic_teal'], 'safety_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilLoops = clampInt(options.coilLoops, 4, 9, 6);
  const hasCarryReel = options.hasCarryReel !== undefined ? Boolean(options.hasCarryReel) : true;
  const hasTriTapHead = options.hasTriTapHead !== undefined ? Boolean(options.hasTriTapHead) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilLoops, hasCarryReel, hasTriTapHead, nightMode, scale: scaleVal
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
    safety_orange:  { jacket: '#E85D24', boot: '#2E333B', reel: '#363D47', strap: '#262B33', trim: '#D8A648', led: '#FF9E2C' },
    hazard_yellow:  { jacket: '#E6B422', boot: '#2A2F38', reel: '#343B45', strap: '#232830', trim: '#D4A24C', led: '#FF5A2C' },
    tactical_black: { jacket: '#3A414C', boot: '#22272F', reel: '#48515E', strap: '#C93B4B', trim: '#B8C4D0', led: '#00E5FF' },
    arctic_teal:    { jacket: '#2A9D9E', boot: '#2A333E', reel: '#394654', strap: '#E8832A', trim: '#D8A648', led: '#38F2C6' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rCable = 0.0155 * S;
  const rCoil = 0.168 * S;
  const coilPitch = rCable * 1.88;
  const baseLiftY = hasCarryReel ? 0.024 * S : 0.0;
  const coilBaseY = baseLiftY + rCable;
  const coilSpanY = (coilLoops - 1) * coilPitch;
  const coilTopY = coilBaseY + coilSpanY + rCable;
  const rDrum = rCoil - rCable * 1.16;
  const rFlange = rCoil + rCable * 1.36;
  const topFlangeY = coilTopY - 0.002 * S;
  const flangeThick = 0.018 * S;
  const handleArchH = 0.092 * S;

  const maleBodyW = 0.056 * S;
  const maleBodyH = 0.044 * S;
  const maleBodyLen = 0.072 * S;
  const malePlugX = -rCoil * 0.86;
  const malePlugY = Math.max(maleBodyH * 0.5 + 0.003 * S, 0.026 * S);
  const malePlugZ = rCoil + 0.118 * S;
  const maleYaw = -0.26;

  const femaleBodyW = hasTriTapHead ? 0.094 * S : 0.058 * S;
  const femaleBodyH = hasTriTapHead ? 0.054 * S : 0.046 * S;
  const femaleBodyLen = hasTriTapHead ? 0.098 * S : 0.076 * S;
  const femalePlugX = rCoil * 0.84;
  const femalePlugY = Math.max(femaleBodyH * 0.5 + 0.003 * S, 0.030 * S);
  const femalePlugZ = rCoil + 0.122 * S;
  const femaleYaw = 0.28;

  const L = strictLayout({
    S, rCable, rCoil, coilPitch, baseLiftY, coilBaseY, coilSpanY, coilTopY,
    rDrum, rFlange, topFlangeY, flangeThick, handleArchH,
    maleBodyW, maleBodyH, maleBodyLen, malePlugX, malePlugY, malePlugZ, maleYaw,
    femaleBodyW, femaleBodyH, femaleBodyLen, femalePlugX, femalePlugY, femalePlugZ, femaleYaw
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matJacket = makeMat('mat_cord_jacket', 'primary_surface', {
    color: pal.jacket, roughness: 0.46, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.35, weathering: 'subtle'
  });
  const matBoot = makeMat('mat_molded_boot', 'secondary_trim', {
    color: pal.boot, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.45, weathering: 'subtle'
  });
  const matReel = makeMat('mat_reel_frame', 'secondary_trim', {
    color: pal.reel, roughness: 0.58, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.30, weathering: 'subtle'
  });
  const matStrap = makeMat('mat_cinch_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.40
  });
  const matBrass = makeMat('mat_brass_prongs', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matOutletFace = makeMat('mat_outlet_face', 'secondary_trim', {
    color: '#1C2026', roughness: 0.88, metalness: 0.02
  });
  const matPowerLed = makeMat('mat_power_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cord_jacket) matByName.mat_cord_jacket.color.set(p.jacket);
    if (matByName.mat_molded_boot) matByName.mat_molded_boot.color.set(p.boot);
    if (matByName.mat_reel_frame) matByName.mat_reel_frame.color.set(p.reel);
    if (matByName.mat_cinch_strap) matByName.mat_cinch_strap.color.set(p.strap);
    if (matByName.mat_brass_prongs) matByName.mat_brass_prongs.color.set(p.trim);
    if (matByName.mat_power_led) {
      matByName.mat_power_led.color.set(gHex);
      setDayEmissive(matByName.mat_power_led, gHex, 0.20);
      setNightEmissive(matByName.mat_power_led, gHex, 1.45);
    }
  });

  // 1. Primary coiled helical utility cable
  const coilSamples = Math.max(48, coilLoops * 18);
  const coilPts = [];
  for (let i = 0; i <= coilSamples; i++) {
    const t = i / coilSamples;
    const ang = t * coilLoops * Math.PI * 2;
    const radialWave = hasCarryReel ? Math.sin(ang * 2.0) * (L.rCable * 0.08) : Math.sin(ang * 1.5 + 0.5) * (L.rCable * 0.20);
    const r = L.rCoil + radialWave;
    const yWave = hasCarryReel ? 0 : Math.cos(ang * 2.0) * (L.rCable * 0.05);
    const y = L.coilBaseY + t * L.coilSpanY + yWave;
    coilPts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
  }
  const coilGeo = makeTaperedTube(coilPts, L.rCable, {
    tubularSeg: lodSeg(coilLoops * 24, 48),
    radialSeg: lodSeg(12, 8),
    capEnds: true
  });
  const coilMesh = markNamedPart(makeMesh('cord_coil_body', coilGeo, matJacket));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // 2. Male grounded 3-prong plug assembly (-X, +Z)
  const maleDirX = Math.sin(L.maleYaw);
  const maleDirZ = Math.cos(L.maleYaw);
  const maleBackX = L.malePlugX - maleDirX * (L.maleBodyLen * 0.45);
  const maleBackZ = L.malePlugZ - maleDirZ * (L.maleBodyLen * 0.45);
  const maleLeadAng = Math.PI * 0.68;
  const maleLeadPts = [
    [Math.cos(maleLeadAng) * L.rCoil, L.coilBaseY + L.coilPitch * 0.35, Math.sin(maleLeadAng) * L.rCoil],
    [Math.cos(maleLeadAng - 0.14) * (L.rCoil + L.rCable * 1.4), L.coilBaseY + L.rCable * 0.2, Math.sin(maleLeadAng - 0.14) * (L.rCoil + L.rCable * 1.4)],
    [maleBackX - maleDirX * 0.058 * S, L.malePlugY + 0.004 * S, maleBackZ - maleDirZ * 0.058 * S],
    [maleBackX - maleDirX * 0.022 * S, L.malePlugY, maleBackZ - maleDirZ * 0.022 * S],
    [maleBackX + maleDirX * 0.010 * S, L.malePlugY, maleBackZ + maleDirZ * 0.010 * S]
  ];
  const maleLeadGeo = makeTaperedTube(maleLeadPts, L.rCable * 0.96, { tubularSeg: lodSeg(18, 12), radialSeg: lodSeg(10, 8), capEnds: true });
  const maleLeadMesh = markNamedPart(makeMesh('cord_lead_male', maleLeadGeo, matJacket));
  animGroup.add(maleLeadMesh);
  maleLeadGeo.dispose();

  const malePlugGroup = markNamedPart(makeGroup('plug_male_assembly'));
  malePlugGroup.position.set(L.malePlugX, L.malePlugY, L.malePlugZ);
  malePlugGroup.rotation.y = L.maleYaw;
  animGroup.add(malePlugGroup);

  const bootLen = 0.044 * S;
  const rBootBase = L.rCable * 1.55;
  const rBootTip = L.rCable * 1.12;
  const bootProfile = [
    [0, 0],
    [rBootTip, 0],
    [rBootTip * 1.10, bootLen * 0.18],
    [rBootTip * 0.98, bootLen * 0.28],
    [rBootBase * 0.86, bootLen * 0.44],
    [rBootBase * 0.78, bootLen * 0.54],
    [rBootBase * 0.96, bootLen * 0.72],
    [rBootBase * 0.88, bootLen * 0.82],
    [rBootBase * 1.04, bootLen],
    [0, bootLen]
  ];
  const bootGeo = makeLatheProfile(bootProfile, lodSeg(14, 10));
  bootGeo.rotateX(Math.PI * 0.5);

  const maleBoot = markNamedPart(makeMesh('plug_male_boot', bootGeo, matBoot));
  maleBoot.position.set(0, 0, -L.maleBodyLen * 0.5 - bootLen + 0.008 * S);
  malePlugGroup.add(maleBoot);

  const maleBodyGeo = makeRoundedBox(L.maleBodyW, L.maleBodyH, L.maleBodyLen, 0.011 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  });
  const maleBodyMesh = markNamedPart(makeMesh('plug_male_body', maleBodyGeo, matBoot));
  malePlugGroup.add(maleBodyMesh);
  maleBodyGeo.dispose();

  const maleGripGeo = makeRoundedBox(0.008 * S, L.maleBodyH * 0.58, L.maleBodyLen * 0.54, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const grip = makeMesh(`plug_male_grip_${sx > 0 ? 'l' : 'r'}`, maleGripGeo, matJacket);
    grip.position.set(sx * (L.maleBodyW * 0.5 + 0.001 * S), 0, -0.004 * S);
    malePlugGroup.add(grip);
  }
  maleGripGeo.dispose();

  const maleCollarGeo = makeRoundedBox(L.maleBodyW * 1.04, L.maleBodyH * 1.04, 0.014 * S, 0.005 * S, 1, 2.6);
  const maleCollar = makeMesh('plug_male_collar', maleCollarGeo, matJacket);
  maleCollar.position.set(0, 0, L.maleBodyLen * 0.5 - 0.012 * S);
  malePlugGroup.add(maleCollar);
  maleCollarGeo.dispose();

  const prongLen = 0.032 * S;
  const hotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0042 * S, 0.0135 * S, prongLen, 0.0012 * S, 1, 2.8));
  const neutralGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0044 * S, 0.0165 * S, prongLen, 0.0012 * S, 1, 2.8));
  const hotProng = markNamedPart(makeMesh('plug_prong_hot', hotGeo, matBrass));
  hotProng.position.set(-0.012 * S, 0.006 * S, L.maleBodyLen * 0.5 + prongLen * 0.42);
  malePlugGroup.add(hotProng);
  const neutralProng = markNamedPart(makeMesh('plug_prong_neutral', neutralGeo, matBrass));
  neutralProng.position.set(0.012 * S, 0.006 * S, L.maleBodyLen * 0.5 + prongLen * 0.42);
  malePlugGroup.add(neutralProng);
  hotGeo.dispose();
  neutralGeo.dispose();

  const rPin = 0.0046 * S;
  const pinLen = prongLen * 1.12;
  const groundPinGeo = makeLatheProfile([
    [0, 0], [rPin, 0], [rPin, pinLen * 0.82], [rPin * 0.72, pinLen * 0.96], [0, pinLen]
  ], lodSeg(10, 8));
  groundPinGeo.rotateX(Math.PI * 0.5);
  const groundProng = markNamedPart(makeMesh('plug_prong_ground', groundPinGeo, matSteel));
  groundProng.position.set(0, -0.0095 * S, L.maleBodyLen * 0.5 - 0.004 * S);
  malePlugGroup.add(groundProng);
  groundPinGeo.dispose();

  // Warning flag tag on male lead cord
  const flagHolder = markNamedPart(makeGroup('cord_warning_flag_group'));
  flagHolder.position.set(maleBackX - maleDirX * 0.044 * S, L.malePlugY + 0.002 * S, maleBackZ - maleDirZ * 0.044 * S);
  flagHolder.rotation.y = L.maleYaw + 0.12;
  animGroup.add(flagHolder);

  const flagBandGeo = makeRoundedBox(L.rCable * 2.35, L.rCable * 2.35, 0.022 * S, 0.005 * S, 1, 2.2);
  const flagBand = makeMesh('cord_warning_band', flagBandGeo, matBrass);
  flagHolder.add(flagBand);
  flagBandGeo.dispose();

  const flagTabGeo = makeRoundedBox(0.046 * S, 0.028 * S, 0.005 * S, 0.002 * S, 1, 2.4);
  const flagTab = markNamedPart(makeMesh('cord_warning_flag', flagTabGeo, matBoot));
  flagTab.position.set(-L.rCable * 1.15 - 0.020 * S, 0.006 * S, 0);
  flagTab.rotation.y = 0.25;
  flagHolder.add(flagTab);
  flagTabGeo.dispose();

  const matWarningDecal = makeCanvasDecal('mat_cord_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h * 0.30);
    ctx2d.strokeStyle = '#1E2229';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION 15A', w * 0.5, h * 0.16, w - 24);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('12/3 SJTW', w * 0.5, h * 0.54, w - 24);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('125V OUTDOOR', w * 0.5, h * 0.80, w - 24);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('cord_warning_decal', flagTab, matWarningDecal, [0.040 * S, 0.023 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: flagHolder
  });

  // 3. Female illuminated receptacle / tri-tap splitter head (+X, +Z)
  const femaleDirX = Math.sin(L.femaleYaw);
  const femaleDirZ = Math.cos(L.femaleYaw);
  const femaleBackX = L.femalePlugX - femaleDirX * (L.femaleBodyLen * 0.46);
  const femaleBackZ = L.femalePlugZ - femaleDirZ * (L.femaleBodyLen * 0.46);
  const femaleLeadAng = Math.PI * 0.30;
  const femaleStartY = Math.min(L.coilTopY - L.rCable * 1.1, L.coilBaseY + L.coilSpanY * 0.85);
  const femaleLeadPts = [
    [Math.cos(femaleLeadAng) * L.rCoil, femaleStartY, Math.sin(femaleLeadAng) * L.rCoil],
    [Math.cos(femaleLeadAng + 0.14) * (L.rCoil + L.rCable * 1.5), (femaleStartY + L.femalePlugY) * 0.55, Math.sin(femaleLeadAng + 0.14) * (L.rCoil + L.rCable * 1.5)],
    [femaleBackX - femaleDirX * 0.062 * S, L.femalePlugY + 0.008 * S, femaleBackZ - femaleDirZ * 0.062 * S],
    [femaleBackX - femaleDirX * 0.024 * S, L.femalePlugY, femaleBackZ - femaleDirZ * 0.024 * S],
    [femaleBackX + femaleDirX * 0.010 * S, L.femalePlugY, femaleBackZ + femaleDirZ * 0.010 * S]
  ];
  const femaleLeadGeo = makeTaperedTube(femaleLeadPts, L.rCable * 0.96, { tubularSeg: lodSeg(20, 12), radialSeg: lodSeg(10, 8), capEnds: true });
  const femaleLeadMesh = markNamedPart(makeMesh('cord_lead_female', femaleLeadGeo, matJacket));
  animGroup.add(femaleLeadMesh);
  femaleLeadGeo.dispose();

  const femalePlugGroup = markNamedPart(makeGroup('plug_female_assembly'));
  femalePlugGroup.position.set(L.femalePlugX, L.femalePlugY, L.femalePlugZ);
  femalePlugGroup.rotation.y = L.femaleYaw;
  animGroup.add(femalePlugGroup);

  const femaleBoot = markNamedPart(makeMesh('plug_female_boot', bootGeo, matBoot));
  femaleBoot.position.set(0, 0, -L.femaleBodyLen * 0.5 - bootLen + 0.008 * S);
  femalePlugGroup.add(femaleBoot);
  bootGeo.dispose();

  const glowCollarGeo = makeRoundedBox(
    L.femaleBodyW * (hasTriTapHead ? 0.62 : 1.04),
    L.femaleBodyH * (hasTriTapHead ? 0.92 : 1.04),
    0.015 * S, 0.005 * S, 1, 2.4
  );
  const glowCollar = markNamedPart(makeMesh('plug_female_glow_ring', glowCollarGeo, matPowerLed, false));
  glowCollar.position.set(0, 0, -L.femaleBodyLen * 0.5 + 0.006 * S);
  femalePlugGroup.add(glowCollar);
  glowCollarGeo.dispose();

  const femaleBodyGeo = makeRoundedBox(L.femaleBodyW, L.femaleBodyH, L.femaleBodyLen, 0.012 * S, {
    segments: 2, smoothness: smoothVal, taper: hasTriTapHead ? 1.02 : 1.05
  });
  const femaleBodyMesh = markNamedPart(makeMesh(hasTriTapHead ? 'tritap_block_body' : 'plug_female_body', femaleBodyGeo, matBoot));
  femalePlugGroup.add(femaleBodyMesh);
  femaleBodyGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.0065 * S, 10, 8);
  const ledLens = markNamedPart(makeMesh('plug_female_led', ledLensGeo, matPowerLed, false));
  ledLens.scale.set(1.0, 0.55, 1.0);
  ledLens.position.set(0, L.femaleBodyH * 0.5 + 0.001 * S, -0.008 * S);
  femalePlugGroup.add(ledLens);
  ledLensGeo.dispose();

  // Front recessed NEMA 5-15R outlet face
  const faceW = 0.040 * S;
  const faceH = 0.034 * S;
  const faceGeoZ = makeRecessedPanel(faceW, faceH, 0.012 * S, 0.005 * S, 0.005 * S, 0.002 * S, { upAxis: '+z' });
  const frontFace = markNamedPart(makeMesh('plug_female_face_front', faceGeoZ, matJacket));
  frontFace.position.set(0, 0, L.femaleBodyLen * 0.5 - 0.002 * S);
  femalePlugGroup.add(frontFace);
  faceGeoZ.dispose();

  const slotGeoZ = makeRoundedBox(0.004 * S, 0.012 * S, 0.005 * S, 0.001 * S, 1, 2.2);
  const slotGroundGeoZ = makeRoundedBox(0.006 * S, 0.006 * S, 0.005 * S, 0.0015 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const slot = makeMesh(`plug_female_slot_f_${sx > 0 ? 'l' : 'r'}`, slotGeoZ, matOutletFace);
    slot.position.set(sx * 0.009 * S, 0.004 * S, L.femaleBodyLen * 0.5 + 0.002 * S);
    femalePlugGroup.add(slot);
  }
  const slotG = makeMesh('plug_female_slot_f_g', slotGroundGeoZ, matOutletFace);
  slotG.position.set(0, -0.008 * S, L.femaleBodyLen * 0.5 + 0.002 * S);
  femalePlugGroup.add(slotG);
  slotGeoZ.dispose();
  slotGroundGeoZ.dispose();

  if (hasTriTapHead) {
    const bumperGeo = makeRoundedBox(L.femaleBodyW + 0.010 * S, 0.010 * S, L.femaleBodyLen * 0.34, 0.004 * S, 1, 2.4);
    for (const sy of [-1, 1]) {
      const bumper = makeMesh(`tritap_bumper_${sy > 0 ? 'top' : 'bot'}`, bumperGeo, matJacket);
      bumper.position.set(0, sy * (L.femaleBodyH * 0.5 - 0.003 * S), 0.008 * S);
      femalePlugGroup.add(bumper);
    }
    bumperGeo.dispose();

    const sideFaceGeoL = makeRecessedPanel(0.012 * S, faceH, faceW, 0.005 * S, 0.005 * S, 0.002 * S, { upAxis: '+x' });
    const sideFaceL = markNamedPart(makeMesh('tritap_outlet_left', sideFaceGeoL, matJacket));
    sideFaceL.position.set(L.femaleBodyW * 0.5 - 0.002 * S, 0, 0.010 * S);
    femalePlugGroup.add(sideFaceL);
    sideFaceGeoL.dispose();

    const sideFaceGeoR = makeRecessedPanel(0.012 * S, faceH, faceW, 0.005 * S, 0.005 * S, 0.002 * S, { upAxis: '-x' });
    const sideFaceR = markNamedPart(makeMesh('tritap_outlet_right', sideFaceGeoR, matJacket));
    sideFaceR.position.set(-L.femaleBodyW * 0.5 + 0.002 * S, 0, 0.010 * S);
    femalePlugGroup.add(sideFaceR);
    sideFaceGeoR.dispose();

    const slotGeoX = makeRoundedBox(0.005 * S, 0.011 * S, 0.004 * S, 0.001 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const sSlot = makeMesh(`tritap_slot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, slotGeoX, matOutletFace);
        sSlot.position.set(sx * (L.femaleBodyW * 0.5 + 0.002 * S), 0.004 * S, 0.010 * S + sz * 0.009 * S);
        femalePlugGroup.add(sSlot);
      }
    }
    slotGeoX.dispose();
  }

  // 4. Carry reel stand OR full-bundle cinch straps
  if (hasCarryReel) {
    const reelGroup = markNamedPart(makeGroup('carry_reel_assembly'));
    animGroup.add(reelGroup);

    const basePlateGeo = makeLatheProfile([
      [0, 0.006 * S],
      [L.rFlange * 0.94, 0.006 * S],
      [L.rFlange, 0.012 * S],
      [L.rFlange, L.baseLiftY - 0.003 * S],
      [L.rFlange * 0.97, L.baseLiftY],
      [0, L.baseLiftY]
    ], lodSeg(24, 16));
    const basePlate = markNamedPart(makeMesh('reel_base_plate', basePlateGeo, matReel));
    reelGroup.add(basePlate);
    basePlateGeo.dispose();

    const footGeo = makeRoundedBox(0.044 * S, 0.012 * S, 0.044 * S, 0.005 * S, 1, 2.4);
    for (let fi = 0; fi < 4; fi++) {
      const fAng = fi * Math.PI * 0.5 + Math.PI * 0.25;
      const foot = makeMesh(`reel_foot_${fi + 1}`, footGeo, matBoot);
      foot.position.set(Math.cos(fAng) * (L.rFlange * 0.78), 0.006 * S, Math.sin(fAng) * (L.rFlange * 0.78));
      foot.rotation.y = -fAng;
      reelGroup.add(foot);
    }
    footGeo.dispose();

    const drumGeo = makeLatheProfile([
      [0, L.baseLiftY - 0.004 * S],
      [L.rDrum * 1.04, L.baseLiftY - 0.004 * S],
      [L.rDrum, L.baseLiftY + 0.012 * S],
      [L.rDrum * 0.96, L.baseLiftY + L.coilSpanY * 0.5],
      [L.rDrum, L.topFlangeY - 0.010 * S],
      [L.rDrum * 1.04, L.topFlangeY + 0.004 * S],
      [0, L.topFlangeY + 0.004 * S]
    ], lodSeg(22, 14));
    const drumMesh = markNamedPart(makeMesh('reel_core_drum', drumGeo, matBoot));
    reelGroup.add(drumMesh);
    drumGeo.dispose();

    const topFlangeGeo = makeLatheProfile([
      [0, L.topFlangeY],
      [L.rFlange * 0.97, L.topFlangeY],
      [L.rFlange, L.topFlangeY + 0.004 * S],
      [L.rFlange, L.topFlangeY + L.flangeThick - 0.004 * S],
      [L.rFlange * 0.95, L.topFlangeY + L.flangeThick],
      [L.rDrum * 0.76, L.topFlangeY + L.flangeThick],
      [L.rDrum * 0.68, L.topFlangeY + L.flangeThick - 0.007 * S],
      [0, L.topFlangeY + L.flangeThick - 0.007 * S]
    ], lodSeg(24, 16));
    const topFlange = markNamedPart(makeMesh('reel_top_flange', topFlangeGeo, matReel));
    reelGroup.add(topFlange);
    topFlangeGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 6);
    for (let bi = 0; bi < 4; bi++) {
      const bAng = bi * Math.PI * 0.5 + Math.PI * 0.25;
      const bolt = makeMesh(`reel_bolt_${bi + 1}`, boltGeo, matSteel);
      bolt.position.set(Math.cos(bAng) * (L.rDrum * 0.86), L.topFlangeY + L.flangeThick + 0.002 * S, Math.sin(bAng) * (L.rDrum * 0.86));
      reelGroup.add(bolt);
    }
    boltGeo.dispose();

    const handleSpanX = L.rDrum * 0.74;
    const handleBaseY = L.topFlangeY + L.flangeThick - 0.006 * S;
    const handleTopY = handleBaseY + L.handleArchH;
    const handlePts = [
      [-handleSpanX, handleBaseY, 0],
      [-handleSpanX, handleBaseY + L.handleArchH * 0.68, 0],
      [-handleSpanX * 0.62, handleTopY, 0],
      [0, handleTopY + 0.004 * S, 0],
      [handleSpanX * 0.62, handleTopY, 0],
      [handleSpanX, handleBaseY + L.handleArchH * 0.68, 0],
      [handleSpanX, handleBaseY, 0]
    ];
    const handleArchGeo = makeTaperedTube(handlePts, 0.013 * S, { tubularSeg: lodSeg(22, 14), radialSeg: lodSeg(10, 8), capEnds: true });
    const handleArch = markNamedPart(makeMesh('reel_handle_arch', handleArchGeo, matBoot));
    reelGroup.add(handleArch);
    handleArchGeo.dispose();

    const gripPts = [
      [-handleSpanX * 0.52, handleTopY + 0.001 * S, 0],
      [0, handleTopY + 0.004 * S, 0],
      [handleSpanX * 0.52, handleTopY + 0.001 * S, 0]
    ];
    const gripSleeveGeo = makeTaperedTube(gripPts, 0.0175 * S, { tubularSeg: 12, radialSeg: lodSeg(10, 8), capEnds: true });
    const gripSleeve = markNamedPart(makeMesh('reel_handle_grip', gripSleeveGeo, matStrap));
    reelGroup.add(gripSleeve);
    gripSleeveGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.032 * S, 0.005 * S, 1, 2.4));
    for (const [ci, cAng] of [[1, Math.PI * 1.15], [2, Math.PI * 1.85]]) {
      const clip = makeMesh(`reel_cord_clip_${ci}`, clipGeo, matJacket);
      clip.position.set(Math.cos(cAng) * (L.rFlange - 0.008 * S), L.topFlangeY + 0.004 * S, Math.sin(cAng) * (L.rFlange - 0.008 * S));
      clip.rotation.y = -cAng;
      reelGroup.add(clip);
    }
    clipGeo.dispose();

    // Spec rating plate on top flange front
    const specPlateGeo = makeRoundedBox(0.118 * S, 0.008 * S, 0.048 * S, 0.002 * S, 1, 2.4);
    const specPlate = markNamedPart(makeMesh('reel_spec_plate', specPlateGeo, matBoot));
    specPlate.position.set(0, L.topFlangeY + L.flangeThick + 0.002 * S, L.rDrum * 0.94);
    reelGroup.add(specPlate);
    specPlateGeo.dispose();

    const matSpecDecal = makeCanvasDecal('mat_reel_spec_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E232B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E85D24';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F5F7FA';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HEAVY DUTY REEL', w * 0.5, h * 0.36, w - 32);
      ctx2d.fillStyle = '#F2C12E';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('12/3 SJTW · 15A 125V', w * 0.5, h * 0.72, w - 32);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

    mountSurfaceDecal('reel_spec_decal', specPlate, matSpecDecal, [0.106 * S, 0.040 * S], {
      face: '+y', surfaceOffset: 0.003 * S, parent: reelGroup
    });
  } else {
    // 3 heavy-duty Velcro cinch straps with steel D-ring buckles around loose coil
    const strapAngles = [Math.PI * 1.15, Math.PI * 1.85, Math.PI * 0.50];
    const rHalf = L.rCable * 1.32;
    const yMid = L.coilBaseY + L.coilSpanY * 0.5;
    const yHalf = L.coilSpanY * 0.5 + L.rCable * 1.22;
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.028 * S, 0.004 * S, 1, 2.4));
    const tabGeo = makeRoundedBox(0.016 * S, 0.024 * S, 0.022 * S, 0.003 * S, 1, 2.2);

    for (let si = 0; si < strapAngles.length; si++) {
      const a = strapAngles[si];
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const loopPts = [];
      const segs = 16;
      for (let k = 0; k < segs; k++) {
        const phi = (k / segs) * Math.PI * 2;
        const cp = Math.cos(phi);
        const sp = Math.sin(phi);
        const sqR = Math.sign(cp) * Math.pow(Math.abs(cp), 0.72) * rHalf;
        const sqY = Math.sign(sp) * Math.pow(Math.abs(sp), 0.72) * yHalf;
        const rr = L.rCoil + sqR;
        loopPts.push([ca * rr, yMid + sqY, sa * rr]);
      }
      const strapGeo = makeTaperedTube(loopPts, 0.0046 * S, {
        closed: true, profile: 'strap', aspect: 2.8, tubularSeg: 24, radialSeg: 8
      });
      const strapMesh = markNamedPart(makeMesh(`cord_strap_${si + 1}`, strapGeo, matStrap));
      animGroup.add(strapMesh);
      strapGeo.dispose();

      const outerR = L.rCoil + rHalf + 0.004 * S;
      const buckle = makeMesh(`strap_buckle_${si + 1}`, buckleGeo, matSteel);
      buckle.position.set(ca * outerR, yMid, sa * outerR);
      buckle.rotation.y = -a;
      animGroup.add(buckle);

      const tab = makeMesh(`strap_tab_${si + 1}`, tabGeo, matBrass);
      tab.position.set(ca * (outerR + 0.005 * S), yMid + 0.022 * S, sa * (outerR + 0.005 * S));
      tab.rotation.y = -a;
      animGroup.add(tab);
    }
    buckleGeo.dispose();
    tabGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Collider
  const topStackY = hasCarryReel ? L.topFlangeY + L.flangeThick + L.handleArchH + 0.018 * S : L.coilTopY;
  addSocket('plug_male_port', malePlugGroup, [0, 0, L.maleBodyLen * 0.5 + prongLen], [0, 0, 0], {
    provides: 'pipe_port',
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('outlet_female_port', femalePlugGroup, [0, 0, L.femaleBodyLen * 0.5 + 0.008 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'tool', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_utility_cord',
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