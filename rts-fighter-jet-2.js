// Asset: rts_fighter_jet | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Seat Tactical RTS Fighter Jet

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
    sceneTags: ['rts', 'fighter_jet', 'aircraft', 'military', 'tactical', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stealth_slate', options: ['stealth_slate', 'allied_cobalt', 'desert_falcon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.4, step: 0.2 },
        hasOrdnance: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stealth Strike', values: { colorway: 'stealth_slate', accentColor: '', wingSpan: 5.4, hasOrdnance: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Allied Recon', values: { colorway: 'allied_cobalt', accentColor: '', wingSpan: 4.6, hasOrdnance: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Interceptor Open', values: { colorway: 'stealth_slate', accentColor: '', wingSpan: 6.4, hasOrdnance: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Afterburner', values: { colorway: 'stealth_slate', accentColor: '#00E5FF', wingSpan: 5.6, hasOrdnance: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Falcon Canopy', values: { colorway: 'desert_falcon', accentColor: '#FF9E2C', wingSpan: 5.8, hasOrdnance: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_assault_tank', 'rts_command_center', 'rts_radar_truck', 'rts_gunship_helicopter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeFuselageCockpitSection,
        buildAircraftCockpit, buildVehicleCanopy, buildTelescopingPiston, buildVehicleWheel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stealth_slate', 'allied_cobalt', 'desert_falcon'], 'stealth_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 4.6, 6.4, 5.4);
    const hasOrdnance = options.hasOrdnance !== undefined ? Boolean(options.hasOrdnance) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, hasOrdnance, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        stealth_slate: { body: '#4B5563', trim: '#242933', accent: '#E09F3E', radome: '#343A46', glow: '#00E5FF', stripe: '#F4F7FA' },
        allied_cobalt: { body: '#2F6FD6', trim: '#1F2A3C', accent: '#F4F7FA', radome: '#283142', glow: '#38BDF8', stripe: '#FFBE0B' },
        desert_falcon: { body: '#C6A97D', trim: '#4A3F35', accent: '#C93B4B', radome: '#3D352E', glow: '#FF9E2C', stripe: '#2B2520' }
    };
    const pal = PALETTES[colorway] || PALETTES.stealth_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        span: wingSpan * S,
        halfSpan: wingSpan * 0.5 * S,
        zTail: -2.85 * S,
        zNose: 3.25 * S,
        bellyY: 0.72 * S,
        beltlineY: 1.36 * S,
        cockpitFloorY: 0.90 * S,
        tubDepth: 0.46 * S,
        cockpitFrontZ: 1.72 * S,
        cockpitRearZ: 0.24 * S,
        cockpitW: 0.86 * S,
        cockpitHalfW: 0.43 * S,
        rWheel: 0.22 * S,
        rNoseWheel: 0.17 * S,
        tireW: 0.14 * S,
        noseTireW: 0.11 * S,
        mainGearX: 0.88 * S,
        mainGearZ: -0.82 * S,
        noseGearZ: 1.92 * S,
        nozzleX: 0.30 * S,
        nozzleY: 1.02 * S,
        nozzleZ: -2.82 * S,
        rNozzle: 0.23 * S,
        hasOrdnance
    });

    const rl = roleProfile.roughnessLadder;
    const matBody = makeMat('mat_jet_body', 'primary_surface', { color: pal.body, roughness: Math.max(0.32, rl.armorOrPaint), metalness: 0.24, hdrMetalness: 0.48, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.12, microKind: 'carbon_weave' });
    const matRadome = makeMat('mat_jet_radome', 'secondary_trim', { color: pal.radome, roughness: 0.54, metalness: 0.08 });
    const matAccent = makeMat('mat_jet_accent', 'cloth_accent', { color: pal.accent, roughness: 0.38, metalness: 0.16 });
    const matDark = makeMat('mat_jet_dark', 'secondary_trim', { color: '#1B1F26', roughness: 0.82, metalness: 0.08 });
    const matSeat = makeMat('mat_jet_seat', 'cloth_accent', { color: '#2F343D', roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matTitanium = makeMat('mat_jet_titanium', 'metal_hardware', { color: '#7D8794', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matChrome = makeMat('mat_jet_chrome', 'metal_hardware', { color: '#D4DDE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matTire = makeMat('mat_jet_tire', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_jet_rim', 'metal_hardware', { color: '#B4BECA', roughness: 0.24, metalness: 0.55, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_jet_rotor', 'metal_hardware', { color: '#69717D', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_jet_caliper', 'primary_surface', { color: pal.accent, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x' });
    const matMissile = makeMat('mat_jet_missile', 'primary_surface', { color: '#E8EDF2', roughness: 0.36, metalness: 0.12 });
    const matCanopyGlass = makeMat('mat_jet_canopy_glass', 'glass_clear', { color: '#A5D8F3', roughness: 0.09, metalness: 0.22, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matHudGlass = makeMat('mat_jet_hud_glass', 'glass_clear', { color: glowHex, roughness: 0.08, metalness: 0.10, transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false });
    const matThruster = makeMat('mat_jet_thruster', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.8 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.8, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_jet_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.3, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_jet_nav_green', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.3, nightEmissive: '#00E676', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const tailCodeDecal = makeCanvasDecal('decal_tail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.moveTo(w * 0.10, h * 0.24);
        ctx.lineTo(w * 0.90, h * 0.24);
        ctx.lineTo(w * 0.82, h * 0.36);
        ctx.lineTo(w * 0.18, h * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VF-01', w * 0.5, h * 0.60, w * 0.82);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(w * 0.16, h * 0.78, w * 0.68, h * 0.06);
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.08 });

    const roundelDecal = makeCanvasDecal('decal_wing_roundel', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const aOut = -Math.PI * 0.5 + (i * Math.PI * 2) / 5;
            const aIn = aOut + Math.PI / 5;
            const xO = cx + Math.cos(aOut) * w * 0.28;
            const yO = cy + Math.sin(aOut) * w * 0.28;
            const xI = cx + Math.cos(aIn) * w * 0.12;
            const yI = cy + Math.sin(aIn) * w * 0.12;
            if (i === 0) ctx.moveTo(xO, yO);
            else ctx.lineTo(xO, yO);
            ctx.lineTo(xI, yI);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.46, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stealth_slate;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jet_body) matByName.mat_jet_body.color.set(p.body);
        if (matByName.mat_jet_trim) matByName.mat_jet_trim.color.set(p.trim);
        if (matByName.mat_jet_radome) matByName.mat_jet_radome.color.set(p.radome);
        if (matByName.mat_jet_accent) matByName.mat_jet_accent.color.set(p.accent);
        if (matByName.mat_jet_caliper) matByName.mat_jet_caliper.color.set(p.accent);
        if (matByName.mat_jet_hud_glass) matByName.mat_jet_hud_glass.color.set(gx);
        if (matByName.mat_jet_thruster) {
            matByName.mat_jet_thruster.color.set(gx);
            setDayEmissive(matByName.mat_jet_thruster, gx, 0.45);
            setNightEmissive(matByName.mat_jet_thruster, gx, 1.8);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 15], z: [-25, 25] }
    }));

    const zSpan = L.zNose - L.zTail;
    const zT = (zVal) => (zVal - L.zTail) / zSpan;
    const fuseStations = [
        { t: 0.0, profile: makeFuselageCockpitSection(0.56 * S, 1.24 * S, 1.24 * S, 0.78 * S, 0.30 * S, { closed: true, crownY: 1.32 * S, chineY: 0.98 * S }) },
        { t: zT(-1.65 * S), profile: makeFuselageCockpitSection(0.76 * S, 1.34 * S, 1.34 * S, 0.74 * S, 0.38 * S, { closed: true, crownY: 1.44 * S, chineY: 1.00 * S }) },
        { t: zT(-0.45 * S), profile: makeFuselageCockpitSection(0.80 * S, 1.38 * S, 1.38 * S, L.bellyY, 0.42 * S, { closed: true, crownY: 1.48 * S, chineY: 1.00 * S }) },
        { t: zT(L.cockpitRearZ - 0.08 * S), profile: makeFuselageCockpitSection(0.70 * S, L.beltlineY, L.beltlineY, L.bellyY, L.cockpitHalfW, { closed: true, crownY: L.beltlineY + 0.08 * S, chineY: 1.02 * S }) },
        { t: zT(L.cockpitRearZ), profile: makeFuselageCockpitSection(0.68 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, L.cockpitHalfW, { chineY: 1.02 * S }) },
        { t: zT((L.cockpitRearZ + L.cockpitFrontZ) * 0.5), profile: makeFuselageCockpitSection(0.64 * S, L.beltlineY, L.cockpitFloorY, L.bellyY + 0.02 * S, L.cockpitHalfW, { chineY: 1.02 * S }) },
        { t: zT(L.cockpitFrontZ), profile: makeFuselageCockpitSection(0.54 * S, L.beltlineY - 0.02 * S, L.cockpitFloorY + 0.02 * S, L.bellyY + 0.06 * S, L.cockpitHalfW * 0.90, { chineY: 1.04 * S }) },
        { t: zT(L.cockpitFrontZ + 0.08 * S), profile: makeFuselageCockpitSection(0.52 * S, L.beltlineY - 0.03 * S, L.beltlineY - 0.03 * S, L.bellyY + 0.07 * S, L.cockpitHalfW * 0.85, { closed: true, crownY: L.beltlineY + 0.02 * S, chineY: 1.04 * S }) },
        { t: zT(2.55 * S), profile: makeFuselageCockpitSection(0.32 * S, 1.16 * S, 1.16 * S, 0.88 * S, 0.20 * S, { closed: true, crownY: 1.20 * S, chineY: 1.02 * S }) },
        { t: 1.0, profile: makeFuselageCockpitSection(0.10 * S, 1.04 * S, 1.04 * S, 0.96 * S, 0.04 * S, { closed: true, crownY: 1.05 * S, chineY: 1.00 * S }) }
    ];
    const fuselageGeo = makeLoftSurface([[0, 0, L.zTail], [0, 0, L.zNose]], fuseStations, {
        tubularSeg: lodSeg(30, 18), normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false
    });
    const fuselageMesh = markNamedPart(makeMesh('jet_fuselage', fuselageGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    const radomeGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.02 * S], [0.20 * S, 0.22 * S], [0.13 * S, 0.56 * S], [0.045 * S, 0.84 * S], [0, 0.92 * S]
    ], lodSeg(16, 10), [1.18, 1.0, 0.86]);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radomeMesh = markNamedPart(makeMesh('nose_radome', radomeGeo, matRadome));
    radomeMesh.position.set(0, 1.01 * S, 2.86 * S);
    fuselagePivot.add(radomeMesh);
    radomeGeo.dispose();

    const pitotGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.01 * S], [0.008 * S, 0.26 * S], [0, 0.28 * S]], 8);
    pitotGeo.rotateX(Math.PI * 0.5);
    const pitotMesh = makeMesh('nose_pitot_probe', pitotGeo, matChrome);
    pitotMesh.position.set(0, 1.01 * S, 3.74 * S);
    fuselagePivot.add(pitotMesh);
    pitotGeo.dispose();

    const cockpit = buildAircraftCockpit('jet_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: glowHex
    }, { trim: matTrim, interior: matDark, seat: matSeat, dark: matDark, accent: matAccent, glass: matHudGlass, body: matBody });

    const canopy = buildVehicleCanopy('jet_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'bubble'
    }, { glass: matCanopyGlass, trim: matTrim, frame: matTrim, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator',
        fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost,
        canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const spineGeo = makeLoftSurface([[0, 1.33 * S, L.cockpitRearZ - 0.06 * S], [0, 1.36 * S, -0.75 * S], [0, 1.24 * S, -2.65 * S]], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.36 * S },
        { t: 0.45, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.42 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.12 * S, scaleY: 0.28 * S }
    ], { tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(10, 8), normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    fuselagePivot.add(markNamedPart(makeMesh('dorsal_spine', spineGeo, matBody)));
    spineGeo.dispose();

    const dorsalFin = makeMesh('dorsal_iff_antenna', makeRoundedBox(0.03 * S, 0.16 * S, 0.26 * S, 0.008 * S, 2, 2.4, 0.65), matTrim);
    dorsalFin.position.set(0.11 * S, 1.54 * S, -0.42 * S);
    const refuelPort = makeMesh('dorsal_refuel_hatch', makeRecessedPanel(0.22 * S, 0.04 * S, 0.34 * S, 0.025 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    refuelPort.position.set(-0.08 * S, 1.50 * S, -0.96 * S);
    fuselagePivot.add(dorsalFin, refuelPort);

    const nozzleOuterGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.96, 0.02 * S], [L.rNozzle * 1.04, 0.12 * S], [L.rNozzle * 0.88, 0.48 * S],
        [L.rNozzle * 0.72, 0.48 * S], [L.rNozzle * 0.68, 0.16 * S], [0, 0.14 * S]
    ], lodSeg(16, 10));
    nozzleOuterGeo.rotateX(-Math.PI * 0.5);
    const burnerRingGeo = new THREE.TorusGeometry(L.rNozzle * 0.60, 0.032 * S, 8, lodSeg(16, 10));
    const burnerCoreGeo = makeLatheProfile([[0, 0], [L.rNozzle * 0.54, 0.02 * S], [0.06 * S, 0.24 * S], [0, 0.26 * S]], 10);
    burnerCoreGeo.rotateX(-Math.PI * 0.5);

    for (const [idx, sgn] of [[-1, 1], [1, -1]].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intakeHousing = makeMesh(`air_intake_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.44 * S, 1.65 * S, 0.045 * S, 2, 2.5)), matBody);
        intakeHousing.position.set(sgn * 0.74 * S, 0.96 * S, -0.58 * S);
        const intakeThroat = makeMesh(`air_intake_throat_${tag}`, makeRecessedPanel(0.34 * S, 0.34 * S, 0.14 * S, 0.035 * S, 0.09 * S, 0.01 * S), matDark);
        intakeThroat.position.set(sgn * 0.74 * S, 0.96 * S, 0.22 * S);
        const intakeLip = makeMesh(`air_intake_lip_${tag}`, makeRoundedBox(0.38 * S, 0.045 * S, 0.24 * S, 0.012 * S, 2, 2.5), matAccent);
        intakeLip.position.set(sgn * 0.74 * S, 1.17 * S, 0.24 * S);
        fuselagePivot.add(intakeHousing, intakeThroat, intakeLip);

        const nozzle = markNamedPart(makeMesh(`engine_nozzle_${tag}`, nozzleOuterGeo, matTitanium));
        nozzle.position.set(sgn * L.nozzleX, L.nozzleY, L.nozzleZ);
        const ring = makeMesh(`afterburner_ring_${tag}`, burnerRingGeo, matThruster, false);
        ring.position.set(sgn * L.nozzleX, L.nozzleY, L.nozzleZ - 0.36 * S);
        const core = makeMesh(`afterburner_core_${tag}`, burnerCoreGeo, matThruster, false);
        core.position.set(sgn * L.nozzleX, L.nozzleY, L.nozzleZ - 0.14 * S);
        fuselagePivot.add(nozzle, ring, core);
        addSocket(`thruster_fx_${idx + 1}`, fuselagePivot, [sgn * L.nozzleX, L.nozzleY, L.nozzleZ - 0.48 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    nozzleOuterGeo.dispose();
    burnerRingGeo.dispose();
    burnerCoreGeo.dispose();

    const vulcanFairing = makeMesh('vulcan_cannon_fairing', makeRoundedBox(0.18 * S, 0.16 * S, 0.88 * S, 0.03 * S, 2, 2.5), matTrim);
    vulcanFairing.position.set(-0.42 * S, 0.95 * S, 1.72 * S);
    const vulcanBarrelGeo = makeLatheProfile([[0, 0], [0.038 * S, 0.01 * S], [0.038 * S, 0.36 * S], [0.024 * S, 0.36 * S], [0, 0.34 * S]], 10);
    vulcanBarrelGeo.rotateX(Math.PI * 0.5);
    const vulcanBarrel = makeMesh('vulcan_cannon_barrel', vulcanBarrelGeo, matTitanium);
    vulcanBarrel.position.set(-0.42 * S, 0.95 * S, 2.12 * S);
    fuselagePivot.add(vulcanFairing, vulcanBarrel);
    vulcanBarrelGeo.dispose();
    addSocket('turret_muzzle', fuselagePivot, [-0.42 * S, 0.95 * S, 2.48 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    const flirPod = makeMesh('flir_targeting_pod', makeRoundedBox(0.16 * S, 0.16 * S, 0.66 * S, 0.04 * S, 2, 2.5), matTrim);
    flirPod.position.set(0.56 * S, 0.78 * S, 0.68 * S);
    const flirLens = makeMesh('flir_optic_lens', new THREE.SphereGeometry(0.062 * S, 10, 8), matThruster, false);
    flirLens.position.set(0.56 * S, 0.78 * S, 1.00 * S);
    fuselagePivot.add(flirPod, flirLens);

    const wingMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingGeo = makeLoftSurface([
            [sgn * 0.66 * S, 1.02 * S, -0.48 * S],
            [sgn * (0.66 * S + (L.halfSpan - 0.66 * S) * 0.55), 0.99 * S, -1.10 * S],
            [sgn * L.halfSpan, 0.94 * S, -1.64 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.14 * S, chord: 2.24 * S },
            { t: 0.55, profile: 'airfoil', thickness: 0.095 * S, chord: 1.44 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.64 * S }
        ], { tubularSeg: lodSeg(12, 8), normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side });
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        wingMeshes[side] = wingMesh;
        wingGeo.dispose();

        const aileronX = sgn * (L.halfSpan * 0.68);
        const aileronZ = -1.78 * S;
        const aileronPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [aileronX, 0.96 * S, aileronZ], {
            role: 'control_surface', axes: ['x'], limitsDeg: { x: [-24, 24] }
        }));
        const aileronLen = (L.halfSpan - 0.85 * S) * 0.46;
        const aileronBlade = makeMesh(`aileron_blade_${side}`, makeRoundedBox(aileronLen, 0.048 * S, 0.24 * S, 0.012 * S, 2, 2.4), matAccent);
        aileronBlade.position.set(0, 0, -0.10 * S);
        aileronPivot.add(aileronBlade);

        const fairing = makeMesh(`aileron_actuator_${side}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.36 * S, 0.02 * S, 2, 2.5), matTrim);
        fairing.position.set(aileronX, 0.91 * S, aileronZ + 0.04 * S);
        fuselagePivot.add(fairing);

        const rail = makeMesh(`wingtip_rail_${side}`, makeRoundedBox(0.055 * S, 0.065 * S, 0.82 * S, 0.012 * S, 2, 2.5), matTrim);
        rail.position.set(sgn * (L.halfSpan + 0.02 * S), 0.94 * S, -1.62 * S);
        const navLight = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.045 * S, 0.045 * S, 0.12 * S, 0.01 * S, 1, 2.6), side === 'l' ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * (L.halfSpan + 0.04 * S), 0.95 * S, -1.24 * S);
        fuselagePivot.add(rail, navLight);

        const canardGeo = makeLoftSurface([
            [sgn * 0.56 * S, 1.06 * S, 1.12 * S],
            [sgn * 1.24 * S, 1.09 * S, 0.78 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.62 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.028 * S, chord: 0.26 * S }
        ], { tubularSeg: 6, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side });
        fuselagePivot.add(makeMesh(`canard_${side}`, canardGeo, matBody));
        canardGeo.dispose();

        const hstabGeo = makeLoftSurface([
            [sgn * 0.48 * S, 1.04 * S, -2.30 * S],
            [sgn * 1.48 * S, 1.00 * S, -2.74 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.075 * S, chord: 0.92 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.36 * S }
        ], { tubularSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side });
        fuselagePivot.add(makeMesh(`hstab_${side}`, hstabGeo, matBody));
        hstabGeo.dispose();

        const strake = makeMesh(`ventral_strake_${side}`, makeRoundedBox(0.04 * S, 0.22 * S, 0.78 * S, 0.01 * S, 2, 2.4), matTrim);
        strake.position.set(sgn * 0.44 * S, 0.68 * S, -2.26 * S);
        strake.rotation.z = sgn * 0.24;
        fuselagePivot.add(strake);
    }

    const vfinGeo = makeLoftSurface([
        [0, 1.32 * S, -2.14 * S],
        [0, 2.52 * S, -2.66 * S]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.11 * S, chord: 1.24 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.048 * S, chord: 0.48 * S }
    ], { tubularSeg: lodSeg(10, 6), normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const vfinMesh = markNamedPart(makeMesh('vertical_tail_fin', vfinGeo, matBody));
    fuselagePivot.add(vfinMesh);
    vfinGeo.dispose();

    const vfinCap = makeMesh('vfin_ecm_cap', makeRoundedBox(0.065 * S, 0.08 * S, 0.50 * S, 0.02 * S, 2, 2.5), matAccent);
    vfinCap.position.set(0, 2.54 * S, -2.66 * S);
    fuselagePivot.add(vfinCap);

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, 1.38 * S, -2.74 * S], {
        role: 'tail_rudder', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderSweepOffset = makeOffsetGroup(rudderPivot, 'rudder_sweep_offset', { rot: [-0.135, 0, 0] });
    const rudderGeo = makeLoftSurface([
        [0, 0, -0.06 * S],
        [0, 1.06 * S, -0.04 * S]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.068 * S, chord: 0.34 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.20 * S }
    ], { tubularSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    rudderSweepOffset.add(makeMesh('rudder_blade', rudderGeo, matAccent));
    rudderGeo.dispose();

    mountSurfaceDecal('decal_vfin_l', vfinMesh, tailCodeDecal, [0.42 * S, 0.42 * S], { face: '+x', surfaceOffset: 0.0045, offsetUV: [0.02 * S, -0.06 * S], conformToSurface: 'auto', parent: fuselagePivot });
    mountSurfaceDecal('decal_vfin_r', vfinMesh, tailCodeDecal, [0.42 * S, 0.42 * S], { face: '-x', surfaceOffset: 0.0045, offsetUV: [-0.02 * S, -0.06 * S], conformToSurface: 'auto', parent: fuselagePivot });
    mountSurfaceDecal('decal_wing_l', wingMeshes.l, roundelDecal, [0.54 * S, 0.54 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [-0.12 * S, 0.08 * S], conformToSurface: 'auto', parent: fuselagePivot });
    mountSurfaceDecal('decal_wing_r', wingMeshes.r, roundelDecal, [0.54 * S, 0.54 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0.12 * S, 0.08 * S], conformToSurface: 'auto', parent: fuselagePivot });

    const noseBay = makeMesh('gear_bay_front', makeRecessedPanel(0.32 * S, 0.08 * S, 0.58 * S, 0.03 * S, 0.05 * S, 0.008 * S, { upAxis: '-y' }), matDark);
    noseBay.position.set(0, L.bellyY + 0.05 * S, L.noseGearZ);
    const noseBayDoor = makeMesh('gear_door_front', makeRoundedBox(0.04 * S, 0.24 * S, 0.48 * S, 0.008 * S, 1, 2.5), matBody);
    noseBayDoor.position.set(0.18 * S, L.bellyY - 0.06 * S, L.noseGearZ);
    fuselagePivot.add(noseBay, noseBayDoor);

    const noseGearPivotY = L.bellyY + 0.06 * S;
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, noseGearPivotY, L.noseGearZ], {
        role: 'landing_gear_retract', axes: ['x'], limitsDeg: { x: [0, 92] }
    }));
    const noseDropY = -(noseGearPivotY - L.rNoseWheel);
    const noseForkY = noseDropY + L.rNoseWheel + 0.05 * S;
    makeStrutBetween('nose_oleo_upper', [0, 0.02 * S, 0], [0, noseForkY, 0], [0.036 * S, 0.026 * S], matChrome, { parent: gearFrontPivot });
    const noseYokeX = L.noseTireW * 0.5 + 0.032 * S;
    makeStrutBetween('nose_yoke_bar', [-noseYokeX, noseForkY, 0], [noseYokeX, noseForkY, 0], 0.022 * S, matTrim, { parent: gearFrontPivot });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`nose_fork_${sgn > 0 ? 'l' : 'r'}`, [sgn * noseYokeX, noseForkY, 0], [sgn * noseYokeX, noseDropY, 0], 0.018 * S, matTrim, { parent: gearFrontPivot });
    }
    makeStrutBetween('nose_axle_pin', [-noseYokeX, noseDropY, 0], [noseYokeX, noseDropY, 0], 0.016 * S, matChrome, { parent: gearFrontPivot });
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, noseDropY, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rNoseWheel, tireW: L.noseTireW, side: 'l', spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const mainGearPivotY = L.bellyY + 0.14 * S;
    const mainDropY = -(mainGearPivotY - L.rWheel);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bayDoor = makeMesh(`gear_door_${side}`, makeRoundedBox(0.04 * S, 0.30 * S, 0.54 * S, 0.008 * S, 1, 2.5), matBody);
        bayDoor.position.set(sgn * (L.mainGearX + 0.24 * S), L.bellyY - 0.06 * S, L.mainGearZ);
        fuselagePivot.add(bayDoor);

        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, mainGearPivotY, L.mainGearZ], {
            role: 'landing_gear_retract', axes: ['x'], limitsDeg: { x: [-92, 0] }
        }));
        const stubX = sgn * (L.tireW * 0.5 + 0.055 * S);
        makeStrutBetween(`main_oleo_${side}`, [0, 0.04 * S, 0], [0, mainDropY, 0], [0.042 * S, 0.030 * S], matChrome, { parent: gearPivot });
        makeStrutBetween(`main_drag_brace_${side}`, [0, -0.08 * S, 0.14 * S], [0, mainDropY * 0.55, 0], 0.018 * S, matTrim, { parent: gearPivot });
        makeStrutBetween(`main_axle_stub_${side}`, [0, mainDropY, 0], [stubX, mainDropY, 0], 0.024 * S, matTrim, { parent: gearPivot });
        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [stubX, mainDropY, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wheelPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }

    if (L.hasOrdnance) {
        const missileBodyGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0.02 * S], [0.055 * S, 0.92 * S], [0.036 * S, 1.12 * S], [0, 1.24 * S]
        ], 10);
        missileBodyGeo.rotateX(Math.PI * 0.5);
        const missileStripeGeo = makeLatheProfile([[0.057 * S, 0.72 * S], [0.057 * S, 0.84 * S]], 10);
        missileStripeGeo.rotateX(Math.PI * 0.5);
        const missileFinGeo = makeRoundedBox(0.24 * S, 0.018 * S, 0.18 * S, 0.004 * S, 1, 2.4);

        const bellyTankGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0.14 * S], [0.16 * S, 0.45 * S], [0.17 * S, 1.25 * S], [0.11 * S, 1.62 * S], [0, 1.80 * S]
        ], 12);
        bellyTankGeo.rotateX(Math.PI * 0.5);
        const bellyTank = makeMesh('belly_drop_tank', bellyTankGeo, matRadome);
        bellyTank.position.set(0, L.bellyY - 0.15 * S, -1.10 * S);
        const bellyPylon = makeMesh('belly_tank_pylon', makeRoundedBox(0.10 * S, 0.14 * S, 0.76 * S, 0.015 * S, 1, 2.4), matTrim);
        bellyPylon.position.set(0, L.bellyY - 0.02 * S, -0.20 * S);
        fuselagePivot.add(bellyTank, bellyPylon);
        bellyTankGeo.dispose();

        const hardpointSpecs = [
            { tag: 'in', xFrac: 0.48, zPos: -0.78 * S, yWing: 0.98 * S },
            { tag: 'out', xFrac: 0.72, zPos: -1.16 * S, yWing: 0.96 * S }
        ];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (const hp of hardpointSpecs) {
                const px = sgn * (L.halfSpan * hp.xFrac);
                const pylon = makeMesh(`wing_pylon_${hp.tag}_${side}`, makeRoundedBox(0.065 * S, 0.18 * S, 0.62 * S, 0.012 * S, 1, 2.4), matTrim);
                pylon.position.set(px, hp.yWing - 0.10 * S, hp.zPos);
                const mBody = makeMesh(`missile_${hp.tag}_${side}`, missileBodyGeo, matMissile);
                mBody.position.set(px, hp.yWing - 0.23 * S, hp.zPos - 0.52 * S);
                const mStripe = makeMesh(`missile_stripe_${hp.tag}_${side}`, missileStripeGeo, matAccent);
                mStripe.position.set(px, hp.yWing - 0.23 * S, hp.zPos - 0.52 * S);
                const mFinH = makeMesh(`missile_fin_h_${hp.tag}_${side}`, missileFinGeo, matTrim);
                mFinH.position.set(px, hp.yWing - 0.23 * S, hp.zPos - 0.36 * S);
                const mFinV = makeMesh(`missile_fin_v_${hp.tag}_${side}`, missileFinGeo, matTrim);
                mFinV.rotation.z = Math.PI * 0.5;
                mFinV.position.set(px, hp.yWing - 0.23 * S, hp.zPos - 0.36 * S);
                fuselagePivot.add(pylon, mBody, mStripe, mFinH, mFinV);
            }
            const tipX = sgn * (L.halfSpan + 0.095 * S);
            const tipMissile = makeMesh(`wingtip_missile_${side}`, missileBodyGeo, matMissile);
            tipMissile.scale.set(0.75, 0.75, 0.78);
            tipMissile.position.set(tipX, 0.94 * S, -2.02 * S);
            fuselagePivot.add(tipMissile);
        }
        missileBodyGeo.dispose();
        missileStripeGeo.dispose();
        missileFinGeo.dispose();
    }

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('hardpoint_l', fuselagePivot, [L.halfSpan * 0.48, 0.76 * S, -0.78 * S], [0, 0, 0], { accepts: ['projectile'] });
    addSocket('hardpoint_r', fuselagePivot, [-L.halfSpan * 0.48, 0.76 * S, -0.78 * S], [0, 0, 0], { accepts: ['projectile'] });

    addAutoCollider(fuselageMesh, { name: 'col_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({ name: 'col_wing_l', type: 'box', parentNode: fuselagePivot, center: [L.halfSpan * 0.56, 0.98 * S, -1.04 * S], halfExtents: [L.halfSpan * 0.44, 0.14 * S, 0.72 * S], rot: [0, -0.44, 0], layer: 'vehicle' });
    addCollider({ name: 'col_wing_r', type: 'box', parentNode: fuselagePivot, center: [-L.halfSpan * 0.56, 0.98 * S, -1.04 * S], halfExtents: [L.halfSpan * 0.44, 0.14 * S, 0.72 * S], rot: [0, 0.44, 0], layer: 'vehicle' });
    addCollider({ name: 'col_vfin', type: 'box', parentNode: fuselagePivot, center: [0, 1.92 * S, -2.42 * S], halfExtents: [0.12 * S, 0.62 * S, 0.54 * S], rot: [0, 0, 0], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wingSpan: Number(L.span.toFixed(4)), wheelRadius: Number(L.rWheel.toFixed(4)) }
    });
}