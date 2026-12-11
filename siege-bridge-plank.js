// Asset: siege_bridge_plank | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m ironbound medieval siege assault bridge plank with timber stringers, grapple claws, cleats, and optional mantlet rails.
export const meta = {
  id: 'siege_bridge_plank',
  name: 'Siege Bridge Plank',
  pack: 'bridges_tunnels_pack',
  archetype: 'road_track_bridge',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 6.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 3.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_bridge_6m', 'tiling_surface', 'siege_crossing'],
  sceneTags: ['bridge', 'siege', 'medieval', 'plank', 'modular', 'fortification'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
  socketDescriptions: {
    entry_port: 'Rear -Z 6m modular bridge connection port',
    exit_port: 'Front +Z 6m modular bridge connection port',
    slot_1: 'Rear deck mounting point for siege props or supply crates',
    slot_2: 'Front deck mounting point for siege props or supply crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironbound_oak',
      options: ['ironbound_oak', 'charred_siege', 'royal_vanguard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plankWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.2
    },
    curbHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.18,
      min: 0.12,
      max: 0.26,
      step: 0.02
    },
    plankCount: {
      type: 'number',
      group: 'structure',
      default: 12,
      min: 10,
      max: 16,
      step: 2
    },
    hasSideRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Ironbound Assault Plank',
      values: { colorway: 'ironbound_oak', accentColor: '', plankWidth: 2.8, curbHeight: 0.18, plankCount: 12, hasSideRails: true, nightMode: false }
    },
    compact_min: {
      label: 'Narrow Bare Gangplank',
      values: { colorway: 'ironbound_oak', accentColor: '', plankWidth: 2.2, curbHeight: 0.12, plankCount: 10, hasSideRails: false, nightMode: false }
    },
    grand_max: {
      label: 'Royal Wide Siege Span',
      values: { colorway: 'royal_vanguard', accentColor: '', plankWidth: 3.6, curbHeight: 0.26, plankCount: 16, hasSideRails: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Torch Siege Span',
      values: { colorway: 'charred_siege', accentColor: '#FF7A1A', plankWidth: 2.8, curbHeight: 0.20, plankCount: 14, hasSideRails: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Charred Ramp',
      values: { colorway: 'charred_siege', accentColor: '#00E5FF', plankWidth: 3.2, curbHeight: 0.16, plankCount: 12, hasSideRails: false, nightMode: false }
    }
  },
  relatedAssets: [
    'medieval_siege_ram',
    'fortified_bridge_pier',
    'wooden_siege_mantlet',
    'ironbound_drawbridge_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironbound_oak', 'charred_siege', 'royal_vanguard'], 'ironbound_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plankWidth = clamp(options.plankWidth, 2.2, 3.6, 2.8);
  const curbHeight = clamp(options.curbHeight, 0.12, 0.26, 0.18);
  const plankCount = clampInt(options.plankCount, 10, 16, 12);
  const hasSideRails = options.hasSideRails !== undefined ? Boolean(options.hasSideRails) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, plankWidth, curbHeight, plankCount, hasSideRails, nightMode });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'road_track_bridge',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    ironbound_oak: {
      wood: '#9C6B3F',
      beam: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      rope: '#B89B72',
      banner: '#C93B4B',
      ember: '#FF9E2C'
    },
    charred_siege: {
      wood: '#6B5240',
      beam: '#423328',
      iron: '#2E343D',
      brass: '#B88940',
      rope: '#948066',
      banner: '#8C352E',
      ember: '#FF7A1A'
    },
    royal_vanguard: {
      wood: '#A67546',
      beam: '#5C3B21',
      iron: '#4C5664',
      brass: '#E0B24C',
      rope: '#C7AE84',
      banner: '#2F6FD6',
      ember: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ironbound_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const snap = 6.0;
  const beamH = 0.22;
  const beamW = 0.20;
  const plankH = 0.085;
  const deckTopY = beamH + plankH - 0.015;
  const curbW = 0.22;
  const curbTopY = deckTopY + curbHeight;
  const runnerOffX = plankWidth * 0.5 - 0.34;
  const curbCenterX = plankWidth * 0.5 - curbW * 0.5 - 0.025;
  const postH = 0.78;
  const railTopY = curbTopY + postH - 0.06;

  const L = strictLayout({
    snap,
    plankW: plankWidth,
    plankH,
    beamH,
    beamW,
    deckTopY,
    curbW,
    curbH: curbHeight,
    curbTopY,
    runnerOffX,
    curbCenterX,
    postH,
    railTopY,
    plankCount,
    hasSideRails
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matPlank = makeMat('mat_siege_plank', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matBeam = makeMat('mat_siege_beam', 'wood_natural', {
    color: pal.beam, roughness: 0.84, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_siege_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_siege_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_siege_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBanner = makeMat('mat_siege_shield', 'primary_surface', {
    color: pal.banner, roughness: 0.66, metalness: 0.04
  });
  const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironbound_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_siege_plank) matByName.mat_siege_plank.color.set(p.wood);
    if (matByName.mat_siege_beam) matByName.mat_siege_beam.color.set(p.beam);
    if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
    if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
    if (matByName.mat_siege_rope) matByName.mat_siege_rope.color.set(p.rope);
    if (matByName.mat_siege_shield) matByName.mat_siege_shield.color.set(p.banner);
    if (matByName.mat_siege_ember) {
      matByName.mat_siege_ember.color.set(eHex);
      setDayEmissive(matByName.mat_siege_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_siege_ember, eHex, 1.55);
    }
  });

  // 1. Primary Structure: 3 Full-Length 6.0m Longitudinal Timber Stringers (flatAxes: ['z'])
  const runnerGeo = makeRoundedBox(L.beamW, L.beamH, L.snap, 0.020, {
    segments: 1, smoothness: smoothVal, flatAxes: ['z']
  });
  for (const [rTag, rx] of [['l', L.runnerOffX], ['center', 0], ['r', -L.runnerOffX]]) {
    const runner = markNamedPart(makeMesh(`siege_runner_${rTag}`, runnerGeo, matBeam));
    runner.position.set(rx, L.beamH * 0.5, 0);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  // Underside cross-bracing struts between runners for back_34 & low-angle structural depth
  for (const bz of [-2.15, -0.72, 0.72, 2.15]) {
    makeStrutBetween(`siege_under_brace_l_${bz}`, [0, L.beamH * 0.45, bz], [L.runnerOffX, L.beamH * 0.45, bz], 0.048, matBeam, {
      embed: 0.03, radialSeg: 7, parent: animGroup
    });
    makeStrutBetween(`siege_under_brace_r_${bz}`, [0, L.beamH * 0.45, bz], [-L.runnerOffX, L.beamH * 0.45, bz], 0.048, matBeam, {
      embed: 0.03, radialSeg: 7, parent: animGroup
    });
  }

  // 2. Transverse Siege Deck Planks (chunky beveled oak boards with subtle organic micro-tilt)
  const plankPitch = (L.snap - 0.08) / L.plankCount;
  const plankDepth = plankPitch - 0.022;
  const plankGeo = makeRoundedBox(L.plankW, L.plankH, plankDepth, 0.014, {
    segments: 1, smoothness: 2.35
  });
  for (let i = 0; i < L.plankCount; i++) {
    const pz = -L.snap * 0.5 + 0.04 + (i + 0.5) * plankPitch;
    const tiltZ = (rand() - 0.5) * 0.018;
    const tiltX = (rand() - 0.5) * 0.014;
    const yJitter = (rand() - 0.5) * 0.005;
    const plank = makeMesh(`siege_deck_plank_${i + 1}`, plankGeo, matPlank);
    plank.position.set(0, L.deckTopY - L.plankH * 0.5 + yJitter, pz);
    plank.rotation.set(tiltX, 0, tiltZ);
    if (i === 0 || i === L.plankCount - 1) markNamedPart(plank);
    animGroup.add(plank);
  }
  plankGeo.dispose();

  // 3. Raised Longitudinal Side Wheel-Guard Curbs (flush at z = ±3.0m) + Forged Iron Bindings
  const curbGeo = makeRoundedBox(L.curbW, L.curbH + 0.016, L.snap, 0.018, {
    segments: 1, smoothness: smoothVal, flatAxes: ['z']
  });
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW + 0.028, L.curbH + 0.024, 0.14, 0.008, 1, 2.6));
  const rBolt = 0.022;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.026, 6);
  const cleatW = Math.max(0.8, L.plankW - L.curbW * 2 - 0.24);
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(cleatW, 0.024, 0.068, 0.006, 1, 2.6));
  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08, 0.08], [0.10, 0.08], [0.12, -0.02], [0.05, -0.10], [0.01, -0.04], [-0.06, 0.0]],
    0.055, 0.008, { axis: 'x', cornerRadius: 0.01, bevelSegments: 1 }
  ));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cx = sgn * L.curbCenterX;
    const curb = markNamedPart(makeMesh(`siege_curb_${tag}`, curbGeo, matBeam));
    curb.position.set(cx, L.deckTopY + L.curbH * 0.5 - 0.008, 0);
    animGroup.add(curb);

    for (const [si, sz] of [[-2.55], [-1.30], [0], [1.30], [2.55]].map((v, idx) => [idx + 1, v[0]])) {
      const strap = makeMesh(`siege_curb_strap_${tag}_${si}`, strapGeo, matIron);
      strap.position.set(cx, L.deckTopY + L.curbH * 0.5 - 0.004, sz);
      animGroup.add(strap);

      const bolt = makeMesh(`siege_curb_bolt_${tag}_${si}`, boltGeo, matBrass);
      bolt.position.set(cx, L.curbTopY + 0.012, sz);
      animGroup.add(bolt);
    }

    // Iron grapple anchor claws tucked inside z = ±2.84m at entry/exit ends
    for (const [endTag, ez, rotY] of [['front', 2.84, 0], ['rear', -2.84, Math.PI]]) {
      const claw = makeMesh(`siege_grapple_claw_${tag}_${endTag}`, clawGeo, matIron);
      claw.position.set(sgn * L.runnerOffX, L.beamH * 0.55, ez);
      claw.rotation.y = rotY;
      animGroup.add(claw);
    }
  }
  curbGeo.dispose(); strapGeo.dispose(); boltGeo.dispose(); clawGeo.dispose();

  // Solid raised iron traction cleats (proud >= 0.018m above deck, zero polygonOffset)
  for (const [ci, cz] of [[-2.05], [-0.95], [0.95], [2.05]].map((v, idx) => [idx + 1, v[0]])) {
    const cleat = makeMesh(`siege_traction_cleat_${ci}`, cleatGeo, matIron);
    cleat.position.set(0, L.deckTopY + 0.008, cz);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  // Recessed iron apron tie-plates at entry and exit zones
  const apronGeo = makeRecessedPanel(0.68, 0.044, 0.38, 0.045, 0.026, 0.006, { upAxis: '+y' });
  for (const [aTag, az] of [['rear', -2.58], ['front', 2.58]]) {
    const apron = markNamedPart(makeMesh(`siege_apron_plate_${aTag}`, apronGeo, matIron));
    apron.position.set(0, L.deckTopY + 0.006, az);
    animGroup.add(apron);
  }
  apronGeo.dispose();

  // Center siege-corps emblem plaque + 512px top-down heraldry stencil decal
  const centerPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.026, 0.92, 0.008, 1, 2.5));
  const centerPlaque = markNamedPart(makeMesh('siege_center_plaque', centerPlaqueGeo, matBeam));
  centerPlaque.position.set(0, L.deckTopY + 0.006, 0);
  animGroup.add(centerPlaque);
  centerPlaqueGeo.dispose();

  const matHeraldryDecal = makeCanvasDecal('mat_siege_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#3A281A',
      primaryColor: pal.brass,
      accentColor: pal.banner,
      transparentBg: false
    });
    ctx2d.strokeStyle = '#E8D2A6';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.14);
    ctx2d.lineTo(w * 0.64, h * 0.30);
    ctx2d.lineTo(w * 0.36, h * 0.30);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2E5C8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ASSAULT SPAN', w * 0.5, h * 0.86, w * 0.78);
  }, { width: 512, height: 512, roughness: 0.68, metalness: 0.06, transparent: false });
  mountSurfaceDecal('siege_heraldry_decal', centerPlaque, matHeraldryDecal, [0.78, 0.78], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 4. Optional Siege Side Defense Rails, Mantlet Shields & Corner Ember Lanterns
  if (L.hasSideRails) {
    const postGeo = makeRoundedBox(0.12, L.postH, 0.12, 0.016, 1, 2.5);
    const topRailGeo = makeRoundedBox(0.145, 0.095, L.snap, 0.015, {
      segments: 1, smoothness: 2.5, flatAxes: ['z']
    });
    const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.44, 1.18, 0.010, 1, 2.5));
    const shieldTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.052, 1.20, 0.006, 1, 2.6));
    const lanternCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.045, 0.18, 0.008, 1, 2.6));
    const rEmber = 0.052;
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rEmber, 0)));
    const rRope = 0.022;
    const ropeGeo = makeTaperedTube([[0, 0, -2.96], [0, -0.04, -1.50], [0, 0, 0], [0, -0.04, 1.50], [0, 0, 2.96]], rRope, 14, 6);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const gx = sgn * L.curbCenterX;

      for (const [pi, pz] of [[-2.25], [-0.75], [0.75], [2.25]].map((v, idx) => [idx + 1, v[0]])) {
        const post = makeMesh(`siege_rail_post_${tag}_${pi}`, postGeo, matBeam);
        post.position.set(gx, L.curbTopY + L.postH * 0.5 - 0.03, pz);
        animGroup.add(post);
      }

      const topRail = markNamedPart(makeMesh(`siege_top_rail_${tag}`, topRailGeo, matPlank));
      topRail.position.set(gx, L.railTopY, 0);
      animGroup.add(topRail);

      const rope = makeMesh(`siege_guide_rope_${tag}`, ropeGeo, matRope);
      rope.position.set(gx - sgn * 0.068, L.curbTopY + L.postH * 0.52, 0);
      animGroup.add(rope);

      // Mantlet wooden defense shields mounted on outer face of end bays
      for (const [bi, bz] of [[1, -1.50], [2, 1.50]]) {
        const sx = gx + sgn * 0.085;
        const sy = L.curbTopY + 0.34;
        const shield = markNamedPart(makeMesh(`siege_mantlet_${tag}_${bi}`, shieldGeo, matBanner));
        shield.position.set(sx, sy, bz);
        animGroup.add(shield);

        const trimTop = makeMesh(`siege_mantlet_trim_${tag}_${bi}`, shieldTrimGeo, matIron);
        trimTop.position.set(sx, sy + 0.16, bz);
        animGroup.add(trimTop);
      }

      // End-post iron ember lanterns (localized <= 10% emissive accent for nightMode)
      for (const [li, lz] of [[1, -2.25], [2, 2.25]]) {
        const baseY = L.curbTopY + L.postH - 0.01;
        const lBase = makeMesh(`siege_lantern_base_${tag}_${li}`, lanternCapGeo, matIron);
        lBase.position.set(gx, baseY + 0.02, lz);
        animGroup.add(lBase);

        const lTop = makeMesh(`siege_lantern_cap_${tag}_${li}`, lanternCapGeo, matIron);
        lTop.position.set(gx, baseY + 0.21, lz);
        animGroup.add(lTop);

        for (const [cxOff, czOff] of [[-0.062, -0.062], [0.062, -0.062], [-0.062, 0.062], [0.062, 0.062]]) {
          makeStrutBetween(
            `siege_lantern_bar_${tag}_${li}_${cxOff > 0 ? 'p' : 'n'}${czOff > 0 ? 'p' : 'n'}`,
            [gx + cxOff, baseY + 0.03, lz + czOff],
            [gx + cxOff, baseY + 0.20, lz + czOff],
            0.009,
            matIron,
            { embed: 0.01, radialSeg: 5, shadow: false, parent: animGroup }
          );
        }

        const ember = makeMesh(`siege_lantern_ember_${tag}_${li}`, emberGeo, matEmber, false);
        ember.position.set(gx, baseY + 0.115, lz);
        animGroup.add(ember);
      }
    }
    postGeo.dispose(); topRailGeo.dispose(); shieldGeo.dispose();
    shieldTrimGeo.dispose(); lanternCapGeo.dispose(); emberGeo.dispose(); ropeGeo.dispose();
  }

  // 5. Modular Bridge Ports, Deck Prop Sockets & Analytical Physics Collider
  addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
  addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
  addSocket('slot_1', animGroup, [0, L.deckTopY + 0.018, -1.60], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('slot_2', animGroup, [0, L.deckTopY + 0.018, 1.60], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addAutoCollider(animGroup, { name: 'col_siege_bridge_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}