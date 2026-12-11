// Asset: armored_supply_locomotive | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Armored diesel-steam hybrid supply locomotive with 6 rail wheels, openable cab doors, V-plow, supply deck, and optional elevated roof defense turret.

export const meta = {
    id: 'armored_supply_locomotive',
    name: 'Armored Supply Locomotive',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'elevated_turret', 'cargo_transport'],
    sceneTags: ['locomotive', 'train', 'armored', 'military', 'supply', 'heavy_vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'winter_camo', 'iron_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 6.2, min: 5.4, max: 7.0, step: 0.4 },
        hasRoofTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frontline Supply', values: { colorway: 'olive_drab', accentColor: '', bodyLength: 6.2, hasRoofTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Yard Shunter', values: { colorway: 'iron_foundry', accentColor: '', bodyLength: 5.4, hasRoofTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Convoy Open', values: { colorway: 'olive_drab', accentColor: '', bodyLength: 7.0, hasRoofTurret: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Rail Patrol', values: { colorway: 'iron_foundry', accentColor: '#FF9E2C', bodyLength: 6.6, hasRoofTurret: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Express', values: { colorway: 'winter_camo', accentColor: '#00E5FF', bodyLength: 5.8, hasRoofTurret: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_flatbed_cargo_car', 'heavy_railway_bridge_span', 'field_logistics_gantry_crane', 'tactical_rail_depot_signal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildElevatedTurret,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'winter_camo', 'iron_foundry'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 5.4, 7.0, 6.2);
    const hasRoofTurret = options.hasRoofTurret !== undefined ? Boolean(options.hasRoofTurret) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasRoofTurret, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4E5B47', trim: '#2A2F35', iron: '#3D444D', brass: '#D4A24C', caliper: '#C93B4B', wood: '#8B5E34', light: '#FF9E2C', decalBg: '#3D4838' },
        winter_camo: { armor: '#DCE4EC', trim: '#323A45', iron: '#4B5563', brass: '#C8A45D', caliper: '#2F6FD6', wood: '#9C6B3F', light: '#00E5FF', decalBg: '#465466' },
        iron_foundry: { armor: '#3A404A', trim: '#1F2329', iron: '#525B66', brass: '#D99B38', caliper: '#E07A22', wood: '#734A28', light: '#FF9E2C', decalBg: '#252930' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);

    const lenS = bodyLength * S;
    const doorFrontZ = 0.42 * S;
    const doorRearZ = -0.54 * S;
    const cabRearZ = -0.98 * S;
    const hoodFrontZ = lenS * 0.44;
    const hoodLen = hoodFrontZ - doorFrontZ;
    const deckRearZ = -lenS * 0.46;
    const deckLen = cabRearZ - deckRearZ;

    const L = strictLayout({
        S,
        length: lenS,
        width: 2.28 * S,
        halfW: 1.14 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.48 * S,
        roofY: 2.24 * S,
        doorBotY: 0.94 * S,
        rWheel: 0.42 * S,
        tireW: 0.22 * S,
        trackHalfW: 0.86 * S,
        frontAxleZ: lenS * 0.30,
        midAxleZ: 0.04 * S,
        rearAxleZ: -lenS * 0.30,
        doorFrontZ,
        doorRearZ,
        cabRearZ,
        hoodFrontZ,
        hoodLen,
        hoodCenterZ: (doorFrontZ + hoodFrontZ) * 0.5,
        hoodH: 0.72 * S,
        hoodW: 1.72 * S,
        deckRearZ,
        deckLen,
        deckCenterZ: (cabRearZ + deckRearZ) * 0.5,
        hasRoofTurret: hasRoofTurret ? 1 : 0
    });

    const matArmor = makeMat('mat_loco_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.16, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_loco_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.08, microKind: 'metal'
    });
    const matIron = makeMat('mat_loco_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_loco_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTire = makeMat('mat_loco_tire', 'secondary_trim', {
        color: '#232830', roughness: 0.86, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_loco_rim', 'metal_hardware', {
        color: '#9AA4B0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_loco_rotor', 'metal_hardware', {
        color: '#636B76', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_loco_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.30, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matWood = makeMat('mat_loco_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matGlass = makeMat('mat_loco_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_loco_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_loco_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideStencil = makeCanvasDecal('mat_loco_side_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2E8D5';
        ctx.fillRect(24, 34, w - 48, 12);
        ctx.fillRect(24, h - 46, w - 48, 12);
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(36 + i * 32, h - 46);
            ctx.lineTo(54 + i * 32, h - 46);
            ctx.lineTo(44 + i * 32, h - 34);
            ctx.lineTo(26 + i * 32, h - 34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2E8D5';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('UNIT 04', 34, h * 0.44, w - 180);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('ARMORED SUPPLY', 36, h * 0.72, w - 180);
        ctx.strokeStyle = '#F2E8D5';
        ctx.lineWidth = 8;
        ctx.strokeRect(w - 134, h * 0.28, 92, 92);
        ctx.beginPath();
        ctx.moveTo(w - 118, h * 0.56);
        ctx.lineTo(w - 88, h * 0.36);
        ctx.lineTo(w - 58, h * 0.56);
        ctx.stroke();
    }, { width: 512, height: 256, roughness: 0.58, metalness: 0.08 });

    const matNoseBadge = makeCanvasDecal('mat_loco_nose_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#F2E8D5';
        ctx.font = 'bold 120px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', w * 0.5, h * 0.46, w - 80);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('HEAVY RAIL', w * 0.5, h * 0.78, w - 80);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.1 });

    const matGaugeDial = makeCanvasDecal('mat_loco_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.45;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2A2F35';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i < 9; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 7 ? '#C93B4B' : '#2A2F35';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.90, cy + Math.sin(a) * rad * 0.90);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.55, cy - rad * 0.35);
        ctx.stroke();
        ctx.fillStyle = '#2A2F35';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_loco_armor) matByName.mat_loco_armor.color.set(p.armor);
        if (matByName.mat_loco_trim) matByName.mat_loco_trim.color.set(p.trim);
        if (matByName.mat_loco_iron) matByName.mat_loco_iron.color.set(p.iron);
        if (matByName.mat_loco_brass) matByName.mat_loco_brass.color.set(p.brass);
        if (matByName.mat_loco_caliper) matByName.mat_loco_caliper.color.set(p.caliper);
        if (matByName.mat_loco_wood) matByName.mat_loco_wood.color.set(p.wood);
        if (matByName.mat_loco_light) {
            matByName.mat_loco_light.color.set(lx);
            setDayEmissive(matByName.mat_loco_light, lx, 0.28);
            setNightEmissive(matByName.mat_loco_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length * 0.92,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.04 * S,
        trunkSlopeDrop: 0.06 * S,
        hoodLength: L.hoodLen * 0.85,
        trunkLength: L.deckLen * 0.85,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('loco_lower_chassis', chassisGeo, matTrim)));
    chassisGeo.dispose();

    // Heavy armored side skirts & catwalk running boards
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`armored_side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.30 * S, L.length * 0.86, 0.02 * S, 2, 2.4)), matArmor);
        skirt.position.set(sgn * (L.halfW + 0.02 * S), L.beltlineY - 0.18 * S, 0);
        const catwalk = makeMesh(`catwalk_deck_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.06 * S, L.length * 0.84, 0.012 * S, 2, 2.5)), matIron);
        catwalk.position.set(sgn * (L.halfW - 0.08 * S), L.beltlineY + 0.02 * S, 0);
        chassisPivot.add(skirt, catwalk);
    }

    // Forward armored boiler / engine hood assembly
    const engineHood = markNamedPart(makeMesh(
        'armored_engine_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodLen, 0.045 * S, 2, 2.4, 0.90)),
        matArmor
    ));
    engineHood.position.set(0, L.beltlineY + L.hoodH * 0.5 - 0.04 * S, L.hoodCenterZ);
    chassisPivot.add(engineHood);

    const hoodCap = makeMesh('hood_top_armor_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.84, 0.11 * S, L.hoodLen * 0.88, 0.024 * S, 2, 2.4)), matIron);
    hoodCap.position.set(0, L.beltlineY + L.hoodH + 0.01 * S, L.hoodCenterZ - 0.04 * S);
    chassisPivot.add(hoodCap);

    // Front radiator grille + hinged armored louver shutter
    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.hoodW * 0.72, L.hoodH * 0.68, 0.10 * S, 0.036 * S, 0.055 * S, 0.010 * S), matTrim);
    frontGrille.position.set(0, L.beltlineY + L.hoodH * 0.44, L.hoodFrontZ + 0.02 * S);
    chassisPivot.add(frontGrille);

    const louverPivot = mountPivotAtLocal('radiator_louver_pivot', chassisPivot, [0, L.beltlineY + L.hoodH * 0.78, L.hoodFrontZ + 0.065 * S], {
        role: 'hatch_hinge', axes: ['x'], limitsDeg: { x: [-70, 0] }, defaultOpenRatio: openAmount
    });
    const louverHost = makeOffsetGroup(louverPivot, 'radiator_louver_offset', { rot: [-openAmount * 0.85, 0, 0] });
    const louverPlate = makeMesh('radiator_louver_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.66, L.hoodH * 0.56, 0.045 * S, 0.012 * S, 2, 2.5)), matIron);
    louverPlate.position.set(0, -L.hoodH * 0.28, 0.012 * S);
    louverHost.add(louverPlate);

    // Side recessed intake louvers & 512px tactical livery decals
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intake = makeMesh(
            `hood_side_intake_${tag}`,
            makeRecessedPanel(0.08 * S, 0.34 * S, L.hoodLen * 0.40, 0.026 * S, 0.042 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        intake.position.set(sgn * (L.hoodW * 0.5 + 0.01 * S), L.beltlineY + L.hoodH * 0.46, L.hoodCenterZ + L.hoodLen * 0.18);
        chassisPivot.add(intake);

        mountSurfaceDecal(`decal_hood_side_${tag}`, engineHood, matSideStencil, [L.hoodLen * 0.46, L.hoodH * 0.54], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.0045 * S,
            offsetUV: [sgn > 0 ? 0.24 * S : -0.24 * S, 0],
            conformToSurface: 'auto'
        });
    }

    // Front nose armor bulkhead & stencil decal
    const nosePlate = makeMesh('front_nose_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.46 * S, 0.22 * S, 0.028 * S, 2, 2.4)), matArmor);
    nosePlate.position.set(0, L.groundClearance + 0.62 * S, L.length * 0.45);
    chassisPivot.add(nosePlate);
    mountSurfaceDecal('decal_nose_badge', nosePlate, matNoseBadge, [0.84 * S, 0.38 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // Armored V-Plow Cowcatcher + Ram Bars + Front Buffers
    const plowBeam = makeMesh('front_bumper_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.22 * S, 0.26 * S, 0.022 * S, 2, 2.4)), matTrim);
    plowBeam.position.set(0, L.groundClearance + 0.32 * S, L.length * 0.47);
    chassisPivot.add(plowBeam);

    const plowCenter = makeMesh('cowcatcher_prow', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.42 * S, 0.48 * S, 0.024 * S, 2, 2.3)), matIron);
    plowCenter.position.set(0, L.groundClearance + 0.10 * S, L.length * 0.50 + 0.16 * S);
    plowCenter.rotation.x = 0.28;
    chassisPivot.add(plowCenter);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = makeMesh(`cowcatcher_wing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.54, 0.36 * S, 0.14 * S, 0.022 * S, 2, 2.4)), matTrim);
        wing.position.set(sgn * 0.54 * S, L.groundClearance + 0.08 * S, L.length * 0.50 + 0.02 * S);
        wing.rotation.y = sgn * -0.44;
        wing.rotation.x = 0.20;
        chassisPivot.add(wing);

        for (let i = 0; i < 3; i++) {
            const t = (i + 1) / 3.5;
            const xTop = sgn * (0.24 + t * 0.72) * S;
            const zTop = L.length * 0.49 + (1 - t) * 0.22 * S;
            makeStrutBetween(
                `cowcatcher_bar_${tag}_${i}`,
                [xTop, L.groundClearance + 0.26 * S, zTop - 0.08 * S],
                [xTop * 1.04, L.groundClearance - 0.06 * S, zTop + 0.16 * S],
                0.028 * S, matIron, { parent: chassisPivot, embed: 0.02 * S }
            );
        }
    }

    // Rail Buffers (Front & Rear) + Couplers
    const rBuffer = 0.13 * S;
    const bufferGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 0.16 * S], [rBuffer, 0.18 * S], [rBuffer, 0.24 * S], [0, 0.25 * S]
    ], 12);
    bufferGeo.rotateX(Math.PI * 0.5);
    for (const [endTag, zEnd, dir] of [['front', L.length * 0.48, 1], ['rear', -L.length * 0.48, -1]]) {
        for (const sgn of [-1, 1]) {
            const buf = makeMesh(`rail_buffer_${endTag}_${sgn > 0 ? 'l' : 'r'}`, bufferGeo, matIron);
            buf.position.set(sgn * 0.76 * S, L.groundClearance + 0.34 * S, zEnd);
            if (dir < 0) buf.rotation.y = Math.PI;
            chassisPivot.add(buf);
        }
        const coupler = makeMesh(`rail_coupler_${endTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.28 * S, 0.02 * S, 2, 2.5)), matBrass);
        coupler.position.set(0, L.groundClearance + 0.32 * S, zEnd + dir * 0.12 * S);
        chassisPivot.add(coupler);
    }
    bufferGeo.dispose();

    // Cyclops armored main headlamp + twin marker lamps
    const rHeadlamp = 0.17 * S;
    const hlHousingGeo = makeLatheProfile([
        [0, 0], [rHeadlamp * 0.86, 0], [rHeadlamp, 0.08 * S], [rHeadlamp, 0.22 * S], [rHeadlamp * 0.84, 0.24 * S], [0, 0.24 * S]
    ], 14);
    hlHousingGeo.rotateX(Math.PI * 0.5);
    const mainHl = makeMesh('cyclops_headlamp_housing', hlHousingGeo, matIron);
    mainHl.position.set(0, L.beltlineY + L.hoodH + 0.14 * S, L.hoodFrontZ - 0.18 * S);
    const hlLensGeo = makeLatheProfile([[0, 0], [rHeadlamp * 0.80, 0], [rHeadlamp * 0.80, 0.035 * S], [0, 0.045 * S]], 14);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const mainHlLens = makeMesh('cyclops_headlamp_lens', hlLensGeo, matLight, false);
    mainHlLens.position.set(0, L.beltlineY + L.hoodH + 0.14 * S, L.hoodFrontZ + 0.045 * S);
    chassisPivot.add(mainHl, mainHlLens);
    hlHousingGeo.dispose();
    hlLensGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const markerBox = makeMesh(`front_marker_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.15 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.006 * S), matTrim);
        markerBox.position.set(sgn * 0.78 * S, L.beltlineY - 0.12 * S, L.length * 0.46 + 0.02 * S);
        const markerLens = makeMesh(`front_marker_lens_${tag}`, makeRoundedBox(0.15 * S, 0.085 * S, 0.024 * S, 0.008 * S, 1, 2.6), matLight, false);
        markerLens.position.set(sgn * 0.78 * S, L.beltlineY - 0.12 * S, L.length * 0.46 + 0.048 * S);
        const tailBox = makeMesh(`rear_lantern_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.15 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.006 * S), matTrim);
        tailBox.rotation.y = Math.PI;
        tailBox.position.set(sgn * 0.78 * S, L.beltlineY - 0.12 * S, -L.length * 0.46 - 0.02 * S);
        const tailLens = makeMesh(`rear_lantern_lens_${tag}`, makeRoundedBox(0.15 * S, 0.085 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tailLens.position.set(sgn * 0.78 * S, L.beltlineY - 0.12 * S, -L.length * 0.46 - 0.048 * S);
        chassisPivot.add(markerBox, markerLens, tailBox, tailLens);
    }

    // Hero Asymmetry 1: Left-side (+X) Armored Smokestack + Brass Boiler Reservoir + Pressure Gauge
    const rStack = 0.17 * S;
    const stackGeo = makeLatheProfile([
        [0, 0], [rStack * 1.25, 0], [rStack * 1.15, 0.14 * S], [rStack * 0.88, 0.22 * S],
        [rStack * 0.88, 0.74 * S], [rStack * 1.18, 0.86 * S], [rStack * 1.18, 0.96 * S], [0, 0.94 * S]
    ], 14);
    const smokestack = markNamedPart(makeMesh('armored_smokestack', stackGeo, matIron));
    smokestack.position.set(0.46 * S, L.beltlineY + L.hoodH - 0.02 * S, L.hoodFrontZ - 0.42 * S);
    const stackRing = makeMesh('smokestack_brass_collar', makeLatheProfile([
        [0, 0], [rStack * 1.06, 0], [rStack * 1.06, 0.10 * S], [0, 0.10 * S]
    ], 14), matBrass);
    stackRing.position.set(0.46 * S, L.beltlineY + L.hoodH + 0.56 * S, L.hoodFrontZ - 0.42 * S);
    chassisPivot.add(smokestack, stackRing);
    stackGeo.dispose();

    // Pressurized Side Air Tank (+X) with Brass Pressure Gauge Dial
    const rTank = 0.18 * S;
    const tankLen = 0.88 * S;
    const airTankGeo = makeLatheProfile([
        [0, 0], [rTank * 0.86, 0.04 * S], [rTank, 0.10 * S], [rTank, tankLen - 0.10 * S],
        [rTank * 0.86, tankLen - 0.04 * S], [0, tankLen]
    ], 14);
    airTankGeo.rotateX(Math.PI * 0.5);
    const airTank = makeMesh('side_air_tank_l', airTankGeo, matBrass);
    airTank.position.set(L.hoodW * 0.5 + 0.10 * S, L.beltlineY + 0.22 * S, L.hoodCenterZ - 0.52 * S);
    chassisPivot.add(airTank);
    airTankGeo.dispose();

    const rGauge = 0.11 * S;
    const gaugeGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.06 * S], [0, 0.06 * S]], 14);
    gaugeGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBody = makeMesh('boiler_pressure_gauge', gaugeGeo, matBrass);
    gaugeBody.position.set(L.hoodW * 0.5 + 0.20 * S, L.beltlineY + 0.42 * S, L.hoodCenterZ - 0.12 * S);
    chassisPivot.add(gaugeBody);
    gaugeGeo.dispose();
    mountSurfaceDecal('decal_pressure_gauge', gaugeBody, matGaugeDial, [rGauge * 1.72, rGauge * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    // Hero Asymmetry 2: Right-side (-X) Armored Comms Mast + Brass Signal Bell
    const commsBase = makeMesh('comms_mast_base', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.22 * S, 0.02 * S, 2, 2.4)), matTrim);
    commsBase.position.set(-0.54 * S, L.beltlineY + L.hoodH + 0.08 * S, L.doorFrontZ + 0.34 * S);
    chassisPivot.add(commsBase);
    makeStrutBetween('comms_antenna_whip', [-0.54 * S, L.beltlineY + L.hoodH + 0.16 * S, L.doorFrontZ + 0.34 * S], [-0.58 * S, L.roofY + 0.78 * S, L.doorFrontZ + 0.24 * S], [0.022 * S, 0.008 * S], matIron, { parent: chassisPivot, embed: 0.02 * S });

    const bellGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.085 * S, 0.10 * S], [0.055 * S, 0.18 * S], [0, 0.20 * S]], 12);
    const brassBell = makeMesh('brass_signal_bell', bellGeo, matBrass);
    brassBell.position.set(-0.34 * S, L.beltlineY + L.hoodH + 0.06 * S, L.hoodFrontZ - 0.52 * S);
    chassisPivot.add(brassBell);
    bellGeo.dispose();

    // Armored Engineer Cab Greenhouse + Openable Doors + Mirrors + Interior
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.44,
        roofHalfW: L.width * 0.39,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.14 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.12 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matArmor, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.halfW,
            openAmount
        }, { body: matArmor, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width * 0.92,
        groundClearance: L.doorBotY - 0.08 * S,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.04 * S,
        hudColor: lightHex
    }, { trim: matTrim, hardware: matBrass });

    // Armored Visor Brow over Cab Windshield
    const visorBrow = makeMesh('cab_windshield_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.80, 0.10 * S, 0.22 * S, 0.016 * S, 2, 2.5)), matIron);
    visorBrow.position.set(0, L.roofY - 0.04 * S, L.doorFrontZ - 0.06 * S);
    visorBrow.rotation.x = 0.24;
    chassisPivot.add(visorBrow);

    // Optional Elevated Roof Defense Turret vs Low-Profile Cupola Hatch
    let turretRef = null;
    if (hasRoofTurret) {
        turretRef = buildElevatedTurret(chassisPivot, {
            scale: S,
            baseY: L.roofY + 0.02 * S,
            turretZ: -0.32 * S,
            cockpitRoofY: L.roofY,
            driverSeatTopY: L.roofY - 0.14 * S,
            driverSeatZ: 0.02 * S,
            barrelOffsetZ: 0.14 * S,
            recoilStroke: 0.16 * S
        }, { frame: matTrim, trim: matIron, armor: matArmor });

        const recW = Math.min(0.28 * S, turretRef.cradleInnerHalfW * 1.82);
        const receiver = markNamedPart(makeMesh('turret_cannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(recW, 0.22 * S, 0.54 * S, 0.022 * S, 2, 2.4)), matArmor));
        receiver.position.set(0, 0.02 * S, 0.02 * S);
        const opticRail = makeMesh('turret_optic_rail', bakeConvexEdgeHighlight(makeRoundedBox(recW * 0.62, 0.07 * S, 0.34 * S, 0.012 * S, 2, 2.5)), matTrim);
        opticRail.position.set(0, 0.16 * S, 0.04 * S);
        turretRef.barrelPitch.add(receiver, opticRail);

        const rDrum = 0.13 * S;
        const drumGeo = makeLatheProfile([[0, 0], [rDrum, 0], [rDrum, 0.14 * S], [0, 0.14 * S]], 14);
        drumGeo.rotateZ(-Math.PI * 0.5);
        const ammoDrum = makeMesh('turret_ammo_drum', drumGeo, matBrass);
        ammoDrum.position.set(recW * 0.5 + 0.014 * S, -0.02 * S, -0.02 * S);
        turretRef.barrelPitch.add(ammoDrum);
        drumGeo.dispose();

        const barrelGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.068 * S, 0.24 * S], [0.048 * S, 0.28 * S],
            [0.044 * S, 0.80 * S], [0.068 * S, 0.83 * S], [0.068 * S, 0.94 * S], [0, 0.94 * S]
        ], 12);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = markNamedPart(makeMesh('turret_autocannon_barrel', barrelGeo, matIron));
        barrelMesh.position.set(0, 0.02 * S, 0.16 * S);
        turretRef.recoilPivot.add(barrelMesh);
        barrelGeo.dispose();

        addSocket('turret_muzzle', turretRef.recoilPivot, [0, 0.02 * S, 1.12 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    } else {
        const cupolaRing = makeMesh('roof_cupola_ring', makeLatheProfile([
            [0, 0], [0.38 * S, 0], [0.38 * S, 0.12 * S], [0.32 * S, 0.14 * S], [0, 0.14 * S]
        ], 16), matIron);
        cupolaRing.position.set(0, L.roofY + 0.01 * S, -0.32 * S);
        chassisPivot.add(cupolaRing);

        const hatchPivot = mountPivotAtLocal('cupola_hatch_pivot', chassisPivot, [0, L.roofY + 0.14 * S, -0.66 * S], {
            role: 'hatch_hinge', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
        });
        const hatchHost = makeOffsetGroup(hatchPivot, 'cupola_hatch_offset', { rot: [-openAmount * 1.1, 0, 0] });
        const hatchLid = makeMesh('cupola_hatch_lid', makeLatheProfile([
            [0, 0], [0.34 * S, 0], [0.32 * S, 0.05 * S], [0, 0.07 * S]
        ], 16), matArmor);
        hatchLid.position.set(0, 0.01 * S, 0.34 * S);
        hatchHost.add(hatchLid);
    }

    // Rear Armored Supply Deck (Bunker, Lashed Wooden Crates, Fuel Drum, Rear Ladder)
    const rearBunker = markNamedPart(makeMesh(
        'rear_fuel_bunker',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.42 * S, L.deckLen * 0.88, 0.03 * S, 2, 2.4)),
        matArmor
    ));
    rearBunker.position.set(0, L.beltlineY + 0.18 * S, L.deckCenterZ);
    chassisPivot.add(rearBunker);

    const crateA = makeMesh('supply_crate_l', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.46 * S, 0.62 * S, 0.022 * S, 2, 2.4)), matWood);
    crateA.position.set(0.38 * S, L.beltlineY + 0.60 * S, L.deckCenterZ + 0.12 * S);
    const crateStrapA = makeMesh('supply_crate_strap_l', makeRoundedBox(0.71 * S, 0.06 * S, 0.65 * S, 0.008 * S, 1, 2.6), matIron);
    crateStrapA.position.set(0.38 * S, L.beltlineY + 0.60 * S, L.deckCenterZ + 0.12 * S);

    const crateB = makeMesh('supply_crate_r', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.54 * S, 0.02 * S, 2, 2.4)), matWood);
    crateB.position.set(-0.42 * S, L.beltlineY + 0.55 * S, L.deckCenterZ - 0.16 * S);
    crateB.rotation.y = 0.08;

    const rFuelDrum = 0.22 * S;
    const fuelDrumGeo = makeLatheProfile([[0, 0], [rFuelDrum, 0], [rFuelDrum, 0.64 * S], [0, 0.64 * S]], 14);
    fuelDrumGeo.rotateZ(Math.PI * 0.5);
    const fuelDrum = makeMesh('rear_reserve_fuel_drum', fuelDrumGeo, matIron);
    fuelDrum.position.set(-0.10 * S, L.beltlineY + 0.58 * S, L.deckCenterZ + 0.40 * S);
    chassisPivot.add(crateA, crateStrapA, crateB, fuelDrum);
    fuelDrumGeo.dispose();

    // Rear access ladder on the -X back bulkhead
    const ladderZ = -L.length * 0.47 - 0.03 * S;
    makeStrutBetween('rear_ladder_rail_l', [-0.22 * S, L.groundClearance + 0.42 * S, ladderZ], [-0.22 * S, L.beltlineY + 0.36 * S, ladderZ], 0.022 * S, matIron, { parent: chassisPivot, embed: 0.015 * S });
    makeStrutBetween('rear_ladder_rail_r', [-0.62 * S, L.groundClearance + 0.42 * S, ladderZ], [-0.62 * S, L.beltlineY + 0.36 * S, ladderZ], 0.022 * S, matIron, { parent: chassisPivot, embed: 0.015 * S });
    for (let i = 0; i < 4; i++) {
        const yRung = L.groundClearance + (0.56 + i * 0.26) * S;
        makeStrutBetween(`rear_ladder_rung_${i}`, [-0.22 * S, yRung, ladderZ], [-0.62 * S, yRung, ladderZ], 0.016 * S, matBrass, { parent: chassisPivot, embed: 0.015 * S });
    }

    // 3-Axle Heavy Railway Wheelsets + Bogie Side Frames + Coupling Rods
    const wheelGuardGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.042 * S, 6, 14, Math.PI);
    wheelGuardGeo.rotateY(Math.PI * 0.5);

    for (const [axleTag, zPos] of [['f', L.frontAxleZ], ['m', L.midAxleZ], ['r', L.rearAxleZ]]) {
        makeStrutBetween(`rail_axle_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.058 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const guard = makeMesh(`wheel_arch_guard_${axleTag}${side}`, wheelGuardGeo, matTrim);
            guard.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(guard);

            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    wheelGuardGeo.dispose();

    // Horizontal steel coupling side-rods linking the 3 wheelsets
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `bogie_coupling_rod_${tag}`,
            [sgn * (L.trackHalfW + L.tireW * 0.56), L.rWheel - 0.08 * S, L.frontAxleZ],
            [sgn * (L.trackHalfW + L.tireW * 0.56), L.rWheel - 0.08 * S, L.rearAxleZ],
            0.036 * S, matBrass, { parent: chassisPivot, embed: 0.02 * S }
        );
    }

    // Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.doorBotY + 0.24 * S, -0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.beltlineY + 0.42 * S, L.deckCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('exhaust_fx', chassisPivot, [0.46 * S, L.beltlineY + L.hoodH + 0.96 * S, L.hoodFrontZ - 0.42 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_loco_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (turretRef) {
        addAutoCollider(turretRef.turretYaw, { name: 'col_loco_turret', type: 'box', parentNode: turretRef.turretYaw, layer: 'vehicle' });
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