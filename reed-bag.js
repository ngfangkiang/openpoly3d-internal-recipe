// Asset: reed_bag | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Woven reed foraging satchel with hollow cavity, vaulted hinged lid, leather harness, braided handle & cozy outdoor charm.

export const meta = {
  id: 'reed_bag',
  name: 'Woven Reed Bag',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'foraging_storage', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'reed', 'wicker', 'basket', 'bag', 'cozy', 'foraging', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside woven reed cavity for foraging loot, herbs, or small pickups',
    top_stack: 'Top crown of closed reed lid for resting maps, lanterns, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_reed',
      options: ['golden_reed', 'seagrass_sage', 'sunset_rattan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    hasForageContents: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Golden Reed Satchel',
      values: { colorway: 'golden_reed', accentColor: '', bagWidth: 0.56, hasForageContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Pouch',
      values: { colorway: 'seagrass_sage', accentColor: '', bagWidth: 0.42, hasForageContents: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Rattan Harvest Bag',
      values: { colorway: 'sunset_rattan', accentColor: '', bagWidth: 0.74, hasForageContents: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Twilight Firefly Satchel',
      values: { colorway: 'seagrass_sage', accentColor: '#FF9E2C', bagWidth: 0.60, hasForageContents: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Market Tote',
      values: { colorway: 'sunset_rattan', accentColor: '#00E5FF', bagWidth: 0.68, hasForageContents: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'woven_picnic_basket',
    'camp_brass_lantern',
    'forager_herb_bundle',
    'canvas_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_reed', 'seagrass_sage', 'sunset_rattan'], 'golden_reed');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagWidth = clamp(options.bagWidth, 0.42, 0.74, 0.56);
  const hasForageContents = options.hasForageContents !== undefined ? Boolean(options.hasForageContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagWidth, hasForageContents, openAmount, nightMode, scale: scaleVal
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
    golden_reed:   { reed: '#CFA668', reedTrim: '#A97C42', leather: '#6E4427', cloth: '#C94E3E', brass: '#D4A24C', herb: '#4F8F46', charm: '#FF9E2C' },
    seagrass_sage: { reed: '#A8AF7E', reedTrim: '#7C8558', leather: '#5A3E2A', cloth: '#E8DFC8', brass: '#C8A458', herb: '#3E7D4A', charm: '#FFB347' },
    sunset_rattan: { reed: '#C6834E', reedTrim: '#8F562C', leather: '#4B2E1E', cloth: '#2F6F7E', brass: '#E2B454', herb: '#5A9A4E', charm: '#FF6B4A' }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_reed;
  const charmHex = resolveHex(accentColor, pal.charm);

  const S = scaleVal;
  const bagW = bagWidth * S;
  const bagH = 0.34 * S;
  const bagD = 0.32 * S;
  const footH = 0.024 * S;
  const wallT = 0.036 * S;
  const lidH = 0.072 * S;
  const archH = 0.058 * S;
  const lidHingeY = footH + bagH;
  const lidHingeZ = -bagD * 0.5;
  const strapX = bagW * 0.28;
  const L = strictLayout({
    S, bagW, bagH, bagD, footH, wallT, lidH, archH, lidHingeY, lidHingeZ, strapX
  });

  const matReed = makeMat('mat_reed_weave', 'primary_surface', {
    color: pal.reed, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.65,
    weathering: roleProfile.weatheringPreset
  });
  const matReedTrim = makeMat('mat_reed_braid', 'secondary_trim', {
    color: pal.reedTrim, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.72
  });
  const matLeather = makeMat('mat_reed_leather', 'wood_natural', {
    color: pal.leather, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.55
  });
  const matCloth = makeMat('mat_reed_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.5
  });
  const matBrass = makeMat('mat_reed_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHerb = makeMat('mat_reed_herb', 'organic_skin', {
    color: pal.herb, roughness: 0.76, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.4
  });
  const matParchment = makeMat('mat_reed_parchment', 'secondary_trim', {
    color: '#F2E5C9', roughness: 0.82, metalness: 0.0
  });
  const matCharm = makeMat('mat_reed_charm', 'emissive_core', {
    color: charmHex, roughness: 0.14, metalness: 0.15,
    emissive: charmHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: charmHex, dayEmissiveIntensity: 0.18,
    nightEmissive: charmHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_reed;
    const cHex = rHex(applied.accentColor, p.charm);
    if (matByName.mat_reed_weave) matByName.mat_reed_weave.color.set(p.reed);
    if (matByName.mat_reed_braid) matByName.mat_reed_braid.color.set(p.reedTrim);
    if (matByName.mat_reed_leather) matByName.mat_reed_leather.color.set(p.leather);
    if (matByName.mat_reed_cloth) matByName.mat_reed_cloth.color.set(p.cloth);
    if (matByName.mat_reed_brass) matByName.mat_reed_brass.color.set(p.brass);
    if (matByName.mat_reed_herb) matByName.mat_reed_herb.color.set(p.herb);
    if (matByName.mat_reed_charm) {
      matByName.mat_reed_charm.color.set(cHex);
      setDayEmissive(matByName.mat_reed_charm, cHex, 0.18);
      setNightEmissive(matByName.mat_reed_charm, cHex, 1.35);
    }
  });

  // 1. Hollow Woven Reed Body Cavity
  const baseGeo = makeRecessedPanel(L.bagW, L.bagH, L.bagD, L.wallT, L.bagH * 0.78, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('reed_bag_body', baseGeo, matReed));
  baseMesh.position.set(0, L.footH + L.bagH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Reinforced leather bottom pad & 4 brass stud feet
  const bottomPadGeo = makeRoundedBox(L.bagW * 0.94, 0.018 * S, L.bagD * 0.92, 0.007 * S, 2, 2.4);
  const bottomPad = markNamedPart(makeMesh('reed_bottom_pad', bottomPadGeo, matLeather));
  bottomPad.position.set(0, L.footH + 0.004 * S, 0);
  animGroup.add(bottomPad);
  bottomPadGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.006 * S, 0.056 * S, 0.012 * S, 2, 2.6));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bagH * 0.88, 0.036 * S, 0.009 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`reed_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.bagW * 0.5 - 0.055 * S), L.footH * 0.5, sz * (L.bagD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const corner = makeMesh(`reed_corner_${tag}`, cornerGeo, matLeather);
      corner.position.set(sx * (L.bagW * 0.5 - 0.009 * S), L.footH + L.bagH * 0.48, sz * (L.bagD * 0.5 - 0.009 * S));
      animGroup.add(corner);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();

  // Braided horizontal reed rim coils (base & top lip)
  const makeCoilPoints = (yPos, rx, rz) => {
    const pts = [];
    const steps = 20;
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.55) * rx;
      const pz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.55) * rz;
      pts.push([px, yPos, pz]);
    }
    return pts;
  };
  const topCoilGeo = makeTaperedTube(
    makeCoilPoints(L.lidHingeY - 0.012 * S, L.bagW * 0.5 + 0.005 * S, L.bagD * 0.5 + 0.005 * S),
    0.014 * S, 28, 8, { closed: true, profile: 'round' }
  );
  const topCoil = markNamedPart(makeMesh('reed_top_braid_rim', topCoilGeo, matReedTrim));
  animGroup.add(topCoil);
  topCoilGeo.dispose();

  const botCoilGeo = makeTaperedTube(
    makeCoilPoints(L.footH + 0.024 * S, L.bagW * 0.5 + 0.004 * S, L.bagD * 0.5 + 0.004 * S),
    0.013 * S, 28, 8, { closed: true, profile: 'round' }
  );
  const botCoil = makeMesh('reed_base_braid_rim', botCoilGeo, matReedTrim);
  animGroup.add(botCoil);
  botCoilGeo.dispose();

  // Vertical leather harness straps (front & back) + brass rivets
  const vStrapGeo = makeRoundedBox(0.036 * S, L.bagH * 0.86, 0.014 * S, 0.004 * S, 1, 2.6);
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const strap = makeMesh(`reed_body_strap_${sideTag}`, vStrapGeo, matLeather);
      strap.position.set(sx * L.strapX, L.footH + L.bagH * 0.50, sz * (L.bagD * 0.5 + 0.005 * S));
      animGroup.add(strap);

      const rivetTop = makeMesh(`reed_rivet_top_${sideTag}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * L.strapX, L.footH + L.bagH * 0.82, sz * (L.bagD * 0.5 + 0.013 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`reed_rivet_bot_${sideTag}`, rivetGeo, matBrass);
      rivetBot.position.set(sx * L.strapX, L.footH + L.bagH * 0.18, sz * (L.bagD * 0.5 + 0.013 * S));
      animGroup.add(rivetBot);
    }
  }
  vStrapGeo.dispose();
  rivetGeo.dispose();

  // Rear woven slip-pocket trim for back_34 visual richness
  const backPocketGeo = makeRoundedBox(L.bagW * 0.44, L.bagH * 0.48, 0.018 * S, 0.006 * S, 1, 2.5);
  const backPocket = makeMesh('reed_back_pocket', backPocketGeo, matReedTrim);
  backPocket.position.set(0, L.footH + L.bagH * 0.44, -(L.bagD * 0.5 + 0.006 * S));
  animGroup.add(backPocket);
  backPocketGeo.dispose();

  // Front leather clasp escutcheon & glowing amber toggle charm
  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.036 * S], [0.044 * S, 0.036 * S], [0.036 * S, -0.042 * S], [0, -0.060 * S], [-0.036 * S, -0.042 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('reed_clasp_plate', claspPlateGeo, matLeather));
  claspPlate.position.set(0, L.lidHingeY - 0.046 * S, L.bagD * 0.5 + 0.006 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspRing = makeMesh('reed_clasp_bezel', new THREE.TorusGeometry(0.020 * S, 0.005 * S, 8, 14), matBrass);
  claspRing.position.set(0, L.lidHingeY - 0.052 * S, L.bagD * 0.5 + 0.016 * S);
  animGroup.add(claspRing);

  const claspGem = markNamedPart(makeMesh(
    'reed_clasp_charm',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0))),
    matCharm,
    false
  ));
  claspGem.position.set(0, L.lidHingeY - 0.052 * S, L.bagD * 0.5 + 0.020 * S);
  animGroup.add(claspGem);

  // Front woven artisan maker's tag decal (unobstructed lower-center front)
  const matPatchDecal = makeCanvasDecal('mat_reed_patch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E6CC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4427';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.setLineDash([8, 6]);
    ctx2d.strokeStyle = '#A97C42';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.setLineDash([]);
    ctx2d.strokeStyle = '#4F8F46';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.30, w * 0.72, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4F8F46';
    for (const [lx, ly, ang] of [[0.40, 0.52, -0.7], [0.54, 0.40, -0.5], [0.52, 0.58, 0.6]]) {
      ctx2d.save();
      ctx2d.translate(w * lx, h * ly);
      ctx2d.rotate(ang);
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, 14, 6, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('REED CRAFT', w * 0.5, h * 0.84, w - 48);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('reed_front_patch', baseMesh, matPatchDecal, [0.16 * S, 0.08 * S], {
    face: '+z',
    offsetUV: [0, -0.072 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Hero Asymmetry: Left Side Brass D-Ring + Cloth Bandana Tassel | Right Side Woven Mini Pouch
  const sideTabGeo = makeRoundedBox(0.018 * S, 0.056 * S, 0.034 * S, 0.005 * S, 1, 2.5);
  const tabL = makeMesh('reed_side_tab_l', sideTabGeo, matLeather);
  tabL.position.set(L.bagW * 0.5 + 0.003 * S, L.lidHingeY - 0.052 * S, 0);
  animGroup.add(tabL);
  sideTabGeo.dispose();

  const ringL = makeMesh('reed_side_ring_l', new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 14), matBrass);
  ringL.rotation.y = Math.PI * 0.5;
  ringL.position.set(L.bagW * 0.5 + 0.018 * S, L.lidHingeY - 0.068 * S, 0);
  animGroup.add(ringL);

  const ribbonGeo = makeTaperedTube(
    [
      [L.bagW * 0.5 + 0.016 * S, L.lidHingeY - 0.078 * S, 0],
      [L.bagW * 0.5 + 0.032 * S, L.lidHingeY - 0.130 * S, 0.018 * S],
      [L.bagW * 0.5 + 0.038 * S, L.lidHingeY - 0.195 * S, 0.028 * S],
      [L.bagW * 0.5 + 0.032 * S, L.lidHingeY - 0.245 * S, 0.014 * S]
    ],
    [0.012 * S, 0.022 * S, 0.026 * S, 0.010 * S],
    12, 8, { profile: 'ribbon', aspect: 0.32 }
  );
  const ribbonMesh = markNamedPart(makeMesh('reed_side_ribbon_l', ribbonGeo, matCloth));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const knotMesh = makeMesh('reed_side_knot_l', makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.06 }), matCloth);
  knotMesh.position.set(L.bagW * 0.5 + 0.022 * S, L.lidHingeY - 0.088 * S, 0.006 * S);
  animGroup.add(knotMesh);

  const sidePouchGeo = makeRoundedBox(0.052 * S, L.bagH * 0.44, L.bagD * 0.56, 0.012 * S, 2, 2.5);
  const sidePouch = markNamedPart(makeMesh('reed_side_pouch_r', sidePouchGeo, matReedTrim));
  sidePouch.position.set(-(L.bagW * 0.5 + 0.016 * S), L.footH + L.bagH * 0.42, 0);
  animGroup.add(sidePouch);
  sidePouchGeo.dispose();

  const pouchFlapGeo = makeRoundedBox(0.056 * S, 0.042 * S, L.bagD * 0.58, 0.010 * S, 1, 2.6);
  const pouchFlap = makeMesh('reed_side_pouch_flap_r', pouchFlapGeo, matLeather);
  pouchFlap.position.set(-(L.bagW * 0.5 + 0.018 * S), L.footH + L.bagH * 0.62, 0);
  animGroup.add(pouchFlap);
  pouchFlapGeo.dispose();

  const pouchStud = makeMesh('reed_side_pouch_stud_r', new THREE.SphereGeometry(0.011 * S, 8, 6), matBrass);
  pouchStud.position.set(-(L.bagW * 0.5 + 0.046 * S), L.footH + L.bagH * 0.58, 0);
  animGroup.add(pouchStud);

  // 3. Interior Linen Liner & Optional Foraging Contents
  const innerW = L.bagW - L.wallT * 2 - 0.016 * S;
  const innerD = L.bagD - L.wallT * 2 - 0.016 * S;
  const linerGeo = makeRoundedBox(innerW, 0.045 * S, innerD, 0.010 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('reed_interior_liner', linerGeo, matCloth));
  linerMesh.position.set(0, L.footH + L.bagH * 0.26, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  if (hasForageContents) {
    const contentY = L.footH + L.bagH * 0.46;
    const scrollLen = innerW * 0.64;
    const scrollGeo = makeTaperedTube(
      [[-scrollLen * 0.5, 0, 0], [0, 0.004 * S, 0], [scrollLen * 0.5, 0, 0]],
      0.032 * S, 10, 10, { profile: 'round' }
    );
    const scrollMesh = markNamedPart(makeMesh('reed_forage_scroll', scrollGeo, matParchment));
    scrollMesh.position.set(-innerW * 0.08, contentY, -innerD * 0.16);
    scrollMesh.rotation.y = 0.12;
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const scrollTie = makeMesh('reed_scroll_tie', new THREE.TorusGeometry(0.034 * S, 0.005 * S, 6, 12), matLeather);
    scrollTie.rotation.y = Math.PI * 0.5 + 0.12;
    scrollTie.position.set(-innerW * 0.08, contentY + 0.003 * S, -innerD * 0.16);
    animGroup.add(scrollTie);

    const herbClusterGeo = makeSmoothBlob(0.056 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.85, seed: 11
    });
    const herbCluster = markNamedPart(makeMesh('reed_forage_herbs', herbClusterGeo, matHerb));
    herbCluster.position.set(innerW * 0.16, contentY + 0.012 * S, innerD * 0.10);
    animGroup.add(herbCluster);
    herbClusterGeo.dispose();

    const leafGeo = makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.5, scaleY: 0.35, scaleZ: 0.8, seed: 5 });
    for (const [li, lx, ly, lz, ry] of [
      [1, 0.22, 0.042, 0.14, 0.5],
      [2, 0.10, 0.048, 0.04, -0.7],
      [3, 0.18, 0.050, -0.02, 1.2]
    ]) {
      const leaf = makeMesh(`reed_herb_leaf_${li}`, leafGeo, matHerb);
      leaf.position.set(innerW * lx, contentY + ly * S, innerD * lz);
      leaf.rotation.set(0.25, ry, 0.15);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const fireflyJar = markNamedPart(makeMesh(
      'reed_firefly_charm',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))),
      matCharm,
      false
    ));
    fireflyJar.position.set(-innerW * 0.20, contentY + 0.028 * S, innerD * 0.16);
    fireflyJar.rotation.set(0.2, 0.6, 0.15);
    animGroup.add(fireflyJar);
  }

  // 4. Hinged Vaulted Woven Reed Lid + Braided Top Handle (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.bagW * 1.01, L.bagW * 0.96, L.lidH, L.bagD * 1.01, L.bagD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('reed_bag_lid', lidGeo, matReed));
  lidMesh.position.set(0, L.lidH * 0.5, L.bagD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.038 * S, 0.040 * S, L.lidH + 0.012 * S, L.bagD + 0.018 * S, L.bagD + 0.020 * S, L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.018 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.strapX], [2, L.strapX]]) {
    const band = makeMesh(`reed_lid_strap_${bIdx}`, lidBandGeo, matLeather);
    band.position.set(bx, L.lidH * 0.5, L.bagD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('reed_lid_hasp', haspGeo, matLeather));
  hasp.position.set(0, -0.010 * S, L.bagD + 0.010 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Top braided carry handle mounted on lidOffset so it articulates cleanly with the lid
  const hSpan = L.bagW * 0.22;
  const hBaseY = L.lidH + L.archH - 0.010 * S;
  const handleGeo = makeTaperedTube(
    [
      [-hSpan, hBaseY, L.bagD * 0.5],
      [-hSpan * 0.92, hBaseY + 0.068 * S, L.bagD * 0.5],
      [0, hBaseY + 0.098 * S, L.bagD * 0.5],
      [hSpan * 0.92, hBaseY + 0.068 * S, L.bagD * 0.5],
      [hSpan, hBaseY, L.bagD * 0.5]
    ],
    [0.013 * S, 0.015 * S, 0.017 * S, 0.015 * S, 0.013 * S],
    18, 8, { profile: 'round' }
  );
  const handleMesh = markNamedPart(makeMesh('reed_top_handle', handleGeo, matReedTrim));
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.032 * S, 0.007 * S, 1, 2.6));
  for (const [fIdx, fx] of [['l', hSpan], ['r', -hSpan]]) {
    const ferrule = makeMesh(`reed_handle_ferrule_${fIdx}`, ferruleGeo, matBrass);
    ferrule.position.set(fx, hBaseY + 0.004 * S, L.bagD * 0.5);
    lidOffset.add(ferrule);
  }
  ferruleGeo.dispose();

  // 5. Standard Hardware Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.bagH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.bagD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_reed_bag_body',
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