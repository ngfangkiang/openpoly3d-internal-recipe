// Asset: enclosed_street_carriage | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Victorian enclosed street carriage (brougham) with spoked wheels, opening doors, coachman box, lanterns & roof luggage.

export const meta = {
    id: 'enclosed_street_carriage',
    name: 'Enclosed Street Carriage',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'carriage', 'coach', 'victorian', 'street', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_burgundy', options: ['royal_burgundy', 'midnight_hackney', 'emerald_brougham'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.84, min: 3.52, max: 4.16, step: 0.16 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Brougham', values: { colorway: 'royal_burgundy', accentColor: '', chassisLength: 3.84, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hackney', values: { colorway: 'midnight_hackney', accentColor: '', chassisLength: 3.52, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Coach Open', values: { colorway: 'royal_burgundy', accentColor: '', chassisLength: 4.16, hasRoofRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Gaslamp Night Cab', values: { colorway: 'midnight_hackney', accentColor: '#FF9E2C', chassisLength: 3.84, hasRoofRack: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Emerald Touring Open', values: { colorway: 'emerald_brougham', accentColor: '#FFD166', chassisLength: 4.0, hasRoofRack: true, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cobblestone_street_segment', 'victorian_gas_streetlamp', 'coachman_driver_vinyl', 'draft_carriage_horse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_burgundy', 'midnight_hackney', 'emerald_brougham'], 'royal_burgundy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.52, 4.16, 3.84);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_burgundy: { body: '#6E1E2B', wood: '#7C4D2B', trim: '#252830', brass: '#D4A24C', cloth: '#8B2635', leather: '#5A3A22', light: '#FFAD42' },
        midnight_hackney: { body: '#242B38', wood: '#5C3A21', trim: '#1B1E24', brass: '#C89B46', cloth: '#3A4A5E', leather: '#47301E', light: '#FF9E2C' },
        emerald_brougham: { body: '#1F4E3D', wood: '#875631', trim: '#232826', brass: '#DFB15B', cloth: '#7A2E3A', leather: '#633E24', light: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_burgundy;
    const lightHex = resolveHex(accentColor, pal.light);
    const bodyLen = chassisLength * 0.72 * S;

    const L = strictLayout({
        S,
        bodyLen,
        width: 1.48 * S,
        groundClearance: 0.50 * S,
        beltlineY: 1.24 * S,
        roofY: 2.02 * S,
        rWheel: 0.44 * S,
        tireW: 0.12 * S,
        rHub: 0.085 * S,
        frontAxleZ: bodyLen * 0.39,
        rearAxleZ: -bodyLen * 0.37,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.34 * S,
        doorRearZ: -0.52 * S,
        doorBotY: 0.64 * S,
        hasRoofRack
    });

    const matBody = makeMat('mat_carriage_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.82, hdrClearcoatRoughness: 0.14
    });
    const matWood = makeMat('mat_carriage_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matTrim = makeMat('mat_carriage_iron', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.44, hdrMetalness: 0.78
    });
    const matBrass = makeMat('mat_carriage_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_carriage_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_carriage_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'leather'
    });
    const matTire = makeMat('mat_carriage_tire', 'secondary_trim', {
        color: '#22252B', roughness: 0.86, metalness: 0.12, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelWood = makeMat('mat_carriage_wheel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.66, metalness: 0.03, aoAxis: 'radial_x'
    });
    const matWheelBrass = makeMat('mat_carriage_wheel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_carriage_glass', 'glass_clear', {
        color: '#9FD6EC', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.48,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLanternGlow = makeMat('mat_carriage_lantern_glow', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailGlow = makeMat('mat_carriage_tail_glow', 'emissive_core', {
        color: '#E63946', roughness: 0.16, metalness: 0.04,
        emissive: '#E63946', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#E63946', dayEmissiveIntensity: 0.22,
        nightEmissive: '#E63946', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const crestDecalMat = makeCanvasDecal('mat_carriage_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1E1A18';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#D4A24C'; ctx.lineWidth = w * 0.045;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#F5DEB3'; ctx.lineWidth = w * 0.016;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.48);
        ctx.lineTo(cx + r * 0.34, cy - r * 0.18);
        ctx.lineTo(cx + r * 0.24, cy + r * 0.32);
        ctx.lineTo(cx, cy + r * 0.48);
        ctx.lineTo(cx - r * 0.24, cy + r * 0.32);
        ctx.lineTo(cx - r * 0.34, cy - r * 0.18);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#2B1B17';
        ctx.font = `bold ${Math.round(w * 0.20)}px Georgia, serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('RC', cx, cy + r * 0.02, w * 0.46);
    }, { size: roleProfile.decalRes || 512, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    const plateDecalMat = makeCanvasDecal('mat_carriage_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1B1E24'; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C'; ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F6E7C1';
        ctx.font = `bold ${Math.round(h * 0.44)}px Georgia, serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('NO. 42', w * 0.5, h * 0.52, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_burgundy;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_carriage_body) matByName.mat_carriage_body.color.set(p.body);
        if (matByName.mat_carriage_wood) matByName.mat_carriage_wood.color.set(p.wood);
        if (matByName.mat_carriage_wheel_wood) matByName.mat_carriage_wheel_wood.color.set(p.wood);
        if (matByName.mat_carriage_brass) matByName.mat_carriage_brass.color.set(p.brass);
        if (matByName.mat_carriage_wheel_brass) matByName.mat_carriage_wheel_brass.color.set(p.brass);
        if (matByName.mat_carriage_cloth) matByName.mat_carriage_cloth.color.set(p.cloth);
        if (matByName.mat_carriage_leather) matByName.mat_carriage_leather.color.set(p.leather);
        if (matByName.mat_carriage_lantern_glow) {
            matByName.mat_carriage_lantern_glow.color.set(lx);
            setDayEmissive(matByName.mat_carriage_lantern_glow, lx, 0.28);
            setNightEmissive(matByName.mat_carriage_lantern_glow, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.bodyLen, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S, trunkSlopeDrop: 0.04 * S, hoodLength: 0.62 * S, trunkLength: 0.36 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('carriage_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`undercarriage_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.075 * S, L.bodyLen * 0.94, 0.012 * S, 2, 2.4)), matTrim);
        rail.position.set(sgn * 0.44 * S, L.groundClearance + 0.015 * S, 0);
        chassisPivot.add(rail);

        const beltTrim = makeMesh(`belt_brass_trim_${tag}`, makeRoundedBox(0.032 * S, 0.036 * S, L.bodyLen * 0.88, 0.008 * S, 1, 2.4), matBrass);
        beltTrim.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.beltlineY - 0.035 * S, -0.02 * S);
        chassisPivot.add(beltTrim);

        for (const [aTag, aZ] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
            const springPts = [
                [sgn * 0.56 * S, L.groundClearance + 0.04 * S, aZ - 0.28 * S],
                [sgn * 0.56 * S, L.rWheel + 0.02 * S, aZ],
                [sgn * 0.56 * S, L.groundClearance + 0.04 * S, aZ + 0.28 * S]
            ];
            const springLower = makeMesh(`leaf_spring_${aTag}${tag}`, makeTaperedTube(springPts, 0.024 * S, 10, 6, { profile: 'strap', aspect: 0.55 }), matTrim);
            const springUpperPts = [
                [sgn * 0.56 * S, L.groundClearance + 0.04 * S, aZ - 0.26 * S],
                [sgn * 0.56 * S, L.groundClearance + 0.10 * S, aZ],
                [sgn * 0.56 * S, L.groundClearance + 0.04 * S, aZ + 0.26 * S]
            ];
            const springUpper = makeMesh(`leaf_spring_top_${aTag}${tag}`, makeTaperedTube(springUpperPts, 0.020 * S, 8, 6, { profile: 'strap', aspect: 0.55 }), matTrim);
            chassisPivot.add(springLower, springUpper);
        }
    }

    const gh = buildVehicleGreenhouse('carriage_cabin_gh', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.49, roofHalfW: L.width * 0.45,
        frontBotZ: 0.46 * S, frontTopZ: 0.38 * S, rearBotZ: -1.18 * S, rearTopZ: -1.08 * S,
        roofThick: 0.075 * S, pillarRadius: 0.036 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matWood, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matWood, interior: matCloth, glass: matGlass });

        const handleBase = makeMesh(`door_handle_base_${side}`, makeRoundedBox(0.026 * S, 0.065 * S, 0.045 * S, 0.008 * S, 1, 2.4), matBrass);
        handleBase.position.set(sgn * 0.042 * S, L.beltlineY - 0.14 * S, -(L.doorFrontZ - L.doorRearZ) + 0.14 * S);
        const handleLever = makeMesh(`door_handle_lever_${side}`, makeRoundedBox(0.036 * S, 0.024 * S, 0.11 * S, 0.008 * S, 1, 2.4), matBrass);
        handleLever.position.set(sgn * 0.056 * S, L.beltlineY - 0.14 * S, -(L.doorFrontZ - L.doorRearZ) + 0.19 * S);
        door.doorHost.add(handleBase, handleLever);

        mountSurfaceDecal(`door_crest_${side}`, door.outerPanel, crestDecalMat, [0.24 * S, 0.24 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: door.doorHost
        });

        const stepPlate = makeMesh(`door_step_plate_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.028 * S, 0.34 * S, 0.008 * S, 2, 2.4)), matTrim);
        stepPlate.position.set(sgn * (L.width * 0.5 + 0.08 * S), L.groundClearance - 0.12 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(stepPlate);
        for (const dz of [-0.11 * S, 0.11 * S]) {
            const zS = (L.doorFrontZ + L.doorRearZ) * 0.5 + dz;
            makeStrutBetween(`door_step_brace_${side}_${dz > 0 ? 'f' : 'r'}`, [sgn * 0.44 * S, L.groundClearance + 0.01 * S, zS], [sgn * (L.width * 0.5 + 0.08 * S), L.groundClearance - 0.12 * S, zS], 0.016 * S, matTrim, { parent: chassisPivot });
        }
    }

    const cabinFloor = makeMesh('cabin_interior_floor', makeRoundedBox(L.width * 0.88, 0.05 * S, 1.50 * S, 0.01 * S, 1, 2.4), matWood);
    cabinFloor.position.set(0, L.groundClearance + 0.08 * S, -0.36 * S);
    const cabinBench = makeMesh('cabin_passenger_bench', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.80, 0.16 * S, 0.48 * S, 0.04 * S, 2, 2.3)), matCloth);
    cabinBench.position.set(0, L.groundClearance + 0.30 * S, -0.82 * S);
    const cabinBackrest = makeMesh('cabin_passenger_backrest', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.80, 0.52 * S, 0.14 * S, 0.04 * S, 2, 2.3)), matCloth);
    cabinBackrest.position.set(0, L.groundClearance + 0.60 * S, -1.02 * S);
    const cabinDomeBase = makeMesh('cabin_dome_base', makeRoundedBox(0.16 * S, 0.032 * S, 0.16 * S, 0.01 * S, 1, 2.4), matBrass);
    cabinDomeBase.position.set(0, L.roofY - 0.05 * S, -0.36 * S);
    const cabinDomeLens = makeMesh('cabin_dome_lens', makeRoundedBox(0.11 * S, 0.045 * S, 0.11 * S, 0.02 * S, 2, 2.3), matLanternGlow, false);
    cabinDomeLens.position.set(0, L.roofY - 0.075 * S, -0.36 * S);
    chassisPivot.add(cabinFloor, cabinBench, cabinBackrest, cabinDomeBase, cabinDomeLens);

    const coachBox = markNamedPart(makeMesh('coachman_seat_box', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.36 * S, 0.56 * S, 0.03 * S, 2, 2.4)), matWood));
    coachBox.position.set(0, L.beltlineY + 0.08 * S, 0.80 * S);
    const coachCushion = makeMesh('coachman_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.12 * S, 0.46 * S, 0.038 * S, 2, 2.2)), matLeather);
    coachCushion.position.set(0, L.beltlineY + 0.30 * S, 0.78 * S);
    const coachBack = makeMesh('coachman_backrest', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.76, 0.28 * S, 0.10 * S, 0.025 * S, 2, 2.3)), matLeather);
    coachBack.position.set(0, L.beltlineY + 0.44 * S, 0.56 * S);
    const coachFootboard = makeMesh('coachman_footboard', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.80, 0.045 * S, 0.44 * S, 0.012 * S, 2, 2.4)), matWood);
    coachFootboard.rotation.x = -0.38;
    coachFootboard.position.set(0, L.beltlineY - 0.04 * S, 1.24 * S);
    const coachDash = makeMesh('coachman_dashboard', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.34 * S, 0.055 * S, 0.014 * S, 2, 2.4)), matLeather);
    coachDash.rotation.x = 0.22;
    coachDash.position.set(0, L.beltlineY + 0.18 * S, 1.38 * S);
    chassisPivot.add(coachBox, coachCushion, coachBack, coachFootboard, coachDash);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armRail = makeMesh(`coachman_armrail_${tag}`, makeTaperedTube([
            [sgn * L.width * 0.39, L.beltlineY + 0.24 * S, 0.58 * S],
            [sgn * L.width * 0.39, L.beltlineY + 0.46 * S, 0.64 * S],
            [sgn * L.width * 0.39, L.beltlineY + 0.44 * S, 0.96 * S],
            [sgn * L.width * 0.39, L.beltlineY + 0.24 * S, 1.00 * S]
        ], 0.015 * S, 12, 6), matBrass);
        chassisPivot.add(armRail);
    }

    const whipHolder = makeMesh('whip_socket_r', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.032 * S, 0.18 * S], [0.022 * S, 0.18 * S], [0, 0.16 * S]], 10), matBrass);
    whipHolder.position.set(-L.width * 0.40, L.beltlineY + 0.18 * S, 1.26 * S);
    whipHolder.rotation.x = 0.18;
    const whipShaft = makeMesh('carriage_whip_r', makeTaperedTube([
        [-L.width * 0.40, L.beltlineY + 0.28 * S, 1.28 * S],
        [-L.width * 0.42, L.beltlineY + 0.78 * S, 1.44 * S],
        [-L.width * 0.40, L.beltlineY + 1.18 * S, 1.66 * S]
    ], [0.014 * S, 0.009 * S, 0.004 * S], 10, 6), matLeather);
    const hornGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.022 * S, 0.18 * S], [0.038 * S, 0.34 * S], [0.072 * S, 0.44 * S], [0.062 * S, 0.44 * S], [0, 0.36 * S]
    ], 12);
    const coachHorn = makeMesh('coaching_horn_l', hornGeo, matBrass);
    coachHorn.position.set(L.width * 0.43, L.beltlineY + 0.14 * S, 1.06 * S);
    coachHorn.rotation.set(0.92, 0.12, -0.18);
    hornGeo.dispose();
    chassisPivot.add(whipHolder, whipShaft, coachHorn);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shaftPts = [
            [sgn * 0.36 * S, L.groundClearance + 0.06 * S, L.bodyLen * 0.44],
            [sgn * 0.38 * S, L.groundClearance + 0.14 * S, L.bodyLen * 0.44 + 0.48 * S],
            [sgn * 0.34 * S, L.groundClearance + 0.22 * S, L.bodyLen * 0.44 + 0.92 * S]
        ];
        const shaft = makeMesh(`hitch_shaft_${tag}`, makeTaperedTube(shaftPts, [0.034 * S, 0.028 * S, 0.022 * S], 10, 8), matWood);
        const cap = makeMesh(`hitch_cap_${tag}`, makeRoundedBox(0.052 * S, 0.052 * S, 0.09 * S, 0.012 * S, 1, 2.4), matBrass);
        cap.position.set(sgn * 0.34 * S, L.groundClearance + 0.22 * S, L.bodyLen * 0.44 + 0.93 * S);
        chassisPivot.add(shaft, cap);
    }
    const whippletree = makeMesh('whippletree_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.055 * S, 0.072 * S, 0.014 * S, 2, 2.4)), matWood);
    whippletree.position.set(0, L.groundClearance + 0.10 * S, L.bodyLen * 0.44 + 0.22 * S);
    chassisPivot.add(whippletree);

    const lanternCapGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.075 * S, 0.045 * S], [0.028 * S, 0.09 * S], [0.034 * S, 0.115 * S], [0, 0.12 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * (L.width * 0.5 + 0.12 * S);
        const ly = L.beltlineY + 0.32 * S;
        const lz = 0.56 * S;
        makeStrutBetween(`lantern_bracket_${tag}`, [sgn * (L.width * 0.46), L.beltlineY + 0.14 * S, lz], [lx, ly - 0.11 * S, lz], 0.016 * S, matTrim, { parent: chassisPivot });
        const lBase = makeMesh(`front_lantern_base_${tag}`, makeRoundedBox(0.11 * S, 0.05 * S, 0.11 * S, 0.014 * S, 1, 2.4), matBrass);
        lBase.position.set(lx, ly - 0.10 * S, lz);
        const lGlass = makeMesh(`front_lantern_glass_${tag}`, makeRoundedBox(0.13 * S, 0.16 * S, 0.13 * S, 0.02 * S, 2, 2.3), matGlass, false);
        lGlass.position.set(lx, ly, lz);
        const lCore = makeMesh(`front_lantern_core_${tag}`, makeRoundedBox(0.075 * S, 0.10 * S, 0.075 * S, 0.02 * S, 1, 2.3), matLanternGlow, false);
        lCore.position.set(lx, ly, lz);
        const lCap = makeMesh(`front_lantern_cap_${tag}`, lanternCapGeo, matBrass);
        lCap.position.set(lx, ly + 0.08 * S, lz);
        chassisPivot.add(lBase, lGlass, lCore, lCap);

        const rLx = sgn * (L.width * 0.42);
        const rLy = L.beltlineY + 0.16 * S;
        const rLz = -1.24 * S;
        const rHousing = makeMesh(`rear_lantern_housing_${tag}`, makeRoundedBox(0.11 * S, 0.15 * S, 0.10 * S, 0.018 * S, 1, 2.4), matBrass);
        rHousing.position.set(rLx, rLy, rLz);
        const rLens = makeMesh(`rear_lantern_lens_${tag}`, makeRoundedBox(0.078 * S, 0.10 * S, 0.03 * S, 0.012 * S, 1, 2.4), matTailGlow, false);
        rLens.position.set(rLx, rLy, rLz - 0.048 * S);
        chassisPivot.add(rHousing, rLens);
    }
    lanternCapGeo.dispose();

    const rearRack = makeMesh('rear_luggage_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.055 * S, 0.36 * S, 0.014 * S, 2, 2.4)), matTrim);
    rearRack.position.set(0, L.groundClearance + 0.24 * S, -L.bodyLen * 0.5 - 0.12 * S);
    const rearTrunk = makeMesh('rear_leather_trunk', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.66, 0.34 * S, 0.30 * S, 0.032 * S, 2, 2.4)), matLeather);
    rearTrunk.position.set(0, L.groundClearance + 0.43 * S, -L.bodyLen * 0.5 - 0.12 * S);
    chassisPivot.add(rearRack, rearTrunk);
    for (const sgn of [-1, 1]) {
        const strap = makeMesh(`rear_trunk_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.045 * S, 0.36 * S, 0.32 * S, 0.008 * S, 1, 2.4), matBrass);
        strap.position.set(sgn * 0.26 * S, L.groundClearance + 0.43 * S, -L.bodyLen * 0.5 - 0.12 * S);
        chassisPivot.add(strap);
    }
    const rearPlatePanel = makeMesh('rear_plate_panel', makeRoundedBox(0.32 * S, 0.16 * S, 0.03 * S, 0.008 * S, 1, 2.4), matTrim);
    rearPlatePanel.position.set(0, L.beltlineY - 0.08 * S, -L.bodyLen * 0.5 + 0.02 * S);
    chassisPivot.add(rearPlatePanel);
    mountSurfaceDecal('rear_hackney_plate', rearPlatePanel, plateDecalMat, [0.28 * S, 0.13 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: chassisPivot
    });

    const roofCrown = markNamedPart(makeMesh('carriage_roof_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.90, 0.075 * S, 1.48 * S, 0.028 * S, 2, 2.3)), matTrim));
    roofCrown.position.set(0, L.roofY + 0.045 * S, -0.35 * S);
    chassisPivot.add(roofCrown);
    for (const sgn of [-1, 1]) {
        const drip = makeMesh(`roof_brass_molding_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.034 * S, 1.46 * S, 0.008 * S, 1, 2.4), matBrass);
        drip.position.set(sgn * L.width * 0.455, L.roofY + 0.035 * S, -0.35 * S);
        chassisPivot.add(drip);
    }

    if (L.hasRoofRack) {
        const rackY = L.roofY + 0.16 * S;
        const rx = L.width * 0.40;
        const zF = 0.26 * S, zB = -0.96 * S;
        for (const [n, pA, pB] of [
            ['roof_rail_l', [rx, rackY, zB], [rx, rackY, zF]],
            ['roof_rail_r', [-rx, rackY, zB], [-rx, rackY, zF]],
            ['roof_rail_f', [-rx, rackY, zF], [rx, rackY, zF]],
            ['roof_rail_b', [-rx, rackY, zB], [rx, rackY, zB]]
        ]) {
            makeStrutBetween(n, pA, pB, 0.015 * S, matBrass, { parent: chassisPivot });
        }
        for (const [px, pz, tag] of [[rx, zF, 'fl'], [-rx, zF, 'fr'], [rx, zB, 'rl'], [-rx, zB, 'rr']]) {
            makeStrutBetween(`roof_post_${tag}`, [px, L.roofY + 0.06 * S, pz], [px, rackY + 0.01 * S, pz], 0.015 * S, matBrass, { parent: chassisPivot });
        }
        const roofTrunk = makeMesh('roof_steamer_trunk', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.30 * S, 0.56 * S, 0.028 * S, 2, 2.4)), matLeather);
        roofTrunk.position.set(-0.08 * S, L.roofY + 0.22 * S, -0.44 * S);
        const roofTrunkBand = makeMesh('roof_trunk_band', makeRoundedBox(0.78 * S, 0.045 * S, 0.58 * S, 0.01 * S, 1, 2.4), matBrass);
        roofTrunkBand.position.set(-0.08 * S, L.roofY + 0.28 * S, -0.44 * S);
        const hatboxGeo = makeLatheProfile([[0, 0], [0.17 * S, 0], [0.175 * S, 0.20 * S], [0.185 * S, 0.21 * S], [0.185 * S, 0.25 * S], [0, 0.255 * S]], 14);
        const hatbox = makeMesh('roof_hatbox', hatboxGeo, matCloth);
        hatbox.position.set(0.28 * S, L.roofY + 0.08 * S, 0.04 * S);
        hatbox.rotation.z = -0.05;
        hatboxGeo.dispose();
        chassisPivot.add(roofTrunk, roofTrunkBand, hatbox);
    }

    const tireGeo = new THREE.TorusGeometry(L.rWheel - 0.028 * S, 0.032 * S, 8, 22);
    tireGeo.rotateY(Math.PI * 0.5);
    const felloeGeo = new THREE.TorusGeometry(L.rWheel - 0.062 * S, 0.024 * S, 7, 20);
    felloeGeo.rotateY(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -0.08 * S], [L.rHub * 0.85, -0.08 * S], [L.rHub, -0.04 * S],
        [L.rHub, 0.04 * S], [L.rHub * 0.72, 0.085 * S], [L.rHub * 0.45, 0.115 * S], [0, 0.12 * S]
    ], 12);
    const spokeGeo = new THREE.CylinderGeometry(0.013 * S, 0.018 * S, L.rWheel - L.rHub - 0.05 * S, 6);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.032 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            const wheelGrp = makeGroup(`wheel_mesh_${axleTag}${side}`);
            wheelGrp.add(makeMesh(`wheel_tire_${axleTag}${side}`, tireGeo, matTire));
            wheelGrp.add(makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood));
            const hub = makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelBrass);
            hub.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            wheelGrp.add(hub);

            const spokeCount = 10;
            const midR = L.rHub + (L.rWheel - L.rHub - 0.06 * S) * 0.5;
            for (let i = 0; i < spokeCount; i++) {
                const ang = (i / spokeCount) * Math.PI * 2;
                const sp = makeMesh(`wheel_spoke_${axleTag}${side}_${i}`, spokeGeo, matWheelWood);
                sp.position.set(0, Math.cos(ang) * midR, Math.sin(ang) * midR);
                sp.rotation.x = ang;
                wheelGrp.add(sp);
            }
            wPivot.add(wheelGrp);
        }
    }
    tireGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    spokeGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.beltlineY + 0.36 * S, 0.78 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.30 * S, L.groundClearance + 0.38 * S, -0.78 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-0.30 * S, L.groundClearance + 0.38 * S, -0.78 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('reins_anchor', chassisPivot, [0, L.groundClearance + 0.14 * S, L.bodyLen * 0.44 + 0.24 * S], [0, 0, 0], { accepts: ['reins_anchor'] });

    addAutoCollider(chassisPivot, { name: 'col_carriage_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}