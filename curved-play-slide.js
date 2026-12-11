// Asset: curved_play_slide | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi playground curved slide with 4-post timber tower, rear climbing ladder, molded U-trough chute, optional peaked sun canopy, side play-wheel panel, and solar night lanterns.

export const meta = {
  id: 'curved_play_slide',
  name: 'Curved Play Slide',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'playground_equipment', 'climbable_tower', 'customizable_colorway'],
  sceneTags: ['playground', 'slide', 'park', 'kids', 'curved', 'casual', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Landing mat zone at the bottom runout of the curved slide chute',
    top_stack: 'Center of the elevated wooden tower deck before the slide entrance',
    slot_1: 'Ground staging point at the foot of the rear climbing ladder'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunny_park',
      options: ['sunny_park', 'pastel_candy', 'woodland_timber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    curveSweepDeg: {
      type: 'number',
      group: 'proportion',
      default: 95,
      min: 60,
      max: 125,
      step: 5
    },
    hasCanopy: {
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
      label: 'Sunny Park Slide',
      values: { colorway: 'sunny_park', accentColor: '', towerHeight: 1.45, curveSweepDeg: 95, hasCanopy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Toddler Slide',
      values: { colorway: 'pastel_candy', accentColor: '', towerHeight: 1.15, curveSweepDeg: 65, hasCanopy: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Woodland Tower Slide',
      values: { colorway: 'woodland_timber', accentColor: '', towerHeight: 1.85, curveSweepDeg: 120, hasCanopy: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Twilight Park Slide',
      values: { colorway: 'sunny_park', accentColor: '#00E5FF', towerHeight: 1.50, curveSweepDeg: 100, hasCanopy: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Candy Spiral',
      values: { colorway: 'pastel_candy', accentColor: '#FF9E2C', towerHeight: 1.60, curveSweepDeg: 115, hasCanopy: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'park_double_swing_set',
    'wooden_seesaw_plank',
    'colorful_spring_rider',
    'playground_sandbox_pit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, smooth01, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeCogPoints,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunny_park', 'pastel_candy', 'woodland_timber'], 'sunny_park');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 1.15, 1.85, 1.45);
  const curveSweepDeg = clamp(options.curveSweepDeg, 60, 125, 95);
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, towerHeight, curveSweepDeg, hasCanopy, nightMode, scale: scaleVal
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
    sunny_park: {
      chute: '#E84A4A',
      wood: '#9C6B3F',
      woodDark: '#734B28',
      canopy: '#2F6FD6',
      trim: '#F2BE38',
      metal: '#9AA6B4',
      rubber: '#3E444D',
      glow: '#FF9E2C'
    },
    pastel_candy: {
      chute: '#38C6B0',
      wood: '#E3CBB3',
      woodDark: '#C4A589',
      canopy: '#F27BA8',
      trim: '#FAD666',
      metal: '#B8C4D0',
      rubber: '#555166',
      glow: '#FF66B2'
    },
    woodland_timber: {
      chute: '#3B8C5A',
      wood: '#6E4726',
      woodDark: '#4D3018',
      canopy: '#D9783B',
      trim: '#F0DFC2',
      metal: '#48525E',
      rubber: '#393734',
      glow: '#FFB74D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunny_park;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const deckY = towerHeight * S;
  const deckT = 0.085 * S;
  const towerW = 0.96 * S;
  const towerD = 0.96 * S;
  const towerX = -0.36 * S;
  const towerZ = -0.46 * S;
  const postW = 0.095 * S;
  const postInset = 0.065 * S;
  const railH = 0.72 * S;
  const canopyClearH = 1.12 * S;
  const postTopY = hasCanopy ? deckY + canopyClearH : deckY + railH;
  const chuteHalfW = 0.25 * S;
  const chuteWallT = 0.046 * S;
  const chuteSideH = 0.24 * S;
  const exitY = 0.23 * S;
  const rArc = (0.74 + (towerHeight - 1.15) * 0.44) * S;
  const entryLipLen = 0.24 * S;
  const runoutLen = 0.34 * S;
  const sweepRad = (curveSweepDeg * Math.PI) / 180;
  const ladderHalfW = 0.24 * S;
  const ladderRun = (0.48 + (towerHeight - 1.15) * 0.24) * S;
  const rungCount = Math.max(4, Math.min(7, Math.round(towerHeight / 0.28)));
  const footPadH = 0.032 * S;

  const L = strictLayout({
    S, sm, deckY, deckT, towerW, towerD, towerX, towerZ,
    postW, postInset, railH, canopyClearH, postTopY,
    chuteHalfW, chuteWallT, chuteSideH, exitY, rArc,
    entryLipLen, runoutLen, sweepRad, ladderHalfW, ladderRun,
    rungCount, footPadH, hasCanopy
  });

  const matChute = makeMat('mat_slide_chute', 'primary_surface', {
    color: pal.chute, roughness: 0.30, metalness: 0.04, clearcoat: 0.32, clearcoatRoughness: 0.22
  });
  const matWood = makeMat('mat_tower_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_tower_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02
  });
  const matCanopy = makeMat('mat_slide_canopy', 'cloth_accent', {
    color: pal.canopy, roughness: 0.62, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_slide_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.04
  });
  const matMetal = makeMat('mat_slide_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_slide_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_solar_lantern', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.42 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.42,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunny_park;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_slide_chute) matByName.mat_slide_chute.color.set(p.chute);
    if (matByName.mat_tower_wood) matByName.mat_tower_wood.color.set(p.wood);
    if (matByName.mat_tower_wood_dark) matByName.mat_tower_wood_dark.color.set(p.woodDark);
    if (matByName.mat_slide_canopy) matByName.mat_slide_canopy.color.set(p.canopy);
    if (matByName.mat_slide_trim) matByName.mat_slide_trim.color.set(p.trim);
    if (matByName.mat_slide_metal) matByName.mat_slide_metal.color.set(p.metal);
    if (matByName.mat_slide_rubber) matByName.mat_slide_rubber.color.set(p.rubber);
    if (matByName.mat_solar_lantern) {
      matByName.mat_solar_lantern.color.set(gHex);
      setDayEmissive(matByName.mat_solar_lantern, gHex, 0.14);
      setNightEmissive(matByName.mat_solar_lantern, gHex, 1.42);
    }
  });

  const towerGroup = markNamedPart(makeGroup('slide_tower_group'));
  const chuteGroup = markNamedPart(makeGroup('slide_chute_group'));
  const ladderGroup = markNamedPart(makeGroup('slide_ladder_group'));
  animGroup.add(towerGroup, chuteGroup, ladderGroup);

  const deckGeo = makeRoundedBox(L.towerW, L.deckT, L.towerD, 0.018 * S, 2, L.sm);
  const deckMesh = markNamedPart(makeMesh('tower_deck', deckGeo, matWood));
  deckMesh.position.set(L.towerX, L.deckY - L.deckT * 0.5, L.towerZ);
  towerGroup.add(deckMesh);
  deckGeo.dispose();

  const slatGeo = makeRoundedBox(L.towerW - 0.14 * S, 0.016 * S, 0.11 * S, 0.005 * S, 1, L.sm);
  for (let i = 0; i < 6; i++) {
    const slat = makeMesh(`tower_deck_slat_${i + 1}`, slatGeo, i % 2 === 0 ? matWoodDark : matWood);
    const sz = L.towerZ - L.towerD * 0.36 + i * (L.towerD * 0.72 / 5);
    slat.position.set(L.towerX, L.deckY + 0.006 * S, sz);
    towerGroup.add(slat);
  }
  slatGeo.dispose();

  const apronXGeo = makeRoundedBox(L.towerW - 0.04 * S, 0.11 * S, 0.048 * S, 0.01 * S, 1, L.sm);
  const apronZGeo = makeRoundedBox(0.048 * S, 0.11 * S, L.towerD - 0.04 * S, 0.01 * S, 1, L.sm);
  for (const sz of [-1, 1]) {
    const ap = makeMesh(`tower_apron_z_${sz > 0 ? 'f' : 'b'}`, apronXGeo, matWoodDark);
    ap.position.set(L.towerX, L.deckY - L.deckT - 0.032 * S, L.towerZ + sz * (L.towerD * 0.5 - L.postInset));
    towerGroup.add(ap);
  }
  for (const sx of [-1, 1]) {
    const ap = makeMesh(`tower_apron_x_${sx > 0 ? 'l' : 'r'}`, apronZGeo, matWoodDark);
    ap.position.set(L.towerX + sx * (L.towerW * 0.5 - L.postInset), L.deckY - L.deckT - 0.032 * S, L.towerZ);
    towerGroup.add(ap);
  }
  apronXGeo.dispose();
  apronZGeo.dispose();

  const postH = L.postTopY - L.footPadH;
  const postGeo = makeRoundedBox(L.postW, postH, L.postW, 0.018 * S, 2, L.sm);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.048 * S, L.footPadH, L.postW + 0.048 * S, 0.01 * S, 1, 2.8));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026 * S, 0.042 * S, L.postW + 0.026 * S, 0.008 * S, 1, 2.8));
  const lampBaseGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.052 * S, 0.018 * S], [0.040 * S, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(12, 8));
  const lampDomeGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.042 * S, 0.026 * S], [0.026 * S, 0.052 * S], [0, 0.060 * S]
  ], lodSeg(12, 8));
  const rBolt = 0.012 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);

  const postCoords = [];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = L.towerX + sx * (L.towerW * 0.5 - L.postInset);
      const pz = L.towerZ + sz * (L.towerD * 0.5 - L.postInset);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      postCoords.push({ px, pz, sx, sz, tag });

      const shoe = makeMesh(`tower_shoe_${tag}`, shoeGeo, matRubber);
      shoe.position.set(px, L.footPadH * 0.5, pz);
      towerGroup.add(shoe);

      const post = markNamedPart(makeMesh(`tower_post_${tag}`, postGeo, matWood));
      post.position.set(px, L.footPadH + postH * 0.5, pz);
      towerGroup.add(post);

      const collar = makeMesh(`tower_collar_${tag}`, collarGeo, matMetal);
      collar.position.set(px, L.deckY - L.deckT - 0.01 * S, pz);
      towerGroup.add(collar);

      const bolt = makeMesh(`tower_bolt_${tag}`, boltGeo, matTrim);
      bolt.position.set(px + sx * (L.postW * 0.5 + 0.008 * S), L.deckY - L.deckT - 0.01 * S, pz);
      towerGroup.add(bolt);

      if (!L.hasCanopy) {
        const lBase = makeMesh(`post_lamp_base_${tag}`, lampBaseGeo, matMetal);
        lBase.position.set(px, L.postTopY - 0.005 * S, pz);
        towerGroup.add(lBase);
        const lDome = makeMesh(`post_lamp_glow_${tag}`, lampDomeGeo, matGlow, false);
        lDome.position.set(px, L.postTopY + 0.020 * S, pz);
        towerGroup.add(lDome);
      }
    }
  }
  postGeo.dispose();
  shoeGeo.dispose();
  collarGeo.dispose();
  boltGeo.dispose();

  const sideRailGeo = makeRoundedBox(0.044 * S, 0.062 * S, L.towerD - L.postInset * 2 - L.postW * 0.5, 0.012 * S, 1, L.sm);
  const picketGeo = makeRoundedBox(0.032 * S, L.railH - 0.14 * S, 0.056 * S, 0.009 * S, 1, L.sm);
  for (const sx of [-1, 1]) {
    const rx = L.towerX + sx * (L.towerW * 0.5 - L.postInset);
    const sideTag = sx > 0 ? 'l' : 'r';
    const topR = makeMesh(`tower_rail_top_${sideTag}`, sideRailGeo, matTrim);
    topR.position.set(rx, L.deckY + L.railH - 0.04 * S, L.towerZ);
    towerGroup.add(topR);

    const botR = makeMesh(`tower_rail_bot_${sideTag}`, sideRailGeo, matWoodDark);
    botR.position.set(rx, L.deckY + 0.10 * S, L.towerZ);
    towerGroup.add(botR);

    for (let pIdx = 0; pIdx < 4; pIdx++) {
      const pk = makeMesh(`tower_picket_${sideTag}_${pIdx + 1}`, picketGeo, pIdx % 2 === 0 ? matWood : matTrim);
      const pz = L.towerZ - L.towerD * 0.27 + pIdx * (L.towerD * 0.54 / 3);
      pk.position.set(rx, L.deckY + 0.10 * S + (L.railH - 0.14 * S) * 0.5, pz);
      towerGroup.add(pk);
    }
  }
  sideRailGeo.dispose();
  picketGeo.dispose();

  const panelX = L.towerX - L.towerW * 0.5 + L.postInset - 0.032 * S;
  const playPanelGeo = makeRecessedPanel(0.056 * S, 0.44 * S, 0.54 * S, 0.045 * S, 0.022 * S, 0.01 * S, { upAxis: '-x' });
  const playPanel = markNamedPart(makeMesh('tower_play_panel', playPanelGeo, matCanopy));
  playPanel.position.set(panelX, L.deckY + 0.40 * S, L.towerZ);
  towerGroup.add(playPanel);
  playPanelGeo.dispose();

  const rWheel = 0.125 * S;
  const wheelRimGeo = new THREE.TorusGeometry(rWheel, 0.020 * S, 10, lodSeg(18, 12));
  const wheelRim = markNamedPart(makeMesh('play_steering_wheel', wheelRimGeo, matTrim));
  wheelRim.rotation.y = Math.PI * 0.5;
  wheelRim.position.set(panelX - 0.055 * S, L.deckY + 0.42 * S, L.towerZ + 0.09 * S);
  towerGroup.add(wheelRim);
  wheelRimGeo.dispose();

  const wheelHub = makeStrutBetween(
    'play_wheel_hub',
    [panelX + 0.01 * S, L.deckY + 0.42 * S, L.towerZ + 0.09 * S],
    [panelX - 0.068 * S, L.deckY + 0.42 * S, L.towerZ + 0.09 * S],
    [0.028 * S, 0.024 * S],
    matMetal,
    { parent: towerGroup }
  );
  for (let sp = 0; sp < 3; sp++) {
    const ang = (sp * Math.PI * 2) / 3 + 0.35;
    makeStrutBetween(
      `play_wheel_spoke_${sp + 1}`,
      [panelX - 0.055 * S, L.deckY + 0.42 * S, L.towerZ + 0.09 * S],
      [panelX - 0.055 * S, L.deckY + 0.42 * S + Math.cos(ang) * rWheel, L.towerZ + 0.09 * S + Math.sin(ang) * rWheel],
      0.014 * S,
      matChute,
      { embed: 0.008 * S, parent: towerGroup }
    );
  }
  void wheelHub;

  const rGear = 0.072 * S;
  const gearPts = makeCogPoints(8, rGear, rGear * 0.72, 0.48);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.026 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
  const gearMesh = makeMesh('play_panel_gear', gearGeo, matChute);
  gearMesh.position.set(panelX - 0.036 * S, L.deckY + 0.34 * S, L.towerZ - 0.14 * S);
  towerGroup.add(gearMesh);
  gearGeo.dispose();

  const headerBeamGeo = makeRoundedBox(L.towerW - 0.04 * S, 0.16 * S, 0.068 * S, 0.014 * S, 2, L.sm);
  const headerY = L.hasCanopy ? L.postTopY - 0.08 * S : L.deckY + L.railH - 0.05 * S;
  const headerBeam = markNamedPart(makeMesh('tower_front_header', headerBeamGeo, matCanopy));
  headerBeam.position.set(L.towerX, headerY, L.towerZ + L.towerD * 0.5 - L.postInset + 0.018 * S);
  towerGroup.add(headerBeam);
  headerBeamGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_slide_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2A3A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2BE38';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2BE38';
    ctx2d.beginPath();
    ctx2d.arc(54, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.arc(w - 54, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PLAY SLIDE', w * 0.5, h * 0.52, w - 160);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('tower_header_sign', headerBeam, matSignDecal, [0.58 * S, 0.115 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: towerGroup
  });

  const grabArchPts = [
    [L.towerX - L.chuteHalfW - 0.08 * S, L.deckY + 0.54 * S, L.towerZ + L.towerD * 0.5 - L.postInset],
    [L.towerX - L.chuteHalfW * 0.65, L.deckY + 0.74 * S, L.towerZ + L.towerD * 0.5 + 0.04 * S],
    [L.towerX, L.deckY + 0.80 * S, L.towerZ + L.towerD * 0.5 + 0.06 * S],
    [L.towerX + L.chuteHalfW * 0.65, L.deckY + 0.74 * S, L.towerZ + L.towerD * 0.5 + 0.04 * S],
    [L.towerX + L.chuteHalfW + 0.08 * S, L.deckY + 0.54 * S, L.towerZ + L.towerD * 0.5 - L.postInset]
  ];
  const grabArchGeo = makeTaperedTube(grabArchPts, 0.022 * S, lodSeg(18, 12), lodSeg(10, 8), { capEnds: true });
  const grabArch = markNamedPart(makeMesh('slide_entry_grab_bar', grabArchGeo, matMetal));
  towerGroup.add(grabArch);
  grabArchGeo.dispose();

  if (L.hasCanopy) {
    const roofW = L.towerW + 0.24 * S;
    const roofD = L.towerD + 0.24 * S;
    const roofPitchH = 0.42 * S;
    const roofGeo = makeFlaredRoof(roofW, roofPitchH, roofD, 0.055 * S, 0.06, { ridgeAxis: 'z' });
    const roofMesh = markNamedPart(makeMesh('tower_canopy_roof', roofGeo, matCanopy));
    roofMesh.position.set(L.towerX, L.postTopY - 0.02 * S, L.towerZ);
    towerGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeY = L.postTopY - 0.02 * S + evalFlaredRoofY(0, 0, roofW, roofPitchH, roofD, 0.06, 'z');
    const ridgeCapGeo = makeRoundedBox(0.085 * S, 0.065 * S, roofD + 0.04 * S, 0.018 * S, 1, L.sm);
    const ridgeCap = makeMesh('tower_canopy_ridge', ridgeCapGeo, matTrim);
    ridgeCap.position.set(L.towerX, ridgeY + 0.024 * S, L.towerZ);
    towerGroup.add(ridgeCap);
    ridgeCapGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.022 * S, 0.06 * S], [0.056 * S, 0.11 * S], [0.056 * S, 0.15 * S], [0, 0.19 * S]
    ], lodSeg(12, 8));
    const finial = markNamedPart(makeMesh('tower_canopy_finial', finialGeo, matTrim));
    finial.position.set(L.towerX, ridgeY + 0.045 * S, L.towerZ);
    towerGroup.add(finial);
    finialGeo.dispose();

    const flagPts = [[0, 0], [0.22 * S, 0.045 * S], [0, 0.095 * S]];
    const flagGeo = makeBeveledExtrude(flagPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    const flagMesh = makeMesh('tower_canopy_pennant', flagGeo, matChute);
    flagMesh.position.set(L.towerX + 0.012 * S, ridgeY + 0.12 * S, L.towerZ);
    towerGroup.add(flagMesh);
    flagGeo.dispose();

    for (const c of postCoords) {
      makeStrutBetween(
        `canopy_brace_${c.tag}`,
        [c.px, L.postTopY - 0.24 * S, c.pz],
        [c.px - c.sx * 0.22 * S, L.postTopY - 0.02 * S, c.pz],
        0.022 * S,
        matWoodDark,
        { embed: 0.015 * S, parent: towerGroup }
      );
      if (c.sz > 0) {
        const lBase = makeMesh(`eave_lamp_base_${c.tag}`, lampBaseGeo, matMetal);
        lBase.position.set(c.px + c.sx * 0.05 * S, L.postTopY - 0.09 * S, c.pz + 0.055 * S);
        towerGroup.add(lBase);
        const lDome = makeMesh(`eave_lamp_glow_${c.tag}`, lampDomeGeo, matGlow, false);
        lDome.position.set(c.px + c.sx * 0.05 * S, L.postTopY - 0.065 * S, c.pz + 0.055 * S);
        towerGroup.add(lDome);
      }
    }
  }
  lampBaseGeo.dispose();
  lampDomeGeo.dispose();

  const ladderTopZ = L.towerZ - L.towerD * 0.5 + 0.03 * S;
  const ladderBotZ = L.towerZ - L.towerD * 0.5 - L.ladderRun;
  const ladderFootGeo = makeRoundedBox(0.088 * S, L.footPadH, 0.105 * S, 0.01 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const lx = L.towerX + sx * L.ladderHalfW;
    const sTag = sx > 0 ? 'l' : 'r';

    const lFoot = makeMesh(`ladder_foot_${sTag}`, ladderFootGeo, matRubber);
    lFoot.position.set(lx, L.footPadH * 0.5, ladderBotZ);
    ladderGroup.add(lFoot);

    makeStrutBetween(
      `ladder_stringer_${sTag}`,
      [lx, L.footPadH * 0.7, ladderBotZ],
      [lx, L.deckY - 0.02 * S, ladderTopZ],
      0.028 * S,
      matMetal,
      { embed: 0.018 * S, parent: ladderGroup }
    );

    const railPts = [
      [lx, L.footPadH + 0.24 * S, ladderBotZ + 0.05 * S],
      [lx, L.deckY * 0.56 + 0.30 * S, (ladderBotZ + ladderTopZ) * 0.5],
      [lx, L.deckY + 0.44 * S, ladderTopZ - 0.03 * S],
      [lx, L.deckY + 0.46 * S, L.towerZ - L.towerD * 0.5 + L.postInset]
    ];
    const hRailGeo = makeTaperedTube(railPts, 0.020 * S, lodSeg(16, 10), lodSeg(8, 6), { capEnds: true });
    const hRail = makeMesh(`ladder_handrail_${sTag}`, hRailGeo, matTrim);
    ladderGroup.add(hRail);
    hRailGeo.dispose();

    makeStrutBetween(
      `ladder_rail_post_bot_${sTag}`,
      [lx, L.footPadH + 0.06 * S, ladderBotZ + 0.02 * S],
      [lx, L.footPadH + 0.25 * S, ladderBotZ + 0.05 * S],
      0.016 * S,
      matMetal,
      { embed: 0.012 * S, parent: ladderGroup }
    );
    makeStrutBetween(
      `ladder_rail_post_top_${sTag}`,
      [lx, L.deckY - 0.02 * S, ladderTopZ],
      [lx, L.deckY + 0.44 * S, ladderTopZ - 0.03 * S],
      0.016 * S,
      matMetal,
      { embed: 0.012 * S, parent: ladderGroup }
    );
  }
  ladderFootGeo.dispose();

  const rungGeo = makeRoundedBox(L.ladderHalfW * 2 + 0.02 * S, 0.036 * S, 0.088 * S, 0.012 * S, 1, L.sm);
  for (let ri = 1; ri <= L.rungCount; ri++) {
    const frac = ri / (L.rungCount + 1);
    const ry = L.footPadH + frac * (L.deckY - L.footPadH);
    const rz = ladderBotZ + frac * (ladderTopZ - ladderBotZ);
    const rung = makeMesh(`ladder_rung_${ri}`, rungGeo, ri % 2 === 0 ? matTrim : matChute);
    rung.position.set(L.towerX, ry, rz);
    ladderGroup.add(rung);
  }
  rungGeo.dispose();

  const startZ = L.towerZ + L.towerD * 0.5 - 0.05 * S;
  const arcStartZ = L.towerZ + L.towerD * 0.5 + L.entryLipLen;
  const arcCx = L.towerX + L.rArc;
  const arcCz = arcStartZ;
  const arcLen = L.rArc * L.sweepRad;
  const totalHoriz = L.entryLipLen + 0.05 * S + arcLen + L.runoutLen;
  const uEntryEnd = (L.entryLipLen + 0.05 * S) / totalHoriz;
  const uArcEnd = (L.entryLipLen + 0.05 * S + arcLen) / totalHoriz;

  const evalChuteFrame = (u) => {
    const sDist = u * totalHoriz;
    let x = L.towerX;
    let z = startZ + sDist;
    let tx = 0;
    let tz = 1;
    if (u > uEntryEnd && u <= uArcEnd) {
      const ang = ((u - uEntryEnd) / (uArcEnd - uEntryEnd)) * L.sweepRad;
      x = arcCx - L.rArc * Math.cos(ang);
      z = arcCz + L.rArc * Math.sin(ang);
      tx = Math.sin(ang);
      tz = Math.cos(ang);
    } else if (u > uArcEnd) {
      const extra = (u - uArcEnd) * totalHoriz;
      const ex = arcCx - L.rArc * Math.cos(L.sweepRad);
      const ez = arcCz + L.rArc * Math.sin(L.sweepRad);
      tx = Math.sin(L.sweepRad);
      tz = Math.cos(L.sweepRad);
      x = ex + tx * extra;
      z = ez + tz * extra;
    }
    let y = L.deckY;
    if (u > uEntryEnd && u < uArcEnd) {
      const dropT = smooth01((u - uEntryEnd) / (uArcEnd - uEntryEnd));
      y = L.deckY + (L.exitY - L.deckY) * dropT;
    } else if (u >= uArcEnd) {
      y = L.exitY;
    }
    return { pos: [x, y, z], tanXZ: [tx, tz], sideXZ: [tz, -tx] };
  };

  const chutePath = [];
  const sampleCount = 26;
  for (let i = 0; i <= sampleCount; i++) {
    chutePath.push(evalChuteFrame(i / sampleCount).pos);
  }

  const hw = L.chuteHalfW;
  const wt = L.chuteWallT;
  const sh = L.chuteSideH;
  const chuteProfile = [
    [0, -hw],
    [sh * 0.65, -hw - 0.016 * S],
    [sh, -hw - 0.032 * S],
    [sh + wt * 0.65, -hw - 0.032 * S - wt * 0.55],
    [sh - 0.010 * S, -hw - 0.032 * S - wt * 1.15],
    [sh * 0.45, -hw - 0.016 * S - wt],
    [-wt, -hw * 0.80],
    [-wt, 0],
    [-wt, hw * 0.80],
    [sh * 0.45, hw + 0.016 * S + wt],
    [sh - 0.010 * S, hw + 0.032 * S + wt * 1.15],
    [sh + wt * 0.65, hw + 0.032 * S + wt * 0.55],
    [sh, hw + 0.032 * S],
    [sh * 0.65, hw + 0.016 * S],
    [0, hw],
    [-0.012 * S, 0]
  ];

  const chuteGeo = makeLoftSurface(chutePath, [
    { t: 0.0, profile: chuteProfile, scaleX: 0.96, scaleY: 1.0 },
    { t: 0.14, profile: chuteProfile, scaleX: 1.0, scaleY: 1.0 },
    { t: 0.86, profile: chuteProfile, scaleX: 1.0, scaleY: 1.0 },
    { t: 1.0, profile: chuteProfile, scaleX: 0.72, scaleY: 1.08 }
  ], {
    tubularSeg: lodSeg(28, 18),
    normalHint: [0, 1, 0],
    smoothStep: true,
    smoothCapNormals: true
  });
  const chuteMesh = markNamedPart(makeMesh('curved_slide_chute', chuteGeo, matChute));
  chuteGroup.add(chuteMesh);
  chuteGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteHalfW * 1.85, 0.056 * S, 0.12 * S, 0.012 * S, 1, L.sm));
  const stanchionFootGeo = makeRoundedBox(0.11 * S, L.footPadH, 0.11 * S, 0.012 * S, 1, 2.8);
  for (const [sIdx, uSup] of [[1, 0.52], [2, 0.91]]) {
    const f = evalChuteFrame(uSup);
    const yaw = Math.atan2(f.tanXZ[0], f.tanXZ[1]);
    const underY = f.pos[1] - L.chuteWallT - 0.012 * S;

    const cradle = markNamedPart(makeMesh(`chute_cradle_${sIdx}`, cradleGeo, matTrim));
    cradle.position.set(f.pos[0], underY, f.pos[2]);
    cradle.rotation.y = yaw;
    chuteGroup.add(cradle);

    const spread = L.chuteHalfW * (sIdx === 1 ? 0.92 : 0.78);
    const topSpread = L.chuteHalfW * 0.62;
    for (const sideSgn of [-1, 1]) {
      const legTag = sideSgn > 0 ? 'l' : 'r';
      const topX = f.pos[0] + f.sideXZ[0] * topSpread * sideSgn;
      const topZ = f.pos[2] + f.sideXZ[1] * topSpread * sideSgn;
      const botX = f.pos[0] + f.sideXZ[0] * spread * sideSgn;
      const botZ = f.pos[2] + f.sideXZ[1] * spread * sideSgn;

      const sFoot = makeMesh(`chute_support_foot_${sIdx}_${legTag}`, stanchionFootGeo, matRubber);
      sFoot.position.set(botX, L.footPadH * 0.5, botZ);
      sFoot.rotation.y = yaw;
      chuteGroup.add(sFoot);

      makeStrutBetween(
        `chute_support_leg_${sIdx}_${legTag}`,
        [botX, L.footPadH * 0.7, botZ],
        [topX, underY + 0.012 * S, topZ],
        0.028 * S,
        matMetal,
        { embed: 0.016 * S, parent: chuteGroup }
      );
    }

    if (underY > 0.36 * S) {
      const braceY = underY * 0.45;
      const bSpread = L.chuteHalfW * 0.78;
      makeStrutBetween(
        `chute_support_crossbar_${sIdx}`,
        [f.pos[0] - f.sideXZ[0] * bSpread, braceY, f.pos[2] - f.sideXZ[1] * bSpread],
        [f.pos[0] + f.sideXZ[0] * bSpread, braceY, f.pos[2] + f.sideXZ[1] * bSpread],
        0.020 * S,
        matMetal,
        { embed: 0.014 * S, parent: chuteGroup }
      );
    }
  }
  cradleGeo.dispose();
  stanchionFootGeo.dispose();

  const exitFrame = evalChuteFrame(1.0);
  const exitYaw = Math.atan2(exitFrame.tanXZ[0], exitFrame.tanXZ[1]);
  const matGeo = makeRoundedBox(L.chuteHalfW * 2.8, 0.028 * S, 0.62 * S, 0.012 * S, 2, L.sm);
  const landingMat = markNamedPart(makeMesh('slide_landing_mat', matGeo, matRubber));
  landingMat.position.set(
    exitFrame.pos[0] + exitFrame.tanXZ[0] * 0.16 * S,
    0.014 * S,
    exitFrame.pos[2] + exitFrame.tanXZ[1] * 0.16 * S
  );
  landingMat.rotation.y = exitYaw;
  chuteGroup.add(landingMat);
  matGeo.dispose();

  addSocket('front_entry', animGroup, [
    exitFrame.pos[0] + exitFrame.tanXZ[0] * 0.24 * S,
    0.028 * S,
    exitFrame.pos[2] + exitFrame.tanXZ[1] * 0.24 * S
  ], [0, exitYaw, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.towerX, L.deckY + 0.016 * S, L.towerZ], [0, 0, 0], {
    accepts: ['character_rider', 'pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.towerX, 0, ladderBotZ - 0.22 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });

  addAutoCollider(towerGroup, { name: 'col_slide_tower', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(chuteGroup, { name: 'col_slide_chute', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(ladderGroup, { name: 'col_slide_ladder', type: 'box', parentNode: animGroup, layer: 'prop' });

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