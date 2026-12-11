// Asset: railway_freight_wagon | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle (dual bogie + sliding cargo doors + brake wheel)

export const meta = {
    id: 'railway_freight_wagon',
    name: 'Railway Freight Wagon',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'cargo_container'],
    sceneTags: ['vehicle', 'railway', 'freight', 'wagon', 'train', 'industrial', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'boxcar_rust', options: ['boxcar_rust', 'alpine_cargo', 'steel_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wagonLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.4, max: 7.4, step: 0.5 },
        hasRoofCatwalk: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Boxcar Rust',
            values: { colorway: 'boxcar_rust', accentColor: '', wagonLength: 6.4, hasRoofCatwalk: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Short Branch Wagon',
            values: { colorway: 'alpine_cargo', accentColor: '', wagonLength: 5.4, hasRoofCatwalk: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Express Open',
            values: { colorway: 'boxcar_rust', accentColor: '', wagonLength: 7.4, hasRoofCatwalk: true, openAmount: 1.0, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Yard Freight',
            values: { colorway: 'steel_slate', accentColor: '#FF9E2C', wagonLength: 6.4, hasRoofCatwalk: false, openAmount: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Alpine High-Cube',
            values: { colorway: 'alpine_cargo', accentColor: '#00E5FF', wagonLength: 6.9, hasRoofCatwalk: true, openAmount: 0.75, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['diesel_freight_locomotive', 'railway_straight_track_6m', 'rail_yard_gantry_crane', 'timber_cargo_pallet_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['boxcar_rust', 'alpine_cargo', 'steel_slate'], 'boxcar_rust');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wagonLength = clamp(options.wagonLength, 5.4, 7.4, 6.4);
    const hasRoofCatwalk = options.hasRoofCatwalk !== undefined ? Boolean(options.hasRoofCatwalk) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wagonLength, hasRoofCatwalk, openAmount, nightMode, scale: S });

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
        boxcar_rust: { body: '#A44232', trim: '#2E333B', roof: '#6E7682', placard: '#FFF6E5', stripe: '#D4A24C', lamp: '#FF9E2C', code: 'OP3D 4082' },
        alpine_cargo: { body: '#2F6B4E', trim: '#252A32', roof: '#7D8794', placard: '#F6EFE0', stripe: '#E0A83A', lamp: '#FFBE42', code: 'ALPN 7120' },
        steel_slate: { body: '#475566', trim: '#20242C', roof: '#8B95A3', placard: '#EEF5FB', stripe: '#E67E22', lamp: '#FF9E2C', code: 'STEL 9054' }
    };
    const pal = PALETTES[colorway] || PALETTES.boxcar_rust;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        S,
        totalLength: wagonLength * S,
        bodyLength: (wagonLength - 0.86) * S,
        bodyHalfL: (wagonLength - 0.86) * 0.5 * S,
        frameHalfL: (wagonLength - 0.24) * 0.5 * S,
        bodyW: 2.38 * S,
        bodyHalfW: 1.19 * S,
        rWheel: 0.42 * S,
        rFlange: 0.468 * S,
        wheelW: 0.145 * S,
        trackHalfW: 0.72 * S,
        bogiePivotY: 0.60 * S,
        bogieHalfSpan: 0.64 * S,
        frontBogieZ: (wagonLength * 0.5 - 1.38) * S,
        rearBogieZ: -(wagonLength * 0.5 - 1.38) * S,
        underframeBotY: 0.98 * S,
        deckTopY: 1.16 * S,
        wallH: 2.02 * S,
        eaveY: 3.18 * S,
        roofPeakH: 0.26 * S,
        doorW: 1.56 * S,
        doorHalfW: 0.78 * S,
        doorH: 1.84 * S,
        doorSlideMax: 1.32 * S,
        rBuffer: 0.16 * S,
        rBrakeWheel: 0.22 * S,
        hasRoofCatwalk: hasRoofCatwalk ? 1 : 0,
        openAmount
    });

    const smoothVal = roleProfile?.smoothness || 2.4;
    const matBody = makeMat('mat_wagon_body', 'primary_surface', {
        color: pal.body, roughness: 0.48, metalness: 0.24, hdrMetalness: 0.45, microKind: 'panel_lines'
    });
    const matRoof = makeMat('mat_wagon_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.65, microKind: 'metal'
    });
    const matChassis = makeMat('mat_wagon_chassis', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.28, hdrMetalness: 0.54, microKind: 'metal'
    });
    const matWheel = makeMat('mat_wagon_wheel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_wagon_wheel_hub', 'secondary_trim', {
        color: '#3A414A', roughness: 0.62, metalness: 0.34, hdrMetalness: 0.62, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_wagon_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_wagon_steel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matWood = makeMat('mat_wagon_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_wagon_wood_dark', 'wood_natural', {
        color: '#6E4726', roughness: 0.80, metalness: 0.02, microKind: 'wood'
    });
    const matCargoCloth = makeMat('mat_wagon_cargo_cloth', 'cloth_accent', {
        color: '#4F6D4A', roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_wagon_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matLampFront = makeMat('mat_wagon_lamp_front', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.25, nightEmissive: lampHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLampRear = makeMat('mat_wagon_lamp_rear', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('mat_wagon_livery', (ctx, w, h) => {
        ctx.fillStyle = pal.body;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.placard;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(24, h - 54, w - 48, 28);
        ctx.fillStyle = pal.placard;
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.34, w - 64);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('CAPY 60T  ·  LD LMT 68T', w * 0.5, h * 0.62, w - 64);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.boxcar_rust;
        const lx = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_wagon_body) matByName.mat_wagon_body.color.set(p.body);
        if (matByName.mat_wagon_roof) matByName.mat_wagon_roof.color.set(p.roof);
        if (matByName.mat_wagon_chassis) matByName.mat_wagon_chassis.color.set(p.trim);
        if (matByName.mat_wagon_lamp_front) {
            matByName.mat_wagon_lamp_front.color.set(lx);
            setDayEmissive(matByName.mat_wagon_lamp_front, lx, 0.25);
            setNightEmissive(matByName.mat_wagon_lamp_front, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. HEAVY STEEL UNDERFRAME, HEADSTOCKS, COUPLERS & BUFFERS
    const frameH = L.deckTopY - L.underframeBotY;
    const frameY = L.underframeBotY + frameH * 0.5;
    const centerSill = markNamedPart(makeMesh(
        'underframe_center_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, frameH, L.frameHalfL * 2, 0.02 * S, 2, smoothVal)),
        matChassis
    ));
    centerSill.position.set(0, frameY, 0);
    chassisPivot.add(centerSill);

    for (const sgn of [-1, 1]) {
        const sideSill = makeMesh(
            `underframe_side_sill_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, frameH * 0.96, L.frameHalfL * 2 - 0.04 * S, 0.016 * S, 2, smoothVal)),
            matChassis
        );
        sideSill.position.set(sgn * (L.bodyHalfW - 0.06 * S), frameY, 0);
        chassisPivot.add(sideSill);
    }

    const crossZs = [-L.bodyHalfL + 0.45 * S, -L.doorHalfW - 0.12 * S, L.doorHalfW + 0.12 * S, L.bodyHalfL - 0.45 * S];
    for (const [ci, cz] of crossZs.entries()) {
        const crossBeam = makeMesh(
            `underframe_crossbeam_${ci + 1}`,
            makeRoundedBox(L.bodyW - 0.26 * S, frameH * 0.72, 0.14 * S, 0.014 * S, 1, 2.6),
            matChassis
        );
        crossBeam.position.set(0, frameY, cz);
        chassisPivot.add(crossBeam);
    }

    const bufferGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.068 * S, 0.06 * S],
        [0.068 * S, 0.22 * S], [L.rBuffer, 0.24 * S], [L.rBuffer, 0.28 * S], [0, 0.295 * S]
    ], lodSeg(14, 10));
    bufferGeo.rotateX(Math.PI * 0.5);

    for (const endSgn of [1, -1]) {
        const endTag = endSgn > 0 ? 'f' : 'r';
        const headstock = makeMesh(
            `headstock_${endTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.04 * S, frameH * 1.18, 0.16 * S, 0.02 * S, 2, smoothVal)),
            matChassis
        );
        headstock.position.set(0, frameY, endSgn * L.frameHalfL);
        chassisPivot.add(headstock);

        const couplerShank = makeMesh(
            `coupler_${endTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.17 * S, 0.34 * S, 0.024 * S, 2, 2.4)),
            matSteel
        );
        couplerShank.position.set(0, frameY - 0.02 * S, endSgn * (L.frameHalfL + 0.18 * S));
        chassisPivot.add(couplerShank);

        for (const sideSgn of [-1, 1]) {
            const buf = makeMesh(`buffer_${endTag}_${sideSgn > 0 ? 'l' : 'r'}`, bufferGeo, matChassis);
            buf.position.set(sideSgn * 0.74 * S, frameY, endSgn * (L.frameHalfL + 0.06 * S));
            if (endSgn < 0) buf.rotation.y = Math.PI;
            chassisPivot.add(buf);
        }

        const hosePts = [
            [0.24 * S, frameY - 0.04 * S, endSgn * (L.frameHalfL + 0.05 * S)],
            [0.30 * S, frameY - 0.22 * S, endSgn * (L.frameHalfL + 0.16 * S)],
            [0.18 * S, frameY - 0.32 * S, endSgn * (L.frameHalfL + 0.22 * S)]
        ];
        const hose = makeMesh(`brake_hose_${endTag}`, makeTaperedTube(hosePts, 0.026 * S, 8, 6), matChassis);
        chassisPivot.add(hose);
    }
    bufferGeo.dispose();

    // 2. DUAL ARTICULATED RAILWAY BOGIES & 8 FLANGED STEEL WHEELS
    const wheelProfile = [
        [0, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.30],
        [L.rWheel, -L.wheelW * 0.26],
        [L.rWheel, L.wheelW * 0.48],
        [L.rWheel * 0.84, L.wheelW * 0.5],
        [L.rWheel * 0.84, L.wheelW * 0.26],
        [L.rWheel * 0.34, L.wheelW * 0.22],
        [L.rWheel * 0.34, L.wheelW * 0.46],
        [0, L.wheelW * 0.46]
    ];
    const wheelGeoL = makeLatheProfile(wheelProfile, lodSeg(18, 12));
    wheelGeoL.rotateZ(-Math.PI * 0.5);
    const wheelGeoR = makeLatheProfile(wheelProfile, lodSeg(18, 12));
    wheelGeoR.rotateZ(Math.PI * 0.5);

    const hubCapGeoL = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.12 * S, 0.08 * S], [0, 0.095 * S]], 10);
    hubCapGeoL.rotateZ(-Math.PI * 0.5);
    const hubCapGeoR = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.12 * S, 0.08 * S], [0, 0.095 * S]], 10);
    hubCapGeoR.rotateZ(Math.PI * 0.5);

    const springGeo = makeLatheProfile([
        [0, 0], [0.078 * S, 0], [0.082 * S, 0.04 * S], [0.068 * S, 0.06 * S],
        [0.082 * S, 0.09 * S], [0.068 * S, 0.12 * S], [0.082 * S, 0.15 * S],
        [0.068 * S, 0.18 * S], [0.082 * S, 0.21 * S], [0.078 * S, 0.24 * S], [0, 0.24 * S]
    ], 10);

    const bogiePivots = [];
    for (const [bTag, bZ] of [['f', L.frontBogieZ], ['r', L.rearBogieZ]]) {
        const pedestal = makeMesh(
            `bogie_pedestal_${bTag}`,
            makeRoundedBox(0.76 * S, 0.42 * S, 0.58 * S, 0.025 * S, 2, 2.4),
            matChassis
        );
        pedestal.position.set(0, L.underframeBotY - 0.18 * S, bZ);
        chassisPivot.add(pedestal);

        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.bogiePivotY, bZ], {
            role: 'wheel_steer', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-14, 14] }
        }));
        bogiePivots.push(bogiePivot);

        const bolster = makeMesh(
            `bogie_bolster_${bTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2.28, 0.20 * S, 0.44 * S, 0.022 * S, 2, smoothVal)),
            matChassis
        );
        bolster.position.set(0, 0.04 * S, 0);
        bogiePivot.add(bolster);

        const wheelLocalY = L.rWheel - L.bogiePivotY;
        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const sideFrame = makeMesh(
                `bogie_sideframe_${bTag}_${sTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, L.bogieHalfSpan * 2.52, 0.024 * S, 2, smoothVal)),
                matChassis
            );
            sideFrame.position.set(sgn * (L.trackHalfW + 0.16 * S), wheelLocalY + 0.04 * S, 0);
            bogiePivot.add(sideFrame);

            for (const spZ of [-0.11 * S, 0.11 * S]) {
                const spring = makeMesh(`bogie_spring_${bTag}_${sTag}_${spZ > 0 ? '1' : '2'}`, springGeo, matSteel);
                spring.position.set(sgn * (L.trackHalfW + 0.16 * S), wheelLocalY - 0.06 * S, spZ);
                bogiePivot.add(spring);
            }
        }

        for (const [axIdx, axZ] of [['1', L.bogieHalfSpan], ['2', -L.bogieHalfSpan]]) {
            makeStrutBetween(
                `bogie_axle_${bTag}${axIdx}`,
                [-(L.trackHalfW + 0.16 * S), wheelLocalY, axZ],
                [L.trackHalfW + 0.16 * S, wheelLocalY, axZ],
                0.056 * S,
                matChassis,
                { parent: bogiePivot }
            );
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wName = axIdx === '1' ? `wheel_${bTag}${side}_pivot` : `wheel_${bTag}2${side}_pivot`;
                const wPivot = mountPivotAtLocal(wName, bogiePivot, [sgn * L.trackHalfW, wheelLocalY, axZ], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                const wMesh = makeMesh(`wheel_tread_${bTag}${axIdx}${side}`, sgn > 0 ? wheelGeoL : wheelGeoR, matWheel);
                const hMesh = makeMesh(`wheel_hub_${bTag}${axIdx}${side}`, sgn > 0 ? hubCapGeoL : hubCapGeoR, matWheelHub);
                hMesh.position.set(sgn * (L.wheelW * 0.22), 0, 0);
                wPivot.add(wMesh, hMesh);
            }
        }
    }
    wheelGeoL.dispose();
    wheelGeoR.dispose();
    hubCapGeoL.dispose();
    hubCapGeoR.dispose();
    springGeo.dispose();

    // 3. BOXCAR HULL WITH OPEN-THROUGH RECESSED CARGO BAY & ARCHED ROOF
    const endHullLen = L.bodyHalfL - L.doorHalfW;
    const endHullCenterZ = L.doorHalfW + endHullLen * 0.5;
    const wallCenterY = L.deckTopY + L.wallH * 0.5;

    const frontHull = markNamedPart(makeMesh(
        'boxcar_hull_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.wallH, endHullLen, 0.028 * S, 2, smoothVal)),
        matBody
    ));
    frontHull.position.set(0, wallCenterY, endHullCenterZ);

    const rearHull = markNamedPart(makeMesh(
        'boxcar_hull_rear',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.wallH, endHullLen, 0.028 * S, 2, smoothVal)),
        matBody
    ));
    rearHull.position.set(0, wallCenterY, -endHullCenterZ);

    const bayFloor = makeMesh(
        'cargo_bay_floor',
        makeRoundedBox(L.bodyW - 0.08 * S, 0.08 * S, L.doorW + 0.08 * S, 0.012 * S, 1, 2.5),
        matWood
    );
    bayFloor.position.set(0, L.deckTopY + 0.04 * S, 0);

    const bayHeader = makeMesh(
        'cargo_bay_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.02 * S, 0.18 * S, L.doorW + 0.06 * S, 0.016 * S, 2, smoothVal)),
        matBody
    );
    bayHeader.position.set(0, L.eaveY - 0.09 * S, 0);

    const bayCenterBulkhead = makeMesh(
        'cargo_bay_divider',
        makeRoundedBox(0.10 * S, L.wallH - 0.24 * S, L.doorW + 0.04 * S, 0.014 * S, 1, 2.5),
        matWoodDark
    );
    bayCenterBulkhead.position.set(0, L.deckTopY + 0.08 * S + (L.wallH - 0.24 * S) * 0.5, 0);
    bayCenterBulkhead.userData.aoOccluder = false;

    chassisPivot.add(frontHull, rearHull, bayFloor, bayHeader, bayCenterBulkhead);

    // Corrugated steel side & end ribs + dedicated proud livery placards
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const ribX = sgn * (L.bodyHalfW + 0.012 * S);
        const ribZs = [
            -L.bodyHalfL + 0.22 * S,
            -L.bodyHalfL + endHullLen * 0.48,
            -L.doorHalfW - 0.14 * S,
            L.doorHalfW + 0.14 * S,
            L.bodyHalfL - endHullLen * 0.48,
            L.bodyHalfL - 0.22 * S
        ];
        for (const [ri, rz] of ribZs.entries()) {
            const rib = makeMesh(
                `side_rib_${sTag}_${ri + 1}`,
                makeRoundedBox(0.036 * S, L.wallH - 0.10 * S, 0.075 * S, 0.008 * S, 1, 2.5),
                matBody
            );
            rib.position.set(ribX, wallCenterY, rz);
            chassisPivot.add(rib);
        }

        const placardW = Math.min(1.06 * S, endHullLen * 0.62);
        const placardH = 0.52 * S;
        const placard = makeMesh(
            `side_placard_${sTag}`,
            makeRoundedBox(0.030 * S, placardH, placardW, 0.006 * S, 1, 2.6),
            matBody
        );
        placard.position.set(sgn * (L.bodyHalfW + 0.022 * S), L.deckTopY + 1.18 * S, endHullCenterZ);
        chassisPivot.add(placard);
        mountSurfaceDecal(`livery_decal_${sTag}`, placard, matLiveryDecal, [placardW * 0.92, placardH * 0.88], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.005 * S,
            conformToSurface: 'auto',
            parent: chassisPivot
        });
    }

    for (const endSgn of [1, -1]) {
        const eTag = endSgn > 0 ? 'f' : 'r';
        for (const [ri, ry] of [0.48, 0.96, 1.44].entries()) {
            const endRib = makeMesh(
                `end_rib_${eTag}_${ri + 1}`,
                makeRoundedBox(L.bodyW - 0.22 * S, 0.07 * S, 0.038 * S, 0.008 * S, 1, 2.5),
                matBody
            );
            endRib.position.set(0, L.deckTopY + ry * S, endSgn * (L.bodyHalfL + 0.012 * S));
            chassisPivot.add(endRib);
        }
    }

    // Arched pitched boxcar roof
    const roofHalfW = L.bodyHalfW + 0.08 * S;
    const roofPts = [
        [-roofHalfW, 0],
        [roofHalfW, 0],
        [roofHalfW, 0.06 * S],
        [0, L.roofPeakH],
        [-roofHalfW, 0.06 * S]
    ];
    const roofGeo = makeBeveledExtrude(roofPts, L.bodyLength + 0.16 * S, 0.022 * S, { axis: 'z', bevelSegments: 2 });
    const roofMesh = markNamedPart(makeMesh('boxcar_roof', bakeConvexEdgeHighlight(roofGeo), matRoof));
    roofMesh.position.set(0, L.eaveY - 0.01 * S, 0);
    chassisPivot.add(roofMesh);

    // 4. INTERIOR CARGO CRATES & BARRELS (VISIBLE THROUGH SLIDING DOORS)
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.26 * S, 0.22 * S], [0.26 * S, 0.50 * S], [0.22 * S, 0.72 * S], [0, 0.72 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const crateLow = makeMesh(
            `cargo_crate_low_${sTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.68 * S, 0.76 * S, 0.022 * S, 2, 2.5)),
            matWood
        );
        crateLow.position.set(sgn * 0.56 * S, L.deckTopY + 0.08 * S + 0.34 * S, 0.24 * S);
        crateLow.rotation.y = sgn * 0.06;

        const crateTop = makeMesh(
            `cargo_crate_top_${sTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.52 * S, 0.58 * S, 0.020 * S, 2, 2.5)),
            matCargoCloth
        );
        crateTop.position.set(sgn * 0.54 * S, L.deckTopY + 0.08 * S + 0.68 * S + 0.26 * S, 0.20 * S);
        crateTop.rotation.y = -sgn * 0.14;

        const barrel = makeMesh(`cargo_barrel_${sTag}`, barrelGeo, matWoodDark);
        barrel.position.set(sgn * 0.62 * S, L.deckTopY + 0.08 * S, -0.40 * S);
        chassisPivot.add(crateLow, crateTop, barrel);
    }
    barrelGeo.dispose();

    // 5. ARTICULATED SLIDING CARGO DOORS (PRISMATIC SLIDE ALONG -Z)
    const railLen = L.doorW + L.doorSlideMax + 0.24 * S;
    const railCenterZ = -L.doorSlideMax * 0.5;
    const doorCenterY = L.deckTopY + 0.08 * S + L.doorH * 0.5;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const railX = sgn * (L.bodyHalfW + 0.056 * S);
        const topRail = makeMesh(`door_rail_top_${side}`, makeRoundedBox(0.055 * S, 0.075 * S, railLen, 0.008 * S, 1, 2.6), matChassis);
        topRail.position.set(railX, L.eaveY - 0.09 * S, railCenterZ);
        const botRail = makeMesh(`door_rail_bot_${side}`, makeRoundedBox(0.055 * S, 0.070 * S, railLen, 0.008 * S, 1, 2.6), matChassis);
        botRail.position.set(railX, L.deckTopY + 0.04 * S, railCenterZ);
        chassisPivot.add(topRail, botRail);

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * (L.bodyHalfW + 0.052 * S), doorCenterY, 0], {
            role: 'door_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [-L.doorSlideMax, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, {
            rot: [0, 0, 0],
            pos: [0, 0, -openAmount * L.doorSlideMax]
        });

        const doorGeo = makeRecessedPanel(0.085 * S, L.doorH, L.doorW + 0.06 * S, 0.09 * S, 0.032 * S, 0.012 * S, {
            upAxis: sgn > 0 ? '+x' : '-x'
        });
        const doorPanel = makeMesh(`cargo_door_panel_${side}`, doorGeo, matBody);
        doorOffset.add(doorPanel);

        for (const [ri, ry] of [-0.46, 0, 0.46].entries()) {
            const dRib = makeMesh(
                `door_rib_${side}_${ri + 1}`,
                makeRoundedBox(0.030 * S, 0.065 * S, L.doorW - 0.14 * S, 0.008 * S, 1, 2.5),
                matBody
            );
            dRib.position.set(sgn * 0.034 * S, ry * S, 0);
            doorOffset.add(dRib);
        }

        for (const hZ of [-L.doorHalfW * 0.65, L.doorHalfW * 0.65]) {
            const hanger = makeMesh(
                `door_hanger_${side}_${hZ > 0 ? 'f' : 'r'}`,
                makeRoundedBox(0.065 * S, 0.16 * S, 0.10 * S, 0.010 * S, 1, 2.5),
                matChassis
            );
            hanger.position.set(sgn * 0.010 * S, L.doorH * 0.5 + 0.03 * S, hZ);
            doorOffset.add(hanger);
        }

        const latchHandle = makeMesh(
            `door_latch_${side}`,
            makeRoundedBox(0.06 * S, 0.24 * S, 0.045 * S, 0.010 * S, 1, 2.5),
            matBrass
        );
        latchHandle.position.set(sgn * 0.058 * S, -0.18 * S, L.doorHalfW - 0.14 * S);
        doorOffset.add(latchHandle);
    }

    // 6. ASYMMETRIC BRAKEMAN END DECK, HAND-BRAKE WHEEL, LADDERS & MARKER LANTERNS
    const brakemanDeck = makeMesh(
        'brakeman_end_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.06 * S, 0.07 * S, 0.36 * S, 0.014 * S, 2, 2.5)),
        matWoodDark
    );
    brakemanDeck.position.set(0, L.deckTopY + 0.02 * S, L.bodyHalfL + 0.18 * S);
    chassisPivot.add(brakemanDeck);

    // Hand-brake mast & rotary wheel on front right (-X) for hero asymmetry
    const brakeX = -0.62 * S;
    const brakeZ = L.bodyHalfL + 0.22 * S;
    makeStrutBetween('brake_mast_shaft', [brakeX, L.underframeBotY + 0.08 * S, brakeZ], [brakeX, L.deckTopY + 1.04 * S, brakeZ], 0.026 * S, matChassis, { parent: chassisPivot });
    const brakeWheelPivot = markNamedPart(mountPivotAtLocal('brake_wheel_pivot', chassisPivot, [brakeX, L.deckTopY + 0.98 * S, brakeZ + 0.06 * S], {
        role: 'handwheel_spin', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const brakeRim = makeMesh('brake_wheel_rim', new THREE.TorusGeometry(L.rBrakeWheel, 0.024 * S, 6, 14), matBrass);
    brakeWheelPivot.add(brakeRim);
    for (let si = 0; si < 4; si++) {
        const ang = (si * Math.PI) / 2;
        makeStrutBetween(
            `brake_spoke_${si + 1}`,
            [0, 0, 0],
            [Math.cos(ang) * L.rBrakeWheel, Math.sin(ang) * L.rBrakeWheel, 0],
            0.014 * S,
            matBrass,
            { parent: brakeWheelPivot, embed: 0.01 * S }
        );
    }

    // Front-left (+X) & Rear-right (-X) safety ladders climbing to the roof
    for (const [lTag, endSgn, xSgn] of [['f', 1, 1], ['r', -1, -1]]) {
        const ladX = xSgn * 0.78 * S;
        const ladZ = endSgn * (L.bodyHalfL + 0.10 * S);
        for (const railOff of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(
                `ladder_rail_${lTag}_${railOff > 0 ? 'a' : 'b'}`,
                [ladX + railOff, L.deckTopY, ladZ],
                [ladX + railOff, L.eaveY + 0.12 * S, ladZ],
                0.018 * S,
                matChassis,
                { parent: chassisPivot }
            );
        }
        for (let rIdx = 0; rIdx < 5; rIdx++) {
            const ry = L.deckTopY + (0.28 + rIdx * 0.39) * S;
            makeStrutBetween(
                `ladder_rung_${lTag}_${rIdx + 1}`,
                [ladX - 0.18 * S, ry, ladZ],
                [ladX + 0.18 * S, ry, ladZ],
                0.014 * S,
                matSteel,
                { parent: chassisPivot }
            );
        }
    }

    // Front amber & rear red marker lanterns + interior bay work lamp
    for (const endSgn of [1, -1]) {
        const eTag = endSgn > 0 ? 'f' : 'r';
        const lMat = endSgn > 0 ? matLampFront : matLampRear;
        for (const sideSgn of [-1, 1]) {
            const sTag = sideSgn > 0 ? 'l' : 'r';
            const lx = sideSgn * (L.bodyHalfW - 0.16 * S);
            const ly = L.deckTopY + 0.34 * S;
            const lz = endSgn * (L.bodyHalfL + 0.06 * S);
            const housing = makeMesh(`marker_housing_${eTag}_${sTag}`, makeRoundedBox(0.14 * S, 0.16 * S, 0.12 * S, 0.016 * S, 1, 2.5), matChassis);
            housing.position.set(lx, ly, lz);
            const lens = makeMesh(`marker_lens_${eTag}_${sTag}`, makeRoundedBox(0.095 * S, 0.11 * S, 0.032 * S, 0.010 * S, 1, 2.6), lMat, false);
            lens.position.set(lx, ly, lz + endSgn * 0.056 * S);
            const cover = makeMesh(`marker_glass_${eTag}_${sTag}`, makeRoundedBox(0.105 * S, 0.12 * S, 0.020 * S, 0.008 * S, 1, 2.6), matGlass, false);
            cover.position.set(lx, ly, lz + endSgn * 0.072 * S);
            chassisPivot.add(housing, lens, cover);
        }
    }

    const bayLamp = makeMesh('cargo_bay_lantern', makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.016 * S, 1, 2.5), matLampFront, false);
    bayLamp.position.set(0, L.eaveY - 0.21 * S, 0);
    chassisPivot.add(bayLamp);

    // 7. OPTIONAL ROOF CATWALK, GRAB RAILS & VENTILATOR HATCHES (STRUCTURE KNOB)
    if (hasRoofCatwalk) {
        const catwalkY = L.eaveY + L.roofPeakH + 0.07 * S;
        const catwalk = markNamedPart(makeMesh(
            'roof_catwalk_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.055 * S, L.bodyLength + 0.24 * S, 0.012 * S, 2, 2.5)),
            matWood
        ));
        catwalk.position.set(0, catwalkY, 0);
        chassisPivot.add(catwalk);

        for (const [bi, bz] of [-L.bodyHalfL + 0.4 * S, -L.doorHalfW, L.doorHalfW, L.bodyHalfL - 0.4 * S].entries()) {
            const bracket = makeMesh(`catwalk_bracket_${bi + 1}`, makeRoundedBox(0.68 * S, 0.10 * S, 0.08 * S, 0.010 * S, 1, 2.5), matChassis);
            bracket.position.set(0, catwalkY - 0.07 * S, bz);
            chassisPivot.add(bracket);
        }

        for (const [vi, vz] of [-endHullCenterZ * 0.85, endHullCenterZ * 0.85].entries()) {
            const vent = makeMesh(
                `roof_vent_hatch_${vi + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.46 * S, 0.022 * S, 2, 2.5)),
                matRoof
            );
            vent.position.set(0.66 * S, L.eaveY + L.roofPeakH * 0.56, vz);
            vent.rotation.z = -0.18;
            chassisPivot.add(vent);
        }

        for (const sideSgn of [-1, 1]) {
            makeStrutBetween(
                `roof_grab_rail_${sideSgn > 0 ? 'l' : 'r'}`,
                [sideSgn * 0.36 * S, catwalkY + 0.18 * S, -L.bodyHalfL + 0.2 * S],
                [sideSgn * 0.36 * S, catwalkY + 0.18 * S, L.bodyHalfL - 0.2 * S],
                0.016 * S,
                matBrass,
                { parent: chassisPivot }
            );
        }
    }

    // 8. SOCKETS & ANALYTICAL COLLIDERS
    addSocket('driver_seat', chassisPivot, [0.0, L.deckTopY + 0.06 * S, L.bodyHalfL + 0.18 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0.56 * S, L.deckTopY + 0.08 * S, -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [-0.56 * S, L.deckTopY + 0.08 * S, -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', chassisPivot, [0, L.eaveY + L.roofPeakH + (hasRoofCatwalk ? 0.10 * S : 0.02 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_wagon_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(bogiePivots[0], { name: 'col_bogie_front', type: 'box', parentNode: bogiePivots[0], layer: 'vehicle' });
    addAutoCollider(bogiePivots[1], { name: 'col_bogie_rear', type: 'box', parentNode: bogiePivots[1], layer: 'vehicle' });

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
            wheelbase: Number((L.frontBogieZ - L.rearBogieZ).toFixed(4))
        }
    });
}