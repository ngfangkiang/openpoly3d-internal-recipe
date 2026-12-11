// Asset: bamboo_gate_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m grid-locked articulated bamboo gate barrier with double-leaf swing hinges and optional lantern arch.

export const meta = {
  id: 'bamboo_gate_barrier',
  name: 'Bamboo Gate Barrier',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'boundary_barrier', 'night_lantern'],
  sceneTags: ['bamboo', 'gate', 'barrier', 'fence', 'modular', 'checkpoint', 'garden', 'east_asian'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular fence mating anchor at x = -1.0m',
    snap_right: 'Right 2.0m modular fence mating anchor at x = +1.0m',
    top_stack: 'Top of left gate post cap for small props or status lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fresh_jade',
      options: ['fresh_jade', 'weathered_ochre', 'charred_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.25,
      max: 2.05,
      step: 0.20
    },
    picketCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasOverheadArch: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Jade Bamboo Gate',
      values: { colorway: 'fresh_jade', accentColor: '', barrierHeight: 1.65, picketCount: 4, hasOverheadArch: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Garden Barrier',
      values: { colorway: 'weathered_ochre', accentColor: '', barrierHeight: 1.25, picketCount: 3, hasOverheadArch: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Open Checkpoint',
      values: { colorway: 'fresh_jade', accentColor: '', barrierHeight: 2.05, picketCount: 5, hasOverheadArch: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern Night Gate',
      values: { colorway: 'charred_ebony', accentColor: '#FF9E2C', barrierHeight: 1.85, picketCount: 4, hasOverheadArch: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Ochre Palisade',
      values: { colorway: 'weathered_ochre', accentColor: '#C93B4B', barrierHeight: 1.65, picketCount: 5, hasOverheadArch: false, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'bamboo_fence_segment',
    'bamboo_corner_post',
    'wooden_checkpoint_booth',
    'stone_garden_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fresh_jade', 'weathered_ochre', 'charred_ebony'], 'fresh_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 1.25, 2.05, 1.65);
  const picketCount = clampInt(options.picketCount, 3, 5, 4);
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrierHeight, picketCount, hasOverheadArch, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'modular_2m_kit',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    fresh_jade:      { bamboo: '#6B9E52', bambooDark: '#476E36', stone: '#7C848E', rope: '#C8A978', iron: '#3A414A', brass: '#D4A24C', signWood: '#8E623A', lantern: '#FF9E2C', accent: '#C93B4B' },
    weathered_ochre: { bamboo: '#C29B58', bambooDark: '#8E6D38', stone: '#8B877E', rope: '#A88656', iron: '#423E3B', brass: '#D9A74A', signWood: '#734C2C', lantern: '#FFB347', accent: '#C93B4B' },
    charred_ebony:   { bamboo: '#4A463F', bambooDark: '#2E2B27', stone: '#5F6670', rope: '#B59666', iron: '#2A3038', brass: '#E2B456', signWood: '#523824', lantern: '#FF9E2C', accent: '#E04848' }
  };
  const pal = PALETTES[colorway] || PALETTES.fresh_jade;
  const lanternHex = resolveHex(accentColor, pal.lantern);

  const postBaseY = 0.20;
  const postTopY = hasOverheadArch ? barrierHeight + 0.34 : barrierHeight + 0.08;
  const totalH = hasOverheadArch ? postTopY + 0.14 : postTopY + 0.09;
  const gateBotY = 0.14;
  const gateTopY = barrierHeight - 0.12;
  const gateH = gateTopY - gateBotY;
  const postX = 0.85;
  const hingeX = 0.76;
  const leafW = hingeX - 0.015;

  const L = strictLayout({
    wallW: 2.0,
    plinthW: 0.26,
    plinthH: 0.22,
    plinthD: 0.34,
    postX,
    postBaseY,
    postTopY,
    postH: postTopY - postBaseY,
    totalH,
    rPost: 0.072,
    rRail: 0.032,
    rPicket: 0.023,
    rLintel: 0.054,
    rTie: 0.036,
    hingeX,
    leafW,
    gateBotY,
    gateTopY,
    gateH,
    picketCount,
    hasOverheadArch
  });

  const matStone = makeMat('mat_barrier_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    aoYRange: [0, L.totalH]
  });
  const matBamboo = makeMat('mat_bamboo_culm', 'wood_natural', {
    color: pal.bamboo,
    roughness: 0.52,
    metalness: 0.02,
    aoYRange: [0, L.totalH]
  });
  const matBambooDark = makeMat('mat_bamboo_node', 'secondary_trim', {
    color: pal.bambooDark,
    roughness: 0.64,
    metalness: 0.02,
    aoYRange: [0, L.totalH]
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matSignWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.signWood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matLantern = makeMat('mat_bamboo_lantern', 'emissive_core', {
    color: lanternHex,
    roughness: 0.34,
    metalness: 0.02,
    emissive: lanternHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: lanternHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: lanternHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fresh_jade;
    const lHex = rHex(applied.accentColor, p.lantern);
    if (matByName.mat_barrier_stone) matByName.mat_barrier_stone.color.set(p.stone);
    if (matByName.mat_bamboo_culm) matByName.mat_bamboo_culm.color.set(p.bamboo);
    if (matByName.mat_bamboo_node) matByName.mat_bamboo_node.color.set(p.bambooDark);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.signWood);
    if (matByName.mat_bamboo_lantern) {
      matByName.mat_bamboo_lantern.color.set(lHex);
      setDayEmissive(matByName.mat_bamboo_lantern, lHex, 0.22);
      setNightEmissive(matByName.mat_bamboo_lantern, lHex, 1.55);
    }
  });

  const makeBambooCulmGeo = (len, radius, segmentsCount, radialSegs) => {
    const pts = [[0, 0], [radius * 0.96, 0.004]];
    const segLen = len / segmentsCount;
    for (let i = 0; i < segmentsCount; i++) {
      const y0 = i * segLen;
      const y1 = (i + 1) * segLen;
      const yMid = (y0 + y1) * 0.5;
      pts.push([radius * 0.94, yMid]);
      if (i < segmentsCount - 1) {
        pts.push([radius * 0.98, y1 - 0.016]);
        pts.push([radius * 1.12, y1]);
        pts.push([radius * 0.98, y1 + 0.016]);
      }
    }
    pts.push([radius * 0.96, len - 0.004], [0, len]);
    return makeLatheProfile(pts, radialSegs);
  };

  const smooth = roleProfile.smoothness || 2.4;
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21, 0.06, 0.27, 0.010, 1, smooth));
  const postGeo = makeBambooCulmGeo(L.postH, L.rPost, Math.max(3, Math.round(L.postH / 0.38)), lodSeg(12, 8));
  const capGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.18, 0], [L.rPost * 1.22, 0.022], [L.rPost * 1.05, 0.052], [L.rPost * 0.55, 0.072], [0, 0.078]
  ], lodSeg(12, 8));
  const brassBandGeo = new THREE.TorusGeometry(L.rPost * 1.05, 0.011, 6, lodSeg(12, 8));
  const stubGeo = makeRoundedBox(0.15, 0.062, 0.062, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.056, 0.064, 0.008, 1, 2.8));

  const stubYs = [L.gateBotY + 0.22, L.gateTopY - 0.16];
  const hingeYs = [L.gateBotY + 0.18, L.gateTopY - 0.18];

  const postNodes = [];
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const plinth = markNamedPart(makeMesh(`stone_plinth_${tag}`, plinthGeo, matStone));
    plinth.position.set(sgn * (L.wallW * 0.5 - L.plinthW * 0.5), L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    postNodes.push(plinth);

    const collar = makeMesh(`stone_collar_${tag}`, collarGeo, matStone);
    collar.position.set(sgn * (L.postX + 0.01), L.plinthH + 0.03, 0);
    animGroup.add(collar);

    const post = markNamedPart(makeMesh(`bamboo_post_${tag}`, postGeo, matBamboo));
    post.position.set(sgn * L.postX, L.postBaseY, 0);
    animGroup.add(post);
    postNodes.push(post);

    const cap = makeMesh(`post_cap_${tag}`, capGeo, matBambooDark);
    cap.position.set(sgn * L.postX, L.postTopY - 0.006, 0);
    animGroup.add(cap);

    const band = makeMesh(`post_brass_band_${tag}`, brassBandGeo, matBrass);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(sgn * L.postX, L.postTopY - 0.05, 0);
    animGroup.add(band);

    for (let si = 0; si < stubYs.length; si++) {
      const stub = makeMesh(`mating_stub_${tag}_${si + 1}`, stubGeo, matBambooDark);
      stub.position.set(sgn * 0.925, stubYs[si], 0);
      animGroup.add(stub);
    }

    for (let hi = 0; hi < hingeYs.length; hi++) {
      const kn = makeMesh(`post_hinge_knuckle_${tag}_${hi + 1}`, knuckleGeo, matIron);
      kn.position.set(sgn * (L.postX - 0.072), hingeYs[hi], 0);
      animGroup.add(kn);
    }
  }
  plinthGeo.dispose();
  collarGeo.dispose();
  postGeo.dispose();
  capGeo.dispose();
  brassBandGeo.dispose();
  stubGeo.dispose();
  knuckleGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_barrier_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5E3C20';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    for (let sx = -h; sx < w; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 14);
      ctx2d.lineTo(sx + 18, h - 14);
      ctx2d.lineTo(sx + 32, h - 32);
      ctx2d.lineTo(sx + 14, h - 32);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GATE BARRIER', w * 0.5, h * 0.42, w - 40);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.08 });

  const railGeo = makeBambooCulmGeo(L.leafW, L.rRail, 3, lodSeg(10, 6));
  const stileGeo = makeBambooCulmGeo(L.gateH, L.rRail * 0.96, 4, lodSeg(10, 6));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.044, 0.078, 0.006, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.008, 6, 5);
  const ropeTieGeo = new THREE.TorusGeometry(L.rRail * 1.18, 0.010, 6, lodSeg(10, 6));
  const ringGeo = new THREE.TorusGeometry(0.036, 0.008, 6, lodSeg(10, 6));

  const gateLeafMeshes = [];

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const dirX = sgn < 0 ? 1 : -1;
    const pivotName = `door_${tag}_pivot`;
    const limits = sgn < 0 ? { y: [-100, 0] } : { y: [0, 100] };
    const openYaw = sgn < 0 ? -openAmount * 1.48 : openAmount * 1.48;

    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, 0, 0], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: limits,
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openYaw, 0] });

    const stileHinge = makeMesh(`gate_${tag}_stile_hinge`, stileGeo, matBambooDark);
    stileHinge.position.set(dirX * 0.028, L.gateBotY, 0);
    doorOff.add(stileHinge);
    gateLeafMeshes.push(stileHinge);

    const stileMeet = makeMesh(`gate_${tag}_stile_meet`, stileGeo, matBambooDark);
    stileMeet.position.set(dirX * (L.leafW - 0.028), L.gateBotY, 0);
    doorOff.add(stileMeet);

    const railYs = [L.gateBotY + 0.14, L.gateBotY + L.gateH * 0.50, L.gateTopY - 0.14];
    for (let ri = 0; ri < railYs.length; ri++) {
      const rail = markNamedPart(makeMesh(`gate_${tag}_rail_${ri + 1}`, railGeo, matBamboo));
      rail.rotation.z = dirX > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      rail.position.set(0, railYs[ri], ri === 1 ? 0.012 : 0);
      doorOff.add(rail);
    }

    const innerStart = 0.09;
    const innerEnd = L.leafW - 0.09;
    const stepX = L.picketCount > 1 ? (innerEnd - innerStart) / (L.picketCount - 1) : 0;
    for (let pi = 0; pi < L.picketCount; pi++) {
      const px = dirX * (innerStart + pi * stepX);
      const heightVar = (pi % 2 === 0 ? 0.05 : -0.02) + (rand() - 0.5) * 0.02;
      const pLen = L.gateH + heightVar;
      const pGeo = makeBambooCulmGeo(pLen, L.rPicket, 3, lodSeg(8, 6));
      const picket = makeMesh(`gate_${tag}_picket_${pi + 1}`, pGeo, pi % 2 === 0 ? matBamboo : matBambooDark);
      picket.position.set(px, L.gateBotY + 0.02, 0.014);
      picket.rotation.z = (rand() - 0.5) * 0.04;
      doorOff.add(picket);
      pGeo.dispose();

      if (pi === 0 || pi === L.picketCount - 1) {
        const tie = makeMesh(`gate_${tag}_rope_${pi + 1}`, ropeTieGeo, matRope);
        tie.position.set(px, railYs[2], 0.010);
        tie.rotation.y = Math.PI * 0.25;
        doorOff.add(tie);
      }
    }

    const braceA = [dirX * 0.05, railYs[0], -0.026];
    const braceB = [dirX * (L.leafW - 0.05), railYs[2], -0.026];
    makeStrutBetween(`gate_${tag}_back_brace`, braceA, braceB, 0.020, matBambooDark, {
      embed: 0.016, radialSeg: 8, parent: doorOff
    });

    for (let hi = 0; hi < hingeYs.length; hi++) {
      const strap = makeMesh(`gate_${tag}_hinge_strap_${hi + 1}`, strapGeo, matIron);
      strap.position.set(dirX * 0.082, hingeYs[hi], 0);
      doorOff.add(strap);

      const rv = makeMesh(`gate_${tag}_hinge_rivet_${hi + 1}`, rivetGeo, matBrass);
      rv.position.set(dirX * 0.14, hingeYs[hi], 0.040);
      doorOff.add(rv);
    }

    const ring = makeMesh(`gate_${tag}_pull_ring`, ringGeo, matBrass);
    ring.position.set(dirX * (L.leafW - 0.075), railYs[1], 0.044);
    doorOff.add(ring);

    if (sgn < 0) {
      const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.15, 0.026, 0.008, 1, 2.6));
      const plaque = markNamedPart(makeMesh('gate_barrier_plaque', plaqueGeo, matSignWood));
      plaque.position.set(dirX * (L.leafW * 0.52), railYs[1], 0.046);
      doorOff.add(plaque);
      plaqueGeo.dispose();

      mountSurfaceDecal('gate_barrier_plaque_decal', plaque, matSignDecal, [0.32, 0.125], {
        face: '+z',
        surfaceOffset: 0.0045,
        parent: doorOff
      });
    } else {
      const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.032, 0.022, 0.006, 1, 2.6));
      const latch = makeMesh('gate_center_latch', latchGeo, matBrass);
      latch.position.set(dirX * (L.leafW - 0.02), railYs[1] + 0.08, 0.042);
      doorOff.add(latch);
      latchGeo.dispose();
    }
  }
  railGeo.dispose();
  stileGeo.dispose();
  strapGeo.dispose();
  rivetGeo.dispose();
  ropeTieGeo.dispose();
  ringGeo.dispose();

  if (L.hasOverheadArch) {
    const lintelLen = 1.94;
    const lintelGeo = makeBambooCulmGeo(lintelLen, L.rLintel, 5, lodSeg(12, 8));
    const lintelTop = markNamedPart(makeMesh('arch_lintel_top', lintelGeo, matBamboo));
    lintelTop.rotation.z = -Math.PI * 0.5;
    lintelTop.position.set(-lintelLen * 0.5, L.postTopY + 0.045, 0);
    animGroup.add(lintelTop);
    lintelGeo.dispose();

    const tieLen = 1.76;
    const tieGeo = makeBambooCulmGeo(tieLen, L.rTie, 5, lodSeg(10, 6));
    const lintelTie = markNamedPart(makeMesh('arch_lintel_tie', tieGeo, matBambooDark));
    lintelTie.rotation.z = -Math.PI * 0.5;
    lintelTie.position.set(-tieLen * 0.5, L.postTopY - 0.14, 0);
    animGroup.add(lintelTie);
    tieGeo.dispose();

    const pegGeo = makeBambooCulmGeo(0.18, 0.024, 2, lodSeg(8, 6));
    for (const [idx, px] of [[1, -0.36], [2, 0], [3, 0.36]]) {
      const peg = makeMesh(`arch_spacer_peg_${idx}`, pegGeo, matBambooDark);
      peg.position.set(px, L.postTopY - 0.14, 0);
      animGroup.add(peg);
    }
    pegGeo.dispose();

    const lashingGeo = makeTaperedTube(
      [[0, -0.06, 0.06], [0, 0.06, 0.06], [0, 0.06, -0.06], [0, -0.06, -0.06]],
      0.016, 12, 6, { closed: true, profile: 'strap' }
    );
    const lanternBodyGeo = makeLatheProfile([
      [0, 0], [0.048, 0.008], [0.068, 0.055], [0.068, 0.135], [0.048, 0.182], [0, 0.19]
    ], lodSeg(12, 8));
    const lanternCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.065, 0], [0.065, 0], [0.042, 0.036], [-0.042, 0.036]],
      0.13, 0.008, { axis: 'z', cornerRadius: 0.008 }
    ));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.036, 0.18, 0.006, 1, 2.8));

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      makeStrutBetween(
        `arch_knee_brace_${tag}`,
        [sgn * L.postX, L.postTopY - 0.34, 0],
        [sgn * 0.54, L.postTopY - 0.14, 0],
        0.022, matBambooDark, { embed: 0.02, radialSeg: 8, parent: animGroup }
      );

      const lash = makeMesh(`arch_rope_lashing_${tag}`, lashingGeo, matRope);
      lash.position.set(sgn * L.postX, L.postTopY - 0.01, 0);
      animGroup.add(lash);

      const lBracket = makeMesh(`lantern_bracket_${tag}`, bracketGeo, matIron);
      lBracket.position.set(sgn * L.postX, L.postTopY - 0.04, 0.10);
      animGroup.add(lBracket);

      const lantern = markNamedPart(makeMesh(`arch_lantern_${tag}`, lanternBodyGeo, matLantern, false));
      lantern.position.set(sgn * L.postX, L.postTopY - 0.25, 0.16);
      animGroup.add(lantern);

      const lCap = makeMesh(`arch_lantern_cap_${tag}`, lanternCapGeo, matIron);
      lCap.position.set(sgn * L.postX, L.postTopY - 0.062, 0.16);
      animGroup.add(lCap);
    }
    lashingGeo.dispose();
    lanternBodyGeo.dispose();
    lanternCapGeo.dispose();
    bracketGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.16, 0.032, 0.008, 1, 2.6));
    const crestBoard = markNamedPart(makeMesh('arch_crest_board', crestGeo, matSignWood));
    crestBoard.position.set(0, L.postTopY - 0.05, 0.052);
    animGroup.add(crestBoard);
    crestGeo.dispose();

    mountSurfaceDecal('arch_crest_decal', crestBoard, matSignDecal, [0.38, 0.135], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [-L.postX, L.postTopY + 0.075, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider(postNodes, {
    name: 'col_barrier_posts',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(gateLeafMeshes, {
    name: 'col_barrier_gate_leaves',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}