// Asset: shopkeeper_wooden_wagon | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Hero-stylized merchant wooden wagon with 4 spoked steering/rolling wheels, arched striped canopy,
// fold-out vending counter, hinged rear tailgate, hanging brass lantern, 512px signboard, and cargo.

export const meta = {
    id: 'shopkeeper_wooden_wagon',
    name: 'Shopkeeper Wooden Wagon',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'shop_counter'],
    sceneTags: ['vehicle', 'wagon', 'merchant', 'shopkeeper', 'wooden', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'merchant_oak', options: ['merchant_oak', 'apothecary_pine', 'caravan_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wagonLength: { type: 'number', group: 'proportion', default: 3.4, min: 2.9, max: 3.9, step: 0.25 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Merchant Oak', values: { colorway: 'merchant_oak', accentColor: '', wagonLength: 3.4, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Flatbed', values: { colorway: 'apothecary_pine', accentColor: '', wagonLength: 2.9, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Caravan Open', values: { colorway: 'caravan_crimson', accentColor: '', wagonLength: 3.9, hasCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Peddler', values: { colorway: 'merchant_oak', accentColor: '#FF9E2C', wagonLength: 3.65, hasCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Market Cart', values: { colorway: 'caravan_crimson', accentColor: '#2F6FD6', wagonLength: 3.15, hasCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['merchant_market_stall', 'wooden_supply_crate_stack', 'medieval_tavern_signpost', 'draft_horse_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['merchant_oak', 'apothecary_pine', 'caravan_crimson'], 'merchant_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wagonLength = clamp(options.wagonLength, 2.9, 3.9, 3.4);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wagonLength, hasCanopy, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        merchant_oak: { wood: '#9C6B3F', woodDark: '#5E3C20', canvas: '#F2E6D0', stripe: '#C93B4B', leather: '#6B4024', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C', potion: '#34D399' },
        apothecary_pine: { wood: '#846244', woodDark: '#473322', canvas: '#E8EFE6', stripe: '#3B8C5A', leather: '#52341F', brass: '#CFA04E', iron: '#353C45', glow: '#00E5FF', potion: '#00E5FF' },
        caravan_crimson: { wood: '#8B4F3A', woodDark: '#4E281E', canvas: '#F6EBDC', stripe: '#2F6FD6', leather: '#5A3122', brass: '#DEB052', iron: '#323840', glow: '#FF9E2C', potion: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.merchant_oak;
    const stripeHex = resolveHex(accentColor, pal.stripe);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        length: wagonLength * S,
        bedW: 1.48 * S,
        rWheel: 0.45 * S,
        wheelW: 0.11 * S,
        trackHalfW: 0.92 * S,
        frontAxleZ: wagonLength * 0.28 * S,
        rearAxleZ: -wagonLength * 0.28 * S,
        bedFloorY: 0.76 * S,
        bedThick: 0.09 * S,
        sideWallH: 0.56 * S,
        railTopY: 1.32 * S,
        cargoFrontZ: wagonLength * 0.17 * S,
        cargoRearZ: -wagonLength * 0.46 * S,
        driverBenchZ: wagonLength * 0.34 * S,
        canopyArchH: 0.94 * S,
        rHub: 0.095 * S,
        rBarrel: 0.18 * S,
        rLantern: 0.085 * S
    });

    const matWood = makeMat('mat_wagon_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matWoodDark = makeMat('mat_wagon_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matCanvas = makeMat('mat_wagon_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matStripe = makeMat('mat_wagon_stripe', 'cloth_accent', { color: stripeHex, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_wagon_leather', 'primary_surface', { color: pal.leather, roughness: 0.64, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_wagon_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_wagon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.woodDark, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matBasket = makeMat('mat_wagon_basket', 'secondary_trim', { color: '#C6995C', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_wagon_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matPotionGlow = makeMat('mat_potion_glow', 'emissive_core', {
        color: pal.potion, roughness: 0.12, metalness: 0.08,
        emissive: pal.potion, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: pal.potion, dayEmissiveIntensity: 0.18, nightEmissive: pal.potion, nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const matShopSign = makeCanvasDecal('mat_shop_sign', (ctx, w, h) => {
        ctx.fillStyle = '#4B2E19';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 18;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#F7E7C4';
        ctx.font = 'bold 62px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MERCHANT', w * 0.5, h * 0.34, w * 0.82);
        ctx.fillStyle = '#E8B858';
        ctx.font = 'bold 48px Georgia, serif';
        ctx.fillText('GOODS & CURIOS', w * 0.5, h * 0.66, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.06, transparent: false });

    const matSideEmblem = makeCanvasDecal('mat_side_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#5E3C20';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.37, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F5DFB0';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GUILD', w * 0.5, h * 0.42, w * 0.68);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 40px Georgia, serif';
        ctx.fillText('EST. 1420', w * 0.5, h * 0.62, w * 0.64);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.58, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.merchant_oak;
        const sx = rHex(applied.accentColor, p.stripe);
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wagon_wood) matByName.mat_wagon_wood.color.set(p.wood);
        if (matByName.mat_wagon_wood_dark) matByName.mat_wagon_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.woodDark);
        if (matByName.mat_wagon_canvas) matByName.mat_wagon_canvas.color.set(p.canvas);
        if (matByName.mat_wagon_stripe) matByName.mat_wagon_stripe.color.set(sx);
        if (matByName.mat_wagon_leather) matByName.mat_wagon_leather.color.set(p.leather);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(gx);
            setDayEmissive(matByName.mat_lantern_glow, gx, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, gx, 1.65);
        }
        if (matByName.mat_potion_glow) {
            matByName.mat_potion_glow.color.set(p.potion);
            setDayEmissive(matByName.mat_potion_glow, p.potion, 0.18);
            setNightEmissive(matByName.mat_potion_glow, p.potion, 1.25);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    // ---- 1. Undercarriage Rails, Bolsters, Leaf Springs & Draft Shafts ----
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.10 * S, L.length * 0.94, 0.016 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`chassis_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matWoodDark);
        rail.position.set(sgn * (L.bedW * 0.36), L.bedFloorY - 0.075 * S, 0);
        chassisPivot.add(rail);
    }
    railGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.96, 0.11 * S, 0.14 * S, 0.018 * S, 2, 2.4));
    for (const [tag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        const bolster = makeMesh(`axle_bolster_${tag}`, bolsterGeo, matWoodDark);
        bolster.position.set(0, L.bedFloorY - 0.13 * S, zPos);
        chassisPivot.add(bolster);

        makeStrutBetween(`axle_shaft_${tag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });

        for (const sgn of [-1, 1]) {
            const sx = sgn * (L.bedW * 0.36);
            const springPts = [
                [sx, L.bedFloorY - 0.09 * S, zPos - 0.28 * S],
                [sx, L.rWheel + 0.02 * S, zPos],
                [sx, L.bedFloorY - 0.09 * S, zPos + 0.28 * S]
            ];
            const springGeo = makeTaperedTube(springPts, [0.022 * S, 0.028 * S, 0.022 * S], 10, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
            chassisPivot.add(makeMesh(`leaf_spring_${tag}_${sgn > 0 ? 'l' : 'r'}`, springGeo, matIron));
            springGeo.dispose();
        }
    }
    bolsterGeo.dispose();

    // Front horse/draft shafts (+Z) & singletree crossbar
    const shaftLen = 0.86 * S;
    for (const sgn of [-1, 1]) {
        const shaftPts = [
            [sgn * 0.40 * S, L.bedFloorY - 0.12 * S, L.frontAxleZ],
            [sgn * 0.36 * S, L.bedFloorY - 0.06 * S, L.length * 0.5 + shaftLen * 0.45],
            [sgn * 0.34 * S, L.bedFloorY - 0.02 * S, L.length * 0.5 + shaftLen]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, [0.036 * S, 0.030 * S, 0.024 * S], 10, 8, { profile: 'round' });
        chassisPivot.add(makeMesh(`draft_shaft_${sgn > 0 ? 'l' : 'r'}`, shaftGeo, matWoodDark));
        shaftGeo.dispose();

        const tipRing = makeMesh(`hitch_ring_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.036 * S, 0.010 * S, 6, 12), matBrass);
        tipRing.position.set(sgn * 0.34 * S, L.bedFloorY - 0.02 * S, L.length * 0.5 + shaftLen + 0.01 * S);
        chassisPivot.add(tipRing);
    }
    makeStrutBetween('singletree_bar', [-0.42 * S, L.bedFloorY - 0.08 * S, L.length * 0.5 + 0.18 * S], [0.42 * S, L.bedFloorY - 0.08 * S, L.length * 0.5 + 0.18 * S], 0.028 * S, matWoodDark, { embed: 0.02 * S, parent: chassisPivot });

    // ---- 2. Four Articulated Spoked Wooden Wheels (radial_x AO) ----
    const rimTireGeo = new THREE.TorusGeometry(L.rWheel - 0.024 * S, 0.024 * S, 8, 22);
    rimTireGeo.rotateY(Math.PI * 0.5);
    const felloeGeo = new THREE.TorusGeometry(L.rWheel - 0.056 * S, 0.034 * S, 8, 22);
    felloeGeo.rotateY(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -0.075 * S], [L.rHub * 0.82, -0.075 * S], [L.rHub, -0.038 * S],
        [L.rHub, 0.038 * S], [L.rHub * 0.82, 0.075 * S], [0, 0.075 * S]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);
    const hubCapGeo = makeLatheProfile([
        [0, 0.070 * S], [L.rHub * 0.56, 0.070 * S], [L.rHub * 0.48, 0.105 * S], [0, 0.112 * S]
    ], 10);
    hubCapGeo.rotateZ(Math.PI * 0.5);
    const spokeLen = L.rWheel - 0.085 * S;
    const spokeGeo = makeRoundedBox(0.034 * S, spokeLen, 0.038 * S, 0.008 * S, 1, 2.4);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            wPivot.add(makeMesh(`wheel_tire_${axleTag}${side}`, rimTireGeo, matWheelIron));
            wPivot.add(makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood));
            wPivot.add(makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelWood));

            const cap = makeMesh(`wheel_cap_${axleTag}${side}`, hubCapGeo, matWheelBrass);
            if (sgn > 0) cap.rotation.y = Math.PI;
            wPivot.add(cap);

            for (let i = 0; i < 8; i++) {
                const ang = (i / 8) * Math.PI * 2;
                const sp = makeMesh(`wheel_spoke_${axleTag}${side}_${i}`, spokeGeo, matWheelWood);
                sp.rotation.x = ang;
                sp.position.set(0, Math.cos(ang) * (spokeLen * 0.5), Math.sin(ang) * (spokeLen * 0.5));
                wPivot.add(sp);
            }
        }
    }
    rimTireGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    hubCapGeo.dispose();
    spokeGeo.dispose();

    // ---- 3. Wagon Bed Deck, Side Walls, Stanchions & Driver's Box ----
    const bedDeck = markNamedPart(makeMesh('wagon_bed_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedThick, L.length, 0.018 * S, 2, 2.3)), matWood));
    bedDeck.position.set(0, L.bedFloorY, 0);
    chassisPivot.add(bedDeck);

    const cargoLen = L.cargoFrontZ - L.cargoRearZ;
    const cargoMidZ = (L.cargoFrontZ + L.cargoRearZ) * 0.5;
    const wallThick = 0.065 * S;

    const sideWallL = markNamedPart(makeMesh('wagon_wall_l', makeRecessedPanel(wallThick, L.sideWallH, cargoLen, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '+x' }), matWood));
    sideWallL.position.set(L.bedW * 0.5 - wallThick * 0.5, L.bedFloorY + L.sideWallH * 0.5 + 0.02 * S, cargoMidZ);
    const sideWallR = markNamedPart(makeMesh('wagon_wall_r', makeRecessedPanel(wallThick, L.sideWallH, cargoLen, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '-x' }), matWood));
    sideWallR.position.set(-L.bedW * 0.5 + wallThick * 0.5, L.bedFloorY + L.sideWallH * 0.5 + 0.02 * S, cargoMidZ);
    chassisPivot.add(sideWallL, sideWallR);

    // Mount guild emblem decal on unobstructed -X side wall
    mountSurfaceDecal('wagon_guild_emblem', sideWallR, matSideEmblem, [0.38 * S, 0.38 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    // Front bulkhead separating cargo from driver's box
    const frontBulkhead = makeMesh('cargo_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, L.sideWallH, 0.065 * S, 0.014 * S, 2, 2.4)), matWoodDark);
    frontBulkhead.position.set(0, L.bedFloorY + L.sideWallH * 0.5 + 0.02 * S, L.cargoFrontZ);
    chassisPivot.add(frontBulkhead);

    // Top rub-rails & vertical oak stanchions + iron brackets
    const rubRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.055 * S, cargoLen + 0.08 * S, 0.012 * S, 2, 2.3));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.sideWallH + 0.06 * S, 0.075 * S, 0.012 * S, 2, 2.3));
    const bracketGeo = makeRoundedBox(0.092 * S, 0.048 * S, 0.092 * S, 0.008 * S, 1, 2.4);
    const postZs = [L.cargoRearZ + 0.04 * S, cargoMidZ, L.cargoFrontZ];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rub = makeMesh(`side_rub_rail_${tag}`, rubRailGeo, matWoodDark);
        rub.position.set(sgn * (L.bedW * 0.5 - 0.025 * S), L.railTopY + 0.01 * S, cargoMidZ);
        chassisPivot.add(rub);

        for (let i = 0; i < postZs.length; i++) {
            const p = makeMesh(`side_post_${tag}_${i}`, postGeo, matWoodDark);
            p.position.set(sgn * (L.bedW * 0.5 - 0.02 * S), L.bedFloorY + L.sideWallH * 0.5 + 0.02 * S, postZs[i]);
            chassisPivot.add(p);

            const br = makeMesh(`iron_bracket_${tag}_${i}`, bracketGeo, matIron);
            br.position.set(sgn * (L.bedW * 0.5 - 0.02 * S), L.bedFloorY + 0.06 * S, postZs[i]);
            chassisPivot.add(br);
        }
    }
    rubRailGeo.dispose();
    postGeo.dispose();
    bracketGeo.dispose();

    // Driver's bench, leather cushion, angled footboard & handbrake lever
    const benchBase = makeMesh('driver_bench_base', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.88, 0.28 * S, 0.42 * S, 0.02 * S, 2, 2.3)), matWoodDark);
    benchBase.position.set(0, L.bedFloorY + 0.16 * S, L.driverBenchZ - 0.06 * S);
    const benchCushion = markNamedPart(makeMesh('driver_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.84, 0.09 * S, 0.40 * S, 0.032 * S, 2, 2.2)), matLeather));
    benchCushion.position.set(0, L.bedFloorY + 0.33 * S, L.driverBenchZ - 0.06 * S);
    const footboard = makeMesh('driver_footboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.90, 0.34 * S, 0.065 * S, 0.016 * S, 2, 2.3)), matWood);
    footboard.position.set(0, L.bedFloorY + 0.18 * S, L.length * 0.5 - 0.04 * S);
    footboard.rotation.x = 0.24;
    const brakeLever = makeMesh('handbrake_lever', makeTaperedTube([[0, 0, 0], [0, 0.42 * S, 0.06 * S]], [0.016 * S, 0.014 * S], 6, 8), matIron);
    brakeLever.position.set(-L.bedW * 0.44, L.bedFloorY + 0.08 * S, L.driverBenchZ + 0.06 * S);
    const brakeGrip = makeMesh('handbrake_grip', makeRoundedBox(0.038 * S, 0.09 * S, 0.038 * S, 0.012 * S, 1, 2.4), matBrass);
    brakeGrip.position.set(-L.bedW * 0.44, L.bedFloorY + 0.52 * S, L.driverBenchZ + 0.12 * S);
    chassisPivot.add(benchBase, benchCushion, footboard, brakeLever, brakeGrip);

    // ---- 4. Articulated Rear Tailgate Ramp (tailgate_pivot) ----
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY + 0.04 * S, L.cargoRearZ], {
        role: 'hinge_door', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const tailgateOff = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * 1.42, 0, 0] });
    const tailgatePanel = makeMesh('tailgate_panel', makeRecessedPanel(L.bedW - 0.10 * S, L.sideWallH - 0.04 * S, 0.062 * S, 0.045 * S, 0.020 * S, 0.008 * S, { upAxis: '-z' }), matWood);
    tailgatePanel.position.set(0, (L.sideWallH - 0.04 * S) * 0.5, 0);
    tailgateOff.add(tailgatePanel);

    const hingeStrapGeo = makeRoundedBox(0.055 * S, 0.24 * S, 0.016 * S, 0.005 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const strap = makeMesh(`tailgate_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeStrapGeo, matIron);
        strap.position.set(sgn * (L.bedW * 0.34), 0.14 * S, -0.035 * S);
        tailgateOff.add(strap);
    }
    hingeStrapGeo.dispose();

    // ---- 5. Articulated Side Shop Counter Flap (+X Hero Asymmetry) ----
    const counterFlapPivot = markNamedPart(mountPivotAtLocal('counter_flap_pivot', chassisPivot, [L.bedW * 0.5 + 0.018 * S, L.railTopY - 0.03 * S, cargoMidZ], {
        role: 'hinge_flap', axes: ['z'], limitsDeg: { z: [-92, 0] }, defaultOpenRatio: openAmount
    }));
    const counterFlapOff = makeOffsetGroup(counterFlapPivot, 'counter_flap_offset', { rot: [0, 0, -openAmount * Math.PI * 0.48] });
    const counterBoard = makeMesh('shop_counter_board', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.38 * S, cargoLen * 0.72, 0.012 * S, 2, 2.3)), matWoodDark);
    counterBoard.position.set(0.022 * S, -0.19 * S, 0);
    const counterTrim = makeMesh('shop_counter_trim', makeRoundedBox(0.056 * S, 0.042 * S, cargoLen * 0.74, 0.008 * S, 1, 2.4), matBrass);
    counterTrim.position.set(0.022 * S, -0.37 * S, 0);
    counterFlapOff.add(counterBoard, counterTrim);

    // ---- 6. Hanging Brass Lantern, Shop Signboard (+X) & Lashed Water Barrel (-X) ----
    const lanternPostPts = [
        [L.bedW * 0.5 - 0.02 * S, L.railTopY, L.cargoFrontZ],
        [L.bedW * 0.5 + 0.10 * S, L.railTopY + 0.42 * S, L.cargoFrontZ + 0.08 * S],
        [L.bedW * 0.5 + 0.28 * S, L.railTopY + 0.48 * S, L.cargoFrontZ + 0.14 * S],
        [L.bedW * 0.5 + 0.30 * S, L.railTopY + 0.40 * S, L.cargoFrontZ + 0.14 * S]
    ];
    const lanternArm = makeMesh('lantern_iron_arm', makeTaperedTube(lanternPostPts, 0.015 * S, 10, 6), matIron);
    chassisPivot.add(lanternArm);

    const lx = L.bedW * 0.5 + 0.30 * S;
    const ly = L.railTopY + 0.25 * S;
    const lz = L.cargoFrontZ + 0.14 * S;
    const lanternCapGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.15, 0.02 * S], [L.rLantern * 0.45, 0.09 * S], [0, 0.11 * S]], 8);
    const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(lx, ly + 0.07 * S, lz);
    const lanternBase = makeMesh('lantern_base', makeLatheProfile([[0, 0], [L.rLantern * 0.95, 0.01 * S], [L.rLantern * 0.85, 0.045 * S], [0, 0.045 * S]], 8), matBrass);
    lanternBase.position.set(lx, ly - 0.095 * S, lz);
    const lanternGlass = makeMesh('lantern_glass', makeLatheProfile([[0, -0.055 * S], [L.rLantern * 0.78, -0.055 * S], [L.rLantern * 0.88, 0.07 * S], [0, 0.07 * S]], 8), matGlass, false);
    lanternGlass.position.set(lx, ly, lz);
    const lanternCore = markNamedPart(makeMesh('lantern_core', makeRoundedBox(L.rLantern * 0.62, 0.075 * S, L.rLantern * 0.62, 0.018 * S, 1, 2.2), matLanternGlow, false));
    lanternCore.position.set(lx, ly - 0.005 * S, lz);
    chassisPivot.add(lanternCap, lanternBase, lanternGlass, lanternCore);
    lanternCapGeo.dispose();

    // Hanging wooden shop signboard on +X rear-mid post
    const signZ = L.cargoRearZ + 0.42 * S;
    const signBracket = makeMesh('sign_bracket', makeTaperedTube([
        [L.bedW * 0.5 - 0.02 * S, L.railTopY + 0.22 * S, signZ],
        [L.bedW * 0.5 + 0.46 * S, L.railTopY + 0.22 * S, signZ]
    ], 0.014 * S, 6, 6), matIron);
    const signBoard = markNamedPart(makeMesh('shop_signboard', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.22 * S, 0.036 * S, 0.008 * S, 2, 2.4)), matWoodDark));
    signBoard.position.set(L.bedW * 0.5 + 0.26 * S, L.railTopY + 0.07 * S, signZ);
    signBoard.rotation.z = (rand() - 0.5) * 0.06;
    chassisPivot.add(signBracket, signBoard);

    mountSurfaceDecal('shop_sign_front', signBoard, matShopSign, [0.38 * S, 0.19 * S], { face: '+z', surfaceOffset: 0.0045, parent: signBoard });
    mountSurfaceDecal('shop_sign_back', signBoard, matShopSign, [0.38 * S, 0.19 * S], { face: '-z', surfaceOffset: 0.0045, parent: signBoard });

    // Rear carriage tail lamp on -X rear corner post
    const rLampX = -L.bedW * 0.5 - 0.06 * S;
    const rLampY = L.railTopY + 0.10 * S;
    const rLampZ = L.cargoRearZ + 0.02 * S;
    makeStrutBetween('rear_lamp_bracket', [-L.bedW * 0.5 + 0.02 * S, L.railTopY - 0.02 * S, rLampZ], [rLampX, rLampY, rLampZ], 0.014 * S, matIron, { embed: 0.015 * S, parent: chassisPivot });
    const rearLampHousing = makeMesh('rear_lamp_housing', makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.018 * S, 2, 2.4), matBrass);
    rearLampHousing.position.set(rLampX, rLampY, rLampZ);
    const rearLampLens = makeMesh('rear_lamp_lens', makeRoundedBox(0.065 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.4), matLanternGlow, false);
    rearLampLens.position.set(rLampX, rLampY, rLampZ - 0.056 * S);
    chassisPivot.add(rearLampHousing, rearLampLens);

    // Side-lashed water barrel on -X flank
    const barrelGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rBarrel * 0.80, -0.22 * S], [L.rBarrel, -0.06 * S],
        [L.rBarrel, 0.06 * S], [L.rBarrel * 0.80, 0.22 * S], [0, 0.22 * S]
    ], 12);
    const sideBarrel = makeMesh('side_water_barrel', barrelGeo, matWoodDark);
    sideBarrel.position.set(-L.bedW * 0.5 - L.rBarrel * 0.72, L.bedFloorY + 0.28 * S, L.cargoFrontZ - 0.36 * S);
    sideBarrel.rotation.z = 0.06;
    const hoopGeo = new THREE.TorusGeometry(L.rBarrel * 0.94, 0.012 * S, 6, 14);
    hoopGeo.rotateX(Math.PI * 0.5);
    for (const dy of [-0.11 * S, 0.11 * S]) {
        const hoop = makeMesh(`side_barrel_hoop_${dy > 0 ? 'top' : 'bot'}`, hoopGeo, matIron);
        hoop.position.set(sideBarrel.position.x, sideBarrel.position.y + dy, sideBarrel.position.z);
        hoop.rotation.z = 0.06;
        chassisPivot.add(hoop);
    }
    chassisPivot.add(sideBarrel);

    // ---- 7. Cargo & Shop Merchandise Inside Wagon Bed ----
    const cargoBaseY = L.bedFloorY + L.bedThick * 0.5;
    const crateMain = makeMesh('cargo_crate_main', makeRecessedPanel(0.52 * S, 0.44 * S, 0.48 * S, 0.042 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }), matWood);
    crateMain.position.set(-0.34 * S, cargoBaseY + 0.22 * S, cargoMidZ + 0.26 * S);
    crateMain.rotation.y = 0.07;

    const crateSmall = makeMesh('cargo_crate_small', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.30 * S, 0.38 * S, 0.016 * S, 2, 2.4)), matWoodDark);
    crateSmall.position.set(-0.32 * S, cargoBaseY + 0.44 * S + 0.15 * S, cargoMidZ + 0.24 * S);
    crateSmall.rotation.y = -0.14;

    const cargoKeg = makeMesh('cargo_ale_keg', barrelGeo, matWood);
    cargoKeg.position.set(0.34 * S, cargoBaseY + 0.22 * S, cargoMidZ + 0.30 * S);
    cargoKeg.rotation.y = 0.35;

    const basketGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.22 * S, 0.26 * S], [0.20 * S, 0.28 * S], [0.15 * S, 0.04 * S], [0, 0.04 * S]
    ], 12);
    const merchBasket = makeMesh('merch_basket', basketGeo, matBasket);
    merchBasket.position.set(0.32 * S, cargoBaseY, cargoMidZ - 0.28 * S);

    const fabricRollGeo = makeLatheProfile([
        [0, -0.26 * S], [0.095 * S, -0.26 * S], [0.098 * S, 0.26 * S], [0, 0.26 * S]
    ], 10);
    fabricRollGeo.rotateX(Math.PI * 0.5);
    const fabricRoll1 = makeMesh('fabric_bolt_1', fabricRollGeo, matStripe);
    fabricRoll1.position.set(-0.32 * S, cargoBaseY + 0.095 * S, cargoMidZ - 0.34 * S);
    fabricRoll1.rotation.y = 0.18;
    const fabricRoll2 = makeMesh('fabric_bolt_2', fabricRollGeo, matCanvas);
    fabricRoll2.position.set(-0.14 * S, cargoBaseY + 0.095 * S, cargoMidZ - 0.36 * S);
    fabricRoll2.rotation.y = -0.12;

    const strongbox = makeMesh('merchant_strongbox', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.20 * S, 0.24 * S, 0.02 * S, 2, 2.3)), matIron);
    strongbox.position.set(0.02 * S, cargoBaseY + 0.10 * S, L.cargoFrontZ - 0.22 * S);
    const strongboxClasp = makeMesh('strongbox_clasp', makeRoundedBox(0.06 * S, 0.07 * S, 0.03 * S, 0.008 * S, 1, 2.4), matBrass);
    strongboxClasp.position.set(0.02 * S, cargoBaseY + 0.11 * S, L.cargoFrontZ - 0.345 * S);

    chassisPivot.add(crateMain, crateSmall, cargoKeg, merchBasket, fabricRoll1, fabricRoll2, strongbox, strongboxClasp);

    // 3 glowing apothecary potion bottles resting atop small crate
    const bottleGeo = makeLatheProfile([
        [0, 0], [0.045 * S, 0], [0.052 * S, 0.055 * S], [0.020 * S, 0.11 * S], [0.024 * S, 0.14 * S], [0, 0.14 * S]
    ], 8);
    const bottleOffsets = [[-0.08 * S, -0.04 * S], [0.04 * S, 0.06 * S], [0.07 * S, -0.07 * S]];
    for (let i = 0; i < bottleOffsets.length; i++) {
        const b = makeMesh(`potion_bottle_${i}`, bottleGeo, matPotionGlow, false);
        b.position.set(crateSmall.position.x + bottleOffsets[i][0], crateSmall.position.y + 0.15 * S, crateSmall.position.z + bottleOffsets[i][1]);
        chassisPivot.add(b);
    }
    bottleGeo.dispose();
    barrelGeo.dispose();
    hoopGeo.dispose();
    basketGeo.dispose();
    fabricRollGeo.dispose();

    // ---- 8. Optional Arched Striped Canvas Canopy (hasCanopy) ----
    let canopyGroup = null;
    if (hasCanopy) {
        canopyGroup = makeGroup('wagon_canopy_group');
        chassisPivot.add(canopyGroup);

        const canopyZStart = L.cargoRearZ - 0.08 * S;
        const canopyZEnd = L.driverBenchZ + 0.20 * S;
        const hoopCount = 4;
        const archPts = (z) => {
            const pts = [];
            for (let i = 0; i <= 10; i++) {
                const a = (i / 10) * Math.PI;
                pts.push([Math.cos(a) * (L.bedW * 0.50), L.railTopY + Math.sin(a) * L.canopyArchH, z]);
            }
            return pts;
        };

        for (let h = 0; h < hoopCount; h++) {
            const zH = canopyZStart + (h / (hoopCount - 1)) * (canopyZEnd - canopyZStart);
            const hoopTube = makeMesh(`canopy_hoop_${h}`, makeTaperedTube(archPts(zH), 0.024 * S, 14, 6), matWoodDark);
            canopyGroup.add(hoopTube);
        }

        // Ridge pole along canopy crown
        makeStrutBetween('canopy_ridge_pole', [0, L.railTopY + L.canopyArchH - 0.02 * S, canopyZStart - 0.06 * S], [0, L.railTopY + L.canopyArchH - 0.02 * S, canopyZEnd + 0.06 * S], 0.026 * S, matWoodDark, { parent: canopyGroup });

        // Arched canvas tarp via multi-station loft along Z
        const archProfile = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI;
            archProfile.push([Math.cos(a) * (L.bedW * 0.535), Math.sin(a) * (L.canopyArchH + 0.045 * S)]);
        }
        const tarpPath = [
            [0, L.railTopY, canopyZStart - 0.04 * S],
            [0, L.railTopY, (canopyZStart + canopyZEnd) * 0.5],
            [0, L.railTopY, canopyZEnd + 0.04 * S]
        ];
        const tarpStations = [
            { t: 0.0, profile: archProfile, scaleX: 1.02, scaleY: 1.03 },
            { t: 0.33, profile: archProfile, scaleX: 0.99, scaleY: 0.99 },
            { t: 0.67, profile: archProfile, scaleX: 0.99, scaleY: 0.99 },
            { t: 1.0, profile: archProfile, scaleX: 1.03, scaleY: 1.04 }
        ];
        const tarpGeo = makeLoftSurface(tarpPath, tarpStations, { tubularSeg: 18, radialSeg: 16, closed: false, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
        const tarpMesh = markNamedPart(makeMesh('canopy_canvas_tarp', tarpGeo, matCanvas));
        tarpMesh.receiveShadow = false;
        canopyGroup.add(tarpMesh);
        tarpGeo.dispose();

        // Merchant accent stripe bands draped over the canvas canopy
        const stripeZs = [
            canopyZStart + (canopyZEnd - canopyZStart) * 0.22,
            canopyZStart + (canopyZEnd - canopyZStart) * 0.50,
            canopyZStart + (canopyZEnd - canopyZStart) * 0.78
        ];
        for (let s = 0; s < stripeZs.length; s++) {
            const sz = stripeZs[s];
            const bandPts = [];
            for (let i = 0; i <= 12; i++) {
                const a = (i / 12) * Math.PI;
                bandPts.push([Math.cos(a) * (L.bedW * 0.548), L.railTopY + Math.sin(a) * (L.canopyArchH + 0.056 * S), sz]);
            }
            const bandGeo = makeTaperedTube(bandPts, 0.068 * S, 16, 6, { profile: 'strap', aspect: 0.16, normalHint: [0, 0, 1] });
            const bandMesh = makeMesh(`canopy_stripe_${s}`, bandGeo, matStripe);
            bandMesh.receiveShadow = false;
            canopyGroup.add(bandMesh);
            bandGeo.dispose();
        }

        // Side awning shade flap on +X shopkeeper side
        const awningFlap = makeMesh('shop_awning_flap', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.032 * S, cargoLen * 0.78, 0.008 * S, 2, 2.4)), matStripe);
        awningFlap.position.set(L.bedW * 0.5 + 0.21 * S, L.railTopY + 0.42 * S, cargoMidZ);
        awningFlap.rotation.z = -0.34;
        canopyGroup.add(awningFlap);
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.bedFloorY + 0.37 * S, L.driverBenchZ - 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0.02 * S, cargoBaseY + 0.02 * S, cargoMidZ - 0.18 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cargo_slot_2', chassisPivot, [0.34 * S, cargoBaseY + 0.28 * S, cargoMidZ - 0.28 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('tabletop_center', counterFlapOff, [0.022 * S, -0.19 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_wagon_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (canopyGroup) {
        addAutoCollider(canopyGroup, { name: 'col_wagon_canopy', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    }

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