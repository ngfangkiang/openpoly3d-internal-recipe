// Asset: dungeon_shackles | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy forged iron hinged shackles linked by interlocking chains to a riveted stone anchor plinth
// Rig: hinge_mechanism (door_l_pivot / door_r_pivot upper cuff jaws) + optional dungeon padlock & arcane ward runes

export const meta = {
  id: 'dungeon_shackles',
  name: 'Iron Dungeon Shackles',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'dungeon_restraint', 'customizable_colorway'],
  sceneTags: ['dungeon', 'shackles', 'manacles', 'chains', 'iron', 'medieval', 'prop', 'prison'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top altar recess of the stone anchor block for small keys or ward charms',
    top_stack: 'Top crown of the anchor plinth for stacking candles or dungeon props',
    slot_1: 'Center aperture of the left iron shackle cuff',
    slot_2: 'Center aperture of the right iron shackle cuff'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_inquisitor', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chainSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.00,
      step: 0.04
    },
    hasPadlock: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Iron Shackles',
      values: { colorway: 'forged_iron', accentColor: '', chainSpan: 0.78, hasPadlock: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unlocked Manacles',
      values: { colorway: 'forged_iron', accentColor: '', chainSpan: 0.58, hasPadlock: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Inquisitor Restraints',
      values: { colorway: 'gilded_inquisitor', accentColor: '', chainSpan: 1.00, hasPadlock: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Binding Shackles',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', chainSpan: 0.82, hasPadlock: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Gilded Cuffs',
      values: { colorway: 'gilded_inquisitor', accentColor: '#FF9E2C', chainSpan: 0.92, hasPadlock: false, openAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'wall_mounted_torch',
    'stylized_treasure_chest',
    'prison_iron_grate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_inquisitor', 'arcane_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chainSpan = clamp(options.chainSpan, 0.58, 1.00, 0.78);
  const hasPadlock = options.hasPadlock !== undefined ? Boolean(options.hasPadlock) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chainSpan, hasPadlock, openAmount, nightMode, scale: scaleVal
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
    forged_iron:       { iron: '#3A414A', steel: '#9AA5B2', brass: '#C89B46', stone: '#6E7682', leather: '#5A3A22', rune: '#FF9E2C' },
    gilded_inquisitor: { iron: '#2F343D', steel: '#B8C4D0', brass: '#E2B44C', stone: '#7C7872', leather: '#6B2F2B', rune: '#FF3B6B' },
    arcane_obsidian:   { iron: '#2A2F3A', steel: '#7D8B9E', brass: '#8FA2B8', stone: '#4B5260', leather: '#3B2F42', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const plinthW = 0.36 * S;
  const plinthH = 0.30 * S;
  const plinthD = 0.24 * S;
  const plinthFootH = 0.042 * S;
  const plinthZ = -0.17 * S;
  const rAnchorRing = 0.056 * S;
  const ringY = plinthFootH + plinthH * 0.44;
  const ringZ = plinthZ + plinthD * 0.5 + 0.036 * S;
  const cuffX = chainSpan * 0.5 * S;
  const cuffZ = 0.16 * S;
  const cuffYaw = 0.24;
  const rCuff = 0.095 * S;
  const cuffThick = 0.026 * S;
  const cuffBandD = 0.064 * S;
  const cuffFootH = 0.022 * S;
  const cuffFootW = 0.115 * S;
  const cuffCenterY = cuffFootH + rCuff + cuffThick * 0.32;
  const linkLen = 0.068 * S;
  const linkW = 0.036 * S;
  const rLinkTube = 0.0085 * S;
  const linkStep = 0.044 * S;
  const rSwivel = 0.024 * S;
  const rRivet = 0.009 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, plinthFootH, plinthZ,
    rAnchorRing, ringY, ringZ,
    cuffX, cuffZ, cuffYaw, rCuff, cuffThick, cuffBandD, cuffFootH, cuffFootW, cuffCenterY,
    linkLen, linkW, rLinkTube, linkStep, rSwivel, rRivet
  });

  const matIron = makeMat('mat_shackle_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_shackle_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.57, hdrMetalness: 0.91,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_shackle_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_shackle_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_shackle_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matRune = makeMat('mat_shackle_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.14,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_shackle_iron) matByName.mat_shackle_iron.color.set(p.iron);
    if (matByName.mat_shackle_steel) matByName.mat_shackle_steel.color.set(p.steel);
    if (matByName.mat_shackle_brass) matByName.mat_shackle_brass.color.set(p.brass);
    if (matByName.mat_shackle_stone) matByName.mat_shackle_stone.color.set(p.stone);
    if (matByName.mat_shackle_leather) matByName.mat_shackle_leather.color.set(p.leather);
    if (matByName.mat_shackle_rune) {
      matByName.mat_shackle_rune.color.set(rColor);
      setDayEmissive(matByName.mat_shackle_rune, rColor, 0.20);
      setNightEmissive(matByName.mat_shackle_rune, rColor, 1.35);
    }
  });

  // ---- 1. Stone & Iron Anchor Plinth ----
  const plinthGroup = makeGroup('anchor_plinth_group');
  animGroup.add(plinthGroup);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW + 0.048 * S, L.plinthFootH, L.plinthD + 0.048 * S, 0.014 * S, { segments: 2, smoothness: 2.4 }
  ));
  const plinthFoot = makeMesh('plinth_footing', footGeo, matStone);
  plinthFoot.position.set(0, L.plinthFootH * 0.5, L.plinthZ);
  plinthGroup.add(plinthFoot);
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthH, L.plinthD, 0.020 * S, { segments: 2, smoothness: 2.35, taper: 0.92 }
  ));
  const plinthMesh = markNamedPart(makeMesh('anchor_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthFootH + L.plinthH * 0.5, L.plinthZ);
  plinthGroup.add(plinthMesh);
  plinthGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW * 0.84, 0.028 * S, L.plinthD * 0.82, 0.010 * S, { segments: 2, smoothness: 2.45 }
  ));
  const plinthCap = makeMesh('plinth_top_cap', capGeo, matIron);
  plinthCap.position.set(0, L.plinthFootH + L.plinthH + 0.010 * S, L.plinthZ);
  plinthGroup.add(plinthCap);
  capGeo.dispose();

  const topGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const topGem = makeMesh('plinth_top_rune_gem', topGemGeo, matRune, false);
  topGem.position.set(0, L.plinthFootH + L.plinthH + 0.028 * S, L.plinthZ);
  topGem.scale.set(1.2, 0.55, 1.2);
  plinthGroup.add(topGem);
  topGemGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.036 * S, L.plinthH + 0.020 * S, L.plinthD + 0.022 * S, 0.008 * S, { segments: 1, smoothness: 2.6, taper: 0.93 }
  ));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [idx, sx] of [[1, -1], [2, 1]]) {
    const strap = makeMesh(`plinth_iron_strap_${idx}`, strapGeo, matIron);
    strap.position.set(sx * L.plinthW * 0.30, L.plinthFootH + L.plinthH * 0.5 + 0.004 * S, L.plinthZ);
    plinthGroup.add(strap);

    for (const sz of [-1, 1]) {
      for (const ry of [0.22, 0.78]) {
        const riv = makeMesh(`plinth_strap_rivet_${idx}_${sz > 0 ? 'f' : 'b'}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(
          sx * L.plinthW * 0.30,
          L.plinthFootH + L.plinthH * ry,
          L.plinthZ + sz * (L.plinthD * 0.5 + 0.011 * S)
        );
        plinthGroup.add(riv);
      }
    }
  }
  strapGeo.dispose();

  // Rear masonry flange & bolts (back_34 detail)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.068 * S], [0.085 * S, 0.068 * S], [0.072 * S, -0.068 * S], [-0.072 * S, -0.068 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const rearPlate = makeMesh('plinth_rear_flange', rearPlateGeo, matIron);
  rearPlate.position.set(0, L.plinthFootH + L.plinthH * 0.50, L.plinthZ - L.plinthD * 0.5 - 0.004 * S);
  plinthGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 6);
  for (const [bi, bx] of [[1, -0.045 * S], [2, 0.045 * S]]) {
    const bolt = makeMesh(`plinth_rear_bolt_${bi}`, boltGeo, matBrass);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(bx, L.plinthFootH + L.plinthH * 0.50, L.plinthZ - L.plinthD * 0.5 - 0.014 * S);
    plinthGroup.add(bolt);
  }
  boltGeo.dispose();

  // Front escutcheon, eye-bolt & central anchor ring
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.056 * S], [0.068 * S, 0.056 * S], [0.054 * S, -0.048 * S], [0, -0.074 * S], [-0.054 * S, -0.048 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const frontEsc = markNamedPart(makeMesh('anchor_escutcheon', escGeo, matIron));
  frontEsc.position.set(0, L.ringY + 0.010 * S, L.plinthZ + L.plinthD * 0.5 + 0.004 * S);
  plinthGroup.add(frontEsc);
  escGeo.dispose();

  const eyeCollarGeo = new THREE.CylinderGeometry(0.026 * S, 0.032 * S, 0.034 * S, 10);
  const eyeCollar = makeMesh('anchor_eyebolt_collar', eyeCollarGeo, matBrass);
  eyeCollar.rotation.x = Math.PI * 0.5;
  eyeCollar.position.set(0, L.ringY + 0.012 * S, L.plinthZ + L.plinthD * 0.5 + 0.020 * S);
  plinthGroup.add(eyeCollar);
  eyeCollarGeo.dispose();

  const eyeLoopGeo = new THREE.TorusGeometry(0.024 * S, 0.009 * S, 8, 14);
  const eyeLoop = makeMesh('anchor_eyebolt_loop', eyeLoopGeo, matSteel);
  eyeLoop.rotation.y = Math.PI * 0.5;
  eyeLoop.position.set(0, L.ringY + 0.012 * S, L.ringZ - 0.004 * S);
  plinthGroup.add(eyeLoop);
  eyeLoopGeo.dispose();

  const anchorRingGeo = new THREE.TorusGeometry(L.rAnchorRing, 0.013 * S, 10, 20);
  const anchorRing = markNamedPart(makeMesh('anchor_center_ring', anchorRingGeo, matSteel));
  anchorRing.position.set(0, L.ringY - 0.018 * S, L.ringZ + 0.014 * S);
  anchorRing.rotation.x = -0.32;
  plinthGroup.add(anchorRing);
  anchorRingGeo.dispose();

  // Front ward plaque decal
  const matWardDecal = makeCanvasDecal('mat_shackle_ward_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C89B46';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6C068';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CELL IV', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('plinth_ward_plaque', plinthMesh, matWardDecal, [0.16 * S, 0.058 * S], {
    face: '+z',
    offsetUV: [0, 0.088 * S],
    surfaceOffset: 0.005 * S,
    parent: plinthGroup
  });

  // ---- 2. Optional Heavy Dungeon Padlock ----
  if (hasPadlock) {
    const padGroup = makeGroup('dungeon_padlock');
    padGroup.position.set(0, L.ringY - 0.072 * S, L.ringZ + 0.036 * S);
    padGroup.rotation.x = -0.26;
    plinthGroup.add(padGroup);

    const shacklePts = [];
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * (i / 10);
      shacklePts.push([Math.cos(a) * 0.028 * S, 0.026 * S + Math.sin(a) * 0.036 * S, 0]);
    }
    const shackleGeo = makeTaperedTube(shacklePts, 0.008 * S, { tubularSeg: 14, radialSeg: 8, capEnds: true });
    const padShackle = makeMesh('padlock_shackle', shackleGeo, matSteel);
    padGroup.add(padShackle);
    shackleGeo.dispose();

    const padBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.046 * S, 0.034 * S], [0.046 * S, 0.034 * S], [0.038 * S, -0.046 * S], [0, -0.058 * S], [-0.038 * S, -0.046 * S]],
      0.034 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));
    const padBody = markNamedPart(makeMesh('padlock_body', padBodyGeo, matIron));
    padBody.position.set(0, -0.006 * S, 0);
    padGroup.add(padBody);
    padBodyGeo.dispose();

    const padTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.032 * S, 0.022 * S], [0.032 * S, 0.022 * S], [0.026 * S, -0.032 * S], [-0.026 * S, -0.032 * S]],
      0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const padTrim = makeMesh('padlock_faceplate', padTrimGeo, matBrass);
    padTrim.position.set(0, -0.006 * S, 0.019 * S);
    padGroup.add(padTrim);
    padTrimGeo.dispose();

    const padGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const padGem = makeMesh('padlock_rune_gem', padGemGeo, matRune, false);
    padGem.position.set(0, -0.004 * S, 0.027 * S);
    padGroup.add(padGem);
    padGemGeo.dispose();
  }

  // ---- 3. Reusable Forged Chain Link Geometry ----
  const linkPts = [];
  const halfStraight = (L.linkLen - L.linkW) * 0.5;
  const rArc = L.linkW * 0.5;
  for (let i = 0; i < 12; i++) {
    const t = i / 12;
    let lx = 0;
    let ly = 0;
    if (t < 0.5) {
      const a = -Math.PI * 0.5 + (t / 0.5) * Math.PI;
      lx = halfStraight + Math.cos(a) * rArc;
      ly = Math.sin(a) * rArc;
    } else {
      const a = Math.PI * 0.5 + ((t - 0.5) / 0.5) * Math.PI;
      lx = -halfStraight + Math.cos(a) * rArc;
      ly = Math.sin(a) * rArc;
    }
    linkPts.push([lx, ly, 0]);
  }
  const chainLinkGeo = makeTaperedTube(linkPts, L.rLinkTube, {
    tubularSeg: 14, radialSeg: 6, closed: true, profile: 'round'
  });

  // ---- 4. Left & Right Hinged Shackle Cuffs + Interlocking Chains ----
  const cuffFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.cuffFootW, L.cuffFootH, L.cuffBandD + 0.012 * S, 0.007 * S, { segments: 2, smoothness: 2.5 }
  ));
  const knuckleGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, L.cuffBandD + 0.006 * S, 10);
  const pinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, L.cuffBandD + 0.028 * S, 8);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, L.cuffBandD * 0.88, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const swivelGeo = new THREE.TorusGeometry(L.rSwivel, 0.0075 * S, 8, 14);
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.030 * S, 0.006 * S, { segments: 1, smoothness: 2.5 }));
  const cuffGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const cuffContainer = makeGroup(`cuff_${side}_assembly`);
    cuffContainer.position.set(sx * L.cuffX, 0, L.cuffZ);
    cuffContainer.rotation.y = -sx * L.cuffYaw;
    animGroup.add(cuffContainer);

    const cuffFoot = makeMesh(`cuff_${side}_foot`, cuffFootGeo, matIron);
    cuffFoot.position.set(0, L.cuffFootH * 0.5, 0);
    cuffContainer.add(cuffFoot);

    // Lower half-cuff arc (from -PI to 0 in XY plane)
    const lowerPts = [];
    const lowerLinerPts = [];
    for (let i = 0; i <= 14; i++) {
      const a = -Math.PI + (i / 14) * Math.PI;
      lowerPts.push([Math.cos(a) * L.rCuff, L.cuffCenterY + Math.sin(a) * L.rCuff, 0]);
      lowerLinerPts.push([Math.cos(a) * (L.rCuff - L.cuffThick * 0.55), L.cuffCenterY + Math.sin(a) * (L.rCuff - L.cuffThick * 0.55), 0]);
    }
    const lowerArcGeo = bakeConvexEdgeHighlight(makeTaperedTube(lowerPts, L.cuffBandD * 0.5, {
      tubularSeg: 18, radialSeg: 8, profile: 'rect', aspect: L.cuffThick / L.cuffBandD, squareness: 0.72,
      normalHint: [0, 0, 1], capEnds: true
    }));
    const lowerArc = markNamedPart(makeMesh(`cuff_${side}_lower_band`, lowerArcGeo, matIron));
    cuffContainer.add(lowerArc);
    lowerArcGeo.dispose();

    const lowerLinerGeo = makeTaperedTube(lowerLinerPts, L.cuffBandD * 0.40, {
      tubularSeg: 14, radialSeg: 6, profile: 'rect', aspect: 0.28, squareness: 0.65,
      normalHint: [0, 0, 1], capEnds: true
    });
    const lowerLiner = makeMesh(`cuff_${side}_lower_liner`, lowerLinerGeo, matLeather);
    cuffContainer.add(lowerLiner);
    lowerLinerGeo.dispose();

    // Outer hinge knuckle & brass pin
    const knuckle = makeMesh(`cuff_${side}_hinge_knuckle`, knuckleGeo, matIron);
    knuckle.rotation.x = Math.PI * 0.5;
    knuckle.position.set(sx * L.rCuff, L.cuffCenterY, 0);
    cuffContainer.add(knuckle);

    const hingePin = makeMesh(`cuff_${side}_hinge_pin`, pinGeo, matBrass);
    hingePin.rotation.x = Math.PI * 0.5;
    hingePin.position.set(sx * L.rCuff, L.cuffCenterY, 0);
    cuffContainer.add(hingePin);

    // Inner locking hasp lug & rune seal pip
    const lowerLug = makeMesh(`cuff_${side}_lock_lug_lower`, lugGeo, matIron);
    lowerLug.position.set(-sx * (L.rCuff + 0.022 * S), L.cuffCenterY - 0.013 * S, 0);
    cuffContainer.add(lowerLug);

    const lockGem = makeMesh(`cuff_${side}_lock_rune`, cuffGemGeo, matRune, false);
    lockGem.position.set(-sx * (L.rCuff + 0.024 * S), L.cuffCenterY - 0.013 * S, L.cuffBandD * 0.48);
    cuffContainer.add(lockGem);

    // Rear-inner chain clevis & swivel ring
    const clevisLocalX = -sx * (L.rCuff * 0.74);
    const clevisLocalY = L.cuffCenterY - L.rCuff * 0.54;
    const clevisLocalZ = -L.cuffBandD * 0.52;
    const clevis = makeMesh(`cuff_${side}_clevis`, clevisGeo, matIron);
    clevis.position.set(clevisLocalX, clevisLocalY, clevisLocalZ);
    cuffContainer.add(clevis);

    const swivelRing = makeMesh(`cuff_${side}_swivel_ring`, swivelGeo, matSteel);
    swivelRing.position.set(clevisLocalX, clevisLocalY, clevisLocalZ - 0.020 * S);
    swivelRing.rotation.y = Math.PI * 0.5;
    cuffContainer.add(swivelRing);

    // Hinged Upper Jaw (Zeroed Rest Pose: door_l_pivot / door_r_pivot)
    const jawPivotName = side === 'l' ? 'door_l_pivot' : 'door_r_pivot';
    const jawLimitsZ = side === 'l' ? [-85, 0] : [0, 85];
    const jawOpenRad = side === 'l' ? -openAmount * 1.25 : openAmount * 1.25;

    const jawPivot = markNamedPart(mountPivotAtLocal(jawPivotName, cuffContainer, [sx * L.rCuff, L.cuffCenterY, 0], {
      role: 'cuff_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: jawLimitsZ },
      defaultOpenRatio: openAmount
    }));
    const jawOffset = makeOffsetGroup(jawPivot, `cuff_${side}_jaw_offset`, { rot: [0, 0, jawOpenRad] });

    // Upper arc in jawPivot local space (hinge at [0,0,0], arches over +Y to [-sx * 2 * rCuff, 0, 0])
    const upperPts = [];
    const upperLinerPts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const a = side === 'l' ? t * Math.PI : Math.PI - t * Math.PI;
      const cx = -sx * L.rCuff;
      upperPts.push([cx + Math.cos(a) * L.rCuff, Math.sin(a) * L.rCuff, 0]);
      upperLinerPts.push([cx + Math.cos(a) * (L.rCuff - L.cuffThick * 0.55), Math.sin(a) * (L.rCuff - L.cuffThick * 0.55), 0]);
    }
    const upperArcGeo = bakeConvexEdgeHighlight(makeTaperedTube(upperPts, L.cuffBandD * 0.5, {
      tubularSeg: 18, radialSeg: 8, profile: 'rect', aspect: L.cuffThick / L.cuffBandD, squareness: 0.72,
      normalHint: [0, 0, 1], capEnds: true
    }));
    const upperArc = markNamedPart(makeMesh(`cuff_${side}_upper_jaw`, upperArcGeo, matIron));
    jawOffset.add(upperArc);
    upperArcGeo.dispose();

    const upperLinerGeo = makeTaperedTube(upperLinerPts, L.cuffBandD * 0.40, {
      tubularSeg: 14, radialSeg: 6, profile: 'rect', aspect: 0.28, squareness: 0.65,
      normalHint: [0, 0, 1], capEnds: true
    });
    const upperLiner = makeMesh(`cuff_${side}_upper_liner`, upperLinerGeo, matLeather);
    jawOffset.add(upperLiner);
    upperLinerGeo.dispose();

    const upperLug = makeMesh(`cuff_${side}_lock_lug_upper`, lugGeo, matIron);
    upperLug.position.set(-sx * (2 * L.rCuff + 0.022 * S), 0.013 * S, 0);
    jawOffset.add(upperLug);

    for (const [ri, ang] of [[1, Math.PI * 0.25], [2, Math.PI * 0.50], [3, Math.PI * 0.75]]) {
      const riv = makeMesh(`cuff_${side}_upper_rivet_${ri}`, rivetGeo, matBrass);
      const rOut = L.rCuff + L.cuffThick * 0.50;
      riv.position.set(-sx * L.rCuff + Math.cos(ang) * rOut, Math.sin(ang) * rOut, 0);
      jawOffset.add(riv);
    }

    // Interlocking forged chain from anchorRing to swivelRing
    const yaw = -sx * L.cuffYaw;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const swLocalZ = clevisLocalZ - 0.026 * S;
    const pEnd = new THREE.Vector3(
      sx * L.cuffX + clevisLocalX * cosY + swLocalZ * sinY,
      clevisLocalY,
      L.cuffZ - clevisLocalX * sinY + swLocalZ * cosY
    );
    const pStart = new THREE.Vector3(
      sx * (L.rAnchorRing * 0.78),
      L.ringY - 0.024 * S,
      L.ringZ + 0.018 * S
    );
    const pMid = pStart.clone().lerp(pEnd, 0.52);
    pMid.y = Math.max(L.linkW * 0.55 + 0.008 * S, Math.min(pStart.y, pEnd.y) - 0.045 * S);
    const chainCurve = new THREE.QuadraticBezierCurve3(pStart, pMid, pEnd);
    const curveLen = chainCurve.getLength();
    const linkCount = Math.max(5, Math.min(14, Math.round(curveLen / L.linkStep)));

    const xAxis = new THREE.Vector3(1, 0, 0);
    for (let li = 0; li < linkCount; li++) {
      const u = (li + 0.5) / linkCount;
      const pt = chainCurve.getPoint(u);
      const tan = chainCurve.getTangent(u).normalize();
      const linkMesh = makeMesh(`chain_${side}_link_${li + 1}`, chainLinkGeo, li % 2 === 0 ? matIron : matSteel);
      linkMesh.position.copy(pt);
      linkMesh.quaternion.setFromUnitVectors(xAxis, tan);
      if (li % 2 === 1) linkMesh.rotateX(Math.PI * 0.5);
      animGroup.add(linkMesh);
    }

    addAutoCollider(cuffContainer, {
      name: `col_shackles_cuff_${side}`,
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  rivetGeo.dispose();
  chainLinkGeo.dispose();
  cuffFootGeo.dispose();
  knuckleGeo.dispose();
  pinGeo.dispose();
  lugGeo.dispose();
  swivelGeo.dispose();
  clevisGeo.dispose();
  cuffGemGeo.dispose();

  // ---- 5. Sockets & Plinth Collider ----
  addSocket('interior_socket', animGroup, [0, L.plinthFootH + L.plinthH + 0.024 * S, L.plinthZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.plinthFootH + L.plinthH + 0.048 * S, L.plinthZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cuffX, L.cuffCenterY, L.cuffZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.cuffX, L.cuffCenterY, L.cuffZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addAutoCollider(plinthGroup, {
    name: 'col_shackles_plinth',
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