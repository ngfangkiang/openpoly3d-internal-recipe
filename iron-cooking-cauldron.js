// Asset: iron_cooking_cauldron | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted hollow cast-iron cooking cauldron with hinged domed lid, swinging bail handle,
// simmering stew, hanging wooden ladle, and optional cobblestone campfire ring.

export const meta = {
  id: 'iron_cooking_cauldron',
  name: 'Iron Cooking Cauldron',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'cooking', 'cauldron', 'campfire', 'iron', 'stew', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of simmering broth surface for steam VFX or floating ingredient pickups',
    top_stack: 'Apex of domed cauldron lid for stacking small props or bowls',
    slot_1: 'Side forged rim hook for hanging cooking utensils or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron',
      options: ['cast_iron', 'copper_kettle', 'alchemist_brew']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cauldronRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasFirepitRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Campfire Cast-Iron Cauldron',
      values: { colorway: 'cast_iron', accentColor: '', cauldronRadius: 0.36, hasFirepitRing: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Copper Kettle',
      values: { colorway: 'copper_kettle', accentColor: '', cauldronRadius: 0.28, hasFirepitRing: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Feast Cauldron',
      values: { colorway: 'cast_iron', accentColor: '', cauldronRadius: 0.46, hasFirepitRing: true, openAmount: 0.65, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Moonlit Alchemist Brew',
      values: { colorway: 'alchemist_brew', accentColor: '#00E5FF', cauldronRadius: 0.38, hasFirepitRing: true, openAmount: 0.50, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Hearth Copper Pot',
      values: { colorway: 'copper_kettle', accentColor: '#FF9E2C', cauldronRadius: 0.42, hasFirepitRing: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_camp_tripod',
    'stacked_firewood_bundle',
    'camp_soup_bowl_set',
    'iron_camping_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron', 'copper_kettle', 'alchemist_brew'], 'cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronRadius = clamp(options.cauldronRadius, 0.28, 0.46, 0.36);
  const hasFirepitRing = options.hasFirepitRing !== undefined ? Boolean(options.hasFirepitRing) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cauldronRadius, hasFirepitRing, openAmount, nightMode, scale: scaleVal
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
    cast_iron:      { iron: '#3A404A', brass: '#D4A24C', wood: '#8A5A34', stone: '#78808C', broth: '#D4832A', veggie: '#58A642', ember: '#FF7A1A' },
    copper_kettle:  { iron: '#A85F3C', brass: '#E2B862', wood: '#7D4E2B', stone: '#868078', broth: '#E5B85C', veggie: '#D95D2B', ember: '#FF8C24' },
    alchemist_brew: { iron: '#2F3440', brass: '#C79B45', wood: '#65452D', stone: '#68707D', broth: '#24C89E', veggie: '#9E5CE6', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron;
  const emberHex = resolveHex(accentColor, pal.ember);
  const brothHex = accentColor ? resolveHex(accentColor, pal.broth) : pal.broth;

  const S = scaleVal;
  const rBelly = cauldronRadius * S;
  const rRim = rBelly * 0.84;
  const rMouth = rRim * 0.86;
  const legH = 0.165 * S;
  const potBottomY = legH;
  const potH = rBelly * 1.46;
  const rimY = potBottomY + potH;
  const bellyCenterY = potBottomY + potH * 0.44;
  const wallThick = 0.025 * S;
  const brothY = rimY - 0.068 * S;
  const lidDomeH = rRim * 0.42;
  const lidHingeY = rimY + 0.006 * S;
  const lidHingeZ = -(rRim * 1.03);
  const rFoot = rBelly * 0.68;
  const rRing = rBelly * 1.24;
  const rBail = rRim * 1.15;

  const L = strictLayout({
    S, rBelly, rRim, rMouth, legH, potBottomY, potH, rimY, bellyCenterY,
    wallThick, brothY, lidDomeH, lidHingeY, lidHingeZ, rFoot, rRing, rBail,
    hasFirepitRing
  });

  const matIron = makeMat('mat_cauldron_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_cauldron_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_cauldron_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matChar = makeMat('mat_cauldron_char', 'secondary_trim', {
    color: '#2B2624',
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matStone = makeMat('mat_cauldron_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matVeggie = makeMat('mat_cauldron_veggie', 'organic_skin', {
    color: pal.veggie,
    roughness: 0.48,
    metalness: 0.02
  });
  const matBroth = makeMat('mat_cauldron_broth', 'emissive_core', {
    color: brothHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: brothHex,
    emissiveIntensity: nightMode ? 0.92 : 0.14,
    dayEmissive: brothHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: brothHex,
    nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_cauldron_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.82,
    metalness: 0.02,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    const bHex = applied.accentColor ? rHex(applied.accentColor, p.broth) : p.broth;
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_cauldron_brass) matByName.mat_cauldron_brass.color.set(p.brass);
    if (matByName.mat_cauldron_wood) matByName.mat_cauldron_wood.color.set(p.wood);
    if (matByName.mat_cauldron_stone) matByName.mat_cauldron_stone.color.set(p.stone);
    if (matByName.mat_cauldron_veggie) matByName.mat_cauldron_veggie.color.set(p.veggie);
    if (matByName.mat_cauldron_broth) {
      matByName.mat_cauldron_broth.color.set(bHex);
      setDayEmissive(matByName.mat_cauldron_broth, bHex, 0.14);
      setNightEmissive(matByName.mat_cauldron_broth, bHex, 0.92);
    }
    if (matByName.mat_cauldron_ember) {
      matByName.mat_cauldron_ember.color.set(eHex);
      setDayEmissive(matByName.mat_cauldron_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_cauldron_ember, eHex, 1.55);
    }
  });

  const potSeg = lodSeg(24, 16);
  const vesselProfile = [
    [0, L.potBottomY],
    [L.rBelly * 0.44, L.potBottomY + L.potH * 0.03],
    [L.rBelly * 0.80, L.potBottomY + L.potH * 0.16],
    [L.rBelly, L.bellyCenterY],
    [L.rBelly * 0.97, L.potBottomY + L.potH * 0.68],
    [L.rRim * 0.92, L.rimY - 0.055 * S],
    [L.rRim * 1.05, L.rimY - 0.020 * S],
    [L.rRim * 1.04, L.rimY],
    [L.rMouth + 0.008 * S, L.rimY],
    [L.rMouth, L.rimY - 0.025 * S],
    [L.rBelly - L.wallThick, L.bellyCenterY],
    [L.rBelly * 0.72 - L.wallThick, L.potBottomY + L.potH * 0.17],
    [0, L.potBottomY + L.wallThick * 1.4]
  ];
  const vesselGeo = makeLatheProfile(vesselProfile, potSeg, null, 42);
  const vesselMesh = markNamedPart(makeMesh('cauldron_vessel', vesselGeo, matIron));
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  const bandY0 = L.bellyCenterY - 0.022 * S;
  const bandY1 = L.bellyCenterY + 0.048 * S;
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBelly - 0.004 * S, bandY0],
    [L.rBelly + 0.015 * S, bandY0 + 0.008 * S],
    [L.rBelly + 0.015 * S, bandY1 - 0.008 * S],
    [L.rBelly - 0.004 * S, bandY1]
  ], potSeg, null, 35));
  const bandMesh = markNamedPart(makeMesh('cauldron_belly_band', bandGeo, matBrass));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const rivetCount = 12;
  for (let i = 0; i < rivetCount; i++) {
    const ang = (i / rivetCount) * Math.PI * 2 + Math.PI / rivetCount;
    const rv = makeMesh(`cauldron_band_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(
      Math.sin(ang) * (L.rBelly + 0.016 * S),
      L.bellyCenterY + 0.013 * S,
      Math.cos(ang) * (L.rBelly + 0.016 * S)
    );
    animGroup.add(rv);
  }

  const plaqueR = 0.068 * S;
  const plaquePts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    plaquePts.push([Math.cos(a) * plaqueR, Math.sin(a) * plaqueR]);
  }
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.018 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const plaqueMesh = markNamedPart(makeMesh('cauldron_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.bellyCenterY + 0.014 * S, L.rBelly + 0.014 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_cauldron_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2A221C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E4B85C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.28);
    ctx2d.quadraticCurveTo(cx + w * 0.22, cy, cx, cy + h * 0.24);
    ctx2d.quadraticCurveTo(cx - w * 0.22, cy, cx, cy - h * 0.28);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF3C4';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.12);
    ctx2d.quadraticCurveTo(cx + w * 0.10, cy + h * 0.04, cx, cy + h * 0.16);
    ctx2d.quadraticCurveTo(cx - w * 0.10, cy + h * 0.04, cx, cy - h * 0.12);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('cauldron_front_crest', plaqueMesh, matCrestDecal, [plaqueR * 1.72, plaqueR * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const legAngles = [Math.PI, Math.PI * 0.32, -Math.PI * 0.32];
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.105 * S, 0.012 * S, 2, 2.35));
  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const legPts = [
      [sx * L.rBelly * 0.50, L.potBottomY + 0.085 * S, sz * L.rBelly * 0.50],
      [sx * L.rBelly * 0.64, L.potBottomY + 0.010 * S, sz * L.rBelly * 0.64],
      [sx * L.rFoot * 1.04, L.legH * 0.45, sz * L.rFoot * 1.04],
      [sx * L.rFoot, 0.022 * S, sz * L.rFoot]
    ];
    const legGeo = makeTaperedTube(legPts, [0.042 * S, 0.036 * S, 0.030 * S, 0.032 * S], lodSeg(10, 8), lodSeg(10, 8));
    const legMesh = markNamedPart(makeMesh(`cauldron_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const footMesh = makeMesh(`cauldron_foot_${i + 1}`, footGeo, matIron);
    footMesh.position.set(sx * L.rFoot, 0.016 * S, sz * L.rFoot);
    footMesh.rotation.y = ang;
    animGroup.add(footMesh);
  }
  footGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.068 * S, 0.012 * S, 2, 2.4));
  const earRingGeo = new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`cauldron_ear_lug_${tag}`, lugGeo, matIron));
    lug.position.set(sx * (L.rRim * 0.99), L.rimY - 0.042 * S, 0);
    animGroup.add(lug);

    const ring = makeMesh(`cauldron_ear_ring_${tag}`, earRingGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.rRim * 1.05), L.rimY - 0.022 * S, 0);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  earRingGeo.dispose();

  const bailPivot = markNamedPart(mountPivotAtLocal('bail_pivot', animGroup, [0, L.rimY - 0.022 * S, 0], {
    role: 'bail_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 85] },
    defaultOpenRatio: 0.72
  }));
  const bailOffset = makeOffsetGroup(bailPivot, 'bail_rest_offset', { rot: [1.18, 0, 0] });

  const bailPts = [];
  const bailSteps = 12;
  for (let i = 0; i <= bailSteps; i++) {
    const u = i / bailSteps;
    const th = u * Math.PI;
    bailPts.push([
      Math.cos(th) * (L.rRim * 1.06),
      Math.sin(th) * (L.rBail * 0.88),
      0
    ]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.012 * S, lodSeg(18, 12), 8);
  const bailMesh = markNamedPart(makeMesh('cauldron_bail_arch', bailGeo, matIron));
  bailOffset.add(bailMesh);
  bailGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.075 * S],
    [0.020 * S, -0.068 * S],
    [0.026 * S, 0],
    [0.020 * S, 0.068 * S],
    [0, 0.075 * S]
  ], 12));
  const gripMesh = makeMesh('cauldron_bail_grip', gripGeo, matWood);
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, L.rBail * 0.88, 0);
  bailOffset.add(gripMesh);
  gripGeo.dispose();

  const rBroth = L.rMouth * 0.99;
  const brothGeo = makeLatheProfile([
    [0, L.brothY - 0.022 * S],
    [rBroth, L.brothY - 0.022 * S],
    [rBroth, L.brothY],
    [rBroth * 0.58, L.brothY + 0.008 * S],
    [0, L.brothY + 0.004 * S]
  ], potSeg);
  const brothMesh = markNamedPart(makeMesh('cauldron_broth_surface', brothGeo, matBroth, false));
  animGroup.add(brothMesh);
  brothGeo.dispose();

  const bubbleCoords = [
    [-0.10, 0.06, 0.032], [0.09, -0.05, 0.028], [0.02, 0.11, 0.024],
    [-0.06, -0.10, 0.022], [0.13, 0.04, 0.020], [-0.13, -0.02, 0.018], [0.0, 0.01, 0.026]
  ];
  for (let i = 0; i < bubbleCoords.length; i++) {
    const [bx, bz, br] = bubbleCoords[i];
    const bGeo = makeSmoothBlob(br * (L.rMouth / 0.26), { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.5, scaleY: 0.72, seed: 10 + i });
    const bubble = makeMesh(`cauldron_bubble_${i + 1}`, bGeo, matBroth, false);
    bubble.position.set(bx * (L.rMouth / 0.26), L.brothY + 0.006 * S, bz * (L.rMouth / 0.26));
    animGroup.add(bubble);
    bGeo.dispose();
  }

  const chunkCoords = [
    [-0.08, -0.04, 0.034, 0.2], [0.07, 0.08, 0.030, 1.1], [-0.02, 0.09, 0.028, 2.0],
    [0.10, -0.09, 0.032, 0.7], [-0.11, 0.05, 0.026, 1.6]
  ];
  for (let i = 0; i < chunkCoords.length; i++) {
    const [cx, cz, cr, rotY] = chunkCoords[i];
    const cGeo = makeFaceted(makeSmoothBlob(cr * (L.rMouth / 0.26), {
      wSeg: 7, hSeg: 5, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.95, seed: 30 + i
    }));
    const chunk = makeMesh(`cauldron_stew_chunk_${i + 1}`, cGeo, matVeggie, false);
    chunk.position.set(cx * (L.rMouth / 0.26), L.brothY + 0.004 * S, cz * (L.rMouth / 0.26));
    chunk.rotation.set(0.18, rotY, -0.12);
    animGroup.add(chunk);
    cGeo.dispose();
  }

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.052 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`cauldron_hinge_base_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
    strap.position.set(sx * 0.048 * S, L.rimY - 0.014 * S, L.lidHingeZ + 0.008 * S);
    animGroup.add(strap);
  }
  hingeKnuckleGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.074 * S], [0.013 * S, -0.074 * S], [0.013 * S, 0.074 * S], [0, 0.074 * S]
  ], 10);
  const hingePin = makeMesh('cauldron_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidGeo = makeLatheProfile([
    [0, L.lidDomeH - 0.022 * S],
    [L.rRim * 0.45, L.lidDomeH * 0.72],
    [L.rMouth * 0.90, 0.010 * S],
    [L.rRim * 1.03, -0.008 * S],
    [L.rRim * 1.04, 0.014 * S],
    [L.rRim * 0.94, 0.032 * S],
    [L.rRim * 0.62, L.lidDomeH * 0.84],
    [L.rRim * 0.24, L.lidDomeH * 0.98],
    [0, L.lidDomeH]
  ], potSeg, null, 38);
  const lidMesh = markNamedPart(makeMesh('cauldron_lid', lidGeo, matIron));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidDomeH - 0.008 * S],
    [L.rRim * 0.30, L.lidDomeH - 0.008 * S],
    [L.rRim * 0.27, L.lidDomeH + 0.014 * S],
    [0, L.lidDomeH + 0.014 * S]
  ], 16));
  const lidCollar = makeMesh('cauldron_lid_collar', lidCollarGeo, matBrass);
  lidCollar.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidCollar);
  lidCollarGeo.dispose();

  const lidHandlePts = [
    [-0.056 * S, L.lidDomeH + 0.004 * S, lidCenterZ],
    [-0.048 * S, L.lidDomeH + 0.058 * S, lidCenterZ],
    [0, L.lidDomeH + 0.072 * S, lidCenterZ],
    [0.048 * S, L.lidDomeH + 0.058 * S, lidCenterZ],
    [0.056 * S, L.lidDomeH + 0.004 * S, lidCenterZ]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, [0.012 * S, 0.014 * S, 0.016 * S, 0.014 * S, 0.012 * S], 12, 8);
  const lidHandle = markNamedPart(makeMesh('cauldron_lid_handle', lidHandleGeo, matBrass));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.022 * S, 0.046 * S, 0.007 * S, 1, 2.8));
  const lidTab = markNamedPart(makeMesh('cauldron_lid_lip_tab', lidTabGeo, matBrass));
  lidTab.position.set(0, 0.012 * S, lidCenterZ + L.rRim * 1.03);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const lr = makeMesh(`cauldron_lid_rivet_${i + 1}`, rivetGeo, matBrass);
    lr.position.set(
      Math.sin(a) * (L.rRim * 0.92),
      0.036 * S,
      lidCenterZ + Math.cos(a) * (L.rRim * 0.92)
    );
    lidOffset.add(lr);
  }
  rivetGeo.dispose();

  const hookX = L.rRim * 1.07;
  const hookY = L.rimY - 0.026 * S;
  const hookZ = 0.068 * S;
  const hookGeo = makeTaperedTube([
    [L.rRim * 0.96, hookY + 0.010 * S, hookZ],
    [hookX + 0.018 * S, hookY + 0.012 * S, hookZ],
    [hookX + 0.034 * S, hookY - 0.014 * S, hookZ],
    [hookX + 0.016 * S, hookY - 0.032 * S, hookZ]
  ], 0.009 * S, 10, 6);
  const hookMesh = markNamedPart(makeMesh('cauldron_ladle_hook', hookGeo, matBrass));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const ladleLen = Math.min(L.potH * 0.78, L.rimY - 0.14 * S);
  const ladleTopX = hookX + 0.024 * S;
  const ladleTopY = hookY - 0.024 * S;
  const ladleBotX = L.rBelly + 0.075 * S;
  const ladleBotY = ladleTopY - ladleLen;
  const ladleHandleGeo = makeTaperedTube([
    [ladleTopX - 0.012 * S, ladleTopY + 0.024 * S, hookZ],
    [ladleTopX, ladleTopY, hookZ],
    [(ladleTopX + ladleBotX) * 0.5, (ladleTopY + ladleBotY) * 0.5, hookZ + 0.008 * S],
    [ladleBotX, ladleBotY + 0.025 * S, hookZ + 0.014 * S]
  ], [0.011 * S, 0.013 * S, 0.012 * S, 0.015 * S], 10, 8);
  const ladleHandle = markNamedPart(makeMesh('cauldron_ladle_handle', ladleHandleGeo, matWood));
  animGroup.add(ladleHandle);
  ladleHandleGeo.dispose();

  const rLadle = 0.056 * S;
  const ladleBowlGeo = makeLatheProfile([
    [0, -rLadle * 0.65],
    [rLadle * 0.78, -rLadle * 0.48],
    [rLadle, 0],
    [rLadle * 0.84, 0],
    [rLadle * 0.62, -rLadle * 0.36],
    [0, -rLadle * 0.48]
  ], 14);
  const ladleBowl = makeMesh('cauldron_ladle_bowl', ladleBowlGeo, matWood);
  ladleBowl.position.set(ladleBotX, ladleBotY + 0.012 * S, hookZ + 0.014 * S);
  ladleBowl.rotation.z = -0.35;
  animGroup.add(ladleBowl);
  ladleBowlGeo.dispose();

  if (L.hasFirepitRing) {
    const emberMoundGeo = makeSmoothBlob(L.rBelly * 0.54, {
      wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.05, scaleY: 0.24, scaleZ: 1.05, seed: 42
    });
    const emberMound = markNamedPart(makeMesh('firepit_ember_bed', emberMoundGeo, matEmber, false));
    emberMound.position.set(0, 0.028 * S, 0);
    animGroup.add(emberMound);
    emberMoundGeo.dispose();

    for (let i = 0; i < 6; i++) {
      const ea = (i / 6) * Math.PI * 2 + 0.3;
      const er = L.rBelly * (0.18 + 0.22 * rand());
      const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry((0.028 + 0.012 * rand()) * S, 0)));
      const coal = makeMesh(`firepit_coal_${i + 1}`, coalGeo, matEmber, false);
      coal.position.set(Math.sin(ea) * er, 0.042 * S, Math.cos(ea) * er);
      coal.rotation.set(rand() * 2, rand() * 2, rand() * 2);
      animGroup.add(coal);
      coalGeo.dispose();
    }

    const logAngles = [0.22, 1.78, 3.36, 4.92];
    const logLen = L.rBelly * 0.88;
    const logGeo = makeRoundedBox(0.068 * S, 0.058 * S, logLen, 0.018 * S, 2, 2.2);
    const tipGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.095 * S, 0.016 * S, 1, 2.4);
    for (let i = 0; i < logAngles.length; i++) {
      const la = logAngles[i];
      const lx = Math.sin(la) * (logLen * 0.42);
      const lz = Math.cos(la) * (logLen * 0.42);
      const log = makeMesh(`firepit_log_${i + 1}`, logGeo, matWood);
      log.position.set(lx, 0.032 * S, lz);
      log.rotation.set((rand() - 0.5) * 0.06, la, (rand() - 0.5) * 0.06);
      animGroup.add(log);

      const tip = makeMesh(`firepit_log_char_${i + 1}`, tipGeo, matChar);
      tip.position.set(Math.sin(la) * (0.065 * S), 0.035 * S, Math.cos(la) * (0.065 * S));
      tip.rotation.y = la;
      animGroup.add(tip);
    }
    logGeo.dispose();
    tipGeo.dispose();

    const stoneCount = 11;
    for (let i = 0; i < stoneCount; i++) {
      const sa = (i / stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
      const rStone = (0.088 + 0.018 * rand()) * S;
      const stoneH = (0.072 + 0.016 * rand()) * S;
      const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.18, scaleY: stoneH / rStone, scaleZ: 0.92, seed: 80 + i
      })));
      const stone = makeMesh(`firepit_stone_${i + 1}`, sGeo, matStone);
      stone.position.set(
        Math.sin(sa) * L.rRing,
        stoneH * 0.52,
        Math.cos(sa) * L.rRing
      );
      stone.rotation.set((rand() - 0.5) * 0.07, sa + (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.07);
      animGroup.add(stone);
      sGeo.dispose();
    }
  }

  addSocket('interior_socket', animGroup, [0, L.brothY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.076 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [hookX + 0.025 * S, hookY - 0.02 * S, hookZ], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_cauldron_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_cauldron_lid',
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