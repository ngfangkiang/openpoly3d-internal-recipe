// Asset: rts_heavy_bomber | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Fuselage Hierarchy
// Features: Open-Bay Cockpit + Canopy Piston, Swept Airfoil Wings, Quad Turbofans, Ventral Bomb Bay, Optional Dorsal Turret & Standoff Ordnance

export const meta = {
    id: 'rts_heavy_bomber',
    name: 'RTS Heavy Bomber',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_canopy', 'openable_bomb_bay', 'turret_defense'],
    sceneTags: ['aircraft', 'bomber', 'rts', 'military', 'heavy_tactical', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'desert_sand', 'arctic_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 8.0, min: 6.8, max: 9.2, step: 0.4 },
        loadout: { type: 'select', group: 'structure', default: 'heavy_strike', options: ['heavy_strike', 'stealth_clean', 'gunship_escort'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Heavy Strike', values: { colorway: 'tactical_slate', accentColor: '', wingSpan: 8.0, loadout: 'heavy_strike', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Stealth Clean', values: { colorway: 'arctic_stealth', accentColor: '', wingSpan: 6.8, loadout: 'stealth_clean', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Bomber Bay Open', values: { colorway: 'tactical_slate', accentColor: '', wingSpan: 9.2, loadout: 'heavy_strike', openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Sortie Gunship', values: { colorway: 'arctic_stealth', accentColor: '#00E5FF', wingSpan: 8.4, loadout: 'gunship_escort', openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Escort Open', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', wingSpan: 7.6, loadout: 'gunship_escort', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_airfield_runway', 'rts_interceptor_jet', 'rts_aa_missile_truck', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildElevatedTurret, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'desert_sand', 'arctic_stealth'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanVal = clamp(options.wingSpan, 6.8, 9.2, 8.0);
    const loadout = pick(options.loadout, ['heavy_strike', 'stealth_clean', 'gunship_escort'], 'heavy_strike');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanVal, loadout, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_slate: { hull: '#4A5564', trim: '#2B313B', accent: '#D4A24C', ordnance: '#556347', thruster: '#FF9E2C', nav: '#00E5FF' },
        desert_sand: { hull: '#B9A37E', trim: '#463E35', accent: '#C93B4B', ordnance: '#615C4B', thruster: '#FF9E2C', nav: '#FF9E2C' },
        arctic_stealth: { hull: '#CFD8E3', trim: '#28303D', accent: '#2F6FD6', ordnance: '#3E4A59', thruster: '#00E5FF', nav: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const thrusterHex = resolveHex(accentColor, pal.thruster);
    const navHex = resolveHex(accentColor, pal.nav);

    const L = strictLayout({
        S,
        fuselageL: 7.40 * S,
        halfW: 0.86 * S,
        bellyY: 0.72 * S,
        beltlineY: 1.66 * S,
        cockpitFrontZ: 2.15 * S,
        cockpitRearZ: 0.55 * S,
        cockpitW: 0.94 * S,
        tubDepth: 0.58 * S,
        wingSpan: wingSpanVal * S,
        wingHalfSpan: wingSpanVal * 0.5 * S,
        wingRootX: 0.72 * S,
        wingRootY: 1.38 * S,
        wingRootZ: 0.15 * S,
        wingRootChord: 2.15 * S,
        wingRootThick: 0.32 * S,
        wingTipY: 1.26 * S,
        wingTipZ: -1.35 * S,
        wingTipChord: 0.86 * S,
        wingTipThick: 0.12 * S,
        inboardEngX: 1.54 * S,
        outboardEngX: 2.38 * S,
        ordnanceX: 3.04 * S,
        rMainWheel: 0.30 * S,
        rNoseWheel: 0.24 * S,
        mainTireW: 0.20 * S,
        noseTireW: 0.16 * S,
        noseGearZ: 2.42 * S,
        mainGearZ: -0.45 * S,
        mainGearX: 1.12 * S,
        bayCenterZ: -0.30 * S,
        bayLength: 1.30 * S,
        bayHalfW: 0.46 * S,
        turretZ: -1.25 * S,
        turretBaseY: 1.88 * S,
        hasDorsalTurret: loadout !== 'stealth_clean',
        hasWingMissiles: loadout === 'heavy_strike',
        hasWingRockets: loadout === 'gunship_escort'
    });

    const matHull = makeMat('mat_bomber_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_bomber_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_bomber_metal', 'metal_hardware', {
        color: '#9BA6B4', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_bomber_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matAccent = makeMat('mat_bomber_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.42, metalness: 0.22
    });
    const matOrdnance = makeMat('mat_bomber_ordnance', 'secondary_trim', {
        color: pal.ordnance, roughness: 0.58, metalness: 0.16
    });
    const matTire = makeMat('mat_bomber_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bomber_rim', 'metal_hardware', {
        color: '#AEB8C4', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bomber_rotor', 'metal_hardware', {
        color: '#67707C', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_bomber_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matThruster = makeMat('mat_bomber_thruster', 'emissive_core', {
        color: thrusterHex, roughness: 0.16, metalness: 0.08,
        emissive: thrusterHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: thrusterHex, dayEmissiveIntensity: 0.35,
        nightEmissive: thrusterHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNav = makeMat('mat_bomber_nav', 'emissive_core', {
        color: navHex, roughness: 0.12, metalness: 0.05,
        emissive: navHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: navHex, dayEmissiveIntensity: 0.25,
        nightEmissive: navHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTailDecal = makeCanvasDecal('decal_bomber_tail', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(w * 0.08, h * 0.14, w * 0.84, h * 0.10);
        ctx.fillRect(w * 0.08, h * 0.78, w * 0.84, h * 0.08);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 148px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HB-07', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.05 });

    const matWingDecal = makeCanvasDecal('decal_bomber_roundel', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(cx, cy - w * 0.22);
        ctx.lineTo(cx + w * 0.18, cy + w * 0.14);
        ctx.lineTo(cx, cy + w * 0.04);
        ctx.lineTo(cx - w * 0.18, cy + w * 0.14);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const tx = rHex(applied.accentColor, p.thruster);
        const nx = rHex(applied.accentColor, p.nav);
        if (matByName.mat_bomber_hull) matByName.mat_bomber_hull.color.set(p.hull);
        if (matByName.mat_bomber_trim) matByName.mat_bomber_trim.color.set(p.trim);
        if (matByName.mat_bomber_accent) matByName.mat_bomber_accent.color.set(p.accent);
        if (matByName.mat_bomber_ordnance) matByName.mat_bomber_ordnance.color.set(p.ordnance);
        if (matByName.mat_bomber_thruster) {
            matByName.mat_bomber_thruster.color.set(tx);
            setDayEmissive(matByName.mat_bomber_thruster, tx, 0.35);
            setNightEmissive(matByName.mat_bomber_thruster, tx, 1.65);
        }
        if (matByName.mat_bomber_nav) {
            matByName.mat_bomber_nav.color.set(nx);
            setDayEmissive(matByName.mat_bomber_nav, nx, 0.25);
            setNightEmissive(matByName.mat_bomber_nav, nx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-180, 180], z: [-45, 45] }
    }));

    const sTailEnd = makeFuselageCockpitSection(0.24 * S, 1.54 * S, 1.54 * S, 1.12 * S, 0.14 * S, { closed: true, crownY: 1.62 * S });
    const sTailMid = makeFuselageCockpitSection(0.56 * S, 1.70 * S, 1.70 * S, 0.88 * S, 0.32 * S, { closed: true, crownY: 1.82 * S });
    const sMidAft = makeFuselageCockpitSection(L.halfW, 1.78 * S, 1.78 * S, L.bellyY, 0.46 * S, { closed: true, crownY: 1.94 * S });
    const sBulkAft = makeFuselageCockpitSection(L.halfW, L.beltlineY, L.beltlineY, L.bellyY, L.cockpitW * 0.5, { closed: true, crownY: 1.86 * S });
    const sBayRear = makeFuselageCockpitSection(L.halfW * 0.96, L.beltlineY, L.beltlineY - L.tubDepth, L.bellyY, L.cockpitW * 0.5, { chineY: 1.24 * S });
    const sBayFront = makeFuselageCockpitSection(L.halfW * 0.84, L.beltlineY - 0.04 * S, L.beltlineY - L.tubDepth, L.bellyY + 0.06 * S, L.cockpitW * 0.46, { chineY: 1.22 * S });
    const sBulkFwd = makeFuselageCockpitSection(L.halfW * 0.78, L.beltlineY - 0.06 * S, L.beltlineY - 0.06 * S, L.bellyY + 0.10 * S, L.cockpitW * 0.42, { closed: true, crownY: 1.68 * S });
    const sNoseMid = makeFuselageCockpitSection(0.46 * S, 1.42 * S, 1.42 * S, 0.96 * S, 0.24 * S, { closed: true, crownY: 1.48 * S });
    const sNoseTip = makeFuselageCockpitSection(0.14 * S, 1.22 * S, 1.22 * S, 1.08 * S, 0.08 * S, { closed: true, crownY: 1.26 * S });

    const fuselagePts = [
        [0, 0, -3.70 * S],
        [0, 0, -2.55 * S],
        [0, 0, -1.45 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ + 0.05 * S],
        [0, 0, L.cockpitFrontZ - 0.05 * S],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, 2.95 * S],
        [0, 0, 3.62 * S]
    ];
    const fuselageStations = [
        { t: 0.00, profile: sTailEnd },
        { t: 0.16, profile: sTailMid },
        { t: 0.31, profile: sMidAft },
        { t: 0.57, profile: sBulkAft },
        { t: 0.59, profile: sBayRear },
        { t: 0.78, profile: sBayFront },
        { t: 0.80, profile: sBulkFwd },
        { t: 0.90, profile: sNoseMid },
        { t: 1.00, profile: sNoseTip }
    ];
    const fuselageGeo = makeLoftSurface(fuselagePts, fuselageStations, {
        tubularSeg: 32, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const fuselageMesh = markNamedPart(makeMesh('bomber_fuselage_hull', fuselageGeo, matHull));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    const radomeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.02 * S], [0.15 * S, 0.18 * S], [0.10 * S, 0.36 * S], [0, 0.48 * S]
    ], 14);
    radomeGeo.rotateX(Math.PI * 0.5);
    const noseRadome = makeMesh('nose_radome_cone', radomeGeo, matTrim);
    noseRadome.position.set(0, 1.16 * S, 3.56 * S);
    fuselagePivot.add(noseRadome);
    radomeGeo.dispose();

    const spineGeo = makeLoftSurface([
        [0, 1.84 * S, L.cockpitRearZ - 0.10 * S],
        [0, 1.90 * S, -0.65 * S],
        [0, 1.84 * S, -1.95 * S],
        [0, 1.64 * S, -3.10 * S]
    ], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.40 * S },
        { t: 0.4, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.44 * S },
        { t: 0.78, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.34 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.12 * S, scaleY: 0.20 * S }
    ], { tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    fuselagePivot.add(makeMesh('dorsal_avionics_spine', spineGeo, matTrim));
    spineGeo.dispose();

    const cockpit = buildAircraftCockpit('bomber', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: navHex
    }, { trim: matTrim, tub: matTrim, interior: matTrim, seat: matTrim, accent: matAccent, glass: matGlass, body: matHull });

    const canopy = buildVehicleCanopy('bomber_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW,
        driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matTrim, body: matHull });

    buildTelescopingPiston(
        'canopy_actuator', fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const bayHousing = makeMesh('ventral_bomb_bay_recess', makeRecessedPanel(
        L.bayHalfW * 2.08, 0.24 * S, L.bayLength + 0.14 * S, 0.055 * S, 0.18 * S, 0.014 * S,
        { upAxis: '-y' }
    ), matTrim);
    bayHousing.position.set(0, L.bellyY + 0.10 * S, L.bayCenterZ);
    fuselagePivot.add(bayHousing);

    const bombBodyGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0.04 * S], [0.095 * S, 0.18 * S], [0.095 * S, 0.56 * S], [0.055 * S, 0.72 * S], [0, 0.76 * S]
    ], 10);
    bombBodyGeo.rotateX(Math.PI * 0.5);
    const bombRack = makeMesh('bomb_bay_rack_beam', makeRoundedBox(0.18 * S, 0.07 * S, L.bayLength * 0.86, 0.012 * S, 1, 2.4), matMetal);
    bombRack.position.set(0, L.bellyY + 0.18 * S, L.bayCenterZ);
    fuselagePivot.add(bombRack);
    for (const [bx, bz, tag] of [
        [0.18 * S, L.bayCenterZ + 0.24 * S, 'fl'], [-0.18 * S, L.bayCenterZ + 0.24 * S, 'fr'],
        [0.18 * S, L.bayCenterZ - 0.34 * S, 'rl'], [-0.18 * S, L.bayCenterZ - 0.34 * S, 'rr']
    ]) {
        const bomb = makeMesh(`bay_heavy_bomb_${tag}`, bombBodyGeo, matOrdnance);
        bomb.position.set(bx, L.bellyY + 0.08 * S, bz - 0.36 * S);
        fuselagePivot.add(bomb);
    }
    bombBodyGeo.dispose();

    const bayDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayHalfW - 0.016 * S, 0.045 * S, L.bayLength, 0.010 * S, 1, 2.4));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const doorPivot = markNamedPart(mountPivotAtLocal(`bay_door_${side}_pivot`, fuselagePivot, [sgn * L.bayHalfW, L.bellyY + 0.015 * S, L.bayCenterZ], {
            role: 'bomb_bay_door', axes: ['z'], limitsDeg: { z: side === 'l' ? [0, 95] : [-95, 0] }
        }));
        const doorHost = makeOffsetGroup(doorPivot, `bay_door_${side}_offset`, { rot: [0, 0, sgn * openAmount * 1.42] });
        const doorMesh = makeMesh(`bay_door_${side}_panel`, bayDoorGeo, matHull);
        doorMesh.position.set(-sgn * (L.bayHalfW * 0.5), 0, 0);
        doorHost.add(doorMesh);
    }
    bayDoorGeo.dispose();

    const evalWingCenterY = (absX) => {
        const u = clamp((absX - L.wingRootX) / Math.max(0.1, L.wingHalfSpan - L.wingRootX), 0, 1, 0);
        return L.wingRootY + (L.wingTipY - L.wingRootY) * u;
    };
    const evalWingCenterZ = (absX) => {
        const u = clamp((absX - L.wingRootX) / Math.max(0.1, L.wingHalfSpan - L.wingRootX), 0, 1, 0);
        return L.wingRootZ + (L.wingTipZ - L.wingRootZ) * u;
    };
    const evalWingChord = (absX) => {
        const u = clamp((absX - L.wingRootX) / Math.max(0.1, L.wingHalfSpan - L.wingRootX), 0, 1, 0);
        return L.wingRootChord + (L.wingTipChord - L.wingRootChord) * u;
    };

    const cowlGeo = makeLatheProfile([
        [0.19 * S, 0], [0.24 * S, 0.04 * S], [0.28 * S, 0.32 * S], [0.27 * S, 1.08 * S],
        [0.21 * S, 1.38 * S], [0.16 * S, 1.38 * S], [0.20 * S, 1.10 * S], [0.17 * S, 0.16 * S], [0.19 * S, 0]
    ], 16);
    cowlGeo.rotateX(Math.PI * 0.5);
    const fanConeGeo = makeLatheProfile([[0, 0], [0.09 * S, 0.04 * S], [0.05 * S, 0.18 * S], [0, 0.24 * S]], 10);
    fanConeGeo.rotateX(Math.PI * 0.5);
    const burnerGeo = makeLatheProfile([[0, 0], [0.14 * S, 0.03 * S], [0.12 * S, 0.16 * S], [0, 0.18 * S]], 12);
    burnerGeo.rotateX(Math.PI * 0.5);
    const missileBodyGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0.05 * S], [0.095 * S, 0.24 * S], [0.095 * S, 1.18 * S], [0.07 * S, 1.38 * S], [0, 1.48 * S]
    ], 12);
    missileBodyGeo.rotateX(Math.PI * 0.5);
    const rocketPodGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0.04 * S], [0.16 * S, 0.14 * S], [0.16 * S, 0.94 * S], [0.12 * S, 1.06 * S], [0, 1.10 * S]
    ], 12);
    rocketPodGeo.rotateX(Math.PI * 0.5);

    let thrusterIdx = 0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingGeo = makeLoftSurface([
            [sgn * L.wingRootX, L.wingRootY, L.wingRootZ],
            [sgn * (L.wingRootX + (L.wingHalfSpan - L.wingRootX) * 0.52), (L.wingRootY + L.wingTipY) * 0.5, (L.wingRootZ + L.wingTipZ) * 0.5],
            [sgn * L.wingHalfSpan, L.wingTipY, L.wingTipZ]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: L.wingRootThick, chord: L.wingRootChord },
            { t: 0.52, profile: 'airfoil', thickness: (L.wingRootThick + L.wingTipThick) * 0.52, chord: (L.wingRootChord + L.wingTipChord) * 0.52 },
            { t: 1.0, profile: 'airfoil', thickness: L.wingTipThick, chord: L.wingTipChord }
        ], { tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matHull));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        const wingletGeo = makeLoftSurface([
            [sgn * (L.wingHalfSpan - 0.04 * S), L.wingTipY, L.wingTipZ - 0.05 * S],
            [sgn * (L.wingHalfSpan + 0.14 * S), L.wingTipY + 0.52 * S, L.wingTipZ - 0.28 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.08 * S, chord: L.wingTipChord * 0.84 },
            { t: 1.0, profile: 'airfoil', thickness: 0.04 * S, chord: L.wingTipChord * 0.42 }
        ], { tubularSeg: 6, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        fuselagePivot.add(makeMesh(`wingtip_fin_${side}`, wingletGeo, matAccent));
        wingletGeo.dispose();

        const navPod = makeMesh(`wingtip_nav_light_${side}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.22 * S, 0.02 * S, 1, 2.5), matNav, false);
        navPod.position.set(sgn * (L.wingHalfSpan + 0.04 * S), L.wingTipY + 0.08 * S, L.wingTipZ + 0.14 * S);
        fuselagePivot.add(navPod);

        mountSurfaceDecal(`wing_roundel_${side}`, wingMesh, matWingDecal, [0.76 * S, 0.76 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S,
            offsetUV: [sgn * 0.28 * S, -0.04 * S], conformToSurface: 'auto'
        });

        const ailX = L.wingRootX + (L.wingHalfSpan - L.wingRootX) * 0.68;
        const ailY = evalWingCenterY(ailX);
        const ailChord = evalWingChord(ailX);
        const ailZ = evalWingCenterZ(ailX) - ailChord * 0.46;
        const wingSweepY = Math.atan2(L.wingTipZ - L.wingRootZ, L.wingHalfSpan - L.wingRootX);
        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [sgn * ailX, ailY, ailZ], {
            role: 'flight_surface', axes: ['x'], limitsDeg: { x: [-28, 28] }
        }));
        const ailHost = makeOffsetGroup(ailPivot, `aileron_${side}_offset`, { rot: [0, -sgn * wingSweepY, 0] });
        const ailBlade = makeMesh(`aileron_${side}_blade`, bakeConvexEdgeHighlight(makeRoundedBox(1.05 * S, 0.065 * S, 0.28 * S, 0.012 * S, 1, 2.4)), matTrim);
        ailBlade.position.set(0, 0, -0.10 * S);
        ailHost.add(ailBlade);

        for (const [engTag, engAbsX] of [['in', L.inboardEngX], ['out', L.outboardEngX]]) {
            thrusterIdx += 1;
            const wy = evalWingCenterY(engAbsX);
            const wz = evalWingCenterZ(engAbsX);
            const engY = wy - 0.42 * S;
            const engZ = wz + 0.12 * S;

            const pylon = makeMesh(`engine_pylon_${side}_${engTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.42 * S, 1.05 * S, 0.02 * S, 1, 2.4)), matTrim);
            pylon.position.set(sgn * engAbsX, wy - 0.18 * S, engZ + 0.02 * S);
            const cowl = makeMesh(`turbofan_nacelle_${side}_${engTag}`, cowlGeo, matHull);
            cowl.position.set(sgn * engAbsX, engY, engZ - 0.55 * S);
            const spinner = makeMesh(`turbofan_spinner_${side}_${engTag}`, fanConeGeo, matChrome);
            spinner.position.set(sgn * engAbsX, engY, engZ + 0.66 * S);
            const burner = makeMesh(`turbofan_afterburner_${side}_${engTag}`, burnerGeo, matThruster, false);
            burner.position.set(sgn * engAbsX, engY, engZ - 0.72 * S);
            fuselagePivot.add(pylon, cowl, spinner, burner);

            addSocket(`thruster_fx_${thrusterIdx}`, fuselagePivot, [sgn * engAbsX, engY, engZ - 0.76 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
        }

        if (L.hasWingMissiles || L.hasWingRockets) {
            const ordAbsX = Math.min(L.ordnanceX, L.wingHalfSpan - 0.36 * S);
            const wy = evalWingCenterY(ordAbsX);
            const wz = evalWingCenterZ(ordAbsX);
            const ordY = wy - 0.32 * S;
            const ordPylon = makeMesh(`ordnance_pylon_${side}`, makeRoundedBox(0.09 * S, 0.30 * S, 0.68 * S, 0.015 * S, 1, 2.4), matTrim);
            ordPylon.position.set(sgn * ordAbsX, wy - 0.14 * S, wz);
            fuselagePivot.add(ordPylon);

            if (L.hasWingMissiles) {
                const missile = makeMesh(`cruise_missile_${side}`, missileBodyGeo, matOrdnance);
                missile.position.set(sgn * ordAbsX, ordY, wz - 0.68 * S);
                const mFin = makeMesh(`cruise_missile_wings_${side}`, makeRoundedBox(0.56 * S, 0.025 * S, 0.24 * S, 0.006 * S, 1, 2.2), matAccent);
                mFin.position.set(sgn * ordAbsX, ordY, wz - 0.05 * S);
                fuselagePivot.add(missile, mFin);
            } else {
                const pod = makeMesh(`rocket_pod_${side}`, rocketPodGeo, matTrim);
                pod.position.set(sgn * ordAbsX, ordY, wz - 0.52 * S);
                const podRing = makeMesh(`rocket_pod_collar_${side}`, makeRoundedBox(0.34 * S, 0.34 * S, 0.14 * S, 0.04 * S, 1, 2.4), matAccent);
                podRing.position.set(sgn * ordAbsX, ordY, wz + 0.36 * S);
                fuselagePivot.add(pod, podRing);
            }
        }

        const hStabGeo = makeLoftSurface([
            [sgn * 0.24 * S, 1.48 * S, -3.10 * S],
            [sgn * 1.62 * S, 1.56 * S, -3.68 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.15 * S, chord: 1.06 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.06 * S, chord: 0.46 * S }
        ], { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        fuselagePivot.add(makeMesh(`horiz_stabilizer_${side}`, hStabGeo, matHull));
        hStabGeo.dispose();
    }
    cowlGeo.dispose();
    fanConeGeo.dispose();
    burnerGeo.dispose();
    missileBodyGeo.dispose();
    rocketPodGeo.dispose();

    const vFinGeo = makeLoftSurface([
        [0, 1.56 * S, -2.75 * S],
        [0, 3.35 * S, -3.55 * S]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.24 * S, chord: 1.65 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.78 * S }
    ], { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const vFinMesh = markNamedPart(makeMesh('vertical_tail_fin', vFinGeo, matHull));
    fuselagePivot.add(vFinMesh);
    vFinGeo.dispose();

    const tailCap = makeMesh('tail_ecm_cap', makeRoundedBox(0.14 * S, 0.14 * S, 0.74 * S, 0.03 * S, 1, 2.5), matTrim);
    tailCap.position.set(0, 3.36 * S, -3.55 * S);
    fuselagePivot.add(tailCap);

    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`tail_code_${face === '+x' ? 'l' : 'r'}`, vFinMesh, matTailDecal, [0.60 * S, 0.30 * S], {
            face, surfaceOffset: 0.005 * S, offsetUV: [0, 0.06 * S], conformToSurface: 'auto'
        });
    }

    const rudderSweepX = Math.atan2(-0.365, 1.79);
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, 2.45 * S, -3.72 * S], {
        role: 'flight_surface', axes: ['y'], limitsDeg: { y: [-30, 30] }
    }));
    const rudderHost = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [rudderSweepX, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 1.62 * S, 0.34 * S, 0.016 * S, 1, 2.4)), matAccent);
    rudderBlade.position.set(0, 0, -0.14 * S);
    rudderHost.add(rudderBlade);

    if (L.hasDorsalTurret) {
        const turret = buildElevatedTurret(fuselagePivot, {
            scale: S, baseY: L.turretBaseY, turretZ: L.turretZ,
            driverSeatTopY: cockpit.driverSeatPos[1] + 0.45 * S,
            seatHeadrestTopY: cockpit.seatHeadrestTopY,
            cockpitRoofY: L.beltlineY + canopy.canopyH,
            driverSeatZ: cockpit.driverSeatPos[2],
            barrelOffsetZ: 0.14 * S, recoilStroke: 0.14 * S
        }, { frame: matTrim, trim: matMetal, armor: matHull });

        const receiverW = Math.min(0.40 * S, turret.cradleInnerHalfW * 1.82);
        const receiver = makeMesh('dorsal_turret_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.24 * S, 0.56 * S, 0.03 * S, 2, 2.4)), matHull);
        receiver.position.set(0, 0.04 * S, -0.02 * S);
        const optic = makeMesh('dorsal_turret_optic', makeRoundedBox(0.14 * S, 0.10 * S, 0.16 * S, 0.02 * S, 1, 2.5), matNav, false);
        optic.position.set(0, 0.18 * S, 0.12 * S);
        turret.barrelPitch.add(receiver, optic);

        const barrelGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0.02 * S], [0.032 * S, 0.62 * S], [0.042 * S, 0.68 * S], [0.042 * S, 0.78 * S], [0, 0.78 * S]
        ], 10);
        barrelGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const barrel = makeMesh(`dorsal_cannon_barrel_${sgn > 0 ? 'l' : 'r'}`, barrelGeo, matMetal);
            barrel.position.set(sgn * (receiverW * 0.28), 0.04 * S, 0.12 * S);
            turret.recoilPivot.add(barrel);
        }
        barrelGeo.dispose();

        addSocket('turret_muzzle', turret.recoilPivot, [0, 0.04 * S, 0.92 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    } else {
        const radomeBlister = makeMesh('stealth_dorsal_radome', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.16 * S, 1.15 * S, 0.06 * S, 2, 2.6)), matTrim);
        radomeBlister.position.set(0, L.turretBaseY + 0.04 * S, L.turretZ);
        fuselagePivot.add(radomeBlister);
    }

    const refuelProbe = makeStrutBetween('asymmetric_refuel_probe', [-0.62 * S, 1.38 * S, 2.02 * S], [-0.74 * S, 1.46 * S, 2.86 * S], [0.032 * S, 0.022 * S], matChrome, { parent: fuselagePivot });
    const probeTip = makeMesh('refuel_probe_nozzle', makeRoundedBox(0.06 * S, 0.06 * S, 0.14 * S, 0.02 * S, 1, 2.4), matAccent);
    probeTip.position.set(-0.74 * S, 1.46 * S, 2.90 * S);
    fuselagePivot.add(probeTip);
    refuelProbe.name = 'asymmetric_refuel_probe';

    const podPylon = makeMesh('targeting_pod_pylon', makeRoundedBox(0.10 * S, 0.20 * S, 0.44 * S, 0.015 * S, 1, 2.4), matTrim);
    podPylon.position.set(0.52 * S, L.bellyY + 0.06 * S, 1.42 * S);
    const podBody = makeMesh('targeting_pod_body', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, 0.78 * S, 0.06 * S, 2, 2.5)), matTrim);
    podBody.position.set(0.52 * S, L.bellyY - 0.06 * S, 1.48 * S);
    const podLens = makeMesh('targeting_pod_lens', makeRoundedBox(0.12 * S, 0.12 * S, 0.10 * S, 0.03 * S, 1, 2.6), matNav, false);
    podLens.position.set(0.52 * S, L.bellyY - 0.06 * S, 1.88 * S);
    fuselagePivot.add(podPylon, podBody, podLens);

    const noseGearAnchorY = L.bellyY + 0.10 * S;
    const noseDropY = noseGearAnchorY - L.rNoseWheel;
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, noseGearAnchorY, L.noseGearZ], {
        role: 'landing_gear', axes: ['x'], limitsDeg: { x: [0, 95] }
    }));
    makeStrutBetween('nose_oleo_upper', [0, 0.04 * S, 0], [0, -noseDropY + 0.24 * S, 0], 0.052 * S, matTrim, { parent: gearFrontPivot });
    makeStrutBetween('nose_oleo_piston', [0, -noseDropY + 0.26 * S, 0], [0, -noseDropY + 0.10 * S, 0], 0.034 * S, matChrome, { parent: gearFrontPivot });
    makeStrutBetween('nose_fork_l', [0, -noseDropY + 0.12 * S, 0], [L.noseTireW * 0.68, -noseDropY, 0], 0.026 * S, matMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_fork_r', [0, -noseDropY + 0.12 * S, 0], [-L.noseTireW * 0.68, -noseDropY, 0], 0.026 * S, matMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_axle_pin', [-L.noseTireW * 0.68, -noseDropY, 0], [L.noseTireW * 0.68, -noseDropY, 0], 0.024 * S, matChrome, { parent: gearFrontPivot });
    const wheelFrontPivot = mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -noseDropY, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rNoseWheel, tireW: L.noseTireW, side: 'l', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matAccent
    });

    const mainGearAnchorY = L.bellyY + 0.22 * S;
    const mainDropY = mainGearAnchorY - L.rMainWheel;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sponson = makeMesh(`gear_sponson_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 1.15 * S, 0.06 * S, 2, 2.5)), matHull);
        sponson.position.set(sgn * (L.halfW + 0.14 * S), L.bellyY + 0.26 * S, L.mainGearZ);
        fuselagePivot.add(sponson);

        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, mainGearAnchorY, L.mainGearZ], {
            role: 'landing_gear', axes: ['x'], limitsDeg: { x: [0, 95] }
        }));
        makeStrutBetween(`main_oleo_upper_${side}`, [0, 0.04 * S, 0], [0, -mainDropY + 0.26 * S, 0], 0.060 * S, matTrim, { parent: gearPivot });
        makeStrutBetween(`main_oleo_piston_${side}`, [0, -mainDropY + 0.28 * S, 0], [0, -mainDropY, 0], 0.040 * S, matChrome, { parent: gearPivot });
        makeStrutBetween(`main_axle_stub_${side}`, [0, -mainDropY, 0], [sgn * 0.16 * S, -mainDropY, 0], 0.034 * S, matMetal, { parent: gearPivot });

        const wheelPivot = mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [sgn * 0.16 * S, -mainDropY, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        buildVehicleWheel(`wheel_${side}`, wheelPivot, { scale: S, wheelR: L.rMainWheel, tireW: L.mainTireW, side, spokeCount: 5 }, {
            tire: matTire, rim: matRim, rotor: matRotor, caliper: matAccent
        });
    }

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('bomb_bay_drop', fuselagePivot, [0, L.bellyY - 0.04 * S, L.bayCenterZ], [0, 0, 0], { accepts: ['projectile'] });

    addCollider({ name: 'col_bomber_fuselage', type: 'box', parentNode: fuselagePivot, center: [0, 1.32 * S, 0], halfExtents: [L.halfW, 0.66 * S, L.fuselageL * 0.5], layer: 'vehicle' });
    addCollider({ name: 'col_bomber_wing_l', type: 'box', parentNode: fuselagePivot, center: [L.wingHalfSpan * 0.56, 1.32 * S, -0.58 * S], rot: [0, -0.36, -0.03], halfExtents: [L.wingHalfSpan * 0.46, 0.22 * S, 0.78 * S], layer: 'vehicle' });
    addCollider({ name: 'col_bomber_wing_r', type: 'box', parentNode: fuselagePivot, center: [-L.wingHalfSpan * 0.56, 1.32 * S, -0.58 * S], rot: [0, 0.36, 0.03], halfExtents: [L.wingHalfSpan * 0.46, 0.22 * S, 0.78 * S], layer: 'vehicle' });
    addCollider({ name: 'col_bomber_tail', type: 'box', parentNode: fuselagePivot, center: [0, 2.45 * S, -3.20 * S], halfExtents: [0.18 * S, 0.92 * S, 0.72 * S], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rMainWheel.toFixed(4))
        }
    });
}