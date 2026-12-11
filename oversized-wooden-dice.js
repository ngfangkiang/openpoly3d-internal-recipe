// Asset: oversized_wooden_dice | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'oversized_wooden_dice',
  name: 'Oversized Wooden Dice',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_piece', 'customizable_colorway'],
  sceneTags: ['dice', 'wood', 'boardgame', 'tabletop', 'pickup', 'oversized', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Geometric center of the oversized die for handheld pickup or floating display',
    top_stack: 'Top center of the primary die for stacking tokens, pawns, or smaller dice'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'ebony_gilded', 'cherry_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dieSize: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.02
    },
    hasBrassCorners: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCompanionDie: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Artisan Oak Pair',
      values: { colorway: 'warm_oak', accentColor: '', dieSize: 0.42, hasBrassCorners: true, hasCompanionDie: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Cherry Die',
      values: { colorway: 'cherry_ivory', accentColor: '', dieSize: 0.32, hasBrassCorners: false, hasCompanionDie: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Tavern Pair',
      values: { colorway: 'ebony_gilded', accentColor: '', dieSize: 0.56, hasBrassCorners: true, hasCompanionDie: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Runic Night Dice',
      values: { colorway: 'ebony_gilded', accentColor: '#00E5FF', dieSize: 0.44, hasBrassCorners: true, hasCompanionDie: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Brass-Bound Relic Die',
      values: { colorway: 'warm_oak', accentColor: '#FF9E2C', dieSize: 0.48, hasBrassCorners: true, hasCompanionDie: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_dice_rolling_tray',
    'carved_chess_king_piece',
    'brass_hourglass_timer',
    'velvet_boardgame_token_pouch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'ebony_gilded', 'cherry_ivory'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dieSize = clamp(options.dieSize, 0.32, 0.56, 0.42);
  const hasBrassCorners = options.hasBrassCorners !== undefined ? Boolean(options.hasBrassCorners) : true;
  const hasCompanionDie = options.hasCompanionDie !== undefined ? Boolean(options.hasCompanionDie) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, dieSize, hasBrassCorners, hasCompanionDie, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    warm_oak:     { wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C', pip: '#FFF6E5', glow: '#FF9E2C' },
    ebony_gilded: { wood: '#4A3B32', woodDark: '#2E231D', brass: '#E6B84C', pip: '#FFCA3A', glow: '#00E5FF' },
    cherry_ivory: { wood: '#8C4630', woodDark: '#592A1C', brass: '#C49A52', pip: '#FFF6E5', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const pipHex = resolveHex(accentColor, pal.pip);
  const glowHex = resolveHex(accentColor, pal.glow);

  const cubeW = dieSize * S;
  const cubeHalf = cubeW * 0.5;
  const cornerR = cubeW * 0.155;
  const pipOffset = cubeHalf * 0.44;
  const rPip = cubeHalf * 0.105;
  const rBezel = cubeHalf * 0.135;
  const emblemD = cubeHalf * 0.46;
  const subW = cubeW * 0.56;
  const subHalf = subW * 0.5;
  const subCornerR = subW * 0.16;
  const subPipOffset = subHalf * 0.44;
  const rSubPip = subHalf * 0.115;
  const rSubBezel = subHalf * 0.145;
  const rHeroDiag = cubeHalf * Math.SQRT2 + (hasBrassCorners ? 0.016 * S : 0);
  const rSubDiag = subHalf * Math.SQRT2;
  const subDist = rHeroDiag + rSubDiag + 0.026 * S;
  const subAng = 0.62;
  const subX = Math.cos(subAng) * subDist;
  const subZ = Math.sin(subAng) * subDist;

  const L = strictLayout({
    S, cubeW, cubeHalf, cornerR, pipOffset, rPip, rBezel, emblemD,
    subW, subHalf, subCornerR, subPipOffset, rSubPip, rSubBezel,
    subX, subZ
  });

  const matWood = makeMat('mat_dice_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_dice_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_dice_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPipInlay = makeMat('mat_dice_pip_inlay', 'emissive_core', {
    color: pipHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.25 : 0.06,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const pHex = rHex(applied.accentColor, p.pip);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dice_wood) matByName.mat_dice_wood.color.set(p.wood);
    if (matByName.mat_dice_wood_dark) matByName.mat_dice_wood_dark.color.set(p.woodDark);
    if (matByName.mat_dice_brass) matByName.mat_dice_brass.color.set(p.brass);
    if (matByName.mat_dice_pip_inlay) {
      matByName.mat_dice_pip_inlay.color.set(pHex);
      setDayEmissive(matByName.mat_dice_pip_inlay, gHex, 0.06);
      setNightEmissive(matByName.mat_dice_pip_inlay, gHex, 1.25);
    }
  });

  const PIP_LAYOUTS = {
    1: [[0, 0]],
    2: [[-1, -1], [1, 1]],
    3: [[-1, -1], [0, 0], [1, 1]],
    4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
    5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
    6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]]
  };

  const FACE_SPECS = [
    { key: 'top',   val: 6, n: [0, 1, 0],  u: [1, 0, 0],  v: [0, 0, 1],  rot: [0, 0, 0] },
    { key: 'bot',   val: 1, n: [0, -1, 0], u: [1, 0, 0],  v: [0, 0, -1], rot: [Math.PI, 0, 0] },
    { key: 'front', val: 4, n: [0, 0, 1],  u: [1, 0, 0],  v: [0, 1, 0],  rot: [Math.PI * 0.5, 0, 0] },
    { key: 'back',  val: 3, n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0],  rot: [-Math.PI * 0.5, 0, 0] },
    { key: 'left',  val: 5, n: [1, 0, 0],  u: [0, 0, -1], v: [0, 1, 0],  rot: [0, 0, -Math.PI * 0.5] },
    { key: 'right', val: 2, n: [-1, 0, 0], u: [0, 0, 1],  v: [0, 1, 0],  rot: [0, 0, Math.PI * 0.5] }
  ];

  const heroGroup = markNamedPart(makeGroup('hero_wooden_die'));
  heroGroup.position.set(0, L.cubeHalf, 0);
  animGroup.add(heroGroup);

  const heroGeo = makeRoundedBox(L.cubeW, L.cubeW, L.cubeW, L.cornerR, { segments: 3, smoothness: 2.35 });
  const heroBody = markNamedPart(makeMesh('dice_hero_body', heroGeo, matWood));
  heroGroup.add(heroBody);
  heroGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [L.rBezel, -0.008 * S],
    [L.rBezel, 0.0035 * S],
    [L.rPip * 0.92, 0.0045 * S],
    [L.rPip * 0.78, -0.001 * S],
    [0, -0.001 * S]
  ], 10));
  const pipGeo = new THREE.SphereGeometry(L.rPip * 0.94, 8, 6);
  pipGeo.scale(1, 0.45, 1);

  const bezelMat = hasBrassCorners ? matBrass : matWoodDark;

  for (const face of FACE_SPECS) {
    const coords = PIP_LAYOUTS[face.val];
    for (let i = 0; i < coords.length; i++) {
      const [pu, pv] = coords[i];
      const px = face.n[0] * L.cubeHalf + face.u[0] * pu * L.pipOffset + face.v[0] * pv * L.pipOffset;
      const py = face.n[1] * L.cubeHalf + face.u[1] * pu * L.pipOffset + face.v[1] * pv * L.pipOffset;
      const pz = face.n[2] * L.cubeHalf + face.u[2] * pu * L.pipOffset + face.v[2] * pv * L.pipOffset;

      const bezel = makeMesh(`dice_hero_bezel_${face.key}_${i + 1}`, bezelGeo, bezelMat);
      bezel.position.set(px, py, pz);
      bezel.rotation.set(face.rot[0], face.rot[1], face.rot[2]);
      heroGroup.add(bezel);

      const pip = makeMesh(`dice_hero_pip_${face.key}_${i + 1}`, pipGeo, matPipInlay, false);
      pip.position.set(
        px + face.n[0] * 0.0025 * S,
        py + face.n[1] * 0.0025 * S,
        pz + face.n[2] * 0.0025 * S
      );
      pip.rotation.set(face.rot[0], face.rot[1], face.rot[2]);
      heroGroup.add(pip);
    }
  }
  bezelGeo.dispose();
  pipGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_dice_guild_emblem', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(46, 30, 16, 0.88)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 22, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 64px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('D6', cx, cy + 4, w * 0.52);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.58, metalness: 0.16 });

  mountSurfaceDecal('dice_front_emblem', heroBody, matEmblemDecal, [L.emblemD, L.emblemD], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: heroGroup
  });

  if (hasBrassCorners) {
    const capSize = L.cornerR * 0.88;
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capSize, capSize, capSize, capSize * 0.28, { segments: 1, smoothness: 2.5 }));
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const cornerOff = L.cubeHalf - L.cornerR * 0.58;
    const rivetOff = L.cubeHalf - L.cornerR * 0.20;

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`;
          const cap = makeMesh(`dice_corner_cap_${tag}`, capGeo, matBrass);
          cap.position.set(sx * cornerOff, sy * cornerOff, sz * cornerOff);
          heroGroup.add(cap);

          const rivet = makeMesh(`dice_corner_rivet_${tag}`, rivetGeo, matBrass);
          rivet.position.set(sx * rivetOff, sy * rivetOff, sz * rivetOff);
          heroGroup.add(rivet);
        }
      }
    }
    capGeo.dispose();
    rivetGeo.dispose();
  }

  if (hasCompanionDie) {
    const subGroup = markNamedPart(makeGroup('companion_wooden_die'));
    subGroup.position.set(L.subX, L.subHalf, L.subZ);
    subGroup.rotation.y = 0.48;
    animGroup.add(subGroup);

    const subGeo = makeRoundedBox(L.subW, L.subW, L.subW, L.subCornerR, { segments: 2, smoothness: 2.35 });
    const subBody = markNamedPart(makeMesh('dice_companion_body', subGeo, matWoodDark));
    subGroup.add(subBody);
    subGeo.dispose();

    const subBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.006 * S],
      [L.rSubBezel, -0.006 * S],
      [L.rSubBezel, 0.003 * S],
      [L.rSubPip * 0.88, 0.0035 * S],
      [0, -0.001 * S]
    ], 8));
    const subPipGeo = new THREE.SphereGeometry(L.rSubPip * 0.92, 8, 6);
    subPipGeo.scale(1, 0.45, 1);

    const SUB_FACES = [
      { key: 'top',   val: 3, n: [0, 1, 0],  u: [1, 0, 0],  v: [0, 0, 1],  rot: [0, 0, 0] },
      { key: 'front', val: 1, n: [0, 0, 1],  u: [1, 0, 0],  v: [0, 1, 0],  rot: [Math.PI * 0.5, 0, 0] },
      { key: 'back',  val: 6, n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0],  rot: [-Math.PI * 0.5, 0, 0] },
      { key: 'left',  val: 2, n: [1, 0, 0],  u: [0, 0, -1], v: [0, 1, 0],  rot: [0, 0, -Math.PI * 0.5] },
      { key: 'right', val: 5, n: [-1, 0, 0], u: [0, 0, 1],  v: [0, 1, 0],  rot: [0, 0, Math.PI * 0.5] }
    ];

    for (const face of SUB_FACES) {
      const coords = PIP_LAYOUTS[face.val];
      for (let i = 0; i < coords.length; i++) {
        const [pu, pv] = coords[i];
        const px = face.n[0] * L.subHalf + face.u[0] * pu * L.subPipOffset + face.v[0] * pv * L.subPipOffset;
        const py = face.n[1] * L.subHalf + face.u[1] * pu * L.subPipOffset + face.v[1] * pv * L.subPipOffset;
        const pz = face.n[2] * L.subHalf + face.u[2] * pu * L.subPipOffset + face.v[2] * pv * L.subPipOffset;

        const bezel = makeMesh(`dice_sub_bezel_${face.key}_${i + 1}`, subBezelGeo, matBrass);
        bezel.position.set(px, py, pz);
        bezel.rotation.set(face.rot[0], face.rot[1], face.rot[2]);
        subGroup.add(bezel);

        const pip = makeMesh(`dice_sub_pip_${face.key}_${i + 1}`, subPipGeo, matPipInlay, false);
        pip.position.set(
          px + face.n[0] * 0.002 * S,
          py + face.n[1] * 0.002 * S,
          pz + face.n[2] * 0.002 * S
        );
        pip.rotation.set(face.rot[0], face.rot[1], face.rot[2]);
        subGroup.add(pip);
      }
    }
    subBezelGeo.dispose();
    subPipGeo.dispose();

    if (hasBrassCorners) {
      const studGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
      const studOff = L.subHalf - L.subCornerR * 0.34;
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const stud = makeMesh(`dice_sub_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'k'}`, studGeo, matBrass);
          stud.position.set(sx * studOff, studOff, sz * studOff);
          subGroup.add(stud);
        }
      }
      studGeo.dispose();
    }

    addAutoCollider(subGroup, {
      name: 'col_dice_companion',
      type: 'box',
      parentNode: subGroup,
      layer: 'pickup'
    });
  }

  addSocket('pickup_center', animGroup, [0, L.cubeHalf, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('top_stack', animGroup, [0, L.cubeW, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addAutoCollider(heroGroup, {
    name: 'col_dice_hero',
    type: 'box',
    parentNode: heroGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}