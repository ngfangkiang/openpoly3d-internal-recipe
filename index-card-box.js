// Asset: index_card_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'index_card_box',
  name: 'Index Card Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'storage_organizer', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'office', 'library', 'index_card', 'storage', 'box', 'desk', 'prop', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside card tray cavity for loose notes, index cards, or small desk pickups',
    top_stack: 'Top center of closed lid for stacking pens, notebooks, or small desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'library_oak',
      options: ['library_oak', 'sage_enamel', 'midnight_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.46,
      step: 0.02
    },
    dividerCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 0,
      max: 5,
      step: 1
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      label: 'Library Oak Card Box',
      values: { colorway: 'library_oak', accentColor: '', boxDepth: 0.34, dividerCount: 4, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Enamel Box',
      values: { colorway: 'sage_enamel', accentColor: '', boxDepth: 0.24, dividerCount: 0, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Archive Catalog File',
      values: { colorway: 'library_oak', accentColor: '#D4A24C', boxDepth: 0.46, dividerCount: 5, openAmount: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Midnight Steel Desk File',
      values: { colorway: 'midnight_steel', accentColor: '#00E5FF', boxDepth: 0.36, dividerCount: 3, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Sage Recipe Box',
      values: { colorway: 'sage_enamel', accentColor: '#FF9E2C', boxDepth: 0.40, dividerCount: 2, openAmount: 0.2, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'rotary_card_file',
    'vintage_desk_stamp',
    'brass_library_lamp',
    'wooden_pen_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['library_oak', 'sage_enamel', 'midnight_steel'], 'library_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxDepth = clamp(options.boxDepth, 0.24, 0.46, 0.34);
  const dividerCount = clampInt(options.dividerCount, 0, 5, 4);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxDepth, dividerCount, openAmount, nightMode, scale: scaleVal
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
    library_oak: {
      body: '#9C6B3F', trim: '#6E4726', hardware: '#D4A24C', darkMetal: '#3E4550',
      felt: '#2E6F40', paper: '#FFF6E5', tabA: '#D96B4F', tabB: '#3B8C75', accent: '#FF9E2C'
    },
    sage_enamel: {
      body: '#6F8F7B', trim: '#465C50', hardware: '#C5CFD8', darkMetal: '#3A414A',
      felt: '#3E4652', paper: '#FAF6EE', tabA: '#E2A43B', tabB: '#4B82B8', accent: '#3FB950'
    },
    midnight_steel: {
      body: '#3A414A', trim: '#282D35', hardware: '#B8C4D0', darkMetal: '#22272F',
      felt: '#2B3B52', paper: '#EEF5FB', tabA: '#2F6FD6', tabB: '#C93B4B', accent: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.library_oak;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const baseW = 0.28 * S;
  const baseD = boxDepth * S;
  const baseH = 0.125 * S;
  const footH = 0.014 * S;
  const plinthH = 0.022 * S;
  const wallT = 0.020 * S;
  const cavityD = baseH * 0.78;
  const lidH = 0.048 * S;
  const lidArchH = 0.024 * S;
  const lidWallT = 0.014 * S;
  const baseBottomY = footH + plinthH - 0.004 * S;
  const lidHingeY = baseBottomY + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = lidHingeY - cavityD;
  const innerW = baseW - wallT * 2;
  const cardW = innerW - 0.016 * S;
  const cardH = 0.100 * S;
  const rFoot = 0.018 * S;
  const rHinge = 0.009 * S;
  const rRivet = 0.0055 * S;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, plinthH, wallT, cavityD,
    lidH, lidArchH, lidWallT, baseBottomY, lidHingeY, lidHingeZ,
    cavityFloorY, innerW, cardW, cardH, rFoot, rHinge, rRivet, smoothness,
    dividerCount
  });

  const matBody = makeMat('mat_box_body', 'wood_natural', {
    color: pal.body, roughness: 0.72, metalness: 0.04
  });
  const matTrim = makeMat('mat_box_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.66, metalness: 0.06
  });
  const matHardware = makeMat('mat_box_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_box_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matFelt = makeMat('mat_box_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_index_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.84, metalness: 0.0
  });
  const matTabA = makeMat('mat_tab_a', 'cloth_accent', {
    color: pal.tabA, roughness: 0.76, metalness: 0.0
  });
  const matTabB = makeMat('mat_tab_b', 'cloth_accent', {
    color: pal.tabB, roughness: 0.76, metalness: 0.0
  });
  const matAccent = makeMat('mat_box_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.18,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.14,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.library_oak;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_box_hardware) matByName.mat_box_hardware.color.set(p.hardware);
    if (matByName.mat_box_dark_metal) matByName.mat_box_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_box_felt) matByName.mat_box_felt.color.set(p.felt);
    if (matByName.mat_index_paper) matByName.mat_index_paper.color.set(p.paper);
    if (matByName.mat_tab_a) matByName.mat_tab_a.color.set(p.tabA);
    if (matByName.mat_tab_b) matByName.mat_tab_b.color.set(p.tabB);
    if (matByName.mat_box_accent) {
      matByName.mat_box_accent.color.set(aHex);
      setDayEmissive(matByName.mat_box_accent, aHex, 0.14);
      setNightEmissive(matByName.mat_box_accent, aHex, 1.25);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.82, 0],
    [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.92, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`box_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkMetal);
      foot.position.set(sx * (L.baseW * 0.5 - 0.028 * S), 0, sz * (L.baseD * 0.5 - 0.028 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW + 0.018 * S, L.plinthH, L.baseD + 0.018 * S, 0.007 * S, 2, L.smoothness
  ));
  const plinthMesh = markNamedPart(makeMesh('box_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseGeo = makeRecessedPanel(
    L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.009 * S, { upAxis: '+y' }
  );
  const baseMesh = markNamedPart(makeMesh('card_box_base', baseGeo, matBody));
  baseMesh.position.set(0, L.baseBottomY + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const feltGeo = makeRoundedBox(L.innerW - 0.006 * S, 0.007 * S, L.baseD - L.wallT * 2 - 0.006 * S, 0.002 * S, 1, 2.2);
  const feltMesh = makeMesh('tray_felt_liner', feltGeo, matFelt);
  feltMesh.position.set(0, L.cavityFloorY + 0.0035 * S, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const railGeo = makeRoundedBox(0.016 * S, 0.009 * S, L.baseD - L.wallT * 2 - 0.014 * S, 0.003 * S, 1, 2.4);
  const railMesh = makeMesh('tray_guide_rail', railGeo, matDarkMetal);
  railMesh.position.set(0, L.cavityFloorY + 0.008 * S, 0);
  animGroup.add(railMesh);
  railGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.baseH - 0.008 * S, 0.022 * S, 0.006 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const guard = makeMesh(`corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matHardware);
      guard.position.set(
        sx * (L.baseW * 0.5 - 0.005 * S),
        L.baseBottomY + L.baseH * 0.5,
        sz * (L.baseD * 0.5 - 0.005 * S)
      );
      animGroup.add(guard);
    }
  }
  cornerGeo.dispose();

  const sideGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.018 * S, L.baseD * 0.56, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const grip = makeMesh(`side_grip_${sx > 0 ? 'l' : 'r'}`, sideGripGeo, matTrim);
    grip.position.set(sx * (L.baseW * 0.5 + 0.003 * S), L.baseBottomY + L.baseH * 0.50, 0);
    animGroup.add(grip);
  }
  sideGripGeo.dispose();

  const labelFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.132 * S, 0.058 * S, 0.014 * S, 0.011 * S, 0.007 * S, 0.0035 * S, { face: '+z' }
  ));
  const labelFrame = markNamedPart(makeMesh('front_label_frame', labelFrameGeo, matHardware));
  labelFrame.position.set(0, L.baseBottomY + L.baseH * 0.44, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(labelFrame);
  labelFrameGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const rMesh = makeMesh(`label_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matHardware);
    rMesh.position.set(sx * 0.057 * S, L.baseBottomY + L.baseH * 0.44, L.baseD * 0.5 + 0.012 * S);
    animGroup.add(rMesh);
  }
  rivetGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_front_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C94A38';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(14, 34);
    ctx2d.lineTo(w - 14, 34);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#8FB4D8';
    ctx2d.lineWidth = 2;
    for (const ly of [64, 92]) {
      ctx2d.beginPath();
      ctx2d.moveTo(14, ly);
      ctx2d.lineTo(w - 14, ly);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#262C36';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INDEX  A - Z', w * 0.5, 52, w - 36);
    ctx2d.fillStyle = '#525B68';
    ctx2d.font = '600 18px monospace';
    ctx2d.fillText('CAT. NO. 305', w * 0.5, 86, w - 36);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.0 });
  mountSurfaceDecal('front_label_card', labelFrame, matLabelDecal, [0.104 * S, 0.036 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.007 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.018 * S], [0.026 * S, 0.018 * S], [0.020 * S, -0.020 * S], [0, -0.028 * S], [-0.020 * S, -0.020 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('front_latch_plate', latchPlateGeo, matHardware));
  latchPlate.position.set(0, L.lidHingeY - 0.018 * S, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const latchGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const latchGem = makeMesh('front_latch_indicator', latchGemGeo, matAccent, false);
  latchGem.position.set(0, L.lidHingeY - 0.018 * S, L.baseD * 0.5 + 0.013 * S);
  animGroup.add(latchGem);
  latchGemGeo.dispose();

  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rHinge, -0.022 * S],
    [L.rHinge, 0.022 * S],
    [0, 0.022 * S]
  ], 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.008 * S, 0.0025 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const hx = sx * L.baseW * 0.28;
    const barrel = makeMesh(`rear_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matDarkMetal);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.005 * S);
    animGroup.add(barrel);

    const leafBot = makeMesh(`rear_hinge_leaf_bot_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matHardware);
    leafBot.position.set(hx, L.lidHingeY - 0.016 * S, L.lidHingeZ - 0.003 * S);
    animGroup.add(leafBot);
  }
  hingeBarrelGeo.dispose();

  if (L.dividerCount > 0) {
    const innerZFront = L.baseD * 0.5 - L.wallT - 0.018 * S;
    const innerZRear = -L.baseD * 0.5 + L.wallT + 0.036 * S;
    const usableZ = Math.max(0.08 * S, innerZFront - innerZRear);
    const stepZ = usableZ / (L.dividerCount + 0.45);
    const cardBaseY = L.cavityFloorY + 0.008 * S;
    const divH = 0.102 * S;
    const tabH = 0.014 * S;
    const tabW = 0.044 * S;
    const halfCW = L.cardW * 0.5;
    let frontCardMesh = null;

    for (let i = 0; i < L.dividerCount; i++) {
      const zDiv = innerZFront - (i + 0.65) * stepZ;
      const frac = L.dividerCount === 1 ? 0.5 : i / (L.dividerCount - 1);
      const tabCx = (-halfCW + tabW * 0.55) + frac * (L.cardW - tabW * 1.10);
      const divPts = [
        [-halfCW, 0],
        [halfCW, 0],
        [halfCW, divH],
        [tabCx + tabW * 0.5, divH],
        [tabCx + tabW * 0.42, divH + tabH],
        [tabCx - tabW * 0.42, divH + tabH],
        [tabCx - tabW * 0.5, divH],
        [-halfCW, divH]
      ];
      const divGeo = makeBeveledExtrude(divPts, 0.0045 * S, 0.0012 * S, {
        axis: 'z', cornerRadius: 0.0025 * S, bevelSegments: 1
      });
      const divMesh = makeMesh(`index_divider_${i + 1}`, divGeo, i % 2 === 0 ? matTabA : matTabB);
      divMesh.position.set(0, cardBaseY, zDiv);
      divMesh.rotation.x = -0.03 + (rand() - 0.5) * 0.03;
      animGroup.add(divMesh);
      divGeo.dispose();

      const stackThick = Math.max(0.010 * S, stepZ * 0.68);
      const stackZ = zDiv + stepZ * 0.46;
      const stackGeo = makeRoundedBox(L.cardW - 0.004 * S, L.cardH, stackThick, 0.0022 * S, 1, 2.2);
      const stackMesh = makeMesh(`index_card_stack_${i + 1}`, stackGeo, matPaper);
      stackMesh.position.set((rand() - 0.5) * 0.003 * S, cardBaseY + L.cardH * 0.5, stackZ);
      stackMesh.rotation.x = -0.025 + (rand() - 0.5) * 0.025;
      animGroup.add(stackMesh);
      stackGeo.dispose();
      if (i === 0) frontCardMesh = stackMesh;
    }

    if (frontCardMesh) {
      const matCardFace = makeCanvasDecal('mat_hero_card_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF8EB';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D9534F';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(12, 42);
        ctx2d.lineTo(w - 12, 42);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#9BC0E6';
        ctx2d.lineWidth = 2;
        for (let y = 68; y < h - 16; y += 24) {
          ctx2d.beginPath();
          ctx2d.moveTo(12, y);
          ctx2d.lineTo(w - 12, y);
          ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2B323D';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARCHIVE NOTES', 18, 24, w - 36);
        ctx2d.fillStyle = '#536070';
        ctx2d.font = '500 15px monospace';
        ctx2d.fillText('01. CATALOG ENTRY', 18, 58, w - 36);
        ctx2d.fillText('02. CROSS-REF FILE', 18, 82, w - 36);
      }, { width: 256, height: 192, roughness: 0.84, metalness: 0.0 });
      mountSurfaceDecal('hero_front_card_lines', frontCardMesh, matCardFace, [L.cardW * 0.88, L.cardH * 0.86], {
        face: '+z',
        surfaceOffset: 0.002 * S,
        parent: animGroup
      });
    }

    const followerZ = innerZRear - 0.004 * S;
    const followerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.86, L.cardH * 0.84, 0.008 * S, 0.0025 * S, 1, 2.4));
    const followerMesh = markNamedPart(makeMesh('card_follower_plate', followerGeo, matDarkMetal));
    followerMesh.position.set(0, cardBaseY + L.cardH * 0.42, followerZ);
    followerMesh.rotation.x = 0.14;
    animGroup.add(followerMesh);
    followerGeo.dispose();

    const braceGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.024 * S, 0.003 * S, 1, 2.2);
    const braceMesh = makeMesh('card_follower_brace', braceGeo, matDarkMetal);
    braceMesh.position.set(0, cardBaseY + 0.011 * S, followerZ - 0.012 * S);
    animGroup.add(braceMesh);
    braceGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.baseW + 0.008 * S, L.baseW * 0.96, L.lidH,
    L.baseD + 0.008 * S, L.baseD * 0.96, L.lidArchH,
    { hollow: true, wallThickness: L.lidWallT }
  );
  const lidMesh = markNamedPart(makeMesh('card_box_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.020 * S, 0.020 * S, L.lidH + 0.006 * S,
    L.baseD + 0.016 * S, L.baseD * 0.96 + 0.010 * S, L.lidArchH + 0.005 * S,
    { hollow: true, wallThickness: 0.012 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.34], [2, L.baseW * 0.34]]) {
    const band = makeMesh(`lid_accent_band_${bIdx}`, lidBandGeo, matHardware);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const lidFrontTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.016 * S, 0.011 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  const lidFrontTrim = makeMesh('lid_rim_front', lidFrontTrimGeo, matTrim);
  lidFrontTrim.position.set(0, 0.006 * S, L.baseD + 0.004 * S);
  lidOffset.add(lidFrontTrim);
  lidFrontTrimGeo.dispose();

  const lidSideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.011 * S, L.baseD - 0.006 * S, 0.003 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const sideTrim = makeMesh(`lid_rim_${sx > 0 ? 'l' : 'r'}`, lidSideTrimGeo, matTrim);
    sideTrim.position.set(sx * (L.baseW * 0.5 + 0.004 * S), 0.006 * S, L.baseD * 0.5);
    lidOffset.add(sideTrim);
  }
  lidSideTrimGeo.dispose();

  const lidMedallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.010 * S, 0.044 * S, 0.0035 * S, 2, 2.5));
  const lidMedallion = markNamedPart(makeMesh('lid_top_plaque', lidMedallionGeo, matHardware));
  lidMedallion.position.set(0, L.lidH + L.lidArchH + 0.002 * S, L.baseD * 0.5);
  lidOffset.add(lidMedallion);
  lidMedallionGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.012 * S, 0.0035 * S, 1, 2.6));
  const haspMesh = makeMesh('lid_front_hasp', haspGeo, matHardware);
  haspMesh.position.set(0, 0.006 * S, L.baseD + 0.009 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  for (const sx of [-1, 1]) {
    const leafTop = makeMesh(`rear_hinge_leaf_top_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matHardware);
    leafTop.position.set(sx * L.baseW * 0.28, 0.016 * S, -0.004 * S);
    lidOffset.add(leafTop);
  }
  hingeLeafGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.007 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_index_card_box',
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