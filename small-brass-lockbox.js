// Asset: small_brass_lockbox | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Description: A sturdy, compact lockbox sculpted in deep warm brass with polished trims and ornate corner brackets.

export const meta = {
  id: 'small_brass_lockbox',
  name: 'Small Brass Lockbox',
  pack: 'steampunk',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['steampunk', 'lockbox', 'coffer', 'prop', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lockbox cavity for small gears, pocket watches, or status runestones',
    top_stack: 'Top center of lockbox lid for stacking small items like keys or coins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'polished_brass',
      options: ['polished_brass', 'antique_copper', 'arcane_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxScaleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.45,
      min: 0.35,
      max: 0.60,
      step: 0.02
    },
    hasInternalLoot: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Golden Brass Lockbox',
      values: { colorway: 'polished_brass', accentColor: '', boxScaleWidth: 0.45, hasInternalLoot: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tiny Pocket Coffer',
      values: { colorway: 'antique_copper', accentColor: '', boxScaleWidth: 0.35, hasInternalLoot: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Relic Lockbox',
      values: { colorway: 'arcane_bronze', accentColor: '', boxScaleWidth: 0.60, hasInternalLoot: true, openAmount: 0.7, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Arcane Lit Lockbox',
      values: { colorway: 'arcane_bronze', accentColor: '#00E5FF', boxScaleWidth: 0.48, hasInternalLoot: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Copper Vault Box',
      values: { colorway: 'antique_copper', accentColor: '#FF9E2C', boxScaleWidth: 0.52, hasInternalLoot: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_pocket_watch',
    'steampunk_lever_console',
    'ornate_copper_key',
    'steampunk_toolkit_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['polished_brass', 'antique_copper', 'arcane_bronze'], 'polished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxScaleWidth = clamp(options.boxScaleWidth, 0.35, 0.60, 0.45);
  const hasInternalLoot = options.hasInternalLoot !== undefined ? Boolean(options.hasInternalLoot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxScaleWidth, hasInternalLoot, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    polished_brass: { base: '#BC903C', trim: '#ECC772', iron: '#3D3629', gold: '#F2CA5C', gem: '#FF3B6B' },
    antique_copper: { base: '#B26245', trim: '#E09B82', iron: '#2A2420', gold: '#D9984A', gem: '#FF9E2C' },
    arcane_bronze:  { base: '#705A42', trim: '#A28C74', iron: '#282D33', gold: '#E5C058', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.polished_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = boxScaleWidth * S;
  const baseH = 0.22 * S;
  const baseD = baseW * 0.72;
  const footH = 0.02 * S;
  const lidH = 0.06 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const L = strictLayout({ S, baseW, baseH, baseD, footH, lidH, lidHingeY, lidHingeZ });

  // PBR Roughness ladders
  const matBase = makeMat('mat_box_base', 'metal_hardware', { color: pal.base, roughness: 0.32, metalness: 0.58, hdrMetalness: 0.88 });
  const matTrim = makeMat('mat_box_trim', 'metal_hardware', { color: pal.trim, roughness: 0.22, metalness: 0.55, hdrMetalness: 0.92 });
  const matIron = makeMat('mat_box_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84 });
  const matGold = makeMat('mat_box_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.94 });
  const matGem = makeMat('mat_box_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.20,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.2,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.2,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.polished_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_box_base) matByName.mat_box_base.color.set(p.base);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_box_iron) matByName.mat_box_iron.color.set(p.iron);
    if (matByName.mat_box_gold) matByName.mat_box_gold.color.set(p.gold);
    if (matByName.mat_box_gem) {
      matByName.mat_box_gem.color.set(gHex);
      setDayEmissive(matByName.mat_box_gem, gHex, 0.2);
      setNightEmissive(matByName.mat_box_gem, gHex, 1.4);
    }
  });

  // Base box container using recessed panel
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.024 * S, L.baseH * 0.76, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('lockbox_base', baseGeo, matBase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Micro beveled corner plates and studs
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.footH, 0.048 * S, 0.006 * S, 1, 3.2));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.baseH + 0.004 * S, 0.022 * S, 0.004 * S, 1, 3.2));
  const studGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`lockbox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.02 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.02 * S));
      animGroup.add(foot);

      const post = makeMesh(`lockbox_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(post);

      const stud = makeMesh(`lockbox_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matTrim);
      stud.position.set(sx * (L.baseW * 0.5 - 0.007 * S), L.footH + L.baseH * 0.8, sz * (L.baseD * 0.5 + 0.005 * S));
      animGroup.add(stud);
    }
  }
  footGeo.dispose(); cornerPostGeo.dispose(); studGeo.dispose();

  // Escutcheon (lock plate) on the front face
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.03 * S, 0.025 * S], [0.03 * S, 0.025 * S], [0.022 * S, -0.028 * S], [0, -0.045 * S], [-0.022 * S, -0.028 * S]],
    0.01 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('lockbox_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.03 * S, L.baseD * 0.5 + 0.003 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  // Central lock jewel / indicator light
  const lockGem = makeMesh('lockbox_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0))), matGem, false);
  lockGem.position.set(0, L.lidHingeY - 0.028 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lockGem);

  // Opaque label/brand decal on the front
  const matPlateDecal = makeCanvasDecal('mat_lockbox_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#261F18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#ECC772';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#ECC772';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PATENT 1894', w * 0.5, h * 0.6, w * 0.82);
  }, { width: 128, height: 64, roughness: 0.38, metalness: 0.30 });
  mountSurfaceDecal('lockbox_front_plate', baseMesh, matPlateDecal, [0.12 * S, 0.045 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  // Internal items (steampunk gears / coins) if enabled
  if (hasInternalLoot) {
    const hoardGeo = makeSmoothBlob(L.baseW * 0.22, {
      wSeg: 10, hSeg: 6, amp: 0.04, freq: 4.0, scaleX: 1.25, scaleY: 0.30, scaleZ: 0.72, seed: 15
    });
    const hoard = markNamedPart(makeMesh('lockbox_hoard', hoardGeo, matGold));
    hoard.position.set(0, L.footH + L.baseH * 0.55, 0);
    animGroup.add(hoard);
    hoardGeo.dispose();

    const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.015 * S, 0], [0, 0.015 * S], [0.015 * S, 0], [0, -0.015 * S]],
      0.004 * S, 0.001 * S, { axis: 'z' }
    ));
    for (const [gi, gx, gy, gz] of [[1, -0.06, 0.03, 0.02], [2, 0.05, 0.04, -0.02]]) {
      const g = makeMesh(`lockbox_gear_loot_${gi}`, gearGeo, matIron, false);
      g.position.set(gx * S, L.footH + L.baseH * 0.6 + gy * S, gz * S);
      g.rotation.set(0.2 * gi, 0.5 * gi, 0.1 * gi);
      animGroup.add(g);
    }
    gearGeo.dispose();
  }

  // Hinge Assembly & Openable Lid
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.57, 0, 0] });

  // Hollowed vaulted lid shell
  const lidGeo = makeRoundedBox(L.baseW, L.lidH, L.baseD, 0.012 * S, {
    segments: 1, smoothness: 2.15, taper: 1.0, nonUniform: true
  });
  const lidMesh = markNamedPart(makeMesh('lockbox_lid', lidGeo, matBase));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Steampunk reinforcement strap overlays
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.lidH + 0.008 * S, L.baseD + 0.012 * S, 0.004 * S, 1, 2.5));
  for (const [sIdx, sx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const strap = makeMesh(`lockbox_lid_strap_${sIdx}`, strapGeo, matTrim);
    strap.position.set(sx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  // Vault latch clamp hasp
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, 0.008 * S, 0.003 * S, 1, 3.0));
  const hasp = makeMesh('lockbox_lid_hasp', haspGeo, matTrim);
  hasp.position.set(0, -0.006 * S, L.baseD + 0.006 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Sockets
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Physical collision bounds
  addAutoCollider(animGroup, {
    name: 'col_lockbox_body',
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