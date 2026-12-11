// Asset: freight_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized heavy rail freight boxcar with twin articulated bogies, 8 flanged steel wheels,
// recessed dual sliding cargo doors with interior crates, roof catwalk/hatches, end handbrake wheel, and 512px livery.

export const meta = {
    id: 'freight_car',
    name: 'Freight Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rail_vehicle', 'openable_doors', 'cargo_container'],
    sceneTags: ['vehicle', 'train', 'freight', 'boxcar', 'railway', 'industrial', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_oxide', options: ['rust_oxide', 'railway_cobalt', 'olive_cargo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.3 },
        hasRoofCatwalk: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oxide Freight Boxcar', values: { colorway: 'rust_oxide', accentColor: '', carLength: 6.4, hasRoofCatwalk: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Olive Car', values: { colorway: 'olive_cargo', accentColor: '', carLength: 5.6, hasRoofCatwalk: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Boxcar Open', values: { colorway: 'rust_oxide', accentColor: '', carLength: 7.4, hasRoofCatwalk: true, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Yard Transit', values: { colorway: 'railway_cobalt', accentColor: '#FF9E2C', carLength: 6.4, hasRoofCatwalk: true, openAmount: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Cobalt Express Open', values: { colorway: 'railway_cobalt', accentColor: '#00E5FF', carLength: 6.7, hasRoofCatwalk: false, openAmount: 0.65, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['diesel_locomotive', 'flatbed_railcar', 'railway_track_straight', 'cargo_shipping_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_oxide', 'railway_cobalt', 'olive_cargo'], 'rust_oxide');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 5.6, 7.4, 6.4);
    const hasRoofCatwalk = options.hasRoofCatwalk !== undefined ? Boolean(options.hasRoofCatwalk) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasRoofCatwalk, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_oxide: { body: '#A63A33', door: '#8F2F29', roof: '#8D96A0', frame: '#2E343D', stripe: '#F2C14E', lamp: '#FF9E2C', code: 'OP-4820' },
        railway_cobalt: { body: '#2F5C8F', door: '#244A75', roof: '#9BA5B0', frame: '#262C36', stripe: '#F4D35E', lamp: '#00E5FF', code: 'OP-7310' },
        olive_cargo: { body: '#4F6D4A', door: '#3F593B', roof: '#858E96', frame: '#2A2F36', stripe: '#E8B84B', lamp: '#FF9E2C', code: 'OP-2094' }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_oxide;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const len = carLength * S;
    const bodyW = 2.48 * S;
    const rWheel = 0.36 * S;
    const rFlange = 0.415 * S;
    const wheelW = 0.14 * S;
    const trackHalfW = 0.72 * S;
    const bogieAxleHalfSpan = 0.62 * S;
    const bogieZ = len * 0.32;
    const deckY = 0.94 * S;
    const bodyH = 2.18 * S;
    const roofBaseY = deckY + bodyH;
    const roofCrownH = 0.24 * S;
    const doorW = 1.62 * S;
    const doorH = 1.92 * S;
    const doorRecessD = 0.34 * S;
    const doorSlideMax = Math.min(1.48 * S, len * 0.5 - doorW * 0.5 - 0.32 * S);

    const L = strictLayout({
        S, len, halfLen: len * 0.5, bodyW, halfW: bodyW * 0.5,
        rWheel, rFlange, wheelW, trackHalfW,
        bogieAxleHalfSpan, bogieZ, deckY, bodyH,
        roofBaseY, roofCrownH, doorW, doorHalfW: doorW * 0.5,
        doorH, doorRecessD, doorSlideMax, hasRoofCatwalk
    });

    const matBody = makeMat('mat_freight_body', 'primary_surface', { color: pal.body, roughness: 0.54, metalness: 0.16, microKind: 'panel_lines' });
    const matDoor = makeMat('mat_freight_door', 'primary_surface', { color: pal.door, roughness: 0.50, metalness: 0.18, microKind: 'panel_lines' });
    const matRoof = makeMat('mat_freight_roof', 'secondary_trim', { color: pal.roof, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microKind: 'metal' });
    const matFrame = makeMat('mat_freight_frame', 'secondary_trim', { color: pal.frame, roughness: 0.68, metalness: 0.32, hdrMetalness: 0.58, microKind: 'metal' });
    const matWheel = makeMat('mat_rail_wheel', 'metal_hardware', { color: '#646D78', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matBrass = makeMat('mat_freight_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matWood = makeMat('mat_cargo_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_cargo_wood_dark', 'wood_natural', { color: '#6E4726', roughness: 0.78, metalness: 0.03, microKind: 'wood' });
    const matRubber = makeMat('mat_brake_hose', 'secondary_trim', { color: '#1F2329', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matLampFwd = makeMat('mat_marker_fwd', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.06,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.28, nightEmissive: lampHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLampRear = makeMat('mat_marker_rear', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.50 : 0.26,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.26, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const matLivery = makeCanvasDecal('mat_freight_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h - 42, w - 32, 18);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, 24, 72, w - 48);
        ctx.font = 'bold 34px monospace';
        ctx.fillStyle = '#E8EEF4';
        ctx.fillText('CAPY 70T · LD LMT 154000', 24, 144, w - 48);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(24, 178, 128, 12);
    }, { width: 512, height: 256, roughness: 0.50, metalness: 0.04, transparent: true, alphaTest: 0.1 });

    const matPlacard = makeCanvasDecal('mat_hazard_placard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#262C36';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(28, 28, w - 56, 54);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FREIGHT', w * 0.5, 55, w - 72);
        ctx.fillStyle = '#262C36';
        ctx.font = 'bold 40px monospace';
        ctx.fillText('CLASS 4', w * 0.5, 134, w - 72);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('YARD INSPECTED', w * 0.5, 188, w - 72);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.02, transparent: true, alphaTest: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_oxide;
        const lx = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_freight_body) matByName.mat_freight_body.color.set(p.body);
        if (matByName.mat_freight_door) matByName.mat_freight_door.color.set(p.door);
        if (matByName.mat_freight_roof) matByName.mat_freight_roof.color.set(p.roof);
        if (matByName.mat_freight_frame) matByName.mat_freight_frame.color.set(p.frame);
        if (matByName.mat_marker_fwd) {
            matByName.mat_marker_fwd.color.set(lx);
            setDayEmissive(matByName.mat_marker_fwd, lx, 0.28);
            setNightEmissive(matByName.mat_marker_fwd, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // ---- 1. Heavy Steel Underframe & Air Brake Plumbing ----
    const deckSlab = markNamedPart(makeMesh('underframe_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.08 * S, 0.18 * S, L.len + 0.16 * S, 0.024 * S, 2, 2.4)), matFrame));
    deckSlab.position.set(0, L.deckY - 0.09 * S, 0);
    const centerSill = makeMesh('center_sill_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, L.len + 0.24 * S, 0.02 * S, 2, 2.4)), matFrame);
    centerSill.position.set(0, L.deckY - 0.22 * S, 0);
    chassisPivot.add(deckSlab, centerSill);

    for (const sgn of [-1, 1]) {
        const sideSill = makeMesh(`side_sill_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.16 * S, L.len + 0.06 * S, 0.016 * S, 2, 2.5), matFrame);
        sideSill.position.set(sgn * (L.halfW - 0.02 * S), L.deckY - 0.18 * S, 0);
        chassisPivot.add(sideSill);
    }

    const rTank = 0.19 * S;
    const airTankGeo = makeLatheProfile([
        [0, -0.58 * S], [rTank * 0.85, -0.56 * S], [rTank, -0.46 * S],
        [rTank, 0.46 * S], [rTank * 0.85, 0.56 * S], [0, 0.58 * S]
    ], 12);
    airTankGeo.rotateX(Math.PI * 0.5);
    const airTank = makeMesh('air_brake_reservoir', airTankGeo, matFrame);
    airTank.position.set(0.46 * S, L.deckY - 0.34 * S, -0.14 * S);
    airTankGeo.dispose();

    const brakeCylGeo = makeLatheProfile([
        [0, -0.34 * S], [0.13 * S, -0.32 * S], [0.14 * S, 0.30 * S], [0.06 * S, 0.34 * S], [0, 0.34 * S]
    ], 10);
    brakeCylGeo.rotateX(Math.PI * 0.5);
    const brakeCyl = makeMesh('brake_cylinder', brakeCylGeo, matBrass);
    brakeCyl.position.set(-0.44 * S, L.deckY - 0.32 * S, 0.22 * S);
    brakeCylGeo.dispose();

    const valveBox = makeMesh('brake_valve_manifold', makeRoundedBox(0.32 * S, 0.22 * S, 0.36 * S, 0.022 * S, 2, 2.5), matFrame);
    valveBox.position.set(-0.42 * S, L.deckY - 0.30 * S, -0.32 * S);
    chassisPivot.add(airTank, brakeCyl, valveBox);
    makeStrutBetween('air_tank_strap_f', [0.46 * S, L.deckY - 0.14 * S, 0.22 * S], [0.46 * S, L.deckY - 0.34 * S, 0.22 * S], 0.03 * S, matFrame, { parent: chassisPivot });
    makeStrutBetween('air_tank_strap_r', [0.46 * S, L.deckY - 0.14 * S, -0.50 * S], [0.46 * S, L.deckY - 0.34 * S, -0.50 * S], 0.03 * S, matFrame, { parent: chassisPivot });

    // ---- 2. Twin Articulated Rail Bogies & 8 Flanged Steel Wheels ----
    const wheelProfilePts = [
        [0, -L.wheelW * 0.5],
        [L.rWheel * 0.36, -L.wheelW * 0.5],
        [L.rWheel * 0.40, -L.wheelW * 0.36],
        [L.rWheel * 0.78, -L.wheelW * 0.30],
        [L.rWheel * 0.84, -L.wheelW * 0.48],
        [L.rWheel * 0.98, -L.wheelW * 0.48],
        [L.rWheel, L.wheelW * 0.24],
        [L.rFlange, L.wheelW * 0.32],
        [L.rFlange, L.wheelW * 0.48],
        [L.rWheel * 0.82, L.wheelW * 0.48],
        [L.rWheel * 0.78, L.wheelW * 0.26],
        [L.rWheel * 0.38, L.wheelW * 0.34],
        [L.rWheel * 0.34, L.wheelW * 0.5],
        [0, L.wheelW * 0.5]
    ];
    const wheelGeoL = makeLatheProfile(wheelProfilePts, 16);
    wheelGeoL.rotateZ(Math.PI * 0.5);
    const wheelGeoR = makeLatheProfile(wheelProfilePts, 16);
    wheelGeoR.rotateZ(-Math.PI * 0.5);

    const springGeo = makeLatheProfile([
        [0, -0.13 * S], [0.078 * S, -0.13 * S], [0.092 * S, -0.09 * S], [0.068 * S, -0.05 * S],
        [0.092 * S, 0], [0.068 * S, 0.05 * S], [0.092 * S, 0.09 * S], [0.078 * S, 0.13 * S], [0, 0.13 * S]
    ], 10);

    const bogiePivots = [];
    for (const [bTag, zCenter] of [['f', L.bogieZ], ['r', -L.bogieZ]]) {
        const bPivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.rWheel, zCenter], {
            role: 'bogie_steer', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-12, 12] }
        }));
        bogiePivots.push(bPivot);

        const kingpin = makeMesh(`bogie_${bTag}_kingpin`, makeRoundedBox(0.54 * S, 0.24 * S, 0.44 * S, 0.03 * S, 2, 2.5), matFrame);
        kingpin.position.set(0, L.deckY - L.rWheel - 0.24 * S, 0);
        const bolster = makeMesh(`bogie_${bTag}_bolster`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2.48, 0.22 * S, 0.34 * S, 0.025 * S, 2, 2.4)), matFrame);
        bolster.position.set(0, 0.16 * S, 0);
        bPivot.add(kingpin, bolster);

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const sideFrameX = sgn * (L.trackHalfW + 0.16 * S);
            const sideBeam = makeMesh(`bogie_${bTag}_frame_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.28 * S, L.bogieAxleHalfSpan * 2.42, 0.024 * S, 2, 2.4)), matFrame);
            sideBeam.position.set(sideFrameX, 0.04 * S, 0);
            bPivot.add(sideBeam);

            for (const sz of [-0.11 * S, 0.11 * S]) {
                const sp = makeMesh(`bogie_${bTag}_spring_${sTag}_${sz > 0 ? 'f' : 'r'}`, springGeo, matBrass);
                sp.position.set(sideFrameX, 0.02 * S, sz);
                bPivot.add(sp);
            }
            for (const az of [L.bogieAxleHalfSpan, -L.bogieAxleHalfSpan]) {
                const jBox = makeMesh(`bogie_${bTag}_journal_${sTag}_${az > 0 ? '1' : '2'}`, makeRoundedBox(0.18 * S, 0.22 * S, 0.22 * S, 0.02 * S, 2, 2.5), matFrame);
                jBox.position.set(sideFrameX + sgn * 0.04 * S, 0, az);
                bPivot.add(jBox);
            }
        }

        for (const [axIdx, az] of [['1', L.bogieAxleHalfSpan], ['2', -L.bogieAxleHalfSpan]]) {
            makeStrutBetween(`axle_shaft_${bTag}${axIdx}`, [-L.trackHalfW - 0.16 * S, 0, az], [L.trackHalfW + 0.16 * S, 0, az], 0.055 * S, matFrame, { parent: bPivot });
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wPivot = mountPivotAtLocal(`wheel_${bTag}${axIdx}${side}_pivot`, bPivot, [sgn * L.trackHalfW, 0, az], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                const wMesh = makeMesh(`wheel_${bTag}${axIdx}${side}_mesh`, side === 'l' ? wheelGeoL : wheelGeoR, matWheel);
                wPivot.add(wMesh);
            }
        }
    }
    wheelGeoL.dispose();
    wheelGeoR.dispose();
    springGeo.dispose();

    // ---- 3. End Couplers, Air Hoses & Corner Stirrup Steps ----
    for (const [eTag, zSign] of [['f', 1], ['r', -1]]) {
        const endZ = zSign * (L.halfLen + 0.08 * S);
        const draftBox = makeMesh(`coupler_draft_${eTag}`, makeRoundedBox(0.42 * S, 0.24 * S, 0.34 * S, 0.022 * S, 2, 2.4), matFrame);
        draftBox.position.set(0, L.deckY - 0.20 * S, endZ + zSign * 0.10 * S);
        const shank = makeMesh(`coupler_shank_${eTag}`, makeRoundedBox(0.18 * S, 0.16 * S, 0.38 * S, 0.02 * S, 2, 2.4), matFrame);
        shank.position.set(0, L.deckY - 0.20 * S, endZ + zSign * 0.38 * S);
        const knuckle = makeMesh(`coupler_knuckle_${eTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.26 * S, 0.22 * S, 0.032 * S, 2, 2.3)), matFrame);
        knuckle.position.set(zSign * 0.04 * S, L.deckY - 0.20 * S, endZ + zSign * 0.56 * S);
        chassisPivot.add(draftBox, shank, knuckle);

        const hoseGeo = makeTaperedTube([
            [zSign * 0.30 * S, L.deckY - 0.22 * S, endZ + zSign * 0.06 * S],
            [zSign * 0.34 * S, L.deckY - 0.48 * S, endZ + zSign * 0.24 * S],
            [zSign * 0.22 * S, L.deckY - 0.56 * S, endZ + zSign * 0.34 * S]
        ], [0.028 * S, 0.026 * S, 0.032 * S], 10, 8);
        chassisPivot.add(makeMesh(`air_hose_${eTag}`, hoseGeo, matRubber));
        hoseGeo.dispose();

        for (const xSign of [-1, 1]) {
            const stX = xSign * (L.halfW - 0.06 * S);
            const stZ = zSign * (L.halfLen - 0.16 * S);
            makeStrutBetween(`stirrup_${eTag}_${xSign > 0 ? 'l' : 'r'}_a`, [stX, L.deckY - 0.16 * S, stZ - 0.10 * S], [stX, L.deckY - 0.46 * S, stZ - 0.10 * S], 0.018 * S, matFrame, { parent: chassisPivot });
            makeStrutBetween(`stirrup_${eTag}_${xSign > 0 ? 'l' : 'r'}_b`, [stX, L.deckY - 0.16 * S, stZ + 0.10 * S], [stX, L.deckY - 0.46 * S, stZ + 0.10 * S], 0.018 * S, matFrame, { parent: chassisPivot });
            makeStrutBetween(`stirrup_${eTag}_${xSign > 0 ? 'l' : 'r'}_rung`, [stX, L.deckY - 0.44 * S, stZ - 0.11 * S], [stX, L.deckY - 0.44 * S, stZ + 0.11 * S], 0.020 * S, matFrame, { parent: chassisPivot });
        }
    }

    // ---- 4. Three-Section Boxcar Body with True Recessed Dual Doorway Alcoves ----
    const endSecLen = L.halfLen - L.doorHalfW;
    const frontSecZ = L.doorHalfW + endSecLen * 0.5;
    const rearSecZ = -(L.doorHalfW + endSecLen * 0.5);

    const frontSecMesh = markNamedPart(makeMesh('boxcar_section_front', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, endSecLen, 0.032 * S, 2, 2.4)), matBody));
    frontSecMesh.position.set(0, L.deckY + L.bodyH * 0.5, frontSecZ);
    const rearSecMesh = markNamedPart(makeMesh('boxcar_section_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, endSecLen, 0.032 * S, 2, 2.4)), matBody));
    rearSecMesh.position.set(0, L.deckY + L.bodyH * 0.5, rearSecZ);

    const bayCoreW = L.bodyW - L.doorRecessD * 2;
    const bayCore = makeMesh('boxcar_doorway_core', makeRoundedBox(bayCoreW, L.bodyH - 0.04 * S, L.doorW + 0.08 * S, 0.02 * S, 2, 2.5), matWoodDark);
    bayCore.position.set(0, L.deckY + L.bodyH * 0.5, 0);

    const doorHeaderH = L.bodyH - L.doorH;
    const doorHeader = makeMesh('boxcar_door_header', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.02 * S, doorHeaderH, L.doorW + 0.06 * S, 0.02 * S, 2, 2.4)), matBody);
    doorHeader.position.set(0, L.roofBaseY - doorHeaderH * 0.5, 0);
    chassisPivot.add(frontSecMesh, rearSecMesh, bayCore, doorHeader);

    // Interior cargo crates & pallets inside both recessed doorway alcoves
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bayX = sgn * (bayCoreW * 0.5 + L.doorRecessD * 0.44);
        const pallet = makeMesh(`cargo_pallet_${tag}`, makeRoundedBox(L.doorRecessD * 0.76, 0.09 * S, L.doorW * 0.82, 0.012 * S, 2, 2.5), matWoodDark);
        pallet.position.set(bayX, L.deckY + 0.045 * S, 0);
        const crateA = makeMesh(`cargo_crate_${tag}_1`, bakeConvexEdgeHighlight(makeRoundedBox(L.doorRecessD * 0.68, 0.58 * S, 0.64 * S, 0.018 * S, 2, 2.4)), matWood);
        crateA.position.set(bayX, L.deckY + 0.38 * S, 0.34 * S);
        const crateB = makeMesh(`cargo_crate_${tag}_2`, bakeConvexEdgeHighlight(makeRoundedBox(L.doorRecessD * 0.64, 0.48 * S, 0.56 * S, 0.018 * S, 2, 2.4)), matWood);
        crateB.position.set(bayX, L.deckY + 0.33 * S, -0.32 * S);
        const crateTop = makeMesh(`cargo_crate_${tag}_3`, bakeConvexEdgeHighlight(makeRoundedBox(L.doorRecessD * 0.58, 0.42 * S, 0.48 * S, 0.016 * S, 2, 2.4)), matWoodDark);
        crateTop.position.set(bayX, L.deckY + 0.88 * S, 0.28 * S);
        chassisPivot.add(pallet, crateA, crateB, crateTop);
    }

    // Structural exterior side ribs (placed cleanly outside decal zones) + dreadnaught end ribs
    const ribOffsets = [
        L.doorHalfW + 0.10 * S,
        L.halfLen - 0.10 * S,
        -(L.doorHalfW + 0.10 * S),
        -(L.doorHalfW + endSecLen * 0.52),
        -(L.halfLen - 0.10 * S)
    ];
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        for (const [idx, rz] of ribOffsets.entries()) {
            const rib = makeMesh(`side_rib_${sTag}_${idx}`, makeRoundedBox(0.065 * S, L.bodyH - 0.04 * S, 0.085 * S, 0.014 * S, 2, 2.5), matBody);
            rib.position.set(sgn * (L.halfW + 0.022 * S), L.deckY + L.bodyH * 0.5, rz);
            chassisPivot.add(rib);
        }
        const topRail = makeMesh(`door_track_top_${sTag}`, makeRoundedBox(0.10 * S, 0.075 * S, L.doorW + L.doorSlideMax + 0.28 * S, 0.014 * S, 2, 2.5), matFrame);
        topRail.position.set(sgn * (L.halfW + 0.055 * S), L.deckY + L.doorH + 0.055 * S, -L.doorSlideMax * 0.45);
        const botRail = makeMesh(`door_track_bot_${sTag}`, makeRoundedBox(0.11 * S, 0.075 * S, L.doorW + L.doorSlideMax + 0.28 * S, 0.014 * S, 2, 2.5), matFrame);
        botRail.position.set(sgn * (L.halfW + 0.058 * S), L.deckY - 0.02 * S, -L.doorSlideMax * 0.45);
        chassisPivot.add(topRail, botRail);
    }

    for (const [eTag, zSign] of [['f', 1], ['r', -1]]) {
        for (let i = 0; i < 4; i++) {
            const ey = L.deckY + (0.38 + i * 0.46) * S;
            const endRib = makeMesh(`end_rib_${eTag}_${i}`, makeRoundedBox(L.bodyW - 0.34 * S, 0.11 * S, 0.065 * S, 0.016 * S, 2, 2.5), matBody);
            endRib.position.set(0, ey, zSign * (L.halfLen + 0.022 * S));
            chassisPivot.add(endRib);
        }
    }

    // ---- 5. Dual Sliding Boxcar Doors (Prismatic Slide along -Z) ----
    const slideOffset = -openAmount * L.doorSlideMax;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const dPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * (L.halfW + 0.065 * S), L.deckY + L.doorH * 0.5, 0], {
            role: 'sliding_door', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.doorSlideMax, 0] }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `door_${side}_offset`, { pos: [0, 0, slideOffset] });
        const dPanel = makeMesh(`door_${side}_panel`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.doorH - 0.02 * S, L.doorW + 0.08 * S, 0.018 * S, 2, 2.4)), matDoor);
        dOff.add(dPanel);

        for (let r = -2; r <= 2; r++) {
            const dRib = makeMesh(`door_${side}_rib_${r + 2}`, makeRoundedBox(0.036 * S, 0.085 * S, L.doorW - 0.08 * S, 0.01 * S, 2, 2.5), matDoor);
            dRib.position.set(sgn * 0.048 * S, r * 0.34 * S, 0);
            dOff.add(dRib);
        }
        const latchBar = makeMesh(`door_${side}_latch`, makeRoundedBox(0.048 * S, 0.56 * S, 0.065 * S, 0.012 * S, 2, 2.5), matBrass);
        latchBar.position.set(sgn * 0.056 * S, -0.32 * S, L.doorHalfW - 0.14 * S);
        dOff.add(latchBar);

        for (const rz of [-L.doorHalfW + 0.18 * S, L.doorHalfW - 0.18 * S]) {
            const roller = makeMesh(`door_${side}_roller_${rz > 0 ? 'f' : 'r'}`, makeRoundedBox(0.06 * S, 0.11 * S, 0.14 * S, 0.015 * S, 2, 2.5), matFrame);
            roller.position.set(0, -L.doorH * 0.5 - 0.01 * S, rz);
            dOff.add(roller);
        }
    }

    // ---- 6. Arched Galvanized Steel Roof & Optional Catwalk + Hatches ----
    const roofPts = [
        [-L.halfW - 0.07 * S, 0],
        [-L.halfW - 0.04 * S, 0.08 * S],
        [-L.halfW * 0.46, L.roofCrownH * 0.88],
        [0, L.roofCrownH],
        [L.halfW * 0.46, L.roofCrownH * 0.88],
        [L.halfW + 0.04 * S, 0.08 * S],
        [L.halfW + 0.07 * S, 0]
    ];
    const roofGeo = makeBeveledExtrude(roofPts, L.len + 0.14 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 });
    const roofMesh = markNamedPart(makeMesh('boxcar_roof', bakeConvexEdgeHighlight(roofGeo), matRoof));
    roofMesh.position.set(0, L.roofBaseY - 0.015 * S, 0);
    chassisPivot.add(roofMesh);
    roofGeo.dispose();

    const seamCount = 6;
    for (let i = 0; i < seamCount; i++) {
        const sz = -L.halfLen * 0.82 + (i / (seamCount - 1)) * (L.len * 0.82);
        const seam = makeMesh(`roof_seam_${i}`, makeRoundedBox(L.bodyW + 0.04 * S, 0.045 * S, 0.055 * S, 0.01 * S, 2, 2.5), matRoof);
        seam.position.set(0, L.roofBaseY + L.roofCrownH * 0.72, sz);
        chassisPivot.add(seam);
    }

    if (L.hasRoofCatwalk) {
        const walkY = L.roofBaseY + L.roofCrownH + 0.065 * S;
        const catwalk = markNamedPart(makeMesh('roof_catwalk', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.045 * S, L.len + 0.34 * S, 0.01 * S, 2, 2.5)), matFrame));
        catwalk.position.set(0, walkY, 0);
        chassisPivot.add(catwalk);

        for (let i = 0; i < 6; i++) {
            const bz = -L.halfLen * 0.86 + (i / 5) * (L.len * 0.86);
            const brk = makeMesh(`catwalk_bracket_${i}`, makeRoundedBox(0.46 * S, 0.08 * S, 0.06 * S, 0.01 * S, 2, 2.5), matFrame);
            brk.position.set(0, walkY - 0.05 * S, bz);
            chassisPivot.add(brk);
        }

        for (const [hIdx, hz] of [['f', L.halfLen * 0.56], ['r', -L.halfLen * 0.56]]) {
            const hatchBase = makeMesh(`roof_hatch_${hIdx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.10 * S, 0.54 * S, 0.02 * S, 2, 2.4)), matRoof);
            hatchBase.position.set(0.68 * S, L.roofBaseY + L.roofCrownH * 0.74, hz);
            const hatchLatch = makeMesh(`roof_hatch_latch_${hIdx}`, makeRoundedBox(0.18 * S, 0.04 * S, 0.08 * S, 0.008 * S, 2, 2.5), matBrass);
            hatchLatch.position.set(0.68 * S, L.roofBaseY + L.roofCrownH * 0.74 + 0.065 * S, hz);
            chassisPivot.add(hatchBase, hatchLatch);
        }
    }

    // ---- 7. Hero Asymmetry: End Handbrake Wheel, Diagonal Ladders & Night Marker Lamps ----
    const brakeX = -0.62 * S;
    const brakeZ = L.halfLen + 0.14 * S;
    const brakeY = L.roofBaseY - 0.34 * S;
    const brakePlatform = makeMesh('handbrake_platform', makeRoundedBox(0.84 * S, 0.055 * S, 0.30 * S, 0.012 * S, 2, 2.5), matFrame);
    brakePlatform.position.set(brakeX, L.deckY + 1.18 * S, brakeZ + 0.04 * S);
    const brakeGear = makeMesh('handbrake_gearbox', makeRoundedBox(0.24 * S, 0.28 * S, 0.14 * S, 0.02 * S, 2, 2.4), matFrame);
    brakeGear.position.set(brakeX, brakeY, L.halfLen + 0.06 * S);
    chassisPivot.add(brakePlatform, brakeGear);
    makeStrutBetween('handbrake_rod', [brakeX, L.deckY - 0.10 * S, L.halfLen + 0.08 * S], [brakeX, brakeY, L.halfLen + 0.08 * S], 0.022 * S, matFrame, { parent: chassisPivot });

    const brakeWheelPivot = markNamedPart(mountPivotAtLocal('brake_wheel_pivot', chassisPivot, [brakeX, brakeY, brakeZ + 0.06 * S], {
        role: 'handbrake_wheel', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const rBrakeWheel = 0.24 * S;
    const bwRim = makeMesh('handbrake_wheel_rim', new THREE.TorusGeometry(rBrakeWheel, 0.026 * S, 8, 16), matBrass);
    const bwHub = makeMesh('handbrake_wheel_hub', makeRoundedBox(0.09 * S, 0.09 * S, 0.09 * S, 0.02 * S, 2, 2.5), matFrame);
    brakeWheelPivot.add(bwRim, bwHub);
    for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2;
        makeStrutBetween(`handbrake_spoke_${k}`, [0, 0, 0], [Math.cos(ang) * rBrakeWheel, Math.sin(ang) * rBrakeWheel, 0], 0.016 * S, matBrass, { parent: brakeWheelPivot });
    }

    // Diagonal side ladders (+X front corner and -X rear corner)
    for (const [lTag, xSign, zSign] of [['fl', 1, 1], ['rr', -1, -1]]) {
        const lx = xSign * (L.halfW + 0.095 * S);
        const zA = zSign * (L.halfLen - 0.22 * S);
        const zB = zSign * (L.halfLen - 0.60 * S);
        const yBot = L.deckY - 0.10 * S;
        const yTop = L.roofBaseY + (L.hasRoofCatwalk ? 0.16 * S : -0.06 * S);
        makeStrutBetween(`ladder_${lTag}_rail_a`, [lx, yBot, zA], [lx, yTop, zA], 0.018 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween(`ladder_${lTag}_rail_b`, [lx, yBot, zB], [lx, yTop, zB], 0.018 * S, matFrame, { parent: chassisPivot });
        for (let r = 0; r < 6; r++) {
            const ry = yBot + 0.16 * S + (r / 5) * (yTop - yBot - 0.30 * S);
            makeStrutBetween(`ladder_${lTag}_rung_${r}`, [lx, ry, zA], [lx, ry, zB], 0.015 * S, matFrame, { parent: chassisPivot });
        }
    }

    // End Marker Lanterns (Night mode emissives <= 10% accent rule)
    for (const [eTag, zSign, lampMat] of [['f', 1, matLampFwd], ['r', -1, matLampRear]]) {
        for (const xSign of [-1, 1]) {
            const mx = xSign * (L.halfW - 0.20 * S);
            const my = L.deckY + 0.28 * S;
            const mz = zSign * (L.halfLen + 0.065 * S);
            const housing = makeMesh(`marker_housing_${eTag}_${xSign > 0 ? 'l' : 'r'}`, makeRoundedBox(0.16 * S, 0.18 * S, 0.10 * S, 0.02 * S, 2, 2.5), matFrame);
            housing.position.set(mx, my, mz);
            const lens = makeMesh(`marker_lens_${eTag}_${xSign > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.032 * S, 0.016 * S, 2, 2.6), lampMat, false);
            lens.position.set(mx, my, mz + zSign * 0.048 * S);
            chassisPivot.add(housing, lens);
        }
    }

    // ---- 8. 512px Livery & Hazard Placard Decals ----
    const decalW = Math.min(1.56 * S, endSecLen * 0.72);
    const decalH = decalW * 0.5;
    mountSurfaceDecal('livery_side_l', frontSecMesh, matLivery, [decalW, decalH], {
        face: '+x', surfaceOffset: 0.005, offsetUV: [0, 0.16 * S]
    });
    mountSurfaceDecal('livery_side_r', frontSecMesh, matLivery, [decalW, decalH], {
        face: '-x', surfaceOffset: 0.005, offsetUV: [0, 0.16 * S]
    });
    mountSurfaceDecal('placard_rear_l', rearSecMesh, matPlacard, [0.44 * S, 0.44 * S], {
        face: '+x', surfaceOffset: 0.005, offsetUV: [0.34 * S, -0.34 * S]
    });
    mountSurfaceDecal('placard_rear_r', rearSecMesh, matPlacard, [0.44 * S, 0.44 * S], {
        face: '-x', surfaceOffset: 0.005, offsetUV: [-0.34 * S, -0.34 * S]
    });

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [brakeX, L.deckY + 1.24 * S, brakeZ + 0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('coupler_front', chassisPivot, [0, L.deckY - 0.20 * S, L.halfLen + 0.74 * S], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('coupler_rear', chassisPivot, [0, L.deckY - 0.20 * S, -(L.halfLen + 0.74 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('cargo_slot_1', chassisPivot, [L.halfW - L.doorRecessD * 0.5, L.deckY + 0.10 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_freight_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(bogiePivots[0], { name: 'col_bogie_front', type: 'box', parentNode: bogiePivots[0], layer: 'vehicle' });
    addAutoCollider(bogiePivots[1], { name: 'col_bogie_rear', type: 'box', parentNode: bogiePivots[1], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.bogieZ * 2).toFixed(4))
        }
    });
}