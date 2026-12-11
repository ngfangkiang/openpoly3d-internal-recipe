// Asset: skin_drum | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted goblet-barrel hardwood skin drum with stretched rawhide head, zig-zag rope lacing, tuning wedges, and resting mallets.

export const meta = {
  id: 'skin_drum',
  name: 'Skin Drum',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_instrument', 'camp_prop', 'customizable_colorway'],
  sceneTags: ['drum', 'skin_drum', 'percussion', 'camping', 'tribal', 'folk', 'music', 'wood', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of stretched skin drumhead for resting mallets or small camp props',
    slot_1: 'Side carry ring anchor for attaching charms, straps, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'savanna_oak',
      options: ['savanna_oak', 'ceremonial_ebony', 'ember_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.55,
      max: 0.95,
      step: 0.05
    },
    laceCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasDrumsticks: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Savanna Camp Drum',
      values: { colorway: 'savanna_oak', accentColor: '', drumHeight: 0.72, laceCount: 8, hasDrumsticks: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Drum',
      values: { colorway: 'ember_cedar', accentColor: '', drumHeight: 0.55, laceCount: 6, hasDrumsticks: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ceremonial Drum',
      values: { colorway: 'ceremonial_ebony', accentColor: '#FF9E2C', drumHeight: 0.95, laceCount: 12, hasDrumsticks: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Campfire Ritual Drum',
      values: { colorway: 'ceremonial_ebony', accentColor: '#FF9E2C', drumHeight: 0.78, laceCount: 10, hasDrumsticks: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Hand-Beaten Drum',
      values: { colorway: 'ember_cedar', accentColor: '#00E5FF', drumHeight: 0.90, laceCount: 8, hasDrumsticks: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'campfire_log_bench',
    'wooden_travel_lute',
    'tribal_rattle_shaker',
    'camp_lantern_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['savanna_oak', 'ceremonial_ebony', 'ember_cedar'], 'savanna_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeightVal = clamp(options.drumHeight, 0.55, 0.95, 0.72);
  const rawLace = clampInt(options.laceCount, 6, 12, 8);
  const laceCount = rawLace % 2 === 0 ? rawLace : rawLace + 1;
  const hasDrumsticks = options.hasDrumsticks !== undefined ? Boolean(options.hasDrumsticks) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight: drumHeightVal, laceCount, hasDrumsticks, nightMode, scale: scaleVal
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
    savanna_oak:      { wood: '#9C6B3F', woodDark: '#634022', skin: '#E6CFA8', rope: '#C9AE82', leather: '#5A3A22', brass: '#D4A24C', motif: '#8F3224', glow: '#FF9E2C' },
    ceremonial_ebony: { wood: '#4B3A32', woodDark: '#2E231F', skin: '#DFC49B', rope: '#B89E72', leather: '#472B1B', brass: '#E2B34F', motif: '#B8333E', glow: '#FF9E2C' },
    ember_cedar:      { wood: '#8B4A2E', woodDark: '#592C19', skin: '#ECD7B4', rope: '#D1B990', leather: '#4D2F1C', brass: '#C99742', motif: '#2C5E5A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.savanna_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const drumH = drumHeightVal * S;
  const rHead = 0.235 * S;
  const rBelly = 0.272 * S;
  const rWaist = 0.162 * S;
  const rBase = 0.205 * S;
  const rRope = 0.0085 * S;
  const rMallet = 0.026 * S;
  const rStick = 0.0105 * S;
  const headTopY = drumH + 0.012 * S;
  const uUpperHoop = 0.92;
  const uWaistHoop = 0.28;
  const uBellyPeak = 0.62;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, drumH, rHead, rBelly, rWaist, rBase, rRope, rMallet, rStick,
    headTopY, uUpperHoop, uWaistHoop, uBellyPeak, laceCount, smoothK
  });

  const evalBodyRadius = (u) => {
    const t = Math.max(0, Math.min(1, u));
    if (t <= 0.08) {
      const k = t / 0.08;
      return L.rBase * (1.0 - 0.04 * k);
    }
    if (t <= 0.28) {
      const k = (t - 0.08) / 0.20;
      const s = k * k * (3 - 2 * k);
      return L.rBase * 0.96 + (L.rWaist - L.rBase * 0.96) * s;
    }
    if (t <= 0.62) {
      const k = (t - 0.28) / 0.34;
      const s = k * k * (3 - 2 * k);
      return L.rWaist + (L.rBelly - L.rWaist) * s;
    }
    const k = (t - 0.62) / 0.38;
    const s = k * k * (3 - 2 * k);
    return L.rBelly + (L.rHead - L.rBelly) * s;
  };

  const matWood = makeMat('mat_drum_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_drum_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.70, metalness: 0.04, microKind: 'wood'
  });
  const matSkin = makeMat('mat_drum_skin', 'organic_skin', {
    color: pal.skin, roughness: 0.72, metalness: 0.01, microKind: 'leather', aoMode: 'warm'
  });
  const matRope = makeMat('mat_drum_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_drum_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.03, microKind: 'leather'
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_drum_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.savanna_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drum_wood) matByName.mat_drum_wood.color.set(p.wood);
    if (matByName.mat_drum_wood_dark) matByName.mat_drum_wood_dark.color.set(p.woodDark);
    if (matByName.mat_drum_skin) matByName.mat_drum_skin.color.set(p.skin);
    if (matByName.mat_drum_rope) matByName.mat_drum_rope.color.set(p.rope);
    if (matByName.mat_drum_leather) matByName.mat_drum_leather.color.set(p.leather);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_glow) {
      matByName.mat_drum_glow.color.set(gHex);
      setDayEmissive(matByName.mat_drum_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_drum_glow, gHex, 1.35);
    }
  });

  const radialSeg = lodSeg(24, 14);
  const bodyPairs = [[0, 0], [L.rBase * 0.94, 0]];
  const sampleSteps = 14;
  for (let i = 0; i <= sampleSteps; i++) {
    const u = i / sampleSteps;
    const r = evalBodyRadius(u);
    const y = u * (L.drumH - 0.008 * S);
    bodyPairs.push([r, y]);
  }
  bodyPairs.push([L.rHead * 0.88, L.drumH - 0.006 * S], [0, L.drumH - 0.006 * S]);
  const bodyGeo = makeLatheProfile(bodyPairs, radialSeg, null, 38);
  const bodyMesh = markNamedPart(makeMesh('drum_body', bodyGeo, matWood));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const skinPairs = [
    [0, L.drumH - 0.042 * S],
    [L.rHead + 0.013 * S, L.drumH - 0.042 * S],
    [L.rHead + 0.015 * S, L.drumH - 0.018 * S],
    [L.rHead + 0.012 * S, L.drumH + 0.004 * S],
    [L.rHead - 0.004 * S, L.drumH + 0.011 * S],
    [L.rHead * 0.72, L.headTopY],
    [0, L.headTopY + 0.001 * S]
  ];
  const skinGeo = makeLatheProfile(skinPairs, radialSeg, null, 42);
  const skinMesh = markNamedPart(makeMesh('drum_skin_head', skinGeo, matSkin));
  animGroup.add(skinMesh);
  skinGeo.dispose();

  const matHeadDecal = makeCanvasDecal('mat_drum_head_motif', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.motif;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.woodDark;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    const rays = 12;
    ctx2d.fillStyle = pal.motif;
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * Math.PI * 2;
      const aL = a - 0.13;
      const aR = a + 0.13;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rMax * 0.68, cy + Math.sin(a) * rMax * 0.68);
      ctx2d.lineTo(cx + Math.cos(aL) * rMax * 0.34, cy + Math.sin(aL) * rMax * 0.34);
      ctx2d.lineTo(cx + Math.cos(aR) * rMax * 0.34, cy + Math.sin(aR) * rMax * 0.34);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.woodDark;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 512, clipCircle: true, roughness: 0.72, metalness: 0.04 });

  const decalDiam = L.rHead * 1.62;
  mountSurfaceDecal('drum_head_motif', skinMesh, matHeadDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const rUpperHoop = evalBodyRadius(L.uUpperHoop) + 0.011 * S;
  const rWaistHoop = evalBodyRadius(L.uWaistHoop) + 0.010 * S;
  const rBaseHoop = L.rBase + 0.004 * S;

  const upperHoopGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rUpperHoop, 0.016 * S, 8, radialSeg));
  const upperHoop = markNamedPart(makeMesh('hoop_upper', upperHoopGeo, matWoodDark));
  upperHoop.rotation.x = Math.PI * 0.5;
  upperHoop.position.y = L.drumH * L.uUpperHoop;
  animGroup.add(upperHoop);
  upperHoopGeo.dispose();

  const waistHoopGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rWaistHoop, 0.017 * S, 8, radialSeg));
  const waistHoop = markNamedPart(makeMesh('hoop_waist', waistHoopGeo, matWoodDark));
  waistHoop.rotation.x = Math.PI * 0.5;
  waistHoop.position.y = L.drumH * L.uWaistHoop;
  animGroup.add(waistHoop);
  waistHoopGeo.dispose();

  const baseHoopGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rBaseHoop, 0.018 * S, 8, radialSeg));
  const baseHoop = markNamedPart(makeMesh('hoop_base', baseHoopGeo, matWoodDark));
  baseHoop.rotation.x = Math.PI * 0.5;
  baseHoop.position.y = 0.018 * S;
  animGroup.add(baseHoop);
  baseHoopGeo.dispose();

  const cinchGeo = new THREE.TorusGeometry(evalBodyRadius(0.36) + 0.015 * S, 0.012 * S, 7, radialSeg);
  const cinchRope = markNamedPart(makeMesh('waist_cinch_rope', cinchGeo, matRope));
  cinchRope.rotation.x = Math.PI * 0.5;
  cinchRope.position.y = L.drumH * 0.36;
  animGroup.add(cinchRope);
  cinchGeo.dispose();

  const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.028 * S, 0.005 * S, {
    segments: 1, smoothness: L.smoothK, taper: 0.68
  }));
  const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const ropeSegT = lodSeg(8, 5);
  const ropeSegR = lodSeg(6, 5);

  for (let i = 0; i < L.laceCount; i++) {
    const a0 = (i / L.laceCount) * Math.PI * 2;
    const aMid = ((i + 0.5) / L.laceCount) * Math.PI * 2;
    const a1 = ((i + 1) / L.laceCount) * Math.PI * 2;

    const ptsA = [];
    const ptsB = [];
    for (let s = 0; s <= 5; s++) {
      const f = s / 5;
      const u = L.uWaistHoop + (L.uUpperHoop - L.uWaistHoop) * f;
      const rSurf = evalBodyRadius(u) + L.rRope * 0.95;
      const y = u * L.drumH;
      const angA = a0 + (aMid - a0) * f;
      const angB = a1 + (aMid - a1) * f;
      ptsA.push([Math.sin(angA) * rSurf, y, Math.cos(angA) * rSurf]);
      ptsB.push([Math.sin(angB) * rSurf, y, Math.cos(angB) * rSurf]);
    }

    const ropeGeoA = makeTaperedTube(ptsA, L.rRope, ropeSegT, ropeSegR);
    const ropeMeshA = makeMesh(`rope_lace_a_${i + 1}`, ropeGeoA, matRope);
    animGroup.add(ropeMeshA);
    ropeGeoA.dispose();

    const ropeGeoB = makeTaperedTube(ptsB, L.rRope, ropeSegT, ropeSegR);
    const ropeMeshB = makeMesh(`rope_lace_b_${i + 1}`, ropeGeoB, matRope);
    animGroup.add(ropeMeshB);
    ropeGeoB.dispose();

    const pegR = evalBodyRadius(L.uWaistHoop + 0.02) + 0.013 * S;
    const peg = makeMesh(`tuning_peg_${i + 1}`, pegGeo, matWoodDark);
    peg.position.set(Math.sin(a0) * pegR, L.drumH * (L.uWaistHoop + 0.015), Math.cos(a0) * pegR);
    peg.rotation.set(0.18 + (rand() - 0.5) * 0.06, a0, (rand() - 0.5) * 0.05);
    animGroup.add(peg);

    const studR = L.rHead + 0.012 * S;
    const stud = makeMesh(`rim_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.sin(aMid) * studR, L.drumH - 0.024 * S, Math.cos(aMid) * studR);
    animGroup.add(stud);
  }
  pegGeo.dispose();
  studGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.052 * S, 0.008 * S, 1, 2.4));
  const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.038 * S, 0.0085 * S, 8, 14));
  const yHandle = L.drumH * L.uBellyPeak;
  const rHandle = evalBodyRadius(L.uBellyPeak);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`carry_lug_${side}`, lugGeo, matLeather));
    lug.position.set(sx * (rHandle - 0.006 * S), yHandle, 0);
    animGroup.add(lug);

    const ring = markNamedPart(makeMesh(`carry_ring_${side}`, ringGeo, matBrass));
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (rHandle + 0.014 * S), yHandle - 0.024 * S, 0);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.054 * S], [0.044 * S, 0.054 * S], [0.056 * S, 0], [0, -0.062 * S], [-0.056 * S, 0]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const frontPlaque = markNamedPart(makeMesh('front_emblem_plate', plaqueGeo, matBrass));
  frontPlaque.position.set(0, yHandle, rHandle - 0.004 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const frontGem = markNamedPart(makeMesh('front_emblem_gem', gemGeo, matGlow, false));
  frontGem.position.set(0, yHandle + 0.004 * S, rHandle + 0.015 * S);
  animGroup.add(frontGem);

  const charmAng = -0.66;
  const charmPts = [
    [Math.sin(charmAng) * (rUpperHoop + 0.005 * S), L.drumH * L.uUpperHoop - 0.006 * S, Math.cos(charmAng) * (rUpperHoop + 0.005 * S)],
    [Math.sin(charmAng) * (L.rBelly + 0.018 * S), L.drumH * 0.72, Math.cos(charmAng) * (L.rBelly + 0.018 * S)],
    [Math.sin(charmAng) * (L.rBelly + 0.014 * S), L.drumH * 0.54, Math.cos(charmAng) * (L.rBelly + 0.014 * S)]
  ];
  const charmCordGeo = makeTaperedTube(charmPts, 0.0055 * S, 8, 6);
  const charmCord = markNamedPart(makeMesh('side_charm_cord', charmCordGeo, matLeather));
  animGroup.add(charmCord);
  charmCordGeo.dispose();

  const bead1 = makeMesh('side_charm_bead_1', gemGeo, matGlow, false);
  bead1.scale.setScalar(0.65);
  bead1.position.set(charmPts[1][0], charmPts[1][1], charmPts[1][2]);
  animGroup.add(bead1);
  gemGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, -0.045 * S], [0.016 * S, -0.042 * S], [0.012 * S, -0.012 * S], [0.007 * S, 0.006 * S], [0, 0.008 * S]
  ], 10);
  const tassel = markNamedPart(makeMesh('side_charm_tassel', tasselGeo, matRope));
  tassel.position.set(charmPts[2][0], charmPts[2][1], charmPts[2][2]);
  animGroup.add(tassel);
  tasselGeo.dispose();

  if (hasDrumsticks) {
    const stickLen = L.rHead * 1.88;
    const shaftGeo = makeLatheProfile([
      [0, -stickLen * 0.5],
      [L.rStick * 1.15, -stickLen * 0.49],
      [L.rStick * 1.05, -stickLen * 0.15],
      [L.rStick * 0.82, stickLen * 0.36],
      [L.rStick * 0.75, stickLen * 0.44],
      [0, stickLen * 0.45]
    ], 10);
    const malletHeadGeo = makeLatheProfile([
      [0, -L.rMallet * 1.05],
      [L.rMallet * 0.85, -L.rMallet * 0.78],
      [L.rMallet, 0],
      [L.rMallet * 0.82, L.rMallet * 0.80],
      [0, L.rMallet * 1.05]
    ], 12);
    const wrapGeo = makeLatheProfile([
      [0, -stickLen * 0.44],
      [L.rStick * 1.32, -stickLen * 0.43],
      [L.rStick * 1.24, -stickLen * 0.22],
      [0, -stickLen * 0.21]
    ], 10);

    const stickConfigs = [
      { idx: 1, yaw: 0.44, offsetX: -0.025 * S, offsetZ: 0.015 * S, liftY: 0.0 },
      { idx: 2, yaw: -0.58, offsetX: 0.022 * S, offsetZ: -0.018 * S, liftY: 0.022 * S }
    ];

    for (const cfg of stickConfigs) {
      const stickGroup = new THREE.Group();
      stickGroup.name = `drumstick_${cfg.idx}_group`;
      const tiltPitch = Math.atan2(L.rMallet - L.rStick * 1.15, stickLen * 0.88);
      stickGroup.position.set(
        cfg.offsetX,
        L.headTopY + L.rStick * 1.25 + cfg.liftY + Math.sin(tiltPitch) * stickLen * 0.42,
        cfg.offsetZ
      );
      stickGroup.rotation.set(Math.PI * 0.5 - tiltPitch, cfg.yaw, 0);

      const shaft = markNamedPart(makeMesh(`drumstick_${cfg.idx}_shaft`, shaftGeo, matWoodDark));
      stickGroup.add(shaft);

      const head = markNamedPart(makeMesh(`drumstick_${cfg.idx}_head`, malletHeadGeo, matSkin));
      head.position.set(0, stickLen * 0.44, 0);
      stickGroup.add(head);

      const wrap = makeMesh(`drumstick_${cfg.idx}_wrap`, wrapGeo, matLeather);
      stickGroup.add(wrap);

      animGroup.add(stickGroup);
    }
    shaftGeo.dispose();
    malletHeadGeo.dispose();
    wrapGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.headTopY + (hasDrumsticks ? 0.048 * S : 0.002 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [rHandle + 0.022 * S, yHandle - 0.024 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_skin_drum',
    type: 'capsule',
    axis: 'y',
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