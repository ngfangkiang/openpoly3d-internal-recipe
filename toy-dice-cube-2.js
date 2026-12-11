// Asset: toy_dice_cube | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi tabletop toy die with opposite-7 sculpted 3D pips, chamfered face plates,
// optional metallic corner bumpers, glowing lucky-5 center core, and back maker stamp.

export const meta = {
  id: 'toy_dice_cube',
  name: 'Toy Dice Cube',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_piece', 'customizable_colorway'],
  sceneTags: ['dice', 'toy', 'cube', 'boardgame', 'tabletop', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Geometric center of the toy dice cube for hand-hold or pickup attachment',
    top_stack: 'Top face center for stacking counters, coins, or additional dice'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_ivory',
      options: ['classic_ivory', 'arcade_ruby', 'mint_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cornerSoftness: {
      type: 'number',
      group: 'proportion',
      default: 0.16,
      min: 0.10,
      max: 0.22,
      step: 0.02
    },
    hasCornerCaps: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Ivory Toy Die',
      values: { colorway: 'classic_ivory', accentColor: '', cornerSoftness: 0.16, hasCornerCaps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pastel Block',
      values: { colorway: 'mint_pastel', accentColor: '', cornerSoftness: 0.10, hasCornerCaps: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Arcade Ruby Die',
      values: { colorway: 'arcade_ruby', accentColor: '', cornerSoftness: 0.20, hasCornerCaps: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Lucky Core Die',
      values: { colorway: 'arcade_ruby', accentColor: '#00E5FF', cornerSoftness: 0.18, hasCornerCaps: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Soft Rounded Ivory Die',
      values: { colorway: 'classic_ivory', accentColor: '#FF9E2C', cornerSoftness: 0.22, hasCornerCaps: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'boardgame_meeple_pawn',
    'wooden_dice_tray',
    'tabletop_score_token',
    'chess_knight_piece'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_ivory', 'arcade_ruby', 'mint_pastel'], 'classic_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cornerSoftness = clamp(options.cornerSoftness, 0.10, 0.22, 0.16);
  const hasCornerCaps = options.hasCornerCaps !== undefined ? Boolean(options.hasCornerCaps) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cornerSoftness, hasCornerCaps, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_ivory: { body: '#FFF4DE', plate: '#F2E2C4', pip: '#2E3440', hardware: '#D4A24C', ace: '#E03C4B' },
    arcade_ruby:   { body: '#C93B4B', plate: '#A82E3D', pip: '#FFF6E5', hardware: '#E6B84C', ace: '#FF9E2C' },
    mint_pastel:   { body: '#7FD1B9', plate: '#62B89F', pip: '#2B3A42', hardware: '#B8C4D0', ace: '#FF6B8B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_ivory;
  const aceHex = resolveHex(accentColor, pal.ace);

  const size = 0.36 * S;
  const half = size * 0.5;
  const rCorner = size * cornerSoftness;
  const flatW = size - 2 * rCorner;
  const plateW = flatW * 0.94;
  const plateThick = 0.014 * S;
  const plateProtrude = 0.006 * S;
  const pipSpan = plateW * 0.30;
  const rPip = Math.min(0.022 * S, plateW * 0.115);
  const pipHeight = 0.007 * S;
  const capOffset = half - rCorner * 0.38;
  const capSize = rCorner * 0.92;
  const rStud = 0.0085 * S;

  const L = strictLayout({
    S, size, half, rCorner, flatW, plateW, plateThick, plateProtrude,
    pipSpan, rPip, pipHeight, capOffset, capSize, rStud
  });

  const matBody = makeMat('mat_dice_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04,
    clearcoat: 0.24, clearcoatRoughness: 0.34, aoMode: 'warm'
  });
  const matPlate = makeMat('mat_dice_plate', 'secondary_trim', {
    color: pal.plate, roughness: 0.74, metalness: 0.02, microKind: 'rubber', aoMode: 'warm'
  });
  const matPip = makeMat('mat_dice_pip', 'secondary_trim', {
    color: pal.pip, roughness: 0.14, metalness: 0.08
  });
  const matHardware = makeMat('mat_dice_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAce = makeMat('mat_dice_ace_core', 'emissive_core', {
    color: aceHex, roughness: 0.12, metalness: 0.14,
    emissive: aceHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: aceHex, dayEmissiveIntensity: 0.16,
    nightEmissive: aceHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_ivory;
    const aHex = rHex(applied.accentColor, p.ace);
    if (matByName.mat_dice_body) matByName.mat_dice_body.color.set(p.body);
    if (matByName.mat_dice_plate) matByName.mat_dice_plate.color.set(p.plate);
    if (matByName.mat_dice_pip) matByName.mat_dice_pip.color.set(p.pip);
    if (matByName.mat_dice_hardware) matByName.mat_dice_hardware.color.set(p.hardware);
    if (matByName.mat_dice_ace_core) {
      matByName.mat_dice_ace_core.color.set(aHex);
      setDayEmissive(matByName.mat_dice_ace_core, aHex, 0.16);
      setNightEmissive(matByName.mat_dice_ace_core, aHex, 1.35);
    }
  });

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.size, L.size, L.size, L.rCorner, 2, 2.35));
  const bodyMesh = markNamedPart(makeMesh('dice_cube_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.half, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateW, L.plateThick, L.plateW * 0.14, 1, 2.5));
  const pipGeo = makeLatheProfile([
    [0, -0.005 * S],
    [L.rPip * 1.14, -0.005 * S],
    [L.rPip * 1.14, 0.0015 * S],
    [L.rPip * 0.96, L.pipHeight * 0.55],
    [L.rPip * 0.62, L.pipHeight * 0.92],
    [0, L.pipHeight]
  ], 12);
  const flatBottomPipGeo = makeLatheProfile([
    [0, -0.005 * S],
    [L.rPip * 1.12, -0.005 * S],
    [L.rPip * 1.06, 0.0012 * S],
    [0, 0.0012 * S]
  ], 12);

  const p = L.pipSpan;
  const FACES = [
    { key: 'top_6',    rot: [-Math.PI / 2, 0, 0], normal: [0, 1, 0],  pips: [[-p, -p], [-p, 0], [-p, p], [p, -p], [p, 0], [p, p]] },
    { key: 'bottom_1', rot: [Math.PI / 2, 0, 0],  normal: [0, -1, 0], pips: [[0, 0]], isBottom: true },
    { key: 'front_5',  rot: [0, 0, 0],            normal: [0, 0, 1],  pips: [[-p, p], [p, p], [-p, -p], [p, -p]], hasCore: true },
    { key: 'back_2',   rot: [0, Math.PI, 0],      normal: [0, 0, -1], pips: [[-p, p], [p, -p]], isBack: true },
    { key: 'left_3',   rot: [0, Math.PI / 2, 0],  normal: [1, 0, 0],  pips: [[-p, p], [0, 0], [p, -p]] },
    { key: 'right_4',  rot: [0, -Math.PI / 2, 0], normal: [-1, 0, 0], pips: [[-p, p], [p, p], [-p, -p], [p, -p]] }
  ];

  const plateDist = L.half + L.plateProtrude - L.plateThick * 0.5;
  const pipSurfaceDist = L.half + L.plateProtrude;
  let backPlateMesh = null;

  for (const face of FACES) {
    const facePlate = markNamedPart(makeMesh(`dice_plate_${face.key}`, plateGeo, matPlate));
    facePlate.position.set(
      face.normal[0] * plateDist,
      L.half + face.normal[1] * plateDist,
      face.normal[2] * plateDist
    );
    facePlate.rotation.set(face.rot[0], face.rot[1], face.rot[2]);
    animGroup.add(facePlate);
    if (face.isBack) backPlateMesh = facePlate;

    for (let i = 0; i < face.pips.length; i++) {
      const [u, v] = face.pips[i];
      const useGeo = face.isBottom ? flatBottomPipGeo : pipGeo;
      const useMat = face.isBottom ? matAce : matPip;
      const pip = makeMesh(`dice_pip_${face.key}_${i + 1}`, useGeo, useMat);
      pip.rotation.set(Math.PI / 2, 0, 0);
      pip.position.set(u, v, L.plateThick * 0.5);
      facePlate.add(pip);
    }
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.half, pipSurfaceDist], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const aceBezelGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rPip * 1.48, 0.0055 * S, 8, 18));
  const aceBezel = makeMesh('dice_front_ace_bezel', aceBezelGeo, matHardware);
  aceBezel.position.set(0, 0, 0.001 * S);
  corePivot.add(aceBezel);
  aceBezelGeo.dispose();

  const acePip = markNamedPart(makeMesh('dice_front_ace_core', pipGeo, matAce, false));
  acePip.rotation.set(Math.PI / 2, 0, 0);
  acePip.scale.set(1.18, 1.15, 1.18);
  acePip.position.set(0, 0, 0);
  corePivot.add(acePip);

  plateGeo.dispose();
  pipGeo.dispose();
  flatBottomPipGeo.dispose();

  if (backPlateMesh) {
    const matStampDecal = makeCanvasDecal('mat_dice_maker_stamp', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#3B2F2F';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF4DE';
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('D6', cx, cy + 2, w * 0.58);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

    mountSurfaceDecal('dice_back_maker_stamp', backPlateMesh, matStampDecal, [L.plateW * 0.28, L.plateW * 0.28], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: backPlateMesh
    });
  }

  if (hasCornerCaps) {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capSize, L.capSize, L.capSize, L.capSize * 0.34, 2, 2.4));
    let capIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          capIdx += 1;
          const cap = makeMesh(`dice_corner_cap_${capIdx}`, capGeo, matHardware);
          cap.position.set(sx * L.capOffset, L.half + sy * L.capOffset, sz * L.capOffset);
          animGroup.add(cap);
        }
      }
    }
    capGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    const edgeMid = L.half - L.rCorner * 0.26;
    const EDGE_STUDS = [
      [0, edgeMid, edgeMid], [0, edgeMid, -edgeMid], [0, -edgeMid, edgeMid], [0, -edgeMid, -edgeMid],
      [edgeMid, edgeMid, 0], [-edgeMid, edgeMid, 0], [edgeMid, -edgeMid, 0], [-edgeMid, -edgeMid, 0],
      [edgeMid, 0, edgeMid], [-edgeMid, 0, edgeMid], [edgeMid, 0, -edgeMid], [-edgeMid, 0, -edgeMid]
    ];
    for (let i = 0; i < EDGE_STUDS.length; i++) {
      const [ex, ey, ez] = EDGE_STUDS[i];
      const stud = makeMesh(`dice_edge_stud_${i + 1}`, studGeo, matHardware);
      stud.position.set(ex, L.half + ey, ez);
      animGroup.add(stud);
    }
    studGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.half, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('top_stack', animGroup, [0, L.size + L.plateProtrude, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addAutoCollider(animGroup, { name: 'col_dice_cube', type: 'box', parentNode: animGroup, layer: 'pickup' });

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