// Asset: airport_helicopter | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Twin-turbine airport utility helicopter with spinning main/tail rotors, sliding cabin doors, and FLIR searchlight pod.

export const meta = {
    id: 'airport_helicopter',
    name: 'Airport Shuttle Helicopter',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_doors', 'spinning_rotors'],
    sceneTags: ['airport', 'helicopter', 'aircraft', 'aviation', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'airport_shuttle', options: ['airport_shuttle', 'coast_rescue', 'vip_executive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 5, step: 1 },
        hasSearchlightPod: { type: 'boolean', group: 'structure', default: true },
        doorOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Airport Shuttle', values: { colorway: 'airport_shuttle', accentColor: '', bladeCount: 4, hasSearchlightPod: true, doorOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light 2-Blade Charter', values: { colorway: 'vip_executive', accentColor: '', bladeCount: 2, hasSearchlightPod: false, doorOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 5-Blade Rescue', values: { colorway: 'coast_rescue', accentColor: '', bladeCount: 5, hasSearchlightPod: true, doorOpen: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Medevac Ops', values: { colorway: 'coast_rescue', accentColor: '#00E5FF', bladeCount: 5, hasSearchlightPod: true, doorOpen: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'VIP Executive Open', values: { colorway: 'vip_executive', accentColor: '#FF9E2C', bladeCount: 3, hasSearchlightPod: false, doorOpen: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['airport_control_tower', 'airport_baggage_tug', 'airport_helipad_beacon', 'airport_ground_marshaller'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeFuselageCockpitSection, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeBeveledExtrude,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['airport_shuttle', 'coast_rescue', 'vip_executive'], 'airport_shuttle');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 2, 5, 4);
    const hasSearchlightPod = options.hasSearchlightPod !== undefined ? Boolean(options.hasSearchlightPod) : true;
    const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasSearchlightPod, doorOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        airport_shuttle: {
            body: '#EEF5FB', stripe: '#2F6FD6', trim: '#2E3440',
            interior: '#3E4652', metal: '#B8C4D0', accent: '#FF9E2C',
            light: '#00E5FF', callsign: 'AIR-01', badge: 'AIRPORT OPS'
        },
        coast_rescue: {
            body: '#D93B3B', stripe: '#FFF6E5', trim: '#262C36',
            interior: '#3A414A', metal: '#C2CDD8', accent: '#FFBE0B',
            light: '#00E5FF', callsign: 'SAR-07', badge: 'RESCUE OPS'
        },
        vip_executive: {
            body: '#262C38', stripe: '#D4A24C', trim: '#1B1F27',
            interior: '#5A3A22', metal: '#C8D2DC', accent: '#FF9E2C',
            light: '#FF9E2C', callsign: 'VIP-09', badge: 'SKY CHARTER'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.airport_shuttle;
    const accentHex = resolveHex(accentColor, pal.accent);
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        rSkid: 0.055 * S,
        skidY: 0.055 * S,
        skidHalfX: 0.96 * S,
        bellyY: 0.56 * S,
        beltlineY: 1.16 * S,
        roofY: 1.96 * S,
        cabinHalfW: 0.88 * S,
        cabinFloorY: 0.66 * S,
        noseTipZ: 2.30 * S,
        cockpitFrontZ: 1.24 * S,
        cockpitRearZ: -1.12 * S,
        doorFrontZ: 0.28 * S,
        doorRearZ: -0.78 * S,
        doorSlideMax: 0.86 * S,
        rotorHubY: 2.82 * S,
        rotorZ: -0.18 * S,
        bladeLen: 3.15 * S,
        bladeChord: 0.28 * S,
        rHub: 0.22 * S,
        tailTipZ: -4.64 * S,
        tailRotorY: 1.94 * S,
        tailRotorZ: -4.56 * S,
        tailRotorX: 0.24 * S,
        rTailRotor: 0.44 * S,
        bladeCount,
        hasSearchlightPod: hasSearchlightPod ? 1 : 0
    });

    const matBody = makeMat('mat_heli_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24,
        metalness: 0.12, hdrClearcoat: 0.78, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_heli_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.26, metalness: 0.14, hdrClearcoat: 0.72
    });
    const matTrim = makeMat('mat_heli_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_heli_rubber', 'secondary_trim', {
        color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matInterior = makeMat('mat_heli_interior', 'cloth_accent', {
        color: pal.interior, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matMetal = makeMat('mat_heli_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_heli_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBladeTip = makeMat('mat_heli_blade_tip', 'primary_surface', {
        color: accentHex, roughness: 0.30, metalness: 0.08
    });
    const matGlass = makeMat('mat_heli_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.16,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matSpotlight = makeMat('mat_heli_spotlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.85 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.85, nightUseAccent: false
    });
    const matBeaconRed = makeMat('mat_heli_beacon_red', 'emissive_core', {
        color: '#FF3040', roughness: 0.12, metalness: 0.05,
        emissive: '#FF3040', emissiveIntensity: nightMode ? 1.7 : 0.35,
        dayEmissive: '#FF3040', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF3040', nightEmissiveIntensity: 1.7, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_heli_nav_green', 'emissive_core', {
        color: '#2EE66B', roughness: 0.12, metalness: 0.05,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.32,
        nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matHudGlow = makeMat('mat_heli_hud_glow', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.40,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalSideLivery = makeCanvasDecal('decal_heli_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.22, w, h * 0.34);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, h * 0.60, w, h * 0.10);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.badge, w * 0.5, h * 0.39, w * 0.86);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.06, transparent: true });

    const decalTailCode = makeCanvasDecal('decal_heli_tail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.06, h * 0.16, w * 0.88, h * 0.68);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(w * 0.06, h * 0.16, w * 0.88, h * 0.68);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 68px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.callsign, w * 0.5, h * 0.52, w * 0.80);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.05, transparent: true });

    const decalMfd = makeCanvasDecal('decal_heli_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#0D1824';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.52, h * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#1E4A36';
        ctx.fillRect(w * 0.52, h * 0.22, w * 0.38, h * 0.24);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('HDG 270', w * 0.71, h * 0.37, w * 0.34);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('RPM 100%', w * 0.71, h * 0.72, w * 0.34);
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.airport_shuttle;
        const ax = rHex(applied.accentColor, p.accent);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_heli_body) matByName.mat_heli_body.color.set(p.body);
        if (matByName.mat_heli_stripe) matByName.mat_heli_stripe.color.set(p.stripe);
        if (matByName.mat_heli_trim) matByName.mat_heli_trim.color.set(p.trim);
        if (matByName.mat_heli_interior) matByName.mat_heli_interior.color.set(p.interior);
        if (matByName.mat_heli_blade_tip) matByName.mat_heli_blade_tip.color.set(ax);
        if (matByName.mat_heli_hud_glow) {
            matByName.mat_heli_hud_glow.color.set(lx);
            setDayEmissive(matByName.mat_heli_hud_glow, lx, 0.40);
            setNightEmissive(matByName.mat_heli_hud_glow, lx, 1.45);
        }
    });

    // ---- 1. Single-Root Fuselage Pivot ----
    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-15, 15] }
    }));

    // ---- 2. Lower Fuselage Hull (Shared 10-Vertex Topology with Open Cabin Tub) ----
    const sAftClose = makeFuselageCockpitSection(0.46 * S, 1.42 * S, 1.42 * S, 0.72 * S, 0.36 * S, { closed: true, crownY: 1.56 * S });
    const sBulkRear = makeFuselageCockpitSection(0.84 * S, L.beltlineY, L.beltlineY, L.bellyY, 0.72 * S, { closed: true, crownY: L.beltlineY + 0.04 * S });
    const sCabinRear = makeFuselageCockpitSection(L.cabinHalfW, L.beltlineY, L.cabinFloorY, L.bellyY, 0.74 * S, { chineY: 0.74 * S });
    const sCabinMid = makeFuselageCockpitSection(L.cabinHalfW, L.beltlineY, L.cabinFloorY, L.bellyY, 0.74 * S, { chineY: 0.72 * S });
    const sCabinFwd = makeFuselageCockpitSection(0.82 * S, L.beltlineY - 0.04 * S, L.cabinFloorY, L.bellyY + 0.02 * S, 0.68 * S, { chineY: 0.74 * S });
    const sBulkFwd = makeFuselageCockpitSection(0.76 * S, L.beltlineY - 0.06 * S, L.beltlineY - 0.06 * S, L.bellyY + 0.04 * S, 0.62 * S, { closed: true, crownY: L.beltlineY - 0.02 * S });
    const sNoseMid = makeFuselageCockpitSection(0.56 * S, 1.02 * S, 1.02 * S, 0.68 * S, 0.42 * S, { closed: true, crownY: 1.08 * S });
    const sNoseTip = makeFuselageCockpitSection(0.18 * S, 0.88 * S, 0.88 * S, 0.78 * S, 0.12 * S, { closed: true, crownY: 0.92 * S });

    const hullPath = [
        [0, 0, -1.68 * S], [0, 0, -1.20 * S], [0, 0, -1.08 * S],
        [0, 0, 0.10 * S], [0, 0, 1.14 * S], [0, 0, 1.26 * S],
        [0, 0, 1.84 * S], [0, 0, 2.22 * S]
    ];
    const hullStations = [
        { t: 0.00, profile: sAftClose, scale: 1 },
        { t: 0.12, profile: sBulkRear, scale: 1 },
        { t: 0.16, profile: sCabinRear, scale: 1 },
        { t: 0.46, profile: sCabinMid, scale: 1 },
        { t: 0.72, profile: sCabinFwd, scale: 1 },
        { t: 0.76, profile: sBulkFwd, scale: 1 },
        { t: 0.90, profile: sNoseMid, scale: 1 },
        { t: 1.00, profile: sNoseTip, scale: 1 }
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPath, hullStations, {
        tubularSeg: lodSeg(24, 14), radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false
    }));
    const hullMesh = markNamedPart(makeMesh('heli_lower_hull', hullGeo, matBody));
    fuselagePivot.add(hullMesh);
    hullGeo.dispose();

    // Nose radome cap (watertight lathe rotated to +Z)
    const radomeGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.01 * S], [0.21 * S, 0.06 * S], [0.14 * S, 0.14 * S], [0, 0.18 * S]
    ], lodSeg(16, 10));
    radomeGeo.rotateX(Math.PI * 0.5);
    const radome = makeMesh('heli_nose_radome', radomeGeo, matTrim);
    radome.position.set(0, 0.84 * S, 2.16 * S);
    fuselagePivot.add(radome);
    radomeGeo.dispose();

    // Side belly sponsors & livery mounting panels
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`heli_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.34 * S, 1.86 * S, 0.028 * S, 2, 2.4)), matBody);
        sponson.position.set(sgn * (L.cabinHalfW - 0.02 * S), 0.88 * S, -0.06 * S);
        fuselagePivot.add(sponson);

        mountSurfaceDecal(`decal_livery_${tag}`, sponson, decalSideLivery, [1.56 * S, 0.24 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: fuselagePivot
        });
    }

    // ---- 3. Cabin Greenhouse, Roof Deck, Pillars & Windshield ----
    const cabinRoof = markNamedPart(makeMesh('heli_cabin_roof', bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.14 * S, 2.02 * S, 0.045 * S, 2, 2.5)), matBody));
    cabinRoof.position.set(0, L.roofY - 0.04 * S, -0.18 * S);
    fuselagePivot.add(cabinRoof);

    // Rear cabin bulkhead wall
    const rearWall = makeMesh('heli_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(1.62 * S, 0.84 * S, 0.22 * S, 0.03 * S, 2, 2.5)), matBody);
    rearWall.position.set(0, 1.54 * S, -1.16 * S);
    fuselagePivot.add(rearWall);

    // Structural windshield & cabin pillars
    const pillarPairs = [
        ['pillar_a_l', [0.70 * S, L.beltlineY - 0.06 * S, 1.24 * S], [0.58 * S, L.roofY - 0.06 * S, 0.74 * S]],
        ['pillar_a_r', [-0.70 * S, L.beltlineY - 0.06 * S, 1.24 * S], [-0.58 * S, L.roofY - 0.06 * S, 0.74 * S]],
        ['pillar_center', [0, L.beltlineY - 0.06 * S, 1.38 * S], [0, L.roofY - 0.06 * S, 0.80 * S]],
        ['pillar_b_l', [0.78 * S, L.beltlineY - 0.04 * S, L.doorFrontZ + 0.06 * S], [0.68 * S, L.roofY - 0.06 * S, L.doorFrontZ + 0.02 * S]],
        ['pillar_b_r', [-0.78 * S, L.beltlineY - 0.04 * S, L.doorFrontZ + 0.06 * S], [-0.68 * S, L.roofY - 0.06 * S, L.doorFrontZ + 0.02 * S]],
        ['pillar_c_l', [0.78 * S, L.beltlineY - 0.04 * S, L.doorRearZ - 0.06 * S], [0.68 * S, L.roofY - 0.06 * S, L.doorRearZ - 0.06 * S]],
        ['pillar_c_r', [-0.78 * S, L.beltlineY - 0.04 * S, L.doorRearZ - 0.06 * S], [-0.68 * S, L.roofY - 0.06 * S, L.doorRearZ - 0.06 * S]]
    ];
    for (const [pName, pA, pB] of pillarPairs) {
        makeStrutBetween(pName, pA, pB, 0.036 * S, matTrim, { embed: 0.03 * S, radialSeg: 8, parent: fuselagePivot });
    }

    // Sloped front panoramic windshield
    const wsLen = Math.hypot(L.roofY - L.beltlineY, 1.32 * S - 0.76 * S);
    const wsPitch = Math.atan2(1.32 * S - 0.76 * S, L.roofY - L.beltlineY);
    const windshield = makeMesh('heli_windshield_glass', makeRoundedBox(1.24 * S, wsLen * 0.96, 0.028 * S, 0.010 * S, 1, 2.8), matGlass, false);
    windshield.position.set(0, (L.beltlineY + L.roofY) * 0.5 - 0.04 * S, 1.04 * S);
    windshield.rotation.x = -wsPitch;
    windshield.userData.aoOccluder = false;
    fuselagePivot.add(windshield);

    // Side cockpit quarter windows (forward of sliding doors)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideGlass = makeMesh(`heli_cockpit_glass_${tag}`, makeRoundedBox(0.024 * S, 0.68 * S, 0.78 * S, 0.008 * S, 1, 2.8), matGlass, false);
        sideGlass.position.set(sgn * 0.72 * S, 1.52 * S, 0.74 * S);
        sideGlass.rotation.z = sgn * 0.14;
        sideGlass.userData.aoOccluder = false;
        fuselagePivot.add(sideGlass);
    }

    // ---- 4. Cockpit & Passenger Cabin Interior ----
    const dashHousing = makeMesh('heli_dash_console', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.34 * S, 0.42 * S, 0.028 * S, 2, 2.5)), matTrim);
    dashHousing.position.set(0, L.cabinFloorY + 0.38 * S, 1.14 * S);
    fuselagePivot.add(dashHousing);

    mountSurfaceDecal('decal_cockpit_mfd', dashHousing, decalMfd, [0.88 * S, 0.22 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: fuselagePivot
    });

    // Twin pilot seats + cyclic control sticks
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * 0.36 * S;
        const seatBase = makeMesh(`pilot_seat_base_${tag}`, makeRoundedBox(0.42 * S, 0.12 * S, 0.42 * S, 0.025 * S, 2, 2.5), matInterior);
        seatBase.position.set(sx, L.cabinFloorY + 0.14 * S, 0.70 * S);
        const seatBack = makeMesh(`pilot_seat_back_${tag}`, makeRoundedBox(0.40 * S, 0.56 * S, 0.11 * S, 0.025 * S, 2, 2.5), matInterior);
        seatBack.position.set(sx, L.cabinFloorY + 0.44 * S, 0.52 * S);
        seatBack.rotation.x = -0.14;
        const headrest = makeMesh(`pilot_headrest_${tag}`, makeRoundedBox(0.24 * S, 0.16 * S, 0.10 * S, 0.024 * S, 2, 2.4), matTrim);
        headrest.position.set(sx, L.cabinFloorY + 0.78 * S, 0.48 * S);
        fuselagePivot.add(seatBase, seatBack, headrest);

        makeStrutBetween(`cyclic_stick_${tag}`, [sx, L.cabinFloorY + 0.02 * S, 0.96 * S], [sx, L.cabinFloorY + 0.46 * S, 0.88 * S], 0.016 * S, matDarkMetal, { embed: 0.02 * S, parent: fuselagePivot });
    }

    // Aft passenger bench
    const paxBench = makeMesh('heli_pax_bench', makeRoundedBox(1.36 * S, 0.14 * S, 0.44 * S, 0.026 * S, 2, 2.5), matInterior);
    paxBench.position.set(0, L.cabinFloorY + 0.16 * S, -0.68 * S);
    const paxBack = makeMesh('heli_pax_backrest', makeRoundedBox(1.36 * S, 0.52 * S, 0.12 * S, 0.026 * S, 2, 2.5), matInterior);
    paxBack.position.set(0, L.cabinFloorY + 0.46 * S, -0.92 * S);
    fuselagePivot.add(paxBench, paxBack);

    // ---- 5. Articulated Sliding Cabin Doors (Prismatic Slide) ----
    const doorLen = L.doorFrontZ - L.doorRearZ;
    const doorMidZ = (L.doorFrontZ + L.doorRearZ) * 0.5;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        // Exterior slide rails on fuselage
        makeStrutBetween(`door_rail_top_${side}`, [sgn * 0.76 * S, L.roofY - 0.12 * S, L.doorFrontZ], [sgn * 0.76 * S, L.roofY - 0.12 * S, L.doorRearZ - L.doorSlideMax], 0.020 * S, matDarkMetal, { embed: 0.02 * S, parent: fuselagePivot });
        makeStrutBetween(`door_rail_bot_${side}`, [sgn * 0.86 * S, L.beltlineY - 0.06 * S, L.doorFrontZ], [sgn * 0.86 * S, L.beltlineY - 0.06 * S, L.doorRearZ - L.doorSlideMax], 0.020 * S, matDarkMetal, { embed: 0.02 * S, parent: fuselagePivot });

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, fuselagePivot, [sgn * 0.84 * S, 1.48 * S, doorMidZ], {
            role: 'cabin_door_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.doorSlideMax, 0] }, defaultOpenRatio: doorOpen
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { pos: [0, 0, -doorOpen * L.doorSlideMax] });

        const doorLower = makeMesh(`door_lower_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.44 * S, doorLen, 0.016 * S, 2, 2.6)), matBody);
        doorLower.position.set(0, -0.34 * S, 0);
        const doorStripe = makeMesh(`door_stripe_${side}`, makeRoundedBox(0.072 * S, 0.12 * S, doorLen - 0.02 * S, 0.012 * S, 1, 2.6), matStripe);
        doorStripe.position.set(0, -0.30 * S, 0);
        const doorFrame = makeMesh(`door_window_frame_${side}`, makeRecessedPanel(0.065 * S, 0.56 * S, doorLen, 0.055 * S, 0.025 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        doorFrame.position.set(-sgn * 0.04 * S, 0.14 * S, 0);
        const doorGlass = makeMesh(`door_window_glass_${side}`, makeRoundedBox(0.020 * S, 0.45 * S, doorLen - 0.12 * S, 0.006 * S, 1, 2.8), matGlass, false);
        doorGlass.position.set(-sgn * 0.03 * S, 0.14 * S, 0);
        doorGlass.userData.aoOccluder = false;
        const doorHandle = makeMesh(`door_handle_${side}`, makeRoundedBox(0.032 * S, 0.045 * S, 0.14 * S, 0.008 * S, 1, 2.6), matMetal);
        doorHandle.position.set(sgn * 0.042 * S, -0.18 * S, doorLen * 0.34);
        doorHost.add(doorLower, doorStripe, doorFrame, doorGlass, doorHandle);
    }

    // ---- 6. Twin-Turbine Doghouse Cowling, Intakes & Exhausts ----
    const doghouseGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, L.roofY - 0.02 * S, -1.48 * S], [0, L.roofY + 0.02 * S, -0.82 * S], [0, L.roofY + 0.04 * S, -0.10 * S], [0, L.roofY - 0.01 * S, 0.54 * S]],
        [
            { t: 0.00, profile: 'd_trim', scaleX: 0.28 * S, scaleY: 0.34 * S },
            { t: 0.32, profile: 'd_trim', scaleX: 0.52 * S, scaleY: 0.58 * S },
            { t: 0.72, profile: 'd_trim', scaleX: 0.50 * S, scaleY: 0.54 * S },
            { t: 1.00, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.38 * S }
        ],
        { tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(14, 10), normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    ));
    fuselagePivot.add(markNamedPart(makeMesh('heli_engine_doghouse', doghouseGeo, matBody)));
    doghouseGeo.dispose();

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0.01 * S], [0.14 * S, 0.16 * S], [0.11 * S, 0.34 * S], [0.08 * S, 0.34 * S], [0, 0.24 * S]
    ], lodSeg(14, 10));
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intake = makeMesh(`turbine_intake_${tag}`, makeRecessedPanel(0.26 * S, 0.22 * S, 0.16 * S, 0.032 * S, 0.09 * S, 0.010 * S), matTrim);
        intake.position.set(sgn * 0.28 * S, L.roofY + 0.26 * S, 0.46 * S);
        fuselagePivot.add(intake);

        const nozzle = makeMesh(`turbine_exhaust_${tag}`, exhaustGeo, matDarkMetal);
        nozzle.position.set(sgn * 0.28 * S, L.roofY + 0.24 * S, -1.24 * S);
        nozzle.rotation.y = sgn * 0.28;
        fuselagePivot.add(nozzle);

        // Side engine louver vents
        const louver = makeMesh(`engine_louver_${tag}`, makeRecessedPanel(0.06 * S, 0.22 * S, 0.58 * S, 0.025 * S, 0.025 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        louver.position.set(sgn * 0.54 * S, L.roofY + 0.20 * S, -0.52 * S);
        fuselagePivot.add(louver);
    }
    exhaustGeo.dispose();

    // ---- 7. Main Rotor Mast, Swashplate & Spinning Blades ----
    const mastShaft = makeMesh('rotor_mast_shaft', makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.16 * S, 0.12 * S], [0.09 * S, 0.16 * S], [0.09 * S, 0.46 * S], [0, 0.46 * S]
    ], lodSeg(14, 10)), matDarkMetal);
    mastShaft.position.set(0, L.roofY + 0.36 * S, L.rotorZ);
    const swashplate = makeMesh('rotor_swashplate', makeLatheProfile([
        [0, 0], [0.22 * S, 0.02 * S], [0.22 * S, 0.08 * S], [0, 0.10 * S]
    ], lodSeg(14, 10)), matMetal);
    swashplate.position.set(0, L.roofY + 0.58 * S, L.rotorZ);
    fuselagePivot.add(mastShaft, swashplate);

    const mainRotorPivot = markNamedPart(mountPivotAtLocal('main_rotor_pivot', fuselagePivot, [0, L.rotorHubY, L.rotorZ], {
        role: 'rotor_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 240, spinAxis: 'y' }
    }));

    const hubDomeGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rHub, -0.04 * S], [L.rHub * 1.04, 0.04 * S], [L.rHub * 0.62, 0.14 * S], [0, 0.17 * S]
    ], lodSeg(16, 10));
    mainRotorPivot.add(markNamedPart(makeMesh('main_rotor_hub', hubDomeGeo, matTrim)));
    hubDomeGeo.dispose();

    const bladeGeo = makeLoftSurface(
        [[0.20 * S, 0.02 * S, 0], [L.bladeLen * 0.55, 0.01 * S, 0], [L.bladeLen - 0.34 * S, -0.02 * S, 0]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.044 * S, chord: L.bladeChord * 0.85 },
            { t: 0.5, profile: 'airfoil', thickness: 0.036 * S, chord: L.bladeChord },
            { t: 1.0, profile: 'airfoil', thickness: 0.028 * S, chord: L.bladeChord * 0.96 }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const bladeTipGeo = makeLoftSurface(
        [[L.bladeLen - 0.36 * S, -0.02 * S, 0], [L.bladeLen, -0.035 * S, 0]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.028 * S, chord: L.bladeChord * 0.96 },
            { t: 1.0, profile: 'airfoil', thickness: 0.018 * S, chord: L.bladeChord * 0.72 }
        ],
        { tubularSeg: 4, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );

    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2 + Math.PI * 0.25;
        const armGrp = makeGroup(`main_blade_arm_${i + 1}`);
        armGrp.rotation.y = ang;
        const grip = makeMesh(`blade_grip_${i + 1}`, makeRoundedBox(0.24 * S, 0.07 * S, 0.11 * S, 0.014 * S, 1, 2.5), matMetal);
        grip.position.set(0.18 * S, 0.02 * S, 0);
        const blade = makeMesh(`main_rotor_blade_${i + 1}`, bladeGeo, matTrim);
        const tip = makeMesh(`main_rotor_tip_${i + 1}`, bladeTipGeo, matBladeTip);
        armGrp.add(grip, blade, tip);
        mainRotorPivot.add(armGrp);
    }
    bladeGeo.dispose();
    bladeTipGeo.dispose();

    // ---- 8. Tail Boom, Horizontal Stabilizers, Vertical Fin & Tail Rotor ----
    const tailBoomGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 1.34 * S, -1.42 * S], [0, 1.44 * S, -2.96 * S], [0, 1.56 * S, L.tailTipZ]],
        [
            { t: 0.0, profile: 'circle', scaleX: 0.42 * S, scaleY: 0.46 * S },
            { t: 0.5, profile: 'circle', scaleX: 0.25 * S, scaleY: 0.28 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.14 * S, scaleY: 0.18 * S }
        ],
        { tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(14, 10), normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    ));
    fuselagePivot.add(markNamedPart(makeMesh('heli_tail_boom', tailBoomGeo, matBody)));
    tailBoomGeo.dispose();

    // Dorsal tail driveshaft cover
    const shaftCoverGeo = makeLoftSurface(
        [[0, 1.72 * S, -1.36 * S], [0, 1.71 * S, -4.40 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.11 * S, scaleY: 0.14 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.07 * S, scaleY: 0.09 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    fuselagePivot.add(makeMesh('tail_driveshaft_cover', shaftCoverGeo, matStripe));
    shaftCoverGeo.dispose();

    // Horizontal stabilizer + endplate winglets
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hStabGeo = makeLoftSurface(
            [[sgn * 0.16 * S, 1.52 * S, -3.66 * S], [sgn * 0.88 * S, 1.54 * S, -3.76 * S]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.075 * S, chord: 0.44 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.34 * S }
            ],
            { tubularSeg: 4, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        fuselagePivot.add(makeMesh(`tail_hstab_${tag}`, hStabGeo, matBody));
        hStabGeo.dispose();

        const winglet = makeMesh(`tail_winglet_${tag}`, makeRoundedBox(0.036 * S, 0.32 * S, 0.36 * S, 0.010 * S, 1, 2.5), matStripe);
        winglet.position.set(sgn * 0.89 * S, 1.56 * S, -3.76 * S);
        fuselagePivot.add(winglet);
    }

    // Swept vertical tail fin (beveled extrude on X axis)
    const finPts = [
        [-0.36 * S, -0.32 * S], [0.34 * S, -0.32 * S],
        [0.14 * S, 0.86 * S], [-0.34 * S, 0.86 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.14 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.04 * S }));
    const tailFin = markNamedPart(makeMesh('heli_vertical_fin', finGeo, matBody));
    tailFin.position.set(0, 1.62 * S, -4.64 * S);
    fuselagePivot.add(tailFin);
    finGeo.dispose();

    // Tail registration code decals (sized cleanly inside fin chord)
    for (const sgn of [-1, 1]) {
        mountSurfaceDecal(`decal_tail_${sgn > 0 ? 'l' : 'r'}`, tailFin, decalTailCode, [0.42 * S, 0.16 * S], {
            face: sgn > 0 ? '+x' : '-x', offsetUV: [0, 0.18 * S], surfaceOffset: 0.005 * S, parent: fuselagePivot
        });
    }

    // Ventral tail-bumper stinger skid
    makeStrutBetween('tail_stinger_strut', [0, 1.38 * S, -4.46 * S], [0, 0.86 * S, -4.68 * S], 0.028 * S, matDarkMetal, { embed: 0.04 * S, parent: fuselagePivot });
    const stingerShoe = makeMesh('tail_stinger_shoe', makeRoundedBox(0.07 * S, 0.05 * S, 0.22 * S, 0.014 * S, 1, 2.6), matRubber);
    stingerShoe.position.set(0, 0.86 * S, -4.68 * S);
    fuselagePivot.add(stingerShoe);

    // Tail rotor gearbox & spinning 4-blade tail rotor
    makeStrutBetween('tail_gearbox_shaft', [0.02 * S, L.tailRotorY, L.tailRotorZ], [L.tailRotorX, L.tailRotorY, L.tailRotorZ], 0.065 * S, matDarkMetal, { embed: 0.04 * S, parent: fuselagePivot });

    const tailRotorPivot = markNamedPart(mountPivotAtLocal('tail_rotor_pivot', fuselagePivot, [L.tailRotorX, L.tailRotorY, L.tailRotorZ], {
        role: 'tail_rotor_spin', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 880, spinAxis: 'x' }
    }));
    const tHubGeo = makeLatheProfile([[0, -0.04 * S], [0.08 * S, -0.03 * S], [0.08 * S, 0.04 * S], [0, 0.07 * S]], 12);
    tHubGeo.rotateZ(-Math.PI * 0.5);
    tailRotorPivot.add(makeMesh('tail_rotor_hub', tHubGeo, matMetal));
    tHubGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const tArm = makeGroup(`tail_blade_arm_${i + 1}`);
        tArm.rotation.x = (i / 4) * Math.PI * 2;
        const tBlade = makeMesh(`tail_blade_${i + 1}`, makeRoundedBox(0.018 * S, L.rTailRotor - 0.08 * S, 0.085 * S, 0.006 * S, 1, 2.6), matTrim);
        tBlade.position.set(0.02 * S, (L.rTailRotor - 0.08 * S) * 0.5 + 0.04 * S, 0);
        const tTip = makeMesh(`tail_blade_tip_${i + 1}`, makeRoundedBox(0.020 * S, 0.09 * S, 0.082 * S, 0.005 * S, 1, 2.6), matBladeTip);
        tTip.position.set(0.02 * S, L.rTailRotor - 0.01 * S, 0);
        tArm.add(tBlade, tTip);
        tailRotorPivot.add(tArm);
    }

    // ---- 9. Landing Skids, Cross-Tubes & Boarding Steps ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.skidHalfX;
        const skidPts = [
            [sx, L.skidY, -1.14 * S], [sx, L.skidY, 0.25 * S],
            [sx, L.skidY, 1.48 * S], [sx, L.skidY + 0.10 * S, 1.68 * S], [sx, L.skidY + 0.24 * S, 1.80 * S]
        ];
        const skidGeo = makeTaperedTube(skidPts, L.rSkid, lodSeg(16, 10), lodSeg(10, 8), { capEnds: true });
        fuselagePivot.add(markNamedPart(makeMesh(`landing_skid_${tag}`, skidGeo, matDarkMetal)));
        skidGeo.dispose();

        // Rubber wear shoes on skid bottom
        for (const [idx, sz] of [[-0.82 * S], [0.92 * S]].entries()) {
            const shoe = makeMesh(`skid_shoe_${tag}_${idx + 1}`, makeRoundedBox(0.13 * S, 0.045 * S, 0.34 * S, 0.012 * S, 1, 2.5), matRubber);
            shoe.position.set(sx, L.skidY - 0.012 * S, sz[0]);
            fuselagePivot.add(shoe);
        }

        // Front & rear angled cross-struts embedding cleanly into skid and belly
        makeStrutBetween(`skid_strut_f_${tag}`, [sx, L.skidY, 0.88 * S], [sgn * 0.56 * S, L.bellyY + 0.08 * S, 0.78 * S], 0.042 * S, matDarkMetal, { embed: 0.04 * S, parent: fuselagePivot });
        makeStrutBetween(`skid_strut_r_${tag}`, [sx, L.skidY, -0.66 * S], [sgn * 0.56 * S, L.bellyY + 0.08 * S, -0.62 * S], 0.042 * S, matDarkMetal, { embed: 0.04 * S, parent: fuselagePivot });

        // Side boarding step bar
        const stepBar = makeMesh(`boarding_step_${tag}`, makeRoundedBox(0.14 * S, 0.036 * S, 1.10 * S, 0.010 * S, 1, 2.6), matMetal);
        stepBar.position.set(sgn * (L.skidHalfX - 0.10 * S), 0.34 * S, -0.18 * S);
        fuselagePivot.add(stepBar);
    }

    // ---- 10. Hero Asymmetry: Starboard Rescue Hoist, Port Pitot & Dorsal VHF Antennas ----
    if (L.hasSearchlightPod) {
        // Asymmetric starboard (-X) rescue winch hoist above sliding door
        const hoistArm = makeStrutBetween('rescue_hoist_arm', [-0.62 * S, L.roofY - 0.04 * S, -0.16 * S], [-1.06 * S, L.roofY - 0.04 * S, -0.16 * S], 0.042 * S, matDarkMetal, { embed: 0.04 * S, parent: fuselagePivot });
        const hoistDrum = makeMesh('rescue_hoist_drum', makeRoundedBox(0.24 * S, 0.22 * S, 0.36 * S, 0.035 * S, 2, 2.4), matBladeTip);
        hoistDrum.position.set(-1.02 * S, L.roofY - 0.04 * S, -0.16 * S);
        const hoistHook = makeMesh('rescue_hoist_hook', makeRoundedBox(0.07 * S, 0.14 * S, 0.07 * S, 0.014 * S, 1, 2.5), matMetal);
        hoistHook.position.set(-1.04 * S, L.roofY - 0.22 * S, -0.16 * S);
        fuselagePivot.add(hoistArm, hoistDrum, hoistHook);

        // Articulated chin FLIR / searchlight turret pod
        const slYaw = markNamedPart(mountPivotAtLocal('searchlight_yaw_pivot', fuselagePivot, [0, L.bellyY + 0.02 * S, 1.56 * S], {
            role: 'sensor_turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-120, 120] }
        }));
        const slMount = makeMesh('searchlight_mount', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.12 * S, -0.10 * S], [0, -0.10 * S]], 12), matDarkMetal);
        slYaw.add(slMount);

        const slPitch = markNamedPart(mountPivotAtLocal('searchlight_pitch_pivot', slYaw, [0, -0.16 * S, 0], {
            role: 'sensor_turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 20] }
        }));
        const slBall = makeMesh('searchlight_gimbal', makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.07 * S, 2, 2.2), matTrim);
        const slLens = makeMesh('searchlight_lens', makeRoundedBox(0.14 * S, 0.12 * S, 0.04 * S, 0.02 * S, 1, 2.6), matSpotlight, false);
        slLens.position.set(0, 0, 0.115 * S);
        slPitch.add(slBall, slLens);
    }

    // Port (+X) pitot sensor boom + dorsal VHF antenna aft of main rotor
    makeStrutBetween('pitot_sensor_l', [0.46 * S, 0.92 * S, 1.72 * S], [0.58 * S, 0.94 * S, 2.08 * S], 0.014 * S, matMetal, { embed: 0.03 * S, parent: fuselagePivot });
    makeStrutBetween('vhf_antenna_dorsal', [0, 1.66 * S, -2.55 * S], [0, 2.14 * S, -2.74 * S], 0.012 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });

    // ---- 11. Aviation Navigation Lights & Anti-Collision Beacons ----
    const navPort = makeMesh('nav_light_port_l', makeRoundedBox(0.06 * S, 0.055 * S, 0.11 * S, 0.016 * S, 1, 2.5), matBeaconRed, false);
    navPort.position.set(L.cabinHalfW + 0.05 * S, 0.88 * S, 0.56 * S);
    const navStbd = makeMesh('nav_light_stbd_r', makeRoundedBox(0.06 * S, 0.055 * S, 0.11 * S, 0.016 * S, 1, 2.5), matNavGreen, false);
    navStbd.position.set(-(L.cabinHalfW + 0.05 * S), 0.88 * S, 0.56 * S);
    const tailBeacon = makeMesh('tail_anticollision_beacon', makeRoundedBox(0.08 * S, 0.10 * S, 0.10 * S, 0.024 * S, 1, 2.4), matBeaconRed, false);
    tailBeacon.position.set(0, 2.50 * S, -4.74 * S);
    const noseLandingLight = makeMesh('nose_landing_light', makeRoundedBox(0.18 * S, 0.075 * S, 0.04 * S, 0.016 * S, 1, 2.6), matSpotlight, false);
    noseLandingLight.position.set(0, 0.78 * S, 2.20 * S);
    const hudBar = makeMesh('cockpit_hud_accent', makeRoundedBox(0.56 * S, 0.028 * S, 0.04 * S, 0.008 * S, 1, 2.6), matHudGlow, false);
    hudBar.position.set(0, L.cabinFloorY + 0.56 * S, 1.12 * S);
    fuselagePivot.add(navPort, navStbd, tailBeacon, noseLandingLight, hudBar);

    // ---- 12. Sockets & Analytical Colliders ----
    addSocket('driver_seat', fuselagePivot, [0.36 * S, L.cabinFloorY + 0.24 * S, 0.70 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', fuselagePivot, [0.36 * S, L.cabinFloorY + 0.24 * S, -0.66 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_2', fuselagePivot, [-0.36 * S, L.cabinFloorY + 0.24 * S, -0.66 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('vfx_exhaust_l', fuselagePivot, [0.36 * S, L.roofY + 0.24 * S, -1.56 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('vfx_exhaust_r', fuselagePivot, [-0.36 * S, L.roofY + 0.24 * S, -1.56 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_heli_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, 1.24 * S, 0.24 * S], halfExtents: [1.04 * S, 1.24 * S, 2.12 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_heli_tailboom', type: 'box', parentNode: fuselagePivot,
        center: [0, 1.64 * S, -3.28 * S], halfExtents: [0.46 * S, 0.74 * S, 1.72 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_heli_rotor_disc', type: 'box', parentNode: mainRotorPivot,
        center: [0, 0.04 * S, 0], halfExtents: [L.bladeLen, 0.14 * S, L.bladeLen], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number((L.bladeLen * 2).toFixed(4)),
            wheelRadius: Number(L.rSkid.toFixed(4))
        }
    });
}