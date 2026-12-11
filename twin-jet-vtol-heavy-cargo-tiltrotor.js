// Asset: twin_jet_vtol_heavy_cargo_tiltrotor | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Twin-Jet VTOL Heavy Cargo Tiltrotor: Open-bay cockpit, tilting twin-jet nacelles, 3-blade proprotors, rear cargo ramp + hydraulic pistons, tricycle gear.

export const meta = {
    id: 'twin_jet_vtol_heavy_cargo_tiltrotor',
    name: 'Twin-Jet VTOL Heavy Cargo Tiltrotor',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'vtol_aircraft', 'openable_cargo_ramp', 'tilting_nacelles'],
    sceneTags: ['aircraft', 'vtol', 'tiltrotor', 'cargo', 'military', 'transport', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'rescue_amber', 'arctic_logistics'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 8.2, min: 7.4, max: 9.0, step: 0.4 },
        hasExternalFuelPods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Heavy Lift',
            values: { colorway: 'tactical_slate', accentColor: '', wingSpan: 8.2, hasExternalFuelPods: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Clean Wing',
            values: { colorway: 'tactical_slate', accentColor: '', wingSpan: 7.4, hasExternalFuelPods: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Cargo Loading',
            values: { colorway: 'arctic_logistics', accentColor: '', wingSpan: 9.0, hasExternalFuelPods: true, openAmount: 1.0, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Ops Long-Range',
            values: { colorway: 'tactical_slate', accentColor: '#00E5FF', wingSpan: 8.6, hasExternalFuelPods: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rescue Airframe Open',
            values: { colorway: 'rescue_amber', accentColor: '#FF9E2C', wingSpan: 7.8, hasExternalFuelPods: false, openAmount: 0.75, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['heavy_armored_cargo_truck', 'mobile_runway_radar_trailer', 'tactical_supply_pallet_crate', 'vtol_helipad_beacon_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'rescue_amber', 'arctic_logistics'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 7.4, 9.0, 8.2);
    const hasExternalFuelPods = options.hasExternalFuelPods !== undefined ? Boolean(options.hasExternalFuelPods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, hasExternalFuelPods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_slate: {
            body: '#525C68', secondary: '#363E48', trim: '#232830',
            stripe: '#D4A24C', metal: '#B4C0CC', light: '#00E5FF', thruster: '#FF9E2C', code: 'VT-09'
        },
        rescue_amber: {
            body: '#E86A24', secondary: '#EEF5FB', trim: '#252B33',
            stripe: '#1E242B', metal: '#C2CDD8', light: '#FFBE2E', thruster: '#00E5FF', code: 'SAR-4'
        },
        arctic_logistics: {
            body: '#DCE5EE', secondary: '#5E6B78', trim: '#28303A',
            stripe: '#C93B4B', metal: '#B8C4D0', light: '#00E5FF', thruster: '#FF9E2C', code: 'ARC-7'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const lightHex = resolveHex(accentColor, pal.light);
    const thrusterHex = resolveHex(accentColor, pal.thruster);

    const L = strictLayout({
        S,
        fuselageL: 7.40 * S,
        fuselageHalfW: 1.04 * S,
        bellyY: 0.72 * S,
        topDeckY: 2.26 * S,
        cockpitBeltY: 1.68 * S,
        cockpitFrontZ: 2.96 * S,
        cockpitRearZ: 1.62 * S,
        cockpitW: 1.16 * S,
        wingHalfSpan: wingSpan * 0.5 * S,
        wingY: 2.34 * S,
        wingZ: 0.22 * S,
        wingRootChord: 1.48 * S,
        wingTipChord: 0.96 * S,
        nacelleX: (wingSpan * 0.5 + 0.24) * S,
        nacelleY: 2.34 * S,
        nacelleZ: 0.14 * S,
        rRotor: 1.38 * S,
        tailZ: -3.26 * S,
        tailY: 2.16 * S,
        tailHalfSpan: 1.34 * S,
        rampHingeY: 0.78 * S,
        rampHingeZ: -2.22 * S,
        rampLen: 1.14 * S,
        rampW: 1.24 * S,
        rWheel: 0.34 * S,
        tireW: 0.22 * S,
        rWheelNose: 0.24 * S,
        tireWNose: 0.16 * S,
        noseGearZ: 2.42 * S,
        mainGearZ: -0.34 * S,
        mainGearX: 1.12 * S,
        hasExternalFuelPods
    });

    const matBody = makeMat('mat_vtol_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.38, metalness: 0.16,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSecondary = makeMat('mat_vtol_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.48, metalness: 0.12, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_vtol_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matStripe = makeMat('mat_vtol_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.42, metalness: 0.10
    });
    const matMetal = makeMat('mat_vtol_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_vtol_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_vtol_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_vtol_rim', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotorDisc = makeMat('mat_vtol_rotor_disc', 'metal_hardware', {
        color: '#6C7580', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_vtol_caliper', 'primary_surface', {
        color: pal.stripe, roughness: 0.30, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_vtol_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_vtol_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matThruster = makeMat('mat_vtol_thruster', 'emissive_core', {
        color: thrusterHex, roughness: 0.16, metalness: 0.08,
        emissive: thrusterHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: thrusterHex, dayEmissiveIntensity: 0.45,
        nightEmissive: thrusterHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_vtol_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_vtol_nav_green', 'emissive_core', {
        color: '#2EE66B', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalSide = makeCanvasDecal('decal_vtol_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(18, 22, w - 36, 22);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.54, w - 56);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = pal.stripe;
        ctx.fillText('HEAVY VTOL LIFT', w * 0.5, h * 0.84, w - 56);
    }, { width: 512, height: 256, roughness: 0.45 });

    const decalTail = makeCanvasDecal('decal_vtol_tail', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(28, 30, w - 56, 32);
        ctx.fillRect(28, h - 62, w - 56, 32);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.52, w - 64);
    }, { width: 256, height: 256, roughness: 0.45 });

    const decalTopHazard = makeCanvasDecal('decal_vtol_top', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 16;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(42 + i * 74, 42, 34, 24);
            ctx.fillRect(42 + i * 74, h - 66, 34, 24);
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO STEP · JET EXHAUST', w * 0.5, h * 0.5, w - 80);
    }, { width: 512, height: 256, roughness: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const lx = rHex(applied.accentColor, p.light);
        const tx = rHex(applied.accentColor, p.thruster);
        if (matByName.mat_vtol_body) matByName.mat_vtol_body.color.set(p.body);
        if (matByName.mat_vtol_secondary) matByName.mat_vtol_secondary.color.set(p.secondary);
        if (matByName.mat_vtol_stripe) matByName.mat_vtol_stripe.color.set(p.stripe);
        if (matByName.mat_vtol_caliper) matByName.mat_vtol_caliper.color.set(p.stripe);
        if (matByName.mat_vtol_light) {
            matByName.mat_vtol_light.color.set(lx);
            setDayEmissive(matByName.mat_vtol_light, lx, 0.32);
            setNightEmissive(matByName.mat_vtol_light, lx, 1.55);
        }
        if (matByName.mat_vtol_thruster) {
            matByName.mat_vtol_thruster.color.set(tx);
            setDayEmissive(matByName.mat_vtol_thruster, tx, 0.45);
            setNightEmissive(matByName.mat_vtol_thruster, tx, 1.65);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-15, 15] }
    }));

    const zStart = -3.46 * S;
    const zEnd = 3.48 * S;
    const zSpan = zEnd - zStart;
    const tAtZ = (z) => (z - zStart) / zSpan;
    const cockpitFloorY = L.cockpitBeltY - 0.44 * S;
    const cockpitHalfW = L.cockpitW * 0.5;

    const fuselageStations = [
        { z: zStart, hw: 0.42 * S, topY: 2.18 * S, flY: 2.18 * S, belY: 1.56 * S, chY: 1.82 * S, closed: true, crownY: 2.24 * S },
        { z: -2.35 * S, hw: 0.88 * S, topY: 2.24 * S, flY: 2.24 * S, belY: 0.82 * S, chY: 1.44 * S, closed: true, crownY: 2.30 * S },
        { z: -1.10 * S, hw: L.fuselageHalfW, topY: L.topDeckY, flY: L.topDeckY, belY: L.bellyY, chY: 1.38 * S, closed: true, crownY: 2.34 * S },
        { z: 1.15 * S, hw: L.fuselageHalfW, topY: L.topDeckY, flY: L.topDeckY, belY: L.bellyY, chY: 1.38 * S, closed: true, crownY: 2.32 * S },
        { z: L.cockpitRearZ - 0.08 * S, hw: 0.94 * S, topY: 2.02 * S, flY: 2.02 * S, belY: L.bellyY + 0.04 * S, chY: 1.34 * S, closed: true, crownY: 2.08 * S },
        { z: L.cockpitRearZ, hw: 0.92 * S, topY: L.cockpitBeltY, flY: cockpitFloorY, belY: L.bellyY + 0.06 * S, chY: 1.30 * S, closed: false, crownY: L.cockpitBeltY },
        { z: L.cockpitFrontZ, hw: 0.78 * S, topY: L.cockpitBeltY, flY: cockpitFloorY, belY: L.bellyY + 0.16 * S, chY: 1.24 * S, closed: false, crownY: L.cockpitBeltY },
        { z: L.cockpitFrontZ + 0.08 * S, hw: 0.74 * S, topY: L.cockpitBeltY - 0.02 * S, flY: L.cockpitBeltY - 0.02 * S, belY: L.bellyY + 0.18 * S, chY: 1.22 * S, closed: true, crownY: L.cockpitBeltY + 0.02 * S },
        { z: zEnd, hw: 0.34 * S, topY: 1.38 * S, flY: 1.38 * S, belY: 0.96 * S, chY: 1.14 * S, closed: true, crownY: 1.42 * S }
    ];

    const fuselageGeo = makeLoftSurface(
        [[0, 0, zStart], [0, 0, zEnd]],
        fuselageStations.map((st) => ({
            t: tAtZ(st.z),
            profile: makeFuselageCockpitSection(st.hw, st.topY, st.flY, st.belY, cockpitHalfW, {
                chineY: st.chY, sillWidth: 0.09 * S, bellyWidthRatio: 0.76, closed: st.closed, crownY: st.crownY
            }),
            scale: 1.0
        })),
        { tubularSeg: 26, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    const fuselageMesh = markNamedPart(makeMesh('vtol_fuselage_hull', fuselageGeo, matBody));
    fuselagePivot.add(fuselageMesh);

    const radomeGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.30 * S, 0.14 * S], [0.18 * S, 0.28 * S], [0.06 * S, 0.36 * S], [0, 0.38 * S]
    ], 14, [1.0, 1.0, 0.72]);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radomeMesh = makeMesh('nose_radome_cone', radomeGeo, matTrim);
    radomeMesh.position.set(0, 1.16 * S, zEnd - 0.03 * S);
    fuselagePivot.add(radomeMesh);

    const dorsalSpineGeo = makeLoftSurface(
        [[0, L.topDeckY - 0.02 * S, -2.55 * S], [0, L.topDeckY + 0.08 * S, 0.20 * S], [0, 2.02 * S, L.cockpitRearZ - 0.14 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.36 * S },
            { t: 0.55, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.56 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.42 * S }
        ],
        { tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    fuselagePivot.add(makeMesh('dorsal_avionics_spine', dorsalSpineGeo, matSecondary));

    const cockpit = buildAircraftCockpit('vtol_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.cockpitBeltY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: 0.44 * S, hudColor: lightHex
    }, { trim: matTrim, interior: matTrim, seat: matSecondary, accent: matStripe, glass: matGlass });

    const canopy = buildVehicleCanopy('vtol_canopy', fuselagePivot, {
        scale: S, beltlineY: L.cockpitBeltY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount: openAmount * 0.45, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matSecondary, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator', fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.cockpitBeltY - 0.14 * S, L.cockpitRearZ + 0.24 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.020 * S, 0.012 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`side_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.62 * S, 3.05 * S, 0.11 * S, 2, 2.4)), matSecondary);
        sponson.position.set(sgn * (L.fuselageHalfW + 0.14 * S), L.bellyY + 0.34 * S, -0.18 * S);
        fuselagePivot.add(sponson);

        const intake = makeMesh(`sponson_intake_${tag}`, makeRecessedPanel(0.12 * S, 0.28 * S, 0.72 * S, 0.03 * S, 0.06 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        intake.position.set(sgn * (L.fuselageHalfW + 0.36 * S), L.bellyY + 0.38 * S, 0.76 * S);
        fuselagePivot.add(intake);

        mountSurfaceDecal(`decal_sponson_${tag}`, sponson, decalSide, [1.24 * S, 0.44 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0, -0.02 * S], conformToSurface: 'auto', parent: fuselagePivot
        });

        const hl = makeMesh(`nose_landing_light_${tag}`, makeRoundedBox(0.18 * S, 0.08 * S, 0.06 * S, 0.015 * S, 1, 2.5), matLight, false);
        hl.position.set(sgn * 0.44 * S, 1.06 * S, zEnd - 0.12 * S);
        fuselagePivot.add(hl);
    }

    const bayRecess = makeMesh('rear_cargo_bay_recess', makeRecessedPanel(L.rampW * 0.96, 0.98 * S, 0.42 * S, 0.07 * S, 0.34 * S, 0.016 * S, { upAxis: '-z' }), matTrim);
    bayRecess.position.set(0, L.rampHingeY + 0.50 * S, L.rampHingeZ + 0.12 * S);
    fuselagePivot.add(bayRecess);

    const bayLight = makeMesh('cargo_bay_work_light', makeRoundedBox(0.56 * S, 0.05 * S, 0.08 * S, 0.01 * S, 1, 2.4), matLight, false);
    bayLight.position.set(0, L.rampHingeY + 0.90 * S, L.rampHingeZ - 0.04 * S);
    fuselagePivot.add(bayLight);

    const cargoRampPivot = markNamedPart(mountPivotAtLocal('cargo_ramp_pivot', fuselagePivot, [0, L.rampHingeY, L.rampHingeZ], {
        role: 'cargo_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 0] }, defaultOpenRatio: openAmount
    }));
    const cargoRampOffset = makeOffsetGroup(cargoRampPivot, 'cargo_ramp_offset', { rot: [-openAmount * 0.54, 0, 0] });
    const rampDeck = makeMesh('cargo_ramp_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, 0.10 * S, L.rampLen, 0.022 * S, 2, 2.5)), matSecondary);
    rampDeck.position.set(0, 0.02 * S, -L.rampLen * 0.5);
    const rampTread = makeMesh('cargo_ramp_tread', makeRoundedBox(L.rampW * 0.82, 0.025 * S, L.rampLen * 0.84, 0.008 * S, 1, 2.5), matTrim);
    rampTread.position.set(0, 0.072 * S, -L.rampLen * 0.5);
    const rampLip = makeMesh('cargo_ramp_tip_lip', makeRoundedBox(L.rampW * 0.96, 0.055 * S, 0.12 * S, 0.012 * S, 1, 2.5), matStripe);
    rampLip.position.set(0, 0.01 * S, -L.rampLen - 0.03 * S);
    cargoRampOffset.add(rampDeck, rampTread, rampLip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `ramp_piston_${tag}`, fuselagePivot,
            [sgn * (L.rampW * 0.48), L.rampHingeY + 0.74 * S, L.rampHingeZ - 0.04 * S],
            cargoRampOffset, [sgn * (L.rampW * 0.48), 0.07 * S, -L.rampLen * 0.58],
            [0.028 * S, 0.016 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.3 }
        );
    }

    const wingCenterBox = makeMesh('wing_center_carrythrough', bakeConvexEdgeHighlight(makeRoundedBox(1.88 * S, 0.34 * S, L.wingRootChord * 1.06, 0.06 * S, 2, 2.4)), matBody);
    wingCenterBox.position.set(0, L.wingY, L.wingZ);
    fuselagePivot.add(wingCenterBox);
    mountSurfaceDecal('decal_wing_top_hazard', wingCenterBox, decalTopHazard, [1.46 * S, 0.76 * S], {
        face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: fuselagePivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingGeo = makeLoftSurface(
            [[sgn * 0.86 * S, L.wingY, L.wingZ], [sgn * (L.wingHalfSpan + 0.06 * S), L.wingY + 0.06 * S, L.wingZ - 0.10 * S]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.28 * S, chord: L.wingRootChord },
                { t: 1.0, profile: 'airfoil', thickness: 0.20 * S, chord: L.wingTipChord }
            ],
            { tubularSeg: 10, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        fuselagePivot.add(makeMesh(`main_wing_${tag}`, wingGeo, matBody));

        const flaperonPivot = mountPivotAtLocal(`aileron_${tag}_pivot`, fuselagePivot, [sgn * (L.wingHalfSpan * 0.58), L.wingY + 0.02 * S, L.wingZ - L.wingRootChord * 0.44], {
            role: 'wing_aileron', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 22] }
        });
        const flaperon = makeMesh(`wing_flaperon_${tag}`, makeRoundedBox(L.wingHalfSpan * 0.54, 0.075 * S, 0.26 * S, 0.016 * S, 1, 2.4), matSecondary);
        flaperon.position.set(0, 0, -0.10 * S);
        flaperonPivot.add(flaperon);

        makeStrutBetween(`nacelle_spindle_${tag}`, [sgn * (L.wingHalfSpan - 0.06 * S), L.nacelleY, L.nacelleZ], [sgn * L.nacelleX, L.nacelleY, L.nacelleZ], 0.14 * S, matMetal, { embed: 0.04 * S, parent: fuselagePivot });

        const nacellePivot = markNamedPart(mountPivotAtLocal(`nacelle_${tag}_pivot`, fuselagePivot, [sgn * L.nacelleX, L.nacelleY, L.nacelleZ], {
            role: 'nacelle_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-92, 10] }
        }));
        const nacelleGeo = makeLatheProfile([
            [0, -0.88 * S], [0.24 * S, -0.88 * S], [0.36 * S, -0.58 * S], [0.44 * S, -0.10 * S],
            [0.42 * S, 0.42 * S], [0.32 * S, 0.86 * S], [0.22 * S, 0.96 * S], [0, 0.96 * S]
        ], 16);
        const nacelleBody = makeMesh(`jet_nacelle_pod_${tag}`, nacelleGeo, matBody);
        nacellePivot.add(nacelleBody);

        const nozzleRimGeo = makeLatheProfile([
            [0, -1.04 * S], [0.21 * S, -1.04 * S], [0.28 * S, -0.86 * S], [0, -0.86 * S]
        ], 14);
        const nozzleRim = makeMesh(`jet_nozzle_rim_${tag}`, nozzleRimGeo, matTrim);
        const coreGlowGeo = makeLatheProfile([
            [0, -1.055 * S], [0.16 * S, -1.055 * S], [0.18 * S, -0.92 * S], [0, -0.92 * S]
        ], 12);
        const coreGlow = makeMesh(`jet_afterburner_core_${tag}`, coreGlowGeo, matThruster, false);
        nacellePivot.add(nozzleRim, coreGlow);

        const nacIntake = makeMesh(`nacelle_intake_${tag}`, makeRecessedPanel(0.14 * S, 0.56 * S, 0.34 * S, 0.03 * S, 0.06 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        nacIntake.position.set(sgn * 0.40 * S, 0.12 * S, 0.06 * S);
        const nacStripe = makeMesh(`nacelle_band_${tag}`, makeRoundedBox(0.88 * S, 0.14 * S, 0.88 * S, 0.04 * S, 1, 2.4), matStripe);
        nacStripe.position.set(0, 0.24 * S, 0);
        const navLight = makeMesh(`wingtip_nav_${tag}`, makeRoundedBox(0.10 * S, 0.12 * S, 0.18 * S, 0.02 * S, 1, 2.4), sgn > 0 ? matNavGreen : matNavRed, false);
        navLight.position.set(sgn * 0.44 * S, -0.02 * S, 0.24 * S);
        nacellePivot.add(nacIntake, nacStripe, navLight);

        const rotorPivot = markNamedPart(mountPivotAtLocal(`rotor_${tag}_pivot`, nacellePivot, [0, 1.04 * S, 0], {
            role: 'rotor_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 240, spinAxis: 'y' }
        }));
        const spinnerGeo = makeLatheProfile([
            [0, -0.10 * S], [0.22 * S, -0.10 * S], [0.24 * S, 0.06 * S], [0.14 * S, 0.24 * S], [0, 0.30 * S]
        ], 14);
        rotorPivot.add(makeMesh(`rotor_spinner_${tag}`, spinnerGeo, matMetal));

        const bladeGeo = makeLoftSurface(
            [[0.16 * S, 0.02 * S, 0], [L.rRotor, 0.02 * S, 0]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.048 * S, chord: 0.18 * S, twistDeg: 14 },
                { t: 0.65, profile: 'airfoil', thickness: 0.036 * S, chord: 0.22 * S, twistDeg: 6 },
                { t: 1.0, profile: 'airfoil', thickness: 0.024 * S, chord: 0.15 * S, twistDeg: 2 }
            ],
            { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        for (let b = 0; b < 3; b++) {
            const bladeHolder = makeOffsetGroup(rotorPivot, `blade_${tag}_${b + 1}_holder`, { rot: [0, (b * Math.PI * 2) / 3 + (sgn > 0 ? 0.25 : -0.25), 0] });
            const bladeMesh = makeMesh(`proprotor_blade_${tag}_${b + 1}`, bladeGeo, matTrim);
            const tipStripe = makeMesh(`proprotor_tip_${tag}_${b + 1}`, makeRoundedBox(0.14 * S, 0.032 * S, 0.15 * S, 0.006 * S, 1, 2.4), matStripe);
            tipStripe.position.set(L.rRotor - 0.08 * S, 0.02 * S, 0);
            bladeHolder.add(bladeMesh, tipStripe);
        }
        bladeGeo.dispose();

        if (L.hasExternalFuelPods) {
            const podX = sgn * (L.wingHalfSpan * 0.56);
            const podY = L.wingY - 0.44 * S;
            const podZ = L.wingZ - 0.04 * S;
            makeStrutBetween(`fuel_pylon_${tag}`, [podX, L.wingY - 0.04 * S, podZ], [podX, podY + 0.14 * S, podZ], [0.065 * S, 0.055 * S], matTrim, { embed: 0.04 * S, parent: fuselagePivot });
            const podGeo = makeLatheProfile([
                [0, -0.78 * S], [0.12 * S, -0.68 * S], [0.21 * S, -0.44 * S], [0.22 * S, 0.36 * S], [0.14 * S, 0.66 * S], [0, 0.80 * S]
            ], 12);
            podGeo.rotateX(Math.PI * 0.5);
            const podMesh = makeMesh(`aux_fuel_pod_${tag}`, podGeo, matSecondary);
            podMesh.position.set(podX, podY, podZ);
            fuselagePivot.add(podMesh);
        }
    }

    const hStabGeo = makeLoftSurface(
        [[-L.tailHalfSpan, L.tailY, L.tailZ], [L.tailHalfSpan, L.tailY, L.tailZ]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.13 * S, chord: 0.72 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.16 * S, chord: 0.86 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.13 * S, chord: 0.72 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    fuselagePivot.add(makeMesh('tail_h_stabilizer', hStabGeo, matBody));

    const elevatorPivot = mountPivotAtLocal('elevator_pivot', fuselagePivot, [0, L.tailY, L.tailZ - 0.36 * S], {
        role: 'tail_elevator', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 24] }
    });
    const elevatorMesh = makeMesh('tail_elevator_blade', makeRoundedBox(L.tailHalfSpan * 1.72, 0.065 * S, 0.22 * S, 0.014 * S, 1, 2.4), matSecondary);
    elevatorMesh.position.set(0, 0, -0.09 * S);
    elevatorPivot.add(elevatorMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const finGeo = makeLoftSurface(
            [[sgn * L.tailHalfSpan, L.tailY - 0.34 * S, L.tailZ + 0.08 * S], [sgn * (L.tailHalfSpan + 0.14 * S), L.tailY + 1.12 * S, L.tailZ - 0.26 * S]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.13 * S, chord: 0.92 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.09 * S, chord: 0.58 * S }
            ],
            { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
        );
        const finMesh = makeMesh(`tail_vertical_fin_${tag}`, finGeo, matBody);
        fuselagePivot.add(finMesh);

        mountSurfaceDecal(`decal_tail_fin_${tag}`, finMesh, decalTail, [0.36 * S, 0.36 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0.02 * S, 0.12 * S], conformToSurface: 'auto', parent: fuselagePivot
        });

        const rudderPivot = mountPivotAtLocal(`rudder_${tag}_pivot`, fuselagePivot, [sgn * (L.tailHalfSpan + 0.06 * S), L.tailY + 0.38 * S, L.tailZ - 0.34 * S], {
            role: 'tail_rudder', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-26, 26] }
        });
        const rudderOffset = makeOffsetGroup(rudderPivot, `rudder_${tag}_offset`, { rot: [-0.22, 0, -sgn * 0.09] });
        const rudderBlade = makeMesh(`tail_rudder_blade_${tag}`, makeRoundedBox(0.065 * S, 1.08 * S, 0.22 * S, 0.014 * S, 1, 2.4), matSecondary);
        rudderBlade.position.set(0, 0, -0.09 * S);
        rudderOffset.add(rudderBlade);

        const beacon = makeMesh(`tail_beacon_${tag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.14 * S, 0.02 * S, 1, 2.4), matNavRed, false);
        beacon.position.set(sgn * (L.tailHalfSpan + 0.14 * S), L.tailY + 1.15 * S, L.tailZ - 0.26 * S);
        fuselagePivot.add(beacon);
    }

    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, L.bellyY + 0.08 * S, L.noseGearZ], {
        role: 'landing_gear_retract', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 88] }
    }));
    const noseDrop = (L.bellyY + 0.08 * S) - L.rWheelNose;
    makeStrutBetween('nose_oleo_strut', [0, 0.06 * S, 0], [0, -noseDrop + 0.08 * S, 0], [0.052 * S, 0.040 * S], matChrome, { embed: 0.02 * S, parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, -0.02 * S, -0.26 * S], [0, -noseDrop * 0.62, 0], 0.028 * S, matTrim, { embed: 0.02 * S, parent: gearFrontPivot });
    makeStrutBetween('nose_axle_bar', [-0.14 * S, -noseDrop, 0], [0.14 * S, -noseDrop, 0], 0.032 * S, matMetal, { embed: 0.015 * S, parent: gearFrontPivot });
    const noseFork = makeMesh('nose_gear_yoke', makeRoundedBox(0.18 * S, 0.12 * S, 0.11 * S, 0.02 * S, 1, 2.4), matTrim);
    noseFork.position.set(0, -noseDrop + 0.08 * S, 0);
    gearFrontPivot.add(noseFork);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -noseDrop, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    for (const sgn of [-1, 1]) {
        const subWheelHost = makeOffsetGroup(wheelFrontPivot, `wheel_front_${sgn > 0 ? 'l' : 'r'}_offset`, { pos: [sgn * 0.12 * S, 0, 0] });
        buildVehicleWheel(`wheel_front_${sgn > 0 ? 'l' : 'r'}`, subWheelHost, {
            scale: S, wheelR: L.rWheelNose, tireW: L.tireWNose, side: sgn > 0 ? 'l' : 'r', spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotorDisc, caliper: matCaliper });
    }

    const mainDrop = (L.bellyY + 0.12 * S) - L.rWheel;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, L.bellyY + 0.12 * S, L.mainGearZ], {
            role: 'landing_gear_retract', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-86, 0] }
        }));
        makeStrutBetween(`main_oleo_${side}`, [0, 0.06 * S, 0], [0, -mainDrop + 0.06 * S, 0], [0.062 * S, 0.048 * S], matChrome, { embed: 0.02 * S, parent: gearPivot });
        makeStrutBetween(`main_side_brace_${side}`, [-sgn * 0.24 * S, 0.02 * S, 0.12 * S], [0, -mainDrop * 0.58, 0], 0.032 * S, matTrim, { embed: 0.02 * S, parent: gearPivot });
        makeStrutBetween(`main_axle_stub_${side}`, [-sgn * 0.04 * S, -mainDrop, 0], [sgn * 0.16 * S, -mainDrop, 0], 0.038 * S, matMetal, { embed: 0.015 * S, parent: gearPivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [sgn * 0.12 * S, -mainDrop, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_main_${side}`, wPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotorDisc, caliper: matCaliper });
    }

    const flirPod = makeMesh('chin_flir_turret', makeLatheProfile([[0, -0.14 * S], [0.14 * S, -0.12 * S], [0.16 * S, 0], [0.12 * S, 0.14 * S], [0, 0.16 * S]], 12), matTrim);
    flirPod.position.set(0.24 * S, 0.78 * S, 3.06 * S);
    const flirLens = makeMesh('chin_flir_lens', makeRoundedBox(0.10 * S, 0.09 * S, 0.05 * S, 0.02 * S, 1, 2.4), matGlass);
    flirLens.position.set(0.24 * S, 0.78 * S, 3.21 * S);
    const satcomDome = makeMesh('dorsal_satcom_radome', makeLatheProfile([[0, 0], [0.28 * S, 0], [0.26 * S, 0.08 * S], [0.16 * S, 0.14 * S], [0, 0.16 * S]], 14), matSecondary);
    satcomDome.position.set(-0.22 * S, L.topDeckY + 0.16 * S, -1.25 * S);
    makeStrutBetween('dorsal_whip_antenna', [0.28 * S, L.topDeckY + 0.12 * S, -1.68 * S], [0.32 * S, L.topDeckY + 0.82 * S, -1.84 * S], [0.020 * S, 0.008 * S], matTrim, { embed: 0.04 * S, parent: fuselagePivot });
    fuselagePivot.add(flirPod, flirLens, satcomDome);

    if (L.hasExternalFuelPods) {
        makeStrutBetween('refueling_probe_boom', [-0.66 * S, 1.24 * S, 2.45 * S], [-0.74 * S, 1.26 * S, 3.74 * S], [0.036 * S, 0.024 * S], matMetal, { embed: 0.04 * S, parent: fuselagePivot });
        const probeTip = makeMesh('refueling_probe_nozzle', makeLatheProfile([[0, 0], [0.048 * S, 0.02 * S], [0.048 * S, 0.10 * S], [0.022 * S, 0.14 * S], [0, 0.14 * S]], 10), matChrome);
        probeTip.rotation.x = Math.PI * 0.5;
        probeTip.position.set(-0.74 * S, 1.26 * S, 3.72 * S);
        const winchRail = makeMesh('ventral_hoist_rail', makeRoundedBox(0.32 * S, 0.10 * S, 1.64 * S, 0.02 * S, 1, 2.4), matTrim);
        winchRail.position.set(0, L.bellyY - 0.03 * S, 0.10 * S);
        fuselagePivot.add(probeTip, winchRail);
    }

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', fuselagePivot, [0, L.rampHingeY + 0.08 * S, -0.45 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cargo_slot_2', fuselagePivot, [0, L.rampHingeY + 0.08 * S, -1.42 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    const nacL = fuselagePivot.getObjectByName('nacelle_l_pivot');
    const nacR = fuselagePivot.getObjectByName('nacelle_r_pivot');
    if (nacL) addSocket('thruster_fx_1', nacL, [0, -1.06 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    if (nacR) addSocket('thruster_fx_2', nacR, [0, -1.06 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(fuselageMesh, { name: 'col_vtol_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_vtol_wing', type: 'box', parentNode: fuselagePivot,
        center: [0, L.wingY, L.wingZ], halfExtents: [L.wingHalfSpan + 0.20 * S, 0.22 * S, L.wingRootChord * 0.52], layer: 'vehicle'
    });
    if (nacL) addCollider({ name: 'col_nacelle_l', type: 'capsule', parentNode: nacL, center: [0, 0, 0], radius: 0.45 * S, height: 1.95 * S, axis: 'y', layer: 'vehicle' });
    if (nacR) addCollider({ name: 'col_nacelle_r', type: 'capsule', parentNode: nacR, center: [0, 0, 0], radius: 0.45 * S, height: 1.95 * S, axis: 'y', layer: 'vehicle' });
    addCollider({
        name: 'col_vtol_tail', type: 'box', parentNode: fuselagePivot,
        center: [0, L.tailY + 0.36 * S, L.tailZ - 0.10 * S], halfExtents: [L.tailHalfSpan + 0.16 * S, 0.78 * S, 0.56 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number((L.wingHalfSpan * 2).toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.noseGearZ - L.mainGearZ).toFixed(4))
        }
    });
}