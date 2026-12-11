// Asset: siege_tower_wheels | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Rolling Medieval Siege Tower on Heavy Iron-Shod Timber Wheels (16A wheeled_vehicle)
// Features: 4/6 spoked siege wheels, articulated assault drawbridge, suspended battering ram, heraldic banner, braziers

export const meta = {
    id: 'siege_tower_wheels',
    name: 'Siege Tower on Wheels',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'deployable_ramp', 'siege_engine'],
    sceneTags: ['siege', 'tower', 'wheels', 'medieval', 'military', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_oak', options: ['iron_oak', 'royal_crimson', 'obsidian_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.4, step: 0.2 },
        axleCount: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        hasBatteringRam: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Iron Oak Belfry',
            values: { colorway: 'iron_oak', accentColor: '', towerHeight: 4.4, axleCount: 2, hasBatteringRam: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Scout Assault Tower',
            values: { colorway: 'iron_oak', accentColor: '', towerHeight: 3.6, axleCount: 2, hasBatteringRam: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Six-Wheel Siege Titan',
            values: { colorway: 'royal_crimson', accentColor: '', towerHeight: 5.4, axleCount: 3, hasBatteringRam: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Raid Siege',
            values: { colorway: 'obsidian_siege', accentColor: '#FF9E2C', towerHeight: 4.6, axleCount: 2, hasBatteringRam: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Crimson Bridge Deployed',
            values: { colorway: 'royal_crimson', accentColor: '#E63946', towerHeight: 4.8, axleCount: 3, hasBatteringRam: false, openAmount: 1.0, nightMode: false }
        }
    },
    relatedAssets: ['heavy_battering_ram_cart', 'medieval_trebuchet_rig', 'castle_gatehouse_breach', 'siege_mantlet_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_oak', 'royal_crimson', 'obsidian_siege'], 'iron_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.6, 5.4, 4.4);
    const axleCount = clampInt(options.axleCount, 2, 3, 2);
    const hasBatteringRam = options.hasBatteringRam !== undefined ? Boolean(options.hasBatteringRam) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, towerHeight, axleCount, hasBatteringRam, openAmount, nightMode });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_oak: { wood: '#9C6B3F', darkWood: '#644023', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', ember: '#FF9E2C' },
        royal_crimson: { wood: '#8B5A32', darkWood: '#54331A', iron: '#434B56', brass: '#E2B455', cloth: '#B52B3B', ember: '#FF8A2B' },
        obsidian_siege: { wood: '#5B4638', darkWood: '#382B23', iron: '#2A2F38', brass: '#C08F42', cloth: '#39465E', ember: '#FF6D2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_oak;
    const emberHex = resolveHex(accentColor, pal.ember);

    const chassisLen = axleCount === 3 ? 4.35 : 3.45;
    const rWheel = 0.62;
    const tireW = 0.28;
    const baseW = 2.30;
    const baseD = chassisLen * 0.86;
    const deckFloorY = rWheel * 1.18;
    const topDeckY = deckFloorY + towerHeight * 0.72;
    const parapetH = 0.92;
    const topW = baseW * 0.82;
    const topD = baseD * 0.78;

    const L = strictLayout({
        chassisLen,
        rWheel,
        tireW,
        rHub: 0.17,
        rAxle: 0.095,
        baseW,
        baseHalfW: baseW * 0.5,
        baseD,
        baseHalfD: baseD * 0.5,
        deckFloorY,
        topDeckY,
        parapetH,
        topW,
        topHalfW: topW * 0.5,
        topD,
        topHalfD: topD * 0.5,
        trackHalfW: baseW * 0.5 + tireW * 0.5 + 0.14,
        frontAxleZ: chassisLen * 0.34,
        rearAxleZ: -chassisLen * 0.34,
        bridgeW: topW * 0.74,
        bridgeH: 1.56,
        bridgeThick: 0.11,
        rRam: 0.16,
        ramLen: baseD * 0.92
    });

    const matWood = makeMat('mat_siege_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matDarkWood = makeMat('mat_siege_dark_wood', 'secondary_trim', { color: pal.darkWood, roughness: 0.80, metalness: 0.03, microKind: 'wood' });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_siege_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_siege_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.08);
        ctx.lineTo(w * 0.88, h * 0.08);
        ctx.lineTo(w * 0.88, h * 0.56);
        ctx.quadraticCurveTo(w * 0.88, h * 0.84, w * 0.50, h * 0.94);
        ctx.quadraticCurveTo(w * 0.12, h * 0.84, w * 0.12, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = w * 0.045;
        ctx.strokeStyle = pal.brass;
        ctx.stroke();

        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.20);
        ctx.lineTo(w * 0.64, h * 0.44);
        ctx.lineTo(w * 0.50, h * 0.76);
        ctx.lineTo(w * 0.36, h * 0.44);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.iron;
        ctx.fillRect(w * 0.45, h * 0.28, w * 0.10, h * 0.36);
        ctx.fillRect(w * 0.38, h * 0.40, w * 0.24, h * 0.09);
    }, { width: 512, height: 512, roughness: 0.68, metalness: 0.12, transparent: true, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_oak;
        const ex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_siege_dark_wood) matByName.mat_siege_dark_wood.color.set(p.darkWood);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_cloth) matByName.mat_siege_cloth.color.set(p.cloth);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(ex);
            setDayEmissive(matByName.mat_siege_ember, ex, 0.25);
            setNightEmissive(matByName.mat_siege_ember, ex, 1.55);
        }
    });

    // 1. Single-Root Vehicle Chassis Pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Heavy Timber Undercarriage Deck & Longitudinal Skids
    const deckSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, 0.22, L.baseD, 0.032, 2, 2.4));
    const deckSlab = markNamedPart(makeMesh('chassis_deck_slab', deckSlabGeo, matDarkWood));
    deckSlab.position.set(0, L.deckFloorY, 0);
    chassisPivot.add(deckSlab);
    deckSlabGeo.dispose();

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.28, L.chassisLen, 0.028, 2, 2.4));
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skid = makeMesh(`chassis_skid_${tag}`, skidGeo, matDarkWood);
        skid.position.set(sgn * (L.baseHalfW - 0.16), L.rWheel + 0.04, 0);
        chassisPivot.add(skid);

        const frontShoe = makeMesh(`front_iron_shoe_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.30, 0.22, 0.024, 2, 2.5)), matIron);
        frontShoe.position.set(sgn * (L.baseHalfW - 0.16), L.rWheel + 0.04, L.chassisLen * 0.5 - 0.04);
        chassisPivot.add(frontShoe);
    }
    skidGeo.dispose();

    // Front Iron Ram-Bumper Crossbeam
    const frontBumper = makeMesh('front_ram_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.14, 0.20, 0.20, 0.025, 2, 2.5)), matIron);
    frontBumper.position.set(0, L.deckFloorY + 0.02, L.baseHalfD + 0.06);
    chassisPivot.add(frontBumper);

    const studGeo = makeLatheProfile([[0, 0], [0.048, 0], [0.042, 0.035], [0, 0.055]], 8);
    studGeo.rotateX(Math.PI * 0.5);
    for (let i = -2; i <= 2; i++) {
        const stud = makeMesh(`bumper_stud_${i + 2}`, studGeo, matBrass);
        stud.position.set(i * 0.44, L.deckFloorY + 0.02, L.baseHalfD + 0.155);
        chassisPivot.add(stud);
    }
    studGeo.dispose();

    // 2. Heavy Iron-Shod Spoked Siege Wheels & Axles
    const wheelHalfW = L.tireW * 0.5;
    const rFelloeOut = L.rWheel - 0.045;
    const rFelloeIn = L.rWheel - 0.165;
    const tireRingGeo = makeLatheProfile([
        [rFelloeOut - 0.008, -wheelHalfW],
        [L.rWheel, -wheelHalfW + 0.015],
        [L.rWheel, wheelHalfW - 0.015],
        [rFelloeOut - 0.008, wheelHalfW],
        [rFelloeOut - 0.008, -wheelHalfW]
    ], 18);
    tireRingGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [rFelloeIn, -wheelHalfW + 0.014],
        [rFelloeOut, -wheelHalfW + 0.014],
        [rFelloeOut, wheelHalfW - 0.014],
        [rFelloeIn, wheelHalfW - 0.014],
        [rFelloeIn, -wheelHalfW + 0.014]
    ], 18);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -wheelHalfW - 0.055],
        [L.rHub * 0.85, -wheelHalfW - 0.055],
        [L.rHub, -wheelHalfW + 0.02],
        [L.rHub, wheelHalfW - 0.02],
        [L.rHub * 0.85, wheelHalfW + 0.055],
        [0, wheelHalfW + 0.055]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, 0],
        [L.rHub * 0.58, 0],
        [L.rHub * 0.44, 0.055],
        [0, 0.07]
    ], 10);

    const spokeLen = rFelloeIn - L.rHub * 0.65;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tireW * 0.44, spokeLen + 0.06, 0.095, 0.016, 1, 2.4));
    const tireStudGeo = makeRoundedBox(L.tireW * 0.36, 0.036, 0.048, 0.008, 1, 2.4);

    const axleSpecs = axleCount === 3
        ? [['f', L.frontAxleZ, true], ['m', 0, false], ['r', L.rearAxleZ, false]]
        : [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]];

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tireW + 0.08, 0.075, L.rWheel * 1.42, 0.018, 2, 2.4));

    for (const [axleTag, zPos, canSteer] of axleSpecs) {
        makeStrutBetween(
            `axle_beam_${axleTag}`,
            [-L.trackHalfW - 0.04, L.rWheel, zPos],
            [L.trackHalfW + 0.04, L.rWheel, zPos],
            L.rAxle, matDarkWood, { embed: 0.02, radialSeg: 10, parent: chassisPivot }
        );
        const axleCollar = makeMesh(`axle_collar_${axleTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.08, 0.22, 0.22, 0.022, 1, 2.4)), matIron);
        axleCollar.position.set(0, L.rWheel, zPos);
        chassisPivot.add(axleCollar);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;

            // Protective timber wheel-guard shield seated clear above tire
            const guardY = L.rWheel * 2 + 0.095;
            const guard = makeMesh(`wheel_guard_${axleTag}${side}`, guardGeo, matDarkWood);
            guard.position.set(sgn * L.trackHalfW, guardY, zPos);
            chassisPivot.add(guard);
            makeStrutBetween(
                `guard_brace_${axleTag}${side}`,
                [sgn * (L.baseHalfW - 0.04), L.deckFloorY + 0.10, zPos],
                [sgn * L.trackHalfW, guardY - 0.01, zPos],
                0.042, matIron, { embed: 0.02, radialSeg: 8, parent: chassisPivot }
            );

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-16, 16] }
                })
                : chassisPivot;

            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            wPivot.add(
                makeMesh(`wheel_tire_${axleTag}${side}`, tireRingGeo, matWheelIron),
                makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood),
                makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelIron)
            );

            const cap = makeMesh(`wheel_cap_${axleTag}${side}`, hubCapGeo, matBrass);
            cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            cap.position.set(sgn * (wheelHalfW + 0.045), 0, 0);
            wPivot.add(cap);

            const spokeCount = 6;
            for (let s = 0; s < spokeCount; s++) {
                const ang = (s / spokeCount) * Math.PI * 2;
                const rMid = L.rHub * 0.72 + spokeLen * 0.5;
                const sp = makeMesh(`wheel_spoke_${axleTag}${side}_${s}`, spokeGeo, matWheelWood);
                sp.position.set(0, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
                sp.rotation.x = ang;
                wPivot.add(sp);

                const rivet = makeMesh(`wheel_stud_${axleTag}${side}_${s}`, tireStudGeo, matBrass);
                rivet.position.set(0, Math.cos(ang) * (L.rWheel + 0.008), Math.sin(ang) * (L.rWheel + 0.008));
                rivet.rotation.x = ang;
                wPivot.add(rivet);
            }
        }
    }
    tireRingGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    hubCapGeo.dispose();
    spokeGeo.dispose();
    tireStudGeo.dispose();
    guardGeo.dispose();

    // 3. Optional Lower Suspended Battering Ram
    if (hasBatteringRam) {
        const ramY = L.rWheel * 0.92;
        const ramBodyGeo = makeLatheProfile([
            [0, -L.ramLen * 0.5],
            [L.rRam * 0.88, -L.ramLen * 0.5],
            [L.rRam, 0],
            [L.rRam * 1.06, L.ramLen * 0.38],
            [0, L.ramLen * 0.38]
        ], 12);
        ramBodyGeo.rotateX(Math.PI * 0.5);
        const ramLog = markNamedPart(makeMesh('battering_ram_log', ramBodyGeo, matWood));
        ramLog.position.set(0, ramY, 0.24);
        chassisPivot.add(ramLog);
        ramBodyGeo.dispose();

        const ramHeadGeo = makeLatheProfile([
            [0, 0],
            [L.rRam * 1.18, 0],
            [L.rRam * 1.24, 0.16],
            [L.rRam * 0.85, 0.34],
            [0, 0.40]
        ], 12);
        ramHeadGeo.rotateX(Math.PI * 0.5);
        const ramHead = markNamedPart(makeMesh('battering_ram_head', ramHeadGeo, matIron));
        ramHead.position.set(0, ramY, 0.24 + L.ramLen * 0.34);
        chassisPivot.add(ramHead);
        ramHeadGeo.dispose();

        for (const [ci, cz] of [-0.65, 0.72].entries()) {
            for (const sgn of [-1, 1]) {
                makeStrutBetween(
                    `ram_chain_${ci}_${sgn > 0 ? 'l' : 'r'}`,
                    [sgn * 0.32, L.deckFloorY - 0.04, cz],
                    [sgn * L.rRam * 0.85, ramY + L.rRam * 0.65, cz],
                    0.026, matIron, { embed: 0.02, radialSeg: 6, parent: chassisPivot }
                );
            }
        }
    }

    // 4. Tapered Multi-Tier Armored Timber Belfry Tower
    const towerH = L.topDeckY - L.deckFloorY;
    const cornerPostBotX = L.baseHalfW - 0.16;
    const cornerPostBotZ = L.baseHalfD - 0.16;
    const cornerPostTopX = L.topHalfW - 0.12;
    const cornerPostTopZ = L.topHalfD - 0.12;

    const corners = [
        ['fl', 1, 1], ['fr', -1, 1],
        ['rl', 1, -1], ['rr', -1, -1]
    ];
    for (const [tag, sx, sz] of corners) {
        makeStrutBetween(
            `tower_post_${tag}`,
            [sx * cornerPostBotX, L.deckFloorY + 0.04, sz * cornerPostBotZ],
            [sx * cornerPostTopX, L.topDeckY + L.parapetH * 0.92, sz * cornerPostTopZ],
            [0.125, 0.105], matDarkWood, { embed: 0.03, radialSeg: 8, parent: chassisPivot }
        );
    }

    // Main Tapered Armored Timber Core (hollowed visually with recessed embrasures & iron bands)
    const hullTaper = L.topW / L.baseW;
    const towerCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.24, towerH, L.baseD - 0.24, 0.04, { segments: 2, smoothness: 2.4, taper: hullTaper }));
    const towerCore = markNamedPart(makeMesh('tower_armored_core', towerCoreGeo, matWood));
    towerCore.position.set(0, L.deckFloorY + towerH * 0.5, 0);
    chassisPivot.add(towerCore);
    towerCoreGeo.dispose();

    // Horizontal Iron Binding Bands & Exterior X-Bracing on Left/Right Flanks
    const tierCount = towerHeight >= 4.6 ? 3 : 2;
    for (let t = 0; t < tierCount; t++) {
        const frac = (t + 0.5) / tierCount;
        const yBand = L.deckFloorY + towerH * frac;
        const curW = L.baseW * (1 - frac * (1 - hullTaper)) - 0.16;
        const curD = L.baseD * (1 - frac * (1 - hullTaper)) - 0.16;

        const band = makeMesh(`tower_iron_band_${t}`, bakeConvexEdgeHighlight(makeRoundedBox(curW + 0.06, 0.11, curD + 0.06, 0.016, 1, 2.5)), matIron);
        band.position.set(0, yBand, 0);
        chassisPivot.add(band);

        // Front Recessed Arrow-Slit Embrasure
        const slit = makeMesh(`front_arrow_slit_${t}`, makeRecessedPanel(0.46, 0.58, 0.10, 0.08, 0.06, 0.012), matDarkWood);
        slit.position.set(0, yBand, curD * 0.5 + 0.04);
        chassisPivot.add(slit);

        // Side Armored Timber Shields / Loophole Plates
        for (const sgn of [-1, 1]) {
            const sidePanel = makeMesh(
                `side_armor_plate_${t}_${sgn > 0 ? 'l' : 'r'}`,
                makeRecessedPanel(0.09, 0.64, curD * 0.62, 0.075, 0.045, 0.012, { upAxis: sgn > 0 ? '+x' : '-x' }),
                matDarkWood
            );
            sidePanel.position.set(sgn * (curW * 0.5 + 0.035), yBand, 0);
            chassisPivot.add(sidePanel);
        }
    }

    // Diagonal Timber Bracing on Side Flanks
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const xBot = sgn * (cornerPostBotX + 0.03);
        const xTop = sgn * (cornerPostTopX + 0.03);
        makeStrutBetween(`side_brace_a_${tag}`, [xBot, L.deckFloorY + 0.25, -cornerPostBotZ + 0.15], [xTop, L.topDeckY - 0.20, cornerPostTopZ - 0.15], 0.052, matDarkWood, { embed: 0.02, radialSeg: 6, parent: chassisPivot });
        makeStrutBetween(`side_brace_b_${tag}`, [xBot, L.deckFloorY + 0.25, cornerPostBotZ - 0.15], [xTop, L.topDeckY - 0.20, -cornerPostTopZ + 0.15], 0.052, matDarkWood, { embed: 0.02, radialSeg: 6, parent: chassisPivot });
    }

    // 5. Rear Boarding Door Alcove & Siege Ladder (Back-3/4 Polish)
    const rearAlcove = makeMesh('rear_entry_alcove', makeRecessedPanel(0.86, 1.42, 0.18, 0.09, 0.12, 0.016, { upAxis: '-z' }), matDarkWood);
    rearAlcove.position.set(0, L.deckFloorY + 0.82, -L.baseHalfD + 0.08);
    chassisPivot.add(rearAlcove);

    const ladderBotZ = -L.baseHalfD - 0.16;
    const ladderTopZ = -L.topHalfD - 0.06;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `rear_ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.30, L.deckFloorY + 0.06, ladderBotZ],
            [sgn * 0.30, L.topDeckY + 0.14, ladderTopZ],
            0.036, matDarkWood, { embed: 0.02, radialSeg: 6, parent: chassisPivot }
        );
    }
    const rungCount = 6;
    for (let r = 0; r < rungCount; r++) {
        const f = (r + 0.5) / rungCount;
        const ry = L.deckFloorY + 0.16 + f * (towerH - 0.12);
        const rz = ladderBotZ + f * (ladderTopZ - ladderBotZ);
        makeStrutBetween(`rear_ladder_rung_${r}`, [-0.30, ry, rz], [0.30, ry, rz], 0.024, matWood, { embed: 0.015, radialSeg: 6, parent: chassisPivot });
    }

    // 6. Upper Assault Deck, Crenelated Battlements & Winch Mechanism (Top-Down Polish)
    const upperFloor = markNamedPart(makeMesh('upper_assault_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.topW + 0.28, 0.18, L.topD + 0.28, 0.028, 2, 2.4)), matDarkWood));
    upperFloor.position.set(0, L.topDeckY, 0);
    chassisPivot.add(upperFloor);

    // Side & Rear Crenelated Parapet Walls
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.parapetH, L.topD + 0.18, 0.02, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sw = makeMesh(`parapet_side_${tag}`, sideWallGeo, matWood);
        sw.position.set(sgn * (L.topHalfW + 0.06), L.topDeckY + L.parapetH * 0.5 + 0.06, 0);
        chassisPivot.add(sw);

        const capStrip = makeMesh(`parapet_iron_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.17, 0.07, L.topD + 0.20, 0.012, 1, 2.5)), matIron);
        capStrip.position.set(sgn * (L.topHalfW + 0.06), L.topDeckY + L.parapetH + 0.08, 0);
        chassisPivot.add(capStrip);
    }
    sideWallGeo.dispose();

    const rearWall = makeMesh('parapet_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.topW + 0.04, L.parapetH * 0.85, 0.14, 0.02, 2, 2.4)), matWood);
    rearWall.position.set(0, L.topDeckY + L.parapetH * 0.425 + 0.06, -(L.topHalfD + 0.06));
    chassisPivot.add(rearWall);

    // Drawbridge Winch Drum & Crank on Upper Deck
    const winchDrumGeo = makeLatheProfile([[0, -0.46], [0.13, -0.46], [0.11, -0.34], [0.11, 0.34], [0.13, 0.46], [0, 0.46]], 12);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('winch_drum', winchDrumGeo, matDarkWood);
    winchDrum.position.set(0, L.topDeckY + 0.44, -L.topHalfD * 0.32);
    chassisPivot.add(winchDrum);
    winchDrumGeo.dispose();

    for (const sgn of [-1, 1]) {
        const post = makeMesh(`winch_stand_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.48, 0.14, 0.015, 1, 2.4)), matIron);
        post.position.set(sgn * 0.50, L.topDeckY + 0.30, -L.topHalfD * 0.32);
        chassisPivot.add(post);
    }

    // 7. Articulated Front Assault Drawbridge (Zeroed Pivot + Offset Sink)
    const drawbridgePivot = markNamedPart(mountPivotAtLocal('drawbridge_pivot', chassisPivot, [0, L.topDeckY + 0.10, L.topHalfD + 0.12], {
        role: 'ramp_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 92] }
    }));
    const drawbridgeOffset = makeOffsetGroup(drawbridgePivot, 'drawbridge_offset', { rot: [openAmount * Math.PI * 0.48, 0, 0] });

    const bridgeSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeThick, 0.02, 2, 2.4));
    const bridgeSlab = markNamedPart(makeMesh('drawbridge_plank_deck', bridgeSlabGeo, matWood));
    bridgeSlab.position.set(0, L.bridgeH * 0.5, 0);
    drawbridgeOffset.add(bridgeSlab);
    bridgeSlabGeo.dispose();

    for (let b = 0; b < 3; b++) {
        const by = 0.22 + b * (L.bridgeH * 0.38);
        const strap = makeMesh(`drawbridge_iron_strap_${b}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.04, 0.09, L.bridgeThick + 0.032, 0.012, 1, 2.5)), matIron);
        strap.position.set(0, by, 0);
        drawbridgeOffset.add(strap);
    }

    // Iron Boarding Hooks at Top of Drawbridge
    for (const sgn of [-1, 1]) {
        const hook = makeMesh(`drawbridge_hook_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.20, 0.16, 0.014, 1, 2.5)), matIron);
        hook.position.set(sgn * (L.bridgeW * 0.34), L.bridgeH + 0.06, 0.04);
        drawbridgeOffset.add(hook);
    }

    // 512px Heraldic Siege Crest Decal on Outer Drawbridge Face
    mountSurfaceDecal('drawbridge_crest_decal', bridgeSlab, matCrestDecal, [L.bridgeW * 0.62, L.bridgeW * 0.62], {
        face: '+z', surfaceOffset: 0.006, conformToSurface: 'auto', parent: drawbridgeOffset
    });

    // 8. Corner Siege Braziers (Night Mode Focal Accents <= 10%)
    const brazierBowlGeo = makeLatheProfile([[0, 0], [0.08, 0], [0.16, 0.12], [0.18, 0.20], [0.13, 0.20], [0.10, 0.11], [0, 0.09]], 10);
    const emberGeo = makeLatheProfile([[0, 0], [0.11, 0.02], [0.09, 0.10], [0, 0.14]], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.topHalfW + 0.24);
        const by = L.topDeckY + L.parapetH * 0.85;
        const bz = L.topHalfD + 0.04;

        makeStrutBetween(`brazier_arm_${tag}`, [sgn * (L.topHalfW + 0.04), by - 0.10, bz], [bx, by + 0.04, bz], 0.028, matIron, { embed: 0.02, radialSeg: 6, parent: chassisPivot });
        const bowl = makeMesh(`siege_brazier_${tag}`, brazierBowlGeo, matIron);
        bowl.position.set(bx, by, bz);
        const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false);
        ember.position.set(bx, by + 0.10, bz);
        chassisPivot.add(bowl, ember);
    }
    brazierBowlGeo.dispose();
    emberGeo.dispose();

    // 9. Macro Hero Asymmetry: Left-Side Heraldic War Banner + Right-Side Side Shield Rack
    const poleX = L.topHalfW + 0.16;
    const poleZ = -L.topHalfD * 0.45;
    makeStrutBetween('war_banner_pole', [poleX, L.topDeckY + 0.10, poleZ], [poleX, L.topDeckY + L.parapetH + 1.48, poleZ], 0.032, matDarkWood, { embed: 0.02, radialSeg: 8, parent: chassisPivot });
    makeStrutBetween('war_banner_crossbar', [poleX, L.topDeckY + L.parapetH + 1.32, poleZ - 0.34], [poleX, L.topDeckY + L.parapetH + 1.32, poleZ + 0.34], 0.022, matBrass, { embed: 0.015, radialSeg: 6, parent: chassisPivot });

    const bannerGeo = makeSubdividedSheet(0.60, 1.15, 0.014, { segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.08, pleatAmp: 0.022, pleatCount: 2, centered: false });
    const bannerMesh = markNamedPart(makeMesh('war_banner_cloth', bannerGeo, matCloth));
    bannerMesh.rotation.y = Math.PI * 0.5;
    bannerMesh.position.set(poleX + 0.02, L.topDeckY + L.parapetH + 1.30, poleZ);
    bannerMesh.receiveShadow = false;
    chassisPivot.add(bannerMesh);
    bannerGeo.dispose();

    // Right-Side Asymmetric Spare Pavise Shield Mounted on Upper Flank
    const pavise = makeMesh('side_pavise_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.96, 0.54, 0.024, 2, 2.5)), matIron);
    pavise.position.set(-(L.topHalfW + 0.16), L.topDeckY + L.parapetH * 0.48, -0.18);
    pavise.rotation.x = (rand() - 0.5) * 0.06;
    chassisPivot.add(pavise);

    // 10. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.topDeckY + 0.10, -0.12], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', chassisPivot, [0, L.topDeckY + L.parapetH * 0.72, L.topHalfD + 0.14], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', chassisPivot, [0, L.topDeckY + L.parapetH + 0.10, L.topHalfD - 0.16], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_siege_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_siege_drawbridge', type: 'box', parentNode: drawbridgeOffset,
        center: [0, L.bridgeH * 0.5, 0], halfExtents: [L.bridgeW * 0.5, L.bridgeH * 0.5, L.bridgeThick * 0.6],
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