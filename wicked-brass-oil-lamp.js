// Asset: wicked_brass_oil_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'wicked_brass_oil_lamp',
  name: 'Wicked Brass Oil Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'customizable_colorway', 'flammable'],
  sceneTags: ['lamp', 'prop', 'light', 'fantasy', 'antique', 'spooky'],
  region: [],
  cameraPreset: { fov: 32, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
  socketDescriptions: {
    flame_tip: 'Flame and smoke particle system mount point on the wick tip',
    handle_grip: 'Alternative hand placement attachment socket for carry behaviors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'corrupted_brass',
      options: ['corrupted_brass', 'antique_gilded', 'tarnished_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wickHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.12,
      min: 0.05,
      max: 0.22,
      step: 0.02
    },
    hasHandleChain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    lampLidOpenAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    isLit: {
      type: 'boolean',
      group: 'state',
      default: true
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
      label: 'Wicked Corrupted Brass Lamp',
      values: { colorway: 'corrupted_brass', accentColor: '', wickHeight: 0.12, hasHandleChain: true, lampLidOpenAmount: 0.0, isLit: true, scale: 1.0 }
    },
    compact_min: {
      label: 'Dull Ancient Pocket Lamp',
      values: { colorway: 'tarnished_bronze', accentColor: '', wickHeight: 0.06, hasHandleChain: false, lampLidOpenAmount: 0.0, isLit: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Sultan Gilded Genie Lamp',
      values: { colorway: 'antique_gilded', accentColor: '', wickHeight: 0.18, hasHandleChain: true, lampLidOpenAmount: 0.4, isLit: true, scale: 1.30 }
    },
    night_or_state: {
      label: 'Eerie Arcane Green Flame Lamp',
      values: { colorway: 'corrupted_brass', accentColor: '#00FFCC', wickHeight: 0.14, hasHandleChain: true, lampLidOpenAmount: 0.3, isLit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Spout Antique Censer',
      values: { colorway: 'antique_gilded', accentColor: '#FF6600', wickHeight: 0.08, hasHandleChain: true, lampLidOpenAmount: 0.8, isLit: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'antique_wooden_table',
    'arcane_scroll_open',
    'wall_mounted_candle_sconce',
    'leather_pouch_herbs'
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

  const colorway = pick(options.colorway, ['corrupted_brass', 'antique_gilded', 'tarnished_bronze'], 'corrupted_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wickHeight = clamp(options.wickHeight, 0.05, 0.22, 0.12);
  const hasHandleChain = options.hasHandleChain !== undefined ? Boolean(options.hasHandleChain) : true;
  const lampLidOpenAmount = clamp(options.lampLidOpenAmount, 0.0, 1.0, 0.0);
  const isLit = options.isLit !== undefined ? Boolean(options.isLit) : true;
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, wickHeight, hasHandleChain, lampLidOpenAmount, isLit, scale: scaleVal
  });

  const PALETTES = {
    corrupted_brass: { metal: '#A89E62', accent: '#37B692', iron: '#3D3631', flame: '#00FF99', liquid: '#2D3D20' },
    antique_gilded:  { metal: '#E0B034', accent: '#D24131', iron: '#42372D', flame: '#FF6600', liquid: '#3F2208' },
    tarnished_bronze:{ metal: '#82654A', accent: '#2F6785', iron: '#2A292C', flame: '#FFBB00', liquid: '#1D1914' }
  };
  const pal = PALETTES[colorway] || PALETTES.corrupted_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const baseRadius = 0.16 * S;
  const neckRadius = 0.045 * S;
  const baseH = 0.14 * S;
  const neckH = 0.08 * S;
  const bodyH = 0.22 * S;
  const spoutLength = 0.32 * S;
  const handleRadius = 0.11 * S;
  const L = strictLayout({ S, baseRadius, neckRadius, baseH, neckH, bodyH, spoutLength, handleRadius });

  // 5-Tier PBR Roughness
  const matMetal = makeMat('mat_lamp_metal', 'metal_hardware', { color: pal.metal, roughness: 0.32, metalness: 0.58, hdrMetalness: 0.92 });
  const matAccent = makeMat('mat_lamp_accent', 'secondary_trim', { color: pal.accent, roughness: 0.45, metalness: 0.12 });
  const matIron = makeMat('mat_lamp_iron', 'metal_hardware', { color: pal.iron, roughness: 0.52, metalness: 0.45 });
  const matWick = makeMat('mat_lamp_wick', 'organic_skin', { color: '#D9D3C1', roughness: 0.88, metalness: 0.0 });
  const matFlame = makeMat('mat_lamp_flame', 'emissive_core', {
    color: flameHex, roughness: 0.10, metalness: 0.10,
    emissive: flameHex, emissiveIntensity: isLit ? 1.85 : 0.0,
    dayEmissive: flameHex, dayEmissiveIntensity: isLit ? 1.20 : 0.0,
    nightEmissive: flameHex, nightEmissiveIntensity: isLit ? 2.50 : 0.0,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.corrupted_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lamp_metal) matByName.mat_lamp_metal.color.set(p.metal);
    if (matByName.mat_lamp_accent) matByName.mat_lamp_accent.color.set(p.accent);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_flame) {
      matByName.mat_lamp_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lamp_flame, fHex, applied.isLit ? 1.20 : 0.0);
      setNightEmissive(matByName.mat_lamp_flame, fHex, applied.isLit ? 2.50 : 0.0);
    }
  });

  // Base Plinth Pedestal (Chunky Vinyl G2 Bevels)
  const baseProfileY = [0, 0.02 * S, 0.05 * S, L.baseH];
  const baseProfileX = [L.baseRadius, L.baseRadius * 0.92, L.baseRadius * 0.52, L.neckRadius];
  const points = [];
  for (let i = 0; i < baseProfileY.length; i++) {
    points.push(new THREE.Vector2(baseProfileX[i], baseProfileY[i]));
  }
  const baseGeo = bakeConvexEdgeHighlight(new THREE.LatheGeometry(points, 24));
  const baseMesh = markNamedPart(makeMesh('lamp_base', baseGeo, matMetal));
  baseMesh.position.set(0, 0, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Bulbous Oil Reservoir Body (Central Asymmetric Engravings)
  const bodyGeo = makeSmoothBlob(L.baseRadius * 1.35, {
    wSeg: 16, hSeg: 12, amp: 0.015 * S, freq: 4.0, scaleX: 1.15, scaleY: 0.95, scaleZ: 1.45, seed: 12
  });
  const bodyMesh = markNamedPart(makeMesh('lamp_body', bodyGeo, matMetal));
  bodyMesh.position.set(0, L.baseH + L.neckH * 0.6, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Decorative Accent Ring collar around the base-neck join
  const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.neckRadius * 1.35, 0.018 * S, 8, 20));
  const neckRing = makeMesh('lamp_neck_collar', ringGeo, matAccent);
  neckRing.rotation.x = Math.PI / 2;
  neckRing.position.set(0, L.baseH, 0);
  animGroup.add(neckRing);
  ringGeo.dispose();

  // Spooky Curved Dragon-spout reaching out forwards
  const spoutPoints = [];
  for (let t = 0; t <= 1; t += 0.1) {
    const angle = t * Math.PI * 0.32;
    const sz = Math.sin(angle) * L.spoutLength;
    const sy = L.baseH + L.neckH * 0.6 + Math.cos(angle) * (0.04 * S) + t * (0.16 * S);
    spoutPoints.push(new THREE.Vector3(0, sy, sz));
  }
  const spoutGeo = bakeConvexEdgeHighlight(new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(spoutPoints),
    16,
    0.04 * S,
    10,
    false
  ));
  const spoutMesh = makeMesh('lamp_spout', spoutGeo, matMetal);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Wick Mount Nozzle at end of Spout
  const tipZ = spoutPoints[spoutPoints.length - 1].z;
  const tipY = spoutPoints[spoutPoints.length - 1].y;
  const nozzleGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.024 * S, 0.034 * S, 0.048 * S, 12));
  const nozzle = makeMesh('lamp_nozzle', nozzleGeo, matIron);
  nozzle.rotation.x = -Math.PI * 0.15;
  nozzle.position.set(0, tipY, tipZ);
  animGroup.add(nozzle);
  nozzleGeo.dispose();

  // Organic Cotton Wick with adaptive height configuration
  const wickGeo = makeRoundedBox(0.012 * S, wickHeight, 0.012 * S, 0.003 * S, 1, 3);
  const wick = makeMesh('lamp_wick', wickGeo, matWick);
  wick.rotation.x = -Math.PI * 0.15;
  wick.position.set(0, tipY + (wickHeight * 0.4) * Math.cos(-Math.PI * 0.15), tipZ + (wickHeight * 0.4) * Math.sin(-Math.PI * 0.15));
  animGroup.add(wick);
  wickGeo.dispose();

  // Volumetric Emissive Flame Core (Dynamic State Light VFX)
  if (isLit) {
    const flameGeo = makeSmoothBlob(0.038 * S, {
      wSeg: 12, hSeg: 10, amp: 0.012 * S, freq: 5.0, scaleX: 0.72, scaleY: 1.82, scaleZ: 0.72, seed: 3
    });
    const flame = markNamedPart(makeMesh('lamp_flame_vfx', flameGeo, matFlame));
    flame.position.set(0, tipY + (wickHeight * 0.8) + 0.015 * S, tipZ + 0.012 * S);
    animGroup.add(flame);
    flameGeo.dispose();
  }

  // Large Wicked Hand Grip loop (Classic Arabic Teapot Handle)
  const handleGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.handleRadius, 0.022 * S, 10, 24, Math.PI * 1.15));
  const handle = makeMesh('lamp_handle_grip', handleGeo, matMetal);
  handle.rotation.y = Math.PI / 2;
  handle.rotation.z = Math.PI * 0.45;
  handle.position.set(0, L.baseH + L.neckH * 0.6 + 0.03 * S, -L.baseRadius * 1.05);
  animGroup.add(handle);
  handleGeo.dispose();

  // Structurally Attached Dragon Scales/Gargoyle Rivets along Backspine
  const scaleSpineGeo = new THREE.ConeGeometry(0.018 * S, 0.042 * S, 4);
  for (let s = 1; s <= 4; s++) {
    const spinePart = makeMesh(`lamp_spine_horn_${s}`, scaleSpineGeo, matIron);
    spinePart.rotation.x = Math.PI * 0.25;
    spinePart.position.set(0, L.baseH + L.neckH * 0.4 + s * (0.045 * S), -L.baseRadius * 0.8 + s * (0.015 * S));
    animGroup.add(spinePart);
  }
  scaleSpineGeo.dispose();

  // Hierarchical articulated Hinge Cover Lid Pivot
  const lidPivot = markNamedPart(mountPivotAtLocal('oil_lid_pivot', animGroup, [0, L.baseH + L.neckH * 1.1 + 0.06 * S, 0.02 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: lampLidOpenAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'oil_lid_open_offset', { rot: [-lampLidOpenAmount * 1.12, 0, 0] });

  // Lid mesh
  const lidGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.neckRadius * 1.48, L.neckRadius * 1.62, 0.035 * S, 16));
  const lidMesh = makeMesh('lamp_oil_lid', lidGeo, matMetal);
  lidMesh.position.set(0, 0.015 * S, 0);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Ghoulish finial cap on top of lid
  const finialGeo = makeFaceted(new THREE.DodecahedronGeometry(0.028 * S, 0));
  const finial = makeMesh('lamp_lid_finial', finialGeo, matAccent);
  finial.position.set(0, 0.048 * S, 0);
  lidOffset.add(finial);
  finialGeo.dispose();

  // Corrupted Occult Symbol Decal painted on the outer oil body flanks
  const matOccultDecal = makeCanvasDecal('mat_lamp_occult_symbol', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#221A15';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.35, 0, Math.PI * 2);
    ctx2d.stroke();
    // Inner runic crescent
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.53, h * 0.47, w * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('lamp_body_symbol_l', bodyMesh, matOccultDecal, [0.12 * S, 0.12 * S], {
    face: '+x',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Optional Ornamental Suspended Chains running from handle crown to spine ring
  if (hasHandleChain) {
    const chainLinkGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 4, 8);
    for (let cIdx = 0; cIdx < 5; cIdx++) {
      const link = makeMesh(`lamp_handle_chain_link_${cIdx}`, chainLinkGeo, matIron);
      link.position.set(0, L.baseH + L.neckH * 0.9 - cIdx * (0.025 * S), -L.baseRadius * 0.7 - cIdx * (0.028 * S));
      link.rotation.x = cIdx % 2 === 0 ? 0 : Math.PI / 2;
      animGroup.add(link);
    }
    chainLinkGeo.dispose();
  }

  // Dynamic Sockets and Hardware constraints
  addSocket('flame_tip', animGroup, [0, tipY + (wickHeight * 0.8), tipZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('handle_grip', animGroup, [0, L.baseH + L.neckH, -L.baseRadius * 1.3], [0, 0, 0], {
    accepts: ['pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_lamp_base',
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