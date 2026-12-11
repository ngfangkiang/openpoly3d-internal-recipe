// Asset: dreadnought_battleship | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Hero Stylized Naval Dreadnought Battleship (16A_wheeled_aircraft / wheeled_vehicle)
// Single-root chassis_pivot -> rotating turrets, recoil barrels, radar mast, rudder & twin propellers

export const meta = {
    id: 'dreadnought_battleship',
    name: 'Dreadnought Battleship',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'radar_sweep', 'naval_vessel'],
    sceneTags: ['battleship', 'warship', 'naval', 'military', 'ship', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_steel', options: ['naval_steel', 'arctic_dazzle', 'imperial_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.2, min: 5.4, max: 7.2, step: 0.2 },
        hasAftTurret: { type: 'boolean', group: 'structure', default: true },
        turretYawDeg: { type: 'number', group: 'state', default: 0, min: -45, max: 45, step: 15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Naval Steel Dreadnought', values: { colorway: 'naval_steel', accentColor: '', hullLength: 6.2, hasAftTurret: true, turretYawDeg: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Coastal Cruiser', values: { colorway: 'arctic_dazzle', accentColor: '', hullLength: 5.4, hasAftTurret: false, turretYawDeg: 0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Broadside Flagship', values: { colorway: 'imperial_iron', accentColor: '#FF9E2C', hullLength: 7.2, hasAftTurret: true, turretYawDeg: 30, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Patrol Fleet', values: { colorway: 'naval_steel', accentColor: '#00E5FF', hullLength: 6.4, hasAftTurret: true, turretYawDeg: -15, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Helipad Carrier Variant', values: { colorway: 'arctic_dazzle', accentColor: '#FF3B6B', hullLength: 6.0, hasAftTurret: false, turretYawDeg: 45, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_destroyer', 'naval_harbor_pier', 'carrier_strike_jet', 'coastal_radar_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeLoftSurface, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_steel', 'arctic_dazzle', 'imperial_iron'], 'naval_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.4, 7.2, 6.2);
    const hasAftTurret = options.hasAftTurret !== undefined ? Boolean(options.hasAftTurret) : true;
    const turretYawDeg = clamp(options.turretYawDeg, -45, 45, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasAftTurret, turretYawDeg, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        naval_steel: {
            hull: '#6B7A8A', hullDark: '#39434E', belly: '#8C2F39', deck: '#B88B5A',
            trim: '#2A313A', brass: '#D4A24C', gunSteel: '#4B5563', accent: '#00E5FF', code: 'BB-64'
        },
        arctic_dazzle: {
            hull: '#B8C6D4', hullDark: '#47596B', belly: '#9E3838', deck: '#C7A274',
            trim: '#26323F', brass: '#CFA45A', gunSteel: '#58697A', accent: '#38BDF8', code: 'BB-19'
        },
        imperial_iron: {
            hull: '#4B525C', hullDark: '#262B32', belly: '#7A2525', deck: '#8C6239',
            trim: '#1D2127', brass: '#E0AC48', gunSteel: '#3A4049', accent: '#FF9E2C', code: 'BB-01'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_steel;
    const glowHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        hullL: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beam: 1.48 * S,
        halfB: 0.74 * S,
        waterlineY: 0.28 * S,
        deckY: 0.68 * S,
        turretAZ: hullLength * 0.27 * S,
        turretBZ: hullLength * 0.145 * S,
        turretXZ: -hullLength * 0.30 * S,
        superZ: -0.18 * S,
        superW: 0.88 * S,
        superL: 1.72 * S,
        superH: 0.58 * S,
        bridgeY: 1.26 * S,
        bridgeH: 0.34 * S,
        rProp: 0.14 * S,
        rBarbette: 0.27 * S,
        rFunnel: 0.16 * S,
        hasAftTurret,
        turretYawRad: THREE.MathUtils.degToRad(turretYawDeg),
        smooth: roleProfile.smoothness || 2.35
    });

    // ---- Materials (5-Tier PBR Roughness Ladder) ----
    const matHull = makeMat('mat_ship_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.48, microKind: 'panel_lines'
    });
    const matHullDark = makeMat('mat_ship_trim', 'secondary_trim', {
        color: pal.hullDark, roughness: 0.52, metalness: 0.28, hdrMetalness: 0.52, microKind: 'panel_lines'
    });
    const matBelly = makeMat('mat_ship_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.62, metalness: 0.08, microKind: 'metal'
    });
    const matDeck = makeMat('mat_ship_deck', 'wood_natural', {
        color: pal.deck, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matDarkIron = makeMat('mat_ship_iron', 'metal_hardware', {
        color: pal.trim, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGunSteel = makeMat('mat_ship_gunsteel', 'metal_hardware', {
        color: pal.gunSteel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_ship_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_ship_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matCloth = makeMat('mat_ship_cloth', 'cloth_accent', {
        color: '#E8EEF5', roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_ship_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.3,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_nav_green', 'emissive_core', {
        color: '#22E568', roughness: 0.14, metalness: 0.05,
        emissive: '#22E568', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#22E568', dayEmissiveIntensity: 0.3,
        nightEmissive: '#22E568', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const matHullCode = makeCanvasDecal('mat_hull_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 26, 34, 0.25)';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.strokeStyle = '#F2F6FA';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 116px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 192, roughness: 0.55, metalness: 0.1 });

    const matHelipadDecal = makeCanvasDecal('mat_helipad_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2A313A';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F5B82E';
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 210px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('H', cx, cy + 8, w * 0.55);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.72, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_steel;
        const gx = rHex(applied.accentColor, p.accent);
        if (matByName.mat_ship_hull) matByName.mat_ship_hull.color.set(p.hull);
        if (matByName.mat_ship_trim) matByName.mat_ship_trim.color.set(p.hullDark);
        if (matByName.mat_ship_belly) matByName.mat_ship_belly.color.set(p.belly);
        if (matByName.mat_ship_deck) matByName.mat_ship_deck.color.set(p.deck);
        if (matByName.mat_ship_gunsteel) matByName.mat_ship_gunsteel.color.set(p.gunSteel);
        if (matByName.mat_ship_brass) matByName.mat_ship_brass.color.set(p.brass);
        if (matByName.mat_ship_glow) {
            matByName.mat_ship_glow.color.set(gx);
            setDayEmissive(matByName.mat_ship_glow, gx, 0.32);
            setNightEmissive(matByName.mat_ship_glow, gx, 1.55);
        }
    });

    // ---- Single-Root Kinematic Hierarchy ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    // ---- 1. Primary Sculpted Battleship Hull (Lofted Red Belly + Armored Freeboard) ----
    const hullProfile = (wDeck, wChine, wKeel, yBot, yTop) => [
        [-wKeel, yBot],
        [wKeel, yBot],
        [wChine, yBot + (yTop - yBot) * 0.42],
        [wDeck, yTop],
        [0, yTop + 0.015 * S],
        [-wDeck, yTop],
        [-wChine, yBot + (yTop - yBot) * 0.42]
    ];

    const zStations = [
        -L.halfL,
        -L.halfL * 0.86,
        -L.halfL * 0.56,
        -L.halfL * 0.10,
        L.halfL * 0.36,
        L.halfL * 0.68,
        L.halfL * 0.88,
        L.halfL
    ];
    const pathPts = zStations.map((z) => [0, 0, z]);

    const bellyWidths = [0.28, 0.52, 0.70, 0.72, 0.68, 0.46, 0.18, 0.03];
    const bellyStations = zStations.map((z, i) => {
        const w = bellyWidths[i] * S;
        const yBot = i === 0 ? 0.12 * S : (i === 7 ? 0.06 * S : 0);
        return {
            t: i / (zStations.length - 1),
            profile: hullProfile(w, w * 0.90, w * 0.58, yBot, L.waterlineY)
        };
    });
    const bellyGeo = makeLoftSurface(pathPts, bellyStations, {
        tubularSeg: 28, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    chassisPivot.add(markNamedPart(makeMesh('hull_lower_belly', bellyGeo, matBelly)));
    bellyGeo.dispose();

    const upperWidths = [0.34, 0.58, 0.73, 0.75, 0.72, 0.52, 0.24, 0.045];
    const upperStations = zStations.map((z, i) => {
        const w = upperWidths[i] * S;
        const sheerLift = i >= 6 ? (i === 7 ? 0.12 * S : 0.05 * S) : (i === 0 ? 0.03 * S : 0);
        return {
            t: i / (zStations.length - 1),
            profile: hullProfile(w, w * 0.96, w * 0.92, L.waterlineY - 0.015 * S, L.deckY + sheerLift)
        };
    });
    const upperHullGeo = makeLoftSurface(pathPts, upperStations, {
        tubularSeg: 32, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const upperHullMesh = markNamedPart(makeMesh('hull_upper_armor', upperHullGeo, matHull));
    chassisPivot.add(upperHullMesh);
    upperHullGeo.dispose();

    // Boot-top dark waterline armor belt
    const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 1.03, 0.075 * S, L.hullL * 0.64, 0.015 * S, 2, L.smooth));
    const beltMesh = makeMesh('waterline_armor_belt', beltGeo, matHullDark);
    beltMesh.position.set(0, L.waterlineY + 0.03 * S, -0.05 * S);
    chassisPivot.add(beltMesh);
    beltGeo.dispose();

    // Teak Wooden Main Deck Plate
    const deckStations = zStations.map((z, i) => {
        const w = Math.max(0.025 * S, upperWidths[i] * 0.88 * S);
        const sheerLift = i >= 6 ? (i === 7 ? 0.105 * S : 0.045 * S) : (i === 0 ? 0.025 * S : 0);
        return {
            t: i / (zStations.length - 1),
            profile: hullProfile(w, w * 0.98, w * 0.96, L.deckY - 0.02 * S + sheerLift, L.deckY + 0.028 * S + sheerLift)
        };
    });
    const deckGeo = makeLoftSurface(pathPts, deckStations, {
        tubularSeg: 24, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const deckMesh = markNamedPart(makeMesh('main_teak_deck', deckGeo, matDeck));
    chassisPivot.add(deckMesh);
    deckGeo.dispose();

    // Hull Pennant Decals on Port (+X) & Starboard (-X) forward flanks
    const decalPlaqueGeo = makeRoundedBox(0.02 * S, 0.20 * S, 0.54 * S, 0.005 * S, 1, 2.2);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plaque = makeMesh(`hull_number_plate_${tag}`, decalPlaqueGeo, matHull);
        plaque.position.set(sgn * (L.halfB * 0.80), L.waterlineY + 0.24 * S, L.halfL * 0.56);
        plaque.rotation.y = sgn * -0.22;
        chassisPivot.add(plaque);
        mountSurfaceDecal(`hull_pennant_${tag}`, plaque, matHullCode, [0.48 * S, 0.17 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, conformToSurface: 'auto'
        });
    }
    decalPlaqueGeo.dispose();

    // ---- 2. Bow Hardware (Breakwater, Capstans, Twin Anchors) ----
    const bwPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.11 * S, 0.045 * S, 0.01 * S, 2, L.smooth));
    for (const sgn of [-1, 1]) {
        const bw = makeMesh(`bow_breakwater_${sgn > 0 ? 'l' : 'r'}`, bwPlateGeo, matHullDark);
        bw.position.set(sgn * 0.14 * S, L.deckY + 0.08 * S, L.halfL * 0.65);
        bw.rotation.y = sgn * -0.48;
        chassisPivot.add(bw);
    }
    bwPlateGeo.dispose();

    const capstanGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.062 * S, 0.03 * S], [0.046 * S, 0.075 * S],
        [0.058 * S, 0.115 * S], [0.050 * S, 0.13 * S], [0, 0.13 * S]
    ], 12);
    const anchorFlukeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.035 * S, 0.14 * S, 0.12 * S, 0.008 * S, 1, 2.2));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const capstan = makeMesh(`bow_capstan_${tag}`, capstanGeo, matBrass);
        capstan.position.set(sgn * 0.16 * S, L.deckY + 0.03 * S, L.halfL * 0.74);
        chassisPivot.add(capstan);

        const anchor = makeMesh(`bow_anchor_${tag}`, anchorFlukeGeo, matDarkIron);
        anchor.position.set(sgn * 0.36 * S, L.deckY - 0.10 * S, L.halfL * 0.76);
        anchor.rotation.set(0.18, sgn * -0.34, sgn * 0.15);
        chassisPivot.add(anchor);
    }
    capstanGeo.dispose();
    anchorFlukeGeo.dispose();

    // ---- 3. Stern Propulsion (Twin Bronze Propellers & Articulated Rudder) ----
    const propHubGeo = makeLatheProfile([
        [0, -0.05 * S], [0.042 * S, -0.04 * S], [0.046 * S, 0.04 * S], [0.020 * S, 0.085 * S], [0, 0.095 * S]
    ], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    const propBladeGeo = makeRoundedBox(0.055 * S, L.rProp * 0.92, 0.014 * S, 0.005 * S, 1, 2.2);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const propPos = [sgn * 0.25 * S, 0.13 * S, -L.halfL * 0.84];
        makeStrutBetween(`prop_shaft_${tag}`, [sgn * 0.20 * S, 0.24 * S, -L.halfL * 0.56], propPos, 0.024 * S, matDarkIron, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`prop_bracket_${tag}`, [sgn * 0.28 * S, 0.24 * S, -L.halfL * 0.80], propPos, 0.016 * S, matHullDark, { parent: chassisPivot, embed: 0.018 * S });

        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${tag}_pivot`, chassisPivot, propPos, {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 42, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${tag}`, propHubGeo, matBrass));
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5;
            const bladeHolder = makeGroup(`prop_blade_holder_${tag}_${b}`);
            bladeHolder.rotation.z = ang;
            const blade = makeMesh(`prop_blade_${tag}_${b}`, propBladeGeo, matBrass);
            blade.position.set(0, L.rProp * 0.52, 0);
            blade.rotation.y = sgn * 0.42;
            bladeHolder.add(blade);
            propPivot.add(bladeHolder);
        }
    }
    propHubGeo.dispose();
    propBladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, 0.18 * S, -L.halfL * 0.92], {
        role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.24 * S, 0.20 * S, 0.012 * S, 2, L.smooth));
    const rudderMesh = makeMesh('stern_rudder_blade', rudderGeo, matBelly);
    rudderMesh.position.set(0, -0.02 * S, -0.07 * S);
    rudderPivot.add(rudderMesh);
    rudderGeo.dispose();

    // ---- 4. Midship Armored Superstructure & Open-Pillar 3-Sided Glazed Wheelhouse ----
    const casemateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.superW, L.superH, L.superL, 0.045 * S, 2, L.smooth, 0.94));
    const casemate = markNamedPart(makeMesh('superstructure_casemate', casemateGeo, matHull));
    casemate.position.set(0, L.deckY + L.superH * 0.5 - 0.02 * S, L.superZ);
    chassisPivot.add(casemate);
    casemateGeo.dispose();

    // Recessed armored side bulkhead panels (using upAxis '+x'/'-x' for zero protrusion)
    const sideBulkGeoL = makeRecessedPanel(0.06 * S, 0.26 * S, 1.18 * S, 0.032 * S, 0.028 * S, 0.008 * S, { upAxis: '+x' });
    const sideBulkGeoR = makeRecessedPanel(0.06 * S, 0.26 * S, 1.18 * S, 0.032 * S, 0.028 * S, 0.008 * S, { upAxis: '-x' });
    const sideBulkL = makeMesh('casemate_panel_l', sideBulkGeoL, matHullDark);
    sideBulkL.position.set(L.superW * 0.49, L.deckY + 0.30 * S, L.superZ);
    const sideBulkR = makeMesh('casemate_panel_r', sideBulkGeoR, matHullDark);
    sideBulkR.position.set(-L.superW * 0.49, L.deckY + 0.30 * S, L.superZ);
    chassisPivot.add(sideBulkL, sideBulkR);
    sideBulkGeoL.dispose();
    sideBulkGeoR.dispose();

    // Secondary Broadside Casemate Batteries (3 per side)
    const secMountGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.18 * S, 0.025 * S, 2, L.smooth);
    const secBarrelGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.24 * S], [0.024 * S, 0.25 * S], [0, 0.25 * S]], 8);
    secBarrelGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let idx = 0; idx < 3; idx++) {
            const zPos = L.superZ + (idx - 1) * 0.42 * S;
            const blister = makeMesh(`secondary_blister_${tag}_${idx}`, secMountGeo, matGunSteel);
            blister.position.set(sgn * (L.superW * 0.50), L.deckY + 0.30 * S, zPos);
            const barrel = makeMesh(`secondary_gun_${tag}_${idx}`, secBarrelGeo, matDarkIron);
            barrel.position.set(sgn * (L.superW * 0.54), L.deckY + 0.31 * S, zPos);
            barrel.rotation.y = sgn > 0 ? 0 : Math.PI;
            chassisPivot.add(blister, barrel);
        }
    }
    secMountGeo.dispose();
    secBarrelGeo.dispose();

    // Upper Conning Deck & Open-Pillar 3-Sided Glazed Wheelhouse (aoOccluder = false on glass)
    const conningBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.24 * S, 0.78 * S, 0.035 * S, 2, L.smooth));
    const conningBase = makeMesh('conning_tower_base', conningBaseGeo, matHullDark);
    conningBase.position.set(0, L.bridgeY + 0.10 * S, L.superZ + 0.42 * S);
    chassisPivot.add(conningBase);
    conningBaseGeo.dispose();

    const whFloorY = L.bridgeY + 0.21 * S;
    const whZ = L.superZ + 0.46 * S;
    const whW = 0.68 * S;
    const whD = 0.52 * S;

    // Rear solid armored bulkhead of wheelhouse
    const whBackGeo = makeRoundedBox(whW, L.bridgeH, 0.09 * S, 0.016 * S, 2, L.smooth);
    const whBack = makeMesh('wheelhouse_rear_wall', whBackGeo, matHull);
    whBack.position.set(0, whFloorY + L.bridgeH * 0.5, whZ - whD * 0.5 + 0.04 * S);
    chassisPivot.add(whBack);
    whBackGeo.dispose();

    // 4 Corner Pillars + Front Center Mullion
    const pillarGeo = makeRoundedBox(0.055 * S, L.bridgeH, 0.055 * S, 0.012 * S, 1, 2.2);
    for (const [px, pz, label] of [
        [-whW * 0.46, whZ + whD * 0.46, 'fl'], [whW * 0.46, whZ + whD * 0.46, 'fr'],
        [0, whZ + whD * 0.46, 'fc'],
        [-whW * 0.46, whZ - whD * 0.10, 'ml'], [whW * 0.46, whZ - whD * 0.10, 'mr']
    ]) {
        const pil = makeMesh(`wheelhouse_pillar_${label}`, pillarGeo, matHullDark);
        pil.position.set(px, whFloorY + L.bridgeH * 0.5, pz);
        chassisPivot.add(pil);
    }
    pillarGeo.dispose();

    // 3-Sided Glazed Panes (front + port + starboard, aoOccluder = false)
    const frontGlassGeo = makeRoundedBox(whW * 0.88, L.bridgeH * 0.72, 0.02 * S, 0.005 * S, 1, 2.0);
    const frontGlass = makeMesh('wheelhouse_glass_front', frontGlassGeo, matGlass, false);
    frontGlass.userData.aoOccluder = false;
    frontGlass.position.set(0, whFloorY + L.bridgeH * 0.54, whZ + whD * 0.45);
    const sideGlassGeo = makeRoundedBox(0.02 * S, L.bridgeH * 0.72, whD * 0.82, 0.005 * S, 1, 2.0);
    const sideGlassL = makeMesh('wheelhouse_glass_l', sideGlassGeo, matGlass, false);
    sideGlassL.userData.aoOccluder = false;
    sideGlassL.position.set(whW * 0.45, whFloorY + L.bridgeH * 0.54, whZ + 0.02 * S);
    const sideGlassR = makeMesh('wheelhouse_glass_r', sideGlassGeo, matGlass, false);
    sideGlassR.userData.aoOccluder = false;
    sideGlassR.position.set(-whW * 0.45, whFloorY + L.bridgeH * 0.54, whZ + 0.02 * S);
    chassisPivot.add(frontGlass, sideGlassL, sideGlassR);
    frontGlassGeo.dispose();
    sideGlassGeo.dispose();

    // Wheelhouse Interior Console + Brass Ship's Helm Wheel
    const helmConsoleGeo = makeRoundedBox(0.42 * S, 0.16 * S, 0.14 * S, 0.015 * S, 2, L.smooth);
    const helmConsole = makeMesh('bridge_helm_console', helmConsoleGeo, matDarkIron);
    helmConsole.position.set(0, whFloorY + 0.08 * S, whZ + 0.12 * S);
    const helmGlowGeo = makeRoundedBox(0.32 * S, 0.04 * S, 0.05 * S, 0.008 * S, 1, 2.2);
    const helmGlow = makeMesh('bridge_console_glow', helmGlowGeo, matGlow, false);
    helmGlow.position.set(0, whFloorY + 0.165 * S, whZ + 0.12 * S);
    const helmWheelGeo = new THREE.TorusGeometry(0.068 * S, 0.012 * S, 6, 14);
    const helmWheel = makeMesh('bridge_helm_wheel', helmWheelGeo, matBrass);
    helmWheel.position.set(0, whFloorY + 0.17 * S, whZ + 0.03 * S);
    chassisPivot.add(helmConsole, helmGlow, helmWheel);
    helmConsoleGeo.dispose();
    helmGlowGeo.dispose();
    helmWheelGeo.dispose();

    // Wheelhouse Armored Roof + Bridge Wings + Port/Starboard Nav Lights
    const whRoofY = whFloorY + L.bridgeH + 0.04 * S;
    const whRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(whW * 1.18, 0.095 * S, whD * 1.16, 0.02 * S, 2, L.smooth));
    const whRoof = markNamedPart(makeMesh('wheelhouse_roof', whRoofGeo, matHull));
    whRoof.position.set(0, whRoofY, whZ);
    chassisPivot.add(whRoof);
    whRoofGeo.dispose();

    const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.08 * S, 0.24 * S, 0.015 * S, 2, L.smooth));
    const navLampGeo = makeRoundedBox(0.05 * S, 0.055 * S, 0.065 * S, 0.012 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = makeMesh(`bridge_wing_${tag}`, wingGeo, matHullDark);
        wing.position.set(sgn * (whW * 0.56 + 0.10 * S), whFloorY + 0.06 * S, whZ + 0.04 * S);
        const lamp = makeMesh(`nav_light_${tag}`, navLampGeo, sgn > 0 ? matNavRed : matNavGreen, false);
        lamp.position.set(sgn * (whW * 0.56 + 0.24 * S), whFloorY + 0.11 * S, whZ + 0.11 * S);
        chassisPivot.add(wing, lamp);
    }
    wingGeo.dispose();
    navLampGeo.dispose();

    // ---- 5. Twin Raked Smokestacks (Funnels) ----
    const funnelGeo = makeLatheProfile([
        [0, 0], [L.rFunnel * 1.12, 0], [L.rFunnel * 1.04, 0.42 * S],
        [L.rFunnel * 0.92, 0.64 * S], [L.rFunnel * 0.88, 0.68 * S], [0, 0.68 * S]
    ], 16, [0.76, 1, 1.18]);
    const funnelCapGeo = makeLatheProfile([
        [0, 0], [L.rFunnel * 0.96, 0], [L.rFunnel * 0.96, 0.11 * S],
        [L.rFunnel * 0.72, 0.12 * S], [0, 0.06 * S]
    ], 16, [0.76, 1, 1.18]);
    const funnelBandGeo = makeLatheProfile([
        [L.rFunnel * 0.98, 0], [L.rFunnel * 1.01, 0.02 * S],
        [L.rFunnel * 1.01, 0.09 * S], [L.rFunnel * 0.98, 0.11 * S]
    ], 16, [0.76, 1, 1.18]);

    for (const [idx, fz] of [0, 1].entries()) {
        const zPos = L.superZ - 0.12 * S - fz * 0.52 * S;
        const fGroup = makeGroup(`smokestack_group_${idx}`);
        fGroup.position.set(0, L.bridgeY - 0.04 * S, zPos);
        fGroup.rotation.x = -0.10;
        fGroup.add(markNamedPart(makeMesh(`smokestack_body_${idx}`, funnelGeo, matHull)));
        const cap = makeMesh(`smokestack_cap_${idx}`, funnelCapGeo, matDarkIron);
        cap.position.set(0, 0.62 * S, 0);
        const band = makeMesh(`smokestack_band_${idx}`, funnelBandGeo, matBrass);
        band.position.set(0, 0.46 * S, 0);
        fGroup.add(cap, band);
        chassisPivot.add(fGroup);
    }
    funnelGeo.dispose();
    funnelCapGeo.dispose();
    funnelBandGeo.dispose();

    // ---- 6. Tripod Lattice Mainmast & Rotating Search Radar ----
    const mastTopY = whRoofY + 0.98 * S;
    const mastZ = whZ - 0.06 * S;
    makeStrutBetween('mainmast_center', [0, whRoofY - 0.02 * S, mastZ], [0, mastTopY, mastZ], [0.052 * S, 0.032 * S], matHullDark, { parent: chassisPivot, embed: 0.025 * S });
    makeStrutBetween('mainmast_tripod_l', [0.22 * S, whRoofY - 0.02 * S, mastZ - 0.24 * S], [0.02 * S, mastTopY - 0.22 * S, mastZ], 0.028 * S, matHullDark, { parent: chassisPivot, embed: 0.025 * S });
    makeStrutBetween('mainmast_tripod_r', [-0.22 * S, whRoofY - 0.02 * S, mastZ - 0.24 * S], [-0.02 * S, mastTopY - 0.22 * S, mastZ], 0.028 * S, matHullDark, { parent: chassisPivot, embed: 0.025 * S });
    makeStrutBetween('mainmast_yardarm', [-0.46 * S, mastTopY - 0.34 * S, mastZ], [0.46 * S, mastTopY - 0.34 * S, mastZ], 0.016 * S, matDarkIron, { parent: chassisPivot, embed: 0.015 * S });

    const crowsNestGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.15 * S, 0.06 * S], [0.15 * S, 0.14 * S], [0.11 * S, 0.14 * S], [0, 0.08 * S]
    ], 12);
    const crowsNest = makeMesh('mainmast_crows_nest', crowsNestGeo, matHull);
    crowsNest.position.set(0, mastTopY - 0.28 * S, mastZ);
    chassisPivot.add(crowsNest);
    crowsNestGeo.dispose();

    const mastBeaconGeo = makeRoundedBox(0.05 * S, 0.05 * S, 0.05 * S, 0.014 * S, 1, 2.4);
    const mastBeacon = makeMesh('masthead_beacon', mastBeaconGeo, matGlow, false);
    mastBeacon.position.set(0, mastTopY + 0.16 * S, mastZ);
    chassisPivot.add(mastBeacon);
    mastBeaconGeo.dispose();

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, mastTopY + 0.02 * S, mastZ], {
        role: 'radar_spinner', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));
    const radarPedGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 0.09 * S], [0, 0.09 * S]], 10);
    const radarBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.09 * S, 0.055 * S, 0.014 * S, 2, L.smooth));
    radarPivot.add(makeMesh('radar_pedestal', radarPedGeo, matDarkIron));
    const radarBar = makeMesh('radar_array_bar', radarBarGeo, matBrass);
    radarBar.position.set(0, 0.09 * S, 0);
    radarPivot.add(radarBar);
    radarPedGeo.dispose();
    radarBarGeo.dispose();

    // ---- 7. Hero Asymmetry (Starboard Motor Launch in Davits + Port Signal Mast & Deck Crane) ----
    const boatGeo = makeLoftSurface(
        [[0, 0, -0.26 * S], [0, 0, -0.10 * S], [0, 0, 0.12 * S], [0, 0, 0.28 * S]],
        [
            { t: 0, profile: [[-0.06 * S, 0], [0.06 * S, 0], [0.08 * S, 0.08 * S], [-0.08 * S, 0.08 * S]] },
            { t: 0.35, profile: [[-0.08 * S, 0], [0.08 * S, 0], [0.11 * S, 0.09 * S], [-0.11 * S, 0.09 * S]] },
            { t: 0.72, profile: [[-0.07 * S, 0], [0.07 * S, 0], [0.09 * S, 0.09 * S], [-0.09 * S, 0.09 * S]] },
            { t: 1, profile: [[-0.015 * S, 0.02 * S], [0.015 * S, 0.02 * S], [0.025 * S, 0.10 * S], [-0.025 * S, 0.10 * S]] }
        ],
        { tubularSeg: 12, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    const lifeboat = markNamedPart(makeMesh('starboard_lifeboat', boatGeo, matCloth));
    lifeboat.position.set(-L.superW * 0.56, L.deckY + 0.56 * S, L.superZ - 0.14 * S);
    chassisPivot.add(lifeboat);
    boatGeo.dispose();

    for (const dz of [-0.18 * S, 0.18 * S]) {
        const davitGeo = makeTaperedTube([
            [-L.superW * 0.44, L.deckY + 0.48 * S, L.superZ - 0.14 * S + dz],
            [-L.superW * 0.56, L.deckY + 0.68 * S, L.superZ - 0.14 * S + dz],
            [-L.superW * 0.58, L.deckY + 0.62 * S, L.superZ - 0.14 * S + dz]
        ], 0.014 * S, 10, 8);
        chassisPivot.add(makeMesh(`lifeboat_davit_${dz > 0 ? 'f' : 'r'}`, davitGeo, matDarkIron));
        davitGeo.dispose();
    }

    // Port-side Asymmetric Searchlight + Tilted Signal Mast
    const slHousingGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.01 * S], [0.068 * S, 0.09 * S], [0.062 * S, 0.11 * S], [0, 0.11 * S]], 12);
    slHousingGeo.rotateX(Math.PI * 0.5);
    const searchlight = makeMesh('port_searchlight', slHousingGeo, matBrass);
    searchlight.position.set(L.superW * 0.44, L.bridgeY + 0.06 * S, L.superZ - 0.24 * S);
    const slLensGeo = makeRoundedBox(0.09 * S, 0.09 * S, 0.02 * S, 0.02 * S, 1, 2.2);
    const slLens = makeMesh('port_searchlight_lens', slLensGeo, matGlow, false);
    slLens.position.set(L.superW * 0.44, L.bridgeY + 0.06 * S, L.superZ - 0.13 * S);
    chassisPivot.add(searchlight, slLens);
    slHousingGeo.dispose();
    slLensGeo.dispose();

    makeStrutBetween('port_signal_antenna', [L.superW * 0.46, L.deckY + 0.54 * S, L.superZ - 0.68 * S], [L.superW * 0.62, L.bridgeY + 0.58 * S, L.superZ - 0.86 * S], [0.020 * S, 0.008 * S], matDarkIron, { parent: chassisPivot, embed: 0.02 * S });

    // ---- 8. Main Battery Triple-Gun Turrets (A-Turret, Superfiring B-Turret, Optional Aft X-Turret) ----
    const turretHouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.25 * S, 0.64 * S, 0.045 * S, 2, L.smooth, 0.86));
    const rangefinderGeo = makeLatheProfile([[0, -0.34 * S], [0.036 * S, -0.34 * S], [0.042 * S, 0], [0.036 * S, 0.34 * S], [0, 0.34 * S]], 10);
    rangefinderGeo.rotateZ(Math.PI * 0.5);
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.044 * S, 0.24 * S], [0.034 * S, 0.26 * S],
        [0.028 * S, 0.92 * S], [0.035 * S, 0.94 * S], [0.035 * S, 0.98 * S], [0, 0.98 * S]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    const blastBagGeo = makeRoundedBox(0.11 * S, 0.10 * S, 0.12 * S, 0.028 * S, 2, 2.4);

    let mainTurretPivot = null;
    let mainRecoilPivot = null;

    const buildMainTurret = (cfg) => {
        const barbetteGeo = makeLatheProfile([
            [0, 0], [L.rBarbette * 1.04, 0], [L.rBarbette, cfg.barbetteH], [0, cfg.barbetteH]
        ], 18);
        const barbette = makeMesh(`${cfg.prefix}_barbette`, barbetteGeo, matHullDark);
        barbette.position.set(0, L.deckY, cfg.zPos);
        chassisPivot.add(barbette);
        barbetteGeo.dispose();

        const tPivot = markNamedPart(mountPivotAtLocal(cfg.yawName, chassisPivot, [0, L.deckY + cfg.barbetteH, cfg.zPos], {
            role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-145, 145] }
        }));
        const yawOffset = makeOffsetGroup(tPivot, `${cfg.prefix}_yaw_offset`, { rot: [0, cfg.restYawRad, 0] });

        const house = markNamedPart(makeMesh(`${cfg.prefix}_gunhouse`, turretHouseGeo, matGunSteel));
        house.position.set(0, 0.13 * S, -0.04 * S);
        const rf = makeMesh(`${cfg.prefix}_rangefinder`, rangefinderGeo, matHullDark);
        rf.position.set(0, 0.19 * S, -0.18 * S);
        yawOffset.add(house, rf);

        const pPivot = markNamedPart(mountPivotAtLocal(cfg.pitchName, yawOffset, [0, 0.14 * S, 0.22 * S], {
            role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
        }));
        const pOffset = makeOffsetGroup(pPivot, `${cfg.prefix}_pitch_offset`, { rot: [-0.08, 0, 0] });

        const rPivot = markNamedPart(mountPivotAtLocal(cfg.recoilName, pOffset, [0, 0, 0], {
            role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.18 * S, 0] }
        }));

        for (const [bIdx, bx] of [-0.145 * S, 0, 0.145 * S].entries()) {
            const bag = makeMesh(`${cfg.prefix}_blastbag_${bIdx}`, blastBagGeo, matCloth);
            bag.position.set(bx, 0, 0.04 * S);
            pOffset.add(bag);
            const barrel = makeMesh(`${cfg.prefix}_barrel_${bIdx}`, barrelGeo, matGunSteel);
            barrel.position.set(bx, 0, 0.02 * S);
            rPivot.add(barrel);
        }

        return { yawPivot: tPivot, recoilPivot: rPivot };
    };

    // Forward A-Turret (Primary wheeled_vehicle turret contract)
    const turretA = buildMainTurret({
        prefix: 'turret_a',
        yawName: 'turret_pivot',
        pitchName: 'barrel_pitch_pivot',
        recoilName: 'recoil_pivot',
        zPos: L.turretAZ,
        barbetteH: 0.14 * S,
        restYawRad: L.turretYawRad
    });
    mainTurretPivot = turretA.yawPivot;
    mainRecoilPivot = turretA.recoilPivot;

    // Superfiring B-Turret (Elevated clearly above A-Turret roof)
    buildMainTurret({
        prefix: 'turret_b',
        yawName: 'turret_b_pivot',
        pitchName: 'barrel_b_pitch_pivot',
        recoilName: 'recoil_b_pivot',
        zPos: L.turretBZ,
        barbetteH: 0.44 * S,
        restYawRad: L.turretYawRad * 0.85
    });

    // Optional Aft X-Turret OR Helipad Conversion (Structure Knob!)
    if (L.hasAftTurret) {
        buildMainTurret({
            prefix: 'turret_x',
            yawName: 'turret_aft_pivot',
            pitchName: 'barrel_aft_pitch_pivot',
            recoilName: 'recoil_aft_pivot',
            zPos: L.turretXZ,
            barbetteH: 0.18 * S,
            restYawRad: Math.PI - L.turretYawRad * 0.75
        });
    } else {
        const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.06 * S, 1.02 * S, 0.02 * S, 2, L.smooth));
        const helipad = markNamedPart(makeMesh('stern_helipad_deck', padGeo, matHullDark));
        helipad.position.set(0, L.deckY + 0.05 * S, L.turretXZ - 0.12 * S);
        chassisPivot.add(helipad);
        padGeo.dispose();

        mountSurfaceDecal('stern_helipad_marking', helipad, matHelipadDecal, [0.78 * S, 0.78 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.006 * S
        });

        const padLightGeo = makeRoundedBox(0.055 * S, 0.035 * S, 0.055 * S, 0.01 * S, 1, 2.2);
        for (const [lx, lz, tag] of [
            [-0.40 * S, -0.44 * S, 'rl'], [0.40 * S, -0.44 * S, 'rr'],
            [-0.40 * S, 0.44 * S, 'fl'], [0.40 * S, 0.44 * S, 'fr']
        ]) {
            const pLight = makeMesh(`helipad_beacon_${tag}`, padLightGeo, matGlow, false);
            pLight.position.set(lx, L.deckY + 0.095 * S, L.turretXZ - 0.12 * S + lz);
            chassisPivot.add(pLight);
        }
        padLightGeo.dispose();
    }

    turretHouseGeo.dispose();
    rangefinderGeo.dispose();
    barrelGeo.dispose();
    blastBagGeo.dispose();

    // Stern Flagstaff
    makeStrutBetween('stern_flagstaff', [0, L.deckY + 0.02 * S, -L.halfL * 0.93], [0, L.deckY + 0.48 * S, -L.halfL * 0.96], [0.015 * S, 0.008 * S], matBrass, { parent: chassisPivot, embed: 0.02 * S });

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, whFloorY + 0.04 * S, whZ - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', mainRecoilPivot, [0, 0, 1.00 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('deck_mount', chassisPivot, [0, L.deckY + 0.08 * S, L.turretXZ - 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(upperHullMesh, { name: 'col_ship_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_ship_superstructure', type: 'box', parentNode: chassisPivot,
        center: [0, L.deckY + 0.68 * S, L.superZ + 0.08 * S],
        halfExtents: [L.superW * 0.56, 0.72 * S, L.superL * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_turret_main', type: 'box', parentNode: mainTurretPivot,
        center: [0, 0.14 * S, 0.10 * S],
        halfExtents: [0.32 * S, 0.18 * S, 0.55 * S],
        layer: 'vehicle'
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
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.hullL * 0.62).toFixed(4)),
            hullLength: Number(L.hullL.toFixed(4)),
            hullBeam: Number(L.beam.toFixed(4))
        }
    });
}