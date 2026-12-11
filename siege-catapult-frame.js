// Asset: siege_catapult_frame | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Stylized medieval timber torsion siege catapult frame with articulated throwing arm, ratchet windlass, and asymmetric battle kit.

export const meta = {
    id: 'siege_catapult_frame',
    name: 'Siege Catapult Frame',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'siege_artillery', 'equippable_sockets', 'night_brazier'],
    sceneTags: ['medieval', 'siege', 'catapult', 'onager', 'timber', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    socketDescriptions: {
        turret_muzzle: 'Catapult throwing cup payload anchor for boulders, fire pots, or launch VFX',
        slot_1: 'Side timber ammo cradle for spare stone boulders or supply crates'
    },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_siege', 'crimson_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameLength: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        hasFrontShield: { type: 'boolean', group: 'structure', default: true },
        armTension: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Oak Onager', values: { colorway: 'royal_oak', accentColor: '', frameLength: 2.6, hasFrontShield: true, armTension: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Field Frame', values: { colorway: 'iron_siege', accentColor: '', frameLength: 2.2, hasFrontShield: false, armTension: 0.15, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Siege Breaker', values: { colorway: 'crimson_vanguard', accentColor: '', frameLength: 3.0, hasFrontShield: true, armTension: 0.85, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Pitch Siege', values: { colorway: 'iron_siege', accentColor: '#FF9E2C', frameLength: 2.6, hasFrontShield: true, armTension: 0.65, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Timber Battery', values: { colorway: 'crimson_vanguard', accentColor: '#FF5722', frameLength: 2.8, hasFrontShield: false, armTension: 0.50, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['siege_battering_ram', 'medieval_ammo_crate', 'castle_stone_battlement', 'medieval_brazier_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_siege', 'crimson_vanguard'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameLength = clamp(options.frameLength, 2.2, 3.0, 2.6);
    const hasFrontShield = options.hasFrontShield !== undefined ? Boolean(options.hasFrontShield) : true;
    const armTension = clamp(options.armTension, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, frameLength, hasFrontShield, armTension, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cloth: '#2F6FD6', leather: '#5A3A22', stone: '#7A828E', glow: '#FF9E2C' },
        iron_siege: { wood: '#7C5A3C', woodDark: '#4F3622', iron: '#2F353F', brass: '#B8C4D0', cloth: '#3B8C5A', leather: '#47301E', stone: '#68707A', glow: '#FF8C1A' },
        crimson_vanguard: { wood: '#8B5430', woodDark: '#5B331B', iron: '#353B45', brass: '#E2B24C', cloth: '#C93B4B', leather: '#522E1A', stone: '#767C86', glow: '#FF6B2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const fLen = frameLength * S;
    const fHalfL = fLen * 0.5;
    const rWheel = 0.34 * S;
    const beamH = 0.22 * S;
    const beamW = 0.20 * S;
    const railX = 0.54 * S;
    const beamY = rWheel + 0.16 * S;
    const aFrameH = 1.18 * S;
    const stopZ = 0.56 * S;
    const stopY = beamY + aFrameH - 0.10 * S;
    const torsionY = beamY + 0.16 * S;
    const torsionZ = 0.12 * S;
    const armLen = 1.62 * S;
    const winchZ = -fHalfL + 0.32 * S;
    const winchY = beamY + 0.38 * S;

    const L = strictLayout({
        S, fLen, fHalfL, rWheel, beamH, beamW, railX, beamY, aFrameH,
        stopZ, stopY, torsionY, torsionZ, armLen, winchZ, winchY,
        rHub: 0.11 * S, rDrum: 0.11 * S, rGear: 0.24 * S, rRope: 0.13 * S,
        rBoulder: 0.21 * S, axleFrontZ: fHalfL - 0.44 * S, axleRearZ: -fHalfL + 0.48 * S,
        wheelX: railX + 0.21 * S
    });

    const matWood = makeMat('mat_catapult_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matWoodDark = makeMat('mat_catapult_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
    const matIron = makeMat('mat_catapult_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_catapult_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matGear = makeMat('mat_catapult_gear', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRope = makeMat('mat_catapult_rope', 'cloth_accent', { color: '#C8A878', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matRopeDrum = makeMat('mat_catapult_rope_drum', 'cloth_accent', { color: '#C2A06E', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket', aoAxis: 'radial_x' });
    const matLeather = makeMat('mat_catapult_leather', 'secondary_trim', { color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matBanner = makeMat('mat_catapult_banner', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matStone = makeMat('mat_catapult_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matEmber = makeMat('mat_catapult_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_catapult_wood) matByName.mat_catapult_wood.color.set(p.wood);
        if (matByName.mat_catapult_wood_dark) matByName.mat_catapult_wood_dark.color.set(p.woodDark);
        if (matByName.mat_catapult_iron) matByName.mat_catapult_iron.color.set(p.iron);
        if (matByName.mat_catapult_gear) matByName.mat_catapult_gear.color.set(p.iron);
        if (matByName.mat_catapult_brass) matByName.mat_catapult_brass.color.set(p.brass);
        if (matByName.mat_catapult_leather) matByName.mat_catapult_leather.color.set(p.leather);
        if (matByName.mat_catapult_banner) matByName.mat_catapult_banner.color.set(p.cloth);
        if (matByName.mat_catapult_stone) matByName.mat_catapult_stone.color.set(p.stone);
        if (matByName.mat_catapult_ember) {
            matByName.mat_catapult_ember.color.set(g);
            setDayEmissive(matByName.mat_catapult_ember, g, 0.28);
            setNightEmissive(matByName.mat_catapult_ember, g, 1.55);
        }
    });

    const frameGroup = markNamedPart(makeGroup('catapult_timber_frame'));
    animGroup.add(frameGroup);

    // 1. Main longitudinal runner rails & transverse crossbeams
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.fLen, 0.028 * S, 2, 2.45));
    for (const sgn of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`frame_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matWood));
        rail.position.set(sgn * L.railX, L.beamY, 0);
        frameGroup.add(rail);
    }
    railGeo.dispose();

    const crossSpan = L.railX * 2 + L.beamW + 0.08 * S;
    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossSpan, L.beamH * 0.92, 0.22 * S, 0.024 * S, 2, 2.45));
    const frontBolster = markNamedPart(makeMesh('frame_cross_front', crossBeamGeo, matWoodDark));
    frontBolster.position.set(0, L.beamY + 0.02 * S, L.fHalfL - 0.14 * S);
    const midCross = makeMesh('frame_cross_mid', crossBeamGeo, matWoodDark);
    midCross.position.set(0, L.beamY - 0.02 * S, L.torsionZ - 0.24 * S);
    const rearCross = markNamedPart(makeMesh('frame_cross_rear', crossBeamGeo, matWoodDark));
    rearCross.position.set(0, L.beamY + 0.02 * S, -L.fHalfL + 0.14 * S);
    frameGroup.add(frontBolster, midCross, rearCross);
    crossBeamGeo.dispose();

    // Floor deck planks between rails
    const deckGeo = makeRoundedBox(L.railX * 2 - L.beamW + 0.04 * S, 0.06 * S, 0.30 * S, 0.012 * S, 1, 2.5);
    for (let p = 0; p < 5; p++) {
        const pz = -L.fHalfL + 0.48 * S + p * ((L.fLen - 0.96 * S) / 4);
        const plank = makeMesh(`frame_deck_plank_${p + 1}`, deckGeo, p % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(0, L.beamY - 0.05 * S, pz);
        plank.rotation.y = (rand() - 0.5) * 0.02;
        frameGroup.add(plank);
    }
    deckGeo.dispose();

    // 2. Heavy timber axles, 4 iron-rimmed spoked siege wheels & ground chocks
    const axleGeo = makeLatheProfile([[0, -L.wheelX - 0.12 * S], [0.065 * S, -L.wheelX - 0.12 * S], [0.065 * S, L.wheelX + 0.12 * S], [0, L.wheelX + 0.12 * S]], 12);
    axleGeo.rotateZ(Math.PI * 0.5);
    const axleBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.24 * S, 0.02 * S, 1, 2.5));
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel - 0.048 * S, 0.048 * S, 10, 20);
    wheelRimGeo.rotateY(Math.PI * 0.5);
    const ironTireGeo = new THREE.TorusGeometry(L.rWheel - 0.016 * S, 0.020 * S, 8, 20);
    ironTireGeo.rotateY(Math.PI * 0.5);
    const spokeGeo = makeRoundedBox(0.055 * S, (L.rWheel - 0.06 * S) * 2, 0.068 * S, 0.012 * S, 1, 2.5);
    const hubGeo = makeLatheProfile([
        [0, -0.09 * S], [L.rHub, -0.09 * S], [L.rHub * 1.05, 0.05 * S], [L.rHub * 0.72, 0.09 * S], [0, 0.09 * S]
    ], 12);
    const chockGeo = makeBeveledExtrude([[-0.11 * S, 0], [0.11 * S, 0], [0.06 * S, 0.12 * S], [-0.08 * S, 0.10 * S]], 0.14 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.01 * S });

    for (const [aTag, az] of [['f', L.axleFrontZ], ['r', L.axleRearZ]]) {
        const axle = makeMesh(`siege_axle_${aTag}`, axleGeo, matWoodDark);
        axle.position.set(0, L.rWheel, az);
        frameGroup.add(axle);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const blk = makeMesh(`axle_block_${aTag}_${sideTag}`, axleBlockGeo, matWoodDark);
            blk.position.set(sgn * L.railX, L.rWheel + 0.08 * S, az);
            frameGroup.add(blk);

            const wGroup = markNamedPart(makeGroup(`siege_wheel_${aTag}_${sideTag}`));
            wGroup.position.set(sgn * L.wheelX, L.rWheel, az);
            wGroup.add(makeMesh(`wheel_wood_rim_${aTag}_${sideTag}`, wheelRimGeo, matWood));
            wGroup.add(makeMesh(`wheel_iron_tire_${aTag}_${sideTag}`, ironTireGeo, matIron));
            for (let sp = 0; sp < 3; sp++) {
                const spoke = makeMesh(`wheel_spoke_${aTag}_${sideTag}_${sp + 1}`, spokeGeo, matWoodDark);
                spoke.rotation.x = sp * (Math.PI / 3);
                wGroup.add(spoke);
            }
            const hub = makeMesh(`wheel_hub_${aTag}_${sideTag}`, hubGeo, matBrass);
            hub.rotation.z = -sgn * Math.PI * 0.5;
            wGroup.add(hub);
            frameGroup.add(wGroup);

            const chock = makeMesh(`wheel_chock_${aTag}_${sideTag}`, chockGeo, matWoodDark);
            chock.position.set(sgn * L.wheelX, 0, az + (aTag === 'f' ? L.rWheel * 0.82 : -L.rWheel * 0.82));
            if (aTag === 'r') chock.rotation.y = Math.PI;
            frameGroup.add(chock);
        }
    }
    axleGeo.dispose(); axleBlockGeo.dispose(); wheelRimGeo.dispose(); ironTireGeo.dispose();
    spokeGeo.dispose(); hubGeo.dispose(); chockGeo.dispose();

    // 3. Twin A-frame uprights, diagonal struts, stop crossbeam & studded leather bumper
    const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.aFrameH, 0.20 * S, 0.024 * S, 2, 2.45, 0.90));
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.44 * S, 0.56 * S, 0.026 * S, 2, 2.45));
    const washerGeo = makeLatheProfile([[0, -0.04 * S], [0.16 * S, -0.04 * S], [0.16 * S, 0.04 * S], [0, 0.04 * S]], 12);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railX;
        const post = markNamedPart(makeMesh(`aframe_upright_${sideTag}`, uprightGeo, matWood));
        post.position.set(rx, L.beamY + L.aFrameH * 0.5, L.stopZ);
        frameGroup.add(post);

        makeStrutBetween(`aframe_brace_rear_${sideTag}`, [rx, L.beamY + 0.04 * S, -0.32 * S], [rx, L.stopY - 0.04 * S, L.stopZ - 0.04 * S], [0.075 * S, 0.068 * S], matWood, { parent: frameGroup, embed: 0.04 * S });
        makeStrutBetween(`aframe_brace_front_${sideTag}`, [rx, L.beamY + 0.04 * S, L.fHalfL - 0.14 * S], [rx, L.stopY - 0.14 * S, L.stopZ + 0.04 * S], [0.068 * S, 0.062 * S], matWoodDark, { parent: frameGroup, embed: 0.04 * S });

        const cheek = makeMesh(`torsion_cheek_${sideTag}`, cheekGeo, matWoodDark);
        cheek.position.set(rx, L.torsionY + 0.04 * S, L.torsionZ);
        frameGroup.add(cheek);

        const washer = makeMesh(`torsion_washer_${sideTag}`, washerGeo, matBrass);
        washer.rotation.z = -sgn * Math.PI * 0.5;
        washer.position.set(rx + sgn * 0.12 * S, L.torsionY, L.torsionZ);
        frameGroup.add(washer);
    }
    uprightGeo.dispose(); cheekGeo.dispose(); washerGeo.dispose();

    const stopBeam = markNamedPart(makeMesh('aframe_stop_beam', bakeConvexEdgeHighlight(makeRoundedBox(crossSpan + 0.12 * S, 0.22 * S, 0.22 * S, 0.03 * S, 2, 2.45)), matWoodDark));
    stopBeam.position.set(0, L.stopY, L.stopZ);
    frameGroup.add(stopBeam);

    const bumperPad = markNamedPart(makeMesh('stop_leather_bumper', makeRoundedBox(0.46 * S, 0.26 * S, 0.10 * S, 0.032 * S, 2, 2.25), matLeather));
    bumperPad.position.set(0, L.stopY - 0.01 * S, L.stopZ - 0.11 * S);
    frameGroup.add(bumperPad);

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.25 * S, 0.25 * S, 0.01 * S, 1, 2.6));
    for (const sx of [-0.16 * S, 0.16 * S]) {
        const st = makeMesh(`bumper_iron_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
        st.position.set(sx, L.stopY, L.stopZ);
        frameGroup.add(st);
    }
    strapGeo.dispose();

    // 4. Torsion hemp rope skein across torsion cheeks
    const skeinGeo = makeLatheProfile([
        [0, -L.railX], [L.rRope * 0.88, -L.railX], [L.rRope * 1.06, -L.railX * 0.55],
        [L.rRope * 0.94, -0.10 * S], [L.rRope * 1.10, 0], [L.rRope * 0.94, 0.10 * S],
        [L.rRope * 1.06, L.railX * 0.55], [L.rRope * 0.88, L.railX], [0, L.railX]
    ], 14);
    skeinGeo.rotateZ(Math.PI * 0.5);
    const torsionSkein = markNamedPart(makeMesh('torsion_rope_skein', skeinGeo, matRope));
    torsionSkein.position.set(0, L.torsionY, L.torsionZ);
    frameGroup.add(torsionSkein);
    skeinGeo.dispose();

    // 5. Corner iron L-brackets & chunky 1.5x domed brass rivets
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.08 * S, 0.012 * S, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        for (const [zTag, bz] of [['f', L.fHalfL - 0.14 * S], ['b', -L.fHalfL + 0.14 * S]]) {
            const brk = makeMesh(`corner_iron_bracket_${sTag}_${zTag}`, bracketGeo, matIron);
            brk.position.set(sx * L.railX, L.beamY + 0.01 * S, bz);
            frameGroup.add(brk);

            const riv = makeMesh(`corner_rivet_${sTag}_${zTag}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.railX + 0.115 * S), L.beamY + 0.06 * S, bz);
            frameGroup.add(riv);
        }
        const topCap = makeMesh(`aframe_iron_cap_${sTag}`, bracketGeo, matIron);
        topCap.position.set(sx * L.railX, L.stopY, L.stopZ);
        frameGroup.add(topCap);

        const topRiv = makeMesh(`aframe_rivet_${sTag}`, rivetGeo, matBrass);
        topRiv.position.set(sx * (L.railX + 0.115 * S), L.stopY, L.stopZ + 0.08 * S);
        frameGroup.add(topRiv);
    }
    bracketGeo.dispose(); rivetGeo.dispose();

    // 6. Articulated Throwing Arm (barrel_pitch_pivot -> arm_tension_offset)
    const armPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', animGroup, [0, L.torsionY, L.torsionZ], {
        role: 'catapult_arm', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-55, 15] }, defaultOpenRatio: armTension
    }));
    const armPreviewRotX = 0.24 - armTension * 1.12;
    const armOffset = makeOffsetGroup(armPivot, 'arm_tension_offset', { rot: [armPreviewRotX, 0, 0] });

    const armShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.armLen, 0.15 * S, 0.024 * S, 2, 2.45, 0.78));
    const armShaft = markNamedPart(makeMesh('catapult_throwing_arm', armShaftGeo, matWood));
    armShaft.position.set(0, L.armLen * 0.5 - 0.10 * S, 0);
    armOffset.add(armShaft);
    armShaftGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.07 * S, 0.175 * S, 0.012 * S, 1, 2.6));
    for (let b = 0; b < 3; b++) {
        const band = makeMesh(`arm_iron_band_${b + 1}`, bandGeo, matIron);
        band.position.set(0, 0.28 * S + b * 0.42 * S, 0);
        armOffset.add(band);
    }
    bandGeo.dispose();

    // Carved throwing spoon/cup at arm tip (watertight hollow lathe bowl)
    const cupGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.01 * S], [0.27 * S, 0.09 * S], [0.30 * S, 0.22 * S],
        [0.25 * S, 0.23 * S], [0.21 * S, 0.11 * S], [0.11 * S, 0.05 * S], [0, 0.045 * S]
    ], 16);
    const cupMesh = markNamedPart(makeMesh('catapult_throw_cup', cupGeo, matWoodDark));
    cupMesh.position.set(0, L.armLen - 0.06 * S, -0.04 * S);
    cupMesh.rotation.x = -0.22;
    armOffset.add(cupMesh);
    cupGeo.dispose();

    const cupRim = makeMesh('catapult_cup_iron_rim', new THREE.TorusGeometry(0.275 * S, 0.022 * S, 8, 16), matIron);
    cupRim.rotation.x = Math.PI * 0.5 - 0.22;
    cupRim.position.set(0, L.armLen + 0.15 * S, -0.09 * S);
    armOffset.add(cupRim);

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, seed: 19 })));
    const loadedBoulder = markNamedPart(makeMesh('catapult_loaded_boulder', boulderGeo, matStone));
    loadedBoulder.position.set(0, L.armLen + 0.14 * S, -0.09 * S);
    armOffset.add(loadedBoulder);

    // 7. Rear Ratchet Windlass & Winch Gear (rotor_pivot + gear_pivot)
    const winchPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.50 * S, 0.20 * S, 0.02 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const wp = makeMesh(`winch_post_${sgn > 0 ? 'l' : 'r'}`, winchPostGeo, matWoodDark);
        wp.position.set(sgn * L.railX, L.beamY + 0.25 * S, L.winchZ);
        frameGroup.add(wp);
    }
    winchPostGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.winchY, L.winchZ], {
        role: 'windlass_drum', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 0, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([
        [0, -L.railX - 0.18 * S], [0.065 * S, -L.railX - 0.18 * S], [0.065 * S, -L.railX + 0.12 * S],
        [L.rDrum, -L.railX + 0.14 * S], [L.rDrum * 1.08, 0], [L.rDrum, L.railX - 0.14 * S],
        [0.065 * S, L.railX - 0.12 * S], [0.065 * S, L.railX + 0.18 * S], [0, L.railX + 0.18 * S]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('winch_rope_drum', drumGeo, matRopeDrum)));
    drumGeo.dispose();

    const crankArmGeo = makeRoundedBox(0.045 * S, 0.24 * S, 0.055 * S, 0.01 * S, 1, 2.6);
    const crankGripGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.14 * S], [0, 0.14 * S]], 10);
    crankGripGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const cArm = makeMesh(`winch_crank_arm_${sgn > 0 ? 'l' : 'r'}`, crankArmGeo, matIron);
        cArm.position.set(sgn * (L.railX + 0.18 * S), 0.09 * S * sgn, 0);
        const cGrip = makeMesh(`winch_crank_handle_${sgn > 0 ? 'l' : 'r'}`, crankGripGeo, matWood);
        cGrip.position.set(sgn * (L.railX + 0.19 * S), 0.18 * S * sgn, 0);
        if (sgn < 0) cGrip.rotation.y = Math.PI;
        rotorPivot.add(cArm, cGrip);
    }
    crankArmGeo.dispose(); crankGripGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.railX + 0.11 * S, L.winchY, L.winchZ], {
        role: 'ratchet_gear', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 0, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.45), 0.065 * S, 0.01 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('winch_ratchet_cog', cogGeo, matGear)));
    cogGeo.dispose();

    const pawl = makeMesh('winch_locking_pawl', bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.05 * S, 0.24 * S, 0.01 * S, 1, 2.6)), matBrass);
    pawl.position.set(L.railX + 0.11 * S, L.winchY + L.rGear + 0.01 * S, L.winchZ + 0.12 * S);
    pawl.rotation.x = 0.22;
    frameGroup.add(pawl);

    // 8. Heraldic Crest Decal & Optional Front Siege Mantlet Shield (structure knob)
    const heraldryMat = makeCanvasDecal('mat_catapult_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.woodDark, primaryColor: pal.brass, accentColor: pal.cloth
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });

    if (hasFrontShield) {
        const shieldW = L.railX * 2 + 0.34 * S;
        const shieldH = 0.92 * S;
        const shieldZ = L.fHalfL + 0.06 * S;
        const shieldPanel = markNamedPart(makeMesh('front_siege_shield', bakeConvexEdgeHighlight(makeRoundedBox(shieldW, shieldH, 0.11 * S, 0.025 * S, 2, 2.45, 0.92)), matWood));
        shieldPanel.position.set(0, L.beamY + shieldH * 0.42, shieldZ);
        shieldPanel.rotation.x = -0.14;
        frameGroup.add(shieldPanel);

        const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldW + 0.04 * S, 0.075 * S, 0.13 * S, 0.014 * S, 1, 2.6));
        const topTrim = makeMesh('shield_trim_top', trimGeo, matIron);
        topTrim.position.set(0, L.beamY + shieldH * 0.85, shieldZ - 0.06 * S);
        topTrim.rotation.x = -0.14;
        const botTrim = makeMesh('shield_trim_bot', trimGeo, matIron);
        botTrim.position.set(0, L.beamY + 0.02 * S, shieldZ + 0.06 * S);
        botTrim.rotation.x = -0.14;
        frameGroup.add(topTrim, botTrim);
        trimGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`shield_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.railX, L.beamY + 0.10 * S, L.fHalfL - 0.36 * S], [sgn * L.railX, L.beamY + shieldH * 0.68, shieldZ - 0.04 * S], 0.048 * S, matIron, { parent: frameGroup, embed: 0.03 * S });
        }

        mountSurfaceDecal('shield_heraldry_crest', shieldPanel, heraldryMat, [0.56 * S, 0.56 * S], {
            face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005 * S, parent: frameGroup
        });
    } else {
        mountSurfaceDecal('bolster_heraldry_plaque', frontBolster, heraldryMat, [0.36 * S, 0.18 * S], {
            face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: frameGroup
        });
    }

    // 9. Hero Asymmetric Focal Accents: Left Pitch Brazier (+X) + Right Pennant & Spare Boulder Cradle (-X)
    const brazX = L.railX + 0.24 * S;
    const brazZ = L.stopZ + 0.04 * S;
    const brazY = L.beamY + 0.82 * S;
    makeStrutBetween('brazier_iron_arm', [L.railX + 0.04 * S, L.beamY + 0.64 * S, brazZ], [brazX, brazY - 0.04 * S, brazZ], 0.028 * S, matIron, { parent: frameGroup, embed: 0.03 * S });
    makeStrutBetween('brazier_iron_strut', [L.railX + 0.04 * S, L.beamY + 0.42 * S, brazZ], [brazX - 0.03 * S, brazY - 0.06 * S, brazZ], 0.022 * S, matIron, { parent: frameGroup, embed: 0.03 * S });

    const basketGeo = makeLatheProfile([[0, 0], [0.09 * S, 0.01 * S], [0.15 * S, 0.14 * S], [0.13 * S, 0.15 * S], [0.07 * S, 0.05 * S], [0, 0.04 * S]], 10);
    const brazierBasket = markNamedPart(makeMesh('side_pitch_brazier', basketGeo, matIron));
    brazierBasket.position.set(brazX, brazY - 0.05 * S, brazZ);
    frameGroup.add(brazierBasket);
    basketGeo.dispose();

    const emberCore = markNamedPart(makeMesh('brazier_ember_core', makeFaceted(makeSmoothBlob(0.105 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleY: 0.85, seed: 31 })), matEmber, false));
    emberCore.position.set(brazX, brazY + 0.09 * S, brazZ);
    frameGroup.add(emberCore);

    // Right side (-X): Angled Heraldic Pennant Flag + Spare Boulder Cradle
    const poleX = -L.railX - 0.04 * S;
    const poleZ = L.winchZ - 0.08 * S;
    const poleTopY = L.beamY + 1.62 * S;
    makeStrutBetween('banner_pike_pole', [poleX, L.beamY + 0.02 * S, poleZ], [poleX - 0.10 * S, poleTopY, poleZ - 0.14 * S], [0.026 * S, 0.020 * S], matWoodDark, { parent: frameGroup, embed: 0.04 * S });
    const finial = makeMesh('banner_pike_finial', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0))), matBrass);
    finial.position.set(poleX - 0.10 * S, poleTopY + 0.04 * S, poleZ - 0.14 * S);
    frameGroup.add(finial);

    const pennantGeo = makeSubdividedSheet(0.34 * S, 0.64 * S, 0.018 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.35, curveZ: -0.06 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
    });
    const pennant = markNamedPart(makeMesh('heraldic_pennant_flag', pennantGeo, matBanner));
    pennant.position.set(poleX - 0.10 * S, poleTopY - 0.06 * S, poleZ - 0.14 * S);
    pennant.rotation.y = -Math.PI * 0.5;
    frameGroup.add(pennant);
    pennantGeo.dispose();

    const cradleX = -L.railX - 0.18 * S;
    const cradleZ = L.torsionZ - 0.12 * S;
    const cradleBase = makeMesh('ammo_cradle_shelf', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.07 * S, 0.44 * S, 0.015 * S, 1, 2.5)), matWoodDark);
    cradleBase.position.set(cradleX, L.beamY + 0.14 * S, cradleZ);
    frameGroup.add(cradleBase);
    makeStrutBetween('ammo_cradle_brace', [-L.railX, L.beamY - 0.04 * S, cradleZ], [cradleX - 0.08 * S, L.beamY + 0.12 * S, cradleZ], 0.032 * S, matIron, { parent: frameGroup, embed: 0.03 * S });

    const spareBoulder = makeMesh('spare_ammo_boulder', boulderGeo, matStone);
    spareBoulder.scale.set(0.84, 0.84, 0.84);
    spareBoulder.position.set(cradleX, L.beamY + 0.17 * S + L.rBoulder * 0.78, cradleZ);
    frameGroup.add(spareBoulder);
    boulderGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('turret_muzzle', armOffset, [0, L.armLen + 0.16 * S, -0.09 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'projectile']
    });
    addSocket('slot_1', animGroup, [cradleX, L.beamY + 0.18 * S, cradleZ], [0, 0, 0], {
        accepts: ['projectile', 'prop_small']
    });

    addAutoCollider(frameGroup, { name: 'col_catapult_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(armOffset, { name: 'col_catapult_arm', type: 'box', parentNode: armOffset, layer: 'mechanism' });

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