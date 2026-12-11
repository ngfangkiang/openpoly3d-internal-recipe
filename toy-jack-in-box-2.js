// Asset: toy_jack_in_box | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Vinyl Chibi Pop-Up Toy

export const meta = {
  id: 'toy_jack_in_box',
  name: 'Toy Jack-in-the-Box',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_toy', 'customizable_colorway'],
  sceneTags: ['holiday', 'toy', 'jack_in_box', 'jester', 'gift', 'prop', 'playful'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside toy box cavity for hidden gifts, pickups, or surprise VFX',
    top_stack: 'Top center of the hinged lid for stacking small holiday toys or ribbons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_circus',
      options: ['classic_circus', 'royal_harlequin', 'pastel_nursery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasJesterPop: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Circus Jack',
      values: { colorway: 'classic_circus', accentColor: '', boxWidth: 0.44, hasJesterPop: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Music Cube',
      values: { colorway: 'royal_harlequin', accentColor: '', boxWidth: 0.34, hasJesterPop: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Nursery Toy',
      values: { colorway: 'pastel_nursery', accentColor: '', boxWidth: 0.56, hasJesterPop: true, openAmount: 1.0, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Starlight Night Box',
      values: { colorway: 'royal_harlequin', accentColor: '#00E5FF', boxWidth: 0.46, hasJesterPop: true, openAmount: 0.90, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Vintage Box',
      values: { colorway: 'classic_circus', accentColor: '#FF9E2C', boxWidth: 0.50, hasJesterPop: false, openAmount: 0.65, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_rocking_horse',
    'windup_tin_robot',
    'painted_spinning_top',
    'wrapped_holiday_gift_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeVinylHead, buildStylizedEye, evalVinylHeadPoint,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_circus', 'royal_harlequin', 'pastel_nursery'], 'classic_circus');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.34, 0.56, 0.44);
  const hasJesterPop = options.hasJesterPop !== undefined ? Boolean(options.hasJesterPop) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasJesterPop, openAmount, nightMode, scale: scaleVal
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
    classic_circus: {
      box: '#C93B4B', wood: '#9C6B3F', trim: '#D4A24C', steel: '#C2CDD8',
      clothA: '#2F6FD6', clothB: '#F4C430', lining: '#4C1A24',
      skin: '#F4C6A8', nose: '#E03E3E', blush: '#FF8A80', glow: '#FF9E2C', iris: '#2B7CD3'
    },
    royal_harlequin: {
      box: '#2B4C8C', wood: '#6E4726', trim: '#E6B84C', steel: '#B8C4D0',
      clothA: '#7A3BA8', clothB: '#E85D75', lining: '#241B40',
      skin: '#F6CEB2', nose: '#FF4F7B', blush: '#FF94A8', glow: '#00E5FF', iris: '#6A4CE0'
    },
    pastel_nursery: {
      box: '#5BB5A2', wood: '#C59663', trim: '#E8BC64', steel: '#D0DCE5',
      clothA: '#F28CA3', clothB: '#FFE066', lining: '#355E58',
      skin: '#F8D4BC', nose: '#FF708D', blush: '#FFA6B8', glow: '#FFD166', iris: '#3A9D8F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_circus;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = boxW * 0.96;
  const boxD = boxW;
  const wallT = 0.036 * S;
  const footH = 0.032 * S;
  const recessDepth = boxH * 0.78;
  const cavityFloorY = footH + boxH - recessDepth;
  const hingeY = footH + boxH;
  const hingeZ = -boxD * 0.5;
  const lidH = 0.044 * S;
  const crankY = footH + boxH * 0.52;
  const crankX = boxW * 0.5 + 0.012 * S;
  const popTravel = boxH * 0.64;
  const popRatio = openAmount >= 0.20 ? clamp((openAmount - 0.15) / 0.85, 0.08, 1.0, 0.85) : 0.0;
  const popY = popRatio * popTravel;
  const headH = boxW * 0.37;
  const collarY = 0.042 * S;
  const torsoH = boxW * 0.22;
  const rSpring = boxW * 0.12;
  const L = strictLayout({
    S, boxW, boxH, boxD, wallT, footH, recessDepth, cavityFloorY,
    hingeY, hingeZ, lidH, crankY, crankX, popTravel, popRatio, popY,
    headH, collarY, torsoH, rSpring,
    hasJesterPop: hasJesterPop ? 1 : 0
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matBoxPaint = makeMat('mat_toy_box_paint', 'primary_surface', { color: pal.box, roughness: 0.44, metalness: 0.04 });
  const matWood = makeMat('mat_toy_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matBrass = makeMat('mat_toy_brass', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matSteel = makeMat('mat_toy_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matClothA = makeMat('mat_jester_cloth_a', 'cloth_accent', { color: pal.clothA, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
  const matClothB = makeMat('mat_jester_cloth_b', 'secondary_trim', { color: pal.clothB, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold' });
  const matLining = makeMat('mat_box_lining', 'cloth_accent', { color: pal.lining, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
  const matSkin = makeMat('mat_jester_skin', 'organic_skin', { color: pal.skin, roughness: 0.42, metalness: 0.02 });
  const matNose = makeMat('mat_jester_nose', 'secondary_trim', { color: pal.nose, roughness: 0.18, metalness: 0.05 });
  const matBlush = makeMat('mat_jester_blush', 'organic_skin', { color: pal.blush, roughness: 0.52, metalness: 0.01 });
  const matGlow = makeMat('mat_toy_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_circus;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_toy_box_paint) matByName.mat_toy_box_paint.color.set(p.box);
    if (matByName.mat_toy_wood) matByName.mat_toy_wood.color.set(p.wood);
    if (matByName.mat_toy_brass) matByName.mat_toy_brass.color.set(p.trim);
    if (matByName.mat_toy_steel) matByName.mat_toy_steel.color.set(p.steel);
    if (matByName.mat_jester_cloth_a) matByName.mat_jester_cloth_a.color.set(p.clothA);
    if (matByName.mat_jester_cloth_b) matByName.mat_jester_cloth_b.color.set(p.clothB);
    if (matByName.mat_box_lining) matByName.mat_box_lining.color.set(p.lining);
    if (matByName.mat_jester_skin) matByName.mat_jester_skin.color.set(p.skin);
    if (matByName.mat_jester_nose) matByName.mat_jester_nose.color.set(p.nose);
    if (matByName.mat_jester_blush) matByName.mat_jester_blush.color.set(p.blush);
    if (matByName.mat_toy_glow) {
      matByName.mat_toy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_toy_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_toy_glow, gHex, 1.35);
    }
  });

  // 1. Hollow Toy Cube Base & Velvet Floor Lining
  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.recessDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('toy_box_base', baseGeo, matBoxPaint));
  baseMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const liningGeo = makeRoundedBox(L.boxW - L.wallT * 2.15, 0.014 * S, L.boxD - L.wallT * 2.15, 0.005 * S, 1, 2.4);
  const liningMesh = makeMesh('box_interior_lining', liningGeo, matLining);
  liningMesh.position.set(0, L.cavityFloorY + 0.004 * S, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  // Stepped wood plinth rim & upper brass lip collar (non-coplanar clearance >= 0.008*S)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.022 * S, 0.028 * S, L.boxD + 0.022 * S, 0.009 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('box_plinth_rim', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + 0.012 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const upperRimGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.boxW + 0.018 * S, 0.022 * S, L.boxD + 0.018 * S, L.wallT * 1.12, 0.018 * S, 0.006 * S, { upAxis: '+y' }));
  const upperRimMesh = makeMesh('box_top_collar', upperRimGeo, matBrass);
  upperRimMesh.position.set(0, L.hingeY - 0.009 * S, 0);
  animGroup.add(upperRimMesh);
  upperRimGeo.dispose();

  // Corner bun feet, corner trim rails, & 1.5x domed rivets
  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.036 * S, 0.012 * S], [0.032 * S, L.footH], [0, L.footH]
  ], lodSeg(12, 8));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.boxH - 0.034 * S, 0.034 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`box_foot_${tag}`, footGeo, matWood);
      foot.position.set(sx * (L.boxW * 0.5 - 0.044 * S), 0, sz * (L.boxD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const post = makeMesh(`box_corner_${tag}`, cornerGeo, matBrass);
      post.position.set(sx * (L.boxW * 0.5 - 0.008 * S), L.footH + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.008 * S));
      animGroup.add(post);

      for (const [ri, ry] of [L.footH + L.boxH * 0.22, L.footH + L.boxH * 0.78].entries()) {
        const rivet = makeMesh(`box_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.boxW * 0.5 + 0.006 * S), ry, sz * (L.boxD * 0.5 + 0.006 * S));
        animGroup.add(rivet);
      }
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Rear barrel hinge knuckles (back_34 detail)
  const knuckleGeo = makeLatheProfile([
    [0, -0.026 * S], [0.015 * S, -0.026 * S], [0.017 * S, 0], [0.015 * S, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(10, 8));
  for (const [ki, kx] of [-L.boxW * 0.28, L.boxW * 0.28].entries()) {
    const knuckle = makeMesh(`hinge_knuckle_${ki === 0 ? 'r' : 'l'}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(kx, L.hingeY, L.hingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // Front brass clasp plate & glowing release button gem
  const latchPts = [
    [-0.044 * S, 0.032 * S], [0.044 * S, 0.032 * S], [0.036 * S, -0.032 * S],
    [0, -0.052 * S], [-0.036 * S, -0.032 * S]
  ];
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(latchPts, 0.016 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const latchMesh = markNamedPart(makeMesh('front_latch_plate', latchGeo, matBrass));
  latchMesh.position.set(0, L.hingeY - 0.038 * S, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const latchGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const latchGem = makeMesh('front_latch_gem', latchGemGeo, matGlow, false);
  latchGem.position.set(0, L.hingeY - 0.036 * S, L.boxD * 0.5 + 0.020 * S);
  animGroup.add(latchGem);
  latchGemGeo.dispose();

  // Circus graphic decals (front +Z, side -X, back -Z maker plaque)
  const matCircusDecal = makeCanvasDecal('mat_toy_circus_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.clothA;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 24);
    ctx2d.lineTo(w - 24, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 24);
    ctx2d.lineTo(24, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = pal.clothB;
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
      const rad = i % 2 === 0 ? w * 0.24 : w * 0.11;
      const px = w * 0.5 + Math.cos(ang) * rad;
      const py = h * 0.5 + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.06 });

  mountSurfaceDecal('box_front_star_decal', baseMesh, matCircusDecal, [L.boxW * 0.56, L.boxH * 0.52], {
    face: '+z', offsetUV: [0, -0.028 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('box_side_star_decal', baseMesh, matCircusDecal, [L.boxD * 0.58, L.boxH * 0.56], {
    face: '-x', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const matBackPlaque = makeCanvasDecal('mat_toy_back_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2B18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFE4A0';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOY WORKS', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NO. 1924', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('box_back_plaque', baseMesh, matBackPlaque, [L.boxW * 0.52, L.boxH * 0.26], {
    face: '-z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Side Hand-Crank Mechanism (+X face, visible in hero front_34)
  const escGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.008 * S], [0.032 * S, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(14, 10));
  const escMesh = markNamedPart(makeMesh('crank_escutcheon', escGeo, matBrass));
  escMesh.rotation.z = -Math.PI * 0.5;
  escMesh.position.set(L.boxW * 0.5 - 0.002 * S, L.crankY, 0);
  animGroup.add(escMesh);
  escGeo.dispose();

  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.crankX, L.crankY, 0], {
    role: 'hand_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const crankAxle = makeStrutBetween('crank_axle', [-0.024 * S, 0, 0], [0.052 * S, 0, 0], 0.012 * S, matSteel, {
    radialSeg: 10, parent: crankPivot
  });
  crankAxle.userData.partRole = 'crank_axle';

  const crankArmGeo = makeTaperedTube([
    [0.046 * S, 0, 0],
    [0.052 * S, 0.048 * S, 0.010 * S],
    [0.056 * S, 0.098 * S, 0.016 * S]
  ], [0.012 * S, 0.010 * S, 0.009 * S], 10, 8, { profile: 'strap', aspect: 0.65 });
  const crankArm = markNamedPart(makeMesh('crank_arm', crankArmGeo, matBrass));
  crankPivot.add(crankArm);
  crankArmGeo.dispose();

  const crankKnobGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.013 * S, 0.018 * S],
    [0.024 * S, 0.042 * S], [0.022 * S, 0.068 * S], [0.010 * S, 0.078 * S], [0, 0.080 * S]
  ], lodSeg(14, 10));
  const crankKnob = markNamedPart(makeMesh('crank_knob', crankKnobGeo, matWood));
  crankKnob.rotation.z = -Math.PI * 0.5;
  crankKnob.position.set(0.050 * S, 0.096 * S, 0.016 * S);
  crankPivot.add(crankKnob);
  crankKnobGeo.dispose();

  // 3. Hinged Lid Assembly (Zeroed Rest Pose + Preview Offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.72, 0, 0] });

  const lidPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.020 * S, L.lidH, L.boxD + 0.020 * S, 0.010 * S, 2, smooth));
  const lidPanel = markNamedPart(makeMesh('box_lid_panel', lidPanelGeo, matBoxPaint));
  lidPanel.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidPanel);
  lidPanelGeo.dispose();

  const lidCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.80, 0.018 * S, L.boxD * 0.80, 0.007 * S, 1, 2.5));
  const lidCrown = makeMesh('box_lid_crown', lidCrownGeo, matBrass);
  lidCrown.position.set(0, L.lidH + 0.007 * S, L.boxD * 0.5);
  lidOffset.add(lidCrown);
  lidCrownGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const lidHasp = makeMesh('box_lid_hasp', lidHaspGeo, matBrass);
  lidHasp.position.set(0, -0.008 * S, L.boxD + 0.014 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  const matLidMedallion = makeCanvasDecal('mat_lid_medallion', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.clothA;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFE082';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE082';
    ctx2d.beginPath();
    for (let i = 0; i < 12; i++) {
      const ang = (i * Math.PI) / 6;
      const rad = i % 2 === 0 ? w * 0.34 : w * 0.16;
      const px = w * 0.5 + Math.cos(ang) * rad;
      const py = h * 0.5 + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.22 });

  mountSurfaceDecal('lid_top_medallion', lidCrown, matLidMedallion, [L.boxW * 0.56, L.boxD * 0.56], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: lidOffset
  });

  // 4. Spring-Mounted Vinyl-Chibi Jester Pop-Up Assembly
  let jackPopOffset = null;
  if (hasJesterPop) {
    const jackPopPivot = markNamedPart(mountPivotAtLocal('jack_pop_pivot', animGroup, [0, L.cavityFloorY, 0], {
      role: 'jester_pop',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [0, L.popTravel] },
      defaultOpenRatio: L.popRatio
    }));
    jackPopOffset = makeOffsetGroup(jackPopPivot, 'jack_pop_offset', { rot: [0, 0, 0], pos: [0, L.popY, 0] });

    // Coiled steel helical spring anchored from cavity floor to jester base
    const springStartY = L.cavityFloorY - 0.006 * S;
    const springEndY = L.cavityFloorY + L.popY + L.collarY * 0.65;
    const springSpan = Math.max(0.042 * S, springEndY - springStartY);
    const coilTurns = 5.5;
    const coilPts = [];
    const coilSteps = 44;
    for (let i = 0; i <= coilSteps; i++) {
      const t = i / coilSteps;
      const ang = t * Math.PI * 2 * coilTurns;
      const rCoil = L.rSpring * (0.92 - 0.14 * t);
      coilPts.push([
        Math.cos(ang) * rCoil,
        springStartY + t * springSpan,
        Math.sin(ang) * rCoil
      ]);
    }
    const springGeo = makeTaperedTube(coilPts, 0.0085 * S, lodSeg(44, 28), lodSeg(8, 6));
    const springMesh = markNamedPart(makeMesh('jester_coil_spring', springGeo, matSteel));
    animGroup.add(springMesh);
    springGeo.dispose();

    // Spring seat collar & jester torso
    const seatGeo = makeLatheProfile([
      [0, 0], [L.rSpring * 0.92, 0], [L.rSpring * 1.05, 0.022 * S],
      [L.rSpring * 0.86, 0.045 * S], [0, 0.045 * S]
    ], lodSeg(14, 10));
    const seatMesh = makeMesh('jester_spring_cup', seatGeo, matBrass);
    seatMesh.position.set(0, 0.012 * S, 0);
    jackPopOffset.add(seatMesh);
    seatGeo.dispose();

    const torsoGeo = makeLatheProfile([
      [0, 0],
      [L.boxW * 0.16, 0.012 * S],
      [L.boxW * 0.21, L.torsoH * 0.42],
      [L.boxW * 0.15, L.torsoH * 0.85],
      [L.boxW * 0.10, L.torsoH],
      [0, L.torsoH]
    ], lodSeg(16, 12));
    const torsoMesh = markNamedPart(makeMesh('jester_torso', torsoGeo, matClothA));
    torsoMesh.position.set(0, L.collarY, 0);
    jackPopOffset.add(torsoMesh);
    torsoGeo.dispose();

    // Scalloped clown ruff collar (8 alternating petals around neck)
    const ruffY = L.collarY + L.torsoH * 0.88;
    const petalGeo = makeBeveledExtrude([
      [-0.024 * S, 0], [0.024 * S, 0], [0.036 * S, 0.056 * S], [0, 0.074 * S], [-0.036 * S, 0.056 * S]
    ], 0.012 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 });
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const petal = makeMesh(`jester_ruff_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matClothB : matClothA);
      petal.position.set(Math.sin(ang) * 0.046 * S, ruffY, Math.cos(ang) * 0.046 * S);
      petal.rotation.set(0.32, ang, 0);
      jackPopOffset.add(petal);
    }
    petalGeo.dispose();

    // Cheerful waving vinyl mitten arms
    const handGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const armGeo = makeTaperedTube([
        [sx * L.boxW * 0.15, L.collarY + L.torsoH * 0.62, 0.012 * S],
        [sx * L.boxW * 0.29, L.collarY + L.torsoH * 0.88, 0.048 * S],
        [sx * L.boxW * 0.34, L.collarY + L.torsoH * 1.18, 0.072 * S]
      ], [0.022 * S, 0.019 * S, 0.017 * S], 10, 8);
      const armMesh = makeMesh(`jester_arm_${side}`, armGeo, sx > 0 ? matClothB : matClothA);
      jackPopOffset.add(armMesh);
      armGeo.dispose();

      const hand = makeMesh(`jester_hand_${side}`, handGeo, matSkin);
      hand.position.set(sx * L.boxW * 0.34, L.collarY + L.torsoH * 1.22, 0.076 * S);
      jackPopOffset.add(hand);
    }
    handGeo.dispose();

    // Sculpted vinyl-chibi head + eyes + red clown nose + blush + smile
    const headBaseY = L.collarY + L.torsoH * 0.92;
    const headCenterY = headBaseY + L.headH * 0.46;
    const headGeo = makeVinylHead(L.headH, lodSeg(20, 14));
    const headMesh = markNamedPart(makeMesh('jester_head', headGeo, matSkin));
    headMesh.position.set(0, headCenterY, 0);
    jackPopOffset.add(headMesh);
    headGeo.dispose();

    const rEye = L.headH * 0.145;
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const eyePt = evalVinylHeadPoint(L.headH, sx * 22, 6, -0.002 * S);
      const eyeRes = buildStylizedEye(`jester_eye_${side}`, {
        radius: rEye,
        irisColor: pal.iris,
        pupilShape: 'round',
        highlightStyle: 'anime_dual',
        showLash: false
      });
      eyeRes.group.position.set(eyePt[0], headCenterY + eyePt[1], eyePt[2]);
      eyeRes.group.rotation.y = sx * 0.22;
      jackPopOffset.add(eyeRes.group);

      const cheekPt = evalVinylHeadPoint(L.headH, sx * 36, -12, 0.001 * S);
      const cheek = makeMesh(`jester_blush_${side}`, new THREE.SphereGeometry(L.headH * 0.095, 10, 8), matBlush, false);
      cheek.scale.set(1.2, 0.72, 0.45);
      cheek.position.set(cheekPt[0], headCenterY + cheekPt[1], cheekPt[2]);
      jackPopOffset.add(cheek);
    }

    const nosePt = evalVinylHeadPoint(L.headH, 0, -4, 0.012 * S);
    const noseMesh = markNamedPart(makeMesh('jester_clown_nose', new THREE.SphereGeometry(L.headH * 0.14, 12, 10), matNose));
    noseMesh.position.set(nosePt[0], headCenterY + nosePt[1], nosePt[2]);
    jackPopOffset.add(noseMesh);

    const smilePts = [
      evalVinylHeadPoint(L.headH, -24, -22, 0.004 * S),
      evalVinylHeadPoint(L.headH, -11, -28, 0.005 * S),
      evalVinylHeadPoint(L.headH, 0, -30, 0.005 * S),
      evalVinylHeadPoint(L.headH, 11, -28, 0.005 * S),
      evalVinylHeadPoint(L.headH, 24, -22, 0.004 * S)
    ].map(([x, y, z]) => [x, headCenterY + y, z]);
    const smileGeo = makeTaperedTube(smilePts, 0.0055 * S, 10, 6);
    const smileMesh = makeMesh('jester_smile', smileGeo, matNose, false);
    jackPopOffset.add(smileMesh);
    smileGeo.dispose();

    // 3-Pronged Jester Cap with Jingle Bells (asymmetric hero silhouette)
    const capBandGeo = makeLatheProfile([
      [0, 0], [L.headH * 0.48, 0], [L.headH * 0.51, 0.022 * S], [L.headH * 0.44, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(16, 12));
    const capBand = makeMesh('jester_cap_band', capBandGeo, matBrass);
    capBand.position.set(0, headCenterY + L.headH * 0.28, -0.006 * S);
    jackPopOffset.add(capBand);
    capBandGeo.dispose();

    const hornSpecs = [
      {
        name: 'l', mat: matClothA, bellMat: matGlow,
        pts: [
          [0.018 * S, headCenterY + L.headH * 0.38, -0.004 * S],
          [0.082 * S, headCenterY + L.headH * 0.72, 0.008 * S],
          [0.145 * S, headCenterY + L.headH * 0.66, 0.036 * S],
          [0.172 * S, headCenterY + L.headH * 0.44, 0.052 * S]
        ]
      },
      {
        name: 'r', mat: matClothB, bellMat: matBrass,
        pts: [
          [-0.018 * S, headCenterY + L.headH * 0.38, -0.004 * S],
          [-0.088 * S, headCenterY + L.headH * 0.78, -0.010 * S],
          [-0.148 * S, headCenterY + L.headH * 0.58, 0.024 * S],
          [-0.166 * S, headCenterY + L.headH * 0.36, 0.044 * S]
        ]
      },
      {
        name: 'b', mat: matClothA, bellMat: matBrass,
        pts: [
          [0, headCenterY + L.headH * 0.36, -0.024 * S],
          [0.010 * S, headCenterY + L.headH * 0.68, -0.088 * S],
          [0.016 * S, headCenterY + L.headH * 0.52, -0.144 * S],
          [0.018 * S, headCenterY + L.headH * 0.30, -0.158 * S]
        ]
      }
    ];
    const bellGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
    for (const hSpec of hornSpecs) {
      const hornGeo = makeTaperedTube(hSpec.pts, [0.038 * S, 0.032 * S, 0.020 * S, 0.010 * S], 12, 8);
      const hornMesh = markNamedPart(makeMesh(`jester_hat_horn_${hSpec.name}`, hornGeo, hSpec.mat));
      jackPopOffset.add(hornMesh);
      hornGeo.dispose();

      const tip = hSpec.pts[hSpec.pts.length - 1];
      const bell = makeMesh(`jester_hat_bell_${hSpec.name}`, bellGeo, hSpec.bellMat, hSpec.bellMat !== matGlow);
      bell.position.set(tip[0], tip[1] - 0.010 * S, tip[2]);
      jackPopOffset.add(bell);
    }
    bellGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.016 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_toy_box_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (jackPopOffset && openAmount >= 0.25) {
    addAutoCollider(jackPopOffset, {
      name: 'col_jester_pop',
      type: 'capsule',
      parentNode: jackPopOffset,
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