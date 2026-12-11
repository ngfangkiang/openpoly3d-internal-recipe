// Asset: siege_ram_cart | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Kinematic Tree
// Features: 4-wheel iron-shod timber undercarriage, swinging ram-head battering log, pitched armored roof, night braziers

export const meta = {
    id: 'siege_ram_cart',
    name: 'Siege Ram Cart',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.45,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'swinging_ram', 'siege_engine'],
    sceneTags: ['siege', 'medieval', 'battering_ram', 'cart', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'iron_oak',
            options: ['iron_oak', 'crimson_bastion', 'obsidian_siege']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.80, min: 3.40, max: 4.30, step: 0.15 },
        hasRoofPlating: { type: 'boolean', group: 'structure', default: true },
        ramSwing: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iron Oak Siege',
            values: { colorway: 'iron_oak', accentColor: '', chassisLength: 3.80, hasRoofPlating: true, ramSwing: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Timber Ram',
            values: { colorway: 'iron_oak', accentColor: '', chassisLength: 3.40, hasRoofPlating: false, ramSwing: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Bastion Heavy Strike',
            values: { colorway: 'crimson_bastion', accentColor: '', chassisLength: 4.30, hasRoofPlating: true, ramSwing: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Assault Braziers',
            values: { colorway: 'obsidian_siege', accentColor: '#FF9E2C', chassisLength: 3.95, hasRoofPlating: true, ramSwing: -0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unplated Vanguard',
            values: { colorway: 'crimson_bastion', accentColor: '#FF3B6B', chassisLength: 4.10, hasRoofPlating: false, ramSwing: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'medieval_trebuchet_cart',
        'ironbound_siege_tower',
        'castle_gatehouse_wall',
        'medieval_timber_bridge'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_oak', 'crimson_bastion', 'obsidian_siege'], 'iron_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.40, 4.30, 3.80);
    const hasRoofPlating = options.hasRoofPlating !== undefined ? Boolean(options.hasRoofPlating) : true;
    const ramSwing = clamp(options.ramSwing, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofPlating, ramSwing, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft',
        rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        iron_oak: {
            wood: '#8F5E36',
            darkWood: '#5A381E',
            iron: '#3A414A',
            brass: '#D4A24C',
            banner: '#C93B4B',
            ember: '#FF9E2C'
        },
        crimson_bastion: {
            wood: '#7C4B2A',
            darkWood: '#4A2B18',
            iron: '#454C56',
            brass: '#E0B25B',
            banner: '#A82638',
            ember: '#FF7B29'
        },
        obsidian_siege: {
            wood: '#5E4634',
            darkWood: '#382A20',
            iron: '#2A3038',
            brass: '#C49142',
            banner: '#2F6FD6',
            ember: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_oak;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        deckW: 1.66 * S,
        deckH: 0.16 * S,
        rWheel: 0.48 * S,
        tireW: 0.24 * S,
        rHub: 0.13 * S,
        rSpoke: 0.036 * S,
        trackHalfW: 1.02 * S,
        frontAxleZ: chassisLength * 0.30 * S,
        rearAxleZ: -chassisLength * 0.30 * S,
        deckY: 0.56 * S,
        eaveY: 1.72 * S,
        ridgeY: 2.48 * S,
        roofOverhangX: 0.18 * S,
        roofOverhangZ: 0.16 * S,
        ramPivotY: 2.18 * S,
        ramCenterY: 1.12 * S,
        ramLen: chassisLength * 1.08 * S,
        rRam: 0.21 * S,
        postW: 0.13 * S
    });

    const matWood = makeMat('mat_siege_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_siege_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.84, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
    });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBanner = makeMat('mat_siege_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matRope = makeMat('mat_siege_rope', 'secondary_trim', {
        color: '#B89B6A', roughness: 0.90, metalness: 0.0, microKind: 'woven_basket'
    });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood', aoAxis: 'radial_x'
    });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const heraldryDecal = makeCanvasDecal('decal_siege_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.banner,
            primaryColor: pal.brass,
            accentColor: '#EEF5FB',
            transparentBg: false
        });
        ctx.strokeStyle = '#2B2F36';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_oak;
        const ex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_siege_dark_wood) matByName.mat_siege_dark_wood.color.set(p.darkWood);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
        if (matByName.mat_siege_banner) matByName.mat_siege_banner.color.set(p.banner);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(ex);
            setDayEmissive(matByName.mat_siege_ember, ex, 0.25);
            setNightEmissive(matByName.mat_siege_ember, ex, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    // 1. Undercarriage: Heavy Oak Sill Beams, Cross-Bearers & Planked Crew Deck
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.deckH, L.length, 0.022 * S, 2, 2.35));
    for (const sgn of [-1, 1]) {
        const sill = makeMesh(`chassis_sill_${sgn > 0 ? 'l' : 'r'}`, sillGeo, matDarkWood);
        sill.position.set(sgn * (L.deckW * 0.5 - 0.09 * S), L.deckY, 0);
        chassisPivot.add(sill);
    }
    sillGeo.dispose();

    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.08 * S, 0.13 * S, 0.16 * S, 0.018 * S, 2, 2.35));
    const crossZs = [L.length * 0.45, L.frontAxleZ, L.rearAxleZ, -L.length * 0.45];
    for (const [idx, zPos] of crossZs.entries()) {
        const cross = makeMesh(`chassis_crossbeam_${idx + 1}`, crossGeo, matDarkWood);
        cross.position.set(0, L.deckY - 0.03 * S, zPos);
        chassisPivot.add(cross);
    }
    crossGeo.dispose();

    const plankCount = 7;
    const plankW = (L.deckW - 0.26 * S) / plankCount;
    for (let i = 0; i < plankCount; i++) {
        const px = -((plankCount - 1) * 0.5) * plankW + i * plankW;
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW - 0.014 * S, 0.055 * S, L.length - 0.14 * S, 0.010 * S, 1, 2.4));
        const plank = makeMesh(`deck_plank_${i + 1}`, pGeo, i % 2 === 0 ? matWood : matDarkWood);
        plank.position.set(px, L.deckY + L.deckH * 0.5 + 0.018 * S, 0);
        plank.rotation.z = (rand() - 0.5) * 0.014;
        chassisPivot.add(plank);
        pGeo.dispose();
    }

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.14 * S, 0.17 * S, 0.16 * S, 0.024 * S, 2, 2.4));
    const frontBumper = markNamedPart(makeMesh('front_iron_bumper', bumperGeo, matIron));
    frontBumper.position.set(0, L.deckY + 0.01 * S, L.length * 0.5 + 0.04 * S);
    chassisPivot.add(frontBumper);
    bumperGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.065 * S, 0.018 * S, 6, 12);
    for (const sgn of [-1, 1]) {
        const ring = makeMesh(`front_tow_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matBrass);
        ring.position.set(sgn * 0.52 * S, L.deckY, L.length * 0.5 + 0.13 * S);
        ring.rotation.x = Math.PI * 0.35;
        chassisPivot.add(ring);
    }
    ringGeo.dispose();

    // 2. Superstructure Timber Frame, Side Bulwarks & Knee Braces
    const postH = L.eaveY - L.deckY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.018 * S, 2, 2.35));
    const postZs = [L.length * 0.42, 0.02 * S, -L.length * 0.40];
    const postX = L.deckW * 0.5 - 0.08 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [i, zPos] of postZs.entries()) {
            const post = makeMesh(`frame_post_${tag}_${i + 1}`, postGeo, matDarkWood);
            post.position.set(sgn * postX, L.deckY + postH * 0.5, zPos);
            chassisPivot.add(post);
        }
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.14 * S, L.length + L.roofOverhangZ * 1.4, 0.020 * S, 2, 2.35));
        const plate = makeMesh(`eave_plate_${tag}`, plateGeo, matDarkWood);
        plate.position.set(sgn * postX, L.eaveY, 0);
        chassisPivot.add(plate);
        plateGeo.dispose();

        const bulwarkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.54 * S, L.length * 0.84, 0.016 * S, 2, 2.35));
        const bulwark = makeMesh(`side_bulwark_${tag}`, bulwarkGeo, matWood);
        bulwark.position.set(sgn * (postX + 0.02 * S), L.deckY + 0.34 * S, 0.01 * S);
        chassisPivot.add(bulwark);
        bulwarkGeo.dispose();

        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.075 * S, L.length * 0.86, 0.008 * S, 1, 2.4));
        const band = makeMesh(`bulwark_iron_band_${tag}`, bandGeo, matIron);
        band.position.set(sgn * (postX + 0.068 * S), L.deckY + 0.46 * S, 0.01 * S);
        chassisPivot.add(band);
        bandGeo.dispose();

        makeStrutBetween(`knee_brace_f_${tag}`, [sgn * postX, L.eaveY - 0.42 * S, postZs[0]], [sgn * postX, L.eaveY - 0.04 * S, postZs[0] - 0.42 * S], 0.048 * S, matDarkWood, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`knee_brace_r_${tag}`, [sgn * postX, L.eaveY - 0.42 * S, postZs[2]], [sgn * postX, L.eaveY - 0.04 * S, postZs[2] + 0.42 * S], 0.048 * S, matDarkWood, { embed: 0.03 * S, parent: chassisPivot });
    }
    postGeo.dispose();

    // Overhead Ram-Hanger Crossbeams & Central Ridge Timber
    const hangerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.92, 0.14 * S, 0.16 * S, 0.020 * S, 2, 2.35));
    for (const [idx, zPos] of [0.84 * S, -0.72 * S].entries()) {
        const hb = makeMesh(`ram_hanger_beam_${idx + 1}`, hangerBeamGeo, matDarkWood);
        hb.position.set(0, L.ramPivotY + 0.04 * S, zPos);
        chassisPivot.add(hb);
    }
    hangerBeamGeo.dispose();

    // 3. Steep Pitched A-Frame Protective Siege Roof + Optional Iron Armor Plating
    const roofRise = L.ridgeY - L.eaveY;
    const roofRun = L.deckW * 0.5 + L.roofOverhangX;
    const slopeLen = Math.hypot(roofRise, roofRun);
    const slopeAngle = Math.atan2(roofRise, roofRun);
    const roofDepth = L.length + L.roofOverhangZ * 2;
    const roofSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(slopeLen, 0.10 * S, roofDepth, 0.018 * S, 2, 2.35));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const slope = markNamedPart(makeMesh(`roof_slope_${tag}`, roofSlabGeo, matWood));
        slope.position.set(sgn * (roofRun * 0.5 - 0.02 * S), L.eaveY + roofRise * 0.5, 0);
        slope.rotation.z = -sgn * slopeAngle;
        chassisPivot.add(slope);

        if (hasRoofPlating) {
            const plateCount = 3;
            const plateZSpan = (roofDepth - 0.16 * S) / plateCount;
            for (let k = 0; k < plateCount; k++) {
                const pz = -((plateCount - 1) * 0.5) * plateZSpan + k * plateZSpan;
                const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(slopeLen * 0.92, 0.036 * S, plateZSpan - 0.04 * S, 0.010 * S, 1, 2.5));
                const plate = makeMesh(`roof_armor_plate_${tag}_${k + 1}`, pGeo, matIron);
                const nx = sgn * Math.sin(slopeAngle);
                const ny = Math.cos(slopeAngle);
                plate.position.set(
                    sgn * (roofRun * 0.5 - 0.02 * S) + nx * 0.068 * S,
                    L.eaveY + roofRise * 0.5 + ny * 0.068 * S,
                    pz
                );
                plate.rotation.z = -sgn * slopeAngle;
                chassisPivot.add(plate);
                pGeo.dispose();
            }

            const shieldGeo = makeBeveledExtrude([
                [-0.26 * S, -0.30 * S],
                [0.26 * S, -0.30 * S],
                [0.28 * S, 0.16 * S],
                [0.0, 0.34 * S],
                [-0.28 * S, 0.16 * S]
            ], 0.048 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 });
            for (const [si, sz] of [0.68 * S, -0.58 * S].entries()) {
                const shield = makeMesh(`flank_shield_${tag}_${si + 1}`, shieldGeo, si % 2 === 0 ? matIron : matBrass);
                shield.position.set(sgn * (postX + 0.105 * S), L.deckY + 0.62 * S, sz);
                chassisPivot.add(shield);
            }
            shieldGeo.dispose();
        }
    }
    roofSlabGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.18 * S, roofDepth + 0.10 * S, 0.030 * S, 2, 2.35));
    const ridgeBeam = markNamedPart(makeMesh('roof_ridge_beam', ridgeGeo, matIron));
    ridgeBeam.position.set(0, L.ridgeY + 0.04 * S, 0);
    chassisPivot.add(ridgeBeam);
    ridgeGeo.dispose();

    if (hasRoofPlating) {
        const crestPts = [
            [-roofDepth * 0.44, 0],
            [-roofDepth * 0.36, 0.15 * S],
            [-roofDepth * 0.22, 0.06 * S],
            [-roofDepth * 0.12, 0.18 * S],
            [0, 0.07 * S],
            [roofDepth * 0.12, 0.18 * S],
            [roofDepth * 0.22, 0.06 * S],
            [roofDepth * 0.36, 0.15 * S],
            [roofDepth * 0.44, 0]
        ];
        const crestGeo = makeBeveledExtrude(crestPts, 0.045 * S, 0.010 * S, { axis: 'x', bevelSegments: 2 });
        const crest = makeMesh('roof_spiked_crest', crestGeo, matBrass);
        crest.position.set(0, L.ridgeY + 0.11 * S, 0);
        chassisPivot.add(crest);
        crestGeo.dispose();
    }

    // Front Protective Gable Mantlet + Recessed Viewing Slit + Heraldry Decal
    const gablePts = [
        [-L.deckW * 0.48, 0],
        [L.deckW * 0.48, 0],
        [0, roofRise - 0.04 * S]
    ];
    const gableGeo = makeBeveledExtrude(gablePts, 0.11 * S, 0.016 * S, { axis: 'z', bevelSegments: 2 });
    const frontGable = markNamedPart(makeMesh('front_gable_mantlet', gableGeo, matWood));
    frontGable.position.set(0, L.eaveY - 0.04 * S, L.length * 0.46);
    chassisPivot.add(frontGable);

    const rearGable = makeMesh('rear_gable_beam', gableGeo, matDarkWood);
    rearGable.position.set(0, L.eaveY - 0.04 * S, -L.length * 0.44);
    chassisPivot.add(rearGable);
    gableGeo.dispose();

    const slitGeo = makeRecessedPanel(0.54 * S, 0.14 * S, 0.075 * S, 0.025 * S, 0.042 * S, 0.008 * S);
    const viewSlit = makeMesh('front_viewing_slit', slitGeo, matIron);
    viewSlit.position.set(0, L.eaveY + 0.12 * S, L.length * 0.46 + 0.065 * S);
    chassisPivot.add(viewSlit);
    slitGeo.dispose();

    const crestPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.36 * S, 0.04 * S, 0.012 * S, 2, 2.4));
    const crestPlaque = makeMesh('front_heraldry_plaque', crestPlaqueGeo, matIron);
    crestPlaque.position.set(0, L.eaveY + 0.42 * S, L.length * 0.46 + 0.06 * S);
    chassisPivot.add(crestPlaque);
    crestPlaqueGeo.dispose();
    mountSurfaceDecal('decal_front_crest', crestPlaque, heraldryDecal, [0.30 * S, 0.30 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Rear Hinged Operator Gate & Push Handles (Back-3/4 Polish)
    const rearGatePivot = markNamedPart(mountPivotAtLocal('rear_gate_pivot', chassisPivot, [0, L.deckY + 0.04 * S, -L.length * 0.48], {
        role: 'rear_gate', axes: ['x'], limitsDeg: { x: [-75, 10] }
    }));
    const rearGateOffset = makeOffsetGroup(rearGatePivot, 'rear_gate_offset', { rot: [-0.22, 0, 0] });
    const gateSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.84, 0.44 * S, 0.075 * S, 0.015 * S, 2, 2.35));
    const gateSlab = makeMesh('rear_gate_slab', gateSlabGeo, matWood);
    gateSlab.position.set(0, 0.22 * S, -0.02 * S);
    rearGateOffset.add(gateSlab);
    gateSlabGeo.dispose();

    const gateStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07 * S, 0.40 * S, 0.095 * S, 0.008 * S, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const strap = makeMesh(`rear_gate_hinge_${sgn > 0 ? 'l' : 'r'}`, gateStrapGeo, matIron);
        strap.position.set(sgn * 0.46 * S, 0.22 * S, -0.02 * S);
        rearGateOffset.add(strap);
    }
    gateStrapGeo.dispose();

    const pushHandleGeo = makeTaperedTube([[0, 0, 0], [0, 0.04 * S, -0.44 * S]], [0.036 * S, 0.030 * S], 6, 8);
    for (const sgn of [-1, 1]) {
        const handle = makeMesh(`rear_push_bar_${sgn > 0 ? 'l' : 'r'}`, pushHandleGeo, matDarkWood);
        handle.position.set(sgn * (L.deckW * 0.44), L.deckY + 0.28 * S, -L.length * 0.46);
        chassisPivot.add(handle);
    }
    pushHandleGeo.dispose();

    // Coiled Tow Rope on Rear Deck
    const coilGeo = new THREE.TorusGeometry(0.16 * S, 0.036 * S, 7, 16);
    coilGeo.rotateX(Math.PI * 0.5);
    const ropeCoil = makeMesh('rear_deck_rope_coil', coilGeo, matRope);
    ropeCoil.position.set(0.42 * S, L.deckY + L.deckH * 0.5 + 0.075 * S, -L.length * 0.28);
    chassisPivot.add(ropeCoil);
    coilGeo.dispose();

    // 4. Hero Swinging Battering Ram Assembly (Pendulum Pivot + Cast-Iron Ram Head)
    const ramSwingPivot = markNamedPart(mountPivotAtLocal('ram_swing_pivot', chassisPivot, [0, L.ramPivotY, 0.06 * S], {
        role: 'ram_pendulum',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-32, 32] }
    }));
    const ramSwingOffset = makeOffsetGroup(ramSwingPivot, 'ram_swing_offset', { rot: [-ramSwing * 0.42, 0, 0] });
    const ramLocalY = L.ramCenterY - L.ramPivotY;

    const ramProfile = [
        [0, -L.ramLen * 0.5],
        [L.rRam * 0.90, -L.ramLen * 0.5],
        [L.rRam * 0.95, -L.ramLen * 0.2],
        [L.rRam * 1.02, L.ramLen * 0.25],
        [L.rRam * 1.06, L.ramLen * 0.46],
        [0, L.ramLen * 0.46]
    ];
    const ramLogGeo = makeLatheProfile(ramProfile, 14);
    ramLogGeo.rotateX(Math.PI * 0.5);
    const ramLog = markNamedPart(makeMesh('battering_ram_log', ramLogGeo, matWood));
    ramLog.position.set(0, ramLocalY, 0.06 * S);
    ramSwingOffset.add(ramLog);
    ramLogGeo.dispose();

    // Iron Hoops & Suspension Chains
    const hoopGeo = new THREE.TorusGeometry(L.rRam * 1.04, 0.026 * S, 6, 16);
    const hoopZs = [-L.ramLen * 0.34, -0.72 * S, 0.78 * S, L.ramLen * 0.36];
    for (const [hi, hz] of hoopZs.entries()) {
        const hoop = makeMesh(`ram_iron_hoop_${hi + 1}`, hoopGeo, matIron);
        hoop.position.set(0, ramLocalY, hz + 0.06 * S);
        ramSwingOffset.add(hoop);
    }
    hoopGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(0.055 * S, 0.018 * S, 6, 12);
    for (const [ci, cz] of [0.78 * S, -0.72 * S].entries()) {
        for (const sgn of [-1, 1]) {
            const tag = `${ci + 1}_${sgn > 0 ? 'l' : 'r'}`;
            const topX = sgn * 0.34 * S;
            const botX = sgn * (L.rRam * 0.92);
            makeStrutBetween(`ram_chain_${tag}`, [topX, 0.02 * S, cz], [botX, ramLocalY + L.rRam * 0.42, cz + 0.04 * S], 0.024 * S, matIron, { embed: 0.025 * S, parent: ramSwingOffset });
            const shackle = makeMesh(`ram_shackle_${tag}`, shackleGeo, matBrass);
            shackle.position.set(topX, 0.0, cz);
            shackle.rotation.y = Math.PI * 0.5;
            ramSwingOffset.add(shackle);
        }
    }
    shackleGeo.dispose();

    // Cast-Iron Sculpted Ram's Head Cap at +Z Tip
    const headBaseZ = L.ramLen * 0.44 + 0.06 * S;
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rRam * 1.18, 0],
        [L.rRam * 1.24, 0.14 * S],
        [L.rRam * 1.08, 0.32 * S],
        [0, 0.32 * S]
    ], 12);
    collarGeo.rotateX(Math.PI * 0.5);
    const ramCollar = markNamedPart(makeMesh('ram_head_collar', collarGeo, matIron));
    ramCollar.position.set(0, ramLocalY, headBaseZ - 0.10 * S);
    ramSwingOffset.add(ramCollar);
    collarGeo.dispose();

    const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.30 * S, 0.36 * S, 0.055 * S, 2, 2.3, 0.82));
    const ramSnout = makeMesh('ram_head_snout', snoutGeo, matIron);
    ramSnout.position.set(0, ramLocalY - 0.02 * S, headBaseZ + 0.24 * S);
    ramSwingOffset.add(ramSnout);
    snoutGeo.dispose();

    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.11 * S, 0.24 * S, 0.026 * S, 2, 2.4));
    const ramBrow = makeMesh('ram_head_brow', browGeo, matBrass);
    ramBrow.position.set(0, ramLocalY + 0.14 * S, headBaseZ + 0.18 * S);
    ramSwingOffset.add(ramBrow);
    browGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.036 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hornPts = [
            [sgn * 0.14 * S, ramLocalY + 0.14 * S, headBaseZ + 0.14 * S],
            [sgn * 0.30 * S, ramLocalY + 0.24 * S, headBaseZ + 0.04 * S],
            [sgn * 0.38 * S, ramLocalY + 0.10 * S, headBaseZ - 0.10 * S],
            [sgn * 0.34 * S, ramLocalY - 0.08 * S, headBaseZ + 0.02 * S],
            [sgn * 0.26 * S, ramLocalY - 0.04 * S, headBaseZ + 0.12 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.068 * S, 0.058 * S, 0.046 * S, 0.032 * S, 0.016 * S], 14, 8);
        const horn = makeMesh(`ram_horn_${tag}`, hornGeo, matBrass);
        ramSwingOffset.add(horn);
        hornGeo.dispose();

        const eye = makeMesh(`ram_eye_${tag}`, eyeGeo, matEmber, false);
        eye.position.set(sgn * 0.145 * S, ramLocalY + 0.04 * S, headBaseZ + 0.28 * S);
        ramSwingOffset.add(eye);
    }
    eyeGeo.dispose();

    // Rear Counterweight Cap & Crew Pull Rings
    const rearCapGeo = makeLatheProfile([
        [0, 0],
        [L.rRam * 1.02, 0],
        [L.rRam * 0.96, 0.14 * S],
        [0, 0.18 * S]
    ], 12);
    rearCapGeo.rotateX(-Math.PI * 0.5);
    const rearCap = makeMesh('ram_rear_cap', rearCapGeo, matIron);
    rearCap.position.set(0, ramLocalY, -L.ramLen * 0.5 + 0.06 * S);
    ramSwingOffset.add(rearCap);
    rearCapGeo.dispose();

    const pullRingGeo = new THREE.TorusGeometry(0.075 * S, 0.018 * S, 6, 12);
    for (const sgn of [-1, 1]) {
        const pr = makeMesh(`ram_pull_ring_${sgn > 0 ? 'l' : 'r'}`, pullRingGeo, matBrass);
        pr.position.set(sgn * (L.rRam * 0.98), ramLocalY, -L.ramLen * 0.42 + 0.06 * S);
        pr.rotation.y = Math.PI * 0.5;
        ramSwingOffset.add(pr);
    }
    pullRingGeo.dispose();

    // 5. Four Iron-Banded Spoked Siege Wheels (Radial-X AO + Zero-Clipping Outboard Axles)
    const wheelTireGeo = new THREE.TorusGeometry(L.rWheel - 0.032 * S, 0.036 * S, 8, 20);
    wheelTireGeo.rotateY(Math.PI * 0.5);
    const wheelFelloeGeo = new THREE.TorusGeometry(L.rWheel - 0.082 * S, 0.056 * S, 8, 20);
    wheelFelloeGeo.rotateY(Math.PI * 0.5);
    const wheelHubGeo = makeLatheProfile([
        [0, -L.tireW * 0.58],
        [L.rHub * 0.88, -L.tireW * 0.58],
        [L.rHub * 1.08, -L.tireW * 0.25],
        [L.rHub * 1.08, L.tireW * 0.25],
        [L.rHub * 0.88, L.tireW * 0.58],
        [0, L.tireW * 0.58]
    ], 12);
    wheelHubGeo.rotateZ(-Math.PI * 0.5);
    const hubCapGeo = makeLatheProfile([
        [0, 0],
        [L.rHub * 0.72, 0],
        [L.rHub * 0.52, 0.055 * S],
        [0, 0.075 * S]
    ], 10);
    hubCapGeo.rotateZ(-Math.PI * 0.5);

    const spokeCount = 8;
    const spokeGeo = makeRoundedBox(0.068 * S, L.rWheel * 0.84, 0.068 * S, 0.012 * S, 1, 2.3);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(
            `axle_beam_${axleTag}`,
            [-L.trackHalfW, L.rWheel, zPos],
            [L.trackHalfW, L.rWheel, zPos],
            0.068 * S,
            matIron,
            { embed: 0.04 * S, parent: chassisPivot }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bolster = makeMesh(`axle_bolster_${axleTag}${side}`, makeRoundedBox(0.16 * S, 0.14 * S, 0.22 * S, 0.018 * S, 1, 2.3), matIron);
            bolster.position.set(sgn * (L.deckW * 0.5 - 0.12 * S), L.rWheel + 0.06 * S, zPos);
            chassisPivot.add(bolster);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-24, 24] }
                })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            wPivot.add(
                makeMesh(`wheel_tire_${axleTag}${side}`, wheelTireGeo, matWheelIron),
                makeMesh(`wheel_felloe_${axleTag}${side}`, wheelFelloeGeo, matWheelWood),
                makeMesh(`wheel_hub_${axleTag}${side}`, wheelHubGeo, matWheelWood)
            );
            const cap = makeMesh(`wheel_hubcap_${axleTag}${side}`, hubCapGeo, matWheelBrass);
            cap.position.set(sgn * L.tireW * 0.52, 0, 0);
            if (sgn < 0) cap.rotation.y = Math.PI;
            wPivot.add(cap);

            for (let sp = 0; sp < spokeCount; sp++) {
                const ang = (sp / spokeCount) * Math.PI * 2;
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${sp + 1}`, spokeGeo, matWheelWood);
                spoke.position.set(0, Math.cos(ang) * L.rWheel * 0.42, Math.sin(ang) * L.rWheel * 0.42);
                spoke.rotation.x = ang;
                wPivot.add(spoke);
            }
        }
    }

    // 6. Hero Asymmetry: Left War Banner, Right Spare Wheel & Hanging Night Braziers
    const polePts = [
        [postX + 0.05 * S, L.deckY + 0.42 * S, -L.length * 0.24],
        [postX + 0.12 * S, L.eaveY + 0.55 * S, -L.length * 0.30],
        [postX + 0.18 * S, L.ridgeY + 0.62 * S, -L.length * 0.36]
    ];
    const poleGeo = makeTaperedTube(polePts, [0.036 * S, 0.030 * S, 0.022 * S], 10, 8);
    const bannerPole = markNamedPart(makeMesh('war_banner_pole_l', poleGeo, matDarkWood));
    chassisPivot.add(bannerPole);
    poleGeo.dispose();

    const finialGeo = makeLatheProfile([[0, 0], [0.048 * S, 0.04 * S], [0.026 * S, 0.14 * S], [0, 0.24 * S]], 8);
    const finial = makeMesh('war_banner_finial', finialGeo, matBrass);
    finial.position.set(postX + 0.18 * S, L.ridgeY + 0.60 * S, -L.length * 0.36);
    chassisPivot.add(finial);
    finialGeo.dispose();

    const pennantGeo = makeSubdividedSheet(0.56 * S, 0.72 * S, 0.016 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.45, curveZ: -0.10 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
    });
    const pennant = markNamedPart(makeMesh('war_banner_pennant_l', pennantGeo, matBanner));
    pennant.position.set(postX + 0.18 * S, L.ridgeY + 0.52 * S, -L.length * 0.36);
    pennant.rotation.y = Math.PI * 0.5;
    pennant.receiveShadow = false;
    chassisPivot.add(pennant);
    pennantGeo.dispose();

    // Right-Side Strapped Spare Wheel (Scaled Smaller via Geometry)
    const spareGroup = makeOffsetGroup(chassisPivot, 'spare_wheel_mount_r', {
        rot: [0, 0, 0.06],
        pos: [-(postX + 0.14 * S), L.deckY + 0.58 * S, -L.length * 0.08]
    });
    const rSpare = L.rWheel * 0.64;
    const spareTireGeo = new THREE.TorusGeometry(rSpare - 0.024 * S, 0.028 * S, 7, 16);
    spareTireGeo.rotateY(Math.PI * 0.5);
    const spareFelloeGeo = new THREE.TorusGeometry(rSpare - 0.062 * S, 0.042 * S, 7, 16);
    spareFelloeGeo.rotateY(Math.PI * 0.5);
    const spareHubGeo = makeLatheProfile([
        [0, -0.075 * S], [0.075 * S, -0.075 * S], [0.085 * S, 0], [0.075 * S, 0.075 * S], [0, 0.075 * S]
    ], 10);
    spareHubGeo.rotateZ(-Math.PI * 0.5);
    spareGroup.add(
        makeMesh('spare_wheel_tire_r', spareTireGeo, matIron),
        makeMesh('spare_wheel_felloe_r', spareFelloeGeo, matWood),
        makeMesh('spare_wheel_hub_r', spareHubGeo, matBrass)
    );
    spareTireGeo.dispose();
    spareFelloeGeo.dispose();
    spareHubGeo.dispose();

    const spareSpokeGeo = makeRoundedBox(0.046 * S, rSpare * 1.65, 0.046 * S, 0.008 * S, 1, 2.3);
    for (let k = 0; k < 3; k++) {
        const sp = makeMesh(`spare_wheel_spoke_${k + 1}`, spareSpokeGeo, matWood);
        sp.rotation.x = (k / 3) * Math.PI;
        spareGroup.add(sp);
    }
    spareSpokeGeo.dispose();

    // Twin Front Hanging Iron Braziers (Asymmetric Vertical Stagger + Night Emissive Coals)
    const brazierBowlGeo = makeLatheProfile([
        [0, 0],
        [0.08 * S, 0.02 * S],
        [0.145 * S, 0.11 * S],
        [0.135 * S, 0.14 * S],
        [0, 0.10 * S]
    ], 10);
    const coalGeo = new THREE.SphereGeometry(0.105 * S, 8, 6);
    coalGeo.scale(1.0, 0.58, 1.0);
    for (const [sgn, yDrop] of [[1, 0.0], [-1, 0.08 * S]]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (postX + 0.24 * S);
        const by = L.eaveY - 0.14 * S - yDrop;
        const bz = L.length * 0.46;
        makeStrutBetween(`brazier_arm_${tag}`, [sgn * postX, by + 0.18 * S, bz - 0.04 * S], [bx, by + 0.18 * S, bz + 0.06 * S], 0.020 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`brazier_chain_${tag}`, [bx, by + 0.18 * S, bz + 0.06 * S], [bx, by + 0.06 * S, bz + 0.06 * S], 0.012 * S, matIron, { embed: 0.015 * S, parent: chassisPivot });
        const bowl = markNamedPart(makeMesh(`fire_brazier_${tag}`, brazierBowlGeo, matIron));
        bowl.position.set(bx, by - 0.06 * S, bz + 0.06 * S);
        const coals = makeMesh(`brazier_coals_${tag}`, coalGeo, matEmber, false);
        coals.position.set(bx, by + 0.045 * S, bz + 0.06 * S);
        chassisPivot.add(bowl, coals);
    }
    brazierBowlGeo.dispose();
    coalGeo.dispose();

    wheelTireGeo.dispose();
    wheelFelloeGeo.dispose();
    wheelHubGeo.dispose();
    hubCapGeo.dispose();
    spokeGeo.dispose();

    // 7. Standard Hardware Sockets & Analytical Physics Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + L.deckH * 0.5 + 0.04 * S, -L.length * 0.24], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', ramSwingOffset, [0, ramLocalY, headBaseZ + 0.42 * S], [0, 0, 0], {
        accepts: ['vfx_impact', 'vfx_muzzle']
    });
    addSocket('cargo_slot_1', chassisPivot, [-0.42 * S, L.deckY + L.deckH * 0.5 + 0.04 * S, -L.length * 0.26], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(chassisPivot, {
        name: 'col_siege_cart_body',
        type: 'box',
        parentNode: chassisPivot,
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_battering_ram',
        type: 'capsule',
        parentNode: ramSwingOffset,
        center: [0, ramLocalY, 0.12 * S],
        radius: L.rRam * 1.15,
        height: L.ramLen,
        axis: 'z',
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}