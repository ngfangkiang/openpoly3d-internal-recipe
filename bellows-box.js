// Asset: bellows_box | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized forge bellows box with articulated leather pleats, hinged top pump board, rocker lever, tuyere nozzle, and optional pressure gauge.

export const meta = {
  id: 'bellows_box',
  name: 'Forge Bellows Box',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['blacksmith', 'forge', 'bellows', 'crafting', 'workshop', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of hinged pump board for stacking small tools or lanterns',
    interior_socket: 'Inside bellows air chamber for status or airflow VFX',
    nozzle_out: 'Front blast nozzle tip (+Z) for forge airjet or ember VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forge_oak',
      options: ['forge_oak', 'dwarven_iron', 'alchemist_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.96,
      step: 0.04
    },
    hasPressureGauge: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Forge Oak Bellows',
      values: { colorway: 'forge_oak', accentColor: '', boxWidth: 0.72, hasPressureGauge: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Bellows',
      values: { colorway: 'forge_oak', accentColor: '', boxWidth: 0.56, hasPressureGauge: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Dwarven Blast Box',
      values: { colorway: 'dwarven_iron', accentColor: '', boxWidth: 0.96, hasPressureGauge: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Night Hearth Bellows',
      values: { colorway: 'alchemist_brass', accentColor: '#FF9E2C', boxWidth: 0.76, hasPressureGauge: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Classic Box Bellows',
      values: { colorway: 'dwarven_iron', accentColor: '#00E5FF', boxWidth: 0.88, hasPressureGauge: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_anvil_block',
    'stone_forge_hearth',
    'coal_scuttle_bucket',
    'quench_water_trough'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forge_oak', 'dwarven_iron', 'alchemist_brass'], 'forge_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.56, 0.96, 0.72);
  const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasPressureGauge, openAmount, nightMode, scale: scaleVal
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
    forge_oak:       { wood: '#8F5E34', woodDark: '#5E3B1E', leather: '#5A3722', iron: '#3C434E', brass: '#D4A24C', ember: '#FF9E2C' },
    dwarven_iron:    { wood: '#57463B', woodDark: '#3A2E27', leather: '#3F2E28', iron: '#4B5563', brass: '#C79B52', ember: '#FF6B2B' },
    alchemist_brass: { wood: '#7A482B', woodDark: '#4D2B18', leather: '#6C3328', iron: '#343D4B', brass: '#E2B44F', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forge_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.29 * S;
  const boxD = 0.62 * S;
  const skidH = 0.062 * S;
  const skidW = 0.082 * S;
  const skidD = boxD + 0.07 * S;
  const boxCenterY = skidH + boxH * 0.5 - 0.008 * S;
  const boxTopY = skidH + boxH - 0.008 * S;
  const pleatCount = 4;
  const pleatStackH = 0.165 * S;
  const lidThick = 0.052 * S;
  const lidW = boxW + 0.042 * S;
  const lidD = boxD + 0.032 * S;
  const lidHingeY = boxTopY + pleatStackH;
  const lidHingeZ = -boxD * 0.44;
  const openAng = openAmount * 0.52;
  const nozzleY = boxCenterY - 0.01 * S;
  const nozzleLen = 0.34 * S;
  const rNozzleBase = 0.068 * S;
  const rNozzleTip = 0.032 * S;
  const rRivet = 0.011 * S;
  const rGauge = 0.074 * S;
  const leverPivotX = -(boxW * 0.5 + 0.052 * S);
  const leverPivotY = boxCenterY + 0.035 * S;
  const leverPivotZ = -0.05 * S;

  const L = strictLayout({
    S, boxW, boxH, boxD, skidH, skidW, skidD, boxCenterY, boxTopY,
    pleatCount, pleatStackH, lidThick, lidW, lidD, lidHingeY, lidHingeZ,
    openAng, nozzleY, nozzleLen, rNozzleBase, rNozzleTip, rRivet, rGauge,
    leverPivotX, leverPivotY, leverPivotZ
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matWood = makeMat('mat_bellows_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_bellows_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.03, weathering: 'subtle'
  });
  const matLeather = makeMat('mat_bellows_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'leather', normalScale: 0.55
  });
  const matIron = makeMat('mat_bellows_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bellows_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_bellows_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matEmber = makeMat('mat_bellows_ember', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.18,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forge_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_bellows_wood) matByName.mat_bellows_wood.color.set(p.wood);
    if (matByName.mat_bellows_wood_dark) matByName.mat_bellows_wood_dark.color.set(p.woodDark);
    if (matByName.mat_bellows_leather) matByName.mat_bellows_leather.color.set(p.leather);
    if (matByName.mat_bellows_iron) matByName.mat_bellows_iron.color.set(p.iron);
    if (matByName.mat_bellows_brass) matByName.mat_bellows_brass.color.set(p.brass);
    if (matByName.mat_bellows_ember) {
      matByName.mat_bellows_ember.color.set(eHex);
      setDayEmissive(matByName.mat_bellows_ember, eHex, 0.18);
      setNightEmissive(matByName.mat_bellows_ember, eHex, 1.45);
    }
  });

  // 1. Floor skids & iron corner shoes
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012 * S, 2, smooth);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, L.skidH * 0.72, 0.078 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const skidX = sx * (L.boxW * 0.5 - L.skidW * 0.62);
    const skid = markNamedPart(makeMesh(`bellows_skid_${side}`, skidGeo, matWoodDark));
    skid.position.set(skidX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`bellows_shoe_${side}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
      shoe.position.set(skidX, L.skidH * 0.36, sz * (L.skidD * 0.5 - 0.036 * S));
      animGroup.add(shoe);
    }
  }
  skidGeo.dispose();
  shoeGeo.dispose();

  // 2. Main wooden bellows box housing
  const boxGeo = makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.020 * S, 2, smooth, 0.97);
  const boxMesh = markNamedPart(makeMesh('bellows_box_body', boxGeo, matWood));
  boxMesh.position.set(0, L.boxCenterY, 0);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  // Recessed side valve panels (+X / -X) and rear air-intake grate (-Z)
  const sideRecessGeoL = makeRecessedPanel(0.036 * S, L.boxH * 0.54, L.boxD * 0.44, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+x' });
  const sideRecessL = makeMesh('bellows_valve_panel_l', sideRecessGeoL, matWoodDark);
  sideRecessL.position.set(L.boxW * 0.5 + 0.008 * S, L.boxCenterY, 0);
  animGroup.add(sideRecessL);
  sideRecessGeoL.dispose();

  const sideRecessGeoR = makeRecessedPanel(0.036 * S, L.boxH * 0.54, L.boxD * 0.44, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '-x' });
  const sideRecessR = makeMesh('bellows_valve_panel_r', sideRecessGeoR, matWoodDark);
  sideRecessR.position.set(-(L.boxW * 0.5 + 0.008 * S), L.boxCenterY, 0);
  animGroup.add(sideRecessR);
  sideRecessGeoR.dispose();

  const rearVentGeo = makeRecessedPanel(L.boxW * 0.54, L.boxH * 0.56, 0.036 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('bellows_rear_intake', rearVentGeo, matIron));
  rearVent.position.set(0, L.boxCenterY, -(L.boxD * 0.5 + 0.008 * S));
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const slatGeo = makeRoundedBox(L.boxW * 0.42, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  for (let i = -1; i <= 1; i++) {
    const slat = makeMesh(`bellows_intake_slat_${i + 2}`, slatGeo, matBrass);
    slat.position.set(0, L.boxCenterY + i * 0.036 * S, -(L.boxD * 0.5 + 0.016 * S));
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Iron corner brackets & chunky brass rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.boxH + 0.012 * S, 0.048 * S, 0.009 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`bellows_corner_${tag}`, cornerGeo, matIron);
      corner.position.set(sx * (L.boxW * 0.5 - 0.012 * S), L.boxCenterY, sz * (L.boxD * 0.5 - 0.012 * S));
      animGroup.add(corner);

      for (const ry of [-0.34, 0.34]) {
        const rivet = makeMesh(`bellows_rivet_${tag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.boxW * 0.5 - 0.008 * S), L.boxCenterY + ry * L.boxH, sz * (L.boxD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();

  // Upper wooden collar rim seating the leather accordion
  const rimGeo = makeRoundedBox(L.boxW + 0.022 * S, 0.032 * S, L.boxD + 0.022 * S, 0.009 * S, 2, smooth);
  const rimMesh = markNamedPart(makeMesh('bellows_chamber_rim', rimGeo, matWoodDark));
  rimMesh.position.set(0, L.boxTopY, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // 3. Articulated pleated leather accordion chamber (fans smoothly with openAmount)
  const pleatStep = L.pleatStackH / L.pleatCount;
  for (let i = 0; i < L.pleatCount; i++) {
    const frac = (i + 0.5) / L.pleatCount;
    const fanGrp = makeGroup(`bellows_pleat_fan_${i + 1}`);
    fanGrp.position.set(0, L.lidHingeY, L.lidHingeZ);
    fanGrp.rotation.x = -L.openAng * frac;
    animGroup.add(fanGrp);

    const wOuter = L.boxW * (0.94 - i * 0.012);
    const dOuter = L.boxD * (0.92 - i * 0.012);
    const pleatGeo = makeRoundedBox(wOuter, pleatStep * 0.78, dOuter, 0.014 * S, 2, 2.25);
    const pleatMesh = makeMesh(`bellows_pleat_fold_${i + 1}`, pleatGeo, matLeather);
    pleatMesh.position.set(0, -L.pleatStackH + (i + 0.5) * pleatStep, -L.lidHingeZ);
    fanGrp.add(pleatMesh);
    pleatGeo.dispose();

    const ribGeo = makeRoundedBox(wOuter + 0.014 * S, pleatStep * 0.24, dOuter + 0.014 * S, 0.006 * S, 1, 2.4);
    const ribMesh = makeMesh(`bellows_pleat_rib_${i + 1}`, ribGeo, matWoodDark);
    ribMesh.position.set(0, -L.pleatStackH + (i + 0.5) * pleatStep, -L.lidHingeZ);
    fanGrp.add(ribMesh);
    ribGeo.dispose();
  }

  // 4. Hinged top pump board (lid_pivot at upper-rear rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAng, 0, 0] });

  const lidGeo = makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.016 * S, 2, smooth);
  const lidMesh = markNamedPart(makeMesh('bellows_top_board', lidGeo, matWood));
  lidMesh.position.set(0, L.lidThick * 0.5, -L.lidHingeZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.lidThick + 0.016 * S, L.lidD + 0.014 * S, 0.008 * S, 1, 2.8));
  for (const [idx, sx] of [[1, -1], [2, 1]]) {
    const strapX = sx * L.lidW * 0.30;
    const strap = makeMesh(`bellows_lid_strap_${idx}`, strapGeo, matIron);
    strap.position.set(strapX, L.lidThick * 0.5, -L.lidHingeZ);
    lidOffset.add(strap);

    const hingeKnuckle = makeMesh(`bellows_hinge_knuckle_${idx}`, new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.072 * S, 10), matBrass);
    hingeKnuckle.rotation.z = Math.PI / 2;
    hingeKnuckle.position.set(strapX, 0, -0.012 * S);
    animGroup.add(hingeKnuckle);

    for (const rz of [-0.34, 0.34]) {
      const rTop = makeMesh(`bellows_lid_rivet_${idx}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rTop.position.set(strapX, L.lidThick + 0.010 * S, -L.lidHingeZ + rz * L.lidD);
      lidOffset.add(rTop);
    }
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  // Front top brass pull-cleat on hinged lid
  const cleatL = makeStrutBetween('bellows_lid_cleat_l', [-0.08 * S, L.lidThick * 0.5, -L.lidHingeZ + L.lidD * 0.44], [-0.08 * S, L.lidThick + 0.052 * S, -L.lidHingeZ + L.lidD * 0.44], 0.011 * S, matBrass, { embed: 0.012 * S, parent: lidOffset });
  const cleatR = makeStrutBetween('bellows_lid_cleat_r', [0.08 * S, L.lidThick * 0.5, -L.lidHingeZ + L.lidD * 0.44], [0.08 * S, L.lidThick + 0.052 * S, -L.lidHingeZ + L.lidD * 0.44], 0.011 * S, matBrass, { embed: 0.012 * S, parent: lidOffset });
  const cleatBar = makeStrutBetween('bellows_lid_cleat_bar', [-0.092 * S, L.lidThick + 0.052 * S, -L.lidHingeZ + L.lidD * 0.44], [0.092 * S, L.lidThick + 0.052 * S, -L.lidHingeZ + L.lidD * 0.44], 0.015 * S, matWoodDark, { embed: 0.006 * S, parent: lidOffset });
  markNamedPart(cleatBar);
  void cleatL; void cleatR;

  // Top-down forged guild crest decal on lid
  const matGuildDecal = makeCanvasDecal('mat_bellows_guild_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.72, h * 0.56);
    ctx2d.lineTo(w * 0.5, h * 0.46);
    ctx2d.lineTo(w * 0.28, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF2D6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORGE AIR', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 160, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('bellows_top_crest', lidMesh, matGuildDecal, [L.lidW * 0.34, L.lidD * 0.28], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 5. Front blast nozzle (tuyere) + glowing ember core (+Z)
  const flangeGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rNozzleBase * 1.48, -0.016 * S],
    [L.rNozzleBase * 1.48, 0.022 * S],
    [L.rNozzleBase * 1.18, 0.036 * S],
    [0, 0.036 * S]
  ], 18);
  const flange = markNamedPart(makeMesh('bellows_nozzle_flange', flangeGeo, matBrass));
  flange.rotation.x = Math.PI / 2;
  flange.position.set(0, L.nozzleY, L.boxD * 0.5);
  animGroup.add(flange);
  flangeGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [L.rNozzleBase, 0],
    [L.rNozzleBase * 0.92, L.nozzleLen * 0.25],
    [L.rNozzleBase * 0.68, L.nozzleLen * 0.65],
    [L.rNozzleTip * 1.18, L.nozzleLen * 0.88],
    [L.rNozzleTip * 1.28, L.nozzleLen * 0.96],
    [L.rNozzleTip, L.nozzleLen],
    [0, L.nozzleLen]
  ], 18);
  const nozzleMesh = markNamedPart(makeMesh('bellows_nozzle_pipe', nozzleGeo, matIron));
  nozzleMesh.rotation.x = Math.PI / 2;
  nozzleMesh.position.set(0, L.nozzleY, L.boxD * 0.5 + 0.012 * S);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const nozzleRingGeo = new THREE.TorusGeometry(L.rNozzleBase * 0.82, 0.012 * S, 8, 16);
  const nozzleRing = makeMesh('bellows_nozzle_collar', nozzleRingGeo, matBrass);
  nozzleRing.position.set(0, L.nozzleY, L.boxD * 0.5 + L.nozzleLen * 0.38);
  animGroup.add(nozzleRing);
  nozzleRingGeo.dispose();

  const emberCoreGeo = new THREE.SphereGeometry(L.rNozzleTip * 0.82, 10, 8);
  const emberCore = markNamedPart(makeMesh('bellows_nozzle_ember', emberCoreGeo, matEmber, false));
  emberCore.position.set(0, L.nozzleY, L.boxD * 0.5 + L.nozzleLen + 0.002 * S);
  emberCore.scale.set(1, 1, 0.45);
  animGroup.add(emberCore);
  emberCoreGeo.dispose();

  // 6. Side rocker pump lever (lever_pivot on -X side)
  makeStrutBetween(
    'bellows_lever_trunnion',
    [-(L.boxW * 0.5 - 0.02 * S), L.leverPivotY, L.leverPivotZ],
    [L.leverPivotX, L.leverPivotY, L.leverPivotZ],
    0.026 * S,
    matIron,
    { embed: 0.008 * S, parent: animGroup }
  );

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPivotX, L.leverPivotY, L.leverPivotZ], {
    role: 'pump_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-50, 20] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pump_offset', { rot: [-L.openAng * 1.15, 0, 0] });

  const leverHub = makeMesh('bellows_lever_hub', new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.044 * S, 12), matBrass);
  leverHub.rotation.z = Math.PI / 2;
  leverOffset.add(leverHub);

  const leverTip = [-0.038 * S, 0.34 * S, 0.14 * S];
  makeStrutBetween('bellows_lever_arm', [0, 0, 0], leverTip, [0.018 * S, 0.014 * S], matIron, {
    embed: 0.012 * S,
    parent: leverOffset
  });

  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.024 * S, 0.035 * S],
    [0.026 * S, 0.115 * S],
    [0.018 * S, 0.148 * S],
    [0, 0.156 * S]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('bellows_lever_grip', gripGeo, matWoodDark));
  gripMesh.rotation.z = Math.PI / 2;
  gripMesh.position.set(leverTip[0] + 0.01 * S, leverTip[1], leverTip[2]);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  // 7. Optional side analog pressure gauge (+X side, structure knob)
  if (hasPressureGauge) {
    const gaugeX = L.boxW * 0.5 + 0.095 * S;
    const gaugeY = L.boxTopY + 0.045 * S;
    const gaugeZ = 0.09 * S;

    const pipeGeo = makeTaperedTube([
      [L.boxW * 0.5 - 0.02 * S, L.boxCenterY + 0.02 * S, gaugeZ],
      [gaugeX, L.boxCenterY + 0.02 * S, gaugeZ],
      [gaugeX, gaugeY - L.rGauge * 0.72, gaugeZ]
    ], 0.014 * S, 12, 8);
    const pipeMesh = markNamedPart(makeMesh('bellows_gauge_pipe', pipeGeo, matBrass));
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const drumGeo = makeLatheProfile([
      [0, -0.028 * S],
      [L.rGauge, -0.028 * S],
      [L.rGauge * 1.06, -0.016 * S],
      [L.rGauge * 1.06, 0.022 * S],
      [L.rGauge * 0.92, 0.028 * S],
      [0, 0.028 * S]
    ], 20);
    const drumMesh = markNamedPart(makeMesh('bellows_gauge_housing', drumGeo, matBrass));
    drumMesh.rotation.x = Math.PI / 2;
    drumMesh.position.set(gaugeX, gaugeY, gaugeZ);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_bellows_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.45;
      ctx2d.fillStyle = '#F7EFE1';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#3A2E27';
      ctx2d.lineWidth = 6;
      ctx2d.stroke();
      for (let t = 0; t <= 8; t++) {
        const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
        ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#3A2E27';
        ctx2d.lineWidth = t % 2 === 0 ? 5 : 3;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * rad * 0.70, cy + Math.sin(a) * rad * 0.70);
        ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#3A2E27';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BAR', cx, cy + rad * 0.44, rad * 1.1);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.54, cy - rad * 0.34);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.05 });

    mountSurfaceDecal('bellows_gauge_dial', drumMesh, matDialDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.88, L.rGauge * 0.88, 0.006 * S, 18);
    const lensMesh = makeMesh('bellows_gauge_lens', lensGeo, matGlass, false);
    lensMesh.rotation.x = Math.PI / 2;
    lensMesh.position.set(gaugeX, gaugeY, gaugeZ + 0.035 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();
  }

  // 8. Sockets & Colliders
  addSocket('top_stack', lidOffset, [0, L.lidThick, -L.lidHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.boxTopY + L.pleatStackH * 0.45, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('nozzle_out', animGroup, [0, L.nozzleY, L.boxD * 0.5 + L.nozzleLen + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'pipe_port']
  });

  addAutoCollider([boxMesh, lidMesh], {
    name: 'col_bellows_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(nozzleMesh, {
    name: 'col_bellows_nozzle',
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