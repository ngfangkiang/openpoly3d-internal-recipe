// Asset: tall_siege_tower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Tall medieval rolling siege tower with hinged assault drawbridge, iron-bound wheels,
// optional suspended battering ram, side fire brazier, and skinned heraldic war banner.

export const meta = {
    id: 'tall_siege_tower',
    name: 'Tall Siege Tower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 3.4,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['siege_fortification', 'hinged_drawbridge', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['siege_tower', 'tower', 'medieval', 'fortification', 'war_machine', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'ironclad_oak',
            options: ['ironclad_oak', 'crimson_crusade', 'royal_cobalt']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        tiers: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        bridgeOpen: { type: 'number', group: 'state', default: 0.25, min: 0, max: 1, step: 0.05 },
        hasBatteringRamAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ironclad Siege Belfry',
            values: {
                colorway: 'ironclad_oak',
                accentColor: '',
                tiers: 3,
                bridgeOpen: 0.25,
                hasBatteringRamAndBanner: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Assault Tower',
            values: {
                colorway: 'ironclad_oak',
                accentColor: '',
                tiers: 2,
                bridgeOpen: 0.0,
                hasBatteringRamAndBanner: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Crusade Belfry',
            values: {
                colorway: 'crimson_crusade',
                accentColor: '',
                tiers: 4,
                bridgeOpen: 0.55,
                hasBatteringRamAndBanner: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Siege Braziers',
            values: {
                colorway: 'royal_cobalt',
                accentColor: '#FF9E2C',
                tiers: 3,
                bridgeOpen: 0.45,
                hasBatteringRamAndBanner: true,
                nightMode: true,
                scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Open-Bridge Tall Striker',
            values: {
                colorway: 'crimson_crusade',
                accentColor: '#FF9E2C',
                tiers: 4,
                bridgeOpen: 0.85,
                hasBatteringRamAndBanner: false,
                nightMode: false,
                scale: 0.95
            }
        }
    },
    relatedAssets: ['medieval_battering_ram', 'medieval_castle_gatehouse', 'medieval_trebuchet', 'medieval_wooden_palisade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFlaredRoof, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironclad_oak', 'crimson_crusade', 'royal_cobalt'], 'ironclad_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tiers = clampInt(options.tiers, 2, 4, 3);
    const bridgeOpen = clamp(options.bridgeOpen, 0, 1, 0.25);
    const hasBatteringRamAndBanner = options.hasBatteringRamAndBanner !== undefined
        ? Boolean(options.hasBatteringRamAndBanner)
        : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        tiers,
        bridgeOpen,
        hasBatteringRamAndBanner,
        nightMode,
        scale: S
    });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ironclad_oak: {
            oak: '#9A6B40',
            darkTimber: '#5C3B20',
            hide: '#6F5844',
            roof: '#46525E',
            banner: '#C43B47',
            brass: '#D4A24C',
            iron: '#3A414A',
            glow: '#FF9E2C'
        },
        crimson_crusade: {
            oak: '#8E5E36',
            darkTimber: '#4E311B',
            hide: '#5F493C',
            roof: '#7D2E36',
            banner: '#B82936',
            brass: '#E2B454',
            iron: '#343A42',
            glow: '#FF9224'
        },
        royal_cobalt: {
            oak: '#9E744B',
            darkTimber: '#5A3E27',
            hide: '#5E626A',
            roof: '#2E4D76',
            banner: '#2B62B8',
            brass: '#DFB158',
            iron: '#3A4350',
            glow: '#FFAE38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ironclad_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWheel = 0.62 * S;
    const wheelW = 0.30 * S;
    const chassisW = 3.04 * S;
    const chassisD = 3.68 * S;
    const chassisH = 0.36 * S;
    const deckBaseY = rWheel + 0.16 * S;
    const deckTopY = deckBaseY + chassisH;
    const tierH = 1.62 * S;
    const towerBotW = 2.68 * S;
    const towerBotD = 2.96 * S;
    const taperStep = 0.065;
    const shaftH = tiers * tierH;
    const topY = deckTopY + shaftH;
    const topScale = 1 - (tiers - 1) * taperStep;
    const topTierW = towerBotW * topScale;
    const topTierD = towerBotD * topScale;

    const L = strictLayout({
        S,
        tiers,
        rWheel,
        wheelW,
        axleY: rWheel,
        wheelX: chassisW * 0.5 + wheelW * 0.5 + 0.08 * S,
        wheelFrontZ: chassisD * 0.34,
        wheelRearZ: -chassisD * 0.34,
        chassisW,
        chassisD,
        chassisH,
        deckBaseY,
        deckTopY,
        tierH,
        towerBotW,
        towerBotD,
        taperStep,
        shaftH,
        topY,
        topTierW,
        topTierD,
        crownW: topTierW + 0.44 * S,
        crownD: topTierD + 0.44 * S,
        crownDeckH: 0.22 * S,
        parapetH: 0.92 * S,
        bridgeW: topTierW * 0.78,
        bridgeLen: 2.15 * S,
        bridgeThick: 0.14 * S
    });

    const matOak = makeMat('mat_tower_oak', 'wood_natural', {
        color: pal.oak,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matDarkTimber = makeMat('mat_tower_dark_timber', 'secondary_trim', {
        color: pal.darkTimber,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matHide = makeMat('mat_tower_hide', 'primary_surface', {
        color: pal.hide,
        roughness: 0.85,
        metalness: 0.02,
        microKind: 'leather',
        weathering: 'subtle'
    });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', {
        color: pal.roof,
        roughness: 0.66,
        metalness: 0.05,
        microKind: 'roof_tiles'
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matWheelWood = makeMat('mat_tower_wheel_wood', 'wood_natural', {
        color: pal.darkTimber,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'wood',
        aoAxis: 'radial_x'
    });
    const matWheelIron = makeMat('mat_tower_wheel_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matBanner = makeMat('mat_tower_banner', 'cloth_accent', {
        color: pal.banner,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matEmber = makeMat('mat_tower_ember', 'emissive_core', {
        color: glowHex,
        roughness: 0.18,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironclad_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_oak) matByName.mat_tower_oak.color.set(p.oak);
        if (matByName.mat_tower_dark_timber) matByName.mat_tower_dark_timber.color.set(p.darkTimber);
        if (matByName.mat_tower_wheel_wood) matByName.mat_tower_wheel_wood.color.set(p.darkTimber);
        if (matByName.mat_tower_hide) matByName.mat_tower_hide.color.set(p.hide);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.banner);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_wheel_iron) matByName.mat_tower_wheel_iron.color.set(p.iron);
        if (matByName.mat_tower_ember) {
            matByName.mat_tower_ember.color.set(g);
            setDayEmissive(matByName.mat_tower_ember, g, 0.24);
            setNightEmissive(matByName.mat_tower_ember, g, 1.55);
        }
    });

    // ---- 1. Heavy Timber Undercarriage, Axles & 4 Iron-Bound Siege Wheels ----
    const chassisGroup = new THREE.Group();
    chassisGroup.name = 'undercarriage_assembly';
    animGroup.add(chassisGroup);

    const chassisDeck = markNamedPart(makeMesh(
        'siege_chassis_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.05 * S, 2, 2.45)),
        matDarkTimber
    ));
    chassisDeck.position.set(0, L.deckBaseY + L.chassisH * 0.5, 0);
    chassisGroup.add(chassisDeck);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.42 * S, L.chassisD + 0.28 * S, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`chassis_side_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matOak);
        rail.position.set(sx * (L.chassisW * 0.46), L.deckBaseY + L.chassisH * 0.52, 0);
        chassisGroup.add(rail);
    }
    railGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW + 0.16 * S, 0.28 * S, 0.26 * S, 0.04 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const bumper = makeMesh(`chassis_bumper_${sz > 0 ? 'f' : 'r'}`, bumperGeo, matIron);
        bumper.position.set(0, L.deckBaseY + L.chassisH * 0.48, sz * (L.chassisD * 0.5 + 0.08 * S));
        chassisGroup.add(bumper);
    }
    bumperGeo.dispose();

    const axleLen = L.wheelX * 2 + 0.42 * S;
    const rAxle = 0.13 * S;
    const axleGeo = makeLatheProfile([
        [0, -axleLen * 0.5],
        [rAxle * 0.72, -axleLen * 0.5],
        [rAxle * 0.72, -axleLen * 0.45],
        [rAxle, -axleLen * 0.44],
        [rAxle, axleLen * 0.44],
        [rAxle * 0.72, axleLen * 0.45],
        [rAxle * 0.72, axleLen * 0.5],
        [0, axleLen * 0.5]
    ], lodSeg(12, 8));
    axleGeo.rotateZ(-Math.PI * 0.5);

    const bolsterGeo = makeRoundedBox(L.chassisW * 0.92, 0.30 * S, 0.32 * S, 0.04 * S, 2, 2.5);
    for (const [tag, az] of [['f', L.wheelFrontZ], ['r', L.wheelRearZ]]) {
        const axle = makeMesh(`siege_axle_${tag}`, axleGeo, matDarkTimber);
        axle.position.set(0, L.axleY, az);
        chassisGroup.add(axle);

        const bolster = makeMesh(`axle_bolster_${tag}`, bolsterGeo, matDarkTimber);
        bolster.position.set(0, L.axleY + 0.18 * S, az);
        chassisGroup.add(bolster);
    }
    axleGeo.dispose();
    bolsterGeo.dispose();

    const rTireOuter = L.rWheel;
    const rTireInner = L.rWheel * 0.87;
    const wheelDiscGeo = makeLatheProfile([
        [0, -L.wheelW * 0.46],
        [rTireInner, -L.wheelW * 0.46],
        [rTireInner, L.wheelW * 0.46],
        [0, L.wheelW * 0.46]
    ], lodSeg(18, 12));
    wheelDiscGeo.rotateZ(-Math.PI * 0.5);

    const tireRimGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5],
        [rTireOuter * 0.96, -L.wheelW * 0.5],
        [rTireOuter, -L.wheelW * 0.42],
        [rTireOuter, L.wheelW * 0.42],
        [rTireOuter * 0.96, L.wheelW * 0.5],
        [rTireInner * 0.96, L.wheelW * 0.5],
        [rTireInner * 0.96, -L.wheelW * 0.5],
        [0, -L.wheelW * 0.5]
    ], lodSeg(20, 14));
    tireRimGeo.rotateZ(-Math.PI * 0.5);

    const rHub = L.rWheel * 0.30;
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.62],
        [rHub, -L.wheelW * 0.62],
        [rHub * 1.08, -L.wheelW * 0.48],
        [rHub * 1.08, L.wheelW * 0.48],
        [rHub, L.wheelW * 0.62],
        [0, L.wheelW * 0.62]
    ], lodSeg(14, 10));
    hubGeo.rotateZ(-Math.PI * 0.5);

    const spokeGeo = makeRoundedBox(L.wheelW * 0.22, L.rWheel * 1.66, 0.11 * S, 0.02 * S, 1, 2.5);
    for (const [wTag, sx, sz] of [
        ['fl', 1, L.wheelFrontZ],
        ['fr', -1, L.wheelFrontZ],
        ['rl', 1, L.wheelRearZ],
        ['rr', -1, L.wheelRearZ]
    ]) {
        const wGroup = new THREE.Group();
        wGroup.name = `siege_wheel_${wTag}`;
        wGroup.position.set(sx * L.wheelX, L.axleY, sz);

        const disc = markNamedPart(makeMesh(`wheel_disc_${wTag}`, wheelDiscGeo, matWheelWood));
        const rim = makeMesh(`wheel_rim_${wTag}`, tireRimGeo, matWheelIron);
        const hub = makeMesh(`wheel_hub_${wTag}`, hubGeo, matWheelIron);
        wGroup.add(disc, rim, hub);

        for (let sp = 0; sp < 4; sp++) {
            const spMesh = makeMesh(`wheel_brace_${wTag}_${sp}`, spokeGeo, matWheelIron);
            spMesh.position.x = sx * (L.wheelW * 0.42);
            spMesh.rotation.x = (sp * Math.PI) / 4;
            wGroup.add(spMesh);
        }
        chassisGroup.add(wGroup);
    }
    wheelDiscGeo.dispose();
    tireRimGeo.dispose();
    hubGeo.dispose();
    spokeGeo.dispose();

    // ---- 2. Tapered Multi-Tier Armored Tower Shaft ----
    const shaftGroup = new THREE.Group();
    shaftGroup.name = 'tower_shaft_assembly';
    animGroup.add(shaftGroup);

    const slitFrameGeo = makeRecessedPanel(0.32 * S, 0.72 * S, 0.16 * S, 0.06 * S, 0.10 * S, 0.015 * S);
    const slitGlowGeo = makeRoundedBox(0.14 * S, 0.52 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const rivetGeo = makeRoundedBox(0.07 * S, 0.07 * S, 0.06 * S, 0.018 * S, 1, 2.5);

    for (let t = 0; t < L.tiers; t++) {
        const scaleT = 1 - t * L.taperStep;
        const wT = L.towerBotW * scaleT;
        const dT = L.towerBotD * scaleT;
        const yBot = L.deckTopY + t * L.tierH - 0.03 * S;
        const yMid = yBot + L.tierH * 0.5;
        const tierMat = t % 2 === 0 ? matOak : matHide;

        const core = markNamedPart(makeMesh(
            `tower_tier_${t + 1}_body`,
            makeRoundedBox(wT, L.tierH + 0.04 * S, dT, 0.05 * S, 2, 2.45, 0.94),
            tierMat
        ));
        core.position.set(0, yMid, 0);
        shaftGroup.add(core);

        const belt = makeMesh(
            `tower_tier_${t + 1}_belt`,
            bakeConvexEdgeHighlight(makeRoundedBox(wT + 0.20 * S, 0.18 * S, dT + 0.20 * S, 0.035 * S, 2, 2.5)),
            matDarkTimber
        );
        belt.position.set(0, yBot + L.tierH - 0.04 * S, 0);
        shaftGroup.add(belt);

        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.tierH + 0.06 * S, 0.20 * S, 0.03 * S, 1, 2.55));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = makeMesh(`tier_${t + 1}_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDarkTimber);
                post.position.set(sx * (wT * 0.47), yMid, sz * (dT * 0.47));
                shaftGroup.add(post);

                const cornerClamp = makeMesh(`tier_${t + 1}_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
                cornerClamp.scale.set(3.4, 2.2, 3.4);
                cornerClamp.position.set(sx * (wT * 0.49), yBot + L.tierH - 0.04 * S, sz * (dT * 0.49));
                shaftGroup.add(cornerClamp);
            }
        }
        postGeo.dispose();

        // Front armored oak-and-iron mantlet planks (+Z face)
        const frontZ = dT * 0.5 * 0.97 + 0.04 * S;
        const plankH = L.tierH * 0.26;
        const plankGeo = makeRoundedBox(wT * 0.84, plankH, 0.08 * S, 0.02 * S, 1, 2.5);
        for (let pk = 0; pk < 3; pk++) {
            const py = yBot + 0.28 * S + pk * (L.tierH * 0.30);
            const plank = makeMesh(`tier_${t + 1}_front_plank_${pk + 1}`, plankGeo, matOak);
            plank.position.set(0, py, frontZ + pk * 0.008 * S);
            plank.rotation.z = (rand() - 0.5) * 0.018;
            shaftGroup.add(plank);
        }
        plankGeo.dispose();

        // Twin vertical iron reinforcement straps on +Z face
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.tierH * 0.88, 0.06 * S, 0.015 * S, 1, 2.6));
        for (const sx of [-1, 1]) {
            const strap = makeMesh(`tier_${t + 1}_front_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
            strap.position.set(sx * wT * 0.28, yMid, frontZ + 0.055 * S);
            shaftGroup.add(strap);
        }
        strapGeo.dispose();

        // Front & side recessed arrow slits with warm lantern glow
        const slitFront = makeMesh(`tier_${t + 1}_arrow_slit_f`, slitFrameGeo, matDarkTimber);
        slitFront.position.set(0, yMid + 0.08 * S, frontZ + 0.05 * S);
        const slitFrontGlow = makeMesh(`tier_${t + 1}_slit_glow_f`, slitGlowGeo, matEmber, false);
        slitFrontGlow.position.set(0, yMid + 0.08 * S, frontZ + 0.085 * S);
        shaftGroup.add(slitFront, slitFrontGlow);

        for (const sx of [-1, 1]) {
            const sideX = sx * (wT * 0.5 * 0.97 + 0.03 * S);
            const sFrame = makeMesh(`tier_${t + 1}_slit_${sx > 0 ? 'l' : 'r'}`, slitFrameGeo, matDarkTimber);
            sFrame.position.set(sideX, yMid + 0.05 * S, 0);
            sFrame.rotation.y = sx * Math.PI * 0.5;
            const sGlow = makeMesh(`tier_${t + 1}_slit_glow_${sx > 0 ? 'l' : 'r'}`, slitGlowGeo, matEmber, false);
            sGlow.position.set(sideX + sx * 0.035 * S, yMid + 0.05 * S, 0);
            sGlow.rotation.y = sx * Math.PI * 0.5;
            shaftGroup.add(sFrame, sGlow);

            // Side X-bracing timber struts
            const bx = sx * (wT * 0.48 + 0.02 * S);
            makeStrutBetween(
                `tier_${t + 1}_brace_a_${sx > 0 ? 'l' : 'r'}`,
                [bx, yBot + 0.14 * S, -dT * 0.42],
                [bx, yBot + L.tierH - 0.18 * S, dT * 0.42],
                0.055 * S,
                matDarkTimber,
                { parent: shaftGroup, embed: 0.02 * S }
            );
            makeStrutBetween(
                `tier_${t + 1}_brace_b_${sx > 0 ? 'l' : 'r'}`,
                [bx, yBot + 0.14 * S, dT * 0.42],
                [bx, yBot + L.tierH - 0.18 * S, -dT * 0.42],
                0.055 * S,
                matDarkTimber,
                { parent: shaftGroup, embed: 0.02 * S }
            );
        }

        // Rear (-Z) timber cross-bracing on upper tiers; recessed entry portal on ground tier
        const rearZ = -(dT * 0.5 * 0.97 + 0.03 * S);
        if (t === 0) {
            const rearDoor = markNamedPart(makeMesh(
                'tower_rear_entry_arch',
                makeRecessedPanel(1.06 * S, 1.38 * S, 0.24 * S, 0.11 * S, 0.18 * S, 0.02 * S),
                matDarkTimber
            ));
            rearDoor.position.set(0, yBot + 0.72 * S, rearZ - 0.04 * S);
            rearDoor.rotation.y = Math.PI;
            shaftGroup.add(rearDoor);
        } else {
            makeStrutBetween(
                `tier_${t + 1}_rear_brace_l`,
                [-wT * 0.40, yBot + 0.14 * S, rearZ - 0.02 * S],
                [wT * 0.40, yBot + L.tierH - 0.16 * S, rearZ - 0.02 * S],
                0.055 * S,
                matDarkTimber,
                { parent: shaftGroup, embed: 0.02 * S }
            );
            makeStrutBetween(
                `tier_${t + 1}_rear_brace_r`,
                [wT * 0.40, yBot + 0.14 * S, rearZ - 0.02 * S],
                [-wT * 0.40, yBot + L.tierH - 0.16 * S, rearZ - 0.02 * S],
                0.055 * S,
                matDarkTimber,
                { parent: shaftGroup, embed: 0.02 * S }
            );
        }
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();
    rivetGeo.dispose();

    // ---- 3. Rear External Assault Ladder (Back-3/4 Detail & Asymmetry) ----
    const ladderX = -L.topTierW * 0.24;
    const ladderBotZ = -(L.towerBotD * 0.5 + 0.18 * S);
    const ladderTopZ = -(L.topTierD * 0.5 + 0.18 * S);
    const ladderRailSpan = 0.44 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `rear_ladder_rail_${sx > 0 ? 'l' : 'r'}`,
            [ladderX + sx * ladderRailSpan * 0.5, L.deckTopY - 0.04 * S, ladderBotZ],
            [ladderX + sx * ladderRailSpan * 0.5, L.topY + 0.10 * S, ladderTopZ],
            0.042 * S,
            matOak,
            { parent: shaftGroup, embed: 0.02 * S }
        );
    }
    const rungCount = L.tiers * 4;
    for (let rg = 1; rg <= rungCount; rg++) {
        const u = rg / (rungCount + 1);
        const ry = L.deckTopY + u * L.shaftH;
        const rz = ladderBotZ + u * (ladderTopZ - ladderBotZ);
        makeStrutBetween(
            `rear_ladder_rung_${rg}`,
            [ladderX - ladderRailSpan * 0.5, ry, rz],
            [ladderX + ladderRailSpan * 0.5, ry, rz],
            0.024 * S,
            matDarkTimber,
            { parent: shaftGroup, embed: 0.02 * S }
        );
    }

    // ---- 4. Top Overhanging Battlement Hoarding, Merlons & Shelter Canopy ----
    const crownGroup = new THREE.Group();
    crownGroup.name = 'battlement_crown';
    animGroup.add(crownGroup);

    const crownDeck = markNamedPart(makeMesh(
        'battlement_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownDeckH, L.crownD, 0.04 * S, 2, 2.5)),
        matDarkTimber
    ));
    crownDeck.position.set(0, L.topY + L.crownDeckH * 0.5 - 0.02 * S, 0);
    crownGroup.add(crownDeck);

    // Corbel support brackets under overhanging battlement deck
    for (const sx of [-1, 1]) {
        for (const sz of [-0.32, 0.32]) {
            makeStrutBetween(
                `crown_corbel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.topTierW * 0.45), L.topY - 0.46 * S, sz * L.topTierD],
                [sx * (L.crownW * 0.46), L.topY + 0.04 * S, sz * L.crownD],
                0.065 * S,
                matDarkTimber,
                { parent: crownGroup, embed: 0.03 * S }
            );
        }
    }

    const deckSurfaceY = L.topY + L.crownDeckH - 0.02 * S;
    const paraWallH = L.parapetH * 0.58;
    const paraThick = 0.16 * S;

    // Left, Right & Rear parapet walls (Front +Z stays open for drawbridge)
    const sideParaGeo = makeRoundedBox(paraThick, paraWallH, L.crownD - 0.04 * S, 0.025 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const sp = makeMesh(`parapet_side_${sx > 0 ? 'l' : 'r'}`, sideParaGeo, matOak);
        sp.position.set(sx * (L.crownW * 0.5 - paraThick * 0.5), deckSurfaceY + paraWallH * 0.5 - 0.02 * S, 0);
        crownGroup.add(sp);
    }
    sideParaGeo.dispose();

    const rearPara = makeMesh(
        'parapet_rear',
        makeRoundedBox(L.crownW - paraThick * 1.9, paraWallH, paraThick, 0.025 * S, 2, 2.5),
        matOak
    );
    rearPara.position.set(0, deckSurfaceY + paraWallH * 0.5 - 0.02 * S, -(L.crownD * 0.5 - paraThick * 0.5));
    crownGroup.add(rearPara);

    // Chunky iron-capped merlons around side & rear battlements
    const merlonH = L.parapetH * 0.46;
    const merlonSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(paraThick + 0.03 * S, merlonH, 0.54 * S, 0.025 * S, 2, 2.5));
    const merlonRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, merlonH, paraThick + 0.03 * S, 0.025 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const mz of [-L.crownD * 0.34, 0, L.crownD * 0.34]) {
            const m = makeMesh(`merlon_side_${sx > 0 ? 'l' : 'r'}_${Math.round((mz + 5) * 10)}`, merlonSideGeo, matDarkTimber);
            m.position.set(sx * (L.crownW * 0.5 - paraThick * 0.5), deckSurfaceY + paraWallH + merlonH * 0.46, mz);
            crownGroup.add(m);
        }
    }
    for (const mx of [-L.crownW * 0.28, L.crownW * 0.28]) {
        const m = makeMesh(`merlon_rear_${mx > 0 ? 'l' : 'r'}`, merlonRearGeo, matDarkTimber);
        m.position.set(mx, deckSurfaceY + paraWallH + merlonH * 0.46, -(L.crownD * 0.5 - paraThick * 0.5));
        crownGroup.add(m);
    }
    merlonSideGeo.dispose();
    merlonRearGeo.dispose();

    // Shelter canopy over rear 62% of top deck (leaves front drawbridge bay open)
    const canopyPostH = 1.48 * S;
    const canopyFrontZ = L.crownD * 0.14;
    const canopyRearZ = -(L.crownD * 0.44);
    const canopyCenterZ = (canopyFrontZ + canopyRearZ) * 0.5;
    const canopyD = (canopyFrontZ - canopyRearZ) + 0.72 * S;
    const canopyW = L.crownW + 0.42 * S;
    const roofBaseY = deckSurfaceY + canopyPostH - 0.06 * S;
    const roofPitchH = 0.88 * S;

    const cPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, canopyPostH, 0.16 * S, 0.025 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const [tag, pz] of [['f', canopyFrontZ], ['r', canopyRearZ]]) {
            const cp = makeMesh(`canopy_post_${sx > 0 ? 'l' : 'r'}_${tag}`, cPostGeo, matDarkTimber);
            cp.position.set(sx * (L.crownW * 0.42), deckSurfaceY + canopyPostH * 0.5 - 0.02 * S, pz);
            crownGroup.add(cp);
        }
    }
    cPostGeo.dispose();

    const canopyRoof = markNamedPart(makeMesh(
        'battlement_shelter_roof',
        makeFlaredRoof(canopyW, roofPitchH, canopyD, 0.14 * S, 0.08 * S, { ridgeAxis: 'x' }),
        matRoof
    ));
    canopyRoof.position.set(0, roofBaseY, canopyCenterZ);
    crownGroup.add(canopyRoof);

    const ridgeBeam = makeMesh(
        'battlement_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(canopyW + 0.12 * S, 0.16 * S, 0.18 * S, 0.03 * S, 2, 2.5)),
        matDarkTimber
    );
    ridgeBeam.position.set(0, roofBaseY + roofPitchH + 0.04 * S, canopyCenterZ);
    crownGroup.add(ridgeBeam);

    // Top deck drawbridge windlass winch drum
    const winchY = deckSurfaceY + 0.62 * S;
    const winchZ = L.crownD * 0.24;
    const rWinch = 0.14 * S;
    const winchLen = L.bridgeW * 0.86;
    const winchGeo = makeLatheProfile([
        [0, -winchLen * 0.5],
        [rWinch * 1.45, -winchLen * 0.5],
        [rWinch * 1.45, -winchLen * 0.42],
        [rWinch, -winchLen * 0.40],
        [rWinch, winchLen * 0.40],
        [rWinch * 1.45, winchLen * 0.42],
        [rWinch * 1.45, winchLen * 0.5],
        [0, winchLen * 0.5]
    ], lodSeg(14, 10));
    winchGeo.rotateZ(-Math.PI * 0.5);
    const winchDrum = markNamedPart(makeMesh('drawbridge_winch_drum', winchGeo, matIron));
    winchDrum.position.set(0, winchY, winchZ);
    crownGroup.add(winchDrum);
    winchGeo.dispose();

    // ---- 5. Articulated Front Assault Drawbridge (Zeroed Pivot + Offset Sink) ----
    const drawbridgePivot = mountPivotAtLocal(
        'drawbridge_pivot',
        animGroup,
        [0, deckSurfaceY + 0.06 * S, L.crownD * 0.5 - 0.02 * S],
        {
            role: 'drawbridge_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [0, 92] },
            defaultOpenRatio: bridgeOpen
        }
    );
    const openRad = bridgeOpen * (Math.PI * 0.49);
    const drawbridgeHost = makeOffsetGroup(drawbridgePivot, 'drawbridge_open_offset', {
        rot: [openRad, 0, 0]
    });

    const bridgeSlab = markNamedPart(makeMesh(
        'assault_drawbridge_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeLen, L.bridgeThick, 0.03 * S, 2, 2.45)),
        matOak
    ));
    bridgeSlab.position.set(0, L.bridgeLen * 0.5, 0);
    drawbridgeHost.add(bridgeSlab);

    const bStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.06 * S, 0.14 * S, L.bridgeThick + 0.05 * S, 0.02 * S, 1, 2.6));
    for (const frac of [0.16, 0.50, 0.84]) {
        const bs = makeMesh(`drawbridge_strap_${Math.round(frac * 100)}`, bStrapGeo, matIron);
        bs.position.set(0, L.bridgeLen * frac, 0);
        drawbridgeHost.add(bs);
    }
    bStrapGeo.dispose();

    // Iron wall-grappling spikes at top tip of drawbridge
    const rSpike = 0.045 * S;
    const spikeGeo = makeLatheProfile([
        [0, 0],
        [rSpike, 0.02 * S],
        [rSpike * 0.65, 0.18 * S],
        [0, 0.34 * S]
    ], lodSeg(8, 6));
    for (let sp = 0; sp < 4; sp++) {
        const sxPos = -L.bridgeW * 0.36 + (sp / 3) * (L.bridgeW * 0.72);
        const spike = makeMesh(`drawbridge_spike_${sp + 1}`, spikeGeo, matIron);
        spike.position.set(sxPos, L.bridgeLen - 0.02 * S, 0);
        drawbridgeHost.add(spike);
    }
    spikeGeo.dispose();

    // Twin iron hinge barrels at drawbridge pivot axis
    const hingeGeo = makeRoundedBox(0.24 * S, 0.18 * S, 0.22 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const hMesh = makeMesh(`drawbridge_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matIron);
        hMesh.position.set(sx * (L.bridgeW * 0.36), 0.04 * S, 0);
        drawbridgeHost.add(hMesh);
    }
    hingeGeo.dispose();

    // 512px Medieval Heraldry Crest on Drawbridge Outer Shield Face (+Z)
    const heraldryMat = makeCanvasDecal('mat_siege_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.banner,
            primaryColor: pal.brass,
            accentColor: pal.darkTimber
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('drawbridge_heraldry_crest', bridgeSlab, heraldryMat, [L.bridgeW * 0.62, L.bridgeW * 0.62], {
        face: '+z',
        surfaceOffset: 0.008 * S,
        parent: drawbridgeHost
    });

    // ---- 6. Optional Structure Assembly: Battering Ram, War Banner & Side Brazier ----
    if (hasBatteringRamAndBanner) {
        // 6A. Suspended Iron-Headed Battering Ram beneath undercarriage
        const ramLen = L.chassisD * 1.12;
        const rRam = 0.20 * S;
        const ramGeo = makeLatheProfile([
            [0, -ramLen * 0.46],
            [rRam * 0.88, -ramLen * 0.46],
            [rRam, -ramLen * 0.38],
            [rRam * 1.06, ramLen * 0.34],
            [rRam * 1.24, ramLen * 0.40],
            [rRam * 1.12, ramLen * 0.50],
            [rRam * 0.52, ramLen * 0.54],
            [0, ramLen * 0.54]
        ], lodSeg(14, 10));
        ramGeo.rotateX(Math.PI * 0.5);
        const ramLog = markNamedPart(makeMesh('battering_ram_log', ramGeo, matDarkTimber));
        ramLog.position.set(0, L.axleY * 0.62, 0.18 * S);
        chassisGroup.add(ramLog);
        ramGeo.dispose();

        const ramHeadGeo = makeLatheProfile([
            [0, 0],
            [rRam * 1.28, 0.02 * S],
            [rRam * 1.32, 0.24 * S],
            [rRam * 0.92, 0.42 * S],
            [0, 0.48 * S]
        ], lodSeg(14, 10));
        ramHeadGeo.rotateX(Math.PI * 0.5);
        const ramCap = markNamedPart(makeMesh('battering_ram_iron_head', ramHeadGeo, matIron));
        ramCap.position.set(0, L.axleY * 0.62, 0.18 * S + ramLen * 0.36);
        chassisGroup.add(ramCap);
        ramHeadGeo.dispose();

        for (const [czTag, cz] of [['f', L.chassisD * 0.20], ['r', -L.chassisD * 0.18]]) {
            for (const sx of [-1, 1]) {
                makeStrutBetween(
                    `ram_chain_${czTag}_${sx > 0 ? 'l' : 'r'}`,
                    [sx * 0.46 * S, L.deckBaseY + 0.04 * S, cz],
                    [sx * (rRam * 0.85), L.axleY * 0.62 + rRam * 0.55, cz + 0.12 * S],
                    0.022 * S,
                    matIron,
                    { parent: chassisGroup, embed: 0.02 * S }
                );
            }
        }

        // 6B. Asymmetric Tall War Flagpole + Skinned Fluttering Banner (+X, -Z corner)
        const poleX = L.crownW * 0.44;
        const poleZ = -(L.crownD * 0.42);
        const poleH = 2.65 * S;
        const poleBaseY = deckSurfaceY + L.parapetH * 0.5;
        const rPole = 0.048 * S;
        const poleGeo = makeLatheProfile([
            [0, 0],
            [rPole * 1.25, 0],
            [rPole, poleH * 0.92],
            [rPole * 1.6, poleH * 0.95],
            [0, poleH + 0.24 * S]
        ], lodSeg(10, 8));
        const flagPole = markNamedPart(makeMesh('war_banner_pole', poleGeo, matBrass));
        flagPole.position.set(poleX, poleBaseY, poleZ);
        crownGroup.add(flagPole);
        poleGeo.dispose();

        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [poleX, poleBaseY + poleH * 0.78, poleZ], {
            role: 'banner_root',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-35, 35] }
        });
        const flagSheetGeo = makeSubdividedSheet(1.38 * S, 0.72 * S, 0.018 * S, {
            segX: 10,
            segY: 4,
            topWidthRatio: 1.0,
            bottomWidthRatio: 0.86,
            curveZ: 0.14 * S,
            pleatAmp: 0.03 * S,
            pleatCount: 2,
            centered: false
        });
        flagSheetGeo.translate(0.69 * S, -0.36 * S, 0);
        const flagRig = bindAutoSkinByAxis('war_banner_cloth', flagSheetGeo, matBanner, {
            boneCount: 3,
            bonePrefix: 'flag',
            axis: 'x',
            pinRoot: true,
            parent: flagPivot,
            ignoreGroundAlign: true
        });
        if (flagRig && flagRig.mesh) {
            flagRig.mesh.receiveShadow = false;
            markNamedPart(flagRig.mesh);
        }

        // 6C. Asymmetric Hanging Iron Fire Brazier (-X front-top crane)
        const brazX = -(L.crownW * 0.5 + 0.52 * S);
        const brazY = deckSurfaceY + 0.92 * S;
        const brazZ = L.crownD * 0.22;
        makeStrutBetween(
            'brazier_crane_arm',
            [-(L.crownW * 0.44), brazY + 0.48 * S, brazZ],
            [brazX - 0.04 * S, brazY + 0.48 * S, brazZ],
            0.034 * S,
            matIron,
            { parent: crownGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            'brazier_crane_brace',
            [-(L.crownW * 0.46), brazY + 0.06 * S, brazZ],
            [brazX + 0.16 * S, brazY + 0.48 * S, brazZ],
            0.026 * S,
            matIron,
            { parent: crownGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            'brazier_hang_chain',
            [brazX, brazY + 0.48 * S, brazZ],
            [brazX, brazY + 0.12 * S, brazZ],
            0.016 * S,
            matIron,
            { parent: crownGroup, embed: 0.02 * S }
        );

        const rBraz = 0.24 * S;
        const brazGeo = makeLatheProfile([
            [0, -0.18 * S],
            [rBraz * 0.55, -0.16 * S],
            [rBraz, 0.12 * S],
            [rBraz * 1.12, 0.16 * S],
            [rBraz * 0.88, 0.16 * S],
            [rBraz * 0.48, -0.08 * S],
            [0, -0.08 * S]
        ], lodSeg(12, 8));
        const brazBowl = markNamedPart(makeMesh('siege_fire_brazier', brazGeo, matIron));
        brazBowl.position.set(brazX, brazY, brazZ);
        crownGroup.add(brazBowl);
        brazGeo.dispose();

        const emberCoal = makeMesh(
            'brazier_embers',
            makeRoundedBox(rBraz * 1.25, 0.16 * S, rBraz * 1.25, 0.06 * S, 2, 2.2),
            matEmber,
            false
        );
        emberCoal.position.set(brazX, brazY + 0.10 * S, brazZ);
        crownGroup.add(emberCoal);
    }

    // ---- 7. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, 0, L.chassisD * 0.5 + 0.35 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, roofBaseY + roofPitchH + 0.14 * S, canopyCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('mount_point_1', animGroup, [0, deckSurfaceY + 0.02 * S, L.crownD * 0.18], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(chassisGroup, {
        name: 'col_siege_chassis',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addAutoCollider([shaftGroup, crownGroup], {
        name: 'col_siege_tower_body',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addCollider({
        name: 'col_siege_drawbridge',
        type: 'box',
        parentNode: drawbridgeHost,
        center: [0, L.bridgeLen * 0.5, 0],
        halfExtents: [L.bridgeW * 0.5, L.bridgeLen * 0.5, L.bridgeThick * 0.5],
        layer: 'architecture'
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