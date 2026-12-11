// Asset: music_stage_line_array_speaker | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Ground-stacked & fly-ready concert PA line array speaker with articulated splay stack and rear DSP service door.

export const meta = {
  id: 'music_stage_line_array_speaker',
  name: 'Music Stage Line Array Speaker',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stage_audio_rig', 'openable_service_door', 'customizable_colorway'],
  sceneTags: ['music_stage', 'concert', 'speaker', 'line_array', 'audio', 'pa_system', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of line array stack or fly-bar bumper for stage beacons or rigging props',
    tabletop_center: 'Subwoofer top deck mount for auxiliary stage monitor or audio controller',
    interior_socket: 'Recessed rear amplifier and DSP patch bay behind the hinged service door'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'touring_obsidian',
      options: ['touring_obsidian', 'festival_cobalt', 'studio_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    arrayCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasFlyBumper: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Touring 4-Box Rig',
      values: { colorway: 'touring_obsidian', accentColor: '', arrayCount: 4, hasFlyBumper: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Club Stack',
      values: { colorway: 'studio_titanium', accentColor: '', arrayCount: 3, hasFlyBumper: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Festival Main Hang',
      values: { colorway: 'festival_cobalt', accentColor: '', arrayCount: 5, hasFlyBumper: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Live Show DSP Open',
      values: { colorway: 'touring_obsidian', accentColor: '#00E5FF', arrayCount: 4, hasFlyBumper: true, openAmount: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Ground-Stack 5-Box',
      values: { colorway: 'festival_cobalt', accentColor: '#FF9E2C', arrayCount: 5, hasFlyBumper: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'music_stage_mixing_console',
    'music_stage_monitor_wedge',
    'music_stage_truss_tower',
    'music_stage_subwoofer_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['touring_obsidian', 'festival_cobalt', 'studio_titanium'], 'touring_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const arrayCount = clampInt(options.arrayCount, 3, 5, 4);
  const hasFlyBumper = options.hasFlyBumper !== undefined ? Boolean(options.hasFlyBumper) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, arrayCount, hasFlyBumper, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    touring_obsidian: { cab: '#2D323B', grille: '#444B56', steel: '#8B96A4', brass: '#D4A24C', rubber: '#1F2329', cone: '#3C434E', glow: '#00E5FF' },
    festival_cobalt:  { cab: '#2A426B', grille: '#3B485E', steel: '#A8B5C4', brass: '#E0AE4E', rubber: '#222730', cone: '#384152', glow: '#FF9E2C' },
    studio_titanium:  { cab: '#5A6370', grille: '#3A404A', steel: '#C0CAD6', brass: '#D4A24C', rubber: '#282C34', cone: '#48505C', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.touring_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.042 * S;
  const subW = 1.06 * S;
  const subH = 0.54 * S;
  const subD = 0.72 * S;
  const subCenterY = footH + subH * 0.5 - 0.006 * S;
  const subTopY = footH + subH - 0.006 * S;
  const cradleH = 0.068 * S;
  const arrayPivotY = subTopY + cradleH;
  const cabW = 0.94 * S;
  const cabRearW = 0.68 * S;
  const cabH = 0.255 * S;
  const cabD = 0.50 * S;
  const cabPitchY = cabH + 0.022 * S;
  const ampBayW = 0.52 * S;
  const ampBayH = 0.34 * S;
  const ampBayY = subCenterY;
  const rWoofer = 0.145 * S;
  const rMid = 0.072 * S;
  const rFoot = 0.055 * S;
  const rPin = 0.014 * S;
  const rShackle = 0.052 * S;

  const L = strictLayout({
    S, arrayCount, hasFlyBumper, footH, subW, subH, subD, subCenterY, subTopY,
    cradleH, arrayPivotY, cabW, cabRearW, cabH, cabD, cabPitchY,
    ampBayW, ampBayH, ampBayY, rWoofer, rMid, rFoot, rPin, rShackle,
    smooth: roleProfile.smoothness || 2.45
  });

  const matCab = makeMat('mat_array_cab', 'primary_surface', {
    color: pal.cab, roughness: 0.80, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
  });
  const matGrille = makeMat('mat_array_grille', 'secondary_trim', {
    color: pal.grille, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_array_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_array_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_array_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCone = makeMat('mat_array_cone', 'secondary_trim', {
    color: pal.cone, roughness: 0.62, metalness: 0.08, microKind: 'carbon_weave'
  });
  const matGlow = makeMat('mat_array_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_array_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('V-LINE PRO 210', w * 0.5, h * 0.44, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CONCERT LINE ARRAY', w * 0.5, h * 0.76, w - 44);
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.24 });

  const matDspDecal = makeCanvasDecal('mat_array_dsp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#161A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4454';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#0D2630';
    ctx2d.fillRect(28, 28, w - 56, 130);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, 130);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DSP 96kHz | 4800W', 44, 76, w - 88);
    ctx2d.fillStyle = '#3FB950';
    for (let b = 0; b < 14; b++) {
      ctx2d.fillStyle = b > 11 ? '#FF3B6B' : (b > 8 ? '#FF9E2C' : '#3FB950');
      ctx2d.fillRect(44 + b * 29, 108, 21, 32);
    }
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NL8 IN / LINK    XLR AES/EBU', 44, 210, w - 88);
    for (let k = 0; k < 4; k++) {
      const cx = 86 + k * 112;
      ctx2d.fillStyle = '#2B3340';
      ctx2d.beginPath();
      ctx2d.arc(cx, 282, 34, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.beginPath();
      ctx2d.arc(cx, 282, 11, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 360, transparent: false, roughness: 0.24, metalness: 0.14,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.65 : 0.12,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.12,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.65
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.touring_obsidian;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_array_cab) matByName.mat_array_cab.color.set(p.cab);
    if (matByName.mat_array_grille) matByName.mat_array_grille.color.set(p.grille);
    if (matByName.mat_array_steel) matByName.mat_array_steel.color.set(p.steel);
    if (matByName.mat_array_brass) matByName.mat_array_brass.color.set(p.brass);
    if (matByName.mat_array_rubber) matByName.mat_array_rubber.color.set(p.rubber);
    if (matByName.mat_array_cone) matByName.mat_array_cone.color.set(p.cone);
    if (matByName.mat_array_glow) {
      matByName.mat_array_glow.color.set(g);
      setDayEmissive(matByName.mat_array_glow, g, 0.22);
      setNightEmissive(matByName.mat_array_glow, g, 1.45);
    }
    if (matByName.mat_array_dsp_decal) {
      setDayEmissive(matByName.mat_array_dsp_decal, '#00E5FF', 0.12);
      setNightEmissive(matByName.mat_array_dsp_decal, '#00E5FF', 0.65);
    }
  });

  // 1. Ground-Stack Subwoofer Base
  const subGroup = makeGroup('subwoofer_base_group');
  animGroup.add(subGroup);

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.65], [L.rFoot * 0.82, L.footH], [0, L.footH]
  ], 10);
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.082 * S, 0.082 * S, 0.016 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`sub_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.subW * 0.5 - 0.11 * S), 0, sz * (L.subD * 0.5 - 0.11 * S));
      subGroup.add(foot);

      for (const sy of [-1, 1]) {
        const cg = makeMesh(`sub_corner_${tag}_${sy > 0 ? 't' : 'b'}`, cornerGuardGeo, matRubber);
        cg.position.set(
          sx * (L.subW * 0.5 - 0.022 * S),
          L.subCenterY + sy * (L.subH * 0.5 - 0.024 * S),
          sz * (L.subD * 0.5 - 0.022 * S)
        );
        subGroup.add(cg);
      }
    }
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();

  const subBodyGeo = makeRoundedBox(L.subW, L.subH, L.subD, 0.024 * S, 2, L.smooth);
  const subBody = markNamedPart(makeMesh('subwoofer_cabinet', subBodyGeo, matCab));
  subBody.position.set(0, L.subCenterY, 0);
  subGroup.add(subBody);
  subBodyGeo.dispose();

  // Front Subwoofer Recessed Acoustic Bay + Dual 18" Cones + Grille Bars
  const subFrontRecessD = 0.068 * S;
  const subFrontBayGeo = makeRecessedPanel(L.subW * 0.86, L.subH * 0.76, subFrontRecessD, 0.036 * S, 0.048 * S, 0.010 * S, { upAxis: '+z' });
  const subFrontBay = markNamedPart(makeMesh('sub_front_acoustic_bay', subFrontBayGeo, matGrille));
  subFrontBay.position.set(0, L.subCenterY - 0.012 * S, L.subD * 0.5 + 0.022 * S);
  subGroup.add(subFrontBay);
  subFrontBayGeo.dispose();

  const wooferGeo = makeLatheProfile([
    [0, 0.036 * S], [L.rWoofer * 0.34, 0.032 * S], [L.rWoofer * 0.44, 0.016 * S],
    [L.rWoofer * 0.86, 0.048 * S], [L.rWoofer, 0.056 * S], [L.rWoofer, 0], [0, 0]
  ], 14);
  for (const sx of [-1, 1]) {
    const wf = makeMesh(`sub_woofer_${sx > 0 ? 'l' : 'r'}`, wooferGeo, matCone);
    wf.rotation.x = Math.PI * 0.5;
    wf.position.set(sx * L.subW * 0.21, L.subCenterY - 0.012 * S, L.subD * 0.5 + 0.008 * S);
    subGroup.add(wf);
  }
  wooferGeo.dispose();

  const subBarGeo = makeRoundedBox(L.subW * 0.78, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  for (let b = 0; b < 4; b++) {
    const by = L.subCenterY - 0.14 * S + b * 0.088 * S;
    const bar = makeMesh(`sub_grille_bar_${b + 1}`, subBarGeo, matSteel);
    bar.position.set(0, by, L.subD * 0.5 + 0.054 * S);
    subGroup.add(bar);
  }
  subBarGeo.dispose();

  // Front Brand Badge Plate on Subwoofer Upper Rim
  const subBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.068 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const subBadge = makeMesh('sub_brand_plate', subBadgeGeo, matSteel);
  subBadge.position.set(0, L.subTopY - 0.042 * S, L.subD * 0.5 + 0.014 * S);
  subGroup.add(subBadge);
  subBadgeGeo.dispose();
  mountSurfaceDecal('sub_brand_decal', subBadge, matBrandDecal, [0.29 * S, 0.056 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: subGroup
  });

  // Side Recessed Carry Handles on Subwoofer
  const handleRecessGeo = makeRecessedPanel(0.046 * S, 0.14 * S, 0.22 * S, 0.022 * S, 0.032 * S, 0.006 * S, { upAxis: '+x' });
  const handleRecessRGeo = makeRecessedPanel(0.046 * S, 0.14 * S, 0.22 * S, 0.022 * S, 0.032 * S, 0.006 * S, { upAxis: '-x' });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hMesh = makeMesh(`sub_side_handle_${tag}`, sgn > 0 ? handleRecessGeo : handleRecessRGeo, matRubber);
    hMesh.position.set(sgn * (L.subW * 0.5 + 0.014 * S), L.subCenterY, 0);
    subGroup.add(hMesh);
    makeStrutBetween(
      `sub_handle_bar_${tag}`,
      [sgn * (L.subW * 0.5 + 0.022 * S), L.subCenterY, -0.08 * S],
      [sgn * (L.subW * 0.5 + 0.022 * S), L.subCenterY, 0.08 * S],
      0.011 * S, matSteel, { parent: subGroup, embed: 0.012 * S }
    );
  }
  handleRecessGeo.dispose();
  handleRecessRGeo.dispose();

  // Rear Recessed Amplifier & DSP Patch Bay (-Z Face) + Outward-Swinging Service Door
  const ampBayGeo = makeRecessedPanel(L.ampBayW, L.ampBayH, 0.068 * S, 0.028 * S, 0.048 * S, 0.008 * S, { upAxis: '-z' });
  const ampBay = markNamedPart(makeMesh('rear_dsp_amp_bay', ampBayGeo, matRubber));
  ampBay.position.set(0, L.ampBayY, -L.subD * 0.5 - 0.022 * S);
  subGroup.add(ampBay);
  ampBayGeo.dispose();

  const dspBackingGeo = makeRoundedBox(L.ampBayW - 0.072 * S, L.ampBayH - 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const dspBacking = makeMesh('rear_dsp_panel_plate', dspBackingGeo, matGrille);
  dspBacking.position.set(0, L.ampBayY, -L.subD * 0.5 - 0.012 * S);
  subGroup.add(dspBacking);
  dspBackingGeo.dispose();
  mountSurfaceDecal('rear_dsp_telemetry_decal', dspBacking, matDspDecal, [L.ampBayW - 0.088 * S, L.ampBayH - 0.088 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: subGroup
  });

  // Rear Vertical Heatsink Cooling Fins flanking the DSP bay
  const finGeo = makeRoundedBox(0.014 * S, L.subH * 0.72, 0.032 * S, 0.003 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (let f = 0; f < 4; f++) {
      const fx = sx * (L.ampBayW * 0.5 + 0.052 * S + f * 0.036 * S);
      const fin = makeMesh(`rear_heatsink_${sx > 0 ? 'l' : 'r'}_${f + 1}`, finGeo, matSteel);
      fin.position.set(fx, L.subCenterY, -L.subD * 0.5 - 0.010 * S);
      subGroup.add(fin);
    }
  }
  finGeo.dispose();

  // Rear Hinged Service Door at +X opening outward toward -Z (+Y rotation)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.ampBayW * 0.5, L.ampBayY, -L.subD * 0.5 - 0.056 * S], {
    role: 'service_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.48, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ampBayW, L.ampBayH, 0.020 * S, 0.006 * S, 1, 2.6));
  const doorPanel = markNamedPart(makeMesh('rear_service_door', doorPanelGeo, matGrille));
  doorPanel.position.set(-L.ampBayW * 0.5, 0, -0.008 * S);
  doorLOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.ampBayW * 0.68, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  for (let lv = 0; lv < 4; lv++) {
    const lMesh = makeMesh(`rear_door_louver_${lv + 1}`, louverGeo, matSteel);
    lMesh.position.set(-L.ampBayW * 0.5, -0.075 * S + lv * 0.050 * S, -0.020 * S);
    doorLOffset.add(lMesh);
  }
  louverGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.064 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const doorLatch = makeMesh('rear_door_latch', latchGeo, matBrass);
  doorLatch.position.set(-L.ampBayW + 0.032 * S, 0, -0.024 * S);
  doorLOffset.add(doorLatch);
  latchGeo.dispose();

  // 2. Steel Ground-Stack Cradle Frame atop Subwoofer
  const cradleRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, L.subD * 0.82, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rx = sx * (L.cabW * 0.5 + 0.018 * S);
    const rail = makeMesh(`stack_cradle_rail_${tag}`, cradleRailGeo, matSteel);
    rail.position.set(rx, L.subTopY + 0.024 * S, 0);
    subGroup.add(rail);
    makeStrutBetween(
      `stack_cradle_trunnion_${tag}`,
      [rx, L.subTopY + 0.015 * S, 0.04 * S],
      [rx, L.arrayPivotY + 0.02 * S, 0.04 * S],
      0.022 * S, matSteel, { parent: subGroup, embed: 0.015 * S }
    );
  }
  cradleRailGeo.dispose();

  const rearJack = makeStrutBetween(
    'stack_rear_splay_jack',
    [0, L.subTopY + 0.012 * S, -L.subD * 0.34],
    [0, L.arrayPivotY + 0.06 * S, -L.cabD * 0.42],
    0.020 * S, matBrass, { parent: subGroup, embed: 0.015 * S }
  );
  rearJack.name = 'stack_rear_splay_jack';

  // 3. Articulated Line Array Stack Pivot
  const arrayTiltPivot = markNamedPart(mountPivotAtLocal('array_tilt_pivot', animGroup, [0, L.arrayPivotY, 0.04 * S], {
    role: 'array_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 18] },
    defaultOpenRatio: 0.2
  }));
  const arrayTiltOffset = makeOffsetGroup(arrayTiltPivot, 'array_tilt_offset', { rot: [0.045, 0, 0] });

  // Shared Trapezoidal Line Array Cabinet Geometry (Wider front +Z, narrower rear -Z)
  const trapPts = [
    [-L.cabW * 0.5, L.cabD * 0.5],
    [L.cabW * 0.5, L.cabD * 0.5],
    [L.cabRearW * 0.5, -L.cabD * 0.5],
    [-L.cabRearW * 0.5, -L.cabD * 0.5]
  ];
  const cabBodyGeo = makeBeveledExtrude(trapPts, L.cabH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.022 * S, cornerSegments: 2, bevelSegments: 2
  });
  const cabFrontBayGeo = makeRecessedPanel(L.cabW * 0.84, L.cabH * 0.78, 0.044 * S, 0.022 * S, 0.030 * S, 0.006 * S, { upAxis: '+z' });
  const hfHornGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.cabH * 0.62, 0.032 * S, 0.008 * S, 1, 2.5));
  const midConeGeo = makeLatheProfile([
    [0, 0.022 * S], [L.rMid * 0.34, 0.020 * S], [L.rMid * 0.45, 0.010 * S],
    [L.rMid * 0.88, 0.030 * S], [L.rMid, 0.034 * S], [L.rMid, 0], [0, 0]
  ], 12);
  const cabGrilleBarGeo = makeRoundedBox(L.cabW * 0.78, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  const rigBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.cabH * 0.86, 0.14 * S, 0.006 * S, 1, 2.6));
  const pinGeo = new THREE.SphereGeometry(L.rPin, 8, 6);
  const ledGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const rearTermGeo = makeRoundedBox(0.24 * S, 0.11 * S, 0.022 * S, 0.005 * S, 1, 2.6);

  let curY = 0;
  let curZ = 0;
  let curPitch = 0;
  let prevTopLeft = [L.cabW * 0.5 + 0.012 * S, -0.01 * S, 0.02 * S];
  let prevTopRight = [-(L.cabW * 0.5 + 0.012 * S), -0.01 * S, 0.02 * S];
  let prevRearTerm = [0, -0.02 * S, -L.cabD * 0.46];

  for (let i = 0; i < L.arrayCount; i++) {
    const idx = i + 1;
    const splayStep = i * 0.055;
    curPitch = splayStep;
    const modGroup = makeGroup(`line_array_module_${idx}`);
    modGroup.position.set(0, curY + L.cabH * 0.5, curZ);
    modGroup.rotation.x = -curPitch;
    arrayTiltOffset.add(modGroup);

    const body = markNamedPart(makeMesh(`array_cab_${idx}`, cabBodyGeo, matCab));
    modGroup.add(body);

    const frontBay = makeMesh(`array_front_bay_${idx}`, cabFrontBayGeo, matGrille);
    frontBay.position.set(0, 0, L.cabD * 0.5 + 0.012 * S);
    modGroup.add(frontBay);

    const horn = makeMesh(`array_hf_horn_${idx}`, hfHornGeo, matSteel);
    horn.position.set(0, 0, L.cabD * 0.5 + 0.008 * S);
    modGroup.add(horn);

    for (const sx of [-1, 1]) {
      const mid = makeMesh(`array_mid_cone_${idx}_${sx > 0 ? 'l' : 'r'}`, midConeGeo, matCone);
      mid.rotation.x = Math.PI * 0.5;
      mid.position.set(sx * L.cabW * 0.24, 0, L.cabD * 0.5 - 0.002 * S);
      modGroup.add(mid);

      const bracket = makeMesh(`array_rig_bracket_${idx}_${sx > 0 ? 'l' : 'r'}`, rigBracketGeo, matSteel);
      bracket.position.set(sx * (L.cabW * 0.48 + 0.006 * S), 0, 0.06 * S);
      modGroup.add(bracket);

      const pin = makeMesh(`array_lock_pin_${idx}_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
      pin.position.set(sx * (L.cabW * 0.48 + 0.026 * S), L.cabH * 0.28, 0.08 * S);
      modGroup.add(pin);
    }

    for (const barY of [-0.052 * S, 0.052 * S]) {
      const gBar = makeMesh(`array_grille_bar_${idx}_${barY > 0 ? 't' : 'b'}`, cabGrilleBarGeo, matSteel);
      gBar.position.set(0, barY, L.cabD * 0.5 + 0.032 * S);
      modGroup.add(gBar);
    }

    const led = makeMesh(`array_status_led_${idx}`, ledGeo, matGlow, false);
    led.position.set(-L.cabW * 0.42, -L.cabH * 0.34, L.cabD * 0.5 + 0.016 * S);
    modGroup.add(led);

    const rearTerm = makeMesh(`array_rear_terminal_${idx}`, rearTermGeo, matRubber);
    rearTerm.position.set(0, 0, -L.cabD * 0.5 - 0.008 * S);
    modGroup.add(rearTerm);

    // Bridge side rigging links & rear Speakon jumper cable in arrayTiltOffset space
    const curLeft = [L.cabW * 0.48 + 0.012 * S, curY + L.cabH * 0.5, curZ + 0.06 * S];
    const curRight = [-(L.cabW * 0.48 + 0.012 * S), curY + L.cabH * 0.5, curZ + 0.06 * S];
    makeStrutBetween(`array_rig_link_${idx}_l`, prevTopLeft, curLeft, 0.015 * S, matSteel, { parent: arrayTiltOffset, embed: 0.015 * S });
    makeStrutBetween(`array_rig_link_${idx}_r`, prevTopRight, curRight, 0.015 * S, matSteel, { parent: arrayTiltOffset, embed: 0.015 * S });

    const curRearTerm = [0, curY + L.cabH * 0.5, curZ - L.cabD * 0.5 - 0.014 * S];
    const midCable = [
      (prevRearTerm[0] + curRearTerm[0]) * 0.5 + (i % 2 === 0 ? 0.05 : -0.05) * S,
      (prevRearTerm[1] + curRearTerm[1]) * 0.5,
      Math.min(prevRearTerm[2], curRearTerm[2]) - 0.048 * S
    ];
    const cableGeo = makeTaperedTube([prevRearTerm, midCable, curRearTerm], 0.010 * S, 8, 6);
    const cableMesh = makeMesh(`array_speakon_jumper_${idx}`, cableGeo, matRubber);
    arrayTiltOffset.add(cableMesh);
    cableGeo.dispose();

    prevTopLeft = [L.cabW * 0.48 + 0.012 * S, curY + L.cabH * 0.85, curZ + 0.06 * S];
    prevTopRight = [-(L.cabW * 0.48 + 0.012 * S), curY + L.cabH * 0.85, curZ + 0.06 * S];
    prevRearTerm = curRearTerm;

    curY += L.cabPitchY * Math.cos(curPitch);
    curZ -= L.cabPitchY * Math.sin(curPitch) * 0.55;
  }

  cabBodyGeo.dispose();
  cabFrontBayGeo.dispose();
  hfHornGeo.dispose();
  midConeGeo.dispose();
  cabGrilleBarGeo.dispose();
  rigBracketGeo.dispose();
  pinGeo.dispose();
  ledGeo.dispose();
  rearTermGeo.dispose();

  // 4. Optional Heavy Steel Top Fly-Bar Bumper & Hoist Shackle
  let topSocketY = curY + 0.015 * S;
  let topSocketZ = curZ;

  if (L.hasFlyBumper) {
    const bumperY = curY + 0.055 * S;
    const bumperZ = curZ + 0.02 * S;
    const bumperGroup = makeGroup('fly_bumper_group');
    bumperGroup.position.set(0, bumperY, bumperZ);
    bumperGroup.rotation.x = -curPitch * 0.65;
    arrayTiltOffset.add(bumperGroup);

    const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.068 * S, L.cabD + 0.14 * S, 0.010 * S, 2, 2.5));
    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.08 * S, 0.064 * S, 0.062 * S, 0.010 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const sBeam = makeMesh(`fly_bumper_side_${sx > 0 ? 'l' : 'r'}`, sideBeamGeo, matSteel);
      sBeam.position.set(sx * (L.cabW * 0.5 + 0.012 * S), 0, 0);
      bumperGroup.add(sBeam);
    }
    for (const sz of [-1, 1]) {
      const cBeam = markNamedPart(makeMesh(`fly_bumper_cross_${sz > 0 ? 'f' : 'b'}`, crossBeamGeo, matSteel));
      cBeam.position.set(0, 0, sz * (L.cabD * 0.5 + 0.036 * S));
      bumperGroup.add(cBeam);
      if (sz > 0) {
        mountSurfaceDecal('fly_bumper_brand_decal', cBeam, matBrandDecal, [0.34 * S, 0.050 * S], {
          face: '+z', surfaceOffset: 0.0045 * S, parent: bumperGroup
        });
      }
    }
    sideBeamGeo.dispose();
    crossBeamGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, L.cabD + 0.08 * S, 0.010 * S, 2, 2.5));
    const spine = markNamedPart(makeMesh('fly_bumper_spine', spineGeo, matSteel));
    spine.position.set(0, 0.022 * S, 0);
    bumperGroup.add(spine);
    spineGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(L.rShackle, 0.014 * S, 8, 16);
    const shackle = markNamedPart(makeMesh('fly_hoist_shackle', shackleGeo, matBrass));
    shackle.position.set(0, 0.115 * S, 0.02 * S);
    bumperGroup.add(shackle);
    shackleGeo.dispose();

    // Asymmetric Left-Side Laser Inclinometer & Wireless Telemetry Pod
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.072 * S, 0.14 * S, 0.012 * S, 1, 2.6));
    const pod = makeMesh('fly_inclinometer_pod', podGeo, matRubber);
    pod.position.set(L.cabW * 0.5 + 0.068 * S, 0.028 * S, 0.04 * S);
    bumperGroup.add(pod);
    podGeo.dispose();

    const podLens = makeMesh('fly_inclinometer_led', new THREE.SphereGeometry(0.015 * S, 8, 6), matGlow, false);
    podLens.position.set(L.cabW * 0.5 + 0.068 * S, 0.028 * S, 0.114 * S);
    bumperGroup.add(podLens);

    makeStrutBetween(
      'fly_telemetry_antenna',
      [L.cabW * 0.5 + 0.068 * S, 0.056 * S, 0.01 * S],
      [L.cabW * 0.5 + 0.084 * S, 0.24 * S, -0.02 * S],
      [0.008 * S, 0.004 * S], matSteel, { parent: bumperGroup, embed: 0.012 * S }
    );

    // Bridge top cabinet rigging rails cleanly up into the fly bumper
    makeStrutBetween('fly_shackle_link_l', prevTopLeft, [L.cabW * 0.5 + 0.012 * S, bumperY, bumperZ + 0.04 * S], 0.018 * S, matBrass, { parent: arrayTiltOffset, embed: 0.015 * S });
    makeStrutBetween('fly_shackle_link_r', prevTopRight, [-(L.cabW * 0.5 + 0.012 * S), bumperY, bumperZ + 0.04 * S], 0.018 * S, matBrass, { parent: arrayTiltOffset, embed: 0.015 * S });

    topSocketY = bumperY + 0.17 * S;
    topSocketZ = bumperZ;
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.subTopY, L.subD * 0.25], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.ampBayY, -L.subD * 0.5 - 0.02 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', arrayTiltOffset, [0, topSocketY, topSocketZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(subGroup, {
    name: 'col_subwoofer_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(arrayTiltOffset, {
    name: 'col_line_array_stack',
    type: 'box',
    parentNode: arrayTiltPivot,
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