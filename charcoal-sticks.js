// Asset: charcoal_sticks | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Hinged artist charcoal box with hollow tray, vine & compressed sticks, extender, and optional tied bundle.

export const meta = {
  id: 'charcoal_sticks',
  name: 'Charcoal Sticks',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.54,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['art', 'charcoal', 'drawing', 'atelier', 'crafting', 'stationery', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside tray cavity for extra charcoal refills or drawing tools',
    top_stack: 'Top center of lid for stacking sketchbooks or small studio props',
    slot_1: 'Front studio resting spot for an active charcoal stick or blending tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_walnut',
      options: ['atelier_walnut', 'studio_tin', 'birch_academy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 0.98,
      step: 0.04
    },
    hasLooseBundle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Atelier Walnut Kit',
      values: { colorway: 'atelier_walnut', accentColor: '', boxWidth: 0.76, hasLooseBundle: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Pocket Tin',
      values: { colorway: 'studio_tin', accentColor: '', boxWidth: 0.58, hasLooseBundle: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Studio Box',
      values: { colorway: 'birch_academy', accentColor: '', boxWidth: 0.98, hasLooseBundle: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Atelier Tin',
      values: { colorway: 'studio_tin', accentColor: '#FF9E2C', boxWidth: 0.80, hasLooseBundle: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Birch Tray',
      values: { colorway: 'birch_academy', accentColor: '#C93B4B', boxWidth: 0.90, hasLooseBundle: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_artist_easel',
    'watercolor_paint_tin',
    'leather_sketchbook',
    'ceramic_brush_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_walnut', 'studio_tin', 'birch_academy'], 'atelier_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.58, 0.98, 0.76);
  const hasLooseBundle = options.hasLooseBundle !== undefined ? Boolean(options.hasLooseBundle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasLooseBundle, openAmount, nightMode, scale: scaleVal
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
    atelier_walnut: {
      box: '#7B5032', lining: '#5A2D32', brass: '#D4A24C', steel: '#454D59',
      paper: '#F2E7D2', cloth: '#D9CDB8', twine: '#A67C4E', accent: '#C93B4B'
    },
    studio_tin: {
      box: '#465260', lining: '#2B313B', brass: '#C7A154', steel: '#8B97A6',
      paper: '#EDE8DC', cloth: '#C8CFD6', twine: '#8E7354', accent: '#FF9E2C'
    },
    birch_academy: {
      box: '#C49A6C', lining: '#355443', brass: '#D9AA4E', steel: '#4F5763',
      paper: '#FFF6E5', cloth: '#E6DCC8', twine: '#9C6B3F', accent: '#2F6FD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_walnut;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.14 * S;
  const boxD = 0.44 * S;
  const footH = 0.022 * S;
  const wallT = 0.032 * S;
  const recessDepth = boxH * 0.72;
  const cavityFloorY = footH + boxH - recessDepth;
  const linerH = 0.008 * S;
  const trayTopY = cavityFloorY + linerH;
  const lidH = 0.056 * S;
  const lidRecessD = lidH * 0.56;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const innerW = boxW - wallT * 2 - 0.018 * S;
  const dividerZ = -0.015 * S;
  const rVine = 0.0145 * S;
  const rBundle = 0.0165 * S;
  const rStump = 0.014 * S;
  const bundleCenterZ = boxD * 0.5 + 0.125 * S;
  const L = strictLayout({
    S, boxW, boxH, boxD, footH, wallT, recessDepth, cavityFloorY, linerH, trayTopY,
    lidH, lidRecessD, lidHingeY, lidHingeZ, innerW, dividerZ, rVine, rBundle, rStump, bundleCenterZ
  });

  const matBox = makeMat('mat_charcoal_box', 'wood_natural', {
    color: pal.box, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matLining = makeMat('mat_tray_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCharcoalVine = makeMat('mat_charcoal_vine', 'stone_mineral', {
    color: '#222428', roughness: 0.92, metalness: 0.01,
    microTexture: true, microKind: 'bark'
  });
  const matCharcoalComp = makeMat('mat_charcoal_compressed', 'stone_mineral', {
    color: '#2B2E35', roughness: 0.86, metalness: 0.03,
    microTexture: true, microKind: 'stone'
  });
  const matPaper = makeMat('mat_paper_sleeve', 'cloth_accent', {
    color: pal.paper, roughness: 0.80, metalness: 0.0
  });
  const matPaperBand = makeMat('mat_sleeve_band', 'secondary_trim', {
    color: accentHex, roughness: 0.52, metalness: 0.04
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_trim', 'metal_hardware', {
    color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matEraser = makeMat('mat_kneaded_eraser', 'organic_skin', {
    color: '#91969E', roughness: 0.64, metalness: 0.0
  });
  const matCloth = makeMat('mat_studio_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matTwine = makeMat('mat_bundle_twine', 'secondary_trim', {
    color: pal.twine, roughness: 0.78, metalness: 0.0,
    microTexture: true, microKind: 'leather'
  });
  const matEnamel = makeMat('mat_clasp_enamel', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.14,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.12,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_walnut;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_charcoal_box) matByName.mat_charcoal_box.color.set(p.box);
    if (matByName.mat_tray_lining) matByName.mat_tray_lining.color.set(p.lining);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_steel_trim) matByName.mat_steel_trim.color.set(p.steel);
    if (matByName.mat_paper_sleeve) matByName.mat_paper_sleeve.color.set(p.paper);
    if (matByName.mat_studio_cloth) matByName.mat_studio_cloth.color.set(p.cloth);
    if (matByName.mat_bundle_twine) matByName.mat_bundle_twine.color.set(p.twine);
    if (matByName.mat_sleeve_band) matByName.mat_sleeve_band.color.set(aHex);
    if (matByName.mat_clasp_enamel) {
      matByName.mat_clasp_enamel.color.set(aHex);
      setDayEmissive(matByName.mat_clasp_enamel, aHex, 0.12);
      setNightEmissive(matByName.mat_clasp_enamel, aHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.recessDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('charcoal_box_base', baseGeo, matBox));
  baseMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const linerGeo = makeRoundedBox(L.boxW - L.wallT * 2 - 0.010 * S, L.linerH, L.boxD - L.wallT * 2 - 0.010 * S, 0.003 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('tray_felt_liner', linerGeo, matLining));
  linerMesh.position.set(0, L.cavityFloorY + L.linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const divH = L.recessDepth * 0.64;
  const divGeo = makeRoundedBox(L.boxW - L.wallT * 2 - 0.008 * S, divH, 0.016 * S, 0.004 * S, 1, 2.4);
  const divMesh = markNamedPart(makeMesh('tray_center_divider', divGeo, matBox));
  divMesh.position.set(0, L.trayTopY + divH * 0.5 - 0.002 * S, L.dividerZ);
  animGroup.add(divMesh);
  divGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.footH + 0.006 * S, 0.064 * S, 0.009 * S, 1, 2.8));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.boxH + 0.006 * S, 0.036 * S, 0.007 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`box_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.boxW * 0.5 - 0.044 * S), L.footH * 0.5 + 0.002 * S, sz * (L.boxD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const corner = makeMesh(`box_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.boxW * 0.5 - 0.011 * S), L.footH + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.011 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`box_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boxW * 0.5 - 0.008 * S), L.footH + L.boxH * 0.78, sz * (L.boxD * 0.5 + 0.007 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  const claspPts = [
    [-0.048 * S, 0.034 * S], [0.048 * S, 0.034 * S],
    [0.038 * S, -0.036 * S], [0, -0.052 * S], [-0.038 * S, -0.036 * S]
  ];
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const claspMesh = markNamedPart(makeMesh('box_front_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.footH + L.boxH * 0.62, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const jewelGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.005 * S], [0.010 * S, 0.011 * S], [0, 0.013 * S]
  ], 12);
  const jewelMesh = markNamedPart(makeMesh('box_clasp_enamel', jewelGeo, matEnamel, false));
  jewelMesh.rotation.x = Math.PI * 0.5;
  jewelMesh.position.set(0, L.footH + L.boxH * 0.62, L.boxD * 0.5 + 0.014 * S);
  animGroup.add(jewelMesh);
  jewelGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.068 * S, 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.042 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  for (const [hIdx, hx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const barrel = makeMesh(`rear_hinge_barrel_${hIdx}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(barrel);

    const leaf = makeMesh(`rear_hinge_leaf_${hIdx}`, hingeLeafGeo, matBrass);
    leaf.position.set(hx, L.lidHingeY - 0.024 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(leaf);
  }
  hingeBarrelGeo.dispose(); hingeLeafGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.046 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('rear_serial_plate', rearPlateGeo, matSteel));
  rearPlate.position.set(0, L.footH + L.boxH * 0.48, L.lidHingeZ - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearBayMinZ = -L.boxD * 0.5 + L.wallT + 0.018 * S;
  const rearBayMaxZ = L.dividerZ - 0.016 * S;
  const rearBaySpanZ = rearBayMaxZ - rearBayMinZ;
  const vineLen = L.innerW * 0.90;
  const vineRow1Z = [
    rearBayMinZ + rearBaySpanZ * 0.18,
    rearBayMinZ + rearBaySpanZ * 0.42,
    rearBayMinZ + rearBaySpanZ * 0.66,
    rearBayMinZ + rearBaySpanZ * 0.88
  ];
  const vineRow2Z = [
    (vineRow1Z[0] + vineRow1Z[1]) * 0.5,
    (vineRow1Z[2] + vineRow1Z[3]) * 0.5
  ];

  const makeVineStick = (name, len, rBase, seedIdx) => {
    const half = len * 0.5;
    const bendZ = (rand() - 0.5) * 0.012 * S;
    const bendY = (rand() - 0.5) * 0.004 * S;
    const pts = [
      [-half, 0, 0],
      [-half * 0.35, bendY, bendZ],
      [half * 0.35, -bendY * 0.6, -bendZ * 0.7],
      [half, 0, bendZ * 0.3]
    ];
    const radii = [rBase * 0.82, rBase * (0.96 + (seedIdx % 2) * 0.08), rBase * 1.04, rBase * 0.76];
    const geo = makeTaperedTube(pts, radii, 10, 8, { profile: 'round', capEnds: true });
    const mesh = makeMesh(name, geo, matCharcoalVine);
    geo.dispose();
    return mesh;
  };

  for (let i = 0; i < vineRow1Z.length; i++) {
    const stick = markNamedPart(makeVineStick(`vine_charcoal_b_${i + 1}`, vineLen * (0.94 + rand() * 0.06), L.rVine, i));
    stick.position.set((rand() - 0.5) * 0.016 * S, L.trayTopY + L.rVine, vineRow1Z[i]);
    stick.rotation.y = (rand() - 0.5) * 0.035;
    animGroup.add(stick);
  }
  for (let i = 0; i < vineRow2Z.length; i++) {
    const stick = makeVineStick(`vine_charcoal_t_${i + 1}`, vineLen * (0.88 + rand() * 0.07), L.rVine * 0.94, i + 4);
    stick.position.set((rand() - 0.5) * 0.022 * S, L.trayTopY + L.rVine + L.rVine * Math.sqrt(3), vineRow2Z[i]);
    stick.rotation.y = (rand() - 0.5) * 0.045;
    animGroup.add(stick);
  }

  const frontBayMinZ = L.dividerZ + 0.022 * S;
  const frontBayMaxZ = L.boxD * 0.5 - L.wallT - 0.020 * S;
  const compLen = L.innerW * 0.56;
  const compSec = 0.024 * S;
  const compCenterX = -L.innerW * 0.5 + compLen * 0.5 + 0.008 * S;
  const compGeo = makeRoundedBox(compLen, compSec, compSec, 0.004 * S, 1, 2.35);
  const sleeveGeo = makeRoundedBox(compLen * 0.62, compSec + 0.006 * S, compSec + 0.006 * S, 0.004 * S, 1, 2.35);
  const bandGeo = makeRoundedBox(compLen * 0.10, compSec + 0.009 * S, compSec + 0.009 * S, 0.003 * S, 1, 2.35);

  const compCount = 4;
  for (let i = 0; i < compCount; i++) {
    const t = compCount > 1 ? i / (compCount - 1) : 0.5;
    const zPos = frontBayMinZ + compSec * 0.5 + t * (frontBayMaxZ - frontBayMinZ - compSec);
    const yPos = L.trayTopY + (compSec + 0.009 * S) * 0.5;

    const cStick = markNamedPart(makeMesh(`compressed_charcoal_${i + 1}`, compGeo, matCharcoalComp));
    cStick.position.set(compCenterX, yPos, zPos);
    animGroup.add(cStick);

    const sleeve = makeMesh(`charcoal_sleeve_${i + 1}`, sleeveGeo, matPaper);
    sleeve.position.set(compCenterX - compLen * 0.12, yPos, zPos);
    animGroup.add(sleeve);

    const band = makeMesh(`charcoal_grade_band_${i + 1}`, bandGeo, matPaperBand);
    band.position.set(compCenterX + compLen * 0.10, yPos, zPos);
    animGroup.add(band);
  }
  compGeo.dispose(); sleeveGeo.dispose(); bandGeo.dispose();

  const toolZoneMinX = compCenterX + compLen * 0.5 + 0.026 * S;
  const toolZoneMaxX = L.innerW * 0.5 - 0.012 * S;
  const toolCenterX = (toolZoneMinX + toolZoneMaxX) * 0.5;
  const toolZoneW = Math.max(0.11 * S, toolZoneMaxX - toolZoneMinX);

  const eraserGeo = makeSmoothBlob(0.036 * S, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 1.15, scaleY: 0.58, scaleZ: 0.92, seed: 11
  });
  const eraserMesh = markNamedPart(makeMesh('kneaded_putty_eraser', eraserGeo, matEraser));
  eraserMesh.position.set(toolCenterX, L.trayTopY + 0.020 * S, frontBayMinZ + 0.036 * S);
  animGroup.add(eraserMesh);
  eraserGeo.dispose();

  const extLen = Math.min(toolZoneW * 0.86, 0.17 * S);
  const rExt = 0.012 * S;
  const extGeo = makeLatheProfile([
    [0, 0], [rExt * 0.85, 0], [rExt, extLen * 0.12],
    [rExt * 0.92, extLen * 0.72], [rExt * 1.18, extLen * 0.76],
    [rExt * 1.18, extLen * 0.88], [rExt * 0.96, extLen], [0, extLen]
  ], 12);
  const extMesh = markNamedPart(makeMesh('brass_charcoal_extender', extGeo, matBrass));
  extMesh.rotation.z = -Math.PI * 0.5;
  extMesh.position.set(toolCenterX - extLen * 0.5, L.trayTopY + rExt * 1.18, frontBayMaxZ - 0.028 * S);
  animGroup.add(extMesh);
  extGeo.dispose();

  const nubGeo = makeLatheProfile([
    [0, 0], [rExt * 0.74, 0], [rExt * 0.70, 0.032 * S], [rExt * 0.35, 0.044 * S], [0, 0.046 * S]
  ], 10);
  const nubMesh = makeMesh('extender_charcoal_nub', nubGeo, matCharcoalVine);
  nubMesh.rotation.z = -Math.PI * 0.5;
  nubMesh.position.set(toolCenterX + extLen * 0.45, L.trayTopY + rExt * 1.18, frontBayMaxZ - 0.028 * S);
  animGroup.add(nubMesh);
  nubGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeRecessedPanel(L.boxW + 0.008 * S, L.lidH, L.boxD + 0.008 * S, L.wallT * 0.85, L.lidRecessD, 0.011 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('charcoal_box_lid', lidGeo, matBox));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.lidH + 0.010 * S, L.boxD + 0.018 * S, 0.006 * S, 1, 2.8));
  for (const [sIdx, sx] of [[1, -L.boxW * 0.34], [2, L.boxW * 0.34]]) {
    const strap = makeMesh(`lid_brass_strap_${sIdx}`, lidStrapGeo, matBrass);
    strap.position.set(sx, L.lidH * 0.5 + 0.002 * S, L.boxD * 0.5);
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const haspMesh = markNamedPart(makeMesh('lid_front_hasp', haspGeo, matBrass));
  haspMesh.position.set(0, -0.004 * S, L.boxD + 0.012 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  const matTopLabel = makeCanvasDecal('mat_lid_top_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2E7D2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A2A1C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#241B14';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CHARCOAL STICKS', w * 0.5, h * 0.44, w - 72);
    ctx2d.fillStyle = '#7A4A28';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('WILLOW & COMPRESSED • ATELIER', w * 0.5, h * 0.72, w - 80);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.04 });
  mountSurfaceDecal('lid_top_crest_decal', lidMesh, matTopLabel, [L.boxW * 0.52, L.boxD * 0.48], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const innerCardW = L.boxW - L.wallT * 2.4;
  const innerCardD = L.boxD - L.wallT * 2.4;
  const innerCardGeo = makeRoundedBox(innerCardW, 0.005 * S, innerCardD, 0.002 * S, 1, 2.2);
  const innerCardMesh = markNamedPart(makeMesh('lid_inner_chart_card', innerCardGeo, matPaper));
  innerCardMesh.position.set(0, L.lidRecessD - 0.004 * S, L.boxD * 0.5);
  lidOffset.add(innerCardMesh);
  innerCardGeo.dispose();

  const matInnerChart = makeCanvasDecal('mat_lid_inner_chart', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF2E1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2A2420';
    ctx2d.font = 'bold 30px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TONAL VALUE SCALE', w * 0.5, 58, w - 64);
    const grades = ['HB', '2B', '4B', '6B', 'SOFT'];
    const shades = ['#7A7D82', '#5B5E64', '#404348', '#2B2D32', '#181A1E'];
    const bw = (w - 96) / grades.length;
    for (let i = 0; i < grades.length; i++) {
      const bx = 48 + i * bw;
      ctx2d.fillStyle = shades[i];
      ctx2d.fillRect(bx + 6, 86, bw - 12, 86);
      ctx2d.fillStyle = '#3B2F25';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText(grades[i], bx + bw * 0.5, 206, bw - 8);
    }
  }, { width: 512, height: 256, roughness: 0.72, metalness: 0.0 });
  mountSurfaceDecal('lid_inner_chart_decal', innerCardMesh, matInnerChart, [innerCardW * 0.90, innerCardD * 0.86], {
    face: '-y',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  if (hasLooseBundle) {
    const matClothW = Math.min(L.boxW * 0.86, 0.62 * S);
    const matClothD = 0.18 * S;
    const matClothH = 0.010 * S;
    const clothGeo = makeRoundedBox(matClothW, matClothH, matClothD, 0.004 * S, 1, 2.4);
    const clothMesh = markNamedPart(makeMesh('studio_linen_mat', clothGeo, matCloth));
    clothMesh.position.set(0, matClothH * 0.5, L.bundleCenterZ);
    animGroup.add(clothMesh);
    clothGeo.dispose();

    const bundleLen = matClothW * 0.56;
    const bundleCenterX = -matClothW * 0.14;
    const baseY = matClothH;
    const dxStep = L.rBundle * 2.04;
    const dyLayer = L.rBundle * Math.sqrt(3);
    const pyramidOffsets = [
      [-dxStep, baseY + L.rBundle],
      [0, baseY + L.rBundle],
      [dxStep, baseY + L.rBundle],
      [-dxStep * 0.5, baseY + L.rBundle + dyLayer],
      [dxStep * 0.5, baseY + L.rBundle + dyLayer],
      [0, baseY + L.rBundle + dyLayer * 2]
    ];

    for (let i = 0; i < pyramidOffsets.length; i++) {
      const [oz, oy] = pyramidOffsets[i];
      const stick = makeVineStick(`loose_bundle_stick_${i + 1}`, bundleLen * (0.95 + (i % 3) * 0.03), L.rBundle, i + 10);
      stick.position.set(bundleCenterX + (rand() - 0.5) * 0.010 * S, oy, L.bundleCenterZ + oz);
      animGroup.add(stick);
    }

    const triBotY = baseY + 0.002 * S;
    const triTopY = baseY + L.rBundle * 2 + dyLayer * 2 + 0.004 * S;
    const triHalfZ = dxStep + L.rBundle + 0.005 * S;
    const strapLoopPts = [
      [0, triBotY, -triHalfZ],
      [0, triBotY, triHalfZ],
      [0, (triBotY + triTopY) * 0.52, triHalfZ * 0.56],
      [0, triTopY, 0],
      [0, (triBotY + triTopY) * 0.52, -triHalfZ * 0.56]
    ];
    const twineGeo = makeTaperedTube(strapLoopPts, 0.0055 * S, 16, 6, { closed: true, profile: 'strap', aspect: 1.8 });
    for (const [tIdx, tx] of [[1, bundleCenterX - bundleLen * 0.24], [2, bundleCenterX + bundleLen * 0.24]]) {
      const twine = markNamedPart(makeMesh(`bundle_twine_wrap_${tIdx}`, twineGeo, matTwine));
      twine.position.set(tx, 0, L.bundleCenterZ);
      animGroup.add(twine);
    }
    twineGeo.dispose();

    const stumpLen = matClothW * 0.30;
    const stumpGeo = makeLatheProfile([
      [0, 0], [L.rStump * 0.22, stumpLen * 0.08], [L.rStump, stumpLen * 0.24],
      [L.rStump * 0.96, stumpLen * 0.78], [L.rStump * 0.18, stumpLen * 0.96], [0, stumpLen]
    ], 10);
    const stumpMesh = markNamedPart(makeMesh('paper_blending_stump', stumpGeo, matPaper));
    stumpMesh.rotation.z = -Math.PI * 0.5;
    stumpMesh.rotation.y = 0.22;
    stumpMesh.position.set(bundleCenterX + bundleLen * 0.5 + 0.036 * S, matClothH + L.rStump, L.bundleCenterZ + 0.012 * S);
    animGroup.add(stumpMesh);
    stumpGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.trayTopY + L.rVine * 2.2, 0], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, 0.014 * S, L.bundleCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_charcoal_sticks_kit',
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