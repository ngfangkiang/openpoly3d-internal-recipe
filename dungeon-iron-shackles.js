// Asset: dungeon_iron_shackles | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted medieval iron shackles with articulated chains, hinged cuffs, and central release lever.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, lever_pivot, chain_l_pivot, chain_r_pivot).

export const meta = {
  id: 'dungeon_iron_shackles',
  name: 'Dungeon Iron Shackles',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'hinge_interactable', 'dungeon_restraint', 'customizable_colorway'],
  sceneTags: ['dungeon', 'shackles', 'chains', 'iron', 'restraint', 'medieval', 'prop', 'wall'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall anchor point behind the iron crossbar',
    interior_socket: 'Center warden seal bay for keys or arcane ward VFX',
    slot_1: 'Left iron cuff center for held items or status VFX',
    slot_2: 'Right iron cuff center for held items or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'rusted_crypt', 'arcane_warden']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chainLinks: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasStonePlinth: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Dungeon Wall Shackles',
      values: { colorway: 'forged_iron', accentColor: '', chainLinks: 4, hasStonePlinth: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Iron Manacles',
      values: { colorway: 'rusted_crypt', accentColor: '', chainLinks: 3, hasStonePlinth: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Warden Chains',
      values: { colorway: 'forged_iron', accentColor: '', chainLinks: 6, hasStonePlinth: true, openAmount: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Arcane Runed Shackles',
      values: { colorway: 'arcane_warden', accentColor: '#00E5FF', chainLinks: 4, hasStonePlinth: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Unmounted Open Shackles',
      values: { colorway: 'rusted_crypt', accentColor: '#FF9E2C', chainLinks: 5, hasStonePlinth: false, openAmount: 0.8, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'dungeon_iron_key',
    'wooden_dungeon_crate',
    'iron_cell_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'rusted_crypt', 'arcane_warden'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chainLinks = clampInt(options.chainLinks, 3, 6, 4);
  const hasStonePlinth = options.hasStonePlinth !== undefined ? Boolean(options.hasStonePlinth) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chainLinks, hasStonePlinth, openAmount, nightMode, scale: scaleVal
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
    forged_iron:   { iron: '#3A414A', steel: '#7D8996', brass: '#C89B4B', stone: '#6E7580', leather: '#5A3A22', rune: '#FF9E2C' },
    rusted_crypt:  { iron: '#4B3A33', steel: '#7A6356', brass: '#A9783E', stone: '#635F5A', leather: '#4B2E1E', rune: '#FF5E3A' },
    arcane_warden: { iron: '#2F3644', steel: '#8B9BB2', brass: '#D4A24C', stone: '#586170', leather: '#443248', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const stoneD = hasStonePlinth ? 0.072 * S : 0.0;
  const stoneW = 0.88 * S;
  const stoneH = 0.30 * S;
  const barW = 0.74 * S;
  const barH = 0.13 * S;
  const barD = 0.036 * S;
  const barY = 0.72 * S;
  const barZ = stoneD + barD * 0.5 - (hasStonePlinth ? 0.010 * S : 0.0);
  const barFrontZ = barZ + barD * 0.5;
  const anchorX = 0.255 * S;
  const rRosette = 0.068 * S;
  const rRing = 0.044 * S;
  const rWire = 0.0115 * S;
  const linkH = 0.078 * S;
  const linkW = 0.046 * S;
  const linkPitch = linkH - rWire * 2.15;
  const rCuff = 0.068 * S;
  const cuffBandH = 0.046 * S;
  const cuffThick = 0.016 * S;
  const eyeZ = barFrontZ + 0.038 * S;

  const L = strictLayout({
    S, stoneD, stoneW, stoneH, barW, barH, barD, barY, barZ, barFrontZ,
    anchorX, rRosette, rRing, rWire, linkH, linkW, linkPitch,
    rCuff, cuffBandH, cuffThick, eyeZ, chainLinks, hasStonePlinth
  });

  const matIron = makeMat('mat_shackle_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_shackle_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_shackle_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal', weathering: 'subtle'
  });
  const matStone = makeMat('mat_shackle_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_shackle_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.03,
    microKind: 'leather', weathering: 'subtle'
  });
  const matRune = makeMat('mat_shackle_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_shackle_iron) matByName.mat_shackle_iron.color.set(p.iron);
    if (matByName.mat_shackle_steel) matByName.mat_shackle_steel.color.set(p.steel);
    if (matByName.mat_shackle_brass) matByName.mat_shackle_brass.color.set(p.brass);
    if (matByName.mat_shackle_stone) matByName.mat_shackle_stone.color.set(p.stone);
    if (matByName.mat_shackle_leather) matByName.mat_shackle_leather.color.set(p.leather);
    if (matByName.mat_shackle_rune) {
      matByName.mat_shackle_rune.color.set(gHex);
      setDayEmissive(matByName.mat_shackle_rune, gHex, 0.18);
      setNightEmissive(matByName.mat_shackle_rune, gHex, 1.40);
    }
  });

  // 1. Optional chiseled stone mounting backplate
  if (L.hasStonePlinth) {
    const stoneMainGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeRoundedBox(L.stoneW, L.stoneH, L.stoneD, 0.018 * S, 2, 2.35)
    ));
    const stoneMain = markNamedPart(makeMesh('shackle_stone_plinth', stoneMainGeo, matStone));
    stoneMain.position.set(0, L.barY, L.stoneD * 0.5);
    animGroup.add(stoneMain);
    stoneMainGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeRoundedBox(0.16 * S, L.stoneH * 0.78, L.stoneD * 0.82, 0.014 * S, 1, 2.4)
    ));
    for (const sgn of [-1, 1]) {
      const cheek = makeMesh(`shackle_stone_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matStone);
      cheek.position.set(sgn * (L.stoneW * 0.5 + 0.045 * S), L.barY + (rand() - 0.5) * 0.012 * S, L.stoneD * 0.41);
      cheek.rotation.z = sgn * (0.025 + rand() * 0.02);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();
  }

  // 2. Heavy forged iron wall crossbar & central warden seal
  const barProfile = [
    [-L.barW * 0.5, -L.barH * 0.38],
    [-L.barW * 0.42, -L.barH * 0.5],
    [L.barW * 0.42, -L.barH * 0.5],
    [L.barW * 0.5, -L.barH * 0.38],
    [L.barW * 0.5, L.barH * 0.38],
    [L.barW * 0.42, L.barH * 0.5],
    [-L.barW * 0.42, L.barH * 0.5],
    [-L.barW * 0.5, L.barH * 0.38]
  ];
  const barGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(barProfile, L.barD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const barMesh = markNamedPart(makeMesh('shackle_wall_bar', barGeo, matIron));
  barMesh.position.set(0, L.barY, L.barZ);
  animGroup.add(barMesh);
  barGeo.dispose();

  const plaquePts = [
    [-0.088 * S, 0.095 * S],
    [0.088 * S, 0.095 * S],
    [0.076 * S, -0.055 * S],
    [0, -0.105 * S],
    [-0.076 * S, -0.055 * S]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.028 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const plaqueMesh = markNamedPart(makeMesh('shackle_center_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.barY + 0.008 * S, L.barFrontZ + 0.006 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_shackle_cell_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CELL IV', w * 0.5, h * 0.48, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('shackle_cell_plate', plaqueMesh, matPlaqueDecal, [0.115 * S, 0.052 * S], {
    face: '+z',
    offsetUV: [0, 0.036 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const runeMesh = markNamedPart(makeMesh('shackle_ward_rune', runeGeo, matRune, false));
  runeMesh.position.set(0, L.barY - 0.042 * S, L.barFrontZ + 0.026 * S);
  runeMesh.scale.set(0.9, 1.15, 0.65);
  animGroup.add(runeMesh);
  runeGeo.dispose();

  // 3. Central release lever (hinge_mechanism lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.barY - 0.012 * S, L.barFrontZ + 0.012 * S], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 65] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 0.95, 0, 0] });

  const leverYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.038 * S, 0.034 * S, 0.006 * S, 1, 2.6));
  const leverYoke = makeMesh('shackle_lever_yoke', leverYokeGeo, matIron);
  leverYoke.position.set(0.118 * S, 0, 0.004 * S);
  animGroup.add(leverYoke);
  leverYokeGeo.dispose();

  const leverStemGeo = makeTaperedTube(
    [[0.118 * S, 0, -0.006 * S], [0.118 * S, 0.012 * S, 0.062 * S], [0.118 * S, 0.056 * S, 0.088 * S]],
    [0.010 * S, 0.009 * S, 0.008 * S],
    10, 7
  );
  const leverStem = makeMesh('shackle_lever_arm', leverStemGeo, matSteel);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverKnobGeo = makeLatheProfile([
    [0, -0.018 * S], [0.014 * S, -0.014 * S], [0.020 * S, 0], [0.016 * S, 0.015 * S], [0, 0.018 * S]
  ], 10);
  const leverKnob = makeMesh('shackle_lever_grip', leverKnobGeo, matBrass);
  leverKnob.position.set(0.118 * S, 0.064 * S, 0.092 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // Asymmetric storytelling detail: hanging dungeon padlock on left side of center plaque
  const padBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.054 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  const padBody = makeMesh('shackle_padlock_body', padBodyGeo, matIron);
  padBody.position.set(-0.125 * S, L.barY - 0.072 * S, L.barFrontZ + 0.014 * S);
  padBody.rotation.z = -0.08;
  animGroup.add(padBody);
  padBodyGeo.dispose();

  const padArchGeo = makeTaperedTube([
    [-0.014 * S, 0.020 * S, 0], [-0.014 * S, 0.044 * S, 0], [0, 0.054 * S, 0],
    [0.014 * S, 0.044 * S, 0], [0.014 * S, 0.020 * S, 0]
  ], 0.0055 * S, 10, 6);
  const padArch = makeMesh('shackle_padlock_arch', padArchGeo, matSteel);
  padArch.position.set(-0.125 * S, L.barY - 0.072 * S, L.barFrontZ + 0.014 * S);
  padArch.rotation.z = -0.08;
  animGroup.add(padArch);
  padArchGeo.dispose();

  const padKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  const padKey = makeMesh('shackle_padlock_keyhole', padKeyGeo, matBrass);
  padKey.position.set(-0.125 * S, L.barY - 0.074 * S, L.barFrontZ + 0.026 * S);
  padKey.rotation.z = -0.08;
  animGroup.add(padKey);
  padKeyGeo.dispose();

  // 4. Shared forged geometry for rosettes, bolts, chain links, and cuff jaws
  const rosettePts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    rosettePts.push([Math.cos(a) * L.rRosette, Math.sin(a) * L.rRosette]);
  }
  const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rosettePts, 0.024 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.019 * S, 0.019 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  const eyeRingGeo = new THREE.TorusGeometry(0.024 * S, 0.009 * S, 7, 12);
  const topRingGeo = new THREE.TorusGeometry(L.rRing, L.rWire * 1.15, 7, 14);
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 7, 5);

  // Stadium oval chain link path in XY plane (centered at [0, 0, 0])
  const halfStraight = Math.max(0.004 * S, (L.linkH - L.linkW) * 0.5);
  const rEnd = L.linkW * 0.5;
  const linkPts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const cx = Math.cos(a) * rEnd;
    const cy = Math.sin(a) * rEnd + (Math.sin(a) >= 0 ? halfStraight : -halfStraight);
    linkPts.push([cx, cy, 0]);
  }
  const linkGeo = makeTaperedTube(linkPts, L.rWire, 14, 7, { closed: true });

  // Helper geometry for fixed rear jaw (-Z half, angle PI -> 2*PI in XZ) and hinged front jaw (+Z half)
  const buildHalfCuffGeo = (rMid, thick, bandH, startAng, endAng) => {
    const segs = 12;
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const a = startAng + (i / segs) * (endAng - startAng);
      pts.push([Math.cos(a) * rMid, 0, Math.sin(a) * rMid]);
    }
    return makeTaperedTube(pts, thick * 0.55, 12, 7, {
      profile: 'rect', aspect: bandH / (thick * 1.1), normalHint: [0, 1, 0]
    });
  };

  // Rear jaw spans angle Math.PI to 2*Math.PI (i.e. from -X around -Z to +X)
  const rearJawGeo = buildHalfCuffGeo(L.rCuff, L.cuffThick, L.cuffBandH, Math.PI, Math.PI * 2);
  const rearLinerGeo = buildHalfCuffGeo(L.rCuff - L.cuffThick * 0.45, L.cuffThick * 0.42, L.cuffBandH * 0.80, Math.PI + 0.10, Math.PI * 2 - 0.10);

  // Front jaw built relative to hinge at (+rCuff, 0, 0) for left ('l') and (-rCuff, 0, 0) for right ('r')
  const buildHingedFrontJawGeo = (sgn, rMid, thick, bandH, padRad) => {
    const segs = 12;
    const pts = [];
    const a0 = sgn > 0 ? padRad : Math.PI - padRad;
    const a1 = sgn > 0 ? Math.PI - padRad : padRad;
    for (let i = 0; i <= segs; i++) {
      const a = a0 + (i / segs) * (a1 - a0);
      pts.push([Math.cos(a) * rMid - sgn * L.rCuff, 0, Math.sin(a) * rMid]);
    }
    return makeTaperedTube(pts, thick * 0.55, 12, 7, {
      profile: 'rect', aspect: bandH / (thick * 1.1), normalHint: [0, 1, 0]
    });
  };

  const frontJawLGeo = buildHingedFrontJawGeo(1, L.rCuff, L.cuffThick, L.cuffBandH, 0.0);
  const frontJawRGeo = buildHingedFrontJawGeo(-1, L.rCuff, L.cuffThick, L.cuffBandH, 0.0);
  const frontLinerLGeo = buildHingedFrontJawGeo(1, L.rCuff - L.cuffThick * 0.45, L.cuffThick * 0.42, L.cuffBandH * 0.80, 0.10);
  const frontLinerRGeo = buildHingedFrontJawGeo(-1, L.rCuff - L.cuffThick * 0.45, L.cuffThick * 0.42, L.cuffBandH * 0.80, 0.10);

  const pinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, L.cuffBandH * 1.28, 8);
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.cuffBandH * 0.72, 0.022 * S, 0.005 * S, 1, 2.5));
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.038 * S, 0.028 * S, 0.006 * S, 1, 2.4));

  // 5. Left & Right Wall Anchor -> Chain -> Hinged Iron Cuff Assemblies
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ax = sgn * L.anchorX;

    const rosette = makeMesh(`shackle_rosette_${tag}`, rosetteGeo, matSteel);
    rosette.position.set(ax, L.barY, L.barFrontZ + 0.004 * S);
    animGroup.add(rosette);

    for (let bi = 0; bi < 4; bi++) {
      const ba = (bi / 4) * Math.PI * 2 + Math.PI / 4;
      const bolt = makeMesh(`shackle_bolt_${tag}_${bi + 1}`, boltGeo, matBrass);
      bolt.position.set(
        ax + Math.cos(ba) * L.rRosette * 0.62,
        L.barY + Math.sin(ba) * L.rRosette * 0.62,
        L.barFrontZ + 0.018 * S
      );
      bolt.rotation.z = ba;
      animGroup.add(bolt);
    }

    const eyeBolt = makeMesh(`shackle_eyebolt_${tag}`, eyeRingGeo, matIron);
    eyeBolt.rotation.y = Math.PI / 2;
    eyeBolt.position.set(ax, L.barY, L.barFrontZ + 0.022 * S);
    animGroup.add(eyeBolt);

    const chainPivot = markNamedPart(mountPivotAtLocal(`chain_${tag}_pivot`, animGroup, [ax, L.barY - 0.010 * S, L.eyeZ], {
      role: 'chain_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-20, 35], z: [-25, 25] }
    }));
    const chainOffset = makeOffsetGroup(chainPivot, `chain_${tag}_offset`, { rot: [0.04, 0, sgn * 0.03] });

    const topRing = makeMesh(`shackle_top_ring_${tag}`, topRingGeo, matBrass);
    topRing.position.set(0, -L.rRing * 0.85, 0);
    chainOffset.add(topRing);

    let linkY = -L.rRing * 1.65 - L.linkH * 0.32;
    for (let li = 0; li < L.chainLinks; li++) {
      const linkMesh = makeMesh(`shackle_link_${tag}_${li + 1}`, linkGeo, li % 2 === 0 ? matIron : matSteel);
      linkMesh.position.set(0, linkY, 0);
      linkMesh.rotation.y = (li % 2 === 0 ? Math.PI * 0.5 : 0) + (rand() - 0.5) * 0.12;
      chainOffset.add(linkMesh);
      if (li < L.chainLinks - 1) linkY -= L.linkPitch;
    }

    const cuffCenterY = linkY - L.linkH * 0.44 - L.cuffBandH * 0.5;
    const cuffCenterZ = L.rCuff;

    const clevis = makeMesh(`shackle_clevis_${tag}`, clevisGeo, matBrass);
    clevis.position.set(0, linkY - L.linkH * 0.36, 0.008 * S);
    chainOffset.add(clevis);

    const rearJaw = markNamedPart(makeMesh(`shackle_cuff_rear_${tag}`, rearJawGeo, matIron));
    rearJaw.position.set(0, cuffCenterY, cuffCenterZ);
    chainOffset.add(rearJaw);

    const rearLiner = makeMesh(`shackle_liner_rear_${tag}`, rearLinerGeo, matLeather);
    rearLiner.position.set(0, cuffCenterY, cuffCenterZ);
    chainOffset.add(rearLiner);

    for (const ri of [-1, 1]) {
      const ra = Math.PI * 1.5 + ri * 0.72;
      const riv = makeMesh(`shackle_rivet_rear_${tag}_${ri > 0 ? 1 : 2}`, rivetGeo, matSteel);
      riv.position.set(
        Math.cos(ra) * (L.rCuff + L.cuffThick * 0.42),
        cuffCenterY,
        cuffCenterZ + Math.sin(ra) * (L.rCuff + L.cuffThick * 0.42)
      );
      chainOffset.add(riv);
    }

    const hingePin = makeMesh(`shackle_hinge_pin_${tag}`, pinGeo, matBrass);
    hingePin.position.set(sgn * L.rCuff, cuffCenterY, cuffCenterZ);
    chainOffset.add(hingePin);

    const rearEar = makeMesh(`shackle_lock_ear_rear_${tag}`, earGeo, matIron);
    rearEar.position.set(-sgn * (L.rCuff + 0.012 * S), cuffCenterY, cuffCenterZ - 0.010 * S);
    chainOffset.add(rearEar);

    // Hinged Front Jaw (door_l_pivot / door_r_pivot)
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, chainOffset, [sgn * L.rCuff, cuffCenterY, cuffCenterZ], {
      role: 'cuff_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: sgn > 0 ? [0, 95] : [-95, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
      rot: [0, sgn * openAmount * 1.35, 0]
    });

    const frontJaw = markNamedPart(makeMesh(`shackle_cuff_front_${tag}`, sgn > 0 ? frontJawLGeo : frontJawRGeo, matIron));
    doorOffset.add(frontJaw);

    const frontLiner = makeMesh(`shackle_liner_front_${tag}`, sgn > 0 ? frontLinerLGeo : frontLinerRGeo, matLeather);
    doorOffset.add(frontLiner);

    const frontEar = makeMesh(`shackle_lock_ear_front_${tag}`, earGeo, matBrass);
    frontEar.position.set(-sgn * (L.rCuff * 2 + 0.012 * S), 0, 0.010 * S);
    doorOffset.add(frontEar);

    for (const ri of [-1, 1]) {
      const ra = Math.PI * 0.5 + ri * 0.65;
      const riv = makeMesh(`shackle_rivet_front_${tag}_${ri > 0 ? 1 : 2}`, rivetGeo, matSteel);
      riv.position.set(
        Math.cos(ra) * (L.rCuff + L.cuffThick * 0.42) - sgn * L.rCuff,
        0,
        Math.sin(ra) * (L.rCuff + L.cuffThick * 0.42)
      );
      doorOffset.add(riv);
    }

    addSocket(sgn > 0 ? 'slot_1' : 'slot_2', chainOffset, [0, cuffCenterY, cuffCenterZ], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'vfx_status']
    });
  }

  rosetteGeo.dispose(); boltGeo.dispose(); eyeRingGeo.dispose(); topRingGeo.dispose();
  rivetGeo.dispose(); linkGeo.dispose(); rearJawGeo.dispose(); rearLinerGeo.dispose();
  frontJawLGeo.dispose(); frontJawRGeo.dispose(); frontLinerLGeo.dispose(); frontLinerRGeo.dispose();
  pinGeo.dispose(); earGeo.dispose(); clevisGeo.dispose();

  addSocket('wall_mount', animGroup, [0, L.barY, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('interior_socket', animGroup, [0, L.barY - 0.042 * S, L.barFrontZ + 0.032 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_shackles_assembly',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}