// Asset: amphibious_hovercraft | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'amphibious_hovercraft',
    name: 'Amphibious Hovercraft',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'amphibious_craft'],
    sceneTags: ['vehicle', 'hovercraft', 'amphibious', 'marine', 'rescue', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coast_rescue', options: ['coast_rescue', 'tactical_olive', 'arctic_expedition'] },
        hullLength: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.2 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasTwinFans: { type: 'boolean', group: 'structure', default: true },
        hasUtilityRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Coast Rescue Twin', values: { colorway: 'coast_rescue', hullLength: 4.6, scale: 1.0, hasTwinFans: true, hasUtilityRack: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Arctic Scout Mono', values: { colorway: 'arctic_expedition', hullLength: 4.0, scale: 0.9, hasTwinFans: false, hasUtilityRack: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Rescue Deployed', values: { colorway: 'coast_rescue', hullLength: 5.2, scale: 1.1, hasTwinFans: true, hasUtilityRack: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Patrol Twin', values: { colorway: 'tactical_olive', hullLength: 4.8, scale: 1.0, hasTwinFans: true, hasUtilityRack: true, openAmount: 0.0, nightMode: true } },
        alt_silhouette: { label: 'Tactical Mono Utility', values: { colorway: 'tactical_olive', hullLength: 4.4, scale: 1.0, hasTwinFans: false, hasUtilityRack: true, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['rescue_patrol_boat', 'harbor_dock_pier', 'coast_guard_ranger', 'amphibious_cargo_apc'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror, buildVehicleInterior,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, inferHeroMechVehicleRoleProfile,
        markNamedPart, addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coast_rescue', 'tactical_olive', 'arctic_expedition'], 'coast_rescue');
    const hullLength = clamp(options.hullLength, 4.0, 5.2, 4.6);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const hasTwinFans = options.hasTwinFans !== undefined ? Boolean(options.hasTwinFans) : true;
    const hasUtilityRack = options.hasUtilityRack !== undefined ? Boolean(options.hasUtilityRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, hullLength, scale: S, hasTwinFans, hasUtilityRack, openAmount, nightMode });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coast_rescue: {
            hull: '#EEF4FA', cabin: '#E85D2A', accent: '#FFB703',
            trim: '#2A313C', skirt: '#22262E', deck: '#47505C',
            metal: '#C2CDD8', light: '#00E5FF', beacon: '#FF9E2C', code: 'SAR-04'
        },
        tactical_olive: {
            hull: '#586652', cabin: '#465242', accent: '#D4A24C',
            trim: '#23282E', skirt: '#1E2228', deck: '#38403A',
            metal: '#8A949E', light: '#00E5FF', beacon: '#FF9E2C', code: 'AMP-77'
        },
        arctic_expedition: {
            hull: '#F2F6FA', cabin: '#2F6FD6', accent: '#FF6B35',
            trim: '#252C36', skirt: '#1F242C', deck: '#4B5563',
            metal: '#CFD8E2', light: '#00E5FF', beacon: '#FF9E2C', code: 'ARC-12'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coast_rescue;

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        width: 2.36 * S,
        halfW: 1.18 * S,
        skirtH: 0.44 * S,
        deckY: 0.84 * S,
        hullThick: 0.40 * S,
        cabinW: 1.62 * S,
        cabinHalfW: 0.81 * S,
        cabinFrontZ: 1.16 * S,
        cabinRearZ: -0.58 * S,
        doorFrontZ: 0.84 * S,
        doorRearZ: -0.06 * S,
        beltlineY: 1.20 * S,
        roofY: 1.90 * S,
        bowRampZ: hullLength * 0.41 * S,
        engineDeckTopY: 1.06 * S,
        ductZ: -hullLength * 0.34 * S,
        ductOffsetX: hasTwinFans ? 0.56 * S : 0.0,
        rDuct: (hasTwinFans ? 0.49 : 0.62) * S,
        rFan: (hasTwinFans ? 0.41 : 0.53) * S,
        rHub: (hasTwinFans ? 0.11 : 0.14) * S,
        ductDepth: (hasTwinFans ? 0.42 : 0.48) * S,
        ductCenterY: (hasTwinFans ? 1.56 : 1.66) * S,
        mastZ: -0.18 * S,
        mastTopY: 2.24 * S,
        rBuoy: 0.24 * S
    });

    const matHull = makeMat('mat_hover_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.26, metalness: 0.12, hdrClearcoat: 0.68, microKind: 'panel_lines'
    });
    const matCabin = makeMat('mat_hover_cabin', 'primary_surface', {
        color: pal.cabin, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.72
    });
    const matAccent = makeMat('mat_hover_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.38, metalness: 0.08
    });
    const matSkirt = makeMat('mat_hover_skirt', 'secondary_trim', {
        color: pal.skirt, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_hover_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matDeck = makeMat('mat_hover_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.82, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_hover_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFanBlade = makeMat('mat_hover_blade', 'metal_hardware', {
        color: '#2C333D', roughness: 0.36, metalness: 0.44, hdrMetalness: 0.75, aoAxis: 'radial_z'
    });
    const matSpinner = makeMat('mat_hover_spinner', 'metal_hardware', {
        color: pal.accent, roughness: 0.28, metalness: 0.35, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_hover_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.16,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_hover_light', 'emissive_core', {
        color: '#EEF8FF', roughness: 0.12, metalness: 0.05,
        emissive: pal.light, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.light, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.light, nightEmissiveIntensity: 1.55
    });
    const matBeacon = makeMat('mat_hover_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.05,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.6
    });
    const matNavRed = makeMat('mat_hover_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.3,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.5
    });
    const matNavGreen = makeMat('mat_hover_nav_green', 'emissive_core', {
        color: '#22E57A', roughness: 0.14, metalness: 0.05,
        emissive: '#22E57A', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#22E57A', dayEmissiveIntensity: 0.3,
        nightEmissive: '#22E57A', nightEmissiveIntensity: 1.5
    });

    const liveryMat = makeCanvasDecal('mat_hover_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.cabin;
        ctx.fillRect(16, 48, w - 32, h - 96);
        ctx.fillStyle = pal.accent;
        for (let i = 0; i < 3; i++) {
            const x0 = 36 + i * 38;
            ctx.beginPath();
            ctx.moveTo(x0, h - 48);
            ctx.lineTo(x0 + 24, h - 48);
            ctx.lineTo(x0 + 48, 48);
            ctx.lineTo(x0 + 24, 48);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w - 36, h * 0.5, 260);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.05 });

    const roofIdMat = makeCanvasDecal('mat_hover_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 76px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 220, roughness: 0.46, metalness: 0.04 });

    const sternWarnMat = makeCanvasDecal('mat_hover_stern_warn', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1C2026';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFB703';
        for (let x = 14; x < w - 14; x += 48) {
            ctx.fillRect(x, 12, 24, 18);
            ctx.fillRect(x, h - 30, 24, 18);
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION · PROP WASH', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 140, roughness: 0.52, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coast_rescue;
        if (matByName.mat_hover_hull) matByName.mat_hover_hull.color.set(p.hull);
        if (matByName.mat_hover_cabin) matByName.mat_hover_cabin.color.set(p.cabin);
        if (matByName.mat_hover_accent) matByName.mat_hover_accent.color.set(p.accent);
        if (matByName.mat_hover_spinner) matByName.mat_hover_spinner.color.set(p.accent);
        if (matByName.mat_hover_metal) matByName.mat_hover_metal.color.set(p.metal);
        if (matByName.mat_hover_light) {
            setDayEmissive(matByName.mat_hover_light, p.light, 0.28);
            setNightEmissive(matByName.mat_hover_light, p.light, 1.55);
        }
        if (matByName.mat_hover_beacon) {
            matByName.mat_hover_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_hover_beacon, p.beacon, 0.35);
            setNightEmissive(matByName.mat_hover_beacon, p.beacon, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const makeHullPlanPoints = (hw, hl, bowTaper) => [
        [-hw * bowTaper, hl],
        [hw * bowTaper, hl],
        [hw, hl * 0.56],
        [hw, -hl * 0.88],
        [hw * 0.88, -hl],
        [-hw * 0.88, -hl],
        [-hw, -hl * 0.88],
        [-hw, hl * 0.56]
    ];

    // 1. Inflatable Hover Skirt Plenum + Segmented Finger Cushions
    const skirtPts = makeHullPlanPoints(L.halfW * 1.03, L.halfL * 1.01, 0.62);
    const skirtCoreGeo = makeBeveledExtrude(skirtPts, L.skirtH, 0.08 * S, {
        axis: 'y', cornerRadius: 0.22 * S, cornerSegments: 4, bevelSegments: 3
    });
    const skirtCore = markNamedPart(makeMesh('hover_skirt_plenum', skirtCoreGeo, matSkirt));
    skirtCore.position.set(0, L.skirtH * 0.5, 0);
    chassisPivot.add(skirtCore);

    const fingerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.skirtH * 0.92, 0.30 * S, 0.065 * S, 2, 2.4));
    const sideCount = Math.max(6, Math.round((L.length * 0.72) / (0.40 * S)));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < sideCount; i++) {
            const u = sideCount > 1 ? i / (sideCount - 1) : 0.5;
            const zPos = -L.halfL * 0.80 + u * (L.length * 0.68);
            const finger = makeMesh(`skirt_finger_${tag}_${i}`, fingerGeo, matSkirt);
            finger.position.set(sgn * (L.halfW * 0.99), L.skirtH * 0.46, zPos);
            chassisPivot.add(finger);
        }
    }
    for (let i = 0; i < 5; i++) {
        const u = i / 4;
        const ang = (u - 0.5) * Math.PI * 0.72;
        const bowFinger = makeMesh(`skirt_finger_bow_${i}`, fingerGeo, matSkirt);
        bowFinger.position.set(Math.sin(ang) * L.halfW * 0.84, L.skirtH * 0.46, L.halfL * 0.58 + Math.cos(ang) * L.halfL * 0.41);
        bowFinger.rotation.y = ang;
        chassisPivot.add(bowFinger);
    }
    fingerGeo.dispose();

    // Perimeter Inflatable Rub-Rail Collar
    const railPts = makeHullPlanPoints(L.halfW * 1.02, L.halfL * 1.0, 0.63).map(([x, z]) => [x, L.skirtH + 0.03 * S, z]);
    const rubRailGeo = makeTaperedTube(railPts, 0.085 * S, 36, 10, { closed: true, profile: 'd_trim' });
    const rubRail = markNamedPart(makeMesh('skirt_rub_rail', rubRailGeo, matTrim));
    chassisPivot.add(rubRail);

    // 2. Hard Composite Marine Hull Deck
    const hullPts = makeHullPlanPoints(L.halfW * 0.95, L.halfL * 0.95, 0.60);
    const hullGeo = makeBeveledExtrude(hullPts, L.hullThick, 0.045 * S, {
        axis: 'y', cornerRadius: 0.18 * S, cornerSegments: 4, bevelSegments: 2
    });
    const hullMesh = markNamedPart(makeMesh('hover_main_hull', hullGeo, matHull));
    hullMesh.position.set(0, L.skirtH + L.hullThick * 0.5 - 0.015 * S, 0);
    chassisPivot.add(hullMesh);

    const sideLiveryHostL = makeMesh('hull_flank_plate_l', makeRoundedBox(0.03 * S, 0.24 * S, 1.50 * S, 0.008 * S, 1, 2.5), matHull);
    sideLiveryHostL.position.set(L.halfW * 0.945, L.skirtH + 0.22 * S, 0.05 * S);
    const sideLiveryHostR = makeMesh('hull_flank_plate_r', makeRoundedBox(0.03 * S, 0.24 * S, 1.50 * S, 0.008 * S, 1, 2.5), matHull);
    sideLiveryHostR.position.set(-L.halfW * 0.945, L.skirtH + 0.22 * S, 0.05 * S);
    chassisPivot.add(sideLiveryHostL, sideLiveryHostR);

    mountSurfaceDecal('decal_livery_l', sideLiveryHostL, liveryMat, [1.34 * S, 0.20 * S], { face: '+x', surfaceOffset: 0.005 * S, parent: chassisPivot });
    mountSurfaceDecal('decal_livery_r', sideLiveryHostR, liveryMat, [1.34 * S, 0.20 * S], { face: '-x', surfaceOffset: 0.005 * S, parent: chassisPivot });

    // Non-slip Side Walkways & Foredeck Cargo Bay
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const walk = makeMesh(`side_walkway_${tag}`, makeRoundedBox(0.28 * S, 0.028 * S, L.length * 0.66, 0.008 * S, 1, 2.5), matDeck);
        walk.position.set(sgn * (L.halfW * 0.80), L.deckY + 0.008 * S, -0.02 * S);
        chassisPivot.add(walk);

        const railX = sgn * (L.halfW * 0.88);
        const railY = L.deckY + 0.28 * S;
        makeStrutBetween(`grab_rail_top_${tag}`, [railX, railY, -0.92 * S], [railX, railY, 1.12 * S], 0.016 * S, matMetal, { embed: 0.01 * S, parent: chassisPivot });
        for (const [idx, zP] of [-0.88 * S, -0.18 * S, 0.50 * S, 1.08 * S].entries()) {
            makeStrutBetween(`grab_post_${tag}_${idx}`, [railX, L.deckY - 0.02 * S, zP], [railX, railY, zP], 0.014 * S, matMetal, { embed: 0.015 * S, parent: chassisPivot });
        }
    }

    const cargoWell = makeMesh('foredeck_cargo_well', makeRecessedPanel(1.18 * S, 0.09 * S, 0.62 * S, 0.055 * S, 0.045 * S, 0.012 * S, { upAxis: '+y' }), matDeck);
    cargoWell.position.set(0, L.deckY + 0.025 * S, L.cabinFrontZ + 0.38 * S);
    chassisPivot.add(cargoWell);

    // Bow Push-Knees, Headlights, Nav Lights & Articulated Bow Ramp
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const knee = makeMesh(`bow_push_knee_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.36 * S, 0.16 * S, 0.026 * S, 2, 2.4)), matTrim);
        knee.position.set(sgn * 0.56 * S, L.skirtH + 0.22 * S, L.halfL * 0.94);
        const hlBezel = makeMesh(`bow_headlight_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.12 * S, 0.08 * S, 0.02 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.82 * S, L.skirtH + 0.24 * S, L.halfL * 0.78);
        hlBezel.rotation.y = sgn * 0.26;
        const hlLens = makeMesh(`bow_headlight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.072 * S, 0.024 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.83 * S, L.skirtH + 0.24 * S, L.halfL * 0.805);
        hlLens.rotation.y = sgn * 0.26;
        const navBox = makeMesh(`nav_light_pod_${tag}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.12 * S, 0.012 * S, 1, 2.4), matTrim);
        navBox.position.set(sgn * (L.cabinHalfW + 0.04 * S), L.beltlineY + 0.08 * S, L.doorFrontZ + 0.08 * S);
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.045 * S, 0.042 * S, 0.05 * S, 0.008 * S, 1, 2.4), sgn > 0 ? matNavRed : matNavGreen, false);
        navLens.position.set(sgn * (L.cabinHalfW + 0.065 * S), L.beltlineY + 0.08 * S, L.doorFrontZ + 0.125 * S);
        chassisPivot.add(knee, hlBezel, hlLens, navBox, navLens);
    }

    const bowRampPivot = markNamedPart(mountPivotAtLocal('bow_ramp_pivot', chassisPivot, [0, L.deckY + 0.01 * S, L.bowRampZ], {
        role: 'bow_ramp', axes: ['x'], limitsDeg: { x: [0, 58] }, defaultOpenRatio: openAmount
    }));
    const bowRampHost = makeOffsetGroup(bowRampPivot, 'bow_ramp_offset', { rot: [openAmount * 0.78, 0, 0] });
    const rampPlate = makeMesh('bow_ramp_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.44 * S, 0.06 * S, 0.014 * S, 2, 2.5)), matDeck);
    rampPlate.position.set(0, 0.22 * S, 0);
    const rampLip = makeMesh('bow_ramp_lip', makeRoundedBox(0.94 * S, 0.06 * S, 0.072 * S, 0.012 * S, 1, 2.4), matAccent);
    rampLip.position.set(0, 0.42 * S, 0);
    bowRampHost.add(rampPlate, rampLip);

    // 3. Marine Wheelhouse Cabin Coaming, Greenhouse, Articulated Doors & Interior
    const coamH = L.beltlineY - L.deckY;
    const cowlLen = L.cabinFrontZ - L.doorFrontZ;
    const fwdCowl = makeMesh('cabin_fwd_cowl', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, coamH + 0.02 * S, cowlLen, 0.045 * S, 2, 2.4)), matCabin);
    fwdCowl.position.set(0, L.deckY + coamH * 0.5 - 0.01 * S, L.doorFrontZ + cowlLen * 0.5);
    const rearBulkLen = L.doorRearZ - L.cabinRearZ;
    const rearBulk = makeMesh('cabin_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, coamH + 0.02 * S, rearBulkLen, 0.045 * S, 2, 2.4)), matCabin);
    rearBulk.position.set(0, L.deckY + coamH * 0.5 - 0.01 * S, L.cabinRearZ + rearBulkLen * 0.5);
    const doorSill = makeMesh('cabin_door_sill', makeRoundedBox(L.cabinW - 0.04 * S, 0.08 * S, L.doorFrontZ - L.doorRearZ + 0.04 * S, 0.014 * S, 1, 2.5), matTrim);
    doorSill.position.set(0, L.deckY + 0.03 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
    chassisPivot.add(fwdCowl, rearBulk, doorSill);

    const gh = buildVehicleGreenhouse('hover_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabinHalfW, roofHalfW: L.cabinHalfW * 0.84,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.46 * S,
        rearBotZ: L.cabinRearZ, rearTopZ: -0.34 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matCabin, trim: matTrim, glass: matGlass });

    mountSurfaceDecal('decal_roof_id', gh.roofMesh, roofIdMat, [0.76 * S, 0.34 * S], {
        face: '+y', offsetUV: [0, -0.18 * S], surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.deckY + 0.06 * S, beltlineY: L.beltlineY,
            bodyHalfW: L.cabinHalfW, openAmount
        }, { body: matCabin, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matCabin, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.cabinW, groundClearance: L.deckY - 0.04 * S,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ, seatZ: 0.24 * S, hudColor: pal.light
    }, { trim: matTrim });

    // 4. Roof Radar Mast, Spinning Radar Bar & Utility Rack (Asymmetric Hero Detail)
    const mastBase = makeMesh('radar_mast_base', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.24 * S, 0.03 * S, 2, 2.4, 0.72)), matCabin);
    mastBase.position.set(0, L.roofY + 0.16 * S, L.mastZ);
    chassisPivot.add(mastBase);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.mastTopY, L.mastZ], {
        role: 'radar_scanner', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarHub = makeMesh('radar_scanner_hub', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.065 * S, 0.08 * S], [0, 0.09 * S]], 12), matMetal);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.065 * S, 0.11 * S, 0.018 * S, 2, 2.4)), matHull);
    radarBar.position.set(0, 0.09 * S, 0);
    const beaconDome = makeMesh('roof_beacon_dome', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.048 * S, 0.07 * S], [0, 0.085 * S]], 12), matBeacon, false);
    beaconDome.position.set(0, 0.125 * S, 0);
    radarPivot.add(radarHub, radarBar, beaconDome);

    if (hasUtilityRack) {
        const rackY = L.roofY + 0.09 * S;
        const rackW = L.cabinHalfW * 0.78;
        makeStrutBetween('roof_rack_rail_l', [rackW, rackY, -0.34 * S], [rackW, rackY, 0.38 * S], 0.018 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween('roof_rack_rail_r', [-rackW, rackY, -0.34 * S], [-rackW, rackY, 0.38 * S], 0.018 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween('roof_rack_fwd', [-rackW, rackY, 0.38 * S], [rackW, rackY, 0.38 * S], 0.018 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween('roof_rack_aft', [-rackW, rackY, -0.34 * S], [rackW, rackY, -0.34 * S], 0.018 * S, matTrim, { parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`roof_rack_post_f_${tag}`, [sgn * rackW, L.roofY - 0.02 * S, 0.32 * S], [sgn * rackW, rackY, 0.32 * S], 0.016 * S, matTrim, { parent: chassisPivot });
            makeStrutBetween(`roof_rack_post_r_${tag}`, [sgn * rackW, L.roofY - 0.02 * S, -0.28 * S], [sgn * rackW, rackY, -0.28 * S], 0.016 * S, matTrim, { parent: chassisPivot });
            const spotBody = makeMesh(`roof_spotlight_${tag}`, makeRoundedBox(0.14 * S, 0.10 * S, 0.11 * S, 0.018 * S, 1, 2.4), matTrim);
            spotBody.position.set(sgn * 0.34 * S, rackY + 0.05 * S, 0.40 * S);
            const spotLens = makeMesh(`roof_spot_lens_${tag}`, makeRoundedBox(0.11 * S, 0.07 * S, 0.024 * S, 0.008 * S, 1, 2.4), matLight, false);
            spotLens.position.set(sgn * 0.34 * S, rackY + 0.05 * S, 0.452 * S);
            chassisPivot.add(spotBody, spotLens);
        }
        // Starboard (-X) Asymmetric Lifebuoy Ring
        const buoyGeo = new THREE.TorusGeometry(L.rBuoy, 0.062 * S, 10, 20);
        const buoyMesh = markNamedPart(makeMesh('rescue_lifebuoy_r', buoyGeo, matAccent));
        buoyMesh.position.set(-(L.cabinHalfW + 0.05 * S), L.beltlineY + 0.24 * S, -0.34 * S);
        buoyMesh.rotation.y = Math.PI * 0.5;
        chassisPivot.add(buoyMesh);
        buoyGeo.dispose();

        // Port (+X) Asymmetric Whip Comms Antenna + Gear Crate
        makeStrutBetween('comms_whip_antenna_l', [L.cabinHalfW * 0.72, L.roofY - 0.02 * S, -0.32 * S], [L.cabinHalfW * 0.78, L.roofY + 0.84 * S, -0.42 * S], [0.016 * S, 0.005 * S], matMetal, { parent: chassisPivot });
        const gearCrate = makeMesh('roof_gear_crate_l', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.48 * S, 0.022 * S, 2, 2.4)), matAccent);
        gearCrate.position.set(0.26 * S, rackY + 0.06 * S, 0.06 * S);
        chassisPivot.add(gearCrate);
    } else {
        const aeroFin = makeMesh('roof_aero_fin', makeLoftSurface(
            [[0, L.roofY - 0.02 * S, 0.18 * S], [0, L.roofY + 0.16 * S, -0.32 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.045 * S, chord: 0.34 * S },
                { t: 1, profile: 'airfoil', thickness: 0.022 * S, chord: 0.18 * S }
            ],
            { tubularSeg: 4, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
        ), matCabin);
        chassisPivot.add(aeroFin);
    }

    // 5. Aft Engine Cowling, Exhaust Stacks & Ducted Thrust Fans + Rudders
    const engLen = Math.max(0.76 * S, (L.halfL * 0.92) + L.cabinRearZ);
    const engCenterZ = L.cabinRearZ - engLen * 0.5 + 0.04 * S;
    const engineDeck = markNamedPart(makeMesh('aft_engine_cowling', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.76, 0.28 * S, engLen, 0.045 * S, 2, 2.4)), matHull));
    engineDeck.position.set(0, L.deckY + 0.12 * S, engCenterZ);
    chassisPivot.add(engineDeck);

    const sternTransom = makeMesh('stern_transom_plate', makeRoundedBox(1.24 * S, 0.24 * S, 0.04 * S, 0.008 * S, 1, 2.4), matTrim);
    sternTransom.position.set(0, L.skirtH + 0.22 * S, -L.halfL * 0.945);
    chassisPivot.add(sternTransom);
    mountSurfaceDecal('decal_stern_warn', sternTransom, sternWarnMat, [1.08 * S, 0.18 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: chassisPivot });

    const exhaustGeo = makeLatheProfile([[0.038 * S, 0], [0.046 * S, 0.04 * S], [0.046 * S, 0.36 * S], [0.036 * S, 0.38 * S]], 10);
    for (const sgn of [-1, 1]) {
        const stack = makeMesh(`engine_exhaust_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matMetal);
        stack.position.set(sgn * 0.24 * S, L.engineDeckTopY - 0.04 * S, L.cabinRearZ - 0.16 * S);
        stack.rotation.x = -0.18;
        chassisPivot.add(stack);
    }
    exhaustGeo.dispose();

    const shroudProf = [
        [L.rDuct * 0.87, -L.ductDepth * 0.5],
        [L.rDuct * 0.85, 0],
        [L.rDuct * 0.88, L.ductDepth * 0.44],
        [L.rDuct * 0.94, L.ductDepth * 0.5],
        [L.rDuct * 1.02, L.ductDepth * 0.42],
        [L.rDuct * 1.05, 0.02 * S],
        [L.rDuct * 0.98, -L.ductDepth * 0.48],
        [L.rDuct * 0.87, -L.ductDepth * 0.5]
    ];
    const shroudGeo = makeLatheProfile(shroudProf, 24);
    shroudGeo.rotateX(Math.PI * 0.5);

    const nacelleGeo = makeLatheProfile([
        [0, -0.22 * S],
        [L.rHub * 0.88, -0.18 * S],
        [L.rHub, 0.04 * S],
        [L.rHub * 0.84, 0.18 * S],
        [0, 0.22 * S]
    ], 14);
    nacelleGeo.rotateX(Math.PI * 0.5);

    const bladeGeo = makeRoundedBox(L.rFan - L.rHub * 0.4, 0.095 * S, 0.024 * S, 0.008 * S, 1, 2.4);
    const rudderH = L.rDuct * 1.56;
    const rudderGeo = makeLoftSurface(
        [[0, -rudderH * 0.5, 0], [0, rudderH * 0.5, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.032 * S, chord: 0.24 * S },
            { t: 1, profile: 'airfoil', thickness: 0.026 * S, chord: 0.21 * S }
        ],
        { tubularSeg: 4, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );

    const fanSpecs = hasTwinFans
        ? [{ tag: 'l', x: L.ductOffsetX }, { tag: 'r', x: -L.ductOffsetX }]
        : [{ tag: 'c', x: 0 }];

    if (!hasTwinFans) {
        for (const sgn of [-1, 1]) {
            const sponson = makeMesh(`aft_sponson_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 0.88 * S, 0.04 * S, 2, 2.4)), matCabin);
            sponson.position.set(sgn * 0.86 * S, L.deckY + 0.16 * S, L.ductZ + 0.06 * S);
            chassisPivot.add(sponson);
        }
    }

    for (const [idx, fs] of fanSpecs.entries()) {
        const ductMesh = markNamedPart(makeMesh(`fan_duct_${fs.tag}`, shroudGeo, matCabin));
        ductMesh.position.set(fs.x, L.ductCenterY, L.ductZ);
        chassisPivot.add(ductMesh);

        const pylon = makeMesh(`fan_pylon_${fs.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.28 * S, 0.36 * S, 0.028 * S, 2, 2.4)), matTrim);
        pylon.position.set(fs.x, L.ductCenterY - L.rDuct - 0.06 * S, L.ductZ);
        chassisPivot.add(pylon);

        const nacelle = makeMesh(`fan_nacelle_${fs.tag}`, nacelleGeo, matTrim);
        nacelle.position.set(fs.x, L.ductCenterY, L.ductZ - 0.03 * S);
        chassisPivot.add(nacelle);

        for (let s = 0; s < 3; s++) {
            const ang = (s / 3) * Math.PI * 2 + Math.PI * 0.5;
            makeStrutBetween(
                `fan_stator_${fs.tag}_${s}`,
                [fs.x + Math.cos(ang) * L.rHub * 0.65, L.ductCenterY + Math.sin(ang) * L.rHub * 0.65, L.ductZ - 0.06 * S],
                [fs.x + Math.cos(ang) * L.rDuct * 0.92, L.ductCenterY + Math.sin(ang) * L.rDuct * 0.92, L.ductZ - 0.06 * S],
                0.020 * S, matMetal, { embed: 0.015 * S, parent: chassisPivot }
            );
        }

        const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${fs.tag}_pivot`, chassisPivot, [fs.x, L.ductCenterY, L.ductZ + 0.04 * S], {
            role: 'thrust_fan', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: hasTwinFans ? 420 : 380, spinAxis: 'z' }
        }));
        const spinner = makeMesh(`fan_spinner_${fs.tag}`, makeLatheProfile([[0, -0.04 * S], [L.rHub * 0.86, -0.02 * S], [L.rHub * 0.66, 0.08 * S], [0, 0.14 * S]], 12), matSpinner);
        spinner.rotation.x = Math.PI * 0.5;
        fanPivot.add(spinner);

        for (let b = 0; b < 5; b++) {
            const bAng = (b / 5) * Math.PI * 2;
            const holder = makeGroup(`fan_blade_holder_${fs.tag}_${b}`);
            holder.rotation.z = bAng;
            const blade = makeMesh(`fan_blade_${fs.tag}_${b}`, bladeGeo, matFanBlade);
            blade.position.set(L.rHub * 0.55 + (L.rFan - L.rHub * 0.4) * 0.45, 0, 0);
            blade.rotation.x = 0.42;
            holder.add(blade);
            fanPivot.add(holder);
        }

        const rudderZ = L.ductZ - L.ductDepth * 0.5 - 0.09 * S;
        const rudderPivot = markNamedPart(mountPivotAtLocal(`rudder_${fs.tag}_pivot`, chassisPivot, [fs.x, L.ductCenterY, rudderZ], {
            role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
        }));
        for (const rSgn of [-1, 1]) {
            const vane = makeMesh(`rudder_vane_${fs.tag}_${rSgn > 0 ? 'l' : 'r'}`, rudderGeo, matAccent);
            vane.position.set(rSgn * L.rDuct * 0.34, 0, -0.02 * S);
            rudderPivot.add(vane);
        }
        makeStrutBetween(`rudder_tiebar_top_${fs.tag}`, [-L.rDuct * 0.36, rudderH * 0.42, -0.02 * S], [L.rDuct * 0.36, rudderH * 0.42, -0.02 * S], 0.015 * S, matMetal, { parent: rudderPivot });
        makeStrutBetween(`rudder_tiebar_bot_${fs.tag}`, [-L.rDuct * 0.36, -rudderH * 0.42, -0.02 * S], [L.rDuct * 0.36, -rudderH * 0.42, -0.02 * S], 0.015 * S, matMetal, { parent: rudderPivot });

        addSocket(`thruster_fx_${idx + 1}`, chassisPivot, [fs.x, L.ductCenterY, rudderZ - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    shroudGeo.dispose();
    nacelleGeo.dispose();
    bladeGeo.dispose();
    rudderGeo.dispose();

    // 6. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.34 * S, L.deckY + 0.34 * S, 0.24 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.deckY + 0.05 * S, L.cabinFrontZ + 0.38 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([skirtCore, hullMesh], { name: 'col_hover_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_hover_cabin', type: 'box', parentNode: chassisPivot,
        center: [0, (L.deckY + L.roofY) * 0.5, (L.cabinFrontZ + L.cabinRearZ) * 0.5],
        halfExtents: [L.cabinHalfW, (L.roofY - L.deckY) * 0.5, (L.cabinFrontZ - L.cabinRearZ) * 0.5],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_hover_fans', type: 'box', parentNode: chassisPivot,
        center: [0, L.ductCenterY, L.ductZ - 0.04 * S],
        halfExtents: [hasTwinFans ? (L.ductOffsetX + L.rDuct) : L.rDuct, L.rDuct, L.ductDepth * 0.65],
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
            hullLength: Number(L.length.toFixed(4)),
            hullWidth: Number(L.width.toFixed(4)),
            skirtHeight: Number(L.skirtH.toFixed(4)),
            fanRadius: Number(L.rFan.toFixed(4)),
            wheelRadius: Number(L.rFan.toFixed(4)),
            wheelbase: Number((L.halfL * 1.25).toFixed(4))
        }
    });
}