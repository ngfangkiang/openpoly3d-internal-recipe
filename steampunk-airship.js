// Asset: steampunk_airship | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center
// Primary: Dirigible envelope + lofted timber gondola + glazed wheelhouse + brass boiler & sponsons

export const meta = {
    id: 'steampunk_airship',
    name: 'Steampunk Brass Airship',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flying_vessel', 'steampunk_propulsion'],
    sceneTags: ['airship', 'dirigible', 'steampunk', 'brass', 'vehicle', 'aircraft'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_brass', options: ['imperial_brass', 'crimson_corsair', 'aether_royal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        envelopeLength: { type: 'number', group: 'proportion', default: 6.2, min: 5.2, max: 7.4, step: 0.55 },
        hasSideSponsons: { type: 'boolean', group: 'structure', default: true },
        rudderAngle: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Brass Frigate', values: { colorway: 'imperial_brass', accentColor: '', envelopeLength: 6.2, hasSideSponsons: true, rudderAngle: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout Sloop', values: { colorway: 'crimson_corsair', accentColor: '', envelopeLength: 5.2, hasSideSponsons: false, rudderAngle: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Dreadnought', values: { colorway: 'imperial_brass', accentColor: '', envelopeLength: 7.4, hasSideSponsons: true, rudderAngle: 0.5, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Aether Cruiser', values: { colorway: 'aether_royal', accentColor: '#00E5FF', envelopeLength: 6.75, hasSideSponsons: true, rudderAngle: -0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Corsair Fast Runner', values: { colorway: 'crimson_corsair', accentColor: '#FF9E2C', envelopeLength: 5.75, hasSideSponsons: false, rudderAngle: 0.75, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['steampunk_mooring_tower', 'steampunk_clockwork_automaton', 'steampunk_aether_cannon', 'steampunk_captain_aviator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeLatheProfile, makeLoftSurface, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_brass', 'crimson_corsair', 'aether_royal'], 'imperial_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const envelopeLength = clamp(options.envelopeLength, 5.2, 7.4, 6.2);
    const hasSideSponsons = options.hasSideSponsons !== undefined ? Boolean(options.hasSideSponsons) : true;
    const rudderAngle = clamp(options.rudderAngle, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, envelopeLength, hasSideSponsons, rudderAngle, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_brass: { envelope: '#EAE0CE', wood: '#8B5A32', woodDark: '#5A361C', brass: '#D4A24C', copper: '#B86B43', iron: '#3A414A', core: '#00E5FF', stripe: '#9E323B' },
        crimson_corsair: { envelope: '#B53844', wood: '#6E4526', woodDark: '#422815', brass: '#D8A852', copper: '#9E5434', iron: '#2E343D', core: '#FF9E2C', stripe: '#E8D6B5' },
        aether_royal: { envelope: '#2F4D75', wood: '#7C5435', woodDark: '#4D321D', brass: '#DFB45C', copper: '#A86E4E', iron: '#2A313C', core: '#00E5FF', stripe: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_brass;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        envLen: envelopeLength * S,
        envHalfL: envelopeLength * 0.5 * S,
        rEnvMax: 1.06 * S,
        envY: 2.86 * S,
        skidY: 0.06 * S,
        skidHalfX: 0.52 * S,
        gondolaBotY: 0.42 * S,
        gondolaDeckY: 1.04 * S,
        gondolaHalfW: 0.72 * S,
        gondolaLen: 3.10 * S,
        gondolaHalfL: 1.55 * S,
        cabinRoofY: 1.72 * S,
        cabinClearance: 1.14 * S,
        rBoiler: 0.23 * S,
        rPropRear: 0.46 * S,
        rPropSide: 0.38 * S,
        rPorthole: 0.11 * S,
        rHelmWheel: 0.22 * S,
        sponsonX: 1.38 * S,
        sponsonY: 1.16 * S,
        sponsonZ: -0.22 * S
    });

    const matEnv = makeMat('mat_airship_envelope', 'cloth_accent', { color: pal.envelope, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matStripe = makeMat('mat_airship_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matWood = makeMat('mat_airship_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_airship_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.75, metalness: 0.04, microKind: 'wood' });
    const matBrass = makeMat('mat_airship_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matCopper = makeMat('mat_airship_copper', 'primary_surface', { color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_airship_iron', 'secondary_trim', { color: pal.iron, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.82 });
    const matLeather = makeMat('mat_airship_leather', 'secondary_trim', { color: '#5A3A22', roughness: 0.66, metalness: 0.03, microKind: 'leather' });
    const matGlass = makeMat('mat_airship_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
    const matCore = makeMat('mat_airship_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.06,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLantern = makeMat('mat_airship_lantern', 'emissive_core', {
        color: '#FFAE42', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavL = makeMat('mat_airship_nav_l', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.06,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matNavR = makeMat('mat_airship_nav_r', 'emissive_core', {
        color: '#2EE67A', roughness: 0.14, metalness: 0.06,
        emissive: '#2EE67A', emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: '#2EE67A', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE67A', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const decalCrestMat = makeCanvasDecal('decal_airship_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', { bgColor: 'transparent', primaryColor: pal.brass, accentColor: pal.stripe, transparentBg: true });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#2B2118';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HMS AETHER-07', w * 0.5, h * 0.80, w - 64);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.18 });

    const decalCompassMat = makeCanvasDecal('decal_airship_compass', (ctx, w, h) => {
        ctx.fillStyle = '#F7EED8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2818';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', { bgColor: '#F7EED8', primaryColor: '#8B4513', accentColor: '#C93B4B', transparentBg: true });
        ctx.fillStyle = '#2B2118';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('N', w * 0.5, 42, 40);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_brass;
        const cx = rHex(applied.accentColor, p.core);
        if (matByName.mat_airship_envelope) matByName.mat_airship_envelope.color.set(p.envelope);
        if (matByName.mat_airship_stripe) matByName.mat_airship_stripe.color.set(p.stripe);
        if (matByName.mat_airship_wood) matByName.mat_airship_wood.color.set(p.wood);
        if (matByName.mat_airship_wood_dark) matByName.mat_airship_wood_dark.color.set(p.woodDark);
        if (matByName.mat_airship_brass) matByName.mat_airship_brass.color.set(p.brass);
        if (matByName.mat_airship_copper) matByName.mat_airship_copper.color.set(p.copper);
        if (matByName.mat_airship_core) {
            matByName.mat_airship_core.color.set(cx);
            setDayEmissive(matByName.mat_airship_core, cx, 0.35);
            setNightEmissive(matByName.mat_airship_core, cx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // ---- 1. GAS ENVELOPE (DIRIGIBLE BALLOON) & BRASS GIRTH HOOPS ----
    const evalEnvRadius = (u) => {
        const t = Math.max(0, Math.min(1, u));
        return L.rEnvMax * Math.sin(Math.PI * Math.pow(t, 0.78));
    };
    const envPairs = [[0, -L.envHalfL]];
    const envSteps = 16;
    for (let i = 1; i < envSteps; i++) {
        const u = i / envSteps;
        const zVal = -L.envHalfL + u * L.envLen;
        envPairs.push([Math.max(0.02 * S, evalEnvRadius(u)), zVal]);
    }
    envPairs.push([0, L.envHalfL]);
    const envGeo = makeLatheProfile(envPairs, 18);
    envGeo.rotateX(Math.PI * 0.5);
    const envelopeMesh = markNamedPart(makeMesh('airship_envelope', envGeo, matEnv));
    envelopeMesh.position.set(0, L.envY, 0);
    fuselagePivot.add(envelopeMesh);
    envGeo.dispose();

    const hoopFracs = [0.22, 0.36, 0.50, 0.64, 0.78];
    const hoopCoords = [];
    for (const [idx, u] of hoopFracs.entries()) {
        const zPos = -L.envHalfL + u * L.envLen;
        const rLocal = evalEnvRadius(u);
        hoopCoords.push({ z: zPos, r: rLocal });
        const hoopGeo = new THREE.TorusGeometry(rLocal + 0.012 * S, 0.026 * S, 8, 22);
        const hoopMesh = makeMesh(`envelope_hoop_${idx + 1}`, hoopGeo, idx === 2 ? matStripe : matBrass);
        hoopMesh.position.set(0, L.envY, zPos);
        fuselagePivot.add(hoopMesh);
        hoopGeo.dispose();
    }

    const noseCapGeo = makeLatheProfile([[0, 0], [0.28 * S, 0.02 * S], [0.16 * S, 0.24 * S], [0.05 * S, 0.44 * S], [0, 0.54 * S]], 12);
    noseCapGeo.rotateX(Math.PI * 0.5);
    const noseCap = markNamedPart(makeMesh('envelope_nose_cone', noseCapGeo, matBrass));
    noseCap.position.set(0, L.envY, L.envHalfL - 0.14 * S);
    fuselagePivot.add(noseCap);
    noseCapGeo.dispose();

    const tailCapGeo = makeLatheProfile([[0, 0], [0.22 * S, 0.02 * S], [0.09 * S, 0.26 * S], [0, 0.34 * S]], 12);
    tailCapGeo.rotateX(-Math.PI * 0.5);
    const tailCap = makeMesh('envelope_tail_cone', tailCapGeo, matBrass);
    tailCap.position.set(0, L.envY, -L.envHalfL + 0.12 * S);
    fuselagePivot.add(tailCap);
    tailCapGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.12 * S, L.envLen * 0.52, 0.024 * S, 2, 2.4));
    const dorsalSpine = markNamedPart(makeMesh('envelope_dorsal_spine', spineGeo, matWoodDark));
    dorsalSpine.position.set(0, L.envY + L.rEnvMax - 0.03 * S, 0.08 * S);
    fuselagePivot.add(dorsalSpine);
    spineGeo.dispose();

    const valveGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.08 * S], [0.12 * S, 0.11 * S], [0.06 * S, 0.15 * S], [0, 0.16 * S]], 10);
    for (const [idx, zOff] of [-0.65 * S, 0.72 * S].entries()) {
        const valve = makeMesh(`dorsal_valve_${idx + 1}`, valveGeo, matCopper);
        valve.position.set(0, L.envY + L.rEnvMax + 0.01 * S, zOff);
        fuselagePivot.add(valve);
    }
    valveGeo.dispose();

    // Hero Asymmetric Dorsal Crow's Nest / Aether Antenna Mast (offset slightly to +X aft)
    const mastBaseY = L.envY + L.rEnvMax - 0.01 * S;
    const mastZ = -0.14 * S;
    makeStrutBetween('dorsal_mast_pole', [0.06 * S, mastBaseY - 0.06 * S, mastZ], [0.06 * S, mastBaseY + 0.66 * S, mastZ], [0.036 * S, 0.022 * S], matBrass, { parent: fuselagePivot });
    const nestGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.22 * S, 0.18 * S], [0.18 * S, 0.20 * S], [0.12 * S, 0.04 * S], [0, 0.04 * S]], 12);
    const crowsNest = markNamedPart(makeMesh('dorsal_crows_nest', nestGeo, matWood));
    crowsNest.position.set(0.06 * S, mastBaseY + 0.28 * S, mastZ);
    fuselagePivot.add(crowsNest);
    nestGeo.dispose();

    const beaconGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.02 * S], [0.065 * S, 0.08 * S], [0.04 * S, 0.13 * S], [0, 0.15 * S]], 10);
    const mastBeacon = makeMesh('dorsal_mast_beacon', beaconGeo, matLantern, false);
    mastBeacon.position.set(0.06 * S, mastBaseY + 0.62 * S, mastZ);
    fuselagePivot.add(mastBeacon);
    beaconGeo.dispose();

    for (const side of ['+x', '-x']) {
        mountSurfaceDecal(`envelope_crest_${side === '+x' ? 'l' : 'r'}`, envelopeMesh, decalCrestMat, [1.28 * S, 0.64 * S], {
            face: side, surfaceOffset: 0.006 * S, conformToSurface: 'auto', offsetUV: [0.12 * S, 0]
        });
    }

    // ---- 2. TAIL EMPENNAGE (STABILIZERS + ARTICULATED RUDDER & ELEVATORS) ----
    const vFinPts = [
        [0.0, 0.0],
        [1.22 * S, 0.0],
        [0.52 * S, 0.78 * S],
        [0.0, 0.76 * S]
    ];
    const vFinGeo = makeBeveledExtrude(vFinPts, 0.075 * S, 0.015 * S, { axis: 'x', bevelSegments: 2 });
    const upperFin = markNamedPart(makeMesh('tail_fin_upper', vFinGeo, matStripe));
    upperFin.position.set(0, L.envY + 0.36 * S, -L.envHalfL + 0.24 * S);
    const lowerFin = makeMesh('tail_fin_lower', vFinGeo, matStripe);
    lowerFin.scale.set(1, 0.72, 1);
    lowerFin.rotation.z = Math.PI;
    lowerFin.position.set(0, L.envY - 0.36 * S, -L.envHalfL + 0.24 * S);
    fuselagePivot.add(upperFin, lowerFin);
    vFinGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.envY + 0.36 * S, -L.envHalfL + 0.24 * S], {
        role: 'tail_rudder', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, rudderAngle * 0.55, 0] });
    const rudderPts = [
        [-0.56 * S, 0.02 * S],
        [0.02 * S, 0.02 * S],
        [0.02 * S, 0.74 * S],
        [-0.46 * S, 0.66 * S]
    ];
    const rudderGeo = makeBeveledExtrude(rudderPts, 0.056 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 });
    const rudderBlade = markNamedPart(makeMesh('tail_rudder_blade', rudderGeo, matBrass));
    rudderOffset.add(rudderBlade);
    rudderGeo.dispose();

    const hStabPts = [
        [0.0, 0.0],
        [0.0, 1.05 * S],
        [0.74 * S, 0.62 * S],
        [0.78 * S, 0.0]
    ];
    const hStabGeo = makeBeveledExtrude(hStabPts, 0.068 * S, 0.014 * S, { axis: 'y', bevelSegments: 2 });
    const elevGeo = makeRoundedBox(0.72 * S, 0.048 * S, 0.30 * S, 0.012 * S, 2, 2.4);
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stab = makeMesh(`tail_stab_${tag}`, hStabGeo, matStripe);
        stab.position.set(sgn * 0.34 * S, L.envY, -L.envHalfL + 0.30 * S);
        if (sgn < 0) stab.rotation.z = Math.PI;
        fuselagePivot.add(stab);

        const elevPivot = markNamedPart(mountPivotAtLocal(`elevator_${tag}_pivot`, fuselagePivot, [sgn * 0.72 * S, L.envY, -L.envHalfL + 0.28 * S], {
            role: 'tail_elevator', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const elevBlade = makeMesh(`tail_elevator_${tag}`, elevGeo, matBrass);
        elevBlade.position.set(0, 0, -0.14 * S);
        elevPivot.add(elevBlade);
    }
    hStabGeo.dispose();
    elevGeo.dispose();

    // ---- 3. LOFTED WOODEN GONDOLA HULL, KEEL, BOWSPRIT & PORTHOLES ----
    const makeHullStation = (hw, topY, botY) => [
        [0, botY],
        [hw * 0.56, botY + (topY - botY) * 0.18],
        [hw, botY + (topY - botY) * 0.68],
        [hw * 0.94, topY],
        [-hw * 0.94, topY],
        [-hw, botY + (topY - botY) * 0.68],
        [-hw * 0.56, botY + (topY - botY) * 0.18]
    ];
    const hullPath = [
        [0, 0, -L.gondolaHalfL],
        [0, 0, -L.gondolaHalfL * 0.55],
        [0, 0, 0],
        [0, 0, L.gondolaHalfL * 0.55],
        [0, 0, L.gondolaHalfL]
    ];
    const hullStations = [
        { t: 0.00, profile: makeHullStation(L.gondolaHalfW * 0.52, L.gondolaDeckY + 0.04 * S, L.gondolaBotY + 0.18 * S) },
        { t: 0.22, profile: makeHullStation(L.gondolaHalfW * 0.92, L.gondolaDeckY, L.gondolaBotY + 0.03 * S) },
        { t: 0.50, profile: makeHullStation(L.gondolaHalfW, L.gondolaDeckY, L.gondolaBotY) },
        { t: 0.78, profile: makeHullStation(L.gondolaHalfW * 0.84, L.gondolaDeckY + 0.02 * S, L.gondolaBotY + 0.04 * S) },
        { t: 1.00, profile: makeHullStation(L.gondolaHalfW * 0.12, L.gondolaDeckY + 0.12 * S, L.gondolaBotY + 0.24 * S) }
    ];
    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 18, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const gondolaHull = markNamedPart(makeMesh('gondola_hull', hullGeo, matWood));
    fuselagePivot.add(gondolaHull);
    hullGeo.dispose();

    const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, L.gondolaLen * 0.86, 0.02 * S, 2, 2.4));
    const gondolaKeel = makeMesh('gondola_brass_keel', keelGeo, matBrass);
    gondolaKeel.position.set(0, L.gondolaBotY + 0.01 * S, -0.04 * S);
    fuselagePivot.add(gondolaKeel);
    keelGeo.dispose();

    const deckPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaHalfW * 1.66, 0.06 * S, L.gondolaLen * 0.78, 0.015 * S, 2, 2.4));
    const deckFloor = makeMesh('gondola_deck_floor', deckPlankGeo, matWoodDark);
    deckFloor.position.set(0, L.gondolaDeckY + 0.02 * S, -0.06 * S);
    fuselagePivot.add(deckFloor);
    deckPlankGeo.dispose();

    makeStrutBetween('gondola_bowsprit', [0, L.gondolaDeckY + 0.02 * S, L.gondolaHalfL - 0.25 * S], [0, L.gondolaDeckY + 0.34 * S, L.gondolaHalfL + 0.82 * S], [0.055 * S, 0.024 * S], matBrass, { parent: fuselagePivot });
    const bowLantern = makeMesh('bow_lantern', makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.02 * S, 2, 2.4), matLantern, false);
    bowLantern.position.set(0, L.gondolaDeckY + 0.24 * S, L.gondolaHalfL + 0.56 * S);
    fuselagePivot.add(bowLantern);

    // Sculpted Brass Portholes along Gondola Flanks
    const portRingGeo = new THREE.TorusGeometry(L.rPorthole, 0.024 * S, 7, 14);
    portRingGeo.rotateY(Math.PI * 0.5);
    const portGlassGeo = makeLatheProfile([[0, -0.015 * S], [L.rPorthole * 0.86, -0.015 * S], [L.rPorthole * 0.86, 0.015 * S], [0, 0.015 * S]], 12);
    portGlassGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, zPos] of [-0.68 * S, 0.02 * S, 0.68 * S].entries()) {
            const xHull = sgn * (L.gondolaHalfW * (idx === 1 ? 0.96 : 0.88));
            const pRing = makeMesh(`porthole_ring_${tag}_${idx + 1}`, portRingGeo, matBrass);
            pRing.position.set(xHull, L.gondolaBotY + 0.36 * S, zPos);
            const pLens = makeMesh(`porthole_glass_${tag}_${idx + 1}`, portGlassGeo, matLantern, false);
            pLens.position.set(xHull - sgn * 0.01 * S, L.gondolaBotY + 0.36 * S, zPos);
            fuselagePivot.add(pRing, pLens);
        }
    }
    portRingGeo.dispose();
    portGlassGeo.dispose();

    // ---- 4. TWIN LANDING SKIDS (GROUNDED AT Y = 0) ----
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skidPts = [
            [sgn * L.skidHalfX, L.skidY + 0.14 * S, -1.06 * S],
            [sgn * L.skidHalfX, L.skidY, -0.78 * S],
            [sgn * L.skidHalfX, L.skidY, 0.74 * S],
            [sgn * L.skidHalfX, L.skidY + 0.20 * S, 1.08 * S]
        ];
        const skidGeo = makeTaperedTube(skidPts, [0.042 * S, 0.056 * S, 0.056 * S, 0.042 * S], 14, 8, { profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0] });
        const skidMesh = markNamedPart(makeMesh(`landing_skid_${tag}`, skidGeo, matIron));
        fuselagePivot.add(skidMesh);
        skidGeo.dispose();

        for (const [idx, zLeg] of [-0.62 * S, 0.56 * S].entries()) {
            makeStrutBetween(
                `skid_strut_${tag}_${idx + 1}`,
                [sgn * L.skidHalfX, L.skidY + 0.02 * S, zLeg],
                [sgn * (L.skidHalfX * 0.68), L.gondolaBotY + 0.12 * S, zLeg],
                0.036 * S, matBrass, { embed: 0.025 * S, parent: fuselagePivot }
            );
        }
    }

    // ---- 5. OPEN-PILLAR 3-SIDED GLAZED WHEELHOUSE & HELM ----
    const whFrontZ = 1.06 * S;
    const whRearZ = 0.08 * S;
    const whHalfW = 0.52 * S;
    const whBaseY = L.gondolaDeckY + 0.04 * S;

    const whRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(whHalfW * 2.18, 0.10 * S, (whFrontZ - whRearZ) + 0.22 * S, 0.028 * S, 2, 2.5));
    const whRoof = markNamedPart(makeMesh('wheelhouse_roof', whRoofGeo, matCopper));
    whRoof.position.set(0, L.cabinRoofY, (whFrontZ + whRearZ) * 0.5);
    fuselagePivot.add(whRoof);
    whRoofGeo.dispose();

    const whCorners = [
        [whHalfW, whFrontZ], [-whHalfW, whFrontZ],
        [whHalfW, whRearZ], [-whHalfW, whRearZ]
    ];
    for (const [idx, [px, pz]] of whCorners.entries()) {
        makeStrutBetween(`wheelhouse_pillar_${idx + 1}`, [px, whBaseY - 0.03 * S, pz], [px, L.cabinRoofY + 0.02 * S, pz], 0.032 * S, matBrass, { parent: fuselagePivot });
    }

    const whWallH = (L.cabinRoofY - whBaseY) * 0.42;
    const whGlassH = (L.cabinRoofY - whBaseY) * 0.54;
    const whGlassY = whBaseY + whWallH + whGlassH * 0.5 - 0.02 * S;

    const frontBulk = makeMesh('wheelhouse_front_wall', makeRoundedBox(whHalfW * 2.0, whWallH, 0.06 * S, 0.012 * S, 2, 2.4), matWoodDark);
    frontBulk.position.set(0, whBaseY + whWallH * 0.5, whFrontZ);
    const frontGlass = makeMesh('wheelhouse_front_glass', makeRoundedBox(whHalfW * 1.92, whGlassH, 0.024 * S, 0.006 * S, 1, 2.4), matGlass, false);
    frontGlass.userData.aoOccluder = false;
    frontGlass.position.set(0, whGlassY, whFrontZ);
    fuselagePivot.add(frontBulk, frontGlass);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideGlass = makeMesh(`wheelhouse_side_glass_${tag}`, makeRoundedBox(0.024 * S, whGlassH, (whFrontZ - whRearZ) * 0.92, 0.006 * S, 1, 2.4), matGlass, false);
        sideGlass.userData.aoOccluder = false;
        sideGlass.position.set(sgn * whHalfW, whGlassY, (whFrontZ + whRearZ) * 0.5);
        fuselagePivot.add(sideGlass);
    }

    // Helm Binnacle + Compass Decal + Spoked Ship Wheel + Captain Seat
    const binnacleGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.10 * S, 0.36 * S], [0.14 * S, 0.42 * S], [0.13 * S, 0.48 * S], [0, 0.48 * S]], 12);
    const binnacle = markNamedPart(makeMesh('helm_binnacle', binnacleGeo, matBrass));
    binnacle.position.set(0, whBaseY - 0.02 * S, whFrontZ - 0.28 * S);
    fuselagePivot.add(binnacle);
    binnacleGeo.dispose();

    mountSurfaceDecal('helm_compass_dial', binnacle, decalCompassMat, [0.22 * S, 0.22 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    const helmPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', fuselagePivot, [0, whBaseY + 0.36 * S, whFrontZ - 0.40 * S], {
        role: 'steering_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const helmRimGeo = new THREE.TorusGeometry(L.rHelmWheel, 0.022 * S, 7, 16);
    const helmRim = makeMesh('helm_wheel_rim', helmRimGeo, matWood);
    helmPivot.add(helmRim);
    helmRimGeo.dispose();
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        makeStrutBetween(
            `helm_spoke_${i + 1}`,
            [0, 0, 0],
            [Math.cos(ang) * (L.rHelmWheel + 0.06 * S), Math.sin(ang) * (L.rHelmWheel + 0.06 * S), 0],
            0.013 * S, matBrass, { parent: helmPivot }
        );
    }

    const seatBase = makeMesh('captain_seat_base', makeRoundedBox(0.38 * S, 0.14 * S, 0.36 * S, 0.03 * S, 2, 2.4), matLeather);
    seatBase.position.set(0, whBaseY + 0.16 * S, whRearZ + 0.26 * S);
    const seatBack = makeMesh('captain_seat_back', makeRoundedBox(0.36 * S, 0.38 * S, 0.09 * S, 0.026 * S, 2, 2.4), matLeather);
    seatBack.position.set(0, whBaseY + 0.36 * S, whRearZ + 0.11 * S);
    fuselagePivot.add(seatBase, seatBack);

    // ---- 6. AFT STEAM BOILERS, AETHER CORE, ASYMMETRIC SMOKESTACK & REAR PROPELLER ----
    const boilerGeo = makeLatheProfile([
        [0, -0.46 * S], [L.rBoiler * 0.84, -0.44 * S], [L.rBoiler, -0.34 * S],
        [L.rBoiler, 0.34 * S], [L.rBoiler * 0.84, 0.44 * S], [0, 0.46 * S]
    ], 14);
    boilerGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = markNamedPart(makeMesh(`steam_boiler_${tag}`, boilerGeo, matCopper));
        drum.position.set(sgn * 0.34 * S, L.gondolaDeckY + 0.28 * S, -0.62 * S);
        fuselagePivot.add(drum);
    }
    boilerGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', fuselagePivot, [0, L.gondolaDeckY + 0.40 * S, -0.62 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const coreCrystalGeo = makeLatheProfile([[0, -0.24 * S], [0.14 * S, -0.06 * S], [0.15 * S, 0.06 * S], [0, 0.24 * S]], 8);
    const coreCrystal = markNamedPart(makeMesh('aether_core_crystal', coreCrystalGeo, matCore, false));
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rx = Math.cos(ang) * 0.20 * S;
        const rz = Math.sin(ang) * 0.20 * S - 0.62 * S;
        makeStrutBetween(`core_cage_rib_${i + 1}`, [rx, L.gondolaDeckY + 0.04 * S, rz], [rx, L.gondolaDeckY + 0.72 * S, rz], 0.020 * S, matBrass, { parent: fuselagePivot });
    }

    // Hero Asymmetric Port Smokestack Funnel (+X) & Starboard Anchor Winch (-X)
    const funnelPts = [
        [0.34 * S, L.gondolaDeckY + 0.42 * S, -0.78 * S],
        [0.44 * S, L.gondolaDeckY + 0.92 * S, -0.92 * S],
        [0.48 * S, L.gondolaDeckY + 1.34 * S, -1.04 * S]
    ];
    const funnelGeo = makeTaperedTube(funnelPts, [0.11 * S, 0.095 * S, 0.13 * S], 12, 10, { capEnds: true });
    const smokestack = markNamedPart(makeMesh('port_smokestack', funnelGeo, matIron));
    fuselagePivot.add(smokestack);
    funnelGeo.dispose();

    const winchDrumGeo = makeLatheProfile([[0, -0.14 * S], [0.13 * S, -0.14 * S], [0.10 * S, -0.10 * S], [0.10 * S, 0.10 * S], [0.13 * S, 0.14 * S], [0, 0.14 * S]], 12);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = markNamedPart(makeMesh('starboard_anchor_winch', winchDrumGeo, matBrass));
    winchDrum.position.set(-0.46 * S, L.gondolaDeckY + 0.22 * S, -0.06 * S);
    fuselagePivot.add(winchDrum);
    winchDrumGeo.dispose();

    // Stern Gearbox + Spinning 4-Blade Rear Propeller
    const sternPodGeo = makeLatheProfile([[0, -0.34 * S], [0.11 * S, -0.22 * S], [0.18 * S, 0.08 * S], [0.16 * S, 0.24 * S], [0, 0.24 * S]], 12);
    sternPodGeo.rotateX(Math.PI * 0.5);
    const sternPod = makeMesh('stern_gearbox_pod', sternPodGeo, matIron);
    sternPod.position.set(0, L.gondolaDeckY + 0.02 * S, -L.gondolaHalfL - 0.08 * S);
    fuselagePivot.add(sternPod);
    sternPodGeo.dispose();

    const propRearPivot = markNamedPart(mountPivotAtLocal('prop_rear_pivot', fuselagePivot, [0, L.gondolaDeckY + 0.02 * S, -L.gondolaHalfL - 0.36 * S], {
        role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 160, spinAxis: 'z' }
    }));
    const rearHubGeo = makeLatheProfile([[0, -0.08 * S], [0.09 * S, -0.04 * S], [0.09 * S, 0.06 * S], [0, 0.08 * S]], 10);
    rearHubGeo.rotateX(Math.PI * 0.5);
    propRearPivot.add(makeMesh('prop_rear_hub', rearHubGeo, matBrass));
    rearHubGeo.dispose();

    const buildPropBlades = (parentPivot, prefix, count, rBlade, matBlade) => {
        const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, rBlade, 0.024 * S, 0.010 * S, 2, 2.4));
        for (let i = 0; i < count; i++) {
            const ang = (i / count) * Math.PI * 2;
            const holder = new THREE.Group();
            holder.rotation.z = ang;
            const blade = makeMesh(`${prefix}_blade_${i + 1}`, bladeGeo, matBlade);
            blade.position.set(0, rBlade * 0.52, 0);
            blade.rotation.y = 0.28;
            holder.add(blade);
            parentPivot.add(holder);
        }
        bladeGeo.dispose();
    };
    buildPropBlades(propRearPivot, 'prop_rear', 4, L.rPropRear, matWood);

    // ---- 7. SUSPENSION RIGGING STRUTS (GONDOLA -> ENVELOPE HOOPS) ----
    for (const [idx, hc] of hoopCoords.entries()) {
        const zGond = Math.max(-L.gondolaHalfL * 0.72, Math.min(L.gondolaHalfL * 0.72, hc.z * 0.58));
        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const xTop = sgn * (hc.r * 0.72);
            const yTop = L.envY - hc.r * 0.68;
            const xBot = sgn * (L.gondolaHalfW * 0.82);
            const yBot = L.gondolaDeckY - 0.02 * S;
            makeStrutBetween(
                `rigging_strut_${tag}_${idx + 1}`,
                [xBot, yBot, zGond],
                [xTop, yTop, hc.z],
                0.022 * S, matIron, { embed: 0.03 * S, parent: fuselagePivot }
            );
        }
    }

    // ---- 8. OPTIONAL SIDE ENGINE SPONSONS (STRUCTURE KNOB) ----
    if (hasSideSponsons) {
        const nacelleGeo = makeLatheProfile([
            [0, -0.52 * S], [0.16 * S, -0.44 * S], [0.22 * S, -0.10 * S],
            [0.20 * S, 0.34 * S], [0.12 * S, 0.50 * S], [0, 0.54 * S]
        ], 14);
        nacelleGeo.rotateX(Math.PI * 0.5);
        const navLampGeo = makeRoundedBox(0.08 * S, 0.08 * S, 0.10 * S, 0.02 * S, 2, 2.4);

        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const nx = sgn * L.sponsonX;
            const ny = L.sponsonY;
            const nz = L.sponsonZ;

            makeStrutBetween(`sponson_boom_upper_${tag}`, [sgn * (L.gondolaHalfW * 0.78), L.gondolaDeckY + 0.04 * S, nz + 0.14 * S], [nx, ny, nz + 0.14 * S], 0.042 * S, matBrass, { embed: 0.03 * S, parent: fuselagePivot });
            makeStrutBetween(`sponson_boom_lower_${tag}`, [sgn * (L.gondolaHalfW * 0.74), L.gondolaBotY + 0.24 * S, nz - 0.16 * S], [nx, ny - 0.04 * S, nz - 0.16 * S], 0.036 * S, matIron, { embed: 0.03 * S, parent: fuselagePivot });

            const nacelle = markNamedPart(makeMesh(`engine_nacelle_${tag}`, nacelleGeo, matCopper));
            nacelle.position.set(nx, ny, nz);
            fuselagePivot.add(nacelle);

            const navLamp = makeMesh(`sponson_nav_lamp_${tag}`, navLampGeo, sgn > 0 ? matNavL : matNavR, false);
            navLamp.position.set(nx + sgn * 0.21 * S, ny + 0.04 * S, nz + 0.16 * S);
            fuselagePivot.add(navLamp);

            const sidePropPivot = markNamedPart(mountPivotAtLocal(`prop_${tag}_pivot`, fuselagePivot, [nx, ny, nz - 0.54 * S], {
                role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
                idleMotion: { spinRpm: 210, spinAxis: 'z' }
            }));
            const sHub = makeLatheProfile([[0, -0.06 * S], [0.07 * S, -0.03 * S], [0.07 * S, 0.05 * S], [0, 0.07 * S]], 10);
            sHub.rotateX(Math.PI * 0.5);
            sidePropPivot.add(makeMesh(`prop_${tag}_hub`, sHub, matBrass));
            sHub.dispose();
            buildPropBlades(sidePropPivot, `prop_${tag}`, 3, L.rPropSide, matBrass);
        }
        nacelleGeo.dispose();
        navLampGeo.dispose();
    }

    // ---- 9. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('driver_seat', fuselagePivot, [0, whBaseY + 0.26 * S, whRearZ + 0.26 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', fuselagePivot, [0, L.gondolaDeckY + 0.02 * S, -L.gondolaHalfL - 0.44 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('pintle_mount', fuselagePivot, [0, L.gondolaDeckY + 0.12 * S, L.gondolaHalfL - 0.16 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addCollider({ name: 'col_airship_envelope', type: 'box', parentNode: fuselagePivot, center: [0, L.envY, 0], halfExtents: [L.rEnvMax, L.rEnvMax, L.envHalfL], layer: 'vehicle' });
    addCollider({ name: 'col_airship_gondola', type: 'box', parentNode: fuselagePivot, center: [0, (L.cabinRoofY + 0.04 * S) * 0.5, 0], halfExtents: [hasSideSponsons ? L.sponsonX + 0.28 * S : L.gondolaHalfW + 0.08 * S, L.cabinRoofY * 0.5, L.gondolaHalfL + 0.20 * S], layer: 'vehicle' });
    addCollider({ name: 'col_airship_tail', type: 'box', parentNode: fuselagePivot, center: [0, L.envY, -L.envHalfL + 0.20 * S], halfExtents: [1.08 * S, 1.08 * S, 0.74 * S], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            envelopeLength: Number(L.envLen.toFixed(4)),
            cabinClearance: Number(L.cabinClearance.toFixed(4))
        }
    });
}