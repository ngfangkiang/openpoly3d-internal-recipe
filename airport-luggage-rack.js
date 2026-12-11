// Asset: airport_luggage_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Multi-tier airport terminal luggage rack with sliding inspection tray, hinged retention bar, illuminated header sign, and optional luggage load.
export const meta = {
  id: 'airport_luggage_rack',
  name: 'Airport Luggage Rack',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'storage_rack',
    'openable_barrier',
    'surface_placement',
    'customizable_colorway'
  ],
  sceneTags: ['airport', 'luggage', 'rack', 'terminal', 'baggage', 'furniture', 'interior', 'travel', 'public'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Mid-tier luggage deck center for carry-on suitcases or bags',
    shelf_slot_1: 'Lower deck left bay for large checked suitcases',
    shelf_slot_2: 'Lower deck right bay for large checked suitcases',
    shelf_slot_3: 'Upper deck bay for cabin bags or backpacks',
    top_stack: 'Top header canopy deck for lightweight overflow items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terminal_steel',
      options: ['terminal_steel', 'aviation_navy', 'lounge_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.12,
      max: 1.84,
      step: 0.12
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasLuggageLoad: {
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
      label: 'Terminal Steel 3-Tier',
      values: { colorway: 'terminal_steel', accentColor: '', widthSpan: 1.48, shelfTiers: 3, hasLuggageLoad: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Gate 2-Tier',
      values: { colorway: 'aviation_navy', accentColor: '', widthSpan: 1.12, shelfTiers: 2, hasLuggageLoad: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Lounge Brass Rack',
      values: { colorway: 'lounge_brass', accentColor: '', widthSpan: 1.84, shelfTiers: 3, hasLuggageLoad: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Terminal Empty',
      values: { colorway: 'aviation_navy', accentColor: '#00E5FF', widthSpan: 1.48, shelfTiers: 3, hasLuggageLoad: false, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Loaded 2-Tier Express',
      values: { colorway: 'lounge_brass', accentColor: '#FF9E2C', widthSpan: 1.36, shelfTiers: 2, hasLuggageLoad: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'airport_baggage_trolley',
    'terminal_departure_board',
    'airport_lounge_bench',
    'hard_shell_suitcase_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terminal_steel', 'aviation_navy', 'lounge_brass'], 'terminal_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.12, 1.84, 1.48);
  const shelfTiers = clampInt(options.shelfTiers, 2, 3, 3);
  const hasLuggageLoad = options.hasLuggageLoad !== undefined ? Boolean(options.hasLuggageLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, widthSpan, shelfTiers, hasLuggageLoad, openAmount, nightMode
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
    terminal_steel: {
      frame: '#B8C4D0', dark: '#363D47', rubber: '#262B33', glass: '#8FD3F4',
      signBg: '#1D2C44', glow: '#00E5FF', bagA: '#C93B4B', bagB: '#2F6FD6', fabric: '#3B6E5C', leather: '#6B4423'
    },
    aviation_navy: {
      frame: '#334E73', dark: '#232B38', rubber: '#1F242B', glass: '#A2D9F7',
      signBg: '#142033', glow: '#FF9E2C', bagA: '#E07A38', bagB: '#4B82B8', fabric: '#4E5B6E', leather: '#5A3A22'
    },
    lounge_brass: {
      frame: '#CFA154', dark: '#3A342E', rubber: '#292623', glass: '#B8DCF0',
      signBg: '#2A221B', glow: '#FFD166', bagA: '#2D6A5B', bagB: '#9E3A42', fabric: '#6E5A47', leather: '#4D311B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terminal_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const rackW = widthSpan;
  const rackD = 0.64;
  const footH = 0.045;
  const baseDeckY = 0.16;
  const deckThick = 0.044;
  const midDeckY = 0.74;
  const upperDeckY = 1.30;
  const canopyY = shelfTiers === 3 ? 1.84 : 1.32;
  const canopyH = 0.14;
  const postInsetX = 0.055;
  const postInsetZ = 0.055;
  const postX = rackW * 0.5 - postInsetX;
  const postZ = rackD * 0.5 - postInsetZ;
  const rPost = 0.026;
  const rRail = 0.013;
  const baseDeckTopY = baseDeckY + deckThick * 0.5 + 0.006;
  const midDeckTopY = midDeckY + deckThick * 0.5 + 0.006;
  const upperDeckTopY = upperDeckY + deckThick * 0.5 + 0.006;
  const trayW = Math.min(0.62, rackW * 0.48);
  const trayH = 0.068;
  const trayD = 0.46;
  const trayStroke = 0.28;
  const barHingeY = midDeckTopY + 0.21;
  const barHingeZ = postZ + rPost + 0.012;

  const L = strictLayout({
    S, rackW, rackD, footH, baseDeckY, deckThick, midDeckY, upperDeckY,
    canopyY, canopyH, postInsetX, postInsetZ, postX, postZ, rPost, rRail,
    baseDeckTopY, midDeckTopY, upperDeckTopY, trayW, trayH, trayD, trayStroke,
    barHingeY, barHingeZ, shelfTiers, hasLuggageLoad: hasLuggageLoad ? 1 : 0
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.5;
  const matFrame = makeMat('mat_rack_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_rack_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80
  });
  const matRubber = makeMat('mat_rack_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_rack_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBagA = makeMat('mat_luggage_a', 'cloth_accent', {
    color: pal.bagA, roughness: 0.36, metalness: 0.08, clearcoat: 0.32, clearcoatRoughness: 0.28
  });
  const matBagB = makeMat('mat_luggage_b', 'cloth_accent', {
    color: pal.bagB, roughness: 0.40, metalness: 0.06, clearcoat: 0.26, clearcoatRoughness: 0.32
  });
  const matFabric = makeMat('mat_luggage_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_luggage_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
  });

  const matHeaderSign = makeCanvasDecal('mat_rack_header_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(36, 38, 56, 48);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(52, 24, 24, 16);
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(48, 38, 6, 48);
    ctx2d.fillRect(74, 38, 6, 48);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUGGAGE', 114, h * 0.44, w - 140);
    ctx2d.fillStyle = '#D0DCE8';
    ctx2d.font = '600 20px sans-serif';
    ctx2d.fillText('BAGGAGE RACK · ZONE A', 116, h * 0.76, w - 140);
  }, {
    width: 512, height: 128, roughness: 0.28, metalness: 0.10, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matRearPlacard = makeCanvasDecal('mat_rack_rear_placard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#24344D';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAFETY NOTICE', w * 0.5, 18, w - 20);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('MAX LOAD 120 KG', w * 0.5, 66, w - 24);
    ctx2d.fillStyle = '#4B5563';
    ctx2d.font = '600 16px sans-serif';
    ctx2d.fillText('STOW HEAVY BAGS ON LOWER DECK', w * 0.5, 102, w - 24);
  }, { width: 320, height: 128, roughness: 0.36, metalness: 0.08, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terminal_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_dark) matByName.mat_rack_dark.color.set(p.dark);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_glass) matByName.mat_rack_glass.color.set(p.glass);
    if (matByName.mat_luggage_a) matByName.mat_luggage_a.color.set(p.bagA);
    if (matByName.mat_luggage_b) matByName.mat_luggage_b.color.set(p.bagB);
    if (matByName.mat_luggage_fabric) matByName.mat_luggage_fabric.color.set(p.fabric);
    if (matByName.mat_luggage_leather) matByName.mat_luggage_leather.color.set(p.leather);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(gHex);
      setDayEmissive(matByName.mat_rack_led, gHex, 0.22);
      setNightEmissive(matByName.mat_rack_led, gHex, 1.45);
    }
    if (matByName.mat_rack_header_sign) {
      setDayEmissive(matByName.mat_rack_header_sign, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_rack_header_sign, gHex, 0.95);
    }
  });

  // 1. Corner leveling feet + continuous structural uprights
  const footGeo = makeLatheProfile([
    [0, 0], [0.044, 0], [0.044, 0.016], [0.034, 0.022], [0.026, L.footH], [0, L.footH]
  ], 12);
  const postH = L.canopyY - L.footH + 0.02;
  const postGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.15, 0], [L.rPost * 1.15, 0.035], [L.rPost, 0.045],
    [L.rPost, postH - 0.03], [L.rPost * 1.18, postH - 0.02], [L.rPost * 1.18, postH], [0, postH]
  ], 12);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.064, 0.088, 0.016, 2, 2.4));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.postX;
      const pz = sz * L.postZ;
      const foot = makeMesh(`rack_foot_${tag}`, footGeo, matRubber);
      foot.position.set(px, 0, pz);
      const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matFrame));
      post.position.set(px, L.footH - 0.008, pz);
      const bumper = makeMesh(`rack_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(px + sx * 0.012, L.baseDeckY, pz + sz * 0.012);
      animGroup.add(foot, post, bumper);
    }
  }
  footGeo.dispose();
  postGeo.dispose();
  bumperGeo.dispose();

  // 2. Lower Base Deck (recessed anti-slip tray + structural frame)
  const baseFrame = markNamedPart(makeMesh(
    'rack_lower_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.02, L.deckThick, L.rackD - 0.02, 0.012, 2, smoothVal)),
    matFrame
  ));
  baseFrame.position.set(0, L.baseDeckY, 0);
  animGroup.add(baseFrame);

  const lowerMatTray = makeMesh(
    'rack_lower_rubber_mat',
    makeRecessedPanel(L.rackW - 0.14, 0.020, L.rackD - 0.14, 0.024, 0.008, 0.005, { upAxis: '+y' }),
    matRubber
  );
  lowerMatTray.position.set(0, L.baseDeckY + L.deckThick * 0.5 + 0.002, 0);
  animGroup.add(lowerMatTray);

  // Lower deck ribbed anti-slip tread strips
  const stripGeo = makeRoundedBox(L.rackW - 0.22, 0.008, 0.028, 0.003, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const strip = makeMesh(`rack_lower_tread_${i + 1}`, stripGeo, matDark);
    strip.position.set(0, L.baseDeckTopY + 0.002, -0.15 + i * 0.10);
    animGroup.add(strip);
  }
  stripGeo.dispose();

  // 3. Pull-out under-deck inspection / weighing tray (prismatic_slide)
  const trayHousing = makeMesh(
    'rack_tray_housing',
    makeRoundedBox(L.trayW + 0.04, L.trayH + 0.02, L.trayD + 0.04, 0.008, 1, 2.5),
    matDark
  );
  trayHousing.position.set(0, L.baseDeckY - L.deckThick * 0.5 - L.trayH * 0.5 + 0.006, -0.02);
  animGroup.add(trayHousing);

  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.baseDeckY - L.deckThick * 0.5 - L.trayH * 0.5 + 0.004, L.rackD * 0.5 - 0.04], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayBox = markNamedPart(makeMesh(
    'rack_slide_tray',
    makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018, L.trayH * 0.72, 0.005, { upAxis: '+y' }),
    matFrame
  ));
  trayBox.position.set(0, 0, -L.trayD * 0.5);
  const trayFront = makeMesh(
    'rack_tray_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.014, L.trayH + 0.008, 0.020, 0.006, 2, 2.5)),
    matDark
  );
  trayFront.position.set(0, 0, 0.008);
  const trayPull = makeMesh(
    'rack_tray_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.018, 0.024, 0.006, 1, 2.6)),
    matFrame
  );
  trayPull.position.set(0, 0, 0.024);
  trayOff.add(trayBox, trayFront, trayPull);

  // 4. Mid & Optional Upper Slatted Decks
  const deckLevels = [{ tag: 'mid', y: L.midDeckY, topY: L.midDeckTopY }];
  if (shelfTiers === 3) {
    deckLevels.push({ tag: 'upper', y: L.upperDeckY, topY: L.upperDeckTopY });
  }

  for (const deck of deckLevels) {
    const deckFrame = markNamedPart(makeMesh(
      `rack_deck_${deck.tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.04, L.deckThick, L.rackD - 0.04, 0.012, 2, smoothVal)),
      matFrame
    ));
    deckFrame.position.set(0, deck.y, 0);
    animGroup.add(deckFrame);

    const deckMat = makeMesh(
      `rack_deck_mat_${deck.tag}`,
      makeRoundedBox(L.rackW - 0.14, 0.014, L.rackD - 0.14, 0.005, 1, 2.6),
      matRubber
    );
    deckMat.position.set(0, deck.y + L.deckThick * 0.5 + 0.003, 0);
    animGroup.add(deckMat);

    const frontCurb = makeMesh(
      `rack_front_curb_${deck.tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.14, 0.028, 0.024, 0.007, 1, 2.5)),
      matDark
    );
    frontCurb.position.set(0, deck.topY + 0.010, L.postZ - 0.006);
    animGroup.add(frontCurb);

    // Structural under-deck cross ribs
    const ribGeo = makeRoundedBox(0.024, 0.022, L.rackD - 0.16, 0.005, 1, 2.5);
    for (const rx of [-L.rackW * 0.28, 0, L.rackW * 0.28]) {
      const rib = makeMesh(`rack_rib_${deck.tag}_${rx === 0 ? 'c' : rx > 0 ? 'l' : 'r'}`, ribGeo, matDark);
      rib.position.set(rx, deck.y - L.deckThick * 0.5 - 0.006, 0);
      animGroup.add(rib);
    }
    ribGeo.dispose();
  }

  // 5. Side Safety Containment Glass + Tubular Rails + Clamps
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.044, 0.044, 0.008, 1, 2.5));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const railX = sx * L.postX;

    // Lower bay side guard rail + glass panel
    makeStrutBetween(`rack_side_rail_low_${sideTag}`, [railX, L.baseDeckTopY + 0.26, -L.postZ], [railX, L.baseDeckTopY + 0.26, L.postZ], L.rRail, matFrame, { parent: animGroup, embed: 0.014 });
    const glassLowH = (L.midDeckY - L.baseDeckTopY) - 0.12;
    const glassLow = makeMesh(
      `rack_side_glass_low_${sideTag}`,
      makeRoundedBox(0.012, glassLowH, L.rackD - 0.18, 0.004, 1, 2.4),
      matGlass, false
    );
    glassLow.position.set(railX, L.baseDeckTopY + 0.06 + glassLowH * 0.5, 0);
    animGroup.add(glassLow);

    // Mid bay side guard rail + glass panel
    const midTopRef = shelfTiers === 3 ? L.upperDeckY : L.canopyY;
    makeStrutBetween(`rack_side_rail_mid_${sideTag}`, [railX, L.midDeckTopY + 0.26, -L.postZ], [railX, L.midDeckTopY + 0.26, L.postZ], L.rRail, matFrame, { parent: animGroup, embed: 0.014 });
    const glassMidH = (midTopRef - L.midDeckTopY) - 0.12;
    const glassMid = makeMesh(
      `rack_side_glass_mid_${sideTag}`,
      makeRoundedBox(0.012, glassMidH, L.rackD - 0.18, 0.004, 1, 2.4),
      matGlass, false
    );
    glassMid.position.set(railX, L.midDeckTopY + 0.06 + glassMidH * 0.5, 0);
    animGroup.add(glassMid);

    // Upper bay side rail (3-tier only)
    if (shelfTiers === 3) {
      makeStrutBetween(`rack_side_rail_up_${sideTag}`, [railX, L.upperDeckTopY + 0.22, -L.postZ], [railX, L.upperDeckTopY + 0.22, L.postZ], L.rRail, matFrame, { parent: animGroup, embed: 0.014 });
    }

    // Spider clamps securing glass panels
    for (const [ci, cy] of [[1, L.baseDeckTopY + 0.16], [2, L.midDeckTopY + 0.16]]) {
      for (const sz of [-1, 1]) {
        const cl = makeMesh(`rack_glass_clamp_${sideTag}_${ci}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matDark);
        cl.position.set(railX, cy, sz * (L.postZ - 0.036));
        animGroup.add(cl);
      }
    }
  }
  clampGeo.dispose();

  // 6. Rear Containment Rails, Louvered Back Panel & Safety Placard (BACK 3/4 polish)
  const rearBarYs = shelfTiers === 3
    ? [L.baseDeckTopY + 0.22, L.baseDeckTopY + 0.42, L.midDeckTopY + 0.22, L.midDeckTopY + 0.40, L.upperDeckTopY + 0.22]
    : [L.baseDeckTopY + 0.22, L.baseDeckTopY + 0.42, L.midDeckTopY + 0.22, L.midDeckTopY + 0.40];
  for (const [ri, ry] of rearBarYs.entries()) {
    makeStrutBetween(`rack_rear_rail_${ri + 1}`, [-L.postX, ry, -L.postZ], [L.postX, ry, -L.postZ], L.rRail, matFrame, { parent: animGroup, embed: 0.014 });
  }

  const rearSpineH = L.canopyY - L.baseDeckY - 0.08;
  const rearSpine = markNamedPart(makeMesh(
    'rack_rear_spine_panel',
    makeRecessedPanel(L.rackW * 0.36, rearSpineH, 0.032, 0.028, 0.014, 0.006, { upAxis: '-z' }),
    matDark
  ));
  rearSpine.position.set(0, L.baseDeckY + 0.04 + rearSpineH * 0.5, -L.postZ - 0.004);
  animGroup.add(rearSpine);

  const rearPlaque = makeMesh(
    'rack_rear_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.15, 0.016, 0.005, 1, 2.5)),
    matFrame
  );
  mountOnBounds(rearPlaque, rearSpine, '-z', 0.002, [0, 0.14, 0], animGroup);
  mountSurfaceDecal('rack_rear_placard_decal', rearPlaque, matRearPlacard, [0.33, 0.132], {
    face: '-z', surfaceOffset: 0.0045, parent: animGroup
  });

  // 7. Overhead Terminal Canopy + Illuminated "LUGGAGE" Sign + Under-Canopy LED
  const canopyMain = markNamedPart(makeMesh(
    'rack_canopy_header',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.04, L.canopyH, L.rackD + 0.02, 0.022, 2, smoothVal)),
    matDark
  ));
  canopyMain.position.set(0, L.canopyY + L.canopyH * 0.5, 0);
  animGroup.add(canopyMain);

  const canopyTopCap = makeMesh(
    'rack_canopy_top_cap',
    makeRecessedPanel(L.rackW - 0.08, 0.022, L.rackD - 0.08, 0.032, 0.010, 0.005, { upAxis: '+y' }),
    matFrame
  );
  canopyTopCap.position.set(0, L.canopyY + L.canopyH + 0.006, 0);
  animGroup.add(canopyTopCap);

  const signW = Math.min(0.86, L.rackW - 0.20);
  const signFrame = markNamedPart(makeMesh(
    'rack_sign_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(signW + 0.036, 0.125, 0.026, 0.008, 2, 2.5)),
    matFrame
  ));
  mountOnBounds(signFrame, canopyMain, '+z', 0.004, [0, 0, 0], animGroup);
  mountSurfaceDecal('rack_header_sign_decal', signFrame, matHeaderSign, [signW, 0.105], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  const ledStrip = makeMesh(
    'rack_canopy_led_strip',
    makeRoundedBox(L.rackW - 0.24, 0.014, 0.028, 0.005, 1, 2.4),
    matGlow, false
  );
  ledStrip.position.set(0, L.canopyY - 0.006, L.postZ - 0.06);
  animGroup.add(ledStrip);

  // 8. Articulated Front Retention Safety Bar (lever_pivot, hinged upward -X)
  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.056, 0.048, 0.008, 1, 2.5));
  for (const sx of [-1, 1]) {
    const br = makeMesh(`rack_bar_bracket_${sx > 0 ? 'l' : 'r'}`, hingeBracketGeo, matDark);
    br.position.set(sx * L.postX, L.barHingeY, L.postZ + 0.014);
    animGroup.add(br);
  }
  hingeBracketGeo.dispose();

  const barPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.barHingeY, L.barHingeZ], {
    role: 'safety_bar_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const barOff = makeOffsetGroup(barPivot, 'bar_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const armLen = 0.075;
  const barSpan = L.postX * 2 - 0.02;
  for (const sx of [-1, 1]) {
    const arm = makeMesh(
      `rack_safety_arm_${sx > 0 ? 'l' : 'r'}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.026, armLen, 0.006, 1, 2.5)),
      matFrame
    );
    arm.position.set(sx * (L.postX - 0.012), 0, armLen * 0.5);
    barOff.add(arm);
  }
  const barCross = markNamedPart(makeMesh(
    'rack_safety_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(barSpan, 0.028, 0.028, 0.010, 2, 2.4)),
    matFrame
  ));
  barCross.position.set(0, 0, armLen);
  const barPad = makeMesh(
    'rack_safety_bar_pad',
    makeRoundedBox(barSpan * 0.56, 0.036, 0.036, 0.012, 2, 2.3),
    matRubber
  );
  barPad.position.set(0, 0, armLen);
  barOff.add(barCross, barPad);

  // 9. Optional Stylized Airport Luggage Load (zero-clipping placement)
  if (hasLuggageLoad) {
    const wheelGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.014, 8);
    wheelGeo.rotateZ(Math.PI * 0.5);

    // Suitcase A: Large hard-shell trolley on lower deck left
    const bagAW = 0.36, bagAH = 0.44, bagAD = 0.24;
    const bagAX = -L.rackW * 0.22;
    const bagAZ = 0.02;
    const bagABotY = L.baseDeckTopY + 0.026;
    const bagA = markNamedPart(makeMesh(
      'luggage_hardshell_large',
      bakeConvexEdgeHighlight(makeRoundedBox(bagAW, bagAH, bagAD, 0.034, 2, 2.3)),
      matBagA
    ));
    bagA.position.set(bagAX, bagABotY + bagAH * 0.5, bagAZ);
    animGroup.add(bagA);

    const bagARibGeo = makeRoundedBox(bagAW - 0.08, 0.016, bagAD + 0.012, 0.006, 1, 2.4);
    for (let r = 0; r < 3; r++) {
      const rib = makeMesh(`luggage_a_rib_${r + 1}`, bagARibGeo, matDark);
      rib.position.set(bagAX, bagABotY + 0.13 + r * 0.09, bagAZ);
      animGroup.add(rib);
    }
    bagARibGeo.dispose();

    const bagAHandle = makeMesh('luggage_a_handle', makeRoundedBox(0.14, 0.022, 0.026, 0.008, 1, 2.5), matDark);
    bagAHandle.position.set(bagAX, bagABotY + bagAH + 0.014, bagAZ);
    const bagATag = makeMesh('luggage_a_tag', makeRoundedBox(0.042, 0.068, 0.010, 0.004, 1, 2.4), matLeather);
    bagATag.position.set(bagAX + 0.09, bagABotY + bagAH - 0.04, bagAZ + bagAD * 0.5 + 0.008);
    animGroup.add(bagAHandle, bagATag);

    for (const wx of [-1, 1]) {
      for (const wz of [-1, 1]) {
        const w = makeMesh(`luggage_a_wheel_${wx > 0 ? 'l' : 'r'}_${wz > 0 ? 'f' : 'b'}`, wheelGeo, matRubber);
        w.position.set(bagAX + wx * (bagAW * 0.34), L.baseDeckTopY + 0.016, bagAZ + wz * (bagAD * 0.34));
        animGroup.add(w);
      }
    }

    // Suitcase B: Medium cabin trolley on lower deck right (slight organic angle)
    const bagBW = 0.28, bagBH = 0.38, bagBD = 0.21;
    const bagBX = L.rackW * 0.21;
    const bagBZ = -0.01;
    const bagBBotY = L.baseDeckTopY + 0.024;
    const bagBGroup = makeOffsetGroup(animGroup, 'luggage_b_group', { rot: [0, -0.10, 0], pos: [bagBX, bagBBotY, bagBZ] });
    const bagB = markNamedPart(makeMesh(
      'luggage_hardshell_cabin',
      bakeConvexEdgeHighlight(makeRoundedBox(bagBW, bagBH, bagBD, 0.028, 2, 2.35)),
      matBagB
    ));
    bagB.position.set(0, bagBH * 0.5, 0);
    const bagBStrap = makeMesh('luggage_b_strap', makeRoundedBox(bagBW + 0.014, 0.034, bagBD + 0.014, 0.006, 1, 2.4), matLeather);
    bagBStrap.position.set(0, bagBH * 0.52, 0);
    const bagBGrip = makeMesh('luggage_b_grip', makeRoundedBox(0.11, 0.020, 0.024, 0.007, 1, 2.5), matDark);
    bagBGrip.position.set(0, bagBH + 0.012, 0);
    bagBGroup.add(bagB, bagBStrap, bagBGrip);

    for (const wx of [-1, 1]) {
      for (const wz of [-1, 1]) {
        const w = makeMesh(`luggage_b_wheel_${wx > 0 ? 'l' : 'r'}_${wz > 0 ? 'f' : 'b'}`, wheelGeo, matRubber);
        w.position.set(wx * (bagBW * 0.32), -0.008, wz * (bagBD * 0.32));
        bagBGroup.add(w);
      }
    }

    // Duffel Bag on Mid Deck
    const dufW = 0.42, dufH = 0.24, dufD = 0.25;
    const dufX = -L.rackW * 0.16;
    const dufGroup = makeOffsetGroup(animGroup, 'luggage_duffel_group', { rot: [0, 0.08, 0], pos: [dufX, L.midDeckTopY, -0.02] });
    const duffel = markNamedPart(makeMesh(
      'luggage_travel_duffel',
      makeRoundedBox(dufW, dufH, dufD, 0.068, 2, 2.15),
      matFabric
    ));
    duffel.position.set(0, dufH * 0.5, 0);
    dufGroup.add(duffel);
    for (const sx of [-1, 1]) {
      const cinch = makeMesh(`luggage_duffel_strap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028, dufH + 0.012, dufD + 0.014, 0.008, 1, 2.3), matLeather);
      cinch.position.set(sx * 0.11, dufH * 0.5, 0);
      dufGroup.add(cinch);
    }

    // Upper Deck Flat Carry-On Case (3-tier only)
    if (shelfTiers === 3) {
      const upBagW = 0.38, upBagH = 0.17, upBagD = 0.28;
      const upBag = makeMesh(
        'luggage_upper_carryon',
        bakeConvexEdgeHighlight(makeRoundedBox(upBagW, upBagH, upBagD, 0.028, 2, 2.35)),
        matBagB
      );
      upBag.position.set(L.rackW * 0.18, L.upperDeckTopY + upBagH * 0.5, -0.01);
      upBag.rotation.y = 0.07;
      animGroup.add(upBag);
    }
    wheelGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.midDeckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('shelf_slot_1', animGroup, [-L.rackW * 0.22, L.baseDeckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('shelf_slot_2', animGroup, [L.rackW * 0.22, L.baseDeckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('shelf_slot_3', animGroup, [0, shelfTiers === 3 ? L.upperDeckTopY : L.midDeckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.canopyY + L.canopyH + 0.018, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(trayOff, {
    name: 'col_tray_slide',
    type: 'box',
    parentNode: trayOff,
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