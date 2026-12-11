// Asset: pulled_wooden_rickshaw | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Style: stylized_hero
// Two-wheeled lacquered wooden pulled rickshaw with spoked wheels, folding accordion canopy, brass lanterns & asymmetric accessories.

export const meta = {
    id: 'pulled_wooden_rickshaw',
    name: 'Pulled Wooden Rickshaw',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'passenger_carriage', 'foldable_canopy'],
    sceneTags: ['vehicle', 'rickshaw', 'carriage', 'wooden', 'vintage', 'east_asia', 'stylized_hero'],
    region: ['east_asia', 'southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lacquer_crimson', options: ['lacquer_crimson', 'teak_emerald', 'indigo_night'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.30, max: 1.85, step: 0.05 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lacquer Crimson', values: { colorway: 'lacquer_crimson', accentColor: '', shaftLength: 1.55, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Open-Air Teak', values: { colorway: 'teak_emerald', accentColor: '', shaftLength: 1.30, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Ceremonial', values: { colorway: 'lacquer_crimson', accentColor: '#FF9E2C', shaftLength: 1.85, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Lantern', values: { colorway: 'indigo_night', accentColor: '#FF9E2C', shaftLength: 1.60, hasCanopy: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Folded Canopy', values: { colorway: 'teak_emerald', accentColor: '#FFD166', shaftLength: 1.55, hasCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wooden_market_handcart', 'traditional_stone_lantern_post', 'bamboo_tea_stall', 'vintage_bicycle_delivery'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeLoftSurface, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lacquer_crimson', 'teak_emerald', 'indigo_night'], 'lacquer_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.30, 1.85, 1.55);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftLength, hasCanopy, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lacquer_crimson: {
            lacquer: '#8C232B', wood: '#8A5A32', darkWood: '#4E311A',
            canopy: '#2C2826', seat: '#B8333D', brass: '#D4A24C',
            iron: '#343A42', lantern: '#FFB347', bamboo: '#C9A96E'
        },
        teak_emerald: {
            lacquer: '#235943', wood: '#9C6B3F', darkWood: '#593A20',
            canopy: '#E6DCC8', seat: '#7A3E2A', brass: '#D8AB54',
            iron: '#3A414A', lantern: '#FFBF5E', bamboo: '#D1B378'
        },
        indigo_night: {
            lacquer: '#223354', wood: '#6E4726', darkWood: '#3A2414',
            canopy: '#1E2430', seat: '#8E354A', brass: '#C99A44',
            iron: '#282E36', lantern: '#FF9E2C', bamboo: '#BFA065'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lacquer_crimson;
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const L = strictLayout({
        S,
        rWheel: 0.58 * S,
        rTireTube: 0.036 * S,
        rRimTube: 0.024 * S,
        rHub: 0.072 * S,
        axleZ: -0.20 * S,
        trackHalfW: 0.63 * S,
        cabHalfW: 0.43 * S,
        floorY: 0.64 * S,
        floorThick: 0.055 * S,
        cabFrontZ: 0.46 * S,
        cabRearZ: -0.68 * S,
        seatY: 0.86 * S,
        seatZ: -0.26 * S,
        backTopY: 1.44 * S,
        armTopY: 1.14 * S,
        dashTopY: 1.06 * S,
        canopyHingeY: 1.30 * S,
        canopyHingeZ: -0.56 * S,
        canopySpanH: 0.64 * S,
        canopySpanFwd: 0.94 * S,
        shaftTipZ: (0.46 + shaftLength) * S,
        shaftFrontHalfW: 0.34 * S,
        shaftTipY: 0.82 * S,
        hasCanopy
    });

    const matLacquer = makeMat('mat_rickshaw_lacquer', 'wood_natural', {
        color: pal.lacquer, roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.65, microKind: 'wood'
    });
    const matWood = makeMat('mat_rickshaw_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matDarkWood = makeMat('mat_rickshaw_darkwood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matSeat = makeMat('mat_rickshaw_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.64, metalness: 0.02, microKind: 'leather'
    });
    const matCanopy = makeMat('mat_rickshaw_canopy', 'cloth_accent', {
        color: pal.canopy, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_rickshaw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_rickshaw_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82
    });
    const matTire = makeMat('mat_rickshaw_tire', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelWood = makeMat('mat_rickshaw_wheel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02, microKind: 'wood', aoAxis: 'radial_x'
    });
    const matWheelBrass = makeMat('mat_rickshaw_wheel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matBamboo = makeMat('mat_rickshaw_bamboo', 'primary_surface', {
        color: pal.bamboo, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_rickshaw_glass', 'glass_clear', {
        color: '#C8E6F5', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLanternGlow = makeMat('mat_rickshaw_lantern_glow', 'emissive_core', {
        color: lanternHex, roughness: 0.16, metalness: 0.04,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.24,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailRuby = makeMat('mat_rickshaw_tail_ruby', 'emissive_core', {
        color: '#D92B3A', roughness: 0.14, metalness: 0.05,
        emissive: '#D92B3A', emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: '#D92B3A', dayEmissiveIntensity: 0.18,
        nightEmissive: '#D92B3A', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalCrest = makeCanvasDecal('decal_rickshaw_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = pal.lacquer;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6BD6A';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rOuter * 0.22, cy + Math.sin(ang) * rOuter * 0.22);
            ctx.lineTo(cx + Math.cos(ang) * rOuter * 0.68, cy + Math.sin(ang) * rOuter * 0.68);
            ctx.stroke();
        }
        ctx.fillStyle = '#E6BD6A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.lacquer;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    const decalPlate = makeCanvasDecal('decal_rickshaw_plate', (ctx, w, h) => {
        ctx.fillStyle = '#2B231D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D8AB54';
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F2D388';
        ctx.font = 'bold 92px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO. 1886', w * 0.5, h * 0.53, w * 0.82);
    }, { width: 512, height: 256, transparent: false, roughness: 0.36, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lacquer_crimson;
        const lx = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_rickshaw_lacquer) matByName.mat_rickshaw_lacquer.color.set(p.lacquer);
        if (matByName.mat_rickshaw_wood) matByName.mat_rickshaw_wood.color.set(p.wood);
        if (matByName.mat_rickshaw_wheel_wood) matByName.mat_rickshaw_wheel_wood.color.set(p.wood);
        if (matByName.mat_rickshaw_darkwood) matByName.mat_rickshaw_darkwood.color.set(p.darkWood);
        if (matByName.mat_rickshaw_seat) matByName.mat_rickshaw_seat.color.set(p.seat);
        if (matByName.mat_rickshaw_canopy) matByName.mat_rickshaw_canopy.color.set(p.canopy);
        if (matByName.mat_rickshaw_brass) matByName.mat_rickshaw_brass.color.set(p.brass);
        if (matByName.mat_rickshaw_wheel_brass) matByName.mat_rickshaw_wheel_brass.color.set(p.brass);
        if (matByName.mat_rickshaw_lantern_glow) {
            matByName.mat_rickshaw_lantern_glow.color.set(lx);
            setDayEmissive(matByName.mat_rickshaw_lantern_glow, lx, 0.24);
            setNightEmissive(matByName.mat_rickshaw_lantern_glow, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-6, 6] }
    }));

    // ---- 1. Underbody Axle, Elliptical Leaf Springs & Chassis Frame ----
    makeStrutBetween('axle_main_shaft', [-L.trackHalfW, L.rWheel, L.axleZ], [L.trackHalfW, L.rWheel, L.axleZ], 0.026 * S, matIron, { parent: chassisPivot, embed: 0.02 * S });

    const axleCollarGeo = makeLatheProfile([[0, -0.05 * S], [0.042 * S, -0.05 * S], [0.046 * S, 0], [0.042 * S, 0.05 * S], [0, 0.05 * S]], 10);
    axleCollarGeo.rotateZ(Math.PI * 0.5);
    const axleCollar = makeMesh('axle_center_collar', axleCollarGeo, matBrass);
    axleCollar.position.set(0, L.rWheel, L.axleZ);
    chassisPivot.add(axleCollar);
    axleCollarGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const railX = sgn * (L.cabHalfW - 0.04 * S);
        const springX = sgn * (L.cabHalfW + 0.03 * S);

        const rail = makeMesh(`chassis_rail_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.065 * S, 1.18 * S, 0.012 * S, 2, 2.4)), matDarkWood);
        rail.position.set(railX, L.floorY - 0.045 * S, -0.10 * S);
        chassisPivot.add(rail);

        const springUpperPts = [
            [springX, L.rWheel + 0.01 * S, L.axleZ - 0.34 * S],
            [springX, L.rWheel + 0.095 * S, L.axleZ],
            [springX, L.rWheel + 0.01 * S, L.axleZ + 0.34 * S]
        ];
        const springLowerPts = [
            [springX, L.rWheel + 0.01 * S, L.axleZ - 0.34 * S],
            [springX, L.rWheel - 0.045 * S, L.axleZ],
            [springX, L.rWheel + 0.01 * S, L.axleZ + 0.34 * S]
        ];
        const spTop = makeMesh(`leaf_spring_top_${side}`, makeTaperedTube(springUpperPts, 0.016 * S, 12, 6, { profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0] }), matIron);
        const spBot = makeMesh(`leaf_spring_bot_${side}`, makeTaperedTube(springLowerPts, 0.015 * S, 12, 6, { profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0] }), matIron);
        chassisPivot.add(spTop, spBot);

        makeStrutBetween(`spring_shackle_rear_${side}`, [springX, L.rWheel + 0.01 * S, L.axleZ - 0.32 * S], [railX, L.floorY - 0.03 * S, L.axleZ - 0.30 * S], 0.015 * S, matBrass, { parent: chassisPivot, embed: 0.015 * S });
        makeStrutBetween(`spring_shackle_front_${side}`, [springX, L.rWheel + 0.01 * S, L.axleZ + 0.32 * S], [railX, L.floorY - 0.03 * S, L.axleZ + 0.30 * S], 0.015 * S, matBrass, { parent: chassisPivot, embed: 0.015 * S });
        makeStrutBetween(`spring_center_clamp_${side}`, [springX, L.rWheel - 0.04 * S, L.axleZ], [springX, L.rWheel + 0.09 * S, L.axleZ], 0.020 * S, matBrass, { parent: chassisPivot, embed: 0.012 * S });
    }

    for (const [idx, zBeam] of [-0.58 * S, -0.20 * S, 0.16 * S, 0.42 * S].entries()) {
        const beam = makeMesh(`chassis_crossbeam_${idx + 1}`, makeRoundedBox(L.cabHalfW * 2.02, 0.048 * S, 0.055 * S, 0.010 * S, 2, 2.4), matDarkWood);
        beam.position.set(0, L.floorY - 0.05 * S, zBeam);
        chassisPivot.add(beam);
    }

    // ---- 2. Sculpted Wooden Passenger Cab, Floorboard, Splash Dash & Footstep ----
    const floorDeck = markNamedPart(makeMesh('cab_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.94, L.floorThick, 1.12 * S, 0.014 * S, 2, 2.4)), matWood));
    floorDeck.position.set(0, L.floorY, -0.10 * S);
    chassisPivot.add(floorDeck);

    for (let i = 0; i < 5; i++) {
        const zSlat = (0.04 + i * 0.088) * S;
        const slat = makeMesh(`floor_tread_slat_${i + 1}`, makeRoundedBox(L.cabHalfW * 1.66, 0.016 * S, 0.042 * S, 0.005 * S, 1, 2.4), matDarkWood);
        slat.position.set(0, L.floorY + L.floorThick * 0.5 + 0.006 * S, zSlat);
        chassisPivot.add(slat);
    }

    const dashPanel = markNamedPart(makeMesh('cab_front_dash', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.88, 0.40 * S, 0.052 * S, 0.014 * S, 2, 2.4, 0.96)), matLacquer));
    dashPanel.position.set(0, L.floorY + 0.21 * S, L.cabFrontZ + 0.02 * S);
    dashPanel.rotation.x = 0.20;
    chassisPivot.add(dashPanel);

    const dashTopRail = makeMesh('cab_dash_brass_rail', makeRoundedBox(L.cabHalfW * 1.94, 0.032 * S, 0.068 * S, 0.012 * S, 2, 2.5), matBrass);
    dashTopRail.position.set(0, L.floorY + 0.41 * S, L.cabFrontZ + 0.062 * S);
    dashTopRail.rotation.x = 0.20;
    chassisPivot.add(dashTopRail);

    mountSurfaceDecal('decal_front_plate', dashPanel, decalPlate, [0.24 * S, 0.12 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02 * S]
    });

    const stepPlate = makeMesh('passenger_footstep', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.032 * S, 0.18 * S, 0.010 * S, 2, 2.5)), matBrass);
    stepPlate.position.set(0, L.floorY - 0.18 * S, L.cabFrontZ + 0.14 * S);
    chassisPivot.add(stepPlate);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`footstep_brace_${tag}`, [sgn * 0.16 * S, L.floorY - 0.18 * S, L.cabFrontZ + 0.10 * S], [sgn * 0.22 * S, L.floorY - 0.04 * S, L.cabFrontZ - 0.04 * S], 0.014 * S, matIron, { parent: chassisPivot, embed: 0.015 * S });
    }

    const sideProfile2D = [
        [L.cabRearZ, L.floorY - 0.02 * S],
        [L.cabFrontZ, L.floorY - 0.02 * S],
        [L.cabFrontZ + 0.02 * S, L.floorY + 0.24 * S],
        [0.24 * S, L.floorY + 0.28 * S],
        [0.14 * S, L.armTopY],
        [-0.36 * S, L.armTopY + 0.04 * S],
        [-0.52 * S, L.backTopY - 0.04 * S],
        [L.cabRearZ - 0.03 * S, L.backTopY - 0.06 * S]
    ];
    const sidePanelGeo = makeBeveledExtrude(sideProfile2D, 0.052 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sideWall = markNamedPart(makeMesh(`cab_side_panel_${side}`, sidePanelGeo, matLacquer));
        sideWall.position.set(sgn * (L.cabHalfW - 0.01 * S), 0, 0);
        chassisPivot.add(sideWall);

        const armCap = makeMesh(`cab_armrest_cap_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.042 * S, 0.52 * S, 0.014 * S, 2, 2.4)), matSeat);
        armCap.position.set(sgn * (L.cabHalfW - 0.01 * S), L.armTopY + 0.025 * S, -0.10 * S);
        chassisPivot.add(armCap);

        const trimBead = makeMesh(`cab_brass_trim_${side}`, makeTaperedTube([
            [sgn * (L.cabHalfW + 0.024 * S), L.floorY + 0.25 * S, 0.34 * S],
            [sgn * (L.cabHalfW + 0.024 * S), L.armTopY - 0.04 * S, 0.10 * S],
            [sgn * (L.cabHalfW + 0.024 * S), L.armTopY, -0.34 * S],
            [sgn * (L.cabHalfW + 0.024 * S), L.backTopY - 0.08 * S, L.cabRearZ + 0.02 * S]
        ], 0.012 * S, 12, 6), matBrass);
        chassisPivot.add(trimBead);
    }
    sidePanelGeo.dispose();

    const rearShell = markNamedPart(makeMesh('cab_rear_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.96, 0.78 * S, 0.068 * S, 0.018 * S, 2, 2.4, 1.04)), matLacquer));
    rearShell.position.set(0, L.floorY + 0.40 * S, L.cabRearZ + 0.01 * S);
    rearShell.rotation.x = -0.14;
    chassisPivot.add(rearShell);

    const rearCrestRail = makeMesh('cab_rear_crown_rail', makeRoundedBox(L.cabHalfW * 2.02, 0.046 * S, 0.082 * S, 0.016 * S, 2, 2.5), matBrass);
    rearCrestRail.position.set(0, L.backTopY - 0.01 * S, L.cabRearZ - 0.045 * S);
    chassisPivot.add(rearCrestRail);

    mountSurfaceDecal('decal_rear_crest', rearShell, decalCrest, [0.34 * S, 0.34 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.04 * S]
    });

    // ---- 3. Plush Tufted Passenger Seat & Backrest Cushions ----
    const seatBase = makeMesh('seat_wood_box', makeRoundedBox(L.cabHalfW * 1.78, 0.20 * S, 0.56 * S, 0.014 * S, 2, 2.4), matDarkWood);
    seatBase.position.set(0, L.floorY + 0.11 * S, L.seatZ - 0.06 * S);
    const seatCushion = markNamedPart(makeMesh('seat_cushion_main', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.76, 0.12 * S, 0.58 * S, 0.042 * S, 3, 2.3)), matSeat));
    seatCushion.position.set(0, L.seatY - 0.02 * S, L.seatZ - 0.04 * S);
    const backCushion = markNamedPart(makeMesh('seat_backrest_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.74, 0.52 * S, 0.12 * S, 0.042 * S, 3, 2.3)), matSeat));
    backCushion.position.set(0, L.seatY + 0.28 * S, L.cabRearZ + 0.11 * S);
    backCushion.rotation.x = -0.16;
    chassisPivot.add(seatBase, seatCushion, backCushion);

    const tuftGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const bx of [-0.22 * S, 0, 0.22 * S]) {
        const tuft = makeMesh(`seat_tuft_${Math.round(bx * 100)}`, tuftGeo, matBrass);
        tuft.position.set(bx, L.seatY + 0.30 * S, L.cabRearZ + 0.172 * S);
        chassisPivot.add(tuft);
    }
    tuftGeo.dispose();

    // ---- 4. Rear Luggage Rack & Tail Ruby Lantern (Back-3/4 Polish) ----
    const rackDeck = makeMesh('rear_luggage_rack', makeRecessedPanel(0.56 * S, 0.055 * S, 0.26 * S, 0.032 * S, 0.020 * S, 0.008 * S, { upAxis: '+y' }), matDarkWood);
    rackDeck.position.set(0, L.floorY + 0.04 * S, L.cabRearZ - 0.16 * S);
    chassisPivot.add(rackDeck);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rack_stay_${tag}`, [sgn * 0.24 * S, L.floorY + 0.04 * S, L.cabRearZ - 0.26 * S], [sgn * 0.28 * S, L.floorY + 0.30 * S, L.cabRearZ - 0.02 * S], 0.012 * S, matIron, { parent: chassisPivot, embed: 0.015 * S });
    }

    const tailHousingGeo = makeLatheProfile([[0, -0.04 * S], [0.046 * S, -0.04 * S], [0.052 * S, 0.02 * S], [0.036 * S, 0.045 * S], [0, 0.045 * S]], 10);
    tailHousingGeo.rotateX(Math.PI * 0.5);
    const tailHousing = makeMesh('rear_tail_lamp_housing', tailHousingGeo, matBrass);
    tailHousing.position.set(0, L.floorY - 0.01 * S, L.cabRearZ - 0.29 * S);
    const tailLens = makeMesh('rear_tail_lamp_lens', new THREE.SphereGeometry(0.034 * S, 10, 8), matTailRuby, false);
    tailLens.position.set(0, L.floorY - 0.01 * S, L.cabRearZ - 0.325 * S);
    chassisPivot.add(tailHousing, tailLens);
    tailHousingGeo.dispose();

    // ---- 5. Long Sweeping Front Pulling Shafts, Crossbar & Resting Skids ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shaftPts = [
            [sgn * (L.cabHalfW - 0.04 * S), L.floorY - 0.045 * S, -0.34 * S],
            [sgn * (L.cabHalfW - 0.03 * S), L.floorY - 0.04 * S, L.cabFrontZ - 0.02 * S],
            [sgn * (L.shaftFrontHalfW + 0.04 * S), L.floorY + 0.05 * S, L.cabFrontZ + shaftLength * 0.42 * S],
            [sgn * L.shaftFrontHalfW, L.shaftTipY, L.shaftTipZ]
        ];
        const shaft = markNamedPart(makeMesh(`pull_shaft_${side}`, makeTaperedTube(shaftPts, [0.032 * S, 0.030 * S, 0.026 * S, 0.022 * S], 18, 10, { capEnds: true }), matWood));
        chassisPivot.add(shaft);

        const gripPts = [
            [sgn * (L.shaftFrontHalfW + 0.008 * S), L.shaftTipY - 0.032 * S, L.shaftTipZ - 0.24 * S],
            [sgn * L.shaftFrontHalfW, L.shaftTipY, L.shaftTipZ - 0.03 * S]
        ];
        const grip = makeMesh(`shaft_grip_wrap_${side}`, makeTaperedTube(gripPts, 0.028 * S, 8, 10, { capEnds: true }), matSeat);
        chassisPivot.add(grip);

        const ferruleGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.045 * S], [0.016 * S, 0.062 * S], [0, 0.062 * S]], 10);
        ferruleGeo.rotateX(Math.PI * 0.5);
        const ferrule = makeMesh(`shaft_brass_ferrule_${side}`, ferruleGeo, matBrass);
        ferrule.position.set(sgn * L.shaftFrontHalfW, L.shaftTipY, L.shaftTipZ - 0.01 * S);
        chassisPivot.add(ferrule);
        ferruleGeo.dispose();

        const skid = makeMesh(`resting_skid_${side}`, makeTaperedTube([
            [sgn * (L.shaftFrontHalfW + 0.05 * S), L.floorY + 0.01 * S, L.cabFrontZ + 0.26 * S],
            [sgn * (L.shaftFrontHalfW + 0.05 * S), L.floorY - 0.24 * S, L.cabFrontZ + 0.34 * S]
        ], [0.018 * S, 0.015 * S], 6, 8, { capEnds: true }), matDarkWood);
        chassisPivot.add(skid);

        makeStrutBetween(`shaft_diag_brace_${side}`, [sgn * (L.cabHalfW - 0.04 * S), L.floorY - 0.04 * S, L.cabFrontZ - 0.04 * S], [sgn * (L.shaftFrontHalfW + 0.04 * S), L.floorY + 0.03 * S, L.cabFrontZ + 0.42 * S], 0.015 * S, matIron, { parent: chassisPivot, embed: 0.015 * S });
    }

    const crossbar = markNamedPart(makeMesh('pull_shaft_crossbar', makeTaperedTube([
        [-L.shaftFrontHalfW - 0.02 * S, L.shaftTipY, L.shaftTipZ - 0.04 * S],
        [0, L.shaftTipY + 0.022 * S, L.shaftTipZ + 0.025 * S],
        [L.shaftFrontHalfW + 0.02 * S, L.shaftTipY, L.shaftTipZ - 0.04 * S]
    ], 0.020 * S, 12, 8, { capEnds: true }), matWood));
    chassisPivot.add(crossbar);

    // ---- 6. Two Large Articulated Spoked Wheels & Arched Fenders ----
    const tireGeo = new THREE.TorusGeometry(L.rWheel - L.rTireTube, L.rTireTube, 10, 28);
    tireGeo.rotateY(Math.PI * 0.5);
    const rimGeo = new THREE.TorusGeometry(L.rWheel - L.rTireTube * 1.95, L.rRimTube, 8, 28);
    rimGeo.rotateY(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -0.075 * S], [0.055 * S, -0.075 * S], [L.rHub, -0.04 * S],
        [L.rHub, 0.04 * S], [0.058 * S, 0.075 * S], [0.038 * S, 0.092 * S], [0, 0.092 * S]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);

    const fenderArcGeo = new THREE.TorusGeometry(L.rWheel + 0.068 * S, 0.032 * S, 8, 18, Math.PI * 0.72);
    fenderArcGeo.rotateY(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, L.axleZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));

        const tire = makeMesh(`wheel_tire_${side}`, tireGeo, matTire);
        const rim = makeMesh(`wheel_rim_${side}`, rimGeo, matWheelWood);
        const hub = makeMesh(`wheel_hub_${side}`, hubGeo, matWheelBrass);
        if (sgn < 0) hub.rotation.y = Math.PI;
        wPivot.add(tire, rim, hub);

        const spokeCount = 10;
        const rSpokeOuter = L.rWheel - L.rTireTube * 2.0;
        for (let k = 0; k < spokeCount; k++) {
            const ang = (k / spokeCount) * Math.PI * 2;
            const sy = Math.cos(ang) * rSpokeOuter;
            const sz = Math.sin(ang) * rSpokeOuter;
            makeStrutBetween(`wheel_${side}_spoke_${k + 1}`, [0, 0, 0], [0, sy, sz], [0.013 * S, 0.010 * S], matWheelWood, { parent: wPivot, embed: 0.018 * S, radialSeg: 6 });
        }

        const fender = makeMesh(`wheel_fender_${side}`, fenderArcGeo, matLacquer);
        fender.position.set(sgn * L.trackHalfW, L.rWheel, L.axleZ);
        fender.rotation.x = -0.34;
        fender.scale.set(1.55, 1.0, 1.0);
        chassisPivot.add(fender);

        makeStrutBetween(`fender_stay_fwd_${side}`, [sgn * (L.cabHalfW - 0.01 * S), L.floorY + 0.16 * S, L.axleZ + 0.34 * S], [sgn * L.trackHalfW, L.rWheel + 0.52 * S, L.axleZ + 0.38 * S], 0.011 * S, matIron, { parent: chassisPivot, embed: 0.015 * S });
        makeStrutBetween(`fender_stay_rear_${side}`, [sgn * (L.cabHalfW - 0.01 * S), L.floorY + 0.22 * S, L.axleZ - 0.32 * S], [sgn * L.trackHalfW, L.rWheel + 0.54 * S, L.axleZ - 0.34 * S], 0.011 * S, matIron, { parent: chassisPivot, embed: 0.015 * S });
    }
    tireGeo.dispose();
    rimGeo.dispose();
    hubGeo.dispose();
    fenderArcGeo.dispose();

    // ---- 7. Twin Brass Side Carriage Lanterns ----
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.060 * S, 0.032 * S], [0.028 * S, 0.068 * S], [0.018 * S, 0.088 * S], [0, 0.088 * S]
    ], 8);
    const lanternBaseGeo = makeLatheProfile([
        [0, -0.045 * S], [0.022 * S, -0.045 * S], [0.056 * S, 0], [0, 0]
    ], 8);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lx = sgn * (L.cabHalfW + 0.095 * S);
        const ly = L.armTopY + 0.08 * S;
        const lz = L.cabFrontZ - 0.08 * S;

        makeStrutBetween(`lantern_bracket_${side}`, [sgn * (L.cabHalfW - 0.01 * S), ly - 0.08 * S, lz], [lx, ly - 0.04 * S, lz], 0.012 * S, matIron, { parent: chassisPivot, embed: 0.015 * S });

        const lBase = makeMesh(`lantern_base_${side}`, lanternBaseGeo, matBrass);
        lBase.position.set(lx, ly - 0.055 * S, lz);
        const lCore = makeMesh(`lantern_pane_${side}`, makeRoundedBox(0.092 * S, 0.125 * S, 0.092 * S, 0.014 * S, 2, 2.4), matLanternGlow, false);
        lCore.position.set(lx, ly + 0.008 * S, lz);
        const lCap = makeMesh(`lantern_cap_${side}`, lanternCapGeo, matBrass);
        lCap.position.set(lx, ly + 0.068 * S, lz);
        chassisPivot.add(lBase, lCore, lCap);
    }
    lanternCapGeo.dispose();
    lanternBaseGeo.dispose();

    // ---- 8. Articulated Folding Accordion Canopy (Structure Knob `hasCanopy`) ----
    if (hasCanopy) {
        const canopyPivot = markNamedPart(mountPivotAtLocal('canopy_pivot', chassisPivot, [0, L.canopyHingeY, L.canopyHingeZ], {
            role: 'canopy_fold', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 5] }, defaultOpenRatio: openAmount
        }));
        const canopyHost = makeOffsetGroup(canopyPivot, 'canopy_fold_offset', { rot: [-openAmount * 1.05, 0, 0] });

        const hoodArchW = L.cabHalfW + 0.055 * S;
        const hoodArchH = L.canopySpanH;
        const archPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = (i / 10) * Math.PI;
            archPts.push([Math.cos(ang) * hoodArchW, Math.sin(ang) * hoodArchH]);
        }
        const canopyPath = [
            [0, 0.02 * S, -0.14 * S],
            [0, 0.14 * S, 0.08 * S],
            [0, 0.22 * S, 0.44 * S],
            [0, 0.18 * S, L.canopySpanFwd]
        ];
        const canopyStations = [
            { t: 0.0, profile: archPts, scaleX: 0.94, scaleY: 0.72 },
            { t: 0.35, profile: archPts, scaleX: 1.0, scaleY: 0.96 },
            { t: 0.72, profile: archPts, scaleX: 1.02, scaleY: 1.02 },
            { t: 1.0, profile: archPts, scaleX: 0.98, scaleY: 0.88 }
        ];
        const canopyHoodGeo = makeLoftSurface(canopyPath, canopyStations, {
            tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        const canopyHood = markNamedPart(makeMesh('canopy_accordion_hood', canopyHoodGeo, matCanopy));
        canopyHost.add(canopyHood);
        canopyHoodGeo.dispose();

        const bowAngles = [-0.16, 0.18, 0.56, 0.92];
        for (const [bIdx, bFrac] of bowAngles.entries()) {
            const bz = (-0.12 + bFrac * (L.canopySpanFwd + 0.12)) * S;
            const by = (0.04 + Math.sin(Math.max(0, bFrac) * Math.PI * 0.85) * 0.20) * S;
            const ribPts = [
                [-hoodArchW * 1.02, 0.0, 0.0],
                [-hoodArchW * 1.02, by + hoodArchH * 0.62, bz * 0.86],
                [0, by + hoodArchH * 1.02, bz],
                [hoodArchW * 1.02, by + hoodArchH * 0.62, bz * 0.86],
                [hoodArchW * 1.02, 0.0, 0.0]
            ];
            const rib = makeMesh(`canopy_bow_rib_${bIdx + 1}`, makeTaperedTube(ribPts, 0.015 * S, 14, 6), matBrass);
            canopyHost.add(rib);
        }

        const rearPeekFrame = makeMesh('canopy_rear_peek_frame', makeRoundedBox(0.24 * S, 0.16 * S, 0.04 * S, 0.04 * S, 2, 2.5), matBrass);
        rearPeekFrame.position.set(0, 0.34 * S, -0.14 * S);
        const rearPeekGlass = makeMesh('canopy_rear_peek_glass', makeRoundedBox(0.18 * S, 0.11 * S, 0.046 * S, 0.03 * S, 2, 2.5), matGlass, false);
        rearPeekGlass.position.set(0, 0.34 * S, -0.14 * S);
        canopyHost.add(rearPeekFrame, rearPeekGlass);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const landauPts = [
                [sgn * (hoodArchW + 0.025 * S), 0.04 * S, 0.02 * S],
                [sgn * (hoodArchW + 0.035 * S), 0.22 * S, 0.24 * S],
                [sgn * (hoodArchW + 0.025 * S), 0.42 * S, 0.46 * S]
            ];
            const landau = makeMesh(`canopy_landau_bar_${side}`, makeTaperedTube(landauPts, 0.013 * S, 10, 6, { capEnds: true }), matBrass);
            canopyHost.add(landau);
        }
    }

    // ---- 9. Hero Asymmetry: Right Brass Signal Bell & Left Rolled Bamboo Parasol ----
    const bellDomeGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.040 * S, 0.024 * S], [0.018 * S, 0.044 * S], [0, 0.046 * S]], 12);
    const bellMesh = markNamedPart(makeMesh('signal_brass_bell_r', bellDomeGeo, matBrass));
    bellMesh.position.set(-(L.cabHalfW - 0.02 * S), L.armTopY + 0.068 * S, 0.20 * S);
    const bellStem = makeMesh('signal_bell_stem_r', makeRoundedBox(0.022 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.4), matIron);
    bellStem.position.set(-(L.cabHalfW - 0.02 * S), L.armTopY + 0.042 * S, 0.20 * S);
    chassisPivot.add(bellMesh, bellStem);
    bellDomeGeo.dispose();

    const parasolGeo = makeLatheProfile([
        [0, -0.34 * S], [0.016 * S, -0.34 * S], [0.038 * S, -0.22 * S],
        [0.044 * S, 0.14 * S], [0.022 * S, 0.34 * S], [0, 0.36 * S]
    ], 10);
    const parasol = markNamedPart(makeMesh('asymmetric_bamboo_parasol_l', parasolGeo, matBamboo));
    parasol.position.set(L.cabHalfW + 0.048 * S, L.floorY + 0.46 * S, L.cabRearZ + 0.08 * S);
    parasol.rotation.set(0.32 + (rand() - 0.5) * 0.04, 0, -0.14);
    chassisPivot.add(parasol);
    parasolGeo.dispose();

    for (const dy of [-0.14 * S, 0.12 * S]) {
        const strap = makeMesh(`parasol_strap_${dy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.095 * S, 0.026 * S, 0.095 * S, 0.008 * S, 2, 2.4), matSeat);
        strap.position.set(L.cabHalfW + 0.042 * S, L.floorY + 0.46 * S + dy, L.cabRearZ + 0.08 * S + dy * 0.30);
        strap.rotation.set(0.32, 0, -0.14);
        chassisPivot.add(strap);
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.04 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.floorY + 0.08 * S, L.cabRearZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_rickshaw_cab', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_rickshaw_shafts',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.floorY + 0.08 * S, (L.cabFrontZ + L.shaftTipZ) * 0.5],
        halfExtents: [L.shaftFrontHalfW + 0.05 * S, 0.14 * S, (L.shaftTipZ - L.cabFrontZ) * 0.5],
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
            wheelbase: Number((L.shaftTipZ - L.axleZ).toFixed(4))
        }
    });
}