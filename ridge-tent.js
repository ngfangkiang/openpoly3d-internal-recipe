// Asset: ridge_tent | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy vinyl_chibi A-frame canvas ridge tent with articulated front flaps, sleeping gear, guy-lines, and brass camp lantern.

export const meta = {
  id: 'ridge_tent',
  name: 'Canvas Ridge Tent',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'shelter_camp', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['camping', 'tent', 'ridge_tent', 'outdoor', 'canvas', 'shelter', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside tent floor cavity for placing backpacks, supplies, or bedrolls',
    top_stack: 'Top ridge spine anchor for flags, pennants, or status signifiers',
    slot_1: 'Front campsite threshold spot for lanterns, campfires, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_canvas',
      options: ['ranger_canvas', 'alpine_ochre', 'crimson_scout']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tentLength: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.95,
      max: 2.85,
      step: 0.15
    },
    hasCampGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Canvas Camp',
      values: { colorway: 'ranger_canvas', accentColor: '', tentLength: 2.35, hasCampGear: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Bivouac',
      values: { colorway: 'ranger_canvas', accentColor: '', tentLength: 1.95, hasCampGear: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Expedition Tent',
      values: { colorway: 'alpine_ochre', accentColor: '', tentLength: 2.85, hasCampGear: true, openAmount: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern Lit Scout Camp',
      values: { colorway: 'crimson_scout', accentColor: '#FF9E2C', tentLength: 2.50, hasCampGear: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ochre Shelter Bare',
      values: { colorway: 'alpine_ochre', accentColor: '#3B8C5A', tentLength: 2.20, hasCampGear: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'campfire_stone_ring',
    'canvas_sleeping_roll',
    'brass_camp_lantern',
    'wooden_folding_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_canvas', 'alpine_ochre', 'crimson_scout'], 'ranger_canvas');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tentLength = clamp(options.tentLength, 1.95, 2.85, 2.35);
  const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tentLength, hasCampGear, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    ranger_canvas: {
      canvas: '#467A57', canvasAlt: '#EDE2CB', trim: '#6B4426',
      ground: '#3E4642', wood: '#9A693C', bedding: '#C95A42', glow: '#FF9E2C'
    },
    alpine_ochre: {
      canvas: '#D99B3D', canvasAlt: '#F4EBDC', trim: '#5C3A21',
      ground: '#43494F', wood: '#8B5A32', bedding: '#36688D', glow: '#FFAE38'
    },
    crimson_scout: {
      canvas: '#B8424B', canvasAlt: '#F2E7D5', trim: '#5A3622',
      ground: '#3A3E46', wood: '#916038', bedding: '#427A5B', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_canvas;
  const glowHex = resolveHex(accentColor, pal.glow);

  const tentW = 1.84 * S;
  const tentL = tentLength * S;
  const floorH = 0.055 * S;
  const wallH = 0.34 * S;
  const wallThick = 0.048 * S;
  const eaveY = floorH + wallH - 0.015 * S;
  const roofW = tentW + 0.24 * S;
  const roofD = tentL + 0.22 * S;
  const pitchH = 1.18 * S;
  const roofThick = 0.052 * S;
  const roofSag = 0.042 * S;
  const ridgeTopY = eaveY + pitchH + roofThick * 0.65;
  const frontZ = tentL * 0.5 - 0.03 * S;
  const rearZ = -(tentL * 0.5 - 0.03 * S);
  const flapHalfSpan = tentW * 0.5 - wallThick * 0.45;
  const rPole = 0.036 * S;
  const rStake = 0.024 * S;
  const rLantern = 0.085 * S;
  const rStump = 0.16 * S;
  const rMug = 0.044 * S;

  const L = strictLayout({
    S, tentW, tentL, floorH, wallH, wallThick, eaveY,
    roofW, roofD, pitchH, roofThick, roofSag, ridgeTopY,
    frontZ, rearZ, flapHalfSpan, rPole, rStake, rLantern, rStump, rMug
  });

  const matCanvas = makeMat('mat_tent_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matCanvasAlt = makeMat('mat_tent_canvas_alt', 'cloth_accent', {
    color: pal.canvasAlt, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_tent_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matGround = makeMat('mat_tent_ground', 'primary_surface', {
    color: pal.ground, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matWood = makeMat('mat_tent_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_tent_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRope = makeMat('mat_tent_rope', 'cloth_accent', {
    color: '#D8C49B', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBedding = makeMat('mat_tent_bedding', 'cloth_accent', {
    color: pal.bedding, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
  });
  const matGlass = makeMat('mat_tent_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
  });
  const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_canvas;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
    if (matByName.mat_tent_canvas_alt) matByName.mat_tent_canvas_alt.color.set(p.canvasAlt);
    if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
    if (matByName.mat_tent_ground) matByName.mat_tent_ground.color.set(p.ground);
    if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
    if (matByName.mat_tent_bedding) matByName.mat_tent_bedding.color.set(p.bedding);
    if (matByName.mat_tent_glow) {
      matByName.mat_tent_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tent_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_tent_glow, gHex, 1.65);
    }
  });

  const groundsheet = markNamedPart(makeMesh(
    'tent_groundsheet',
    makeRoundedBox(L.tentW + 0.06 * S, L.floorH, L.tentL + 0.08 * S, 0.022 * S, 2, 2.4),
    matGround
  ));
  groundsheet.position.set(0, L.floorH * 0.5, 0);
  animGroup.add(groundsheet);

  const kneeWallGeo = makeRoundedBox(L.wallThick, L.wallH, L.tentL - 0.04 * S, 0.016 * S, 2, 2.4);
  const kneeWallL = markNamedPart(makeMesh('tent_knee_wall_l', kneeWallGeo, matCanvas));
  kneeWallL.position.set(L.tentW * 0.5 - L.wallThick * 0.5, L.floorH + L.wallH * 0.5 - 0.008 * S, 0);
  kneeWallL.userData.aoOccluder = false;
  const kneeWallR = markNamedPart(makeMesh('tent_knee_wall_r', kneeWallGeo, matCanvas));
  kneeWallR.position.set(-(L.tentW * 0.5 - L.wallThick * 0.5), L.floorH + L.wallH * 0.5 - 0.008 * S, 0);
  kneeWallR.userData.aoOccluder = false;
  animGroup.add(kneeWallL, kneeWallR);
  kneeWallGeo.dispose();

  const canopyRoof = markNamedPart(makeMesh(
    'tent_canopy_roof',
    makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' }),
    matCanvas
  ));
  canopyRoof.position.set(0, L.eaveY, 0);
  canopyRoof.userData.aoOccluder = false;
  animGroup.add(canopyRoof);

  const ridgeCap = markNamedPart(makeMesh(
    'tent_ridge_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.065 * S, L.roofD + 0.04 * S, 0.024 * S, 2, 2.4)),
    matTrim
  ));
  ridgeCap.position.set(0, L.ridgeTopY + 0.01 * S, 0);
  animGroup.add(ridgeCap);

  const stripeGeo = makeRoundedBox(0.036 * S, 0.09 * S, L.roofD - 0.04 * S, 0.012 * S, 2, 2.4);
  for (const sgn of [-1, 1]) {
    const valance = makeMesh(`tent_eave_valance_${sgn > 0 ? 'l' : 'r'}`, stripeGeo, matCanvasAlt);
    valance.position.set(sgn * (L.roofW * 0.5 - 0.01 * S), L.eaveY - 0.02 * S, 0);
    valance.rotation.z = sgn * 0.14;
    animGroup.add(valance);
  }
  stripeGeo.dispose();

  const seamBandGeo = makeFlaredRoof(L.roofW + 0.018 * S, L.pitchH + 0.012 * S, 0.095 * S, 0.024 * S, L.roofSag, { ridgeAxis: 'z' });
  for (const [si, sz] of [[1, -L.tentL * 0.24], [2, L.tentL * 0.24]]) {
    const band = makeMesh(`tent_roof_seam_${si}`, seamBandGeo, matCanvasAlt);
    band.position.set(0, L.eaveY + 0.016 * S, sz);
    animGroup.add(band);
  }
  seamBandGeo.dispose();

  const halfGableX = L.tentW * 0.5 - 0.02 * S;
  const rearPts = [[-halfGableX, 0], [-halfGableX, L.wallH - 0.01 * S]];
  for (let k = 0; k <= 8; k++) {
    const gx = -halfGableX + (k / 8) * halfGableX * 2;
    const gy = L.wallH - 0.015 * S + evalFlaredRoofY(gx, L.rearZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'z') + 0.028 * S;
    rearPts.push([gx, gy]);
  }
  rearPts.push([halfGableX, L.wallH - 0.01 * S], [halfGableX, 0]);
  const rearGableGeo = makeBeveledExtrude(rearPts, 0.046 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.016 * S });
  const rearGable = markNamedPart(makeMesh('tent_rear_gable', rearGableGeo, matCanvasAlt));
  rearGable.position.set(0, L.floorH - 0.008 * S, L.rearZ);
  rearGable.userData.aoOccluder = false;
  animGroup.add(rearGable);
  rearGableGeo.dispose();

  const rearVent = markNamedPart(makeMesh(
    'tent_rear_vent_window',
    makeRecessedPanel(0.46 * S, 0.34 * S, 0.06 * S, 0.05 * S, 0.036 * S, 0.012 * S, { upAxis: '-z' }),
    matTrim
  ));
  rearVent.position.set(0, L.floorH + 0.62 * S, L.rearZ - 0.032 * S);
  animGroup.add(rearVent);

  const rearVentHood = makeMesh(
    'tent_rear_vent_hood',
    makeRoundedBox(0.54 * S, 0.034 * S, 0.20 * S, 0.012 * S, 2, 2.4),
    matCanvas
  );
  rearVentHood.position.set(0, L.floorH + 0.81 * S, L.rearZ - 0.10 * S);
  rearVentHood.rotation.x = -0.38;
  animGroup.add(rearVentHood);

  const crestMat = makeCanvasDecal('mat_tent_scout_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B6E4C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2E7D5';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.72, h * 0.62);
    ctx2d.lineTo(w * 0.28, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP', w * 0.5, h * 0.74, w * 0.56);
  }, { width: 256, height: 256, roughness: 0.62, metalness: 0.05, clipCircle: true });
  mountSurfaceDecal('tent_rear_crest_patch', rearGable, crestMat, [0.24 * S, 0.24 * S], {
    face: '-z', shape: 'circle', offsetUV: [0, 0.34 * S], surfaceOffset: 0.008 * S, parent: animGroup
  });

  const poleH = L.ridgeTopY + 0.12 * S;
  const poleGeo = makeLatheProfile([
    [0, 0], [L.rPole * 1.15, 0], [L.rPole * 1.15, 0.06 * S], [L.rPole, 0.08 * S],
    [L.rPole * 0.92, poleH - 0.08 * S], [L.rPole * 1.08, poleH - 0.04 * S], [0, poleH]
  ], 12);
  const finialGeo = makeLatheProfile([
    [0, 0], [L.rPole * 1.25, 0], [L.rPole * 1.32, 0.045 * S], [L.rPole * 0.85, 0.095 * S], [0, 0.125 * S]
  ], 12);

  for (const [tag, pz] of [['front', L.frontZ + 0.04 * S], ['rear', L.rearZ - 0.04 * S]]) {
    const pole = markNamedPart(makeMesh(`tent_pole_${tag}`, poleGeo, matWood));
    pole.position.set(0, 0.005 * S, pz);
    const finial = makeMesh(`tent_pole_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(0, poleH - 0.015 * S, pz);
    const ferrule = makeMesh(`tent_pole_ferrule_${tag}`, new THREE.CylinderGeometry(L.rPole * 1.22, L.rPole * 1.26, 0.09 * S, 10), matBrass);
    ferrule.position.set(0, 0.05 * S, pz);
    animGroup.add(pole, finial, ferrule);
  }
  poleGeo.dispose(); finialGeo.dispose();

  makeStrutBetween(
    'tent_ridge_pole',
    [0, L.eaveY + L.pitchH - 0.05 * S, L.rearZ - 0.03 * S],
    [0, L.eaveY + L.pitchH - 0.05 * S, L.frontZ + 0.03 * S],
    L.rPole * 0.82,
    matWood,
    { parent: animGroup, embed: 0.02 * S }
  );

  const buildFlapGeo = (sgn) => {
    const span = L.flapHalfSpan - 0.012 * S;
    const pts = [[0, 0], [0, L.wallH - 0.01 * S]];
    for (let k = 0; k <= 6; k++) {
      const t = k / 6;
      const localX = -sgn * t * span;
      const worldX = sgn * L.flapHalfSpan + localX;
      const gy = L.wallH - 0.015 * S + evalFlaredRoofY(worldX, L.frontZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'z') + 0.012 * S;
      pts.push([localX, gy]);
    }
    pts.push([-sgn * span, 0]);
    return makeBeveledExtrude(pts, 0.032 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S });
  };

  const flapLGeo = buildFlapGeo(1);
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.flapHalfSpan, L.floorH - 0.005 * S, L.frontZ], {
    role: 'tent_flap_left',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 130] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, openAmount * 2.10, 0] });
  const flapLMesh = markNamedPart(makeMesh('tent_flap_l', flapLGeo, matCanvasAlt));
  flapLMesh.userData.aoOccluder = false;
  doorLOffset.add(flapLMesh);
  const tieL = makeMesh('tent_flap_tie_l', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.045 * S, 0.055 * S, 0.012 * S, 1, 2.5)), matTrim);
  tieL.position.set(-L.flapHalfSpan * 0.42, 0.46 * S, 0.018 * S);
  doorLOffset.add(tieL);
  flapLGeo.dispose();

  const flapRGeo = buildFlapGeo(-1);
  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.flapHalfSpan, L.floorH - 0.005 * S, L.frontZ], {
    role: 'tent_flap_right',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-130, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -openAmount * 2.10, 0] });
  const flapRMesh = markNamedPart(makeMesh('tent_flap_r', flapRGeo, matCanvasAlt));
  flapRMesh.userData.aoOccluder = false;
  doorROffset.add(flapRMesh);
  const tieR = makeMesh('tent_flap_tie_r', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.045 * S, 0.055 * S, 0.012 * S, 1, 2.5)), matTrim);
  tieR.position.set(L.flapHalfSpan * 0.42, 0.46 * S, 0.018 * S);
  doorROffset.add(tieR);
  flapRGeo.dispose();

  const sleepPad = markNamedPart(makeMesh(
    'tent_sleeping_pad',
    makeRoundedBox(0.76 * S, 0.085 * S, Math.min(1.62 * S, L.tentL - 0.36 * S), 0.032 * S, 2, 2.3),
    matBedding
  ));
  sleepPad.position.set(0.28 * S, L.floorH + 0.042 * S, -0.08 * S);
  sleepPad.userData.aoOccluder = false;
  animGroup.add(sleepPad);

  const pillow = makeMesh(
    'tent_pillow',
    makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.45, scaleY: 0.48, scaleZ: 0.85, seed: 5 }),
    matCanvasAlt
  );
  pillow.position.set(0.28 * S, L.floorH + 0.13 * S, -L.tentL * 0.28);
  animGroup.add(pillow);

  const blanketRollGeo = makeLatheProfile([
    [0, -0.34 * S], [0.11 * S, -0.34 * S], [0.125 * S, -0.18 * S],
    [0.125 * S, 0.18 * S], [0.11 * S, 0.34 * S], [0, 0.34 * S]
  ], 14);
  const blanketRoll = makeMesh('tent_blanket_roll', blanketRollGeo, matCanvas);
  blanketRoll.rotation.z = Math.PI * 0.5;
  blanketRoll.position.set(0.28 * S, L.floorH + 0.16 * S, 0.26 * S);
  animGroup.add(blanketRoll);
  blanketRollGeo.dispose();

  const entryMat = makeMesh(
    'tent_entry_mat',
    makeRoundedBox(0.78 * S, 0.024 * S, 0.44 * S, 0.010 * S, 1, 2.4),
    matRope
  );
  entryMat.position.set(0, 0.012 * S, L.frontZ + 0.30 * S);
  animGroup.add(entryMat);

  if (hasCampGear) {
    const hookZ = L.frontZ + 0.22 * S;
    const hookY = L.eaveY + L.pitchH - 0.12 * S;
    makeStrutBetween(
      'tent_lantern_bracket',
      [0, hookY + 0.02 * S, L.frontZ + 0.04 * S],
      [0, hookY, hookZ],
      0.014 * S,
      matIron,
      { parent: animGroup, embed: 0.02 * S }
    );
    makeStrutBetween(
      'tent_lantern_bail',
      [0, hookY, hookZ],
      [0, hookY - 0.12 * S, hookZ],
      0.010 * S,
      matBrass,
      { parent: animGroup, embed: 0.012 * S }
    );

    const lanternTopY = hookY - 0.12 * S;
    const lanternCapGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.92, 0.045 * S], [L.rLantern * 0.45, 0.08 * S], [0, 0.095 * S]
    ], 14);
    const lanternCap = markNamedPart(makeMesh('tent_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(0, lanternTopY - 0.08 * S, hookZ);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 1.12, 0.04 * S], [L.rLantern * 0.88, 0.07 * S], [0, 0.07 * S]
    ], 14);
    const lanternBase = makeMesh('tent_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(0, lanternTopY - 0.29 * S, hookZ);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.78, 0], [L.rLantern * 0.86, 0.08 * S], [L.rLantern * 0.78, 0.16 * S], [0, 0.16 * S]
    ], 14);
    const lanternGlass = makeMesh('tent_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(0, lanternTopY - 0.23 * S, hookZ);
    lanternGlassGeo.dispose();

    const lanternCore = markNamedPart(makeMesh(
      'tent_lantern_core',
      makeSmoothBlob(L.rLantern * 0.36, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 3 }),
      matGlow,
      false
    ));
    lanternCore.position.set(0, lanternTopY - 0.15 * S, hookZ);
    animGroup.add(lanternCap, lanternBase, lanternGlass, lanternCore);

    const stakeGeo = makeLatheProfile([
      [0, 0], [L.rStake * 0.55, 0.02 * S], [L.rStake, 0.18 * S], [L.rStake * 1.18, 0.21 * S], [0, 0.23 * S]
    ], 8);
    const grommetGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 6, 10);
    const guyZs = [-L.tentL * 0.40, 0, L.tentL * 0.40];
    for (const sgn of [-1, 1]) {
      for (const [gi, gz] of guyZs.entries()) {
        const eaveX = sgn * (L.roofW * 0.49);
        const stakeX = sgn * (L.roofW * 0.5 + 0.42 * S);
        const grommet = makeMesh(`tent_grommet_${sgn > 0 ? 'l' : 'r'}_${gi + 1}`, grommetGeo, matBrass);
        grommet.position.set(eaveX, L.eaveY + 0.01 * S, gz);
        grommet.rotation.y = Math.PI * 0.5;
        animGroup.add(grommet);

        const stake = makeMesh(`tent_stake_${sgn > 0 ? 'l' : 'r'}_${gi + 1}`, stakeGeo, matWood);
        stake.position.set(stakeX, 0.015 * S, gz);
        stake.rotation.z = -sgn * 0.28;
        animGroup.add(stake);

        makeStrutBetween(
          `tent_guyline_${sgn > 0 ? 'l' : 'r'}_${gi + 1}`,
          [eaveX, L.eaveY + 0.01 * S, gz],
          [stakeX + sgn * 0.04 * S, 0.15 * S, gz],
          0.009 * S,
          matRope,
          { parent: animGroup, embed: 0.012 * S }
        );
      }
    }
    stakeGeo.dispose(); grommetGeo.dispose();

    const stumpX = -(L.roofW * 0.5 + 0.24 * S);
    const stumpZ = -L.tentL * 0.20;
    const stumpGeo = makeLatheProfile([
      [0, 0], [L.rStump * 1.12, 0], [L.rStump * 1.02, 0.08 * S],
      [L.rStump * 0.96, 0.24 * S], [L.rStump * 1.0, 0.28 * S], [0, 0.28 * S]
    ], 12);
    const stump = markNamedPart(makeMesh('camp_stump_stool', stumpGeo, matWood));
    stump.position.set(stumpX, 0, stumpZ);
    animGroup.add(stump);
    stumpGeo.dispose();

    const mugGeo = makeLatheProfile([
      [0, 0], [L.rMug, 0], [L.rMug * 1.04, 0.085 * S], [L.rMug * 0.90, 0.092 * S], [0, 0.084 * S]
    ], 12);
    const mug = makeMesh('camp_enamel_mug', mugGeo, matBedding);
    mug.position.set(stumpX + 0.02 * S, 0.275 * S, stumpZ + 0.02 * S);
    const mugHandle = makeMesh('camp_mug_handle', new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 10), matBrass);
    mugHandle.position.set(stumpX + 0.02 * S + L.rMug, 0.32 * S, stumpZ + 0.02 * S);
    animGroup.add(mug, mugHandle);
    mugGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.floorH + 0.12 * S, -0.08 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.ridgeTopY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 0.02 * S, L.frontZ + 0.42 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([groundsheet, kneeWallL, kneeWallR, rearGable, canopyRoof], {
    name: 'col_ridge_tent_body',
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