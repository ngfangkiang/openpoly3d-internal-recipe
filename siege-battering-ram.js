// Asset: siege_battering_ram | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Wheeled medieval siege battering ram with pitched armored penthouse, 8-spoke iron-shod wheels, and pendulum-suspended bronze ram's head.

export const meta = {
    id: 'siege_battering_ram',
    name: 'Siege Battering Ram',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'siege_breacher', 'pendulum_ram'],
    sceneTags: ['siege', 'medieval', 'battering_ram', 'military', 'vehicle', 'wheeled', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_vanguard', 'crimson_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.0, min: 3.5, max: 4.5, step: 0.25 },
        hasRoofArmor: { type: 'boolean', group: 'structure', default: true },
        ramSwing: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Oak Ram', values: { colorway: 'royal_oak', accentColor: '', chassisLength: 4.0, hasRoofArmor: true, ramSwing: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Timber Ram', values: { colorway: 'crimson_siege', accentColor: '', chassisLength: 3.5, hasRoofArmor: false, ramSwing: -0.5, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Iron Vanguard Strike', values: { colorway: 'iron_vanguard', accentColor: '', chassisLength: 4.5, hasRoofArmor: true, ramSwing: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Siege Assault', values: { colorway: 'iron_vanguard', accentColor: '#FF9E2C', chassisLength: 4.0, hasRoofArmor: true, ramSwing: 0.25, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Unarmored Breacher', values: { colorway: 'crimson_siege', accentColor: '#D4A24C', chassisLength: 4.25, hasRoofArmor: false, ramSwing: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_siege_tower', 'heavy_trebuchet_catapult', 'castle_gatehouse_breach', 'armored_supply_wagon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_vanguard', 'crimson_siege'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.5, 4.5, 4.0);
    const hasRoofArmor = options.hasRoofArmor !== undefined ? Boolean(options.hasRoofArmor) : true;
    const ramSwing = clamp(options.ramSwing, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofArmor, ramSwing, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#9C6B3F', darkWood: '#6A4424', iron: '#3A414A', bronze: '#D4A24C', cloth: '#2F6FD6', ember: '#FF9E2C' },
        iron_vanguard: { wood: '#7E5A3B', darkWood: '#4C3623', iron: '#2F3640', bronze: '#C4B48A', cloth: '#3B8C5A', ember: '#FF9E2C' },
        crimson_siege: { wood: '#8B5934', darkWood: '#56341C', iron: '#353A42', bronze: '#D9A043', cloth: '#C93B4B', ember: '#FF6B2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        frameHalfW: 0.66 * S,
        sillW: 0.17 * S,
        sillH: 0.19 * S,
        deckY: 0.52 * S,
        rWheel: 0.46 * S,
        tireW: 0.22 * S,
        rHub: 0.13 * S,
        rAxle: 0.068 * S,
        trackHalfW: 0.96 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        eaveY: 1.66 * S,
        ridgeY: 2.38 * S,
        roofHalfW: 1.04 * S,
        roofLen: (chassisLength + 0.32) * S,
        postHalfW: 0.68 * S,
        ramY: 1.12 * S,
        ramLen: (chassisLength * 0.96) * S,
        rLog: 0.20 * S,
        pivotY: 2.26 * S,
        swingRad: -ramSwing * (22 * Math.PI / 180)
    });

    const matWood = makeMat('mat_ram_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_ram_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.84, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWheelWood = makeMat('mat_ram_wheel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', aoAxis: 'radial_x'
    });
    const matWheelIron = makeMat('mat_ram_wheel_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', aoAxis: 'radial_x'
    });
    const matIron = makeMat('mat_ram_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_ram_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matCloth = makeMat('mat_ram_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matRope = makeMat('mat_ram_rope', 'secondary_trim', {
        color: '#C2A378', roughness: 0.90, metalness: 0.0, microKind: 'woven_basket'
    });
    const matEmber = makeMat('mat_ram_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalShield = makeCanvasDecal('decal_ram_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.bronze, accentColor: '#FFF6E5'
        });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.12 });

    const decalBanner = makeCanvasDecal('decal_ram_banner', (ctx, w, h) => {
        ctx.fillStyle = pal.cloth;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.07;
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = pal.bronze;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.2);
        ctx.lineTo(w * 0.72, h * 0.52);
        ctx.lineTo(w * 0.5, h * 0.82);
        ctx.lineTo(w * 0.28, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.16)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V', w * 0.5, h * 0.52, w * 0.4);
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const ex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_ram_wood) matByName.mat_ram_wood.color.set(p.wood);
        if (matByName.mat_ram_wheel_wood) matByName.mat_ram_wheel_wood.color.set(p.wood);
        if (matByName.mat_ram_dark_wood) matByName.mat_ram_dark_wood.color.set(p.darkWood);
        if (matByName.mat_ram_iron) matByName.mat_ram_iron.color.set(p.iron);
        if (matByName.mat_ram_wheel_iron) matByName.mat_ram_wheel_iron.color.set(p.iron);
        if (matByName.mat_ram_bronze) matByName.mat_ram_bronze.color.set(p.bronze);
        if (matByName.mat_ram_cloth) matByName.mat_ram_cloth.color.set(p.cloth);
        if (matByName.mat_ram_ember) {
            matByName.mat_ram_ember.color.set(ex);
            setDayEmissive(matByName.mat_ram_ember, ex, 0.32);
            setNightEmissive(matByName.mat_ram_ember, ex, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // ---- 1. Heavy Timber Undercarriage & Operator Deck ----
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.length, 0.022 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const sill = makeMesh(`chassis_sill_${sgn > 0 ? 'l' : 'r'}`, sillGeo, matDarkWood);
        sill.position.set(sgn * L.frameHalfW, L.deckY, 0);
        chassisPivot.add(sill);
    }
    sillGeo.dispose();

    const crossZs = [-L.length * 0.45, L.rearAxleZ, 0, L.frontAxleZ, L.length * 0.45];
    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 2 + L.sillW * 0.8, 0.14 * S, 0.16 * S, 0.018 * S, 2, 2.4));
    for (let i = 0; i < crossZs.length; i++) {
        const beam = makeMesh(`chassis_crossbeam_${i}`, crossGeo, matDarkWood);
        beam.position.set(0, L.deckY - 0.03 * S, crossZs[i]);
        chassisPivot.add(beam);
    }
    crossGeo.dispose();

    const deckPlankCount = 6;
    const deckStartZ = -L.length * 0.46;
    const deckEndZ = -L.length * 0.18;
    const plankStepZ = (deckEndZ - deckStartZ) / deckPlankCount;
    const deckPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 1.92, 0.055 * S, plankStepZ * 0.88, 0.010 * S, 2, 2.4));
    for (let i = 0; i < deckPlankCount; i++) {
        const plank = makeMesh(`rear_deck_plank_${i}`, deckPlankGeo, matWood);
        plank.position.set(0, L.deckY + L.sillH * 0.5 + 0.024 * S, deckStartZ + (i + 0.5) * plankStepZ);
        plank.rotation.z = (rand() - 0.5) * 0.02;
        chassisPivot.add(plank);
    }
    deckPlankGeo.dispose();

    // Front iron-shod prow bumper + twin tow rings
    const bumper = makeMesh('front_prow_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 2.16, 0.22 * S, 0.18 * S, 0.024 * S, 2, 2.4)), matIron);
    bumper.position.set(0, L.deckY + 0.02 * S, L.length * 0.5 + 0.02 * S);
    chassisPivot.add(bumper);

    const ringGeo = new THREE.TorusGeometry(0.075 * S, 0.020 * S, 6, 12);
    for (const sgn of [-1, 1]) {
        const towRing = makeMesh(`front_tow_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matIron);
        towRing.position.set(sgn * L.frameHalfW * 0.72, L.deckY + 0.02 * S, L.length * 0.5 + 0.14 * S);
        towRing.rotation.x = Math.PI * 0.2;
        chassisPivot.add(towRing);
    }
    ringGeo.dispose();

    // ---- 2. Penthouse Timber Frame, Posts, Trusses & Side Shields ----
    const postZs = [-L.length * 0.43, -L.length * 0.15, L.length * 0.15, L.length * 0.43];
    const postH = L.eaveY - L.deckY + 0.06 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, postH, 0.14 * S, 0.018 * S, 2, 2.4));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.12 * S, 0.17 * S, 0.014 * S, 2, 2.5));
    for (let i = 0; i < postZs.length; i++) {
        const z = postZs[i];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = makeMesh(`frame_post_${i}_${tag}`, postGeo, matDarkWood);
            post.position.set(sgn * L.postHalfW, L.deckY + postH * 0.5 + 0.04 * S, z);
            post.rotation.z = sgn * 0.06;
            chassisPivot.add(post);

            const collar = makeMesh(`post_iron_collar_${i}_${tag}`, bracketGeo, matIron);
            collar.position.set(sgn * (L.postHalfW + 0.02 * S), L.deckY + 0.13 * S, z);
            chassisPivot.add(collar);
        }
        // Overhead tie beam + angled rafters
        makeStrutBetween(`rafter_l_${i}`, [L.postHalfW - 0.05 * S, L.eaveY, z], [0, L.ridgeY - 0.04 * S, z], 0.062 * S, matDarkWood, { parent: chassisPivot, embed: 0.04 * S });
        makeStrutBetween(`rafter_r_${i}`, [-(L.postHalfW - 0.05 * S), L.eaveY, z], [0, L.ridgeY - 0.04 * S, z], 0.062 * S, matDarkWood, { parent: chassisPivot, embed: 0.04 * S });
        if (i === 0 || i === postZs.length - 1) {
            makeStrutBetween(`tie_beam_${i}`, [-L.postHalfW, L.eaveY - 0.04 * S, z], [L.postHalfW, L.eaveY - 0.04 * S, z], 0.058 * S, matDarkWood, { parent: chassisPivot, embed: 0.03 * S });
        }
    }
    postGeo.dispose();
    bracketGeo.dispose();

    // Longitudinal top plates & heavy central oak ridge beam
    const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, L.roofLen * 0.94, 0.018 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tp = makeMesh(`eave_plate_${sgn > 0 ? 'l' : 'r'}`, topPlateGeo, matDarkWood);
        tp.position.set(sgn * (L.postHalfW - 0.04 * S), L.eaveY, 0);
        chassisPivot.add(tp);
    }
    topPlateGeo.dispose();

    const ridgeBeam = markNamedPart(makeMesh('ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, L.roofLen * 0.96, 0.024 * S, 2, 2.4)), matDarkWood));
    ridgeBeam.position.set(0, L.ridgeY - 0.02 * S, 0);
    chassisPivot.add(ridgeBeam);

    // Side armored timber shields between posts (clear of wheel arches)
    const sideShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.68 * S, L.length * 0.88, 0.016 * S, 2, 2.4));
    const sideBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.035 * S, 0.075 * S, L.length * 0.90, 0.008 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shield = makeMesh(`side_shield_${tag}`, sideShieldGeo, matWood);
        shield.position.set(sgn * (L.postHalfW + 0.03 * S), L.eaveY - 0.36 * S, 0);
        shield.rotation.z = sgn * 0.06;
        chassisPivot.add(shield);

        for (let b = 0; b < 2; b++) {
            const band = makeMesh(`side_iron_band_${tag}_${b}`, sideBandGeo, matIron);
            band.position.set(sgn * (L.postHalfW + 0.072 * S), L.eaveY - (0.16 + b * 0.40) * S, 0);
            band.rotation.z = sgn * 0.06;
            chassisPivot.add(band);
        }
    }
    sideShieldGeo.dispose();
    sideBandGeo.dispose();

    // ---- 3. Pitched Oak Roof & Optional Riveted Iron Armor Plates ----
    const dxRoof = L.roofHalfW;
    const dyRoof = L.ridgeY - L.eaveY;
    const slopeLen = Math.hypot(dxRoof, dyRoof);
    const slopeAngle = Math.atan2(dyRoof, dxRoof);
    const plankT = 0.095 * S;
    const roofPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(slopeLen, plankT, L.roofLen, 0.018 * S, 2, 2.4));
    const armorT = 0.036 * S;
    const armorPlateCount = 5;
    const armorSpanZ = L.roofLen * 0.94;
    const armorStepZ = armorSpanZ / armorPlateCount;
    const armorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(slopeLen * 0.92, armorT, armorStepZ * 0.90, 0.010 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.022 * S, 6, 5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nx = sgn * Math.sin(slopeAngle);
        const ny = Math.cos(slopeAngle);
        const midX = sgn * L.roofHalfW * 0.5;
        const midY = (L.ridgeY + L.eaveY) * 0.5;

        const roofSlope = markNamedPart(makeMesh(`roof_slope_${tag}`, roofPlankGeo, matWood));
        roofSlope.position.set(midX + nx * (plankT * 0.5), midY + ny * (plankT * 0.5), 0);
        roofSlope.rotation.z = -sgn * slopeAngle;
        chassisPivot.add(roofSlope);

        if (hasRoofArmor) {
            const armorOffset = plankT + armorT * 0.5 + 0.008 * S;
            for (let p = 0; p < armorPlateCount; p++) {
                const pz = -armorSpanZ * 0.5 + (p + 0.5) * armorStepZ;
                const plate = makeMesh(`roof_armor_${tag}_${p}`, armorPlateGeo, matIron);
                plate.position.set(midX + nx * armorOffset, midY + ny * armorOffset, pz);
                plate.rotation.z = -sgn * slopeAngle;
                chassisPivot.add(plate);

                const rivet = makeMesh(`roof_rivet_${tag}_${p}`, rivetGeo, matBronze);
                rivet.position.set(midX + nx * (armorOffset + armorT * 0.55), midY + ny * (armorOffset + armorT * 0.55), pz);
                chassisPivot.add(rivet);
            }
        }
    }
    roofPlankGeo.dispose();
    armorPlateGeo.dispose();
    rivetGeo.dispose();

    // Ridge cap + optional iron crest spikes
    const ridgeCap = makeMesh('roof_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, L.roofLen + 0.04 * S, 0.022 * S, 2, 2.4)), hasRoofArmor ? matIron : matDarkWood);
    ridgeCap.position.set(0, L.ridgeY + 0.085 * S, 0);
    chassisPivot.add(ridgeCap);

    if (hasRoofArmor) {
        const spikeGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.036 * S, 0.04 * S], [0.012 * S, 0.14 * S], [0, 0.17 * S]], 8);
        for (let i = 0; i < 6; i++) {
            const sz = -L.roofLen * 0.40 + i * (L.roofLen * 0.80 / 5);
            const spike = makeMesh(`ridge_spike_${i}`, spikeGeo, matBronze);
            spike.position.set(0, L.ridgeY + 0.13 * S, sz);
            chassisPivot.add(spike);
        }
        spikeGeo.dispose();
    }

    // Front & Rear Gable Pediments + 512px Heraldic Crest Boss
    const gablePts = [[-L.roofHalfW + 0.08 * S, L.eaveY], [L.roofHalfW - 0.08 * S, L.eaveY], [0, L.ridgeY + 0.02 * S]];
    const gableGeo = makeBeveledExtrude(gablePts, 0.09 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 });
    const frontGable = makeMesh('gable_front', gableGeo, matDarkWood);
    frontGable.position.set(0, 0, L.roofLen * 0.5 - 0.14 * S);
    const rearGable = makeMesh('gable_rear', gableGeo, matDarkWood);
    rearGable.position.set(0, 0, -L.roofLen * 0.5 + 0.14 * S);
    chassisPivot.add(frontGable, rearGable);
    gableGeo.dispose();

    const bossGeo = makeLatheProfile([[0, -0.03 * S], [0.24 * S, -0.03 * S], [0.24 * S, 0.02 * S], [0.21 * S, 0.04 * S], [0, 0.04 * S]], 16);
    bossGeo.rotateX(Math.PI * 0.5);
    const shieldBoss = markNamedPart(makeMesh('front_heraldic_shield', bossGeo, matBronze));
    shieldBoss.position.set(0, L.eaveY + dyRoof * 0.40, L.roofLen * 0.5 - 0.08 * S);
    chassisPivot.add(shieldBoss);
    bossGeo.dispose();

    mountSurfaceDecal('front_heraldry_decal', shieldBoss, decalShield, [0.36 * S, 0.36 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: false
    });

    // ---- 4. Pendulum-Suspended Battering Ram & Sculpted Bronze Ram's Head ----
    const ramSwingPivot = markNamedPart(mountPivotAtLocal('ram_swing_pivot', chassisPivot, [0, L.pivotY, 0], {
        role: 'ram_pendulum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 28] }
    }));
    const ramSwingOffset = makeOffsetGroup(ramSwingPivot, 'ram_swing_offset', { rot: [L.swingRad, 0, 0] });
    const ramLocalY = L.ramY - L.pivotY;

    // Tapered heavy oak ram log along Z
    const logGeo = makeLatheProfile([
        [0, -L.ramLen * 0.52],
        [L.rLog * 0.80, -L.ramLen * 0.52],
        [L.rLog * 0.86, -L.ramLen * 0.46],
        [L.rLog * 0.94, 0],
        [L.rLog * 1.04, L.ramLen * 0.44],
        [L.rLog * 0.98, L.ramLen * 0.48],
        [0, L.ramLen * 0.48]
    ], 14);
    logGeo.rotateX(Math.PI * 0.5);
    const ramLog = markNamedPart(makeMesh('ram_timber_log', logGeo, matWood));
    ramLog.position.set(0, ramLocalY, 0.14 * S);
    ramSwingOffset.add(ramLog);
    logGeo.dispose();

    // Forged iron binding hoops along the ram log
    const hoopZs = [-0.95 * S, -0.35 * S, 0.35 * S, 0.95 * S, L.ramLen * 0.42];
    const hoopGeo = makeLatheProfile([
        [L.rLog * 0.96, -0.055 * S], [L.rLog * 1.12, -0.055 * S],
        [L.rLog * 1.14, 0], [L.rLog * 1.12, 0.055 * S], [L.rLog * 0.96, 0.055 * S], [L.rLog * 0.96, -0.055 * S]
    ], 14);
    hoopGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < hoopZs.length; i++) {
        const hoop = makeMesh(`ram_iron_hoop_${i}`, hoopGeo, matIron);
        hoop.position.set(0, ramLocalY, hoopZs[i]);
        ramSwingOffset.add(hoop);
    }
    hoopGeo.dispose();

    // Twin forged-iron suspension chains (front & rear pairs from ridge to log)
    const chainZs = [-0.65 * S, 0.68 * S];
    const linkGeo = new THREE.TorusGeometry(0.042 * S, 0.014 * S, 6, 10);
    const chainDrop = Math.abs(ramLocalY) - L.rLog * 0.85;
    const linkCount = 8;
    for (let c = 0; c < chainZs.length; c++) {
        const cz = chainZs[c];
        for (const sgn of [-1, 1]) {
            const xTop = sgn * 0.11 * S;
            const xBot = sgn * (L.rLog * 0.92);
            for (let k = 0; k < linkCount; k++) {
                const t = (k + 0.5) / linkCount;
                const lx = xTop + (xBot - xTop) * t;
                const ly = -t * chainDrop;
                const link = makeMesh(`ram_chain_${c}_${sgn > 0 ? 'l' : 'r'}_${k}`, linkGeo, matIron);
                link.position.set(lx, ly, cz);
                link.rotation.y = (k % 2 === 0) ? 0 : Math.PI * 0.5;
                ramSwingOffset.add(link);
            }
        }
    }
    linkGeo.dispose();

    // Rear operator pull-bars & tail rope eye
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, 0.065 * S, 0.065 * S, 0.016 * S, 2, 2.6));
    const pullBar = makeMesh('ram_rear_pullbar', gripGeo, matDarkWood);
    pullBar.position.set(0, ramLocalY, -L.ramLen * 0.44 + 0.14 * S);
    ramSwingOffset.add(pullBar);
    gripGeo.dispose();

    // Sculpted Bronze Ram's Head Cap (+Z tip)
    const headZ = L.ramLen * 0.48 + 0.14 * S;
    const headGroup = markNamedPart(makeGroup('ram_bronze_head'));
    headGroup.position.set(0, ramLocalY, headZ);
    ramSwingOffset.add(headGroup);

    const headCollarGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rLog * 1.15, -0.14 * S], [L.rLog * 1.24, 0.08 * S],
        [L.rLog * 1.10, 0.24 * S], [0, 0.24 * S]
    ], 12);
    headCollarGeo.rotateX(Math.PI * 0.5);
    headGroup.add(makeMesh('ram_head_collar', headCollarGeo, matBronze));
    headCollarGeo.dispose();

    const snout = makeMesh('ram_head_snout', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.30 * S, 0.42 * S, 0.065 * S, 2, 2.3, 0.84)), matBronze);
    snout.position.set(0, -0.02 * S, 0.26 * S);
    const browPlate = makeMesh('ram_head_brow', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.14 * S, 0.36 * S, 0.036 * S, 2, 2.4)), matBronze);
    browPlate.position.set(0, 0.12 * S, 0.18 * S);
    browPlate.rotation.x = 0.22;
    const jawPlate = makeMesh('ram_head_jaw', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.32 * S, 0.032 * S, 2, 2.4)), matIron);
    jawPlate.position.set(0, -0.16 * S, 0.22 * S);
    headGroup.add(snout, browPlate, jawPlate);

    const eyeGeo = new THREE.SphereGeometry(0.042 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eye = makeMesh(`ram_head_eye_${tag}`, eyeGeo, matEmber, false);
        eye.position.set(sgn * 0.145 * S, 0.05 * S, 0.28 * S);
        headGroup.add(eye);

        // Curled bronze ram horns sweeping back & curving forward
        const hornPts = [
            [sgn * 0.14 * S, 0.14 * S, 0.16 * S],
            [sgn * 0.28 * S, 0.22 * S, 0.02 * S],
            [sgn * 0.34 * S, 0.08 * S, -0.16 * S],
            [sgn * 0.32 * S, -0.10 * S, -0.12 * S],
            [sgn * 0.28 * S, -0.12 * S, 0.08 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.068 * S, 0.062 * S, 0.052 * S, 0.038 * S, 0.020 * S], 16, 8);
        headGroup.add(makeMesh(`ram_head_horn_${tag}`, hornGeo, matBronze));
        hornGeo.dispose();
    }
    eyeGeo.dispose();

    // ---- 5. Four Heavy 8-Spoke Iron-Rimmed Siege Wheels & Axles ----
    const ironBandGeo = makeLatheProfile([
        [L.rWheel - 0.042 * S, -L.tireW * 0.5], [L.rWheel, -L.tireW * 0.5],
        [L.rWheel, L.tireW * 0.5], [L.rWheel - 0.042 * S, L.tireW * 0.5],
        [L.rWheel - 0.042 * S, -L.tireW * 0.5]
    ], 18);
    ironBandGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [L.rWheel - 0.125 * S, -L.tireW * 0.44], [L.rWheel - 0.038 * S, -L.tireW * 0.44],
        [L.rWheel - 0.038 * S, L.tireW * 0.44], [L.rWheel - 0.125 * S, L.tireW * 0.44],
        [L.rWheel - 0.125 * S, -L.tireW * 0.44]
    ], 18);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -L.tireW * 0.62], [L.rHub * 0.78, -L.tireW * 0.62], [L.rHub, -L.tireW * 0.42],
        [L.rHub, L.tireW * 0.42], [L.rHub * 0.78, L.tireW * 0.62], [0, L.tireW * 0.62]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);

    const spokeLen = L.rWheel - 0.10 * S;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tireW * 0.34, spokeLen, 0.068 * S, 0.012 * S, 1, 2.4));

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], L.rAxle, matIron, { parent: chassisPivot, embed: 0.02 * S });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-24, 24] } })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }));

            wPivot.add(makeMesh(`wheel_tire_${axleTag}${side}`, ironBandGeo, matWheelIron));
            wPivot.add(makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood));
            wPivot.add(makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelIron));

            for (let sp = 0; sp < 4; sp++) {
                const ang = (sp * Math.PI) / 4;
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${sp}`, spokeGeo, matWheelWood);
                spoke.rotation.x = ang;
                wPivot.add(spoke);
            }
        }
    }
    ironBandGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    spokeGeo.dispose();

    // ---- 6. Hero Asymmetric Details (Hanging Brazier, War Banner & Supply Crate) ----
    // Left-rear (+X): Forged-iron hanging siege brazier lantern
    const brazierX = L.postHalfW + 0.24 * S;
    const brazierY = L.eaveY - 0.14 * S;
    const brazierZ = -L.length * 0.36;
    makeStrutBetween('brazier_bracket', [L.postHalfW, brazierY + 0.12 * S, brazierZ], [brazierX + 0.04 * S, brazierY + 0.12 * S, brazierZ], 0.024 * S, matIron, { parent: chassisPivot, embed: 0.03 * S });
    makeStrutBetween('brazier_brace', [L.postHalfW, brazierY - 0.12 * S, brazierZ], [brazierX - 0.04 * S, brazierY + 0.10 * S, brazierZ], 0.020 * S, matIron, { parent: chassisPivot, embed: 0.03 * S });
    makeStrutBetween('brazier_chain', [brazierX, brazierY + 0.12 * S, brazierZ], [brazierX, brazierY - 0.06 * S, brazierZ], 0.015 * S, matIron, { parent: chassisPivot });

    const brazierBowlGeo = makeLatheProfile([[0, -0.09 * S], [0.08 * S, -0.08 * S], [0.14 * S, 0.02 * S], [0.12 * S, 0.04 * S], [0, 0.02 * S]], 10);
    const brazierBowl = markNamedPart(makeMesh('siege_brazier_bowl', brazierBowlGeo, matIron));
    brazierBowl.position.set(brazierX, brazierY - 0.12 * S, brazierZ);
    chassisPivot.add(brazierBowl);
    brazierBowlGeo.dispose();

    const emberCore = makeMesh('siege_brazier_ember', new THREE.SphereGeometry(0.085 * S, 8, 6), matEmber, false);
    emberCore.position.set(brazierX, brazierY - 0.08 * S, brazierZ);
    chassisPivot.add(emberCore);

    // Right-front (-X): Canted war banner pole + pleated faction pennant
    const poleBase = [-(L.postHalfW + 0.04 * S), L.eaveY - 0.25 * S, L.length * 0.26];
    const poleTop = [-(L.postHalfW + 0.28 * S), L.ridgeY + 0.72 * S, L.length * 0.20];
    makeStrutBetween('war_banner_pole', poleBase, poleTop, 0.026 * S, matIron, { parent: chassisPivot, embed: 0.04 * S });

    const bannerGeo = makeSubdividedSheet(0.46 * S, 0.88 * S, 0.016 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.55, curveZ: -0.09 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
    });
    const warBanner = markNamedPart(makeMesh('war_banner_pennant', bannerGeo, decalBanner));
    warBanner.position.set(poleTop[0], poleTop[1] - 0.08 * S, poleTop[2]);
    warBanner.rotation.y = Math.PI * 0.5;
    chassisPivot.add(warBanner);
    bannerGeo.dispose();

    // Rear deck coiled siege rope & wooden ammunition crate (asymmetric right side)
    const ropeCoilGeo = new THREE.TorusGeometry(0.16 * S, 0.042 * S, 7, 14);
    ropeCoilGeo.rotateX(Math.PI * 0.5);
    const ropeCoil = makeMesh('deck_rope_coil', ropeCoilGeo, matRope);
    ropeCoil.position.set(-0.36 * S, L.deckY + L.sillH * 0.5 + 0.085 * S, -L.length * 0.34);
    chassisPivot.add(ropeCoil);
    ropeCoilGeo.dispose();

    const supplyCrate = makeMesh('deck_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.28 * S, 0.32 * S, 0.018 * S, 2, 2.4)), matDarkWood);
    supplyCrate.position.set(0.38 * S, L.deckY + L.sillH * 0.5 + 0.18 * S, -L.length * 0.36);
    supplyCrate.rotation.y = 0.14;
    chassisPivot.add(supplyCrate);

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.deckY + L.sillH * 0.5 + 0.06 * S, -L.length * 0.32], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', ramSwingOffset, [0, ramLocalY, headZ + 0.48 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_impact']
    });
    addSocket('cargo_slot_1', chassisPivot, [0.38 * S, L.deckY + L.sillH * 0.5 + 0.34 * S, -L.length * 0.36], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(chassisPivot, { name: 'col_ram_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_ram_log',
        type: 'capsule',
        parentNode: ramSwingOffset,
        center: [0, ramLocalY, 0.22 * S],
        rot: [Math.PI * 0.5, 0, 0],
        radius: L.rLog * 1.15,
        height: L.ramLen + 0.45 * S,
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
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}