// Asset: plastic_geometry_compass | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'plastic_geometry_compass',
  name: 'Plastic Geometry Compass',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'educational_tool', 'hinged_legs', 'customizable_colorway'],
  sceneTags: ['geometry', 'compass', 'drafting', 'math', 'school', 'science', 'edu', 'plastic', 'stationery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the knurled top handle for floating educational callout or angle readout',
    pencil_tip_fx: 'At the graphite pencil tip for circular arc drawing trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classroom_blue',
      options: ['classroom_blue', 'studio_coral', 'mint_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    legSpreadDeg: {
      type: 'number',
      group: 'proportion',
      default: 32,
      min: 16,
      max: 52,
      step: 4
    },
    hasProtractorArc: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDraftingPlinth: {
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classroom Blue Compass',
      values: { colorway: 'classroom_blue', accentColor: '', legSpreadDeg: 32, hasProtractorArc: true, hasDraftingPlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Student Compass',
      values: { colorway: 'mint_pastel', accentColor: '', legSpreadDeg: 18, hasProtractorArc: false, hasDraftingPlinth: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Studio Coral Divider',
      values: { colorway: 'studio_coral', accentColor: '', legSpreadDeg: 48, hasProtractorArc: true, hasDraftingPlinth: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Telemetry Drafting Display',
      values: { colorway: 'classroom_blue', accentColor: '#00E5FF', legSpreadDeg: 36, hasProtractorArc: true, hasDraftingPlinth: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Coral Compass on Plinth',
      values: { colorway: 'studio_coral', accentColor: '#FF9E2C', legSpreadDeg: 44, hasProtractorArc: false, hasDraftingPlinth: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'transparent_geometry_protractor',
    'plastic_drafting_set_square',
    'clear_metric_classroom_ruler',
    'student_geometry_tin_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classroom_blue', 'studio_coral', 'mint_pastel'], 'classroom_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const legSpreadDeg = clamp(options.legSpreadDeg, 16, 52, 32);
  const hasProtractorArc = options.hasProtractorArc !== undefined ? Boolean(options.hasProtractorArc) : true;
  const hasDraftingPlinth = options.hasDraftingPlinth !== undefined ? Boolean(options.hasDraftingPlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, legSpreadDeg, hasProtractorArc, hasDraftingPlinth, nightMode, scale: scaleVal
  });

  const PALETTES = {
    classroom_blue: { plastic: '#2F6FD6', trim: '#EBF2FA', pencil: '#F2B83B', plinth: '#232C3B', glow: '#00E5FF', eraser: '#F48FB1' },
    studio_coral:   { plastic: '#E05A47', trim: '#FFF6E5', pencil: '#3B8C5A', plinth: '#2A2528', glow: '#FF9E2C', eraser: '#F8A5B8' },
    mint_pastel:    { plastic: '#38A386', trim: '#EAF6F2', pencil: '#E89B3C', plinth: '#222F33', glow: '#4CE8B0', eraser: '#F497AE' }
  };
  const pal = PALETTES[colorway] || PALETTES.classroom_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const halfSpreadRad = (legSpreadDeg * 0.5) * Math.PI / 180;
  const plinthH = hasDraftingPlinth ? 0.10 * S : 0;
  const plinthFootH = hasDraftingPlinth ? 0.022 * S : 0;
  const baseTopY = plinthH + plinthFootH;
  const rPlinth = 0.48 * S;
  const legTotalLen = 0.86 * S;
  const hingeY = baseTopY + legTotalLen * Math.cos(halfSpreadRad);
  const handleH = 0.22 * S;
  const legW = 0.064 * S;
  const legD = 0.044 * S;
  const rArc = 0.36 * S;
  const pencilTilt = 0.155;
  const L = strictLayout({
    S, halfSpreadRad, plinthH, plinthFootH, baseTopY, rPlinth,
    legTotalLen, hingeY, handleH, legW, legD, rArc, pencilTilt
  });

  const matPlastic = makeMat('mat_compass_plastic', 'primary_surface', {
    color: pal.plastic, roughness: 0.40, metalness: 0.04, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_compass_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_compass_steel', 'metal_hardware', {
    color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_compass_dark_metal', 'metal_hardware', {
    color: '#3B434F', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matPlinth = makeMat('mat_compass_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
  });
  const matPencil = makeMat('mat_compass_pencil', 'cloth_accent', {
    color: pal.pencil, roughness: 0.48, metalness: 0.03
  });
  const matWood = makeMat('mat_compass_wood', 'wood_natural', {
    color: '#D8A97C', roughness: 0.76, metalness: 0.02
  });
  const matEraser = makeMat('mat_compass_eraser', 'organic_skin', {
    color: pal.eraser, roughness: 0.82, metalness: 0.0, microKind: 'rubber'
  });
  const matAcrylic = makeMat('mat_compass_acrylic', 'glass_clear', {
    color: '#CBEBFF', roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.58, depthWrite: false
  });
  const matGlow = makeMat('mat_compass_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classroom_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_compass_plastic) matByName.mat_compass_plastic.color.set(p.plastic);
    if (matByName.mat_compass_trim) matByName.mat_compass_trim.color.set(p.trim);
    if (matByName.mat_compass_pencil) matByName.mat_compass_pencil.color.set(p.pencil);
    if (matByName.mat_compass_plinth) matByName.mat_compass_plinth.color.set(p.plinth);
    if (matByName.mat_compass_eraser) matByName.mat_compass_eraser.color.set(p.eraser);
    if (matByName.mat_compass_glow) {
      matByName.mat_compass_glow.color.set(gHex);
      setDayEmissive(matByName.mat_compass_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_compass_glow, gHex, 1.45);
    }
  });

  if (hasDraftingPlinth) {
    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinth * 0.96, 0],
      [L.rPlinth, L.plinthH * 0.18],
      [L.rPlinth, L.plinthH * 0.80],
      [L.rPlinth * 0.94, L.plinthH],
      [0, L.plinthH]
    ], 32);
    const plinthMesh = markNamedPart(makeMesh('drafting_plinth_base', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthFootH, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rPlinth * 0.97, 0.011 * S, 8, 32);
    const rimMesh = makeMesh('drafting_plinth_rim', rimGeo, matSteel);
    rimMesh.rotation.x = Math.PI * 0.5;
    rimMesh.position.set(0, L.plinthFootH + L.plinthH * 0.86, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.056 * S, L.plinthFootH], [0, L.plinthFootH]
    ], 12);
    for (let fi = 0; fi < 4; fi++) {
      const ang = (fi * Math.PI * 0.5) + Math.PI * 0.25;
      const foot = makeMesh(`drafting_plinth_foot_${fi + 1}`, footGeo, matDarkMetal);
      foot.position.set(Math.cos(ang) * L.rPlinth * 0.72, 0, Math.sin(ang) * L.rPlinth * 0.72);
      animGroup.add(foot);
    }
    footGeo.dispose();

    const matGridDecal = makeCanvasDecal('mat_compass_grid_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rOuter = w * 0.46;
      ctx2d.fillStyle = '#1D2633';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(180, 215, 245, 0.22)';
      ctx2d.lineWidth = 2;
      for (let i = 1; i < 16; i++) {
        const p = (w / 16) * i;
        ctx2d.beginPath(); ctx2d.moveTo(p, 0); ctx2d.lineTo(p, h); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(0, p); ctx2d.lineTo(w, p); ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#6CC4FF';
      ctx2d.lineWidth = 4;
      for (const frac of [0.35, 0.65, 0.92]) {
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * frac, 0, Math.PI * 2);
        ctx2d.stroke();
      }
      for (let d = 0; d < 360; d += 15) {
        const a = d * Math.PI / 180;
        const r0 = d % 45 === 0 ? rOuter * 0.82 : rOuter * 0.87;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
        ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.94, cy + Math.sin(a) * rOuter * 0.94);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#EBF2FA';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('0°', cx, cy - rOuter * 0.68, 80);
      ctx2d.fillText('180°', cx, cy + rOuter * 0.76, 90);
    }, {
      width: 512, height: 512, clipCircle: true, roughness: 0.76, metalness: 0.04,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.06, nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const capDiam = L.rPlinth * 2 * 0.94 * 0.90;
    mountSurfaceDecal('drafting_plinth_grid', plinthMesh, matGridDecal, [capDiam, capDiam], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const plaqueHousing = markNamedPart(makeMesh(
      'drafting_plaque_bezel',
      makeRoundedBox(0.28 * S, 0.074 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness),
      matSteel
    ));
    mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_compass_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#121822';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 7;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('GEOMETRY COMPASS', w * 0.5, h * 0.48, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 24px monospace';
      ctx2d.fillText(`SPREAD ${Math.round(legSpreadDeg)}° · EDU SERIES`, w * 0.5, h * 0.78, w - 56);
    }, {
      width: 512, height: 144, transparent: false, roughness: 0.28, metalness: 0.12,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('drafting_plaque_face', plaqueHousing, matPlaque, [0.236 * S, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // ---- Top Hinge Yoke & Knurled Twisting Handle ----
  const headGroup = makeGroup('compass_head_assembly');
  headGroup.position.set(0, L.hingeY, 0);
  animGroup.add(headGroup);

  const yokeCoreGeo = makeRoundedBox(0.118 * S, 0.102 * S, 0.072 * S, 0.022 * S, 3, roleProfile.smoothness);
  const yokeCore = markNamedPart(makeMesh('compass_hinge_yoke', yokeCoreGeo, matPlastic));
  yokeCore.position.set(0, 0.018 * S, 0);
  headGroup.add(yokeCore);
  yokeCoreGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.068 * S, 0.048 * S], [0.068 * S, 0.048 * S],
    [0.058 * S, -0.044 * S], [0, -0.066 * S], [-0.058 * S, -0.044 * S]
  ], 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }));
  const boltGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.012 * S], [0.024 * S, 0.018 * S], [0, 0.018 * S]
  ], 16);
  const slotGeo = makeRoundedBox(0.034 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const cheek = makeMesh(`compass_hinge_cheek_${tag}`, cheekGeo, matTrim);
    cheek.position.set(0, 0.008 * S, sz * 0.036 * S);
    headGroup.add(cheek);

    const bolt = makeMesh(`compass_hinge_bolt_${tag}`, boltGeo, matSteel);
    bolt.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    bolt.position.set(0, 0, sz * 0.042 * S);
    headGroup.add(bolt);

    const slot = makeMesh(`compass_hinge_slot_${tag}`, slotGeo, matDarkMetal);
    slot.position.set(0, 0, sz * 0.060 * S);
    headGroup.add(slot);
  }
  cheekGeo.dispose();
  boltGeo.dispose();
  slotGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0.056 * S],
    [0.038 * S, 0.056 * S],
    [0.026 * S, 0.088 * S],
    [0.032 * S, 0.115 * S],
    [0.034 * S, 0.056 * S + L.handleH * 0.78],
    [0.028 * S, 0.056 * S + L.handleH * 0.94],
    [0.016 * S, 0.056 * S + L.handleH],
    [0, 0.056 * S + L.handleH]
  ], 20);
  const handleMesh = markNamedPart(makeMesh('compass_top_handle', handleGeo, matPlastic));
  headGroup.add(handleMesh);
  handleGeo.dispose();

  const fluteGeo = makeRoundedBox(0.008 * S, L.handleH * 0.54, 0.010 * S, 0.003 * S, 1, 2.4);
  for (let fi = 0; fi < 8; fi++) {
    const ang = (fi / 8) * Math.PI * 2;
    const flute = makeMesh(`compass_handle_flute_${fi + 1}`, fluteGeo, matTrim);
    flute.position.set(Math.cos(ang) * 0.033 * S, 0.056 * S + L.handleH * 0.48, Math.sin(ang) * 0.033 * S);
    flute.rotation.y = -ang;
    headGroup.add(flute);
  }
  fluteGeo.dispose();

  const capRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0055 * S, 8, 20);
  const capRing = makeMesh('compass_handle_accent_ring', capRingGeo, matGlow, false);
  capRing.rotation.x = Math.PI * 0.5;
  capRing.position.set(0, 0.056 * S + L.handleH * 0.86, 0);
  headGroup.add(capRing);
  capRingGeo.dispose();

  // ---- Shared Molded Leg Geometry ----
  const upperLegLen = L.legTotalLen * 0.72;
  const legBeamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.legW * 0.58, 0.024 * S],
    [L.legW * 0.58, 0.024 * S],
    [L.legW * 0.42, -upperLegLen],
    [-L.legW * 0.42, -upperLegLen]
  ], L.legD, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const legGrooveGeo = makeRecessedPanel(L.legW * 0.56, upperLegLen * 0.62, 0.016 * S, 0.008 * S, 0.010 * S, 0.003 * S);
  const legInlayGeo = makeRoundedBox(0.009 * S, upperLegLen * 0.48, 0.006 * S, 0.002 * S, 1, 2.4);

  // ---- Left Leg: Steel Needle Leg (-X side) ----
  const legNeedlePivot = markNamedPart(mountPivotAtLocal('leg_needle_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'compass_leg_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-32, 0] }
  }));
  const legNeedleOffset = makeOffsetGroup(legNeedlePivot, 'leg_needle_offset', { rot: [0, 0, -L.halfSpreadRad] });

  const needleBeam = markNamedPart(makeMesh('compass_needle_leg', legBeamGeo, matPlastic));
  legNeedleOffset.add(needleBeam);

  for (const sz of [-1, 1]) {
    const groove = makeMesh(`compass_needle_groove_${sz > 0 ? 'f' : 'b'}`, legGrooveGeo, matTrim);
    groove.position.set(0, -upperLegLen * 0.48, sz * (L.legD * 0.5 - 0.003 * S));
    if (sz < 0) groove.rotation.y = Math.PI;
    legNeedleOffset.add(groove);
  }
  const needleInlay = makeMesh('compass_needle_inlay', legInlayGeo, matGlow, false);
  needleInlay.position.set(0, -upperLegLen * 0.48, L.legD * 0.5 + 0.001 * S);
  legNeedleOffset.add(needleInlay);

  const needleCollarGeo = makeRoundedBox(L.legW * 1.12, 0.072 * S, L.legD * 1.18, 0.012 * S, 2, roleProfile.smoothness);
  const needleCollar = makeMesh('compass_needle_collar', needleCollarGeo, matTrim);
  needleCollar.position.set(0, -upperLegLen, 0);
  legNeedleOffset.add(needleCollar);
  needleCollarGeo.dispose();

  const needleRestLen = L.legTotalLen - upperLegLen;
  const chuckGeo = makeLatheProfile([
    [0, -needleRestLen],
    [0.0028 * S, -needleRestLen + 0.016 * S],
    [0.0075 * S, -needleRestLen * 0.52],
    [0.014 * S, -needleRestLen * 0.46],
    [0.016 * S, -needleRestLen * 0.10],
    [0.022 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 16);
  const needlePoint = markNamedPart(makeMesh('compass_steel_needle', chuckGeo, matSteel));
  needlePoint.position.set(0, -upperLegLen, 0);
  legNeedleOffset.add(needlePoint);
  chuckGeo.dispose();

  const thumbScrewGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.030 * S],
    [0.024 * S, 0.032 * S], [0.026 * S, 0.048 * S], [0.022 * S, 0.056 * S], [0, 0.056 * S]
  ], 16);
  const needleScrew = makeMesh('compass_needle_thumbscrew', thumbScrewGeo, matSteel);
  needleScrew.rotation.z = Math.PI * 0.5;
  needleScrew.position.set(-L.legW * 0.48, -upperLegLen, 0);
  legNeedleOffset.add(needleScrew);

  // ---- Right Leg: Pencil Holder Leg (+X side) ----
  const legPencilPivot = markNamedPart(mountPivotAtLocal('leg_pencil_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'compass_leg_pencil',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 32] }
  }));
  const legPencilOffset = makeOffsetGroup(legPencilPivot, 'leg_pencil_offset', { rot: [0, 0, L.halfSpreadRad] });

  const pencilBeam = markNamedPart(makeMesh('compass_pencil_leg', legBeamGeo, matPlastic));
  legPencilOffset.add(pencilBeam);

  for (const sz of [-1, 1]) {
    const groove = makeMesh(`compass_pencil_groove_${sz > 0 ? 'f' : 'b'}`, legGrooveGeo, matTrim);
    groove.position.set(0, -upperLegLen * 0.48, sz * (L.legD * 0.5 - 0.003 * S));
    if (sz < 0) groove.rotation.y = Math.PI;
    legPencilOffset.add(groove);
  }
  const pencilInlay = makeMesh('compass_pencil_inlay', legInlayGeo, matGlow, false);
  pencilInlay.position.set(0, -upperLegLen * 0.48, L.legD * 0.5 + 0.001 * S);
  legPencilOffset.add(pencilInlay);

  legBeamGeo.dispose();
  legGrooveGeo.dispose();
  legInlayGeo.dispose();

  const clampY = -L.legTotalLen + 0.22 * S * Math.cos(L.pencilTilt);
  const clampX = 0.22 * S * Math.sin(L.pencilTilt);
  const clampBridgeGeo = makeRoundedBox(clampX + 0.055 * S, 0.074 * S, L.legD * 1.18, 0.012 * S, 2, roleProfile.smoothness);
  const clampBridge = markNamedPart(makeMesh('compass_pencil_clamp', clampBridgeGeo, matTrim));
  clampBridge.position.set(clampX * 0.45, clampY, 0);
  legPencilOffset.add(clampBridge);
  clampBridgeGeo.dispose();

  const sleeveGeo = makeLatheProfile([
    [0, -0.048 * S], [0.032 * S, -0.048 * S], [0.034 * S, 0.048 * S], [0, 0.048 * S]
  ], 18);
  const clampSleeve = makeMesh('compass_pencil_sleeve', sleeveGeo, matPlastic);
  clampSleeve.position.set(clampX, clampY, 0);
  clampSleeve.rotation.z = -L.pencilTilt;
  legPencilOffset.add(clampSleeve);
  sleeveGeo.dispose();

  const clampScrew = makeMesh('compass_clamp_thumbscrew', thumbScrewGeo, matSteel);
  clampScrew.rotation.z = -Math.PI * 0.5;
  clampScrew.position.set(clampX + 0.026 * S, clampY, 0);
  legPencilOffset.add(clampScrew);
  thumbScrewGeo.dispose();

  // ---- Hexagonal Drafting Pencil Clamped in Sleeve ----
  const pencilGroup = makeGroup('compass_pencil_assembly');
  pencilGroup.position.set(0, -L.legTotalLen, 0);
  pencilGroup.rotation.z = -L.pencilTilt;
  legPencilOffset.add(pencilGroup);

  const rPencil = 0.021 * S;
  const leadH = 0.032 * S;
  const coneH = 0.095 * S;
  const shaftH = 0.34 * S;
  const ferruleH = 0.042 * S;
  const eraserH = 0.038 * S;

  const leadGeo = makeLatheProfile([
    [0, 0], [rPencil * 0.34, leadH], [0, leadH]
  ], 10);
  const leadMesh = makeMesh('compass_pencil_lead', leadGeo, matDarkMetal);
  pencilGroup.add(leadMesh);
  leadGeo.dispose();

  const coneGeo = makeLatheProfile([
    [0, leadH - 0.002 * S], [rPencil * 0.34, leadH - 0.002 * S], [rPencil, coneH], [0, coneH]
  ], 12);
  const coneMesh = makeMesh('compass_pencil_wood_cone', coneGeo, matWood);
  pencilGroup.add(coneMesh);
  coneGeo.dispose();

  const shaftGeo = makeFaceted(makeLatheProfile([
    [0, coneH - 0.002 * S], [rPencil, coneH - 0.002 * S], [rPencil, coneH + shaftH], [0, coneH + shaftH]
  ], 6));
  const shaftMesh = markNamedPart(makeMesh('compass_pencil_shaft', shaftGeo, matPencil));
  pencilGroup.add(shaftMesh);
  shaftGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, coneH + shaftH - 0.002 * S],
    [rPencil * 1.04, coneH + shaftH - 0.002 * S],
    [rPencil * 1.04, coneH + shaftH + ferruleH],
    [0, coneH + shaftH + ferruleH]
  ], 16);
  const ferruleMesh = makeMesh('compass_pencil_ferrule', ferruleGeo, matSteel);
  pencilGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const eraserGeo = makeLatheProfile([
    [0, coneH + shaftH + ferruleH - 0.002 * S],
    [rPencil * 0.96, coneH + shaftH + ferruleH - 0.002 * S],
    [rPencil * 0.96, coneH + shaftH + ferruleH + eraserH * 0.72],
    [rPencil * 0.74, coneH + shaftH + ferruleH + eraserH],
    [0, coneH + shaftH + ferruleH + eraserH]
  ], 14);
  const eraserMesh = makeMesh('compass_pencil_eraser', eraserGeo, matEraser);
  pencilGroup.add(eraserMesh);
  eraserGeo.dispose();

  // ---- Optional Graduated Protractor Locking Arc ----
  if (hasProtractorArc) {
    const arcPts = [];
    const arcSpan = L.halfSpreadRad + 0.16;
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const a = -Math.PI * 0.5 - arcSpan + (2 * arcSpan * i) / steps;
      arcPts.push([Math.cos(a) * L.rArc, L.hingeY + Math.sin(a) * L.rArc, 0]);
    }
    const arcGeo = makeTaperedTube(arcPts, 0.015 * S, 24, 8, {
      profile: 'strap', aspect: 1.55, widthHint: [0, 0, 1]
    });
    const arcMesh = markNamedPart(makeMesh('compass_protractor_arc', arcGeo, matAcrylic, false));
    animGroup.add(arcMesh);
    arcGeo.dispose();

    const guideCollarGeo = makeRoundedBox(0.036 * S, 0.044 * S, L.legD * 1.24, 0.008 * S, 2, roleProfile.smoothness);
    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
      const a = -Math.PI * 0.5 + sgn * L.halfSpreadRad;
      const collar = makeMesh(`compass_arc_guide_${sideTag}`, guideCollarGeo, matSteel);
      collar.position.set(Math.cos(a) * L.rArc, L.hingeY + Math.sin(a) * L.rArc, 0);
      collar.rotation.z = sgn * L.halfSpreadRad;
      animGroup.add(collar);
    }
    guideCollarGeo.dispose();

    const lockBlockGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.058 * S, 0.012 * S, 2, roleProfile.smoothness);
    const lockBlock = markNamedPart(makeMesh('compass_arc_lock_housing', lockBlockGeo, matTrim));
    lockBlock.position.set(0, L.hingeY - L.rArc, 0);
    animGroup.add(lockBlock);
    lockBlockGeo.dispose();

    const lockKnobGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.026 * S, 0.016 * S], [0.020 * S, 0.022 * S], [0, 0.022 * S]
    ], 16);
    for (const sz of [-1, 1]) {
      const knob = makeMesh(`compass_arc_lock_knob_${sz > 0 ? 'f' : 'b'}`, lockKnobGeo, matSteel);
      knob.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      knob.position.set(0, L.hingeY - L.rArc, sz * 0.026 * S);
      animGroup.add(knob);
    }
    lockKnobGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hingeY - L.rArc, 0.050 * S], {
      role: 'energy_core',
      order: 'XYZ',
      axes: ['z'],
      idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    corePivot.add(makeMesh('compass_arc_lock_indicator', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();
  }

  // ---- Sockets & Analytical Collider ----
  addSocket('label_anchor', animGroup, [0, L.hingeY + 0.056 * S + L.handleH + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('pencil_tip_fx', legPencilOffset, [0, -L.legTotalLen, 0], [0, 0, 0], {
    accepts: ['vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_compass_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}