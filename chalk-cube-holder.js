// Asset: chalk_cube_holder | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stylized openable billiard chalk cube holder with hollow vaulted flip lid, nested chalk cube & rear belt clip

export const meta = {
  id: 'chalk_cube_holder',
  name: 'Chalk Cube Holder',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['billiards', 'pool', 'snooker', 'chalk', 'holder', 'prop', 'minigame', 'tabletop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside holder cavity for swapping chalk cubes or small tabletop tokens',
    top_stack: 'Top center of flip lid for stacking miniature markers or cue rests'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'club_walnut',
      options: ['club_walnut', 'tournament_obsidian', 'brass_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    holderWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.42,
      step: 0.02
    },
    hasBeltClip: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChalkCube: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Club Walnut Holder',
      values: { colorway: 'club_walnut', accentColor: '', holderWidth: 0.34, hasBeltClip: true, hasChalkCube: true, openAmount: 0.55, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Case',
      values: { colorway: 'tournament_obsidian', accentColor: '', holderWidth: 0.28, hasBeltClip: false, hasChalkCube: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Retro Pro Case',
      values: { colorway: 'brass_retro', accentColor: '', holderWidth: 0.42, hasBeltClip: true, hasChalkCube: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Lounge Holder',
      values: { colorway: 'tournament_obsidian', accentColor: '#00E5FF', holderWidth: 0.36, hasBeltClip: true, hasChalkCube: true, openAmount: 0.65, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tabletop Green Chalk Case',
      values: { colorway: 'brass_retro', accentColor: '#3B8C5A', holderWidth: 0.38, hasBeltClip: false, hasChalkCube: true, openAmount: 0.25, nightMode: false }
    }
  },
  relatedAssets: [
    'billiard_cue_rack',
    'pool_ball_triangle_tray',
    'vintage_score_beads_bar',
    'tabletop_cue_bridge_rest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['club_walnut', 'tournament_obsidian', 'brass_retro'], 'club_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const holderWidth = clamp(options.holderWidth, 0.28, 0.42, 0.34);
  const hasBeltClip = options.hasBeltClip !== undefined ? Boolean(options.hasBeltClip) : true;
  const hasChalkCube = options.hasChalkCube !== undefined ? Boolean(options.hasChalkCube) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, holderWidth, hasBeltClip, hasChalkCube, openAmount, nightMode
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
    club_walnut:         { body: '#8C5834', rubber: '#2D323A', brass: '#D4A24C', steel: '#A8B4C2', felt: '#2E6F40', chalk: '#2F6FD6', dust: '#7BB6F7', paper: '#FFF6E5', glow: '#FF9E2C' },
    tournament_obsidian: { body: '#343B46', rubber: '#23272F', brass: '#C8D2DC', steel: '#525B68', felt: '#255B7A', chalk: '#2F88E8', dust: '#8AD0FF', paper: '#EEF5FB', glow: '#00E5FF' },
    brass_retro:         { body: '#6E4726', rubber: '#3A312C', brass: '#E2B44E', steel: '#7E8794', felt: '#8F2D3A', chalk: '#3B8C5A', dust: '#88D4A2', paper: '#F7EBD2', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.club_walnut;
  const chalkHex = resolveHex(accentColor, pal.chalk);
  const glowHex = resolveHex(accentColor, pal.glow);

  const u = holderWidth / 0.34;
  const footH = 0.018 * u;
  const plinthH = 0.028 * u;
  const cupW = holderWidth;
  const cupD = holderWidth;
  const cupH = 0.235 * u;
  const cupBotY = footH + plinthH - 0.006 * u;
  const wallT = 0.044 * u;
  const cavityDepth = cupH * 0.78;
  const cavityFloorY = cupBotY + cupH - cavityDepth;
  const innerW = cupW - wallT * 2;
  const lidHingeY = cupBotY + cupH;
  const lidHingeZ = -cupD * 0.5;
  const lidH = 0.056 * u;
  const lidArchH = 0.036 * u;
  const lidWallT = 0.024 * u;
  const cubeW = innerW - 0.022 * u;
  const cubeH = cavityDepth + 0.018 * u;
  const rRivet = 0.0095 * u;
  const rPin = 0.010 * u;
  const rButton = 0.024 * u;
  const rRing = 0.026 * u;
  const rScuffer = 0.042 * u;

  const L = strictLayout({
    u, footH, plinthH, cupW, cupD, cupH, cupBotY, wallT, cavityDepth, cavityFloorY,
    innerW, lidHingeY, lidHingeZ, lidH, lidArchH, lidWallT, cubeW, cubeH,
    rRivet, rPin, rButton, rRing, rScuffer
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matBody = makeMat('mat_holder_body', 'wood_natural', {
    color: pal.body, roughness: 0.72, metalness: 0.03,
    microKind: colorway === 'tournament_obsidian' ? 'carbon_weave' : 'wood'
  });
  const matRubber = makeMat('mat_holder_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_holder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_holder_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matFelt = makeMat('mat_holder_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matChalk = makeMat('mat_chalk_cube', 'stone_mineral', {
    color: chalkHex, roughness: 0.92, metalness: 0.0, microKind: 'stone'
  });
  const matDust = makeMat('mat_chalk_dust', 'stone_mineral', {
    color: pal.dust, roughness: 0.94, metalness: 0.0
  });
  const matPaper = makeMat('mat_chalk_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.76, metalness: 0.02
  });
  const matGlow = makeMat('mat_holder_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.club_walnut;
    const cHex = rHex(applied.accentColor, p.chalk);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_holder_body) matByName.mat_holder_body.color.set(p.body);
    if (matByName.mat_holder_rubber) matByName.mat_holder_rubber.color.set(p.rubber);
    if (matByName.mat_holder_brass) matByName.mat_holder_brass.color.set(p.brass);
    if (matByName.mat_holder_steel) matByName.mat_holder_steel.color.set(p.steel);
    if (matByName.mat_holder_felt) matByName.mat_holder_felt.color.set(p.felt);
    if (matByName.mat_chalk_cube) matByName.mat_chalk_cube.color.set(cHex);
    if (matByName.mat_chalk_dust) matByName.mat_chalk_dust.color.set(p.dust);
    if (matByName.mat_chalk_paper) matByName.mat_chalk_paper.color.set(p.paper);
    if (matByName.mat_holder_glow) {
      matByName.mat_holder_glow.color.set(gHex);
      setDayEmissive(matByName.mat_holder_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_holder_glow, gHex, 1.40);
    }
  });

  // 1. Primary Base: 4 Rubber Feet + Stepped Weighted Plinth + Hollow Cup
  const footGeo = makeRoundedBox(0.068 * L.u, L.footH, 0.068 * L.u, 0.008 * L.u, 2, smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`holder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cupW * 0.5 - 0.052 * L.u), L.footH * 0.5, sz * (L.cupD * 0.5 - 0.052 * L.u));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cupW * 0.92, L.plinthH, L.cupD * 0.92, 0.010 * L.u, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('holder_plinth', plinthGeo, matBrass));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cupGeo = makeRecessedPanel(L.cupW, L.cupH, L.cupD, L.wallT, L.cavityDepth, 0.012 * L.u, { upAxis: '+y' });
  const cupMesh = markNamedPart(makeMesh('holder_cup', cupGeo, matBody));
  cupMesh.position.set(0, L.cupBotY + L.cupH * 0.5, 0);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  // 2. Perimeter Rubber Grip Collar (continuous hollow loop around outer cup wall)
  const collarOut = L.cupW * 0.5 + 0.008 * L.u;
  const collarY = L.cupBotY + L.cupH * 0.34;
  const collarPts = [
    [-collarOut, collarY, collarOut],
    [collarOut, collarY, collarOut],
    [collarOut, collarY, -collarOut],
    [-collarOut, collarY, -collarOut]
  ];
  const collarGeo = makeTaperedTube(collarPts, 0.014 * L.u, 24, 8, {
    closed: true, profile: 'strap', aspect: 2.4, normalHint: [0, 1, 0]
  });
  const collarMesh = markNamedPart(makeMesh('holder_grip_collar', collarGeo, matRubber));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 3. Corner Metal Guards, Rivets & Side Tactile Grip Ribs
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * L.u, L.cupH * 0.90, 0.036 * L.u, 0.008 * L.u, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const guard = makeMesh(`holder_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      guard.position.set(sx * (L.cupW * 0.5 - 0.006 * L.u), L.cupBotY + L.cupH * 0.50, sz * (L.cupD * 0.5 - 0.006 * L.u));
      animGroup.add(guard);

      for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.78]]) {
        const rivet = makeMesh(`holder_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ryIdx}`, rivetGeo, matSteel);
        rivet.position.set(sx * (L.cupW * 0.5 - 0.004 * L.u), L.cupBotY + L.cupH * ryFrac, sz * (L.cupD * 0.5 + 0.010 * L.u));
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * L.u, 0.015 * L.u, L.cupD * 0.56, 0.005 * L.u, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const [ri, ryFrac] of [[1, 0.56], [2, 0.70], [3, 0.84]]) {
      const rib = makeMesh(`holder_side_rib_${sx > 0 ? 'l' : 'r'}_${ri}`, ribGeo, matRubber);
      rib.position.set(sx * (L.cupW * 0.5 + 0.003 * L.u), L.cupBotY + L.cupH * ryFrac, 0);
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // Asymmetric Side Lanyard D-Ring Loop (+X upper-rear side)
  const studGeo = makeLatheProfile([[0, 0], [0.016 * L.u, 0], [0.018 * L.u, 0.014 * L.u], [0.012 * L.u, 0.022 * L.u], [0, 0.022 * L.u]], 12);
  const studMesh = makeMesh('holder_lanyard_stud', studGeo, matBrass);
  studMesh.rotation.z = -Math.PI * 0.5;
  studMesh.position.set(L.cupW * 0.5 - 0.006 * L.u, L.cupBotY + L.cupH * 0.78, -L.cupD * 0.24);
  animGroup.add(studMesh);
  studGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(0.024 * L.u, 0.006 * L.u, 8, 16);
  const dRingMesh = markNamedPart(makeMesh('holder_lanyard_ring', dRingGeo, matSteel));
  dRingMesh.rotation.y = Math.PI * 0.5;
  dRingMesh.position.set(L.cupW * 0.5 + 0.020 * L.u, L.cupBotY + L.cupH * 0.78 - 0.016 * L.u, -L.cupD * 0.24);
  animGroup.add(dRingMesh);
  dRingGeo.dispose();

  // 4. Front Magnetic Snap Latch + Localized Emissive Status Ring + Branded Decal
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * L.u, 0.036 * L.u], [0.048 * L.u, 0.036 * L.u], [0.038 * L.u, -0.040 * L.u], [0, -0.054 * L.u], [-0.038 * L.u, -0.040 * L.u]],
    0.018 * L.u, 0.005 * L.u, { axis: 'z', cornerRadius: 0.007 * L.u, bevelSegments: 2 }
  ));
  const latchPlate = markNamedPart(makeMesh('holder_latch_plate', latchPlateGeo, matBrass));
  latchPlate.position.set(0, L.lidHingeY - 0.046 * L.u, L.cupD * 0.5 + 0.006 * L.u);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const btnGeo = makeLatheProfile([
    [0, 0], [L.rButton, 0], [L.rButton, 0.010 * L.u], [L.rButton * 0.82, 0.018 * L.u], [0, 0.018 * L.u]
  ], 16);
  const btnMesh = makeMesh('holder_latch_button', btnGeo, matSteel);
  btnMesh.rotation.x = Math.PI * 0.5;
  btnMesh.position.set(0, L.lidHingeY - 0.044 * L.u, L.cupD * 0.5 + 0.014 * L.u);
  animGroup.add(btnMesh);
  btnGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rRing, 0.0045 * L.u, 8, 20);
  const glowRingMesh = markNamedPart(makeMesh('holder_status_ring', glowRingGeo, matGlow, false));
  glowRingMesh.position.set(0, L.lidHingeY - 0.044 * L.u, L.cupD * 0.5 + 0.020 * L.u);
  animGroup.add(glowRingMesh);
  glowRingGeo.dispose();

  const matFrontBadge = makeCanvasDecal('mat_holder_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(54, h * 0.5, 24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('8', 54, h * 0.5 + 2, 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PRO CHALK', 92, h * 0.42, w - 114);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('CLUB SERIES', 92, h * 0.68, w - 114);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('holder_front_badge', cupMesh, matFrontBadge, [0.155 * L.u, 0.068 * L.u], {
    face: '+z',
    offsetUV: [0, -0.058 * L.u],
    surfaceOffset: 0.0045 * L.u,
    parent: animGroup
  });

  // 5. Interior Felt Cushion & Optional Nested Chalk Cube
  const feltGeo = makeRoundedBox(L.innerW - 0.010 * L.u, 0.014 * L.u, L.innerW - 0.010 * L.u, 0.004 * L.u, 1, 2.4);
  const feltMesh = makeMesh('holder_felt_liner', feltGeo, matFelt);
  feltMesh.position.set(0, L.cavityFloorY + 0.007 * L.u, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  if (hasChalkCube) {
    const chalkGeo = makeRecessedPanel(L.cubeW, L.cubeH, L.cubeW, L.cubeW * 0.19, L.cubeH * 0.22, 0.008 * L.u, { upAxis: '+y' });
    const chalkMesh = markNamedPart(makeMesh('chalk_cube_body', chalkGeo, matChalk));
    chalkMesh.position.set(0, L.cavityFloorY + 0.012 * L.u + L.cubeH * 0.5, 0);
    animGroup.add(chalkMesh);
    chalkGeo.dispose();

    const dustGeo = makeSmoothBlob(L.cubeW * 0.25, {
      wSeg: 12, hSeg: 8, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.22, scaleZ: 1.0, seed: 19
    });
    const dustMesh = makeMesh('chalk_crater_dust', dustGeo, matDust);
    dustMesh.position.set(0, L.cavityFloorY + 0.012 * L.u + L.cubeH - L.cubeH * 0.19, 0);
    animGroup.add(dustMesh);
    dustGeo.dispose();

    // Paper foil wrapper sleeve around lower 76% of the chalk cube
    const wrapOut = L.cubeW * 0.5 + 0.0045 * L.u;
    const wrapY = L.cavityFloorY + 0.012 * L.u + L.cubeH * 0.40;
    const wrapPts = [
      [-wrapOut, wrapY, wrapOut],
      [wrapOut, wrapY, wrapOut],
      [wrapOut, wrapY, -wrapOut],
      [-wrapOut, wrapY, -wrapOut]
    ];
    const wrapGeo = makeTaperedTube(wrapPts, 0.005 * L.u, 20, 6, {
      closed: true, profile: 'strap', aspect: 9.5, normalHint: [0, 1, 0]
    });
    const wrapMesh = markNamedPart(makeMesh('chalk_paper_wrapper', wrapGeo, matPaper));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const matChalkDecal = makeCanvasDecal('mat_chalk_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2F6FD6';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MASTER', w * 0.5, h * 0.38, w - 32);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('CUE CHALK', w * 0.5, h * 0.70, w - 32);
    }, { width: 192, height: 128, roughness: 0.70, metalness: 0.02 });
    mountSurfaceDecal('chalk_wrapper_label', chalkMesh, matChalkDecal, [L.cubeW * 0.76, L.cubeH * 0.44], {
      face: '+z',
      offsetUV: [0, -0.014 * L.u],
      surfaceOffset: 0.009 * L.u,
      parent: animGroup
    });
  }

  // 6. Rear Hinge Barrels + Optional Magnetic Belt Clip & Cue-Tip Scuffer
  const barrelGeo = makeLatheProfile([
    [0, -0.026 * L.u], [0.016 * L.u, -0.026 * L.u], [0.016 * L.u, 0.026 * L.u], [0, 0.026 * L.u]
  ], 12);
  for (const [hi, hx] of [[1, -L.cupW * 0.28], [2, L.cupW * 0.28]]) {
    const barrel = makeMesh(`holder_hinge_barrel_${hi}`, barrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * L.u);
    animGroup.add(barrel);
  }
  barrelGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -L.cupW * 0.36], [L.rPin, -L.cupW * 0.36], [L.rPin, L.cupW * 0.36], [0, L.cupW * 0.36]
  ], 10);
  const pinMesh = makeMesh('holder_hinge_pin', pinGeo, matSteel);
  pinMesh.rotation.z = Math.PI * 0.5;
  pinMesh.position.set(0, L.lidHingeY, L.lidHingeZ - 0.008 * L.u);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  if (hasBeltClip) {
    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cupW * 0.56, L.cupH * 0.58, 0.022 * L.u, 0.006 * L.u, 2, smooth));
    const mountPlate = markNamedPart(makeMesh('holder_clip_plate', mountPlateGeo, matSteel));
    mountPlate.position.set(0, L.cupBotY + L.cupH * 0.44, -L.cupD * 0.5 - 0.006 * L.u);
    animGroup.add(mountPlate);
    mountPlateGeo.dispose();

    // Spring-steel curved belt clip arm extruded along X (u -> +Z, rotated PI around Y to face -Z)
    const clipProfile = [
      [0.0, 0.056 * L.u],
      [0.028 * L.u, 0.056 * L.u],
      [0.034 * L.u, 0.030 * L.u],
      [0.030 * L.u, -0.050 * L.u],
      [0.044 * L.u, -0.078 * L.u],
      [0.032 * L.u, -0.084 * L.u],
      [0.016 * L.u, -0.052 * L.u],
      [0.018 * L.u, 0.034 * L.u],
      [0.0, 0.038 * L.u]
    ];
    const clipArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clipProfile, 0.072 * L.u, 0.004 * L.u, {
      axis: 'x', cornerRadius: 0.005 * L.u, bevelSegments: 1
    }));
    const clipArm = markNamedPart(makeMesh('holder_belt_clip', clipArmGeo, matBrass));
    clipArm.rotation.y = Math.PI;
    clipArm.position.set(0, L.cupBotY + L.cupH * 0.44, -L.cupD * 0.5 - 0.012 * L.u);
    animGroup.add(clipArm);
    clipArmGeo.dispose();

    // Circular Cue-Tip Scuffer Pad mounted on the clip outer face
    const scufferGeo = makeLatheProfile([
      [0, 0], [L.rScuffer, 0], [L.rScuffer, 0.008 * L.u], [L.rScuffer * 0.90, 0.012 * L.u], [0, 0.012 * L.u]
    ], 18);
    const scufferMesh = markNamedPart(makeMesh('holder_tip_scuffer', scufferGeo, matSteel));
    scufferMesh.rotation.x = -Math.PI * 0.5;
    scufferMesh.position.set(0, L.cupBotY + L.cupH * 0.44, -L.cupD * 0.5 - 0.042 * L.u);
    animGroup.add(scufferMesh);
    scufferGeo.dispose();

    const matScufferDecal = makeCanvasDecal('mat_scuffer_grit_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3A414A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9BA7B5';
      ctx2d.lineWidth = 3;
      for (let i = -w; i < w * 2; i += 14) {
        ctx2d.beginPath();
        ctx2d.moveTo(i, 0);
        ctx2d.lineTo(i + h, h);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(i + h, 0);
        ctx2d.lineTo(i, h);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
      ctx2d.stroke();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.78, metalness: 0.32 });
    mountSurfaceDecal('holder_scuffer_grit', scufferMesh, matScufferDecal, [L.rScuffer * 1.70, L.rScuffer * 1.70], {
      face: '-z',
      shape: 'circle',
      surfaceOffset: 0.004 * L.u,
      parent: animGroup
    });
  }

  // 7. Articulated Hinged Flip-Top Lid (Zeroed Rest Pose + Hollow Vaulted Shell)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.cupW, L.cupW * 0.94, L.lidH, L.cupD, L.cupD * 0.94, L.lidArchH, {
    hollow: true, wallThickness: L.lidWallT
  });
  const lidMesh = markNamedPart(makeMesh('holder_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.cupD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid Trim Bands (hollow vaulted ribs matching lid contour)
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.036 * L.u, 0.038 * L.u, L.lidH + 0.012 * L.u, L.cupD + 0.016 * L.u, L.cupD * 0.94 + 0.016 * L.u, L.lidArchH + 0.010 * L.u,
    { hollow: true, wallThickness: 0.020 * L.u }
  ));
  for (const [bi, bx] of [[1, -L.cupW * 0.28], [2, L.cupW * 0.28]]) {
    const band = makeMesh(`holder_lid_band_${bi}`, lidBandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.cupD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Top-Down Hero Detail: Raised Medallion Bezel & Circular Crest Decal on Lid Crown
  const medallionGeo = makeLatheProfile([
    [0, 0], [0.068 * L.u, 0], [0.072 * L.u, 0.008 * L.u], [0.062 * L.u, 0.016 * L.u], [0, 0.016 * L.u]
  ], 20);
  const medallionMesh = markNamedPart(makeMesh('holder_lid_medallion', medallionGeo, matBrass));
  medallionMesh.position.set(0, L.lidH + L.lidArchH - 0.005 * L.u, L.cupD * 0.5);
  lidOffset.add(medallionMesh);
  medallionGeo.dispose();

  const matLidCrest = makeCanvasDecal('mat_lid_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232832';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('8', w * 0.5, h * 0.52, w * 0.42);
  }, { width: 192, height: 192, clipCircle: true, roughness: 0.28, metalness: 0.24 });
  mountSurfaceDecal('holder_lid_crest', medallionMesh, matLidCrest, [0.108 * L.u, 0.108 * L.u], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * L.u,
    parent: lidOffset
  });

  // Front Thumb-Lift Tab on Lid
  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * L.u, 0.020 * L.u, 0.032 * L.u, 0.006 * L.u, 2, smooth));
  const lidTab = markNamedPart(makeMesh('holder_lid_tab', lidTabGeo, matBrass));
  lidTab.position.set(0, 0.014 * L.u, L.cupD + 0.008 * L.u);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.012 * L.u, L.cupD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_chalk_cube_holder',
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