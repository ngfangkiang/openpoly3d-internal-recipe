// Asset: mountain_cable_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Alpine Bi-Cable Panoramic Mountain Cable Car with Overhead 4-Sheave Bogie & Sliding Doors
// Zero-dependency modular recipe targeting 16A_wheeled_aircraft / wheeled_vehicle

export const meta = {
    id: 'mountain_cable_car',
    name: 'Mountain Cable Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['cable_car', 'gondola', 'alpine', 'mountain', 'transit', 'aerial_tramway', 'vehicle'],
    region: ['alpine', 'mountain'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_crimson', options: ['alpine_crimson', 'glacier_blue', 'summit_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cabinLength: { type: 'number', group: 'proportion', default: 3.10, min: 2.60, max: 3.70, step: 0.15 },
        hasSkiRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Crimson Express', values: { colorway: 'alpine_crimson', accentColor: '', cabinLength: 3.10, hasSkiRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Glacier Gondola', values: { colorway: 'glacier_blue', accentColor: '', cabinLength: 2.60, hasSkiRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Summit Boarding', values: { colorway: 'summit_gold', accentColor: '', cabinLength: 3.70, hasSkiRack: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Alpine Crossing', values: { colorway: 'alpine_crimson', accentColor: '#00E5FF', cabinLength: 3.25, hasSkiRack: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Panoramic Open', values: { colorway: 'glacier_blue', accentColor: '#FF9E2C', cabinLength: 3.40, hasSkiRack: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alpine_cable_pylon_tower', 'mountain_station_platform', 'snowcat_trail_groomer', 'alpine_ski_rack_shelter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_crimson', 'glacier_blue', 'summit_gold'], 'alpine_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cabinLength = clamp(options.cabinLength, 2.60, 3.70, 3.10);
    const hasSkiRack = options.hasSkiRack !== undefined ? Boolean(options.hasSkiRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cabinLength, hasSkiRack, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_crimson: { body: '#C93B4B', upper: '#F2F5F8', trim: '#262C36', steel: '#B8C4D0', cushion: '#2B4C7E', skiA: '#E8A838', skiB: '#2E86AB', glow: '#FF9E2C' },
        glacier_blue: { body: '#2B6CB0', upper: '#EEF5FB', trim: '#222831', steel: '#C2CDD8', cushion: '#C93B4B', skiA: '#FF6B6B', skiB: '#3FB950', glow: '#00E5FF' },
        summit_gold: { body: '#D49A2A', upper: '#FFF8EC', trim: '#252932', steel: '#AEB9C6', cushion: '#34495E', skiA: '#C93B4B', skiB: '#2F6FD6', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        cabinLen: cabinLength * S,
        halfL: cabinLength * 0.5 * S,
        cabinW: 1.94 * S,
        cabinHalfW: 0.97 * S,
        skidH: 0.12 * S,
        floorBotY: 0.10 * S,
        floorTopY: 0.24 * S,
        beltlineY: 1.04 * S,
        roofBaseY: 2.16 * S,
        roofTopY: 2.34 * S,
        wallT: 0.095 * S,
        doorW: 0.96 * S,
        doorFrontZ: 0.48 * S,
        doorRearZ: -0.48 * S,
        doorSlideMax: 0.72 * S,
        seatY: 0.68 * S,
        bogieY: 3.68 * S,
        bogieHalfW: 0.34 * S,
        sheaveY: 3.80 * S,
        rSheave: 0.21 * S,
        sheaveW: 0.095 * S,
        sheaveHalfZ: Math.max(0.68, cabinLength * 0.26) * S
    });

    const matBody = makeMat('mat_cc_body', 'primary_surface', {
        color: pal.body, roughness: 0.20, metalness: 0.16, hdrClearcoat: 0.82
    });
    const matUpper = makeMat('mat_cc_upper', 'primary_surface', {
        color: pal.upper, roughness: 0.24, metalness: 0.10, hdrClearcoat: 0.65
    });
    const matTrim = makeMat('mat_cc_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_cc_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matDarkSteel = makeMat('mat_cc_dark_steel', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matSheave = makeMat('mat_cc_sheave', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matSheaveLiner = makeMat('mat_cc_sheave_liner', 'secondary_trim', {
        color: '#20242B', roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWood = makeMat('mat_cc_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matCushion = makeMat('mat_cc_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
    });
    const matSkiA = makeMat('mat_cc_ski_a', 'primary_surface', {
        color: pal.skiA, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.70
    });
    const matSkiB = makeMat('mat_cc_ski_b', 'primary_surface', {
        color: pal.skiB, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.70
    });
    const matSolar = makeMat('mat_cc_solar', 'glass_clear', {
        color: '#1C3554', roughness: 0.14, metalness: 0.42
    });
    const matGlass = makeMat('mat_cc_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_cc_headlight', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCabinLamp = makeMat('mat_cc_cabin_lamp', 'emissive_core', {
        color: '#FFF2CC', roughness: 0.18, metalness: 0.04,
        emissive: '#FFCC66', emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: '#FFCC66', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FFCC66', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_cc_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_crimson;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cc_body) matByName.mat_cc_body.color.set(p.body);
        if (matByName.mat_cc_upper) matByName.mat_cc_upper.color.set(p.upper);
        if (matByName.mat_cc_cushion) matByName.mat_cc_cushion.color.set(p.cushion);
        if (matByName.mat_cc_ski_a) matByName.mat_cc_ski_a.color.set(p.skiA);
        if (matByName.mat_cc_ski_b) matByName.mat_cc_ski_b.color.set(p.skiB);
        if (matByName.mat_cc_headlight) {
            matByName.mat_cc_headlight.color.set(gx);
            setDayEmissive(matByName.mat_cc_headlight, gx, 0.30);
            setNightEmissive(matByName.mat_cc_headlight, gx, 1.55);
        }
    });

    // Single-root kinematic tree under animGroup
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-10, 10] }
    }));

    // 1. Undercarriage Landing Skids & Floor Deck
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.skidH, L.cabinLen * 0.88, 0.028 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const skid = makeMesh(`cabin_landing_skid_${sgn > 0 ? 'l' : 'r'}`, skidGeo, matTrim);
        skid.position.set(sgn * (L.cabinHalfW - 0.22 * S), L.skidH * 0.5, 0);
        chassisPivot.add(skid);
    }
    skidGeo.dispose();

    const crossBeamGeo = makeRoundedBox(L.cabinW - 0.30 * S, 0.07 * S, 0.12 * S, 0.014 * S, 1, 2.5);
    for (const zOff of [-L.halfL * 0.62, 0, L.halfL * 0.62]) {
        const cb = makeMesh(`chassis_crossbeam_${zOff > 0 ? 'f' : (zOff < 0 ? 'r' : 'm')}`, crossBeamGeo, matDarkSteel);
        cb.position.set(0, L.floorBotY + 0.02 * S, zOff);
        chassisPivot.add(cb);
    }
    crossBeamGeo.dispose();

    const floorSlab = markNamedPart(makeMesh('cabin_floor_chassis', bakeConvexEdgeHighlight(
        makeRoundedBox(L.cabinW, L.floorTopY - L.floorBotY, L.cabinLen, 0.032 * S, 2, 2.5)
    ), matDarkSteel));
    floorSlab.position.set(0, (L.floorBotY + L.floorTopY) * 0.5, 0);
    chassisPivot.add(floorSlab);

    const floorDeck = makeMesh('cabin_oak_deck', makeRoundedBox(L.cabinW - 0.18 * S, 0.024 * S, L.cabinLen - 0.18 * S, 0.008 * S, 1, 2.6), matWood);
    floorDeck.position.set(0, L.floorTopY + 0.010 * S, 0);
    chassisPivot.add(floorDeck);

    // 2. Hollow Lower Cabin Hull (Front, Rear, and Split Side Piers leaving real doorway openings)
    const lowerH = L.beltlineY - L.floorTopY;
    const lowerMidY = L.floorTopY + lowerH * 0.5;

    const frontBulkhead = markNamedPart(makeMesh('cabin_lower_front', bakeConvexEdgeHighlight(
        makeRoundedBox(L.cabinW, lowerH + 0.02 * S, L.wallT, 0.028 * S, 2, 2.45)
    ), matBody));
    frontBulkhead.position.set(0, lowerMidY, L.halfL - L.wallT * 0.5);
    const rearBulkhead = markNamedPart(makeMesh('cabin_lower_rear', bakeConvexEdgeHighlight(
        makeRoundedBox(L.cabinW, lowerH + 0.02 * S, L.wallT, 0.028 * S, 2, 2.45)
    ), matBody));
    rearBulkhead.position.set(0, lowerMidY, -L.halfL + L.wallT * 0.5);
    chassisPivot.add(frontBulkhead, rearBulkhead);

    const flankSpan = L.halfL - L.wallT - L.doorFrontZ;
    const flankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, lowerH + 0.02 * S, flankSpan + 0.02 * S, 0.022 * S, 2, 2.5));
    for (const sgnX of [-1, 1]) {
        const sideTag = sgnX > 0 ? 'l' : 'r';
        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'f' : 'r';
            const flank = makeMesh(`cabin_lower_flank_${sideTag}_${zTag}`, flankGeo, matBody);
            flank.position.set(sgnX * (L.cabinHalfW - L.wallT * 0.5), lowerMidY, sgnZ * (L.doorFrontZ + flankSpan * 0.5));
            chassisPivot.add(flank);
        }
        const sill = makeMesh(`cabin_door_sill_${sideTag}`, makeRoundedBox(L.wallT + 0.02 * S, 0.036 * S, L.doorW + 0.04 * S, 0.008 * S, 1, 2.6), matSteel);
        sill.position.set(sgnX * (L.cabinHalfW - L.wallT * 0.5), L.floorTopY + 0.016 * S, 0);
        chassisPivot.add(sill);
    }
    flankGeo.dispose();

    // Wrap-around lower rubber bumpers (proud of hull by 0.028*S, zero coplanar overlap)
    const frontBumperGeo = makeRoundedBox(L.cabinW + 0.05 * S, 0.11 * S, 0.065 * S, 0.020 * S, 2, 2.4);
    for (const sgnZ of [-1, 1]) {
        const b = makeMesh(`cabin_bumper_${sgnZ > 0 ? 'f' : 'r'}`, frontBumperGeo, matTrim);
        b.position.set(0, L.floorTopY + 0.07 * S, sgnZ * (L.halfL + 0.018 * S));
        chassisPivot.add(b);
    }
    frontBumperGeo.dispose();

    const sideBumperGeo = makeRoundedBox(0.055 * S, 0.10 * S, flankSpan - 0.02 * S, 0.016 * S, 1, 2.5);
    for (const sgnX of [-1, 1]) {
        for (const sgnZ of [-1, 1]) {
            const sb = makeMesh(`cabin_side_bumper_${sgnX > 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'r'}`, sideBumperGeo, matTrim);
            sb.position.set(sgnX * (L.cabinHalfW + 0.016 * S), L.floorTopY + 0.07 * S, sgnZ * (L.doorFrontZ + flankSpan * 0.5));
            chassisPivot.add(sb);
        }
    }
    sideBumperGeo.dispose();

    // Recessed ventilation grilles on front & rear lower bulkheads
    const ventF = makeMesh('cabin_vent_front', makeRecessedPanel(0.54 * S, 0.16 * S, 0.045 * S, 0.018 * S, 0.024 * S, 0.006 * S), matTrim);
    ventF.position.set(0, L.floorTopY + 0.22 * S, L.halfL - 0.004 * S);
    const ventR = makeMesh('cabin_vent_rear', makeRecessedPanel(0.54 * S, 0.16 * S, 0.045 * S, 0.018 * S, 0.024 * S, 0.006 * S), matTrim);
    ventR.rotation.y = Math.PI;
    ventR.position.set(0, L.floorTopY + 0.22 * S, -L.halfL + 0.004 * S);
    chassisPivot.add(ventF, ventR);

    // 512px Alpine Livery Decals on front & rear lower bulkheads
    const matLivery = makeCanvasDecal('mat_cc_livery', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.08, h * 0.72);
        ctx2d.lineTo(w * 0.26, h * 0.22);
        ctx2d.lineTo(w * 0.38, h * 0.54);
        ctx2d.lineTo(w * 0.48, h * 0.30);
        ctx2d.lineTo(w * 0.62, h * 0.72);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.08, h * 0.77, w * 0.84, h * 0.10);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 112px sans-serif';
        ctx2d.textAlign = 'right';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('07', w * 0.90, h * 0.46, w * 0.34);
    }, { width: 512, height: 256, alphaTest: 0.15 });

    mountSurfaceDecal('cabin_livery_front', frontBulkhead, matLivery, [0.84 * S, 0.36 * S], {
        face: '+z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('cabin_livery_rear', rearBulkhead, matLivery, [0.84 * S, 0.36 * S], {
        face: '-z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    // 3. Panoramic Upper Cabin Pillars, Fixed Windows & Roof Cap
    const upperH = L.roofBaseY - L.beltlineY;
    const upperMidY = L.beltlineY + upperH * 0.5;
    const cornerPillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, upperH + 0.08 * S, 0.115 * S, 0.026 * S, 2, 2.4));
    for (const sgnX of [-1, 1]) {
        for (const sgnZ of [-1, 1]) {
            const cp = makeMesh(`cabin_corner_pillar_${sgnX > 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'r'}`, cornerPillarGeo, matUpper);
            cp.position.set(sgnX * (L.cabinHalfW - 0.065 * S), upperMidY, sgnZ * (L.halfL - 0.065 * S));
            chassisPivot.add(cp);
        }
    }
    cornerPillarGeo.dispose();

    const doorPillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, upperH + 0.08 * S, 0.095 * S, 0.020 * S, 2, 2.5));
    for (const sgnX of [-1, 1]) {
        for (const sgnZ of [-1, 1]) {
            const dp = makeMesh(`cabin_door_pillar_${sgnX > 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'r'}`, doorPillarGeo, matUpper);
            dp.position.set(sgnX * (L.cabinHalfW - 0.055 * S), upperMidY, sgnZ * (L.doorFrontZ + 0.04 * S));
            chassisPivot.add(dp);
        }
    }
    doorPillarGeo.dispose();

    // Beltline & header trim rails
    const endBeltGeo = makeRoundedBox(L.cabinW - 0.18 * S, 0.048 * S, 0.07 * S, 0.012 * S, 1, 2.6);
    for (const sgnZ of [-1, 1]) {
        const eb = makeMesh(`cabin_end_belt_${sgnZ > 0 ? 'f' : 'r'}`, endBeltGeo, matTrim);
        eb.position.set(0, L.beltlineY + 0.015 * S, sgnZ * (L.halfL - 0.045 * S));
        chassisPivot.add(eb);
    }
    endBeltGeo.dispose();

    // Panoramic Front & Rear Fixed Glass
    const endGlassGeo = makeRoundedBox(L.cabinW - 0.24 * S, upperH - 0.04 * S, 0.024 * S, 0.008 * S, 1, 2.8);
    const glassFront = makeMesh('cabin_glass_front', endGlassGeo, matGlass, false);
    glassFront.position.set(0, upperMidY, L.halfL - 0.05 * S);
    const glassRear = makeMesh('cabin_glass_rear', endGlassGeo, matGlass, false);
    glassRear.position.set(0, upperMidY, -L.halfL + 0.05 * S);
    chassisPivot.add(glassFront, glassRear);
    endGlassGeo.dispose();

    // Fixed Side Bay Glass (front & rear bays flanking the doorways)
    const sideGlassW = Math.max(0.20 * S, flankSpan - 0.08 * S);
    const sideGlassGeo = makeRoundedBox(0.024 * S, upperH - 0.04 * S, sideGlassW, 0.008 * S, 1, 2.8);
    for (const sgnX of [-1, 1]) {
        for (const sgnZ of [-1, 1]) {
            const sg = makeMesh(`cabin_glass_side_${sgnX > 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'r'}`, sideGlassGeo, matGlass, false);
            sg.position.set(sgnX * (L.cabinHalfW - 0.05 * S), upperMidY, sgnZ * (L.doorFrontZ + 0.05 * S + sideGlassW * 0.5));
            chassisPivot.add(sg);
        }
    }
    sideGlassGeo.dispose();

    // Aerodynamic Tapered Roof Cap & Perimeter Drip Rail
    const roofCap = markNamedPart(makeMesh('cabin_roof_cap', bakeConvexEdgeHighlight(
        makeRoundedBox(L.cabinW + 0.06 * S, L.roofTopY - L.roofBaseY, L.cabinLen + 0.06 * S, 0.048 * S, { segments: 2, smoothness: 2.35, taper: 0.90, taperAnchor: 'bottom' })
    ), matUpper));
    roofCap.position.set(0, (L.roofBaseY + L.roofTopY) * 0.5, 0);
    chassisPivot.add(roofCap);

    const roofTrimBand = makeMesh('cabin_roof_trim', makeRoundedBox(L.cabinW + 0.09 * S, 0.042 * S, L.cabinLen + 0.09 * S, 0.014 * S, 2, 2.5), matBody);
    roofTrimBand.position.set(0, L.roofBaseY + 0.018 * S, 0);
    chassisPivot.add(roofTrimBand);

    // 4. Articulated Sliding Cabin Doors (Prismatic Slide along -Z)
    const doorH = L.roofBaseY - L.floorTopY - 0.06 * S;
    const doorMidY = L.floorTopY + 0.03 * S + doorH * 0.5;
    const doorLowerH = L.beltlineY - L.floorTopY - 0.02 * S;
    const doorGlassH = doorH - doorLowerH - 0.08 * S;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        // Overhead external anodized sliding door track rail
        const trackLen = L.doorW + L.doorSlideMax + 0.14 * S;
        const track = makeMesh(`door_track_rail_${side}`, makeRoundedBox(0.055 * S, 0.055 * S, trackLen, 0.012 * S, 1, 2.5), matDarkSteel);
        track.position.set(sgn * (L.cabinHalfW + 0.035 * S), L.roofBaseY - 0.01 * S, -L.doorSlideMax * 0.45);
        chassisPivot.add(track);

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * (L.cabinHalfW + 0.030 * S), doorMidY, 0], {
            role: 'door_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.doorSlideMax, 0] }, defaultOpenRatio: openAmount
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { pos: [0, 0, -openAmount * L.doorSlideMax] });

        const kickPanel = makeMesh(`door_kick_${side}`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.048 * S, doorLowerH, L.doorW + 0.02 * S, 0.014 * S, 2, 2.5)
        ), matBody);
        kickPanel.position.set(0, -doorH * 0.5 + doorLowerH * 0.5, 0);

        const topStile = makeMesh(`door_top_stile_${side}`, makeRoundedBox(0.046 * S, 0.075 * S, L.doorW + 0.02 * S, 0.012 * S, 1, 2.6), matUpper);
        topStile.position.set(0, doorH * 0.5 - 0.038 * S, 0);

        const stileGeo = makeRoundedBox(0.046 * S, doorGlassH + 0.02 * S, 0.068 * S, 0.012 * S, 1, 2.6);
        const stileF = makeMesh(`door_stile_f_${side}`, stileGeo, matUpper);
        stileF.position.set(0, -doorH * 0.5 + doorLowerH + doorGlassH * 0.5, L.doorW * 0.5 - 0.028 * S);
        const stileR = makeMesh(`door_stile_r_${side}`, stileGeo, matUpper);
        stileR.position.set(0, -doorH * 0.5 + doorLowerH + doorGlassH * 0.5, -L.doorW * 0.5 + 0.028 * S);
        stileGeo.dispose();

        const doorGlass = makeMesh(`door_glass_${side}`, makeRoundedBox(0.020 * S, doorGlassH, L.doorW - 0.11 * S, 0.006 * S, 1, 2.8), matGlass, false);
        doorGlass.position.set(0, -doorH * 0.5 + doorLowerH + doorGlassH * 0.5, 0);

        const handle = makeMesh(`door_handle_${side}`, makeRoundedBox(0.034 * S, 0.24 * S, 0.032 * S, 0.010 * S, 1, 2.5), matSteel);
        handle.position.set(sgn * 0.038 * S, -doorH * 0.5 + doorLowerH + 0.06 * S, L.doorW * 0.5 - 0.08 * S);

        const rollerHanger = makeMesh(`door_roller_${side}`, makeRoundedBox(0.038 * S, 0.065 * S, 0.42 * S, 0.010 * S, 1, 2.5), matSteel);
        rollerHanger.position.set(0, doorH * 0.5 + 0.022 * S, 0);

        doorHost.add(kickPanel, topStile, stileF, stileR, doorGlass, handle, rollerHanger);
    }

    // 5. Detailed Cabin Interior (Benches, Cushions, Grab Pole, Overhead Hand-Straps & Ceiling Lamp)
    const benchW = L.cabinW - 0.28 * S;
    const benchD = 0.42 * S;
    const benchPlankGeo = makeRoundedBox(benchW, 0.05 * S, benchD, 0.012 * S, 1, 2.5);
    const cushionGeo = makeRoundedBox(benchW - 0.06 * S, 0.065 * S, benchD - 0.06 * S, 0.020 * S, 2, 2.3);
    const backrestGeo = makeRoundedBox(benchW - 0.06 * S, 0.26 * S, 0.065 * S, 0.018 * S, 2, 2.4);
    const legGeo = makeRoundedBox(0.055 * S, L.seatY - L.floorTopY, 0.055 * S, 0.010 * S, 1, 2.6);

    for (const sgnZ of [-1, 1]) {
        const zTag = sgnZ > 0 ? 'f' : 'r';
        const bz = sgnZ * (L.halfL - L.wallT - benchD * 0.5 - 0.03 * S);
        const plank = makeMesh(`interior_bench_${zTag}`, benchPlankGeo, matWood);
        plank.position.set(0, L.seatY - 0.025 * S, bz);
        const cushion = makeMesh(`interior_cushion_${zTag}`, cushionGeo, matCushion);
        cushion.position.set(0, L.seatY + 0.028 * S, bz);
        const backrest = makeMesh(`interior_backrest_${zTag}`, backrestGeo, matCushion);
        backrest.position.set(0, L.seatY + 0.22 * S, sgnZ * (L.halfL - L.wallT - 0.05 * S));
        chassisPivot.add(plank, cushion, backrest);

        for (const sgnX of [-1, 1]) {
            const leg = makeMesh(`interior_bench_leg_${zTag}_${sgnX > 0 ? 'l' : 'r'}`, legGeo, matDarkSteel);
            leg.position.set(sgnX * (benchW * 0.40), L.floorTopY + (L.seatY - L.floorTopY) * 0.5, bz);
            chassisPivot.add(leg);
        }
    }
    benchPlankGeo.dispose();
    cushionGeo.dispose();
    backrestGeo.dispose();
    legGeo.dispose();

    // Central stainless steel grab pole & ceiling handrail with 4 commuter straps
    const rPole = 0.026 * S;
    const poleGeo = makeLatheProfile([[0, L.floorTopY], [rPole, L.floorTopY], [rPole, L.roofBaseY + 0.02 * S], [0, L.roofBaseY + 0.02 * S]], 10);
    chassisPivot.add(makeMesh('interior_center_pole', poleGeo, matSteel));
    poleGeo.dispose();

    const ceilingRailGeo = makeLatheProfile([[0, -L.halfL * 0.66], [0.018 * S, -L.halfL * 0.66], [0.018 * S, L.halfL * 0.66], [0, L.halfL * 0.66]], 8);
    ceilingRailGeo.rotateX(Math.PI * 0.5);
    const ceilingRail = makeMesh('interior_ceiling_rail', ceilingRailGeo, matSteel);
    ceilingRail.position.set(0, L.roofBaseY - 0.14 * S, 0);
    chassisPivot.add(ceilingRail);
    ceilingRailGeo.dispose();

    const strapRingGeo = new THREE.TorusGeometry(0.055 * S, 0.012 * S, 6, 12);
    for (const [idx, zPos] of [-0.62 * S, -0.26 * S, 0.26 * S, 0.62 * S].entries()) {
        const ring = makeMesh(`interior_hand_strap_${idx + 1}`, strapRingGeo, matTrim);
        ring.position.set(0, L.roofBaseY - 0.24 * S, zPos);
        chassisPivot.add(ring);
    }
    strapRingGeo.dispose();

    const ceilingLamp = makeMesh('interior_ceiling_lamp', makeRoundedBox(0.22 * S, 0.032 * S, L.cabinLen * 0.56, 0.010 * S, 1, 2.6), matCabinLamp, false);
    ceilingLamp.position.set(0, L.roofBaseY - 0.015 * S, 0);
    chassisPivot.add(ceilingLamp);

    // 6. Headlights, Taillights & Illuminated Route Destination Signs
    for (const sgnX of [-1, 1]) {
        const tag = sgnX > 0 ? 'l' : 'r';
        const lampY = L.floorTopY + 0.24 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.14 * S, 0.055 * S, 0.018 * S, 0.026 * S, 0.006 * S), matTrim);
        hlBezel.position.set(sgnX * 0.66 * S, lampY, L.halfL - 0.004 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.085 * S, 0.022 * S, 0.008 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgnX * 0.66 * S, lampY, L.halfL + 0.014 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.12 * S, 0.055 * S, 0.018 * S, 0.024 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgnX * 0.66 * S, lampY, -L.halfL + 0.004 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.8), matTaillight, false);
        tlLens.position.set(sgnX * 0.66 * S, lampY, -L.halfL - 0.014 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const matRouteSign = makeCanvasDecal('mat_cc_route_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ALPEN EXPRESS · 3200m', w * 0.5, h * 0.52, w * 0.88);
    }, { width: 512, height: 128, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true });

    for (const sgnZ of [-1, 1]) {
        const tag = sgnZ > 0 ? 'f' : 'r';
        const signBox = makeMesh(`roof_route_box_${tag}`, makeRoundedBox(0.96 * S, 0.18 * S, 0.14 * S, 0.024 * S, 2, 2.5), matTrim);
        signBox.position.set(0, L.roofTopY + 0.07 * S, sgnZ * (L.halfL - 0.16 * S));
        chassisPivot.add(signBox);
        mountSurfaceDecal(`roof_route_decal_${tag}`, signBox, matRouteSign, [0.84 * S, 0.13 * S], {
            face: sgnZ > 0 ? '+z' : '-z', surfaceOffset: 0.005 * S, parent: chassisPivot
        });
    }

    // 7. Roof Equipment (Asymmetric Solar Panel, Rescue Hatch, Wind Mast & Clearance Beacons)
    const hatch = makeMesh('roof_rescue_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.065 * S, 0.62 * S, 0.016 * S, 2, 2.5)), matSteel);
    hatch.position.set(0, L.roofTopY + 0.025 * S, L.halfL * 0.44);
    const solarFrame = makeMesh('roof_solar_frame', makeRoundedBox(0.64 * S, 0.042 * S, 0.82 * S, 0.010 * S, 1, 2.6), matDarkSteel);
    solarFrame.position.set(0.42 * S, L.roofTopY + 0.02 * S, -L.halfL * 0.40);
    const solarCell = makeMesh('roof_solar_panel', makeRoundedBox(0.58 * S, 0.018 * S, 0.76 * S, 0.006 * S, 1, 2.8), matSolar);
    solarCell.position.set(0.42 * S, L.roofTopY + 0.044 * S, -L.halfL * 0.40);
    chassisPivot.add(hatch, solarFrame, solarCell);

    // Asymmetric Weather / Anemometer Mast on roof rear-right (-X)
    const mastGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.018 * S, 0.42 * S], [0, 0.42 * S]], 8);
    const weatherMast = makeMesh('roof_weather_mast', mastGeo, matSteel);
    weatherMast.position.set(-0.56 * S, L.roofTopY - 0.01 * S, -L.halfL * 0.46);
    chassisPivot.add(weatherMast);
    mastGeo.dispose();

    const windBeacon = makeMesh('roof_mast_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matHeadlight, false);
    windBeacon.position.set(-0.56 * S, L.roofTopY + 0.43 * S, -L.halfL * 0.46);
    chassisPivot.add(windBeacon);

    // 8. Optional External Ski & Snowboard Rack (Structure Knob)
    if (hasSkiRack) {
        const rackW = 0.72 * S;
        const rackD = 0.16 * S;
        const rackBaseGeo = makeRoundedBox(rackW, 0.055 * S, rackD, 0.012 * S, 1, 2.5);
        const rackBarGeo = makeRoundedBox(rackW, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.6);
        const skiGeo = makeRoundedBox(0.088 * S, 1.38 * S, 0.022 * S, 0.008 * S, 1, 2.5);

        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'f' : 'r';
            const rZ = sgnZ * (L.halfL + rackD * 0.5 + 0.012 * S);
            const rBase = makeMesh(`ski_rack_tray_${zTag}`, rackBaseGeo, matSteel);
            rBase.position.set(0, L.floorTopY + 0.06 * S, rZ);
            const rRail = makeMesh(`ski_rack_rail_${zTag}`, rackBarGeo, matSteel);
            rRail.position.set(0, L.beltlineY - 0.04 * S, rZ + sgnZ * 0.055 * S);
            chassisPivot.add(rBase, rRail);

            for (const sgnX of [-1, 1]) {
                makeStrutBetween(`ski_rack_brace_${zTag}_${sgnX > 0 ? 'l' : 'r'}`,
                    [sgnX * (rackW * 0.44), L.beltlineY - 0.04 * S, sgnZ * (L.halfL - 0.02 * S)],
                    [sgnX * (rackW * 0.44), L.beltlineY - 0.04 * S, rZ + sgnZ * 0.055 * S],
                    0.016 * S, matDarkSteel, { parent: chassisPivot });
            }
        }
        // Asymmetric Alpine Skis & Snowboard tucked into the front rack
        const ski1 = makeMesh('alpine_ski_1', skiGeo, matSkiA);
        ski1.position.set(0.20 * S, L.floorTopY + 0.76 * S, L.halfL + 0.085 * S);
        ski1.rotation.z = -0.04;
        const ski2 = makeMesh('alpine_ski_2', skiGeo, matSkiA);
        ski2.position.set(0.08 * S, L.floorTopY + 0.76 * S, L.halfL + 0.085 * S);
        ski2.rotation.z = -0.02;
        const snowboard = makeMesh('alpine_snowboard', makeRoundedBox(0.24 * S, 1.24 * S, 0.026 * S, 0.012 * S, 2, 2.3), matSkiB);
        snowboard.position.set(-0.18 * S, L.floorTopY + 0.70 * S, L.halfL + 0.092 * S);
        snowboard.rotation.z = 0.05;
        chassisPivot.add(ski1, ski2, snowboard);

        rackBaseGeo.dispose();
        rackBarGeo.dispose();
        skiGeo.dispose();
    }

    // 9. Overhead Hanger Arm, Asymmetric Inspection Ladder & Bi-Cable Bogie Frame
    const roofBolster = markNamedPart(makeMesh('hanger_roof_bolster', bakeConvexEdgeHighlight(
        makeRoundedBox(0.76 * S, 0.14 * S, 0.96 * S, 0.028 * S, 2, 2.4)
    ), matDarkSteel));
    roofBolster.position.set(0, L.roofTopY + 0.05 * S, 0);
    chassisPivot.add(roofBolster);

    const rTube = 0.068 * S;
    for (const sgnZ of [-1, 1]) {
        const armPts = [
            [0, L.roofTopY + 0.06 * S, sgnZ * 0.34 * S],
            [0, L.roofTopY + 0.62 * S, sgnZ * 0.24 * S],
            [0, L.bogieY - 0.14 * S, sgnZ * 0.09 * S],
            [0, L.bogieY + 0.02 * S, sgnZ * 0.06 * S]
        ];
        const armMesh = markNamedPart(makeMesh(`hanger_arm_${sgnZ > 0 ? 'f' : 'r'}`, makeTaperedTube(armPts, [rTube, rTube * 0.92, rTube * 0.86, rTube * 0.82], 12, 10), matSteel));
        chassisPivot.add(armMesh);
    }

    // Horizontal hanger cross-brace & twin sway damper struts
    makeStrutBetween('hanger_cross_brace', [0, L.roofTopY + 0.64 * S, -0.24 * S], [0, L.roofTopY + 0.64 * S, 0.24 * S], 0.038 * S, matDarkSteel, { parent: chassisPivot });
    for (const sgnX of [-1, 1]) {
        makeStrutBetween(`hanger_sway_damper_${sgnX > 0 ? 'l' : 'r'}`,
            [sgnX * 0.30 * S, L.roofTopY + 0.08 * S, 0],
            [sgnX * 0.06 * S, L.roofTopY + 0.66 * S, 0],
            0.024 * S, matDarkSteel, { parent: chassisPivot });
    }

    // Asymmetric Maintenance Service Ladder along the -X side of the hanger arm
    const ladderX = -0.15 * S;
    makeStrutBetween('hanger_ladder_rail_f', [ladderX, L.roofTopY + 0.06 * S, 0.14 * S], [ladderX, L.bogieY - 0.16 * S, 0.14 * S], 0.015 * S, matDarkSteel, { parent: chassisPivot });
    makeStrutBetween('hanger_ladder_rail_r', [ladderX, L.roofTopY + 0.06 * S, -0.14 * S], [ladderX, L.bogieY - 0.16 * S, -0.14 * S], 0.015 * S, matDarkSteel, { parent: chassisPivot });
    for (let r = 0; r < 4; r++) {
        const ry = L.roofTopY + 0.26 * S + r * 0.25 * S;
        makeStrutBetween(`hanger_ladder_rung_${r + 1}`, [ladderX, ry, -0.14 * S], [ladderX, ry, 0.14 * S], 0.012 * S, matSteel, { parent: chassisPivot });
    }

    // Overhead Twin-Track Bogie Carriage Beams & Cross-Yokes
    const bogieLen = L.sheaveHalfZ * 2 + 0.56 * S;
    const bogieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, bogieLen, 0.022 * S, 2, 2.5));
    for (const sgnX of [-1, 1]) {
        const beam = markNamedPart(makeMesh(`bogie_beam_${sgnX > 0 ? 'l' : 'r'}`, bogieBeamGeo, matDarkSteel));
        beam.position.set(sgnX * L.bogieHalfW, L.bogieY, 0);
        chassisPivot.add(beam);
    }
    bogieBeamGeo.dispose();

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bogieHalfW * 2 + 0.14 * S, 0.14 * S, 0.18 * S, 0.020 * S, 2, 2.5));
    for (const [tag, zPos] of [['f', L.sheaveHalfZ], ['m', 0], ['r', -L.sheaveHalfZ]]) {
        const yoke = makeMesh(`bogie_yoke_${tag}`, yokeGeo, matSteel);
        yoke.position.set(0, L.bogieY - 0.02 * S, zPos);
        chassisPivot.add(yoke);
    }
    yokeGeo.dispose();

    // 10. Four Articulated Overhead Grooved Pulley Sheaves (wheel_fl/fr/rl/rr_pivot)
    const halfSW = L.sheaveW * 0.5;
    const sheaveGeo = makeLatheProfile([
        [0, -halfSW],
        [L.rSheave, -halfSW],
        [L.rSheave, -halfSW * 0.55],
        [L.rSheave * 0.80, -halfSW * 0.28],
        [L.rSheave * 0.80, halfSW * 0.28],
        [L.rSheave, halfSW * 0.55],
        [L.rSheave, halfSW],
        [0, halfSW]
    ], 18);
    sheaveGeo.rotateZ(Math.PI * 0.5);

    const linerGeo = makeLatheProfile([
        [L.rSheave * 0.78, -halfSW * 0.30],
        [L.rSheave * 0.86, -halfSW * 0.24],
        [L.rSheave * 0.86, halfSW * 0.24],
        [L.rSheave * 0.78, halfSW * 0.30]
    ], 16);
    linerGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, -halfSW - 0.025 * S],
        [L.rSheave * 0.34, -halfSW - 0.025 * S],
        [L.rSheave * 0.34, halfSW + 0.025 * S],
        [0, halfSW + 0.025 * S]
    ], 12);
    hubCapGeo.rotateZ(Math.PI * 0.5);

    for (const [axleTag, zPos] of [['f', L.sheaveHalfZ], ['r', -L.sheaveHalfZ]]) {
        makeStrutBetween(`bogie_axle_shaft_${axleTag}`, [-L.bogieHalfW - 0.08 * S, L.sheaveY, zPos], [L.bogieHalfW + 0.08 * S, L.sheaveY, zPos], 0.032 * S, matDarkSteel, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.bogieHalfW, L.sheaveY, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            wPivot.add(makeMesh(`sheave_wheel_${axleTag}${side}`, sheaveGeo, matSheave));
            wPivot.add(makeMesh(`sheave_liner_${axleTag}${side}`, linerGeo, matSheaveLiner));
            wPivot.add(makeMesh(`sheave_hub_${axleTag}${side}`, hubCapGeo, matDarkSteel));
        }
    }
    sheaveGeo.dispose();
    linerGeo.dispose();
    hubCapGeo.dispose();

    // Sockets: Operator seat + 4 Passenger seats
    const seatZFront = L.halfL - L.wallT - 0.26 * S;
    const seatZRear = -L.halfL + L.wallT + 0.26 * S;
    addSocket('driver_seat', chassisPivot, [0.42 * S, L.seatY + 0.06 * S, seatZFront], [0, Math.PI, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [-0.42 * S, L.seatY + 0.06 * S, seatZFront], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [0.42 * S, L.seatY + 0.06 * S, seatZRear], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_3', chassisPivot, [0, L.seatY + 0.06 * S, seatZRear], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_4', chassisPivot, [-0.42 * S, L.seatY + 0.06 * S, seatZRear], [0, 0, 0], { accepts: ['character_rider'] });

    // Analytical Physics Colliders
    addAutoCollider([floorSlab, frontBulkhead, rearBulkhead, roofCap], {
        name: 'col_cabin_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle'
    });
    addCollider({
        name: 'col_hanger_bogie', type: 'box', parentNode: chassisPivot,
        center: [0, (L.roofTopY + L.sheaveY + L.rSheave) * 0.5, 0],
        halfExtents: [L.bogieHalfW + 0.12 * S, (L.sheaveY + L.rSheave - L.roofTopY) * 0.5, L.sheaveHalfZ + L.rSheave + 0.10 * S],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rSheave.toFixed(4)),
            wheelbase: Number((L.sheaveHalfZ * 2).toFixed(4))
        }
    });
}