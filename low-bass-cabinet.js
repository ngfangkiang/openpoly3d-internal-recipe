// Asset: low_bass_cabinet | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'low_bass_cabinet',
  name: 'Low Bass Cabinet',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stage_audio_equipment', 'openable_service_bay', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'bass', 'amplifier', 'speaker', 'cabinet', 'audio', 'studio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top surface of cabinet or amp head for stacking pedals, tuners, or stage props',
    interior_socket: 'Recessed rear service bay for crossover modules or glowing status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stage_obsidian',
      options: ['stage_obsidian', 'vintage_tweed', 'orange_crush']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.06
    },
    speakerLayout: {
      type: 'select',
      group: 'structure',
      default: 'quad_10',
      options: ['quad_10', 'dual_15']
    },
    hasAmpHead: {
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
      label: 'Stage 4x10 Full Stack',
      values: { colorway: 'stage_obsidian', accentColor: '', cabinetWidth: 0.78, speakerLayout: 'quad_10', hasAmpHead: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact 2x15 Sub Cab',
      values: { colorway: 'vintage_tweed', accentColor: '', cabinetWidth: 0.62, speakerLayout: 'dual_15', hasAmpHead: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Tour Rig (Service Open)',
      values: { colorway: 'orange_crush', accentColor: '', cabinetWidth: 0.98, speakerLayout: 'quad_10', hasAmpHead: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Club Sub Stack',
      values: { colorway: 'stage_obsidian', accentColor: '#00E5FF', cabinetWidth: 0.84, speakerLayout: 'dual_15', hasAmpHead: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Standalone 4x10 Cabinet',
      values: { colorway: 'vintage_tweed', accentColor: '#FF9E2C', cabinetWidth: 0.74, speakerLayout: 'quad_10', hasAmpHead: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'stage_wedge_monitor',
    'electric_bass_stand',
    'analog_pedalboard_rig',
    'studio_mic_boom_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stage_obsidian', 'vintage_tweed', 'orange_crush'], 'stage_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.62, 0.98, 0.78);
  const speakerLayout = pick(options.speakerLayout, ['quad_10', 'dual_15'], 'quad_10');
  const hasAmpHead = options.hasAmpHead !== undefined ? Boolean(options.hasAmpHead) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, speakerLayout, hasAmpHead, openAmount, nightMode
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
    stage_obsidian: {
      tolex: '#2A2F38',
      baffle: '#1B1F26',
      cone: '#383F4B',
      hardware: '#B4C0CC',
      brass: '#D4A24C',
      rubber: '#20242A',
      piping: '#D8DEE6',
      glow: '#00E5FF'
    },
    vintage_tweed: {
      tolex: '#C69F67',
      baffle: '#5E2E26',
      cone: '#3D3530',
      hardware: '#C2B299',
      brass: '#D9A74A',
      rubber: '#2C2520',
      piping: '#5A3A22',
      glow: '#FF9E2C'
    },
    orange_crush: {
      tolex: '#D86A28',
      baffle: '#262422',
      cone: '#3B3A38',
      hardware: '#3A414A',
      brass: '#E2B44F',
      rubber: '#1E2024',
      piping: '#E8D5B5',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.stage_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = cabinetWidth;
  const cabH = speakerLayout === 'dual_15' ? 0.92 : 0.86;
  const cabD = 0.50;
  const footH = 0.062;
  const bezelW = 0.048;
  const frontRecessD = 0.056;
  const cabCenterY = footH + cabH * 0.5;
  const cabTopY = footH + cabH;
  const innerW = cabW - bezelW * 2;
  const innerH = cabH - bezelW * 2;
  const baffleZ = cabD * 0.5 - frontRecessD;

  const rearBayW = cabW * 0.54;
  const rearBayH = cabH * 0.44;
  const rearBayD = 0.068;
  const rearBayRecess = 0.044;
  const rearBayY = footH + cabH * 0.42;
  const rearBayCenterZ = -cabD * 0.5 - rearBayD * 0.5 + 0.010;
  const rearBayOuterZ = -cabD * 0.5 - rearBayD + 0.010;
  const rearBayFloorZ = rearBayOuterZ + rearBayRecess;

  const headFootH = 0.016;
  const headW = cabW * 0.84;
  const headH = 0.22;
  const headD = cabD * 0.76;
  const headCenterY = cabTopY + headFootH + headH * 0.5;
  const headTopY = cabTopY + headFootH + headH;

  const L = strictLayout({
    cabW, cabH, cabD, footH, bezelW, frontRecessD, cabCenterY, cabTopY,
    innerW, innerH, baffleZ,
    rearBayW, rearBayH, rearBayD, rearBayRecess, rearBayY, rearBayCenterZ, rearBayOuterZ, rearBayFloorZ,
    headFootH, headW, headH, headD, headCenterY, headTopY
  });

  const sm = roleProfile.smoothness || 2.45;
  const matTolex = makeMat('mat_cab_tolex', 'primary_surface', {
    color: pal.tolex, roughness: 0.76, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
  });
  const matBaffle = makeMat('mat_cab_baffle', 'secondary_trim', {
    color: pal.baffle, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCone = makeMat('mat_speaker_cone', 'secondary_trim', {
    color: pal.cone, roughness: 0.70, metalness: 0.05, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_cab_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_cab_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_cab_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPiping = makeMat('mat_cab_piping', 'cloth_accent', {
    color: pal.piping, roughness: 0.58, metalness: 0.04
  });
  const matGlass = makeMat('mat_vu_glass', 'glass_clear', {
    color: '#D6F0FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_cab_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_cab_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E6CE';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const label = speakerLayout === 'dual_15' ? 'SUB-BASS 215' : 'LOW-BASS 410';
    ctx2d.fillText(label, w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.28, transparent: false });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#15181E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('800W RMS · 8 OHM', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('PARALLEL SPEAKON', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22, transparent: false });

  const matVuDecal = makeCanvasDecal('mat_vu_meter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2620';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 1.05, h * 0.82, Math.PI * 1.18, Math.PI * 1.66);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93838';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 1.05, h * 0.82, Math.PI * 1.66, Math.PI * 1.82);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E1E1E';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.96);
    ctx2d.lineTo(w * 0.68, h * 0.24);
    ctx2d.stroke();
    ctx2d.fillStyle = '#24201C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VU · dB', w * 0.5, h * 0.76, w - 40);
  }, {
    width: 256, height: 128, roughness: 0.28, metalness: 0.06, transparent: false,
    emissive: '#FFCC66', emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: '#FFCC66', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FFCC66', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stage_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cab_tolex) matByName.mat_cab_tolex.color.set(p.tolex);
    if (matByName.mat_cab_baffle) matByName.mat_cab_baffle.color.set(p.baffle);
    if (matByName.mat_speaker_cone) matByName.mat_speaker_cone.color.set(p.cone);
    if (matByName.mat_cab_hardware) matByName.mat_cab_hardware.color.set(p.hardware);
    if (matByName.mat_cab_brass) matByName.mat_cab_brass.color.set(p.brass);
    if (matByName.mat_cab_rubber) matByName.mat_cab_rubber.color.set(p.rubber);
    if (matByName.mat_cab_piping) matByName.mat_cab_piping.color.set(p.piping);
    if (matByName.mat_cab_glow) {
      matByName.mat_cab_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cab_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cab_glow, gHex, 1.45);
    }
    if (matByName.mat_vu_meter_decal) {
      setDayEmissive(matByName.mat_vu_meter_decal, '#FFCC66', 0.20);
      setNightEmissive(matByName.mat_vu_meter_decal, '#FFCC66', 1.15);
    }
  });

  // 1. Primary Enclosure with Recessed Front Acoustic Cavity
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.bezelW, L.frontRecessD, 0.018, { face: '+z' });
  const cabMesh = markNamedPart(makeMesh('bass_cab_body', cabGeo, matTolex));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Inner Acoustic Baffle Board
  const baffleGeo = makeRoundedBox(L.innerW - 0.012, L.innerH - 0.012, 0.014, 0.005, 1, 2.6);
  const baffleMesh = markNamedPart(makeMesh('bass_cab_baffle', baffleGeo, matBaffle));
  baffleMesh.position.set(0, L.cabCenterY, L.baffleZ + 0.008);
  animGroup.add(baffleMesh);
  baffleGeo.dispose();

  // Front Perimeter Piping Trim
  const pipeThick = 0.012;
  const pipeHorizGeo = makeRoundedBox(L.innerW + 0.014, pipeThick, pipeThick, 0.005, 1, 2.5);
  const pipeVertGeo = makeRoundedBox(pipeThick, L.innerH - 0.004, pipeThick, 0.005, 1, 2.5);
  for (const sy of [-1, 1]) {
    const pH = makeMesh(`cab_piping_${sy > 0 ? 'top' : 'bot'}`, pipeHorizGeo, matPiping);
    pH.position.set(0, L.cabCenterY + sy * (L.innerH * 0.5 + 0.002), L.cabD * 0.5 - 0.006);
    animGroup.add(pH);
  }
  for (const sx of [-1, 1]) {
    const pV = makeMesh(`cab_piping_${sx > 0 ? 'l' : 'r'}`, pipeVertGeo, matPiping);
    pV.position.set(sx * (L.innerW * 0.5 + 0.002), L.cabCenterY, L.cabD * 0.5 - 0.006);
    animGroup.add(pV);
  }
  pipeHorizGeo.dispose();
  pipeVertGeo.dispose();

  // 2. Sculpted Woofer Drivers & Tweeter Horn
  const buildWooferProfile = (rOuter) => makeLatheProfile([
    [0, -0.006],
    [rOuter, -0.006],
    [rOuter, 0.012],
    [rOuter * 0.90, 0.015],
    [rOuter * 0.85, 0.022],
    [rOuter * 0.77, 0.014],
    [rOuter * 0.34, -0.014],
    [rOuter * 0.24, -0.004],
    [rOuter * 0.14, 0.006],
    [0, 0.010]
  ], 20);

  const buildBezelRing = (rOuter) => makeLatheProfile([
    [rOuter * 0.91, 0.0],
    [rOuter * 1.03, 0.0],
    [rOuter * 1.03, 0.014],
    [rOuter * 0.92, 0.016],
    [rOuter * 0.91, 0.0]
  ], 20);

  const boltGeo = new THREE.SphereGeometry(0.0065, 6, 4);
  const wooferBaseZ = L.baffleZ + 0.016;
  const portZoneH = 0.11;
  const driverZoneBotY = L.cabCenterY - L.innerH * 0.5 + portZoneH;
  const driverZoneTopY = L.cabCenterY + L.innerH * 0.5 - 0.024;
  const driverZoneH = driverZoneTopY - driverZoneBotY;

  if (speakerLayout === 'quad_10') {
    const rWoofer = Math.min(L.innerW * 0.225, driverZoneH * 0.225);
    const wooferGeo = buildWooferProfile(rWoofer);
    const bezelGeo = bakeConvexEdgeHighlight(buildBezelRing(rWoofer));
    const dx = L.innerW * 0.245;
    const dy = driverZoneH * 0.255;
    const midY = (driverZoneBotY + driverZoneTopY) * 0.5;
    const positions = [
      ['tl', -dx, midY + dy],
      ['tr', dx, midY + dy],
      ['bl', -dx, midY - dy],
      ['br', dx, midY - dy]
    ];
    for (const [tag, wx, wy] of positions) {
      const cone = markNamedPart(makeMesh(`woofer_10_${tag}`, wooferGeo, matCone));
      cone.rotation.x = Math.PI * 0.5;
      cone.position.set(wx, wy, wooferBaseZ);
      const bezel = makeMesh(`woofer_bezel_${tag}`, bezelGeo, matHardware);
      bezel.rotation.x = Math.PI * 0.5;
      bezel.position.set(wx, wy, wooferBaseZ);
      animGroup.add(cone, bezel);
      for (const ang of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75]) {
        const bolt = makeMesh(`woofer_bolt_${tag}_${Math.round(ang * 10)}`, boltGeo, matBrass, false);
        bolt.position.set(wx + Math.cos(ang) * rWoofer * 0.97, wy + Math.sin(ang) * rWoofer * 0.97, wooferBaseZ + 0.015);
        animGroup.add(bolt);
      }
    }
    wooferGeo.dispose();
    bezelGeo.dispose();

    const hornGeo = makeLatheProfile([
      [0, -0.004], [0.044, -0.004], [0.044, 0.014], [0.032, 0.016], [0.016, 0.004], [0, 0.008]
    ], 14);
    const horn = markNamedPart(makeMesh('tweeter_horn_center', hornGeo, matBrass));
    horn.rotation.x = Math.PI * 0.5;
    horn.position.set(0, midY, wooferBaseZ + 0.002);
    animGroup.add(horn);
    hornGeo.dispose();
  } else {
    const rWoofer = Math.min(L.innerW * 0.36, driverZoneH * 0.235);
    const wooferGeo = buildWooferProfile(rWoofer);
    const bezelGeo = bakeConvexEdgeHighlight(buildBezelRing(rWoofer));
    const dy = driverZoneH * 0.255;
    const midY = (driverZoneBotY + driverZoneTopY) * 0.5;
    for (const [tag, wy] of [['top', midY + dy], ['bot', midY - dy]]) {
      const cone = markNamedPart(makeMesh(`woofer_15_${tag}`, wooferGeo, matCone));
      cone.rotation.x = Math.PI * 0.5;
      cone.position.set(0, wy, wooferBaseZ);
      const bezel = makeMesh(`woofer_bezel_${tag}`, bezelGeo, matHardware);
      bezel.rotation.x = Math.PI * 0.5;
      bezel.position.set(0, wy, wooferBaseZ);
      animGroup.add(cone, bezel);
      for (let bi = 0; bi < 6; bi++) {
        const ang = (bi / 6) * Math.PI * 2 + Math.PI / 6;
        const bolt = makeMesh(`woofer_bolt_${tag}_${bi}`, boltGeo, matBrass, false);
        bolt.position.set(Math.cos(ang) * rWoofer * 0.97, wy + Math.sin(ang) * rWoofer * 0.97, wooferBaseZ + 0.015);
        animGroup.add(bolt);
      }
    }
    wooferGeo.dispose();
    bezelGeo.dispose();

    const hornGeo = makeLatheProfile([
      [0, -0.004], [0.042, -0.004], [0.042, 0.014], [0.030, 0.016], [0.014, 0.004], [0, 0.008]
    ], 14);
    const horn = markNamedPart(makeMesh('tweeter_horn_asym', hornGeo, matBrass));
    horn.rotation.x = Math.PI * 0.5;
    horn.position.set(L.innerW * 0.35, driverZoneTopY - 0.055, wooferBaseZ + 0.002);
    animGroup.add(horn);
    hornGeo.dispose();
  }
  boltGeo.dispose();

  // 3. Twin Tuned Bass Reflex Ports & Front Brand Nameplate
  const rPort = 0.034;
  const portGeo = makeLatheProfile([
    [0, -0.018], [rPort * 0.78, -0.018], [rPort * 0.80, 0.012], [rPort * 1.18, 0.016],
    [rPort * 1.18, 0.002], [rPort * 0.88, -0.004], [0, -0.004]
  ], 14);
  const portY = L.cabCenterY - L.innerH * 0.5 + 0.052;
  for (const [tag, px] of [['l', -L.innerW * 0.28], ['r', L.innerW * 0.28]]) {
    const port = markNamedPart(makeMesh(`bass_reflex_port_${tag}`, portGeo, matRubber));
    port.rotation.x = Math.PI * 0.5;
    port.position.set(px, portY, wooferBaseZ + 0.002);
    animGroup.add(port);
  }
  portGeo.dispose();

  const badgeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165, 0.054, 0.014, 0.005, 1, 2.6));
  const badgeFrame = markNamedPart(makeMesh('cab_brand_plaque', badgeFrameGeo, matBrass));
  mountOnBounds(badgeFrame, cabMesh, '+z', 0.002, [0, L.cabH * 0.5 - L.bezelW * 0.5, 0], animGroup);
  badgeFrameGeo.dispose();

  mountSurfaceDecal('cab_brand_decal', badgeFrame, matBadgeDecal, [0.148, 0.042], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  // 4. Heavy Floor Feet, 8 Corner Armor Bumpers, Side Bar Handles & Top Anti-Skid Rails
  const footGeo = makeLatheProfile([
    [0, 0], [0.034, 0], [0.038, 0.016], [0.032, 0.044], [0.042, 0.050], [0.042, L.footH + 0.010], [0, L.footH + 0.010]
  ], 14);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.068, 0.068, 0.016, 2, sm));
  const rivetGeo = new THREE.SphereGeometry(0.008, 6, 5);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cab_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.085), 0, sz * (L.cabD * 0.5 - 0.085));
      animGroup.add(foot);

      for (const sy of [-1, 1]) {
        const cx = sx * (L.cabW * 0.5 - 0.022);
        const cy = L.cabCenterY + sy * (L.cabH * 0.5 - 0.022);
        const cz = sz * (L.cabD * 0.5 - 0.022);
        const corner = makeMesh(`cab_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matHardware);
        corner.position.set(cx, cy, cz);
        animGroup.add(corner);

        const riv = makeMesh(`cab_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
        riv.position.set(cx, cy, sz * (L.cabD * 0.5 + 0.013));
        animGroup.add(riv);
      }
    }

    // Side Recessed Carry Handle Pockets + Grab Bars
    const faceTag = sx > 0 ? '+x' : '-x';
    const handlePocketGeo = makeRecessedPanel(0.034, 0.145, 0.185, 0.020, 0.022, 0.006, { face: faceTag });
    const pocket = markNamedPart(makeMesh(`cab_side_handle_pocket_${sx > 0 ? 'l' : 'r'}`, handlePocketGeo, matHardware));
    pocket.position.set(sx * (L.cabW * 0.5 + 0.008), L.cabCenterY + 0.04, 0);
    animGroup.add(pocket);
    handlePocketGeo.dispose();

    const barX = sx * (L.cabW * 0.5 + 0.016);
    makeStrutBetween(
      `cab_side_handle_bar_${sx > 0 ? 'l' : 'r'}`,
      [barX, L.cabCenterY + 0.04, -0.068],
      [barX, L.cabCenterY + 0.04, 0.068],
      0.011,
      matRubber,
      { parent: animGroup, embed: 0.012 }
    );
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Top Rubber Anti-Skid Strips
  const railGeo = makeRoundedBox(L.cabW * 0.72, 0.010, 0.034, 0.004, 1, 2.6);
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`cab_top_skid_${sz > 0 ? 'f' : 'b'}`, railGeo, matRubber);
    rail.position.set(0, L.cabTopY + 0.004, sz * (L.cabD * 0.28));
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 5. Rear Recessed Service Bay, Crossover Electronics & Outward-Swinging Twin Doors (-Z Face)
  const rearBayGeo = makeRecessedPanel(L.rearBayW, L.rearBayH, L.rearBayD, 0.022, L.rearBayRecess, 0.008, { face: '-z' });
  const rearBayMesh = markNamedPart(makeMesh('cab_rear_service_bay', rearBayGeo, matHardware));
  rearBayMesh.position.set(0, L.rearBayY, L.rearBayCenterZ);
  animGroup.add(rearBayMesh);
  rearBayGeo.dispose();

  // Rear Heatsink Fins + Spec Plate + Glowing Status Core Inside Cavity
  const finGeo = makeRoundedBox(0.010, L.rearBayH * 0.34, 0.022, 0.003, 1, 2.6);
  for (let fi = -2; fi <= 2; fi++) {
    const fin = makeMesh(`rear_heatsink_fin_${fi + 3}`, finGeo, matRubber);
    fin.position.set(fi * 0.028 - L.rearBayW * 0.18, L.rearBayY + L.rearBayH * 0.14, L.rearBayFloorZ - 0.012);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const specPlateGeo = makeRoundedBox(L.rearBayW * 0.42, L.rearBayH * 0.34, 0.010, 0.003, 1, 2.6);
  const specPlate = makeMesh('rear_spec_plate', specPlateGeo, matHardware);
  specPlate.position.set(L.rearBayW * 0.18, L.rearBayY + L.rearBayH * 0.14, L.rearBayFloorZ - 0.006);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', specPlate, matRearPlateDecal, [L.rearBayW * 0.38, L.rearBayH * 0.28], {
    face: '-z', surfaceOffset: 0.004, parent: animGroup
  });

  // SpeakON Jacks + Internal Status Core
  const jackGeo = makeLatheProfile([
    [0, 0], [0.018, 0], [0.018, 0.014], [0.012, 0.016], [0, 0.016]
  ], 10);
  for (const [tag, jx] of [['a', -0.055], ['b', 0.055]]) {
    const jack = makeMesh(`rear_speakon_jack_${tag}`, jackGeo, matBrass);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.rearBayY - L.rearBayH * 0.20, L.rearBayFloorZ);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const rearStatusCore = markNamedPart(makeMesh('rear_status_core', new THREE.SphereGeometry(0.016, 10, 8), matGlow, false));
  rearStatusCore.position.set(0, L.rearBayY - L.rearBayH * 0.20, L.rearBayFloorZ - 0.012);
  animGroup.add(rearStatusCore);

  // Rear Cable-Wrap Cleats above Service Bay (Back-3/4 Polish)
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.052, 0.036, 0.008, 1, 2.6));
  for (const sx of [-1, 1]) {
    const cleat = makeMesh(`rear_cable_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matRubber);
    cleat.position.set(sx * (L.cabW * 0.32), L.cabCenterY + L.cabH * 0.30, -L.cabD * 0.5 - 0.014);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  // Twin Articulated Rear Service Doors (Swing Outward Toward -Z)
  const doorW = (L.rearBayW - 0.054) * 0.5;
  const doorH = L.rearBayH - 0.048;
  const doorThick = 0.016;
  const doorHingeX = L.rearBayW * 0.5 - 0.024;
  const doorHingeZ = L.rearBayOuterZ - 0.004;
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW - 0.004, doorH, doorThick, 0.005, 1, 2.6));
  const latchGeo = makeRoundedBox(0.014, 0.058, 0.018, 0.004, 1, 2.5);

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.rearBayY, doorHingeZ], {
    role: 'rear_service_door_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [0, 110] }, defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, openAmount * 1.48, 0] });
  const doorLMesh = markNamedPart(makeMesh('rear_door_l', doorGeo, matTolex));
  doorLMesh.position.set(-doorW * 0.5, 0, -doorThick * 0.5);
  const latchL = makeMesh('rear_door_latch_l', latchGeo, matBrass);
  latchL.position.set(-doorW + 0.022, 0, -doorThick - 0.006);
  doorLOffset.add(doorLMesh, latchL);

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-doorHingeX, L.rearBayY, doorHingeZ], {
    role: 'rear_service_door_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -openAmount * 1.48, 0] });
  const doorRMesh = markNamedPart(makeMesh('rear_door_r', doorGeo, matTolex));
  doorRMesh.position.set(doorW * 0.5, 0, -doorThick * 0.5);
  const latchR = makeMesh('rear_door_latch_r', latchGeo, matBrass);
  latchR.position.set(doorW - 0.022, 0, -doorThick - 0.006);
  doorROffset.add(doorRMesh, latchR);

  doorGeo.dispose();
  latchGeo.dispose();

  // 6. Optional Top-Mounted Bass Amp Head (Structure Knob)
  if (hasAmpHead) {
    const headFootGeo = makeLatheProfile([
      [0, 0], [0.022, 0], [0.024, L.headFootH + 0.008], [0, L.headFootH + 0.008]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const hf = makeMesh(`amp_head_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, headFootGeo, matRubber);
        hf.position.set(sx * (L.headW * 0.5 - 0.065), L.cabTopY, sz * (L.headD * 0.5 - 0.065));
        animGroup.add(hf);
      }
    }
    headFootGeo.dispose();

    const headGeo = makeRecessedPanel(L.headW, L.headH, L.headD, 0.028, 0.036, 0.012, { face: '+z' });
    const headMesh = markNamedPart(makeMesh('amp_head_chassis', headGeo, matTolex));
    headMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(headMesh);
    headGeo.dispose();

    const faceZ = L.headD * 0.5 - 0.036 + 0.008;
    const facePlateGeo = makeRoundedBox(L.headW - 0.066, L.headH - 0.066, 0.012, 0.004, 1, 2.6);
    const facePlate = markNamedPart(makeMesh('amp_head_faceplate', facePlateGeo, matHardware));
    facePlate.position.set(0, L.headCenterY, faceZ);
    animGroup.add(facePlate);
    facePlateGeo.dispose();

    // 6 Rotary EQ Knobs
    const rKnob = 0.015;
    const knobGeo = makeLatheProfile([
      [0, 0], [rKnob * 1.12, 0], [rKnob * 1.05, 0.008], [rKnob * 0.88, 0.024], [0, 0.024]
    ], 12);
    const knobSpan = L.headW * 0.52;
    const knobStartX = -L.headW * 0.36;
    for (let ki = 0; ki < 6; ki++) {
      const kx = knobStartX + (ki / 5) * knobSpan;
      const knob = makeMesh(`amp_eq_knob_${ki + 1}`, knobGeo, ki % 2 === 0 ? matRubber : matBrass);
      knob.rotation.x = Math.PI * 0.5;
      knob.position.set(kx, L.headCenterY - 0.014, faceZ + 0.005);
      animGroup.add(knob);
    }
    knobGeo.dispose();

    // Backlit VU Meter Window + Clear Glass Lens
    const vuX = L.headW * 0.28;
    const vuFrameGeo = makeRoundedBox(0.118, 0.066, 0.012, 0.004, 1, 2.6);
    const vuFrame = markNamedPart(makeMesh('amp_vu_frame', vuFrameGeo, matRubber));
    vuFrame.position.set(vuX, L.headCenterY + 0.006, faceZ + 0.007);
    animGroup.add(vuFrame);
    vuFrameGeo.dispose();

    mountSurfaceDecal('amp_vu_meter_face', vuFrame, matVuDecal, [0.102, 0.050], {
      face: '+z', surfaceOffset: 0.004, parent: animGroup
    });

    const vuGlassGeo = makeRoundedBox(0.106, 0.054, 0.004, 0.002, 1, 2.5);
    const vuGlass = makeMesh('amp_vu_glass', vuGlassGeo, matGlass, false);
    vuGlass.position.set(vuX, L.headCenterY + 0.006, faceZ + 0.020);
    animGroup.add(vuGlass);
    vuGlassGeo.dispose();

    // Glowing Power Indicator LED
    const pwrLed = markNamedPart(makeMesh('amp_power_led', new THREE.SphereGeometry(0.010, 8, 6), matGlow, false));
    pwrLed.position.set(-L.headW * 0.40, L.headCenterY + 0.036, faceZ + 0.012);
    animGroup.add(pwrLed);

    // Top Leather Carry Strap (Top-Down Focal Detail)
    const strapGeo = makeTaperedTube(
      [[-0.12, 0, 0], [-0.07, 0.036, 0], [0, 0.044, 0], [0.07, 0.036, 0], [0.12, 0, 0]],
      [0.012, 0.013, 0.014, 0.013, 0.012],
      12, 8,
      { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }
    );
    const strap = markNamedPart(makeMesh('amp_top_strap', strapGeo, matRubber));
    strap.position.set(0, L.headTopY - 0.004, 0);
    animGroup.add(strap);
    strapGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.018, 0.034, 0.005, 1, 2.6));
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`amp_strap_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
      cap.position.set(sx * 0.125, L.headTopY + 0.006, 0);
      animGroup.add(cap);
    }
    capGeo.dispose();
  }

  // 7. Sockets & Analytical Physics Collider
  addSocket('tabletop_center', animGroup, [0, hasAmpHead ? L.headTopY : L.cabTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.rearBayY, L.rearBayFloorZ - 0.016], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_bass_cabinet',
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