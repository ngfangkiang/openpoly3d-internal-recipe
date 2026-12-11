// Asset: tactical_briefing_map | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Role: Interactive tactical war-room briefing map table with hinged armored cover, illuminated map bay, sliding intel drawer & comms rig
// Rig: hinge_mechanism (lid_pivot + drawer_intel_pivot) | Alignment: bottom-only | Faces +Z

export const meta = {
  id: 'tactical_briefing_map',
  name: 'Tactical Briefing Map',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: [
    'placeable_floor',
    'openable_container',
    'mission_terminal',
    'customizable_colorway'
  ],
  sceneTags: ['tactical', 'briefing', 'map', 'war_room', 'command', 'console', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the illuminated tactical map bay for mission markers or holo-relays',
    slot_1: 'Left bezel command dock for handheld radio or tactical tablet',
    slot_2: 'Right bezel tray for compass, intel folder, or coffee mug',
    top_stack: 'Top center of the hinged armored cover for stacking field gear when closed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'field_olive',
      options: ['field_olive', 'command_navy', 'desert_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mapWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.95,
      max: 1.45,
      step: 0.05
    },
    hasTacticalMarkers: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Field Command Table',
      values: { colorway: 'field_olive', accentColor: '', mapWidth: 1.18, hasTacticalMarkers: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Field Case',
      values: { colorway: 'desert_ops', accentColor: '', mapWidth: 0.95, hasTacticalMarkers: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Fleet Operations Table',
      values: { colorway: 'command_navy', accentColor: '', mapWidth: 1.45, hasTacticalMarkers: true, openAmount: 0.90, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Ops Briefing',
      values: { colorway: 'command_navy', accentColor: '#00E5FF', mapWidth: 1.25, hasTacticalMarkers: true, openAmount: 0.80, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Desert Recon Desk',
      values: { colorway: 'desert_ops', accentColor: '#FF9E2C', mapWidth: 1.35, hasTacticalMarkers: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'field_radio_transceiver',
    'tactical_intel_dossier',
    'command_bunker_lamp',
    'military_folding_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['field_olive', 'command_navy', 'desert_ops'], 'field_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mapWidth = clamp(options.mapWidth, 0.95, 1.45, 1.18);
  const hasTacticalMarkers = options.hasTacticalMarkers !== undefined ? Boolean(options.hasTacticalMarkers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, mapWidth, hasTacticalMarkers, openAmount, nightMode, scale: scaleVal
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
    field_olive: {
      chassis: '#4A5743',
      frame: '#333A3F',
      trimWood: '#8B5E34',
      brass: '#D4A24C',
      steel: '#8F9AA6',
      rubber: '#282C30',
      parchment: '#E6DAC1',
      mapBg: '#172A24',
      mapGrid: '#3C7A63',
      emissive: '#38F2A6',
      friendly: '#2F88FF',
      hostile: '#E84855'
    },
    command_navy: {
      chassis: '#35485E',
      frame: '#262F3B',
      trimWood: '#6E4A2E',
      brass: '#C9A252',
      steel: '#A3B1C2',
      rubber: '#22272E',
      parchment: '#DCE4EC',
      mapBg: '#122233',
      mapGrid: '#31658F',
      emissive: '#00E5FF',
      friendly: '#3BB4FF',
      hostile: '#FF4F6D'
    },
    desert_ops: {
      chassis: '#9B8463',
      frame: '#3C3732',
      trimWood: '#734B2A',
      brass: '#D9A441',
      steel: '#949088',
      rubber: '#2C2825',
      parchment: '#EFE3C8',
      mapBg: '#262219',
      mapGrid: '#8A7348',
      emissive: '#FF9E2C',
      friendly: '#2F88FF',
      hostile: '#E64B3C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.field_olive;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const tableW = mapWidth * S;
  const tableD = 0.78 * S;
  const tableTopY = 0.86 * S;
  const chassisH = 0.175 * S;
  const legH = tableTopY - chassisH;
  const chassisCenterY = legH + chassisH * 0.5;
  const borderW = 0.088 * S;
  const recessDepth = 0.056 * S;
  const innerW = tableW - borderW * 2;
  const innerD = tableD - borderW * 2;
  const mapFloorY = tableTopY - recessDepth;
  const mapGlassY = mapFloorY + 0.022 * S;
  const mapGlassTopY = mapGlassY + 0.004 * S;

  const lidW = tableW - 0.016 * S;
  const lidD = tableD - 0.016 * S;
  const lidH = 0.068 * S;
  const lidRecessDepth = 0.042 * S;
  const lidHingeY = tableTopY;
  const lidHingeZ = -tableD * 0.5 + 0.024 * S;

  const footH = 0.036 * S;
  const rFoot = 0.042 * S;
  const rLeg = 0.024 * S;
  const legTopX = tableW * 0.5 - 0.085 * S;
  const legTopZ = tableD * 0.5 - 0.085 * S;
  const legBotX = tableW * 0.5 - 0.035 * S;
  const legBotZ = tableD * 0.5 - 0.035 * S;
  const shelfY = 0.22 * S;
  const shelfW = tableW - 0.14 * S;
  const shelfD = tableD - 0.18 * S;

  const drawerW = tableW * 0.44;
  const drawerH = 0.095 * S;
  const drawerD = 0.34 * S;
  const drawerY = legH - drawerH * 0.5 + 0.006 * S;
  const drawerRestZ = tableD * 0.5 - drawerD * 0.5 - 0.035 * S;

  const L = strictLayout({
    S, smooth, tableW, tableD, tableTopY, chassisH, legH, chassisCenterY,
    borderW, recessDepth, innerW, innerD, mapFloorY, mapGlassY, mapGlassTopY,
    lidW, lidD, lidH, lidRecessDepth, lidHingeY, lidHingeZ,
    footH, rFoot, rLeg, legTopX, legTopZ, legBotX, legBotZ,
    shelfY, shelfW, shelfD, drawerW, drawerH, drawerD, drawerY, drawerRestZ
  });

  const matChassis = makeMat('mat_tbm_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.74, metalness: 0.14, hdrMetalness: 0.35,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_tbm_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.65,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_tbm_wood', 'wood_natural', {
    color: pal.trimWood, roughness: 0.76, metalness: 0.03
  });
  const matSteel = makeMat('mat_tbm_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_tbm_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_tbm_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matParchment = makeMat('mat_tbm_parchment', 'cloth_accent', {
    color: pal.parchment, roughness: 0.82, metalness: 0.01
  });
  const matGlass = makeMat('mat_tbm_glass', 'glass_clear', {
    color: '#A8E0F0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false
  });
  const matFriendly = makeMat('mat_tbm_friendly', 'cloth_accent', {
    color: pal.friendly, roughness: 0.36, metalness: 0.08
  });
  const matHostile = makeMat('mat_tbm_hostile', 'cloth_accent', {
    color: pal.hostile, roughness: 0.36, metalness: 0.08
  });
  const matEmissive = makeMat('mat_tbm_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMapDecal = makeCanvasDecal('mat_tbm_map_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.mapBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.mapGrid;
    ctx2d.lineWidth = 1.5;
    for (let i = 1; i < 8; i++) {
      const gx = (w / 8) * i;
      const gy = (h / 8) * i;
      ctx2d.beginPath(); ctx2d.moveTo(gx, 14); ctx2d.lineTo(gx, h - 14); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.moveTo(14, gy); ctx2d.lineTo(w - 14, gy); ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#53A88B';
    ctx2d.lineWidth = 2.5;
    for (const [cx, cy, r1, r2] of [[w * 0.32, h * 0.44, 92, 54], [w * 0.68, h * 0.56, 84, 48]]) {
      ctx2d.beginPath(); ctx2d.ellipse(cx, cy, r1, r2, 0.28, 0, Math.PI * 2); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.ellipse(cx, cy, r1 * 0.62, r2 * 0.62, 0.28, 0, Math.PI * 2); ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#2F88FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(24, h * 0.78);
    ctx2d.bezierCurveTo(w * 0.30, h * 0.66, w * 0.52, h * 0.32, w - 24, h * 0.24);
    ctx2d.stroke();

    ctx2d.setLineDash([10, 7]);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 3.5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.70);
    ctx2d.lineTo(w * 0.48, h * 0.48);
    ctx2d.lineTo(w * 0.70, h * 0.34);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.strokeStyle = '#FF4F6D';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath(); ctx2d.arc(w * 0.70, h * 0.34, 28, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.70 - 36, h * 0.34); ctx2d.lineTo(w * 0.70 + 36, h * 0.34);
    ctx2d.moveTo(w * 0.70, h * 0.34 - 36); ctx2d.lineTo(w * 0.70, h * 0.34 + 36);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#D8F8EA';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SEC-01 // NORTH RIDGE', 24, 38, w * 0.45);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('OBJ-ALPHA', w * 0.60, h * 0.22, w * 0.34);
    ctx2d.fillStyle = '#8AD9C0';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('GRID 44-N  SCALE 1:2500', 24, h - 22, w * 0.52);
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.26, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matBriefingDecal = makeCanvasDecal('mat_tbm_briefing_sheet', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#192229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#53A88B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(22, 22, w - 44, 34);
    ctx2d.fillStyle = '#11161A';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('OP-BRIEFING // PRIORITY ALPHA', 32, 46, w - 64);

    ctx2d.fillStyle = '#C9EFE0';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('01. SECURE RIDGE RELAY TOWER', 28, 86, w - 56);
    ctx2d.fillText('02. HOLD BRIDGEHEAD SECTOR-04', 28, 118, w - 56);
    ctx2d.fillText('03. EXTRACT VIA LZ-FALCON', 28, 150, w - 56);

    ctx2d.strokeStyle = '#38F2A6';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 198); ctx2d.lineTo(110, 186); ctx2d.lineTo(185, 206);
    ctx2d.lineTo(265, 178); ctx2d.lineTo(350, 196); ctx2d.lineTo(w - 32, 182);
    ctx2d.stroke();
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.30, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matLidStencil = makeCanvasDecal('mat_tbm_lid_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8DFC8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E8DFC8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAC-MAP // CMD-04', w * 0.5, h * 0.46, w - 48);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('RESTRICTED BRIEFING UNIT', w * 0.5, h * 0.74, w - 48);
  }, { width: 512, height: 192, roughness: 0.62, metalness: 0.05 });

  const matDialDecal = makeCanvasDecal('mat_tbm_dial_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#38F2A6';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#FF4F6D';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.5 + w * 0.24, h * 0.5 - h * 0.16);
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.15 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.field_olive;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_tbm_chassis) matByName.mat_tbm_chassis.color.set(p.chassis);
    if (matByName.mat_tbm_frame) matByName.mat_tbm_frame.color.set(p.frame);
    if (matByName.mat_tbm_wood) matByName.mat_tbm_wood.color.set(p.trimWood);
    if (matByName.mat_tbm_steel) matByName.mat_tbm_steel.color.set(p.steel);
    if (matByName.mat_tbm_brass) matByName.mat_tbm_brass.color.set(p.brass);
    if (matByName.mat_tbm_rubber) matByName.mat_tbm_rubber.color.set(p.rubber);
    if (matByName.mat_tbm_parchment) matByName.mat_tbm_parchment.color.set(p.parchment);
    if (matByName.mat_tbm_friendly) matByName.mat_tbm_friendly.color.set(p.friendly);
    if (matByName.mat_tbm_hostile) matByName.mat_tbm_hostile.color.set(p.hostile);
    if (matByName.mat_tbm_emissive) {
      matByName.mat_tbm_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_tbm_emissive, gHex, 0.28);
      setNightEmissive(matByName.mat_tbm_emissive, gHex, 1.45);
    }
    if (matByName.mat_tbm_map_screen) {
      setDayEmissive(matByName.mat_tbm_map_screen, gHex, 0.14);
      setNightEmissive(matByName.mat_tbm_map_screen, gHex, 0.65);
    }
    if (matByName.mat_tbm_briefing_sheet) {
      setDayEmissive(matByName.mat_tbm_briefing_sheet, gHex, 0.10);
      setNightEmissive(matByName.mat_tbm_briefing_sheet, gHex, 0.55);
    }
  });

  // ---- 1. Primary Chassis & Illuminated Recessed Map Bay ----
  const chassisGeo = makeRecessedPanel(
    L.tableW, L.chassisH, L.tableD, L.borderW, L.recessDepth, 0.016 * S, { upAxis: '+y' }
  );
  const chassisMesh = markNamedPart(makeMesh('tbm_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.chassisCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const mapPlateGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.010 * S, L.innerD - 0.014 * S, 0.003 * S, 1, 2.5);
  const mapPlate = markNamedPart(makeMesh('tbm_map_plate', mapPlateGeo, matFrame));
  mapPlate.position.set(0, L.mapFloorY + 0.005 * S, 0);
  animGroup.add(mapPlate);
  mapPlateGeo.dispose();

  mountSurfaceDecal('tbm_map_screen_decal', mapPlate, matMapDecal, [L.innerW - 0.022 * S, L.innerD - 0.022 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.008 * S, L.innerD - 0.012 * S, 0.002 * S, 1, 2.5);
  const glassMesh = markNamedPart(makeMesh('tbm_map_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.mapGlassY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.chassisH * 0.58, L.tableD - 0.12 * S, 0.008 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const trim = makeMesh(`tbm_wood_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matWood);
    trim.position.set(sx * (L.tableW * 0.5 + 0.008 * S), L.chassisCenterY, 0);
    animGroup.add(trim);
  }
  sideTrimGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.chassisH + 0.010 * S, 0.064 * S, 0.012 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`tbm_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.tableW * 0.5 - 0.018 * S), L.chassisCenterY, sz * (L.tableD * 0.5 - 0.018 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`tbm_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.tableW * 0.5 - 0.016 * S), L.chassisCenterY + L.chassisH * 0.34, sz * (L.tableD * 0.5 + 0.014 * S));
      animGroup.add(rivet);
    }
  }
  bumperGeo.dispose();

  // ---- 2. Front Command Bezel Controls (+Z) & Rear Junction Bay (-Z) ----
  const ctrlStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW * 0.38, 0.056 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const ctrlStrip = markNamedPart(makeMesh('tbm_front_control_strip', ctrlStripGeo, matFrame));
  ctrlStrip.position.set(L.tableW * 0.22, L.chassisCenterY + 0.012 * S, L.tableD * 0.5 + 0.008 * S);
  animGroup.add(ctrlStrip);
  ctrlStripGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const btn = makeMesh(`tbm_ctrl_btn_${i + 1}`, btnGeo, i === 0 ? matEmissive : matBrass, i !== 0);
    btn.position.set(L.tableW * 0.22 - 0.085 * S + i * 0.044 * S, L.chassisCenterY + 0.012 * S, L.tableD * 0.5 + 0.022 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const rDial = 0.024 * S;
  const dialGeo = makeLatheProfile(
    [[0, 0], [rDial, 0], [rDial, 0.018 * S], [rDial * 0.88, 0.024 * S], [0, 0.024 * S]],
    16
  );
  const dialMesh = makeMesh('tbm_freq_dial', dialGeo, matBrass);
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(L.tableW * 0.22 + 0.095 * S, L.chassisCenterY + 0.012 * S, L.tableD * 0.5 + 0.012 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  mountSurfaceDecal('tbm_dial_face_decal', dialMesh, matDialDecal, [rDial * 1.62, rDial * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.062 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  for (const [idx, lx] of [[1, -L.tableW * 0.34], [2, L.tableW * 0.34]]) {
    const latch = makeMesh(`tbm_front_latch_${idx}`, latchGeo, matBrass);
    latch.position.set(lx, L.tableTopY - 0.036 * S, L.tableD * 0.5 + 0.010 * S);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.tableW * 0.42, L.chassisH * 0.68, 0.036 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('tbm_rear_junction_bay', rearPanelGeo, matFrame));
  rearPanel.position.set(0, L.chassisCenterY, -L.tableD * 0.5 - 0.010 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.tableW * 0.16, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`tbm_rear_louver_${i + 1}`, louverGeo, matSteel);
    louver.position.set(-L.tableW * 0.28, L.chassisCenterY - 0.026 * S + i * 0.026 * S, -L.tableD * 0.5 - 0.007 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // ---- 3. Splayed Tactical Steel Legs, Rubber Feet, Braces & Lower Shelf ----
  const footGeo = makeLatheProfile(
    [[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH * 0.65], [L.rLeg * 1.18, L.footH], [0, L.footH]],
    14
  );
  const legBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.034 * S, 0.088 * S, 0.008 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tbm_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * L.legBotX, 0, sz * L.legBotZ);
      animGroup.add(foot);

      const topPt = [sx * L.legTopX, L.legH + 0.018 * S, sz * L.legTopZ];
      const botPt = [sx * L.legBotX, L.footH * 0.72, sz * L.legBotZ];
      makeStrutBetween(`tbm_leg_${tag}`, topPt, botPt, [L.rLeg * 1.08, L.rLeg * 0.92], matSteel, {
        embed: 0.012 * S, radialSeg: 10, parent: animGroup
      });

      const bracket = makeMesh(`tbm_leg_bracket_${tag}`, legBracketGeo, matFrame);
      bracket.position.set(sx * L.legTopX, L.legH - 0.006 * S, sz * L.legTopZ);
      animGroup.add(bracket);

      const braceA = [sx * (L.legTopX - 0.14 * S), L.legH + 0.006 * S, sz * L.legTopZ];
      const braceB = [sx * (L.legTopX + (L.legBotX - L.legTopX) * 0.35), L.legH - 0.18 * S, sz * (L.legTopZ + (L.legBotZ - L.legTopZ) * 0.35)];
      makeStrutBetween(`tbm_leg_brace_${tag}`, braceA, braceB, 0.012 * S, matFrame, {
        embed: 0.010 * S, radialSeg: 8, parent: animGroup
      });
    }
  }
  footGeo.dispose();
  legBracketGeo.dispose();

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, 0.028 * S, L.shelfD, 0.008 * S, 2, L.smooth));
  const shelfMesh = markNamedPart(makeMesh('tbm_lower_shelf', shelfGeo, matFrame));
  shelfMesh.position.set(0, L.shelfY, 0);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const sx of [-1, 1]) {
    const shelfLegX = sx * (L.legTopX + (L.legBotX - L.legTopX) * ((L.legH - L.shelfY) / L.legH));
    const shelfLegZ = L.legTopZ + (L.legBotZ - L.legTopZ) * ((L.legH - L.shelfY) / L.legH);
    makeStrutBetween(
      `tbm_shelf_rail_${sx > 0 ? 'l' : 'r'}`,
      [shelfLegX, L.shelfY, -shelfLegZ],
      [shelfLegX, L.shelfY, shelfLegZ],
      0.015 * S, matSteel, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Lower field battery pack + rear power conduit (great back_34 & lower-silhouette massing)
  const battW = 0.28 * S;
  const battH = 0.16 * S;
  const battD = 0.20 * S;
  const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(battW, battH, battD, 0.016 * S, 2, L.smooth));
  const battMesh = markNamedPart(makeMesh('tbm_power_pack', battGeo, matChassis));
  battMesh.position.set(-L.shelfW * 0.24, L.shelfY + 0.014 * S + battH * 0.5, -L.shelfD * 0.08);
  animGroup.add(battMesh);
  battGeo.dispose();

  const battLedGeo = makeRoundedBox(0.08 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  const battLed = makeMesh('tbm_power_led', battLedGeo, matEmissive, false);
  battLed.position.set(-L.shelfW * 0.24, L.shelfY + 0.014 * S + battH * 0.72, -L.shelfD * 0.08 + battD * 0.5 + 0.004 * S);
  animGroup.add(battLed);
  battLedGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-L.shelfW * 0.24, L.shelfY + battH, -L.shelfD * 0.08 - battD * 0.42],
    [-L.shelfW * 0.20, L.shelfY + battH + 0.14 * S, -L.tableD * 0.5 - 0.055 * S],
    [-L.tableW * 0.06, L.chassisCenterY - 0.09 * S, -L.tableD * 0.5 - 0.065 * S],
    [0, L.chassisCenterY, -L.tableD * 0.5 - 0.015 * S]
  ], 0.014 * S, 16, 8);
  const conduitMesh = markNamedPart(makeMesh('tbm_power_conduit', conduitGeo, matRubber));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const rTube = 0.032 * S;
  const tubeGeo = makeLatheProfile(
    [[0, -0.24 * S], [rTube, -0.24 * S], [rTube, 0.24 * S], [0, 0.24 * S]],
    12
  );
  for (const [ti, tz, ty] of [[1, 0.05 * S, 0], [2, -0.04 * S, 0], [3, 0.005 * S, rTube * 1.73]]) {
    const scroll = makeMesh(`tbm_shelf_scroll_${ti}`, tubeGeo, matParchment);
    scroll.rotation.z = Math.PI * 0.5;
    scroll.rotation.y = (rand() - 0.5) * 0.06;
    scroll.position.set(L.shelfW * 0.20, L.shelfY + 0.014 * S + rTube + ty, tz);
    animGroup.add(scroll);
  }
  tubeGeo.dispose();

  // ---- 4. Hero Asymmetry: Left Tactical Field Radio (+X) & Right Map-Tube Holster (-X) ----
  const radioW = 0.115 * S;
  const radioH = 0.145 * S;
  const radioD = 0.26 * S;
  const radioGeo = bakeConvexEdgeHighlight(makeRoundedBox(radioW, radioH, radioD, 0.014 * S, 2, L.smooth));
  const radioMesh = markNamedPart(makeMesh('tbm_side_radio', radioGeo, matFrame));
  radioMesh.position.set(L.tableW * 0.5 + radioW * 0.5 + 0.012 * S, L.chassisCenterY - 0.018 * S, -0.06 * S);
  animGroup.add(radioMesh);
  radioGeo.dispose();

  const radioLedGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const radioLed = makeMesh('tbm_radio_status_led', radioLedGeo, matEmissive, false);
  radioLed.position.set(L.tableW * 0.5 + radioW * 0.5 + 0.012 * S, L.chassisCenterY + 0.018 * S, -0.06 * S + radioD * 0.5 + 0.006 * S);
  animGroup.add(radioLed);
  radioLedGeo.dispose();

  const rAntenna = 0.008 * S;
  const antBaseX = L.tableW * 0.5 + radioW * 0.72 + 0.012 * S;
  const antBaseY = L.chassisCenterY - 0.018 * S + radioH * 0.5;
  const antBaseZ = -0.06 * S - radioD * 0.34;
  makeStrutBetween(
    'tbm_radio_antenna',
    [antBaseX, antBaseY - 0.012 * S, antBaseZ],
    [antBaseX + 0.032 * S, antBaseY + 0.44 * S, antBaseZ - 0.025 * S],
    [rAntenna, rAntenna * 0.38], matSteel, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
  );

  const antTipGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const antTip = makeMesh('tbm_antenna_tip', antTipGeo, matBrass);
  antTip.position.set(antBaseX + 0.032 * S, antBaseY + 0.44 * S, antBaseZ - 0.025 * S);
  animGroup.add(antTip);
  antTipGeo.dispose();

  const holsterGeo = makeLatheProfile(
    [[0, -0.18 * S], [0.044 * S, -0.18 * S], [0.044 * S, 0.18 * S], [0, 0.18 * S]],
    14
  );
  const holsterMesh = markNamedPart(makeMesh('tbm_map_holster', holsterGeo, matWood));
  holsterMesh.rotation.x = Math.PI * 0.5;
  holsterMesh.position.set(-L.tableW * 0.5 - 0.056 * S, L.chassisCenterY - 0.022 * S, 0.02 * S);
  animGroup.add(holsterMesh);
  holsterGeo.dispose();

  const strapGeo = makeTaperedTube([
    [-L.tableW * 0.5 - 0.010 * S, L.chassisCenterY + 0.022 * S, -0.08 * S],
    [-L.tableW * 0.5 - 0.104 * S, L.chassisCenterY - 0.022 * S, -0.08 * S],
    [-L.tableW * 0.5 - 0.010 * S, L.chassisCenterY - 0.066 * S, -0.08 * S]
  ], 0.010 * S, 10, 6, { profile: 'strap' });
  for (const [si, sz] of [[1, 0], [2, 0.18 * S]]) {
    const strap = makeMesh(`tbm_holster_strap_${si}`, strapGeo, matBrass);
    strap.position.z = sz;
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // ---- 5. Conditional 3D Tactical Relief, Unit Markers & Brass Calipers (structure knob) ----
  if (hasTacticalMarkers) {
    const ridgeGeo = makeSmoothBlob(0.075 * S, {
      wSeg: 12, hSeg: 8, amp: 0.16, freq: 2.6, scaleX: 1.55, scaleY: 0.28, scaleZ: 0.92, seed: 11
    });
    const ridgeMesh = markNamedPart(makeMesh('tbm_terrain_ridge', ridgeGeo, matChassis));
    ridgeMesh.position.set(-L.innerW * 0.18, L.mapGlassTopY + 0.008 * S, -L.innerD * 0.06);
    animGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const objRingGeo = new THREE.TorusGeometry(0.054 * S, 0.006 * S, 8, 20);
    const objRing = makeMesh('tbm_objective_ring', objRingGeo, matEmissive, false);
    objRing.rotation.x = Math.PI * 0.5;
    objRing.position.set(L.innerW * 0.20, L.mapGlassTopY + 0.006 * S, -L.innerD * 0.14);
    animGroup.add(objRing);
    objRingGeo.dispose();

    const pawnGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.016 * S, 0.008 * S], [0.009 * S, 0.020 * S],
      [0.014 * S, 0.030 * S], [0.010 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const friendlyCoords = [
      [-0.24, 0.18], [-0.14, 0.22], [-0.02, 0.10]
    ];
    for (const [idx, [fx, fz]] of friendlyCoords.entries()) {
      const pawn = makeMesh(`tbm_unit_friendly_${idx + 1}`, pawnGeo, matFriendly);
      pawn.position.set(fx * L.innerW, L.mapGlassTopY, fz * L.innerD);
      animGroup.add(pawn);
    }
    pawnGeo.dispose();

    const hostileGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    for (const [idx, [hx, hz]] of [[0.20, -0.14], [0.12, -0.22]].entries()) {
      const token = makeMesh(`tbm_unit_hostile_${idx + 1}`, hostileGeo, matHostile);
      token.position.set(hx * L.innerW, L.mapGlassTopY + 0.018 * S, hz * L.innerD);
      token.rotation.y = 0.5 * (idx + 1);
      animGroup.add(token);
    }
    hostileGeo.dispose();

    makeStrutBetween(
      'tbm_route_line_1',
      [-0.24 * L.innerW, L.mapGlassTopY + 0.026 * S, 0.18 * L.innerD],
      [-0.02 * L.innerW, L.mapGlassTopY + 0.026 * S, 0.10 * L.innerD],
      0.003 * S, matBrass, { embed: 0.002 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'tbm_route_line_2',
      [-0.02 * L.innerW, L.mapGlassTopY + 0.026 * S, 0.10 * L.innerD],
      [0.20 * L.innerW, L.mapGlassTopY + 0.026 * S, -0.14 * L.innerD],
      0.003 * S, matBrass, { embed: 0.002 * S, radialSeg: 6, parent: animGroup }
    );

    const calX = L.innerW * 0.30;
    const calZ = L.innerD * 0.24;
    makeStrutBetween(
      'tbm_caliper_arm_1',
      [calX, L.mapGlassTopY + 0.007 * S, calZ - 0.055 * S],
      [calX - 0.036 * S, L.mapGlassTopY + 0.007 * S, calZ + 0.055 * S],
      0.0045 * S, matBrass, { embed: 0.003 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'tbm_caliper_arm_2',
      [calX, L.mapGlassTopY + 0.007 * S, calZ - 0.055 * S],
      [calX + 0.036 * S, L.mapGlassTopY + 0.007 * S, calZ + 0.055 * S],
      0.0045 * S, matBrass, { embed: 0.003 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // ---- 6. Sliding Intel Drawer (Prismatic Slide Joint) ----
  const drawerBayGeo = makeRecessedPanel(L.drawerW + 0.044 * S, L.drawerH + 0.032 * S, L.drawerD + 0.032 * S, 0.022 * S, L.drawerD, 0.008 * S, { upAxis: '+z' });
  const drawerBay = markNamedPart(makeMesh('tbm_drawer_housing', drawerBayGeo, matFrame));
  drawerBay.position.set(-L.tableW * 0.16, L.drawerY, L.drawerRestZ - 0.012 * S);
  animGroup.add(drawerBay);
  drawerBayGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_intel_pivot', animGroup, [-L.tableW * 0.16, L.drawerY, L.drawerRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.22 * S] },
    defaultOpenRatio: openAmount * 0.55
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * 0.12 * S] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.72, 0.008 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('tbm_intel_drawer', drawerBoxGeo, matChassis));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerHandleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.065 * S, 0.010 * S], [0.065 * S, 0.010 * S], [0.055 * S, -0.016 * S], [-0.055 * S, -0.016 * S]],
    0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const drawerHandle = makeMesh('tbm_drawer_handle', drawerHandleGeo, matBrass);
  drawerHandle.position.set(0, 0.004 * S, L.drawerD * 0.5 + 0.012 * S);
  drawerOffset.add(drawerHandle);
  drawerHandleGeo.dispose();

  const dossierGeo = makeRoundedBox(L.drawerW * 0.72, 0.016 * S, L.drawerD * 0.68, 0.004 * S, 1, 2.5);
  const dossier = makeMesh('tbm_drawer_dossier', dossierGeo, matParchment);
  dossier.position.set(0, -0.008 * S, 0);
  dossier.rotation.y = 0.05;
  drawerOffset.add(dossier);
  dossierGeo.dispose();

  // ---- 7. Hinged Armored Map Cover / Briefing Hood (lid_pivot) ----
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.038 * S, 0.008 * S, 1, 2.8));
  for (const [hi, hx] of [[1, -L.lidW * 0.32], [2, L.lidW * 0.32]]) {
    const knuckle = makeMesh(`tbm_rear_hinge_${hi}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeRecessedPanel(
    L.lidW, L.lidH, L.lidD, L.borderW * 0.85, L.lidRecessDepth, 0.014 * S, { upAxis: '-y' }
  );
  const lidMesh = markNamedPart(makeMesh('tbm_armored_lid', lidGeo, matChassis));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5 - 0.016 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  mountSurfaceDecal('tbm_lid_top_stencil', lidMesh, matLidStencil, [L.lidW * 0.66, L.lidD * 0.34], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, L.lidD * 0.82, 0.005 * S, 1, 2.8));
  for (const [ri, rx] of [[1, -L.lidW * 0.38], [2, L.lidW * 0.38]]) {
    const rib = makeMesh(`tbm_lid_rib_${ri}`, lidRibGeo, matFrame);
    rib.position.set(rx, L.lidH + 0.005 * S, L.lidD * 0.5 - 0.016 * S);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.022 * S, 0.028 * S, 0.007 * S, 1, 2.8));
  const lidHandle = makeMesh('tbm_lid_handle', lidHandleGeo, matBrass);
  lidHandle.position.set(0, L.lidH * 0.52, L.lidD - 0.006 * S);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const innerScreenGeo = makeRoundedBox(L.lidW * 0.72, 0.010 * S, L.lidD * 0.54, 0.003 * S, 1, 2.5);
  const innerScreen = markNamedPart(makeMesh('tbm_lid_briefing_panel', innerScreenGeo, matFrame));
  innerScreen.position.set(0, L.lidRecessDepth - 0.005 * S, L.lidD * 0.48 - 0.016 * S);
  lidOffset.add(innerScreen);
  innerScreenGeo.dispose();

  mountSurfaceDecal('tbm_lid_briefing_decal', innerScreen, matBriefingDecal, [L.lidW * 0.68, L.lidD * 0.48], {
    face: '-y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const lampBarGeo = makeRoundedBox(L.lidW * 0.58, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  const lampBar = markNamedPart(makeMesh('tbm_lid_map_lamp', lampBarGeo, matEmissive, false));
  lampBar.position.set(0, 0.014 * S, L.lidD - L.borderW * 0.92 - 0.024 * S);
  lidOffset.add(lampBar);
  lampBarGeo.dispose();

  rivetGeo.dispose();

  // ---- 8. Standard Sockets & Colliders ----
  addSocket('interior_socket', animGroup, [0, L.mapGlassTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.tableW * 0.5 - L.borderW * 0.5, L.tableTopY, L.tableD * 0.25], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.tableW * 0.5 + L.borderW * 0.5, L.tableTopY, L.tableD * 0.25], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.lidD * 0.5 - 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([chassisMesh, shelfMesh], {
    name: 'col_tbm_table_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_tbm_armored_lid',
    type: 'box',
    parentNode: lidOffset,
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