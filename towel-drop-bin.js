// Asset: towel_drop_bin | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'towel_drop_bin',
  name: 'Towel Drop Bin',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hinged_flap', 'locker_room_fixture', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'towel', 'bin', 'laundry', 'locker_room', 'spa', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow bin cavity for dropped towels or removable laundry liner',
    top_stack: 'Top tray deck on hinged hood for folded clean towels or sanitizer bottle',
    slot_1: 'Side utility mount on left cabinet panel for towel hook or spray holster'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_slate',
      options: ['studio_slate', 'spa_oak', 'locker_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasCleanTowelTray: {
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
      step: 0.1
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Slate Drop Bin',
      values: { colorway: 'studio_slate', accentColor: '', binWidth: 0.56, hasCleanTowelTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Locker Bin',
      values: { colorway: 'locker_crimson', accentColor: '', binWidth: 0.44, hasCleanTowelTray: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Spa Towel Station',
      values: { colorway: 'spa_oak', accentColor: '', binWidth: 0.72, hasCleanTowelTray: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'After-Hours Illuminated Bin',
      values: { colorway: 'studio_slate', accentColor: '#00E5FF', binWidth: 0.60, hasCleanTowelTray: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Oak Hamper',
      values: { colorway: 'spa_oak', accentColor: '#FF9E2C', binWidth: 0.64, hasCleanTowelTray: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gym_locker_bank',
    'locker_room_bench',
    'wall_sanitizer_dispenser',
    'gym_water_cooler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_slate', 'spa_oak', 'locker_crimson'], 'studio_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.44, 0.72, 0.56);
  const hasCleanTowelTray = options.hasCleanTowelTray !== undefined ? Boolean(options.hasCleanTowelTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasCleanTowelTray, openAmount, nightMode, scale: S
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
    studio_slate: {
      body: '#3C4450', trim: '#252A32', metal: '#B8C4D0',
      liner: '#566170', towelClean: '#EEF5FB', towelUsed: '#4A7FA8', glow: '#00E5FF'
    },
    spa_oak: {
      body: '#9C6B3F', trim: '#5A3A22', metal: '#D4A24C',
      liner: '#D6C7B2', towelClean: '#FFF6E5', towelUsed: '#6B8E78', glow: '#FF9E2C'
    },
    locker_crimson: {
      body: '#A83844', trim: '#2E333B', metal: '#C2CDD8',
      liner: '#48505C', towelClean: '#F2F6FA', towelUsed: '#5C6C80', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.024 * S;
  const plinthH = 0.062 * S;
  const bodyH = 0.82 * S;
  const binW = binWidth * S;
  const binD = 0.50 * S;
  const wallT = 0.044 * S;
  const lidRimH = 0.038 * S;
  const hoodH = 0.19 * S;
  const hoodTopD = binD * 0.62;
  const lidHingeY = footH + plinthH + bodyH;
  const lidHingeZ = -binD * 0.5 + 0.026 * S;
  const chuteW = binW - wallT * 2.4;
  const chuteH = hoodH - 0.036 * S;
  const trayH = 0.056 * S;

  const L = strictLayout({
    S, footH, plinthH, bodyH, binW, binD, wallT,
    lidRimH, hoodH, hoodTopD, lidHingeY, lidHingeZ,
    chuteW, chuteH, trayH,
    smoothness: roleProfile.smoothness || 2.45
  });

  const isOak = colorway === 'spa_oak';
  const matBody = makeMat('mat_bin_body', isOak ? 'wood_natural' : 'primary_surface', {
    color: pal.body,
    roughness: isOak ? 0.70 : 0.46,
    metalness: isOak ? 0.02 : 0.08,
    microKind: isOak ? 'wood' : 'panel_lines'
  });
  const matTrim = makeMat('mat_bin_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_bin_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLiner = makeMat('mat_bin_liner', 'cloth_accent', {
    color: pal.liner,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matTowelClean = makeMat('mat_towel_clean', 'cloth_accent', {
    color: pal.towelClean,
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matTowelUsed = makeMat('mat_towel_used', 'cloth_accent', {
    color: pal.towelUsed,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_metal) matByName.mat_bin_metal.color.set(p.metal);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_towel_clean) matByName.mat_towel_clean.color.set(p.towelClean);
    if (matByName.mat_towel_used) matByName.mat_towel_used.color.set(p.towelUsed);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(gHex);
      setDayEmissive(matByName.mat_bin_led, gHex, 0.22);
      setNightEmissive(matByName.mat_bin_led, gHex, 1.45);
    }
  });

  // --- Base Plinth & Leveling Feet ---
  const plinthGeo = makeRoundedBox(L.binW - 0.032 * S, L.plinthH, L.binD - 0.032 * S, 0.012 * S, 2, L.smoothness);
  const plinthMesh = markNamedPart(makeMesh('bin_kick_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rFoot = 0.026 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 1.04, L.footH * 0.45],
    [rFoot * 0.78, L.footH * 0.72], [rFoot * 0.72, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`bin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.binW * 0.5 - 0.068 * S), 0, sz * (L.binD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // --- Main Hollow Bin Body ---
  const bodyGeo = makeRecessedPanel(L.binW, L.bodyH, L.binD, L.wallT, L.bodyH * 0.84, 0.016 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('towel_bin_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.plinthH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // --- Corner Bumpers & Hardware Rivets ---
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.bodyH - 0.024 * S, 0.034 * S, 0.010 * S, 2, 2.5));
  const rRivet = 0.0085 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * (L.binW * 0.5 - 0.006 * S);
      const bz = sz * (L.binD * 0.5 - 0.006 * S);
      const bumper = makeMesh(`bin_corner_bumper_${tag}`, bumperGeo, matTrim);
      bumper.position.set(bx, L.footH + L.plinthH + L.bodyH * 0.5, bz);
      animGroup.add(bumper);

      for (const [ri, ryFrac] of [[1, 0.14], [2, 0.86]]) {
        const rivet = makeMesh(`bin_rivet_${tag}_${ri}`, rivetGeo, matMetal);
        rivet.position.set(bx, L.footH + L.plinthH + L.bodyH * ryFrac, sz * (L.binD * 0.5 + 0.011 * S));
        animGroup.add(rivet);
      }
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  // --- Left & Right Side Recessed Panels & Carry Handles ---
  const sidePanelD = L.binD - 0.12 * S;
  const sidePanelH = L.bodyH * 0.64;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideGeo = makeRecessedPanel(0.022 * S, sidePanelH, sidePanelD, 0.026 * S, 0.012 * S, 0.006 * S, {
      upAxis: sgn > 0 ? '+x' : '-x'
    });
    const sidePanel = makeMesh(`bin_side_panel_${tag}`, sideGeo, matBody);
    sidePanel.position.set(sgn * (L.binW * 0.5 + 0.004 * S), L.footH + L.plinthH + L.bodyH * 0.48, 0);
    animGroup.add(sidePanel);
    sideGeo.dispose();

    const handleCupGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.052 * S, 0.15 * S, 0.008 * S, 1, 2.5));
    const handleCup = makeMesh(`bin_handle_cup_${tag}`, handleCupGeo, matTrim);
    const handleY = L.footH + L.plinthH + L.bodyH * 0.85;
    handleCup.position.set(sgn * (L.binW * 0.5 + 0.004 * S), handleY, 0);
    animGroup.add(handleCup);
    handleCupGeo.dispose();

    makeStrutBetween(
      `bin_handle_bar_${tag}`,
      [sgn * (L.binW * 0.5 + 0.016 * S), handleY, -0.052 * S],
      [sgn * (L.binW * 0.5 + 0.016 * S), handleY, 0.052 * S],
      0.009 * S, matMetal, { parent: animGroup, embed: 0.008 * S }
    );
  }

  // --- Rear Ventilation Louver Panel, Bumper & Hinge Knuckles (Back 3/4 Detail) ---
  const rearLouverW = L.binW * 0.66;
  const rearLouverH = L.bodyH * 0.44;
  const rearFrameGeo = makeRecessedPanel(rearLouverW, rearLouverH, 0.024 * S, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearFrame = markNamedPart(makeMesh('bin_rear_louver_frame', rearFrameGeo, matTrim));
  const rearCenterY = L.footH + L.plinthH + L.bodyH * 0.52;
  rearFrame.position.set(0, rearCenterY, -L.binD * 0.5 - 0.004 * S);
  animGroup.add(rearFrame);
  rearFrameGeo.dispose();

  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearLouverW - 0.064 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`bin_rear_louver_${i + 1}`, slatGeo, matMetal);
    const sy = rearCenterY + (1.5 - i) * (rearLouverH * 0.19);
    slat.position.set(0, sy, -L.binD * 0.5 - 0.009 * S);
    slat.rotation.x = 0.38;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const rearBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW - 0.09 * S, 0.036 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  const rearBumper = makeMesh('bin_rear_bumper', rearBumperGeo, matTrim);
  rearBumper.position.set(0, L.footH + L.plinthH + 0.095 * S, -L.binD * 0.5 - 0.008 * S);
  animGroup.add(rearBumper);
  rearBumperGeo.dispose();

  const rHinge = 0.015 * S;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.072 * S, 10);
  hingeGeo.rotateZ(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const hinge = makeMesh(`bin_rear_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    hinge.position.set(sgn * (L.binW * 0.30), L.lidHingeY, -L.binD * 0.5 - 0.004 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // --- Front Graphic Plaque & Status LED ---
  const plaqueW = Math.min(L.binW * 0.72, 0.42 * S);
  const plaqueH = 0.19 * S;
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.008 * S, 2, 2.5));
  const plaqueFrame = markNamedPart(makeMesh('bin_front_plaque_frame', plaqueFrameGeo, matTrim));
  mountOnBounds(plaqueFrame, bodyMesh, '+z', 0.004 * S, [0, L.bodyH * 0.16, 0], animGroup);
  plaqueFrameGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_towel_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4E0EC';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    // Stylized folded towel icon
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(46, 56, 86, 28);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.fillRect(46, 92, 86, 28);
    ctx2d.fillStyle = '#9BB8D3';
    ctx2d.fillRect(46, 128, 86, 24);
    ctx2d.strokeStyle = '#1E242D';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(89, 174);
    ctx2d.lineTo(89, 206);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(68, 184);
    ctx2d.lineTo(110, 184);
    ctx2d.lineTo(89, 212);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('USED', 164, 98, w - 196);
    ctx2d.fillStyle = '#B8D4E8';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.fillText('TOWELS', 164, 162, w - 196);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('bin_front_sign_decal', plaqueFrame, matSignDecal, [plaqueW * 0.90, plaqueH * 0.86], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW * 0.62, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const ledBezel = makeMesh('bin_led_bezel', ledBezelGeo, matTrim);
  mountOnBounds(ledBezel, bodyMesh, '+z', 0.004 * S, [0, L.bodyH * 0.38, 0], animGroup);
  ledBezelGeo.dispose();

  const ledBarGeo = makeRoundedBox(plaqueW * 0.48, 0.011 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('bin_status_led', ledBarGeo, matLed, false));
  mountOnBounds(ledBar, ledBezel, '+z', 0.002 * S, [0, 0, 0], animGroup);
  ledBarGeo.dispose();

  // --- Hollow Interior: Canvas Laundry Liner & Dropped Used Towels ---
  const innerW = L.binW - L.wallT * 2.15;
  const innerD = L.binD - L.wallT * 2.15;
  const linerCollarGeo = makeRecessedPanel(innerW, 0.095 * S, innerD, 0.018 * S, 0.088 * S, 0.006 * S, { upAxis: '+y' });
  const linerCollar = markNamedPart(makeMesh('bin_liner_collar', linerCollarGeo, matLiner));
  linerCollar.position.set(0, L.lidHingeY - 0.052 * S, 0);
  animGroup.add(linerCollar);
  linerCollarGeo.dispose();

  const interiorFloorY = L.footH + L.plinthH + L.bodyH * 0.22;
  for (let ti = 0; ti < 4; ti++) {
    const tGeo = makeSmoothBlob(Math.min(innerW, innerD) * (0.28 + 0.03 * (ti % 2)), {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8,
      scaleX: 1.15, scaleY: 0.56, scaleZ: 0.92, seed: 21 + ti * 7
    });
    const tMat = ti % 2 === 0 ? matTowelUsed : matTowelClean;
    const tMesh = makeMesh(`dropped_towel_${ti + 1}`, tGeo, tMat);
    const ox = ((ti % 2 === 0 ? -1 : 1) * innerW * 0.16) + (rand() - 0.5) * 0.02 * S;
    const oz = ((ti < 2 ? -1 : 1) * innerD * 0.14) + (rand() - 0.5) * 0.02 * S;
    tMesh.position.set(ox, interiorFloorY + ti * 0.075 * S, oz);
    tMesh.rotation.set((rand() - 0.5) * 0.14, ti * 0.9, (rand() - 0.5) * 0.14);
    animGroup.add(tMesh);
    tGeo.dispose();
  }

  // --- Hinged Top Service Lid & Angled Towel-Drop Chute Hood ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const lidCenterZ = L.binD * 0.5 - 0.026 * S;
  const lidW = L.binW + 0.016 * S;
  const lidD = L.binD + 0.016 * S;
  const rimBand = 0.052 * S;

  // Perimeter lid collar framing true hollow drop opening
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW, L.lidRimH, rimBand, 0.010 * S, 2, L.smoothness));
  const rimFront = makeMesh('bin_lid_rim_front', rimFBGeo, matTrim);
  rimFront.position.set(0, L.lidRimH * 0.5, lidCenterZ + lidD * 0.5 - rimBand * 0.5);
  const rimBack = makeMesh('bin_lid_rim_back', rimFBGeo, matTrim);
  rimBack.position.set(0, L.lidRimH * 0.5, lidCenterZ - lidD * 0.5 + rimBand * 0.5);
  lidOffset.add(rimFront, rimBack);
  rimFBGeo.dispose();

  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimBand, L.lidRimH, lidD - rimBand * 1.6, 0.010 * S, 2, L.smoothness));
  for (const sgn of [-1, 1]) {
    const rimSide = makeMesh(`bin_lid_rim_${sgn > 0 ? 'l' : 'r'}`, rimSideGeo, matTrim);
    rimSide.position.set(sgn * (lidW * 0.5 - rimBand * 0.5), L.lidRimH * 0.5, lidCenterZ);
    lidOffset.add(rimSide);
  }
  rimSideGeo.dispose();

  // Hood enclosure walls + flat top deck (open toward +Z for towel drop chute)
  const hoodWallT = 0.036 * S;
  const hoodBaseY = L.lidRimH - 0.008 * S;
  const hoodBackGeo = makeRoundedBox(L.binW, L.hoodH, hoodWallT, 0.010 * S, 2, L.smoothness);
  const hoodBack = markNamedPart(makeMesh('bin_hood_back', hoodBackGeo, matBody));
  hoodBack.position.set(0, hoodBaseY + L.hoodH * 0.5, lidCenterZ - L.binD * 0.5 + hoodWallT * 0.5 + 0.006 * S);
  lidOffset.add(hoodBack);
  hoodBackGeo.dispose();

  const hoodSideGeo = makeRoundedBox(hoodWallT, L.hoodH, L.binD - 0.024 * S, 0.010 * S, 2, L.smoothness);
  for (const sgn of [-1, 1]) {
    const hoodSide = makeMesh(`bin_hood_side_${sgn > 0 ? 'l' : 'r'}`, hoodSideGeo, matBody);
    hoodSide.position.set(sgn * (L.binW * 0.5 - hoodWallT * 0.5), hoodBaseY + L.hoodH * 0.5, lidCenterZ);
    lidOffset.add(hoodSide);
  }
  hoodSideGeo.dispose();

  const hoodRoofH = 0.034 * S;
  const hoodRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.012 * S, hoodRoofH, L.binD - 0.012 * S, 0.012 * S, 2, L.smoothness));
  const hoodRoof = markNamedPart(makeMesh('bin_hood_roof', hoodRoofGeo, matBody));
  const hoodTopY = hoodBaseY + L.hoodH + hoodRoofH * 0.5 - 0.006 * S;
  hoodRoof.position.set(0, hoodTopY, lidCenterZ);
  lidOffset.add(hoodRoof);
  hoodRoofGeo.dispose();

  // Front top brow trim above drop chute
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW + 0.024 * S, 0.026 * S, 0.028 * S, 0.007 * S, 1, 2.6));
  const browMesh = makeMesh('bin_chute_brow', browGeo, matMetal);
  browMesh.position.set(0, hoodBaseY + L.hoodH - 0.010 * S, lidCenterZ + L.binD * 0.5 - 0.012 * S);
  lidOffset.add(browMesh);
  browGeo.dispose();

  // --- Articulated Push-In Towel Drop Swing Flap ---
  const flapHingeY = hoodBaseY + L.hoodH - 0.018 * S;
  const flapHingeZ = lidCenterZ + L.binD * 0.5 - 0.032 * S;
  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', lidOffset, [0, flapHingeY, flapHingeZ], {
    role: 'drop_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 72] },
    defaultOpenRatio: openAmount
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [openAmount * 0.45, 0, 0] });

  const flapH = L.chuteH - 0.012 * S;
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW - 0.012 * S, flapH, 0.018 * S, 0.006 * S, 2, 2.5));
  const flapMesh = markNamedPart(makeMesh('bin_drop_flap', flapGeo, matMetal));
  flapMesh.position.set(0, -flapH * 0.5, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  const pushBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW * 0.62, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const pushBar = makeMesh('bin_flap_pushbar', pushBarGeo, matTrim);
  pushBar.position.set(0, -flapH * 0.72, 0.014 * S);
  flapOffset.add(pushBar);
  pushBarGeo.dispose();

  const matPushDecal = makeCanvasDecal('mat_flap_push_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.15 });
  mountSurfaceDecal('bin_flap_push_decal', flapMesh, matPushDecal, [L.chuteW * 0.42, 0.042 * S], {
    face: '+z',
    offsetUV: [0, 0.024 * S],
    surfaceOffset: 0.0035 * S,
    parent: flapOffset
  });

  // --- Structure Knob: Upper Clean Towel Tray + Rolled Towels + Side Hook ---
  const topDeckY = hoodTopY + hoodRoofH * 0.5;
  if (hasCleanTowelTray) {
    const trayW = L.binW * 0.88;
    const trayD = L.hoodTopD;
    const trayGeo = makeRecessedPanel(trayW, L.trayH, trayD, 0.022 * S, L.trayH * 0.68, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('bin_clean_towel_tray', trayGeo, matTrim));
    trayMesh.position.set(0, topDeckY + L.trayH * 0.5 - 0.004 * S, lidCenterZ - 0.02 * S);
    lidOffset.add(trayMesh);
    trayGeo.dispose();

    const rRoll = 0.048 * S;
    const rollLen = Math.min(trayW - 0.09 * S, 0.34 * S);
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5], [rRoll * 0.86, -rollLen * 0.5], [rRoll, -rollLen * 0.44],
      [rRoll * 1.02, 0], [rRoll, rollLen * 0.44], [rRoll * 0.86, rollLen * 0.5], [0, rollLen * 0.5]
    ], 14);
    rollGeo.rotateZ(Math.PI * 0.5);

    const trayFloorY = topDeckY + L.trayH * 0.34;
    const rollSpecs = [
      [1, 0, trayFloorY + rRoll, lidCenterZ - 0.02 * S - rRoll * 1.06, matTowelClean],
      [2, 0, trayFloorY + rRoll, lidCenterZ - 0.02 * S + rRoll * 1.06, matTowelClean],
      [3, 0, trayFloorY + rRoll + rRoll * Math.sqrt(3) * 0.96, lidCenterZ - 0.02 * S, matTowelUsed]
    ];
    for (const [ri, rx, ry, rz, rMat] of rollSpecs) {
      const roll = makeMesh(`clean_towel_roll_${ri}`, rollGeo, rMat);
      roll.position.set(rx, ry, rz);
      roll.rotation.y = (rand() - 0.5) * 0.06;
      lidOffset.add(roll);
    }
    rollGeo.dispose();

    // Side utility towel hook on +X panel
    const hookBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.075 * S, 0.044 * S, 0.005 * S, 1, 2.5));
    const hookBase = makeMesh('bin_side_hook_base', hookBaseGeo, matMetal);
    const hookY = L.footH + L.plinthH + L.bodyH * 0.64;
    hookBase.position.set(L.binW * 0.5 + 0.012 * S, hookY, 0.09 * S);
    animGroup.add(hookBase);
    hookBaseGeo.dispose();

    const hookArmGeo = makeTaperedTube([
      [L.binW * 0.5 + 0.014 * S, hookY - 0.010 * S, 0.09 * S],
      [L.binW * 0.5 + 0.056 * S, hookY - 0.018 * S, 0.09 * S],
      [L.binW * 0.5 + 0.064 * S, hookY + 0.018 * S, 0.09 * S]
    ], [0.009 * S, 0.008 * S, 0.007 * S], 10, 8, { capEnds: true });
    const hookArm = makeMesh('bin_side_hook_arm', hookArmGeo, matMetal);
    animGroup.add(hookArm);
    hookArmGeo.dispose();
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.footH + L.plinthH + L.bodyH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, hasCleanTowelTray ? topDeckY + L.trayH : topDeckY, lidCenterZ - 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.binW * 0.5 + 0.02 * S, L.footH + L.plinthH + L.bodyH * 0.64, 0.09 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_towel_bin_main',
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