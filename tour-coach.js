// Asset: tour_coach | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// High-deck panoramic tour coach with 2/3-axle layout, openable front doors & luggage bays,
// full passenger cabin interior, rooftop HVAC/satellite asymmetry, and 512px destination/livery decals.

export const meta = {
    id: 'tour_coach',
    name: 'Grand Panorama Tour Coach',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transport'],
    sceneTags: ['vehicle', 'bus', 'coach', 'tour_coach', 'transit', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_express', options: ['alpine_express', 'royal_gold_tour', 'coastal_azure'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coachLength: { type: 'number', group: 'proportion', default: 7.4, min: 6.4, max: 8.6, step: 0.55 },
        axleCount: { type: 'select', group: 'structure', default: '3_axle', options: ['2_axle', '3_axle'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpine 3-Axle Coach',
            values: { colorway: 'alpine_express', accentColor: '', coachLength: 7.4, axleCount: '3_axle', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Coastal Shuttle',
            values: { colorway: 'coastal_azure', accentColor: '', coachLength: 6.4, axleCount: '2_axle', openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Royal Boarding',
            values: { colorway: 'royal_gold_tour', accentColor: '#FF9E2C', coachLength: 8.6, axleCount: '3_axle', openAmount: 0.8, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Express Liner',
            values: { colorway: 'alpine_express', accentColor: '#00E5FF', coachLength: 7.5, axleCount: '3_axle', openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: '2-Axle Tour Open',
            values: { colorway: 'coastal_azure', accentColor: '#FF9E2C', coachLength: 6.95, axleCount: '2_axle', openAmount: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['city_bus_shelter', 'luggage_trolley_cart', 'tour_guide_character', 'airport_shuttle_van'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addSocketArray,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_express', 'royal_gold_tour', 'coastal_azure'], 'alpine_express');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coachLength = clamp(options.coachLength, 6.4, 8.6, 7.4);
    const axleCount = pick(options.axleCount, ['2_axle', '3_axle'], '3_axle');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const hasTagAxle = axleCount === '3_axle';

    setAppliedOptions({ colorway, accentColor, coachLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = K.inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_express: {
            body: '#EEF5FB', stripe: '#C93B4B', trim: '#252B35',
            seat: '#2F5E9E', rim: '#C8D3DE', caliper: '#C93B4B', light: '#FFE7B3', led: '#FF9E2C'
        },
        royal_gold_tour: {
            body: '#263448', stripe: '#D4A24C', trim: '#1B2028',
            seat: '#7A2E3A', rim: '#D4A24C', caliper: '#D4A24C', light: '#FFF2CC', led: '#FFBE3B'
        },
        coastal_azure: {
            body: '#2F6FD6', stripe: '#FFF6E5', trim: '#232933',
            seat: '#2E7D6B', rim: '#CBD5E1', caliper: '#00E5FF', light: '#E6F9FF', led: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_express;
    const ledHex = resolveHex(accentColor, pal.led);
    const headHex = resolveHex(accentColor, pal.light);

    const lenM = coachLength * S;
    const halfLM = lenM * 0.5;
    const rWheelM = 0.48 * S;
    const frontAxleZM = lenM * 0.235;
    const rearAxleZM = hasTagAxle ? -lenM * 0.175 : -lenM * 0.255;
    const tagAxleZM = rearAxleZM - 1.08 * S;
    const doorFrontZM = halfLM - 0.22 * S;
    const doorRearZM = frontAxleZM + rWheelM + 0.14 * S;
    const lugFrontZM = frontAxleZM - rWheelM - 0.18 * S;
    const lugRearZM = rearAxleZM + rWheelM + 0.18 * S;
    const lugLenM = Math.max(1.2 * S, lugFrontZM - lugRearZM);
    const seatRows = coachLength >= 7.9 ? 6 : 5;

    const L = strictLayout({
        S,
        length: lenM,
        halfL: halfLM,
        width: 2.38 * S,
        halfW: 1.19 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.42 * S,
        roofY: 2.74 * S,
        rWheel: rWheelM,
        tireW: 0.32 * S,
        trackHalfW: 1.04 * S,
        frontAxleZ: frontAxleZM,
        rearAxleZ: rearAxleZM,
        tagAxleZ: tagAxleZM,
        doorFrontZ: doorFrontZM,
        doorRearZ: doorRearZM,
        doorBotY: 0.42 * S,
        lugFrontZ: lugFrontZM,
        lugRearZ: lugRearZM,
        lugCenterZ: (lugFrontZM + lugRearZM) * 0.5,
        lugLen: lugLenM,
        cabinFloorY: 1.02 * S,
        seatRows,
        hasTagAxle: hasTagAxle ? 1 : 0,
        smoothness: roleProfile.smoothness
    });

    const matBody = makeMat('mat_coach_body', 'primary_surface', {
        color: pal.body, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matStripe = makeMat('mat_coach_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.28, metalness: 0.18, hdrClearcoat: 0.7
    });
    const matTrim = makeMat('mat_coach_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'panel_lines'
    });
    const matTire = makeMat('mat_coach_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_coach_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_coach_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_coach_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_coach_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSeat = makeMat('mat_coach_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matLuggageA = makeMat('mat_luggage_a', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.42, metalness: 0.06
    });
    const matLuggageB = makeMat('mat_luggage_b', 'wood_natural', {
        color: '#D4A24C', roughness: 0.46, metalness: 0.08
    });
    const matGlass = makeMat('mat_coach_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.48,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_coach_headlight', 'emissive_core', {
        color: headHex, roughness: 0.12, metalness: 0.05,
        emissive: headHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: headHex, dayEmissiveIntensity: 0.28,
        nightEmissive: headHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matMarker = makeMat('mat_coach_marker', 'emissive_core', {
        color: ledHex, roughness: 0.16, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_coach_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalDest = makeCanvasDecal('decal_coach_dest', (ctx, w, h) => {
        ctx.fillStyle = '#10151C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2A3442';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01 GRAND EXPRESS', w * 0.5, h * 0.52, w - 44);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.25,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.25 : 0.38,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.38,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const decalLivery = makeCanvasDecal('decal_coach_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(16, h * 0.72);
        ctx.lineTo(w - 28, h * 0.30);
        ctx.lineTo(w - 16, h * 0.56);
        ctx.lineTo(16, h * 0.90);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = colorway === 'coastal_azure' ? '#20304A' : '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PANORAMA TOUR', w * 0.5, h * 0.34, w - 48);
    }, { width: 512, height: 160, roughness: 0.30 });

    const decalPlate = makeCanvasDecal('decal_coach_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F4F7FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1D4ED8';
        ctx.fillRect(0, 0, 56, h);
        ctx.strokeStyle = '#1E242E';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
        ctx.fillStyle = '#161B22';
        ctx.font = 'bold 68px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GT 8801', w * 0.56, h * 0.54, w - 84);
    }, { width: 512, height: 128, transparent: false, roughness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_express;
        const lx = rHex(applied.accentColor, p.led);
        const hx = rHex(applied.accentColor, p.light);
        if (matByName.mat_coach_body) matByName.mat_coach_body.color.set(p.body);
        if (matByName.mat_coach_stripe) matByName.mat_coach_stripe.color.set(p.stripe);
        if (matByName.mat_coach_seat) matByName.mat_coach_seat.color.set(p.seat);
        if (matByName.mat_coach_rim) matByName.mat_coach_rim.color.set(p.rim);
        if (matByName.mat_coach_caliper) matByName.mat_coach_caliper.color.set(p.caliper);
        if (matByName.mat_coach_headlight) {
            matByName.mat_coach_headlight.color.set(hx);
            setDayEmissive(matByName.mat_coach_headlight, hx, 0.28);
            setNightEmissive(matByName.mat_coach_headlight, hx, 1.55);
        }
        if (matByName.mat_coach_marker) {
            matByName.mat_coach_marker.color.set(lx);
            setDayEmissive(matByName.mat_coach_marker, lx, 0.24);
            setNightEmissive(matByName.mat_coach_marker, lx, 1.35);
        }
        if (matByName.decal_coach_dest) {
            setDayEmissive(matByName.decal_coach_dest, lx, 0.38);
            setNightEmissive(matByName.decal_coach_dest, lx, 1.25);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const axleSpecs = [
        { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
        { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }
    ];
    if (hasTagAxle) {
        axleSpecs.push({ z: L.tagAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW });
    }

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.06 * S, trunkSlopeDrop: 0.02 * S, hoodLength: 0.38 * S, trunkLength: 0.28 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axleSpecs
    });
    const chassisMesh = markNamedPart(makeMesh('coach_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const gh = buildVehicleGreenhouse('coach_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.halfW * 0.96, roofHalfW: L.halfW * 0.88,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.38 * S,
        rearBotZ: -L.halfL + 0.14 * S, rearTopZ: -L.halfL + 0.32 * S,
        roofThick: 0.13 * S, pillarRadius: 0.058 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const mullionCount = hasTagAxle ? 4 : 3;
    const mullionSpanStart = L.doorRearZ - 0.12 * S;
    const mullionSpanEnd = -L.halfL + 0.42 * S;
    const pillarH = L.roofY - L.beltlineY - 0.04 * S;
    for (let i = 1; i <= mullionCount; i++) {
        const t = i / (mullionCount + 1);
        const zM = mullionSpanStart + (mullionSpanEnd - mullionSpanStart) * t;
        for (const sgn of [-1, 1]) {
            const mullion = makeMesh(
                `side_window_pillar_${sgn > 0 ? 'l' : 'r'}_${i}`,
                makeRoundedBox(0.052 * S, pillarH, 0.09 * S, 0.012 * S, 2, 2.5),
                matTrim
            );
            mullion.position.set(sgn * (L.halfW * 0.92), (L.beltlineY + L.roofY) * 0.5, zM);
            mullion.rotation.z = sgn * gh.tumbleRad;
            chassisPivot.add(mullion);
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beltAccent = makeMesh(
            `beltline_accent_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.12 * S, L.length - 0.72 * S, 0.008 * S, 2, 2.4)),
            matStripe
        );
        beltAccent.position.set(sgn * (L.halfW + 0.008 * S), L.beltlineY - 0.08 * S, -0.18 * S);
        chassisPivot.add(beltAccent);

        const bayH = 0.74 * S;
        const bayY = L.groundClearance + 0.46 * S;
        const bayRecess = makeMesh(
            `luggage_bay_recess_${tag}`,
            makeRecessedPanel(0.28 * S, bayH, L.lugLen, 0.045 * S, 0.22 * S, 0.012 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        bayRecess.position.set(sgn * (L.halfW - 0.11 * S), bayY, L.lugCenterZ);
        chassisPivot.add(bayRecess);

        const bagCount = 3;
        for (let b = 0; b < bagCount; b++) {
            const u = (b - 1) * (L.lugLen * 0.27);
            const bag = makeMesh(
                `luggage_case_${tag}_${b + 1}`,
                makeRoundedBox(0.22 * S, 0.42 * S, 0.34 * S, 0.028 * S, 2, 2.5),
                b % 2 === 0 ? matLuggageA : matLuggageB
            );
            bag.position.set(sgn * (L.halfW - 0.16 * S), bayY - 0.08 * S, L.lugCenterZ + u);
            chassisPivot.add(bag);
        }

        const lugPivot = markNamedPart(mountPivotAtLocal(
            `luggage_${tag}_pivot`, chassisPivot,
            [sgn * (L.halfW + 0.012 * S), bayY + bayH * 0.48, L.lugCenterZ],
            { role: 'luggage_hatch', axes: ['z'], limitsDeg: { z: sgn > 0 ? [0, 82] : [-82, 0] } }
        ));
        const openRad = sgn * openAmount * 1.18;
        const lugOffset = makeOffsetGroup(lugPivot, `luggage_${tag}_offset`, { rot: [0, 0, openRad] });

        const hatchPanel = makeMesh(
            `luggage_hatch_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, bayH - 0.02 * S, L.lugLen - 0.04 * S, 0.014 * S, 2, 2.5)),
            matBody
        );
        hatchPanel.position.set(0, -bayH * 0.48, 0);
        const latch = makeMesh(
            `luggage_latch_${tag}`,
            makeRoundedBox(0.022 * S, 0.06 * S, 0.18 * S, 0.006 * S, 1, 2.4),
            matChrome
        );
        latch.position.set(sgn * 0.026 * S, -bayH * 0.80, 0);
        lugOffset.add(hatchPanel, latch);

        mountSurfaceDecal(`livery_decal_${tag}`, hatchPanel, decalLivery, [L.lugLen * 0.86, bayH * 0.62], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: lugOffset
        });
    }

    const frontBumper = makeMesh(
        'front_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.28 * S, 0.24 * S, 0.038 * S, 2, 2.5)),
        matTrim
    );
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.halfL - 0.02 * S);
    const frontGrille = makeMesh(
        'front_grille',
        makeRecessedPanel(L.width * 0.56, 0.34 * S, 0.10 * S, 0.028 * S, 0.052 * S, 0.010 * S),
        matTrim
    );
    frontGrille.position.set(0, L.groundClearance + 0.56 * S, L.halfL - 0.01 * S);
    const frontCrest = makeMesh(
        'front_crest_badge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.075 * S, 0.036 * S, 0.012 * S, 2, 2.4)),
        matChrome
    );
    frontCrest.position.set(0, L.groundClearance + 0.86 * S, L.halfL + 0.012 * S);
    chassisPivot.add(frontBumper, frontGrille, frontCrest);

    for (let s = 0; s < 2; s++) {
        const slat = makeMesh(`grille_slat_${s + 1}`, makeRoundedBox(L.width * 0.48, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.4), matChrome);
        slat.position.set(0, L.groundClearance + (0.50 + s * 0.12) * S, L.halfL + 0.022 * S);
        chassisPivot.add(slat);
    }

    const destHousing = makeMesh(
        'front_dest_board',
        makeRoundedBox(1.24 * S, 0.24 * S, 0.09 * S, 0.02 * S, 2, 2.5),
        matTrim
    );
    destHousing.position.set(0, L.roofY - 0.24 * S, L.doorFrontZ - 0.31 * S);
    destHousing.rotation.x = -0.24;
    chassisPivot.add(destHousing);
    mountSurfaceDecal('front_dest_led', destHousing, decalDest, [1.14 * S, 0.19 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.48 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.18 * S, 0.09 * S, 0.024 * S, 0.042 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.86 * S, hlY, L.halfL - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.30 * S, 0.105 * S, 0.028 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.86 * S, hlY, L.halfL + 0.022 * S);
        const fogLens = makeMesh(`foglight_${tag}`, makeRoundedBox(0.16 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.4), matMarker, false);
        fogLens.position.set(sgn * 0.88 * S, L.groundClearance + 0.17 * S, L.halfL + 0.095 * S);

        const wiperArm = makeStrutBetween(
            `wiper_arm_${tag}`,
            [sgn * 0.44 * S, L.beltlineY + 0.02 * S, L.doorFrontZ + 0.02 * S],
            [sgn * 0.12 * S, L.beltlineY + 0.38 * S, L.doorFrontZ - 0.08 * S],
            0.012 * S, matTrim, { parent: chassisPivot }
        );
        void wiperArm;

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.62 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.94 * S, L.groundClearance + 0.68 * S, -L.halfL + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.52 * S, 0.026 * S, 0.010 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.94 * S, L.groundClearance + 0.68 * S, -L.halfL - 0.02 * S);
        chassisPivot.add(hlBezel, hlLens, fogLens, tlBezel, tlLens);
    }

    const rearBumper = makeMesh(
        'rear_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.24 * S, 0.20 * S, 0.032 * S, 2, 2.5)),
        matTrim
    );
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.halfL + 0.02 * S);
    const engineHatch = makeMesh(
        'rear_engine_hatch',
        makeRecessedPanel(1.36 * S, 0.72 * S, 0.09 * S, 0.036 * S, 0.044 * S, 0.010 * S),
        matBody
    );
    engineHatch.rotation.y = Math.PI;
    engineHatch.position.set(0, L.groundClearance + 0.68 * S, -L.halfL + 0.012 * S);
    chassisPivot.add(rearBumper, engineHatch);

    mountSurfaceDecal('rear_license_plate', rearBumper, decalPlate, [0.46 * S, 0.12 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: chassisPivot
    });

    for (let v = 0; v < 4; v++) {
        const louver = makeMesh(`engine_louver_${v + 1}`, makeRoundedBox(1.06 * S, 0.032 * S, 0.026 * S, 0.006 * S, 1, 2.4), matTrim);
        louver.position.set(0, L.groundClearance + (0.48 + v * 0.13) * S, -L.halfL - 0.018 * S);
        chassisPivot.add(louver);
    }

    const rearSpoiler = makeMesh(
        'rear_roof_spoiler',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.08 * S, 0.28 * S, 0.022 * S, 2, 2.5)),
        matStripe
    );
    rearSpoiler.position.set(0, L.roofY + 0.06 * S, -L.halfL + 0.24 * S);
    const brakeBar = makeMesh('rear_brake_bar', makeRoundedBox(0.68 * S, 0.042 * S, 0.032 * S, 0.008 * S, 1, 2.4), matTailLight, false);
    brakeBar.position.set(0, L.roofY + 0.06 * S, -L.halfL + 0.095 * S);
    chassisPivot.add(rearSpoiler, brakeBar);

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.056 * S, 0.02 * S], [0.056 * S, 0.18 * S], [0.040 * S, 0.18 * S], [0, 0.18 * S]
    ], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_pipe_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.62 * S, L.groundClearance + 0.08 * S, -L.halfL - 0.06 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const hvacPod = makeMesh(
        'roof_hvac_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, 0.22 * S, 2.48 * S, 0.065 * S, 2, 2.4)),
        matBody
    );
    hvacPod.position.set(0, L.roofY + 0.12 * S, -0.18 * S);
    chassisPivot.add(hvacPod);

    for (let f = 0; f < 2; f++) {
        const zFan = -0.18 * S + (f === 0 ? 0.58 : -0.58) * S;
        const fanBay = makeMesh(
            `hvac_condenser_${f + 1}`,
            makeRecessedPanel(0.92 * S, 0.06 * S, 0.72 * S, 0.04 * S, 0.036 * S, 0.008 * S, { upAxis: '+y' }),
            matTrim
        );
        fanBay.position.set(0, L.roofY + 0.215 * S, zFan);
        chassisPivot.add(fanBay);
    }

    for (const [hTag, zHatch] of [['front', 1.62 * S], ['rear', -2.02 * S]]) {
        const hatch = makeMesh(
            `roof_escape_hatch_${hTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.065 * S, 0.62 * S, 0.018 * S, 2, 2.5)),
            matTrim
        );
        hatch.position.set(0, L.roofY + 0.048 * S, zHatch);
        chassisPivot.add(hatch);
    }

    const rDome = 0.24 * S;
    const satDomeGeo = makeLatheProfile([
        [0, 0], [rDome, 0], [rDome, 0.06 * S], [rDome * 0.86, 0.14 * S], [rDome * 0.45, 0.20 * S], [0, 0.22 * S]
    ], 14);
    const satDome = makeMesh('roof_sat_dome_r', satDomeGeo, matChrome);
    satDome.position.set(-0.54 * S, L.roofY + 0.03 * S, -L.halfL + 1.12 * S);
    chassisPivot.add(satDome);
    satDomeGeo.dispose();

    const antBase = makeMesh('roof_antenna_base_l', makeRoundedBox(0.08 * S, 0.06 * S, 0.14 * S, 0.015 * S, 1, 2.4), matTrim);
    antBase.position.set(0.58 * S, L.roofY + 0.04 * S, -L.halfL + 0.96 * S);
    chassisPivot.add(antBase);
    makeStrutBetween(
        'roof_whip_antenna_l',
        [0.58 * S, L.roofY + 0.06 * S, -L.halfL + 0.96 * S],
        [0.58 * S, L.roofY + 0.56 * S, -L.halfL + 0.72 * S],
        [0.012 * S, 0.005 * S], matTrim, { parent: chassisPivot }
    );

    const stepDeploy = openAmount * 0.18 * S;
    const boardingStep = makeMesh('curb_boarding_step_r', makeRoundedBox(0.24 * S, 0.055 * S, 0.76 * S, 0.012 * S, 1, 2.4), matChrome);
    boardingStep.position.set(-L.halfW - stepDeploy + 0.06 * S, L.groundClearance - 0.02 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
    chassisPivot.add(boardingStep);

    for (const [mTag, zPos, matM] of [
        ['front', L.doorFrontZ - 0.36 * S, matMarker],
        ['rear', -L.halfL + 0.30 * S, matTailLight]
    ]) {
        for (const xPos of [-0.74 * S, 0, 0.74 * S]) {
            const mk = makeMesh(`roof_marker_${mTag}_${xPos === 0 ? 'c' : xPos > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.042 * S, 0.052 * S, 0.010 * S, 1, 2.4), matM, false);
            mk.position.set(xPos, L.roofY + 0.052 * S, zPos);
            chassisPivot.add(mk);
        }
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width * 0.88, groundClearance: L.groundClearance + 0.14 * S,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ - 0.06 * S,
        seatOffsetX: 0.58 * S, seatZ: L.doorRearZ + 0.24 * S, hudColor: ledHex
    }, { trim: matTrim, interior: matSeat });

    const cabinDeck = makeMesh('passenger_cabin_deck', makeRoundedBox(L.width * 0.86, 0.08 * S, L.length - 1.55 * S, 0.015 * S, 1, 2.4), matTrim);
    cabinDeck.position.set(0, L.cabinFloorY, -0.48 * S);
    chassisPivot.add(cabinDeck);

    const rowStartZ = L.doorRearZ - 0.42 * S;
    const rowStepZ = (rowStartZ - (-L.halfL + 0.78 * S)) / Math.max(1, L.seatRows - 1);
    const seatXCols = [-0.76 * S, -0.34 * S, 0.34 * S, 0.76 * S];
    for (let r = 0; r < L.seatRows; r++) {
        const zRow = rowStartZ - r * rowStepZ;
        for (const [cIdx, xSeat] of seatXCols.entries()) {
            const seatBack = makeMesh(
                `passenger_seat_back_${r + 1}_${cIdx + 1}`,
                makeRoundedBox(0.36 * S, 0.66 * S, 0.12 * S, 0.032 * S, 1, 2.5),
                matSeat
            );
            seatBack.position.set(xSeat, L.cabinFloorY + 0.52 * S, zRow - 0.16 * S);
            seatBack.rotation.x = -0.14;
            const seatCush = makeMesh(
                `passenger_seat_cush_${r + 1}_${cIdx + 1}`,
                makeRoundedBox(0.36 * S, 0.12 * S, 0.38 * S, 0.025 * S, 1, 2.5),
                matSeat
            );
            seatCush.position.set(xSeat, L.cabinFloorY + 0.24 * S, zRow);
            chassisPivot.add(seatBack, seatCush);
        }
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleList = [
        ['f', L.frontAxleZ, true],
        ['r', L.rearAxleZ, false]
    ];
    if (hasTagAxle) axleList.push(['t', L.tagAxleZ, false]);

    for (const [axleTag, zPos, canSteer] of axleList) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.58 * S, L.groundClearance + 0.56 * S, L.doorRearZ + 0.24 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocketArray({
        baseName: 'passenger_seat',
        parent: chassisPivot,
        origin: [-0.76 * S, L.cabinFloorY + 0.34 * S, rowStartZ],
        step: [0.506 * S, 0, -rowStepZ],
        counts: [4, 1, L.seatRows],
        rot: [0, 0, 0],
        accepts: ['character_rider'],
        description: 'High-deck reclining tour coach passenger seating grid (2+2 layout).'
    });

    addAutoCollider(chassisPivot, { name: 'col_coach_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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