// Asset: moving_rail_cart | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | 4-Wheel Flanged Rail Cart
// Articulated: 4x flanged rail wheels, rear dump tailgate_pivot, left hand-brake_lever_pivot

export const meta = {
    id: 'moving_rail_cart',
    name: 'Moving Rail Cart',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_carrier', 'openable_tailgate'],
    sceneTags: ['vehicle', 'rail_cart', 'minecart', 'industrial', 'wheeled'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_mine', options: ['iron_mine', 'hazard_industrial', 'brass_depot'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cartLength: { type: 'number', group: 'proportion', default: 2.30, min: 1.90, max: 2.80, step: 0.15 },
        cargoLoad: { type: 'select', group: 'structure', default: 'ore_crystals', options: ['empty', 'ore_crystals', 'timber_crates'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Ore Cart', values: { colorway: 'iron_mine', accentColor: '', cartLength: 2.30, cargoLoad: 'ore_crystals', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Utility Empty', values: { colorway: 'hazard_industrial', accentColor: '', cartLength: 1.90, cargoLoad: 'empty', openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Depot Timber', values: { colorway: 'brass_depot', accentColor: '', cartLength: 2.80, cargoLoad: 'timber_crates', openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Tunnel Cart', values: { colorway: 'iron_mine', accentColor: '#00E5FF', cartLength: 2.45, cargoLoad: 'ore_crystals', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hazard Freight Open', values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', cartLength: 2.15, cargoLoad: 'timber_crates', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['straight_mine_rail_track', 'rail_switch_lever_box', 'iron_ore_hopper_chute', 'tunnel_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeFaceted, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_mine', 'hazard_industrial', 'brass_depot'], 'iron_mine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cartLength = clamp(options.cartLength, 1.90, 2.80, 2.30);
    const cargoLoad = pick(options.cargoLoad, ['empty', 'ore_crystals', 'timber_crates'], 'ore_crystals');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cartLength, cargoLoad, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_mine: { body: '#4A5462', trim: '#282E37', brass: '#D4A24C', steel: '#A8B4C0', wood: '#9C6B3F', light: '#FF9E2C', crystal: '#00E5FF', stripe: '#E8A838' },
        hazard_industrial: { body: '#D98C2B', trim: '#23272F', brass: '#C79642', steel: '#B2BEC9', wood: '#8B5E36', light: '#FF9E2C', crystal: '#FF9E2C', stripe: '#23272F' },
        brass_depot: { body: '#2F5D50', trim: '#262930', brass: '#DFB15B', steel: '#B8C4D0', wood: '#7E522E', light: '#FFBE4F', crystal: '#FF3B6B', stripe: '#DFB15B' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_mine;
    const lightHex = resolveHex(accentColor, pal.light);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        length: cartLength * S,
        width: 1.38 * S,
        rWheel: 0.25 * S,
        rFlange: 0.295 * S,
        tireW: 0.12 * S,
        trackHalfW: 0.56 * S,
        frontAxleZ: cartLength * 0.28 * S,
        rearAxleZ: -cartLength * 0.28 * S,
        chassisY: 0.40 * S,
        chassisH: 0.14 * S,
        bufferY: 0.40 * S,
        rBuffer: 0.085 * S,
        tubBotY: 0.54 * S,
        tubH: 0.72 * S,
        tubTopY: 1.26 * S,
        tubHalfWBot: 0.54 * S,
        tubHalfWTop: 0.67 * S,
        tubFrontZ: cartLength * 0.42 * S,
        tubRearZ: -cartLength * 0.42 * S,
        wallThick: 0.055 * S,
        rLamp: 0.095 * S,
        rBeacon: 0.055 * S,
        rLog: 0.105 * S
    });

    const matBody = makeMat('mat_cart_body', 'primary_surface', { color: pal.body, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.65, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_cart_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.24, hdrMetalness: 0.52, microKind: 'metal' });
    const matSteel = makeMat('mat_cart_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matWheelSteel = makeMat('mat_cart_wheel', 'metal_hardware', { color: '#7D8794', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matWheelHub = makeMat('mat_cart_wheel_hub', 'secondary_trim', { color: pal.trim, roughness: 0.52, metalness: 0.42, hdrMetalness: 0.76, aoAxis: 'radial_x' });
    const matWood = makeMat('mat_cart_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matOre = makeMat('mat_cart_ore', 'stone_mineral', { color: '#3B4048', roughness: 0.88, metalness: 0.04, microKind: 'stone' });
    const matGlass = makeMat('mat_cart_glass', 'glass_clear', { color: '#9AD8F5', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_cart_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_cart_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.16, metalness: 0.18,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.22,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const decalFrontMat = makeCanvasDecal('decal_cart_front_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 14;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 138px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RC-04', w * 0.5, h * 0.44, w - 96);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('HEAVY HAUL', w * 0.5, h * 0.76, w - 96);
    }, { width: 512, height: 256, roughness: 0.56, metalness: 0.08 });

    const decalSideMat = makeCanvasDecal('decal_cart_side_stripe', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.16, w - 32, h * 0.22);
        ctx.fillStyle = '#1B2028';
        for (let i = 0; i < 6; i++) {
            const x0 = 32 + i * 80;
            ctx.beginPath();
            ctx.moveTo(x0, h * 0.16);
            ctx.lineTo(x0 + 36, h * 0.16);
            ctx.lineTo(x0 + 18, h * 0.38);
            ctx.lineTo(x0 - 18, h * 0.38);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 76px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 7 · 4T', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 192, roughness: 0.58, metalness: 0.06 });

    const decalRearMat = makeCanvasDecal('decal_cart_rear_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E5A328';
        ctx.fillRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#1D2128';
        for (let i = -1; i < 8; i++) {
            const x0 = i * 74;
            ctx.beginPath();
            ctx.moveTo(x0, 12);
            ctx.lineTo(x0 + 36, 12);
            ctx.lineTo(x0 - 12, h - 12);
            ctx.lineTo(x0 - 48, h - 12);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1D2128';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
    }, { width: 512, height: 128, roughness: 0.54, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_mine;
        const lx = rHex(applied.accentColor, p.light);
        const cx = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
        if (matByName.mat_cart_trim) matByName.mat_cart_trim.color.set(p.trim);
        if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
        if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
        if (matByName.mat_cart_light) {
            matByName.mat_cart_light.color.set(lx);
            setDayEmissive(matByName.mat_cart_light, lx, 0.35);
            setNightEmissive(matByName.mat_cart_light, lx, 1.55);
        }
        if (matByName.mat_cart_crystal) {
            matByName.mat_cart_crystal.color.set(cx);
            setDayEmissive(matByName.mat_cart_crystal, cx, 0.22);
            setNightEmissive(matByName.mat_cart_crystal, cx, 1.25);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // ---- Undercarriage Bogie Frame, Buffers & Couplers ----
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.chassisH, L.length * 0.96, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`chassis_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matTrim);
        rail.position.set(sgn * (L.trackHalfW - 0.12 * S), L.chassisY, 0);
        chassisPivot.add(rail);
    }
    railGeo.dispose();

    const deckPlate = makeMesh('chassis_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 1.62, 0.055 * S, L.length * 0.88, 0.012 * S, 2, 2.5)), matTrim);
    deckPlate.position.set(0, L.chassisY + 0.04 * S, 0);
    chassisPivot.add(deckPlate);

    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, L.chassisH * 1.18, 0.14 * S, 0.02 * S, 2, 2.4));
    const bufferGeo = makeLatheProfile([
        [0, 0], [L.rBuffer * 0.55, 0], [L.rBuffer * 0.55, 0.07 * S],
        [L.rBuffer, 0.09 * S], [L.rBuffer, 0.13 * S], [L.rBuffer * 0.84, 0.15 * S], [0, 0.15 * S]
    ], 12);
    bufferGeo.rotateX(Math.PI * 0.5);

    const couplerHookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.08 * S, 0.18 * S, 0.018 * S, 2, 2.4));
    const couplerRingGeo = new THREE.TorusGeometry(0.068 * S, 0.018 * S, 7, 14);
    couplerRingGeo.rotateX(Math.PI * 0.5);

    for (const [endTag, zDir] of [['front', 1], ['rear', -1]]) {
        const zBeam = zDir * (L.length * 0.5 - 0.07 * S);
        const beam = makeMesh(`buffer_beam_${endTag}`, beamGeo, matTrim);
        beam.position.set(0, L.bufferY, zBeam);
        chassisPivot.add(beam);

        for (const sgn of [-1, 1]) {
            const buf = makeMesh(`buffer_${endTag}_${sgn > 0 ? 'l' : 'r'}`, bufferGeo, matSteel);
            buf.position.set(sgn * 0.42 * S, L.bufferY, zBeam + zDir * 0.05 * S);
            if (zDir < 0) buf.rotation.y = Math.PI;
            chassisPivot.add(buf);
        }

        const cHook = makeMesh(`coupler_${endTag}`, couplerHookGeo, matBrass);
        cHook.position.set(0, L.bufferY - 0.01 * S, zBeam + zDir * 0.12 * S);
        const cRing = makeMesh(`coupler_ring_${endTag}`, couplerRingGeo, matSteel);
        cRing.position.set(0, L.bufferY - 0.01 * S, zBeam + zDir * 0.22 * S);
        chassisPivot.add(cHook, cRing);
    }
    beamGeo.dispose();
    bufferGeo.dispose();
    couplerHookGeo.dispose();
    couplerRingGeo.dispose();

    // ---- Axles, Journal Boxes, Leaf Springs & 4 Flanged Rail Wheels ----
    const wheelProfile = [
        [0, -L.tireW * 0.52],
        [L.rFlange, -L.tireW * 0.52],
        [L.rFlange, -L.tireW * 0.30],
        [L.rWheel, -L.tireW * 0.24],
        [L.rWheel, L.tireW * 0.48],
        [L.rWheel * 0.78, L.tireW * 0.48],
        [L.rWheel * 0.72, L.tireW * 0.16],
        [L.rWheel * 0.34, L.tireW * 0.16],
        [L.rWheel * 0.32, L.tireW * 0.44],
        [0, L.tireW * 0.44]
    ];
    const wheelGeoL = makeLatheProfile(wheelProfile, 18);
    wheelGeoL.rotateZ(-Math.PI * 0.5);
    const wheelGeoR = makeLatheProfile(wheelProfile, 18);
    wheelGeoR.rotateZ(Math.PI * 0.5);

    const spokeGeo = makeRoundedBox(0.036 * S, L.rWheel * 0.74, 0.038 * S, 0.008 * S, 1, 2.4);
    const hubCapGeo = makeLatheProfile([[0, -0.055 * S], [0.068 * S, -0.055 * S], [0.074 * S, 0.045 * S], [0.052 * S, 0.072 * S], [0, 0.072 * S]], 10);
    hubCapGeo.rotateZ(-Math.PI * 0.5);
    const axleBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.15 * S, 0.18 * S, 0.018 * S, 2, 2.4));
    const springGeo = makeRoundedBox(0.08 * S, 0.048 * S, 0.34 * S, 0.012 * S, 2, 2.4);

    for (const [axleTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW - 0.04 * S, L.rWheel, zPos], [L.trackHalfW + 0.04 * S, L.rWheel, zPos], 0.038 * S, matSteel, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const axleBox = makeMesh(`axle_box_${axleTag}${side}`, axleBoxGeo, matTrim);
            axleBox.position.set(sgn * (L.trackHalfW - 0.12 * S), L.rWheel + 0.035 * S, zPos);
            const spring = makeMesh(`leaf_spring_${axleTag}${side}`, springGeo, matBrass);
            spring.position.set(sgn * (L.trackHalfW - 0.12 * S), L.chassisY - 0.065 * S, zPos);
            chassisPivot.add(axleBox, spring);

            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            wPivot.add(makeMesh(`wheel_rim_${axleTag}${side}`, side === 'l' ? wheelGeoL : wheelGeoR, matWheelSteel));
            const hub = makeMesh(`wheel_hub_${axleTag}${side}`, hubCapGeo, matWheelHub);
            if (sgn < 0) hub.rotation.y = Math.PI;
            wPivot.add(hub);
            for (let k = 0; k < 6; k++) {
                const ang = (k / 6) * Math.PI * 2;
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelHub);
                spoke.position.set(sgn * 0.018 * S, Math.cos(ang) * L.rWheel * 0.42, Math.sin(ang) * L.rWheel * 0.42);
                spoke.rotation.x = ang;
                wPivot.add(spoke);
            }
        }
    }
    wheelGeoL.dispose();
    wheelGeoR.dispose();
    spokeGeo.dispose();
    hubCapGeo.dispose();
    axleBoxGeo.dispose();
    springGeo.dispose();

    // ---- Hopper Saddle Cradles & Hollow Riveted Cargo Tub ----
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tubHalfWBot * 1.92, 0.08 * S, 0.14 * S, 0.016 * S, 2, 2.4));
    for (const [cTag, zPos] of [['f', L.frontAxleZ * 0.85], ['r', L.rearAxleZ * 0.85]]) {
        const cradle = makeMesh(`tub_cradle_${cTag}`, cradleGeo, matTrim);
        cradle.position.set(0, L.tubBotY - 0.03 * S, zPos);
        chassisPivot.add(cradle);
    }
    cradleGeo.dispose();

    const tubLen = L.tubFrontZ - L.tubRearZ;
    const tubFloor = markNamedPart(makeMesh('tub_floor_base', bakeConvexEdgeHighlight(makeRoundedBox(L.tubHalfWBot * 2.0, 0.065 * S, tubLen, 0.014 * S, 2, 2.4)), matBody));
    tubFloor.position.set(0, L.tubBotY + 0.02 * S, 0);
    chassisPivot.add(tubFloor);

    const plankGeo = makeRoundedBox(L.tubHalfWBot * 1.84, 0.028 * S, (tubLen - 0.14 * S) / 5.4, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 5; i++) {
        const plank = makeMesh(`deck_plank_${i}`, plankGeo, matWood);
        const zOff = L.tubRearZ + 0.14 * S + (i + 0.5) * ((tubLen - 0.28 * S) / 5);
        plank.position.set(0, L.tubBotY + 0.066 * S, zOff);
        plank.rotation.z = (rand() - 0.5) * 0.018;
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    const sideWallTilt = 0.175;
    const sideWallLen = L.tubH / Math.cos(sideWallTilt);
    const sideWallMidX = (L.tubHalfWBot + L.tubHalfWTop) * 0.5;
    const sideWallMidY = L.tubBotY + L.tubH * 0.5;
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, sideWallLen, tubLen, 0.014 * S, 2, 2.4));
    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, sideWallLen * 0.96, 0.068 * S, 0.01 * S, 2, 2.4));
    const sideRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, tubLen + 0.06 * S, 0.02 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.015 * S, 6, 5);

    const sideWalls = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wall = markNamedPart(makeMesh(`tub_wall_${side}`, sideWallGeo, matBody));
        wall.position.set(sgn * sideWallMidX, sideWallMidY, 0);
        wall.rotation.z = -sgn * sideWallTilt;
        chassisPivot.add(wall);
        sideWalls[side] = wall;

        const rim = makeMesh(`tub_rim_${side}`, sideRimGeo, matTrim);
        rim.position.set(sgn * (L.tubHalfWTop + 0.01 * S), L.tubTopY + 0.01 * S, 0);
        chassisPivot.add(rim);

        for (let r = 0; r < 3; r++) {
            const zRib = (r - 1) * tubLen * 0.34;
            const rib = makeMesh(`side_rib_${side}_${r}`, sideRibGeo, matTrim);
            rib.position.set(sgn * (sideWallMidX + 0.032 * S), sideWallMidY, zRib);
            rib.rotation.z = -sgn * sideWallTilt;
            chassisPivot.add(rib);

            for (const rvY of [-0.22 * S, 0.22 * S]) {
                const rivet = makeMesh(`side_rivet_${side}_${r}_${rvY > 0 ? 't' : 'b'}`, rivetGeo, matBrass, false);
                rivet.position.set(
                    sgn * (sideWallMidX + 0.056 * S + Math.sin(sideWallTilt) * rvY),
                    sideWallMidY + Math.cos(sideWallTilt) * rvY,
                    zRib
                );
                chassisPivot.add(rivet);
            }
        }
    }
    sideWallGeo.dispose();
    sideRibGeo.dispose();
    sideRimGeo.dispose();
    rivetGeo.dispose();

    const frontWall = markNamedPart(makeMesh('tub_wall_front', bakeConvexEdgeHighlight(makeRoundedBox(L.tubHalfWTop * 1.94, L.tubH, L.wallThick, 0.014 * S, 2, 2.4)), matBody));
    frontWall.position.set(0, sideWallMidY, L.tubFrontZ);
    chassisPivot.add(frontWall);

    const frontRim = makeMesh('tub_rim_front', bakeConvexEdgeHighlight(makeRoundedBox(L.tubHalfWTop * 2.12, 0.068 * S, 0.088 * S, 0.02 * S, 2, 2.5)), matTrim);
    frontRim.position.set(0, L.tubTopY + 0.01 * S, L.tubFrontZ + 0.01 * S);
    chassisPivot.add(frontRim);

    const frontRecess = makeMesh('front_plate_recess', makeRecessedPanel(0.68 * S, 0.34 * S, 0.045 * S, 0.028 * S, 0.02 * S, 0.008 * S), matTrim);
    frontRecess.position.set(0, sideWallMidY + 0.02 * S, L.tubFrontZ + L.wallThick * 0.5 + 0.008 * S);
    chassisPivot.add(frontRecess);

    mountSurfaceDecal('decal_front_id', frontRecess, decalFrontMat, [0.58 * S, 0.27 * S], { face: '+z', surfaceOffset: 0.005, insideRecess: true, recessDepth: 0.018 * S });
    mountSurfaceDecal('decal_side_l', sideWalls.l, decalSideMat, [0.92 * S, 0.32 * S], { face: '+x', surfaceOffset: 0.005 });
    mountSurfaceDecal('decal_side_r', sideWalls.r, decalSideMat, [0.92 * S, 0.32 * S], { face: '-x', surfaceOffset: 0.005 });

    // ---- Articulated Rear Dump Tailgate (openAmount) ----
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.tubTopY - 0.03 * S, L.tubRearZ], {
        role: 'door_hinge', axes: ['x'], limitsDeg: { x: [0, 62] }, defaultOpenRatio: openAmount
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [openAmount * 0.92, 0, 0] });
    const tgPanel = markNamedPart(makeMesh('tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.tubHalfWBot * 1.98, L.tubH * 0.92, L.wallThick, 0.014 * S, 2, 2.4)), matBody));
    tgPanel.position.set(0, -L.tubH * 0.45, 0);
    tailgateOffset.add(tgPanel);

    const tgBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tubHalfWBot * 1.92, 0.055 * S, 0.038 * S, 0.01 * S, 2, 2.4));
    for (const barY of [-0.14 * S, -L.tubH * 0.76]) {
        const bar = makeMesh(`tailgate_bar_${barY > -0.3 * S ? 'top' : 'bot'}`, tgBarGeo, matTrim);
        bar.position.set(0, barY, -L.wallThick * 0.5 - 0.012 * S);
        tailgateOffset.add(bar);
    }
    tgBarGeo.dispose();

    const hingeGeo = makeLatheProfile([[0, -0.045 * S], [0.036 * S, -0.045 * S], [0.036 * S, 0.045 * S], [0, 0.045 * S]], 10);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`tailgate_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
        knuckle.position.set(sgn * (L.tubHalfWBot * 0.88), L.tubTopY - 0.03 * S, L.tubRearZ - 0.015 * S);
        chassisPivot.add(knuckle);
    }
    hingeGeo.dispose();

    mountSurfaceDecal('decal_rear_hazard', tgPanel, decalRearMat, [0.84 * S, 0.19 * S], { face: '-z', surfaceOffset: 0.005 });

    // ---- Hero Asymmetry: Left Hand-Brake Lever, Front-Right Headlamp, Rear-Left Beacon & Right Prybar ----
    const brakePivot = markNamedPart(mountPivotAtLocal('brake_lever_pivot', chassisPivot, [L.trackHalfW + 0.04 * S, L.chassisY + 0.04 * S, 0.12 * S], {
        role: 'lever_pull', axes: ['x'], limitsDeg: { x: [-28, 28] }
    }));
    const quadrant = makeMesh('brake_quadrant', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.14 * S, 0.28 * S, 0.012 * S, 2, 2.4)), matBrass);
    quadrant.position.set(L.trackHalfW + 0.02 * S, L.chassisY + 0.09 * S, 0.12 * S);
    chassisPivot.add(quadrant);

    const brakeOffset = makeOffsetGroup(brakePivot, 'brake_lever_offset', { rot: [-0.28 + openAmount * 0.56, 0, 0] });
    const leverRod = makeMesh('brake_lever_arm', makeRoundedBox(0.028 * S, 0.54 * S, 0.034 * S, 0.008 * S, 1, 2.4), matSteel);
    leverRod.position.set(0.022 * S, 0.27 * S, 0);
    const leverGrip = makeMesh('brake_lever_grip', makeLatheProfile([[0, 0], [0.026 * S, 0.01 * S], [0.03 * S, 0.13 * S], [0.022 * S, 0.15 * S], [0, 0.15 * S]], 10), matTrim);
    leverGrip.position.set(0.022 * S, 0.50 * S, 0);
    brakeOffset.add(leverRod, leverGrip);

    const lampX = -0.34 * S;
    const lampY = L.tubTopY + 0.11 * S;
    const lampZ = L.tubFrontZ + 0.09 * S;
    makeStrutBetween('lamp_bracket_v', [lampX, L.tubTopY - 0.06 * S, L.tubFrontZ], [lampX, lampY, lampZ - 0.04 * S], 0.022 * S, matTrim, { parent: chassisPivot });
    const lampHousingGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rLamp * 0.62, -0.10 * S], [L.rLamp * 0.96, -0.02 * S],
        [L.rLamp * 1.06, 0.06 * S], [L.rLamp * 0.90, 0.08 * S], [0, 0.06 * S]
    ], 14);
    lampHousingGeo.rotateX(Math.PI * 0.5);
    const lampHousing = markNamedPart(makeMesh('headlamp_housing', lampHousingGeo, matBrass));
    lampHousing.position.set(lampX, lampY, lampZ);
    lampHousingGeo.dispose();

    const lampLensGeo = makeLatheProfile([[0, 0], [L.rLamp * 0.84, 0], [L.rLamp * 0.76, 0.032 * S], [0, 0.046 * S]], 12);
    lampLensGeo.rotateX(Math.PI * 0.5);
    const lampLens = makeMesh('headlamp_lens', lampLensGeo, matLight, false);
    lampLens.position.set(lampX, lampY, lampZ + 0.042 * S);
    lampLensGeo.dispose();
    chassisPivot.add(lampHousing, lampLens);

    const beaconBase = makeMesh('beacon_base', makeLatheProfile([[0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.15, 0.045 * S], [0, 0.045 * S]], 12), matTrim);
    beaconBase.position.set(L.tubHalfWTop - 0.06 * S, L.tubTopY + 0.035 * S, L.tubRearZ + 0.08 * S);
    const beaconDome = makeMesh('beacon_dome', makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon * 0.92, 0.075 * S], [L.rBeacon * 0.45, 0.115 * S], [0, 0.125 * S]], 12), matLight, false);
    beaconDome.position.set(L.tubHalfWTop - 0.06 * S, L.tubTopY + 0.072 * S, L.tubRearZ + 0.08 * S);
    const beaconGuard = makeMesh('beacon_glass_cap', makeLatheProfile([[0, 0], [L.rBeacon * 1.12, 0], [L.rBeacon * 1.04, 0.085 * S], [0, 0.14 * S]], 12), matGlass, false);
    beaconGuard.position.set(L.tubHalfWTop - 0.06 * S, L.tubTopY + 0.072 * S, L.tubRearZ + 0.08 * S);
    chassisPivot.add(beaconBase, beaconDome, beaconGuard);

    // Right-side mounted steel prybar rack
    const pryX = -(sideWallMidX + 0.068 * S);
    const pryY = sideWallMidY + 0.08 * S;
    for (const zB of [-0.28 * S, 0.28 * S]) {
        const clip = makeMesh(`prybar_clip_${zB > 0 ? 'f' : 'r'}`, makeRoundedBox(0.055 * S, 0.045 * S, 0.048 * S, 0.008 * S, 1, 2.4), matBrass);
        clip.position.set(pryX + 0.015 * S, pryY, zB);
        chassisPivot.add(clip);
    }
    const prybar = makeMesh('side_prybar', makeRoundedBox(0.026 * S, 0.032 * S, 0.88 * S, 0.008 * S, 1, 2.4), matSteel);
    prybar.position.set(pryX - 0.005 * S, pryY, 0);
    chassisPivot.add(prybar);

    // ---- Structure Knob: Cargo Load ('empty' | 'ore_crystals' | 'timber_crates') ----
    if (cargoLoad === 'ore_crystals') {
        const moundRaw = makeSmoothBlob(0.46 * S, {
            wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.2,
            scaleX: (L.tubHalfWTop * 1.75) / (0.92 * S),
            scaleY: 0.82,
            scaleZ: (tubLen * 0.86) / (0.92 * S),
            seed: 41
        });
        const moundGeo = bakeConvexEdgeHighlight(makeFaceted(moundRaw));
        const mound = markNamedPart(makeMesh('cargo_ore_mound', moundGeo, matOre));
        mound.position.set(0, L.tubBotY + L.tubH * 0.62, 0.02 * S);
        chassisPivot.add(mound);
        moundGeo.dispose();

        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.085 * S, 0.03 * S], [0.095 * S, 0.22 * S], [0, 0.34 * S]
        ], 6)));
        const crystalSpecs = [
            [0.14, 0.22, 0.12, 0.16, -0.22, 1.05, true],
            [-0.18, 0.18, -0.14, -0.24, 0.18, 0.92, true],
            [0.24, 0.10, -0.24, 0.18, 0.32, 0.78, false],
            [-0.22, 0.12, 0.26, -0.16, -0.28, 0.84, false],
            [0.02, 0.26, -0.02, 0.08, 0.12, 1.15, false],
            [-0.04, 0.14, 0.34, -0.28, 0.08, 0.74, false]
        ];
        for (const [idx, [cx, cy, cz, rx, rz, sc, isGlow]] of crystalSpecs.entries()) {
            const cr = makeMesh(`ore_crystal_${idx}`, crystalGeo, isGlow ? matCrystal : matOre);
            cr.position.set(cx * S, L.tubTopY - 0.12 * S + cy * S * 0.5, cz * S);
            cr.rotation.set(rx, idx * 0.9, rz);
            cr.scale.setScalar(sc);
            chassisPivot.add(cr);
        }
        crystalGeo.dispose();
    } else if (cargoLoad === 'timber_crates') {
        const crateW = L.tubHalfWBot * 1.48;
        const crateH = 0.46 * S;
        const crateD = tubLen * 0.38;
        const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.022 * S, 2, 2.4));
        const strapGeo = makeRoundedBox(crateW + 0.02 * S, crateH + 0.02 * S, 0.045 * S, 0.008 * S, 1, 2.4);
        for (const [idx, [zOff, yaw]] of [[0.24 * tubLen, 0.04], [-0.22 * tubLen, -0.05]].entries()) {
            const crate = markNamedPart(makeMesh(`cargo_crate_${idx}`, crateGeo, matWood));
            crate.position.set(0, L.tubBotY + 0.08 * S + crateH * 0.5, zOff);
            crate.rotation.y = yaw;
            const strap = makeMesh(`cargo_crate_strap_${idx}`, strapGeo, matTrim);
            strap.position.copy(crate.position);
            strap.rotation.y = yaw;
            chassisPivot.add(crate, strap);
        }
        crateGeo.dispose();
        strapGeo.dispose();

        const logLen = tubLen * 0.84;
        const logGeo = makeLatheProfile([[0, -logLen * 0.5], [L.rLog, -logLen * 0.5], [L.rLog * 0.94, logLen * 0.5], [0, logLen * 0.5]], 10);
        logGeo.rotateX(Math.PI * 0.5);
        for (const [idx, [lx, ly]] of [[-0.14 * S, 0], [0.14 * S, 0], [0, 0.17 * S]].entries()) {
            const log = makeMesh(`cargo_log_${idx}`, logGeo, matWood);
            log.position.set(lx, L.tubTopY - 0.04 * S + ly, 0);
            log.rotation.y = (idx - 1) * 0.03;
            chassisPivot.add(log);
        }
        logGeo.dispose();
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.tubBotY + 0.12 * S, L.tubRearZ + 0.34 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.tubBotY + 0.10 * S, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(chassisPivot, { name: 'col_cart_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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