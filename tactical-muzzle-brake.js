// Asset: tactical_muzzle_brake | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky G2 tactical muzzle brake pickup (+Z bore axis, flat bottom indexing rail, modular baffle chambers & optional breacher crown).

export const meta = {
    id: 'tactical_muzzle_brake',
    name: 'Tactical Muzzle Brake',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment'],
    sceneTags: ['muzzle_brake', 'attachment', 'tactical', 'military', 'scifi', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'gunmetal', options: ['gunmetal', 'fde_tan', 'titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        brakeLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.30, max: 0.44, step: 0.02 },
        baffleCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBreacherCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Gunmetal', values: { finish: 'gunmetal', accentColor: '', brakeLength: 0.36, baffleCount: 3, hasBreacherCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact CQB Compensator', values: { finish: 'titanium', accentColor: '', brakeLength: 0.30, baffleCount: 2, hasBreacherCrown: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy FDE Breacher', values: { finish: 'fde_tan', accentColor: '', brakeLength: 0.44, baffleCount: 4, hasBreacherCrown: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Tritium', values: { finish: 'gunmetal', accentColor: '#00E5FF', brakeLength: 0.38, baffleCount: 3, hasBreacherCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Quad-Port Competition', values: { finish: 'titanium', accentColor: '#FF9E2C', brakeLength: 0.34, baffleCount: 4, hasBreacherCrown: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_suppressor', 'holographic_reflex_sight', 'extended_rifle_magazine', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['gunmetal', 'fde_tan', 'titanium'], 'gunmetal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const brakeLength = clamp(options.brakeLength, 0.30, 0.44, 0.36);
    const baffleCount = clampInt(options.baffleCount, 2, 4, 3);
    const hasBreacherCrown = options.hasBreacherCrown !== undefined ? Boolean(options.hasBreacherCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, brakeLength, baffleCount, hasBreacherCrown, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        gunmetal: { body: '#3E454F', steel: '#B8C4D0', core: '#262B32', grip: '#2D3138', brass: '#D4A24C', glow: '#00E5FF' },
        fde_tan: { body: '#A88E68', steel: '#9AA4B0', core: '#322E28', grip: '#42392E', brass: '#D4A24C', glow: '#FF9E2C' },
        titanium: { body: '#8D9AA8', steel: '#D0DAE4', core: '#2C333C', grip: '#363C44', brass: '#C89B48', glow: '#38BDF8' }
    };
    const pal = PALETTES[finish] || PALETTES.gunmetal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalL = brakeLength * S;
    const collarL = 0.088 * S;
    const capL = 0.036 * S;
    const crownL = hasBreacherCrown ? 0.036 * S : 0;
    const bodyL = Math.max(0.14 * S, totalL - collarL - capL);
    const bodyStartZ = -totalL * 0.5 + collarL;
    const bodyEndZ = bodyStartZ + bodyL;
    const bodyH = 0.132 * S;
    const bodyW = 0.142 * S;

    const L = strictLayout({
        S,
        totalL,
        halfL: totalL * 0.5,
        collarL,
        capL,
        crownL,
        bodyL,
        bodyStartZ,
        bodyEndZ,
        bodyCenterZ: (bodyStartZ + bodyEndZ) * 0.5,
        bodyH,
        bodyW,
        centerY: bodyH * 0.5,
        rCollar: 0.056 * S,
        rRing: 0.068 * S,
        rShim: 0.060 * S,
        rHex: 0.064 * S,
        rBoreCore: 0.044 * S,
        rBoreHole: 0.031 * S,
        rBolt: 0.0085 * S,
        railThickY: 0.028 * S,
        baffleCount,
        muzzleExitZ: bodyEndZ + capL + crownL + 0.012 * S
    });

    const matBody = makeMat('mat_brake_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_brake_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_brake_core', 'secondary_trim', {
        color: pal.core, roughness: 0.54, metalness: 0.42, hdrMetalness: 0.72
    });
    const matGrip = makeMat('mat_brake_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_brake_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTritium = makeMat('mat_brake_tritium', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.gunmetal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brake_body) matByName.mat_brake_body.color.set(p.body);
        if (matByName.mat_brake_steel) matByName.mat_brake_steel.color.set(p.steel);
        if (matByName.mat_brake_core) matByName.mat_brake_core.color.set(p.core);
        if (matByName.mat_brake_grip) matByName.mat_brake_grip.color.set(p.grip);
        if (matByName.mat_brake_brass) matByName.mat_brake_brass.color.set(p.brass);
        if (matByName.mat_brake_tritium) {
            matByName.mat_brake_tritium.color.set(g);
            setDayEmissive(matByName.mat_brake_tritium, g, 0.28);
            setNightEmissive(matByName.mat_brake_tritium, g, 1.45);
        }
    });

    const makeOctagonPts = (halfW, halfH, chamfer) => [
        [-halfW + chamfer, -halfH], [halfW - chamfer, -halfH],
        [halfW, -halfH + chamfer], [halfW, halfH - chamfer],
        [halfW - chamfer, halfH], [-halfW + chamfer, halfH],
        [-halfW, halfH - chamfer], [-halfW, -halfH + chamfer]
    ];

    const makeHexPts = (r) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    // 1. Rear Barrel-Mount Collar, Brass Timing Shim, Knurled QD Ring & Wrench Hex (-Z)
    const rearCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoreHole * 0.92, 0], [L.rBoreHole * 0.92, 0.012 * S],
        [L.rCollar * 0.90, 0.004 * S], [L.rCollar, 0.014 * S],
        [L.rCollar, L.collarL * 0.56], [L.rCollar * 1.04, L.collarL * 0.62],
        [L.rCollar * 1.04, L.collarL + 0.012 * S], [0, L.collarL + 0.012 * S]
    ], 20));
    const rearCollar = markNamedPart(makeMesh('brake_rear_collar', rearCollarGeo, matCore));
    rearCollar.rotation.x = Math.PI * 0.5;
    rearCollar.position.set(0, L.centerY, -L.halfL);
    animGroup.add(rearCollar);
    rearCollarGeo.dispose();

    const shimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShim, 0], [L.rShim, 0.014 * S], [0, 0.014 * S]
    ], 18));
    const shimMesh = markNamedPart(makeMesh('brake_timing_shim', shimGeo, matBrass));
    shimMesh.rotation.x = Math.PI * 0.5;
    shimMesh.position.set(0, L.centerY, -L.halfL + 0.014 * S);
    animGroup.add(shimMesh);
    shimGeo.dispose();

    const qdRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rRing * 0.94, 0], [L.rRing, 0.008 * S],
        [L.rRing, 0.032 * S], [L.rRing * 0.94, 0.040 * S], [0, 0.040 * S]
    ], 20));
    const qdRing = markNamedPart(makeMesh('brake_qd_ring', qdRingGeo, matGrip));
    qdRing.rotation.x = Math.PI * 0.5;
    qdRing.position.set(0, L.centerY, -L.halfL + 0.030 * S);
    animGroup.add(qdRing);
    qdRingGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, 0.028 * S, 0.004 * S, 2, 2.4));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const lug = makeMesh(`brake_qd_lug_${i + 1}`, lugGeo, matSteel);
        lug.position.set(
            Math.cos(ang) * (L.rRing - 0.002 * S),
            L.centerY + Math.sin(ang) * (L.rRing - 0.002 * S),
            -L.halfL + 0.050 * S
        );
        lug.rotation.z = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const hexGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rHex), 0.028 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.14);
    const hexMesh = markNamedPart(makeMesh('brake_wrench_hex', hexGeo, matSteel));
    hexMesh.position.set(0, L.centerY, L.bodyStartZ - 0.008 * S);
    animGroup.add(hexMesh);
    hexGeo.dispose();

    // Asymmetric QD Ratchet Latch on -X flank
    const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.014 * S], [0.014 * S, -0.016 * S],
        [0.018 * S, 0.014 * S], [-0.010 * S, 0.018 * S]
    ], 0.056 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const latchMesh = markNamedPart(makeMesh('brake_qd_latch', latchGeo, matBody));
    latchMesh.position.set(-(L.rRing + 0.006 * S), L.centerY - 0.004 * S, -L.halfL + 0.052 * S);
    animGroup.add(latchMesh);
    latchGeo.dispose();

    const latchPinGeo = new THREE.SphereGeometry(L.rBolt * 1.15, 8, 6);
    const latchPin = makeMesh('brake_qd_latch_pin', latchPinGeo, matBrass);
    latchPin.position.set(-(L.rRing + 0.018 * S), L.centerY - 0.004 * S, -L.halfL + 0.044 * S);
    animGroup.add(latchPin);
    latchPinGeo.dispose();

    // 2. Monolithic Top Spine, Flat Bottom Indexing Rail & Internal Bore Core
    const topSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.86, L.railThickY, L.bodyL + 0.012 * S, 0.008 * S, 2, 2.55), 0.12);
    const topSpine = markNamedPart(makeMesh('brake_top_spine', topSpineGeo, matBody));
    topSpine.position.set(0, L.bodyH - L.railThickY * 0.5, L.bodyCenterZ);
    animGroup.add(topSpine);
    topSpineGeo.dispose();

    const bottomRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.92, L.railThickY, L.bodyL + 0.016 * S, 0.008 * S, 2, 2.55), 0.12);
    const bottomRail = markNamedPart(makeMesh('brake_bottom_rail', bottomRailGeo, matBody));
    bottomRail.position.set(0, L.railThickY * 0.5, L.bodyCenterZ);
    animGroup.add(bottomRail);
    bottomRailGeo.dispose();

    const boreCoreGeo = makeLatheProfile([
        [0, 0], [L.rBoreCore, 0], [L.rBoreCore, L.bodyL + 0.020 * S], [0, L.bodyL + 0.020 * S]
    ], 18);
    const boreCore = markNamedPart(makeMesh('brake_bore_core', boreCoreGeo, matCore));
    boreCore.rotation.x = Math.PI * 0.5;
    boreCore.position.set(0, L.centerY, L.bodyStartZ - 0.010 * S);
    animGroup.add(boreCore);
    boreCoreGeo.dispose();

    // 3. Modular Baffle Walls, Twin Side Blast-Port Scoops & Top Gas Bleed Ports
    const wallCount = L.baffleCount + 1;
    const wallThick = 0.022 * S;
    const usableSpan = L.bodyL - wallThick;
    const bayStep = usableSpan / L.baffleCount;
    const bayClearZ = Math.max(0.024 * S, bayStep - wallThick);

    const wallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeOctagonPts(L.bodyW * 0.5, L.bodyH * 0.49, 0.024 * S),
        wallThick, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
    ), 0.15);

    for (let i = 0; i < wallCount; i++) {
        const wz = L.bodyStartZ + wallThick * 0.5 + i * bayStep;
        const wall = makeMesh(`brake_baffle_wall_${i + 1}`, wallGeo, i === 0 || i === wallCount - 1 ? matBody : matSteel);
        wall.position.set(0, L.centerY, wz);
        animGroup.add(wall);
    }
    wallGeo.dispose();

    const scoopH = L.bodyH - L.railThickY * 2 + 0.008 * S;
    const scoopL = bayClearZ + 0.008 * S;
    const scoopDepthX = 0.028 * S;
    const scoopGeoR = bakeConvexEdgeHighlight(makeRecessedPanel(scoopDepthX, scoopH, scoopL, 0.006 * S, 0.018 * S, 0.003 * S, { upAxis: '-x' }), 0.10);
    const scoopGeoL = bakeConvexEdgeHighlight(makeRecessedPanel(scoopDepthX, scoopH, scoopL, 0.006 * S, 0.018 * S, 0.003 * S, { upAxis: '+x' }), 0.10);
    const topPortGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.015 * S, 0.008 * S], [0.010 * S, 0.011 * S], [0, 0.006 * S]
    ], 12));

    for (let i = 0; i < L.baffleCount; i++) {
        const bz = L.bodyStartZ + wallThick * 0.5 + (i + 0.5) * bayStep;
        const scoopL = makeMesh(`brake_port_scoop_l_${i + 1}`, scoopGeoL, matCore);
        scoopL.position.set(L.rBoreCore + scoopDepthX * 0.36, L.centerY, bz);
        animGroup.add(scoopL);

        const scoopR = makeMesh(`brake_port_scoop_r_${i + 1}`, scoopGeoR, matCore);
        scoopR.position.set(-(L.rBoreCore + scoopDepthX * 0.36), L.centerY, bz);
        animGroup.add(scoopR);

        if (i > 0) {
            const port = makeMesh(`brake_top_port_${i}`, topPortGeo, matSteel);
            port.position.set(0, L.bodyH - 0.002 * S, bz);
            animGroup.add(port);
        }
    }
    scoopGeoL.dispose();
    scoopGeoR.dispose();
    topPortGeo.dispose();

    // 4. Front Muzzle Endplate, Bore Rim, Recessed Throat & Optional Breacher Crown (+Z)
    const frontCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeOctagonPts(L.bodyW * 0.48, L.bodyH * 0.47, 0.026 * S),
        L.capL, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
    ), 0.16);
    const frontCap = markNamedPart(makeMesh('brake_front_cap', frontCapGeo, matBody));
    frontCap.position.set(0, L.centerY, L.bodyEndZ + L.capL * 0.5 - 0.004 * S);
    animGroup.add(frontCap);
    frontCapGeo.dispose();

    const boreRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBoreHole, 0], [L.rBoreCore * 1.05, 0], [L.rBoreCore * 0.98, 0.014 * S],
        [L.rBoreHole * 1.08, 0.014 * S], [L.rBoreHole, 0.006 * S]
    ], 20));
    const boreRim = markNamedPart(makeMesh('brake_bore_rim', boreRimGeo, matSteel));
    boreRim.rotation.x = Math.PI * 0.5;
    boreRim.position.set(0, L.centerY, L.bodyEndZ + L.capL - 0.006 * S);
    animGroup.add(boreRim);
    boreRimGeo.dispose();

    const throatGeo = makeLatheProfile([
        [0, 0], [L.rBoreHole * 0.98, 0], [L.rBoreHole * 0.98, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const throatMesh = makeMesh('brake_bore_throat', throatGeo, matCore);
    throatMesh.rotation.x = Math.PI * 0.5;
    throatMesh.position.set(0, L.centerY, L.bodyEndZ + L.capL - 0.016 * S);
    animGroup.add(throatMesh);
    throatGeo.dispose();

    if (hasBreacherCrown) {
        const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBoreCore * 0.92, 0], [L.bodyW * 0.44, 0], [L.bodyW * 0.41, 0.014 * S],
            [L.rBoreCore * 0.92, 0.014 * S]
        ], 18));
        const crownCollar = makeMesh('brake_crown_collar', crownCollarGeo, matSteel);
        crownCollar.rotation.x = Math.PI * 0.5;
        crownCollar.position.set(0, L.centerY, L.bodyEndZ + L.capL - 0.005 * S);
        animGroup.add(crownCollar);
        crownCollarGeo.dispose();

        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.016 * S, -0.010 * S], [0.016 * S, -0.010 * S],
            [0.009 * S, 0.014 * S], [-0.009 * S, 0.014 * S]
        ], L.crownL, 0.0035 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.16);
        const rTooth = L.rBoreCore * 1.18;
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const tooth = makeMesh(`brake_breacher_tooth_${i + 1}`, toothGeo, matSteel);
            tooth.position.set(
                Math.cos(ang) * rTooth,
                L.centerY + Math.sin(ang) * rTooth,
                L.bodyEndZ + L.capL + L.crownL * 0.5 - 0.006 * S
            );
            tooth.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(tooth);
        }
        toothGeo.dispose();
    }

    // 5. Tertiary Fasteners, Localized Tritium Core Pivot & 512px Spec Decal
    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    const boltZOffsets = [-L.bodyL * 0.34, L.bodyL * 0.34];
    let boltIdx = 1;
    for (const sx of [-1, 1]) {
        for (const bz of boltZOffsets) {
            const bolt = makeMesh(`brake_rail_bolt_${boltIdx++}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.bodyW * 0.45), L.railThickY * 0.52, L.bodyCenterZ + bz);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const tritHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.056 * S, 0.004 * S, 2, 2.4));
    const tritHousing = makeMesh('brake_tritium_housing', tritHousingGeo, matCore);
    tritHousing.position.set(L.bodyW * 0.43, L.bodyH - L.railThickY * 0.52, L.bodyStartZ + 0.044 * S);
    animGroup.add(tritHousing);
    tritHousingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [
        L.bodyW * 0.49, L.bodyH - L.railThickY * 0.52, L.bodyStartZ + 0.044 * S
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 0, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const tritBarGeo = makeRoundedBox(0.008 * S, 0.010 * S, 0.038 * S, 0.0025 * S, 1, 2.2);
    corePivot.add(makeMesh('brake_tritium_bar', tritBarGeo, matTritium, false));
    tritBarGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const pip = makeMesh(`brake_index_pip_${tag}`, pipGeo, matTritium, false);
        pip.position.set(sx * 0.022 * S, L.bodyH + 0.001 * S, L.bodyStartZ + 0.016 * S);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    const specDecalMat = makeCanvasDecal('mat_brake_spec_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 24, w - 36, h - 48);
        ctx2d.fillStyle = '#F2A93B';
        ctx2d.fillRect(30, 36, 18, h - 72);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D-MB7', 66, h * 0.38, w - 100);
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.fillText('7.62 QD // 35 FT-LB', 66, h * 0.68, w - 100);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.15 });

    mountSurfaceDecal('brake_spec_decal', topSpine, specDecalMat, [L.bodyW * 0.62, 0.056 * S], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, L.bodyL * 0.28],
        parent: animGroup
    });

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('muzzle_fx', animGroup, [0, L.centerY, L.muzzleExitZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_muzzle_brake', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}