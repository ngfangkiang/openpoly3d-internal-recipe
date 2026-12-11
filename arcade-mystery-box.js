// Asset: arcade_mystery_box | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'arcade_mystery_box',
  name: 'Arcade Mystery Box',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['mystery_box', 'blindbox', 'arcade', 'loot', 'gift', 'casual', 'minigame', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow mystery box cavity for surprise pickups or status VFX',
    top_stack: 'Top center of the hinged lid for stacking mini prizes or icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_arcade',
      options: ['golden_arcade', 'neon_cyber', 'royal_blindbox']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasRibbonBow: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Golden Arcade Mystery Box',
      values: { colorway: 'golden_arcade', accentColor: '', boxWidth: 0.84, hasRibbonBow: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Sleek Blindbox',
      values: { colorway: 'royal_blindbox', accentColor: '', boxWidth: 0.68, hasRibbonBow: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Jackpot Prize Box',
      values: { colorway: 'golden_arcade', accentColor: '', boxWidth: 1.08, hasRibbonBow: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Cyber Glow Box',
      values: { colorway: 'neon_cyber', accentColor: '#00E5FF', boxWidth: 0.88, hasRibbonBow: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Crowned Coffer',
      values: { colorway: 'royal_blindbox', accentColor: '#FF3B6B', boxWidth: 0.96, hasRibbonBow: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcade_prize_coin_stack',
    'casual_bouncy_bumper_pad',
    'minigame_confetti_cannon',
    'glowing_star_pickup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, packObjectsInBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_arcade', 'neon_cyber', 'royal_blindbox'], 'golden_arcade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.68, 1.08, 0.84);
  const hasRibbonBow = options.hasRibbonBow !== undefined ? Boolean(options.hasRibbonBow) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasRibbonBow, openAmount, nightMode, scale: scaleVal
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
    golden_arcade:  { body: '#F2B83B', frame: '#D4A24C', rubber: '#3A414A', lining: '#4C2A6E', ribbon: '#C93B4B', core: '#00E5FF', badgeBg: '#FFF6E5', badgeInk: '#C93B4B' },
    neon_cyber:     { body: '#2C3A66', frame: '#B8C4D0', rubber: '#222733', lining: '#1B1F36', ribbon: '#FF3B6B', core: '#00E5FF', badgeBg: '#18223D', badgeInk: '#00E5FF' },
    royal_blindbox: { body: '#B83B6A', frame: '#E0B253', rubber: '#3C3245', lining: '#2E1E4A', ribbon: '#2F6FD6', core: '#FF9E2C', badgeBg: '#FFF6E5', badgeInk: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_arcade;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseD = boxWidth * 0.92 * S;
  const baseH = 0.50 * S;
  const footH = 0.042 * S;
  const wallThick = 0.058 * S;
  const cavityDepth = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityDepth;
  const liningH = 0.036 * S;
  const lidH = 0.145 * S;
  const archH = 0.095 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rBadge = Math.min(baseW, baseH) * 0.255;
  const rRivet = 0.013 * S;
  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallThick, cavityDepth, cavityFloorY, liningH,
    lidH, archH, lidHingeY, lidHingeZ, rBadge, rRivet, hasRibbonBow
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.35);

  const matBody = makeMat('mat_box_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.05, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_box_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_box_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matLining = makeMat('mat_box_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_box_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.48, metalness: 0.06, microTexture: true, microKind: 'cloth'
  });
  const matCore = makeMat('mat_box_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matQuestionDecal = makeCanvasDecal('mat_question_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.frame;
    ctx2d.lineWidth = w * 0.06;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(0,0,0,0.18)';
    ctx2d.font = `900 ${Math.round(w * 0.62)}px sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('?', cx + w * 0.025, cy + h * 0.055, w * 0.68);

    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.fillText('?', cx, cy + h * 0.03, w * 0.68);
  }, {
    width: 256, height: 256, roughness: 0.36, metalness: 0.08, clipCircle: true,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: coreHex, nightEmissiveIntensity: nightMode ? 0.32 : 0.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_arcade;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_frame) matByName.mat_box_frame.color.set(p.frame);
    if (matByName.mat_box_rubber) matByName.mat_box_rubber.color.set(p.rubber);
    if (matByName.mat_box_lining) matByName.mat_box_lining.color.set(p.lining);
    if (matByName.mat_box_ribbon) matByName.mat_box_ribbon.color.set(p.ribbon);
    if (matByName.mat_box_core) {
      matByName.mat_box_core.color.set(cHex);
      setDayEmissive(matByName.mat_box_core, cHex, 0.24);
      setNightEmissive(matByName.mat_box_core, cHex, 1.45);
    }
    if (matByName.mat_question_decal) {
      setDayEmissive(matByName.mat_question_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_question_decal, cHex, 0.32);
    }
  });

  // 1. Primary Hollow Box Base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('mystery_box_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Interior Velvet Cushion Lining
  const innerW = L.baseW - L.wallThick * 2 - 0.014 * S;
  const innerD = L.baseD - L.wallThick * 2 - 0.014 * S;
  const liningGeo = makeRoundedBox(innerW, L.liningH, innerD, 0.012 * S, 2, smoothVal);
  const liningMesh = markNamedPart(makeMesh('mystery_box_lining', liningGeo, matLining));
  liningMesh.position.set(0, L.cavityFloorY + L.liningH * 0.5, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  // 2. Corner Feet, Chunky Bumper Posts & Domed Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.014 * S, 2, smoothVal));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.014 * S, 0.068 * S, 0.014 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`box_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const post = makeMesh(`box_corner_${tag}`, cornerPostGeo, matFrame);
      post.position.set(sx * (L.baseW * 0.5 - 0.020 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.020 * S));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [[1, 0.18], [2, 0.82]]) {
        const rFront = makeMesh(`box_rivet_z_${tag}_${ryIdx}`, rivetGeo, matFrame);
        rFront.position.set(sx * (L.baseW * 0.5 - 0.020 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rFront);

        const rSide = makeMesh(`box_rivet_x_${tag}_${ryIdx}`, rivetGeo, matFrame);
        rSide.position.set(sx * (L.baseW * 0.5 + 0.014 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 - 0.020 * S));
        animGroup.add(rSide);
      }
    }
  }
  footGeo.dispose();
  cornerPostGeo.dispose();
  rivetGeo.dispose();

  // 3. Four-Sided Circular '?' Medallion Bezels + Mounted Decals
  const bezelGeo = new THREE.TorusGeometry(L.rBadge + 0.012 * S, 0.014 * S, 8, 22);
  const badgeCenterY = L.footH + L.baseH * 0.46;
  const badgeOffsetV = -L.baseH * 0.04;
  const badgeSides = [
    { key: 'front', face: '+z', pos: [0, badgeCenterY, L.baseD * 0.5 + 0.008 * S], rot: [0, 0, 0], uvOff: [0, badgeOffsetV] },
    { key: 'back', face: '-z', pos: [0, badgeCenterY, -L.baseD * 0.5 - 0.008 * S], rot: [0, Math.PI, 0], uvOff: [0, badgeOffsetV] },
    { key: 'left', face: '+x', pos: [L.baseW * 0.5 + 0.008 * S, badgeCenterY, 0], rot: [0, Math.PI * 0.5, 0], uvOff: [0, badgeOffsetV] },
    { key: 'right', face: '-x', pos: [-L.baseW * 0.5 - 0.008 * S, badgeCenterY, 0], rot: [0, -Math.PI * 0.5, 0], uvOff: [0, badgeOffsetV] }
  ];
  for (const s of badgeSides) {
    const bezel = makeMesh(`box_badge_bezel_${s.key}`, bezelGeo, matFrame);
    bezel.position.set(s.pos[0], s.pos[1], s.pos[2]);
    bezel.rotation.set(s.rot[0], s.rot[1], s.rot[2]);
    animGroup.add(bezel);

    mountSurfaceDecal(`box_question_decal_${s.key}`, baseMesh, matQuestionDecal, [L.rBadge * 2, L.rBadge * 2], {
      face: s.face,
      shape: 'circle',
      offsetUV: s.uvOff,
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }
  bezelGeo.dispose();

  // 4. Front Clasp Plate, Glowing Gem & Rear Twin Hinge Knuckles
  const claspPts = [
    [-0.068 * S, 0.045 * S], [0.068 * S, 0.045 * S],
    [0.056 * S, -0.048 * S], [0, -0.072 * S], [-0.056 * S, -0.048 * S]
  ];
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, 0.022 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const claspPlate = markNamedPart(makeMesh('box_clasp_plate', claspGeo, matFrame));
  claspPlate.position.set(0, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(claspPlate);
  claspGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const claspGem = markNamedPart(makeMesh('box_clasp_gem', claspGemGeo, matCore, false));
  claspGem.position.set(0, L.lidHingeY - 0.034 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.095 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hTag = sx > 0 ? 'l' : 'r';
    const hx = sx * L.baseW * 0.28;
    const barrel = makeMesh(`box_hinge_barrel_${hTag}`, hingeBarrelGeo, matFrame);
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(barrel);

    const plate = makeMesh(`box_hinge_plate_${hTag}`, hingePlateGeo, matRubber);
    plate.position.set(hx, L.lidHingeY - 0.036 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(plate);
  }
  hingeBarrelGeo.dispose();
  hingePlateGeo.dispose();

  // 5. Interior Surprise Star on Coiled Spring + Packed Bonus Tokens
  const springPts = [];
  const springBaseY = L.cavityFloorY + L.liningH - 0.008 * S;
  const springTopY = L.footH + L.baseH * (0.72 + openAmount * 0.26);
  const rSpring = 0.048 * S;
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const ang = t * Math.PI * 6;
    const rad = rSpring * (1 - 0.25 * t);
    springPts.push([Math.cos(ang) * rad, springBaseY + (springTopY - springBaseY) * t, Math.sin(ang) * rad]);
  }
  const springGeo = makeTaperedTube(springPts, 0.011 * S, 24, 8);
  const springMesh = markNamedPart(makeMesh('box_surprise_spring', springGeo, matFrame));
  animGroup.add(springMesh);
  springGeo.dispose();

  const starPts = [];
  const rStarOuter = 0.115 * S;
  const rStarInner = 0.052 * S;
  for (let i = 0; i < 10; i++) {
    const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
    const r = i % 2 === 0 ? rStarOuter : rStarInner;
    starPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.044 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const starMesh = markNamedPart(makeMesh('box_surprise_star', starGeo, matCore, false));
  starMesh.position.set(0, springTopY + rStarOuter * 0.72, 0);
  animGroup.add(starMesh);
  starGeo.dispose();

  const packedTokens = packObjectsInBounds([
    { id: 'center_spring', radius: rSpring + 0.03 * S },
    { id: 'cube_a', radius: 0.058 * S },
    { id: 'cube_b', radius: 0.055 * S },
    { id: 'gem_a', radius: 0.046 * S },
    { id: 'gem_b', radius: 0.046 * S }
  ], innerW * 0.90, innerD * 0.90, 0.012 * S);

  const tokenCubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.082 * S, 0.082 * S, 0.014 * S, 2, smoothVal));
  const tokenGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  for (const item of packedTokens) {
    if (item.id === 'center_spring' || item.overflow) continue;
    const isCube = item.id.startsWith('cube_');
    const tok = makeMesh(`box_interior_${item.id}`, isCube ? tokenCubeGeo : tokenGemGeo, isCube ? matRibbon : matCore, isCube);
    tok.position.set(item.x, L.cavityFloorY + L.liningH + (isCube ? 0.036 * S : 0.032 * S), item.z);
    tok.rotation.set(0.12, item.x * 4.5, -0.08);
    animGroup.add(tok);
  }
  tokenCubeGeo.dispose();
  tokenGemGeo.dispose();

  // 6. Articulated Hollow Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW * 1.03, L.baseW * 0.95, L.lidH, L.baseD * 1.03, L.baseD * 0.95, L.archH, {
    hollow: true, wallThickness: 0.034 * S
  });
  const lidMesh = markNamedPart(makeMesh('mystery_box_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.064 * S, 0.068 * S, L.lidH + 0.016 * S, L.baseD * 1.05, L.baseD * 0.98, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.34], [2, L.baseW * 0.34]]) {
    const band = makeMesh(`box_lid_band_${bIdx}`, lidBandGeo, matFrame);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.026 * S, 0.008 * S, 2, smoothVal));
  const hasp = markNamedPart(makeMesh('box_lid_hasp', haspGeo, matFrame));
  hasp.position.set(0, -0.010 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 7. Structure Knob: Sculpted 3D Gift Ribbon & Bow vs Crowned Plaque
  const lidApexY = L.lidH + L.archH;
  if (L.hasRibbonBow) {
    const collarHalfW = L.baseW * 0.525;
    const collarHalfD = L.baseD * 0.525;
    const collarPts = [
      [-collarHalfW, 0.026 * S, -collarHalfD],
      [collarHalfW, 0.026 * S, -collarHalfD],
      [collarHalfW, 0.026 * S, collarHalfD],
      [-collarHalfW, 0.026 * S, collarHalfD]
    ];
    const collarGeo = makeTaperedTube(collarPts, 0.020 * S, 24, 6, {
      closed: true, profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0]
    });
    const collarMesh = markNamedPart(makeMesh('box_lid_ribbon_collar', collarGeo, matRibbon));
    collarMesh.position.set(0, 0, L.baseD * 0.5);
    lidOffset.add(collarMesh);
    collarGeo.dispose();

    const knotGeo = makeSmoothBlob(0.052 * S, {
      wSeg: 12, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.15, seed: 3
    });
    const knotMesh = markNamedPart(makeMesh('box_bow_knot', knotGeo, matRibbon));
    knotMesh.position.set(0, lidApexY + 0.028 * S, L.baseD * 0.5);
    lidOffset.add(knotMesh);
    knotGeo.dispose();

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const loopPts = [
        [0, lidApexY + 0.022 * S, L.baseD * 0.5],
        [sx * 0.11 * S, lidApexY + 0.125 * S, L.baseD * 0.5 - 0.03 * S],
        [sx * 0.21 * S, lidApexY + 0.088 * S, L.baseD * 0.5],
        [sx * 0.14 * S, lidApexY + 0.008 * S, L.baseD * 0.5 + 0.03 * S],
        [0, lidApexY + 0.018 * S, L.baseD * 0.5]
      ];
      const loopGeo = makeTaperedTube(loopPts, [0.020 * S, 0.034 * S, 0.038 * S, 0.028 * S, 0.020 * S], 20, 8, {
        profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1]
      });
      const loopMesh = makeMesh(`box_bow_loop_${sideTag}`, loopGeo, matRibbon);
      lidOffset.add(loopMesh);
      loopGeo.dispose();

      const tailPts = [
        [sx * 0.02 * S, lidApexY + 0.018 * S, L.baseD * 0.5 + 0.02 * S],
        [sx * 0.11 * S, lidApexY - 0.006 * S, L.baseD * 0.5 + 0.11 * S],
        [sx * 0.17 * S, lidApexY - 0.048 * S, L.baseD * 0.5 + 0.21 * S]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.024 * S, 0.030 * S, 0.022 * S], 14, 6, {
        profile: 'ribbon', aspect: 2.0, normalHint: [0, 1, 0]
      });
      const tailMesh = makeMesh(`box_bow_tail_${sideTag}`, tailGeo, matRibbon);
      lidOffset.add(tailMesh);
      tailGeo.dispose();
    }
  } else {
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.42, 0.026 * S, L.baseD * 0.34, 0.008 * S, 2, smoothVal));
    const plaqueMesh = markNamedPart(makeMesh('box_top_crown_plaque', plaqueGeo, matFrame));
    plaqueMesh.position.set(0, lidApexY + 0.006 * S, L.baseD * 0.5);
    lidOffset.add(plaqueMesh);
    plaqueGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const crownGem = makeMesh('box_top_crown_gem', crownGemGeo, matCore, false);
    crownGem.position.set(0, lidApexY + 0.032 * S, L.baseD * 0.5);
    lidOffset.add(crownGem);
    crownGemGeo.dispose();
  }

  // 8. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.liningH + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidApexY + (L.hasRibbonBow ? 0.085 * S : 0.022 * S), L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_mystery_box_body',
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