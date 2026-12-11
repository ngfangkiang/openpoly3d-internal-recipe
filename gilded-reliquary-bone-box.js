// Asset: gilded_reliquary_bone_box | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'gilded_reliquary_bone_box',
  name: 'Gilded Reliquary Bone Box',
  pack: 'dungeon_pack',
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
  sceneTags: ['dungeon', 'reliquary', 'gilded', 'bone', 'ossuary', 'chest', 'sacred', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside reliquary velvet cavity for sacred relics, bone charms, or aura VFX',
    top_stack: 'Top center of vaulted reliquary lid for votive candles or small ritual props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cathedral_gold',
      options: ['cathedral_gold', 'obsidian_crypt', 'ivory_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.16,
      step: 0.04
    },
    hasSacredRelic: {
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
      label: 'Cathedral Gold Reliquary',
      values: { colorway: 'cathedral_gold', accentColor: '', boxWidth: 0.88, hasSacredRelic: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Empty Ossuary',
      values: { colorway: 'obsidian_crypt', accentColor: '', boxWidth: 0.68, hasSacredRelic: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sanctum Reliquary',
      values: { colorway: 'cathedral_gold', accentColor: '', boxWidth: 1.16, hasSacredRelic: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Vigil Sanctum Reliquary',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', boxWidth: 0.92, hasSacredRelic: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ivory Empty Casket',
      values: { colorway: 'ivory_sanctum', accentColor: '#FF9E2C', boxWidth: 1.04, hasSacredRelic: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gilded_chalice_relic',
    'cathedral_candelabra',
    'sanctum_stone_altar',
    'ornate_incense_censer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cathedral_gold', 'obsidian_crypt', 'ivory_sanctum'], 'cathedral_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.68, 1.16, 0.88);
  const hasSacredRelic = options.hasSacredRelic !== undefined ? Boolean(options.hasSacredRelic) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasSacredRelic, openAmount, nightMode, scale: scaleVal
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
    cathedral_gold: { body: '#5C3824', velvet: '#7D1E2E', gold: '#DFB14B', bronze: '#4A3A2B', bone: '#EDE0C8', gem: '#E62E4D' },
    obsidian_crypt: { body: '#363B46', velvet: '#47254E', gold: '#C8A352', bronze: '#2C313B', bone: '#E5DAC4', gem: '#00E5FF' },
    ivory_sanctum:  { body: '#CFC4AE', velvet: '#1F4E46', gold: '#E8BC54', bronze: '#5E4B36', bone: '#F3EBDC', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cathedral_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.34 * S;
  const baseD = 0.48 * S;
  const footH = 0.048 * S;
  const plinthH = 0.034 * S;
  const bodyBotY = footH + plinthH - 0.008 * S;
  const lidH = 0.13 * S;
  const archH = 0.135 * S;
  const lidHingeY = bodyBotY + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = bodyBotY + baseH * 0.26;
  const relicHalfSpan = Math.max(0.16 * S, baseW * 0.30);
  const rBone = 0.024 * S;
  const rHandle = 0.044 * S;
  const rRivet = 0.010 * S;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, plinthH, bodyBotY,
    lidH, archH, lidHingeY, lidHingeZ, cavityFloorY,
    relicHalfSpan, rBone, rHandle, rRivet, smoothK
  });

  const matBody = makeMat('mat_reliquary_body', 'wood_natural', {
    color: pal.body, roughness: 0.72, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_reliquary_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_reliquary_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, weathering: 'subtle'
  });
  const matBronze = makeMat('mat_reliquary_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBone = makeMat('mat_reliquary_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'horn_bone'
  });
  const matGem = makeMat('mat_reliquary_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cathedral_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_reliquary_body) matByName.mat_reliquary_body.color.set(p.body);
    if (matByName.mat_reliquary_velvet) matByName.mat_reliquary_velvet.color.set(p.velvet);
    if (matByName.mat_reliquary_gold) matByName.mat_reliquary_gold.color.set(p.gold);
    if (matByName.mat_reliquary_bronze) matByName.mat_reliquary_bronze.color.set(p.bronze);
    if (matByName.mat_reliquary_bone) matByName.mat_reliquary_bone.color.set(p.bone);
    if (matByName.mat_reliquary_gem) {
      matByName.mat_reliquary_gem.color.set(gHex);
      setDayEmissive(matByName.mat_reliquary_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_reliquary_gem, gHex, 1.45);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.056 * S, L.footH * 0.28],
    [0.036 * S, L.footH * 0.62],
    [0.046 * S, L.footH * 0.88],
    [0.042 * S, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`reliquary_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBronze);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), 0, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW + 0.044 * S, L.plinthH, L.baseD + 0.044 * S, 0.010 * S,
    { segments: 2, smoothness: L.smoothK, taper: 0.96 }
  ));
  const plinthMesh = markNamedPart(makeMesh('reliquary_plinth', plinthGeo, matBronze));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.054 * S, L.baseH * 0.74, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('reliquary_base', baseGeo, matBody));
  baseMesh.position.set(0, L.bodyBotY + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const velvetPadGeo = makeRoundedBox(
    L.baseW - 0.124 * S, 0.026 * S, L.baseD - 0.124 * S, 0.008 * S,
    { segments: 2, smoothness: 2.2 }
  );
  const velvetPad = markNamedPart(makeMesh('reliquary_velvet_lining', velvetPadGeo, matVelvet));
  velvetPad.position.set(0, L.cavityFloorY + 0.010 * S, 0);
  animGroup.add(velvetPad);
  velvetPadGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.baseH + 0.014 * S, 0.054 * S, 0.010 * S, 2, L.smoothK));
  const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.068 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pilaster = makeMesh(`reliquary_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matGold);
      pilaster.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.bodyBotY + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(pilaster);

      const capital = makeMesh(`reliquary_capital_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capitalGeo, matGold);
      capital.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.lidHingeY - 0.008 * S, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(capital);

      for (const [rIdx, ry] of [[1, 0.24], [2, 0.76]]) {
        const rivet = makeMesh(`reliquary_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${rIdx}`, rivetGeo, matGold);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.bodyBotY + L.baseH * ry, sz * (L.baseD * 0.5 + 0.015 * S));
        animGroup.add(rivet);
      }
    }

    const sideMountGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.044 * S, 0.036 * S], [0.044 * S, 0.036 * S], [0.032 * S, -0.042 * S], [0, -0.056 * S], [-0.032 * S, -0.042 * S]],
      0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const sideMount = makeMesh(`reliquary_handle_plate_${sx > 0 ? 'l' : 'r'}`, sideMountGeo, matGold);
    sideMount.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.bodyBotY + L.baseH * 0.56, 0);
    animGroup.add(sideMount);
    sideMountGeo.dispose();

    const handleRing = makeMesh(`reliquary_handle_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(L.rHandle, 0.0095 * S, 8, 14), matBronze);
    handleRing.rotation.y = Math.PI / 2;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.bodyBotY + L.baseH * 0.48, 0);
    animGroup.add(handleRing);
  }
  pilasterGeo.dispose(); capitalGeo.dispose(); rivetGeo.dispose();

  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.08 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  for (const [rTag, rz] of [['front', L.baseD * 0.5 + 0.004 * S], ['back', -L.baseD * 0.5 - 0.004 * S]]) {
    const rail = makeMesh(`reliquary_trim_rail_${rTag}`, lowerRailGeo, matGold);
    rail.position.set(0, L.bodyBotY + 0.036 * S, rz);
    animGroup.add(rail);
  }
  lowerRailGeo.dispose();

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.072 * S, 0.048 * S], [0.072 * S, 0.048 * S],
      [0.060 * S, -0.052 * S], [0, -0.098 * S], [-0.060 * S, -0.052 * S]
    ],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('reliquary_clasp_plate', claspPlateGeo, matGold));
  claspPlate.position.set(0, L.lidHingeY - 0.050 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const lockGem = markNamedPart(makeMesh(
    'reliquary_clasp_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))),
    matGem,
    false
  ));
  lockGem.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(lockGem);

  const rearHingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.11 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const knuckleGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.066 * S, 10);
  knuckleGeo.rotateZ(Math.PI / 2);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const hLeaf = makeMesh(`reliquary_rear_hinge_${hIdx}`, rearHingeLeafGeo, matBronze);
    hLeaf.position.set(hx, L.lidHingeY - 0.058 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(hLeaf);

    const knuckle = makeMesh(`reliquary_hinge_knuckle_${hIdx}`, knuckleGeo, matGold);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  rearHingeLeafGeo.dispose(); knuckleGeo.dispose();

  const matFrontPlaque = makeCanvasDecal('mat_reliquary_front_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB14B';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#E8C56A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.5 + 14, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.lineTo(w * 0.5 - 14, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 18px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SANCTUM  OSSA', w * 0.5, h * 0.5, w - 64);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.28 });

  mountSurfaceDecal('reliquary_front_plaque', baseMesh, matFrontPlaque, [L.baseW * 0.44, 0.082 * S], {
    face: '+z',
    offsetUV: [0, -0.072 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearSeal = makeCanvasDecal('mat_reliquary_rear_seal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#7D1E2E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DFB14B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2D27A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.40, metalness: 0.22 });

  mountSurfaceDecal('reliquary_rear_seal', baseMesh, matRearSeal, [0.105 * S, 0.105 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasSacredRelic) {
    const pillowGeo = makeSmoothBlob(L.baseW * 0.24, {
      wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.6, scaleX: 1.48, scaleY: 0.30, scaleZ: 0.68, seed: 11
    });
    const pillow = markNamedPart(makeMesh('reliquary_velvet_pillow', pillowGeo, matVelvet));
    pillow.position.set(0, L.cavityFloorY + 0.044 * S, 0);
    animGroup.add(pillow);
    pillowGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.036 * S, 0], [0.036 * S, 0],
        [0.036 * S, 0.088 * S], [0.022 * S, 0.088 * S],
        [0.016 * S, 0.056 * S], [-0.016 * S, 0.056 * S],
        [-0.022 * S, 0.088 * S], [-0.036 * S, 0.088 * S]
      ],
      0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    for (const [cIdx, cx] of [[1, -L.relicHalfSpan * 0.58], [2, L.relicHalfSpan * 0.58]]) {
      const cradle = makeMesh(`reliquary_bone_cradle_${cIdx}`, cradleGeo, matGold);
      cradle.position.set(cx, L.cavityFloorY + 0.018 * S, 0);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const boneY = L.cavityFloorY + 0.098 * S;
    const bonePts = [
      [-L.relicHalfSpan, boneY, 0.004 * S],
      [-L.relicHalfSpan * 0.45, boneY + 0.006 * S, -0.006 * S],
      [0, boneY + 0.010 * S, -0.004 * S],
      [L.relicHalfSpan * 0.45, boneY + 0.006 * S, 0.005 * S],
      [L.relicHalfSpan, boneY, -0.003 * S]
    ];
    const boneShaftGeo = makeTaperedTube(
      bonePts,
      [L.rBone * 1.15, L.rBone * 0.86, L.rBone * 0.80, L.rBone * 0.86, L.rBone * 1.15],
      14, 10, { capEnds: true }
    );
    const boneShaft = markNamedPart(makeMesh('reliquary_sacred_bone', boneShaftGeo, matBone));
    animGroup.add(boneShaft);
    boneShaftGeo.dispose();

    const condyleGeo = makeSmoothBlob(L.rBone * 1.28, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.4, scaleX: 1.15, scaleY: 0.95, scaleZ: 1.05, seed: 5
    });
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const condyle = makeMesh(`reliquary_bone_condyle_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, condyleGeo, matBone);
        condyle.position.set(sx * (L.relicHalfSpan + 0.008 * S), boneY + sz * 0.005 * S, sz * L.rBone * 0.72);
        animGroup.add(condyle);
      }
    }
    condyleGeo.dispose();

    const bandRingGeo = new THREE.TorusGeometry(L.rBone * 0.96, 0.0075 * S, 8, 14);
    bandRingGeo.rotateY(Math.PI / 2);
    for (const [bIdx, bx, by] of [[1, -L.relicHalfSpan * 0.42, boneY + 0.006 * S], [2, 0, boneY + 0.010 * S], [3, L.relicHalfSpan * 0.42, boneY + 0.006 * S]]) {
      const bRing = makeMesh(`reliquary_bone_band_${bIdx}`, bandRingGeo, matGold);
      bRing.position.set(bx, by, 0);
      animGroup.add(bRing);
    }
    bandRingGeo.dispose();

    const relicGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const centerRelicGem = makeMesh('reliquary_relic_gem_center', relicGemGeo, matGem, false);
    centerRelicGem.position.set(0, boneY + L.rBone + 0.018 * S, 0);
    animGroup.add(centerRelicGem);

    const votiveGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    for (const [vIdx, vx, vz] of [[1, -L.relicHalfSpan * 0.72, 0.085 * S], [2, L.relicHalfSpan * 0.72, -0.082 * S]]) {
      const vg = makeMesh(`reliquary_votive_gem_${vIdx}`, votiveGemGeo, matGem, false);
      vg.position.set(vx, L.cavityFloorY + 0.068 * S, vz);
      vg.rotation.set(0.3 * vIdx, 0.6 * vIdx, 0.2);
      animGroup.add(vg);
    }
    relicGemGeo.dispose(); votiveGemGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('reliquary_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.058 * S, 0.062 * S, L.lidH + 0.016 * S, L.baseD + 0.024 * S, L.baseD + 0.028 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`reliquary_lid_band_${bIdx}`, bandGeo, matGold);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const ridgeBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.88, 0.034 * S, 0.044 * S, 0.008 * S, 2, L.smoothK));
  const ridgeBeam = markNamedPart(makeMesh('reliquary_roof_ridge', ridgeBeamGeo, matGold));
  ridgeBeam.position.set(0, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5);
  lidOffset.add(ridgeBeam);
  ridgeBeamGeo.dispose();

  const crestFinialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.036 * S, 0], [0.036 * S, 0],
      [0.022 * S, 0.036 * S], [0.048 * S, 0.062 * S],
      [0.018 * S, 0.084 * S], [0, 0.132 * S],
      [-0.018 * S, 0.084 * S], [-0.048 * S, 0.062 * S], [-0.022 * S, 0.036 * S]
    ],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const crestFinial = markNamedPart(makeMesh('reliquary_crest_finial', crestFinialGeo, matGold));
  crestFinial.position.set(0, L.lidH + L.archH + 0.016 * S, L.baseD * 0.5);
  lidOffset.add(crestFinial);
  crestFinialGeo.dispose();

  const crestGem = makeMesh(
    'reliquary_crest_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))),
    matGem,
    false
  );
  crestGem.position.set(0, L.lidH + L.archH + 0.078 * S, L.baseD * 0.5 + 0.016 * S);
  lidOffset.add(crestGem);

  const cornerFinialGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.026 * S, 0.016 * S],
    [0.014 * S, 0.036 * S],
    [0.020 * S, 0.056 * S],
    [0.006 * S, 0.086 * S],
    [0, 0.098 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const finial = makeMesh(`reliquary_corner_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerFinialGeo, matGold);
      finial.position.set(sx * (L.baseW * 0.44), L.lidH - 0.006 * S, L.baseD * 0.5 + sz * (L.baseD * 0.44));
      lidOffset.add(finial);
    }
  }
  cornerFinialGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.088 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const hasp = makeMesh('reliquary_lid_hasp', haspGeo, matGold);
  hasp.position.set(0, -0.008 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const upperHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.068 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  for (const [uIdx, ux] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const uHinge = makeMesh(`reliquary_lid_hinge_${uIdx}`, upperHingeGeo, matBronze);
    uHinge.position.set(ux, 0.032 * S, -0.008 * S);
    lidOffset.add(uHinge);
  }
  upperHingeGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.095 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.026 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_reliquary_body',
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