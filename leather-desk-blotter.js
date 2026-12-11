// Asset: leather_desk_blotter | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stitched leather desk blotter with recessed ivory blotting pad, rear brass pen tray, optional brass corner guards, and detective writing set.
export const meta = {
  id: 'leather_desk_blotter',
  name: 'Leather Desk Blotter',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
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
  affordances: ['collectible_pickup', 'desk_accessory', 'writing_surface', 'customizable_colorway'],
  sceneTags: ['blotter', 'leather', 'desk', 'detective', 'study', 'stationery', 'tray_kit', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor at the center of the desk blotter',
    top_stack: 'Center of the blotting paper surface for placing letters, clues, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oxblood_mahogany',
      options: ['oxblood_mahogany', 'cognac_saddlery', 'british_racing_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blotterWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.64,
      step: 0.04
    },
    hasWritingSet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerGuards: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Oxblood Executive Blotter',
      values: { colorway: 'oxblood_mahogany', accentColor: '', blotterWidth: 0.56, hasWritingSet: true, hasCornerGuards: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Blotter',
      values: { colorway: 'cognac_saddlery', accentColor: '', blotterWidth: 0.44, hasWritingSet: false, hasCornerGuards: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Detective Desk Set',
      values: { colorway: 'british_racing_green', accentColor: '', blotterWidth: 0.64, hasWritingSet: true, hasCornerGuards: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Study Blotter',
      values: { colorway: 'oxblood_mahogany', accentColor: '#FF9E2C', blotterWidth: 0.58, hasWritingSet: true, hasCornerGuards: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Gilded Pad',
      values: { colorway: 'cognac_saddlery', accentColor: '#00E5FF', blotterWidth: 0.52, hasWritingSet: false, hasCornerGuards: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_magnifying_glass',
    'detective_case_dossier',
    'antique_banker_lamp',
    'leather_evidence_satchel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oxblood_mahogany', 'cognac_saddlery', 'british_racing_green'], 'oxblood_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blotterWidth = clamp(options.blotterWidth, 0.44, 0.64, 0.56);
  const hasWritingSet = options.hasWritingSet !== undefined ? Boolean(options.hasWritingSet) : true;
  const hasCornerGuards = options.hasCornerGuards !== undefined ? Boolean(options.hasCornerGuards) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, blotterWidth, hasWritingSet, hasCornerGuards, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    oxblood_mahogany:     { leather: '#5E2424', leatherTrim: '#421818', felt: '#2C2224', paper: '#F5EBD6', wood: '#6E4226', brass: '#D4A24C', metalDark: '#363C45', seal: '#B8293D' },
    cognac_saddlery:      { leather: '#8C4E27', leatherTrim: '#663619', felt: '#332820', paper: '#FAF3E3', wood: '#5A341C', brass: '#DFB054', metalDark: '#3E434D', seal: '#C9442E' },
    british_racing_green: { leather: '#214A38', leatherTrim: '#163326', felt: '#1D2924', paper: '#F3ECE0', wood: '#5E3820', brass: '#D9AA4E', metalDark: '#2F363D', seal: '#A8263A' }
  };
  const pal = PALETTES[colorway] || PALETTES.oxblood_mahogany;
  const sealHex = resolveHex(accentColor, pal.seal);

  const padW = blotterWidth * S;
  const padD = padW * 0.68;
  const feltH = 0.006 * S;
  const frameH = 0.024 * S;
  const railW = 0.046 * S;
  const recessD = 0.012 * S;
  const frameTopY = feltH + frameH - 0.002 * S;
  const recessFloorY = frameTopY - recessD;
  const innerW = padW - railW * 2 - 0.010 * S;
  const innerD = padD - railW * 2 - 0.010 * S;
  const paperH = 0.007 * S;
  const paperTopY = recessFloorY + paperH - 0.001 * S;
  const flapW = 0.056 * S;
  const flapH = 0.010 * S;
  const trayW = Math.min(innerW * 0.64, 0.25 * S);
  const trayH = 0.016 * S;
  const trayD = 0.036 * S;
  const trayZ = -padD * 0.5 + railW * 0.52;
  const trayTopY = frameTopY + trayH - 0.003 * S;
  const trayFloorY = trayTopY - 0.010 * S;

  const L = strictLayout({
    S, padW, padD, feltH, frameH, railW, recessD, frameTopY, recessFloorY,
    innerW, innerD, paperH, paperTopY, flapW, flapH,
    trayW, trayH, trayD, trayZ, trayTopY, trayFloorY
  });

  const matFelt = makeMat('mat_blotter_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_blotter_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather'
  });
  const matLeatherTrim = makeMat('mat_blotter_leather_trim', 'secondary_trim', {
    color: pal.leatherTrim, roughness: 0.62, metalness: 0.05, microKind: 'leather'
  });
  const matPaper = makeMat('mat_blotter_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
  });
  const matWood = makeMat('mat_blotter_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.54, metalness: 0.04, microKind: 'wood'
  });
  const matBrass = makeMat('mat_blotter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_blotter_metal_dark', 'metal_hardware', {
    color: pal.metalDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_blotter_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.42,
    side: THREE.FrontSide, depthWrite: false
  });
  const matSealAccent = makeMat('mat_blotter_seal', 'emissive_core', {
    color: sealHex, roughness: 0.14, metalness: 0.08,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.12,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oxblood_mahogany;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_blotter_felt) matByName.mat_blotter_felt.color.set(p.felt);
    if (matByName.mat_blotter_leather) matByName.mat_blotter_leather.color.set(p.leather);
    if (matByName.mat_blotter_leather_trim) matByName.mat_blotter_leather_trim.color.set(p.leatherTrim);
    if (matByName.mat_blotter_paper) matByName.mat_blotter_paper.color.set(p.paper);
    if (matByName.mat_blotter_wood) matByName.mat_blotter_wood.color.set(p.wood);
    if (matByName.mat_blotter_brass) matByName.mat_blotter_brass.color.set(p.brass);
    if (matByName.mat_blotter_metal_dark) matByName.mat_blotter_metal_dark.color.set(p.metalDark);
    if (matByName.mat_blotter_seal) {
      matByName.mat_blotter_seal.color.set(sHex);
      setDayEmissive(matByName.mat_blotter_seal, sHex, 0.12);
      setNightEmissive(matByName.mat_blotter_seal, sHex, 1.25);
    }
  });

  const feltGeo = makeRoundedBox(L.padW - 0.016 * S, L.feltH, L.padD - 0.016 * S, 0.003 * S, 2, 2.5);
  const feltMesh = markNamedPart(makeMesh('blotter_felt_base', feltGeo, matFelt));
  feltMesh.position.set(0, L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const frameGeo = makeRecessedPanel(L.padW, L.frameH, L.padD, L.railW, L.recessD, 0.007 * S, { upAxis: '+y' });
  const frameMesh = markNamedPart(makeMesh('blotter_leather_frame', frameGeo, matLeather));
  frameMesh.position.set(0, L.feltH + L.frameH * 0.5 - 0.002 * S, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const paperGeo = makeRoundedBox(L.innerW, L.paperH, L.innerD, 0.002 * S, 1, 2.8);
  const paperMesh = markNamedPart(makeMesh('blotter_paper_sheet', paperGeo, matPaper));
  paperMesh.position.set(0, L.recessFloorY + L.paperH * 0.5 - 0.001 * S, 0);
  animGroup.add(paperMesh);
  paperGeo.dispose();

  const matPaperDecal = makeCanvasDecal('mat_blotter_paper_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EBD6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C49A45';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = '#9C7838';
    ctx2d.lineWidth = 1.5;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = '#4A3624';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CASE DOSSIER · ARCHIVE', w * 0.5, 58, w - 80);

    ctx2d.strokeStyle = 'rgba(110, 82, 54, 0.28)';
    ctx2d.lineWidth = 1.5;
    for (let i = 0; i < 6; i++) {
      const ly = 104 + i * 38;
      ctx2d.beginPath();
      ctx2d.moveTo(46, ly);
      ctx2d.lineTo(w - 46, ly);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = 'rgba(54, 42, 34, 0.55)';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.moveTo(64, 140);
    ctx2d.bezierCurveTo(96, 126, 124, 152, 168, 136);
    ctx2d.bezierCurveTo(192, 128, 224, 148, 260, 138);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(42, 30, 26, 0.16)';
    ctx2d.beginPath();
    ctx2d.ellipse(124, 212, 18, 11, -0.3, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.arc(146, 220, 4.5, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = 'rgba(180, 138, 62, 0.55)';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(w - 78, h - 66, 26, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w - 78, h - 98);
    ctx2d.lineTo(w - 78, h - 34);
    ctx2d.moveTo(w - 110, h - 66);
    ctx2d.lineTo(w - 46, h - 66);
    ctx2d.stroke();
  }, { width: 512, height: 384, roughness: 0.84, metalness: 0.02 });
  mountSurfaceDecal('blotter_paper_decal', paperMesh, matPaperDecal, [L.innerW * 0.94, L.innerD * 0.94], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const flapGeo = makeRoundedBox(L.flapW, L.flapH, L.padD - 0.012 * S, 0.005 * S, 2, 2.3);
  const rivetGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const fx = sgn * (L.padW * 0.5 - L.flapW * 0.5 + 0.001 * S);
    const flap = markNamedPart(makeMesh(`blotter_side_flap_${tag}`, flapGeo, matLeatherTrim));
    flap.position.set(fx, L.frameTopY + L.flapH * 0.5 - 0.003 * S, 0);
    animGroup.add(flap);

    const innerEdgeX = sgn * (L.padW * 0.5 - L.flapW + 0.006 * S);
    const stitchPts = [
      [innerEdgeX, L.frameTopY + L.flapH - 0.002 * S, -L.padD * 0.44],
      [innerEdgeX, L.frameTopY + L.flapH - 0.002 * S, 0],
      [innerEdgeX, L.frameTopY + L.flapH - 0.002 * S, L.padD * 0.44]
    ];
    const stitchGeo = makeTaperedTube(stitchPts, 0.0026 * S, 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    animGroup.add(makeMesh(`blotter_stitch_rail_${tag}`, stitchGeo, matBrass));
    stitchGeo.dispose();

    for (const [ri, rz] of [[1, -L.padD * 0.34], [2, L.padD * 0.34]]) {
      const riv = makeMesh(`blotter_side_rivet_${tag}_${ri}`, rivetGeo, matBrass);
      riv.position.set(fx - sgn * 0.010 * S, L.frameTopY + L.flapH - 0.001 * S, rz);
      animGroup.add(riv);
    }
  }
  flapGeo.dispose();

  const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.007 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }));
  const trayMesh = markNamedPart(makeMesh('blotter_pen_tray', trayGeo, matBrass));
  trayMesh.position.set(0, L.frameTopY + L.trayH * 0.5 - 0.003 * S, L.trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const trayCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.trayH + 0.004 * S, L.trayD + 0.004 * S, 0.004 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`blotter_tray_cap_${sgn > 0 ? 'l' : 'r'}`, trayCapGeo, matBrass);
    cap.position.set(sgn * (L.trayW * 0.5 + 0.004 * S), L.frameTopY + L.trayH * 0.5 - 0.002 * S, L.trayZ);
    animGroup.add(cap);
  }
  trayCapGeo.dispose();

  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.011 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  const frontPlaque = markNamedPart(makeMesh('blotter_front_plaque', frontPlaqueGeo, matBrass));
  mountOnBounds(frontPlaque, frameMesh, '+z', 0.003 * S, [0, 0, 0], animGroup);
  frontPlaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_blotter_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BA5C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F7DC8C';
    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LONDON · 1894', w * 0.5, h * 0.66, w - 24);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.45 });
  mountSurfaceDecal('blotter_front_plaque_decal', frontPlaque, matPlaqueDecal, [0.084 * S, 0.0085 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('blotter_rear_nameplate', rearPlateGeo, matBrass));
  mountOnBounds(rearPlate, frameMesh, '-z', 0.003 * S, [0, 0, 0], animGroup);
  rearPlateGeo.dispose();

  if (hasCornerGuards) {
    const cgArm = 0.068 * S;
    const cgBand = 0.022 * S;
    const guardPts = [
      [0, 0],
      [cgArm, 0],
      [cgArm, cgBand],
      [cgBand, cgBand],
      [cgBand, cgArm],
      [0, cgArm]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.008 * S, 0.0025 * S, {
      axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const studGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const corners = [
      ['lf', 1, 1, Math.PI],
      ['rf', -1, 1, Math.PI * 0.5],
      ['rb', -1, -1, 0],
      ['lb', 1, -1, -Math.PI * 0.5]
    ];
    for (const [cTag, sx, sz, ry] of corners) {
      const cx = sx * (L.padW * 0.5 + 0.004 * S);
      const cz = sz * (L.padD * 0.5 + 0.004 * S);
      const guard = makeMesh(`blotter_corner_guard_${cTag}`, guardGeo, matBrass);
      guard.rotation.y = ry;
      guard.position.set(cx, L.frameTopY + L.flapH + 0.002 * S, cz);
      animGroup.add(guard);

      const stud = makeMesh(`blotter_corner_stud_${cTag}`, studGeo, matBrass);
      stud.position.set(sx * (L.padW * 0.5 - 0.012 * S), L.frameTopY + L.flapH + 0.007 * S, sz * (L.padD * 0.5 - 0.012 * S));
      animGroup.add(stud);
    }
    guardGeo.dispose();
    studGeo.dispose();
  }

  if (hasWritingSet) {
    // 1. Fountain Pen resting inside the rear brass pen tray
    const penLen = Math.min(L.trayW - 0.032 * S, 0.165 * S);
    const rPen = 0.0068 * S;
    const penY = L.trayFloorY + rPen + 0.001 * S;
    const penBarrelGeo = makeLatheProfile([
      [0, -penLen * 0.48],
      [rPen * 0.72, -penLen * 0.45],
      [rPen, -penLen * 0.15],
      [rPen * 0.96, penLen * 0.25],
      [rPen * 0.62, penLen * 0.42],
      [0, penLen * 0.42]
    ], 12);
    const penBarrel = markNamedPart(makeMesh('blotter_fountain_pen', penBarrelGeo, matWood));
    penBarrel.rotation.z = -Math.PI * 0.5;
    penBarrel.position.set(0, penY, L.trayZ);
    animGroup.add(penBarrel);
    penBarrelGeo.dispose();

    const penBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rPen * 0.98, -0.007 * S],
      [rPen * 1.12, -0.005 * S],
      [rPen * 1.12, 0.005 * S],
      [rPen * 0.98, 0.007 * S]
    ], 12));
    const penBand = makeMesh('blotter_pen_band', penBandGeo, matBrass);
    penBand.rotation.z = -Math.PI * 0.5;
    penBand.position.set(penLen * 0.04, penY, L.trayZ);
    animGroup.add(penBand);
    penBandGeo.dispose();

    const nibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, -0.004 * S],
      [0.024 * S, 0],
      [0, 0.004 * S],
      [-0.004 * S, 0]
    ], 0.0028 * S, 0.0008 * S, { axis: 'y', bevelSegments: 1 }));
    const penNib = makeMesh('blotter_pen_nib', nibGeo, matBrass);
    penNib.position.set(penLen * 0.41, penY, L.trayZ);
    animGroup.add(penNib);
    nibGeo.dispose();

    const penClip = makeMesh('blotter_pen_clip', makeRoundedBox(penLen * 0.28, 0.003 * S, 0.004 * S, 0.001 * S, 1, 2.5), matDarkMetal);
    penClip.position.set(-penLen * 0.26, penY + rPen + 0.0015 * S, L.trayZ);
    animGroup.add(penClip);

    const penFinial = makeMesh('blotter_pen_finial', new THREE.SphereGeometry(rPen * 0.68, 8, 6), matSealAccent, false);
    penFinial.position.set(-penLen * 0.48, penY, L.trayZ);
    animGroup.add(penFinial);

    // 2. Vintage Curved Rocker Blotter on right-rear paper zone
    const rockerX = L.innerW * 0.23;
    const rockerZ = -L.innerD * 0.08;
    const rockerL = 0.112 * S;
    const rockerW = 0.056 * S;
    const rockerArchH = 0.022 * S;
    const rockerGroup = new THREE.Group();
    rockerGroup.name = 'rocker_blotter_group';
    rockerGroup.position.set(rockerX, L.paperTopY - 0.001 * S, rockerZ);
    rockerGroup.rotation.y = -0.22;
    animGroup.add(rockerGroup);

    const rockerPts = [
      [-rockerL * 0.5, rockerArchH],
      [rockerL * 0.5, rockerArchH],
      [rockerL * 0.44, rockerArchH * 0.48],
      [rockerL * 0.24, 0.004 * S],
      [0, 0],
      [-rockerL * 0.24, 0.004 * S],
      [-rockerL * 0.44, rockerArchH * 0.48]
    ];
    const rockerBodyGeo = makeBeveledExtrude(rockerPts, rockerW, 0.0035 * S, {
      axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
    });
    const rockerBody = markNamedPart(makeMesh('blotter_rocker_body', rockerBodyGeo, matWood));
    rockerGroup.add(rockerBody);
    rockerBodyGeo.dispose();

    const rockerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(rockerL * 0.96, 0.007 * S, rockerW + 0.004 * S, 0.0025 * S, 1, 2.6));
    const rockerTrim = makeMesh('blotter_rocker_plate', rockerTrimGeo, matBrass);
    rockerTrim.position.set(0, rockerArchH + 0.003 * S, 0);
    rockerGroup.add(rockerTrim);
    rockerTrimGeo.dispose();

    const rKnob = 0.017 * S;
    const knobGeo = makeLatheProfile([
      [0, 0],
      [rKnob * 0.62, 0],
      [rKnob * 0.46, 0.012 * S],
      [rKnob, 0.026 * S],
      [rKnob * 0.88, 0.038 * S],
      [0, 0.044 * S]
    ], 14);
    const rockerKnob = markNamedPart(makeMesh('blotter_rocker_knob', knobGeo, matWood));
    rockerKnob.position.set(0, rockerArchH + 0.005 * S, 0);
    rockerGroup.add(rockerKnob);
    knobGeo.dispose();

    const knobCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rKnob * 0.45, 0],
      [rKnob * 0.32, 0.006 * S],
      [0, 0.008 * S]
    ], 10));
    const rockerKnobCap = makeMesh('blotter_rocker_finial', knobCapGeo, matBrass);
    rockerKnobCap.position.set(0, rockerArchH + 0.047 * S, 0);
    rockerGroup.add(rockerKnobCap);
    knobCapGeo.dispose();

    // 3. Faceted Glass Inkwell on left-rear paper zone
    const inkX = -L.innerW * 0.30;
    const inkZ = -L.innerD * 0.20;
    const rInk = 0.028 * S;
    const inkH = 0.044 * S;

    const inkGlassGeo = makeFaceted(makeLatheProfile([
      [0, 0],
      [rInk, 0],
      [rInk * 1.04, inkH * 0.68],
      [rInk * 0.62, inkH],
      [rInk * 0.62, inkH + 0.012 * S],
      [0, inkH + 0.012 * S]
    ], 8));
    const inkGlass = markNamedPart(makeMesh('blotter_inkwell_glass', inkGlassGeo, matGlass, false));
    inkGlass.position.set(inkX, L.paperTopY - 0.001 * S, inkZ);
    animGroup.add(inkGlass);
    inkGlassGeo.dispose();

    const inkCoreGeo = makeLatheProfile([
      [0, 0.008 * S],
      [rInk * 0.80, 0.008 * S],
      [rInk * 0.82, inkH * 0.62],
      [0, inkH * 0.62]
    ], 10);
    const inkCore = makeMesh('blotter_inkwell_liquid', inkCoreGeo, matSealAccent, false);
    inkCore.position.set(inkX, L.paperTopY - 0.001 * S, inkZ);
    animGroup.add(inkCore);
    inkCoreGeo.dispose();

    const inkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, inkH + 0.006 * S],
      [rInk * 0.72, inkH + 0.006 * S],
      [rInk * 0.72, inkH + 0.018 * S],
      [rInk * 0.56, inkH + 0.026 * S],
      [0, inkH + 0.028 * S]
    ], 12));
    const inkCap = markNamedPart(makeMesh('blotter_inkwell_cap', inkCapGeo, matBrass));
    inkCap.position.set(inkX, L.paperTopY - 0.001 * S, inkZ);
    animGroup.add(inkCap);
    inkCapGeo.dispose();

    // 4. Wax Seal Stamp & Fresh Wax Medallion on front-right paper zone
    const sealX = L.innerW * 0.28;
    const sealZ = L.innerD * 0.24;
    const rSeal = 0.015 * S;
    const stampDieGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rSeal, 0],
      [rSeal * 0.82, 0.012 * S],
      [rSeal * 0.45, 0.022 * S],
      [0, 0.022 * S]
    ], 12));
    const stampDie = markNamedPart(makeMesh('blotter_seal_stamp_die', stampDieGeo, matBrass));
    stampDie.position.set(sealX, L.paperTopY - 0.001 * S, sealZ);
    animGroup.add(stampDie);
    stampDieGeo.dispose();

    const stampHandleGeo = makeLatheProfile([
      [0, 0.020 * S],
      [rSeal * 0.42, 0.020 * S],
      [rSeal * 0.34, 0.036 * S],
      [rSeal * 0.68, 0.056 * S],
      [rSeal * 0.55, 0.070 * S],
      [0, 0.074 * S]
    ], 12);
    const stampHandle = makeMesh('blotter_seal_stamp_handle', stampHandleGeo, matWood);
    stampHandle.position.set(sealX, L.paperTopY - 0.001 * S, sealZ);
    animGroup.add(stampHandle);
    stampHandleGeo.dispose();

    const waxGeo = makeSmoothBlob(0.018 * S, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.22, scaleZ: 1.0, seed: 19
    });
    const waxDisc = markNamedPart(makeMesh('blotter_wax_medallion', waxGeo, matSealAccent, false));
    waxDisc.position.set(sealX - 0.050 * S, L.paperTopY + 0.002 * S, sealZ + 0.004 * S);
    animGroup.add(waxDisc);
    waxGeo.dispose();

    const matWaxCrest = makeCanvasDecal('mat_blotter_wax_crest', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#9E1F32';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F2C166';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F7DC8C';
      ctx2d.font = 'bold 48px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('M', w * 0.5, h * 0.64, w * 0.55);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.26, metalness: 0.22 });
    mountSurfaceDecal('blotter_wax_crest_decal', waxDisc, matWaxCrest, [0.028 * S, 0.028 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }

  rivetGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.frameTopY * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.paperTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_blotter_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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