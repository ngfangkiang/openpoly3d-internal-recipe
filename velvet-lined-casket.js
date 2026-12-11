// Asset: velvet_lined_casket | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Gothic velvet-lined reliquary casket with hollow vaulted hinged lid, tufted velvet interior, bolster pillow, brass carry rails, and arcane lock gem.

export const meta = {
  id: 'velvet_lined_casket',
  name: 'Velvet Lined Casket',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'narrative_prop'],
  sceneTags: ['dungeon', 'gothic', 'casket', 'velvet', 'crypt', 'reliquary', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside velvet-lined casket cavity for relics, resting props, or loot pickups',
    top_stack: 'Top center of closed casket lid for stacking candelabras, roses, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_ebony',
      options: ['crimson_ebony', 'royal_plum', 'gilded_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    casketLength: {
      type: 'number',
      group: 'proportion',
      default: 1.88,
      min: 1.40,
      max: 2.20,
      step: 0.08
    },
    hasRelicAndPillow: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Ebony Casket',
      values: { colorway: 'crimson_ebony', accentColor: '', casketLength: 1.88, hasRelicAndPillow: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Reliquary',
      values: { colorway: 'royal_plum', accentColor: '', casketLength: 1.40, hasRelicAndPillow: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gilded Sarcophagus',
      values: { colorway: 'gilded_ivory', accentColor: '', casketLength: 2.20, hasRelicAndPillow: true, openAmount: 0.65, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Arcane Midnight Casket',
      values: { colorway: 'crimson_ebony', accentColor: '#00E5FF', casketLength: 1.96, hasRelicAndPillow: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Royal Plum Casket',
      values: { colorway: 'royal_plum', accentColor: '#FF9E2C', casketLength: 1.64, hasRelicAndPillow: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gothic_standing_candelabra',
    'crypt_stone_altar',
    'ornate_iron_gate_key',
    'velvet_ring_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_ebony', 'royal_plum', 'gilded_ivory'], 'crimson_ebony');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const casketLength = clamp(options.casketLength, 1.40, 2.20, 1.88);
  const hasRelicAndPillow = options.hasRelicAndPillow !== undefined ? Boolean(options.hasRelicAndPillow) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, casketLength, hasRelicAndPillow, openAmount, nightMode, scale: scaleVal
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
    crimson_ebony: { wood: '#34262B', velvet: '#8B1E32', satin: '#C94B5E', brass: '#D4A24C', iron: '#343A44', gem: '#FF3B6B' },
    royal_plum:    { wood: '#46313E', velvet: '#5C2669', satin: '#9D6BB0', brass: '#C7CCD6', iron: '#2F3542', gem: '#A855F7' },
    gilded_ivory:  { wood: '#DDD2BE', velvet: '#7E2130', satin: '#E8C47C', brass: '#E2B34B', iron: '#4A433B', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_ebony;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = casketLength * S;
  const baseH = 0.42 * S;
  const baseD = 0.74 * S;
  const footH = 0.056 * S;
  const plinthH = 0.068 * S;
  const baseBotY = footH + plinthH - 0.010 * S;
  const wallT = 0.062 * S;
  const cavityDepth = baseH * 0.74;
  const cavityFloorY = baseBotY + baseH - cavityDepth;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidH = 0.13 * S;
  const archH = 0.11 * S;
  const lidHingeY = baseBotY + baseH;
  const lidHingeZ = -baseD * 0.5;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, plinthH, baseBotY, wallT,
    cavityDepth, cavityFloorY, innerW, innerD, lidH, archH, lidHingeY, lidHingeZ
  });

  const matWood = makeMat('mat_casket_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_casket_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matSatin = makeMat('mat_casket_satin', 'cloth_accent', {
    color: pal.satin, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_casket_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_casket_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGem = makeMat('mat_casket_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_ebony;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_casket_wood) matByName.mat_casket_wood.color.set(p.wood);
    if (matByName.mat_casket_velvet) matByName.mat_casket_velvet.color.set(p.velvet);
    if (matByName.mat_casket_satin) matByName.mat_casket_satin.color.set(p.satin);
    if (matByName.mat_casket_brass) matByName.mat_casket_brass.color.set(p.brass);
    if (matByName.mat_casket_iron) matByName.mat_casket_iron.color.set(p.iron);
    if (matByName.mat_casket_gem) {
      matByName.mat_casket_gem.color.set(gHex);
      setDayEmissive(matByName.mat_casket_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_casket_gem, gHex, 1.35);
    }
  });

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH, 0.14 * S, 0.016 * S, { segments: 2, smoothness: 2.35, taper: 0.84 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`casket_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.085 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.072 * S, L.plinthH, L.baseD + 0.072 * S, 0.016 * S, { segments: 2, smoothness: 2.35, taper: 0.96 }));
  const plinthMesh = markNamedPart(makeMesh('casket_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.084 * S, 0.020 * S, L.baseD + 0.084 * S, 0.007 * S, { segments: 1, smoothness: 2.4 }));
  const plinthTrim = makeMesh('casket_plinth_trim', plinthTrimGeo, matBrass);
  plinthTrim.position.set(0, L.footH + L.plinthH * 0.24, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('casket_base', baseGeo, matWood));
  baseMesh.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.010 * S, 0.056 * S, 0.012 * S, { segments: 2, smoothness: 2.4 }));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`casket_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.baseBotY + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(corner);
      for (const [rIdx, ry] of [0.22, 0.80].entries()) {
        const rivet = makeMesh(`casket_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${rIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.baseBotY + L.baseH * ry, sz * (L.baseD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();

  const padH = 0.048 * S;
  const velvetFloorGeo = makeRoundedBox(L.innerW - 0.016 * S, padH, L.innerD - 0.016 * S, 0.014 * S, { segments: 2, smoothness: 2.2 });
  const velvetFloor = markNamedPart(makeMesh('casket_velvet_mattress', velvetFloorGeo, matVelvet));
  velvetFloor.position.set(0, L.cavityFloorY + padH * 0.5 - 0.004 * S, 0);
  animGroup.add(velvetFloor);
  velvetFloorGeo.dispose();

  const linerH = L.cavityDepth - padH + 0.014 * S;
  const linerT = 0.026 * S;
  const longLinerGeo = makeRoundedBox(L.innerW - 0.020 * S, linerH, linerT, 0.009 * S, { segments: 1, smoothness: 2.2 });
  for (const sz of [-1, 1]) {
    const wallVelvet = makeMesh(`casket_velvet_wall_${sz > 0 ? 'f' : 'b'}`, longLinerGeo, matVelvet);
    wallVelvet.position.set(0, L.cavityFloorY + padH * 0.5 + linerH * 0.5 - 0.008 * S, sz * (L.innerD * 0.5 - linerT * 0.5 - 0.006 * S));
    animGroup.add(wallVelvet);
  }
  longLinerGeo.dispose();

  const shortLinerGeo = makeRoundedBox(linerT, linerH, L.innerD - linerT * 2 - 0.022 * S, 0.009 * S, { segments: 1, smoothness: 2.2 });
  for (const sx of [-1, 1]) {
    const endVelvet = makeMesh(`casket_velvet_wall_${sx > 0 ? 'l' : 'r'}`, shortLinerGeo, matVelvet);
    endVelvet.position.set(sx * (L.innerW * 0.5 - linerT * 0.5 - 0.006 * S), L.cavityFloorY + padH * 0.5 + linerH * 0.5 - 0.008 * S, 0);
    animGroup.add(endVelvet);
  }
  shortLinerGeo.dispose();

  const satinPipingLongGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.018 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.2 });
  for (const sz of [-1, 1]) {
    const pipe = makeMesh(`casket_satin_piping_${sz > 0 ? 'f' : 'b'}`, satinPipingLongGeo, matSatin);
    pipe.position.set(0, L.lidHingeY - 0.012 * S, sz * (L.innerD * 0.5 - 0.014 * S));
    animGroup.add(pipe);
  }
  satinPipingLongGeo.dispose();

  const tuftCountX = Math.max(4, Math.round(casketLength * 2.5));
  const tuftSpanX = L.innerW - 0.18 * S;
  const tuftGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 6, amp: 0.03, freq: 2.0, scaleX: 1.45, scaleY: 0.28, scaleZ: 1.25, seed: 11 });
  const btnGeo = new THREE.SphereGeometry(0.009 * S, 6, 5);
  for (let i = 0; i < tuftCountX; i++) {
    const tx = -tuftSpanX * 0.5 + (tuftSpanX * i) / (tuftCountX - 1);
    for (const [rzIdx, tz] of [-L.innerD * 0.20, L.innerD * 0.20].entries()) {
      const tuft = makeMesh(`casket_velvet_tuft_${i}_${rzIdx}`, tuftGeo, matVelvet);
      tuft.position.set(tx, L.cavityFloorY + padH - 0.006 * S, tz);
      animGroup.add(tuft);
      const btn = makeMesh(`casket_tuft_btn_${i}_${rzIdx}`, btnGeo, matSatin);
      btn.position.set(tx, L.cavityFloorY + padH + 0.012 * S, tz);
      animGroup.add(btn);
    }
  }
  tuftGeo.dispose();
  btnGeo.dispose();

  if (hasRelicAndPillow) {
    const rPillow = 0.072 * S;
    const pillowHalfLen = (L.innerD - 0.14 * S) * 0.5;
    const pillowGeo = makeLatheProfile([
      [0, -pillowHalfLen],
      [rPillow * 0.42, -pillowHalfLen + 0.012 * S],
      [rPillow * 0.88, -pillowHalfLen * 0.72],
      [rPillow, 0],
      [rPillow * 0.88, pillowHalfLen * 0.72],
      [rPillow * 0.42, pillowHalfLen - 0.012 * S],
      [0, pillowHalfLen]
    ], 14, [1.18, 1.0, 0.78]);
    const pillow = markNamedPart(makeMesh('casket_velvet_pillow', pillowGeo, matVelvet));
    pillow.rotation.x = Math.PI * 0.5;
    pillow.position.set(-L.innerW * 0.36, L.cavityFloorY + padH + rPillow * 0.62, 0);
    animGroup.add(pillow);
    pillowGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, -0.028 * S],
      [0.022 * S, -0.010 * S],
      [0.016 * S, 0.018 * S],
      [0, 0.026 * S]
    ], 10);
    for (const sz of [-1, 1]) {
      const tassel = makeMesh(`casket_pillow_tassel_${sz > 0 ? 'f' : 'b'}`, tasselGeo, matSatin);
      tassel.rotation.x = sz * Math.PI * 0.5;
      tassel.position.set(-L.innerW * 0.36, L.cavityFloorY + padH + rPillow * 0.62, sz * (pillowHalfLen + 0.010 * S));
      animGroup.add(tassel);
    }
    tasselGeo.dispose();

    const relicCrossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.032 * S, 0.16 * S], [0.032 * S, 0.16 * S],
      [0.032 * S, 0.055 * S], [0.115 * S, 0.055 * S],
      [0.115 * S, -0.010 * S], [0.032 * S, -0.010 * S],
      [0.032 * S, -0.17 * S], [-0.032 * S, -0.17 * S],
      [-0.032 * S, -0.010 * S], [-0.115 * S, -0.010 * S],
      [-0.115 * S, 0.055 * S], [-0.032 * S, 0.055 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const relicCross = markNamedPart(makeMesh('casket_interior_relic', relicCrossGeo, matBrass));
    relicCross.rotation.set(-Math.PI * 0.5, 0, -Math.PI * 0.5);
    relicCross.position.set(L.innerW * 0.10, L.cavityFloorY + padH + 0.020 * S, 0);
    animGroup.add(relicCross);
    relicCrossGeo.dispose();

    const relicGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const relicGem = makeMesh('casket_relic_gem', relicGemGeo, matGem, false);
    relicGem.scale.set(1.0, 0.65, 1.0);
    relicGem.position.set(L.innerW * 0.10 - 0.022 * S, L.cavityFloorY + padH + 0.036 * S, 0);
    animGroup.add(relicGem);
    relicGemGeo.dispose();
  }

  const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.038 * S, 0.026 * S], [0, 0.044 * S], [0.038 * S, 0.026 * S],
    [0.038 * S, -0.026 * S], [0, -0.044 * S], [-0.038 * S, -0.026 * S]
  ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const railSpan = Math.min(0.46 * S, L.baseW * 0.25);
  const railOffsetX = L.baseW * 0.27;
  const railY = L.baseBotY + L.baseH * 0.50;
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    const wallZ = sz * (L.baseD * 0.5);
    const barZ = wallZ + sz * 0.044 * S;
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cx = sx * railOffsetX;
      const xA = cx - railSpan * 0.5;
      const xB = cx + railSpan * 0.5;
      for (const [bIdx, bx] of [xA, xB].entries()) {
        const ros = makeMesh(`casket_rail_rosette_${faceTag}_${sideTag}_${bIdx}`, rosetteGeo, matBrass);
        ros.position.set(bx, railY, wallZ + sz * 0.006 * S);
        animGroup.add(ros);
        makeStrutBetween(`casket_rail_standoff_${faceTag}_${sideTag}_${bIdx}`, [bx, railY, wallZ], [bx, railY, barZ], 0.011 * S, matIron, { embed: 0.012 * S, parent: animGroup });
      }
      makeStrutBetween(`casket_carry_rail_${faceTag}_${sideTag}`, [xA - 0.018 * S, railY, barZ], [xB + 0.018 * S, railY, barZ], 0.015 * S, matBrass, { embed: 0.0, radialSeg: 10, parent: animGroup });
    }
  }
  rosetteGeo.dispose();

  const rEndRing = 0.052 * S;
  const endRingGeo = new THREE.TorusGeometry(rEndRing, 0.012 * S, 8, 16);
  const endMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.082 * S, 0.082 * S, 0.008 * S, { segments: 1, smoothness: 2.3 }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const mount = makeMesh(`casket_end_mount_${tag}`, endMountGeo, matBrass);
    mount.position.set(sx * (L.baseW * 0.5 + 0.005 * S), railY + 0.024 * S, 0);
    animGroup.add(mount);
    const ring = makeMesh(`casket_end_ring_${tag}`, endRingGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.baseW * 0.5 + 0.020 * S), railY - 0.018 * S, 0);
    animGroup.add(ring);
  }
  endRingGeo.dispose();
  endMountGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.068 * S, 0.056 * S], [0.068 * S, 0.056 * S],
    [0.054 * S, -0.062 * S], [0, -0.096 * S], [-0.054 * S, -0.062 * S]
  ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const lockPlate = markNamedPart(makeMesh('casket_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.054 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockGem = markNamedPart(makeMesh('casket_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.050 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_casket_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24181C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9E7432';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.58, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.lineTo(w * 0.42, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('casket_front_crest', baseMesh, matCrestDecal, [0.26 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hingePinGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.092 * S, 10);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.13 * S, 0.018 * S, 0.005 * S, { segments: 1, smoothness: 2.3 }));
  for (const [hIdx, hx] of [-L.baseW * 0.34, 0, L.baseW * 0.34].entries()) {
    const pin = makeMesh(`casket_hinge_pin_${hIdx}`, hingePinGeo, matIron);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(pin);
    const strap = makeMesh(`casket_hinge_strap_${hIdx}`, hingeStrapGeo, matBrass);
    strap.position.set(hx, L.lidHingeY - 0.068 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(strap);
  }
  hingePinGeo.dispose();
  hingeStrapGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.88, L.lidH, L.baseD, L.baseD * 0.76, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('casket_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidVelvetGeo = makeRoundedBox(L.innerW * 0.88, 0.026 * S, L.innerD * 0.72, 0.010 * S, { segments: 2, smoothness: 2.2 });
  const lidVelvet = markNamedPart(makeMesh('casket_lid_velvet_liner', lidVelvetGeo, matVelvet));
  lidVelvet.position.set(0, L.lidH + L.archH * 0.42, L.baseD * 0.5);
  lidOffset.add(lidVelvet);
  lidVelvetGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.064 * S, 0.060 * S, L.lidH + 0.016 * S, L.baseD + 0.024 * S, L.baseD * 0.76 + 0.026 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bIdx, bx] of [-L.baseW * 0.34, 0, L.baseW * 0.34].entries()) {
    const band = makeMesh(`casket_lid_band_${bIdx}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const lidCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.038 * S, 0.24 * S], [0.038 * S, 0.24 * S],
    [0.038 * S, 0.062 * S], [0.15 * S, 0.062 * S],
    [0.15 * S, -0.014 * S], [0.038 * S, -0.014 * S],
    [0.038 * S, -0.24 * S], [-0.038 * S, -0.24 * S],
    [-0.038 * S, -0.014 * S], [-0.15 * S, -0.014 * S],
    [-0.15 * S, 0.062 * S], [-0.038 * S, 0.062 * S]
  ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const lidCrest = markNamedPart(makeMesh('casket_lid_crest', lidCrestGeo, matBrass));
  lidCrest.rotation.set(-Math.PI * 0.5, 0, -Math.PI * 0.5);
  lidCrest.position.set(0, L.lidH + L.archH + 0.016 * S, L.baseD * 0.5);
  lidOffset.add(lidCrest);
  lidCrestGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.092 * S, 0.024 * S, 0.008 * S, { segments: 1, smoothness: 2.4 }));
  const hasp = makeMesh('casket_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.012 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + padH + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.028 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_casket_body',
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