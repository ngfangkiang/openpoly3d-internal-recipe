// Asset: pipe_wrench_club | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +Z jaw)

export const meta = {
    id: 'pipe_wrench_club',
    name: 'Pipe Wrench Club',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'club', 'wrench', 'industrial', 'scrap', 'melee', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'crimson_iron', options: ['crimson_iron', 'hazard_yellow', 'rust_scrap'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.40, max: 0.70, step: 0.06 },
        jawWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.03 },
        clubMod: { type: 'select', group: 'structure', default: 'spiked', options: ['standard', 'spiked', 'arc_rig'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Spiked Wrench', values: { finish: 'crimson_iron', accentColor: '', shaftLength: 0.54, jawWidth: 0.24, clubMod: 'spiked', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scrap Wrench', values: { finish: 'rust_scrap', accentColor: '', shaftLength: 0.40, jawWidth: 0.18, clubMod: 'standard', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Foreman Breaker', values: { finish: 'hazard_yellow', accentColor: '', shaftLength: 0.70, jawWidth: 0.30, clubMod: 'spiked', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arc-Charged Night Club', values: { finish: 'crimson_iron', accentColor: '#00E5FF', shaftLength: 0.58, jawWidth: 0.24, clubMod: 'arc_rig', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Overclocked Hazard Rig', values: { finish: 'hazard_yellow', accentColor: '#FF9E2C', shaftLength: 0.48, jawWidth: 0.28, clubMod: 'arc_rig', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wasteland_scavenger_hero', 'scrap_spiked_shield', 'heavy_welder_backpack', 'industrial_tool_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeCogPoints, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, wrapRibbonOnSurface, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['crimson_iron', 'hazard_yellow', 'rust_scrap'], 'crimson_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.40, 0.70, 0.54);
    const jawWidth = clamp(options.jawWidth, 0.18, 0.30, 0.24);
    const clubMod = pick(options.clubMod, ['standard', 'spiked', 'arc_rig'], 'spiked');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, jawWidth, clubMod, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: clubMod === 'arc_rig' ? 'epic' : 'rare' });

    const PALETTES = {
        crimson_iron: { body: '#C83E3B', steel: '#B6C2CE', darkIron: '#363D46', brass: '#D4A24C', grip: '#4E3424', cloth: '#8C4A32', glow: '#FF9E2C' },
        hazard_yellow: { body: '#D9A12B', steel: '#C2CCD6', darkIron: '#2E343D', brass: '#9CA6B2', grip: '#3A3E45', cloth: '#C94A29', glow: '#00E5FF' },
        rust_scrap: { body: '#7E4A36', steel: '#9AA4AE', darkIron: '#2C3036', brass: '#C28840', grip: '#463326', cloth: '#5A6B4C', glow: '#FF5E3A' }
    };
    const pal = PALETTES[finish] || PALETTES.crimson_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.026 * S,
        shaftH: shaftLength * S,
        shaftThickX: 0.056 * S,
        shaftDepthZ: 0.072 * S,
        jawW: jawWidth * S,
        housingH: 0.175 * S,
        housingThickX: 0.090 * S,
        housingDepthZ: jawWidth * 0.74 * S,
        rNut: 0.044 * S,
        nutH: 0.050 * S,
        rShank: 0.022 * S,
        jawGap: 0.028 * S
    });

    const matBody = makeMat('mat_wrench_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.35, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_wrench_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_wrench_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_wrench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_wrench_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_wrench_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_wrench_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.crimson_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wrench_body) matByName.mat_wrench_body.color.set(p.body);
        if (matByName.mat_wrench_steel) matByName.mat_wrench_steel.color.set(p.steel);
        if (matByName.mat_wrench_iron) matByName.mat_wrench_iron.color.set(p.darkIron);
        if (matByName.mat_wrench_brass) matByName.mat_wrench_brass.color.set(p.brass);
        if (matByName.mat_wrench_grip) matByName.mat_wrench_grip.color.set(p.grip);
        if (matByName.mat_wrench_cloth) matByName.mat_wrench_cloth.color.set(p.cloth);
        if (matByName.mat_wrench_core) {
            matByName.mat_wrench_core.color.set(g);
            setDayEmissive(matByName.mat_wrench_core, g, 0.35);
            setNightEmissive(matByName.mat_wrench_core, g, 1.55);
        }
    });

    // 1. Ergonomic wrapped grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matDarkIron, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'wrench_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Heavy forged bolster guard collar at top of grip
    const bolsterY = gripRes.topY + 0.016 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftThickX * 1.38, 0.048 * S, L.shaftDepthZ * 1.48, 0.012 * S, 2, 2.5));
    const bolster = markNamedPart(makeMesh('wrench_bolster_collar', bolsterGeo, matDarkIron));
    bolster.position.set(0, bolsterY, 0);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    // 2. Cast-iron I-beam shaft rising along +Y
    const shaftBaseY = bolsterY + 0.014 * S;
    const housingBaseY = shaftBaseY + L.shaftH;
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftThickX, L.shaftH + 0.024 * S, L.shaftDepthZ, 0.012 * S, 2, 2.45, 1.24));
    const shaftMesh = markNamedPart(makeMesh('wrench_ibeam_shaft', shaftGeo, matBody));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Recessed I-beam web channels on +X and -X sides
    for (const sx of [-1, 1]) {
        const webGeo = makeRecessedPanel(0.016 * S, L.shaftH * 0.68, L.shaftDepthZ * 0.62, 0.011 * S, 0.008 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const web = makeMesh(`shaft_ibeam_web_${sx > 0 ? 'l' : 'r'}`, webGeo, matDarkIron);
        web.position.set(sx * (L.shaftThickX * 0.50 + 0.004 * S), shaftBaseY + L.shaftH * 0.50, 0);
        animGroup.add(web);
        webGeo.dispose();
    }

    // Forged spine ribs along +Z and -Z of the shaft
    for (const sz of [-1, 1]) {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftThickX * 0.66, L.shaftH * 0.78, 0.018 * S, 0.006 * S, 2, 2.4));
        const rib = makeMesh(`shaft_spine_rib_${sz > 0 ? 'f' : 'b'}`, ribGeo, matBody);
        rib.position.set(0, shaftBaseY + L.shaftH * 0.50, sz * (L.shaftDepthZ * 0.50 + 0.002 * S));
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // 3. Heavy sculpted jaw housing / carriage
    const hz = L.housingDepthZ * 0.5;
    const housingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hz * 0.85, 0], [hz * 0.72, 0], [hz * 1.05, L.housingH * 0.42],
        [hz * 0.96, L.housingH * 0.96], [hz * 0.25, L.housingH * 1.04],
        [-hz * 0.62, L.housingH * 0.92], [-hz * 0.98, L.housingH * 0.54]
    ], L.housingThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const housingMesh = markNamedPart(makeMesh('wrench_jaw_housing', housingGeo, matBody));
    housingMesh.position.set(0, housingBaseY - 0.015 * S, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    // Side reinforcement cheek plates + heavy domed bolts
    const cheekW = L.housingDepthZ * 0.64;
    const cheekH = L.housingH * 0.56;
    const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    let cheekPlusX = null;
    for (const sx of [-1, 1]) {
        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, cheekH, cheekW, 0.006 * S, 2, 2.4));
        const cheek = makeMesh(`housing_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matDarkIron);
        cheek.position.set(sx * (L.housingThickX * 0.50 + 0.004 * S), housingBaseY + L.housingH * 0.48, 0.006 * S);
        animGroup.add(cheek);
        if (sx > 0) cheekPlusX = cheek;
        cheekGeo.dispose();

        for (const [dy, dz] of [[cheekH * 0.30, cheekW * 0.30], [-cheekH * 0.30, -cheekW * 0.28], [cheekH * 0.28, -cheekW * 0.28]]) {
            const bolt = makeMesh(`housing_bolt_${sx > 0 ? 'l' : 'r'}_${dy > 0 ? 't' : 'b'}_${dz > 0 ? 'f' : 'r'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.housingThickX * 0.50 + 0.012 * S), housingBaseY + L.housingH * 0.48 + dy, 0.006 * S + dz);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Industrial 256px forged stamp decal on +X cheek plate
    const badgeMat = makeCanvasDecal('mat_wrench_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkIron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(10, 10, w - 20, 14);
        ctx2d.fillRect(10, h - 24, w - 20, 14);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HD-24', w * 0.5, h * 0.44, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('FORGED', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25 });
    if (cheekPlusX) {
        mountSurfaceDecal('wrench_cheek_badge', cheekPlusX, badgeMat, [cheekW * 0.68, cheekH * 0.68], {
            face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 4. Articulated Knurled Adjustment Nut (rotary Y pivot)
    const shankZ = -L.housingDepthZ * 0.14;
    const nutPivot = markNamedPart(mountPivotAtLocal('nut_pivot', animGroup, [0, housingBaseY + L.housingH * 0.34, shankZ], {
        role: 'rotary_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const nutCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(14, L.rNut, L.rNut * 0.84, 0.48), L.nutH, 0.004 * S, {
        axis: 'y', bevelSegments: 2
    }), 0.15);
    nutPivot.add(makeMesh('wrench_adjust_nut', nutCogGeo, matSteel));
    nutCogGeo.dispose();

    const nutCapGeo = makeLatheProfile([
        [0, -L.nutH * 0.62], [L.rNut * 0.88, -L.nutH * 0.62], [L.rNut * 0.94, -L.nutH * 0.50],
        [L.rNut * 0.94, L.nutH * 0.50], [L.rNut * 0.88, L.nutH * 0.62], [0, L.nutH * 0.62]
    ], 16);
    nutPivot.add(makeMesh('wrench_nut_core', nutCapGeo, matBrass));
    nutCapGeo.dispose();

    // 5. Fixed Heel Jaw (+Z front, serrated teeth facing +Y)
    const heelJawY = housingBaseY + L.housingH * 0.84;
    const heelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, -0.028 * S], [L.jawW * 0.36, -0.024 * S], [L.jawW * 0.42, 0.018 * S],
        [L.jawW * 0.32, 0.036 * S], [L.jawW * 0.24, 0.018 * S], [L.jawW * 0.16, 0.036 * S],
        [L.jawW * 0.08, 0.018 * S], [0.004 * S, 0.036 * S], [-0.026 * S, 0.020 * S]
    ], L.housingThickX * 0.72, 0.008 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
    const heelJaw = markNamedPart(makeMesh('wrench_heel_jaw', heelGeo, matSteel));
    heelJaw.position.set(0, heelJawY, L.housingDepthZ * 0.30);
    animGroup.add(heelJaw);
    heelGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, -L.housingThickX * 0.58], [0.012 * S, -L.housingThickX * 0.58],
        [0.012 * S, L.housingThickX * 0.58], [0, L.housingThickX * 0.58]
    ], 12);
    const heelPin = makeMesh('wrench_heel_pin', pinGeo, matBrass);
    heelPin.rotation.z = Math.PI * 0.5;
    heelPin.position.set(0, heelJawY - 0.006 * S, L.housingDepthZ * 0.34);
    animGroup.add(heelPin);
    pinGeo.dispose();

    // 6. Articulated Hook Jaw (prismatic_slide along +Y)
    const jawBaseY = housingBaseY + L.housingH * 0.64;
    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', animGroup, [0, jawBaseY, shankZ], {
        role: 'jaw_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [0, 0.065 * S] }, defaultOpenRatio: 0.43
    }));
    const jawOffset = makeOffsetGroup(jawPivot, 'jaw_offset', [0, 0, 0], [0, L.jawGap, 0]);

    // Threaded steel shank embedded through the nut and housing
    const shankGeo = makeLatheProfile([
        [0, -L.housingH * 0.62], [L.rShank * 0.88, -L.housingH * 0.62], [L.rShank, -L.housingH * 0.56],
        [L.rShank * 1.06, -L.housingH * 0.38], [L.rShank * 0.94, -L.housingH * 0.24],
        [L.rShank * 1.06, -L.housingH * 0.10], [L.rShank * 0.94, 0.02 * S],
        [L.rShank * 1.12, 0.10 * S], [0, 0.10 * S]
    ], 14);
    jawOffset.add(makeMesh('wrench_threaded_shank', shankGeo, matSteel));
    shankGeo.dispose();

    // Massive L-shaped curved striking hook jaw with underside serrations
    const hookTopY = 0.215 * S;
    const hookReachZ = L.jawW * 0.92;
    const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048 * S, 0.055 * S], [0.032 * S, 0.055 * S], [0.052 * S, 0.108 * S],
        [hookReachZ * 0.38, 0.108 * S], [hookReachZ * 0.46, 0.088 * S], [hookReachZ * 0.56, 0.108 * S],
        [hookReachZ * 0.66, 0.088 * S], [hookReachZ * 0.76, 0.108 * S], [hookReachZ * 0.88, 0.082 * S],
        [hookReachZ * 1.02, 0.118 * S], [hookReachZ * 0.94, 0.188 * S], [hookReachZ * 0.42, hookTopY],
        [-0.045 * S, hookTopY * 0.94], [-0.072 * S, 0.135 * S]
    ], L.housingThickX * 0.78, 0.011 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
    jawOffset.add(markNamedPart(makeMesh('wrench_hook_jaw', hookGeo, matSteel)));
    hookGeo.dispose();

    // Rear hammer poll anvil counterweight (-Z)
    const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingThickX * 0.88, 0.092 * S, 0.064 * S, 0.012 * S, 2, 2.5));
    const poll = markNamedPart(makeMesh('wrench_hammer_poll', pollGeo, matDarkIron));
    poll.position.set(0, 0.145 * S, -0.078 * S);
    jawOffset.add(poll);
    pollGeo.dispose();

    // Top crown striker plate
    const crownPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingThickX * 0.62, 0.024 * S, hookReachZ * 0.62, 0.007 * S, 2, 2.4));
    const crownPlate = makeMesh('wrench_crown_plate', crownPlateGeo, matBody);
    crownPlate.position.set(0, hookTopY + 0.004 * S, hookReachZ * 0.32);
    jawOffset.add(crownPlate);
    crownPlateGeo.dispose();

    // 7. Rear Energy / Thermal Core on core_pivot
    const corePosZ = -L.housingDepthZ * 0.54;
    const corePosY = housingBaseY + L.housingH * 0.52;
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingThickX * 0.76, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.5));
    const coreBezel = makeMesh('wrench_core_bezel', bezelGeo, matDarkIron);
    coreBezel.position.set(0, corePosY, corePosZ + 0.012 * S);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, corePosY, corePosZ - 0.006 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: clubMod === 'arc_rig' ? 24 : 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rCoreGem = (clubMod === 'arc_rig' ? 0.034 : 0.024) * S;
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCoreGem, 0)));
    corePivot.add(makeMesh('wrench_core_gem', coreGeo, matCore, false));
    coreGeo.dispose();

    // 8. Structure Knob: clubMod ('standard' | 'spiked' | 'arc_rig')
    let tipExtraY = 0;
    if (clubMod === 'spiked') {
        tipExtraY = 0.056 * S;
        const spikeGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.012 * S, 0.016 * S], [0.005 * S, 0.048 * S], [0, 0.062 * S]
        ], 8);
        for (const [idx, sz] of [0.04 * S, hookReachZ * 0.36, hookReachZ * 0.68].entries()) {
            const sp = makeMesh(`club_crown_spike_${idx + 1}`, spikeGeo, matSteel);
            sp.position.set(0, hookTopY + 0.010 * S, sz);
            jawOffset.add(sp);
        }
        for (const sy of [-0.022 * S, 0.022 * S]) {
            const rearSp = makeMesh(`club_poll_spike_${sy > 0 ? 't' : 'b'}`, spikeGeo, matBrass);
            rearSp.rotation.x = -Math.PI * 0.5;
            rearSp.position.set(0, 0.145 * S + sy, -0.104 * S);
            jawOffset.add(rearSp);
        }
        spikeGeo.dispose();

        // Coiled steel barbed wrap around upper shaft neck
        const wrapGeo = wrapRibbonOnSurface(L.shaftDepthZ * 0.56, housingBaseY - 0.14 * S, housingBaseY - 0.02 * S, {
            turns: 3.5, samples: 48, thickness: 0.010 * S, width: 0.016 * S, embed: 0.003 * S, profile: 'strap'
        });
        animGroup.add(markNamedPart(makeMesh('club_neck_wrap', wrapGeo, matDarkIron)));
        wrapGeo.dispose();
    } else if (clubMod === 'arc_rig') {
        tipExtraY = 0.036 * S;
        // Protective cage bars around rear core_pivot
        for (const sx of [-1, 1]) {
            const barGeo = makeTaperedTube([
                [sx * 0.032 * S, corePosY - 0.046 * S, corePosZ + 0.018 * S],
                [sx * 0.038 * S, corePosY, corePosZ - 0.038 * S],
                [sx * 0.032 * S, corePosY + 0.046 * S, corePosZ + 0.018 * S]
            ], 0.007 * S, 12, 8);
            animGroup.add(makeMesh(`arc_core_cage_${sx > 0 ? 'l' : 'r'}`, barGeo, matBrass));
            barGeo.dispose();

            // Side capacitor pods flanking housing
            const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.088 * S, 0.044 * S, 0.008 * S, 2, 2.5));
            const pod = makeMesh(`arc_capacitor_pod_${sx > 0 ? 'l' : 'r'}`, podGeo, matDarkIron);
            pod.position.set(sx * (L.housingThickX * 0.50 + 0.020 * S), housingBaseY + L.housingH * 0.24, -0.024 * S);
            animGroup.add(pod);
            podGeo.dispose();

            // Glowing arc emitter prongs on hook jaw flanks
            const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.062 * S, 0.005 * S, 2, 2.4));
            const prong = makeMesh(`arc_jaw_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matCore, false);
            prong.position.set(sx * (L.housingThickX * 0.44), hookTopY + 0.012 * S, hookReachZ * 0.42);
            jawOffset.add(prong);
            prongGeo.dispose();
        }
        // Insulated power conduit from shaft to core bezel
        const conduitGeo = makeTaperedTube([
            [0, shaftBaseY + L.shaftH * 0.35, -L.shaftDepthZ * 0.48],
            [0.038 * S, shaftBaseY + L.shaftH * 0.68, -L.shaftDepthZ * 0.68],
            [0.024 * S, corePosY - 0.020 * S, corePosZ + 0.006 * S]
        ], 0.010 * S, 16, 8);
        animGroup.add(markNamedPart(makeMesh('arc_power_conduit', conduitGeo, matDarkIron)));
        conduitGeo.dispose();
    } else {
        // Standard heavy-duty forged calibration sleeve & counterweight ring
        const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftThickX * 1.18, 0.062 * S, L.shaftDepthZ * 1.16, 0.010 * S, 2, 2.4));
        const sleeve = markNamedPart(makeMesh('wrench_calibration_sleeve', sleeveGeo, matBrass));
        sleeve.position.set(0, housingBaseY - 0.08 * S, 0);
        animGroup.add(sleeve);
        sleeveGeo.dispose();
    }

    // 9. Pommel eyelet ring & skinned lanyard tassel
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('wrench_pommel_eyelet', ringGeo, matSteel);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('wrench_lanyard', [
        [0, 0, 0], [0.008 * S, -0.065 * S, -0.010 * S], [0.014 * S, -0.135 * S, -0.016 * S]
    ], [0.015 * S, 0.020 * S, 0.008 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 10. Strongly-bound sockets & analytical physics collider
    const tipY = jawBaseY + L.jawGap + hookTopY + tipExtraY + 0.02 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, hookReachZ * 0.30], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wrench_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}