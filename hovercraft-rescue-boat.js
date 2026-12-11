// Asset: hovercraft_rescue_boat | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'hovercraft_rescue_boat',
    name: 'Hovercraft Rescue Boat',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'amphibious_rescue'],
    sceneTags: ['vehicle', 'hovercraft', 'rescue', 'boat', 'emergency', 'coast_guard', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coast_guard', options: ['coast_guard', 'arctic_sar', 'midnight_patrol'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.65, min: 4.2, max: 5.2, step: 0.25 },
        hasTwinFans: { type: 'boolean', group: 'structure', default: false },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coast Guard SAR', values: { colorway: 'coast_guard', accentColor: '', hullLength: 4.65, hasTwinFans: false, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact River Skimmer', values: { colorway: 'coast_guard', accentColor: '', hullLength: 4.2, hasTwinFans: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Twin-Fan Open', values: { colorway: 'coast_guard', accentColor: '', hullLength: 5.2, hasTwinFans: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Patrol Twin-Fan', values: { colorway: 'midnight_patrol', accentColor: '#00E5FF', hullLength: 4.65, hasTwinFans: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Twin-Fan Open', values: { colorway: 'arctic_sar', accentColor: '#FF9E2C', hullLength: 4.95, hasTwinFans: true, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rescue_helicopter_pad', 'coastal_lifeguard_tower', 'rescue_diver_hero', 'inflatable_rescue_raft'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror, buildVehicleInterior,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coast_guard', 'arctic_sar', 'midnight_patrol'], 'coast_guard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.2, 5.2, 4.65);
    const hasTwinFans = Boolean(options.hasTwinFans);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasTwinFans, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coast_guard: { hull: '#E85D2A', cabin: '#F2F6FA', skirt: '#232830', trim: '#2E3540', metal: '#B8C4D0', stripe: '#F2F6FA', light: '#FF9E2C', beacon: '#FF3B30' },
        arctic_sar: { hull: '#E6A822', cabin: '#EEF5FB', skirt: '#252E3B', trim: '#2A3342', metal: '#C2CDD8', stripe: '#D93829', light: '#00E5FF', beacon: '#FF9E2C' },
        midnight_patrol: { hull: '#2B3E54', cabin: '#465466', skirt: '#1C2028', trim: '#232832', metal: '#9AA6B4', stripe: '#00E5FF', light: '#00E5FF', beacon: '#2F80ED' }
    };
    const pal = PALETTES[colorway] || PALETTES.coast_guard;
    const lightHex = resolveHex(accentColor, pal.light);

    const halfLen = hullLength * 0.5 * S;
    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: halfLen,
        width: 2.38 * S,
        halfW: 1.19 * S,
        skirtH: 0.42 * S,
        deckTopY: 0.74 * S,
        cabinW: 1.68 * S,
        cabinHalfW: 0.84 * S,
        roofHalfW: 0.72 * S,
        cabinFrontZ: 1.12 * S,
        cabinRearZ: -0.38 * S,
        doorFrontZ: 0.74 * S,
        doorRearZ: -0.10 * S,
        doorBotY: 0.78 * S,
        beltlineY: 1.28 * S,
        roofY: 1.98 * S,
        bowRampZ: halfLen - 0.34 * S,
        fanZ: -halfLen + 0.62 * S,
        rFan: (hasTwinFans ? 0.44 : 0.64) * S,
        fanY: (hasTwinFans ? 1.30 : 1.48) * S,
        fanOffsetX: (hasTwinFans ? 0.54 : 0.0) * S,
        shroudDepth: (hasTwinFans ? 0.42 : 0.50) * S,
        shroudThick: 0.095 * S,
        rHub: (hasTwinFans ? 0.11 : 0.15) * S,
        rBuoy: 0.24 * S,
        rRadome: 0.24 * S,
        rRail: 0.022 * S
    });

    const matHull = makeMat('mat_hc_hull', 'primary_surface', { color: pal.hull, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.72 });
    const matCabin = makeMat('mat_hc_cabin', 'primary_surface', { color: pal.cabin, roughness: 0.24, metalness: 0.10, hdrClearcoat: 0.78 });
    const matSkirt = makeMat('mat_hc_skirt', 'secondary_trim', { color: pal.skirt, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matTrim = makeMat('mat_hc_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'knurled_grip' });
    const matMetal = makeMat('mat_hc_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_hc_dark_metal', 'metal_hardware', { color: '#38404B', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matBuoy = makeMat('mat_hc_buoy', 'cloth_accent', { color: '#FF5A1F', roughness: 0.46, metalness: 0.02 });
    const matGlass = makeMat('mat_hc_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_hc_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_hc_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.05,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.32, nightEmissive: pal.beacon, nightEmissiveIntensity: 1.60, nightUseAccent: false
    });
    const matNavPort = makeMat('mat_hc_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_hc_nav_stbd', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.25, nightEmissive: '#00E676', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const sideDecalMat = makeCanvasDecal('decal_sar_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.06, h * 0.85);
        ctx.lineTo(w * 0.22, h * 0.15);
        ctx.lineTo(w * 0.32, h * 0.15);
        ctx.lineTo(w * 0.16, h * 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1E242D';
        ctx.beginPath();
        ctx.moveTo(w * 0.21, h * 0.85);
        ctx.lineTo(w * 0.37, h * 0.15);
        ctx.lineTo(w * 0.42, h * 0.15);
        ctx.lineTo(w * 0.26, h * 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SAR-07', w * 0.44, h * 0.52, w * 0.52);
    }, { width: 512, height: 160, roughness: 0.35, metalness: 0.05 });

    const roofDecalMat = makeCanvasDecal('decal_sar_roof', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D93829';
        ctx.fillRect(w * 0.16, h * 0.36, w * 0.24, h * 0.28);
        ctx.fillRect(w * 0.22, h * 0.24, w * 0.12, h * 0.52);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(w * 0.25, h * 0.31, w * 0.06, h * 0.38);
        ctx.fillRect(w * 0.19, h * 0.44, w * 0.18, h * 0.12);
        ctx.fillStyle = '#1F242D';
        ctx.font = 'bold 140px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.46, h * 0.52, w * 0.44);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.05 });

    const rampDecalMat = makeCanvasDecal('decal_bow_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#252A34';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F5B700';
        for (let i = -2; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 96, h);
            ctx.lineTo(i * 96 + 44, h);
            ctx.lineTo(i * 96 + 104, 0);
            ctx.lineTo(i * 96 + 60, 0);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 128, roughness: 0.65, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coast_guard;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_hc_hull) matByName.mat_hc_hull.color.set(p.hull);
        if (matByName.mat_hc_cabin) matByName.mat_hc_cabin.color.set(p.cabin);
        if (matByName.mat_hc_skirt) matByName.mat_hc_skirt.color.set(p.skirt);
        if (matByName.mat_hc_trim) matByName.mat_hc_trim.color.set(p.trim);
        if (matByName.mat_hc_metal) matByName.mat_hc_metal.color.set(p.metal);
        if (matByName.mat_hc_light) {
            matByName.mat_hc_light.color.set(lx);
            setDayEmissive(matByName.mat_hc_light, lx, 0.30);
            setNightEmissive(matByName.mat_hc_light, lx, 1.55);
        }
        if (matByName.mat_hc_beacon) {
            matByName.mat_hc_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_hc_beacon, p.beacon, 0.32);
            setNightEmissive(matByName.mat_hc_beacon, p.beacon, 1.60);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // Hoisted hull cross-sections for lofted skirt & marine deck
    const sSkirtRear = [
        [-L.halfW * 0.90, 0], [L.halfW * 0.90, 0],
        [L.halfW * 1.00, L.skirtH * 0.34], [L.halfW * 0.98, L.skirtH * 0.78],
        [L.halfW * 0.88, L.skirtH], [-L.halfW * 0.88, L.skirtH],
        [-L.halfW * 0.98, L.skirtH * 0.78], [-L.halfW * 1.00, L.skirtH * 0.34]
    ];
    const sSkirtMid = [
        [-L.halfW * 0.94, 0], [L.halfW * 0.94, 0],
        [L.halfW * 1.04, L.skirtH * 0.36], [L.halfW * 1.02, L.skirtH * 0.78],
        [L.halfW * 0.92, L.skirtH], [-L.halfW * 0.92, L.skirtH],
        [-L.halfW * 1.02, L.skirtH * 0.78], [-L.halfW * 1.04, L.skirtH * 0.36]
    ];
    const sSkirtBow = [
        [-L.halfW * 0.56, 0.03 * S], [L.halfW * 0.56, 0.03 * S],
        [L.halfW * 0.66, L.skirtH * 0.38], [L.halfW * 0.64, L.skirtH * 0.78],
        [L.halfW * 0.54, L.skirtH], [-L.halfW * 0.54, L.skirtH],
        [-L.halfW * 0.64, L.skirtH * 0.78], [-L.halfW * 0.66, L.skirtH * 0.38]
    ];
    const sSkirtTip = [
        [-L.halfW * 0.28, 0.08 * S], [L.halfW * 0.28, 0.08 * S],
        [L.halfW * 0.34, L.skirtH * 0.46], [L.halfW * 0.32, L.skirtH * 0.82],
        [L.halfW * 0.24, L.skirtH], [-L.halfW * 0.24, L.skirtH],
        [-L.halfW * 0.32, L.skirtH * 0.82], [-L.halfW * 0.34, L.skirtH * 0.46]
    ];

    const skirtGeo = makeLoftSurface(
        [[0, 0, -L.halfL], [0, 0, -L.halfL * 0.35], [0, 0, L.halfL * 0.38], [0, 0, L.halfL * 0.78], [0, 0, L.halfL]],
        [
            { t: 0.0, profile: sSkirtRear },
            { t: 0.28, profile: sSkirtMid },
            { t: 0.66, profile: sSkirtMid },
            { t: 0.88, profile: sSkirtBow },
            { t: 1.0, profile: sSkirtTip }
        ],
        { tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const skirtMesh = markNamedPart(makeMesh('hover_skirt_plenum', skirtGeo, matSkirt));
    chassisPivot.add(skirtMesh);
    skirtGeo.dispose();

    // Segmented inflatable skirt finger lobes along port & starboard flanks
    const fingerGeo = makeRoundedBox(0.16 * S, L.skirtH * 0.88, 0.42 * S, 0.055 * S, 2, 2.2);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < 6; i++) {
            const zPos = -L.halfL * 0.72 + i * (L.length * 0.132);
            const lobe = makeMesh(`skirt_finger_${side}_${i + 1}`, fingerGeo, matSkirt);
            lobe.position.set(sgn * (L.halfW * 0.99), L.skirtH * 0.46, zPos);
            lobe.rotation.z = -sgn * 0.10;
            chassisPivot.add(lobe);
        }
    }
    fingerGeo.dispose();

    // Rigid aluminum marine deck hull lofted atop skirt
    const deckY0 = L.skirtH - 0.04 * S;
    const deckY1 = L.deckTopY;
    const sDeckRear = [
        [-L.halfW * 0.86, deckY0], [L.halfW * 0.86, deckY0],
        [L.halfW * 0.94, deckY0 + 0.14 * S], [L.halfW * 0.92, deckY1],
        [-L.halfW * 0.92, deckY1], [-L.halfW * 0.94, deckY0 + 0.14 * S]
    ];
    const sDeckMid = [
        [-L.halfW * 0.90, deckY0], [L.halfW * 0.90, deckY0],
        [L.halfW * 0.98, deckY0 + 0.15 * S], [L.halfW * 0.96, deckY1],
        [-L.halfW * 0.96, deckY1], [-L.halfW * 0.98, deckY0 + 0.15 * S]
    ];
    const sDeckBow = [
        [-L.halfW * 0.56, deckY0 + 0.02 * S], [L.halfW * 0.56, deckY0 + 0.02 * S],
        [L.halfW * 0.64, deckY0 + 0.18 * S], [L.halfW * 0.60, deckY1 + 0.04 * S],
        [-L.halfW * 0.60, deckY1 + 0.04 * S], [-L.halfW * 0.64, deckY0 + 0.18 * S]
    ];
    const sDeckTip = [
        [-L.halfW * 0.34, deckY0 + 0.05 * S], [L.halfW * 0.34, deckY0 + 0.05 * S],
        [L.halfW * 0.38, deckY0 + 0.20 * S], [L.halfW * 0.36, deckY1 + 0.05 * S],
        [-L.halfW * 0.36, deckY1 + 0.05 * S], [-L.halfW * 0.38, deckY0 + 0.20 * S]
    ];

    const deckGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 0, -L.halfL + 0.05 * S], [0, 0, -L.halfL * 0.32], [0, 0, L.halfL * 0.36], [0, 0, L.halfL * 0.76], [0, 0, L.halfL - 0.06 * S]],
        [
            { t: 0.0, profile: sDeckRear },
            { t: 0.28, profile: sDeckMid },
            { t: 0.66, profile: sDeckMid },
            { t: 0.88, profile: sDeckBow },
            { t: 1.0, profile: sDeckTip }
        ],
        { tubularSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
    ));
    const deckMesh = markNamedPart(makeMesh('hull_deck', deckGeo, matHull));
    chassisPivot.add(deckMesh);
    deckGeo.dispose();

    // Non-slip dark walkway strips on port/starboard side decks
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const walk = makeMesh(`side_walkway_${tag}`, makeRoundedBox(0.24 * S, 0.024 * S, L.length * 0.64, 0.008 * S, 1, 2.5), matTrim);
        walk.position.set(sgn * (L.cabinHalfW + 0.14 * S), L.deckTopY + 0.008 * S, -0.06 * S);
        chassisPivot.add(walk);
    }

    // Articulated Bow Boarding Ramp (hinged at front deck edge, opens outward with openAmount)
    const bowRampPivot = markNamedPart(mountPivotAtLocal('bow_ramp_pivot', chassisPivot, [0, L.deckTopY + 0.03 * S, L.bowRampZ], {
        role: 'ramp_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 72] }, defaultOpenRatio: openAmount
    }));
    const bowRampOffset = makeOffsetGroup(bowRampPivot, 'bow_ramp_offset', { rot: [openAmount * 1.15, 0, 0] });
    const rampPlate = makeMesh('bow_ramp_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.56 * S, 0.065 * S, 0.016 * S, 2, 2.5)), matHull);
    rampPlate.position.set(0, 0.26 * S, 0.02 * S);
    bowRampOffset.add(rampPlate);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`bow_ramp_rib_${i + 1}`, makeRoundedBox(0.70 * S, 0.032 * S, 0.025 * S, 0.006 * S, 1, 2.5), matTrim);
        rib.position.set(0, (0.11 + i * 0.16) * S, -0.022 * S);
        bowRampOffset.add(rib);
    }
    mountSurfaceDecal('bow_ramp_decal', rampPlate, rampDecalMat, [0.74 * S, 0.16 * S], { face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.14 * S], parent: bowRampOffset });
    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`bow_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.09 * S, 0.018 * S, 1, 2.4), matDarkMetal);
        knuckle.position.set(sgn * 0.30 * S, L.deckTopY + 0.03 * S, L.bowRampZ);
        chassisPivot.add(knuckle);
    }

    // Lower Cabin Structure (floor plinth + forward nose console + aft bulkhead supporting openable doors)
    const cabinFloor = makeMesh('cabin_floor_plinth', makeRoundedBox(L.cabinW - 0.04 * S, 0.08 * S, L.cabinFrontZ - L.cabinRearZ, 0.018 * S, 2, 2.5), matTrim);
    cabinFloor.position.set(0, L.deckTopY + 0.02 * S, (L.cabinFrontZ + L.cabinRearZ) * 0.5);
    const cabinNoseLen = L.cabinFrontZ - L.doorFrontZ;
    const cabinNose = makeMesh('cabin_lower_nose', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, L.beltlineY - L.deckTopY, cabinNoseLen, 0.055 * S, 2, 2.4)), matCabin);
    cabinNose.position.set(0, (L.deckTopY + L.beltlineY) * 0.5, L.doorFrontZ + cabinNoseLen * 0.5);
    const cabinAftLen = L.doorRearZ - L.cabinRearZ;
    const cabinAft = makeMesh('cabin_lower_aft', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, L.beltlineY - L.deckTopY, cabinAftLen, 0.045 * S, 2, 2.4)), matCabin);
    cabinAft.position.set(0, (L.deckTopY + L.beltlineY) * 0.5, L.cabinRearZ + cabinAftLen * 0.5);
    chassisPivot.add(cabinFloor, cabinNose, cabinAft);

    // Rescue Livery Side Decals on Hull Flanks
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const liveryPlate = makeMesh(`hull_livery_panel_${tag}`, makeRoundedBox(0.03 * S, 0.26 * S, 1.50 * S, 0.008 * S, 1, 2.5), matHull);
        liveryPlate.position.set(sgn * (L.halfW * 0.945), L.deckTopY - 0.14 * S, 0.22 * S);
        chassisPivot.add(liveryPlate);
        mountSurfaceDecal(`sar_livery_decal_${tag}`, liveryPlate, sideDecalMat, [1.38 * S, 0.22 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, parent: chassisPivot });
    }

    // Glazed Wheelhouse Greenhouse + Openable Side Doors + Mirrors + 2-Seat Helm Interior
    const gh = buildVehicleGreenhouse('cabin_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabinHalfW, roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.44 * S,
        rearBotZ: L.cabinRearZ, rearTopZ: -0.22 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matCabin, trim: matTrim, glass: matGlass });

    mountSurfaceDecal('roof_id_decal', gh.roofMesh, roofDecalMat, [0.92 * S, 0.44 * S], { face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.18 * S], parent: chassisPivot });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.cabinHalfW, openAmount
        }, { body: matCabin, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matHull, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.cabinW, groundClearance: L.deckTopY - 0.12 * S,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ, seatZ: 0.22 * S, hudColor: lightHex
    }, { trim: matTrim });

    // Bow Recessed Floodlights + Cabin Navigation Sidelights (Port Red / Starboard Green)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`bow_light_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.56 * S, L.deckTopY + 0.24 * S, L.cabinFrontZ - 0.01 * S);
        const hlLens = makeMesh(`bow_light_lens_${tag}`, makeRoundedBox(0.19 * S, 0.08 * S, 0.025 * S, 0.01 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.56 * S, L.deckTopY + 0.24 * S, L.cabinFrontZ + 0.018 * S);
        const navPod = makeMesh(`nav_pod_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.12 * S, 0.018 * S, 1, 2.4), matTrim);
        navPod.position.set(sgn * (L.roofHalfW + 0.035 * S), L.roofY - 0.04 * S, 0.34 * S);
        const navLens = makeMesh(`nav_lens_${tag}`, makeRoundedBox(0.035 * S, 0.055 * S, 0.07 * S, 0.01 * S, 1, 2.5), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * (L.roofHalfW + 0.072 * S), L.roofY - 0.04 * S, 0.36 * S);
        chassisPivot.add(hlBezel, hlLens, navPod, navLens);
    }

    // Rear Engine Cowling & Lateral Intake Louvers
    const engCowlingZ = (L.cabinRearZ + (L.fanZ + L.shroudDepth * 0.5)) * 0.5;
    const engCowlingLen = Math.max(0.55 * S, L.cabinRearZ - (L.fanZ + L.shroudDepth * 0.5) + 0.14 * S);
    const engCowling = makeMesh('rear_engine_cowling', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.36 * S, engCowlingLen, 0.05 * S, 2, 2.4)), matHull);
    engCowling.position.set(0, L.deckTopY + 0.16 * S, engCowlingZ);
    chassisPivot.add(engCowling);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`engine_intake_${tag}`, makeRecessedPanel(0.07 * S, 0.20 * S, engCowlingLen * 0.66, 0.02 * S, 0.035 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        louver.position.set(sgn * 0.61 * S, L.deckTopY + 0.18 * S, engCowlingZ);
        chassisPivot.add(louver);
    }

    // Ducted Propulsion Fan Assembly (Single Hero Fan OR Twin Side-by-Side Fans)
    const fanSpecs = hasTwinFans
        ? [{ tag: 'l', x: L.fanOffsetX, pivotName: 'rotor_l_pivot' }, { tag: 'r', x: -L.fanOffsetX, pivotName: 'rotor_r_pivot' }]
        : [{ tag: 'c', x: 0, pivotName: 'rotor_pivot' }];

    const rInner = L.rFan;
    const rOuter = L.rFan + L.shroudThick;
    const halfD = L.shroudDepth * 0.5;
    const shroudGeo = makeLatheProfile([
        [rInner + 0.03 * S, -halfD],
        [rOuter - 0.015 * S, -halfD + 0.03 * S],
        [rOuter, -halfD * 0.35],
        [rOuter, halfD * 0.55],
        [rOuter - 0.02 * S, halfD],
        [rInner + 0.025 * S, halfD],
        [rInner, halfD * 0.55],
        [rInner, -halfD * 0.45],
        [rInner + 0.03 * S, -halfD]
    ], 24);
    shroudGeo.rotateX(Math.PI * 0.5);

    const spinnerGeo = makeLatheProfile([
        [0, -0.14 * S],
        [L.rHub * 0.85, -0.14 * S],
        [L.rHub, -0.02 * S],
        [L.rHub * 0.92, 0.09 * S],
        [L.rHub * 0.46, 0.19 * S],
        [0, 0.24 * S]
    ], 14);
    spinnerGeo.rotateX(Math.PI * 0.5);

    const bladeLen = rInner - L.rHub - 0.025 * S;
    const bladeGeo = makeRoundedBox(bladeLen, 0.024 * S, 0.12 * S, 0.008 * S, 1, 2.4, 0.85);
    const bladeCount = 5;

    for (const fs of fanSpecs) {
        const shroud = markNamedPart(makeMesh(`fan_shroud_${fs.tag}`, shroudGeo, matHull));
        shroud.position.set(fs.x, L.fanY, L.fanZ);
        chassisPivot.add(shroud);

        const pedestalH = Math.max(0.14 * S, (L.fanY - rOuter) - L.deckTopY + 0.12 * S);
        const pedestal = makeMesh(`fan_pedestal_${fs.tag}`, makeRoundedBox(0.32 * S, pedestalH, L.shroudDepth * 0.72, 0.025 * S, 2, 2.5), matTrim);
        pedestal.position.set(fs.x, L.deckTopY + pedestalH * 0.5 - 0.02 * S, L.fanZ);
        chassisPivot.add(pedestal);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `fan_mount_strut_${fs.tag}_${sgn > 0 ? 'l' : 'r'}`,
                [fs.x + sgn * (rOuter * 0.86), L.fanY - rOuter * 0.32, L.fanZ],
                [fs.x + sgn * (rOuter * 0.72), L.deckTopY - 0.02 * S, L.fanZ + 0.16 * S],
                0.028 * S, matDarkMetal, { embed: 0.03 * S, parent: chassisPivot }
            );
        }

        // 4 Radial Stator Struts holding hub nacelle inside shroud
        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
            makeStrutBetween(
                `fan_stator_${fs.tag}_${k + 1}`,
                [fs.x + Math.cos(ang) * (L.rHub * 0.75), L.fanY + Math.sin(ang) * (L.rHub * 0.75), L.fanZ - 0.08 * S],
                [fs.x + Math.cos(ang) * (rInner + 0.03 * S), L.fanY + Math.sin(ang) * (rInner + 0.03 * S), L.fanZ - 0.08 * S],
                0.020 * S, matDarkMetal, { embed: 0.02 * S, parent: chassisPivot }
            );
        }

        const rotorPivot = markNamedPart(mountPivotAtLocal(fs.pivotName, chassisPivot, [fs.x, L.fanY, L.fanZ + 0.03 * S], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 210, spinAxis: 'z' }
        }));
        rotorPivot.add(makeMesh(`fan_spinner_${fs.tag}`, spinnerGeo, matMetal));
        for (let b = 0; b < bladeCount; b++) {
            const a = (b / bladeCount) * Math.PI * 2;
            const holder = new THREE.Group();
            holder.rotation.z = a;
            const blade = makeMesh(`fan_blade_${fs.tag}_${b + 1}`, bladeGeo, matDarkMetal);
            blade.position.set(L.rHub + bladeLen * 0.5 - 0.01 * S, 0, 0);
            blade.rotation.x = 0.42;
            holder.add(blade);
            rotorPivot.add(holder);
        }
    }

    if (hasTwinFans) {
        const bridge = makeMesh('twin_fan_tie_bridge', makeRoundedBox(0.32 * S, 0.14 * S, 0.24 * S, 0.02 * S, 1, 2.5), matTrim);
        bridge.position.set(0, L.fanY, L.fanZ);
        chassisPivot.add(bridge);
    }

    shroudGeo.dispose();
    spinnerGeo.dispose();
    bladeGeo.dispose();

    // Articulated Twin Rudder Vanes mounted aft of fan shroud(s)
    const rudderH = rInner * 1.48;
    const rudderChord = 0.28 * S;
    const rudderGeo = makeLoftSurface(
        [[0, -rudderH * 0.5, 0], [0, rudderH * 0.5, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.038 * S, chord: rudderChord },
            { t: 1, profile: 'airfoil', thickness: 0.034 * S, chord: rudderChord * 0.90 }
        ],
        { tubularSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const rudderXs = hasTwinFans ? [L.fanOffsetX, -L.fanOffsetX] : [0.24 * S, -0.24 * S];
    for (const [idx, rx] of rudderXs.entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const rPivot = markNamedPart(mountPivotAtLocal(`rudder_${tag}_pivot`, chassisPivot, [rx, L.fanY, L.fanZ - halfD - 0.05 * S], {
            role: 'rudder_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const vane = makeMesh(`rudder_vane_${tag}`, rudderGeo, matHull);
        vane.position.set(0, 0, -rudderChord * 0.34);
        rPivot.add(vane);
        for (const vy of [-1, 1]) {
            makeStrutBetween(
                `rudder_pintle_${tag}_${vy > 0 ? 't' : 'b'}`,
                [rx, L.fanY + vy * (rudderH * 0.50), L.fanZ - halfD + 0.05 * S],
                [rx, L.fanY + vy * (rudderH * 0.50), L.fanZ - halfD - 0.06 * S],
                0.018 * S, matMetal, { embed: 0.02 * S, parent: chassisPivot }
            );
        }
    }
    rudderGeo.dispose();

    // Roof Rescue Rig: Emergency Lightbar, Radar Arch + Spinning Scanner, Liferaft Canister & Searchlight
    const lightbarBase = makeMesh('roof_lightbar_base', makeRoundedBox(0.96 * S, 0.055 * S, 0.22 * S, 0.016 * S, 2, 2.5), matTrim);
    lightbarBase.position.set(0, L.roofY + 0.04 * S, 0.26 * S);
    const lightbarCore = makeMesh('roof_lightbar_lens', makeRoundedBox(0.84 * S, 0.065 * S, 0.16 * S, 0.018 * S, 2, 2.4), matBeacon, false);
    lightbarCore.position.set(0, L.roofY + 0.082 * S, 0.26 * S);
    chassisPivot.add(lightbarBase, lightbarCore);

    const archPts = [
        [-L.roofHalfW * 0.88, L.roofY - 0.02 * S, -0.14 * S],
        [-L.roofHalfW * 0.72, L.roofY + 0.36 * S, -0.22 * S],
        [0, L.roofY + 0.42 * S, -0.24 * S],
        [L.roofHalfW * 0.72, L.roofY + 0.36 * S, -0.22 * S],
        [L.roofHalfW * 0.88, L.roofY - 0.02 * S, -0.14 * S]
    ];
    chassisPivot.add(markNamedPart(makeMesh('roof_radar_arch', makeTaperedTube(archPts, 0.032 * S, 16, 8), matMetal)));

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.roofY + 0.46 * S, -0.24 * S], {
        role: 'radar_scanner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y' }
    }));
    const radomeGeo = makeLatheProfile([[0, 0], [L.rRadome * 0.82, 0], [L.rRadome, 0.06 * S], [L.rRadome * 0.92, 0.14 * S], [L.rRadome * 0.45, 0.18 * S], [0, 0.19 * S]], 16);
    radarPivot.add(makeMesh('radar_dome', radomeGeo, matCabin));
    const radarBar = makeMesh('radar_scanner_bar', makeRoundedBox(0.56 * S, 0.055 * S, 0.09 * S, 0.016 * S, 1, 2.4), matHull);
    radarBar.position.set(0, 0.21 * S, 0);
    radarPivot.add(radarBar);
    radomeGeo.dispose();

    // Hero Asymmetry 1 (Port +X): Articulated Roof Searchlight + Liferaft Canister
    const searchPivot = markNamedPart(mountPivotAtLocal('searchlight_pivot', chassisPivot, [0.46 * S, L.roofY + 0.08 * S, 0.40 * S], {
        role: 'searchlight_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-120, 120] }
    }));
    const searchHousing = makeMesh('searchlight_housing', makeRoundedBox(0.16 * S, 0.14 * S, 0.18 * S, 0.035 * S, 2, 2.2), matDarkMetal);
    searchHousing.position.set(0, 0.07 * S, 0);
    const searchLens = makeMesh('searchlight_lens', makeRoundedBox(0.12 * S, 0.10 * S, 0.024 * S, 0.02 * S, 1, 2.4), matLight, false);
    searchLens.position.set(0, 0.07 * S, 0.088 * S);
    searchPivot.add(searchHousing, searchLens);
    makeStrutBetween('searchlight_post', [0.46 * S, L.roofY - 0.02 * S, 0.40 * S], [0.46 * S, L.roofY + 0.10 * S, 0.40 * S], 0.022 * S, matMetal, { parent: chassisPivot });

    const raftCanister = makeMesh('roof_liferaft_canister', makeRoundedBox(0.26 * S, 0.22 * S, 0.54 * S, 0.08 * S, 2, 2.1), matCabin);
    raftCanister.position.set(0.46 * S, L.roofY + 0.11 * S, -0.02 * S);
    chassisPivot.add(raftCanister);
    for (const sz of [-0.14, 0.14]) {
        const strap = makeMesh(`liferaft_strap_${sz > 0 ? 'f' : 'r'}`, makeRoundedBox(0.28 * S, 0.24 * S, 0.035 * S, 0.01 * S, 1, 2.5), matTrim);
        strap.position.set(0.46 * S, L.roofY + 0.11 * S, (-0.02 + sz) * S);
        chassisPivot.add(strap);
    }

    // Hero Asymmetry 2 (Starboard -X): Side-Mounted Life Ring Buoy + Whip Communications Antenna
    const buoyGeo = new THREE.TorusGeometry(L.rBuoy, 0.068 * S, 10, 20);
    buoyGeo.rotateY(Math.PI * 0.5);
    const buoy = markNamedPart(makeMesh('rescue_life_buoy', buoyGeo, matBuoy));
    buoy.position.set(-(L.cabinHalfW + 0.085 * S), L.beltlineY - 0.14 * S, -0.22 * S);
    chassisPivot.add(buoy);
    buoyGeo.dispose();
    makeStrutBetween('buoy_bracket_top', [-(L.cabinHalfW - 0.02 * S), L.beltlineY - 0.04 * S, -0.22 * S], [-(L.cabinHalfW + 0.085 * S), L.beltlineY - 0.04 * S, -0.22 * S], 0.018 * S, matMetal, { parent: chassisPivot });

    const whipPts = [
        [-L.roofHalfW * 0.80, L.roofY + 0.26 * S, -0.20 * S],
        [-L.roofHalfW * 0.84, L.roofY + 0.72 * S, -0.28 * S],
        [-L.roofHalfW * 0.88, L.roofY + 1.12 * S, -0.40 * S]
    ];
    chassisPivot.add(makeMesh('whip_comms_antenna', makeTaperedTube(whipPts, [0.016 * S, 0.010 * S, 0.005 * S], 10, 6), matDarkMetal));

    // Tubular Foredeck & Side Safety Guardrails + Mooring Cleats
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [
            [sgn * (L.halfW * 0.84), L.deckTopY + 0.34 * S, -0.32 * S],
            [sgn * (L.halfW * 0.84), L.deckTopY + 0.34 * S, 1.15 * S],
            [sgn * (L.halfW * 0.56), L.deckTopY + 0.36 * S, L.bowRampZ - 0.10 * S]
        ];
        chassisPivot.add(makeMesh(`deck_guardrail_${tag}`, makeTaperedTube(railPts, L.rRail, 12, 6), matMetal));
        for (const [si, pt] of railPts.entries()) {
            makeStrutBetween(`rail_stanchion_${tag}_${si + 1}`, [pt[0], L.deckTopY - 0.02 * S, pt[2]], pt, 0.016 * S, matMetal, { embed: 0.015 * S, parent: chassisPivot });
        }
        const cleat = makeMesh(`deck_cleat_${tag}`, makeRoundedBox(0.06 * S, 0.055 * S, 0.18 * S, 0.012 * S, 1, 2.4), matDarkMetal);
        cleat.position.set(sgn * (L.halfW * 0.72), L.deckTopY + 0.025 * S, L.bowRampZ - 0.36 * S);
        chassisPivot.add(cleat);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.34 * S, L.deckTopY + 0.32 * S, 0.22 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [-0.34 * S, L.deckTopY + 0.32 * S, 0.22 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.deckTopY + 0.04 * S, L.cabinFrontZ + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    for (const [idx, fs] of fanSpecs.entries()) {
        addSocket(`thruster_fx_${idx + 1}`, chassisPivot, [fs.x, L.fanY, L.fanZ - halfD - 0.06 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }

    addAutoCollider([skirtMesh, deckMesh], { name: 'col_hovercraft_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([cabinNose, cabinAft, gh.group], { name: 'col_hovercraft_cabin', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: 0,
            wheelbase: Number((L.length * 0.62).toFixed(4)),
            skirtClearance: Number(L.skirtH.toFixed(4)),
            fanRadius: Number(L.rFan.toFixed(4))
        }
    });
}