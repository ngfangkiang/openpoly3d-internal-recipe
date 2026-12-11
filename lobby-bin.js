// Asset: lobby_bin | Pack: interior | OpenPoly3D V1.0 Recipe
// Stylized architectural lobby waste & recycling bin with hinged top canopy, push-flap chute, recessed pebble top tray, and optional side bottle-sorter module.
export const meta = {
  id: 'lobby_bin',
  name: 'Lobby Waste & Recycling Bin',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'waste_disposal', 'customizable_colorway'],
  sceneTags: ['lobby', 'bin', 'trash', 'recycling', 'hotel', 'office', 'interior', 'fixture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside main bin cavity for removable liner or waste props',
    top_stack: 'Top center of hinged canopy hood for small trays or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hotel_walnut_brass',
      options: ['hotel_walnut_brass', 'modern_brushed_steel', 'eco_sage_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.74,
      max: 1.06,
      step: 0.04
    },
    hasSideSorter: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopTray: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Grand Hotel Lobby Bin',
      values: {
        colorway: 'hotel_walnut_brass',
        accentColor: '',
        binHeight: 0.88,
        hasSideSorter: true,
        hasTopTray: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Minimalist Bin',
      values: {
        colorway: 'modern_brushed_steel',
        accentColor: '',
        binHeight: 0.74,
        hasSideSorter: false,
        hasTopTray: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Executive Dual Bin',
      values: {
        colorway: 'eco_sage_oak',
        accentColor: '',
        binHeight: 1.06,
        hasSideSorter: true,
        hasTopTray: true,
        openAmount: 0.65,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Evening Illuminated Bin',
      values: {
        colorway: 'modern_brushed_steel',
        accentColor: '#00E5FF',
        binHeight: 0.92,
        hasSideSorter: true,
        hasTopTray: false,
        openAmount: 0.35,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Classic Single Ashtray Bin',
      values: {
        colorway: 'hotel_walnut_brass',
        accentColor: '#FF9E2C',
        binHeight: 0.84,
        hasSideSorter: false,
        hasTopTray: true,
        openAmount: 0.0,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'lobby_lounge_chair',
    'reception_front_desk',
    'indoor_planter_pot',
    'standing_wayfinding_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hotel_walnut_brass', 'modern_brushed_steel', 'eco_sage_oak'], 'hotel_walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.74, 1.06, 0.88);
  const hasSideSorter = options.hasSideSorter !== undefined ? Boolean(options.hasSideSorter) : true;
  const hasTopTray = options.hasTopTray !== undefined ? Boolean(options.hasTopTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasSideSorter, hasTopTray, openAmount, nightMode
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
    hotel_walnut_brass: {
      body: '#4A3628',
      slat: '#7E5434',
      trim: '#D4A24C',
      dark: '#2D3138',
      steel: '#B4BFC9',
      sorter: '#2E6F52',
      sand: '#D8C9B0',
      glow: '#FF9E2C'
    },
    modern_brushed_steel: {
      body: '#565E6A',
      slat: '#8A95A3',
      trim: '#C8D2DC',
      dark: '#252930',
      steel: '#BCC6D1',
      sorter: '#2F6FD6',
      sand: '#C6CCD4',
      glow: '#00E5FF'
    },
    eco_sage_oak: {
      body: '#4F6658',
      slat: '#A67E53',
      trim: '#C9A86A',
      dark: '#2F3633',
      steel: '#B5C0C7',
      sorter: '#3B8C5A',
      sand: '#D9C7A3',
      glow: '#6BE585'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hotel_walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = binHeight / 0.88;
  const footH = 0.022 * S;
  const plinthH = 0.058 * S;
  const bodyW = 0.44 * S;
  const bodyD = 0.36 * S;
  const hoodH = 0.22 * S;
  const trayH = hasTopTray ? 0.038 * S : 0.026 * S;
  const bodyH = Math.max(0.46 * S, binHeight - footH - plinthH - hoodH - trayH);
  const bodyBotY = footH + plinthH;
  const bodyTopY = bodyBotY + bodyH;
  const wallT = 0.036 * S;
  const sorterW = 0.24 * S;
  const sorterD = 0.28 * S;
  const sorterH = bodyH * 0.84;
  const sorterGap = 0.014 * S;
  const hoodTopLocalY = hoodH + trayH;

  const L = strictLayout({
    S, binHeight, footH, plinthH, bodyW, bodyD, bodyH, hoodH, trayH,
    bodyBotY, bodyTopY, wallT, sorterW, sorterD, sorterH, sorterGap, hoodTopLocalY,
    hasSideSorter, hasTopTray
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.72, metalness: 0.04, microKind: 'panel_lines'
  });
  const matSlat = makeMat('mat_bin_slat', 'wood_natural', {
    color: pal.slat, roughness: 0.70, metalness: 0.02, microKind: 'wood'
  });
  const matTrim = makeMat('mat_bin_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_bin_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.46, metalness: 0.40, hdrMetalness: 0.76
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: '#22252B', roughness: 0.88, metalness: 0.0, microKind: 'rubber'
  });
  const matSorter = makeMat('mat_bin_sorter', 'cloth_accent', {
    color: pal.sorter, roughness: 0.52, metalness: 0.08
  });
  const matSand = makeMat('mat_bin_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.88, metalness: 0.0, microKind: 'stone'
  });
  const matCup = makeMat('mat_bin_cup', 'secondary_trim', {
    color: '#F3EEE4', roughness: 0.76, metalness: 0.0
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hotel_walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_slat) matByName.mat_bin_slat.color.set(p.slat);
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_dark) matByName.mat_bin_dark.color.set(p.dark);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_sorter) matByName.mat_bin_sorter.color.set(p.sorter);
    if (matByName.mat_bin_sand) matByName.mat_bin_sand.color.set(p.sand);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(gHex);
      setDayEmissive(matByName.mat_bin_led, gHex, 0.22);
      setNightEmissive(matByName.mat_bin_led, gHex, 1.40);
    }
  });

  // 1. Plinth & Leveling Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, 0.008 * S], [0.019 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`bin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.055 * S), 0, sz * (L.bodyD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.034 * S, L.plinthH + 0.012 * S, L.bodyD - 0.034 * S, 0.010 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('bin_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + (L.plinthH + 0.012 * S) * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthLedGeo = makeRoundedBox(L.bodyW * 0.62, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const plinthLed = makeMesh('bin_plinth_led', plinthLedGeo, matLed, false);
  plinthLed.position.set(0, L.footH + L.plinthH * 0.38, (L.bodyD - 0.034 * S) * 0.5 + 0.003 * S);
  animGroup.add(plinthLed);
  plinthLedGeo.dispose();

  // 2. Main Hollow Bin Body & Inner Liner
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.bodyH * 0.80, 0.014 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const innerW = L.bodyW - L.wallT * 2 - 0.016 * S;
  const innerD = L.bodyD - L.wallT * 2 - 0.016 * S;
  const linerGeo = makeRecessedPanel(innerW, L.bodyH * 0.72, innerD, 0.014 * S, L.bodyH * 0.66, 0.006 * S, { upAxis: '+y' });
  const linerMesh = markNamedPart(makeMesh('bin_inner_liner', linerGeo, matSteel));
  linerMesh.position.set(0, L.bodyBotY + L.bodyH * 0.58, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const bagLoopPts = [
    [-innerW * 0.48, 0, -innerD * 0.48],
    [innerW * 0.48, 0, -innerD * 0.48],
    [innerW * 0.48, 0, innerD * 0.48],
    [-innerW * 0.48, 0, innerD * 0.48]
  ];
  const bagRimGeo = makeTaperedTube(bagLoopPts, 0.011 * S, 24, 8, { closed: true, profile: 'round' });
  const bagRim = makeMesh('bin_liner_bag_rim', bagRimGeo, matRubber);
  bagRim.position.set(0, L.bodyTopY - 0.022 * S, 0);
  animGroup.add(bagRim);
  bagRimGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.036 * S, 0.095 * S], [0.039 * S, 0.102 * S], [0.032 * S, 0.102 * S], [0.030 * S, 0.090 * S], [0, 0.090 * S]
  ], 10);
  const cupMesh = makeMesh('bin_interior_cup', cupGeo, matCup);
  cupMesh.position.set(-0.045 * S, L.bodyBotY + L.bodyH * 0.28, 0.025 * S);
  cupMesh.rotation.set(0.18, 0.4, -0.25);
  const paperMesh = makeMesh('bin_interior_paper', makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.2, seed: 11 }), matCup);
  paperMesh.position.set(0.055 * S, L.bodyBotY + L.bodyH * 0.29, -0.02 * S);
  animGroup.add(cupMesh, paperMesh);
  cupGeo.dispose();

  // 3. Front Architectural Slats & Waste Plaque
  const frontInlayGeo = makeRoundedBox(L.bodyW - 0.076 * S, L.bodyH * 0.64, 0.018 * S, 0.006 * S, 1, 2.5);
  const frontInlay = markNamedPart(makeMesh('bin_front_inlay', frontInlayGeo, matDark));
  frontInlay.position.set(0, L.bodyBotY + L.bodyH * 0.38, L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(frontInlay);
  frontInlayGeo.dispose();

  const slatCount = 5;
  const slatSpan = L.bodyW - 0.13 * S;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.bodyH * 0.58, 0.016 * S, 0.005 * S, 1, 2.5));
  for (let i = 0; i < slatCount; i++) {
    const t = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
    const slat = makeMesh(`bin_front_slat_${i + 1}`, slatGeo, matSlat);
    slat.position.set(t * slatSpan, L.bodyBotY + L.bodyH * 0.38, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const plaqueW = L.bodyW * 0.54;
  const plaqueH = 0.095 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.016 * S, 0.005 * S, 1, 2.6));
  const frontPlaque = markNamedPart(makeMesh('bin_front_plaque', plaqueGeo, matTrim));
  frontPlaque.position.set(0, L.bodyBotY + L.bodyH * 0.82, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matWasteDecal = makeCanvasDecal('mat_bin_waste_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F4F6F8';
    ctx2d.fillRect(36, 46, 30, 38);
    ctx2d.fillRect(30, 36, 42, 7);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WASTE', 92, h * 0.52, w - 110);
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.20, transparent: false });
  mountSurfaceDecal('bin_waste_label', frontPlaque, matWasteDecal, [plaqueW * 0.86, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Side Corner Pilasters, Rivets & Rear Service Panel
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.bodyH - 0.024 * S, L.bodyD * 0.62, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pilaster = makeMesh(`bin_side_bumper_${tag}`, pilasterGeo, matTrim);
    pilaster.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), L.bodyBotY + L.bodyH * 0.5, 0);
    animGroup.add(pilaster);
    for (const [ri, ry] of [[1, 0.22], [2, 0.78]]) {
      const riv = makeMesh(`bin_side_rivet_${tag}_${ri}`, rivetGeo, matSteel);
      riv.position.set(sx * (L.bodyW * 0.5 + 0.014 * S), L.bodyBotY + L.bodyH * ry, L.bodyD * 0.22);
      animGroup.add(riv);
    }
  }
  pilasterGeo.dispose();
  rivetGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.bodyW - 0.08 * S, L.bodyH * 0.76, 0.026 * S, 0.024 * S, 0.012 * S, 0.006 * S);
  const rearPanel = markNamedPart(makeMesh('bin_rear_service_panel', rearPanelGeo, matDark));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.bodyBotY + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const ventGeo = makeRoundedBox(L.bodyW - 0.16 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (let v = 0; v < 3; v++) {
    const vent = makeMesh(`bin_rear_vent_${v + 1}`, ventGeo, matSteel);
    vent.position.set(0, L.bodyBotY + L.bodyH * (0.28 + v * 0.08), -L.bodyD * 0.5 - 0.012 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const lockGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.010 * S], [0.011 * S, 0.015 * S], [0, 0.015 * S]], 10);
  const rearLock = makeMesh('bin_rear_cam_lock', lockGeo, matTrim);
  rearLock.rotation.x = -Math.PI / 2;
  rearLock.position.set(0, L.bodyBotY + L.bodyH * 0.74, -L.bodyD * 0.5 - 0.010 * S);
  animGroup.add(rearLock);
  lockGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.028 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`bin_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(sx * (L.bodyW * 0.28), L.bodyTopY, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 5. Hinged Top Canopy Hood (Zeroed Rest Pose at Upper-Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bodyTopY, -L.bodyD * 0.5 + 0.020 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });
  const hoodZ = L.bodyD * 0.5 - 0.020 * S;

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.018 * S, 0.028 * S, L.bodyD + 0.018 * S, 0.010 * S, 2, smooth));
  const collarMesh = markNamedPart(makeMesh('bin_hood_collar', collarGeo, matTrim));
  collarMesh.position.set(0, 0.014 * S, hoodZ);
  lidOffset.add(collarMesh);
  collarGeo.dispose();

  const hoodBodyGeo = makeRoundedBox(L.bodyW - 0.012 * S, L.hoodH - 0.022 * S, L.bodyD - 0.012 * S, 0.024 * S, 2, smooth, 0.92);
  const hoodBody = markNamedPart(makeMesh('bin_hood_body', hoodBodyGeo, matBody));
  hoodBody.position.set(0, 0.022 * S + (L.hoodH - 0.022 * S) * 0.5, hoodZ);
  lidOffset.add(hoodBody);
  hoodBodyGeo.dispose();

  const chuteW = L.bodyW * 0.66;
  const chuteH = L.hoodH * 0.56;
  const chuteFrameGeo = makeRecessedPanel(chuteW, chuteH, 0.036 * S, 0.020 * S, 0.022 * S, 0.008 * S);
  const chuteFrame = markNamedPart(makeMesh('bin_chute_frame', chuteFrameGeo, matDark));
  chuteFrame.position.set(0, L.hoodH * 0.52, hoodZ + (L.bodyD - 0.012 * S) * 0.5 + 0.002 * S);
  lidOffset.add(chuteFrame);
  chuteFrameGeo.dispose();

  const statusLedGeo = makeRoundedBox(chuteW * 0.72, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const statusLed = makeMesh('bin_chute_status_led', statusLedGeo, matLed, false);
  statusLed.position.set(0, L.hoodH * 0.87, hoodZ + (L.bodyD - 0.012 * S) * 0.5 + 0.006 * S);
  lidOffset.add(statusLed);
  statusLedGeo.dispose();

  // Articulated Push-Flap inside Chute Frame
  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', lidOffset, [
    0,
    L.hoodH * 0.52 + chuteH * 0.34,
    hoodZ + (L.bodyD - 0.012 * S) * 0.5 + 0.012 * S
  ], {
    role: 'push_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: 0
  }));
  const flapW = chuteW - 0.052 * S;
  const flapH = chuteH - 0.048 * S;
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW, flapH, 0.014 * S, 0.005 * S, 1, 2.6));
  const flapMesh = markNamedPart(makeMesh('bin_push_flap', flapGeo, matSteel));
  flapMesh.position.set(0, -flapH * 0.5, 0);
  flapPivot.add(flapMesh);
  flapGeo.dispose();

  const flapLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW * 0.58, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const flapLip = makeMesh('bin_push_flap_lip', flapLipGeo, matTrim);
  flapLip.position.set(0, -flapH + 0.018 * S, 0.008 * S);
  flapPivot.add(flapLip);
  flapLipGeo.dispose();

  const matPushDecal = makeCanvasDecal('mat_bin_push_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2C333D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.52, w - 24);
  }, { width: 160, height: 64, roughness: 0.36, metalness: 0.25, transparent: false });
  mountSurfaceDecal('bin_push_label', flapMesh, matPushDecal, [flapW * 0.62, flapH * 0.42], {
    face: '+z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: flapPivot
  });

  // 6. Conditional Top Assembly: Hotel Ashtray/Pebble Dish vs Sleek Crown Cap
  if (hasTopTray) {
    const trayW = L.bodyW * 0.78;
    const trayD = L.bodyD * 0.74;
    const trayGeo = makeRecessedPanel(trayW, L.trayH + 0.010 * S, trayD, 0.022 * S, L.trayH * 0.68, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('bin_top_tray', trayGeo, matTrim));
    trayMesh.position.set(0, L.hoodH + L.trayH * 0.42, hoodZ);
    lidOffset.add(trayMesh);
    trayGeo.dispose();

    const sandBedGeo = makeRoundedBox(trayW - 0.052 * S, 0.012 * S, trayD - 0.052 * S, 0.004 * S, 1, 2.2);
    const sandBed = makeMesh('bin_top_sand_bed', sandBedGeo, matSand);
    sandBed.position.set(0, L.hoodH + L.trayH * 0.26, hoodZ);
    lidOffset.add(sandBed);
    sandBedGeo.dispose();

    const rPebble = 0.018 * S;
    for (const [pi, px, pz, sy] of [[1, -0.055, -0.02, 0.58], [2, 0.045, 0.025, 0.52], [3, 0.005, -0.04, 0.64]]) {
      const peb = makeMesh(`bin_top_pebble_${pi}`, makeSmoothBlob(rPebble, {
        wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.5, scaleX: 1.2, scaleY: sy, scaleZ: 0.95, seed: 20 + pi
      }), matDark);
      peb.position.set(px * S, L.hoodH + L.trayH * 0.42, hoodZ + pz * S);
      lidOffset.add(peb);
    }
  } else {
    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.74, L.trayH + 0.008 * S, L.bodyD * 0.72, 0.012 * S, 2, smooth, 0.86));
    const crownMesh = markNamedPart(makeMesh('bin_hood_crown_cap', crownGeo, matTrim));
    crownMesh.position.set(0, L.hoodH + L.trayH * 0.36, hoodZ);
    lidOffset.add(crownMesh);
    crownGeo.dispose();
  }

  // 7. Conditional Side Recycling Sorter Caddy (Macro Asymmetric Focal Module)
  if (hasSideSorter) {
    const sxCenter = L.bodyW * 0.5 + L.sorterGap + L.sorterW * 0.5;
    const sorterPlinthGeo = makeRoundedBox(L.sorterW - 0.024 * S, L.plinthH + 0.010 * S, L.sorterD - 0.024 * S, 0.008 * S, 1, smooth);
    const sorterPlinth = makeMesh('sorter_plinth', sorterPlinthGeo, matDark);
    sorterPlinth.position.set(sxCenter, L.footH + (L.plinthH + 0.010 * S) * 0.5, 0);
    animGroup.add(sorterPlinth);
    sorterPlinthGeo.dispose();

    const sFootGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.020 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 8);
    for (const sz of [-1, 1]) {
      const sf = makeMesh(`sorter_foot_${sz > 0 ? 'f' : 'b'}`, sFootGeo, matRubber);
      sf.position.set(sxCenter + L.sorterW * 0.24, 0, sz * (L.sorterD * 0.34));
      animGroup.add(sf);
    }
    sFootGeo.dispose();

    const sorterBodyGeo = makeRoundedBox(L.sorterW, L.sorterH, L.sorterD, 0.016 * S, 2, smooth);
    const sorterBody = markNamedPart(makeMesh('sorter_body', sorterBodyGeo, matBody));
    sorterBody.position.set(sxCenter, L.bodyBotY + L.sorterH * 0.5, 0);
    animGroup.add(sorterBody);
    sorterBodyGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sorterGap + 0.044 * S, 0.036 * S, L.sorterD * 0.56, 0.006 * S, 1, 2.5));
    for (const [bi, by] of [[1, 0.22], [2, 0.78]]) {
      const bridge = makeMesh(`sorter_bridge_${bi}`, bridgeGeo, matTrim);
      bridge.position.set(L.bodyW * 0.5 + L.sorterGap * 0.5, L.bodyBotY + L.sorterH * by, 0);
      animGroup.add(bridge);
    }
    bridgeGeo.dispose();

    const sorterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sorterW + 0.014 * S, 0.034 * S, L.sorterD + 0.014 * S, 0.010 * S, 2, smooth));
    const sorterCap = markNamedPart(makeMesh('sorter_top_cap', sorterCapGeo, matSorter));
    sorterCap.position.set(sxCenter, L.bodyBotY + L.sorterH + 0.012 * S, 0);
    animGroup.add(sorterCap);
    sorterCapGeo.dispose();

    const rBottle = 0.056 * S;
    const bottleRing = makeMesh('sorter_bottle_bezel', new THREE.TorusGeometry(rBottle, 0.013 * S, 8, 18), matTrim);
    bottleRing.rotation.x = Math.PI / 2;
    bottleRing.position.set(sxCenter, L.bodyBotY + L.sorterH + 0.030 * S, 0);
    const bottleWell = makeMesh('sorter_bottle_well', new THREE.CylinderGeometry(rBottle - 0.006 * S, rBottle - 0.006 * S, 0.022 * S, 14), matRubber);
    bottleWell.position.set(sxCenter, L.bodyBotY + L.sorterH + 0.020 * S, 0);
    animGroup.add(bottleRing, bottleWell);

    const sPlaqueW = L.sorterW * 0.74;
    const sPlaqueH = 0.14 * S;
    const sPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(sPlaqueW, sPlaqueH, 0.014 * S, 0.005 * S, 1, 2.5));
    const sorterPlaque = markNamedPart(makeMesh('sorter_front_plaque', sPlaqueGeo, matSorter));
    sorterPlaque.position.set(sxCenter, L.bodyBotY + L.sorterH * 0.62, L.sorterD * 0.5 + 0.004 * S);
    animGroup.add(sorterPlaque);
    sPlaqueGeo.dispose();

    const matRecycleDecal = makeCanvasDecal('mat_bin_recycle_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E3D2F';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#7CE8A5';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 22);
      ctx2d.lineTo(w * 0.78, 74);
      ctx2d.lineTo(w * 0.22, 74);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = '#F2FFF6';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('RECYCLE', w * 0.5, h - 28, w - 20);
    }, { width: 160, height: 140, roughness: 0.36, metalness: 0.12, transparent: false });
    mountSurfaceDecal('sorter_recycle_label', sorterPlaque, matRecycleDecal, [sPlaqueW * 0.84, sPlaqueH * 0.82], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const sRearGeo = makeRecessedPanel(L.sorterW - 0.048 * S, L.sorterH * 0.68, 0.020 * S, 0.016 * S, 0.010 * S, 0.005 * S);
    const sorterRear = makeMesh('sorter_rear_panel', sRearGeo, matDark);
    sorterRear.rotation.y = Math.PI;
    sorterRear.position.set(sxCenter, L.bodyBotY + L.sorterH * 0.50, -L.sorterD * 0.5 - 0.006 * S);
    animGroup.add(sorterRear);
    sRearGeo.dispose();
  }

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bodyBotY + L.bodyH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodTopLocalY, hoodZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_lobby_bin_main',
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