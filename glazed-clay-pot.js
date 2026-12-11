// Asset: glazed_clay_pot | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Artisan kiln-fired glazed clay pot with drip collar, rope wrap, optional handles, lid, and carved wooden trivet stand.

export const meta = {
  id: 'glazed_clay_pot',
  name: 'Glazed Clay Pot',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_vessel', 'decorative_prop', 'customizable_colorway'],
  sceneTags: ['pottery', 'ceramic', 'clay', 'glazed', 'craft', 'artisan', 'vessel', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pot mouth cavity for herbs, potion reagents, or glowing embers',
    top_stack: 'Top center of lid or rim for stacking small crafting tools or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_jade',
      options: ['celadon_jade', 'cobalt_kiln', 'terracotta_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.02
    },
    hasLidAndStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideHandles: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Celadon Artisan Pot',
      values: { colorway: 'celadon_jade', accentColor: '', bellyWidth: 0.56, hasLidAndStand: true, hasSideHandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Open Terracotta Jar',
      values: { colorway: 'terracotta_amber', accentColor: '', bellyWidth: 0.44, hasLidAndStand: false, hasSideHandles: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cobalt Storage Urn',
      values: { colorway: 'cobalt_kiln', accentColor: '', bellyWidth: 0.72, hasLidAndStand: true, hasSideHandles: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Kiln-Lit Spirit Vessel',
      values: { colorway: 'cobalt_kiln', accentColor: '#00E5FF', bellyWidth: 0.58, hasLidAndStand: true, hasSideHandles: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Handled Amphora',
      values: { colorway: 'terracotta_amber', accentColor: '#FF9E2C', bellyWidth: 0.68, hasLidAndStand: false, hasSideHandles: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pottery_kick_wheel',
    'ceramic_herb_planter',
    'wooden_mortar_pestle',
    'glaze_pigment_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_jade', 'cobalt_kiln', 'terracotta_amber'], 'celadon_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellyWidth = clamp(options.bellyWidth, 0.42, 0.74, 0.56);
  const hasLidAndStand = options.hasLidAndStand !== undefined ? Boolean(options.hasLidAndStand) : true;
  const hasSideHandles = options.hasSideHandles !== undefined ? Boolean(options.hasSideHandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellyWidth, hasLidAndStand, hasSideHandles, nightMode, scale: scaleVal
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
    celadon_jade:     { glaze: '#4F8F7D', drip: '#D9EDE2', clay: '#B67B56', wood: '#5C3B24', rope: '#C9AE82', brass: '#D4A24C', rune: '#5CE1E6', inner: '#3E2E24' },
    cobalt_kiln:      { glaze: '#2D5894', drip: '#DCE8F5', clay: '#A87D63', wood: '#463329', rope: '#C4B18D', brass: '#D8B05C', rune: '#00E5FF', inner: '#2A2F3B' },
    terracotta_amber: { glaze: '#B85233', drip: '#E7B464', clay: '#9E5A3B', wood: '#633D22', rope: '#D1B68A', brass: '#C99542', rune: '#FF9E2C', inner: '#3D271E' }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_jade;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const standH = hasLidAndStand ? 0.095 * S : 0.0;
  const potBaseY = standH;
  const potH = 0.64 * S;
  const rBelly = bellyWidth * 0.5 * S;
  const rFoot = rBelly * 0.54;
  const rNeck = rBelly * 0.50;
  const rLip = rNeck * 1.24;
  const yBelly = potBaseY + potH * 0.52;
  const yShoulder = potBaseY + potH * 0.76;
  const yNeck = potBaseY + potH * 0.88;
  const yRimTop = potBaseY + potH;
  const lidH = 0.135 * S;
  const finialH = 0.068 * S;
  const rStand = rFoot * 1.14;
  const rStud = 0.015 * S;
  const rHandle = 0.020 * S;
  const rRing = 0.036 * S;
  const latheSeg = lodSeg(24, 14);

  const L = strictLayout({
    S, standH, potBaseY, potH, rBelly, rFoot, rNeck, rLip,
    yBelly, yShoulder, yNeck, yRimTop, lidH, finialH,
    rStand, rStud, rHandle, rRing, latheSeg,
    hasLidAndStand, hasSideHandles
  });

  const matClay = makeMat('mat_clay_raw', 'stone_mineral', {
    color: pal.clay, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matGlaze = makeMat('mat_glaze_primary', 'primary_surface', {
    color: pal.glaze, roughness: 0.20, metalness: 0.06,
    clearcoat: 0.76, clearcoatRoughness: 0.14, hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.08
  });
  const matDrip = makeMat('mat_glaze_drip', 'secondary_trim', {
    color: pal.drip, roughness: 0.16, metalness: 0.08,
    clearcoat: 0.86, clearcoatRoughness: 0.10, hdrClearcoat: 0.95, hdrClearcoatRoughness: 0.06
  });
  const matInner = makeMat('mat_pot_interior', 'stone_mineral', {
    color: pal.inner, roughness: 0.82, metalness: 0.03,
    microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_wood_stand', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRune = makeMat('mat_glaze_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.14,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matKilnSeal = makeCanvasDecal('mat_pot_kiln_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B281B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E8D5B0';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 54px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KILN', w * 0.5, h * 0.44, w * 0.56);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('NO.08', w * 0.5, h * 0.68, w * 0.52);
  }, { width: 256, height: 256, roughness: 0.45, metalness: 0.18, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_jade;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_clay_raw) matByName.mat_clay_raw.color.set(p.clay);
    if (matByName.mat_glaze_primary) matByName.mat_glaze_primary.color.set(p.glaze);
    if (matByName.mat_glaze_drip) matByName.mat_glaze_drip.color.set(p.drip);
    if (matByName.mat_pot_interior) matByName.mat_pot_interior.color.set(p.inner);
    if (matByName.mat_wood_stand) matByName.mat_wood_stand.color.set(p.wood);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_glaze_rune) {
      matByName.mat_glaze_rune.color.set(rColor);
      setDayEmissive(matByName.mat_glaze_rune, rColor, 0.14);
      setNightEmissive(matByName.mat_glaze_rune, rColor, 1.35);
    }
  });

  // 1. Bisque Clay Foot & Lower Base
  const footGeo = makeLatheProfile([
    [0, L.potBaseY],
    [L.rFoot * 0.92, L.potBaseY],
    [L.rFoot, L.potBaseY + 0.022 * S],
    [L.rFoot * 0.96, L.potBaseY + 0.045 * S],
    [L.rBelly * 0.74, L.potBaseY + L.potH * 0.19],
    [L.rBelly * 0.85, L.potBaseY + L.potH * 0.26],
    [0, L.potBaseY + L.potH * 0.26]
  ], L.latheSeg);
  const footMesh = markNamedPart(makeMesh('pot_bisque_foot', footGeo, matClay));
  animGroup.add(footMesh);
  footGeo.dispose();

  // 2. Primary Glazed Ceramic Body with Hollow Interior Throat
  const rInnerMouth = L.rNeck * 0.78;
  const bodyGeo = makeLatheProfile([
    [0, L.potBaseY + L.potH * 0.20],
    [L.rBelly * 0.83, L.potBaseY + L.potH * 0.22],
    [L.rBelly * 0.97, L.potBaseY + L.potH * 0.38],
    [L.rBelly, L.yBelly],
    [L.rBelly * 0.94, L.potBaseY + L.potH * 0.66],
    [L.rBelly * 0.76, L.yShoulder],
    [L.rNeck, L.yNeck],
    [L.rLip * 0.96, L.yRimTop - 0.032 * S],
    [L.rLip, L.yRimTop - 0.014 * S],
    [L.rLip * 0.94, L.yRimTop],
    [rInnerMouth * 1.05, L.yRimTop],
    [rInnerMouth, L.yRimTop - 0.025 * S],
    [rInnerMouth * 0.96, L.yShoulder],
    [0, L.yShoulder]
  ], L.latheSeg);
  const bodyMesh = markNamedPart(makeMesh('pot_glazed_body', bodyGeo, matGlaze));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Interior Stoneware Base Liner (visible in open top-down view)
  const innerMoundGeo = makeSmoothBlob(rInnerMouth * 0.92, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const innerMound = makeMesh('pot_interior_liner', innerMoundGeo, matInner);
  innerMound.position.set(0, L.yShoulder + 0.012 * S, 0);
  animGroup.add(innerMound);
  innerMoundGeo.dispose();

  // 4. Contrasting Thick Drip-Glaze Shoulder Collar & Rolled Lip Overglaze
  const dripCollarGeo = makeLatheProfile([
    [0, L.yShoulder - 0.045 * S],
    [L.rBelly * 0.84 + 0.010 * S, L.yShoulder - 0.032 * S],
    [L.rBelly * 0.78 + 0.012 * S, L.yShoulder + 0.012 * S],
    [L.rNeck + 0.010 * S, L.yNeck - 0.008 * S],
    [L.rLip + 0.008 * S, L.yRimTop - 0.016 * S],
    [L.rLip * 0.95, L.yRimTop + 0.006 * S],
    [rInnerMouth * 1.02, L.yRimTop + 0.006 * S],
    [rInnerMouth - 0.006 * S, L.yRimTop - 0.018 * S],
    [0, L.yRimTop - 0.018 * S]
  ], L.latheSeg);
  const dripCollar = markNamedPart(makeMesh('pot_glaze_drip_collar', dripCollarGeo, matDrip));
  animGroup.add(dripCollar);
  dripCollarGeo.dispose();

  // 5. Organic Artisan Glaze Droplets around Front, Sides & Back Shoulder
  const dripGeo = makeSmoothBlob(0.022 * S, {
    wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 0.86, scaleY: 1.95, scaleZ: 0.72, seed: 23
  });
  const dripSpecs = [
    [1, 0.35, 0.96, 1.05],
    [2, 1.18, 0.88, 0.90],
    [3, 2.24, 1.04, 1.12],
    [4, 3.02, 0.92, 0.95],
    [5, 4.18, 1.08, 1.02],
    [6, 5.42, 0.86, 0.88]
  ];
  for (const [dIdx, ang, lenScale, rBias] of dripSpecs) {
    const rAtDrop = L.rBelly * 0.86 * rBias;
    const drop = makeMesh(`pot_glaze_droplet_${dIdx}`, dripGeo, matDrip);
    drop.position.set(
      Math.sin(ang) * rAtDrop,
      L.yShoulder - 0.048 * S - (lenScale - 0.9) * 0.03 * S,
      Math.cos(ang) * rAtDrop
    );
    drop.rotation.set(0.18 * Math.cos(ang), ang, -0.18 * Math.sin(ang));
    drop.scale.set(1.0, lenScale, 1.0);
    animGroup.add(drop);
  }
  dripGeo.dispose();

  // 6. Braided Hemp Neck Rope Wrap + Asymmetric Knot & Hanging Tassels
  const ropePts = [];
  const ropeSteps = 20;
  const rRopeLoop = L.rNeck + 0.015 * S;
  for (let i = 0; i < ropeSteps; i++) {
    const a = (i / ropeSteps) * Math.PI * 2;
    ropePts.push([Math.sin(a) * rRopeLoop, L.yNeck - 0.006 * S + Math.sin(a * 3) * 0.004 * S, Math.cos(a) * rRopeLoop]);
  }
  const neckRopeGeo = makeTaperedTube(ropePts, 0.015 * S, 24, 8, { closed: true, profile: 'round' });
  const neckRope = markNamedPart(makeMesh('pot_neck_rope_band', neckRopeGeo, matRope));
  animGroup.add(neckRope);
  neckRopeGeo.dispose();

  const knotAng = 0.42;
  const knotGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.034 * S, 0.012 * S, 2, 2.3);
  const knotMesh = markNamedPart(makeMesh('pot_rope_knot', knotGeo, matRope));
  knotMesh.position.set(Math.sin(knotAng) * (rRopeLoop + 0.010 * S), L.yNeck - 0.008 * S, Math.cos(knotAng) * (rRopeLoop + 0.010 * S));
  knotMesh.rotation.set(0.12, knotAng, (rand() - 0.5) * 0.08);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  for (const [tIdx, angOff, dropLen] of [[1, -0.07, 0.145 * S], [2, 0.09, 0.115 * S]]) {
    const ta = knotAng + angOff;
    const tPts = [
      [Math.sin(knotAng) * (rRopeLoop + 0.008 * S), L.yNeck - 0.012 * S, Math.cos(knotAng) * (rRopeLoop + 0.008 * S)],
      [Math.sin(ta) * (L.rBelly * 0.81 + 0.016 * S), L.yShoulder + 0.008 * S, Math.cos(ta) * (L.rBelly * 0.81 + 0.016 * S)],
      [Math.sin(ta + angOff * 0.5) * (L.rBelly * 0.95 + 0.016 * S), L.yNeck - dropLen, Math.cos(ta + angOff * 0.5) * (L.rBelly * 0.95 + 0.016 * S)]
    ];
    const tailGeo = makeTaperedTube(tPts, [0.012 * S, 0.010 * S, 0.007 * S], 10, 7, { profile: 'round' });
    const tailMesh = makeMesh(`pot_rope_tassel_${tIdx}`, tailGeo, matRope);
    animGroup.add(tailMesh);
    tailGeo.dispose();
  }

  // 7. Chunky 1.5x Brass Shoulder Bosses (6 evenly spaced for 360-deg silhouette richness)
  const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
  const rStudRing = L.rBelly * 0.77 + 0.010 * S;
  for (let si = 0; si < 6; si++) {
    const sa = (si / 6) * Math.PI * 2 + Math.PI / 6;
    const stud = makeMesh(`pot_brass_stud_${si + 1}`, studGeo, matBrass);
    stud.position.set(Math.sin(sa) * rStudRing, L.yShoulder + 0.004 * S, Math.cos(sa) * rStudRing);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 8. Front (+Z) & Back (-Z) Medallion Bezels + Localized Glowing Spirit Cabochons
  const bezelGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 16);
  const cabochonGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  for (const [mTag, sz] of [['front', 1], ['back', -1]]) {
    const bezel = markNamedPart(makeMesh(`pot_${mTag}_medallion_bezel`, bezelGeo, matBrass));
    bezel.position.set(0, L.yBelly + 0.016 * S, sz * (L.rBelly + 0.002 * S));
    animGroup.add(bezel);

    const gem = makeMesh(`pot_${mTag}_medallion_gem`, cabochonGeo, matRune, false);
    gem.position.set(0, L.yBelly + 0.016 * S, sz * (L.rBelly + 0.008 * S));
    gem.scale.set(1.0, 1.0, 0.56);
    animGroup.add(gem);
  }
  bezelGeo.dispose();
  cabochonGeo.dispose();

  // 9. Front Lower Kiln-Stamp Plaque + Circular Artisan Seal Decal
  const plaqueSize = 0.088 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueSize, plaqueSize, 0.022 * S, 0.012 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('pot_kiln_stamp_plaque', plaqueGeo, matClay));
  plaqueMesh.position.set(0, L.potBaseY + L.potH * 0.25, L.rBelly * 0.84 + 0.004 * S);
  plaqueMesh.rotation.set(0.28, 0, 0);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('pot_kiln_stamp_decal', plaqueMesh, matKilnSeal, [plaqueSize * 0.84, plaqueSize * 0.84], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Optional Twin Sculpted Ceramic Lug Handles + Brass Ferrules & Rings
  if (L.hasSideHandles) {
    const ferruleGeo = new THREE.TorusGeometry(L.rHandle * 1.18, 0.007 * S, 8, 12);
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.008 * S, 8, 16);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const hPts = [
        [sx * (L.rBelly * 0.72), L.yShoulder + 0.016 * S, 0],
        [sx * (L.rBelly * 1.06), L.yShoulder + 0.004 * S, 0],
        [sx * (L.rBelly * 1.16), L.yBelly + 0.045 * S, 0],
        [sx * (L.rBelly * 0.94), L.yBelly - 0.018 * S, 0]
      ];
      const handleGeo = makeTaperedTube(hPts, [L.rHandle * 1.15, L.rHandle, L.rHandle * 0.95, L.rHandle * 1.1], 14, 10, { profile: 'round' });
      const handleMesh = markNamedPart(makeMesh(`pot_handle_${sideTag}`, handleGeo, matGlaze));
      animGroup.add(handleMesh);
      handleGeo.dispose();

      const ferTop = makeMesh(`pot_handle_ferrule_${sideTag}_top`, ferruleGeo, matBrass);
      ferTop.position.set(sx * (L.rBelly * 0.78), L.yShoulder + 0.014 * S, 0);
      ferTop.rotation.y = Math.PI * 0.5;
      animGroup.add(ferTop);

      const ferBot = makeMesh(`pot_handle_ferrule_${sideTag}_bot`, ferruleGeo, matBrass);
      ferBot.position.set(sx * (L.rBelly * 0.98), L.yBelly - 0.010 * S, 0);
      ferBot.rotation.set(0, Math.PI * 0.5, sx * 0.35);
      animGroup.add(ferBot);

      const ringMesh = markNamedPart(makeMesh(`pot_handle_ring_${sideTag}`, ringGeo, matBrass));
      ringMesh.position.set(sx * (L.rBelly * 1.17), L.yBelly + 0.004 * S, 0);
      ringMesh.rotation.set(0, Math.PI * 0.5, sx * 0.14);
      animGroup.add(ringMesh);
    }
    ferruleGeo.dispose();
    ringGeo.dispose();
  }

  // 11. Optional Domed Ceramic Lid with Finial + Carved 4-Legged Wooden Trivet Stand
  if (L.hasLidAndStand) {
    const lidGeo = makeLatheProfile([
      [0, L.yRimTop - 0.018 * S],
      [rInnerMouth * 0.94, L.yRimTop - 0.018 * S],
      [rInnerMouth * 0.96, L.yRimTop + 0.006 * S],
      [L.rLip * 1.03, L.yRimTop + 0.008 * S],
      [L.rLip * 1.04, L.yRimTop + 0.030 * S],
      [L.rLip * 0.86, L.yRimTop + L.lidH * 0.62],
      [L.rLip * 0.44, L.yRimTop + L.lidH * 0.94],
      [0, L.yRimTop + L.lidH]
    ], L.latheSeg);
    const lidMesh = markNamedPart(makeMesh('pot_lid_dome', lidGeo, matGlaze));
    animGroup.add(lidMesh);
    lidGeo.dispose();

    const lidRimGeo = new THREE.TorusGeometry(L.rLip * 1.03, 0.010 * S, 8, L.latheSeg);
    const lidRim = makeMesh('pot_lid_rim_trim', lidRimGeo, matBrass);
    lidRim.rotation.x = Math.PI * 0.5;
    lidRim.position.set(0, L.yRimTop + 0.018 * S, 0);
    animGroup.add(lidRim);
    lidRimGeo.dispose();

    const finialBaseY = L.yRimTop + L.lidH - 0.008 * S;
    const finialBaseGeo = makeLatheProfile([
      [0, finialBaseY],
      [0.044 * S, finialBaseY],
      [0.048 * S, finialBaseY + 0.014 * S],
      [0.026 * S, finialBaseY + 0.028 * S],
      [0.032 * S, finialBaseY + 0.038 * S],
      [0, finialBaseY + 0.038 * S]
    ], 16);
    const finialBase = markNamedPart(makeMesh('pot_lid_finial_base', finialBaseGeo, matBrass));
    animGroup.add(finialBase);
    finialBaseGeo.dispose();

    const finialKnobGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const finialKnob = markNamedPart(makeMesh('pot_lid_finial_knob', finialKnobGeo, matRune, false));
    finialKnob.position.set(0, finialBaseY + L.finialH * 0.78, 0);
    finialKnob.scale.set(1.0, 1.18, 1.0);
    animGroup.add(finialKnob);
    finialKnobGeo.dispose();

    // Carved Wooden Trivet Stand cradling the bisque foot
    const ringStandGeo = makeLatheProfile([
      [0, L.standH - 0.028 * S],
      [L.rStand, L.standH - 0.028 * S],
      [L.rStand * 1.05, L.standH - 0.010 * S],
      [L.rStand * 1.03, L.standH + 0.016 * S],
      [L.rFoot * 0.94, L.standH + 0.016 * S],
      [L.rFoot * 0.90, L.standH - 0.004 * S],
      [0, L.standH - 0.004 * S]
    ], L.latheSeg);
    const ringStand = markNamedPart(makeMesh('stand_top_ring', ringStandGeo, matWood));
    animGroup.add(ringStand);
    ringStandGeo.dispose();

    for (let li = 0; li < 4; li++) {
      const la = (li / 4) * Math.PI * 2 + Math.PI * 0.25;
      const ca = Math.cos(la);
      const sa = Math.sin(la);
      const legPts = [
        [sa * (L.rStand * 0.88), L.standH - 0.010 * S, ca * (L.rStand * 0.88)],
        [sa * (L.rStand * 1.08), L.standH * 0.54, ca * (L.rStand * 1.08)],
        [sa * (L.rStand * 1.02), 0.014 * S, ca * (L.rStand * 1.02)]
      ];
      const legGeo = makeTaperedTube(legPts, [0.022 * S, 0.020 * S, 0.017 * S], 10, 8, { profile: 'round' });
      const legMesh = makeMesh(`stand_leg_${li + 1}`, legGeo, matWood);
      animGroup.add(legMesh);
      legGeo.dispose();
    }

    const braceLen = L.rStand * 1.92;
    const braceGeoX = bakeConvexEdgeHighlight(makeRoundedBox(braceLen, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5));
    const braceX = makeMesh('stand_cross_brace_x', braceGeoX, matWood);
    braceX.position.set(0, L.standH * 0.42, 0);
    braceX.rotation.y = Math.PI * 0.25;
    animGroup.add(braceX);
    braceGeoX.dispose();

    const braceGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, braceLen, 0.005 * S, 1, 2.5));
    const braceZ = makeMesh('stand_cross_brace_z', braceGeoZ, matWood);
    braceZ.position.set(0, L.standH * 0.42 + 0.010 * S, 0);
    braceZ.rotation.y = Math.PI * 0.25;
    animGroup.add(braceZ);
    braceGeoZ.dispose();
  }

  // Sockets & Analytical Collider
  const topStackY = L.hasLidAndStand ? (L.yRimTop + L.lidH + L.finialH * 1.15) : L.yRimTop;
  addSocket('interior_socket', animGroup, [0, L.yShoulder + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pot_body',
    type: 'capsule',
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