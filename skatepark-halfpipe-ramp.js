// Asset: skatepark_halfpipe_ramp | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized vinyl-chibi skatepark halfpipe with steel coping, truss framing, guardrails, floodlight mast & skate props

export const meta = {
  id: 'skatepark_halfpipe_ramp',
  name: 'Skatepark Halfpipe Ramp',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.9,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'skate_obstacle', 'trick_ramp', 'customizable_colorway'],
  sceneTags: ['skatepark', 'halfpipe', 'ramp', 'urban', 'sports', 'obstacle', 'arcade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    deck_left: 'Left top platform deck for skaters, boomboxes, or trophy props',
    deck_right: 'Right top platform deck for skaters, cones, or pickup spawns',
    flat_center: 'Center flat-bottom riding surface for skateboards or arcade powerups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_birch',
      options: ['classic_birch', 'street_concrete', 'neon_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rampWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.2,
      max: 4.2,
      step: 0.2
    },
    rampHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.1,
      max: 2.0,
      step: 0.1
    },
    hasSafetyRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasParkProps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Birch Halfpipe',
      values: { colorway: 'classic_birch', accentColor: '', rampWidth: 3.0, rampHeight: 1.45, hasSafetyRails: true, hasParkProps: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Street Mini-Ramp',
      values: { colorway: 'street_concrete', accentColor: '', rampWidth: 2.2, rampHeight: 1.1, hasSafetyRails: false, hasParkProps: false, nightMode: false }
    },
    grand_max: {
      label: 'Pro Vert Mega-Pipe',
      values: { colorway: 'classic_birch', accentColor: '#FF9E2C', rampWidth: 4.2, rampHeight: 2.0, hasSafetyRails: true, hasParkProps: true, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Night Session Pipe',
      values: { colorway: 'neon_arcade', accentColor: '#00E5FF', rampWidth: 3.2, rampHeight: 1.55, hasSafetyRails: true, hasParkProps: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Concrete Competition Pipe',
      values: { colorway: 'street_concrete', accentColor: '#FF3B6B', rampWidth: 2.8, rampHeight: 1.65, hasSafetyRails: true, hasParkProps: false, nightMode: false }
    }
  },
  relatedAssets: [
    'skatepark_grind_rail',
    'skatepark_funbox_kicker',
    'skatepark_quarterpipe',
    'skatepark_concrete_ledge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile, rand,
    makeMat, makeMesh, makeGroup, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_birch', 'street_concrete', 'neon_arcade'], 'classic_birch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rampWidth = clamp(options.rampWidth, 2.2, 4.2, 3.0);
  const rampHeight = clamp(options.rampHeight, 1.1, 2.0, 1.45);
  const hasSafetyRails = options.hasSafetyRails !== undefined ? Boolean(options.hasSafetyRails) : true;
  const hasParkProps = options.hasParkProps !== undefined ? Boolean(options.hasParkProps) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rampWidth, rampHeight, hasSafetyRails, hasParkProps, nightMode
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
    classic_birch:   { deck: '#C89B67', frame: '#7A4F2B', trim: '#2F6FD6', steel: '#B8C4D0', iron: '#3A414A', accent: '#FF6B35', glow: '#FF9E2C' },
    street_concrete: { deck: '#8A919C', frame: '#5A616C', trim: '#C93B4B', steel: '#B4C0CC', iron: '#343A42', accent: '#F2B83B', glow: '#FF9E2C' },
    neon_arcade:     { deck: '#3E4656', frame: '#292F3B', trim: '#2F6FD6', steel: '#C2CEDB', iron: '#232832', accent: '#FF3B6B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_birch;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const flatY = 0.14;
  const rTrans = rampHeight - flatY;
  const halfFlat = Math.max(0.65, rTrans * 0.62);
  const deckLen = 0.72;
  const halfTotalX = halfFlat + rTrans + deckLen;
  const halfW = rampWidth * 0.5;
  const deckPlankH = 0.026;
  const railH = 0.88;
  const rCoping = 0.042;
  const rRail = 0.024;
  const rPost = 0.028;

  const L = strictLayout({
    rampWidth, rampHeight, flatY, rTrans, halfFlat, deckLen,
    halfTotalX, halfW, deckPlankH, railH, rCoping, rRail, rPost
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const isConcrete = colorway === 'street_concrete';

  const matDeck = makeMat('mat_ramp_deck', isConcrete ? 'stone_mineral' : 'wood_natural', {
    color: pal.deck, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: isConcrete ? 'stone' : 'wood', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_ramp_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: isConcrete ? 'panel_lines' : 'wood', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_ramp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.08
  });
  const matSteel = makeMat('mat_coping_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matAccent = makeMat('mat_accent_vinyl', 'cloth_accent', {
    color: accentHex, roughness: 0.42, metalness: 0.04
  });
  const matGlow = makeMat('mat_park_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_birch;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ramp_deck) matByName.mat_ramp_deck.color.set(p.deck);
    if (matByName.mat_ramp_frame) matByName.mat_ramp_frame.color.set(p.frame);
    if (matByName.mat_ramp_trim) matByName.mat_ramp_trim.color.set(p.trim);
    if (matByName.mat_coping_steel) matByName.mat_coping_steel.color.set(p.steel);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_accent_vinyl) matByName.mat_accent_vinyl.color.set(aHex);
    if (matByName.mat_park_emissive) {
      matByName.mat_park_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_park_emissive, gHex, 0.15);
      setNightEmissive(matByName.mat_park_emissive, gHex, 1.55);
    }
  });

  // 1. Primary Halfpipe U-Profile Core Body
  const rampPts = [
    [-L.halfTotalX, 0],
    [L.halfTotalX, 0],
    [L.halfTotalX, L.rampHeight],
    [L.halfFlat + L.rTrans, L.rampHeight]
  ];
  const arcSteps = 12;
  for (let i = 1; i <= arcSteps; i++) {
    const ang = -(i / arcSteps) * (Math.PI * 0.5);
    rampPts.push([
      L.halfFlat + L.rTrans * Math.cos(ang),
      L.rampHeight + L.rTrans * Math.sin(ang)
    ]);
  }
  for (let i = 0; i <= arcSteps; i++) {
    const ang = -Math.PI * 0.5 - (i / arcSteps) * (Math.PI * 0.5);
    rampPts.push([
      -L.halfFlat + L.rTrans * Math.cos(ang),
      L.rampHeight + L.rTrans * Math.sin(ang)
    ]);
  }
  rampPts.push([-L.halfTotalX, L.rampHeight]);

  const coreGeo = makeBeveledExtrude(rampPts, L.rampWidth, 0.016, {
    axis: 'z', bevelSegments: 2, smoothBevel: true, creaseDeg: 42
  });
  const coreMesh = markNamedPart(makeMesh('halfpipe_core_body', coreGeo, matDeck));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 2. Heavy Ground Skids & Outer End-Wall Framing (Zero Coplanar Overlap)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfTotalX * 2 + 0.08, 0.085, 0.075, 0.012, 2, smoothVal));
  for (const [idx, sz] of [[-1, -1], [1, 1]].entries()) {
    const zSign = sz[1];
    const skid = makeMesh(`base_skid_${zSign > 0 ? 'f' : 'b'}`, skidGeo, matIron);
    skid.position.set(0, 0.0425, zSign * (L.halfW + 0.022));
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // Front & Back Side Cheek Trim Frames + Vertical Studs + Diagonal Braces
  const cheekPtsL = [
    [-L.halfTotalX + 0.03, 0.08],
    [-L.halfFlat - 0.04, 0.08],
    [-L.halfFlat - 0.04, L.flatY + 0.02]
  ];
  for (let i = 1; i <= 10; i++) {
    const ang = -Math.PI * 0.5 - (i / 10) * (Math.PI * 0.5);
    cheekPtsL.push([
      -L.halfFlat + (L.rTrans + 0.035) * Math.cos(ang),
      L.rampHeight - 0.03 + (L.rTrans - 0.05) * Math.sin(ang)
    ]);
  }
  cheekPtsL.push([-L.halfTotalX + 0.03, L.rampHeight - 0.04]);

  const cheekPtsR = cheekPtsL.map(([x, y]) => [-x, y]).reverse();
  const cheekGeoL = makeBeveledExtrude(cheekPtsL, 0.028, 0.008, { axis: 'z', bevelSegments: 1 });
  const cheekGeoR = makeBeveledExtrude(cheekPtsR, 0.028, 0.008, { axis: 'z', bevelSegments: 1 });

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.rampHeight - 0.14, 0.055, 0.010, 1, smoothVal));
  const endWallBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.rampHeight - 0.12, 0.068, 0.010, 1, smoothVal));
  const endHeaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.09, L.rampWidth + 0.04, 0.012, 2, smoothVal));

  for (const zSign of [-1, 1]) {
    const tagZ = zSign > 0 ? 'f' : 'b';
    const cheekL = markNamedPart(makeMesh(`side_cheek_l_${tagZ}`, cheekGeoL, matFrame));
    cheekL.position.set(0, 0, zSign * (L.halfW + 0.014));
    animGroup.add(cheekL);

    const cheekR = markNamedPart(makeMesh(`side_cheek_r_${tagZ}`, cheekGeoR, matFrame));
    cheekR.position.set(0, 0, zSign * (L.halfW + 0.014));
    animGroup.add(cheekR);

    for (const xSign of [-1, 1]) {
      const tagX = xSign > 0 ? 'r' : 'l';
      const outerX = xSign * (L.halfTotalX - 0.06);
      const innerX = xSign * (L.halfFlat + L.rTrans + 0.04);
      const rib = makeMesh(`side_rib_${tagX}_${tagZ}`, sideRibGeo, matFrame);
      rib.position.set(outerX, L.rampHeight * 0.5 + 0.02, zSign * (L.halfW + 0.032));
      animGroup.add(rib);

      makeStrutBetween(
        `side_brace_${tagX}_${tagZ}`,
        [outerX, 0.12, zSign * (L.halfW + 0.036)],
        [innerX, L.rampHeight - 0.12, zSign * (L.halfW + 0.036)],
        0.024,
        matIron,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
      );
    }
  }
  cheekGeoL.dispose(); cheekGeoR.dispose(); sideRibGeo.dispose();

  // Outer End Walls (Left -X and Right +X) with X-Bracing & Top Fascia
  for (const xSign of [-1, 1]) {
    const tagX = xSign > 0 ? 'r' : 'l';
    const wallX = xSign * (L.halfTotalX + 0.022);
    const header = makeMesh(`end_header_${tagX}`, endHeaderGeo, matTrim);
    header.position.set(wallX, L.rampHeight - 0.045, 0);
    animGroup.add(header);

    const postCount = 3;
    for (let pi = 0; pi < postCount; pi++) {
      const pz = -L.halfW + 0.12 + (pi / (postCount - 1)) * (L.rampWidth - 0.24);
      const post = makeMesh(`end_post_${tagX}_${pi + 1}`, endWallBeamGeo, matFrame);
      post.position.set(wallX, L.rampHeight * 0.5 + 0.01, pz);
      animGroup.add(post);
    }
    makeStrutBetween(
      `end_xbrace_${tagX}_1`,
      [wallX + xSign * 0.014, 0.10, -L.halfW + 0.14],
      [wallX + xSign * 0.014, L.rampHeight - 0.10, L.halfW - 0.14],
      0.022, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `end_xbrace_${tagX}_2`,
      [wallX + xSign * 0.014, 0.10, L.halfW - 0.14],
      [wallX + xSign * 0.014, L.rampHeight - 0.10, -L.halfW + 0.14],
      0.022, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
  }
  endWallBeamGeo.dispose(); endHeaderGeo.dispose();

  // 3. Dedicated Front & Back Graffiti / Skatepark Mural Boards + 512px Canvas Decals
  const muralW = Math.min(1.08, L.halfFlat * 1.42);
  const muralH = Math.max(0.46, L.rampHeight * 0.42);
  const muralPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(muralW, muralH, 0.032, 0.008, 1, smoothVal));

  const matMuralDecal = makeCanvasDecal('mat_skate_mural_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF6B35';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.72);
    ctx2d.lineTo(w, h * 0.34);
    ctx2d.lineTo(w, h * 0.56);
    ctx2d.lineTo(0, h * 0.94);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, 0, w, h * 0.14);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = '900 72px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VERT ZONE', w * 0.5, h * 0.48, w - 56);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = '700 28px sans-serif';
    ctx2d.fillText('SKATEPARK // HALFPIPE', w * 0.5, h * 0.78, w - 64);
  }, { width: 512, height: 256, roughness: 0.46, metalness: 0.06, transparent: false });

  for (const zSign of [-1, 1]) {
    const tagZ = zSign > 0 ? 'f' : 'b';
    const muralX = zSign > 0 ? -(L.halfFlat + L.rTrans * 0.58) : (L.halfFlat + L.rTrans * 0.58);
    const muralY = Math.min(L.rampHeight * 0.46, 0.58);
    const panel = markNamedPart(makeMesh(`side_mural_board_${tagZ}`, muralPanelGeo, matIron));
    panel.position.set(muralX, muralY, zSign * (L.halfW + 0.048));
    animGroup.add(panel);

    mountSurfaceDecal(`skate_mural_decal_${tagZ}`, panel, matMuralDecal, [muralW * 0.90, muralH * 0.86], {
      face: zSign > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }
  muralPanelGeo.dispose();

  // 4. Upper Platform Non-Slip Deck Planks, Steel Coping Pipes & Under-Coping LED Strips
  const deckPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckLen - 0.08, L.deckPlankH, L.rampWidth - 0.12, 0.008, 1, smoothVal));
  const copingGeo = makeTaperedTube(
    [[0, 0, -L.halfW - 0.03], [0, 0, L.halfW + 0.03]],
    L.rCoping, 10, 12, { profile: 'round', capEnds: true }
  );
  const copingCapGeo = makeLatheProfile([
    [0, -0.012], [L.rCoping * 1.15, -0.012], [L.rCoping * 1.15, 0.012], [L.rCoping * 0.75, 0.022], [0, 0.022]
  ], 12);
  const ledStripGeo = makeRoundedBox(0.022, 0.022, L.rampWidth - 0.24, 0.006, 1, 2.2);
  const boltGeo = new THREE.SphereGeometry(0.014, 8, 6);

  for (const xSign of [-1, 1]) {
    const tagX = xSign > 0 ? 'r' : 'l';
    const deckCenterX = xSign * (L.halfFlat + L.rTrans + L.deckLen * 0.5);
    const deckPad = markNamedPart(makeMesh(`deck_platform_${tagX}`, deckPadGeo, matFrame));
    deckPad.position.set(deckCenterX, L.rampHeight + L.deckPlankH * 0.5, 0);
    animGroup.add(deckPad);

    const lipX = xSign * (L.halfFlat + L.rTrans - 0.012);
    const coping = markNamedPart(makeMesh(`coping_pipe_${tagX}`, copingGeo, matSteel));
    coping.position.set(lipX, L.rampHeight + L.rCoping * 0.42, 0);
    animGroup.add(coping);

    for (const zSign of [-1, 1]) {
      const cap = makeMesh(`coping_cap_${tagX}_${zSign > 0 ? 'f' : 'b'}`, copingCapGeo, matIron);
      cap.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      cap.position.set(lipX, L.rampHeight + L.rCoping * 0.42, zSign * (L.halfW + 0.034));
      animGroup.add(cap);

      const bolt = makeMesh(`deck_bolt_${tagX}_${zSign > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(xSign * (L.halfTotalX - 0.10), L.rampHeight + L.deckPlankH + 0.004, zSign * (L.halfW - 0.14));
      animGroup.add(bolt);
    }

    const led = markNamedPart(makeMesh(`coping_led_${tagX}`, ledStripGeo, matGlow, false));
    led.position.set(xSign * (L.halfFlat + L.rTrans - 0.026), L.rampHeight - 0.055, 0);
    animGroup.add(led);
  }
  deckPadGeo.dispose(); copingGeo.dispose(); copingCapGeo.dispose(); ledStripGeo.dispose(); boltGeo.dispose();

  // 5. Structure Knob 1: Tubular Steel Safety Guardrails on Both Upper Decks
  if (hasSafetyRails) {
    const postFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.022, 0.095, 0.006, 1, 2.4));
    const stanchionGeo = makeTaperedTube([[0, 0, 0], [0, L.railH, 0]], L.rPost, 6, 10, { capEnds: true });
    const kickBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.11, L.rampWidth - 0.14, 0.006, 1, 2.4));

    for (const xSign of [-1, 1]) {
      const tagX = xSign > 0 ? 'r' : 'l';
      const outerX = xSign * (L.halfTotalX - 0.075);
      const returnX = xSign * (L.halfFlat + L.rTrans + 0.14);
      const baseY = L.rampHeight + L.deckPlankH;

      const kickBoard = makeMesh(`guardrail_kickboard_${tagX}`, kickBoardGeo, matTrim);
      kickBoard.position.set(outerX, baseY + 0.055, 0);
      animGroup.add(kickBoard);

      const postZList = [-L.halfW + 0.11, 0, L.halfW - 0.11];
      for (const [pIdx, pz] of postZList.entries()) {
        const flange = makeMesh(`rail_flange_${tagX}_${pIdx + 1}`, postFlangeGeo, matIron);
        flange.position.set(outerX, baseY + 0.011, pz);
        animGroup.add(flange);

        const post = makeMesh(`rail_post_${tagX}_${pIdx + 1}`, stanchionGeo, matSteel);
        post.position.set(outerX, baseY, pz);
        animGroup.add(post);
      }

      // Side return posts near coping edge
      for (const zSign of [-1, 1]) {
        const retZ = zSign * (L.halfW - 0.11);
        const rPostMesh = makeMesh(`rail_return_post_${tagX}_${zSign > 0 ? 'f' : 'b'}`, stanchionGeo, matSteel);
        rPostMesh.position.set(returnX, baseY, retZ);
        animGroup.add(rPostMesh);
      }

      // Continuous U-shaped Top & Mid Guardrails
      for (const [rIdx, hRatio] of [1.0, 0.54].entries()) {
        const ry = baseY + L.railH * hRatio;
        const railPts = [
          [returnX, ry, -L.halfW + 0.11],
          [outerX, ry, -L.halfW + 0.11],
          [outerX, ry, 0],
          [outerX, ry, L.halfW - 0.11],
          [returnX, ry, L.halfW - 0.11]
        ];
        const railGeo = makeTaperedTube(railPts, L.rRail, 16, 10, { capEnds: true });
        const railMesh = markNamedPart(makeMesh(`guardrail_bar_${tagX}_${rIdx + 1}`, railGeo, matSteel));
        animGroup.add(railMesh);
        railGeo.dispose();
      }
    }
    postFlangeGeo.dispose(); stanchionGeo.dispose(); kickBoardGeo.dispose();
  }

  // 6. Structure Knob 2: Asymmetric Hero Skatepark Props (Access Ladder, Floodlight Mast, Cone & Skateboard)
  if (hasParkProps) {
    // 6A. Steel Access Ladder on Right Outer Wall (+X, offset toward +Z)
    const ladderGroup = makeGroup('access_ladder_group');
    const ladX = L.halfTotalX + 0.16;
    const ladZCenter = L.halfW * 0.42;
    const ladHalfSpan = 0.21;
    const ladTopY = L.rampHeight + 0.36;

    for (const zSign of [-1, 1]) {
      const rz = ladZCenter + zSign * ladHalfSpan;
      const sideRailPts = [
        [ladX + 0.08, 0.02, rz],
        [ladX, L.rampHeight, rz],
        [ladX, ladTopY, rz],
        [L.halfTotalX - 0.06, ladTopY, rz],
        [L.halfTotalX - 0.06, L.rampHeight + L.deckPlankH, rz]
      ];
      const lRailGeo = makeTaperedTube(sideRailPts, 0.021, 14, 8, { capEnds: true });
      ladderGroup.add(makeMesh(`ladder_rail_${zSign > 0 ? 'f' : 'b'}`, lRailGeo, matSteel));
      lRailGeo.dispose();
    }
    const rungCount = Math.max(4, Math.round(L.rampHeight / 0.30));
    for (let ri = 0; ri < rungCount; ri++) {
      const t = (ri + 0.65) / (rungCount + 0.2);
      const ry = t * L.rampHeight;
      const rx = ladX + 0.08 * (1 - t);
      makeStrutBetween(
        `ladder_rung_${ri + 1}`,
        [rx, ry, ladZCenter - ladHalfSpan],
        [rx, ry, ladZCenter + ladHalfSpan],
        0.015, matIron, { embed: 0.015, radialSeg: 8, parent: ladderGroup }
      );
    }
    markNamedPart(ladderGroup);
    animGroup.add(ladderGroup);

    // 6B. Tall Asymmetric Floodlight Mast at Left-Rear Corner (-X, -Z)
    const mastX = -(L.halfTotalX - 0.14);
    const mastZ = -(L.halfW - 0.18);
    const mastBaseY = L.rampHeight + L.deckPlankH;
    const mastH = 1.65;
    const mastTopY = mastBaseY + mastH;

    const mastBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.055, 0.18, 0.010, 1, 2.4));
    const mastBase = makeMesh('floodlight_mast_base', mastBaseGeo, matIron);
    mastBase.position.set(mastX, mastBaseY + 0.0275, mastZ);
    animGroup.add(mastBase);
    mastBaseGeo.dispose();

    const mastPoleGeo = makeTaperedTube(
      [[mastX, mastBaseY, mastZ], [mastX, mastTopY - 0.22, mastZ], [mastX + 0.24, mastTopY, mastZ + 0.18]],
      [0.044, 0.036, 0.030], 10, 10, { capEnds: true }
    );
    const mastPole = markNamedPart(makeMesh('floodlight_mast_pole', mastPoleGeo, matIron));
    animGroup.add(mastPole);
    mastPoleGeo.dispose();

    const crossArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.065, 0.56, 0.010, 1, 2.4));
    const crossArm = makeMesh('floodlight_cross_arm', crossArmGeo, matSteel);
    crossArm.position.set(mastX + 0.24, mastTopY, mastZ + 0.18);
    crossArm.rotation.y = 0.42;
    animGroup.add(crossArm);
    crossArmGeo.dispose();

    const lampHousingGeo = makeRecessedPanel(0.12, 0.15, 0.22, 0.022, 0.035, 0.012, { upAxis: '+x' });
    const lampLensGeo = makeRoundedBox(0.018, 0.105, 0.175, 0.004, 1, 2.0);
    for (const [lIdx, lOff] of [-0.18, 0.18].entries()) {
      const lampGroup = makeGroup(`floodlight_head_${lIdx + 1}`);
      const cosY = Math.cos(0.42);
      const sinY = Math.sin(0.42);
      lampGroup.position.set(
        mastX + 0.24 + lOff * sinY,
        mastTopY - 0.04,
        mastZ + 0.18 + lOff * cosY
      );
      lampGroup.rotation.set(0, -0.42, -0.45);
      lampGroup.add(makeMesh(`floodlight_housing_${lIdx + 1}`, lampHousingGeo, matIron));
      const lens = makeMesh(`floodlight_lens_${lIdx + 1}`, lampLensGeo, matGlow, false);
      lens.position.set(0.042, 0, 0);
      lampGroup.add(lens);
      animGroup.add(lampGroup);
    }
    lampHousingGeo.dispose(); lampLensGeo.dispose();

    // 6C. Stylized Street Traffic Cone on Left-Front Deck Corner
    const coneX = -(L.halfTotalX - 0.24);
    const coneZ = L.halfW - 0.28;
    const coneBaseY = L.rampHeight + L.deckPlankH;
    const coneBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.032, 0.24, 0.008, 1, 2.4));
    const coneBase = makeMesh('street_cone_base', coneBaseGeo, matIron);
    coneBase.position.set(coneX, coneBaseY + 0.016, coneZ);
    coneBase.rotation.y = 0.28 + (rand() - 0.5) * 0.12;
    animGroup.add(coneBase);
    coneBaseGeo.dispose();

    const coneBodyGeo = makeLatheProfile([
      [0, 0], [0.095, 0], [0.072, 0.12], [0.052, 0.24], [0.026, 0.36], [0, 0.36]
    ], 12);
    const coneBody = markNamedPart(makeMesh('street_cone_body', coneBodyGeo, matAccent));
    coneBody.position.set(coneX, coneBaseY + 0.024, coneZ);
    animGroup.add(coneBody);
    coneBodyGeo.dispose();

    const coneStripeGeo = makeLatheProfile([
      [0, 0.14], [0.070, 0.14], [0.054, 0.23], [0, 0.23]
    ], 12);
    const coneStripe = makeMesh('street_cone_stripe', coneStripeGeo, matSteel);
    coneStripe.position.set(coneX, coneBaseY + 0.024, coneZ);
    animGroup.add(coneStripe);
    coneStripeGeo.dispose();

    // 6D. Resting Stylized Skateboard on the Flat Bottom
    const boardGroup = markNamedPart(makeGroup('hero_skateboard_group'));
    boardGroup.position.set(-0.18, L.flatY + 0.068, L.halfW * 0.34);
    boardGroup.rotation.y = 0.52;

    const skDeckPts = [
      [-0.32, -0.105], [0.32, -0.105], [0.40, -0.075], [0.43, 0],
      [0.40, 0.075], [0.32, 0.105], [-0.32, 0.105], [-0.40, 0.075], [-0.43, 0], [-0.40, -0.075]
    ];
    const skDeckGeo = makeBeveledExtrude(skDeckPts, 0.022, 0.005, { axis: 'y', bevelSegments: 1 });
    const skDeck = makeMesh('skateboard_deck', skDeckGeo, matTrim);
    skDeck.position.set(0, 0.012, 0);
    boardGroup.add(skDeck);
    skDeckGeo.dispose();

    const truckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.038, 0.16, 0.008, 1, 2.4));
    const skWheelGeo = makeLatheProfile([
      [0, -0.018], [0.028, -0.018], [0.032, -0.012], [0.032, 0.012], [0.028, 0.018], [0, 0.018]
    ], 10);
    for (const sx of [-0.21, 0.21]) {
      const truck = makeMesh(`skateboard_truck_${sx > 0 ? 'f' : 'b'}`, truckGeo, matSteel);
      truck.position.set(sx, -0.016, 0);
      boardGroup.add(truck);
      for (const sz of [-0.088, 0.088]) {
        const wheel = makeMesh(`skateboard_wheel_${sx > 0 ? 'f' : 'b'}_${sz > 0 ? 'l' : 'r'}`, skWheelGeo, matAccent);
        wheel.rotation.x = Math.PI * 0.5;
        wheel.position.set(sx, -0.036, sz);
        boardGroup.add(wheel);
      }
    }
    truckGeo.dispose(); skWheelGeo.dispose();
    animGroup.add(boardGroup);
  }

  // 7. Strongly-Bound Standard Sockets
  const deckTopY = L.rampHeight + L.deckPlankH;
  const deckMidX = L.halfFlat + L.rTrans + L.deckLen * 0.5;
  addSocket('deck_left', animGroup, [-deckMidX, deckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });
  addSocket('deck_right', animGroup, [deckMidX, deckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });
  addSocket('flat_center', animGroup, [0, L.flatY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  // 8. Analytical Colliders (3-box U-trough envelope leaving riding bowl open)
  addCollider({
    name: 'col_halfpipe_flat',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.flatY * 0.5, 0],
    halfExtents: [L.halfTotalX, L.flatY * 0.5, L.halfW],
    layer: 'prop'
  });
  const bankW = L.deckLen + L.rTrans * 0.55;
  const bankCenterX = L.halfTotalX - bankW * 0.5;
  for (const xSign of [-1, 1]) {
    addCollider({
      name: `col_halfpipe_bank_${xSign > 0 ? 'r' : 'l'}`,
      type: 'box',
      parentNode: animGroup,
      center: [xSign * bankCenterX, L.rampHeight * 0.5, 0],
      halfExtents: [bankW * 0.5, L.rampHeight * 0.5, L.halfW],
      layer: 'prop'
    });
  }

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