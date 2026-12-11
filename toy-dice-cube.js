// Asset: toy_dice_cube | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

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
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_game_piece', 'customizable_colorway'],
  sceneTags: ['dice', 'cube', 'toy', 'boardgame', 'tabletop', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Geometric center of the toy dice cube for hand grip or pickup snapping',
    top_stack: 'Top face center for stacking another die or tabletop game token'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_ivory',
      options: ['classic_ivory', 'arcade_crimson', 'mint_pastel', 'royal_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bevelRoundness: {
      type: 'number',
      group: 'proportion',
      default: 0.16,
      min: 0.10,
      max: 0.22,
      step: 0.03
    },
    hasCornerGuards: {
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
      values: { colorway: 'classic_ivory', accentColor: '', bevelRoundness: 0.16, hasCornerGuards: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Mint Pocket Die',
      values: { colorway: 'mint_pastel', accentColor: '', bevelRoundness: 0.13, hasCornerGuards: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Arcade Crimson Die',
      values: { colorway: 'arcade_crimson', accentColor: '', bevelRoundness: 0.19, hasCornerGuards: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Obsidian Casino Die',
      values: { colorway: 'royal_obsidian', accentColor: '#00E5FF', bevelRoundness: 0.16, hasCornerGuards: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Plump Bare Toy Cube',
      values: { colorway: 'arcade_crimson', accentColor: '#FF9E2C', bevelRoundness: 0.22, hasCornerGuards: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'boardgame_wooden_pawn',
    'velvet_dice_tray',
    'tabletop_hourglass_timer',
    'stacked_poker_chips'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_ivory', 'arcade_crimson', 'mint_pastel', 'royal_obsidian'], 'classic_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bevelRoundness = clamp(options.bevelRoundness, 0.10, 0.22, 0.16);
  const hasCornerGuards = options.hasCornerGuards !== undefined ? Boolean(options.hasCornerGuards) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bevelRoundness, hasCornerGuards, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_ivory:  { body: '#FFF4E0', pad: '#EADBC2', hardware: '#D4A24C', pip: '#2E3440', pipOne: '#D63B4B', glow: '#FF9E2C' },
    arcade_crimson: { body: '#C93B4B', pad: '#9E2A38', hardware: '#E2B456', pip: '#FFF6E5', pipOne: '#FFCA3A', glow: '#FF9E2C' },
    mint_pastel:    { body: '#7AD0B0', pad: '#5EB395', hardware: '#D8DEE8', pip: '#2E3B4E', pipOne: '#FF6B7A', glow: '#00E5FF' },
    royal_obsidian: { body: '#2C323E', pad: '#212630', hardware: '#D4A24C', pip: '#E6EEF8', pipOne: '#00E5FF', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_ivory;
  const pipOneHex = resolveHex(accentColor, pal.pipOne);
  const glowHex = resolveHex(accentColor, pal.glow);

  const cubeSize = 0.42 * S;
  const half = cubeSize * 0.5;
  const rCorner = cubeSize * bevelRoundness;
  const flatHalf = Math.max(0.088 * S, half - rCorner * 0.92);
  const padSize = flatHalf * 1.88;
  const padThick = 0.014 * S;
  const padProtrude = 0.007 * S;
  const pipSpan = flatHalf * 0.56;
  const rPip = Math.min(0.025 * S, flatHalf * 0.21);
  const rPipRing = rPip * 1.32;
  const rGuard = Math.max(0.024 * S, rCorner * 0.42);
  const rRivet = 0.0085 * S;
  const cornerPos = (half - rCorner) + rCorner * 0.48;
  const edgePos = half - rCorner * 0.34;
  const edgeSpan = Math.max(0.09 * S, (half - rCorner) * 1.44);

  const L = strictLayout({
    S, cubeSize, half, rCorner, flatHalf, padSize, padThick, padProtrude,
    pipSpan, rPip, rPipRing, rGuard, rRivet, cornerPos, edgePos, edgeSpan
  });

  const matBody = makeMat('mat_dice_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
  });
  const matPad = makeMat('mat_dice_face_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.72, metalness: 0.02, microKind: 'rubber', aoMode: 'warm'
  });
  const matHardware = makeMat('mat_dice_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPip = makeMat('mat_dice_pip_core', 'emissive_core', {
    color: pal.pip, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.05 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });
  const matPipOne = makeMat('mat_dice_pip_one', 'emissive_core', {
    color: pipOneHex, roughness: 0.10, metalness: 0.16,
    emissive: pipOneHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: pipOneHex, dayEmissiveIntensity: 0.16,
    nightEmissive: pipOneHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_ivory;
    const oneHex = rHex(applied.accentColor, p.pipOne);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dice_body) matByName.mat_dice_body.color.set(p.body);
    if (matByName.mat_dice_face_pad) matByName.mat_dice_face_pad.color.set(p.pad);
    if (matByName.mat_dice_hardware) matByName.mat_dice_hardware.color.set(p.hardware);
    if (matByName.mat_dice_pip_core) {
      matByName.mat_dice_pip_core.color.set(p.pip);
      setDayEmissive(matByName.mat_dice_pip_core, '#000000', 0.0);
      setNightEmissive(matByName.mat_dice_pip_core, gHex, 1.05);
    }
    if (matByName.mat_dice_pip_one) {
      matByName.mat_dice_pip_one.color.set(oneHex);
      setDayEmissive(matByName.mat_dice_pip_one, oneHex, 0.16);
      setNightEmissive(matByName.mat_dice_pip_one, oneHex, 1.45);
    }
  });

  const bodySmooth = roleProfile && roleProfile.edgeStyle === 'crisp_faceted' ? 2.55 : 2.35;
  const bodyGeo = makeRoundedBox(L.cubeSize, L.cubeSize, L.cubeSize, L.rCorner, 3, bodySmooth);
  const bodyMesh = markNamedPart(makeMesh('dice_body_core', bodyGeo, matBody));
  bodyMesh.position.set(0, L.half, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const matFaceFrameDecal = makeCanvasDecal('mat_dice_face_border_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.85)';
    ctx2d.lineWidth = 6;
    const m = 14;
    const r = 20;
    ctx2d.beginPath();
    ctx2d.moveTo(m + r, m);
    ctx2d.lineTo(w - m - r, m);
    ctx2d.quadraticCurveTo(w - m, m, w - m, m + r);
    ctx2d.lineTo(w - m, h - m - r);
    ctx2d.quadraticCurveTo(w - m, h - m, w - m - r, h - m);
    ctx2d.lineTo(m + r, h - m);
    ctx2d.quadraticCurveTo(m, h - m, m, h - m - r);
    ctx2d.lineTo(m, m + r);
    ctx2d.quadraticCurveTo(m, m, m + r, m);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(212, 162, 76, 0.90)';
    for (const cx of [26, w - 26]) {
      for (const cy of [26, h - 26]) {
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 4.5, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.35, alphaTest: 0.25 });

  const padGeo = makeRoundedBox(L.padSize, L.padThick, L.padSize, L.padSize * 0.14, 2, 2.4);
  const pipBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.005 * S],
    [L.rPipRing, -0.005 * S],
    [L.rPipRing, 0.003 * S],
    [L.rPip * 1.06, 0.006 * S],
    [L.rPip * 0.92, 0.002 * S],
    [0, 0.002 * S]
  ], 12));
  const pipOneBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [L.rPipRing * 1.45, -0.006 * S],
    [L.rPipRing * 1.45, 0.0035 * S],
    [L.rPip * 1.50, 0.007 * S],
    [L.rPip * 1.30, 0.002 * S],
    [0, 0.002 * S]
  ], 14));
  const pipBeadGeo = new THREE.SphereGeometry(L.rPip, 10, 8);
  const pipOneBeadGeo = new THREE.SphereGeometry(L.rPip * 1.42, 12, 8);

  const PIP_LAYOUTS = {
    1: [[0, 0]],
    2: [[-1, -1], [1, 1]],
    3: [[-1, -1], [0, 0], [1, 1]],
    4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
    5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
    6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]
  };

  // Standard right-handed die: opposite faces sum to 7 (+Y:6 / -Y:1, +Z:5 / -Z:2, +X:3 / -X:4)
  const FACES = [
    { val: 6, faceKey: '+y', normal: [0, 1, 0],  rot: [0, 0, 0],              uAxis: [1, 0, 0],  vAxis: [0, 0, 1] },
    { val: 1, faceKey: '-y', normal: [0, -1, 0], rot: [Math.PI, 0, 0],        uAxis: [1, 0, 0],  vAxis: [0, 0, -1] },
    { val: 5, faceKey: '+z', normal: [0, 0, 1],  rot: [Math.PI * 0.5, 0, 0],  uAxis: [1, 0, 0],  vAxis: [0, -1, 0] },
    { val: 2, faceKey: '-z', normal: [0, 0, -1], rot: [-Math.PI * 0.5, 0, 0], uAxis: [-1, 0, 0], vAxis: [0, -1, 0] },
    { val: 3, faceKey: '+x', normal: [1, 0, 0],  rot: [0, 0, -Math.PI * 0.5], uAxis: [0, 0, -1], vAxis: [0, -1, 0] },
    { val: 4, faceKey: '-x', normal: [-1, 0, 0], rot: [0, 0, Math.PI * 0.5],  uAxis: [0, 0, 1],  vAxis: [0, -1, 0] }
  ];

  const padDist = L.half + L.padProtrude - L.padThick * 0.5;
  const pipSurfaceDist = L.half + L.padProtrude;

  for (const f of FACES) {
    const [nx, ny, nz] = f.normal;
    const [ux, uy, uz] = f.uAxis;
    const [vx, vy, vz] = f.vAxis;

    const padMesh = markNamedPart(makeMesh(`dice_face_pad_${f.val}`, padGeo, matPad));
    padMesh.position.set(nx * padDist, L.half + ny * padDist, nz * padDist);
    padMesh.rotation.set(f.rot[0], f.rot[1], f.rot[2]);
    animGroup.add(padMesh);

    if (f.val === 6 || f.val === 5 || f.val === 3) {
      mountSurfaceDecal(`dice_face_border_${f.val}`, padMesh, matFaceFrameDecal, [L.padSize * 0.90, L.padSize * 0.90], {
        face: '+y',
        surfaceOffset: 0.004 * S,
        parent: animGroup
      });
    }

    const coords = PIP_LAYOUTS[f.val];
    const isOne = f.val === 1;
    const bezelG = isOne ? pipOneBezelGeo : pipBezelGeo;
    const beadG = isOne ? pipOneBeadGeo : pipBeadGeo;
    const beadMat = isOne ? matPipOne : matPip;

    for (let idx = 0; idx < coords.length; idx++) {
      const [pu, pv] = coords[idx];
      const offU = pu * L.pipSpan;
      const offV = pv * L.pipSpan;
      const px = nx * pipSurfaceDist + ux * offU + vx * offV;
      const py = L.half + ny * pipSurfaceDist + uy * offU + vy * offV;
      const pz = nz * pipSurfaceDist + uz * offU + vz * offV;

      const bezel = makeMesh(`dice_pip_bezel_${f.val}_${idx + 1}`, bezelG, matHardware);
      bezel.position.set(px, py, pz);
      bezel.rotation.set(f.rot[0], f.rot[1], f.rot[2]);
      animGroup.add(bezel);

      const bead = makeMesh(`dice_pip_${f.val}_${idx + 1}`, beadG, beadMat, false);
      bead.position.set(px + nx * 0.001 * S, py + ny * 0.001 * S, pz + nz * 0.001 * S);
      bead.rotation.set(f.rot[0], f.rot[1], f.rot[2]);
      bead.scale.set(1.0, 0.52, 1.0);
      animGroup.add(bead);
    }
  }

  padGeo.dispose();
  pipBezelGeo.dispose();
  pipOneBezelGeo.dispose();
  pipBeadGeo.dispose();
  pipOneBeadGeo.dispose();

  if (hasCornerGuards) {
    const guardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rGuard, 1)));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    let cIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          cIdx++;
          const gx = sx * L.cornerPos;
          const gy = L.half + sy * L.cornerPos;
          const gz = sz * L.cornerPos;

          const guard = makeMesh(`dice_corner_guard_${cIdx}`, guardGeo, matHardware);
          guard.position.set(gx, gy, gz);
          animGroup.add(guard);

          const diagNorm = 1 / Math.sqrt(3);
          const rivet = makeMesh(`dice_corner_rivet_${cIdx}`, rivetGeo, matPip);
          rivet.position.set(
            gx + sx * diagNorm * L.rGuard * 0.78,
            gy + sy * diagNorm * L.rGuard * 0.78,
            gz + sz * diagNorm * L.rGuard * 0.78
          );
          animGroup.add(rivet);
        }
      }
    }

    const edgeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.edgeSpan, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.8));
    let eIdx = 0;
    for (const sa of [-1, 1]) {
      for (const sb of [-1, 1]) {
        // X-aligned edges
        eIdx++;
        const exBar = makeMesh(`dice_edge_trim_${eIdx}`, edgeBarGeo, matHardware);
        exBar.position.set(0, L.half + sa * L.edgePos, sb * L.edgePos);
        exBar.rotation.set(Math.PI * 0.25, 0, 0);
        animGroup.add(exBar);

        // Y-aligned edges
        eIdx++;
        const eyBar = makeMesh(`dice_edge_trim_${eIdx}`, edgeBarGeo, matHardware);
        eyBar.position.set(sa * L.edgePos, L.half, sb * L.edgePos);
        eyBar.rotation.set(0, Math.PI * 0.25, Math.PI * 0.5);
        animGroup.add(eyBar);

        // Z-aligned edges
        eIdx++;
        const ezBar = makeMesh(`dice_edge_trim_${eIdx}`, edgeBarGeo, matHardware);
        ezBar.position.set(sa * L.edgePos, L.half + sb * L.edgePos, 0);
        ezBar.rotation.set(0, Math.PI * 0.5, Math.PI * 0.25);
        animGroup.add(ezBar);
      }
    }

    guardGeo.dispose();
    rivetGeo.dispose();
    edgeBarGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.half, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.cubeSize + L.padProtrude, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_dice_cube',
    type: 'box',
    parentNode: animGroup,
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