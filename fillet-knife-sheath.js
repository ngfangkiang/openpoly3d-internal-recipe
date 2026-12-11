// Asset: fillet_knife_sheath | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy artisan leather fillet knife sheath with brass chape, hollow throat, hinged snap-strap, rear belt loop & optional honing rod sleeve.

export const meta = {
  id: 'fillet_knife_sheath',
  name: 'Fillet Knife Sheath',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'tool_storage', 'customizable_colorway'],
  sceneTags: ['fishing', 'cozy', 'fillet', 'knife', 'sheath', 'leather', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Hollow top throat opening for inserting a fillet knife blade',
    top_stack: 'Top arch of the hinged retention strap when closed',
    slot_1: 'Side brass D-ring anchor for a lanyard, carabiner, or float bobber'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'saddle_leather',
      options: ['saddle_leather', 'harbor_navy', 'pine_ranger']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sheathLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasHoningSleeve: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Saddle Leather Angler Sheath',
      values: { colorway: 'saddle_leather', accentColor: '', sheathLength: 0.34, hasHoningSleeve: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Brook Trout Sheath',
      values: { colorway: 'pine_ranger', accentColor: '', sheathLength: 0.26, hasHoningSleeve: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Deep-Sea Fillet Scabbard',
      values: { colorway: 'harbor_navy', accentColor: '', sheathLength: 0.44, hasHoningSleeve: true, openAmount: 0.7, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Pier Glow Sheath',
      values: { colorway: 'harbor_navy', accentColor: '#00E5FF', sheathLength: 0.36, hasHoningSleeve: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Slim Field Belt Sheath',
      values: { colorway: 'saddle_leather', accentColor: '#FF9E2C', sheathLength: 0.38, hasHoningSleeve: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'fishing_fillet_knife',
    'wooden_tackle_box',
    'brass_fish_scaler',
    'cedar_cleaning_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['saddle_leather', 'harbor_navy', 'pine_ranger'], 'saddle_leather');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sheathLength = clamp(options.sheathLength, 0.26, 0.44, 0.34);
  const hasHoningSleeve = options.hasHoningSleeve !== undefined ? Boolean(options.hasHoningSleeve) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, sheathLength, hasHoningSleeve, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    saddle_leather: { leather: '#7C4827', trim: '#4E2A14', lining: '#291911', brass: '#D4A24C', steel: '#B8C4D0', cord: '#3B8C5A', wood: '#9C6B3F', glow: '#FF9E2C' },
    harbor_navy:    { leather: '#2F4663', trim: '#1D2C40', lining: '#141B26', brass: '#D9AE59', steel: '#C2CDD9', cord: '#C93B4B', wood: '#875C36', glow: '#00E5FF' },
    pine_ranger:    { leather: '#3A5E46', trim: '#253D2D', lining: '#1A261E', brass: '#CFA049', steel: '#B4C0CC', cord: '#D4A24C', wood: '#7D512C', glow: '#7CFF6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.saddle_leather;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = sheathLength * S;
  const footH = 0.014 * S;
  const chapeH = 0.068 * S;
  const throatY = totalH;
  const throatW = 0.092 * S;
  const throatD = 0.042 * S;
  const midW = 0.082 * S;
  const midD = 0.036 * S;
  const tipW = 0.044 * S;
  const tipD = 0.024 * S;
  const collarH = 0.026 * S;
  const cuffH = 0.036 * S;
  const hingeY = throatY - collarH * 0.15;
  const hingeZ = -throatD * 0.52;
  const rRivet = 0.0052 * S;
  const rRing = 0.015 * S;
  const rRod = 0.0065 * S;
  const rBead = 0.012 * S;

  const L = strictLayout({
    S, totalH, footH, chapeH, throatY, throatW, throatD, midW, midD, tipW, tipD,
    collarH, cuffH, hingeY, hingeZ, rRivet, rRing, rRod, rBead, hasHoningSleeve
  });

  // Hoisted scabbard cross-sections (rounded-almond profile: fuller spine -X, tapered edge +X)
  const makeScabbardProfile = (hw, hd) => [
    [0, -hd],
    [hw * 0.58, -hd * 0.84],
    [hw, -hd * 0.22],
    [hw, hd * 0.22],
    [hw * 0.58, hd * 0.84],
    [0, hd],
    [-hw * 0.68, hd * 0.92],
    [-hw, hd * 0.34],
    [-hw, -hd * 0.34],
    [-hw * 0.68, -hd * 0.92]
  ];
  const sTip = makeScabbardProfile(L.tipW * 0.5, L.tipD * 0.5);
  const sMid = makeScabbardProfile(L.midW * 0.5, L.midD * 0.5);
  const sThroat = makeScabbardProfile(L.throatW * 0.5, L.throatD * 0.5);

  const matLeather = makeMat('mat_sheath_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_sheath_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.03,
    microTexture: true, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matLining = makeMat('mat_sheath_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_sheath_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_sheath_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matCord = makeMat('mat_sheath_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matWood = makeMat('mat_sheath_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matGlow = makeMat('mat_sheath_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.saddle_leather;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sheath_leather) matByName.mat_sheath_leather.color.set(p.leather);
    if (matByName.mat_sheath_trim) matByName.mat_sheath_trim.color.set(p.trim);
    if (matByName.mat_sheath_lining) matByName.mat_sheath_lining.color.set(p.lining);
    if (matByName.mat_sheath_brass) matByName.mat_sheath_brass.color.set(p.brass);
    if (matByName.mat_sheath_steel) matByName.mat_sheath_steel.color.set(p.steel);
    if (matByName.mat_sheath_cord) matByName.mat_sheath_cord.color.set(p.cord);
    if (matByName.mat_sheath_wood) matByName.mat_sheath_wood.color.set(p.wood);
    if (matByName.mat_sheath_glow) {
      matByName.mat_sheath_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sheath_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_sheath_glow, gHex, 1.35);
    }
  });

  // 1. Primary Leather Scabbard Body
  const bodyGeo = makeLoftSurface(
    [
      [0, L.chapeH * 0.72, 0],
      [0, L.totalH * 0.48, 0],
      [0, L.throatY - L.collarH * 0.4, 0]
    ],
    [
      { t: 0.0, profile: sTip, scale: 1.0 },
      { t: 0.52, profile: sMid, scale: 1.0 },
      { t: 1.0, profile: sThroat, scale: 1.0 }
    ],
    { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const bodyMesh = markNamedPart(makeMesh('sheath_body', bodyGeo, matLeather));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Raised stitched welt strip along the +X cutting edge
  const weltGeo = makeTaperedTube(
    [
      [L.tipW * 0.44, L.chapeH * 0.86, 0],
      [L.midW * 0.47, L.totalH * 0.48, 0],
      [L.throatW * 0.48, L.throatY - L.collarH * 0.55, 0]
    ],
    [0.0085 * S, 0.0105 * S, 0.0115 * S],
    14, 8,
    { profile: 'd_trim', aspect: 1.15, normalHint: [1, 0, 0] }
  );
  const weltMesh = markNamedPart(makeMesh('sheath_welt_edge', weltGeo, matTrim));
  animGroup.add(weltMesh);
  weltGeo.dispose();

  // 2. Chunky Brass Tip Chape & Flat Foot Base
  const chapeGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [
      [0, L.footH * 0.65, 0],
      [0, L.chapeH * 0.55, 0],
      [0, L.chapeH, 0]
    ],
    [
      { t: 0.0, profile: sTip, scale: 0.76 },
      { t: 0.55, profile: sTip, scale: 1.04 },
      { t: 1.0, profile: sTip, scale: 1.14 }
    ],
    { tubularSeg: 8, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  ));
  const chapeMesh = markNamedPart(makeMesh('sheath_tip_chape', chapeGeo, matBrass));
  animGroup.add(chapeMesh);
  chapeGeo.dispose();

  const chapeFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tipW * 0.96, L.footH, L.tipD * 1.12, 0.004 * S, 2, 2.4));
  const chapeFoot = markNamedPart(makeMesh('sheath_chape_foot', chapeFootGeo, matBrass));
  chapeFoot.position.set(0, L.footH * 0.5, 0);
  animGroup.add(chapeFoot);
  chapeFootGeo.dispose();

  const drainGeo = new THREE.TorusGeometry(0.0068 * S, 0.0024 * S, 6, 12);
  const drainGrommet = makeMesh('sheath_drain_grommet', drainGeo, matBrass);
  drainGrommet.position.set(-L.tipW * 0.14, L.chapeH * 0.62, L.tipD * 0.52);
  animGroup.add(drainGrommet);
  drainGeo.dispose();

  // 3. Leather Mouth Cuff, Hollow Brass Throat Collar & Recessed Blade Cavity
  const cuffGeo = makeRoundedBox(L.throatW * 1.09, L.cuffH, L.throatD * 1.16, 0.009 * S, 2, 2.35);
  const cuffMesh = markNamedPart(makeMesh('sheath_mouth_cuff', cuffGeo, matTrim));
  cuffMesh.position.set(0, L.throatY - L.collarH - L.cuffH * 0.38, 0);
  animGroup.add(cuffMesh);
  cuffGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.throatW * 1.12, L.collarH, L.throatD * 1.18,
    0.011 * S, L.collarH * 0.78, 0.005 * S, { upAxis: '+y' }
  ));
  const collarMesh = markNamedPart(makeMesh('sheath_throat_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.throatY - L.collarH * 0.42, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const cavityGeo = makeRecessedPanel(
    L.throatW * 0.86, L.collarH * 0.72, L.throatD * 0.78,
    0.007 * S, L.collarH * 0.62, 0.003 * S, { upAxis: '+y' }
  );
  const cavityMesh = markNamedPart(makeMesh('sheath_throat_cavity', cavityGeo, matLining));
  cavityMesh.position.set(0, L.throatY - L.collarH * 0.44, 0);
  animGroup.add(cavityMesh);
  cavityGeo.dispose();

  // 4. Chunky Brass Welt Rivets (Front + Back)
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetFracs = [0.26, 0.40, 0.54, 0.68, 0.82];
  for (const [idx, frac] of rivetFracs.entries()) {
    const ry = L.chapeH + (L.throatY - L.chapeH - L.collarH) * frac;
    const rx = (L.tipW + (L.throatW - L.tipW) * frac) * 0.42;
    const rz = (L.tipD + (L.throatD - L.tipD) * frac) * 0.43;
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`sheath_rivet_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(rx, ry, sz * rz);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 5. Front Raised Stitched Patch + 256px Embossed Fish Emblem Decal
  const patchW = L.midW * 0.72;
  const patchH = L.totalH * 0.34;
  const patchD = 0.011 * S;
  const patchGeo = makeRoundedBox(patchW, patchH, patchD, 0.005 * S, 2, 2.3);
  const patchMesh = markNamedPart(makeMesh('sheath_front_patch', patchGeo, matTrim));
  patchMesh.position.set(-L.midW * 0.05, L.totalH * 0.47, L.midD * 0.48);
  animGroup.add(patchMesh);
  patchGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_sheath_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2211';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([12, 8]);
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.setLineDash([]);
    // Stylized cozy trout/fillet fish silhouette
    ctx2d.fillStyle = '#E6B85C';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.46, w * 0.22, h * 0.16, -Math.PI * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.58);
    ctx2d.lineTo(w * 0.20, h * 0.68);
    ctx2d.lineTo(w * 0.28, h * 0.48);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#3E2211';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.62, h * 0.42, 7, 0, Math.PI * 2);
    ctx2d.fill();
    // Wave lines & stamped label
    ctx2d.strokeStyle = '#C99642';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.76);
    ctx2d.quadraticCurveTo(w * 0.36, h * 0.70, w * 0.50, h * 0.76);
    ctx2d.quadraticCurveTo(w * 0.64, h * 0.82, w * 0.78, h * 0.76);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2D08B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ANGLER', w * 0.5, h * 0.24, w - 44);
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.18 });
  mountSurfaceDecal('sheath_emblem_decal', patchMesh, matEmblemDecal, [patchW * 0.84, patchH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Stationary front brass snap stud (mates with hinged retention strap)
  const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.012 * S, 0.005 * S], [0.0085 * S, 0.009 * S], [0, 0.010 * S]
  ], 12));
  const frontStud = markNamedPart(makeMesh('sheath_front_stud', studGeo, matBrass));
  frontStud.rotation.x = Math.PI * 0.5;
  frontStud.position.set(0, L.throatY - L.collarH - L.cuffH * 0.42, L.throatD * 0.56);
  animGroup.add(frontStud);
  studGeo.dispose();

  // 6. Rear Sculpted Belt-Loop Bridge (for back_34 richness)
  const beltLoopGeo = makeTaperedTube(
    [
      [0, L.throatY - L.collarH * 0.8, -L.throatD * 0.38],
      [0, L.throatY - L.totalH * 0.16, -L.throatD * 0.96],
      [0, L.throatY - L.totalH * 0.38, -L.midD * 0.98],
      [0, L.throatY - L.totalH * 0.48, -L.midD * 0.38]
    ],
    [0.017 * S, 0.018 * S, 0.018 * S, 0.017 * S],
    14, 8,
    { profile: 'strap', aspect: 0.32, normalHint: [0, 0, -1] }
  );
  const beltLoop = markNamedPart(makeMesh('sheath_belt_loop', beltLoopGeo, matTrim));
  animGroup.add(beltLoop);
  beltLoopGeo.dispose();

  const beltKeeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const beltKeeper = markNamedPart(makeMesh('sheath_belt_keeper', beltKeeperGeo, matBrass));
  beltKeeper.position.set(0, L.throatY - L.totalH * 0.44, -L.midD * 0.62);
  animGroup.add(beltKeeper);
  beltKeeperGeo.dispose();

  const rearRivetGeo = new THREE.SphereGeometry(L.rRivet * 1.15, 8, 6);
  for (const [rIdx, ry] of [[1, L.throatY - L.collarH * 1.05], [2, L.throatY - L.totalH * 0.47]]) {
    const rr = makeMesh(`sheath_belt_rivet_${rIdx}`, rearRivetGeo, matBrass);
    rr.position.set(0, ry, -L.throatD * 0.58);
    animGroup.add(rr);
  }
  rearRivetGeo.dispose();

  // 7. Hinged Leather Retention Strap (Zeroed Rest Pose via lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const strapArchH = 0.042 * S;
  const strapSpanZ = L.throatD * 1.12;
  const strapGeo = makeTaperedTube(
    [
      [0, -0.006 * S, 0.004 * S],
      [0, strapArchH * 0.92, strapSpanZ * 0.16],
      [0, strapArchH, strapSpanZ * 0.56],
      [0, strapArchH * 0.42, strapSpanZ * 0.96],
      [0, -L.collarH - L.cuffH * 0.30, strapSpanZ + 0.005 * S]
    ],
    [0.015 * S, 0.015 * S, 0.016 * S, 0.015 * S, 0.014 * S],
    18, 8,
    { profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0] }
  );
  const strapMesh = markNamedPart(makeMesh('sheath_retention_strap', strapGeo, matTrim));
  lidOffset.add(strapMesh);
  strapGeo.dispose();

  const snapCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.0125 * S, 0], [0.013 * S, 0.005 * S], [0.009 * S, 0.008 * S], [0, 0.0085 * S]
  ], 12));
  const snapCap = markNamedPart(makeMesh('sheath_snap_cap', snapCapGeo, matBrass));
  snapCap.rotation.x = Math.PI * 0.5;
  snapCap.position.set(0, -L.collarH - L.cuffH * 0.28, strapSpanZ + 0.009 * S);
  lidOffset.add(snapCap);
  snapCapGeo.dispose();

  const snapJewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0058 * S, 0)));
  const snapJewel = makeMesh('sheath_snap_jewel', snapJewelGeo, matGlow, false);
  snapJewel.position.set(0, -L.collarH - L.cuffH * 0.28, strapSpanZ + 0.0175 * S);
  lidOffset.add(snapJewel);
  snapJewelGeo.dispose();

  // 8. Optional Side Honing-Rod Sleeve, Brass D-Ring & Glow Lanyard Bead
  if (L.hasHoningSleeve) {
    const sleeveX = -L.midW * 0.56 - L.rRod * 0.7;
    const loopGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.3);
    for (const [lIdx, ly] of [[1, L.totalH * 0.34], [2, L.totalH * 0.66]]) {
      const lp = makeMesh(`sheath_honing_loop_${lIdx}`, loopGeo, matTrim);
      lp.position.set(sleeveX + 0.006 * S, ly, 0);
      animGroup.add(lp);
    }
    loopGeo.dispose();

    const rodLen = L.totalH * 0.56;
    const rodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rRod * 0.55, 0.006 * S], [L.rRod, 0.025 * S], [L.rRod, rodLen], [0, rodLen]
    ], 10));
    const honingRod = markNamedPart(makeMesh('sheath_honing_rod', rodGeo, matSteel));
    honingRod.position.set(sleeveX, L.totalH * 0.22, 0);
    animGroup.add(honingRod);
    rodGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rRod * 1.45, 0], [L.rRod * 1.55, 0.014 * S], [0, 0.014 * S]
    ], 10));
    const honingFerrule = makeMesh('sheath_honing_ferrule', ferruleGeo, matBrass);
    honingFerrule.position.set(sleeveX, L.totalH * 0.22 + rodLen - 0.004 * S, 0);
    animGroup.add(honingFerrule);
    ferruleGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, 0], [L.rRod * 1.5, 0.004 * S], [L.rRod * 1.95, 0.028 * S], [L.rRod * 1.7, 0.056 * S], [0, 0.062 * S]
    ], 12);
    const honingHandle = markNamedPart(makeMesh('sheath_honing_handle', handleGeo, matWood));
    honingHandle.position.set(sleeveX, L.totalH * 0.22 + rodLen + 0.008 * S, 0);
    animGroup.add(honingHandle);
    handleGeo.dispose();

    // Side brass D-ring + paracord lanyard with glow bead
    const dTabGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.3);
    const dTab = makeMesh('sheath_d_tab', dTabGeo, matTrim);
    dTab.position.set(L.throatW * 0.50, L.throatY - L.collarH - L.cuffH * 0.35, 0);
    animGroup.add(dTab);
    dTabGeo.dispose();

    const dRingGeo = new THREE.TorusGeometry(L.rRing, 0.0036 * S, 8, 14);
    const dRing = markNamedPart(makeMesh('sheath_d_ring', dRingGeo, matBrass));
    dRing.rotation.y = Math.PI * 0.5;
    dRing.position.set(L.throatW * 0.56 + L.rRing * 0.55, L.throatY - L.collarH - L.cuffH * 0.35, 0);
    animGroup.add(dRing);
    dRingGeo.dispose();

    const cordTopX = L.throatW * 0.56 + L.rRing * 0.72;
    const cordTopY = L.throatY - L.collarH - L.cuffH * 0.35 - L.rRing * 0.75;
    const cordGeo = makeTaperedTube(
      [
        [cordTopX, cordTopY, 0.002 * S],
        [cordTopX + 0.012 * S, cordTopY - 0.036 * S, 0.006 * S],
        [cordTopX + 0.008 * S, cordTopY - 0.072 * S, 0.0],
        [cordTopX - 0.002 * S, cordTopY - 0.036 * S, -0.006 * S],
        [cordTopX, cordTopY, -0.002 * S]
      ],
      [0.0038 * S, 0.0038 * S, 0.0042 * S, 0.0038 * S, 0.0038 * S],
      16, 6,
      { profile: 'round' }
    );
    const lanyardCord = markNamedPart(makeMesh('sheath_lanyard_cord', cordGeo, matCord));
    animGroup.add(lanyardCord);
    cordGeo.dispose();

    const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBead, 0)));
    const lanyardBead = markNamedPart(makeMesh('sheath_lanyard_bead', beadGeo, matGlow, false));
    lanyardBead.position.set(cordTopX + 0.008 * S, cordTopY - 0.074 * S, 0);
    lanyardBead.rotation.set(0.25, 0.5, 0.15);
    animGroup.add(lanyardBead);
    beadGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.throatY - L.collarH * 0.25, 0], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, strapArchH + 0.008 * S, strapSpanZ * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.throatW * 0.58 + L.rRing, L.throatY - L.collarH - L.cuffH * 0.35, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_sheath_body',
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