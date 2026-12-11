// Asset: laboratory_whiteboard | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Mobile double-sided tilting laboratory whiteboard with magnetic notes, marker tray, lower supply shelf, and overhead LED task bar.
// Rig: hinge_mechanism (zeroed board_pivot around X) | Budget: ~6.5k tris | 4-view polished.

export const meta = {
  id: 'laboratory_whiteboard',
  name: 'Laboratory Whiteboard',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tilting_board', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['laboratory', 'whiteboard', 'science', 'school_campus', 'clinical', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of lower lab supply shelf for spray bottles, beakers, or marker caddies',
    slot_1: 'Right side of the marker tray for clip-on erasers or lab timers',
    top_stack: 'Top center rail of the whiteboard frame for status indicators or clip lamps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'charcoal_lab', 'university_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.20,
      max: 1.75,
      step: 0.05
    },
    hasLightBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Lab Whiteboard',
      values: { colorway: 'clinical_white', accentColor: '', boardWidth: 1.48, hasLightBar: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Seminar Board',
      values: { colorway: 'university_oak', accentColor: '', boardWidth: 1.20, hasLightBar: false, tiltAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Research Station',
      values: { colorway: 'charcoal_lab', accentColor: '', boardWidth: 1.75, hasLightBar: true, tiltAmount: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift Illuminated',
      values: { colorway: 'charcoal_lab', accentColor: '#00E5FF', boardWidth: 1.48, hasLightBar: true, tiltAmount: 0.2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tilted Campus Easel',
      values: { colorway: 'university_oak', accentColor: '#FF9E2C', boardWidth: 1.60, hasLightBar: false, tiltAmount: -0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'laboratory_workbench',
    'microscope_station',
    'chemical_storage_cabinet',
    'rolling_lab_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'charcoal_lab', 'university_oak'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.20, 1.75, 1.48);
  const hasLightBar = options.hasLightBar !== undefined ? Boolean(options.hasLightBar) : true;
  const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasLightBar, tiltAmount, nightMode, scale: scaleVal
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
    clinical_white: {
      enamel: '#F5F8FC',
      frame: '#B8C4D0',
      stand: '#E2E8F0',
      rubber: '#2E343E',
      accent: '#2F6FD6',
      glow: '#00E5FF',
      shelf: '#CBD5E1'
    },
    charcoal_lab: {
      enamel: '#F2F5F9',
      frame: '#8F9BA8',
      stand: '#363E4A',
      rubber: '#1F242C',
      accent: '#3B8C5A',
      glow: '#00E5FF',
      shelf: '#475161'
    },
    university_oak: {
      enamel: '#FAF8F2',
      frame: '#C2CDD8',
      stand: '#8E623C',
      rubber: '#333842',
      accent: '#C93B4B',
      glow: '#FF9E2C',
      shelf: '#7A512F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 0.94 * S;
  const boardThick = 0.044 * S;
  const rWheel = 0.034 * S;
  const wheelW = 0.024 * S;
  const footBeamY = rWheel * 2 + 0.032 * S;
  const footBeamH = 0.044 * S;
  const footBeamW = 0.052 * S;
  const footBeamD = 0.58 * S;
  const uprightX = boardW * 0.5 + 0.056 * S;
  const uprightW = 0.044 * S;
  const boardPivotY = 1.26 * S;
  const crossbarY = 0.25 * S;
  const shelfW = boardW - 0.14 * S;
  const shelfD = 0.24 * S;
  const shelfH = 0.052 * S;
  const lightBarY = boardPivotY + boardH * 0.5 + 0.105 * S;
  const uprightTopY = hasLightBar ? lightBarY + 0.02 * S : boardPivotY + 0.055 * S;
  const trayW = boardW * 0.72;
  const trayH = 0.036 * S;
  const trayD = 0.072 * S;
  const rKnob = 0.034 * S;
  const rMarker = 0.009 * S;
  const rPin = 0.016 * S;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, boardW, boardH, boardThick, rWheel, wheelW,
    footBeamY, footBeamH, footBeamW, footBeamD,
    uprightX, uprightW, boardPivotY, crossbarY,
    shelfW, shelfD, shelfH, lightBarY, uprightTopY,
    trayW, trayH, trayD, rKnob, rMarker, rPin, smoothness
  });

  const isOak = colorway === 'university_oak';
  const matEnamel = makeMat('mat_wb_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.16, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.12
  });
  const matFrame = makeMat('mat_wb_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStand = makeMat('mat_wb_stand', isOak ? 'wood_natural' : 'secondary_trim', {
    color: pal.stand,
    roughness: isOak ? 0.72 : 0.42,
    metalness: isOak ? 0.02 : 0.22,
    microKind: isOak ? 'wood' : 'panel_lines'
  });
  const matShelf = makeMat('mat_wb_shelf', isOak ? 'wood_natural' : 'secondary_trim', {
    color: pal.shelf, roughness: isOak ? 0.74 : 0.46, metalness: isOak ? 0.02 : 0.18
  });
  const matRubber = makeMat('mat_wb_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_wb_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.40, metalness: 0.06
  });
  const matPaper = makeMat('mat_wb_paper', 'primary_surface', {
    color: '#FFFDF5', roughness: 0.86, metalness: 0.0
  });
  const matMarkerRed = makeMat('mat_wb_marker_red', 'cloth_accent', {
    color: '#D64045', roughness: 0.38, metalness: 0.05
  });
  const matMarkerBlue = makeMat('mat_wb_marker_blue', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.38, metalness: 0.05
  });
  const matMarkerGreen = makeMat('mat_wb_marker_green', 'cloth_accent', {
    color: '#2E8B57', roughness: 0.38, metalness: 0.05
  });
  const matGlow = makeMat('mat_wb_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wb_enamel) matByName.mat_wb_enamel.color.set(p.enamel);
    if (matByName.mat_wb_frame) matByName.mat_wb_frame.color.set(p.frame);
    if (matByName.mat_wb_stand) matByName.mat_wb_stand.color.set(p.stand);
    if (matByName.mat_wb_shelf) matByName.mat_wb_shelf.color.set(p.shelf);
    if (matByName.mat_wb_rubber) matByName.mat_wb_rubber.color.set(p.rubber);
    if (matByName.mat_wb_accent) matByName.mat_wb_accent.color.set(aHex);
    if (matByName.mat_wb_glow) {
      matByName.mat_wb_glow.color.set(gHex);
      setDayEmissive(matByName.mat_wb_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_wb_glow, gHex, 1.55);
    }
  });

  // ---- 1. Rolling H-Frame Stand, Casters & Lower Supply Shelf ----
  const footBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footBeamW, L.footBeamH, L.footBeamD, 0.012 * S, 2, L.smoothness));
  const uprightH = L.uprightTopY - L.footBeamY;
  const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW, uprightH, 0.044 * S, 0.010 * S, 2, L.smoothness));
  const capGeo = makeRoundedBox(L.uprightW + 0.008 * S, 0.018 * S, 0.052 * S, 0.006 * S, 1, 2.5);

  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.82, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.32],
    [L.rWheel, L.wheelW * 0.32],
    [L.rWheel * 0.82, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 14);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.56],
    [L.rWheel * 0.44, -L.wheelW * 0.56],
    [L.rWheel * 0.44, L.wheelW * 0.56],
    [0, L.wheelW * 0.56]
  ], 10);
  const forkGeo = makeRoundedBox(0.036 * S, 0.054 * S, 0.036 * S, 0.007 * S, 1, 2.4);
  const brakeGeo = makeRoundedBox(0.018 * S, 0.010 * S, 0.028 * S, 0.003 * S, 1, 2.4);

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const xPos = sgn * L.uprightX;

    const footBeam = markNamedPart(makeMesh(`stand_foot_${side}`, footBeamGeo, matStand));
    footBeam.position.set(xPos, L.footBeamY, 0);
    animGroup.add(footBeam);

    const upright = markNamedPart(makeMesh(`stand_upright_${side}`, uprightGeo, matStand));
    upright.position.set(xPos, L.footBeamY + uprightH * 0.5, 0);
    animGroup.add(upright);

    const topCap = makeMesh(`stand_cap_${side}`, capGeo, matRubber);
    topCap.position.set(xPos, L.uprightTopY + 0.006 * S, 0);
    animGroup.add(topCap);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const cz = sz * (L.footBeamD * 0.5 - 0.055 * S);

      const fork = makeMesh(`caster_fork_${side}_${zTag}`, forkGeo, matFrame);
      fork.position.set(xPos, L.rWheel + 0.034 * S, cz);
      animGroup.add(fork);

      const wheel = makeMesh(`caster_wheel_${side}_${zTag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(xPos, L.rWheel, cz);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${side}_${zTag}`, hubGeo, matFrame);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(xPos, L.rWheel, cz);
      animGroup.add(hub);

      const brake = makeMesh(`caster_brake_${side}_${zTag}`, brakeGeo, matAccent);
      brake.position.set(xPos, L.rWheel + 0.026 * S, cz + sz * 0.026 * S);
      brake.rotation.x = sz * 0.25;
      animGroup.add(brake);

      makeStrutBetween(
        `stand_gusset_${side}_${zTag}`,
        [xPos, L.footBeamY + 0.012 * S, sz * (L.footBeamD * 0.5 - 0.11 * S)],
        [xPos, L.footBeamY + 0.24 * S, 0],
        0.013 * S,
        matFrame,
        { parent: animGroup, embed: 0.016 * S }
      );
    }
  }
  footBeamGeo.dispose();
  uprightGeo.dispose();
  capGeo.dispose();
  wheelGeo.dispose();
  hubGeo.dispose();
  forkGeo.dispose();
  brakeGeo.dispose();

  // Lower horizontal structural crossbar + recessed lab supply shelf
  makeStrutBetween(
    'stand_crossbar_low',
    [-L.uprightX, L.crossbarY, 0],
    [L.uprightX, L.crossbarY, 0],
    0.019 * S,
    matStand,
    { parent: animGroup, embed: 0.018 * S }
  );

  const shelfGeo = makeRecessedPanel(L.shelfW, L.shelfH, L.shelfD, 0.016 * S, L.shelfH * 0.68, 0.008 * S, { upAxis: '+y' });
  const shelfMesh = markNamedPart(makeMesh('lab_supply_shelf', shelfGeo, matShelf));
  shelfMesh.position.set(0, L.crossbarY + L.shelfH * 0.5 - 0.006 * S, 0);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const shelfFloorY = L.crossbarY + L.shelfH * 0.32 - 0.006 * S;
  const bottleGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.036 * S, 0.012 * S],
    [0.036 * S, 0.105 * S],
    [0.016 * S, 0.142 * S],
    [0.016 * S, 0.168 * S],
    [0, 0.168 * S]
  ], 12);
  const sprayBottle = makeMesh('lab_cleaner_bottle', bottleGeo, matEnamel);
  sprayBottle.position.set(-L.shelfW * 0.32, shelfFloorY - 0.004 * S, 0.015 * S);
  animGroup.add(sprayBottle);
  bottleGeo.dispose();

  const sprayNozzle = makeMesh('lab_cleaner_nozzle', makeRoundedBox(0.022 * S, 0.026 * S, 0.056 * S, 0.006 * S, 1, 2.4), matAccent);
  sprayNozzle.position.set(-L.shelfW * 0.32, shelfFloorY + 0.172 * S, 0.028 * S);
  animGroup.add(sprayNozzle);

  const spareBox = makeMesh('lab_spare_marker_box', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.068 * S, 0.11 * S, 0.010 * S, 2, 2.5)), matStand);
  spareBox.position.set(L.shelfW * 0.28, shelfFloorY + 0.030 * S, -0.01 * S);
  spareBox.rotation.y = -0.06;
  animGroup.add(spareBox);

  const statusLed = makeMesh('stand_status_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
  statusLed.position.set(-L.uprightX, L.boardPivotY - 0.18 * S, 0.022 * S);
  animGroup.add(statusLed);

  // ---- 2. Articulated Double-Sided Rotating Whiteboard (`board_pivot`) ----
  const tiltRad = tiltAmount * 0.48;
  const boardPivot = markNamedPart(mountPivotAtLocal('board_pivot', animGroup, [0, L.boardPivotY, 0], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-180, 180] },
    defaultOpenRatio: tiltAmount
  }));
  const boardOffset = makeOffsetGroup(boardPivot, 'board_tilt_offset', { rot: [tiltRad, 0, 0] });

  const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardThick, 0.014 * S, 2, L.smoothness));
  const boardFrame = markNamedPart(makeMesh('whiteboard_frame', frameGeo, matFrame));
  boardOffset.add(boardFrame);
  frameGeo.dispose();

  const innerW = L.boardW - 0.068 * S;
  const innerH = L.boardH - 0.068 * S;
  const plateGeo = makeRoundedBox(innerW, innerH, 0.012 * S, 0.004 * S, 1, 2.4);

  const frontPlate = markNamedPart(makeMesh('whiteboard_face_front', plateGeo, matEnamel));
  frontPlate.position.set(0, 0, L.boardThick * 0.5 - 0.001 * S);
  boardOffset.add(frontPlate);

  const backPlate = markNamedPart(makeMesh('whiteboard_face_back', plateGeo, matEnamel));
  backPlate.position.set(0, 0, -(L.boardThick * 0.5 - 0.001 * S));
  boardOffset.add(backPlate);
  plateGeo.dispose();

  // Front laboratory formula & chart decal
  const matFrontDecal = makeCanvasDecal('mat_wb_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(47, 111, 214, 0.16)';
    ctx2d.lineWidth = 1;
    for (let x = 24; x < w; x += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 16); ctx2d.lineTo(x, h - 16); ctx2d.stroke();
    }
    for (let y = 24; y < h; y += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(16, y); ctx2d.lineTo(w - 16, y); ctx2d.stroke();
    }

    ctx2d.fillStyle = '#1E3A5F';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('LAB-04 // SYNTHESIS PROTOCOL', 28, 46, w - 56);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath(); ctx2d.moveTo(28, 58); ctx2d.lineTo(w - 28, 58); ctx2d.stroke();

    // Benzene / molecular hexagon diagram (left)
    const cx = 128, cy = 165, rHex = 46;
    ctx2d.strokeStyle = '#1F2937';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      const px = cx + Math.cos(a) * rHex;
      const py = cy + Math.sin(a) * rHex;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rHex * 0.56, 0, Math.PI * 2); ctx2d.stroke();

    ctx2d.strokeStyle = '#D64045';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx + rHex, cy); ctx2d.lineTo(cx + rHex + 46, cy);
    ctx2d.moveTo(cx + rHex + 34, cy - 10); ctx2d.lineTo(cx + rHex + 46, cy); ctx2d.lineTo(cx + rHex + 34, cy + 10);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D64045';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('H2O + CATALYST', 40, 245, 200);

    // Data curve plot (right)
    const gx = 280, gy = 250, gw = 196, gh = 140;
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(gx, gy - gh); ctx2d.lineTo(gx, gy); ctx2d.lineTo(gx + gw, gy);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2E8B57';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(gx + 6, gy - 12);
    ctx2d.bezierCurveTo(gx + 54, gy - 16, gx + 78, gy - 128, gx + 124, gy - 112);
    ctx2d.bezierCurveTo(gx + 154, gy - 102, gx + 172, gy - 44, gx + gw - 6, gy - 26);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2E8B57';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('PEAK YIELD 94.2%', gx + 34, gy - 122, 160);

    // Bottom checklist
    ctx2d.fillStyle = '#334155';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.fillText('[X] CALIBRATE SPECTROMETER   [X] TEMP 24.0C   [ ] RUN ASSAY #09', 28, 326, w - 56);
  }, { width: 512, height: 384, roughness: 0.22, metalness: 0.02 });

  mountSurfaceDecal('whiteboard_front_diagram', frontPlate, matFrontDecal, [innerW * 0.90, innerH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: boardOffset
  });

  // Rear calibration schedule & coordinate grid decal (ensures detailed back-3/4 view)
  const matBackDecal = makeCanvasDecal('mat_wb_back_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(100, 116, 139, 0.22)';
    ctx2d.lineWidth = 1.5;
    for (let x = 24; x < w; x += 28) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 66); ctx2d.lineTo(x, h - 24); ctx2d.stroke();
    }
    for (let y = 66; y < h - 20; y += 28) {
      ctx2d.beginPath(); ctx2d.moveTo(24, y); ctx2d.lineTo(w - 24, y); ctx2d.stroke();
    }

    ctx2d.fillStyle = '#334155';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SAFETY & CALIBRATION LOG', 28, 44, w - 56);

    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(28, 72, w - 56, h - 104);
    ctx2d.beginPath();
    ctx2d.moveTo(28, 122); ctx2d.lineTo(w - 28, 122);
    ctx2d.moveTo(28, 184); ctx2d.lineTo(w - 28, 184);
    ctx2d.moveTo(28, 246); ctx2d.lineTo(w - 28, 246);
    ctx2d.moveTo(190, 72); ctx2d.lineTo(190, h - 32);
    ctx2d.stroke();

    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.fillText('UNIT-01  CENTRIFUGE', 40, 104, 140);
    ctx2d.fillText('STATUS: PASS (0.01% DRIFT)', 204, 104, 270);
    ctx2d.fillText('UNIT-02  FUME HOOD', 40, 162, 140);
    ctx2d.fillText('AIRFLOW: 0.52 M/S NOMINAL', 204, 162, 270);
    ctx2d.fillText('UNIT-03  OPTIC BENCH', 40, 224, 140);
    ctx2d.fillText('LASER ALIGNMENT LOCKED', 204, 224, 270);
  }, { width: 512, height: 384, roughness: 0.22, metalness: 0.02 });

  mountSurfaceDecal('whiteboard_back_grid', backPlate, matBackDecal, [innerW * 0.90, innerH * 0.86], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: boardOffset
  });

  // 4 chunky protective rubber corner bumpers
  const bumperGeo = makeRoundedBox(0.064 * S, 0.064 * S, L.boardThick + 0.012 * S, 0.016 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bumper = makeMesh(`board_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.boardW * 0.5 - 0.018 * S), sy * (L.boardH * 0.5 - 0.018 * S), 0);
      boardOffset.add(bumper);
    }
  }
  bumperGeo.dispose();

  // Trunnion hinge shafts & knurled side lock handwheels bridging uprights to board
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.55, 0],
    [L.rKnob * 0.55, 0.016 * S],
    [L.rKnob, 0.020 * S],
    [L.rKnob, 0.042 * S],
    [L.rKnob * 0.72, 0.048 * S],
    [0, 0.048 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `trunnion_shaft_${side}`,
      [sgn * (L.boardW * 0.5 - 0.015 * S), 0, 0],
      [sgn * (L.uprightX + 0.010 * S), 0, 0],
      0.014 * S,
      matFrame,
      { parent: boardOffset, embed: 0.012 * S }
    );
    const knob = markNamedPart(makeMesh(`tilt_lock_knob_${side}`, knobGeo, matRubber));
    knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sgn * (L.uprightX + L.uprightW * 0.5 - 0.004 * S), L.boardPivotY, 0);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // Pinned magnetic lab notes + glossy magnet pins (asymmetric hero detail on +Z)
  const noteGeo = makeRoundedBox(0.145 * S, 0.185 * S, 0.005 * S, 0.002 * S, 1, 2.2);
  const pinGeo = makeLatheProfile([
    [0, 0],
    [L.rPin, 0],
    [L.rPin, 0.008 * S],
    [L.rPin * 0.65, 0.015 * S],
    [0, 0.016 * S]
  ], 10);
  const frontSurfaceZ = L.boardThick * 0.5 + 0.005 * S;

  const noteA = makeMesh('lab_note_sheet_1', noteGeo, matPaper);
  noteA.position.set(innerW * 0.36, innerH * 0.25, frontSurfaceZ + 0.003 * S);
  noteA.rotation.z = -0.045;
  boardOffset.add(noteA);

  const noteB = makeMesh('lab_note_sheet_2', noteGeo, matPaper);
  noteB.position.set(-innerW * 0.38, -innerH * 0.24, frontSurfaceZ + 0.003 * S);
  noteB.rotation.z = 0.055;
  boardOffset.add(noteB);
  noteGeo.dispose();

  const pinSpecs = [
    ['magnet_pin_1', innerW * 0.36, innerH * 0.25 + 0.072 * S, matAccent],
    ['magnet_pin_2', -innerW * 0.38, -innerH * 0.24 + 0.072 * S, matMarkerRed],
    ['magnet_pin_3', innerW * 0.36 - 0.08 * S, innerH * 0.38, matMarkerGreen]
  ];
  for (const [pName, px, py, pMat] of pinSpecs) {
    const pin = makeMesh(pName, pinGeo, pMat);
    pin.rotation.x = Math.PI * 0.5;
    pin.position.set(px, py, frontSurfaceZ + 0.005 * S);
    boardOffset.add(pin);
  }
  pinGeo.dispose();

  // Full-width recessed front marker tray + dry-erase markers + foam eraser
  const trayY = -L.boardH * 0.5 + 0.010 * S;
  const trayZ = L.boardThick * 0.5 + L.trayD * 0.5 - 0.008 * S;
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.009 * S, L.trayH * 0.65, 0.005 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('marker_tray', trayGeo, matFrame));
  trayMesh.position.set(0, trayY, trayZ);
  boardOffset.add(trayMesh);
  trayGeo.dispose();

  const trayFloorY = trayY - L.trayH * 0.5 + L.trayH * 0.35;
  const markerBodyGeo = makeLatheProfile([
    [0, -0.048 * S],
    [L.rMarker, -0.048 * S],
    [L.rMarker, 0.032 * S],
    [0, 0.032 * S]
  ], 10);
  const markerCapGeo = makeLatheProfile([
    [0, 0.030 * S],
    [L.rMarker * 1.12, 0.030 * S],
    [L.rMarker * 1.12, 0.064 * S],
    [L.rMarker * 0.85, 0.068 * S],
    [0, 0.068 * S]
  ], 10);

  const markerDefs = [
    ['marker_black', -0.24 * S, -0.008 * S, matRubber],
    ['marker_blue', -0.06 * S, 0.010 * S, matMarkerBlue],
    ['marker_red', 0.12 * S, -0.006 * S, matMarkerRed]
  ];
  for (const [mName, mx, mz, capMat] of markerDefs) {
    const yawJitter = (rand() - 0.5) * 0.08;
    const mBody = makeMesh(`${mName}_body`, markerBodyGeo, matEnamel);
    mBody.rotation.set(0, yawJitter, -Math.PI * 0.5);
    mBody.position.set(mx, trayFloorY + L.rMarker, trayZ + mz);
    boardOffset.add(mBody);

    const mCap = makeMesh(`${mName}_cap`, markerCapGeo, capMat);
    mCap.rotation.set(0, yawJitter, -Math.PI * 0.5);
    mCap.position.set(mx, trayFloorY + L.rMarker, trayZ + mz);
    boardOffset.add(mCap);
  }
  markerBodyGeo.dispose();
  markerCapGeo.dispose();

  const eraserBase = makeMesh('board_eraser_felt', makeRoundedBox(0.125 * S, 0.016 * S, 0.046 * S, 0.004 * S, 1, 2.4), matRubber);
  eraserBase.position.set(L.trayW * 0.34, trayFloorY + 0.008 * S, trayZ);
  const eraserGrip = makeMesh('board_eraser_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.022 * S, 0.042 * S, 0.008 * S, 2, 2.3)), matAccent);
  eraserGrip.position.set(L.trayW * 0.34, trayFloorY + 0.024 * S, trayZ);
  boardOffset.add(eraserBase, eraserGrip);

  // ---- 3. Optional Overhead Laboratory LED Task Light Bar (`hasLightBar`) ----
  if (hasLightBar) {
    const lightZ = 0.14 * S;
    const barW = L.boardW * 0.88;
    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      makeStrutBetween(
        `light_arm_rear_${side}`,
        [sgn * L.uprightX, L.lightBarY - 0.015 * S, 0],
        [sgn * (barW * 0.46), L.lightBarY, lightZ],
        0.012 * S,
        matFrame,
        { parent: animGroup, embed: 0.016 * S }
      );
    }

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.036 * S, 0.068 * S, 0.010 * S, 2, 2.5));
    const lightHood = markNamedPart(makeMesh('overhead_light_hood', hoodGeo, matStand));
    lightHood.position.set(0, L.lightBarY, lightZ);
    lightHood.rotation.x = 0.22;
    animGroup.add(lightHood);
    hoodGeo.dispose();

    const diffuserGeo = makeRoundedBox(barW - 0.05 * S, 0.012 * S, 0.042 * S, 0.004 * S, 1, 2.4);
    const lightDiffuser = makeMesh('overhead_light_diffuser', diffuserGeo, matGlow, false);
    lightDiffuser.position.set(0, L.lightBarY - 0.015 * S, lightZ - 0.004 * S);
    lightDiffuser.rotation.x = 0.22;
    animGroup.add(lightDiffuser);
    diffuserGeo.dispose();
  }

  // ---- 4. Sockets & Analytical Physics Collider ----
  addSocket('tabletop_center', animGroup, [0, shelfFloorY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', boardOffset, [L.trayW * 0.34, trayFloorY + 0.036 * S, trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasLightBar ? L.lightBarY + 0.022 * S : L.boardPivotY + L.boardH * 0.5 + 0.01 * S, hasLightBar ? 0.14 * S : 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_laboratory_whiteboard',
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