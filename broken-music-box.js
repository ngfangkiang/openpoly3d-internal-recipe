// Asset: broken_music_box | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Openable antique wooden music box with exposed broken clockwork, snapped comb teeth, uncoiled mainspring, bent winding key, and tilted porcelain figurine.
// Rig: hinge_mechanism (lid_pivot + winder_pivot + cylinder_pivot + turntable_pivot) | Align: bottom-only

export const meta = {
  id: 'broken_music_box',
  name: 'Broken Music Box',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['music_box', 'broken', 'antique', 'clockwork', 'haunted', 'prop', 'curio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside right stage cavity for placing small relics, rings, or miniature figurines',
    top_stack: 'Top center of the vaulted lid for stacking keys, letters, or candles when closed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_mahogany',
      options: ['antique_mahogany', 'haunted_ebony', 'gilded_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    hasFigurine: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Mahogany Box',
      values: { colorway: 'antique_mahogany', accentColor: '', boxWidth: 0.62, hasFigurine: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Ebony Keepsake',
      values: { colorway: 'haunted_ebony', accentColor: '', boxWidth: 0.48, hasFigurine: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gilded Music Box',
      values: { colorway: 'gilded_ivory', accentColor: '', boxWidth: 0.80, hasFigurine: true, openAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Haunted Nocturne Box',
      values: { colorway: 'haunted_ebony', accentColor: '#00E5FF', boxWidth: 0.66, hasFigurine: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Empty Clockwork Reliquary',
      values: { colorway: 'gilded_ivory', accentColor: '#FF9E2C', boxWidth: 0.72, hasFigurine: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_winding_key',
    'antique_pocket_watch',
    'cracked_porcelain_doll',
    'ornate_wooden_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
    makeVinylHead, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_mahogany', 'haunted_ebony', 'gilded_ivory'], 'antique_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.48, 0.80, 0.62);
  const hasFigurine = options.hasFigurine !== undefined ? Boolean(options.hasFigurine) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasFigurine, openAmount, nightMode, scale: scaleVal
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
    antique_mahogany: {
      wood: '#7A4329', woodDark: '#4D2818', velvet: '#8B2635',
      brass: '#D4A24C', steel: '#8B96A4', darkSteel: '#39414C',
      porcelain: '#F6EDE2', tutu: '#D88A9A', gem: '#FF9E2C'
    },
    haunted_ebony: {
      wood: '#3A323A', woodDark: '#231D24', velvet: '#4A2B5E',
      brass: '#B89B5E', steel: '#7D8A99', darkSteel: '#2B313B',
      porcelain: '#E4EAF0', tutu: '#7C6FA6', gem: '#00E5FF'
    },
    gilded_ivory: {
      wood: '#C8B192', woodDark: '#8F7656', velvet: '#2E6254',
      brass: '#E2B652', steel: '#A6B1BD', darkSteel: '#474F59',
      porcelain: '#FFF7EB', tutu: '#E5B26E', gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_mahogany;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.21 * S;
  const boxD = 0.42 * S;
  const footH = 0.040 * S;
  const plinthH = 0.028 * S;
  const wallT = 0.036 * S;
  const bodyBotY = footH + plinthH;
  const lidH = 0.068 * S;
  const archH = 0.056 * S;
  const lidHingeY = bodyBotY + boxH;
  const lidHingeZ = -boxD * 0.5;
  const floorY = bodyBotY + boxH * 0.24;
  const innerW = boxW - wallT * 2;
  const innerD = boxD - wallT * 2;
  const mechX = -innerW * 0.22;
  const stageX = innerW * 0.26;
  const cylY = floorY + 0.068 * S;
  const cylZ = -innerD * 0.14;
  const rCyl = 0.034 * S;
  const rTurntable = Math.min(innerW * 0.20, innerD * 0.34);

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, plinthH, wallT, bodyBotY,
    lidH, archH, lidHingeY, lidHingeZ, floorY, innerW, innerD,
    mechX, stageX, cylY, cylZ, rCyl, rTurntable
  });

  const matWood = makeMat('mat_mbox_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_mbox_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_mbox_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_mbox_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_mbox_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88
  });
  const matDarkSteel = makeMat('mat_mbox_dark_steel', 'metal_hardware', {
    color: pal.darkSteel, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matPorcelain = makeMat('mat_mbox_porcelain', 'organic_skin', {
    color: pal.porcelain, roughness: 0.40, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matTutu = makeMat('mat_mbox_tutu', 'cloth_accent', {
    color: pal.tutu, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matMirrorGlass = makeMat('mat_mbox_mirror_glass', 'glass_clear', {
    color: '#CFE8F4', roughness: 0.09, metalness: 0.18,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGem = makeMat('mat_mbox_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_mahogany;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_mbox_wood) matByName.mat_mbox_wood.color.set(p.wood);
    if (matByName.mat_mbox_wood_dark) matByName.mat_mbox_wood_dark.color.set(p.woodDark);
    if (matByName.mat_mbox_velvet) matByName.mat_mbox_velvet.color.set(p.velvet);
    if (matByName.mat_mbox_brass) matByName.mat_mbox_brass.color.set(p.brass);
    if (matByName.mat_mbox_steel) matByName.mat_mbox_steel.color.set(p.steel);
    if (matByName.mat_mbox_dark_steel) matByName.mat_mbox_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_mbox_porcelain) matByName.mat_mbox_porcelain.color.set(p.porcelain);
    if (matByName.mat_mbox_tutu) matByName.mat_mbox_tutu.color.set(p.tutu);
    if (matByName.mat_mbox_gem) {
      matByName.mat_mbox_gem.color.set(gHex);
      setDayEmissive(matByName.mat_mbox_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_mbox_gem, gHex, 1.40);
    }
  });

  // 1. Primary Body: Turned Brass Feet, Stepped Plinth, and Hollow Wooden Resonator Box
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.032 * S, 0.012 * S],
    [0.028 * S, 0.026 * S],
    [0.018 * S, 0.034 * S],
    [0.028 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(14, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`mbox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.boxW * 0.5 - 0.052 * S), 0, sz * (L.boxD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.boxW + 0.032 * S, L.plinthH, L.boxD + 0.032 * S, 0.010 * S, {
    segments: 2, smoothness: 2.35, taper: 0.96
  });
  const plinthMesh = markNamedPart(makeMesh('mbox_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.boxH * 0.78, 0.014 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('mbox_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.bodyBotY + L.boxH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Corner Brass Filigree Brackets (front-right bracket is cracked/askew for broken storytelling)
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.boxH + 0.008 * S, 0.038 * S, 0.008 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const isBrokenCorner = sx < 0 && sz > 0;
      const corner = makeMesh(`mbox_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(
        sx * (L.boxW * 0.5 - 0.010 * S) + (isBrokenCorner ? -0.004 * S : 0),
        L.bodyBotY + L.boxH * 0.5 - (isBrokenCorner ? 0.006 * S : 0),
        sz * (L.boxD * 0.5 - 0.010 * S) + (isBrokenCorner ? 0.005 * S : 0)
      );
      if (isBrokenCorner) corner.rotation.set(0.05, -0.06, -0.08);
      animGroup.add(corner);

      const rivet = makeMesh(`mbox_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boxW * 0.5 - 0.010 * S), L.bodyBotY + L.boxH * 0.78, sz * (L.boxD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Wood fracture gouge on front-right wall
  const crackGeo = makeBeveledExtrude(
    [[-0.014 * S, 0.048 * S], [0.006 * S, 0.046 * S], [0.018 * S, 0.004 * S], [0.003 * S, -0.046 * S], [-0.010 * S, -0.044 * S], [-0.002 * S, 0.002 * S]],
    0.010 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
  );
  const crackMesh = makeMesh('mbox_front_crack', crackGeo, matWoodDark);
  crackMesh.position.set(-L.boxW * 0.28, L.bodyBotY + L.boxH * 0.56, L.boxD * 0.5 + 0.001 * S);
  crackMesh.rotation.z = 0.22;
  animGroup.add(crackMesh);
  crackGeo.dispose();

  // Front Keyhole Escutcheon + Glowing Resonance Gem Affordance
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.052 * S, 0.036 * S], [0.052 * S, 0.036 * S], [0.042 * S, -0.036 * S], [0, -0.056 * S], [-0.042 * S, -0.036 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const escMesh = markNamedPart(makeMesh('mbox_lock_plate', escGeo, matBrass));
  escMesh.position.set(0, L.lidHingeY - 0.036 * S, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(escMesh);
  escGeo.dispose();

  const lockGem = makeMesh('mbox_resonance_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matGem, false);
  lockGem.position.set(0, L.lidHingeY - 0.035 * S, L.boxD * 0.5 + 0.018 * S);
  animGroup.add(lockGem);

  // Front Marquetry Crest Decal & Back Maker's Plaque Decal (Back-3/4 Polish)
  const matFrontDecal = makeCanvasDecal('mat_mbox_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B1E12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOCTURNE VII', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('mbox_front_plaque', bodyMesh, matFrontDecal, [L.boxW * 0.34, 0.052 * S], {
    face: '+z',
    offsetUV: [0, -0.056 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_mbox_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A221B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99B45';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6C275';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP. 1894', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('GENEVA WORKS', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('mbox_back_plaque', bodyMesh, matBackDecal, [L.boxW * 0.36, 0.072 * S], {
    face: '-z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Brass Hinges (left intact, right sprung/skewed)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.052 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.060 * S, 10);
  knuckleGeo.rotateZ(Math.PI / 2);
  for (const [hIdx, hx] of [[1, L.boxW * 0.28], [2, -L.boxW * 0.28]]) {
    const isSprung = hIdx === 2;
    const leaf = makeMesh(`mbox_rear_hinge_leaf_${hIdx}`, hingeLeafGeo, matBrass);
    leaf.position.set(hx, L.lidHingeY - 0.030 * S, L.lidHingeZ - 0.006 * S);
    if (isSprung) leaf.rotation.set(0.08, 0.05, -0.14);
    animGroup.add(leaf);

    const knuckle = makeMesh(`mbox_rear_hinge_pin_${hIdx}`, knuckleGeo, matSteel);
    knuckle.position.set(hx + (isSprung ? -0.012 * S : 0), L.lidHingeY, L.lidHingeZ - 0.008 * S);
    if (isSprung) knuckle.rotation.z = -0.10;
    animGroup.add(knuckle);
  }
  hingeLeafGeo.dispose();
  knuckleGeo.dispose();

  // 2. Interior Velvet Tray, Partition & Brass Movement Bedplate
  const velvetGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.018 * S, L.innerD - 0.008 * S, 0.006 * S, 1, 2.4);
  const velvetMesh = markNamedPart(makeMesh('mbox_velvet_lining', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.floorY - 0.006 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const dividerGeo = makeRoundedBox(0.016 * S, L.boxH * 0.56, L.innerD - 0.012 * S, 0.004 * S, 1, 2.5);
  const dividerMesh = makeMesh('mbox_interior_divider', dividerGeo, matWoodDark);
  dividerMesh.position.set(L.innerW * 0.04, L.floorY + L.boxH * 0.26, 0);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  const bedplateW = L.innerW * 0.46;
  const bedplateD = L.innerD * 0.84;
  const bedplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(bedplateW, 0.016 * S, bedplateD, 0.005 * S, 1, 2.6));
  const bedplate = markNamedPart(makeMesh('mbox_movement_bedplate', bedplateGeo, matBrass));
  bedplate.position.set(L.mechX, L.floorY + 0.010 * S, 0);
  animGroup.add(bedplate);
  bedplateGeo.dispose();

  // 3. Exposed Pinned Brass Music Cylinder (cylinder_pivot) & Stanchions
  const cylLen = bedplateW * 0.62;
  const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0], [0.026 * S, 0], [0.018 * S, 0.068 * S], [-0.018 * S, 0.068 * S]],
    0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const stanchion = makeMesh(`mbox_cyl_stanchion_${sx > 0 ? 'l' : 'r'}`, stanchionGeo, matBrass);
    stanchion.position.set(L.mechX + sx * (cylLen * 0.5 + 0.012 * S), L.floorY + 0.014 * S, L.cylZ);
    animGroup.add(stanchion);
  }
  stanchionGeo.dispose();

  const cylinderPivot = markNamedPart(mountPivotAtLocal('cylinder_pivot', animGroup, [L.mechX, L.cylY, L.cylZ], {
    role: 'music_cylinder',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const cylGeo = makeLatheProfile([
    [0, -cylLen * 0.5],
    [L.rCyl * 0.92, -cylLen * 0.5],
    [L.rCyl, -cylLen * 0.44],
    [L.rCyl, cylLen * 0.44],
    [L.rCyl * 0.92, cylLen * 0.5],
    [0, cylLen * 0.5]
  ], lodSeg(18, 10));
  cylGeo.rotateZ(-Math.PI * 0.5);
  const cylMesh = markNamedPart(makeMesh('mbox_pinned_cylinder', cylGeo, matBrass));
  cylinderPivot.add(cylMesh);
  cylGeo.dispose();

  // Chunky stylized music pins arrayed on the cylinder
  const pinGeo = new THREE.CylinderGeometry(0.0028 * S, 0.0028 * S, 0.010 * S, 6);
  for (let i = 0; i < 16; i++) {
    const u = (i / 15) * 2 - 1;
    const ang = i * 1.18 + (rand() - 0.5) * 0.25;
    const pin = makeMesh(`mbox_cyl_pin_${i + 1}`, pinGeo, matSteel, false);
    pin.position.set(u * cylLen * 0.40, Math.cos(ang) * (L.rCyl + 0.003 * S), Math.sin(ang) * (L.rCyl + 0.003 * S));
    pin.rotation.x = ang;
    cylinderPivot.add(pin);
  }
  pinGeo.dispose();

  const cylGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rCyl * 1.24, L.rCyl * 0.92, 0.48),
    0.010 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const cylGear = makeMesh('mbox_cyl_drive_gear', cylGearGeo, matBrass);
  cylGear.position.set(cylLen * 0.5 + 0.002 * S, 0, 0);
  cylinderPivot.add(cylGear);
  cylGearGeo.dispose();

  // 4. Broken Steel Comb (graduated teeth, 3 snapped & 2 bent upward)
  const combBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(cylLen * 0.96, 0.018 * S, 0.036 * S, 0.004 * S, 1, 2.5));
  const combBlock = markNamedPart(makeMesh('mbox_comb_block', combBlockGeo, matSteel));
  combBlock.position.set(L.mechX, L.floorY + 0.025 * S, L.cylZ + L.rCyl + 0.056 * S);
  animGroup.add(combBlock);
  combBlockGeo.dispose();

  const toothCount = 11;
  for (let i = 0; i < toothCount; i++) {
    const frac = i / (toothCount - 1);
    const tx = L.mechX + (frac - 0.5) * (cylLen * 0.84);
    const isSnapped = i === 3 || i === 6 || i === 8;
    const isBent = i === 4 || i === 9;
    const tLen = (isSnapped ? 0.022 : (0.056 - frac * 0.014)) * S;
    const toothGeo = makeRoundedBox(0.0075 * S, 0.005 * S, tLen, 0.0015 * S, 1, 2.2);
    const tooth = makeMesh(`mbox_comb_tooth_${i + 1}`, toothGeo, matSteel, false);
    tooth.position.set(
      tx,
      L.floorY + 0.035 * S + (isBent ? 0.012 * S : 0),
      L.cylZ + L.rCyl + 0.044 * S - tLen * 0.5
    );
    if (isBent) tooth.rotation.set(-0.38 - (i % 2) * 0.14, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.15);
    animGroup.add(tooth);
    toothGeo.dispose();
  }

  // 5. Clockwork Gears & Uncoiled Broken Mainspring
  const rGearA = 0.036 * S;
  const rGearB = 0.026 * S;
  const gearAGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, rGearA, rGearA * 0.74, 0.45), 0.010 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }));
  const gearBGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(9, rGearB, rGearB * 0.72, 0.45), 0.010 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }));

  const gearA = makeMesh('mbox_gear_main', gearAGeo, matBrass);
  gearA.position.set(L.mechX - bedplateW * 0.24, L.floorY + 0.026 * S, L.innerD * 0.24);
  animGroup.add(gearA);

  const gearB = makeMesh('mbox_gear_idler', gearBGeo, matSteel);
  gearB.position.set(L.mechX + bedplateW * 0.12, L.floorY + 0.026 * S, L.innerD * 0.28);
  gearB.rotation.y = 0.42;
  animGroup.add(gearB);

  // Loose knocked-off gear tilted inside the cavity
  const looseGear = makeMesh('mbox_gear_loose', gearBGeo, matBrass);
  looseGear.position.set(L.stageX - L.rTurntable * 0.62, L.floorY + 0.016 * S, L.innerD * 0.30);
  looseGear.rotation.set(0.28, 0.85, -0.22);
  animGroup.add(looseGear);
  gearAGeo.dispose();
  gearBGeo.dispose();

  // Uncoiled broken steel mainspring bursting upward from spring barrel
  const springPts = [];
  for (let i = 0; i <= 22; i++) {
    const t = i / 22;
    const ang = t * Math.PI * 3.8;
    const rad = (0.016 + t * 0.040) * S;
    const sy = L.floorY + 0.024 * S + Math.pow(t, 1.45) * 0.088 * S;
    springPts.push([
      L.mechX - bedplateW * 0.24 + Math.cos(ang) * rad,
      sy,
      L.innerD * 0.24 + Math.sin(ang) * rad
    ]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0032 * S, 24, 6, {
    profile: 'ribbon', aspect: 3.4, normalHint: [0, 1, 0]
  });
  const springMesh = markNamedPart(makeMesh('mbox_broken_mainspring', springGeo, matDarkSteel));
  animGroup.add(springMesh);
  springGeo.dispose();

  // 6. Right-Side Turntable (turntable_pivot) & Optional Tilted Porcelain Figurine (hasFigurine)
  const turntablePivot = markNamedPart(mountPivotAtLocal('turntable_pivot', animGroup, [L.stageX, L.floorY + 0.012 * S, 0.01 * S], {
    role: 'figurine_turntable',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y' }
  }));

  const turntableGeo = makeLatheProfile([
    [0, 0],
    [L.rTurntable, 0],
    [L.rTurntable, 0.014 * S],
    [L.rTurntable * 0.90, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(20, 12));
  const turntableMesh = markNamedPart(makeMesh('mbox_turntable', turntableGeo, matBrass));
  turntablePivot.add(turntableMesh);
  turntableGeo.dispose();

  // Circular musical rune dial decal on top of turntable
  const matDialDecal = makeCanvasDecal('mat_mbox_turntable_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B2018';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#9FE8FF';
    ctx2d.lineWidth = 3;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * w * 0.16);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.38, cy + Math.sin(a) * w * 0.38);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.08,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });
  mountSurfaceDecal('mbox_turntable_rune', turntableMesh, matDialDecal, [L.rTurntable * 1.65, L.rTurntable * 1.65], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: turntablePivot
  });

  // Bent brass spindle stub
  const spindleEnd = hasFigurine ? [0.014 * S, 0.044 * S, 0.006 * S] : [0.008 * S, 0.032 * S, -0.004 * S];
  makeStrutBetween('mbox_spindle_pin', [0, 0.012 * S, 0], spindleEnd, [0.007 * S, 0.005 * S], matSteel, {
    embed: 0.006 * S, radialSeg: 8, parent: turntablePivot
  });

  if (hasFigurine) {
    const figGroup = makeOffsetGroup(turntablePivot, 'figurine_tilted_offset', {
      rot: [0.16, -0.35, -0.30],
      pos: [0.010 * S, 0.034 * S, 0.004 * S]
    });

    const skirtGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.010 * S, 0.046 * S],
      [0.048 * S, 0.056 * S],
      [0.038 * S, 0.072 * S],
      [0.017 * S, 0.086 * S],
      [0.022 * S, 0.118 * S],
      [0.012 * S, 0.132 * S],
      [0, 0.134 * S]
    ], lodSeg(18, 10));
    const figBody = markNamedPart(makeMesh('mbox_figurine_body', skirtGeo, matTutu));
    figGroup.add(figBody);
    skirtGeo.dispose();

    const figHeadGeo = makeVinylHead(0.048 * S, lodSeg(14, 8));
    const figHead = makeMesh('mbox_figurine_head', figHeadGeo, matPorcelain);
    figHead.position.set(0, 0.154 * S, 0);
    figHead.rotation.set(0.18, 0.12, -0.22);
    figGroup.add(figHead);
    figHeadGeo.dispose();

    // Raised graceful arms (one intact arching overhead, one snapped short)
    const armLGeo = makeTaperedTube([
      [0.016 * S, 0.116 * S, 0],
      [0.038 * S, 0.148 * S, 0.006 * S],
      [0.018 * S, 0.186 * S, 0.010 * S]
    ], [0.007 * S, 0.0055 * S, 0.0045 * S], 10, 7);
    figGroup.add(makeMesh('mbox_figurine_arm_l', armLGeo, matPorcelain));
    armLGeo.dispose();

    const armRGeo = makeTaperedTube([
      [-0.016 * S, 0.116 * S, 0],
      [-0.032 * S, 0.104 * S, 0.008 * S]
    ], [0.007 * S, 0.005 * S], 6, 7);
    figGroup.add(makeMesh('mbox_figurine_arm_r', armRGeo, matPorcelain));
    armRGeo.dispose();

    // Tiny brass tiara on figurine head
    const tiaraGeo = new THREE.TorusGeometry(0.014 * S, 0.003 * S, 6, 12);
    tiaraGeo.rotateX(Math.PI * 0.5);
    const tiara = makeMesh('mbox_figurine_tiara', tiaraGeo, matBrass);
    tiara.position.set(-0.004 * S, 0.178 * S, 0.004 * S);
    tiara.rotation.z = -0.22;
    figGroup.add(tiara);
    tiaraGeo.dispose();
  }

  // 7. Bent Side Winding Key (winder_pivot on +X side for front_34 hero visibility)
  const winderEscGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.020 * S, 0.012 * S],
    [0.012 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 12);
  winderEscGeo.rotateZ(-Math.PI * 0.5);
  const winderEsc = makeMesh('mbox_winder_escutcheon', winderEscGeo, matBrass);
  winderEsc.position.set(L.boxW * 0.5 - 0.004 * S, L.bodyBotY + L.boxH * 0.50, 0.02 * S);
  animGroup.add(winderEsc);
  winderEscGeo.dispose();

  const winderPivot = markNamedPart(mountPivotAtLocal('winder_pivot', animGroup, [L.boxW * 0.5 + 0.008 * S, L.bodyBotY + L.boxH * 0.50, 0.02 * S], {
    role: 'winding_key',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const winderOffset = makeOffsetGroup(winderPivot, 'winder_bent_offset', { rot: [0.18, 0.14, -0.16] });

  makeStrutBetween('mbox_winder_shaft', [-0.024 * S, 0, 0], [0.068 * S, 0, 0], [0.0085 * S, 0.0075 * S], matBrass, {
    embed: 0.006 * S, radialSeg: 10, parent: winderOffset
  });

  const keyBowGeo = new THREE.TorusGeometry(0.026 * S, 0.0075 * S, 8, 16);
  keyBowGeo.rotateY(Math.PI * 0.5);
  for (const sz of [-1, 1]) {
    const bow = makeMesh(`mbox_winder_bow_${sz > 0 ? 'f' : 'b'}`, keyBowGeo, matBrass);
    bow.position.set(0.072 * S, 0, sz * 0.022 * S);
    bow.rotation.y = Math.PI * 0.5;
    winderOffset.add(bow);
  }
  keyBowGeo.dispose();

  // 8. Hinged Vaulted Hollow Lid (lid_pivot -> lid_open_offset) + Cracked Inner Mirror
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.boxW, L.boxW * 1.02, L.lidH, L.boxD, L.boxD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('mbox_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.046 * S, 0.048 * S, L.lidH + 0.012 * S, L.boxD + 0.018 * S, L.boxD + 0.020 * S, L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.020 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.boxW * 0.31], [2, L.boxW * 0.31]]) {
    const band = makeMesh(`mbox_lid_band_${bIdx}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.boxD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Skewed broken lid hasp
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.068 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const hasp = makeMesh('mbox_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0.004 * S, -0.008 * S, L.boxD + 0.012 * S);
  hasp.rotation.z = 0.14;
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Inner Lid Cracked Mirror Frame + Backing Decal + Glass Pane
  const mirrorW = L.innerW * 0.78;
  const mirrorD = L.innerD * 0.66;
  const mirrorFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(mirrorW + 0.028 * S, 0.014 * S, mirrorD + 0.028 * S, 0.005 * S, 1, 2.6));
  const mirrorFrame = markNamedPart(makeMesh('mbox_mirror_frame', mirrorFrameGeo, matBrass));
  mirrorFrame.position.set(0, L.lidH * 0.62, L.boxD * 0.5);
  lidOffset.add(mirrorFrame);
  mirrorFrameGeo.dispose();

  const matCrackedMirror = makeCanvasDecal('mat_mbox_cracked_mirror', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#9EB8C8');
    grad.addColorStop(0.5, '#6C8496');
    grad.addColorStop(1, '#3B4D5C');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2730';
    ctx2d.lineWidth = 5;
    const cx = w * 0.66;
    const cy = h * 0.36;
    const rays = [
      [0, h * 0.15], [w * 0.25, h], [w * 0.92, h], [w, h * 0.12], [w * 0.55, 0], [0, h * 0.78]
    ];
    for (const [rx, ry] of rays) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo((cx + rx) * 0.5 + 8, (cy + ry) * 0.5 - 6);
      ctx2d.lineTo(rx, ry);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 3, cy - 3);
    ctx2d.lineTo(w * 0.25 - 3, h);
    ctx2d.stroke();
  }, { width: 256, height: 192, transparent: false, roughness: 0.14, metalness: 0.45 });

  mountSurfaceDecal('mbox_mirror_cracks', mirrorFrame, matCrackedMirror, [mirrorW, mirrorD], {
    face: '-y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  const glassGeo = makeRoundedBox(mirrorW, 0.005 * S, mirrorD, 0.001 * S, 1, 2.0);
  const glassPane = makeMesh('mbox_mirror_glass', glassGeo, matMirrorGlass, false);
  glassPane.position.set(0, L.lidH * 0.62 - 0.013 * S, L.boxD * 0.5);
  lidOffset.add(glassPane);
  glassGeo.dispose();

  // 9. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.stageX, L.floorY + 0.025 * S, 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_music_box_body',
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