// Asset: three_tier_podium | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Three-tier championship victory podium with stepped plinth, metallic rank medallions, and optional trophy & backboard.

export const meta = {
  id: 'three_tier_podium',
  name: 'Three-Tier Victory Podium',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'display_pedestal', 'victory_stage', 'customizable_colorway'],
  sceneTags: ['podium', 'victory', 'trophy', 'awards', 'minigame', 'sports', 'stage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Top center of 1st-place center tier for champion character or hero trophy',
    slot_2: 'Top center of 2nd-place left tier for runner-up character or reward prop',
    slot_3: 'Top center of 3rd-place right tier for third-place character or reward prop',
    front_entry: 'Front floor approach anchor facing +Z'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'championship_gold',
      options: ['championship_gold', 'arcade_neon', 'royal_marble']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podiumWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.80,
      max: 3.00,
      step: 0.15
    },
    hasBackboardAndLaurels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTrophyDisplay: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Championship Gold Podium',
      values: { colorway: 'championship_gold', accentColor: '', podiumWidth: 2.40, hasBackboardAndLaurels: true, hasTrophyDisplay: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Marble Podium',
      values: { colorway: 'royal_marble', accentColor: '', podiumWidth: 1.80, hasBackboardAndLaurels: false, hasTrophyDisplay: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Championship Stage',
      values: { colorway: 'championship_gold', accentColor: '#FF9E2C', podiumWidth: 3.00, hasBackboardAndLaurels: true, hasTrophyDisplay: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Arcade Neon Finals',
      values: { colorway: 'arcade_neon', accentColor: '#00E5FF', podiumWidth: 2.55, hasBackboardAndLaurels: true, hasTrophyDisplay: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Arena Trophy Podium',
      values: { colorway: 'royal_marble', accentColor: '#C93B4B', podiumWidth: 2.25, hasBackboardAndLaurels: false, hasTrophyDisplay: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'championship_gold_trophy',
    'finish_line_confetti_arch',
    'velvet_rope_stanchion',
    'winner_laurel_crown'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['championship_gold', 'arcade_neon', 'royal_marble'], 'championship_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podiumWidth = clamp(options.podiumWidth, 1.80, 3.00, 2.40);
  const hasBackboardAndLaurels = options.hasBackboardAndLaurels !== undefined ? Boolean(options.hasBackboardAndLaurels) : true;
  const hasTrophyDisplay = options.hasTrophyDisplay !== undefined ? Boolean(options.hasTrophyDisplay) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, podiumWidth, hasBackboardAndLaurels, hasTrophyDisplay, nightMode, scale: scaleVal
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
    championship_gold: {
      body: '#2F6FD6',
      plinth: '#3A414A',
      carpet: '#C93B4B',
      trim: '#FFF6E5',
      gold: '#E5B242',
      silver: '#C2CDD9',
      bronze: '#C27D48',
      glow: '#FF9E2C'
    },
    arcade_neon: {
      body: '#2B3042',
      plinth: '#212533',
      carpet: '#4B3A99',
      trim: '#DCE6F2',
      gold: '#F2C14E',
      silver: '#B8C7D9',
      bronze: '#D07D4F',
      glow: '#00E5FF'
    },
    royal_marble: {
      body: '#EFE9DE',
      plinth: '#525964',
      carpet: '#8E2838',
      trim: '#D4A24C',
      gold: '#DFAC3E',
      silver: '#B8C4D0',
      bronze: '#B87342',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.championship_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalW = podiumWidth * S;
  const gapX = 0.014 * S;
  const w1 = totalW * 0.36;
  const w2 = totalW * 0.31;
  const w3 = totalW * 0.31;
  const h1 = 0.76 * S;
  const h2 = 0.52 * S;
  const h3 = 0.34 * S;
  const d1 = 0.76 * S;
  const d2 = 0.70 * S;
  const d3 = 0.66 * S;
  const x1 = 0;
  const x2 = -(w1 * 0.5 + w2 * 0.5 + gapX);
  const x3 = +(w1 * 0.5 + w3 * 0.5 + gapX);
  const plinthH = 0.085 * S;
  const plinthW = totalW + 0.22 * S;
  const plinthD = 0.94 * S;
  const capH = 0.052 * S;
  const carpetH = 0.018 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, totalW, gapX,
    w1, w2, w3, h1, h2, h3, d1, d2, d3,
    x1, x2, x3,
    plinthH, plinthW, plinthD, capH, carpetH,
    smoothVal, hasBackboardAndLaurels, hasTrophyDisplay
  });

  const matBody = makeMat('mat_podium_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06,
    weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_podium_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matCarpet = makeMat('mat_podium_carpet', 'cloth_accent', {
    color: pal.carpet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_podium_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.14
  });
  const matGold = makeMat('mat_metal_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSilver = makeMat('mat_metal_silver', 'metal_hardware', {
    color: pal.silver, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBronze = makeMat('mat_metal_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_podium_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.championship_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_podium_body) matByName.mat_podium_body.color.set(p.body);
    if (matByName.mat_podium_plinth) matByName.mat_podium_plinth.color.set(p.plinth);
    if (matByName.mat_podium_carpet) matByName.mat_podium_carpet.color.set(p.carpet);
    if (matByName.mat_podium_trim) matByName.mat_podium_trim.color.set(p.trim);
    if (matByName.mat_metal_gold) matByName.mat_metal_gold.color.set(p.gold);
    if (matByName.mat_metal_silver) matByName.mat_metal_silver.color.set(p.silver);
    if (matByName.mat_metal_bronze) matByName.mat_metal_bronze.color.set(p.bronze);
    if (matByName.mat_podium_glow) {
      matByName.mat_podium_glow.color.set(gHex);
      setDayEmissive(matByName.mat_podium_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_podium_glow, gHex, 1.45);
    }
  });

  // Base stepped plinth + 4 chunky corner bumper feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.98
  }));
  const plinthMesh = markNamedPart(makeMesh('podium_base_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthH * 0.72, 0.11 * S, 0.016 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`plinth_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
      bumper.position.set(
        sx * (L.plinthW * 0.5 - 0.045 * S),
        L.plinthH * 0.38,
        sz * (L.plinthD * 0.5 - 0.045 * S)
      );
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // Helper to create circular rank numeral decal
  const makeRankDecal = (rankNum, bgHex, ringHex, textHex) => makeCanvasDecal(`mat_rank_decal_${rankNum}`, (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    ctx2d.fillStyle = bgHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = ringHex;
    ctx2d.lineWidth = w * 0.055;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx2d.lineWidth = w * 0.02;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.70, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = textHex;
    ctx2d.font = `900 ${Math.round(w * 0.50)}px sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(String(rankNum), cx, cy + h * 0.03, w * 0.62);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.24
  });

  const tierSpecs = [
    { rank: 1, x: L.x1, w: L.w1, h: L.h1, d: L.d1, medalMat: matGold, decalBg: '#4A340E', decalRing: '#FFD86B', decalTxt: '#FFF6DC', rMedallion: 0.135 * S },
    { rank: 2, x: L.x2, w: L.w2, h: L.h2, d: L.d2, medalMat: matSilver, decalBg: '#273342', decalRing: '#DDE7F2', decalTxt: '#F4F8FC', rMedallion: 0.112 * S },
    { rank: 3, x: L.x3, w: L.w3, h: L.h3, d: L.d3, medalMat: matBronze, decalBg: '#3D2314', decalRing: '#E39A62', decalTxt: '#FCE8D5', rMedallion: 0.094 * S }
  ];

  const tierGroups = {};
  const tierTopY = {};
  const studGeo = new THREE.SphereGeometry(0.012 * S, lodSeg(8, 6), lodSeg(6, 5));

  for (const t of tierSpecs) {
    const tGroup = makeGroup(`podium_tier_${t.rank}_group`);
    animGroup.add(tGroup);
    tierGroups[t.rank] = tGroup;

    const bodyEmbed = 0.008 * S;
    const bodyCenterY = L.plinthH + t.h * 0.5 - bodyEmbed * 0.5;
    const bodyGeo = makeRoundedBox(t.w, t.h + bodyEmbed, t.d, 0.026 * S, {
      segments: 2, smoothness: L.smoothVal, taper: 0.975
    });
    const bodyMesh = markNamedPart(makeMesh(`podium_tier_${t.rank}_body`, bodyGeo, matBody));
    bodyMesh.position.set(t.x, bodyCenterY, 0);
    tGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Front recessed decorative panel (proud of tapered front face)
    const panelW = t.w * 0.78;
    const panelH = Math.max(t.h * 0.62, t.rMedallion * 2.15);
    const panelD = 0.036 * S;
    const panelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(panelW, panelH, panelD, 0.028 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }));
    const panelMesh = makeMesh(`podium_tier_${t.rank}_front_panel`, panelGeo, matTrim);
    panelMesh.position.set(t.x, L.plinthH + t.h * 0.48, t.d * 0.5 + 0.008 * S);
    tGroup.add(panelMesh);
    panelGeo.dispose();

    // Sculpted circular metallic medallion disc (closed watertight lathe rotated to face +Z)
    const rMed = t.rMedallion;
    const medThick = 0.024 * S;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rMed * 1.06, 0],
      [rMed * 1.06, medThick * 0.52],
      [rMed * 0.96, medThick],
      [0, medThick]
    ], lodSeg(24, 14)));
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh(`podium_tier_${t.rank}_medallion`, medGeo, t.medalMat));
    medMesh.position.set(t.x, L.plinthH + t.h * 0.48, t.d * 0.5 + 0.010 * S);
    tGroup.add(medMesh);
    medGeo.dispose();

    const rankDecalMat = makeRankDecal(t.rank, t.decalBg, t.decalRing, t.decalTxt);
    const decalDiam = rMed * 1.72;
    mountSurfaceDecal(`podium_tier_${t.rank}_rank_badge`, medMesh, rankDecalMat, [decalDiam, decalDiam], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: tGroup
    });

    // Top overhanging beveled cap
    const capY = L.plinthH + t.h + L.capH * 0.5 - 0.006 * S;
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(t.w + 0.048 * S, L.capH, t.d + 0.048 * S, 0.016 * S, {
      segments: 2, smoothness: L.smoothVal
    }));
    const capMesh = markNamedPart(makeMesh(`podium_tier_${t.rank}_cap`, capGeo, matTrim));
    capMesh.position.set(t.x, capY, 0);
    tGroup.add(capMesh);
    capGeo.dispose();

    // Localized LED glow strip tucked under front cap overhang
    const ledGeo = makeRoundedBox(t.w * 0.86, 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.4);
    const ledMesh = makeMesh(`podium_tier_${t.rank}_led_strip`, ledGeo, matGlow, false);
    ledMesh.position.set(t.x, L.plinthH + t.h - 0.016 * S, t.d * 0.5 + 0.012 * S);
    tGroup.add(ledMesh);
    ledGeo.dispose();

    // Plush carpet tread pad on top of cap
    const capTopY = capY + L.capH * 0.5;
    const carpetGeo = makeRoundedBox(t.w * 0.84, L.carpetH, t.d * 0.80, 0.007 * S, 2, 2.3);
    const carpetMesh = markNamedPart(makeMesh(`podium_tier_${t.rank}_carpet`, carpetGeo, matCarpet));
    carpetMesh.position.set(t.x, capTopY + L.carpetH * 0.5 - 0.004 * S, 0);
    tGroup.add(carpetMesh);
    carpetGeo.dispose();

    tierTopY[t.rank] = capTopY + L.carpetH - 0.004 * S;

    // 4 chunky brass corner studs framing the carpet tread
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const stud = makeMesh(`podium_tier_${t.rank}_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, t.medalMat);
        stud.position.set(
          t.x + sx * (t.w * 0.44),
          capTopY + 0.004 * S,
          sz * (t.d * 0.42)
        );
        tGroup.add(stud);
      }
    }
  }
  studGeo.dispose();

  // Back-3/4 Polish: Rear service panel + official nameplate on Tier 1, carry handles on Tiers 2 & 3
  const rearPanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.w1 * 0.72, L.h1 * 0.56, 0.032 * S, 0.028 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' }));
  const rearPanel = markNamedPart(makeMesh('podium_rear_access_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(L.x1, L.plinthH + L.h1 * 0.48, -L.d1 * 0.5 - 0.008 * S);
  tierGroups[1].add(rearPanel);
  rearPanelGeo.dispose();

  const matRearPlaque = makeCanvasDecal('mat_podium_rear_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OFFICIAL VICTORY STAGE', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('CHAMPIONSHIP SERIES', w * 0.5, h * 0.72, w - 44);
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.28 });

  mountSurfaceDecal('podium_rear_nameplate', rearPanel, matRearPlaque, [L.w1 * 0.54, L.h1 * 0.18], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.0045 * S,
    parent: tierGroups[1]
  });

  const handleGeo = new THREE.TorusGeometry(0.052 * S, 0.011 * S, lodSeg(8, 6), lodSeg(14, 10), Math.PI);
  for (const t of [tierSpecs[1], tierSpecs[2]]) {
    const hMesh = makeMesh(`podium_tier_${t.rank}_rear_handle`, handleGeo, matSilver);
    hMesh.rotation.x = Math.PI * 0.5;
    hMesh.position.set(t.x, L.plinthH + t.h * 0.52, -t.d * 0.5 - 0.006 * S);
    tierGroups[t.rank].add(hMesh);
  }
  handleGeo.dispose();

  // Structure Knob 1: Ceremonial Backboard Arch, Championship Star & Flanking Pennants
  if (L.hasBackboardAndLaurels) {
    const archGroup = makeGroup('podium_backboard_group');
    animGroup.add(archGroup);

    const postX = L.w1 * 0.44;
    const postZ = -L.d1 * 0.5 - 0.052 * S;
    const postH = L.plinthH + L.h1 + 0.78 * S;
    const rPost = 0.028 * S;
    const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rPost * 1.55, 0],
      [rPost * 1.55, 0.045 * S],
      [rPost * 1.10, 0.075 * S],
      [rPost, postH - 0.06 * S],
      [rPost * 1.45, postH - 0.03 * S],
      [rPost * 0.75, postH],
      [0, postH]
    ], lodSeg(16, 10)));

    for (const sx of [-1, 1]) {
      const post = markNamedPart(makeMesh(`backboard_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matGold));
      post.position.set(sx * postX, L.plinthH - 0.012 * S, postZ);
      archGroup.add(post);

      makeStrutBetween(
        `backboard_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * postX, L.plinthH + L.h1 * 0.72, postZ],
        [sx * (L.w1 * 0.42), L.plinthH + L.h1 * 0.72, -L.d1 * 0.5 + 0.015 * S],
        0.018 * S,
        matGold,
        { embed: 0.016 * S, parent: archGroup }
      );
    }
    postGeo.dispose();

    // Sculpted arched championship header beam spanning between twin posts
    const archSpan = postX * 2.08;
    const archPts = [];
    const archSegs = 12;
    for (let i = 0; i <= archSegs; i++) {
      const u = i / archSegs;
      const px = -archSpan * 0.5 + u * archSpan;
      const py = Math.sin(u * Math.PI) * 0.14 * S + 0.12 * S;
      archPts.push([px, py]);
    }
    for (let i = archSegs; i >= 0; i--) {
      const u = i / archSegs;
      const px = -archSpan * 0.5 + u * archSpan;
      const py = Math.sin(u * Math.PI) * 0.09 * S;
      archPts.push([px, py]);
    }
    const headerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.044 * S, 0.010 * S, {
      axis: 'z', bevelSegments: 2
    }));
    const headerMesh = markNamedPart(makeMesh('backboard_crest_arch', headerGeo, matBody));
    headerMesh.position.set(0, L.plinthH + L.h1 + 0.62 * S, postZ);
    archGroup.add(headerMesh);
    headerGeo.dispose();

    // 5-Point Championship Star Crest + Glowing Core
    const starPts = [];
    const rStarOuter = 0.145 * S;
    const rStarInner = 0.062 * S;
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
      const rCur = i % 2 === 0 ? rStarOuter : rStarInner;
      starPts.push([Math.cos(ang) * rCur, Math.sin(ang) * rCur]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.036 * S, 0.008 * S, {
      axis: 'z', bevelSegments: 2
    }));
    const starMesh = markNamedPart(makeMesh('backboard_star_crest', starGeo, matGold));
    starMesh.position.set(0, L.plinthH + L.h1 + 0.86 * S, postZ + 0.004 * S);
    archGroup.add(starMesh);
    starGeo.dispose();

    const starCoreGeo = new THREE.OctahedronGeometry(0.036 * S, 0);
    const starCore = makeMesh('backboard_star_core', starCoreGeo, matGlow, false);
    starCore.position.set(0, L.plinthH + L.h1 + 0.86 * S, postZ + 0.026 * S);
    archGroup.add(starCore);
    starCoreGeo.dispose();

    // Flanking ceremonial pennant poles on outer rear corners of Tiers 2 & 3
    const penPostH = 0.64 * S;
    const penPostGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.026 * S, 0.03 * S],
      [0.014 * S, 0.05 * S],
      [0.014 * S, penPostH - 0.03 * S],
      [0.028 * S, penPostH - 0.012 * S],
      [0, penPostH]
    ], lodSeg(12, 8));
    const flagGeo = makeSubdividedSheet(0.22 * S, 0.28 * S, 0.008 * S, {
      segX: 6, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.42, curveZ: 0.025 * S, centered: false
    });

    for (const sideCfg of [
      { tag: 'l', x: L.x2 - L.w2 * 0.44, yBase: tierTopY[2], z: -L.d2 * 0.36, matFinial: matSilver },
      { tag: 'r', x: L.x3 + L.w3 * 0.44, yBase: tierTopY[3], z: -L.d3 * 0.36, matFinial: matBronze }
    ]) {
      const pPole = makeMesh(`pennant_pole_${sideCfg.tag}`, penPostGeo, sideCfg.matFinial);
      pPole.position.set(sideCfg.x, sideCfg.yBase - 0.012 * S, sideCfg.z);
      archGroup.add(pPole);

      const crossbar = makeStrutBetween(
        `pennant_bar_${sideCfg.tag}`,
        [sideCfg.x - 0.11 * S, sideCfg.yBase + penPostH - 0.07 * S, sideCfg.z],
        [sideCfg.x + 0.11 * S, sideCfg.yBase + penPostH - 0.07 * S, sideCfg.z],
        0.009 * S,
        sideCfg.matFinial,
        { embed: 0.006 * S, parent: archGroup }
      );
      if (crossbar) {
        const flagMesh = makeMesh(`pennant_banner_${sideCfg.tag}`, flagGeo, matCarpet);
        flagMesh.position.set(sideCfg.x, sideCfg.yBase + penPostH - 0.075 * S, sideCfg.z + 0.008 * S);
        archGroup.add(flagMesh);
      }
    }
    penPostGeo.dispose();
    flagGeo.dispose();
  }

  // Structure Knob 2: Hero Sculpted 1st-Place Championship Trophy Cup
  if (L.hasTrophyDisplay) {
    const trophyGroup = makeGroup('podium_trophy_group');
    animGroup.add(trophyGroup);

    const trophyY0 = tierTopY[1] - 0.006 * S;
    const tBaseH = 0.075 * S;
    const tBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, tBaseH, 0.19 * S, 0.014 * S, {
      segments: 2, smoothness: 2.4, taper: 0.92
    }));
    const tBase = markNamedPart(makeMesh('trophy_pedestal', tBaseGeo, matPlinth));
    tBase.position.set(L.x1, trophyY0 + tBaseH * 0.5, 0);
    trophyGroup.add(tBase);
    tBaseGeo.dispose();

    const rCup = 0.118 * S;
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rCup * 0.62, 0],
      [rCup * 0.58, 0.025 * S],
      [rCup * 0.24, 0.055 * S],
      [rCup * 0.20, 0.135 * S],
      [rCup * 0.36, 0.165 * S],
      [rCup * 0.88, 0.235 * S],
      [rCup * 1.00, 0.345 * S],
      [rCup * 1.06, 0.370 * S],
      [rCup * 0.92, 0.382 * S],
      [rCup * 0.78, 0.355 * S],
      [rCup * 0.65, 0.245 * S],
      [0, 0.220 * S]
    ], lodSeg(24, 14)));
    const cupMesh = markNamedPart(makeMesh('trophy_gold_cup', cupGeo, matGold));
    cupMesh.position.set(L.x1, trophyY0 + tBaseH - 0.006 * S, 0);
    trophyGroup.add(cupMesh);
    cupGeo.dispose();

    // Twin S-curve trophy handles
    for (const sx of [-1, 1]) {
      const hPts = [
        [sx * rCup * 0.84, 0.345 * S, 0],
        [sx * rCup * 1.44, 0.335 * S, 0],
        [sx * rCup * 1.48, 0.255 * S, 0],
        [sx * rCup * 1.18, 0.190 * S, 0],
        [sx * rCup * 0.56, 0.180 * S, 0]
      ];
      const hTubeGeo = makeTaperedTube(hPts, [0.015 * S, 0.018 * S, 0.016 * S, 0.014 * S, 0.013 * S], lodSeg(14, 8), lodSeg(8, 6));
      const hTube = makeMesh(`trophy_handle_${sx > 0 ? 'l' : 'r'}`, hTubeGeo, matGold);
      hTube.position.set(L.x1, trophyY0 + tBaseH - 0.006 * S, 0);
      trophyGroup.add(hTube);
      hTubeGeo.dispose();
    }

    // Glowing gem emblem on trophy pedestal front
    const tPlaqueGeo = makeRoundedBox(0.11 * S, 0.038 * S, 0.016 * S, 0.005 * S, 1, 2.4);
    const tPlaque = makeMesh('trophy_front_plaque', tPlaqueGeo, matGold);
    tPlaque.position.set(L.x1, trophyY0 + tBaseH * 0.5, 0.092 * S);
    trophyGroup.add(tPlaque);
    tPlaqueGeo.dispose();
  }

  // Standard Sockets (Indexed tier slots + static_diorama front_entry)
  addSocket('slot_1', animGroup, [L.x1, tierTopY[1], 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });
  addSocket('slot_2', animGroup, [L.x2, tierTopY[2], 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });
  addSocket('slot_3', animGroup, [L.x3, tierTopY[3], 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  // 4 Tight Analytical Box Colliders (Plinth + 3 Individual Tiers)
  addAutoCollider(plinthMesh, {
    name: 'col_podium_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tierGroups[1], {
    name: 'col_podium_tier_1',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tierGroups[2], {
    name: 'col_podium_tier_2',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tierGroups[3], {
    name: 'col_podium_tier_3',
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