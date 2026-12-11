// Asset: glass_magnifying_paperweight | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Optical Crystal Dome & Brass Vernier Bezel
export const meta = {
  id: 'glass_magnifying_paperweight',
  name: 'Glass Magnifying Paperweight',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'desk_paperweight', 'optical_magnifier', 'customizable_colorway'],
  sceneTags: ['detective', 'mystery', 'paperweight', 'magnifier', 'glass', 'desk', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for grabbing or placing the magnifying paperweight on a desk'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_walnut',
      options: ['brass_walnut', 'obsidian_silver', 'emerald_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    domeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.14,
      min: 0.10,
      max: 0.20,
      step: 0.02
    },
    hasCaliperBezel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDeskCard: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brass & Walnut Magnifier',
      values: { colorway: 'brass_walnut', accentColor: '', domeHeight: 0.14, hasCaliperBezel: true, hasDeskCard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Obsidian Dome',
      values: { colorway: 'obsidian_silver', accentColor: '', domeHeight: 0.10, hasCaliperBezel: false, hasDeskCard: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Curator Lens',
      values: { colorway: 'emerald_gold', accentColor: '', domeHeight: 0.20, hasCaliperBezel: true, hasDeskCard: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Reticle Inspector',
      values: { colorway: 'obsidian_silver', accentColor: '#00E5FF', domeHeight: 0.16, hasCaliperBezel: true, hasDeskCard: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Dome on Case Card',
      values: { colorway: 'emerald_gold', accentColor: '#FF9E2C', domeHeight: 0.12, hasCaliperBezel: false, hasDeskCard: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'brass_detective_magnifier',
    'antique_desk_inkwell',
    'wax_sealed_case_file',
    'pocket_brass_compass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_walnut', 'obsidian_silver', 'emerald_gold'], 'brass_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const domeHeight = clamp(options.domeHeight, 0.10, 0.20, 0.14);
  const hasCaliperBezel = options.hasCaliperBezel !== undefined ? Boolean(options.hasCaliperBezel) : true;
  const hasDeskCard = options.hasDeskCard !== undefined ? Boolean(options.hasDeskCard) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, domeHeight, hasCaliperBezel, hasDeskCard, nightMode, scale: S });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    brass_walnut:    { wood: '#6E4726', felt: '#2E5E42', metal: '#D4A24C', iron: '#3A414A', card: '#52341C', paper: '#F3E7CE', accent: '#FF9E2C', glass: '#D8F3FF' },
    obsidian_silver: { wood: '#2B303A', felt: '#4A2632', metal: '#B8C4D0', iron: '#262B33', card: '#222730', paper: '#E8EDF2', accent: '#00E5FF', glass: '#D4F0FF' },
    emerald_gold:    { wood: '#244A3B', felt: '#1D3B30', metal: '#E2B44F', iron: '#34403B', card: '#1E3C31', paper: '#F5EEDB', accent: '#3FB950', glass: '#D9FAEE' }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_walnut;
  const accentHex = resolveHex(accentColor, pal.accent);

  const cardH = 0.018 * S;
  const cardTopY = cardH + 0.006 * S;
  const yBase = hasDeskCard ? (cardTopY - 0.002 * S) : 0;
  const feltH = 0.014 * S;
  const baseH = 0.040 * S;
  const bezelH = 0.032 * S;
  const rFelt = 0.158 * S;
  const rBase = 0.172 * S;
  const rBezel = 0.178 * S;
  const rStage = 0.146 * S;
  const rDome = 0.152 * S;
  const domeH = domeHeight * S;
  const stageTopY = yBase + feltH + baseH + 0.004 * S;
  const domeBotY = stageTopY + 0.002 * S;
  const domeTopY = domeBotY + domeH;

  const L = strictLayout({
    S, cardW: 0.44 * S, cardD: 0.36 * S, cardH, cardTopY, yBase,
    feltH, baseH, bezelH, rFelt, rBase, rBezel, rStage, rDome, domeH,
    stageTopY, domeBotY, domeTopY
  });

  const matWood = makeMat('mat_pw_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
  const matFelt = makeMat('mat_pw_felt', 'cloth_accent', { color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold' });
  const matBrass = makeMat('mat_pw_brass', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
  const matIron = makeMat('mat_pw_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
  const matCard = makeMat('mat_pw_card', 'secondary_trim', { color: pal.card, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
  const matPaper = makeMat('mat_pw_paper', 'primary_surface', { color: pal.paper, roughness: 0.84, metalness: 0.0 });
  const matGlass = makeMat('mat_pw_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false,
    hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.04
  });
  const matAccent = makeMat('mat_pw_accent', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.18,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.20,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matCaustic = makeMat('mat_pw_caustic', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 0.95 : 0.08,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.08,
    nightEmissive: accentHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_walnut;
    const g = rHex(applied.accentColor, p.accent);
    if (matByName.mat_pw_wood) matByName.mat_pw_wood.color.set(p.wood);
    if (matByName.mat_pw_felt) matByName.mat_pw_felt.color.set(p.felt);
    if (matByName.mat_pw_brass) matByName.mat_pw_brass.color.set(p.metal);
    if (matByName.mat_pw_iron) matByName.mat_pw_iron.color.set(p.iron);
    if (matByName.mat_pw_card) matByName.mat_pw_card.color.set(p.card);
    if (matByName.mat_pw_paper) matByName.mat_pw_paper.color.set(p.paper);
    if (matByName.mat_pw_glass) matByName.mat_pw_glass.color.set(p.glass);
    if (matByName.mat_pw_accent) {
      matByName.mat_pw_accent.color.set(g);
      setDayEmissive(matByName.mat_pw_accent, g, 0.20);
      setNightEmissive(matByName.mat_pw_accent, g, 1.40);
    }
    if (matByName.mat_pw_caustic) {
      matByName.mat_pw_caustic.color.set(g);
      setDayEmissive(matByName.mat_pw_caustic, g, 0.08);
      setNightEmissive(matByName.mat_pw_caustic, g, 0.95);
    }
  });

  if (hasDeskCard) {
    const matBoardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.008 * S, 2, 2.5);
    const matBoard = markNamedPart(makeMesh('pw_desk_coaster', matBoardGeo, matCard));
    matBoard.position.set(0, L.cardH * 0.5, 0);
    animGroup.add(matBoard);
    matBoardGeo.dispose();

    const sheetGeo = makeRoundedBox(L.cardW - 0.052 * S, 0.010 * S, L.cardD - 0.052 * S, 0.004 * S, 1, 2.4);
    const sheetMesh = markNamedPart(makeMesh('pw_case_sheet', sheetGeo, matPaper));
    sheetMesh.position.set(0, L.cardH + 0.001 * S, 0);
    animGroup.add(sheetMesh);
    sheetGeo.dispose();

    const matSheetDecal = makeCanvasDecal('mat_pw_sheet_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F3E7CE';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.strokeStyle = 'rgba(110, 71, 38, 0.28)';
      ctx2d.lineWidth = 2;
      for (let gx = 64; gx < w - 36; gx += 48) {
        ctx2d.beginPath(); ctx2d.moveTo(gx, 24); ctx2d.lineTo(gx, h - 24); ctx2d.stroke();
      }
      for (let gy = 64; gy < h - 36; gy += 48) {
        ctx2d.beginPath(); ctx2d.moveTo(24, gy); ctx2d.lineTo(w - 24, gy); ctx2d.stroke();
      }
      ctx2d.fillStyle = '#3A2616';
      ctx2d.font = 'bold 28px serif';
      ctx2d.fillText('CASE FILE 042 · OPTICS', 34, 60, w - 68);
      ctx2d.font = '20px monospace';
      ctx2d.fillText('MAG 3.5X · LONDON ARCHIVE', 34, h - 36, w - 68);
    }, { width: 512, height: 384, roughness: 0.82, metalness: 0.0 });
    mountSurfaceDecal('pw_case_sheet_print', sheetMesh, matSheetDecal, [L.cardW - 0.072 * S, L.cardD - 0.072 * S], {
      face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.cardH + 0.008 * S, 0.044 * S, 0.006 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cap = makeMesh(`pw_card_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
        cap.position.set(sx * (L.cardW * 0.5 - 0.018 * S), L.cardH * 0.5 + 0.002 * S, sz * (L.cardD * 0.5 - 0.018 * S));
        animGroup.add(cap);
      }
    }
    cornerGeo.dispose();
  }

  const feltGeo = makeLatheProfile([
    [0, L.yBase], [L.rFelt * 0.96, L.yBase], [L.rFelt, L.yBase + L.feltH * 0.5],
    [L.rFelt * 0.94, L.yBase + L.feltH], [0, L.yBase + L.feltH]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('pw_felt_pad', feltGeo, matFelt)));
  feltGeo.dispose();

  const woodBaseGeo = makeLatheProfile([
    [0, L.yBase + L.feltH - 0.002 * S],
    [L.rBase * 0.92, L.yBase + L.feltH - 0.002 * S],
    [L.rBase, L.yBase + L.feltH + L.baseH * 0.35],
    [L.rBase * 0.98, L.yBase + L.feltH + L.baseH * 0.85],
    [L.rStage, L.yBase + L.feltH + L.baseH],
    [0, L.yBase + L.feltH + L.baseH]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('pw_wood_base', woodBaseGeo, matWood)));
  woodBaseGeo.dispose();

  const bezelBotY = L.yBase + L.feltH + L.baseH * 0.42;
  const bezelTopY = L.stageTopY + L.bezelH * 0.58;
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rStage * 0.97, bezelBotY],
    [L.rBezel * 0.98, bezelBotY],
    [L.rBezel, bezelBotY + L.bezelH * 0.38],
    [L.rBezel * 0.97, bezelTopY - 0.005 * S],
    [L.rDome + 0.006 * S, bezelTopY],
    [L.rStage * 0.98, bezelTopY - 0.006 * S],
    [L.rStage * 0.97, bezelBotY]
  ], 28));
  animGroup.add(markNamedPart(makeMesh('pw_brass_bezel', bezelGeo, matBrass)));
  bezelGeo.dispose();

  const stageGeo = makeLatheProfile([
    [0, L.yBase + L.feltH + L.baseH - 0.004 * S],
    [L.rStage, L.yBase + L.feltH + L.baseH - 0.004 * S],
    [L.rStage, L.stageTopY],
    [0, L.stageTopY]
  ], 24);
  const stageMesh = markNamedPart(makeMesh('pw_optical_stage', stageGeo, matIron));
  animGroup.add(stageMesh);
  stageGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_pw_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#1E242E';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.94, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.72, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const r0 = i % 3 === 0 ? r * 0.76 : r * 0.84;
      ctx2d.strokeStyle = i % 9 === 0 ? '#FF9E2C' : '#D4A24C';
      ctx2d.lineWidth = i % 3 === 0 ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F5EEDB';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - r * 0.57, 48);
    ctx2d.fillText('S', cx, cy + r * 0.57, 48);
    ctx2d.fillText('E', cx + r * 0.57, cy, 48);
    ctx2d.fillText('W', cx - r * 0.57, cy, 48);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.25 });
  const dialDiam = L.rStage * 2 * 0.88;
  mountSurfaceDecal('pw_compass_dial', stageMesh, matCompassDecal, [dialDiam, dialDiam], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const vernierRing = makeMesh('pw_inner_vernier_ring', new THREE.TorusGeometry(L.rStage * 0.92, 0.006 * S, 8, 28), matBrass);
  vernierRing.rotation.x = Math.PI * 0.5;
  vernierRing.position.set(0, L.stageTopY + 0.005 * S, 0);
  animGroup.add(vernierRing);

  const causticRing = makeMesh('pw_focal_caustic_ring', new THREE.TorusGeometry(L.rStage * 0.83, 0.0035 * S, 6, 28), matCaustic, false);
  causticRing.rotation.x = Math.PI * 0.5;
  causticRing.position.set(0, L.stageTopY + 0.004 * S, 0);
  animGroup.add(causticRing);

  const dartGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.024 * S], [0.009 * S, 0], [0, -0.008 * S], [-0.009 * S, 0]],
    0.008 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const dart = makeMesh(`pw_cardinal_dart_${i + 1}`, dartGeo, matBrass);
    dart.position.set(Math.sin(ang) * L.rStage * 0.72, L.stageTopY + 0.006 * S, Math.cos(ang) * L.rStage * 0.72);
    dart.rotation.y = ang;
    animGroup.add(dart);
  }
  dartGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.stageTopY + 0.014 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: roleProfile.idleMotion.spinRpm > 0 ? 6 : 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.072 * S], [0.012 * S, 0], [0, -0.056 * S], [-0.012 * S, 0]],
    0.007 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const needleMesh = markNamedPart(makeMesh('pw_compass_needle', needleGeo, matBrass));
  corePivot.add(needleMesh);
  needleGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const jewelMesh = markNamedPart(makeMesh('pw_center_jewel', jewelGeo, matAccent, false));
  jewelMesh.position.set(0, 0.009 * S, 0);
  corePivot.add(jewelMesh);
  jewelGeo.dispose();

  const evalDomeR = (y) => {
    const sinT = clamp((y - L.domeBotY) / L.domeH, 0, 1, 0);
    return L.rDome * Math.sqrt(Math.max(0, 1 - sinT * sinT));
  };

  const domePairs = [[0, L.domeBotY], [L.rDome, L.domeBotY]];
  const domeSteps = 12;
  for (let i = 1; i <= domeSteps; i++) {
    const theta = (i / domeSteps) * (Math.PI * 0.5);
    domePairs.push([L.rDome * Math.cos(theta), L.domeBotY + L.domeH * Math.sin(theta)]);
  }
  const domeGeo = makeLatheProfile(domePairs, 28);
  animGroup.add(markNamedPart(makeMesh('pw_crystal_dome', domeGeo, matGlass, false)));
  domeGeo.dispose();

  const rimStudGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const stud = makeMesh(`pw_bezel_rivet_${i + 1}`, rimStudGeo, matBrass);
    stud.position.set(Math.sin(ang) * (L.rBezel + 0.001 * S), bezelBotY + L.bezelH * 0.42, Math.cos(ang) * (L.rBezel + 0.001 * S));
    animGroup.add(stud);
  }
  rimStudGeo.dispose();

  if (hasCaliperBezel) {
    const clawCapGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * 0.5 + 0.25) * Math.PI;
      const sx = Math.sin(ang);
      const sz = Math.cos(ang);
      const pts = [];
      for (let k = 0; k <= 6; k++) {
        const u = k / 6;
        const y = bezelBotY + 0.008 * S + u * (L.domeH * 0.48 + (L.domeBotY - bezelBotY));
        const r = (y < L.domeBotY ? L.rBezel : evalDomeR(y)) + 0.008 * S;
        pts.push([sx * r, y, sz * r]);
      }
      const clawGeo = makeTaperedTube(pts, [0.009 * S, 0.006 * S], 10, 6, { profile: 'strap' });
      animGroup.add(makeMesh(`pw_dome_claw_${i + 1}`, clawGeo, matBrass));
      clawGeo.dispose();

      const tip = pts[pts.length - 1];
      const cap = makeMesh(`pw_claw_cap_${i + 1}`, clawCapGeo, matAccent, false);
      cap.position.set(tip[0], tip[1], tip[2]);
      animGroup.add(cap);
    }
    clawCapGeo.dispose();

    const indexLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.028 * S, 0.018 * S], [0.028 * S, 0.018 * S], [0.016 * S, -0.024 * S], [-0.016 * S, -0.024 * S]],
      0.018 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const indexLug = markNamedPart(makeMesh('pw_front_index_lug', indexLugGeo, matBrass));
    indexLug.position.set(0, bezelBotY + L.bezelH * 0.44, L.rBezel + 0.014 * S);
    animGroup.add(indexLug);
    indexLugGeo.dispose();

    const indexPip = makeMesh('pw_front_index_pip', new THREE.SphereGeometry(0.009 * S, 8, 6), matAccent, false);
    indexPip.position.set(0, bezelBotY + L.bezelH * 0.62, L.rBezel + 0.020 * S);
    animGroup.add(indexPip);

    const bailLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.8));
    const bailLug = makeMesh('pw_rear_bail_lug', bailLugGeo, matIron);
    bailLug.position.set(0, bezelBotY + L.bezelH * 0.42, -(L.rBezel + 0.008 * S));
    animGroup.add(bailLug);
    bailLugGeo.dispose();

    const bailRing = makeMesh('pw_rear_bail_ring', new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16), matBrass);
    bailRing.rotation.x = Math.PI * 0.5;
    bailRing.position.set(0, bezelBotY + L.bezelH * 0.42, -(L.rBezel + 0.028 * S));
    animGroup.add(bailRing);

    const knobAng = 0.62;
    const kSin = Math.sin(knobAng);
    const kCos = Math.cos(knobAng);
    const knobY = bezelBotY + L.bezelH * 0.44;
    const pA = [kSin * (L.rBezel - 0.014 * S), knobY, kCos * (L.rBezel - 0.014 * S)];
    const pB = [kSin * (L.rBezel + 0.030 * S), knobY, kCos * (L.rBezel + 0.030 * S)];
    makeStrutBetween('pw_vernier_knob_stem', pA, pB, 0.008 * S, matIron, { parent: animGroup });

    const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.012 * S], [0.018 * S, -0.012 * S], [0.022 * S, 0], [0.018 * S, 0.012 * S], [0, 0.012 * S]
    ], 14));
    const knobMesh = markNamedPart(makeMesh('pw_vernier_thumbwheel', knobGeo, matBrass));
    knobMesh.position.set(pB[0], pB[1], pB[2]);
    knobMesh.rotation.set(0, knobAng, Math.PI * 0.5);
    animGroup.add(knobMesh);
    knobGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.domeBotY + L.domeH * 0.42, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_paperweight_main',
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