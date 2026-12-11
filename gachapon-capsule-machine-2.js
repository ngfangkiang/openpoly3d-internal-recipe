// Asset: gachapon_capsule_machine | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Shading: hybrid

export const meta = {
  id: 'gachapon_capsule_machine',
  name: 'Capsule Gachapon Machine',
  pack: 'creator_studio',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway', 'coin_operated'],
  sceneTags: ['toy', 'arcade', 'gachapon', 'machine', 'retro', 'prop', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
  socketDescriptions: {
    dispenser_socket: 'Located at the prize exit chute where capsules are ejected',
    top_stack: 'Top center flat surface of the machine for toy displays or signs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_arcade',
      options: ['retro_arcade', 'neon_cyber', 'pastel_kawaii']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    capsuleFillRatio: {
      type: 'number',
      group: 'structure',
      default: 0.8,
      min: 0.2,
      max: 1.0,
      step: 0.1
    },
    hasBaseStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    turnAmount: {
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
      label: 'Classic Red Retro Gachapon',
      values: { colorway: 'retro_arcade', accentColor: '', capsuleFillRatio: 0.8, hasBaseStand: true, turnAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Tabletop Gachapon',
      values: { colorway: 'pastel_kawaii', accentColor: '', capsuleFillRatio: 0.4, hasBaseStand: false, turnAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Mega Cyberpunk Dispenser',
      values: { colorway: 'neon_cyber', accentColor: '', capsuleFillRatio: 1.0, hasBaseStand: true, turnAmount: 0.5, nightMode: true, scale: 1.3 }
    },
    night_or_state: {
      label: 'Glowing Neon Arcade Dispenser',
      values: { colorway: 'neon_cyber', accentColor: '#00E5FF', capsuleFillRatio: 0.7, hasBaseStand: true, turnAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Focal Standalone Coin-Op',
      values: { colorway: 'pastel_kawaii', accentColor: '#FF3B6B', capsuleFillRatio: 0.9, hasBaseStand: true, turnAmount: 0.2, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'gachapon_toy_capsule',
    'arcade_coin_token',
    'retro_arcade_cabinet',
    'toy_vending_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeLatheProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_arcade', 'neon_cyber', 'pastel_kawaii'], 'retro_arcade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const capsuleFillRatio = clamp(options.capsuleFillRatio, 0.2, 1.0, 0.8);
  const hasBaseStand = options.hasBaseStand !== undefined ? Boolean(options.hasBaseStand) : true;
  const turnAmount = clamp(options.turnAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, capsuleFillRatio, hasBaseStand, turnAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    retro_arcade: { body: '#C93B4B', trim: '#EEF5FB', metal: '#B8C4D0', glass: '#8FD3F4', glow: '#FF9E2C' },
    neon_cyber:   { body: '#2E333B', trim: '#3A414A', metal: '#525964', glass: '#00E5FF', glow: '#FF3B6B' },
    pastel_kawaii: { body: '#FFF6E5', trim: '#FFF6E5', metal: '#FFF6E5', glass: '#FF8A80', glow: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_arcade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = 0.45 * S;
  const bodyH = 0.50 * S;
  const bodyD = 0.45 * S;
  const standH = hasBaseStand ? 0.45 * S : 0.02 * S;
  const glassW = 0.42 * S;
  const glassH = 0.42 * S;
  const glassD = 0.42 * S;
  const capH = 0.08 * S;

  const L = strictLayout({ S, bodyW, bodyH, bodyD, standH, glassW, glassH, glassD, capH });

  const matBody = makeMat('mat_gacha_body', 'primary_surface', { color: pal.body, roughness: 0.42, metalness: 0.05 });
  const matTrim = makeMat('mat_gacha_trim', 'secondary_trim', { color: pal.trim, roughness: 0.48, metalness: 0.04 });
  const matMetal = makeMat('mat_gacha_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
  const matGlass = makeMat('mat_gacha_glass', 'glass_clear', { color: pal.glass, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.4 });
  const matGlow = makeMat('mat_gacha_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_arcade;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gacha_body) matByName.mat_gacha_body.color.set(p.body);
    if (matByName.mat_gacha_trim) matByName.mat_gacha_trim.color.set(p.trim);
    if (matByName.mat_gacha_metal) matByName.mat_gacha_metal.color.set(p.metal);
    if (matByName.mat_gacha_glass) matByName.mat_gacha_glass.color.set(p.glass);
    if (matByName.mat_gacha_glow) {
      matByName.mat_gacha_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gacha_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_gacha_glow, gHex, 1.4);
    }
  });

  if (hasBaseStand) {
    const standGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.05, L.standH, L.bodyD * 1.05, 0.02 * S, 1, { taper: 0.92, taperAnchor: 'bottom' }));
    const standMesh = markNamedPart(makeMesh('gacha_stand', standGeo, matTrim));
    standMesh.position.set(0, L.standH * 0.5, 0);
    animGroup.add(standMesh);
    standGeo.dispose();
  }

  const baseBodyY = L.standH + L.bodyH * 0.5;
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.025 * S, 1, 3.2));
  const bodyMesh = markNamedPart(makeMesh('gacha_body', bodyGeo, matBody));
  bodyMesh.position.set(0, baseBodyY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const coinPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.02 * S, 0.008 * S));
  const coinPlate = makeMesh('gacha_coin_plate', coinPlateGeo, matMetal);
  coinPlate.position.set(0, baseBodyY + 0.08 * S, L.bodyD * 0.5 + 0.005 * S);
  animGroup.add(coinPlate);
  coinPlateGeo.dispose();

  const slotGeo = makeRoundedBox(0.012 * S, 0.06 * S, 0.01 * S, 0.002 * S);
  const slotMesh = makeMesh('gacha_coin_slot', slotGeo, matTrim);
  slotMesh.position.set(-0.04 * S, baseBodyY + 0.08 * S, L.bodyD * 0.5 + 0.016 * S);
  animGroup.add(slotMesh);
  slotGeo.dispose();

  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [0.04 * S, baseBodyY + 0.08 * S, L.bodyD * 0.5 + 0.012 * S], {
    role: 'crank_turn',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 360] },
    defaultOpenRatio: turnAmount
  }));
  const crankOffset = makeOffsetGroup(crankPivot, 'crank_rotation', { rot: [0, 0, -turnAmount * Math.PI * 2] });

  const crankHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.024 * S, 0.02 * S, 0.006 * S));
  const crankHandle = makeMesh('gacha_crank_handle', crankHandleGeo, matMetal);
  crankHandle.rotation.y = Math.PI * 0.5;
  crankOffset.add(crankHandle);
  crankHandleGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.052 * S, 0.016 * S, 0.004 * S));
  const knobLeft = makeMesh('gacha_crank_knob_l', knobGeo, matTrim);
  knobLeft.position.set(-0.034 * S, 0, 0.01 * S);
  crankOffset.add(knobLeft);

  const knobRight = makeMesh('gacha_crank_knob_r', knobGeo, matTrim);
  knobRight.position.set(0.034 * S, 0, 0.01 * S);
  crankOffset.add(knobRight);
  knobGeo.dispose();

  const chuteY = baseBodyY - 0.12 * S;
  const prizeChuteGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.18 * S, 0.18 * S, 0.06 * S, 0.015 * S, 0.03 * S, 0.006 * S, { face: '+z' }));
  const prizeChute = makeMesh('gacha_prize_chute', prizeChuteGeo, matTrim);
  prizeChute.position.set(0, chuteY, L.bodyD * 0.5 - 0.01 * S);
  animGroup.add(prizeChute);
  prizeChuteGeo.dispose();

  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [0, chuteY + 0.07 * S, L.bodyD * 0.5 + 0.015 * S], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 45] }
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'flap_tilt', { rot: [0.1 * turnAmount, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.13 * S, 0.01 * S, 0.004 * S));
  const flapMesh = makeMesh('gacha_chute_flap', flapGeo, matMetal);
  flapMesh.position.set(0, -0.065 * S, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  const logoDecal = makeCanvasDecal('mat_gacha_logo_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFD54F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOYS', w * 0.5, h * 0.5, w * 0.9);
  }, { width: 128, height: 64, roughness: 0.35, metalness: 0.1 });
  mountSurfaceDecal('gacha_logo_front', bodyMesh, logoDecal, [0.20 * S, 0.08 * S], {
    face: '+z',
    offsetUV: [0, 0.18 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const baseGlassY = L.standH + L.bodyH + L.glassH * 0.5;
  const glassGeo = makeRoundedBox(L.glassW, L.glassH, L.glassD, 0.04 * S, 2, { seamlessUV: true });
  const glassMesh = markNamedPart(makeMesh('gacha_glass_globe', glassGeo, matGlass));
  glassMesh.position.set(0, baseGlassY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const innerRimGeo = makeRoundedBox(L.glassW - 0.02 * S, 0.02 * S, L.glassD - 0.02 * S, 0.005 * S);
  const innerRim = makeMesh('gacha_inner_rim', innerRimGeo, matTrim);
  innerRim.position.set(0, L.standH + L.bodyH + 0.01 * S, 0);
  animGroup.add(innerRim);
  innerRimGeo.dispose();

  const capY = L.standH + L.bodyH + L.glassH + L.capH * 0.5;
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.glassW * 1.02, L.capH, L.glassD * 1.02, 0.015 * S, 1, { taper: 0.85, taperAnchor: 'top' }));
  const capMesh = markNamedPart(makeMesh('gacha_top_cap', capGeo, matBody));
  capMesh.position.set(0, capY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const capHandleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.03 * S, 0], [0.03 * S, 0.01 * S], [0.012 * S, 0.015 * S], [0.012 * S, 0.04 * S], [0.022 * S, 0.045 * S], [0.022 * S, 0.06 * S], [0, 0.06 * S]
  ], 12));
  const capHandle = makeMesh('gacha_cap_handle', capHandleGeo, matTrim);
  capHandle.position.set(0, capY + L.capH * 0.5, 0);
  animGroup.add(capHandle);
  capHandleGeo.dispose();

  const sphereGeo = new THREE.SphereGeometry(0.04 * S, 12, 10);
  const COLORS = ['#FF3B6B', '#00E5FF', '#FF9E2C', '#FFEB3B', '#4CAF50', '#9C27B0'];
  const baseCapsulesY = L.standH + L.bodyH + 0.04 * S;
  const capsuleCount = Math.floor(28 * capsuleFillRatio);

  for (let i = 0; i < capsuleCount; i++) {
    const layer = Math.floor(i / 8);
    const angle = (i % 8) * (Math.PI / 4) + layer * 0.45;
    const r = (0.13 - layer * 0.025) * S + Math.sin(i * 1.7) * 0.015 * S;
    const px = Math.cos(angle) * r;
    const pz = Math.sin(angle) * r;
    const py = baseCapsulesY + layer * 0.075 * S + Math.cos(i * 2.3) * 0.01 * S;

    const colLeft = COLORS[i % COLORS.length];
    const matCapL = makeMat(`mat_cap_l_${i}`, 'primary_surface', { color: colLeft, roughness: 0.35, metalness: 0.08 });
    const matCapR = makeMat(`mat_cap_r_${i}`, 'glass_clear', { color: '#EEF5FB', roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.65 });

    const capGroup = makeGroup(`gacha_capsule_${i}`);
    capGroup.position.set(px, py, pz);
    capGroup.rotation.set(Math.sin(i * 4.3) * 0.4, Math.cos(i * 1.9) * 2.5, Math.sin(i * 1.1) * 0.3);

    const halfL = makeMesh('cap_left', sphereGeo, matCapL);
    halfL.position.x = -0.018 * S;
    capGroup.add(halfL);

    const halfR = makeMesh('cap_right', sphereGeo, matCapR);
    halfR.position.x = 0.018 * S;
    capGroup.add(halfR);

    animGroup.add(capGroup);
  }
  sphereGeo.dispose();

  addSocket('dispenser_socket', animGroup, [0, chuteY - 0.03 * S, L.bodyD * 0.5 + 0.05 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, capY + L.capH * 0.5 + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_gacha_stand',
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