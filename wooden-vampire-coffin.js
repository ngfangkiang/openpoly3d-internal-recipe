// Asset: wooden_vampire_coffin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_vampire_coffin',
  name: 'Wooden Vampire Coffin',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'vampire', 'coffin', 'gothic', 'crypt', 'horror', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside velvet-lined coffin cavity for vampire relics or loot pickups',
    slot_1: 'Upper chest cavity slot near the velvet pillow for secondary items',
    top_stack: 'Top center of the beveled coffin lid for candles or gothic props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'transylvania_ebony',
      options: ['transylvania_ebony', 'mahogany_baron', 'crypt_ashwood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coffinLength: {
      type: 'number',
      group: 'proportion',
      default: 1.96,
      min: 1.56,
      max: 2.32,
      step: 0.04
    },
    hasVampireRelics: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Transylvania Ebony Coffin',
      values: { colorway: 'transylvania_ebony', accentColor: '', coffinLength: 1.96, hasVampireRelics: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Crypt Box',
      values: { colorway: 'crypt_ashwood', accentColor: '', coffinLength: 1.56, hasVampireRelics: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Baron Sarcophagus',
      values: { colorway: 'mahogany_baron', accentColor: '', coffinLength: 2.32, hasVampireRelics: true, openAmount: 0.65, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Awakened Midnight Coffin',
      values: { colorway: 'crypt_ashwood', accentColor: '#00E5FF', coffinLength: 2.04, hasVampireRelics: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Empty Baron Coffin',
      values: { colorway: 'mahogany_baron', accentColor: '#FF9E2C', coffinLength: 2.16, hasVampireRelics: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'gothic_iron_candelabra',
    'wooden_vampire_stake',
    'crypt_stone_pedestal',
    'hanging_dungeon_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLoftSurface,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['transylvania_ebony', 'mahogany_baron', 'crypt_ashwood'], 'transylvania_ebony');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coffinLength = clamp(options.coffinLength, 1.56, 2.32, 1.96);
  const hasVampireRelics = options.hasVampireRelics !== undefined ? Boolean(options.hasVampireRelics) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, coffinLength, hasVampireRelics, openAmount, nightMode, scale: scaleVal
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
    transylvania_ebony: {
      wood: '#4E3125', trimWood: '#311D16', velvet: '#8F1D2C', pillow: '#A82436',
      iron: '#363C45', brass: '#CFA049', gem: '#FF2E55', stake: '#9C6B3F'
    },
    mahogany_baron: {
      wood: '#6E3226', trimWood: '#4A1F18', velvet: '#5A214E', pillow: '#752C66',
      iron: '#433832', brass: '#E2B44F', gem: '#FF9E2C', stake: '#8B5A32'
    },
    crypt_ashwood: {
      wood: '#5E5850', trimWood: '#3C3934', velvet: '#243258', pillow: '#324578',
      iron: '#3A434E', brass: '#B8C4D0', gem: '#00E5FF', stake: '#7A5B40'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.transylvania_ebony;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const len = coffinLength * S;
  const halfL = len * 0.5;
  const zHead = -halfL;
  const zShoulder = -0.22 * len;
  const zFoot = halfL;
  const tShoulder = (zShoulder - zHead) / len;
  const halfWHead = 0.25 * S;
  const halfWShoulder = 0.42 * S;
  const halfWFoot = 0.19 * S;
  const footH = 0.055 * S;
  const plinthH = 0.052 * S;
  const wallBotY = footH + plinthH;
  const wallH = 0.34 * S;
  const wallT = 0.048 * S;
  const velvetH = 0.064 * S;
  const lidHingeY = wallBotY + wallH;
  const lidRimH = 0.054 * S;
  const lidDeckH = 0.062 * S;
  const lidPanelH = 0.024 * S;
  const L = strictLayout({
    S, len, halfL, zHead, zShoulder, zFoot, tShoulder,
    halfWHead, halfWShoulder, halfWFoot,
    footH, plinthH, wallBotY, wallH, wallT, velvetH,
    lidHingeY, lidRimH, lidDeckH, lidPanelH
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_coffin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matTrimWood = makeMat('mat_coffin_trim_wood', 'secondary_trim', {
    color: pal.trimWood, roughness: 0.68, metalness: 0.04
  });
  const matVelvet = makeMat('mat_coffin_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matPillow = makeMat('mat_coffin_pillow', 'cloth_accent', {
    color: pal.pillow, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_coffin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_coffin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStake = makeMat('mat_coffin_stake', 'wood_natural', {
    color: pal.stake, roughness: 0.72, metalness: 0.02
  });
  const matLeather = makeMat('mat_coffin_leather', 'primary_surface', {
    color: '#4B2B1B', roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matGem = makeMat('mat_coffin_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.transylvania_ebony;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_coffin_wood) matByName.mat_coffin_wood.color.set(p.wood);
    if (matByName.mat_coffin_trim_wood) matByName.mat_coffin_trim_wood.color.set(p.trimWood);
    if (matByName.mat_coffin_velvet) matByName.mat_coffin_velvet.color.set(p.velvet);
    if (matByName.mat_coffin_pillow) matByName.mat_coffin_pillow.color.set(p.pillow);
    if (matByName.mat_coffin_iron) matByName.mat_coffin_iron.color.set(p.iron);
    if (matByName.mat_coffin_brass) matByName.mat_coffin_brass.color.set(p.brass);
    if (matByName.mat_coffin_stake) matByName.mat_coffin_stake.color.set(p.stake);
    if (matByName.mat_coffin_gem) {
      matByName.mat_coffin_gem.color.set(gHex);
      setDayEmissive(matByName.mat_coffin_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_coffin_gem, gHex, 1.45);
    }
  });

  const makeHexSlabLoft = (z0, zMid, z1, tMid, w0, wMid, w1, halfH, bevelFrac = 0.16) => {
    const b = bevelFrac;
    const prof = [
      [-1 + b, -1], [1 - b, -1], [1, -1 + b], [1, 1 - b],
      [1 - b, 1], [-1 + b, 1], [-1, 1 - b], [-1, -1 + b]
    ];
    return makeLoftSurface(
      [[0, 0, z0], [0, 0, zMid], [0, 0, z1]],
      [
        { t: 0, profile: prof, scaleX: w0, scaleY: halfH },
        { t: tMid, profile: prof, scaleX: wMid, scaleY: halfH },
        { t: 1, profile: prof, scaleX: w1, scaleY: halfH }
      ],
      { tubularSeg: 24, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false }
    );
  };

  // Perimeter vertices clockwise from +Y: head-right, head-left, shoulder-left, foot-left, foot-right, shoulder-right
  const hexVerts = [
    [-L.halfWHead, L.zHead],
    [L.halfWHead, L.zHead],
    [L.halfWShoulder, L.zShoulder],
    [L.halfWFoot, L.zFoot],
    [-L.halfWFoot, L.zFoot],
    [-L.halfWShoulder, L.zShoulder]
  ];

  // 1. Sculpted Iron Claw/Bun Feet (6 corners) + Stepped Gothic Plinth Base
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.048 * S, L.footH * 0.35],
    [0.036 * S, L.footH * 0.72], [0.044 * S, L.footH], [0, L.footH]
  ], 10));
  for (let i = 0; i < 6; i++) {
    const [vx, vz] = hexVerts[i];
    const fMesh = makeMesh(`coffin_foot_${i + 1}`, footGeo, matIron);
    fMesh.position.set(vx * 0.84, 0, vz * 0.92);
    animGroup.add(fMesh);
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeHexSlabLoft(
    L.zHead - 0.026 * S, L.zShoulder, L.zFoot + 0.026 * S, L.tShoulder,
    L.halfWHead + 0.028 * S, L.halfWShoulder + 0.030 * S, L.halfWFoot + 0.028 * S,
    L.plinthH * 0.5, 0.22
  ));
  const plinthMesh = markNamedPart(makeMesh('coffin_plinth_base', plinthGeo, matTrimWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Hollow 6-Wall Hexagonal Coffin Body + Corner Straps, Rivets & Wrought-Iron Carry Handles
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.wallH + 0.014 * S, 0.056 * S, 0.011 * S, 1, smoothVal));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.072 * S, 0.020 * S, 0.008 * S, 1, 2.8));
  const rHandle = 0.046 * S;
  const handleRingGeo = new THREE.TorusGeometry(rHandle, 0.010 * S, 8, 14);
  let footWallMesh = null;

  for (let i = 0; i < 6; i++) {
    const a = hexVerts[i];
    const b = hexVerts[(i + 1) % 6];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const segLen = Math.hypot(dx, dz);
    const nx = dz / segLen;
    const nz = -dx / segLen;
    const yaw = Math.atan2(nx, nz);
    const midX = (a[0] + b[0]) * 0.5 - nx * L.wallT * 0.5;
    const midZ = (a[1] + b[1]) * 0.5 - nz * L.wallT * 0.5;

    const wallGeo = makeRoundedBox(segLen + L.wallT * 0.45, L.wallH, L.wallT, 0.009 * S, 1, smoothVal);
    const wallMesh = markNamedPart(makeMesh(`coffin_wall_${i + 1}`, wallGeo, matWood));
    wallMesh.userData.aoOccluder = false;
    wallMesh.position.set(midX, L.wallBotY + L.wallH * 0.5, midZ);
    wallMesh.rotation.y = yaw;
    animGroup.add(wallMesh);
    wallGeo.dispose();
    if (i === 3) footWallMesh = wallMesh;

    // Decorative exterior horizontal molding strip along outer face
    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(segLen * 0.86, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    const trimMesh = makeMesh(`coffin_wall_trim_${i + 1}`, trimGeo, matTrimWood);
    trimMesh.position.set(midX + nx * (L.wallT * 0.5 + 0.004 * S), L.wallBotY + L.wallH * 0.22, midZ + nz * (L.wallT * 0.5 + 0.004 * S));
    trimMesh.rotation.y = yaw;
    animGroup.add(trimMesh);
    trimGeo.dispose();

    // Vertical iron corner reinforcement post + top/bottom brass rivets
    const cPost = makeMesh(`coffin_corner_strap_${i + 1}`, cornerPostGeo, matIron);
    cPost.position.set(a[0], L.wallBotY + L.wallH * 0.5, a[1]);
    cPost.rotation.y = yaw;
    animGroup.add(cPost);

    for (const [ryIdx, ryFrac] of [[1, 0.18], [2, 0.82]]) {
      const riv = makeMesh(`coffin_corner_rivet_${i + 1}_${ryIdx}`, rivetGeo, matBrass);
      riv.position.set(a[0] + nx * 0.026 * S, L.wallBotY + L.wallH * ryFrac, a[1] + nz * 0.026 * S);
      animGroup.add(riv);
    }

    // Wrought-iron carry handles on the two long lower sides (walls 2 & 4 -> indices 2 & 4)
    if (i === 2 || i === 4) {
      for (const [hIdx, frac] of [[1, 0.30], [2, 0.70]]) {
        const hx = a[0] + dx * frac + nx * 0.006 * S;
        const hz = a[1] + dz * frac + nz * 0.006 * S;
        const hy = L.wallBotY + L.wallH * 0.56;
        const plate = makeMesh(`coffin_handle_plate_${i}_${hIdx}`, handlePlateGeo, matIron);
        plate.position.set(hx, hy, hz);
        plate.rotation.y = yaw;
        animGroup.add(plate);

        const ring = makeMesh(`coffin_handle_ring_${i}_${hIdx}`, handleRingGeo, matBrass);
        ring.position.set(hx + nx * 0.018 * S, hy - 0.022 * S, hz + nz * 0.018 * S);
        ring.rotation.set(0.28, yaw, 0);
        animGroup.add(ring);
      }
    }
  }
  cornerPostGeo.dispose();
  rivetGeo.dispose();
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  // 3. Front Foot-End Gothic Lock Plate, Glowing Gem & Surface Crest Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0.056 * S], [0.072 * S, 0.056 * S], [0.056 * S, -0.068 * S], [0, -0.098 * S], [-0.056 * S, -0.068 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('coffin_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.048 * S, L.zFoot + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = markNamedPart(makeMesh('coffin_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0))), matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.046 * S, L.zFoot + 0.024 * S);
  animGroup.add(lockGem);

  const matFootCrestDecal = makeCanvasDecal('mat_coffin_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1612';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#CFA049';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#CFA049';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.80, h * 0.48);
    ctx2d.lineTo(w * 0.62, h * 0.62);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.lineTo(w * 0.38, h * 0.62);
    ctx2d.lineTo(w * 0.20, h * 0.48);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 64, roughness: 0.34, metalness: 0.28 });
  if (footWallMesh) {
    mountSurfaceDecal('coffin_foot_crest', footWallMesh, matFootCrestDecal, [0.20 * S, 0.082 * S], {
      face: '+z',
      offsetUV: [0, -0.075 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 4. Plush Crimson Velvet Interior Mattress, Quilted Decal & Tufted Head Pillow
  const inset = L.wallT + 0.008 * S;
  const velvetGeo = makeHexSlabLoft(
    L.zHead + inset, L.zShoulder, L.zFoot - inset, L.tShoulder,
    L.halfWHead - inset, L.halfWShoulder - inset, L.halfWFoot - inset,
    L.velvetH * 0.5, 0.28
  );
  const velvetMesh = markNamedPart(makeMesh('coffin_velvet_lining', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.wallBotY + L.velvetH * 0.5 + 0.004 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const matQuiltDecal = makeCanvasDecal('mat_coffin_quilt_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(35, 6, 12, 0.52)';
    ctx2d.lineWidth = 4;
    const step = 48;
    for (let x = -h; x < w + h; x += step) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x + h, h); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.moveTo(x + h, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
    }
    ctx2d.fillStyle = 'rgba(212, 162, 76, 0.55)';
    for (let y = step * 0.5; y < h; y += step) {
      for (let x = step * 0.5; x < w; x += step) {
        ctx2d.beginPath(); ctx2d.arc(x, y, 4, 0, Math.PI * 2); ctx2d.fill();
      }
    }
  }, { width: 256, height: 512, roughness: 0.86, metalness: 0.02 });
  mountSurfaceDecal('coffin_velvet_quilt', velvetMesh, matQuiltDecal, [0.34 * S, L.len * 0.68], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const pillowY = L.wallBotY + L.velvetH + 0.036 * S;
  const pillowZ = L.zHead + L.wallT + 0.165 * S;
  const pillowGeo = makeRoundedBox(0.32 * S, 0.088 * S, 0.21 * S, 0.038 * S, 2, 2.1);
  const pillowMesh = markNamedPart(makeMesh('coffin_velvet_pillow', pillowGeo, matPillow));
  pillowMesh.position.set(0, pillowY, pillowZ);
  pillowMesh.rotation.x = 0.14;
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  const tasselGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tas = makeMesh(`coffin_pillow_tassel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tasselGeo, matBrass);
      tas.position.set(sx * 0.155 * S, pillowY - 0.010 * S, pillowZ + sz * 0.095 * S);
      animGroup.add(tas);
    }
  }
  tasselGeo.dispose();

  // 5. Optional Vampire Relics (Structure Knob: Chalice, Wooden Stake, Grimoire & Blood Crystals)
  if (hasVampireRelics) {
    const floorY = L.wallBotY + L.velvetH + 0.004 * S;

    // Gilded Gothic Chalice
    const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.040 * S, 0.018 * S], [0.014 * S, 0.034 * S],
      [0.012 * S, 0.086 * S], [0.024 * S, 0.096 * S], [0.014 * S, 0.106 * S],
      [0.052 * S, 0.135 * S], [0.058 * S, 0.185 * S], [0.046 * S, 0.185 * S],
      [0.040 * S, 0.138 * S], [0, 0.128 * S]
    ], 14));
    const chaliceMesh = markNamedPart(makeMesh('coffin_vampire_chalice', chaliceGeo, matBrass));
    chaliceMesh.position.set(-0.14 * S, floorY + 0.042 * S, L.zShoulder + 0.24 * S);
    chaliceMesh.rotation.set(Math.PI * 0.48, 0.35, 0.18);
    animGroup.add(chaliceMesh);
    chaliceGeo.dispose();

    // Sharpened Wooden Stake with Leather Grip Wrap
    const rStake = 0.020 * S;
    const stakeGeo = makeLatheProfile([
      [0, 0], [rStake * 0.85, 0], [rStake, 0.03 * S], [rStake * 0.96, 0.22 * S],
      [rStake * 0.72, 0.29 * S], [0.002 * S, 0.36 * S], [0, 0.36 * S]
    ], 8);
    const stakeMesh = markNamedPart(makeMesh('coffin_wooden_stake', stakeGeo, matStake));
    stakeMesh.position.set(0.13 * S, floorY + rStake * 0.88, L.zShoulder + 0.18 * S);
    stakeMesh.rotation.set(Math.PI * 0.5, 0.0, -0.22 + (rand() - 0.5) * 0.05);
    animGroup.add(stakeMesh);
    stakeGeo.dispose();

    const wrapGeo = makeLatheProfile([
      [0, 0], [rStake * 1.18, 0], [rStake * 1.18, 0.085 * S], [0, 0.085 * S]
    ], 8);
    const wrapMesh = makeMesh('coffin_stake_grip', wrapGeo, matLeather);
    wrapMesh.position.set(0.13 * S, floorY + rStake * 0.88, L.zShoulder + 0.18 * S);
    wrapMesh.rotation.copy(stakeMesh.rotation);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    // Gothic Grimoire Tome + Brass Clasps
    const tomeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.048 * S, 0.26 * S, 0.008 * S, 1, 2.8));
    const tomeMesh = markNamedPart(makeMesh('coffin_grimoire_tome', tomeGeo, matLeather));
    tomeMesh.position.set(0.02 * S, floorY + 0.022 * S, L.zFoot - 0.38 * S);
    tomeMesh.rotation.y = 0.16;
    animGroup.add(tomeMesh);
    tomeGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.054 * S, 0.034 * S, 0.004 * S, 1, 2.6));
    for (const [cIdx, cz] of [[1, -0.065 * S], [2, 0.065 * S]]) {
      const clasp = makeMesh(`coffin_tome_clasp_${cIdx}`, claspGeo, matBrass);
      clasp.position.set(0.02 * S + 0.098 * S * Math.cos(0.16) + cz * Math.sin(0.16), floorY + 0.022 * S, L.zFoot - 0.38 * S - 0.098 * S * Math.sin(0.16) + cz * Math.cos(0.16));
      clasp.rotation.y = 0.16;
      animGroup.add(clasp);
    }
    claspGeo.dispose();

    // Glowing Blood-Crystal Shards
    const rCrystal = 0.030 * S;
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)));
    for (const [gi, gx, gz, sc] of [[1, -0.11, L.zShoulder + 0.04, 1.0], [2, 0.14, L.zFoot - 0.22, 0.85], [3, -0.08, L.zFoot - 0.26, 0.78]]) {
      const gem = makeMesh(`coffin_relic_crystal_${gi}`, crystalGeo, matGem, false);
      gem.position.set(gx * S, floorY + rCrystal * 0.75 * sc, gz);
      gem.scale.set(sc, sc * 1.45, sc);
      gem.rotation.set(0.25 * gi, 0.65 * gi, 0.18 * gi);
      animGroup.add(gem);
    }
    crystalGeo.dispose();
  }

  // 6. Hinged Hollow Hexagonal Coffin Lid (Zeroed Rest Pose at Upper-Rear Head Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.zHead], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  // Twin Forged Iron Rear Strap Hinges + Barrels on Head Rim
  const rBarrel = 0.020 * S;
  const barrelGeo = new THREE.CylinderGeometry(rBarrel, rBarrel, 0.095 * S, 10);
  barrelGeo.rotateZ(Math.PI * 0.5);
  const bodyStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.12 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.14 * S, 0.005 * S, 1, 2.8));
  for (const [hIdx, hx] of [[1, -L.halfWHead * 0.52], [2, L.halfWHead * 0.52]]) {
    const barrel = makeMesh(`coffin_hinge_barrel_${hIdx}`, barrelGeo, matIron);
    barrel.position.set(hx, 0, 0);
    lidOffset.add(barrel);

    const bStrap = makeMesh(`coffin_hinge_body_strap_${hIdx}`, bodyStrapGeo, matIron);
    bStrap.position.set(hx, L.lidHingeY - 0.068 * S, L.zHead - 0.008 * S);
    animGroup.add(bStrap);

    const lStrap = makeMesh(`coffin_hinge_lid_strap_${hIdx}`, lidStrapGeo, matIron);
    lStrap.position.set(hx, L.lidRimH + L.lidDeckH + 0.006 * S, 0.065 * S);
    lidOffset.add(lStrap);
  }
  barrelGeo.dispose();
  bodyStrapGeo.dispose();
  lidStrapGeo.dispose();

  // Hollow Lid Perimeter Rim (6 mitered beams leaving true recessed underside cavity)
  const lidRimT = L.wallT * 1.06;
  for (let i = 0; i < 6; i++) {
    const a = hexVerts[i];
    const b = hexVerts[(i + 1) % 6];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const segLen = Math.hypot(dx, dz);
    const nx = dz / segLen;
    const nz = -dx / segLen;
    const yaw = Math.atan2(nx, nz);
    const midX = (a[0] + b[0]) * 0.5 - nx * (lidRimT * 0.5 - 0.008 * S);
    const midZ = (a[1] + b[1]) * 0.5 - nz * (lidRimT * 0.5 - 0.008 * S) - L.zHead;

    const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(segLen + lidRimT * 0.55, L.lidRimH, lidRimT, 0.009 * S, 1, smoothVal));
    const rimMesh = makeMesh(`coffin_lid_rim_${i + 1}`, rimGeo, matTrimWood);
    rimMesh.position.set(midX, L.lidRimH * 0.5, midZ);
    rimMesh.rotation.y = yaw;
    lidOffset.add(rimMesh);
    rimGeo.dispose();
  }

  // Beveled Hexagonal Lid Crown Deck + Stepped Raised Gothic Top Panel
  const lidDeckGeo = bakeConvexEdgeHighlight(makeHexSlabLoft(
    -0.016 * S, L.zShoulder - L.zHead, L.len + 0.016 * S, L.tShoulder,
    L.halfWHead + 0.018 * S, L.halfWShoulder + 0.018 * S, L.halfWFoot + 0.018 * S,
    L.lidDeckH * 0.5, 0.28
  ));
  const lidDeckMesh = markNamedPart(makeMesh('coffin_lid_deck', lidDeckGeo, matWood));
  lidDeckMesh.position.set(0, L.lidRimH + L.lidDeckH * 0.5 - 0.004 * S, 0);
  lidOffset.add(lidDeckMesh);
  lidDeckGeo.dispose();

  const panelY = L.lidRimH + L.lidDeckH + L.lidPanelH * 0.5 - 0.006 * S;
  const lidPanelGeo = bakeConvexEdgeHighlight(makeHexSlabLoft(
    0.16 * S, L.zShoulder - L.zHead, L.len - 0.16 * S, L.tShoulder,
    L.halfWHead * 0.68, L.halfWShoulder * 0.72, L.halfWFoot * 0.66,
    L.lidPanelH * 0.5, 0.24
  ));
  const lidPanelMesh = markNamedPart(makeMesh('coffin_lid_panel', lidPanelGeo, matTrimWood));
  lidPanelMesh.position.set(0, panelY, 0);
  lidOffset.add(lidPanelMesh);
  lidPanelGeo.dispose();

  // Ornate Sculpted Brass Gothic Cross + Bat-Wing Medallion + Glowing Center Gem on Lid
  const topY = L.lidRimH + L.lidDeckH + L.lidPanelH - 0.004 * S;
  const crossCenterZ = L.zShoulder - L.zHead + 0.12 * S;
  const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, L.len * 0.54, 0.007 * S, 1, 2.8));
  const crossVMesh = markNamedPart(makeMesh('coffin_lid_cross_v', crossVGeo, matBrass));
  crossVMesh.position.set(0, topY + 0.010 * S, crossCenterZ + 0.14 * S);
  lidOffset.add(crossVMesh);
  crossVGeo.dispose();

  const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfWShoulder * 1.12, 0.028 * S, 0.068 * S, 0.007 * S, 1, 2.8));
  const crossHMesh = markNamedPart(makeMesh('coffin_lid_cross_h', crossHGeo, matBrass));
  crossHMesh.position.set(0, topY + 0.012 * S, crossCenterZ);
  lidOffset.add(crossHMesh);
  crossHGeo.dispose();

  const lidGem = markNamedPart(makeMesh('coffin_lid_center_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0))), matGem, false));
  lidGem.position.set(0, topY + 0.032 * S, crossCenterZ);
  lidGem.scale.set(1.0, 0.58, 1.35);
  lidOffset.add(lidGem);

  // 6 Perimeter Brass Lid Studs + Front Hasp
  const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const [vx, vz] = hexVerts[i];
    const stud = makeMesh(`coffin_lid_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(vx * 0.86, L.lidRimH + L.lidDeckH - 0.002 * S, (vz - L.zHead) * 0.92 + L.len * 0.04);
    stud.scale.set(1.0, 0.55, 1.0);
    lidOffset.add(stud);
  }
  studGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.095 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const haspMesh = markNamedPart(makeMesh('coffin_lid_hasp', haspGeo, matBrass));
  haspMesh.position.set(0, -0.012 * S, L.len + 0.018 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.wallBotY + L.velvetH + 0.04 * S, 0.08 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.wallBotY + L.velvetH + 0.04 * S, L.zShoulder + 0.08 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, topY + 0.035 * S, L.halfL], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_coffin_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_coffin_lid',
    type: 'box',
    parentNode: lidOffset,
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