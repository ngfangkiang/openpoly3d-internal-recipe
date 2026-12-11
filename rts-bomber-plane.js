// Asset: rts_bomber_plane | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// RTS Tactical Heavy Bomber with open-bay cockpit, articulated canopy/bomb-bay/ailerons/rudder, dorsal turret, twin turbofans & tricycle gear.

export const meta = {
    id: 'rts_bomber_plane',
    name: 'RTS Tactical Bomber Plane',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_canopy', 'retractable_gear', 'bomb_bay_ordnance'],
    sceneTags: ['aircraft', 'bomber', 'rts', 'military', 'tactical', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'arctic_stealth', 'desert_storm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 6.0, min: 5.2, max: 6.8, step: 0.4 },
        payloadKit: { type: 'select', group: 'structure', default: 'heavy_bombs', options: ['heavy_bombs', 'cruise_missiles', 'clean'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Heavy Bomber', values: { colorway: 'olive_drab', accentColor: '', wingSpan: 6.0, payloadKit: 'heavy_bombs', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon Clean', values: { colorway: 'desert_storm', accentColor: '', wingSpan: 5.2, payloadKit: 'clean', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Payload Open', values: { colorway: 'olive_drab', accentColor: '', wingSpan: 6.8, payloadKit: 'heavy_bombs', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Strike', values: { colorway: 'arctic_stealth', accentColor: '#00E5FF', wingSpan: 6.0, payloadKit: 'cruise_missiles', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Missile Wing', values: { colorway: 'desert_storm', accentColor: '#FF9E2C', wingSpan: 6.4, payloadKit: 'cruise_missiles', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_fighter_interceptor', 'rts_airfield_hangar', 'rts_radar_truck', 'rts_tactical_missile_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        makeOffsetGroup, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeFuselageCockpitSection, makeStrutBetween,
        buildAircraftCockpit, buildVehicleCanopy, buildTelescopingPiston,
        buildElevatedTurret, buildVehicleWheel, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'arctic_stealth', 'desert_storm'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanVal = clamp(options.wingSpan, 5.2, 6.8, 6.0);
    const payloadKit = pick(options.payloadKit, ['heavy_bombs', 'cruise_missiles', 'clean'], 'heavy_bombs');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanVal, payloadKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { body: '#4F5D46', belly: '#7E887B', trim: '#2A302C', stripe: '#D4A24C', ordnance: '#3A414A', thruster: '#FF9E2C' },
        arctic_stealth: { body: '#4A5564', belly: '#B8C4D0', trim: '#202630', stripe: '#2F6FD6', ordnance: '#2E3440', thruster: '#00E5FF' },
        desert_storm: { body: '#C4A77D', belly: '#9E8B70', trim: '#3D352C', stripe: '#C93B4B', ordnance: '#4A433B', thruster: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const stripeHex = resolveHex(accentColor, pal.stripe);
    const thrusterHex = resolveHex(accentColor, pal.thruster);

    const L = strictLayout({
        S,
        wingHalfSpan: wingSpanVal * 0.5 * S,
        fuselageLen: 4.78 * S,
        bellyY: 0.58 * S,
        beltlineY: 1.32 * S,
        cockpitFrontZ: 1.42 * S,
        cockpitRearZ: 0.18 * S,
        cockpitW: 0.78 * S,
        tubDepth: 0.42 * S,
        wingY: 1.02 * S,
        nacelleX: 1.24 * S,
        nacelleY: 0.76 * S,
        nacelleZ: -0.04 * S,
        rNacelle: 0.27 * S,
        pylonX: Math.min(wingSpanVal * 0.34, 2.08) * S,
        rWheel: 0.22 * S,
        tireW: 0.14 * S,
        noseGearZ: 1.48 * S,
        mainGearX: 0.88 * S,
        mainGearZ: -0.24 * S,
        tailFinZ: -1.84 * S,
        tailFinTopY: 2.46 * S,
        turretZ: -0.82 * S,
        bayZ: -0.18 * S,
        bayLen: 1.08 * S,
        bayW: 0.62 * S
    });

    const matBody = makeMat('mat_bomber_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matBelly = makeMat('mat_bomber_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.52, metalness: 0.12, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_bomber_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.10, microKind: 'carbon_weave'
    });
    const matAccent = makeMat('mat_bomber_accent', 'cloth_accent', {
        color: stripeHex, roughness: 0.42, metalness: 0.10
    });
    const matSteel = makeMat('mat_bomber_steel', 'metal_hardware', {
        color: '#9AA6B4', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_bomber_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matOrdnance = makeMat('mat_bomber_ordnance', 'secondary_trim', {
        color: pal.ordnance, roughness: 0.54, metalness: 0.22
    });
    const matLeather = makeMat('mat_bomber_seat', 'wood_natural', {
        color: '#5A3A22', roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_bomber_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bomber_rim', 'metal_hardware', {
        color: '#8E99A6', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bomber_rotor', 'metal_hardware', {
        color: '#626B78', roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_bomber_caliper', 'primary_surface', {
        color: '#C93B4B', roughness: 0.30, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_bomber_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matOptic = makeMat('mat_bomber_optic', 'glass_clear', {
        color: '#1C2E3D', roughness: 0.08, metalness: 0.42
    });
    const matThruster = makeMat('mat_bomber_thruster', 'emissive_core', {
        color: thrusterHex, roughness: 0.16, metalness: 0.06,
        emissive: thrusterHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: thrusterHex, dayEmissiveIntensity: 0.42,
        nightEmissive: thrusterHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavL = makeMat('mat_bomber_nav_l', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavR = makeMat('mat_bomber_nav_r', 'emissive_core', {
        color: '#2EE67A', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE67A', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#2EE67A', dayEmissiveIntensity: 0.30,
        nightEmissive: '#2EE67A', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matLamp = makeMat('mat_bomber_lamp', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.60 : 0.22,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.60, nightUseAccent: false
    });

    const decalRoundel = makeCanvasDecal('decal_wing_roundel', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#202630';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = stripeHex;
        ctx.lineWidth = w * 0.08;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const a1 = -Math.PI * 0.5 + (i * Math.PI * 2) / 5;
            const a2 = a1 + Math.PI / 5;
            const r1 = r * 0.54, r2 = r * 0.24;
            if (i === 0) ctx.moveTo(cx + Math.cos(a1) * r1, cy + Math.sin(a1) * r1);
            else ctx.lineTo(cx + Math.cos(a1) * r1, cy + Math.sin(a1) * r1);
            ctx.lineTo(cx + Math.cos(a2) * r2, cy + Math.sin(a2) * r2);
        }
        ctx.closePath(); ctx.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.44 });

    const decalTailCode = makeCanvasDecal('decal_tail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(w * 0.08, h * 0.14, w * 0.84, h * 0.12);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 148px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('B-42', w * 0.5, h * 0.58, w * 0.84);
        ctx.fillStyle = '#202630';
        ctx.fillRect(w * 0.14, h * 0.82, w * 0.72, h * 0.07);
    }, { width: 512, height: 512, roughness: 0.46 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const sx = rHex(applied.accentColor, p.stripe);
        const tx = rHex(applied.accentColor, p.thruster);
        if (matByName.mat_bomber_body) matByName.mat_bomber_body.color.set(p.body);
        if (matByName.mat_bomber_belly) matByName.mat_bomber_belly.color.set(p.belly);
        if (matByName.mat_bomber_trim) matByName.mat_bomber_trim.color.set(p.trim);
        if (matByName.mat_bomber_accent) matByName.mat_bomber_accent.color.set(sx);
        if (matByName.mat_bomber_ordnance) matByName.mat_bomber_ordnance.color.set(p.ordnance);
        if (matByName.mat_bomber_thruster) {
            matByName.mat_bomber_thruster.color.set(tx);
            setDayEmissive(matByName.mat_bomber_thruster, tx, 0.42);
            setNightEmissive(matByName.mat_bomber_thruster, tx, 1.65);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-18, 18] }
    }));

    const cockFloorY = L.beltlineY - L.tubDepth;
    const fuselagePath = [
        [0, 0, -2.38 * S],
        [0, 0, -1.45 * S],
        [0, 0, -0.30 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, (L.cockpitRearZ + L.cockpitFrontZ) * 0.5],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, 1.98 * S],
        [0, 0, 2.40 * S]
    ];
    const fuselageStations = [
        { t: 0.00, profile: makeFuselageCockpitSection(0.16 * S, 1.18 * S, null, 0.94 * S, 0.10 * S, { closed: true, crownY: 1.24 * S }) },
        { t: 0.20, profile: makeFuselageCockpitSection(0.42 * S, 1.32 * S, null, 0.68 * S, 0.26 * S, { closed: true, crownY: 1.44 * S }) },
        { t: 0.44, profile: makeFuselageCockpitSection(0.58 * S, 1.34 * S, null, L.bellyY, 0.36 * S, { closed: true, crownY: 1.48 * S }) },
        { t: 0.52, profile: makeFuselageCockpitSection(0.56 * S, L.beltlineY, null, L.bellyY, 0.38 * S, { closed: true, crownY: 1.44 * S }) },
        { t: 0.54, profile: makeFuselageCockpitSection(0.56 * S, L.beltlineY, cockFloorY, L.bellyY, L.cockpitW * 0.5) },
        { t: 0.67, profile: makeFuselageCockpitSection(0.54 * S, L.beltlineY, cockFloorY, L.bellyY, L.cockpitW * 0.5) },
        { t: 0.80, profile: makeFuselageCockpitSection(0.48 * S, L.beltlineY, cockFloorY, 0.62 * S, L.cockpitW * 0.46) },
        { t: 0.82, profile: makeFuselageCockpitSection(0.46 * S, L.beltlineY, null, 0.64 * S, 0.32 * S, { closed: true, crownY: 1.35 * S }) },
        { t: 0.91, profile: makeFuselageCockpitSection(0.29 * S, 1.12 * S, null, 0.74 * S, 0.20 * S, { closed: true, crownY: 1.16 * S }) },
        { t: 1.00, profile: makeFuselageCockpitSection(0.08 * S, 0.98 * S, null, 0.86 * S, 0.05 * S, { closed: true, crownY: 1.00 * S }) }
    ];
    const fuselageGeo = makeLoftSurface(fuselagePath, fuselageStations, {
        tubularSeg: 28, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const fuselageMesh = markNamedPart(makeMesh('bomber_fuselage', fuselageGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    const radomeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.04 * S], [0.22 * S, 0.14 * S], [0.18 * S, 0.28 * S], [0.08 * S, 0.38 * S], [0, 0.42 * S]
    ], 14);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radomeMesh = makeMesh('nose_radome', radomeGeo, matTrim);
    radomeMesh.position.set(0, 0.92 * S, 2.24 * S);
    fuselagePivot.add(radomeMesh);
    radomeGeo.dispose();

    const noseStripe = makeMesh('nose_faction_band', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.14 * S, 0.22 * S, 0.03 * S, 2, 2.5)), matAccent);
    noseStripe.position.set(0, 0.95 * S, 1.88 * S);
    fuselagePivot.add(noseStripe);

    const dorsalSpineGeo = makeLoftSurface(
        [[0, 1.41 * S, L.cockpitRearZ - 0.06 * S], [0, 1.44 * S, -0.82 * S], [0, 1.24 * S, -1.96 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.34 * S },
            { t: 0.5, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.30 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.08 * S, scaleY: 0.12 * S }
        ],
        { tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    fuselagePivot.add(makeMesh('dorsal_spine_fairing', dorsalSpineGeo, matBody));
    dorsalSpineGeo.dispose();

    const flirHousing = makeMesh('nose_flir_pod_l', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.20 * S, 0.46 * S, 0.04 * S, 2, 2.5)), matTrim);
    flirHousing.position.set(0.28 * S, 0.68 * S, 1.66 * S);
    const flirLensGeo = new THREE.SphereGeometry(0.085 * S, 12, 10);
    const flirLens = makeMesh('nose_flir_lens', flirLensGeo, matOptic);
    flirLens.position.set(0.28 * S, 0.68 * S, 1.88 * S);
    fuselagePivot.add(flirHousing, flirLens);
    flirLensGeo.dispose();
    makeStrutBetween('flir_pylon_l', [0.22 * S, 0.80 * S, 1.66 * S], [0.28 * S, 0.72 * S, 1.66 * S], 0.04 * S, matTrim, { parent: fuselagePivot });

    const bladeAnt = makeMesh('dorsal_comms_blade_r', bakeConvexEdgeHighlight(makeRoundedBox(0.03 * S, 0.24 * S, 0.18 * S, 0.008 * S, 2, 2.5)), matTrim);
    bladeAnt.position.set(-0.16 * S, 1.56 * S, -0.32 * S);
    bladeAnt.rotation.x = -0.22;
    const pitotProbe = makeStrutBetween('nose_pitot_probe_l', [0.32 * S, 0.96 * S, 1.86 * S], [0.36 * S, 0.96 * S, 2.28 * S], [0.014 * S, 0.006 * S], matChrome, { parent: fuselagePivot });
    fuselagePivot.add(bladeAnt, pitotProbe);

    const cockpit = buildAircraftCockpit('bomber_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: thrusterHex
    }, { trim: matTrim, interior: matTrim, seat: matLeather, accent: matAccent, glass: matGlass, body: matBody });

    const canopy = buildVehicleCanopy('bomber_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matTrim, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator', fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal, [0.018 * S, 0.011 * S],
        { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    const turret = buildElevatedTurret(fuselagePivot, {
        scale: S, baseY: 1.52 * S, turretZ: L.turretZ,
        driverSeatTopY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        cockpitRoofY: L.beltlineY + canopy.canopyH, driverSeatZ: cockpit.driverSeatPos[2],
        barrelOffsetZ: 0.12 * S, maxDepressDeg: 6
    }, { frame: matTrim, trim: matTrim, armor: matBody });

    const recW = Math.min(0.24 * S, turret.cradleInnerHalfW * 1.84);
    const turretReceiver = makeMesh('dorsal_turret_receiver', bakeConvexEdgeHighlight(makeRoundedBox(recW, 0.15 * S, 0.34 * S, 0.025 * S, 2, 2.5)), matBody);
    turretReceiver.position.set(0, 0.02 * S, 0.02 * S);
    const turretOptic = makeMesh('dorsal_turret_optic', makeRoundedBox(recW * 0.45, 0.06 * S, 0.12 * S, 0.014 * S, 1, 2.6), matOptic);
    turretOptic.position.set(0, 0.11 * S, 0.06 * S);
    turret.recoilPivot.add(turretReceiver, turretOptic);

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.12 * S], [0.018 * S, 0.14 * S], [0.016 * S, 0.56 * S], [0.022 * S, 0.58 * S], [0.022 * S, 0.64 * S], [0, 0.64 * S]
    ], 10);
    barrelGeo.rotateX(Math.PI * 0.5);
    const drumGeo = makeLatheProfile([
        [0, -0.05 * S], [0.075 * S, -0.05 * S], [0.082 * S, 0], [0.075 * S, 0.05 * S], [0, 0.05 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const barrel = makeMesh(`dorsal_barrel_${tag}`, barrelGeo, matSteel);
        barrel.position.set(sgn * recW * 0.28, 0.02 * S, 0.16 * S);
        const drum = makeMesh(`dorsal_ammo_drum_${tag}`, drumGeo, matTrim);
        drum.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        drum.position.set(sgn * (recW * 0.5 + 0.05 * S), 0.01 * S, -0.02 * S);
        turret.recoilPivot.add(barrel, drum);
    }
    barrelGeo.dispose();
    drumGeo.dispose();

    const bayRecess = makeMesh('ventral_bomb_bay', makeRecessedPanel(L.bayW, 0.14 * S, L.bayLen, 0.05 * S, 0.10 * S, 0.012 * S, { upAxis: '-y' }), matTrim);
    bayRecess.position.set(0, L.bellyY + 0.05 * S, L.bayZ);
    fuselagePivot.add(bayRecess);

    const bayBombGeo = makeLatheProfile([
        [0, 0], [0.06 * S, 0.06 * S], [0.08 * S, 0.24 * S], [0.08 * S, 0.54 * S], [0.04 * S, 0.72 * S], [0, 0.76 * S]
    ], 10);
    bayBombGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bayBomb = makeMesh(`internal_bomb_${tag}`, bayBombGeo, matOrdnance);
        bayBomb.position.set(sgn * 0.12 * S, L.bellyY + 0.06 * S, L.bayZ - 0.36 * S);
        fuselagePivot.add(bayBomb);

        const doorPivot = markNamedPart(mountPivotAtLocal(`bomb_door_${tag}_pivot`, fuselagePivot, [sgn * (L.bayW * 0.5), L.bellyY + 0.01 * S, L.bayZ], {
            role: 'bomb_bay_door', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-88, 0] : [0, 88] }
        }));
        const doorHost = makeOffsetGroup(doorPivot, `bomb_door_${tag}_offset`, { rot: [0, 0, sgn > 0 ? -openAmount * 1.42 : openAmount * 1.42] });
        const doorMesh = makeMesh(`bomb_door_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.49, 0.036 * S, L.bayLen * 0.96, 0.008 * S, 2, 2.4)), matBelly);
        doorMesh.position.set(-sgn * (L.bayW * 0.245), -0.012 * S, 0);
        doorHost.add(doorMesh);
    }
    bayBombGeo.dispose();

    const nacelleGeo = makeLatheProfile([
        [0.14 * S, -0.58 * S], [0.22 * S, -0.44 * S], [L.rNacelle, -0.10 * S], [L.rNacelle, 0.36 * S],
        [0.24 * S, 0.54 * S], [0.19 * S, 0.54 * S], [0.18 * S, 0.38 * S], [0, 0.32 * S]
    ], 16);
    nacelleGeo.rotateX(Math.PI * 0.5);
    const fanConeGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.05 * S, 0.14 * S], [0, 0.20 * S]], 10);
    fanConeGeo.rotateX(Math.PI * 0.5);
    const nozzleGeo = makeLatheProfile([
        [0.11 * S, -0.22 * S], [0.16 * S, -0.18 * S], [0.18 * S, 0.04 * S], [0.14 * S, 0.04 * S], [0, -0.06 * S]
    ], 14);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const burnerGeo = new THREE.CylinderGeometry(0.11 * S, 0.085 * S, 0.08 * S, 12);
    burnerGeo.rotateX(Math.PI * 0.5);

    const heavyBombGeo = makeLatheProfile([
        [0, -0.58 * S], [0.065 * S, -0.52 * S], [0.125 * S, -0.24 * S], [0.13 * S, 0.22 * S],
        [0.095 * S, 0.42 * S], [0.04 * S, 0.52 * S], [0, 0.55 * S]
    ], 12);
    heavyBombGeo.rotateX(Math.PI * 0.5);
    const missileGeo = makeLatheProfile([
        [0, -0.78 * S], [0.065 * S, -0.72 * S], [0.078 * S, -0.50 * S], [0.078 * S, 0.46 * S],
        [0.048 * S, 0.68 * S], [0, 0.80 * S]
    ], 12);
    missileGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingGeo = makeLoftSurface(
            [
                [sgn * 0.44 * S, L.wingY, 0.14 * S],
                [sgn * (L.wingHalfSpan * 0.54), L.wingY + 0.04 * S, -0.10 * S],
                [sgn * L.wingHalfSpan, L.wingY + 0.08 * S, -0.44 * S]
            ],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.22 * S, chord: 1.56 * S },
                { t: 0.55, profile: 'airfoil', thickness: 0.16 * S, chord: 1.10 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.62 * S }
            ],
            { tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: tag }
        );
        const wingMesh = markNamedPart(makeMesh(`main_wing_${tag}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        const roundelSize = Math.min(0.56 * S, 0.52 * S);
        mountSurfaceDecal(`wing_roundel_${tag}`, wingMesh, decalRoundel, [roundelSize, roundelSize], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045,
            offsetUV: [sgn * 0.16 * S, 0.06 * S], conformToSurface: 'auto', parent: fuselagePivot
        });

        const tipPod = makeMesh(`wingtip_pod_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.78 * S, 0.04 * S, 2, 2.5)), matTrim);
        tipPod.position.set(sgn * (L.wingHalfSpan + 0.04 * S), L.wingY + 0.08 * S, -0.44 * S);
        const navLens = makeMesh(`wingtip_nav_${tag}`, makeRoundedBox(0.06 * S, 0.065 * S, 0.12 * S, 0.016 * S, 1, 2.6), sgn > 0 ? matNavL : matNavR, false);
        navLens.position.set(sgn * (L.wingHalfSpan + 0.10 * S), L.wingY + 0.08 * S, -0.18 * S);
        fuselagePivot.add(tipPod, navLens);

        const ailX = sgn * (L.wingHalfSpan * 0.74);
        const ailZ = -0.68 * S;
        const ailY = L.wingY + 0.06 * S;
        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${tag}_pivot`, fuselagePivot, [ailX, ailY, ailZ], {
            role: 'wing_aileron', axes: ['x'], limitsDeg: { x: [-24, 24] }
        }));
        const ailOff = makeOffsetGroup(ailPivot, `aileron_${tag}_offset`, { rot: [0, sgn * 0.22, 0] });
        const ailW = L.wingHalfSpan * 0.36;
        const ailMesh = makeMesh(`aileron_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(ailW, 0.048 * S, 0.22 * S, 0.012 * S, 2, 2.4)), matAccent);
        ailMesh.position.set(0, 0, -0.10 * S);
        ailOff.add(ailMesh);
        makeStrutBetween(`aileron_hinge_${tag}`, [ailX, ailY, ailZ + 0.10 * S], [ailX, ailY, ailZ - 0.02 * S], 0.022 * S, matSteel, { parent: fuselagePivot });

        const nacPylon = makeMesh(`engine_pylon_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, 0.76 * S, 0.02 * S, 2, 2.5)), matTrim);
        nacPylon.position.set(sgn * L.nacelleX, L.wingY - 0.14 * S, L.nacelleZ + 0.04 * S);
        const nacMesh = markNamedPart(makeMesh(`turbofan_nacelle_${tag}`, nacelleGeo, matBelly));
        nacMesh.position.set(sgn * L.nacelleX, L.nacelleY, L.nacelleZ);
        const fanCone = makeMesh(`turbofan_spinner_${tag}`, fanConeGeo, matChrome);
        fanCone.position.set(sgn * L.nacelleX, L.nacelleY, L.nacelleZ + 0.34 * S);
        const nozzle = makeMesh(`turbofan_nozzle_${tag}`, nozzleGeo, matSteel);
        nozzle.position.set(sgn * L.nacelleX, L.nacelleY, L.nacelleZ - 0.56 * S);
        const burner = makeMesh(`turbofan_afterburner_${tag}`, burnerGeo, matThruster, false);
        burner.position.set(sgn * L.nacelleX, L.nacelleY, L.nacelleZ - 0.72 * S);
        fuselagePivot.add(nacPylon, nacMesh, fanCone, nozzle, burner);
        addSocket(`thruster_fx_${sgn > 0 ? 1 : 2}`, fuselagePivot, [sgn * L.nacelleX, L.nacelleY, L.nacelleZ - 0.80 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

        if (payloadKit !== 'clean') {
            const pX = sgn * L.pylonX;
            const pZ = -0.18 * S;
            const ordPylon = makeMesh(`ordnance_pylon_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.22 * S, 0.56 * S, 0.018 * S, 2, 2.5)), matTrim);
            ordPylon.position.set(pX, L.wingY - 0.11 * S, pZ);
            fuselagePivot.add(ordPylon);

            if (payloadKit === 'heavy_bombs') {
                const rackBar = makeMesh(`bomb_rack_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.055 * S, 0.34 * S, 0.012 * S, 2, 2.4)), matSteel);
                rackBar.position.set(pX, L.wingY - 0.21 * S, pZ);
                fuselagePivot.add(rackBar);
                for (const bIdx of [-1, 1]) {
                    const bx = pX + bIdx * 0.14 * S;
                    const by = L.wingY - 0.34 * S;
                    const bomb = makeMesh(`heavy_bomb_${tag}_${bIdx > 0 ? 'out' : 'in'}`, heavyBombGeo, matOrdnance);
                    bomb.position.set(bx, by, pZ);
                    const noseRing = makeMesh(`bomb_stripe_${tag}_${bIdx > 0 ? 'out' : 'in'}`, makeRoundedBox(0.24 * S, 0.24 * S, 0.07 * S, 0.06 * S, 2, 2.5), matAccent);
                    noseRing.position.set(bx, by, pZ + 0.28 * S);
                    const finH = makeMesh(`bomb_fin_h_${tag}_${bIdx > 0 ? 'out' : 'in'}`, makeRoundedBox(0.24 * S, 0.02 * S, 0.16 * S, 0.004 * S, 1, 2.4), matTrim);
                    finH.position.set(bx, by, pZ - 0.46 * S);
                    const finV = makeMesh(`bomb_fin_v_${tag}_${bIdx > 0 ? 'out' : 'in'}`, makeRoundedBox(0.02 * S, 0.24 * S, 0.16 * S, 0.004 * S, 1, 2.4), matTrim);
                    finV.position.set(bx, by, pZ - 0.46 * S);
                    fuselagePivot.add(bomb, noseRing, finH, finV);
                }
            } else {
                const rail = makeMesh(`missile_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.06 * S, 0.96 * S, 0.012 * S, 2, 2.4)), matSteel);
                rail.position.set(pX, L.wingY - 0.22 * S, pZ);
                const missile = makeMesh(`cruise_missile_${tag}`, missileGeo, matBelly);
                missile.position.set(pX, L.wingY - 0.32 * S, pZ + 0.06 * S);
                const mWing = makeMesh(`missile_wing_${tag}`, makeRoundedBox(0.46 * S, 0.024 * S, 0.18 * S, 0.006 * S, 1, 2.4), matAccent);
                mWing.position.set(pX, L.wingY - 0.32 * S, pZ - 0.04 * S);
                const mTail = makeMesh(`missile_tail_${tag}`, makeRoundedBox(0.24 * S, 0.02 * S, 0.14 * S, 0.005 * S, 1, 2.4), matTrim);
                mTail.position.set(pX, L.wingY - 0.32 * S, pZ - 0.56 * S);
                fuselagePivot.add(rail, missile, mWing, mTail);
            }
        }
    }
    nacelleGeo.dispose();
    fanConeGeo.dispose();
    nozzleGeo.dispose();
    burnerGeo.dispose();
    heavyBombGeo.dispose();
    missileGeo.dispose();

    const vFinGeo = makeLoftSurface(
        [[0, 1.18 * S, L.tailFinZ], [0, L.tailFinTopY, L.tailFinZ - 0.44 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.15 * S, chord: 1.06 * S },
            { t: 1, profile: 'airfoil', thickness: 0.08 * S, chord: 0.52 * S }
        ],
        { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const vFinMesh = markNamedPart(makeMesh('vertical_stabilizer', vFinGeo, matBody));
    fuselagePivot.add(vFinMesh);
    vFinGeo.dispose();

    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`tail_code_${face === '+x' ? 'l' : 'r'}`, vFinMesh, decalTailCode, [0.40 * S, 0.40 * S], {
            face, surfaceOffset: 0.0045, offsetUV: [0.02 * S, 0.06 * S], conformToSurface: 'auto', parent: fuselagePivot
        });
    }

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, 1.80 * S, L.tailFinZ - 0.62 * S], {
        role: 'tail_rudder', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOff = makeOffsetGroup(rudderPivot, 'rudder_sweep_offset', { rot: [-0.26, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 1.16 * S, 0.24 * S, 0.014 * S, 2, 2.4)), matAccent);
    rudderBlade.position.set(0, 0, -0.10 * S);
    rudderOff.add(rudderBlade);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hStabGeo = makeLoftSurface(
            [[sgn * 0.20 * S, 1.14 * S, -1.94 * S], [sgn * 1.18 * S, 1.18 * S, -2.22 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.72 * S },
                { t: 1, profile: 'airfoil', thickness: 0.06 * S, chord: 0.40 * S }
            ],
            { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: tag }
        );
        fuselagePivot.add(makeMesh(`horiz_stabilizer_${tag}`, hStabGeo, matBody));
        hStabGeo.dispose();
    }

    const noseGearPivotY = L.bellyY + 0.06 * S;
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, noseGearPivotY, L.noseGearZ], {
        role: 'landing_gear_retract', axes: ['x'], limitsDeg: { x: [0, 95] }
    }));
    const noseDrop = noseGearPivotY - L.rWheel;
    makeStrutBetween('nose_oleo_upper', [0, 0.04 * S, 0], [0, -noseDrop * 0.62, 0], 0.036 * S, matTrim, { parent: gearFrontPivot });
    makeStrutBetween('nose_oleo_piston', [0, -noseDrop * 0.56, 0], [0, -noseDrop * 0.80, 0], 0.024 * S, matChrome, { parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, 0.02 * S, -0.22 * S], [0, -noseDrop * 0.52, 0], 0.018 * S, matSteel, { parent: gearFrontPivot });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`nose_fork_${sgn > 0 ? 'l' : 'r'}`, [0, -noseDrop * 0.76, 0], [sgn * (L.tireW * 0.62), -noseDrop, 0], 0.018 * S, matSteel, { parent: gearFrontPivot });
    }
    const landingLamp = makeMesh('nose_landing_lamp', makeRoundedBox(0.09 * S, 0.07 * S, 0.05 * S, 0.014 * S, 1, 2.5), matLamp, false);
    landingLamp.position.set(0, -noseDrop * 0.36, 0.055 * S);
    gearFrontPivot.add(landingLamp);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -noseDrop, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, {
        scale: S, wheelR: L.rWheel * 0.88, tireW: L.tireW * 0.92, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const mainGearPivotY = L.wingY - 0.06 * S;
    const mainDrop = mainGearPivotY - L.rWheel;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gPivot = markNamedPart(mountPivotAtLocal(`gear_${tag}_pivot`, fuselagePivot, [sgn * L.mainGearX, mainGearPivotY, L.mainGearZ], {
            role: 'landing_gear_retract', axes: ['x'], limitsDeg: { x: [0, 95] }
        }));
        makeStrutBetween(`main_oleo_upper_${tag}`, [0, 0.05 * S, 0], [0, -mainDrop * 0.64, 0], 0.042 * S, matTrim, { parent: gPivot });
        makeStrutBetween(`main_oleo_piston_${tag}`, [0, -mainDrop * 0.58, 0], [0, -mainDrop, 0], 0.028 * S, matChrome, { parent: gPivot });
        makeStrutBetween(`main_drag_brace_${tag}`, [-sgn * 0.24 * S, 0.02 * S, 0.12 * S], [0, -mainDrop * 0.54, 0], 0.020 * S, matSteel, { parent: gPivot });
        const axleX = sgn * (L.tireW * 0.72 + 0.03 * S);
        makeStrutBetween(`main_axle_stub_${tag}`, [0, -mainDrop, 0], [axleX, -mainDrop, 0], 0.024 * S, matSteel, { parent: gPivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, gPivot, [axleX, -mainDrop, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${tag}`, wPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side: tag, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0.02 * S, 0.80 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(fuselageMesh, { name: 'col_bomber_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_bomber_wing_l', type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
        center: [L.wingHalfSpan * 0.55, L.wingY + 0.02 * S, -0.16 * S],
        halfExtents: [L.wingHalfSpan * 0.48, 0.16 * S, 0.56 * S],
        rot: [0, 0.20, 0]
    });
    addCollider({
        name: 'col_bomber_wing_r', type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
        center: [-L.wingHalfSpan * 0.55, L.wingY + 0.02 * S, -0.16 * S],
        halfExtents: [L.wingHalfSpan * 0.48, 0.16 * S, 0.56 * S],
        rot: [0, -0.20, 0]
    });
    addCollider({
        name: 'col_bomber_tail', type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
        center: [0, 1.72 * S, -2.02 * S],
        halfExtents: [1.16 * S, 0.72 * S, 0.46 * S]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number((L.wingHalfSpan * 2).toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4))
        }
    });
}