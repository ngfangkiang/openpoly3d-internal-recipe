// Asset: rolling_stone_boulder | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | rigClass: rotary_mechanism | MIT

export const meta = {
  id: 'rolling_stone_boulder',
  name: 'Rolling Stone Boulder',
  pack: 'nature',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'destructible_debris', 'customizable_colorway'],
  sceneTags: ['nature', 'cave', 'trap', 'boulder', 'stone', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    impact_socket: 'Impact/contact point of the boulder for sparks and dust particles',
    trail_vfx: 'Rear anchor socket for rolling dust trail effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'volcanic_basalt', 'sandstone_ruin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boulderRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.60,
      max: 1.40,
      step: 0.05
    },
    crackedDetail: {
      type: 'select',
      group: 'structure',
      default: 'medium_fissures',
      options: ['pristine_smooth', 'medium_fissures', 'deep_fault_lines']
    },
    rollAmount: {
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
      min: 0.6,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Granite Boulder',
      values: { colorway: 'mossy_granite', accentColor: '', boulderRadius: 0.90, crackedDetail: 'medium_fissures', rollAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Smooth Pebbler',
      values: { colorway: 'sandstone_ruin', accentColor: '', boulderRadius: 0.60, crackedDetail: 'pristine_smooth', rollAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Gargantuan Volcanic Core',
      values: { colorway: 'volcanic_basalt', accentColor: '#FF5E00', boulderRadius: 1.40, crackedDetail: 'deep_fault_lines', rollAmount: 0.5, nightMode: true, scale: 1.35 }
    },
    night_or_state: {
      label: 'Runic Moss Boulder',
      values: { colorway: 'mossy_granite', accentColor: '#00FF66', boulderRadius: 0.95, crackedDetail: 'medium_fissures', rollAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ruinous Sandstone Fragment',
      values: { colorway: 'sandstone_ruin', accentColor: '#FFAE00', boulderRadius: 1.10, crackedDetail: 'deep_fault_lines', rollAmount: 0.0, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'stone_pressure_plate',
    'ancient_spike_trap',
    'mossy_cave_stalagmite',
    'shattered_rock_debris'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'volcanic_basalt', 'sandstone_ruin'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boulderRadius = clamp(options.boulderRadius, 0.60, 1.40, 0.90);
  const crackedDetail = pick(options.crackedDetail, ['pristine_smooth', 'medium_fissures', 'deep_fault_lines'], 'medium_fissures');
  const rollAmount = clamp(options.rollAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.6, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, boulderRadius, crackedDetail, rollAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    mossy_granite: { primary: '#5A635B', trim: '#445145', secondary: '#3D413D', rune: '#00FF66', moss: '#3E5C32' },
    volcanic_basalt: { primary: '#26262B', trim: '#1F1E21', secondary: '#4E1B1B', rune: '#FF3C00', moss: '#2E2D30' },
    sandstone_ruin: { primary: '#CBB285', trim: '#9E885F', secondary: '#5C503F', rune: '#FFAE00', moss: '#756348' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const radius = boulderRadius * S;
  const L = strictLayout({ S, radius });

  const matStone = makeMat('mat_boulder_stone', 'stone_mineral', { color: pal.primary, roughness: 0.88, metalness: 0.03 });
  const matMoss = makeMat('mat_boulder_moss', 'stone_mineral', { color: pal.moss, roughness: 0.92, metalness: 0.01 });
  const matInner = makeMat('mat_boulder_dark', 'stone_mineral', { color: pal.secondary, roughness: 0.85, metalness: 0.05 });
  const matRune = makeMat('mat_boulder_rune', 'emissive_core', {
    color: runeHex, roughness: 0.20, metalness: 0.10,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.2,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.5,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const rRunes = rHex(applied.accentColor, p.rune);
    if (matByName.mat_boulder_stone) matByName.mat_boulder_stone.color.set(p.primary);
    if (matByName.mat_boulder_moss) matByName.mat_boulder_moss.color.set(p.moss);
    if (matByName.mat_boulder_dark) matByName.mat_boulder_dark.color.set(p.secondary);
    if (matByName.mat_boulder_rune) {
      matByName.mat_boulder_rune.color.set(rRunes);
      setDayEmissive(matByName.mat_boulder_rune, rRunes, 0.2);
      setNightEmissive(matByName.mat_boulder_rune, rRunes, 1.5);
    }
  });

  const rotAxisPivot = markNamedPart(mountPivotAtLocal('boulder_rot_pivot', animGroup, [0, L.radius, 0], {
    role: 'rotary_mechanism',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 360] },
    defaultOpenRatio: rollAmount
  }));

  const rollOffset = makeOffsetGroup(rotAxisPivot, 'boulder_roll_offset', { rot: [rollAmount * Math.PI * 2, 0, 0] });

  // Main Chipped Stone Core Shape
  const baseBlobGeo = makeSmoothBlob(L.radius, {
    wSeg: 14, hSeg: 10, amp: 0.08 * S, freq: 3.5, scaleX: 1.05, scaleY: 0.95, scaleZ: 1.02, seed: 15
  });
  const mainFacetedGeo = bakeConvexEdgeHighlight(makeFaceted(baseBlobGeo));
  const boulderCore = markNamedPart(makeMesh('boulder_core', mainFacetedGeo, matStone));
  rollOffset.add(boulderCore);
  baseBlobGeo.dispose();

  // Secondary Clustered Rock Slabs (Add structural visual bulk)
  const layerBlobGeo = makeSmoothBlob(L.radius * 0.85, {
    wSeg: 12, hSeg: 8, amp: 0.06 * S, freq: 4.0, scaleX: 1.15, scaleY: 0.90, scaleZ: 0.92, seed: 23
  });
  const layerFacetedGeo = bakeConvexEdgeHighlight(makeFaceted(layerBlobGeo));
  
  const mossShield = makeMesh('boulder_moss_shield', layerFacetedGeo, matMoss);
  mossShield.rotation.set(0.6, 1.2, -0.4);
  mossShield.position.set(0.02 * S, 0.04 * S, 0.03 * S);
  rollOffset.add(mossShield);

  const innerCrust = makeMesh('boulder_dark_crust', layerFacetedGeo, matInner);
  innerCrust.rotation.set(-1.1, -0.8, 0.5);
  innerCrust.position.set(-0.03 * S, -0.02 * S, -0.04 * S);
  rollOffset.add(innerCrust);

  layerBlobGeo.dispose();

  // Tertiary details: Glowing runic core spikes protruding slightly
  if (crackedDetail !== 'pristine_smooth') {
    const spikeSize = crackedDetail === 'deep_fault_lines' ? 0.06 * S : 0.035 * S;
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(spikeSize, 0)));
    
    const crystalPositions = [
      [1, 0.80, 0.40, 0.30],
      [2, -0.75, -0.50, 0.35],
      [3, 0.20, -0.85, -0.30],
      [4, -0.10, 0.70, -0.65]
    ];

    for (const [idx, px, py, pz] of crystalPositions) {
      const crystal = makeMesh(`boulder_rune_crystal_${idx}`, crystalGeo, matRune, false);
      crystal.position.set(px * L.radius, py * L.radius, pz * L.radius);
      crystal.rotation.set(0.4 * idx, 0.8 * idx, -0.3 * idx);
      rollOffset.add(crystal);
    }
    crystalGeo.dispose();
  }

  // Ancient warning rune painted decal onto the mossy side of the boulder
  const matRuneDecal = makeCanvasDecal('mat_boulder_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = runeHex;
    ctx2d.font = 'bold 36px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('X', w * 0.5, h * 0.5, w * 0.6);
  }, { width: 128, height: 128, transparent: true, roughness: 0.90, metalness: 0.1 });

  mountSurfaceDecal('boulder_danger_crest', mossShield, matRuneDecal, [0.35 * S, 0.35 * S], {
    face: '+z',
    offsetUV: [0.05 * S, 0.05 * S],
    surfaceOffset: 0.005 * S,
    parent: rollOffset
  });

  addSocket('impact_socket', animGroup, [0, -L.radius, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('trail_vfx', rollOffset, [0, 0, -L.radius * 0.95], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_boulder_body',
    type: 'sphere',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}