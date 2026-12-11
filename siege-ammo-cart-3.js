// Asset: siege_ammo_cart | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized medieval siege ordnance wagon with 4 spoked iron-rimmed wheels, steerable front axle,
// hinged drop-down tailgate, cannonball pyramid, gunpowder kegs, ammo crate, optional canvas hoops, and amber lantern.

export const meta = {
    id: 'siege_ammo_cart',
    name: 'Siege Ammo Cart',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'ammo_resupply', 'openable_tailgate'],
    sceneTags: ['siege', 'medieval', 'military', 'cart', 'ammo', 'wagon', 'vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_oak', options: ['iron_oak', 'royal_crimson', 'blackpowder_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.3, min: 1.9, max: 2.7, step: 0.2 },
        hasCanopyHoops: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Siege Supply Standard',
            values: { colorway: 'iron_oak', accentColor: '', bedLength: 2.3, hasCanopyHoops: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Powder Cart',
            values: { colorway: 'blackpowder_slate', accentColor: '', bedLength: 1.9, hasCanopyHoops: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Royal Munitions',
            values: { colorway: 'royal_crimson', accentColor: '', bedLength: 2.7, hasCanopyHoops: true, openAmount: 0.75, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Watch Lantern',
            values: { colorway: 'blackpowder_slate', accentColor: '#FF9E2C', bedLength: 2.3, hasCanopyHoops: true, openAmount: 0.25, nightMode: true, scale: 0.95 }
        },
        alt_silhouette: {
            label: 'Open Artillery Wagon',
            values: { colorway: 'royal_crimson', accentColor: '#FFD166', bedLength: 2.5, hasCanopyHoops: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['siege_battering_ram', 'heavy_trebuchet_engine', 'fortified_siege_tower', 'iron_bombard_cannon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_oak', 'royal_crimson', 'blackpowder_slate'], 'iron_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.9, 2.7, 2.3);
    const hasCanopyHoops = options.hasCanopyHoops !== undefined ? Boolean(options.hasCanopyHoops) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasCanopyHoops, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        iron_oak: {
            wood: '#96633B', darkWood: '#5D3B20', iron: '#3A4049', brass: '#D4A24C',
            canvas: '#DFD2B8', banner: '#B8363B', leather: '#5A3A22', glow: '#FF9E2C'
        },
        royal_crimson: {
            wood: '#8A5634', darkWood: '#4E2E1A', iron: '#353C47', brass: '#DFB153',
            canvas: '#E7DEC8', banner: '#C93B4B', leather: '#4B2E1B', glow: '#FFB74D'
        },
        blackpowder_slate: {
            wood: '#6B523E', darkWood: '#3F3026', iron: '#2C313A', brass: '#C49545',
            canvas: '#BEB6A4', banner: '#3B6E8C', leather: '#3C281C', glow: '#FF8C24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_oak;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = roleProfile?.smoothness || 2.35;

    const L = strictLayout({
        S,
        bedLen: bedLength * S,
        bedOuterW: 1.20 * S,
        bedWallThick: 0.07 * S,
        bedInnerW: 1.06 * S,
        rWheel: 0.46 * S,
        tireW: 0.15 * S,
        trackHalfW: 0.88 * S,
        axleY: 0.46 * S,
        bedFloorBotY: 0.58 * S,
        bedFloorThick: 0.08 * S,
        bedFloorTopY: 0.66 * S,
        bedWallH: 0.54 * S,
        bedTopY: 1.20 * S,
        bedFrontZ: bedLength * 0.5 * S,
        bedRearZ: -bedLength * 0.5 * S,
        frontAxleZ: bedLength * 0.34 * S,
        rearAxleZ: -bedLength * 0.34 * S,
        rBall: 0.115 * S,
        rKeg: 0.185 * S,
        kegH: 0.48 * S,
        canopyPeakY: 1.98 * S,
        draftLen: 1.08 * S,
        hasCanopyHoops: hasCanopyHoops ? 1 : 0
    });

    const matWood = makeMat('mat_cart_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_cart_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.80, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCannonball = makeMat('mat_cannonball_iron', 'metal_hardware', {
        color: '#2F343D', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
    });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x'
    });
    const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matCanvas = makeMat('mat_cart_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBanner = makeMat('mat_cart_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_cart_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matRope = makeMat('mat_cart_rope', 'secondary_trim', {
        color: '#B89B6A', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFE5B4', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalHeraldry = makeCanvasDecal('decal_siege_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.banner,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5'
        });
        ctx.strokeStyle = pal.iron;
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.04, h * 0.04, w * 0.92, h * 0.92);
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.08 });

    const decalCrateStencil = makeCanvasDecal('decal_ammo_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#2B1F16';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#2B1F16';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORDNANCE', w * 0.5, h * 0.36, w * 0.80);
        ctx.fillStyle = pal.banner;
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('POWDER & SHOT', w * 0.5, h * 0.66, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_oak;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_cart_dark_wood) matByName.mat_cart_dark_wood.color.set(p.darkWood);
        if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
        if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
        if (matByName.mat_cart_canvas) matByName.mat_cart_canvas.color.set(p.canvas);
        if (matByName.mat_cart_banner) matByName.mat_cart_banner.color.set(p.banner);
        if (matByName.mat_cart_leather) matByName.mat_cart_leather.color.set(p.leather);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(gx);
            setDayEmissive(matByName.mat_lantern_core, gx, 0.35);
            setNightEmissive(matByName.mat_lantern_core, gx, 1.65);
        }
    });

    // ---- 1. Single-Root Vehicle Chassis Hierarchy ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // ---- 2. Underframe Timber Beams, Bolsters & Leaf Springs ----
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.11 * S, L.bedLen + 0.14 * S, 0.016 * S, 2, smooth));
    for (const sgn of [-1, 1]) {
        const beam = makeMesh(`chassis_beam_${sgn > 0 ? 'l' : 'r'}`, beamGeo, matDarkWood);
        beam.position.set(sgn * 0.42 * S, L.bedFloorBotY - 0.045 * S, 0);
        chassisPivot.add(beam);
    }
    beamGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedOuterW * 0.94, 0.11 * S, 0.14 * S, 0.018 * S, 2, smooth));
    for (const [tag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        const bolster = makeMesh(`axle_bolster_${tag}`, bolsterGeo, matDarkWood);
        bolster.position.set(0, L.axleY + 0.075 * S, zPos);
        chassisPivot.add(bolster);
        makeStrutBetween(`axle_shaft_${tag}`, [-L.trackHalfW, L.axleY, zPos], [L.trackHalfW, L.axleY, zPos], 0.046 * S, matIron, {
            embed: 0.02 * S, radialSeg: 10, parent: chassisPivot
        });
        for (const sgn of [-1, 1]) {
            const springPts = [
                [sgn * 0.42 * S, L.bedFloorBotY - 0.02 * S, zPos - 0.24 * S],
                [sgn * 0.42 * S, L.axleY + 0.04 * S, zPos],
                [sgn * 0.42 * S, L.bedFloorBotY - 0.02 * S, zPos + 0.24 * S]
            ];
            const springGeo = makeTaperedTube(springPts, 0.022 * S, 10, 6, { profile: 'strap', aspect: 1.6, normalHint: [1, 0, 0] });
            chassisPivot.add(makeMesh(`leaf_spring_${tag}${sgn > 0 ? 'l' : 'r'}`, springGeo, matIron));
            springGeo.dispose();
        }
    }
    bolsterGeo.dispose();

    // ---- 3. Hollow Timber Wagon Bed, Iron Brackets & Rivets ----
    const floorDeck = markNamedPart(makeMesh(
        'bed_floor_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedOuterW - 0.04 * S, L.bedFloorThick, L.bedLen, 0.016 * S, 2, smooth)),
        matWood
    ));
    floorDeck.position.set(0, L.bedFloorBotY + L.bedFloorThick * 0.5, 0);
    chassisPivot.add(floorDeck);

    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedWallThick, L.bedWallH, L.bedLen, 0.014 * S, 2, smooth));
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedWallThick + 0.024 * S, 0.055 * S, L.bedLen + 0.03 * S, 0.012 * S, 2, smooth));
    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.bedWallH + 0.04 * S, 0.075 * S, 0.008 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);

    let leftWallMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = markNamedPart(makeMesh(`bed_wall_${tag}`, sideWallGeo, matWood));
        wall.position.set(sgn * (L.bedOuterW * 0.5 - L.bedWallThick * 0.5), L.bedFloorTopY + L.bedWallH * 0.5 - 0.01 * S, 0);
        wall.userData.aoOccluder = false;
        chassisPivot.add(wall);
        if (sgn > 0) leftWallMesh = wall;

        const rail = makeMesh(`side_top_rail_${tag}`, topRailGeo, matIron);
        rail.position.set(sgn * (L.bedOuterW * 0.5 - L.bedWallThick * 0.5), L.bedTopY + 0.012 * S, 0);
        chassisPivot.add(rail);

        for (let i = 0; i < 4; i++) {
            const zRib = L.bedRearZ + 0.16 * S + (i / 3) * (L.bedLen - 0.32 * S);
            const rib = makeMesh(`side_rib_${tag}_${i}`, sideRibGeo, matIron);
            rib.position.set(sgn * (L.bedOuterW * 0.5 + 0.008 * S), L.bedFloorTopY + L.bedWallH * 0.5, zRib);
            chassisPivot.add(rib);

            const rTop = makeMesh(`rib_rivet_${tag}_${i}`, rivetGeo, matBrass, false);
            rTop.position.set(sgn * (L.bedOuterW * 0.5 + 0.024 * S), L.bedTopY - 0.08 * S, zRib);
            chassisPivot.add(rTop);
        }
    }
    sideWallGeo.dispose();
    topRailGeo.dispose();
    sideRibGeo.dispose();

    const frontWall = markNamedPart(makeMesh(
        'bed_front_wall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedOuterW, L.bedWallH + 0.14 * S, L.bedWallThick, 0.016 * S, 2, smooth)),
        matWood
    ));
    frontWall.position.set(0, L.bedFloorTopY + (L.bedWallH + 0.14 * S) * 0.5 - 0.01 * S, L.bedFrontZ - L.bedWallThick * 0.5);
    frontWall.userData.aoOccluder = false;
    chassisPivot.add(frontWall);

    // Corner iron L-brackets
    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.bedWallH + 0.06 * S, 0.085 * S, 0.012 * S, 2, 2.5));
    for (const sgnX of [-1, 1]) {
        for (const [zTag, zPos] of [['f', L.bedFrontZ - 0.01 * S], ['r', L.bedRearZ + 0.01 * S]]) {
            const post = makeMesh(`corner_bracket_${zTag}${sgnX > 0 ? 'l' : 'r'}`, cornerPostGeo, matIron);
            post.position.set(sgnX * (L.bedOuterW * 0.5 - 0.015 * S), L.bedFloorTopY + L.bedWallH * 0.5, zPos);
            chassisPivot.add(post);
        }
    }
    cornerPostGeo.dispose();

    // ---- 4. Front Driver Buckboard Bench & Twin Draft Shafts ----
    const driverSeatY = L.bedTopY + 0.06 * S;
    const driverBenchZ = L.bedFrontZ - 0.10 * S;
    const driverBench = markNamedPart(makeMesh(
        'driver_bench_seat',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedOuterW * 0.84, 0.08 * S, 0.34 * S, 0.018 * S, 2, smooth)),
        matLeather
    ));
    driverBench.position.set(0, driverSeatY, driverBenchZ);
    const driverBack = makeMesh(
        'driver_bench_back',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedOuterW * 0.80, 0.24 * S, 0.07 * S, 0.016 * S, 2, smooth)),
        matDarkWood
    );
    driverBack.position.set(0, driverSeatY + 0.15 * S, driverBenchZ - 0.15 * S);
    const footBoard = makeMesh(
        'driver_footboard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.06 * S, 0.30 * S, 0.014 * S, 2, smooth)),
        matDarkWood
    );
    footBoard.position.set(0, L.bedFloorTopY + 0.04 * S, L.bedFrontZ + 0.14 * S);
    footBoard.rotation.x = -0.22;
    chassisPivot.add(driverBench, driverBack, footBoard);

    // Twin forward draft shafts + cross yoke
    const draftEndZ = L.bedFrontZ + L.draftLen;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shaftPts = [
            [sgn * 0.36 * S, L.bedFloorBotY + 0.02 * S, L.bedFrontZ - 0.14 * S],
            [sgn * 0.32 * S, L.bedFloorBotY + 0.05 * S, L.bedFrontZ + L.draftLen * 0.5],
            [sgn * 0.26 * S, L.bedFloorBotY + 0.10 * S, draftEndZ]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, [0.042 * S, 0.036 * S, 0.028 * S], 10, 8, { profile: 'round' });
        chassisPivot.add(makeMesh(`draft_shaft_${tag}`, shaftGeo, matDarkWood));
        shaftGeo.dispose();

        const tipCap = makeMesh(`draft_tip_ring_${tag}`, new THREE.TorusGeometry(0.036 * S, 0.011 * S, 6, 12), matIron);
        tipCap.position.set(sgn * 0.26 * S, L.bedFloorBotY + 0.10 * S, draftEndZ + 0.015 * S);
        tipCap.rotation.y = Math.PI * 0.5;
        chassisPivot.add(tipCap);
    }
    makeStrutBetween('draft_yoke_bar', [-0.34 * S, L.bedFloorBotY + 0.05 * S, L.bedFrontZ + 0.36 * S], [0.34 * S, L.bedFloorBotY + 0.05 * S, L.bedFrontZ + 0.36 * S], 0.032 * S, matIron, {
        embed: 0.02 * S, parent: chassisPivot
    });

    // ---- 5. Articulated Rear Tailgate (Zeroed Pivot + Offset Group) ----
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorTopY, L.bedRearZ + 0.02 * S], {
        role: 'tailgate_hinge',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 95] },
        defaultOpenRatio: openAmount
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', {
        rot: [openAmount * (Math.PI * 0.46), 0, 0]
    });
    const gatePanel = makeMesh(
        'tailgate_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedInnerW + 0.02 * S, L.bedWallH - 0.04 * S, L.bedWallThick, 0.014 * S, 2, smooth)),
        matWood
    );
    gatePanel.position.set(0, (L.bedWallH - 0.04 * S) * 0.5, 0);
    gatePanel.userData.aoOccluder = false;
    tailgateOffset.add(gatePanel);

    const strapHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.bedWallH - 0.06 * S, 0.026 * S, 0.006 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const hinge = makeMesh(`tailgate_strap_${sgn > 0 ? 'l' : 'r'}`, strapHingeGeo, matIron);
        hinge.position.set(sgn * (L.bedInnerW * 0.34), (L.bedWallH - 0.04 * S) * 0.5, -L.bedWallThick * 0.5 - 0.008 * S);
        tailgateOffset.add(hinge);
    }
    strapHingeGeo.dispose();

    const gateLatch = makeMesh('tailgate_latch_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.bedInnerW * 0.88, 0.048 * S, 0.028 * S, 0.008 * S, 1, 2.5)), matBrass);
    gateLatch.position.set(0, L.bedWallH - 0.12 * S, -L.bedWallThick * 0.5 - 0.012 * S);
    tailgateOffset.add(gateLatch);

    // ---- 6. Four Spoked Iron-Rimmed Siege Wheels (Single-Root Steer -> Roll) ----
    const buildSiegeWheel = (wName, parentPivot, side) => {
        const sgn = side === 'l' ? 1 : -1;
        const wGroup = makeGroup(`${wName}_grp`);
        const rOuter = L.rWheel;
        const rRimIn = L.rWheel - 0.032 * S;
        const rFelloeIn = L.rWheel - 0.105 * S;
        const rHub = 0.115 * S;
        const halfW = L.tireW * 0.5;

        const ironTireGeo = makeLatheProfile([
            [rRimIn, -halfW], [rOuter, -halfW], [rOuter, halfW], [rRimIn, halfW], [rRimIn, -halfW]
        ], 20);
        ironTireGeo.rotateZ(Math.PI * 0.5);
        wGroup.add(makeMesh(`${wName}_iron_tire`, ironTireGeo, matWheelIron));
        ironTireGeo.dispose();

        const felloeGeo = makeLatheProfile([
            [rFelloeIn, -halfW * 0.86], [rRimIn + 0.004 * S, -halfW * 0.86],
            [rRimIn + 0.004 * S, halfW * 0.86], [rFelloeIn, halfW * 0.86], [rFelloeIn, -halfW * 0.86]
        ], 20);
        felloeGeo.rotateZ(Math.PI * 0.5);
        wGroup.add(makeMesh(`${wName}_felloe`, felloeGeo, matWheelWood));
        felloeGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, -halfW * 1.35], [rHub * 0.72, -halfW * 1.35], [rHub, -halfW * 0.6],
            [rHub, halfW * 0.6], [rHub * 0.72, halfW * 1.35], [0, halfW * 1.35]
        ], 14);
        hubGeo.rotateZ(Math.PI * 0.5);
        wGroup.add(makeMesh(`${wName}_hub`, hubGeo, matWheelWood));
        hubGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [rHub * 0.58, 0], [rHub * 0.48, 0.055 * S], [0, 0.068 * S]
        ], 12);
        capGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const capMesh = makeMesh(`${wName}_hubcap`, capGeo, matWheelBrass);
        capMesh.position.set(sgn * (halfW * 1.28), 0, 0);
        wGroup.add(capMesh);
        capGeo.dispose();

        const spokeCount = 8;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const sy = Math.cos(ang);
            const sz = Math.sin(ang);
            makeStrutBetween(
                `${wName}_spoke_${i}`,
                [0, sy * (rHub * 0.75), sz * (rHub * 0.75)],
                [0, sy * (rFelloeIn + 0.025 * S), sz * (rFelloeIn + 0.025 * S)],
                [0.026 * S, 0.020 * S],
                matWheelWood,
                { radialSeg: 7, parent: wGroup }
            );
        }
        parentPivot.add(wGroup);
    };

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.axleY, zPos], {
                    role: 'wheel_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-20, 20] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.axleY, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildSiegeWheel(`wheel_${axleTag}${side}`, wPivot, side);
        }
    }

    // ---- 7. Analytically Packed Siege Ammunition Cargo (Inside Hollow Bed) ----
    // 7A. Front-Right Bay: Cast-Iron Cannonball Pyramid + Timber Rack
    const ballRackX = -0.25 * S;
    const ballRackZ = L.bedLen * 0.16;
    const ballStep = L.rBall * 2.04;
    const rackFrame = makeMesh(
        'cannonball_rack_base',
        bakeConvexEdgeHighlight(makeRoundedBox(ballStep * 2 + 0.08 * S, 0.06 * S, ballStep * 2.1 + 0.08 * S, 0.012 * S, 1, 2.4)),
        matDarkWood
    );
    rackFrame.position.set(ballRackX, L.bedFloorTopY + 0.03 * S, ballRackZ);
    chassisPivot.add(rackFrame);

    const ballGeo = new THREE.SphereGeometry(L.rBall, 12, 10);
    const ballBaseY = L.bedFloorTopY + 0.055 * S + L.rBall;
    let bIdx = 0;
    for (const ix of [-0.5, 0.5]) {
        for (const iz of [-0.5, 0.5]) {
            const ball = makeMesh(`cannonball_b_${bIdx++}`, ballGeo, matCannonball);
            ball.position.set(ballRackX + ix * ballStep, ballBaseY, ballRackZ + iz * ballStep);
            chassisPivot.add(ball);
        }
    }
    const topBall = makeMesh('cannonball_apex', ballGeo, matCannonball);
    topBall.position.set(ballRackX, ballBaseY + L.rBall * Math.SQRT2, ballRackZ);
    chassisPivot.add(topBall);
    ballGeo.dispose();

    // 7B. Front-Left Bay: Twin Iron-Hooped Gunpowder Kegs (Watertight Lathe)
    const kegGeo = makeLatheProfile([
        [0, 0], [L.rKeg * 0.80, 0], [L.rKeg * 0.96, L.kegH * 0.25], [L.rKeg, L.kegH * 0.5],
        [L.rKeg * 0.96, L.kegH * 0.75], [L.rKeg * 0.80, L.kegH], [0, L.kegH]
    ], 14);
    const kegHoopGeo = new THREE.TorusGeometry(L.rKeg * 0.94, 0.014 * S, 6, 14);
    kegHoopGeo.rotateX(Math.PI * 0.5);
    const kegPositions = [
        [0.26 * S, L.bedFloorTopY - 0.005 * S, L.bedLen * 0.20],
        [0.24 * S, L.bedFloorTopY - 0.005 * S, -L.bedLen * 0.02]
    ];
    for (let k = 0; k < kegPositions.length; k++) {
        const [kx, ky, kz] = kegPositions[k];
        const keg = makeMesh(`gunpowder_keg_${k}`, kegGeo, matDarkWood);
        keg.position.set(kx, ky, kz);
        keg.rotation.y = (rand() - 0.5) * 0.4;
        chassisPivot.add(keg);
        for (const frac of [0.22, 0.78]) {
            const hoop = makeMesh(`keg_hoop_${k}_${frac > 0.5 ? 't' : 'b'}`, kegHoopGeo, matIron);
            hoop.position.set(kx, ky + L.kegH * frac, kz);
            chassisPivot.add(hoop);
        }
        const stripe = makeMesh(`keg_band_${k}`, new THREE.TorusGeometry(L.rKeg * 0.99, 0.016 * S, 6, 14), matBanner);
        stripe.rotation.x = Math.PI * 0.5;
        stripe.position.set(kx, ky + L.kegH * 0.5, kz);
        chassisPivot.add(stripe);
    }
    kegGeo.dispose();
    kegHoopGeo.dispose();

    // 7C. Rear Bay: Ordnance Crate with Stencil Decal + Strapped Ballista Bolts
    const crateW = 0.56 * S;
    const crateH = 0.38 * S;
    const crateD = 0.44 * S;
    const ammoCrate = markNamedPart(makeMesh(
        'ordnance_ammo_crate',
        bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.016 * S, 2, smooth)),
        matWood
    ));
    ammoCrate.position.set(-0.18 * S, L.bedFloorTopY + crateH * 0.5 - 0.005 * S, -L.bedLen * 0.26);
    chassisPivot.add(ammoCrate);
    mountSurfaceDecal('ammo_crate_stencil', ammoCrate, decalCrateStencil, [crateW * 0.78, crateH * 0.62], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    const boltBaseX = 0.30 * S;
    const boltZ0 = -L.bedLen * 0.40;
    const boltZ1 = -L.bedLen * 0.14;
    for (let bi = 0; bi < 3; bi++) {
        const bx = boltBaseX + (bi - 1) * 0.055 * S;
        const by = L.bedFloorTopY + 0.04 * S + (bi === 1 ? 0.045 * S : 0);
        makeStrutBetween(`ballista_bolt_${bi}`, [bx, by, boltZ0], [bx, by, boltZ1], 0.018 * S, matDarkWood, { parent: chassisPivot });
        const tipGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0, 0.095 * S]], 6);
        tipGeo.rotateX(Math.PI * 0.5);
        const tip = makeMesh(`ballista_tip_${bi}`, tipGeo, matIron);
        tip.position.set(bx, by, boltZ1);
        chassisPivot.add(tip);
        tipGeo.dispose();
    }

    // ---- 8. Optional Arched Canopy Hoops & Canvas Cover (Structure Knob) ----
    if (hasCanopyHoops) {
        const hoopSpanZ = [L.bedRearZ + 0.14 * S, 0, L.bedFrontZ - 0.32 * S];
        const archHalfW = L.bedOuterW * 0.5 - 0.02 * S;
        const archH = L.canopyPeakY - L.bedTopY;

        for (let hi = 0; hi < hoopSpanZ.length; hi++) {
            const hz = hoopSpanZ[hi];
            const pts = [];
            for (let s = 0; s <= 10; s++) {
                const a = Math.PI * (s / 10);
                pts.push([Math.cos(a) * archHalfW, L.bedTopY - 0.02 * S + Math.sin(a) * archH, hz]);
            }
            const bowGeo = makeTaperedTube(pts, 0.022 * S, 14, 7, { profile: 'round' });
            chassisPivot.add(makeMesh(`canopy_hoop_${hi}`, bowGeo, matDarkWood));
            bowGeo.dispose();
        }

        const canopyProfile = [];
        for (let s = 0; s <= 12; s++) {
            const a = Math.PI * (s / 12);
            canopyProfile.push([Math.cos(a) * (archHalfW + 0.026 * S), Math.sin(a) * (archH + 0.024 * S)]);
        }
        const coverPts = [
            [0, L.bedTopY - 0.01 * S, hoopSpanZ[0] - 0.06 * S],
            [0, L.bedTopY + 0.015 * S, hoopSpanZ[1]],
            [0, L.bedTopY - 0.01 * S, hoopSpanZ[2] + 0.06 * S]
        ];
        const coverGeo = makeLoftSurface(coverPts, [
            { t: 0, profile: canopyProfile },
            { t: 0.5, profile: canopyProfile, scaleY: 0.96 },
            { t: 1, profile: canopyProfile }
        ], { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
        const canopyMesh = markNamedPart(makeMesh('wagon_canvas_canopy', coverGeo, matCanvas));
        canopyMesh.userData.aoOccluder = false;
        chassisPivot.add(canopyMesh);
        coverGeo.dispose();
    }

    // ---- 9. Hero Asymmetry: Left Heraldic Shield, Front-Left Brass Lantern, Right Tools & Rear Bucket ----
    // 9A. Left-Side Heraldic Shield Plaque + 512px Motif Decal
    const shieldW = 0.42 * S;
    const shieldH = 0.40 * S;
    const shieldMesh = markNamedPart(makeMesh(
        'heraldic_flank_shield',
        bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, shieldH, shieldW, 0.012 * S, 2, 2.4)),
        matBrass
    ));
    shieldMesh.position.set(L.bedOuterW * 0.5 + 0.024 * S, L.bedFloorTopY + L.bedWallH * 0.52, 0);
    chassisPivot.add(shieldMesh);
    mountSurfaceDecal('flank_heraldry_decal', shieldMesh, decalHeraldry, [shieldW * 0.84, shieldH * 0.84], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    // 9B. Front-Left Hanging Siege Lantern (Day/Night Decoupled Amber Core)
    const lanternArmX = L.bedOuterW * 0.5 + 0.14 * S;
    const lanternTopY = L.bedTopY + 0.42 * S;
    const lanternZ = L.bedFrontZ - 0.08 * S;
    makeStrutBetween('lantern_post', [L.bedOuterW * 0.5 - 0.01 * S, L.bedTopY - 0.06 * S, lanternZ], [L.bedOuterW * 0.5 - 0.01 * S, lanternTopY, lanternZ], 0.022 * S, matIron, {
        parent: chassisPivot
    });
    makeStrutBetween('lantern_arm', [L.bedOuterW * 0.5 - 0.02 * S, lanternTopY - 0.02 * S, lanternZ], [lanternArmX + 0.03 * S, lanternTopY - 0.02 * S, lanternZ], 0.018 * S, matIron, {
        parent: chassisPivot
    });

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', chassisPivot, [lanternArmX, lanternTopY - 0.04 * S, lanternZ], {
        role: 'hanging_lantern',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-18, 18], z: [-18, 18] },
        idleMotion: { swayAmpDeg: 5, swayHz: 0.65 }
    }));
    const lCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.065 * S, 0.07 * S], [0, 0.10 * S]], 8);
    const lCap = makeMesh('lantern_cap', lCapGeo, matBrass);
    lCap.position.set(0, -0.09 * S, 0);
    const lBase = makeMesh('lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.04 * S, 0.15 * S, 0.01 * S, 1, 2.4)), matBrass);
    lBase.position.set(0, -0.27 * S, 0);
    const lGlass = makeMesh('lantern_glass', new THREE.CylinderGeometry(0.065 * S, 0.056 * S, 0.16 * S, 8), matLanternGlass, false);
    lGlass.position.set(0, -0.18 * S, 0);
    const lCore = makeMesh('lantern_flame_core', new THREE.OctahedronGeometry(0.036 * S, 1), matLanternCore, false);
    lCore.position.set(0, -0.18 * S, 0);
    lanternPivot.add(lCap, lBase, lGlass, lCore);
    lCapGeo.dispose();

    // 9C. Right-Side Mounted Rammer Pole & Coiled Hemp Rope
    const toolX = -L.bedOuterW * 0.5 - 0.055 * S;
    const toolY = L.bedTopY - 0.14 * S;
    makeStrutBetween('siege_rammer_pole', [toolX, toolY, L.bedRearZ + 0.12 * S], [toolX, toolY, L.bedFrontZ - 0.08 * S], 0.020 * S, matDarkWood, {
        parent: chassisPivot
    });
    const ramHead = makeMesh('siege_rammer_head', new THREE.CylinderGeometry(0.052 * S, 0.052 * S, 0.12 * S, 10), matIron);
    ramHead.rotation.x = Math.PI * 0.5;
    ramHead.position.set(toolX, toolY, L.bedFrontZ - 0.04 * S);
    chassisPivot.add(ramHead);

    const ropeCoil = makeMesh('spare_rope_coil', new THREE.TorusGeometry(0.11 * S, 0.028 * S, 8, 16), matRope);
    ropeCoil.rotation.y = Math.PI * 0.5;
    ropeCoil.position.set(-L.bedOuterW * 0.5 - 0.035 * S, L.bedFloorTopY + 0.18 * S, -L.bedLen * 0.24);
    chassisPivot.add(ropeCoil);

    // 9D. Rear-Left Water Quench Bucket (Back-3/4 Polish)
    const bucketGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.105 * S, 0.20 * S], [0.092 * S, 0.20 * S], [0.072 * S, 0.025 * S], [0, 0.025 * S]
    ], 12);
    const bucket = makeMesh('quench_bucket', bucketGeo, matDarkWood);
    bucket.position.set(L.bedOuterW * 0.38, L.bedFloorBotY - 0.18 * S, L.bedRearZ - 0.06 * S);
    chassisPivot.add(bucket);
    makeStrutBetween('bucket_hook', [L.bedOuterW * 0.38, L.bedFloorBotY + 0.02 * S, L.bedRearZ - 0.04 * S], [L.bedOuterW * 0.38, L.bedFloorBotY + 0.01 * S, L.bedRearZ - 0.06 * S], 0.014 * S, matIron, {
        parent: chassisPivot
    });
    bucketGeo.dispose();
    rivetGeo.dispose();

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, driverSeatY + 0.04 * S, driverBenchZ + 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_slot_1', chassisPivot, [-0.18 * S, L.bedFloorTopY + crateH + 0.01 * S, -L.bedLen * 0.26], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('cargo_slot_2', chassisPivot, [0.26 * S, L.bedFloorTopY + L.kegH + 0.01 * S, L.bedLen * 0.20], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('tailgate_mount', tailgateOffset, [0, L.bedWallH * 0.5, -L.bedWallThick * 0.5 - 0.02 * S], [0, Math.PI, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(chassisPivot, { name: 'col_siege_cart_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_draft_shafts',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.bedFloorBotY + 0.06 * S, L.bedFrontZ + L.draftLen * 0.5],
        halfExtents: [0.36 * S, 0.10 * S, L.draftLen * 0.5],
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