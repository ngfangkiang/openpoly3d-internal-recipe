// Asset: bakery_flour_bin | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan rolling bakery flour bin with hollow cavity, vaulted lid hinge, scoop, and casters.

export const meta = {
  id: 'bakery_flour_bin',
  name: 'Bakery Flour Bin',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['bakery', 'flour', 'bin', 'kitchen', 'crafting', 'cozy', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bin cavity for flour sacks, ingredient pickups, or status VFX',
    top_stack: 'Top center of closed lid for stacking bowls, scales, or bread baskets',
    slot_1: 'Right-side utility hook for hanging baking tools, scoops, or towels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'patisserie_cream', 'copper_mill']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.50,
      max: 0.84,
      step: 0.04
    },
    hasScoopAndFlour: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCasterWheels: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Oak Rolling Bin',
      values: { colorway: 'artisan_oak', accentColor: '', binWidth: 0.64, hasScoopAndFlour: true, hasCasterWheels: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Counter Bin',
      values: { colorway: 'patisserie_cream', accentColor: '', binWidth: 0.50, hasScoopAndFlour: false, hasCasterWheels: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Copper Mill Bin',
      values: { colorway: 'copper_mill', accentColor: '', binWidth: 0.84, hasScoopAndFlour: true, hasCasterWheels: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Baker Warm Glow',
      values: { colorway: 'artisan_oak', accentColor: '#FF9E2C', binWidth: 0.68, hasScoopAndFlour: true, hasCasterWheels: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Stationary Patisserie Bin',
      values: { colorway: 'patisserie_cream', accentColor: '#2F6FD6', binWidth: 0.76, hasScoopAndFlour: true, hasCasterWheels: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'bakery_proofing_rack',
    'wooden_dough_kneading_table',
    'artisan_bread_basket',
    'vintage_brass_kitchen_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'patisserie_cream', 'copper_mill'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.50, 0.84, 0.64);
  const hasScoopAndFlour = options.hasScoopAndFlour !== undefined ? Boolean(options.hasScoopAndFlour) : true;
  const hasCasterWheels = options.hasCasterWheels !== undefined ? Boolean(options.hasCasterWheels) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasScoopAndFlour, hasCasterWheels, openAmount, nightMode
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
    artisan_oak: {
      body: '#9C6B3F',
      trim: '#6E4726',
      brass: '#D4A24C',
      iron: '#3A414A',
      cloth: '#C93B4B',
      flour: '#FFF6E5',
      lamp: '#FF9E2C'
    },
    patisserie_cream: {
      body: '#EDE2CE',
      trim: '#8C6239',
      brass: '#D8AD5C',
      iron: '#4C5460',
      cloth: '#2F6FD6',
      flour: '#FFFBF2',
      lamp: '#FFAA3B'
    },
    copper_mill: {
      body: '#7A4B2E',
      trim: '#4D3121',
      brass: '#C97B4B',
      iron: '#2F353E',
      cloth: '#3B8C5A',
      flour: '#F8EEDB',
      lamp: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const lampHex = resolveHex(accentColor, pal.lamp);
  const clothHex = resolveHex(accentColor, pal.cloth);

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const binW = binWidth;
  const binD = 0.52;
  const binH = 0.56;
  const wallT = 0.048;
  const recessD = binH * 0.76;
  const footH = hasCasterWheels ? 0.088 : 0.056;
  const plinthH = 0.042;
  const plinthW = binW + 0.036;
  const plinthD = binD + 0.036;
  const bodyBotY = footH + plinthH;
  const bodyCenterY = bodyBotY + binH * 0.5;
  const lidHingeY = bodyBotY + binH;
  const lidHingeZ = -binD * 0.5;
  const lidW = binW + 0.022;
  const lidD = binD + 0.024;
  const lidBaseH = 0.055;
  const lidArchH = 0.068;
  const cavityFloorY = bodyBotY + binH - recessD;
  const rWheel = 0.034;
  const rAxle = 0.008;
  const rRivet = 0.009;
  const rHandle = 0.011;
  const rFoot = 0.036;

  const L = strictLayout({
    smoothVal,
    binW, binD, binH, wallT, recessD,
    footH, plinthH, plinthW, plinthD,
    bodyBotY, bodyCenterY, lidHingeY, lidHingeZ,
    lidW, lidD, lidBaseH, lidArchH, cavityFloorY,
    rWheel, rAxle, rRivet, rHandle, rFoot
  });

  const matBody = makeMat('mat_bin_body', 'wood_natural', {
    color: pal.body,
    roughness: colorway === 'patisserie_cream' ? 0.48 : 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: colorway === 'patisserie_cream' ? 'panel_lines' : 'wood',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bin_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.70,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_bin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_bin_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: '#2B3038',
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    aoAxis: 'radial_y'
  });
  const matFlour = makeMat('mat_bin_flour', 'organic_skin', {
    color: pal.flour,
    roughness: 0.90,
    metalness: 0.0,
    aoMode: 'warm',
    aoBottom: 0.84,
    aoTop: 1.0
  });
  const matCloth = makeMat('mat_bin_cloth', 'cloth_accent', {
    color: clothHex,
    roughness: 0.82,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matLamp = makeMat('mat_bin_lamp', 'emissive_core', {
    color: lampHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const lHex = rHex(applied.accentColor, p.lamp);
    const cHex = rHex(applied.accentColor, p.cloth);
    if (matByName.mat_bin_body) {
      matByName.mat_bin_body.color.set(p.body);
      matByName.mat_bin_body.roughness = applied.colorway === 'patisserie_cream' ? 0.48 : 0.74;
    }
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_brass) matByName.mat_bin_brass.color.set(p.brass);
    if (matByName.mat_bin_iron) matByName.mat_bin_iron.color.set(p.iron);
    if (matByName.mat_bin_flour) matByName.mat_bin_flour.color.set(p.flour);
    if (matByName.mat_bin_cloth) matByName.mat_bin_cloth.color.set(cHex);
    if (matByName.mat_bin_lamp) {
      matByName.mat_bin_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_bin_lamp, lHex, 0.16);
      setNightEmissive(matByName.mat_bin_lamp, lHex, 1.35);
    }
  });

  // Base plinth skirt
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012, 2, L.smoothVal));
  const plinthMesh = markNamedPart(makeMesh('bin_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Mobility: Swivel casters vs turned timber bun feet
  const supportX = L.plinthW * 0.5 - 0.062;
  const supportZ = L.plinthD * 0.5 - 0.062;

  if (hasCasterWheels) {
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.012, 0.064, 0.004, 1, 2.8));
    const wheelGeo = makeLatheProfile([
      [0, -0.016], [L.rWheel * 0.82, -0.016], [L.rWheel, -0.011],
      [L.rWheel, 0.011], [L.rWheel * 0.82, 0.016], [0, 0.016]
    ], 16);
    const hubGeo = makeLatheProfile([
      [0, -0.019], [L.rWheel * 0.44, -0.019], [L.rWheel * 0.44, 0.019], [0, 0.019]
    ], 12);
    const axleGeo = new THREE.CylinderGeometry(L.rAxle, L.rAxle, 0.044, 8);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * supportX;
        const cz = sz * supportZ;

        const plate = makeMesh(`bin_caster_plate_${tag}`, plateGeo, matIron);
        plate.position.set(cx, L.footH - 0.002, cz);
        animGroup.add(plate);

        for (const fx of [-0.020, 0.020]) {
          makeStrutBetween(
            `bin_caster_fork_${tag}_${fx > 0 ? 'a' : 'b'}`,
            [cx + fx, L.footH - 0.002, cz],
            [cx + fx, L.rWheel, cz - 0.008],
            [0.007, 0.006],
            matIron,
            { embed: 0.008, radialSeg: 8, parent: animGroup }
          );
        }

        const wheel = makeMesh(`bin_caster_wheel_${tag}`, wheelGeo, matRubber);
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(cx, L.rWheel, cz - 0.008);
        animGroup.add(wheel);

        const hub = makeMesh(`bin_caster_hub_${tag}`, hubGeo, matBrass);
        hub.rotation.z = Math.PI * 0.5;
        hub.position.set(cx, L.rWheel, cz - 0.008);
        animGroup.add(hub);

        const axle = makeMesh(`bin_caster_axle_${tag}`, axleGeo, matIron);
        axle.rotation.z = Math.PI * 0.5;
        axle.position.set(cx, L.rWheel, cz - 0.008);
        animGroup.add(axle);
      }
    }
    plateGeo.dispose(); wheelGeo.dispose(); hubGeo.dispose(); axleGeo.dispose();
  } else {
    const bunFootGeo = makeLatheProfile([
      [0, 0],
      [L.rFoot * 0.62, 0],
      [L.rFoot * 0.96, L.footH * 0.34],
      [L.rFoot * 0.88, L.footH * 0.72],
      [L.rFoot * 0.72, L.footH + 0.010],
      [0, L.footH + 0.010]
    ], 14);
    const ferruleGeo = makeLatheProfile([
      [0, 0.001], [L.rFoot * 0.66, 0.001], [L.rFoot * 0.76, 0.014], [0, 0.014]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`bin_bun_foot_${tag}`, bunFootGeo, matTrim);
        foot.position.set(sx * supportX, 0, sz * supportZ);
        animGroup.add(foot);
        const ferrule = makeMesh(`bin_foot_ferrule_${tag}`, ferruleGeo, matBrass);
        ferrule.position.set(sx * supportX, 0, sz * supportZ);
        animGroup.add(ferrule);
      }
    }
    bunFootGeo.dispose(); ferruleGeo.dispose();
  }

  // Hollow main bin body (upward-opening cavity)
  const bodyGeo = makeRecessedPanel(L.binW, L.binH, L.binD, L.wallT, L.recessD, 0.016, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Corner brass guards, perimeter rails, and 1.5x rivets
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.binH - 0.016, 0.036, 0.008, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const guard = makeMesh(`bin_corner_guard_${tag}`, cornerGuardGeo, matBrass);
      guard.position.set(sx * (L.binW * 0.5 - 0.006), L.bodyCenterY, sz * (L.binD * 0.5 - 0.006));
      animGroup.add(guard);

      for (const [rIdx, ry] of [[1, L.bodyBotY + 0.09], [2, L.bodyBotY + L.binH - 0.09]]) {
        const rivet = makeMesh(`bin_rivet_${tag}_${rIdx}`, rivetGeo, matIron);
        rivet.position.set(sx * (L.binW * 0.5 - 0.004), ry, sz * (L.binD * 0.5 + 0.011));
        animGroup.add(rivet);
      }
    }
  }
  cornerGuardGeo.dispose(); rivetGeo.dispose();

  const fbBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW - 0.024, 0.034, 0.018, 0.005, 1, 2.6));
  const lrBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.034, L.binD - 0.024, 0.005, 1, 2.6));
  for (const [bIdx, by] of [[1, L.bodyBotY + 0.09], [2, L.bodyBotY + L.binH - 0.09]]) {
    for (const sz of [-1, 1]) {
      const bandFB = makeMesh(`bin_band_${sz > 0 ? 'front' : 'back'}_${bIdx}`, fbBandGeo, matTrim);
      bandFB.position.set(0, by, sz * (L.binD * 0.5 + 0.004));
      animGroup.add(bandFB);
    }
    for (const sx of [-1, 1]) {
      const bandLR = makeMesh(`bin_band_${sx > 0 ? 'l' : 'r'}_${bIdx}`, lrBandGeo, matTrim);
      bandLR.position.set(sx * (L.binW * 0.5 + 0.004), by, 0);
      animGroup.add(bandLR);
    }
  }
  fbBandGeo.dispose(); lrBandGeo.dispose();

  // Side U-handles on +-X
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014, 0.044, 0.16, 0.005, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`bin_side_handle_plate_${tag}`, handlePlateGeo, matBrass);
    plate.position.set(sx * (L.binW * 0.5 + 0.006), L.bodyCenterY + 0.05, 0);
    animGroup.add(plate);

    const hGeo = makeTaperedTube([
      [sx * (L.binW * 0.5 + 0.004), L.bodyCenterY + 0.05, -0.058],
      [sx * (L.binW * 0.5 + 0.046), L.bodyCenterY + 0.05, -0.048],
      [sx * (L.binW * 0.5 + 0.048), L.bodyCenterY + 0.05, 0.048],
      [sx * (L.binW * 0.5 + 0.004), L.bodyCenterY + 0.05, 0.058]
    ], L.rHandle, 14, 8, { capEnds: true });
    const hMesh = makeMesh(`bin_side_handle_${tag}`, hGeo, matIron);
    animGroup.add(hMesh);
    hGeo.dispose();
  }
  handlePlateGeo.dispose();

  // Back-3/4 details: Rear baker's push bar (mounted below lid swing arc) + brass hinges + maker plate
  const pushY = L.lidHingeY - 0.14;
  const pushHalfW = L.binW * 0.34;
  const pushZ = -L.binD * 0.5 - 0.068;
  const pushBarGeo = makeTaperedTube([
    [-pushHalfW, pushY, -L.binD * 0.5 + 0.008],
    [-pushHalfW, pushY, pushZ],
    [pushHalfW, pushY, pushZ],
    [pushHalfW, pushY, -L.binD * 0.5 + 0.008]
  ], 0.012, 18, 8, { capEnds: true });
  const pushBar = markNamedPart(makeMesh('bin_rear_push_bar', pushBarGeo, matBrass));
  animGroup.add(pushBar);
  pushBarGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.064, 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.072, 0.014, 0.004, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hx = sx * (L.binW * 0.28);
    const knuckle = makeMesh(`bin_rear_hinge_pin_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006);
    animGroup.add(knuckle);

    const leaf = makeMesh(`bin_rear_hinge_leaf_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matBrass);
    leaf.position.set(hx, L.lidHingeY - 0.040, L.lidHingeZ - 0.006);
    animGroup.add(leaf);
  }
  hingeKnuckleGeo.dispose(); hingeLeafGeo.dispose();

  const makerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.056, 0.012, 0.004, 1, 2.6));
  const makerPlate = makeMesh('bin_rear_maker_plate', makerPlateGeo, matBrass);
  makerPlate.position.set(0, L.bodyBotY + 0.19, -L.binD * 0.5 - 0.006);
  animGroup.add(makerPlate);
  makerPlateGeo.dispose();

  // Front focal affordance: Brass clasp escutcheon, freshness lamp jewel, & chalkboard label plaque
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.052, 0.044], [0.052, 0.044], [0.042, -0.052], [0, -0.074], [-0.042, -0.052]],
    0.018, 0.005, { axis: 'z', cornerRadius: 0.007, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('bin_front_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.lidHingeY - 0.048, L.binD * 0.5 + 0.008);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const lampGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018, 0)));
  const lampMesh = markNamedPart(makeMesh('bin_status_lamp', lampGeo, matLamp, false));
  lampMesh.position.set(0, L.lidHingeY - 0.046, L.binD * 0.5 + 0.024);
  animGroup.add(lampMesh);
  lampGeo.dispose();

  const plaqueW = Math.min(0.28, L.binW * 0.46);
  const plaqueH = 0.135;
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW + 0.024, plaqueH + 0.024, 0.018, 0.006, 1, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('bin_front_plaque_frame', plaqueFrameGeo, matBrass));
  plaqueFrame.position.set(0, L.bodyCenterY - 0.02, L.binD * 0.5 + 0.008);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_bin_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2623';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLOUR', w * 0.5, h * 0.40, w - 44);
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ARTISAN · T55', w * 0.5, h * 0.74, w - 48);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.05 });

  mountSurfaceDecal('bin_front_label', plaqueFrame, matLabelDecal, [plaqueW, plaqueH], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Asymmetric side utility hook + folded baker's linen cloth on +X
  const hookMountY = L.bodyCenterY - 0.08;
  const hookGeo = makeTaperedTube([
    [L.binW * 0.5 - 0.008, hookMountY, 0.12],
    [L.binW * 0.5 + 0.038, hookMountY, 0.12],
    [L.binW * 0.5 + 0.044, hookMountY + 0.026, 0.12]
  ], 0.007, 10, 8, { capEnds: true });
  const sideHook = markNamedPart(makeMesh('bin_side_hook', hookGeo, matBrass));
  animGroup.add(sideHook);
  hookGeo.dispose();

  const towelGeo = makeRoundedBox(0.026, 0.16, 0.095, 0.009, 2, 2.2, 1.08);
  const towelMesh = markNamedPart(makeMesh('bin_side_towel', towelGeo, matCloth));
  towelMesh.position.set(L.binW * 0.5 + 0.032, hookMountY - 0.072, 0.12);
  towelMesh.rotation.z = 0.08;
  animGroup.add(towelMesh);
  towelGeo.dispose();

  // Interior sculpted flour mound & bakery scoop (toggled by hasScoopAndFlour)
  if (hasScoopAndFlour) {
    const innerW = L.binW - L.wallT * 2 - 0.016;
    const innerD = L.binD - L.wallT * 2 - 0.016;
    const flourBaseY = L.cavityFloorY + L.recessD * 0.44;

    const moundGeo = makeSmoothBlob(innerD * 0.48, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.6,
      scaleX: (innerW / innerD) * 0.96,
      scaleY: 0.48,
      scaleZ: 0.94,
      seed: 19
    });
    const moundMesh = markNamedPart(makeMesh('bin_flour_mound', moundGeo, matFlour));
    moundMesh.position.set(0, flourBaseY, 0);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const crestGeo = makeSmoothBlob(innerD * 0.24, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.1,
      scaleX: 1.15, scaleY: 0.52, scaleZ: 0.88, seed: 31
    });
    const crestMesh = makeMesh('bin_flour_crest', crestGeo, matFlour);
    crestMesh.position.set(-innerW * 0.16, flourBaseY + 0.055, -innerD * 0.08);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    // Bakery flour scoop resting in the flour mound
    const scoopGroup = markNamedPart(makeOffsetGroup(animGroup, 'bin_flour_scoop', {
      pos: [innerW * 0.12, flourBaseY + 0.075, 0.02],
      rot: [-0.24, -0.42, 0.18]
    }));

    const scoopBowlGeo = makeLatheProfile([
      [0, -0.068],
      [0.036, -0.064],
      [0.044, -0.020],
      [0.046, 0.048],
      [0.040, 0.068],
      [0.034, 0.048],
      [0.032, -0.050],
      [0, -0.054]
    ], 14);
    const scoopBowl = makeMesh('bin_scoop_bowl', scoopBowlGeo, matBrass);
    scoopBowl.rotation.x = Math.PI * 0.5;
    scoopGroup.add(scoopBowl);
    scoopBowlGeo.dispose();

    const scoopHandleGeo = makeLatheProfile([
      [0, 0], [0.011, 0], [0.014, 0.022], [0.017, 0.076], [0.013, 0.105], [0, 0.112]
    ], 12);
    const scoopHandle = makeMesh('bin_scoop_handle', scoopHandleGeo, matTrim);
    scoopHandle.rotation.x = -Math.PI * 0.5;
    scoopHandle.position.set(0, 0.008, -0.062);
    scoopGroup.add(scoopHandle);
    scoopHandleGeo.dispose();

    const scoopCollarGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.016, 10);
    const scoopCollar = makeMesh('bin_scoop_collar', scoopCollarGeo, matBrass);
    scoopCollar.rotation.x = Math.PI * 0.5;
    scoopCollar.position.set(0, 0.008, -0.068);
    scoopGroup.add(scoopCollar);
    scoopCollarGeo.dispose();
  }

  // Articulated Hinged Lid (Zeroed Rest Pose + hollow vaulted shell)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.98, L.lidBaseH, L.lidD, L.lidD * 0.98, L.lidArchH, {
    hollow: true,
    wallThickness: 0.028
  });
  const lidMesh = markNamedPart(makeMesh('bin_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidBaseH * 0.5, L.lidD * 0.5 - 0.004);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin hollow vaulted brass ribs on the lid
  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.042, 0.044, L.lidBaseH + 0.012, L.lidD + 0.016, L.lidD + 0.018, L.lidArchH + 0.010,
    { hollow: true, wallThickness: 0.020 }
  ));
  for (const [rIdx, rx] of [[1, -L.lidW * 0.30], [2, L.lidW * 0.30]]) {
    const rib = makeMesh(`bin_lid_rib_${rIdx}`, ribGeo, matBrass);
    rib.position.set(rx, L.lidBaseH * 0.5, L.lidD * 0.5 - 0.004);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Top-down detail: Crown brass medallion + front curved lift handle + latch hasp
  const medallionGeo = makeLatheProfile([
    [0, 0], [0.056, 0], [0.052, 0.010], [0.036, 0.014], [0, 0.014]
  ], 16);
  const medallion = makeMesh('bin_lid_medallion', medallionGeo, matBrass);
  medallion.position.set(0, L.lidBaseH + L.lidArchH - 0.004, L.lidD * 0.5 - 0.004);
  lidOffset.add(medallion);
  medallionGeo.dispose();

  const lidHandleGeo = makeTaperedTube([
    [-0.082, L.lidBaseH * 0.52, L.lidD - 0.006],
    [-0.072, L.lidBaseH * 0.52, L.lidD + 0.044],
    [0.072, L.lidBaseH * 0.52, L.lidD + 0.044],
    [0.082, L.lidBaseH * 0.52, L.lidD - 0.006]
  ], 0.010, 14, 8, { capEnds: true });
  const lidHandle = markNamedPart(makeMesh('bin_lid_handle', lidHandleGeo, matIron));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.068, 0.018, 0.006, 1, 2.8));
  const hasp = makeMesh('bin_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.010, L.lidD + 0.006);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.recessD * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidBaseH + L.lidArchH + 0.006, L.lidD * 0.5 - 0.004], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.binW * 0.5 + 0.044, hookMountY, 0.12], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_flour_bin_body',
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