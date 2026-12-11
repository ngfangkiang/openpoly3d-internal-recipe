// Asset: wooden_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m double-leaf hinged wooden boundary gate with stone plinths, forged iron hardware & optional lantern arch.
export const meta = {
  id: 'wooden_gate',
  name: 'Wooden Gate',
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
  affordances: ['modular_2m_snap', 'openable_gate', 'boundary_entry', 'customizable_colorway'],
  sceneTags: ['fence', 'gate', 'wooden', 'village', 'farm', 'modular', 'medieval', 'boundary'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular fence mating anchor at x = -1.0m',
    snap_right: 'Right 2.0m modular fence mating anchor at x = +1.0m',
    top_stack: 'Top of left gate post cap for small props or perched birds'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'weathered_pine', 'dark_timber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.35,
      max: 2.05,
      step: 0.10
    },
    picketCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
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
      label: 'Village Oak Arch Gate',
      values: { colorway: 'warm_oak', accentColor: '', gateHeight: 1.65, picketCount: 5, hasOverheadArch: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Pine Pasture Gate',
      values: { colorway: 'weathered_pine', accentColor: '', gateHeight: 1.35, picketCount: 3, hasOverheadArch: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Open Manor Gate',
      values: { colorway: 'dark_timber', accentColor: '', gateHeight: 2.05, picketCount: 7, hasOverheadArch: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Dusk Gate',
      values: { colorway: 'warm_oak', accentColor: '#FF9E2C', gateHeight: 1.75, picketCount: 5, hasOverheadArch: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Open-Top Ranch Gate',
      values: { colorway: 'weathered_pine', accentColor: '#00E5FF', gateHeight: 1.55, picketCount: 4, hasOverheadArch: false, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_fence_panel',
    'wooden_fence_corner_post',
    'rustic_mailbox_post',
    'village_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'weathered_pine', 'dark_timber'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 1.35, 2.05, 1.65);
  const picketCount = clampInt(options.picketCount, 3, 7, 5);
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateHeight, picketCount, hasOverheadArch, openAmount, nightMode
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
    warm_oak: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      stone: '#7A828E',
      iron: '#3A414A',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    weathered_pine: {
      wood: '#B5946B',
      darkWood: '#7D6345',
      stone: '#8B9096',
      iron: '#434A54',
      brass: '#C99B49',
      glow: '#FF9E2C'
    },
    dark_timber: {
      wood: '#6B482F',
      darkWood: '#462E1D',
      stone: '#5E6672',
      iron: '#2E343D',
      brass: '#DFA94B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const postX = 0.78;
  const postW = 0.20;
  const postD = 0.22;
  const plinthH = 0.24;
  const postH = hasOverheadArch ? gateHeight + 0.62 : gateHeight + 0.24;
  const gateHalfW = postX - postW * 0.5;
  const leafW = gateHalfW - 0.022;
  const leafBottomY = 0.09;
  const leafBaseH = gateHeight - leafBottomY;
  const archBeamY = postH - 0.14;
  const archSpanW = postX * 2 + postW + 0.12;
  const sideWingW = 1.0 - (postX + postW * 0.5);

  const L = strictLayout({
    totalW: 2.0,
    postX,
    postW,
    postD,
    plinthH,
    postH,
    gateHalfW,
    leafW,
    leafBottomY,
    leafBaseH,
    archBeamY,
    archSpanW,
    sideWingW,
    picketCount,
    hasOverheadArch: hasOverheadArch ? 1 : 0,
    rPin: 0.014,
    rRivet: 0.010,
    rRing: 0.044,
    rChain: 0.010
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matWood = makeMat('mat_gate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, aoYRange: [0, L.postH + 0.35]
  });
  const matDarkWood = makeMat('mat_gate_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.70, metalness: 0.04, aoYRange: [0, L.postH + 0.35]
  });
  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.postH + 0.35]
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_gate_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_wood) matByName.mat_gate_wood.color.set(p.wood);
    if (matByName.mat_gate_dark_wood) matByName.mat_gate_dark_wood.color.set(p.darkWood);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_lantern_glow) {
      matByName.mat_gate_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gate_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_gate_lantern_glow, gHex, 1.55);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.08, L.plinthH, L.postD + 0.08, 0.016, {
    segments: 2, smoothness: smooth, taper: 0.90
  }));
  const postGeo = makeRoundedBox(L.postW, L.postH - L.plinthH + 0.04, L.postD, 0.016, {
    segments: 2, smoothness: smooth
  });
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.04, 0.055, L.postD + 0.04, 0.010, 1, 2.6));
  const capBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.07, 0.055, L.postD + 0.07, 0.012, 1, 2.5));
  const capTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.01, 0.065, L.postD + 0.01, 0.014, {
    segments: 1, smoothness: 2.5, taper: 0.42
  }));
  const sideCurbGeo = makeRoundedBox(L.sideWingW + 0.02, 0.14, 0.16, 0.010, {
    segments: 1, smoothness: 2.6, flatAxes: ['x']
  });
  const wingRailGeo = makeRoundedBox(L.sideWingW + 0.02, 0.095, 0.062, 0.008, {
    segments: 1, smoothness: 2.5, flatAxes: ['x']
  });
  const pegGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.postD + 0.026, 8);
  pegGeo.rotateX(Math.PI * 0.5);
  const pintleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.11, 8);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const postNodesL = [];
  const postNodesR = [];
  const hingeY1 = L.leafBottomY + 0.24;
  const hingeY2 = L.leafBottomY + L.leafBaseH - 0.24;

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.postX;
    const bucket = sgn < 0 ? postNodesL : postNodesR;

    const plinth = markNamedPart(makeMesh(`gate_plinth_${tag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    bucket.push(plinth);

    const post = markNamedPart(makeMesh(`gate_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.plinthH + (L.postH - L.plinthH) * 0.5 - 0.02, 0);
    animGroup.add(post);
    bucket.push(post);

    const collar = makeMesh(`gate_post_collar_${tag}`, collarGeo, matIron);
    collar.position.set(px, L.plinthH + 0.025, 0);
    animGroup.add(collar);

    const capBase = makeMesh(`gate_post_cap_${tag}`, capBaseGeo, matDarkWood);
    capBase.position.set(px, L.postH + 0.022, 0);
    animGroup.add(capBase);

    if (!hasOverheadArch) {
      const capTop = makeMesh(`gate_post_finial_${tag}`, capTopGeo, matDarkWood);
      capTop.position.set(px, L.postH + 0.075, 0);
      animGroup.add(capTop);
    }

    const wingCenterX = sgn * (1.0 - (L.sideWingW + 0.02) * 0.5);
    const sideCurb = markNamedPart(makeMesh(`fence_mating_curb_${tag}`, sideCurbGeo, matStone));
    sideCurb.position.set(wingCenterX, 0.07, 0);
    animGroup.add(sideCurb);
    bucket.push(sideCurb);

    for (const [ri, ry] of [[1, 0.36], [2, Math.min(gateHeight - 0.28, 1.08)]]) {
      const wRail = makeMesh(`fence_wing_rail_${tag}_${ri}`, wingRailGeo, matDarkWood);
      wRail.position.set(wingCenterX, ry, 0);
      animGroup.add(wRail);
    }

    for (const [pi, py] of [[1, hingeY1], [2, hingeY2]]) {
      const pintle = makeMesh(`gate_hinge_pintle_${tag}_${pi}`, pintleGeo, matIron);
      pintle.position.set(sgn * (L.gateHalfW - 0.015), py, 0);
      animGroup.add(pintle);

      const peg = makeMesh(`gate_post_peg_${tag}_${pi}`, pegGeo, matDarkWood);
      peg.position.set(px, py + 0.14, 0);
      animGroup.add(peg);
    }
  }

  plinthGeo.dispose();
  postGeo.dispose();
  collarGeo.dispose();
  capBaseGeo.dispose();
  capTopGeo.dispose();
  sideCurbGeo.dispose();
  wingRailGeo.dispose();
  pegGeo.dispose();
  pintleGeo.dispose();

  const buildLantern = (prefix, parent, posXYZ) => {
    const lGroup = K.makeGroup(`${prefix}_group`);
    lGroup.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
    parent.add(lGroup);

    const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.05, 0.18, 0.010, {
      segments: 1, smoothness: 2.5, taper: 0.40
    }));
    const lRoof = markNamedPart(makeMesh(`${prefix}_cap`, roofGeo, matBrass));
    lRoof.position.set(0, 0.095, 0);
    lGroup.add(lRoof);
    roofGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.036, 0.15, 0.008, 1, 2.5));
    const lBase = makeMesh(`${prefix}_base`, baseGeo, matIron);
    lBase.position.set(0, -0.095, 0);
    lGroup.add(lBase);
    baseGeo.dispose();

    const glassGeo = makeRoundedBox(0.125, 0.16, 0.125, 0.010, 1, 2.6);
    const lGlass = makeMesh(`${prefix}_glass`, glassGeo, matGlass, false);
    lGlass.position.set(0, 0, 0);
    lGroup.add(lGlass);
    glassGeo.dispose();

    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.038, 0));
    const lCore = markNamedPart(makeMesh(`${prefix}_core`, coreGeo, matGlow, false));
    lCore.position.set(0, -0.005, 0);
    lGroup.add(lCore);
    coreGeo.dispose();

    const barGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.18, 6);
    for (const bx of [-0.064, 0.064]) {
      for (const bz of [-0.064, 0.064]) {
        const bar = makeMesh(`${prefix}_bar_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'p' : 'n'}`, barGeo, matIron);
        bar.position.set(bx, 0, bz);
        lGroup.add(bar);
      }
    }
    barGeo.dispose();
    return lGroup;
  };

  if (hasOverheadArch) {
    const halfSpan = L.archSpanW * 0.5;
    const archPts = [
      [-halfSpan, -0.08],
      [-halfSpan * 0.45, -0.04],
      [0, -0.01],
      [halfSpan * 0.45, -0.04],
      [halfSpan, -0.08],
      [halfSpan, 0.08],
      [halfSpan * 0.45, 0.12],
      [0, 0.16],
      [-halfSpan * 0.45, 0.12],
      [-halfSpan, 0.08]
    ];
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.postD + 0.04, 0.014, {
      axis: 'z', cornerRadius: 0.014, bevelSegments: 2
    }));
    const archBeam = markNamedPart(makeMesh('gate_overhead_arch', archGeo, matWood));
    archBeam.position.set(0, L.archBeamY + 0.14, 0);
    animGroup.add(archBeam);
    archGeo.dispose();

    const eaveW = L.archSpanW + 0.04;
    const eaveGeo = makeRoundedBox(Math.min(eaveW, 1.96), 0.055, 0.24, 0.012, 2, smooth);
    for (const sz of [-1, 1]) {
      const eave = makeMesh(`gate_arch_eave_${sz > 0 ? 'f' : 'b'}`, eaveGeo, matDarkWood);
      eave.position.set(0, L.archBeamY + 0.30, sz * 0.095);
      eave.rotation.x = sz * 0.34;
      animGroup.add(eave);
    }
    eaveGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(Math.min(eaveW + 0.02, 1.98), 0.058, 0.085, 0.012, 1, 2.6));
    const ridge = markNamedPart(makeMesh('gate_arch_ridge', ridgeGeo, matIron));
    ridge.position.set(0, L.archBeamY + 0.345, 0);
    animGroup.add(ridge);
    ridgeGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      makeStrutBetween(
        `gate_arch_brace_${tag}`,
        [sgn * (L.postX - L.postW * 0.45), L.archBeamY - 0.26, 0],
        [sgn * (L.postX - 0.38), L.archBeamY + 0.10, 0],
        [0.042, 0.042],
        matDarkWood,
        { embed: 0.025, radialSeg: 8, parent: animGroup }
      );
    }

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.16, 0.036, 0.010, 1, 2.5));
    const plaque = markNamedPart(makeMesh('gate_welcome_plaque', plaqueGeo, matDarkWood));
    plaque.position.set(0, L.archBeamY + 0.16, L.postD * 0.5 + 0.032);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_gate_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#4B301B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('OAKWOOD', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 96, roughness: 0.45, metalness: 0.12 });

    mountSurfaceDecal('gate_plaque_sign', plaque, matPlaqueDecal, [0.50, 0.125], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const lanternX = 0.22;
    const lanternY = L.archBeamY - 0.10;
    makeStrutBetween(
      'gate_lantern_chain',
      [lanternX, L.archBeamY + 0.10, 0],
      [lanternX, lanternY + 0.10, 0],
      [L.rChain, L.rChain],
      matIron,
      { embed: 0.018, radialSeg: 8, parent: animGroup }
    );
    buildLantern('arch_lantern', animGroup, [lanternX, lanternY, 0]);
  } else {
    const sconceY = L.postH - 0.18;
    const armX = -L.postX;
    makeStrutBetween(
      'post_lantern_arm',
      [armX, sconceY, L.postD * 0.42],
      [armX, sconceY + 0.04, L.postD * 0.5 + 0.16],
      [0.014, 0.012],
      matIron,
      { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    buildLantern('post_lantern', animGroup, [armX, sconceY - 0.06, L.postD * 0.5 + 0.15]);
  }

  const railGeo = makeRoundedBox(L.leafW - 0.012, 0.088, 0.072, 0.010, 1, 2.5);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.58, 0.054, 0.088, 0.007, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.010, 8, 14);
  const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.12, 0.088, 0.008, 1, 2.6));

  const leafGroups = { l: null, r: null };

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const dir = -sgn;
    const pivotX = sgn * (L.gateHalfW - 0.015);
    const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [pivotX, 0, 0], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn < 0 ? { y: [-105, 15] } : { y: [-15, 105] },
      defaultOpenRatio: openAmount
    }));
    const openAngle = sgn < 0 ? -openAmount * 1.45 : openAmount * 1.45;
    const leafOff = makeOffsetGroup(pivot, `door_${tag}_open_offset`, { rot: [0, openAngle, 0] });
    leafGroups[tag] = leafOff;

    const railY1 = hingeY1;
    const railY2 = hingeY2;
    const centerX = dir * (L.leafW * 0.5 + 0.004);

    for (const [ri, ry] of [[1, railY1], [2, railY2]]) {
      const rail = markNamedPart(makeMesh(`gate_leaf_${tag}_rail_${ri}`, railGeo, matDarkWood));
      rail.position.set(centerX, ry, 0);
      leafOff.add(rail);

      const strap = makeMesh(`gate_leaf_${tag}_strap_${ri}`, strapGeo, matIron);
      strap.position.set(dir * (L.leafW * 0.29 + 0.004), ry, 0);
      leafOff.add(strap);

      for (const rz of [-0.045, 0.045]) {
        for (const frac of [0.14, 0.44]) {
          const rvt = makeMesh(`gate_leaf_${tag}_rivet_${ri}_${rz > 0 ? 'f' : 'b'}_${frac > 0.3 ? '2' : '1'}`, rivetGeo, matBrass);
          rvt.position.set(dir * (L.leafW * frac), ry, rz);
          leafOff.add(rvt);
        }
      }
    }

    makeStrutBetween(
      `gate_leaf_${tag}_brace`,
      [dir * 0.06, railY1 + 0.02, -0.028],
      [dir * (L.leafW - 0.05), railY2 - 0.02, -0.028],
      [0.028, 0.028],
      matDarkWood,
      { embed: 0.02, radialSeg: 8, parent: leafOff }
    );

    const slotW = (L.leafW - 0.024) / L.picketCount;
    const plankW = Math.max(0.055, slotW - 0.014);
    for (let i = 0; i < L.picketCount; i++) {
      const u = (i + 0.5) / L.picketCount;
      const archBoost = Math.sin(u * Math.PI * 0.5) * 0.14;
      const pH = L.leafBaseH - 0.06 + archBoost;
      const plankGeo = makeRoundedBox(plankW, pH, 0.044, 0.009, 1, 2.4);
      const plank = makeMesh(`gate_leaf_${tag}_plank_${i + 1}`, plankGeo, matWood);
      plank.position.set(dir * (0.016 + (i + 0.5) * slotW), L.leafBottomY + pH * 0.5, 0);
      plank.rotation.z = (rand() - 0.5) * 0.024;
      leafOff.add(plank);
      plankGeo.dispose();
    }

    const handleX = dir * (L.leafW - 0.075);
    const handleY = L.leafBottomY + L.leafBaseH * 0.52;
    const esc = makeMesh(`gate_leaf_${tag}_escutcheon`, escutcheonGeo, matIron);
    esc.position.set(handleX, handleY, 0);
    leafOff.add(esc);

    for (const sz of [-1, 1]) {
      const ring = makeMesh(`gate_leaf_${tag}_ring_${sz > 0 ? 'f' : 'b'}`, ringGeo, matBrass);
      ring.position.set(handleX, handleY - 0.028, sz * 0.052);
      ring.rotation.x = sz * 0.18;
      leafOff.add(ring);
    }

    if (sgn < 0) {
      const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.036, 0.022, 0.006, 1, 2.6));
      const latch = markNamedPart(makeMesh('gate_slide_latch', latchGeo, matIron));
      latch.position.set(dir * (L.leafW - 0.035), handleY + 0.085, 0.046);
      leafOff.add(latch);
      latchGeo.dispose();
    }
  }

  railGeo.dispose();
  strapGeo.dispose();
  ringGeo.dispose();
  escutcheonGeo.dispose();
  rivetGeo.dispose();

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [-L.postX, L.postH + (hasOverheadArch ? 0.05 : 0.11), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(postNodesL, { name: 'col_gate_post_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(postNodesR, { name: 'col_gate_post_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(leafGroups.l, { name: 'col_gate_leaf_l', type: 'box', parentNode: leafGroups.l, layer: 'architecture' });
  addAutoCollider(leafGroups.r, { name: 'col_gate_leaf_r', type: 'box', parentNode: leafGroups.r, layer: 'architecture' });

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