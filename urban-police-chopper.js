// Asset: urban_police_chopper | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle (fuselage_pivot single-root)
// Features: 4-blade articulated main/tail rotors, sliding tactical cabin doors, chin FLIR/searchlight gimbal, 512px police livery

export const meta = {
    id: 'urban_police_chopper',
    name: 'Urban Police Chopper',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flying_aircraft', 'openable_doors'],
    sceneTags: ['vehicle', 'helicopter', 'police', 'emergency', 'aircraft', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_patrol', options: ['metro_patrol', 'swat_obsidian', 'air_rescue_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorSpan: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.6, step: 0.2 },
        hasTacticalPod: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro Patrol', values: { colorway: 'metro_patrol', accentColor: '', rotorSpan: 4.8, hasTacticalPod: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Air Rescue', values: { colorway: 'air_rescue_crimson', accentColor: '', rotorSpan: 4.2, hasTacticalPod: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Patrol Open', values: { colorway: 'metro_patrol', accentColor: '', rotorSpan: 5.6, hasTacticalPod: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'SWAT Night Search', values: { colorway: 'swat_obsidian', accentColor: '#00E5FF', rotorSpan: 5.0, hasTacticalPod: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'SWAT Stripped Open', values: { colorway: 'swat_obsidian', accentColor: '#FF9E2C', rotorSpan: 4.6, hasTacticalPod: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['police_patrol_cruiser', 'urban_helipad_deck', 'tactical_air_pilot', 'mobile_command_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeFuselageCockpitSection, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_patrol', 'swat_obsidian', 'air_rescue_crimson'], 'metro_patrol');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorSpan = clamp(options.rotorSpan, 4.2, 5.6, 4.8);
    const hasTacticalPod = options.hasTacticalPod !== undefined ? Boolean(options.hasTacticalPod) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorSpan, hasTacticalPod, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_patrol: {
            body: '#EEF4FA', belly: '#1E2D44', stripe: '#2258B8', trim: '#252B36',
            metal: '#B8C4D2', blade: '#2A303B', tipStripe: '#F6C23E', light: '#00E5FF', beaconRed: '#FF2B45', label: 'POLICE'
        },
        swat_obsidian: {
            body: '#2C333F', belly: '#191E26', stripe: '#4A5568', trim: '#1C212A',
            metal: '#8A95A5', blade: '#1F242D', tipStripe: '#FF9E2C', light: '#00E5FF', beaconRed: '#FF334B', label: 'SWAT AIR'
        },
        air_rescue_crimson: {
            body: '#F4F6F9', belly: '#B8293A', stripe: '#D63848', trim: '#262C36',
            metal: '#C4CFD9', blade: '#2B313B', tipStripe: '#FFD166', light: '#FF9E2C', beaconRed: '#FF2A3C', label: 'RESCUE'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_patrol;
    const lightHex = resolveHex(accentColor, pal.light);

    const rMainRotor = rotorSpan * 0.5 * S;
    const mainRotorZ = 0.06 * S;
    const tailEndZ = mainRotorZ - (rMainRotor + 0.56 * S);

    const L = strictLayout({
        S,
        rotorSpan: rotorSpan * S,
        rMainRotor,
        rTailRotor: 0.46 * S,
        rSkidTube: 0.046 * S,
        rHub: 0.16 * S,
        rGimbal: 0.145 * S,
        skidHalfW: 0.86 * S,
        skidFrontZ: 1.46 * S,
        skidRearZ: -1.16 * S,
        skidStrutFrontZ: 0.72 * S,
        skidStrutRearZ: -0.64 * S,
        bellyY: 0.62 * S,
        cabinFloorY: 0.72 * S,
        beltlineY: 1.24 * S,
        roofY: 2.06 * S,
        cowlTopY: 2.38 * S,
        mastTopY: 2.66 * S,
        bodyHalfW: 0.84 * S,
        noseZ: 2.22 * S,
        cockpitFrontZ: 1.72 * S,
        cockpitRearZ: 0.42 * S,
        cabinRearZ: -1.12 * S,
        boomStartZ: -1.10 * S,
        mainRotorZ,
        tailEndZ,
        tailBoomY: 1.66 * S,
        tailRotorY: 1.98 * S,
        doorFrontZ: 0.24 * S,
        doorRearZ: -0.68 * S,
        doorSlideMax: 0.62 * S,
        hasTacticalPod: hasTacticalPod ? 1 : 0
    });

    const matBody = makeMat('mat_chopper_body', 'primary_surface', {
        color: pal.body, roughness: 0.26, metalness: 0.14, hdrClearcoat: 0.76, weathering: roleProfile.weatheringPreset
    });
    const matBelly = makeMat('mat_chopper_belly', 'primary_surface', {
        color: pal.belly, roughness: 0.30, metalness: 0.18, hdrClearcoat: 0.68
    });
    const matStripe = makeMat('mat_chopper_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.34, metalness: 0.10
    });
    const matTrim = makeMat('mat_chopper_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_chopper_rubber', 'secondary_trim', {
        color: '#1C2028', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBlade = makeMat('mat_chopper_blade', 'secondary_trim', {
        color: pal.blade, roughness: 0.56, metalness: 0.14, microKind: 'carbon_weave', aoAxis: 'radial_y'
    });
    const matTipStripe = makeMat('mat_chopper_tip_stripe', 'cloth_accent', {
        color: pal.tipStripe, roughness: 0.38, metalness: 0.06, aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_chopper_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkMetal = makeMat('mat_chopper_dark_metal', 'metal_hardware', {
        color: '#434C59', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSeat = makeMat('mat_chopper_seat', 'cloth_accent', {
        color: '#2B313C', roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matGlass = makeMat('mat_chopper_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.48,
        side: THREE.FrontSide, depthWrite: false
    });
    const matTintedGlass = makeMat('mat_chopper_skylight', 'glass_clear', {
        color: '#3A7CA5', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.62,
        side: THREE.FrontSide, depthWrite: false
    });
    const matSearchlight = makeMat('mat_chopper_searchlight', 'emissive_core', {
        color: '#FFF9E8', roughness: 0.10, metalness: 0.08,
        emissive: '#FFF4D2', emissiveIntensity: nightMode ? 1.85 : 0.25,
        dayEmissive: '#FFF4D2', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF4D2', nightEmissiveIntensity: 1.85, nightUseAccent: false
    });
    const matStrobeBlue = makeMat('mat_chopper_strobe_blue', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matStrobeRed = makeMat('mat_chopper_strobe_red', 'emissive_core', {
        color: pal.beaconRed, roughness: 0.12, metalness: 0.05,
        emissive: pal.beaconRed, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: pal.beaconRed, dayEmissiveIntensity: 0.35, nightEmissive: pal.beaconRed, nightEmissiveIntensity: 1.65, nightUseAccent: false
    });

    const decalLivery = makeCanvasDecal('decal_police_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(12, h * 0.62, w - 24, h * 0.24);
        ctx.fillStyle = pal.tipStripe;
        ctx.fillRect(12, h * 0.56, w - 24, h * 0.05);
        ctx.fillStyle = pal.belly;
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.54, h * 0.34, w * 0.72);
        ctx.beginPath();
        ctx.moveTo(w * 0.13, h * 0.14);
        ctx.lineTo(w * 0.21, h * 0.20);
        ctx.lineTo(w * 0.19, h * 0.44);
        ctx.lineTo(w * 0.13, h * 0.52);
        ctx.lineTo(w * 0.07, h * 0.44);
        ctx.lineTo(w * 0.05, h * 0.20);
        ctx.closePath();
        ctx.fillStyle = pal.tipStripe;
        ctx.fill();
        ctx.strokeStyle = pal.belly;
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('AIR-1', w * 0.52, h * 0.74, w * 0.55);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.08 });

    const decalAvionics = makeCanvasDecal('decal_chopper_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#0D1520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(14, 14, w * 0.44, h - 28);
        ctx.strokeRect(w * 0.52, 14, w * 0.44, h - 28);
        ctx.fillStyle = '#183654';
        ctx.fillRect(24, 24, w * 0.40, h * 0.42);
        ctx.fillStyle = '#4B321B';
        ctx.fillRect(24, 24 + h * 0.42, w * 0.40, h * 0.42);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(36, h * 0.50);
        ctx.lineTo(w * 0.42, h * 0.50);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.74, h * 0.50, h * 0.32, 0, Math.PI * 2);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('HDG 042', w * 0.74, h * 0.54, w * 0.34);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: lightHex, emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const decalRoofUnit = makeCanvasDecal('decal_roof_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.belly;
        ctx.font = 'bold 160px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_patrol;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_chopper_body) matByName.mat_chopper_body.color.set(p.body);
        if (matByName.mat_chopper_belly) matByName.mat_chopper_belly.color.set(p.belly);
        if (matByName.mat_chopper_stripe) matByName.mat_chopper_stripe.color.set(p.stripe);
        if (matByName.mat_chopper_tip_stripe) matByName.mat_chopper_tip_stripe.color.set(p.tipStripe);
        if (matByName.mat_chopper_strobe_blue) {
            matByName.mat_chopper_strobe_blue.color.set(lx);
            setDayEmissive(matByName.mat_chopper_strobe_blue, lx, 0.35);
            setNightEmissive(matByName.mat_chopper_strobe_blue, lx, 1.65);
        }
        if (matByName.mat_chopper_strobe_red) {
            matByName.mat_chopper_strobe_red.color.set(p.beaconRed);
            setDayEmissive(matByName.mat_chopper_strobe_red, p.beaconRed, 0.35);
            setNightEmissive(matByName.mat_chopper_strobe_red, p.beaconRed, 1.65);
        }
        if (matByName.decal_chopper_mfd) {
            setDayEmissive(matByName.decal_chopper_mfd, lx, 0.35);
            setNightEmissive(matByName.decal_chopper_mfd, lx, 0.95);
        }
    });

    // 1. Single-Root Fuselage Pivot
    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-14, 14], z: [-18, 18] }
    }));

    // 2. Sculpted Lower Fuselage Hull (10-vertex shared topology via makeFuselageCockpitSection)
    const hullPath = [
        [0, 0, L.cabinRearZ - 0.36 * S],
        [0, 0, L.cabinRearZ],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, L.noseZ - 0.14 * S],
        [0, 0, L.noseZ]
    ];
    const hullStations = [
        { t: 0.00, profile: makeFuselageCockpitSection(0.46 * S, 1.48 * S, null, 0.88 * S, 0.34 * S, { closed: true, crownY: 1.56 * S }) },
        { t: 0.11, profile: makeFuselageCockpitSection(0.76 * S, L.beltlineY, null, L.bellyY + 0.06 * S, 0.56 * S, { closed: true, crownY: L.beltlineY + 0.04 * S }) },
        { t: 0.46, profile: makeFuselageCockpitSection(L.bodyHalfW, L.beltlineY, null, L.bellyY, 0.68 * S, { closed: true, crownY: L.beltlineY + 0.02 * S }) },
        { t: 0.50, profile: makeFuselageCockpitSection(L.bodyHalfW, L.beltlineY, L.cabinFloorY, L.bellyY, 0.68 * S, { sillWidth: 0.11 * S }) },
        { t: 0.86, profile: makeFuselageCockpitSection(0.74 * S, L.beltlineY - 0.06 * S, L.cabinFloorY + 0.04 * S, L.bellyY + 0.04 * S, 0.58 * S, { sillWidth: 0.10 * S }) },
        { t: 0.89, profile: makeFuselageCockpitSection(0.70 * S, L.beltlineY - 0.08 * S, null, L.bellyY + 0.06 * S, 0.50 * S, { closed: true, crownY: L.beltlineY - 0.04 * S }) },
        { t: 0.96, profile: makeFuselageCockpitSection(0.42 * S, L.beltlineY - 0.24 * S, null, L.bellyY + 0.16 * S, 0.26 * S, { closed: true, crownY: L.beltlineY - 0.18 * S }) },
        { t: 1.00, profile: makeFuselageCockpitSection(0.14 * S, L.beltlineY - 0.36 * S, null, L.bellyY + 0.28 * S, 0.08 * S, { closed: true, crownY: L.beltlineY - 0.32 * S }) }
    ];
    const lowerHullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 24, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const lowerHullMesh = markNamedPart(makeMesh('fuselage_lower_hull', lowerHullGeo, matBelly));
    fuselagePivot.add(lowerHullMesh);
    lowerHullGeo.dispose();

    // Upper Cabin Spine & Roof Deck (sits above cabin bay, merges into nose canopy & aft engine deck)
    const cabinUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyHalfW * 1.96, L.roofY - L.beltlineY + 0.06 * S, 1.48 * S, 0.10 * S, 2, 2.5));
    const cabinUpperMesh = markNamedPart(makeMesh('fuselage_cabin_upper', cabinUpperGeo, matBody));
    cabinUpperMesh.position.set(0, (L.beltlineY + L.roofY) * 0.5 + 0.01 * S, -0.34 * S);
    fuselagePivot.add(cabinUpperMesh);
    cabinUpperGeo.dispose();

    // Side Recessed Doorway Bays (BLIND_SEALED_DOOR compliance: recessed alcoves behind sliding doors)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bayGeo = makeRecessedPanel(0.22 * S, 0.92 * S, 0.94 * S, 0.055 * S, 0.15 * S, 0.014 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        const bayMesh = makeMesh(`cabin_door_bay_${tag}`, bayGeo, matTrim);
        bayMesh.position.set(sgn * (L.bodyHalfW - 0.095 * S), 1.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        fuselagePivot.add(bayMesh);
        bayGeo.dispose();

        // Exterior sliding door rail tracks (upper & lower)
        const railGeo = makeRoundedBox(0.036 * S, 0.032 * S, 1.42 * S, 0.008 * S, 1, 2.6);
        const railTop = makeMesh(`door_rail_top_${tag}`, railGeo, matDarkMetal);
        railTop.position.set(sgn * (L.bodyHalfW + 0.012 * S), 1.88 * S, -0.44 * S);
        const railBot = makeMesh(`door_rail_bot_${tag}`, railGeo, matDarkMetal);
        railBot.position.set(sgn * (L.bodyHalfW + 0.012 * S), 0.96 * S, -0.44 * S);
        fuselagePivot.add(railTop, railBot);
        railGeo.dispose();

        // Side cabin livery stripe & rear quarter window
        const sidePanelGeo = makeRoundedBox(0.03 * S, 0.52 * S, 0.64 * S, 0.012 * S, 2, 2.5);
        const sidePanel = makeMesh(`aft_fuselage_panel_${tag}`, sidePanelGeo, matBody);
        sidePanel.position.set(sgn * (L.bodyHalfW - 0.018 * S), 1.48 * S, -0.92 * S);
        fuselagePivot.add(sidePanel);
        sidePanelGeo.dispose();

        // Mount 512px Police Livery Decal on aft fuselage / cabin flank
        mountSurfaceDecal(`decal_livery_${tag}`, cabinUpperMesh, decalLivery, [0.92 * S, 0.44 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0, -0.06 * S], conformToSurface: 'auto'
        });
    }

    // Roof Unit Number Decal ("01")
    const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.38 * S, 0.14 * S, 1.24 * S, 0.05 * S, 2, 2.5));
    const roofCapMesh = makeMesh('cabin_roof_cap', roofCapGeo, matBody);
    roofCapMesh.position.set(0, L.roofY + 0.04 * S, 0.24 * S);
    fuselagePivot.add(roofCapMesh);
    roofCapGeo.dispose();

    mountSurfaceDecal('decal_roof_unit_id', roofCapMesh, decalRoofUnit, [0.56 * S, 0.56 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, -0.22 * S], conformToSurface: 'auto'
    });

    // 3. Panoramic Helicopter Windshield, Skylight & Structural Pillars
    const windshieldPath = [
        [0, 0, L.cockpitRearZ + 0.04 * S],
        [0, 0, 1.18 * S],
        [0, 0, L.cockpitFrontZ + 0.02 * S]
    ];
    const windshieldStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.78 * S, scaleY: L.bodyHalfW * 0.94 },
        { t: 0.58, profile: 'd_trim', scaleX: 0.66 * S, scaleY: 0.76 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.58 * S }
    ];
    const canopyGlassGeo = makeLoftSurface(windshieldPath, windshieldStations, {
        tubularSeg: 16, radialSeg: 18, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true
    });
    const canopyGlass = markNamedPart(makeMesh('cockpit_canopy_glass', canopyGlassGeo, matGlass, false));
    canopyGlass.position.set(0, L.beltlineY - 0.02 * S, 0);
    fuselagePivot.add(canopyGlass);
    canopyGlassGeo.dispose();

    // Structural A-Pillars, Center Mullion & Brow Arch
    makeStrutBetween('canopy_mullion_center', [0, L.beltlineY - 0.04 * S, L.cockpitFrontZ + 0.04 * S], [0, L.roofY + 0.02 * S, 0.78 * S], [0.026 * S, 0.024 * S], matTrim, { embed: 0.02 * S, parent: fuselagePivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`canopy_apillar_${tag}`, [sgn * 0.62 * S, L.beltlineY - 0.02 * S, L.cockpitFrontZ - 0.04 * S], [sgn * 0.66 * S, L.roofY + 0.02 * S, 0.68 * S], [0.032 * S, 0.030 * S], matTrim, { embed: 0.025 * S, parent: fuselagePivot });
        makeStrutBetween(`canopy_bpillar_${tag}`, [sgn * 0.78 * S, L.beltlineY - 0.02 * S, L.cockpitRearZ + 0.04 * S], [sgn * 0.70 * S, L.roofY + 0.02 * S, L.cockpitRearZ + 0.04 * S], [0.036 * S, 0.034 * S], matTrim, { embed: 0.025 * S, parent: fuselagePivot });
        // Forward cockpit glazed side bubble window
        const sideWinGeo = makeRoundedBox(0.03 * S, 0.62 * S, 0.66 * S, 0.012 * S, 2, 2.5);
        const sideWin = makeMesh(`cockpit_side_window_${tag}`, sideWinGeo, matTintedGlass, false);
        sideWin.position.set(sgn * 0.75 * S, 1.58 * S, 0.86 * S);
        sideWin.rotation.z = -sgn * 0.14;
        fuselagePivot.add(sideWin);
        sideWinGeo.dispose();
    }

    // 4. Dual-Pilot Cockpit Interior + Avionics Console + Rear Tactical Bench
    const dashGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.34 * S, 0.38 * S, 0.03 * S, 2, 2.5));
    const dashMesh = makeMesh('cockpit_avionics_dash', dashGeo, matTrim);
    dashMesh.position.set(0, L.cabinFloorY + 0.42 * S, 1.48 * S);
    dashMesh.rotation.x = -0.18;
    fuselagePivot.add(dashMesh);
    dashGeo.dispose();

    mountSurfaceDecal('decal_cockpit_mfd', dashMesh, decalAvionics, [0.88 * S, 0.24 * S], {
        face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.02 * S], conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatBaseGeo = makeRoundedBox(0.42 * S, 0.12 * S, 0.44 * S, 0.028 * S, 2, 2.5);
        const seatBase = makeMesh(`pilot_seat_base_${tag}`, seatBaseGeo, matSeat);
        seatBase.position.set(sgn * 0.34 * S, L.cabinFloorY + 0.16 * S, 0.92 * S);
        const seatBackGeo = makeRoundedBox(0.40 * S, 0.56 * S, 0.11 * S, 0.026 * S, 2, 2.5);
        const seatBack = makeMesh(`pilot_seat_back_${tag}`, seatBackGeo, matSeat);
        seatBack.position.set(sgn * 0.34 * S, L.cabinFloorY + 0.46 * S, 0.72 * S);
        seatBack.rotation.x = -0.16;
        const headRestGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.09 * S, 0.024 * S, 2, 2.4);
        const headRest = makeMesh(`pilot_seat_headrest_${tag}`, headRestGeo, matTrim);
        headRest.position.set(sgn * 0.34 * S, L.cabinFloorY + 0.79 * S, 0.67 * S);
        fuselagePivot.add(seatBase, seatBack, headRest);
        seatBaseGeo.dispose();
        seatBackGeo.dispose();
        headRestGeo.dispose();

        // Cyclic flight stick
        makeStrutBetween(`cyclic_stick_${tag}`, [sgn * 0.34 * S, L.cabinFloorY + 0.02 * S, 1.18 * S], [sgn * 0.34 * S, L.cabinFloorY + 0.44 * S, 1.12 * S], 0.016 * S, matDarkMetal, { embed: 0.01 * S, parent: fuselagePivot });
    }

    // Rear tactical bench (visible when sliding doors open)
    const benchGeo = makeRoundedBox(1.24 * S, 0.10 * S, 0.42 * S, 0.022 * S, 2, 2.5);
    const benchMesh = makeMesh('cabin_tactical_bench', benchGeo, matSeat);
    benchMesh.position.set(0, L.cabinFloorY + 0.24 * S, -0.22 * S);
    fuselagePivot.add(benchMesh);
    benchGeo.dispose();

    // 5. Articulated Sliding Tactical Side Doors (prismatic_slide along -Z)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const doorZMid = (L.doorFrontZ + L.doorRearZ) * 0.5;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, fuselagePivot, [sgn * (L.bodyHalfW + 0.008 * S), 1.42 * S, doorZMid], {
            role: 'door_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.doorSlideMax, 0] }, defaultOpenRatio: openAmount
        }));
        const outShift = openAmount > 0.01 ? sgn * 0.052 * S : 0;
        const doorHost = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, 0, 0], pos: [outShift, 0, -openAmount * L.doorSlideMax] });

        const doorLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.44 * S, 0.90 * S, 0.014 * S, 2, 2.5));
        const doorLower = makeMesh(`door_panel_lower_${tag}`, doorLowerGeo, matBody);
        doorLower.position.set(0, -0.23 * S, 0);
        const doorStripeGeo = makeRoundedBox(0.062 * S, 0.12 * S, 0.88 * S, 0.008 * S, 1, 2.6);
        const doorStripe = makeMesh(`door_stripe_${tag}`, doorStripeGeo, matStripe);
        doorStripe.position.set(0, -0.26 * S, 0);
        const doorFrameGeo = makeRecessedPanel(0.052 * S, 0.42 * S, 0.86 * S, 0.048 * S, 0.024 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        const doorFrame = makeMesh(`door_window_frame_${tag}`, doorFrameGeo, matTrim);
        doorFrame.position.set(0, 0.21 * S, 0);
        const doorGlassGeo = makeRoundedBox(0.022 * S, 0.34 * S, 0.76 * S, 0.008 * S, 1, 2.6);
        const doorGlass = makeMesh(`door_window_glass_${tag}`, doorGlassGeo, matGlass, false);
        doorGlass.position.set(0, 0.21 * S, 0);
        const doorHandleGeo = makeRoundedBox(0.032 * S, 0.042 * S, 0.14 * S, 0.008 * S, 1, 2.6);
        const doorHandle = makeMesh(`door_handle_${tag}`, doorHandleGeo, matMetal);
        doorHandle.position.set(sgn * 0.032 * S, -0.06 * S, 0.26 * S);

        doorHost.add(doorLower, doorStripe, doorFrame, doorGlass, doorHandle);
        doorLowerGeo.dispose();
        doorStripeGeo.dispose();
        doorFrameGeo.dispose();
        doorGlassGeo.dispose();
        doorHandleGeo.dispose();
    }

    // 6. Dorsal Twin-Turbine Engine Cowling, Intakes & Exhaust Nozzles
    const cowlPath = [
        [0, 0, -1.24 * S],
        [0, 0, -0.52 * S],
        [0, 0, 0.28 * S],
        [0, 0, 0.66 * S]
    ];
    const cowlStations = [
        { t: 0.00, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.34 * S },
        { t: 0.38, profile: 'd_trim', scaleX: 0.42 * S, scaleY: 0.56 * S },
        { t: 0.80, profile: 'd_trim', scaleX: 0.38 * S, scaleY: 0.52 * S },
        { t: 1.00, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.30 * S }
    ];
    const cowlGeo = makeLoftSurface(cowlPath, cowlStations, {
        tubularSeg: 16, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true
    });
    const cowlMesh = markNamedPart(makeMesh('engine_cowling_dorsal', cowlGeo, matBody));
    cowlMesh.position.set(0, L.roofY - 0.04 * S, 0);
    fuselagePivot.add(cowlMesh);
    cowlGeo.dispose();

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.12 * S, 0.04 * S], [0.105 * S, 0.28 * S], [0.088 * S, 0.28 * S], [0, 0.24 * S]
    ], 12);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intakeGeo = makeRecessedPanel(0.24 * S, 0.20 * S, 0.14 * S, 0.026 * S, 0.065 * S, 0.008 * S);
        const intake = makeMesh(`turbine_intake_${tag}`, intakeGeo, matTrim);
        intake.position.set(sgn * 0.28 * S, L.roofY + 0.16 * S, 0.36 * S);
        fuselagePivot.add(intake);
        intakeGeo.dispose();

        const nozzle = makeMesh(`turbine_exhaust_${tag}`, exhaustGeo, matDarkMetal);
        nozzle.position.set(sgn * 0.22 * S, L.roofY + 0.14 * S, -1.04 * S);
        nozzle.rotation.y = sgn * 0.18;
        fuselagePivot.add(nozzle);
    }
    exhaustGeo.dispose();

    // 7. Main Rotor Mast & 4-Blade Articulated Rotor (rotor_main_pivot)
    const mastGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.12 * S, 0.10 * S], [0.075 * S, 0.16 * S], [0.075 * S, 0.42 * S], [0, 0.42 * S]
    ], 12);
    const mastMesh = makeMesh('main_rotor_mast', mastGeo, matDarkMetal);
    mastMesh.position.set(0, L.cowlTopY - 0.10 * S, L.mainRotorZ);
    fuselagePivot.add(mastMesh);
    mastGeo.dispose();

    const mainRotorPivot = markNamedPart(mountPivotAtLocal('rotor_main_pivot', fuselagePivot, [0, L.mastTopY, L.mainRotorZ], {
        role: 'rotor_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'y' }
    }));

    const hubCapGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rHub, -0.04 * S], [L.rHub * 1.05, 0.04 * S], [L.rHub * 0.72, 0.11 * S], [0, 0.13 * S]
    ], 14);
    mainRotorPivot.add(markNamedPart(makeMesh('main_rotor_hub', hubCapGeo, matMetal)));
    hubCapGeo.dispose();

    const mainBladeGeo = makeLoftSurface(
        [[0.18 * S, 0, 0], [L.rMainRotor * 0.86, 0, 0], [L.rMainRotor, 0, 0]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.16 * S },
            { t: 0.85, profile: 'airfoil', thickness: 0.032 * S, chord: 0.175 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.022 * S, chord: 0.13 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const bladeGripGeo = makeRoundedBox(0.24 * S, 0.068 * S, 0.11 * S, 0.014 * S, 1, 2.5);
    const bladeTipGeo = makeRoundedBox(0.22 * S, 0.028 * S, 0.155 * S, 0.006 * S, 1, 2.5);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const armGrp = makeGroup(`main_blade_arm_${i + 1}`);
        armGrp.rotation.y = ang;
        const grip = makeMesh(`main_blade_grip_${i + 1}`, bladeGripGeo, matDarkMetal);
        grip.position.set(0.16 * S, 0, 0);
        const blade = makeMesh(`main_rotor_blade_${i + 1}`, mainBladeGeo, matBlade);
        const tip = makeMesh(`main_rotor_tip_${i + 1}`, bladeTipGeo, matTipStripe);
        tip.position.set(L.rMainRotor * 0.91, 0, 0);
        armGrp.add(grip, blade, tip);
        mainRotorPivot.add(armGrp);
    }
    mainBladeGeo.dispose();
    bladeGripGeo.dispose();
    bladeTipGeo.dispose();

    // 8. Tapered Tail Boom, Horizontal Stabilizers, Vertical Fin & Tail Rotor (rotor_tail_pivot)
    const boomPath = [
        [0, L.tailBoomY - 0.16 * S, L.boomStartZ + 0.12 * S],
        [0, L.tailBoomY - 0.04 * S, (L.boomStartZ + L.tailEndZ) * 0.5],
        [0, L.tailBoomY + 0.06 * S, L.tailEndZ]
    ];
    const boomStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.34 * S, scaleY: 0.36 * S },
        { t: 0.5, profile: 'circle', scaleX: 0.20 * S, scaleY: 0.24 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.12 * S, scaleY: 0.16 * S }
    ];
    const tailBoomGeo = makeLoftSurface(boomPath, boomStations, {
        tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const tailBoomMesh = markNamedPart(makeMesh('tail_boom', tailBoomGeo, matBody));
    fuselagePivot.add(tailBoomMesh);
    tailBoomGeo.dispose();

    // Horizontal Stabilizers + Endplate Winglets
    const hStabZ = L.tailEndZ + 0.86 * S;
    const hStabY = L.tailBoomY + 0.02 * S;
    const stabWingGeo = makeLoftSurface(
        [[-0.78 * S, 0, 0], [0, 0, 0.04 * S], [0.78 * S, 0, 0]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.26 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.056 * S, chord: 0.36 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.26 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const stabWing = makeMesh('tail_horizontal_stabilizer', stabWingGeo, matBelly);
    stabWing.position.set(0, hStabY, hStabZ);
    fuselagePivot.add(stabWing);
    stabWingGeo.dispose();

    const endplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.30 * S, 0.30 * S, 0.008 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const ep = makeMesh(`tail_endplate_${sgn > 0 ? 'l' : 'r'}`, endplateGeo, matStripe);
        ep.position.set(sgn * 0.78 * S, hStabY + 0.02 * S, hStabZ - 0.02 * S);
        fuselagePivot.add(ep);
    }
    endplateGeo.dispose();

    // Swept Vertical Tail Fin + Ventral Tail Guard Fin
    const vFinGeo = makeLoftSurface(
        [[0, L.tailBoomY - 0.34 * S, L.tailEndZ + 0.14 * S], [0, L.tailBoomY + 0.08 * S, L.tailEndZ + 0.08 * S], [0, L.tailBoomY + 0.96 * S, L.tailEndZ - 0.28 * S]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.068 * S, chord: 0.34 * S },
            { t: 0.34, profile: 'airfoil', thickness: 0.12 * S, chord: 0.62 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.058 * S, chord: 0.34 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const vFinMesh = markNamedPart(makeMesh('tail_vertical_fin', vFinGeo, matBelly));
    fuselagePivot.add(vFinMesh);
    vFinGeo.dispose();

    // Tail Rotor Gearbox & Articulated 4-Blade Tail Rotor (rotor_tail_pivot)
    const tailGearboxGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.10 * S, 0.12 * S], [0.065 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    tailGearboxGeo.rotateZ(-Math.PI * 0.5);
    const tailGearbox = makeMesh('tail_rotor_gearbox', tailGearboxGeo, matDarkMetal);
    tailGearbox.position.set(0.04 * S, L.tailRotorY, L.tailEndZ - 0.02 * S);
    fuselagePivot.add(tailGearbox);
    tailGearboxGeo.dispose();

    const tailRotorPivot = markNamedPart(mountPivotAtLocal('rotor_tail_pivot', fuselagePivot, [0.22 * S, L.tailRotorY, L.tailEndZ - 0.02 * S], {
        role: 'rotor_spin', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 620, spinAxis: 'x' }
    }));
    const tailHubGeo = makeLatheProfile([
        [0, -0.04 * S], [0.068 * S, -0.03 * S], [0.068 * S, 0.035 * S], [0, 0.055 * S]
    ], 10);
    tailHubGeo.rotateZ(-Math.PI * 0.5);
    tailRotorPivot.add(makeMesh('tail_rotor_hub', tailHubGeo, matMetal));
    tailHubGeo.dispose();

    const tailBladeGeo = makeRoundedBox(0.016 * S, L.rTailRotor * 0.92, 0.072 * S, 0.005 * S, 1, 2.5);
    const tailBladeTipGeo = makeRoundedBox(0.018 * S, 0.08 * S, 0.074 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const bGrp = makeGroup(`tail_blade_arm_${i + 1}`);
        bGrp.rotation.x = i * Math.PI * 0.5;
        const bMesh = makeMesh(`tail_rotor_blade_${i + 1}`, tailBladeGeo, matBlade);
        bMesh.position.set(0, L.rTailRotor * 0.48, 0);
        const bTip = makeMesh(`tail_rotor_tip_${i + 1}`, tailBladeTipGeo, matTipStripe);
        bTip.position.set(0, L.rTailRotor * 0.90, 0);
        bGrp.add(bMesh, bTip);
        tailRotorPivot.add(bGrp);
    }
    tailBladeGeo.dispose();
    tailBladeTipGeo.dispose();

    // 9. Landing Skids, Upturned Toes, Wear Shoes & Cross-Tube Struts
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skidPts = [
            [sgn * L.skidHalfW, L.rSkidTube, L.skidRearZ],
            [sgn * L.skidHalfW, L.rSkidTube, L.skidFrontZ - 0.34 * S],
            [sgn * L.skidHalfW, L.rSkidTube + 0.14 * S, L.skidFrontZ - 0.08 * S],
            [sgn * L.skidHalfW, L.rSkidTube + 0.30 * S, L.skidFrontZ + 0.08 * S]
        ];
        const skidGeo = makeTaperedTube(skidPts, L.rSkidTube, 18, 10, { capEnds: true });
        fuselagePivot.add(markNamedPart(makeMesh(`landing_skid_${tag}`, skidGeo, matDarkMetal)));
        skidGeo.dispose();

        // Rubber anti-skid wear pads & step bars
        const padGeo = makeRoundedBox(L.rSkidTube * 2.2, 0.032 * S, 0.42 * S, 0.008 * S, 1, 2.5);
        for (const zPad of [L.skidStrutFrontZ, L.skidStrutRearZ]) {
            const pad = makeMesh(`skid_pad_${tag}_${zPad > 0 ? 'f' : 'r'}`, padGeo, matRubber);
            pad.position.set(sgn * L.skidHalfW, L.rSkidTube * 0.85, zPad);
            fuselagePivot.add(pad);
        }
        padGeo.dispose();

        // Swept cross-tube struts bridging skid into belly hull
        makeStrutBetween(`skid_strut_f_${tag}`, [sgn * L.skidHalfW, L.rSkidTube + 0.02 * S, L.skidStrutFrontZ], [sgn * 0.44 * S, L.bellyY + 0.08 * S, L.skidStrutFrontZ - 0.08 * S], [0.038 * S, 0.044 * S], matDarkMetal, { embed: 0.025 * S, parent: fuselagePivot });
        makeStrutBetween(`skid_strut_r_${tag}`, [sgn * L.skidHalfW, L.rSkidTube + 0.02 * S, L.skidStrutRearZ], [sgn * 0.48 * S, L.bellyY + 0.08 * S, L.skidStrutRearZ + 0.06 * S], [0.038 * S, 0.044 * S], matDarkMetal, { embed: 0.025 * S, parent: fuselagePivot });
    }

    // 10. Articulated Chin Searchlight / FLIR Gimbal (gimbal_yaw_pivot -> spotlight_pitch_pivot)
    const gimbalBaseGeo = makeLatheProfile([
        [0, 0], [0.12 * S, 0], [0.11 * S, 0.09 * S], [0, 0.09 * S]
    ], 12);
    const gimbalBase = makeMesh('chin_gimbal_mount', gimbalBaseGeo, matDarkMetal);
    gimbalBase.position.set(0, L.bellyY + 0.04 * S, 1.78 * S);
    fuselagePivot.add(gimbalBase);
    gimbalBaseGeo.dispose();

    const gimbalYawPivot = markNamedPart(mountPivotAtLocal('gimbal_yaw_pivot', fuselagePivot, [0, L.bellyY + 0.02 * S, 1.78 * S], {
        role: 'turret_yaw', axes: ['y'], limitsDeg: { y: [-140, 140] }
    }));
    const yokeGeo = makeRoundedBox(0.28 * S, 0.048 * S, 0.14 * S, 0.012 * S, 1, 2.5);
    const yokeTop = makeMesh('gimbal_yoke_bridge', yokeGeo, matTrim);
    yokeTop.position.set(0, -0.04 * S, 0);
    gimbalYawPivot.add(yokeTop);
    yokeGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`gimbal_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.12 * S, -0.04 * S, 0], [sgn * 0.12 * S, -0.18 * S, 0], 0.022 * S, matTrim, { embed: 0.015 * S, parent: gimbalYawPivot });
    }

    const spotlightPitchPivot = markNamedPart(mountPivotAtLocal('spotlight_pitch_pivot', gimbalYawPivot, [0, -0.18 * S, 0], {
        role: 'turret_pitch', axes: ['x'], limitsDeg: { x: [-15, 75] }
    }));
    const flirBallGeo = makeRoundedBox(0.21 * S, 0.20 * S, 0.22 * S, 0.08 * S, 2, 2.2);
    const flirBall = makeMesh('chin_flir_housing', flirBallGeo, matTrim);
    const searchLensGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.072 * S, 0.03 * S], [0.056 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    searchLensGeo.rotateX(Math.PI * 0.5);
    const searchLens = makeMesh('chin_searchlight_lens', searchLensGeo, matSearchlight, false);
    searchLens.position.set(0.036 * S, 0, 0.088 * S);
    const camLensGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.040 * S, 0.04 * S], [0, 0.04 * S]
    ], 10);
    camLensGeo.rotateX(Math.PI * 0.5);
    const camLens = makeMesh('chin_flir_optic', camLensGeo, matGlass, false);
    camLens.position.set(-0.052 * S, -0.01 * S, 0.095 * S);
    spotlightPitchPivot.add(flirBall, searchLens, camLens);
    flirBallGeo.dispose();
    searchLensGeo.dispose();
    camLensGeo.dispose();

    // 11. Police Emergency Strobe Bar, Navigation Beacons, Wire Cutters & Asymmetric Tactical Gear
    const strobeBaseGeo = makeRoundedBox(0.76 * S, 0.055 * S, 0.16 * S, 0.014 * S, 2, 2.5);
    const strobeBase = makeMesh('roof_strobe_housing', strobeBaseGeo, matTrim);
    strobeBase.position.set(0, L.roofY + 0.11 * S, 0.72 * S);
    const strobeLensGeo = makeRoundedBox(0.32 * S, 0.068 * S, 0.13 * S, 0.016 * S, 2, 2.5);
    const strobeL = makeMesh('roof_strobe_blue', strobeLensGeo, matStrobeBlue, false);
    strobeL.position.set(0.20 * S, L.roofY + 0.145 * S, 0.72 * S);
    const strobeR = makeMesh('roof_strobe_red', strobeLensGeo, matStrobeRed, false);
    strobeR.position.set(-0.20 * S, L.roofY + 0.145 * S, 0.72 * S);
    fuselagePivot.add(strobeBase, strobeL, strobeR);
    strobeBaseGeo.dispose();
    strobeLensGeo.dispose();

    // Tail fin top anti-collision strobe & ventral beacon
    const beaconGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.034 * S, 0.055 * S], [0, 0.072 * S]], 10);
    const tailBeacon = makeMesh('tail_top_strobe', beaconGeo, matStrobeRed, false);
    tailBeacon.position.set(0, L.tailBoomY + 0.94 * S, L.tailEndZ - 0.28 * S);
    const bellyBeacon = makeMesh('belly_strobe', beaconGeo, matStrobeRed, false);
    bellyBeacon.rotation.x = Math.PI;
    bellyBeacon.position.set(0, L.bellyY + 0.01 * S, -0.32 * S);
    fuselagePivot.add(tailBeacon, bellyBeacon);
    beaconGeo.dispose();

    // Upper & Lower Wire-Strike Protection Cutters + Asymmetric Pitot / VHF Antennas
    const cutterGeo = makeRoundedBox(0.022 * S, 0.22 * S, 0.14 * S, 0.005 * S, 1, 2.5);
    const upperCutter = makeMesh('wire_cutter_upper', cutterGeo, matDarkMetal);
    upperCutter.position.set(0, L.roofY + 0.16 * S, 0.88 * S);
    upperCutter.rotation.x = 0.42;
    const lowerCutter = makeMesh('wire_cutter_lower', cutterGeo, matDarkMetal);
    lowerCutter.position.set(0, L.bellyY - 0.06 * S, 1.38 * S);
    lowerCutter.rotation.x = -0.38;
    fuselagePivot.add(upperCutter, lowerCutter);
    cutterGeo.dispose();

    // Asymmetric Nose-Left Pitot Tube & Boom-Right Whip Antenna
    makeStrutBetween('nose_pitot_probe_l', [0.36 * S, 1.06 * S, 1.92 * S], [0.42 * S, 1.08 * S, 2.26 * S], [0.014 * S, 0.008 * S], matMetal, { embed: 0.02 * S, parent: fuselagePivot });
    makeStrutBetween('tail_vhf_antenna_r', [-0.14 * S, L.tailBoomY + 0.14 * S, -1.85 * S], [-0.22 * S, L.tailBoomY + 0.68 * S, -2.06 * S], [0.012 * S, 0.006 * S], matDarkMetal, { embed: 0.02 * S, parent: fuselagePivot });

    // Structure Knob: Asymmetric Tactical Rescue Hoist (Right) + Loudspeaker/Sensor Pod (Left) + Rappelling Step Rails
    if (hasTacticalPod) {
        // Right-side overhead rescue hoist winch boom + drum + hook
        const hoistMount = makeMesh('rescue_hoist_drum', makeRoundedBox(0.24 * S, 0.22 * S, 0.34 * S, 0.032 * S, 2, 2.4), matDarkMetal);
        hoistMount.position.set(-(L.bodyHalfW + 0.16 * S), L.roofY - 0.04 * S, -0.18 * S);
        fuselagePivot.add(hoistMount);
        makeStrutBetween('rescue_hoist_arm_f', [-(L.bodyHalfW - 0.06 * S), L.roofY - 0.02 * S, -0.06 * S], [-(L.bodyHalfW + 0.22 * S), L.roofY - 0.04 * S, -0.12 * S], 0.026 * S, matMetal, { embed: 0.02 * S, parent: fuselagePivot });
        makeStrutBetween('rescue_hoist_arm_r', [-(L.bodyHalfW - 0.06 * S), L.roofY - 0.02 * S, -0.32 * S], [-(L.bodyHalfW + 0.22 * S), L.roofY - 0.04 * S, -0.24 * S], 0.026 * S, matMetal, { embed: 0.02 * S, parent: fuselagePivot });
        const hookGeo = makeLatheProfile([[0, 0], [0.045 * S, 0.02 * S], [0.032 * S, 0.10 * S], [0, 0.12 * S]], 10);
        const hook = makeMesh('rescue_hoist_hook', hookGeo, matTipStripe);
        hook.position.set(-(L.bodyHalfW + 0.18 * S), L.roofY - 0.24 * S, -0.18 * S);
        fuselagePivot.add(hook);
        hookGeo.dispose();

        // Left-side tactical loudspeaker megaphone array + sensor pod
        const speakerPod = makeMesh('tactical_megaphone_pod_l', makeRoundedBox(0.22 * S, 0.20 * S, 0.44 * S, 0.03 * S, 2, 2.4), matTrim);
        speakerPod.position.set(L.bodyHalfW + 0.16 * S, 0.92 * S, 0.16 * S);
        const hornGeo = makeLatheProfile([[0, 0], [0.04 * S, 0], [0.095 * S, 0.14 * S], [0.08 * S, 0.14 * S], [0, 0.08 * S]], 10);
        hornGeo.rotateX(Math.PI * 0.5);
        const horn = makeMesh('tactical_megaphone_horn_l', hornGeo, matMetal);
        horn.position.set(L.bodyHalfW + 0.16 * S, 0.92 * S, 0.36 * S);
        fuselagePivot.add(speakerPod, horn);
        hornGeo.dispose();
        makeStrutBetween('tactical_pod_pylon_l', [L.bodyHalfW - 0.08 * S, 0.94 * S, 0.16 * S], [L.bodyHalfW + 0.14 * S, 0.94 * S, 0.16 * S], 0.032 * S, matDarkMetal, { embed: 0.02 * S, parent: fuselagePivot });

        // Bilateral tactical skid boarding step platforms
        const stepGeo = makeRoundedBox(0.18 * S, 0.036 * S, 1.06 * S, 0.008 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const step = makeMesh(`tactical_step_board_${sgn > 0 ? 'l' : 'r'}`, stepGeo, matRubber);
            step.position.set(sgn * (L.skidHalfW + 0.04 * S), L.rSkidTube + 0.14 * S, -0.14 * S);
            fuselagePivot.add(step);
            makeStrutBetween(`step_brace_f_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.skidHalfW, L.rSkidTube + 0.02 * S, 0.28 * S], [sgn * (L.skidHalfW + 0.04 * S), L.rSkidTube + 0.14 * S, 0.28 * S], 0.018 * S, matDarkMetal, { embed: 0.015 * S, parent: fuselagePivot });
            makeStrutBetween(`step_brace_r_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.skidHalfW, L.rSkidTube + 0.02 * S, -0.54 * S], [sgn * (L.skidHalfW + 0.04 * S), L.rSkidTube + 0.14 * S, -0.54 * S], 0.018 * S, matDarkMetal, { embed: 0.015 * S, parent: fuselagePivot });
        }
        stepGeo.dispose();
    }

    // 12. Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, [0.34 * S, L.cabinFloorY + 0.24 * S, 0.92 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', fuselagePivot, [-0.34 * S, L.cabinFloorY + 0.24 * S, 0.92 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('turret_muzzle', spotlightPitchPivot, [0.036 * S, 0, 0.16 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', fuselagePivot, [0.22 * S, L.roofY + 0.14 * S, -1.32 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-0.22 * S, L.roofY + 0.14 * S, -1.32 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_chopper_cabin', type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
        center: [0, 1.24 * S, 0.36 * S], halfExtents: [0.96 * S, 1.24 * S, 1.88 * S]
    });
    addCollider({
        name: 'col_chopper_tail', type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
        center: [0, L.tailBoomY + 0.16 * S, (L.boomStartZ + L.tailEndZ) * 0.5],
        halfExtents: [0.80 * S, 0.62 * S, Math.abs(L.boomStartZ - L.tailEndZ) * 0.54]
    });
    addCollider({
        name: 'col_chopper_rotor_disc', type: 'box', parentNode: mainRotorPivot, layer: 'vehicle',
        center: [0, 0.04 * S, 0], halfExtents: [L.rMainRotor, 0.12 * S, L.rMainRotor]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.rotorSpan.toFixed(4)),
            wheelRadius: Number(L.rSkidTube.toFixed(4))
        }
    });
}