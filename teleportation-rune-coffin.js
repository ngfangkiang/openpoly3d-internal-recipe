// Asset: teleportation_rune_coffin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Octagonal Arcane Sarcophagus with Hinged Lid & Portal Core

export const meta = {
  id: 'teleportation_rune_coffin',
  name: 'Teleportation Rune Coffin',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'teleport_portal', 'customizable_colorway'],
  sceneTags: ['dungeon', 'coffin', 'sarcophagus', 'teleport', 'rune', 'arcane', 'magic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside coffin teleportation chamber for character, relic, or portal VFX',
    top_stack: 'Top center of closed coffin lid for ritual candles, grimoires, or small props',
    slot_1: 'Front ritual altar step for offering bowl, focus key, or rune stone'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_arcane',
      options: ['obsidian_arcane', 'ancient_sandstone', 'gilded_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coffinLength: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.70,
      max: 2.45,
      step: 0.05
    },
    hasPortalPylons: {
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
      label: 'Obsidian Teleport Coffin',
      values: { colorway: 'obsidian_arcane', accentColor: '', coffinLength: 2.05, hasPortalPylons: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sandstone Crypt',
      values: { colorway: 'ancient_sandstone', accentColor: '', coffinLength: 1.70, hasPortalPylons: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Sarcophagus',
      values: { colorway: 'gilded_crypt', accentColor: '', coffinLength: 2.45, hasPortalPylons: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Rift Chamber',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', coffinLength: 2.15, hasPortalPylons: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crimson Sealed Casket',
      values: { colorway: 'gilded_crypt', accentColor: '#FF3B6B', coffinLength: 1.95, hasPortalPylons: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_rune_pedestal',
    'dungeon_brazier_stand',
    'ethereal_soul_lantern',
    'ancient_ritual_grimoire'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerMaterialEffect,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_arcane', 'ancient_sandstone', 'gilded_crypt'], 'obsidian_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coffinLength = clamp(options.coffinLength, 1.70, 2.45, 2.05);
  const hasPortalPylons = options.hasPortalPylons !== undefined ? Boolean(options.hasPortalPylons) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coffinLength, hasPortalPylons, openAmount, nightMode, scale: scaleVal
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
    obsidian_arcane:   { stone: '#363B48', plinth: '#2A2E38', lining: '#241B35', metal: '#C8A45D', iron: '#434B59', rune: '#00E5FF' },
    ancient_sandstone: { stone: '#A6906F', plinth: '#7E6C54', lining: '#4C2B2B', metal: '#D4A24C', iron: '#4A433C', rune: '#FF9E2C' },
    gilded_crypt:      { stone: '#4E5462', plinth: '#383D47', lining: '#3B1E2E', metal: '#E5B84B', iron: '#353A44', rune: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const baseW = coffinLength * S;
  const halfL = baseW * 0.5;
  const baseD = 0.86 * S;
  const halfD = baseD * 0.5;
  const plinthLowH = 0.095 * S;
  const plinthHighH = 0.075 * S;
  const plinthTopY = plinthLowH + plinthHighH;
  const bodyH = 0.46 * S;
  const wallT = 0.072 * S;
  const floorT = 0.055 * S;
  const chamberFloorY = plinthTopY + floorT;
  const lidRimH = 0.075 * S;
  const lidCapH = 0.085 * S;
  const lidHingeY = plinthTopY + bodyH;
  const lidHingeZ = -halfD;
  const straightHalfX = halfL * 0.62;
  const endHalfD = halfD * 0.58;
  const pylonX = halfL + 0.24 * S;
  const pylonH = 0.96 * S;
  const rPylonBase = 0.145 * S;

  const L = strictLayout({
    S, baseW, halfL, baseD, halfD,
    plinthLowH, plinthHighH, plinthTopY,
    bodyH, wallT, floorT, chamberFloorY,
    lidRimH, lidCapH, lidHingeY, lidHingeZ,
    straightHalfX, endHalfD, pylonX, pylonH, rPylonBase,
    hasPortalPylons
  });

  const makeOctPts = (hLen, hDep, sFrac = 0.62, eFrac = 0.58) => {
    const sx = hLen * sFrac;
    const ed = hDep * eFrac;
    return [
      [-sx, -hDep],
      [sx, -hDep],
      [hLen, -ed],
      [hLen, ed],
      [sx, hDep],
      [-sx, hDep],
      [-hLen, ed],
      [-hLen, -ed]
    ];
  };

  const matStone = makeMat('mat_coffin_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_coffin_plinth', 'primary_surface', {
    color: pal.plinth,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matLining = makeMat('mat_coffin_lining', 'cloth_accent', {
    color: pal.lining,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_coffin_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_coffin_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRuneCore = makeMat('mat_rune_core', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  registerMaterialEffect(matRuneCore, {
    pulseHz: 0.65,
    pulseAmpRange: [0.82, 1.25]
  });

  const drawSigilCanvas = (ctx2d, w, h, strokeHex, bgHex) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = Math.min(w, h) * 0.46;
    ctx2d.fillStyle = bgHex;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = strokeHex;
    ctx2d.lineWidth = Math.max(4, w * 0.018);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = Math.max(2, w * 0.010);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a0 = (i * Math.PI) / 4;
      const a1 = ((i + 3) * Math.PI) / 4;
      ctx2d.moveTo(cx + Math.cos(a0) * rMax * 0.78, cy + Math.sin(a0) * rMax * 0.78);
      ctx2d.lineTo(cx + Math.cos(a1) * rMax * 0.78, cy + Math.sin(a1) * rMax * 0.78);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = strokeHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.16, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.font = `bold ${Math.round(w * 0.08)}px sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const glyphs = ['▲', '◇', '◈', '✦', '▼', '◇', '◈', '✦'];
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const gx = cx + Math.cos(a) * rMax * 0.89;
      const gy = cy + Math.sin(a) * rMax * 0.89;
      ctx2d.fillText(glyphs[i], gx, gy, w * 0.12);
    }
  };

  const matFloorSigil = makeCanvasDecal('mat_floor_sigil_decal', (ctx2d, w, h) => {
    drawSigilCanvas(ctx2d, w, h, runeHex, '#1A1626');
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLidSigil = makeCanvasDecal('mat_lid_sigil_decal', (ctx2d, w, h) => {
    drawSigilCanvas(ctx2d, w, h, runeHex, '#232732');
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.25 : 0.25,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matSideRuneDecal = makeCanvasDecal('mat_side_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242834';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8A45D';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = runeHex;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('◈  ▲  ✦  ◇  ▲  ◈', w * 0.5, h * 0.5, w - 36);
  }, {
    width: 512,
    height: 128,
    roughness: 0.35,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_coffin_stone) matByName.mat_coffin_stone.color.set(p.stone);
    if (matByName.mat_coffin_plinth) matByName.mat_coffin_plinth.color.set(p.plinth);
    if (matByName.mat_coffin_lining) matByName.mat_coffin_lining.color.set(p.lining);
    if (matByName.mat_coffin_metal) matByName.mat_coffin_metal.color.set(p.metal);
    if (matByName.mat_coffin_iron) matByName.mat_coffin_iron.color.set(p.iron);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(rCol);
      setDayEmissive(matByName.mat_rune_core, rCol, 0.38);
      setNightEmissive(matByName.mat_rune_core, rCol, 1.65);
    }
    if (matByName.mat_floor_sigil_decal) {
      setDayEmissive(matByName.mat_floor_sigil_decal, rCol, 0.32);
      setNightEmissive(matByName.mat_floor_sigil_decal, rCol, 1.45);
    }
    if (matByName.mat_lid_sigil_decal) {
      setDayEmissive(matByName.mat_lid_sigil_decal, rCol, 0.25);
      setNightEmissive(matByName.mat_lid_sigil_decal, rCol, 1.25);
    }
    if (matByName.mat_side_rune_decal) {
      setDayEmissive(matByName.mat_side_rune_decal, rCol, 0.22);
      setNightEmissive(matByName.mat_side_rune_decal, rCol, 1.15);
    }
  });

  // 1. Stepped Octagonal Ritual Plinth
  const plinthLowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.halfL + 0.14 * S, L.halfD + 0.13 * S),
    L.plinthLowH, 0.016 * S, { axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2 }
  ));
  const plinthLow = markNamedPart(makeMesh('coffin_plinth_lower', plinthLowGeo, matPlinth));
  plinthLow.position.set(0, L.plinthLowH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthHighGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.halfL + 0.065 * S, L.halfD + 0.065 * S),
    L.plinthHighH, 0.014 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2 }
  ));
  const plinthHigh = markNamedPart(makeMesh('coffin_plinth_upper', plinthHighGeo, matStone));
  plinthHigh.position.set(0, L.plinthLowH + L.plinthHighH * 0.5, 0);
  animGroup.add(plinthHigh);
  plinthHighGeo.dispose();

  const altarStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.plinthLowH * 0.88, 0.24 * S, 0.016 * S, 2, 2.5));
  const altarStep = markNamedPart(makeMesh('coffin_front_altar_step', altarStepGeo, matPlinth));
  altarStep.position.set(0, L.plinthLowH * 0.44, L.halfD + 0.21 * S);
  animGroup.add(altarStep);
  altarStepGeo.dispose();

  // 2. Hollow Octagonal Coffin Body & Interior Chamber
  const outerBodyPts = makeOctPts(L.halfL, L.halfD);
  const innerBodyPts = makeOctPts(L.halfL - L.wallT, L.halfD - L.wallT);

  const bodyShellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    outerBodyPts, L.bodyH, 0.014 * S,
    { axis: 'y', cornerRadius: 0.015 * S, bevelSegments: 2, holes: [innerBodyPts] }
  ));
  const bodyShell = markNamedPart(makeMesh('coffin_body_shell', bodyShellGeo, matStone));
  bodyShell.position.set(0, L.plinthTopY + L.bodyH * 0.5, 0);
  bodyShell.userData.aoOccluder = false;
  animGroup.add(bodyShell);
  bodyShellGeo.dispose();

  const chamberFloorGeo = makeBeveledExtrude(
    makeOctPts(L.halfL - L.wallT + 0.012 * S, L.halfD - L.wallT + 0.012 * S),
    L.floorT, 0.006 * S, { axis: 'y', cornerRadius: 0.01 * S, bevelSegments: 1 }
  );
  const chamberFloor = markNamedPart(makeMesh('coffin_chamber_floor', chamberFloorGeo, matLining));
  chamberFloor.position.set(0, L.plinthTopY + L.floorT * 0.5, 0);
  animGroup.add(chamberFloor);
  chamberFloorGeo.dispose();

  const rSigilFloor = Math.min(L.halfD - L.wallT - 0.03 * S, 0.34 * S) * 2.0;
  mountSurfaceDecal('coffin_interior_sigil', chamberFloor, matFloorSigil, [rSigilFloor, rSigilFloor], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Rim Collar & Corner Metal Straps (Front + Back 4-view detail)
  const rimCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.halfL + 0.018 * S, L.halfD + 0.018 * S),
    0.042 * S, 0.008 * S,
    { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 1, holes: [makeOctPts(L.halfL - L.wallT + 0.006 * S, L.halfD - L.wallT + 0.006 * S)] }
  ));
  const rimCollar = markNamedPart(makeMesh('coffin_rim_collar', rimCollarGeo, matIron));
  rimCollar.position.set(0, L.lidHingeY - 0.022 * S, 0);
  rimCollar.userData.aoOccluder = false;
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.bodyH - 0.02 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const strapXPositions = [-L.straightHalfX + 0.05 * S, L.straightHalfX - 0.05 * S];

  for (const [si, sx] of strapXPositions.entries()) {
    for (const sz of [-1, 1]) {
      const sideTag = sz > 0 ? 'f' : 'b';
      const strap = makeMesh(`coffin_side_strap_${si + 1}_${sideTag}`, strapGeo, matMetal);
      strap.position.set(sx, L.plinthTopY + L.bodyH * 0.5, sz * (L.halfD + 0.008 * S));
      animGroup.add(strap);

      for (const [ri, ry] of [0.22, 0.78].entries()) {
        const rivet = makeMesh(`coffin_strap_rivet_${si + 1}_${sideTag}_${ri + 1}`, rivetGeo, matIron);
        rivet.position.set(sx, L.plinthTopY + L.bodyH * ry, sz * (L.halfD + 0.022 * S));
        animGroup.add(rivet);
      }
    }
  }
  strapGeo.dispose();

  // Front & Back Recessed Rune Plates + Side Carrying Handles
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.straightHalfX * 1.15, L.bodyH * 0.44, 0.026 * S, 0.008 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const plate = markNamedPart(makeMesh(`coffin_${tag}_rune_plate`, sidePlateGeo, matIron));
    plate.position.set(0, L.plinthTopY + L.bodyH * 0.46, sz * (L.halfD + 0.007 * S));
    animGroup.add(plate);

    mountSurfaceDecal(`coffin_${tag}_rune_decal`, plate, matSideRuneDecal, [L.straightHalfX * 1.04, L.bodyH * 0.34], {
      face: sz > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  sidePlateGeo.dispose();

  const rHandle = 0.062 * S;
  const handleRingGeo = new THREE.TorusGeometry(rHandle, 0.013 * S, 8, 16);
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.095 * S, 0.095 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const endTag = sx > 0 ? 'head' : 'foot';
    const mount = makeMesh(`coffin_handle_mount_${endTag}`, handleMountGeo, matMetal);
    mount.position.set(sx * (L.halfL + 0.006 * S), L.plinthTopY + L.bodyH * 0.54, 0);
    animGroup.add(mount);

    const ring = makeMesh(`coffin_handle_ring_${endTag}`, handleRingGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.halfL + 0.024 * S), L.plinthTopY + L.bodyH * 0.48, 0);
    animGroup.add(ring);
  }
  handleRingGeo.dispose();
  handleMountGeo.dispose();

  // Front Arcane Seal Clasp & Glowing Lock Crystal
  const lockShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.068 * S], [0.085 * S, 0.068 * S], [0.065 * S, -0.065 * S], [0, -0.11 * S], [-0.065 * S, -0.065 * S]],
    0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.01 * S, bevelSegments: 2 }
  ));
  const lockShield = markNamedPart(makeMesh('coffin_front_lock_shield', lockShieldGeo, matMetal));
  lockShield.position.set(0, L.lidHingeY - 0.042 * S, L.halfD + 0.020 * S);
  animGroup.add(lockShield);
  lockShieldGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const lockGem = markNamedPart(makeMesh('coffin_lock_crystal', lockGemGeo, matRuneCore, false));
  lockGem.position.set(0, L.lidHingeY - 0.042 * S, L.halfD + 0.040 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // Rear Barrel Hinge Knuckles (Flush along rear straight rim Z = -halfD)
  const knuckleGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.14 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hi, hx] of [-L.straightHalfX * 0.62, L.straightHalfX * 0.62].entries()) {
    const knuckle = makeMesh(`coffin_hinge_knuckle_${hi + 1}`, knuckleGeo, matMetal);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 3. Standard Energy Core Node (core_pivot) inside Teleportation Chamber
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberFloorY + 0.17 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.024 * S, bobHz: 0.72 }
  }));

  const rCrystal = 0.085 * S;
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)));
  coreCrystalGeo.scale(1.65, 0.85, 0.85);
  const coreCrystal = markNamedPart(makeMesh('teleport_core_crystal', coreCrystalGeo, matRuneCore, false));
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const rCoreRing = 0.22 * S;
  const coreRingGeo = new THREE.TorusGeometry(rCoreRing, 0.014 * S, 8, 28);
  coreRingGeo.rotateX(Math.PI * 0.5);
  const coreRing = markNamedPart(makeMesh('teleport_core_ring', coreRingGeo, matMetal, false));
  coreRing.userData.allowFloat = true;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  for (let ni = 0; ni < 4; ni++) {
    const ang = (ni * Math.PI) * 0.5;
    const orb = makeMesh(`teleport_core_node_${ni + 1}`, nodeGeo, matRuneCore, false);
    orb.position.set(Math.cos(ang) * rCoreRing, 0, Math.sin(ang) * rCoreRing);
    orb.userData.allowFloat = true;
    corePivot.add(orb);
  }
  nodeGeo.dispose();

  // 4. Articulated Hinged Hollow Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.halfL + 0.024 * S, L.halfD + 0.024 * S),
    L.lidRimH, 0.012 * S,
    { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2, holes: [makeOctPts(L.halfL - L.wallT, L.halfD - L.wallT)] }
  ));
  const lidRim = markNamedPart(makeMesh('coffin_lid_rim', lidRimGeo, matStone));
  lidRim.position.set(0, L.lidRimH * 0.5, L.halfD);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const lidCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.halfL - 0.035 * S, L.halfD - 0.035 * S),
    L.lidCapH, 0.016 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 }
  ));
  const lidCap = markNamedPart(makeMesh('coffin_lid_capstone', lidCapGeo, matPlinth));
  lidCap.position.set(0, L.lidRimH + L.lidCapH * 0.5, L.halfD);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.044 * S, 0.095 * S, 0.012 * S, 2, 2.5));
  const lidSpine = markNamedPart(makeMesh('coffin_lid_spine', spineGeo, matMetal));
  lidSpine.position.set(0, L.lidRimH + L.lidCapH + 0.014 * S, L.halfD);
  lidOffset.add(lidSpine);
  spineGeo.dispose();

  const rLidBezel = 0.25 * S;
  const bezelGeo = new THREE.TorusGeometry(rLidBezel, 0.022 * S, 10, 28);
  bezelGeo.rotateX(Math.PI * 0.5);
  const lidBezel = markNamedPart(makeMesh('coffin_lid_medallion_bezel', bezelGeo, matMetal));
  lidBezel.position.set(0, L.lidRimH + L.lidCapH + 0.022 * S, L.halfD);
  lidOffset.add(lidBezel);
  bezelGeo.dispose();

  const medallionDiskGeo = new THREE.CylinderGeometry(rLidBezel - 0.01 * S, rLidBezel - 0.01 * S, 0.026 * S, 24);
  const medallionDisk = makeMesh('coffin_lid_medallion_disk', medallionDiskGeo, matIron);
  medallionDisk.position.set(0, L.lidRimH + L.lidCapH + 0.014 * S, L.halfD);
  lidOffset.add(medallionDisk);
  medallionDiskGeo.dispose();

  const sigilDia = (rLidBezel - 0.022 * S) * 1.84;
  mountSurfaceDecal('coffin_lid_sigil', medallionDisk, matLidSigil, [sigilDia, sigilDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const lidBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.lidRimH + L.lidCapH + 0.022 * S, L.baseD + 0.056 * S, 0.010 * S, 1, 2.8));
  for (const [bi, bx] of [-L.straightHalfX * 0.62, L.straightHalfX * 0.62].entries()) {
    const band = makeMesh(`coffin_lid_band_${bi + 1}`, lidBandGeo, matMetal);
    band.position.set(bx, (L.lidRimH + L.lidCapH) * 0.5 + 0.008 * S, L.halfD);
    lidOffset.add(band);

    for (const sz of [-1, 1]) {
      const lRivet = makeMesh(`coffin_lid_rivet_${bi + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      lRivet.position.set(bx, L.lidRimH + L.lidCapH + 0.022 * S, L.halfD + sz * (L.halfD * 0.68));
      lidOffset.add(lRivet);
    }
  }
  lidBandGeo.dispose();
  rivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.105 * S, 0.026 * S, 0.009 * S, 1, 2.8));
  const lidHasp = markNamedPart(makeMesh('coffin_lid_hasp', haspGeo, matMetal));
  lidHasp.position.set(0, 0.012 * S, L.baseD + 0.028 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // 5. Flanking Teleportation Rune Pylons (Structure Knob — Outside Lid Sweep Arc)
  const pylonGroups = [];
  if (L.hasPortalPylons) {
    const pylonBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rPylonBase, 0], [L.rPylonBase, 0.07 * S],
      [L.rPylonBase * 0.78, 0.11 * S], [L.rPylonBase * 0.78, 0.16 * S], [0, 0.16 * S]
    ], 8));
    const pylonShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, L.pylonH * 0.62, 0.145 * S, 0.016 * S, 2, 2.6, 0.72));
    const pylonCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.168 * S, 0.055 * S, 0.168 * S, 0.010 * S, 1, 2.8));
    const pylonRuneBandGeo = makeRoundedBox(0.132 * S, 0.042 * S, 0.132 * S, 0.008 * S, 1, 2.6);
    const pylonCapCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.078 * S, 0)));
    pylonCapCrystalGeo.scale(0.75, 1.45, 0.75);

    for (const sx of [-1, 1]) {
      const endTag = sx > 0 ? 'head' : 'foot';
      const pGrp = makeGroup(`portal_pylon_${endTag}_group`);
      const px = sx * L.pylonX;

      const pBase = markNamedPart(makeMesh(`portal_pylon_base_${endTag}`, pylonBaseGeo, matPlinth));
      pBase.position.set(px, 0, 0);
      pGrp.add(pBase);

      const pShaft = markNamedPart(makeMesh(`portal_pylon_shaft_${endTag}`, pylonShaftGeo, matStone));
      pShaft.position.set(px, 0.15 * S + L.pylonH * 0.31, 0);
      pGrp.add(pShaft);

      const pCollar = makeMesh(`portal_pylon_collar_${endTag}`, pylonCollarGeo, matMetal);
      pCollar.position.set(px, 0.15 * S + L.pylonH * 0.56, 0);
      pGrp.add(pCollar);

      const pRuneBand = makeMesh(`portal_pylon_rune_${endTag}`, pylonRuneBandGeo, matRuneCore, false);
      pRuneBand.position.set(px, 0.15 * S + L.pylonH * 0.38, 0);
      pGrp.add(pRuneBand);

      const pCrystal = markNamedPart(makeMesh(`portal_pylon_crystal_${endTag}`, pylonCapCrystalGeo, matRuneCore, false));
      pCrystal.position.set(px, 0.15 * S + L.pylonH * 0.74, 0);
      pCrystal.userData.allowFloat = true;
      pGrp.add(pCrystal);

      makeStrutBetween(
        `portal_conduit_${endTag}`,
        [sx * (L.halfL + 0.08 * S), 0.045 * S, 0],
        [px - sx * 0.06 * S, 0.045 * S, 0],
        0.028 * S, matIron, { embed: 0.03 * S, radialSeg: 8, parent: pGrp }
      );

      animGroup.add(pGrp);
      pylonGroups.push({ tag: endTag, node: pGrp });
    }

    pylonBaseGeo.dispose();
    pylonShaftGeo.dispose();
    pylonCollarGeo.dispose();
    pylonRuneBandGeo.dispose();
    pylonCapCrystalGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.chamberFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidRimH + L.lidCapH + 0.03 * S, L.halfD], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthLowH * 0.88, L.halfD + 0.21 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([plinthLow, bodyShell, lidRim, lidCap], {
    name: 'col_coffin_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  for (const pg of pylonGroups) {
    addAutoCollider(pg.node, {
      name: `col_portal_pylon_${pg.tag}`,
      type: 'box',
      parentNode: animGroup,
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