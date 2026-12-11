// Asset: siege_bow_frame | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Blueprint: Medieval torsion siege bow frame (ballista emplacement) on an octagonal stone plinth,
// timber A-frame trestle, 360-deg iron slew ring, trunnion pitch cradle, twin rope torsion skeins, and sliding bolt carriage.

export const meta = {
    id: 'siege_bow_frame',
    name: 'Siege Bow Frame',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'siege_weapon', 'rotary_machinery'],
    sceneTags: ['siege', 'ballista', 'bow', 'turret', 'medieval', 'tower_defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironwood_brass', options: ['ironwood_brass', 'royal_oak', 'obsidian_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowSpan: { type: 'number', group: 'proportion', default: 2.2, min: 1.7, max: 2.7, step: 0.25 },
        hasArmoredMantlet: { type: 'boolean', group: 'structure', default: true },
        hasLoadedBolt: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ironwood Bastion Frame',
            values: { colorway: 'ironwood_brass', accentColor: '', bowSpan: 2.2, hasArmoredMantlet: true, hasLoadedBolt: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Scout Scorpion',
            values: { colorway: 'ironwood_brass', accentColor: '', bowSpan: 1.7, hasArmoredMantlet: false, hasLoadedBolt: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Royal Ballista',
            values: { colorway: 'royal_oak', accentColor: '', bowSpan: 2.7, hasArmoredMantlet: true, hasLoadedBolt: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Ember Bow',
            values: { colorway: 'obsidian_siege', accentColor: '#FF9E2C', bowSpan: 2.45, hasArmoredMantlet: true, hasLoadedBolt: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Field Warbow',
            values: { colorway: 'royal_oak', accentColor: '#00E5FF', bowSpan: 2.45, hasArmoredMantlet: false, hasLoadedBolt: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['siege_bolt_rack', 'medieval_watchtower_base', 'fortress_stone_battlement', 'iron_brazier_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeRoundedBox, makeBeveledExtrude,
        makeCogPoints, makeLatheProfile, makeTaperedTube, makeDiamondBlade,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironwood_brass', 'royal_oak', 'obsidian_siege'], 'ironwood_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowSpan = clamp(options.bowSpan, 1.7, 2.7, 2.2);
    const hasArmoredMantlet = options.hasArmoredMantlet !== undefined ? Boolean(options.hasArmoredMantlet) : true;
    const hasLoadedBolt = options.hasLoadedBolt !== undefined ? Boolean(options.hasLoadedBolt) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bowSpan, hasArmoredMantlet, hasLoadedBolt, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironwood_brass: {
            wood: '#8F5E36', woodDark: '#5B3A1E', stone: '#767E8A', iron: '#3A414A',
            brass: '#D4A24C', rope: '#C8AE82', cloth: '#B53844', glow: '#FF9E2C'
        },
        royal_oak: {
            wood: '#A27044', woodDark: '#6A4424', stone: '#848B96', iron: '#444E5C',
            brass: '#E2B454', rope: '#D5C098', cloth: '#2F6FD6', glow: '#FFBE42'
        },
        obsidian_siege: {
            wood: '#5A4438', woodDark: '#362924', stone: '#585F6B', iron: '#2A3038',
            brass: '#C48A3E', rope: '#A69072', cloth: '#8C2D42', glow: '#FF6B2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ironwood_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.06 * S,
        plinthH: 0.16 * S,
        sillLen: 1.44 * S,
        sillW: 0.17 * S,
        sillH: 0.13 * S,
        slewY: 0.86 * S,
        rSlew: 0.36 * S,
        deckH: 0.11 * S,
        trunnionH: 0.36 * S,
        cheekX: 0.23 * S,
        stockLen: 1.72 * S,
        stockW: 0.24 * S,
        stockH: 0.14 * S,
        bowZ: 0.56 * S,
        bowHalfSpan: bowSpan * 0.5 * S,
        frameW: 0.84 * S,
        frameH: 0.44 * S,
        rSkein: 0.085 * S,
        recoilStroke: 0.42 * S,
        rWinchDrum: 0.068 * S,
        rRatchet: 0.115 * S,
        hasArmoredMantlet,
        hasLoadedBolt
    });

    const matStone = makeMat('mat_siege_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_siege_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_siege_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03
    });
    const matRope = makeMat('mat_siege_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket'
    });
    const matCloth = makeMat('mat_siege_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrassSpin = makeMat('mat_siege_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironwood_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_siege_stone) matByName.mat_siege_stone.color.set(p.stone);
        if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
        if (matByName.mat_siege_wood_dark) matByName.mat_siege_wood_dark.color.set(p.woodDark);
        if (matByName.mat_siege_rope) matByName.mat_siege_rope.color.set(p.rope);
        if (matByName.mat_siege_cloth) matByName.mat_siege_cloth.color.set(p.cloth);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_brass_spin) matByName.mat_siege_brass_spin.color.set(p.brass);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(g);
            setDayEmissive(matByName.mat_siege_ember, g, 0.25);
            setNightEmissive(matByName.mat_siege_ember, g, 1.55);
        }
    });

    // ---- 1. Static Stone Plinth & Timber A-Frame Trestle (strictly below slewY) ----
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth * 0.94, L.plinthH], [0, L.plinthH]
    ], 8);
    const plinthMesh = markNamedPart(makeMesh('siege_stone_plinth', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const sillY = L.plinthH + L.sillH * 0.5 - 0.015 * S;
    const sillX = markNamedPart(makeMesh('siege_base_sill_x', bakeConvexEdgeHighlight(makeRoundedBox(L.sillLen, L.sillH, L.sillW, 0.025 * S, 2, 2.5)), matWoodDark));
    sillX.position.set(0, sillY, 0);
    const sillZ = markNamedPart(makeMesh('siege_base_sill_z', bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH + 0.016 * S, L.sillLen, 0.025 * S, 2, 2.5)), matWood));
    sillZ.position.set(0, sillY + 0.008 * S, 0);
    animGroup.add(sillX, sillZ);

    const stakeGeo = makeRoundedBox(0.08 * S, 0.18 * S, 0.08 * S, 0.015 * S, 1, 2.5, 0.78);
    const capGeo = makeRoundedBox(0.06 * S, 0.03 * S, 0.06 * S, 0.008 * S, 1, 2.6);
    for (const [tag, sx, sz] of [['f', 0, 1], ['b', 0, -1], ['l', 1, 0], ['r', -1, 0]]) {
        const px = sx * (L.sillLen * 0.44);
        const pz = sz * (L.sillLen * 0.44);
        const stake = makeMesh(`siege_ground_cleat_${tag}`, stakeGeo, matIron);
        stake.position.set(px, L.plinthH + 0.08 * S, pz);
        const cap = makeMesh(`siege_cleat_rivet_${tag}`, capGeo, matBrass);
        cap.position.set(px, L.plinthH + 0.175 * S, pz);
        animGroup.add(stake, cap);
    }
    stakeGeo.dispose();
    capGeo.dispose();

    const postH = L.slewY - L.plinthH - 0.04 * S;
    const centerPost = markNamedPart(makeMesh('siege_trestle_post', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, postH, 0.28 * S, 0.035 * S, 2, 2.5, 0.88)), matWood));
    centerPost.position.set(0, L.plinthH + postH * 0.5, 0);
    animGroup.add(centerPost);

    const collarY = L.slewY - 0.07 * S;
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 0.86, 0], [L.rSlew * 0.96, 0.04 * S],
        [L.rSlew * 0.96, 0.085 * S], [0, 0.085 * S]
    ], 16);
    const baseCollar = markNamedPart(makeMesh('siege_slew_collar', collarGeo, matIron));
    baseCollar.position.set(0, collarY - 0.04 * S, 0);
    animGroup.add(baseCollar);

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew + 0.035 * S, L.rSlew - 0.015 * S, 0.46), 0.045 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('siege_slew_ring_gear', slewGearGeo, matBrass));
    slewGear.position.set(0, L.slewY - 0.025 * S, 0);
    animGroup.add(slewGear);

    for (const [tag, sx, sz] of [['f', 0, 1], ['b', 0, -1], ['l', 1, 0], ['r', -1, 0]]) {
        makeStrutBetween(
            `siege_trestle_brace_${tag}`,
            [sx * L.sillLen * 0.38, sillY + 0.02 * S, sz * L.sillLen * 0.38],
            [sx * 0.14 * S, collarY - 0.01 * S, sz * 0.14 * S],
            [0.055 * S, 0.048 * S],
            matWoodDark,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Asymmetric low-profile supply wedge crate on plinth (strictly below slewY)
    const crateMesh = markNamedPart(makeMesh('siege_supply_crate', makeRoundedBox(0.32 * S, 0.22 * S, 0.24 * S, 0.022 * S, 2, 2.45), matWood));
    crateMesh.position.set(0.46 * S, L.plinthH + 0.10 * S, -0.44 * S);
    crateMesh.rotation.y = 0.42;
    const crateStrap = makeMesh('siege_crate_strap', makeRoundedBox(0.34 * S, 0.04 * S, 0.26 * S, 0.008 * S, 1, 2.5), matIron);
    crateStrap.position.set(0.46 * S, L.plinthH + 0.14 * S, -0.44 * S);
    crateStrap.rotation.y = 0.42;
    animGroup.add(crateMesh, crateStrap);

    // ---- 2. Yaw Turntable & Trunnion Cradle (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.06, 0], [L.rSlew * 1.08, L.deckH * 0.7],
        [L.rSlew * 1.02, L.deckH], [0, L.deckH]
    ], 16);
    const deckMesh = markNamedPart(makeMesh('siege_turntable_deck', deckGeo, matWoodDark));
    turretYaw.add(deckMesh);

    const cheekPts = [
        [-0.22 * S, 0], [0.24 * S, 0], [0.16 * S, L.trunnionH + 0.09 * S], [-0.14 * S, L.trunnionH + 0.09 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.095 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    const trunnionCapGeo = makeLatheProfile([[0, -0.025 * S], [0.068 * S, -0.025 * S], [0.068 * S, 0.025 * S], [0, 0.025 * S]], 12);
    trunnionCapGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`siege_trunnion_cheek_${side}`, cheekGeo, matWood));
        cheek.position.set(sgn * L.cheekX, L.deckH - 0.015 * S, 0);
        const cap = makeMesh(`siege_trunnion_cap_${side}`, trunnionCapGeo, matBrass);
        cap.position.set(sgn * (L.cheekX + 0.06 * S), L.trunnionH, 0);
        turretYaw.add(cheek, cap);
        makeStrutBetween(
            `siege_cheek_brace_${side}`,
            [sgn * (L.rSlew * 0.88), L.deckH * 0.75, 0],
            [sgn * (L.cheekX + 0.02 * S), L.trunnionH * 0.72, 0],
            0.028 * S,
            matIron,
            { parent: turretYaw, embed: 0.02 * S }
        );
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    // Rear traverse tiller bar & elevation quadrant arc (back-3/4 detail)
    makeStrutBetween('siege_traverse_tiller', [0, L.deckH * 0.65, -L.rSlew * 0.85], [0, L.deckH + 0.14 * S, -L.rSlew * 1.48], 0.032 * S, matWood, { parent: turretYaw, embed: 0.025 * S });
    const tillerKnob = makeMesh('siege_tiller_grip', makeRoundedBox(0.24 * S, 0.048 * S, 0.048 * S, 0.014 * S, 1, 2.5), matBrass);
    tillerKnob.position.set(0, L.deckH + 0.14 * S, -L.rSlew * 1.48);
    turretYaw.add(tillerKnob);

    const elevArcPts = [];
    for (let i = 0; i <= 6; i++) {
        const a = -0.35 + (i / 6) * 0.85;
        elevArcPts.push([L.cheekX - 0.06 * S, L.trunnionH - Math.cos(a) * 0.24 * S, -Math.sin(a) * 0.24 * S - 0.12 * S]);
    }
    const elevArc = makeMesh('siege_elevation_quadrant', makeTaperedTube(elevArcPts, 0.022 * S, 10, 6, { profile: 'rect', aspect: 0.65 }), matIron);
    turretYaw.add(elevArc);

    // Optional Armored Mantlet Shields & Side Bolt Quiver
    if (L.hasArmoredMantlet) {
        const shieldW = 0.42 * S, shieldH = 0.56 * S, shieldD = 0.065 * S;
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldW, shieldH, shieldD, 0.018 * S, 2, 2.45, 0.90));
        const strapGeo = makeRoundedBox(shieldW + 0.02 * S, 0.045 * S, shieldD + 0.018 * S, 0.008 * S, 1, 2.6);
        const crestMat = makeCanvasDecal('mat_siege_heraldry', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
                bgColor: pal.woodDark, primaryColor: pal.brass, accentColor: pal.cloth
            });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.44 * S;
            const sy = L.deckH + 0.26 * S;
            const sz = 0.36 * S;
            const shield = markNamedPart(makeMesh(`siege_mantlet_${side}`, shieldGeo, matWood));
            shield.position.set(sx, sy, sz);
            shield.rotation.set(-0.14, sgn * -0.22, 0);
            turretYaw.add(shield);

            const strapTop = makeMesh(`siege_mantlet_strap_top_${side}`, strapGeo, matIron);
            strapTop.position.set(sx, sy + 0.17 * S, sz - 0.02 * S);
            strapTop.rotation.set(-0.14, sgn * -0.22, 0);
            const strapBot = makeMesh(`siege_mantlet_strap_bot_${side}`, strapGeo, matIron);
            strapBot.position.set(sx, sy - 0.17 * S, sz + 0.02 * S);
            strapBot.rotation.set(-0.14, sgn * -0.22, 0);
            turretYaw.add(strapTop, strapBot);

            makeStrutBetween(
                `siege_mantlet_arm_${side}`,
                [sgn * L.cheekX, L.deckH + 0.14 * S, 0.16 * S],
                [sx - sgn * 0.08 * S, sy - 0.04 * S, sz - 0.02 * S],
                0.03 * S,
                matIron,
                { parent: turretYaw, embed: 0.025 * S }
            );

            mountSurfaceDecal(`siege_mantlet_crest_${side}`, shield, crestMat, [0.24 * S, 0.24 * S], {
                face: '+z', surfaceOffset: 0.006 * S, parent: turretYaw
            });
        }
        shieldGeo.dispose();
        strapGeo.dispose();

        // Asymmetric side bolt quiver on right (-X) trunnion cheek
        const quiverMesh = markNamedPart(makeMesh('siege_side_quiver', makeRoundedBox(0.14 * S, 0.34 * S, 0.16 * S, 0.025 * S, 2, 2.4, 1.12), matCloth));
        quiverMesh.position.set(-L.cheekX - 0.11 * S, L.deckH + 0.20 * S, -0.10 * S);
        quiverMesh.rotation.x = -0.22;
        const quiverRim = makeMesh('siege_quiver_rim', makeRoundedBox(0.16 * S, 0.04 * S, 0.18 * S, 0.01 * S, 1, 2.5), matBrass);
        quiverRim.position.set(-L.cheekX - 0.11 * S, L.deckH + 0.36 * S, -0.14 * S);
        quiverRim.rotation.x = -0.22;
        turretYaw.add(quiverMesh, quiverRim);
    }

    // ---- 3. Pitching Siege Bow Frame & Torsion Box (barrel_pitch_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionH, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 12] }
    }));

    const stockMain = markNamedPart(makeMesh('siege_stock_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.stockW, L.stockH, L.stockLen, 0.024 * S, 2, 2.5)), matWood));
    stockMain.position.set(0, 0, -0.04 * S);
    barrelPitch.add(stockMain);

    const cheekRailGeo = makeRoundedBox(0.055 * S, 0.055 * S, L.stockLen - 0.14 * S, 0.012 * S, 1, 2.55);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`siege_bolt_rail_${sgn > 0 ? 'l' : 'r'}`, cheekRailGeo, matWoodDark);
        rail.position.set(sgn * (L.stockW * 0.36), L.stockH * 0.5 + 0.02 * S, -0.02 * S);
        barrelPitch.add(rail);
    }
    cheekRailGeo.dispose();

    // Iron trunnion axle bar bridging into cheeks
    const axleBar = makeMesh('siege_trunnion_axle', makeLatheProfile([[0, -L.cheekX - 0.06 * S], [0.042 * S, -L.cheekX - 0.06 * S], [0.042 * S, L.cheekX + 0.06 * S], [0, L.cheekX + 0.06 * S]], 12), matIron);
    axleBar.rotation.z = Math.PI * 0.5;
    barrelPitch.add(axleBar);

    // Front Torsion Bow Frame (Upper/Lower Crossbeams + 4 Stanchions + Twin Rope Skeins)
    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, 0.095 * S, 0.24 * S, 0.02 * S, 2, 2.5));
    const frameTop = markNamedPart(makeMesh('siege_frame_crossbeam_top', crossBeamGeo, matWood));
    frameTop.position.set(0, L.frameH * 0.5 + 0.04 * S, L.bowZ);
    const frameBot = markNamedPart(makeMesh('siege_frame_crossbeam_bot', crossBeamGeo, matWood));
    frameBot.position.set(0, -L.frameH * 0.5 + 0.04 * S, L.bowZ);
    barrelPitch.add(frameTop, frameBot);
    crossBeamGeo.dispose();

    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.frameH + 0.06 * S, 0.18 * S, 0.014 * S, 1, 2.55));
    const bandGeo = makeRoundedBox(0.092 * S, 0.042 * S, 0.20 * S, 0.008 * S, 1, 2.6);
    for (const [tag, xPos] of [['in_l', 0.16 * S], ['in_r', -0.16 * S], ['out_l', L.frameW * 0.44], ['out_r', -L.frameW * 0.44]]) {
        const st = makeMesh(`siege_frame_stanchion_${tag}`, stanchionGeo, matWoodDark);
        st.position.set(xPos, 0.04 * S, L.bowZ);
        const bd = makeMesh(`siege_stanchion_band_${tag}`, bandGeo, matIron);
        bd.position.set(xPos, 0.04 * S, L.bowZ);
        barrelPitch.add(st, bd);
    }
    stanchionGeo.dispose();
    bandGeo.dispose();

    // Twin Vertical Twisted Rope Torsion Skeins + Brass Capstan Caps
    const skeinPairs = [[0, -L.frameH * 0.48]];
    for (let k = 0; k <= 8; k++) {
        const t = k / 8;
        const y = (-0.48 + t * 0.96) * L.frameH;
        const r = L.rSkein * (0.90 + 0.12 * Math.sin(t * Math.PI * 5));
        skeinPairs.push([r, y]);
    }
    skeinPairs.push([0, L.frameH * 0.48]);
    const skeinGeo = makeLatheProfile(skeinPairs, 12);
    const capstanGeo = makeLatheProfile([
        [0, 0], [L.rSkein * 1.28, 0], [L.rSkein * 1.28, 0.045 * S],
        [L.rSkein * 0.85, 0.075 * S], [0, 0.075 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const sx = sgn * 0.275 * S;
        const skein = markNamedPart(makeMesh(`siege_torsion_skein_${side}`, skeinGeo, matRope));
        skein.position.set(sx, 0.04 * S, L.bowZ);
        const capTop = makeMesh(`siege_capstan_top_${side}`, capstanGeo, matBrass);
        capTop.position.set(sx, L.frameH * 0.5 + 0.085 * S, L.bowZ);
        const capBot = makeMesh(`siege_capstan_bot_${side}`, capstanGeo, matBrass);
        capBot.position.set(sx, -L.frameH * 0.5 - 0.005 * S, L.bowZ);
        capBot.rotation.x = Math.PI;
        barrelPitch.add(skein, capTop, capBot);
    }
    skeinGeo.dispose();
    capstanGeo.dispose();

    // Swept Heavy Recurve Bow Arms + Iron Tip Nocks + Tensioned Bowstring
    const drawZ = L.hasLoadedBolt ? -0.26 * S : 0.06 * S;
    const tipZ = L.bowZ - 0.24 * S;
    const tipY = 0.06 * S;

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const armPts = [
            [sgn * 0.275 * S, 0.04 * S, L.bowZ],
            [sgn * (0.275 * S + (L.bowHalfSpan - 0.275 * S) * 0.34), 0.05 * S, L.bowZ - 0.04 * S],
            [sgn * (0.275 * S + (L.bowHalfSpan - 0.275 * S) * 0.72), 0.06 * S, L.bowZ - 0.14 * S],
            [sgn * L.bowHalfSpan, tipY, tipZ]
        ];
        const armGeo = makeTaperedTube(armPts, [0.068 * S, 0.056 * S, 0.042 * S, 0.026 * S], 14, 8, {
            profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0]
        });
        const armMesh = markNamedPart(makeMesh(`siege_bow_arm_${side}`, armGeo, matWoodDark));
        barrelPitch.add(armMesh);

        const nockMesh = makeMesh(`siege_bow_nock_${side}`, makeRoundedBox(0.065 * S, 0.075 * S, 0.065 * S, 0.014 * S, 1, 2.5), matBrass);
        nockMesh.position.set(sgn * (L.bowHalfSpan * 0.985), tipY, tipZ);
        barrelPitch.add(nockMesh);

        const stringPts = [
            [sgn * (L.bowHalfSpan * 0.96), tipY, tipZ - 0.015 * S],
            [sgn * (L.bowHalfSpan * 0.48), 0.09 * S, (tipZ + drawZ) * 0.5],
            [sgn * 0.04 * S, 0.125 * S, drawZ]
        ];
        const stringMesh = makeMesh(`siege_bowstring_${side}`, makeTaperedTube(stringPts, 0.015 * S, 10, 6), matRope);
        barrelPitch.add(stringMesh);
    }

    // Iron Sighting Lantern / Ember Bead on Left Front Stanchion (localized night accent)
    const lanternPost = makeMesh('siege_sight_bracket', makeRoundedBox(0.05 * S, 0.10 * S, 0.05 * S, 0.01 * S, 1, 2.5), matIron);
    lanternPost.position.set(0.32 * S, L.frameH * 0.5 + 0.13 * S, L.bowZ);
    const lanternCore = makeMesh('siege_sight_ember', new THREE.SphereGeometry(0.048 * S, 10, 8), matEmber, false);
    lanternCore.position.set(0.32 * S, L.frameH * 0.5 + 0.20 * S, L.bowZ);
    const lanternCap = makeMesh('siege_sight_hood', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.03 * S, 0.05 * S], [0, 0.05 * S]], 8), matIron);
    lanternCap.position.set(0.32 * S, L.frameH * 0.5 + 0.23 * S, L.bowZ);
    barrelPitch.add(lanternPost, lanternCore, lanternCap);

    // Rear Winch & Ratchet Windlass (winch_pivot)
    const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', barrelPitch, [0, 0.01 * S, -0.82 * S], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const drumGeo = makeLatheProfile([[0, -0.15 * S], [L.rWinchDrum, -0.15 * S], [L.rWinchDrum, 0.15 * S], [0, 0.15 * S]], 12);
    drumGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(markNamedPart(makeMesh('siege_winch_drum', drumGeo, matWoodDark)));
    drumGeo.dispose();

    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rRatchet, L.rRatchet * 0.78, 0.45), 0.036 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
    const ratchetMesh = markNamedPart(makeMesh('siege_winch_ratchet', ratchetGeo, matBrassSpin));
    ratchetMesh.position.set(0.155 * S, 0, 0);
    winchPivot.add(ratchetMesh);
    ratchetGeo.dispose();

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const crankArm = makeMesh(`siege_winch_crank_${side}`, makeRoundedBox(0.035 * S, 0.18 * S, 0.042 * S, 0.008 * S, 1, 2.5), matIron);
        crankArm.position.set(sgn * 0.195 * S, sgn * 0.065 * S, 0);
        const handle = makeMesh(`siege_winch_handle_${side}`, makeRoundedBox(0.11 * S, 0.036 * S, 0.036 * S, 0.01 * S, 1, 2.5), matWood);
        handle.position.set(sgn * 0.255 * S, sgn * 0.135 * S, 0);
        winchPivot.add(crankArm, handle);
    }

    // ---- 4. Prismatic Recoil / Bolt Carriage (recoil_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0.115 * S, drawZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const sliderBlock = markNamedPart(makeMesh('siege_slider_carriage', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.075 * S, 0.18 * S, 0.015 * S, 1, 2.55)), matIron));
    const triggerNut = makeMesh('siege_trigger_claw', makeRoundedBox(0.095 * S, 0.048 * S, 0.06 * S, 0.01 * S, 1, 2.6), matBrass);
    triggerNut.position.set(0, 0.045 * S, -0.02 * S);
    recoilPivot.add(sliderBlock, triggerNut);

    if (L.hasLoadedBolt) {
        const boltLen = 1.24 * S;
        const shaftGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, boltLen * 0.85], [0.018 * S, boltLen], [0, boltLen]], 10);
        shaftGeo.rotateX(Math.PI * 0.5);
        const boltShaft = markNamedPart(makeMesh('siege_bolt_shaft', shaftGeo, matWood));
        boltShaft.position.set(0, 0.035 * S, -0.04 * S);
        recoilPivot.add(boltShaft);
        shaftGeo.dispose();

        const bladeGeo = makeDiamondBlade(0.32 * S, 0.055 * S, 0.095 * S, 0.026 * S, 0.72);
        bladeGeo.rotateX(Math.PI * 0.5);
        const boltHead = markNamedPart(makeMesh('siege_bolt_broadhead', bladeGeo, matIron));
        boltHead.position.set(0, 0.035 * S, boltLen - 0.06 * S);
        recoilPivot.add(boltHead);
        bladeGeo.dispose();

        const emberBand = makeMesh('siege_bolt_ember_ring', makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.05 * S], [0, 0.05 * S]], 10), matEmber, false);
        emberBand.rotation.x = Math.PI * 0.5;
        emberBand.position.set(0, 0.035 * S, boltLen - 0.11 * S);
        recoilPivot.add(emberBand);

        const vaneGeo = makeBeveledExtrude([[0, 0], [0.18 * S, 0], [0.22 * S, 0.065 * S], [0.05 * S, 0.065 * S]], 0.012 * S, 0.003 * S, { axis: 'x' });
        for (let f = 0; f < 3; f++) {
            const vane = makeMesh(`siege_bolt_fletch_${f + 1}`, vaneGeo, matCloth);
            vane.position.set(0, 0.035 * S, 0.02 * S);
            vane.rotation.z = (f * Math.PI * 2) / 3;
            recoilPivot.add(vane);
        }
        vaneGeo.dispose();
    }

    // ---- 5. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0.035 * S, 1.38 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'projectile'] });
    addSocket('ammo_slot', turretYaw, [-L.cheekX - 0.11 * S, L.deckH + 0.34 * S, -0.12 * S], [0, -Math.PI * 0.5, 0], { accepts: ['projectile', 'ammo_quiver'] });
    addSocket('vfx_status', barrelPitch, [0.32 * S, L.frameH * 0.5 + 0.28 * S, L.bowZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthMesh, sillX, sillZ, centerPost], { name: 'col_siege_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_siege_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(barrelPitch, { name: 'col_siege_bow_frame', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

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