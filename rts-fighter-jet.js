// Asset: rts_fighter_jet | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Single-seat stylized RTS tactical fighter jet with open-bay cockpit, hinged bubble canopy,
// telescoping actuator, twin canted stabilizers, articulated control surfaces, and tricycle gear.

export const meta = {
    id: 'rts_fighter_jet',
    name: 'RTS Tactical Fighter Jet',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_canopy', 'retractable_gear', 'missile_hardpoints'],
    sceneTags: ['rts', 'aircraft', 'fighter_jet', 'military', 'tactical', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'air_superiority', options: ['air_superiority', 'desert_viper', 'night_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasOrdnance: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Air Superiority',
            values: { colorway: 'air_superiority', accentColor: '', wingSpan: 5.6, hasOrdnance: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Interceptor',
            values: { colorway: 'desert_viper', accentColor: '', wingSpan: 4.8, hasOrdnance: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Strike Open',
            values: { colorway: 'air_superiority', accentColor: '#FF9E2C', wingSpan: 6.4, hasOrdnance: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Stealth Ops',
            values: { colorway: 'night_stealth', accentColor: '#00E5FF', wingSpan: 5.2, hasOrdnance: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Recon Clean Open',
            values: { colorway: 'desert_viper', accentColor: '#FF3B6B', wingSpan: 6.0, hasOrdnance: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_mobile_sam_launcher', 'rts_tactical_gunship', 'rts_command_radar_truck', 'rts_airstrip_hangar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['air_superiority', 'desert_viper', 'night_stealth'], 'air_superiority');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanVal = clamp(options.wingSpan, 4.8, 6.4, 5.6);
    const hasOrdnance = options.hasOrdnance !== undefined ? Boolean(options.hasOrdnance) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanVal, hasOrdnance, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        air_superiority: {
            body: '#8E9AA8', belly: '#B6C1CC', trim: '#343B46',
            accent: '#2F6FD6', canopy: '#D8B25C', light: '#00E5FF', decalText: '#1D2430'
        },
        desert_viper: {
            body: '#C9AD82', belly: '#DFCFAF', trim: '#4A4338',
            accent: '#C93B4B', canopy: '#C8A452', light: '#FF9E2C', decalText: '#3A2E22'
        },
        night_stealth: {
            body: '#323842', belly: '#232830', trim: '#191D24',
            accent: '#00B8D4', canopy: '#9EB8D0', light: '#00E5FF', decalText: '#D6E2EE'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.air_superiority;
    const lightHex = resolveHex(accentColor, pal.light);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        wingSpan: wingSpanVal * S,
        halfSpan: wingSpanVal * 0.5 * S,
        fuselageRearZ: -2.75 * S,
        fuselageFrontZ: 3.18 * S,
        bellyY: 0.78 * S,
        beltlineY: 1.36 * S,
        cockpitFrontZ: 1.62 * S,
        cockpitRearZ: 0.10 * S,
        cockpitW: 0.86 * S,
        cockpitHalfW: 0.43 * S,
        tubDepth: 0.48 * S,
        cockpitFloorY: 0.88 * S,
        rWheel: 0.25 * S,
        rNoseWheel: 0.20 * S,
        tireW: 0.16 * S,
        noseGearZ: 1.96 * S,
        mainGearZ: -0.68 * S,
        mainGearX: 0.92 * S,
        hasOrdnance
    });

    const matBody = makeMat('mat_jet_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.30, roleProfile.roughnessLadder.armorOrPaint),
        metalness: 0.22, hdrClearcoat: 0.42, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.14, microKind: 'carbon_weave'
    });
    const matAccent = makeMat('mat_jet_accent', 'primary_surface', {
        color: accentHex, roughness: 0.34, metalness: 0.22
    });
    const matDarkMetal = makeMat('mat_jet_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_jet_chrome', 'metal_hardware', {
        color: '#CFD8E2', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSeat = makeMat('mat_jet_seat', 'cloth_accent', {
        color: '#2B303A', roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matMissileBody = makeMat('mat_jet_ordnance', 'secondary_trim', {
        color: '#E6ECF2', roughness: 0.44, metalness: 0.12
    });
    const matTire = makeMat('mat_jet_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jet_rim', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_jet_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_jet_caliper', 'primary_surface', {
        color: '#C93B4B', roughness: 0.32, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matCanopyGlass = makeMat('mat_jet_canopy_glass', 'glass_clear', {
        color: pal.canopy, roughness: 0.08, metalness: 0.22,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matHudGlass = makeMat('mat_jet_hud_glass', 'glass_clear', {
        color: '#7CF5FF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matThruster = makeMat('mat_jet_thruster', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.08,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.38,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavGreen = makeMat('mat_jet_nav_green', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.06,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matNavRed = makeMat('mat_jet_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const decalRoundelMat = makeCanvasDecal('mat_decal_roundel', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.fillStyle = '#1D2B44';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const aOut = -Math.PI * 0.5 + (i * Math.PI * 2) / 5;
            const aIn = aOut + Math.PI / 5;
            const xo = cx + Math.cos(aOut) * rOut * 0.58;
            const yo = cy + Math.sin(aOut) * rOut * 0.58;
            const xi = cx + Math.cos(aIn) * rOut * 0.25;
            const yi = cy + Math.sin(aIn) * rOut * 0.25;
            if (i === 0) ctx.moveTo(xo, yo);
            else ctx.lineTo(xo, yo);
            ctx.lineTo(xi, yi);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.12 });

    const decalTailMat = makeCanvasDecal('mat_decal_tail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.08, h * 0.14, w * 0.84, h * 0.12);
        ctx.fillStyle = pal.decalText;
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VF-07', w * 0.5, h * 0.54, w * 0.82);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.18, h * 0.78, w * 0.64, h * 0.07);
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.air_superiority;
        const lx = rHex(applied.accentColor, p.light);
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_jet_body) matByName.mat_jet_body.color.set(p.body);
        if (matByName.mat_jet_trim) matByName.mat_jet_trim.color.set(p.trim);
        if (matByName.mat_jet_accent) matByName.mat_jet_accent.color.set(ax);
        if (matByName.mat_jet_canopy_glass) matByName.mat_jet_canopy_glass.color.set(p.canopy);
        if (matByName.mat_jet_thruster) {
            matByName.mat_jet_thruster.color.set(lx);
            setDayEmissive(matByName.mat_jet_thruster, lx, 0.38);
            setNightEmissive(matByName.mat_jet_thruster, lx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-15, 15], z: [-45, 45] }
    }));

    const zList = [
        L.fuselageRearZ,
        -1.65 * S,
        -0.55 * S,
        L.cockpitRearZ - 0.08 * S,
        L.cockpitRearZ,
        (L.cockpitRearZ + L.cockpitFrontZ) * 0.5,
        L.cockpitFrontZ,
        L.cockpitFrontZ + 0.08 * S,
        2.35 * S,
        L.fuselageFrontZ
    ];
    const zSpan = L.fuselageFrontZ - L.fuselageRearZ;
    const fuselagePts = zList.map((z) => [0, 0, z]);
    const tAt = (z) => (z - L.fuselageRearZ) / zSpan;

    const fuselageStations = [
        { t: tAt(zList[0]), profile: makeFuselageCockpitSection(0.68 * S, 1.32 * S, 1.32 * S, 0.84 * S, 0.34 * S, { closed: true, crownY: 1.38 * S, chineY: 1.08 * S }) },
        { t: tAt(zList[1]), profile: makeFuselageCockpitSection(0.84 * S, 1.38 * S, 1.38 * S, 0.80 * S, 0.42 * S, { closed: true, crownY: 1.46 * S, chineY: 1.08 * S }) },
        { t: tAt(zList[2]), profile: makeFuselageCockpitSection(0.92 * S, 1.40 * S, 1.40 * S, L.bellyY, 0.44 * S, { closed: true, crownY: 1.50 * S, chineY: 1.08 * S }) },
        { t: tAt(zList[3]), profile: makeFuselageCockpitSection(0.76 * S, L.beltlineY, L.beltlineY, L.bellyY, L.cockpitHalfW, { closed: true, crownY: L.beltlineY + 0.06 * S, chineY: 1.08 * S }) },
        { t: tAt(zList[4]), profile: makeFuselageCockpitSection(0.74 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, L.cockpitHalfW, { chineY: 1.08 * S, sillWidth: 0.08 * S }) },
        { t: tAt(zList[5]), profile: makeFuselageCockpitSection(0.68 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, L.cockpitHalfW, { chineY: 1.08 * S, sillWidth: 0.075 * S }) },
        { t: tAt(zList[6]), profile: makeFuselageCockpitSection(0.58 * S, L.beltlineY, L.cockpitFloorY, L.bellyY + 0.04 * S, L.cockpitHalfW * 0.88, { chineY: 1.09 * S, sillWidth: 0.065 * S }) },
        { t: tAt(zList[7]), profile: makeFuselageCockpitSection(0.54 * S, L.beltlineY - 0.02 * S, L.beltlineY - 0.02 * S, L.bellyY + 0.06 * S, 0.34 * S, { closed: true, crownY: L.beltlineY + 0.01 * S, chineY: 1.10 * S }) },
        { t: tAt(zList[8]), profile: makeFuselageCockpitSection(0.32 * S, 1.24 * S, 1.24 * S, 0.96 * S, 0.20 * S, { closed: true, crownY: 1.27 * S, chineY: 1.10 * S }) },
        { t: tAt(zList[9]), profile: makeFuselageCockpitSection(0.04 * S, 1.13 * S, 1.13 * S, 1.08 * S, 0.02 * S, { closed: true, crownY: 1.14 * S, chineY: 1.105 * S }) }
    ];

    const fuselageGeo = makeLoftSurface(fuselagePts, fuselageStations, {
        tubularSeg: lodSeg(24, 14), radialSeg: 10, closed: true,
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const fuselageMesh = markNamedPart(makeMesh('jet_fuselage_hull', fuselageGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    const radomeGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.02 * S], [0.16 * S, 0.28 * S], [0.06 * S, 0.56 * S], [0, 0.72 * S]
    ], lodSeg(12, 8));
    radomeGeo.rotateX(Math.PI * 0.5);
    const radomeMesh = makeMesh('jet_radome_cone', radomeGeo, matTrim);
    radomeMesh.position.set(0, 1.11 * S, 2.58 * S);
    fuselagePivot.add(radomeMesh);
    radomeGeo.dispose();

    const pitotGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.008 * S, 0.24 * S], [0, 0.34 * S]], 6);
    pitotGeo.rotateX(Math.PI * 0.5);
    const pitotMesh = makeMesh('nose_pitot_probe', pitotGeo, matChrome);
    pitotMesh.position.set(0, 1.11 * S, 3.24 * S);
    fuselagePivot.add(pitotMesh);
    pitotGeo.dispose();

    const spineGeo = makeLoftSurface(
        [[0, 1.38 * S, L.cockpitRearZ - 0.02 * S], [0, 1.44 * S, -0.75 * S], [0, 1.40 * S, -1.85 * S], [0, 1.34 * S, -2.62 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.38 * S },
            { t: 0.35, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.34 * S },
            { t: 0.75, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.28 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.12 * S, scaleY: 0.20 * S }
        ],
        { tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(10, 6), normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const spineMesh = markNamedPart(makeMesh('jet_dorsal_spine', spineGeo, matBody));
    fuselagePivot.add(spineMesh);
    spineGeo.dispose();

    const dorsalStripe = makeMesh('dorsal_accent_stripe', makeRoundedBox(0.18 * S, 0.025 * S, 1.95 * S, 0.008 * S, 2, 2.4), matAccent);
    dorsalStripe.position.set(0, 1.56 * S, -1.05 * S);
    fuselagePivot.add(dorsalStripe);

    const dorsalStrobe = makeMesh('dorsal_strobe_light', makeRoundedBox(0.06 * S, 0.045 * S, 0.11 * S, 0.015 * S, 2, 2.4), matNavRed, false);
    dorsalStrobe.position.set(0, 1.60 * S, -0.28 * S);
    fuselagePivot.add(dorsalStrobe);

    const cockpit = buildAircraftCockpit('jet', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: lightHex
    }, {
        trim: matTrim, tub: matDarkMetal, interior: matTrim, seat: matSeat,
        dark: matDarkMetal, accent: matAccent, glass: matHudGlass, hudGlass: matHudGlass, body: matBody
    });

    const canopy = buildVehicleCanopy('jet_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW,
        driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'bubble'
    }, { glass: matCanopyGlass, trim: matTrim, frame: matTrim, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator',
        fuselagePivot, [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S],
        { cylinder: matDarkMetal, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const refuelProbeGeo = makeTaperedTube(
        [[0.46 * S, 1.24 * S, 1.38 * S], [0.58 * S, 1.28 * S, 1.68 * S], [0.56 * S, 1.27 * S, 2.02 * S]],
        [0.028 * S, 0.022 * S, 0.014 * S], 8, 8
    );
    const refuelProbe = markNamedPart(makeMesh('refueling_probe_l', refuelProbeGeo, matDarkMetal));
    fuselagePivot.add(refuelProbe);
    refuelProbeGeo.dispose();

    const gunFairing = makeMesh('nose_cannon_fairing_r', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.72 * S, 0.026 * S, 2, 2.4)), matTrim);
    gunFairing.position.set(-0.56 * S, 1.12 * S, 1.35 * S);
    const gunBarrelGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.42 * S], [0.018 * S, 0.44 * S], [0, 0.44 * S]], 8);
    gunBarrelGeo.rotateX(Math.PI * 0.5);
    const gunBarrel = makeMesh('nose_cannon_barrel_r', gunBarrelGeo, matDarkMetal);
    gunBarrel.position.set(-0.56 * S, 1.12 * S, 1.66 * S);
    fuselagePivot.add(gunFairing, gunBarrel);
    gunBarrelGeo.dispose();

    const commsBlade = makeMesh('dorsal_comms_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.03 * S, 0.22 * S, 0.26 * S, 0.008 * S, 2, 2.4)), matTrim);
    commsBlade.position.set(0.14 * S, 1.54 * S, -1.68 * S);
    commsBlade.rotation.x = -0.24;
    fuselagePivot.add(commsBlade);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const intakeBody = makeMesh(`air_intake_duct_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 1.48 * S, 0.04 * S, 2, 2.5)), matBody);
        intakeBody.position.set(sgn * 0.76 * S, 1.06 * S, 0.34 * S);
        const intakeMouth = makeMesh(`air_intake_mouth_${side}`, makeRecessedPanel(0.30 * S, 0.26 * S, 0.10 * S, 0.028 * S, 0.065 * S, 0.010 * S), matTrim);
        intakeMouth.position.set(sgn * 0.76 * S, 1.06 * S, 1.08 * S);
        const intakeVane = makeMesh(`air_intake_vane_${side}`, makeRoundedBox(0.03 * S, 0.22 * S, 0.26 * S, 0.008 * S, 1, 2.4), matAccent);
        intakeVane.position.set(sgn * 0.62 * S, 1.06 * S, 1.02 * S);
        fuselagePivot.add(intakeBody, intakeMouth, intakeVane);

        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.30 * S, 0.12 * S], [0.24 * S, 0.42 * S],
            [0.20 * S, 0.44 * S], [0.18 * S, 0.18 * S], [0, 0.18 * S]
        ], lodSeg(14, 10));
        nozzleGeo.rotateX(-Math.PI * 0.5);
        const nozzle = markNamedPart(makeMesh(`engine_nozzle_${side}`, nozzleGeo, matDarkMetal));
        nozzle.position.set(sgn * 0.36 * S, 1.08 * S, L.fuselageRearZ + 0.04 * S);
        fuselagePivot.add(nozzle);
        nozzleGeo.dispose();

        const burnerGeo = makeLatheProfile([[0, 0], [0.17 * S, 0], [0.16 * S, 0.06 * S], [0, 0.06 * S]], lodSeg(12, 8));
        burnerGeo.rotateX(-Math.PI * 0.5);
        const burner = makeMesh(`afterburner_core_${side}`, burnerGeo, matThruster, false);
        burner.position.set(sgn * 0.36 * S, 1.08 * S, L.fuselageRearZ - 0.16 * S);
        fuselagePivot.add(burner);
        burnerGeo.dispose();

        const wingPts = [
            [sgn * 0.62 * S, 1.12 * S, -0.35 * S],
            [sgn * (0.62 * S + (L.halfSpan - 0.62 * S) * 0.48), 1.09 * S, -0.78 * S],
            [sgn * L.halfSpan, 1.05 * S, -1.24 * S]
        ];
        const wingGeo = makeLoftSurface(wingPts, [
            { t: 0, profile: 'airfoil', thickness: 0.14 * S, chord: 2.15 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.10 * S, chord: 1.38 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.68 * S }
        ], { tubularSeg: lodSeg(10, 6), radialSeg: lodSeg(12, 8), normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side });
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        mountSurfaceDecal(`wing_roundel_${side}`, wingMesh, decalRoundelMat, [0.56 * S, 0.56 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S,
            offsetUV: [sgn * 0.10 * S, 0.06 * S], conformToSurface: 'auto', parent: fuselagePivot
        });

        const aileronPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [
            sgn * (L.halfSpan * 0.62), 1.08 * S, -1.48 * S
        ], { role: 'control_surface', axes: ['x'], limitsDeg: { x: [-24, 24] } }));
        const aileronOff = makeOffsetGroup(aileronPivot, `aileron_${side}_offset`, { rot: [0, sgn * 0.16, 0] });
        const aileronMesh = makeMesh(`aileron_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.045 * S, 0.24 * S, 0.012 * S, 1, 2.4)), matTrim);
        aileronMesh.position.set(0, 0, -0.10 * S);
        aileronOff.add(aileronMesh);

        const navLight = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.06 * S, 0.04 * S, 0.16 * S, 0.014 * S, 1, 2.4), side === 'l' ? matNavGreen : matNavRed, false);
        navLight.position.set(sgn * (L.halfSpan + 0.01 * S), 1.05 * S, -1.08 * S);
        fuselagePivot.add(navLight);

        const stabPts = [
            [sgn * 0.64 * S, 1.08 * S, -2.18 * S],
            [sgn * 1.56 * S, 1.05 * S, -2.56 * S]
        ];
        const stabGeo = makeLoftSurface(stabPts, [
            { t: 0, profile: 'airfoil', thickness: 0.08 * S, chord: 0.96 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.04 * S, chord: 0.44 * S }
        ], { tubularSeg: 6, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side });
        const stabMesh = markNamedPart(makeMesh(`horiz_stabilator_${side}`, stabGeo, matBody));
        fuselagePivot.add(stabMesh);
        stabGeo.dispose();

        const finCant = sgn * -0.26;
        const finRootX = sgn * 0.58 * S;
        const finRootY = 1.28 * S;
        const finTipX = finRootX + sgn * 0.30 * S;
        const finTipY = finRootY + 1.06 * S;
        const finPts = [
            [finRootX, finRootY, -1.96 * S],
            [finTipX, finTipY, -2.52 * S]
        ];
        const finGeo = makeLoftSurface(finPts, [
            { t: 0, profile: 'airfoil', thickness: 0.085 * S, chord: 1.18 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.56 * S }
        ], { tubularSeg: 6, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        const finMesh = markNamedPart(makeMesh(`vertical_tail_fin_${side}`, finGeo, matBody));
        fuselagePivot.add(finMesh);
        finGeo.dispose();

        mountSurfaceDecal(`tail_code_${side}`, finMesh, decalTailMat, [0.42 * S, 0.42 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.005 * S,
            offsetUV: [0, 0.04 * S], conformToSurface: 'auto', parent: fuselagePivot
        });

        const rudderPivotName = side === 'l' ? 'rudder_pivot' : 'rudder_r_pivot';
        const rudderPivot = markNamedPart(mountPivotAtLocal(rudderPivotName, fuselagePivot, [
            finRootX + sgn * 0.14 * S, finRootY + 0.50 * S, -2.56 * S
        ], { role: 'control_surface', axes: ['y'], limitsDeg: { y: [-24, 24] } }));
        const rudderOff = makeOffsetGroup(rudderPivot, `rudder_offset_${side}`, { rot: [-0.34, 0, finCant] });
        const rudderBlade = makeMesh(`rudder_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.72 * S, 0.24 * S, 0.012 * S, 1, 2.4)), matAccent);
        rudderBlade.position.set(0, 0, -0.10 * S);
        rudderOff.add(rudderBlade);

        if (hasOrdnance) {
            const rail = makeMesh(`wingtip_rail_${side}`, makeRoundedBox(0.06 * S, 0.06 * S, 0.86 * S, 0.012 * S, 1, 2.4), matDarkMetal);
            rail.position.set(sgn * (L.halfSpan + 0.03 * S), 1.05 * S, -1.22 * S);
            fuselagePivot.add(rail);

            const tipMissileGeo = makeLatheProfile([
                [0, 0], [0.045 * S, 0], [0.045 * S, 0.92 * S], [0.032 * S, 1.04 * S], [0, 1.12 * S]
            ], 8);
            tipMissileGeo.rotateX(Math.PI * 0.5);
            const tipMissile = makeMesh(`wingtip_missile_${side}`, tipMissileGeo, matMissileBody);
            tipMissile.position.set(sgn * (L.halfSpan + 0.095 * S), 1.05 * S, -1.62 * S);
            fuselagePivot.add(tipMissile);
            tipMissileGeo.dispose();

            for (const [pylonIdx, pxRatio, pzOff] of [[1, 0.42, -0.68 * S], [2, 0.68, -0.96 * S]]) {
                const px = sgn * (L.halfSpan * pxRatio);
                const pylon = makeMesh(`wing_pylon_${side}_${pylonIdx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.20 * S, 0.62 * S, 0.014 * S, 1, 2.4)), matTrim);
                pylon.position.set(px, 0.97 * S, pzOff);
                fuselagePivot.add(pylon);

                const mGeo = makeLatheProfile([
                    [0, 0], [0.062 * S, 0], [0.062 * S, 1.02 * S], [0.042 * S, 1.16 * S], [0, 1.26 * S]
                ], 10);
                mGeo.rotateX(Math.PI * 0.5);
                const mMesh = makeMesh(`underwing_missile_${side}_${pylonIdx}`, mGeo, matMissileBody);
                mMesh.position.set(px, 0.84 * S, pzOff - 0.56 * S);
                fuselagePivot.add(mMesh);
                mGeo.dispose();

                const mBand = makeMesh(`missile_band_${side}_${pylonIdx}`, makeRoundedBox(0.132 * S, 0.132 * S, 0.09 * S, 0.02 * S, 1, 2.4), matAccent);
                mBand.position.set(px, 0.84 * S, pzOff + 0.28 * S);
                fuselagePivot.add(mBand);
            }
        }
    }

    if (hasOrdnance) {
        const podPylon = makeMesh('ventral_pod_pylon_r', makeRoundedBox(0.07 * S, 0.14 * S, 0.52 * S, 0.014 * S, 1, 2.4), matTrim);
        podPylon.position.set(-0.34 * S, L.bellyY - 0.05 * S, 0.55 * S);
        const podGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0.04 * S], [0.105 * S, 0.72 * S], [0.088 * S, 0.88 * S], [0, 0.94 * S]
        ], 10);
        podGeo.rotateX(Math.PI * 0.5);
        const podMesh = markNamedPart(makeMesh('ventral_flir_pod_r', podGeo, matDarkMetal));
        podMesh.position.set(-0.34 * S, L.bellyY - 0.16 * S, 0.12 * S);
        const podLens = makeMesh('ventral_flir_lens_r', makeRoundedBox(0.08 * S, 0.08 * S, 0.05 * S, 0.02 * S, 1, 2.4), matThruster, false);
        podLens.position.set(-0.34 * S, L.bellyY - 0.16 * S, 1.03 * S);
        fuselagePivot.add(podPylon, podMesh, podLens);
        podGeo.dispose();
    }

    const noseGearPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, L.bellyY + 0.04 * S, L.noseGearZ], {
        role: 'landing_gear', axes: ['x'], limitsDeg: { x: [0, 90] }
    }));
    const noseDrop = L.bellyY + 0.04 * S - L.rNoseWheel;
    makeStrutBetween('nose_oleo_strut', [0, 0.02 * S, 0], [0, -(noseDrop - 0.14 * S), 0], [0.036 * S, 0.028 * S], matChrome, { parent: noseGearPivot });
    makeStrutBetween('nose_drag_brace', [0, 0.01 * S, -0.26 * S], [0, -(noseDrop * 0.55), 0], 0.020 * S, matDarkMetal, { parent: noseGearPivot });
    makeStrutBetween('nose_fork_l', [0, -(noseDrop - 0.15 * S), 0], [0.09 * S, -noseDrop, 0], 0.020 * S, matDarkMetal, { parent: noseGearPivot });
    makeStrutBetween('nose_fork_r', [0, -(noseDrop - 0.15 * S), 0], [-0.09 * S, -noseDrop, 0], 0.020 * S, matDarkMetal, { parent: noseGearPivot });
    makeStrutBetween('nose_wheel_axle', [-0.095 * S, -noseDrop, 0], [0.095 * S, -noseDrop, 0], 0.018 * S, matChrome, { parent: noseGearPivot });

    const noseWheelPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', noseGearPivot, [0, -noseDrop, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', noseWheelPivot, {
        scale: S, wheelR: L.rNoseWheel, tireW: L.tireW * 0.82, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const noseBayDoor = makeMesh('gear_bay_door_front', makeRoundedBox(0.028 * S, 0.24 * S, 0.52 * S, 0.008 * S, 1, 2.4), matBody);
    noseBayDoor.position.set(0.18 * S, L.bellyY - 0.08 * S, L.noseGearZ - 0.08 * S);
    fuselagePivot.add(noseBayDoor);

    const mainDrop = L.bellyY + 0.04 * S - L.rWheel;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mgPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, L.bellyY + 0.04 * S, L.mainGearZ], {
            role: 'landing_gear', axes: ['x'], limitsDeg: { x: [-90, 0] }
        }));
        makeStrutBetween(`main_oleo_${side}`, [0, 0.02 * S, 0], [0, -mainDrop, 0], [0.042 * S, 0.032 * S], matChrome, { parent: mgPivot });
        makeStrutBetween(`main_brace_${side}`, [-sgn * 0.24 * S, 0.01 * S, 0.16 * S], [0, -(mainDrop * 0.56), 0], 0.022 * S, matDarkMetal, { parent: mgPivot });
        makeStrutBetween(`main_axle_${side}`, [0, -mainDrop, 0], [sgn * 0.12 * S, -mainDrop, 0], 0.024 * S, matChrome, { parent: mgPivot });

        const mwPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, mgPivot, [sgn * 0.11 * S, -mainDrop, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, mwPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

        const mainDoor = makeMesh(`gear_bay_door_${side}`, makeRoundedBox(0.03 * S, 0.30 * S, 0.62 * S, 0.008 * S, 1, 2.4), matBody);
        mainDoor.position.set(sgn * (L.mainGearX - 0.18 * S), L.bellyY - 0.10 * S, L.mainGearZ);
        fuselagePivot.add(mainDoor);
    }

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', fuselagePivot, [-0.56 * S, 1.12 * S, 2.12 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', fuselagePivot, [0.36 * S, 1.08 * S, L.fuselageRearZ - 0.28 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-0.36 * S, 1.08 * S, L.fuselageRearZ - 0.28 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_jet_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, 1.05 * S, 0.12 * S], halfExtents: [0.95 * S, 0.82 * S, 3.05 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_jet_wing_l', type: 'box', parentNode: fuselagePivot,
        center: [L.halfSpan * 0.56, 1.08 * S, -0.85 * S], rot: [0, -0.34, 0],
        halfExtents: [L.halfSpan * 0.44, 0.16 * S, 0.72 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_jet_wing_r', type: 'box', parentNode: fuselagePivot,
        center: [-L.halfSpan * 0.56, 1.08 * S, -0.85 * S], rot: [0, 0.34, 0],
        halfExtents: [L.halfSpan * 0.44, 0.16 * S, 0.72 * S], layer: 'vehicle'
    });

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
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4))
        }
    });
}