// Asset: gym_folding_foam_mat | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Bi-fold athletic foam mat with quilted cushion zones, stitched carry handles, and rear-docked foam roller kit.
// Rig: hinge_mechanism (lid_pivot at top center-rear fold crease, zeroed rest pose, -X upward fold).

export const meta = {
  id: 'gym_folding_foam_mat',
  name: 'Gym Folding Foam Mat',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_mat', 'exercise_surface', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'foam_mat', 'yoga', 'exercise', 'mat', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Rear mat cushion center for kettlebells, dumbbells, or gym bags',
    top_stack: 'Front folding panel center surface that moves with the folded mat section'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_gym',
      options: ['cobalt_gym', 'sage_yoga', 'charcoal_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasCarryKit: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Studio Foam Mat',
      values: { colorway: 'cobalt_gym', accentColor: '', matWidth: 1.05, hasCarryKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Yoga Mat',
      values: { colorway: 'sage_yoga', accentColor: '', matWidth: 0.75, hasCarryKit: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Pro Tumbling Mat',
      values: { colorway: 'charcoal_pro', accentColor: '', matWidth: 1.35, hasCarryKit: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Smart Gym Night Session',
      values: { colorway: 'charcoal_pro', accentColor: '#00E5FF', matWidth: 1.05, hasCarryKit: true, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Folded Minimal Mat',
      values: { colorway: 'sage_yoga', accentColor: '#FF9E2C', matWidth: 1.20, hasCarryKit: false, openAmount: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_kettlebell_rack',
    'gym_adjustable_dumbbell',
    'gym_medicine_ball',
    'gym_water_bottle_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_gym', 'sage_yoga', 'charcoal_pro'], 'cobalt_gym');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matWidth = clamp(options.matWidth, 0.75, 1.35, 1.05);
  const hasCarryKit = options.hasCarryKit !== undefined ? Boolean(options.hasCarryKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, matWidth, hasCarryKit, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    cobalt_gym:   { foam: '#2F6FD6', pad: '#3E82EB', trim: '#1E3A6E', rubber: '#262B33', strap: '#353C47', metal: '#B8C4D0', roller: '#E86A33', glow: '#00E5FF' },
    sage_yoga:    { foam: '#4B8B6F', pad: '#5DA384', trim: '#2E5444', rubber: '#2C3230', strap: '#D8C9B4', metal: '#D4A24C', roller: '#D48C70', glow: '#FF9E2C' },
    charcoal_pro: { foam: '#3A414D', pad: '#4B5463', trim: '#C93B4B', rubber: '#1F2329', strap: '#2A2F38', metal: '#C2CDD8', roller: '#C93B4B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_gym;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    matW: matWidth * S,
    panelD: 0.78 * S,
    seamGap: 0.008 * S,
    baseH: 0.014 * S,
    foamH: 0.064 * S,
    matThick: 0.078 * S,
    padH: 0.008 * S,
    cornerW: 0.095 * S,
    rRing: 0.018 * S,
    rLed: 0.014 * S,
    rRoller: 0.072 * S,
    rollerLen: Math.min(matWidth * 0.54, 0.56) * S,
    foldRad: openAmount * (162 * Math.PI / 180)
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matFoam = makeMat('mat_foam_cover', 'primary_surface', {
    color: pal.foam, roughness: 0.62, metalness: 0.02,
    microKind: 'leather', normalScale: 0.35, weathering: 'subtle'
  });
  const matPad = makeMat('mat_foam_zone', 'primary_surface', {
    color: pal.pad, roughness: 0.56, metalness: 0.02,
    microKind: 'leather', normalScale: 0.28
  });
  const matTrim = makeMat('mat_foam_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.03,
    microKind: 'cloth_fold', normalScale: 0.35
  });
  const matRubber = makeMat('mat_foam_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber', normalScale: 0.55
  });
  const matStrap = makeMat('mat_foam_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.84, metalness: 0.02,
    microKind: 'cloth_fold', normalScale: 0.45
  });
  const matMetal = makeMat('mat_foam_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRoller = makeMat('mat_foam_roller', 'cloth_accent', {
    color: pal.roller, roughness: 0.76, metalness: 0.02,
    microKind: 'rubber', normalScale: 0.48
  });
  const matLed = makeMat('mat_foam_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_gym;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_foam_cover) matByName.mat_foam_cover.color.set(p.foam);
    if (matByName.mat_foam_zone) matByName.mat_foam_zone.color.set(p.pad);
    if (matByName.mat_foam_trim) matByName.mat_foam_trim.color.set(p.trim);
    if (matByName.mat_foam_rubber) matByName.mat_foam_rubber.color.set(p.rubber);
    if (matByName.mat_foam_strap) matByName.mat_foam_strap.color.set(p.strap);
    if (matByName.mat_foam_metal) matByName.mat_foam_metal.color.set(p.metal);
    if (matByName.mat_foam_roller) matByName.mat_foam_roller.color.set(p.roller);
    if (matByName.mat_foam_led) {
      matByName.mat_foam_led.color.set(gHex);
      setDayEmissive(matByName.mat_foam_led, gHex, 0.18);
      setNightEmissive(matByName.mat_foam_led, gHex, 1.45);
    }
  });

  const matAlignDecal = makeCanvasDecal('mat_foam_align_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.78)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 18, w - 48, h - 36);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.stroke();
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx2d.lineWidth = 3;
    for (const frac of [0.25, 0.75]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * frac, 44);
      ctx2d.lineTo(w * frac, h - 44);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 26, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALIGN ZONE', w * 0.5, h - 42, w - 96);
  }, { width: 512, height: 256, roughness: 0.55, metalness: 0.02 });

  const panelInnerD = L.panelD - L.seamGap;
  const foamPanelGeo = makeRoundedBox(L.matW, L.foamH, panelInnerD, 0.020 * S, 2, smooth);
  const rubberBaseGeo = makeRoundedBox(L.matW - 0.024 * S, L.baseH, panelInnerD - 0.024 * S, 0.006 * S, 1, 2.5);
  const zonePadGeo = makeRoundedBox(L.matW * 0.82, L.padH, panelInnerD * 0.36, 0.006 * S, 2, 2.4);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerW, L.foamH + 0.008 * S, L.cornerW, 0.014 * S, 2, 2.5));
  const velcroGeo = makeRoundedBox(0.14 * S, 0.012 * S, 0.044 * S, 0.004 * S, 1, 2.5);
  const patchGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.16 * S, 0.004 * S, 1, 2.4);
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0045 * S, 8, 14);
  const ledGeo = new THREE.CylinderGeometry(L.rLed, L.rLed * 1.08, 0.008 * S, 12);
  const ledBezelGeo = new THREE.CylinderGeometry(L.rLed * 1.38, L.rLed * 1.48, 0.006 * S, 12);

  function buildMatPanel(prefix, parentNode, zCenter, yBottom, isFront) {
    const outerSignZ = isFront ? 1 : -1;
    const baseMesh = makeMesh(`${prefix}_rubber_base`, rubberBaseGeo, matRubber);
    baseMesh.position.set(0, yBottom + L.baseH * 0.5, zCenter);
    parentNode.add(baseMesh);

    const foamMesh = markNamedPart(makeMesh(`${prefix}_foam_panel`, foamPanelGeo, matFoam));
    foamMesh.position.set(0, yBottom + L.baseH + L.foamH * 0.5, zCenter);
    parentNode.add(foamMesh);

    const topY = yBottom + L.matThick;
    for (const [pi, pzOff] of [[1, -panelInnerD * 0.23], [2, panelInnerD * 0.23]]) {
      const pad = makeMesh(`${prefix}_cushion_pad_${pi}`, zonePadGeo, matPad);
      pad.position.set(0, topY + L.padH * 0.5 - 0.002 * S, zCenter + pzOff);
      parentNode.add(pad);
    }

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const corner = makeMesh(`${prefix}_corner_${sideTag}`, cornerGeo, matTrim);
      corner.position.set(
        sx * (L.matW * 0.5 - L.cornerW * 0.44),
        yBottom + L.baseH + L.foamH * 0.5,
        zCenter + outerSignZ * (panelInnerD * 0.5 - L.cornerW * 0.44)
      );
      parentNode.add(corner);

      const velcro = makeMesh(`${prefix}_velcro_${sideTag}`, velcroGeo, matTrim);
      velcro.position.set(
        sx * (L.matW * 0.26),
        yBottom + L.baseH + L.foamH * 0.5,
        zCenter + outerSignZ * (panelInnerD * 0.5 + 0.010 * S)
      );
      parentNode.add(velcro);

      const patch = makeMesh(`${prefix}_handle_patch_${sideTag}`, patchGeo, matTrim);
      patch.position.set(
        sx * (L.matW * 0.5 + 0.002 * S),
        yBottom + L.baseH + L.foamH * 0.52,
        zCenter
      );
      parentNode.add(patch);

      const hx = sx * (L.matW * 0.5 + 0.006 * S);
      const hy = yBottom + L.baseH + L.foamH * 0.52;
      const handleGeo = makeTaperedTube([
        [hx, hy, zCenter - 0.068 * S],
        [hx + sx * 0.036 * S, hy + 0.004 * S, zCenter - 0.036 * S],
        [hx + sx * 0.040 * S, hy + 0.004 * S, zCenter + 0.036 * S],
        [hx, hy, zCenter + 0.068 * S]
      ], 0.009 * S, 12, 8, { profile: 'strap', aspect: 2.0, normalHint: [0, 1, 0] });
      const handle = makeMesh(`${prefix}_handle_${sideTag}`, handleGeo, matStrap);
      parentNode.add(handle);
      handleGeo.dispose();

      const ring = makeMesh(`${prefix}_dring_${sideTag}`, ringGeo, matMetal);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(
        sx * (L.matW * 0.5 + 0.012 * S),
        yBottom + L.baseH + L.foamH * 0.52,
        zCenter + outerSignZ * 0.088 * S
      );
      parentNode.add(ring);
    }

    mountSurfaceDecal(`${prefix}_align_decal`, foamMesh, matAlignDecal, [L.matW * 0.72, panelInnerD * 0.62], {
      face: '+y',
      surfaceOffset: L.padH + 0.003 * S,
      parent: parentNode
    });

    return foamMesh;
  }

  const rearGroup = makeGroup('mat_rear_section');
  animGroup.add(rearGroup);
  buildMatPanel('mat_rear', rearGroup, -L.panelD * 0.5, 0, false);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const lx = sx * (L.matW * 0.5 - L.cornerW * 0.44);
    const lz = -L.panelD + L.cornerW * 0.48;
    const bezel = makeMesh(`mat_led_bezel_${sideTag}`, ledBezelGeo, matMetal);
    bezel.position.set(lx, L.matThick + 0.004 * S, lz);
    const led = makeMesh(`mat_led_puck_${sideTag}`, ledGeo, matLed, false);
    led.position.set(lx, L.matThick + 0.007 * S, lz);
    rearGroup.add(bezel, led);
  }

  const hingeStripGeo = makeRoundedBox(L.matW - 0.02 * S, 0.012 * S, 0.042 * S, 0.005 * S, 1, 2.4);
  const hingeStrip = markNamedPart(makeMesh('mat_fold_hinge_strip', hingeStripGeo, matTrim));
  hingeStrip.position.set(0, L.matThick - 0.004 * S, 0);
  rearGroup.add(hingeStrip);
  hingeStripGeo.dispose();

  const hingeTabGeo = makeRoundedBox(0.085 * S, 0.016 * S, 0.068 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tab = makeMesh(`mat_hinge_tab_${sx > 0 ? 'l' : 'r'}`, hingeTabGeo, matStrap);
    tab.position.set(sx * (L.matW * 0.34), L.matThick - 0.002 * S, 0);
    rearGroup.add(tab);
  }
  hingeTabGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.matThick, 0], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-165, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.foldRad, 0, 0] });
  buildMatPanel('mat_front', lidOffset, L.panelD * 0.5, -L.matThick, true);

  if (hasCarryKit) {
    const rollerZ = -L.panelD - L.rRoller - 0.026 * S;
    const rollerY = L.rRoller;
    const halfRL = L.rollerLen * 0.5;
    const rollerPts = [[0, -halfRL]];
    const ribSteps = 9;
    for (let i = 0; i <= ribSteps; i++) {
      const t = i / ribSteps;
      const yPos = -halfRL + t * L.rollerLen;
      const rWave = L.rRoller * (i === 0 || i === ribSteps ? 0.94 : (i % 2 === 1 ? 1.0 : 0.93));
      rollerPts.push([rWave, yPos]);
    }
    rollerPts.push([0, halfRL]);

    const rollerGeo = makeLatheProfile(rollerPts, 18);
    const rollerMesh = markNamedPart(makeMesh('foam_roller_body', rollerGeo, matRoller));
    rollerMesh.rotation.z = -Math.PI * 0.5;
    rollerMesh.position.set(0, rollerY, rollerZ);
    rearGroup.add(rollerMesh);
    rollerGeo.dispose();

    const coreCapGeo = new THREE.CylinderGeometry(L.rRoller * 0.56, L.rRoller * 0.56, L.rollerLen + 0.010 * S, 14);
    const rollerCore = makeMesh('foam_roller_core', coreCapGeo, matRubber);
    rollerCore.rotation.z = -Math.PI * 0.5;
    rollerCore.position.set(0, rollerY, rollerZ);
    rearGroup.add(rollerCore);
    coreCapGeo.dispose();

    const endRingGeo = new THREE.TorusGeometry(L.rRoller * 0.62, 0.008 * S, 8, 16);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const endRing = makeMesh(`foam_roller_cap_${sideTag}`, endRingGeo, matTrim);
      endRing.rotation.y = Math.PI * 0.5;
      endRing.position.set(sx * (halfRL + 0.002 * S), rollerY, rollerZ);
      rearGroup.add(endRing);

      const strapX = sx * (halfRL * 0.58);
      const strapGeo = makeTaperedTube([
        [strapX, L.matThick * 0.72, -L.panelD + 0.018 * S],
        [strapX, rollerY + L.rRoller + 0.008 * S, rollerZ + L.rRoller * 0.35],
        [strapX, rollerY + L.rRoller + 0.008 * S, rollerZ - L.rRoller * 0.45],
        [strapX, rollerY, rollerZ - L.rRoller - 0.008 * S],
        [strapX, 0.016 * S, rollerZ - L.rRoller * 0.35],
        [strapX, 0.018 * S, -L.panelD + 0.018 * S]
      ], 0.012 * S, 18, 8, { profile: 'strap', aspect: 2.2, normalHint: [1, 0, 0] });
      const strapMesh = makeMesh(`roller_strap_${sideTag}`, strapGeo, matStrap);
      rearGroup.add(strapMesh);
      strapGeo.dispose();

      const buckle = makeMesh(`roller_buckle_${sideTag}`, buckleGeo, matMetal);
      buckle.position.set(strapX, rollerY + L.rRoller + 0.012 * S, rollerZ + L.rRoller * 0.12);
      rearGroup.add(buckle);
    }
    endRingGeo.dispose();
    buckleGeo.dispose();
  }

  foamPanelGeo.dispose();
  rubberBaseGeo.dispose();
  zonePadGeo.dispose();
  cornerGeo.dispose();
  velcroGeo.dispose();
  patchGeo.dispose();
  ringGeo.dispose();
  ledGeo.dispose();
  ledBezelGeo.dispose();

  addSocket('slot_1', animGroup, [0, L.matThick + L.padH, -L.panelD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.padH, L.panelD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(rearGroup, {
    name: 'col_mat_rear',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_mat_front',
    type: 'box',
    parentNode: lidOffset,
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