// Asset: rescue_helicopter | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'rescue_helicopter',
    name: 'Rescue Helicopter',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_doors', 'rescue_winch', 'spinning_rotors'],
    sceneTags: ['aircraft', 'helicopter', 'rescue', 'emergency', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coast_guard_red', options: ['coast_guard_red', 'alpine_amber', 'medical_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorSpan: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasRescueWinch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coast Guard SAR', values: { colorway: 'coast_guard_red', accentColor: '', rotorSpan: 5.6, hasRescueWinch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Medevac', values: { colorway: 'medical_white', accentColor: '', rotorSpan: 4.8, hasRescueWinch: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy SAR Open', values: { colorway: 'coast_guard_red', accentColor: '', rotorSpan: 6.4, hasRescueWinch: true, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Alpine Search', values: { colorway: 'alpine_amber', accentColor: '#00E5FF', rotorSpan: 6.0, hasRescueWinch: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Air Ambulance Open', values: { colorway: 'medical_white', accentColor: '#FF9E2C', rotorSpan: 5.2, hasRescueWinch: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['fire_rescue_truck', 'helipad_landing_zone', 'paramedic_responder', 'emergency_medical_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, makeFuselageCockpitSection,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coast_guard_red', 'alpine_amber', 'medical_white'], 'coast_guard_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorSpan = clamp(options.rotorSpan, 4.8, 6.4, 5.6);
    const hasRescueWinch = options.hasRescueWinch !== undefined ? Boolean(options.hasRescueWinch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorSpan, hasRescueWinch, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coast_guard_red: { body: '#D63838', secondary: '#EEF5FB', trim: '#28303B', blade: '#2F3640', tip: '#FFBE0B', light: '#FFF3D6', beacon: '#FF3B30' },
        alpine_amber: { body: '#E8921F', secondary: '#242A33', trim: '#1F242D', blade: '#2A303A', tip: '#EEF5FB', light: '#00E5FF', beacon: '#FF3B30' },
        medical_white: { body: '#EEF5FB', secondary: '#C93B4B', trim: '#2B333E', blade: '#313844', tip: '#FF9E2C', light: '#E6F8FF', beacon: '#FF2A3C' }
    };
    const pal = PALETTES[colorway] || PALETTES.coast_guard_red;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        rSkidTube: 0.055 * S,
        skidY: 0.055 * S,
        skidHalfW: 1.04 * S,
        skidFrontZ: 1.88 * S,
        skidRearZ: -1.32 * S,
        bellyY: 0.62 * S,
        cabinFloorY: 0.74 * S,
        beltlineY: 1.32 * S,
        cabinRoofY: 2.18 * S,
        cowlingTopY: 2.62 * S,
        rotorHubY: 3.04 * S,
        rotorZ: 0.08 * S,
        cabinHalfW: 0.94 * S,
        noseTipZ: 2.48 * S,
        windshieldBotZ: 1.86 * S,
        windshieldTopZ: 1.04 * S,
        cabinRearZ: -1.36 * S,
        doorFrontZ: 0.46 * S,
        doorRearZ: -0.76 * S,
        doorSlideMax: 0.90 * S,
        tailEndZ: -4.48 * S,
        tailBoomY: 1.66 * S,
        tailRotorX: 0.24 * S,
        tailRotorY: 2.34 * S,
        tailRotorZ: -4.34 * S,
        rMainRotor: rotorSpan * 0.5 * S,
        rTailRotor: 0.56 * S,
        rMast: 0.085 * S,
        rWinchDrum: 0.11 * S,
        flirY: 0.52 * S,
        flirZ: 2.02 * S,
        winchDropMax: 0.72 * S,
        hasRescueWinch
    });

    const matBody = makeMat('mat_heli_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24,
        metalness: 0.14, hdrClearcoat: 0.78, microKind: 'panel_lines'
    });
    const matSecondary = makeMat('mat_heli_secondary', 'primary_surface', {
        color: pal.secondary, roughness: 0.28, metalness: 0.10, hdrClearcoat: 0.65
    });
    const matTrim = makeMat('mat_heli_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matInterior = makeMat('mat_heli_interior', 'secondary_trim', {
        color: '#343C48', roughness: 0.82, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_heli_metal', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_heli_dark_metal', 'metal_hardware', {
        color: '#3F4752', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matBlade = makeMat('mat_heli_blade', 'secondary_trim', {
        color: pal.blade, roughness: 0.48, metalness: 0.16, microKind: 'carbon_weave', aoAxis: 'radial_y'
    });
    const matTip = makeMat('mat_heli_tip', 'cloth_accent', {
        color: pal.tip, roughness: 0.42, metalness: 0.06, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_heli_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matSearchlight = makeMat('mat_heli_searchlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.7 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.7, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_heli_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.05,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_heli_nav_green', 'emissive_core', {
        color: '#2EE66B', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matCabinLight = makeMat('mat_heli_cabin_light', 'emissive_core', {
        color: '#FFF2CC', roughness: 0.20, metalness: 0.02,
        emissive: '#FFF2CC', emissiveIntensity: nightMode ? 1.15 : 0.15,
        dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.15,
        nightEmissive: '#FFF2CC', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const decalDoorMat = makeCanvasDecal('decal_heli_door_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(0, h * 0.62, w, h * 0.22);
        ctx.fillStyle = '#FFBE0B';
        ctx.fillRect(0, h * 0.84, w, h * 0.07);
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.22, h * 0.34, h * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(w * 0.185, h * 0.20, w * 0.07, h * 0.28);
        ctx.fillRect(w * 0.125, h * 0.295, w * 0.19, h * 0.09);
        ctx.fillStyle = '#1E242E';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESCUE', w * 0.38, h * 0.35, w * 0.56);
        ctx.fillStyle = '#C93B4B';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SAR-07  EMERGENCY', w * 0.5, h * 0.73, w * 0.90);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.06, transparent: true });

    const decalTailMat = makeCanvasDecal('decal_heli_tail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(w * 0.04, h * 0.16, w * 0.92, h * 0.68);
        ctx.strokeStyle = '#1E242E';
        ctx.lineWidth = 10;
        ctx.strokeRect(w * 0.04, h * 0.16, w * 0.92, h * 0.68);
        ctx.fillStyle = '#1E242E';
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SAR-07', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.05, transparent: true });

    const decalAvionicsMat = makeCanvasDecal('decal_heli_avionics', (ctx, w, h) => {
        ctx.fillStyle = '#0D1720';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w * 0.44, h - 36);
        ctx.strokeRect(w * 0.52, 18, w * 0.44, h - 36);
        ctx.fillStyle = '#144B6E';
        ctx.fillRect(26, 26, w * 0.44 - 16, (h - 52) * 0.52);
        ctx.fillStyle = '#523A24';
        ctx.fillRect(26, 26 + (h - 52) * 0.52, w * 0.44 - 16, (h - 52) * 0.48);
        ctx.strokeStyle = '#2EE66B';
        ctx.beginPath();
        ctx.arc(w * 0.74, h * 0.5, h * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ALT 420M', w * 0.26, h * 0.82, w * 0.38);
        ctx.fillText('SAR RADAR', w * 0.74, h * 0.86, w * 0.38);
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.05, transparent: false,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coast_guard_red;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_heli_body) matByName.mat_heli_body.color.set(p.body);
        if (matByName.mat_heli_secondary) matByName.mat_heli_secondary.color.set(p.secondary);
        if (matByName.mat_heli_blade) matByName.mat_heli_blade.color.set(p.blade);
        if (matByName.mat_heli_tip) matByName.mat_heli_tip.color.set(p.tip);
        if (matByName.mat_heli_searchlight) {
            matByName.mat_heli_searchlight.color.set(lx);
            setDayEmissive(matByName.mat_heli_searchlight, lx, 0.35);
            setNightEmissive(matByName.mat_heli_searchlight, lx, 1.7);
        }
        if (matByName.mat_heli_beacon) {
            matByName.mat_heli_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_heli_beacon, p.beacon, 0.35);
            setNightEmissive(matByName.mat_heli_beacon, p.beacon, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-15, 15] }
    }));

    // 1. Primary Sculpted Lower Fuselage Tub + Aerodynamic Nose Cone
    const sRearBulk = makeFuselageCockpitSection(L.cabinHalfW * 0.84, L.beltlineY, L.beltlineY, L.bellyY + 0.10 * S, L.cabinHalfW * 0.72, { closed: true, crownY: L.beltlineY + 0.04 * S });
    const sCabinOpen = makeFuselageCockpitSection(L.cabinHalfW, L.beltlineY, L.cabinFloorY, L.bellyY, L.cabinHalfW - 0.11 * S, { chineY: L.bellyY + 0.24 * S, bellyWidthRatio: 0.76 });
    const sCockpitFront = makeFuselageCockpitSection(L.cabinHalfW * 0.90, L.beltlineY - 0.04 * S, L.cabinFloorY + 0.06 * S, L.bellyY + 0.04 * S, L.cabinHalfW * 0.76, { chineY: L.bellyY + 0.22 * S, bellyWidthRatio: 0.72 });
    const sNoseBulk = makeFuselageCockpitSection(L.cabinHalfW * 0.78, L.beltlineY - 0.08 * S, L.beltlineY - 0.08 * S, L.bellyY + 0.08 * S, L.cabinHalfW * 0.56, { closed: true, crownY: L.beltlineY - 0.02 * S });
    const sNoseMid = makeFuselageCockpitSection(L.cabinHalfW * 0.54, L.beltlineY - 0.22 * S, L.beltlineY - 0.22 * S, L.bellyY + 0.16 * S, L.cabinHalfW * 0.34, { closed: true, crownY: L.beltlineY - 0.18 * S });
    const sNoseTip = makeFuselageCockpitSection(L.cabinHalfW * 0.18, L.bellyY + 0.38 * S, L.bellyY + 0.38 * S, L.bellyY + 0.26 * S, L.cabinHalfW * 0.10, { closed: true, crownY: L.bellyY + 0.40 * S });

    const lowerHullPts = [
        [0, 0, L.cabinRearZ],
        [0, 0, L.cabinRearZ + 0.14 * S],
        [0, 0, L.doorRearZ],
        [0, 0, L.doorFrontZ],
        [0, 0, L.windshieldBotZ - 0.12 * S],
        [0, 0, L.windshieldBotZ],
        [0, 0, L.noseTipZ - 0.28 * S],
        [0, 0, L.noseTipZ]
    ];
    const lowerHullGeo = makeLoftSurface(lowerHullPts, [
        { t: 0.0, profile: sRearBulk },
        { t: 0.08, profile: sCabinOpen },
        { t: 0.24, profile: sCabinOpen },
        { t: 0.56, profile: sCabinOpen },
        { t: 0.74, profile: sCockpitFront },
        { t: 0.80, profile: sNoseBulk },
        { t: 0.92, profile: sNoseMid },
        { t: 1.0, profile: sNoseTip }
    ], { tubularSeg: 26, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    fuselagePivot.add(markNamedPart(makeMesh('fuselage_lower_hull', lowerHullGeo, matBody)));
    lowerHullGeo.dispose();

    // Nose anti-glare radome cap & twin chin landing lights
    const radomeCap = makeMesh('nose_radome_cap', makeRoundedBox(L.cabinHalfW * 0.92, 0.22 * S, 0.44 * S, 0.08 * S, 2, 2.3), matTrim);
    radomeCap.position.set(0, L.bellyY + 0.38 * S, L.noseTipZ - 0.20 * S);
    radomeCap.rotation.x = 0.24;
    fuselagePivot.add(radomeCap);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lBezel = makeMesh(`nose_light_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.12 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.008 * S), matTrim);
        lBezel.position.set(sgn * 0.32 * S, L.bellyY + 0.26 * S, L.noseTipZ - 0.18 * S);
        lBezel.rotation.y = sgn * 0.28;
        const lLens = makeMesh(`nose_light_lens_${tag}`, makeRoundedBox(0.18 * S, 0.072 * S, 0.025 * S, 0.008 * S, 1, 2.6), matSearchlight, false);
        lLens.position.set(sgn * 0.33 * S, L.bellyY + 0.26 * S, L.noseTipZ - 0.15 * S);
        lLens.rotation.y = sgn * 0.28;
        fuselagePivot.add(lBezel, lLens);
    }

    // 2. Upper Cabin Roof, Rear Bulkhead & Panoramic Glazed Cockpit
    const rearBulkhead = makeMesh('cabin_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.88, L.cabinRoofY - L.beltlineY + 0.08 * S, 0.56 * S, 0.09 * S, 2, 2.4)), matBody);
    rearBulkhead.position.set(0, (L.beltlineY + L.cabinRoofY) * 0.5, L.cabinRearZ + 0.28 * S);
    const cabinRoof = makeMesh('cabin_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.84, 0.16 * S, L.windshieldTopZ - L.cabinRearZ + 0.08 * S, 0.06 * S, 2, 2.4)), matSecondary);
    cabinRoof.position.set(0, L.cabinRoofY, (L.windshieldTopZ + L.cabinRearZ) * 0.5);
    fuselagePivot.add(markNamedPart(rearBulkhead), markNamedPart(cabinRoof));

    const domeLight = makeMesh('cabin_dome_light', makeRoundedBox(0.48 * S, 0.035 * S, 0.72 * S, 0.01 * S, 1, 2.5), matCabinLight, false);
    domeLight.position.set(0, L.cabinRoofY - 0.085 * S, -0.10 * S);
    fuselagePivot.add(domeLight);

    // Cockpit structural pillars (A-pillars, center mullion, B-pillars, C-pillars)
    const centerMullion = makeMesh('cockpit_center_mullion', makeTaperedTube([[0, L.beltlineY - 0.06 * S, L.windshieldBotZ - 0.02 * S], [0, L.cabinRoofY - 0.02 * S, L.windshieldTopZ + 0.02 * S]], 0.032 * S, 8, 8), matTrim);
    fuselagePivot.add(centerMullion);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const aPillar = makeMesh(`cockpit_apillar_${tag}`, makeTaperedTube([
            [sgn * L.cabinHalfW * 0.84, L.beltlineY - 0.04 * S, L.windshieldBotZ - 0.10 * S],
            [sgn * L.cabinHalfW * 0.88, L.beltlineY + 0.42 * S, (L.windshieldBotZ + L.windshieldTopZ) * 0.5],
            [sgn * L.cabinHalfW * 0.82, L.cabinRoofY - 0.02 * S, L.windshieldTopZ + 0.02 * S]
        ], 0.042 * S, 10, 8), matBody);
        const bPillar = makeMesh(`cabin_bpillar_${tag}`, makeTaperedTube([
            [sgn * (L.cabinHalfW - 0.04 * S), L.beltlineY - 0.05 * S, L.doorFrontZ + 0.04 * S],
            [sgn * (L.cabinHalfW - 0.05 * S), L.cabinRoofY - 0.02 * S, L.doorFrontZ + 0.02 * S]
        ], 0.046 * S, 6, 8), matBody);
        const cPillar = makeMesh(`cabin_cpillar_${tag}`, makeTaperedTube([
            [sgn * (L.cabinHalfW - 0.04 * S), L.beltlineY - 0.05 * S, L.doorRearZ - 0.04 * S],
            [sgn * (L.cabinHalfW - 0.05 * S), L.cabinRoofY - 0.02 * S, L.doorRearZ - 0.04 * S]
        ], 0.048 * S, 6, 8), matBody);
        fuselagePivot.add(aPillar, bPillar, cPillar);

        // Panoramic windshield left/right curved panes
        const wsDz = L.windshieldBotZ - L.windshieldTopZ;
        const wsDy = L.cabinRoofY - L.beltlineY;
        const wsLen = Math.hypot(wsDz, wsDy);
        const wsTilt = Math.atan2(wsDz, wsDy);
        const wsPane = makeMesh(`cockpit_windshield_${tag}`, makeRoundedBox(L.cabinHalfW * 0.84, wsLen * 0.96, 0.028 * S, 0.01 * S, 1, 2.5), matGlass, false);
        wsPane.position.set(sgn * L.cabinHalfW * 0.42, (L.beltlineY + L.cabinRoofY) * 0.5 + 0.01 * S, (L.windshieldBotZ + L.windshieldTopZ) * 0.5 - 0.01 * S);
        wsPane.rotation.set(-wsTilt, sgn * 0.14, 0);
        // Side cockpit window
        const sideWinW = L.windshieldBotZ - L.doorFrontZ - 0.24 * S;
        const sideWin = makeMesh(`cockpit_side_glass_${tag}`, makeRoundedBox(0.026 * S, (L.cabinRoofY - L.beltlineY) * 0.84, sideWinW, 0.01 * S, 1, 2.5), matGlass, false);
        sideWin.position.set(sgn * (L.cabinHalfW - 0.05 * S), (L.beltlineY + L.cabinRoofY) * 0.5, (L.windshieldTopZ + L.doorFrontZ) * 0.5 + 0.06 * S);
        fuselagePivot.add(wsPane, sideWin);
    }

    // 3. Detailed Cockpit & Rescue Cabin Interior
    const dashHousing = makeMesh('cockpit_dash_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinHalfW * 1.44, 0.34 * S, 0.42 * S, 0.04 * S, 2, 2.5)), matInterior);
    dashHousing.position.set(0, L.cabinFloorY + 0.44 * S, L.windshieldBotZ - 0.36 * S);
    const dashScreen = mountSurfaceDecal('cockpit_avionics_mfd', dashHousing, decalAvionicsMat, [L.cabinHalfW * 1.16, 0.22 * S], { face: '-z', surfaceOffset: 0.005 });
    fuselagePivot.add(dashHousing);
    if (dashScreen) dashScreen.renderOrder = 2;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatPan = makeMesh(`pilot_seat_pan_${tag}`, makeRoundedBox(0.44 * S, 0.10 * S, 0.44 * S, 0.03 * S, 2, 2.4), matInterior);
        seatPan.position.set(sgn * 0.38 * S, L.cabinFloorY + 0.22 * S, 0.96 * S);
        const seatBack = makeMesh(`pilot_seat_back_${tag}`, makeRoundedBox(0.42 * S, 0.62 * S, 0.10 * S, 0.03 * S, 2, 2.4), matInterior);
        seatBack.position.set(sgn * 0.38 * S, L.cabinFloorY + 0.54 * S, 0.74 * S);
        seatBack.rotation.x = -0.14;
        const cyclic = makeMesh(`pilot_cyclic_${tag}`, makeTaperedTube([[sgn * 0.38 * S, L.cabinFloorY + 0.04 * S, 1.24 * S], [sgn * 0.38 * S, L.cabinFloorY + 0.44 * S, 1.16 * S]], 0.022 * S, 6, 8), matDarkMetal);
        fuselagePivot.add(seatPan, seatBack, cyclic);
    }

    // Aft Rescue Stretcher & Medical Bench inside openable cabin
    const stretcherFrame = makeMesh('rescue_stretcher_frame', makeRoundedBox(0.56 * S, 0.08 * S, 1.32 * S, 0.025 * S, 2, 2.5), matMetal);
    stretcherFrame.position.set(-0.24 * S, L.cabinFloorY + 0.22 * S, -0.18 * S);
    const stretcherPad = makeMesh('rescue_stretcher_pad', makeRoundedBox(0.50 * S, 0.09 * S, 1.22 * S, 0.03 * S, 2, 2.4), matSecondary);
    stretcherPad.position.set(-0.24 * S, L.cabinFloorY + 0.30 * S, -0.18 * S);
    const medicBench = makeMesh('cabin_medic_bench', makeRoundedBox(0.36 * S, 0.32 * S, 1.12 * S, 0.03 * S, 2, 2.4), matInterior);
    medicBench.position.set(0.56 * S, L.cabinFloorY + 0.18 * S, -0.18 * S);
    fuselagePivot.add(stretcherFrame, stretcherPad, medicBench);

    // 4. Twin-Turbine Upper Engine Cowling, Intakes & Exhaust Nozzles
    const cowlPts = [
        [0, L.cabinRoofY - 0.02 * S, L.cabinRearZ - 0.12 * S],
        [0, L.cabinRoofY - 0.02 * S, -0.82 * S],
        [0, L.cabinRoofY - 0.02 * S, 0.10 * S],
        [0, L.cabinRoofY - 0.02 * S, 0.86 * S]
    ];
    const cowlGeo = makeLoftSurface(cowlPts, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.32 * S },
        { t: 0.28, profile: 'd_trim', scaleX: 0.44 * S, scaleY: 0.56 * S },
        { t: 0.72, profile: 'd_trim', scaleX: 0.46 * S, scaleY: 0.54 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.36 * S }
    ], { tubularSeg: 18, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });
    fuselagePivot.add(markNamedPart(makeMesh('turbine_engine_cowling', cowlGeo, matBody)));
    cowlGeo.dispose();

    const exhaustNozzleGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.12 * S, 0.06 * S], [0.105 * S, 0.28 * S], [0.08 * S, 0.28 * S], [0, 0.24 * S]
    ], 12);
    exhaustNozzleGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intake = makeMesh(`turbine_intake_${tag}`, makeRecessedPanel(0.24 * S, 0.20 * S, 0.14 * S, 0.024 * S, 0.06 * S, 0.01 * S, { upAxis: '+z' }), matTrim);
        intake.position.set(sgn * 0.26 * S, L.cabinRoofY + 0.18 * S, 0.78 * S);
        const exhaust = makeMesh(`turbine_exhaust_${tag}`, exhaustNozzleGeo, matDarkMetal);
        exhaust.position.set(sgn * 0.24 * S, L.cabinRoofY + 0.18 * S, L.cabinRearZ - 0.04 * S);
        exhaust.rotation.y = sgn * 0.18;
        fuselagePivot.add(intake, exhaust);
    }
    exhaustNozzleGeo.dispose();

    // 5. Articulated Sliding Rescue Doors (Prismatic Slide along -Z)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const doorW = L.doorFrontZ - L.doorRearZ + 0.06 * S;
        const doorMidZ = (L.doorFrontZ + L.doorRearZ) * 0.5;
        const doorH = L.cabinRoofY - L.cabinFloorY - 0.06 * S;
        const doorMidY = (L.cabinRoofY + L.cabinFloorY) * 0.5;

        // Upper & lower door guide tracks mounted on fuselage
        const railZ = (L.doorFrontZ + (L.doorRearZ - L.doorSlideMax)) * 0.5;
        const railLen = doorW + L.doorSlideMax + 0.12 * S;
        const topRail = makeMesh(`door_rail_top_${side}`, makeRoundedBox(0.048 * S, 0.052 * S, railLen, 0.01 * S, 1, 2.5), matDarkMetal);
        topRail.position.set(sgn * (L.cabinHalfW + 0.012 * S), L.cabinRoofY - 0.04 * S, railZ);
        const botRail = makeMesh(`door_rail_bot_${side}`, makeRoundedBox(0.048 * S, 0.048 * S, railLen, 0.01 * S, 1, 2.5), matDarkMetal);
        botRail.position.set(sgn * (L.cabinHalfW + 0.012 * S), L.cabinFloorY + 0.06 * S, railZ);
        fuselagePivot.add(topRail, botRail);

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, fuselagePivot, [sgn * (L.cabinHalfW + 0.028 * S), doorMidY, doorMidZ], {
            role: 'sliding_door', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.doorSlideMax, 0] }, defaultOpenRatio: openAmount
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, 0, 0], pos: [0, 0, -openAmount * L.doorSlideMax] });

        const lowerH = doorH * 0.48;
        const upperH = doorH * 0.52;
        const lowerPanel = makeMesh(`door_lower_panel_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, lowerH, doorW, 0.018 * S, 2, 2.5)), matBody);
        lowerPanel.position.set(0, -doorH * 0.5 + lowerH * 0.5, 0);
        const topBar = makeMesh(`door_top_frame_${side}`, makeRoundedBox(0.062 * S, 0.095 * S, doorW, 0.014 * S, 1, 2.5), matBody);
        topBar.position.set(0, doorH * 0.5 - 0.048 * S, 0);
        const foreStile = makeMesh(`door_fore_stile_${side}`, makeRoundedBox(0.062 * S, upperH, 0.11 * S, 0.014 * S, 1, 2.5), matBody);
        foreStile.position.set(0, doorH * 0.5 - upperH * 0.5, doorW * 0.5 - 0.055 * S);
        const aftStile = makeMesh(`door_aft_stile_${side}`, makeRoundedBox(0.062 * S, upperH, 0.11 * S, 0.014 * S, 1, 2.5), matBody);
        aftStile.position.set(0, doorH * 0.5 - upperH * 0.5, -doorW * 0.5 + 0.055 * S);
        const doorGlass = makeMesh(`door_window_${side}`, makeRoundedBox(0.024 * S, upperH - 0.12 * S, doorW - 0.22 * S, 0.008 * S, 1, 2.5), matGlass, false);
        doorGlass.position.set(0, doorH * 0.5 - upperH * 0.5 - 0.02 * S, 0);
        const doorHandle = makeMesh(`door_handle_${side}`, makeRoundedBox(0.042 * S, 0.045 * S, 0.18 * S, 0.012 * S, 1, 2.5), matMetal);
        doorHandle.position.set(sgn * 0.042 * S, -0.02 * S, doorW * 0.34);

        doorHost.add(lowerPanel, topBar, foreStile, aftStile, doorGlass, doorHandle);
        mountSurfaceDecal(`door_livery_${side}`, lowerPanel, decalDoorMat, [doorW * 0.88, lowerH * 0.82], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, parent: doorHost
        });
    }

    // 6. Tapered Tail Boom, Horizontal Stabilizers, Swept Vertical Fin & Tail Rotor
    const tailPts = [
        [0, L.tailBoomY - 0.08 * S, L.cabinRearZ + 0.28 * S],
        [0, L.tailBoomY, -2.55 * S],
        [0, L.tailBoomY + 0.06 * S, L.tailEndZ]
    ];
    const tailBoomGeo = makeLoftSurface(tailPts, [
        { t: 0.0, profile: 'circle', scaleX: 0.36 * S, scaleY: 0.42 * S },
        { t: 0.48, profile: 'circle', scaleX: 0.22 * S, scaleY: 0.26 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.14 * S, scaleY: 0.16 * S }
    ], { tubularSeg: 18, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const tailBoomMesh = markNamedPart(makeMesh('tail_boom', tailBoomGeo, matBody));
    tailBoomGeo.dispose();
    fuselagePivot.add(tailBoomMesh);

    const driveShaftFairing = makeMesh('tail_driveshaft_fairing', makeTaperedTube([
        [0, L.cabinRoofY + 0.06 * S, L.cabinRearZ],
        [0, L.tailBoomY + 0.24 * S, -2.55 * S],
        [0, L.tailBoomY + 0.20 * S, L.tailEndZ + 0.12 * S]
    ], [0.12 * S, 0.08 * S, 0.065 * S], 14, 10, { profile: 'd_trim', normalHint: [0, 1, 0] }), matSecondary);
    fuselagePivot.add(driveShaftFairing);

    // Tail boom code decals (left & right sides)
    const tailBadgeBase = makeMesh('tail_code_plate', makeRoundedBox(0.36 * S, 0.24 * S, 0.72 * S, 0.04 * S, 2, 2.5), matBody);
    tailBadgeBase.position.set(0, L.tailBoomY + 0.01 * S, -2.72 * S);
    fuselagePivot.add(tailBadgeBase);
    for (const sgn of [-1, 1]) {
        mountSurfaceDecal(`tail_code_decal_${sgn > 0 ? 'l' : 'r'}`, tailBadgeBase, decalTailMat, [0.64 * S, 0.20 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, parent: fuselagePivot
        });
    }

    // Horizontal Stabilizers + Endplate Winglets + Navigation Lights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stabGeo = makeLoftSurface([
            [sgn * 0.12 * S, L.tailBoomY + 0.02 * S, -3.48 * S],
            [sgn * 0.96 * S, L.tailBoomY + 0.02 * S, -3.62 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.075 * S, chord: 0.44 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.045 * S, chord: 0.28 * S }
        ], { tubularSeg: 8, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
        const stabMesh = makeMesh(`tail_stabilizer_${tag}`, stabGeo, matSecondary);
        stabGeo.dispose();
        const winglet = makeMesh(`tail_winglet_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.34 * S, 0.32 * S, 0.014 * S, 2, 2.5)), matBody);
        winglet.position.set(sgn * 0.96 * S, L.tailBoomY + 0.04 * S, -3.62 * S);
        const navLight = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.052 * S, 0.068 * S, 0.082 * S, 0.02 * S, 1, 2.5), sgn > 0 ? matBeacon : matNavGreen, false);
        navLight.position.set(sgn * 1.00 * S, L.tailBoomY + 0.04 * S, -3.50 * S);
        fuselagePivot.add(stabMesh, winglet, navLight);
    }

    // Swept Vertical Tail Fin + Ventral Tail Skid
    const vFinGeo = makeLoftSurface([
        [0, L.tailBoomY - 0.02 * S, L.tailEndZ + 0.38 * S],
        [0, L.tailRotorY + 0.32 * S, L.tailEndZ - 0.16 * S]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.18 * S, chord: 0.78 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.48 * S }
    ], { tubularSeg: 10, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    fuselagePivot.add(markNamedPart(makeMesh('vertical_tail_fin', vFinGeo, matBody)));
    vFinGeo.dispose();

    const tailBeacon = makeMesh('tail_strobe_beacon', makeRoundedBox(0.08 * S, 0.09 * S, 0.11 * S, 0.03 * S, 1, 2.4), matBeacon, false);
    tailBeacon.position.set(0, L.tailRotorY + 0.35 * S, L.tailEndZ - 0.16 * S);
    const tailSkid = makeMesh('ventral_tail_skid', makeTaperedTube([
        [0, L.tailBoomY - 0.08 * S, L.tailEndZ + 0.42 * S],
        [0, L.tailBoomY - 0.56 * S, L.tailEndZ + 0.24 * S],
        [0, L.tailBoomY - 0.60 * S, L.tailEndZ - 0.02 * S]
    ], 0.028 * S, 10, 8), matDarkMetal);
    fuselagePivot.add(tailBeacon, tailSkid);

    // Tail Rotor Gearbox & 4-Blade Anti-Torque Tail Rotor (Centered at [0,0,0] on rotor_tail_pivot)
    makeStrutBetween('tail_gearbox_shaft', [0, L.tailRotorY, L.tailRotorZ], [L.tailRotorX, L.tailRotorY, L.tailRotorZ], 0.055 * S, matDarkMetal, { embed: 0.03 * S, parent: fuselagePivot });
    const tailRotorPivot = markNamedPart(mountPivotAtLocal('rotor_tail_pivot', fuselagePivot, [L.tailRotorX, L.tailRotorY, L.tailRotorZ], {
        role: 'tail_rotor', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 420, spinAxis: 'x' }
    }));
    const tailSpinnerGeo = makeLatheProfile([[0, -0.05 * S], [0.085 * S, -0.05 * S], [0.082 * S, 0.04 * S], [0.04 * S, 0.09 * S], [0, 0.10 * S]], 12);
    tailSpinnerGeo.rotateZ(-Math.PI * 0.5);
    tailRotorPivot.add(makeMesh('tail_rotor_spinner', tailSpinnerGeo, matMetal));
    tailSpinnerGeo.dispose();

    const tailBladeGeo = makeRoundedBox(0.026 * S, L.rTailRotor - 0.08 * S, 0.095 * S, 0.008 * S, 1, 2.5);
    const tailTipGeo = makeRoundedBox(0.028 * S, 0.11 * S, 0.098 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const armGrp = new THREE.Group();
        armGrp.rotation.x = ang;
        const tb = makeMesh(`tail_blade_${i + 1}`, tailBladeGeo, matBlade);
        tb.position.set(0.02 * S, (L.rTailRotor + 0.06 * S) * 0.5, 0);
        const tt = makeMesh(`tail_blade_tip_${i + 1}`, tailTipGeo, matTip);
        tt.position.set(0.02 * S, L.rTailRotor - 0.03 * S, 0);
        armGrp.add(tb, tt);
        tailRotorPivot.add(armGrp);
    }
    tailBladeGeo.dispose();
    tailTipGeo.dispose();

    // 7. Main Rotor Mast & 4-Blade Articulated Main Rotor (Centered at [0,0,0] on rotor_main_pivot)
    const mastCollarGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.18 * S, 0.14 * S], [0.12 * S, 0.24 * S], [0, 0.24 * S]], 14);
    const mastCollar = makeMesh('main_mast_collar', mastCollarGeo, matDarkMetal);
    mastCollar.position.set(0, L.cowlingTopY - 0.08 * S, L.rotorZ);
    fuselagePivot.add(mastCollar);
    mastCollarGeo.dispose();

    const mainRotorPivot = markNamedPart(mountPivotAtLocal('rotor_main_pivot', fuselagePivot, [0, L.rotorHubY, L.rotorZ], {
        role: 'main_rotor', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'y' }
    }));
    const mastShaftGeo = makeLatheProfile([
        [0, -0.52 * S], [L.rMast, -0.52 * S], [L.rMast, -0.06 * S],
        [0.19 * S, -0.04 * S], [0.21 * S, 0.04 * S], [0.16 * S, 0.12 * S], [0, 0.14 * S]
    ], 14);
    mainRotorPivot.add(makeMesh('main_rotor_hub', mastShaftGeo, matDarkMetal));
    mastShaftGeo.dispose();

    const swashGeo = makeLatheProfile([[0, -0.26 * S], [0.17 * S, -0.26 * S], [0.17 * S, -0.20 * S], [0, -0.20 * S]], 14);
    mainRotorPivot.add(makeMesh('main_rotor_swashplate', swashGeo, matMetal));
    swashGeo.dispose();

    const mainBladeGeo = makeLoftSurface([
        [0.24 * S, 0.0, 0],
        [L.rMainRotor - 0.28 * S, -0.04 * S, 0]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.046 * S, chord: 0.22 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.034 * S, chord: 0.19 * S }
    ], { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    const mainTipGeo = makeLoftSurface([
        [L.rMainRotor - 0.30 * S, -0.04 * S, 0],
        [L.rMainRotor, -0.05 * S, 0]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.194 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.026 * S, chord: 0.15 * S }
    ], { tubularSeg: 4, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const bGrp = new THREE.Group();
        bGrp.rotation.y = ang;
        const cuff = makeMesh(`main_blade_cuff_${i + 1}`, makeRoundedBox(0.24 * S, 0.075 * S, 0.12 * S, 0.018 * S, 1, 2.5), matMetal);
        cuff.position.set(0.18 * S, 0.0, 0);
        const blade = makeMesh(`main_blade_${i + 1}`, mainBladeGeo, matBlade);
        const tip = makeMesh(`main_blade_tip_${i + 1}`, mainTipGeo, matTip);
        bGrp.add(cuff, blade, tip);
        mainRotorPivot.add(bGrp);
    }
    mainBladeGeo.dispose();
    mainTipGeo.dispose();

    // 8. Twin Tubular Landing Skids, Cross-Struts & Boarding Steps
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skidPts = [
            [sgn * L.skidHalfW, L.skidY, L.skidRearZ],
            [sgn * L.skidHalfW, L.skidY, L.skidFrontZ - 0.34 * S],
            [sgn * L.skidHalfW, L.skidY + 0.12 * S, L.skidFrontZ - 0.10 * S],
            [sgn * L.skidHalfW, L.skidY + 0.28 * S, L.skidFrontZ]
        ];
        const skidMesh = markNamedPart(makeMesh(`landing_skid_${tag}`, makeTaperedTube(skidPts, L.rSkidTube, 18, 10, { capEnds: true }), matDarkMetal));
        fuselagePivot.add(skidMesh);

        // Front & rear angled support legs embedded into both fuselage belly & skid tube
        makeStrutBetween(`skid_strut_f_${tag}`, [sgn * L.cabinHalfW * 0.62, L.bellyY + 0.08 * S, 0.86 * S], [sgn * L.skidHalfW, L.skidY, 0.92 * S], 0.044 * S, matDarkMetal, { embed: 0.04 * S, parent: fuselagePivot });
        makeStrutBetween(`skid_strut_r_${tag}`, [sgn * L.cabinHalfW * 0.64, L.bellyY + 0.08 * S, -0.78 * S], [sgn * L.skidHalfW, L.skidY, -0.82 * S], 0.044 * S, matDarkMetal, { embed: 0.04 * S, parent: fuselagePivot });

        // Non-slip boarding step plate under rescue door
        const stepPlate = makeMesh(`boarding_step_${tag}`, makeRoundedBox(0.22 * S, 0.036 * S, 1.12 * S, 0.01 * S, 1, 2.5), matMetal);
        stepPlate.position.set(sgn * (L.skidHalfW - 0.02 * S), L.skidY + L.rSkidTube + 0.012 * S, -0.14 * S);
        fuselagePivot.add(stepPlate);
    }

    // 9. Chin FLIR Thermal Camera & Searchlight Gimbal Turret
    makeStrutBetween('flir_mount_post', [0, L.bellyY + 0.12 * S, L.flirZ], [0, L.flirY + 0.06 * S, L.flirZ], 0.055 * S, matDarkMetal, { embed: 0.03 * S, parent: fuselagePivot });
    const flirPivot = markNamedPart(mountPivotAtLocal('flir_turret_pivot', fuselagePivot, [0, L.flirY, L.flirZ], {
        role: 'sensor_turret', order: 'YXZ', axes: ['y', 'x'], limitsDeg: { y: [-120, 120], x: [-65, 15] }
    }));
    const flirBall = makeMesh('flir_gimbal_ball', makeRoundedBox(0.30 * S, 0.26 * S, 0.30 * S, 0.095 * S, 2, 2.2), matTrim);
    const flirLens = makeMesh('flir_optical_lens', makeRoundedBox(0.11 * S, 0.11 * S, 0.05 * S, 0.035 * S, 1, 2.4), matGlass, false);
    flirLens.position.set(0.06 * S, -0.01 * S, 0.14 * S);
    const flirLamp = makeMesh('flir_search_lamp', makeRoundedBox(0.09 * S, 0.09 * S, 0.05 * S, 0.03 * S, 1, 2.4), matSearchlight, false);
    flirLamp.position.set(-0.065 * S, -0.01 * S, 0.14 * S);
    flirPivot.add(flirBall, flirLens, flirLamp);

    // 10. Hero Asymmetry: Starboard Rescue Hoist Winch + Dorsal Antenna + Port HF Rail
    const dorsalAntenna = makeMesh('dorsal_vhf_antenna', makeRoundedBox(0.026 * S, 0.24 * S, 0.18 * S, 0.008 * S, 1, 2.5), matTrim);
    dorsalAntenna.position.set(0, L.tailBoomY + 0.32 * S, -1.96 * S);
    dorsalAntenna.rotation.x = -0.35;
    const dorsalBeacon = makeMesh('dorsal_anti_collision_beacon', makeRoundedBox(0.09 * S, 0.08 * S, 0.09 * S, 0.03 * S, 1, 2.3), matBeacon, false);
    dorsalBeacon.position.set(0, L.cowlingTopY + 0.02 * S, -0.82 * S);
    const portHfBar = makeMesh('port_hf_antenna_rail', makeTaperedTube([
        [0.24 * S, L.tailBoomY - 0.02 * S, -1.68 * S],
        [0.36 * S, L.tailBoomY - 0.02 * S, -1.76 * S],
        [0.34 * S, L.tailBoomY + 0.02 * S, -3.10 * S],
        [0.18 * S, L.tailBoomY + 0.02 * S, -3.18 * S]
    ], 0.016 * S, 12, 6), matMetal);
    fuselagePivot.add(dorsalAntenna, dorsalBeacon, portHfBar);

    let winchHookHost = null;
    if (L.hasRescueWinch) {
        const winchX = -(L.cabinHalfW + 0.28 * S);
        const winchY = L.cabinRoofY + 0.06 * S;
        const winchZ = 0.08 * S;
        makeStrutBetween('winch_davit_arm_f', [-L.cabinHalfW + 0.08 * S, L.cabinRoofY - 0.02 * S, winchZ + 0.16 * S], [winchX, winchY, winchZ], 0.038 * S, matDarkMetal, { embed: 0.04 * S, parent: fuselagePivot });
        makeStrutBetween('winch_davit_arm_r', [-L.cabinHalfW + 0.08 * S, L.cabinRoofY - 0.02 * S, winchZ - 0.16 * S], [winchX, winchY, winchZ], 0.038 * S, matDarkMetal, { embed: 0.04 * S, parent: fuselagePivot });

        const drumGeo = makeLatheProfile([[0, -0.18 * S], [L.rWinchDrum, -0.18 * S], [L.rWinchDrum, 0.18 * S], [0, 0.18 * S]], 12);
        drumGeo.rotateX(Math.PI * 0.5);
        const winchPod = markNamedPart(makeMesh('rescue_winch_pod', drumGeo, matSecondary));
        winchPod.position.set(winchX, winchY, winchZ);
        fuselagePivot.add(winchPod);
        drumGeo.dispose();

        const winchPivot = markNamedPart(mountPivotAtLocal('winch_hook_pivot', fuselagePivot, [winchX, winchY - 0.12 * S, winchZ], {
            role: 'rescue_hoist', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [-L.winchDropMax, 0] }, defaultOpenRatio: openAmount
        }));
        const dropY = -openAmount * L.winchDropMax;
        winchHookHost = makeOffsetGroup(winchPivot, 'winch_hook_offset', { rot: [0, 0, 0], pos: [0, dropY, 0] });

        const cableLen = Math.abs(dropY) + 0.26 * S;
        const cable = makeMesh('winch_steel_cable', makeTaperedTube([[0, -dropY + 0.04 * S, 0], [0, -0.18 * S, 0]], 0.012 * S, 6, 6), matMetal);
        const bumperBall = makeMesh('winch_bumper_ball', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.045 * S, 2, 2.2), matTip);
        bumperBall.position.set(0, -0.16 * S, 0);
        const hookBody = makeMesh('winch_rescue_hook', makeTaperedTube([[0, -0.20 * S, 0], [0, -0.32 * S, 0], [0, -0.36 * S, 0.06 * S], [0, -0.30 * S, 0.09 * S]], 0.022 * S, 8, 6), matDarkMetal);
        winchHookHost.add(cable, bumperBall, hookBody);
        if (cableLen > 0) addSocket('claw_tip', winchHookHost, [0, -0.34 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'character_rider'] });
    }

    // Standard Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, [0.38 * S, L.cabinFloorY + 0.28 * S, 0.96 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', fuselagePivot, [-0.38 * S, L.cabinFloorY + 0.28 * S, 0.96 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', fuselagePivot, [0.56 * S, L.cabinFloorY + 0.34 * S, -0.18 * S], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('thruster_fx_1', fuselagePivot, [0.24 * S, L.cabinRoofY + 0.18 * S, L.cabinRearZ - 0.32 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-0.24 * S, L.cabinRoofY + 0.18 * S, L.cabinRearZ - 0.32 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_heli_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, (L.skidY + L.cowlingTopY) * 0.5, 0.52 * S],
        halfExtents: [L.skidHalfW + 0.08 * S, (L.cowlingTopY - L.skidY) * 0.5, 2.02 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_heli_tailboom', type: 'box', parentNode: fuselagePivot,
        center: [0, L.tailBoomY + 0.18 * S, -2.94 * S],
        halfExtents: [0.98 * S, 0.62 * S, 1.62 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_heli_rotor_disc', type: 'box', parentNode: fuselagePivot,
        center: [0, L.rotorHubY, L.rotorZ],
        halfExtents: [L.rMainRotor, 0.16 * S, L.rMainRotor],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number((L.rMainRotor * 2).toFixed(4)),
            wheelRadius: Number(L.rSkidTube.toFixed(4))
        }
    });
}