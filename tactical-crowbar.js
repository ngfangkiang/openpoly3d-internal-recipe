// Asset: tactical_crowbar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +Z hook)
export const meta = {
    id: 'tactical_crowbar',
    name: 'Tactical Crowbar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'breaching_tool', 'pry_bar'],
    sceneTags: ['weapon', 'melee', 'crowbar', 'tactical', 'breaching', 'survival', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'hazard_red', options: ['hazard_red', 'stealth_ops', 'rescue_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.06 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'breacher', options: ['standard', 'breacher', 'cyber_pry'] },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Breacher', values: { finish: 'hazard_red', accentColor: '', barLength: 0.78, attachmentStyle: 'breacher', hasLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pry Bar', values: { finish: 'stealth_ops', accentColor: '', barLength: 0.62, attachmentStyle: 'standard', hasLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Bar', values: { finish: 'rescue_amber', accentColor: '', barLength: 0.96, attachmentStyle: 'breacher', hasLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Thermal', values: { finish: 'stealth_ops', accentColor: '#00E5FF', barLength: 0.82, attachmentStyle: 'cyber_pry', hasLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Thermal Plasma Pry', values: { finish: 'hazard_red', accentColor: '#FF9E2C', barLength: 0.72, attachmentStyle: 'cyber_pry', hasLanyard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_breaching_hammer', 'combat_utility_knife', 'tactical_ammo_crate', 'heavy_riot_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeSkinnedTube, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['hazard_red', 'stealth_ops', 'rescue_amber'], 'hazard_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barLength = clamp(options.barLength, 0.62, 0.96, 0.78);
    const attachmentStyle = pick(options.attachmentStyle, ['standard', 'breacher', 'cyber_pry'], 'breacher');
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barLength, attachmentStyle, hasLanyard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: attachmentStyle === 'cyber_pry' ? 'epic' : 'rare'
    });

    const PALETTES = {
        hazard_red: { body: '#C93B4B', edge: '#C8D3DE', dark: '#343B44', trim: '#525964', grip: '#2B3038', cord: '#D4A24C', glow: '#FF9E2C' },
        stealth_ops: { body: '#3A414A', edge: '#B8C4D0', dark: '#232830', trim: '#56606E', grip: '#262B32', cord: '#4C5844', glow: '#00E5FF' },
        rescue_amber: { body: '#E0922C', edge: '#D0DBE6', dark: '#2F353E', trim: '#4A525E', grip: '#2A2E35', cord: '#C93B4B', glow: '#38F28C' }
    };
    const pal = PALETTES[finish] || PALETTES.hazard_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.026 * S,
        shaftLen: (barLength - 0.34) * S,
        shaftW: 0.048 * S,
        shaftD: 0.056 * S,
        guardW: 0.135 * S,
        guardH: 0.058 * S,
        guardThickX: 0.068 * S,
        hookReach: 0.185 * S,
        hookH: 0.155 * S,
        chiselLen: 0.115 * S
    });

    const matBody = makeMat('mat_cbar_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.65,
        weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_cbar_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDark = makeMat('mat_cbar_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matTrim = makeMat('mat_cbar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.85
    });
    const matGrip = makeMat('mat_cbar_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matCord = makeMat('mat_cbar_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_cbar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.hazard_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cbar_body) matByName.mat_cbar_body.color.set(p.body);
        if (matByName.mat_cbar_edge) matByName.mat_cbar_edge.color.set(p.edge);
        if (matByName.mat_cbar_dark) matByName.mat_cbar_dark.color.set(p.dark);
        if (matByName.mat_cbar_cord) matByName.mat_cbar_cord.color.set(p.cord);
        if (matByName.mat_cbar_glow) {
            matByName.mat_cbar_glow.color.set(g);
            setDayEmissive(matByName.mat_cbar_glow, g, 0.32);
            setNightEmissive(matByName.mat_cbar_glow, g, 1.55);
        }
    });

    // Layer 4: Ergonomic tactical grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matDark, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'crowbar_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const gripRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.38, 0.014 * S, L.rGrip * 2.52, 0.005 * S, 2, 2.4));
    for (const [idx, yFrac] of [-0.28, 0.0, 0.28].entries()) {
        const ring = makeMesh(`grip_rib_${idx}`, gripRingGeo, matGrip);
        ring.position.set(0, yFrac * L.gripLen, 0);
        animGroup.add(ring);
    }
    gripRingGeo.dispose();

    // Lower bolster & beveled chisel pry-foot (-Y)
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.18, 0.032 * S, L.shaftD * 1.16, 0.008 * S, 2, 2.5));
    const lowerBolster = markNamedPart(makeMesh('crowbar_lower_bolster', bolsterGeo, matDark));
    lowerBolster.position.set(0, gripRes.pommelBottomY + 0.006 * S, 0);
    animGroup.add(lowerBolster);
    bolsterGeo.dispose();

    const chiselBaseY = gripRes.pommelBottomY - 0.004 * S;
    const chiselBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.shaftD * 0.44, 0.018 * S],
        [L.shaftD * 0.44, 0.018 * S],
        [L.shaftD * 0.36, -L.chiselLen * 0.45],
        [-L.shaftD * 0.10, -L.chiselLen * 0.82],
        [-L.shaftD * 0.62, -L.chiselLen * 0.72],
        [-L.shaftD * 0.56, -L.chiselLen * 0.32]
    ], L.shaftW * 0.96, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const chiselBody = markNamedPart(makeMesh('crowbar_chisel_tail', chiselBodyGeo, matBody));
    chiselBody.position.set(0, chiselBaseY, 0);
    animGroup.add(chiselBody);
    chiselBodyGeo.dispose();

    const chiselEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.shaftD * 0.58, -L.chiselLen * 0.64],
        [-L.shaftD * 0.14, -L.chiselLen * 0.74],
        [-L.shaftD * 0.42, -L.chiselLen * 1.06],
        [-L.shaftD * 0.82, -L.chiselLen * 0.96]
    ], L.shaftW * 1.04, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.16);
    const chiselEdge = markNamedPart(makeMesh('crowbar_chisel_edge', chiselEdgeGeo, matEdge));
    chiselEdge.position.set(0, chiselBaseY, 0);
    animGroup.add(chiselEdge);
    chiselEdgeGeo.dispose();

    // Layer 3: Upper handguard collar & hex fasteners
    const guardY = gripRes.topY + 0.022 * S;
    const gHalfZ = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-gHalfZ * 0.74, -L.guardH * 0.46],
        [gHalfZ * 0.78, -L.guardH * 0.46],
        [gHalfZ, 0.0],
        [gHalfZ * 0.74, L.guardH * 0.52],
        [-gHalfZ * 0.66, L.guardH * 0.52],
        [-gHalfZ * 0.88, 0.04 * L.guardH]
    ], L.guardThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('crowbar_handguard', guardGeo, matDark));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`guard_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matEdge);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(sx * (L.guardThickX * 0.50), guardY + 0.002 * S, sz * (gHalfZ * 0.46));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Layer 1: Forged main shaft + recessed side fullers + reinforcement plate
    const shaftBottomY = guardY + L.guardH * 0.32;
    const shaftCenterY = shaftBottomY + L.shaftLen * 0.5;
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftLen + 0.03 * S, L.shaftD, 0.010 * S, 2, 2.5));
    const shaftMesh = markNamedPart(makeMesh('crowbar_main_shaft', shaftGeo, matBody));
    shaftMesh.position.set(0, shaftCenterY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const fullerH = L.shaftLen * 0.42;
    const fullerD = L.shaftD * 0.64;
    for (const side of ['+x', '-x']) {
        const sx = side === '+x' ? 1 : -1;
        const fullerGeo = makeRecessedPanel(0.016 * S, fullerH, fullerD, 0.007 * S, 0.006 * S, 0.003 * S, { upAxis: side });
        const fuller = makeMesh(`shaft_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matDark);
        fuller.position.set(sx * (L.shaftW * 0.5 + 0.006 * S), shaftCenterY - L.shaftLen * 0.06, 0);
        animGroup.add(fuller);
        fullerGeo.dispose();
    }

    const plateY = shaftBottomY + L.shaftLen * 0.72;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.18, 0.115 * S, L.shaftD * 1.14, 0.008 * S, 2, 2.5));
    const reinforcePlate = markNamedPart(makeMesh('crowbar_sleeve_plate', plateGeo, matTrim));
    reinforcePlate.position.set(0, plateY, 0);
    animGroup.add(reinforcePlate);
    plateGeo.dispose();

    // Layer 5A: 256px tactical stencil decal on unobstructed +X reinforcement sleeve
    const stencilMat = makeCanvasDecal('mat_cbar_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(10, 14, w - 20, h - 28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 18, w - 28, h - 36);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            const x0 = 26 + i * 54;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, 32);
            ctx2d.lineTo(x0 + 26, 32);
            ctx2d.lineTo(x0 + 12, 64);
            ctx2d.lineTo(x0 - 14, 64);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP-04', w * 0.5, h * 0.54, w - 44);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('BREACH', w * 0.5, h * 0.78, w - 44);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.24 });
    mountSurfaceDecal('crowbar_stencil_decal', reinforcePlate, stencilMat, [0.048 * S, 0.088 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Layer 2: Chunky gooseneck pry hook, forked steel prongs & rear hammer poll
    const hookBaseY = shaftBottomY + L.shaftLen - 0.005 * S;
    const hd = L.shaftD * 0.5;
    const hr = L.hookReach;
    const hh = L.hookH;

    const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.24, 0.036 * S, L.shaftD * 1.24, 0.008 * S, 2, 2.5));
    const neckCollar = markNamedPart(makeMesh('crowbar_neck_collar', neckCollarGeo, matDark));
    neckCollar.position.set(0, hookBaseY, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hd, -0.025 * S],
        [-hd * 1.18, hh * 0.48],
        [-hd * 0.42, hh * 0.94],
        [hr * 0.34, hh * 1.05],
        [hr * 0.78, hh * 0.88],
        [hr * 0.96, hh * 0.56],
        [hr * 0.74, hh * 0.40],
        [hr * 0.50, hh * 0.65],
        [hr * 0.22, hh * 0.62],
        [hd * 1.12, hh * 0.32],
        [hd, -0.025 * S]
    ], L.shaftW * 1.06, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const hookMesh = markNamedPart(makeMesh('crowbar_gooseneck', hookGeo, matBody));
    hookMesh.position.set(0, hookBaseY, 0);
    animGroup.add(hookMesh);
    hookGeo.dispose();

    // Split forked nail-puller prongs (+X and -X with central V-slot)
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [hr * 0.68, hh * 0.44],
        [hr * 0.94, hh * 0.60],
        [hr * 1.18, hh * 0.32],
        [hr * 1.26, hh * 0.14],
        [hr * 1.12, hh * 0.08],
        [hr * 0.86, hh * 0.28]
    ], L.shaftW * 0.38, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.16);
    for (const sx of [-1, 1]) {
        const prong = markNamedPart(makeMesh(`crowbar_claw_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matEdge));
        prong.position.set(sx * (L.shaftW * 0.34), hookBaseY, 0);
        animGroup.add(prong);
    }
    prongGeo.dispose();

    // Rear hammer poll / breaching wedge counterweight (-Z)
    const pollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hd * 0.55, hh * 0.44],
        [-hd * 0.25, hh * 0.88],
        [-hr * 0.48, hh * 0.82],
        [-hr * 0.54, hh * 0.62],
        [-hr * 0.46, hh * 0.46]
    ], L.shaftW * 1.22, 0.008 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);
    const pollMesh = markNamedPart(makeMesh('crowbar_hammer_poll', pollGeo, matEdge));
    pollMesh.position.set(0, hookBaseY, 0);
    animGroup.add(pollMesh);
    pollGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const headRiv = makeMesh(`neck_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matEdge);
        headRiv.position.set(sx * (L.shaftW * 0.54), hookBaseY + hh * 0.68, -hd * 0.20);
        animGroup.add(headRiv);
    }
    rivetGeo.dispose();

    // Layer 5B: Energy / tactical status core under standard core_pivot
    const corePos = attachmentStyle === 'cyber_pry'
        ? [0, plateY, L.shaftD * 0.64]
        : [0, guardY + 0.004 * S, gHalfZ * 0.88];
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, corePos, {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: attachmentStyle === 'cyber_pry' ? 18 : 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    if (attachmentStyle === 'cyber_pry') {
        const cellHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.10, 0.105 * S, 0.044 * S, 0.008 * S, 2, 2.5));
        const cellHousing = markNamedPart(makeMesh('cyber_capacitor_housing', cellHousingGeo, matDark));
        cellHousing.position.set(0, plateY, L.shaftD * 0.44);
        animGroup.add(cellHousing);
        cellHousingGeo.dispose();

        const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
        corePivot.add(makeMesh('cyber_thermal_core', coreGeo, matGlow, false));
        coreGeo.dispose();

        // Twin thermal bus-bars feeding energy up into the gooseneck claw
        for (const sx of [-1, 1]) {
            const busGeo = makeTaperedTube([
                [sx * (L.shaftW * 0.44), plateY + 0.03 * S, L.shaftD * 0.46],
                [sx * (L.shaftW * 0.52), hookBaseY + hh * 0.34, hd * 0.96],
                [sx * (L.shaftW * 0.48), hookBaseY + hh * 0.68, hr * 0.52]
            ], [0.008 * S, 0.007 * S, 0.006 * S], 10, 6);
            animGroup.add(makeMesh(`cyber_busbar_${sx > 0 ? 'l' : 'r'}`, busGeo, matTrim));
            busGeo.dispose();

            const stripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.056 * S, 0.014 * S, 0.003 * S, 2, 2.3));
            const strip = makeMesh(`cyber_claw_emitter_${sx > 0 ? 'l' : 'r'}`, stripGeo, matGlow, false);
            strip.position.set(sx * (L.shaftW * 0.54), hookBaseY + hh * 0.66, hr * 0.54);
            strip.rotation.x = 0.72;
            animGroup.add(strip);
            stripGeo.dispose();
        }
    } else {
        const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.4));
        corePivot.add(makeMesh('tactical_status_pip', pipGeo, matGlow, false));
        pipGeo.dispose();
    }

    // Structure Variant: Heavy Breacher attachments (knuckle bow + serrated sawback + side rail clamp)
    if (attachmentStyle === 'breacher') {
        const knuckleGeo = makeTaperedTube([
            [0, guardY - 0.005 * S, gHalfZ * 0.72],
            [0, guardY - 0.038 * S, gHalfZ * 1.18],
            [0, -0.02 * S, gHalfZ * 1.16],
            [0, gripRes.pommelBottomY + 0.024 * S, gHalfZ * 0.84],
            [0, gripRes.pommelBottomY + 0.010 * S, L.rGrip * 0.85]
        ], [0.012 * S, 0.013 * S, 0.013 * S, 0.012 * S, 0.011 * S], 14, 8, { profile: 'rect', aspect: 0.72 });
        animGroup.add(markNamedPart(makeMesh('breacher_knuckle_bow', knuckleGeo, matDark)));
        knuckleGeo.dispose();

        // Serrated breaching saw-teeth along the rear (-Z) upper spine
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0],
            [-0.026 * S, 0.012 * S],
            [-0.006 * S, 0.032 * S],
            [0.012 * S, 0.028 * S],
            [0.012 * S, 0]
        ], L.shaftW * 0.62, 0.003 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
        for (let i = 0; i < 4; i++) {
            const tooth = makeMesh(`breacher_saw_tooth_${i}`, toothGeo, matEdge);
            tooth.position.set(0, shaftBottomY + L.shaftLen * 0.24 + i * 0.040 * S, -L.shaftD * 0.46);
            animGroup.add(tooth);
        }
        toothGeo.dispose();

        // Tactical rail clamp & micro breaching strobe on +Z shaft
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.32, 0.072 * S, L.shaftD * 1.46, 0.008 * S, 2, 2.5));
        const railClamp = markNamedPart(makeMesh('breacher_rail_clamp', clampGeo, matDark));
        railClamp.position.set(0, shaftBottomY + L.shaftLen * 0.34, 0.010 * S);
        animGroup.add(railClamp);
        clampGeo.dispose();

        const strobeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.056 * S, 0.034 * S, 0.006 * S, 2, 2.4));
        const strobePod = makeMesh('breacher_strobe_pod', strobeGeo, matTrim);
        strobePod.position.set(0, shaftBottomY + L.shaftLen * 0.34, L.shaftD * 0.86);
        animGroup.add(strobePod);
        strobeGeo.dispose();

        const lensGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.008 * S, 8);
        const strobeLens = makeMesh('breacher_strobe_lens', lensGeo, matGlow, false);
        strobeLens.position.set(0, shaftBottomY + L.shaftLen * 0.34 + 0.028 * S, L.shaftD * 0.88);
        animGroup.add(strobeLens);
        lensGeo.dispose();
    }

    // Structure Variant: Pommel shackle ring + 3-bone skinned paracord wrist lanyard
    if (hasLanyard) {
        const ringY = chiselBaseY - L.chiselLen * 0.26;
        const ringZ = L.shaftD * 0.46;
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const shackle = makeMesh('crowbar_lanyard_ring', ringGeo, matTrim);
        shackle.rotation.y = Math.PI * 0.5;
        shackle.position.set(0, ringY, ringZ);
        animGroup.add(shackle);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - 0.014 * S, ringZ + 0.004 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('crowbar_paracord_lanyard', [
            [0, 0, 0],
            [0.008 * S, -0.065 * S, 0.012 * S],
            [0.012 * S, -0.135 * S, 0.004 * S]
        ], [0.011 * S, 0.015 * S, 0.009 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.45
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, shaftBottomY + L.shaftLen * 0.42, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, hookBaseY + hh * 0.22, hr * 1.20], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_crowbar_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}