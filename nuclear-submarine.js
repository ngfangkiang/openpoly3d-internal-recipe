// Asset: nuclear_submarine | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Ballistic / Fast-Attack Nuclear Submarine with articulated VLS missile silos, sail dive planes, pump-jet propeller & masts.

export const meta = {
    id: 'nuclear_submarine',
    name: 'Nuclear Submarine',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_silos', 'retractable_periscope'],
    sceneTags: ['submarine', 'naval', 'military', 'nuclear', 'vessel', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_slate', options: ['abyssal_slate', 'arctic_camo', 'crimson_typhoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.0, min: 5.2, max: 6.8, step: 0.4 },
        missileSilos: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ballistic Patrol', values: { colorway: 'abyssal_slate', accentColor: '', hullLength: 6.0, missileSilos: 4, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fast-Attack SSN', values: { colorway: 'arctic_camo', accentColor: '', hullLength: 5.2, missileSilos: 0, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Typhoon Silos Open', values: { colorway: 'crimson_typhoon', accentColor: '', hullLength: 6.8, missileSilos: 6, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Deep Night Ops', values: { colorway: 'abyssal_slate', accentColor: '#00E5FF', hullLength: 6.0, missileSilos: 2, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Launch Ready', values: { colorway: 'arctic_camo', accentColor: '#FF9E2C', hullLength: 6.4, missileSilos: 4, openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['naval_torpedo_ordnance', 'deep_sea_sonar_buoy', 'tactical_destroyer_vessel', 'naval_dockyard_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeRecessedPanel, makeLoftSurface,
        makeStrutBetween, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_slate', 'arctic_camo', 'crimson_typhoon'], 'abyssal_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.2, 6.8, 6.0);
    const rawSilos = clampInt(options.missileSilos, 0, 6, 4);
    const missileSilos = Math.round(rawSilos / 2) * 2;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, missileSilos, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_slate: { hull: '#343D48', lower: '#6F2D2C', deck: '#242A32', steel: '#8E9AA8', brass: '#D4A24C', missile: '#E8EEF2', light: '#00E5FF' },
        arctic_camo: { hull: '#6E7F91', lower: '#3D4B59', deck: '#2B3540', steel: '#B8C4D0', brass: '#CFA052', missile: '#F2F6FA', light: '#FF9E2C' },
        crimson_typhoon: { hull: '#2B3038', lower: '#8F2D33', deck: '#1D2127', steel: '#7D8794', brass: '#D8A84E', missile: '#E5E9ED', light: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_slate;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        rHull: 0.62 * S,
        hullScaleX: 1.08,
        hullScaleY: 0.94,
        keelH: 0.14 * S,
        hullCenterY: (0.62 * 0.94 + 0.10) * S,
        casingW: 0.92 * S,
        casingH: 0.24 * S,
        casingTopY: (0.62 * 0.94 + 0.10 + 0.54) * S,
        sailZ: hullLength * 0.14 * S,
        sailChord: 1.24 * S,
        sailThick: 0.44 * S,
        sailH: 0.86 * S,
        divePlaneY: (0.62 * 0.94 + 0.10 + 0.54 + 0.46) * S,
        rProp: 0.34 * S,
        rShroud: 0.39 * S,
        rSilo: 0.135 * S,
        rBuoy: 0.11 * S,
        rMast: 0.042 * S,
        missileSilos
    });

    const matHull = makeMat('mat_sub_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.72, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matLower = makeMat('mat_sub_lower', 'secondary_trim', {
        color: pal.lower, roughness: 0.64, metalness: 0.10, microKind: 'rubber', weathering: 'subtle'
    });
    const matDeck = makeMat('mat_sub_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_sub_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_sub_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matMissile = makeMat('mat_sub_missile', 'cloth_accent', {
        color: pal.missile, roughness: 0.34, metalness: 0.14
    });
    const matBuoy = makeMat('mat_sub_buoy', 'cloth_accent', {
        color: '#E86A2C', roughness: 0.38, metalness: 0.06
    });
    const matGlass = makeMat('mat_sub_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_sub_glow', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_sub_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_sub_nav_stbd', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const hullCode = L.missileSilos > 0 ? 'SSBN-09' : 'SSN-42';
    const matSailDecal = makeCanvasDecal('mat_sub_sail_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 25, 32, 0.72)';
        ctx.fillRect(16, 48, w - 32, h - 96);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 54, w - 44, h - 108);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(hullCode, w * 0.5, h * 0.5, w - 80);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.08, transparent: true });

    const matHatchDecal = makeCanvasDecal('mat_sub_hatch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#262C34';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFBE0B';
        ctx.lineWidth = 16;
        ctx.setLineDash([28, 18]);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESCUE', w * 0.5, h * 0.5, w * 0.62);
    }, { width: 256, height: 256, roughness: 0.5, metalness: 0.1, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_slate;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_sub_hull) matByName.mat_sub_hull.color.set(p.hull);
        if (matByName.mat_sub_lower) matByName.mat_sub_lower.color.set(p.lower);
        if (matByName.mat_sub_deck) matByName.mat_sub_deck.color.set(p.deck);
        if (matByName.mat_sub_steel) matByName.mat_sub_steel.color.set(p.steel);
        if (matByName.mat_sub_brass) matByName.mat_sub_brass.color.set(p.brass);
        if (matByName.mat_sub_missile) matByName.mat_sub_missile.color.set(p.missile);
        if (matByName.mat_sub_glow) {
            matByName.mat_sub_glow.color.set(lx);
            setDayEmissive(matByName.mat_sub_glow, lx, 0.28);
            setNightEmissive(matByName.mat_sub_glow, lx, 1.5);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Primary Teardrop Pressure Hull (watertight lathe aligned along +Z)
    const hullPts = [
        [0, -L.halfL],
        [0.09 * S, -L.halfL + 0.08 * S],
        [0.24 * S, -L.halfL * 0.78],
        [0.46 * S, -L.halfL * 0.52],
        [L.rHull * 0.94, -L.halfL * 0.25],
        [L.rHull, 0],
        [L.rHull, L.halfL * 0.42],
        [L.rHull * 0.92, L.halfL * 0.66],
        [L.rHull * 0.72, L.halfL * 0.84],
        [L.rHull * 0.42, L.halfL * 0.95],
        [0, L.halfL]
    ];
    const hullGeo = makeLatheProfile(hullPts, lodSeg(22, 14), [L.hullScaleX, 1.0, L.hullScaleY], 48);
    hullGeo.rotateX(Math.PI * 0.5);
    const hullMesh = markNamedPart(makeMesh('sub_pressure_hull', hullGeo, matHull));
    hullMesh.position.set(0, L.hullCenterY, 0);
    fuselagePivot.add(hullMesh);
    hullGeo.dispose();

    // Lower Anti-Fouling Belly Belly-Band & Ventral Keel Skeg (grounds at y = 0)
    const bellyBandGeo = makeRoundedBox(L.rHull * L.hullScaleX * 1.48, 0.24 * S, L.length * 0.58, 0.08 * S, 2, 2.5);
    const bellyBand = makeMesh('sub_belly_ballast', bakeConvexEdgeHighlight(bellyBandGeo), matLower);
    bellyBand.position.set(0, L.hullCenterY - L.rHull * L.hullScaleY * 0.64, 0.05 * S);
    const keelSkegGeo = makeRoundedBox(0.46 * S, L.keelH + 0.14 * S, L.length * 0.52, 0.04 * S, 2, 2.4, 0.82);
    const keelSkeg = markNamedPart(makeMesh('sub_ventral_keel', bakeConvexEdgeHighlight(keelSkegGeo), matDeck));
    keelSkeg.position.set(0, (L.keelH + 0.14 * S) * 0.5, 0.02 * S);
    fuselagePivot.add(bellyBand, keelSkeg);

    // Bow Acoustic Sonar Dome Cap + Active Sonar Ping Ring + 4 Torpedo Shutters
    const sonarCapPts = [
        [0, L.halfL * 0.83],
        [L.rHull * 0.73, L.halfL * 0.83],
        [L.rHull * 0.44, L.halfL * 0.945],
        [0, L.halfL + 0.015 * S]
    ];
    const sonarCapGeo = makeLatheProfile(sonarCapPts, lodSeg(20, 12), [L.hullScaleX * 1.01, 1.0, L.hullScaleY * 1.01], 45);
    sonarCapGeo.rotateX(Math.PI * 0.5);
    const sonarCap = markNamedPart(makeMesh('bow_sonar_dome', sonarCapGeo, matDeck));
    sonarCap.position.set(0, L.hullCenterY, 0);
    fuselagePivot.add(sonarCap);
    sonarCapGeo.dispose();

    const sonarRingGeo = new THREE.TorusGeometry(L.rHull * 0.56, 0.018 * S, 8, lodSeg(20, 12));
    const sonarRing = makeMesh('bow_sonar_ring', sonarRingGeo, matGlow, false);
    sonarRing.scale.set(L.hullScaleX, L.hullScaleY, 1.0);
    sonarRing.position.set(0, L.hullCenterY, L.halfL * 0.885);
    fuselagePivot.add(sonarRing);
    sonarRingGeo.dispose();

    for (const [ti, [tx, ty]] of [[-0.24, 0.09], [0.24, 0.09], [-0.20, -0.14], [0.20, -0.14]].entries()) {
        const tubeBezel = makeMesh(`torpedo_tube_${ti + 1}`, makeRecessedPanel(0.16 * S, 0.15 * S, 0.10 * S, 0.022 * S, 0.045 * S, 0.008 * S), matSteel);
        tubeBezel.position.set(tx * S, L.hullCenterY + ty * S, L.halfL * 0.805);
        tubeBezel.rotation.y = tx > 0 ? 0.22 : -0.22;
        fuselagePivot.add(tubeBezel);
    }

    // 2. Dorsal Casing / Missile Deck & Side Ballast Louvers
    const casingLen = L.length * 0.62;
    const casingGeo = makeRoundedBox(L.casingW, L.casingH, casingLen, 0.06 * S, 2, 2.4, 0.88);
    const dorsalCasing = markNamedPart(makeMesh('dorsal_missile_casing', bakeConvexEdgeHighlight(casingGeo), matDeck));
    dorsalCasing.position.set(0, L.casingTopY - L.casingH * 0.5, -0.04 * S);
    fuselagePivot.add(dorsalCasing);

    const casingStripGeo = makeRoundedBox(L.casingW * 0.88, 0.032 * S, casingLen * 0.94, 0.012 * S, 2, 2.5);
    const casingWalkway = makeMesh('dorsal_walkway', casingStripGeo, matHull);
    casingWalkway.position.set(0, L.casingTopY + 0.006 * S, -0.04 * S);
    fuselagePivot.add(casingWalkway);

    // Recessed Side Flood Louvers + Longitudinal Hull Strakes
    const hullHalfW = L.rHull * L.hullScaleX;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strake = makeMesh(`hull_strake_${tag}`, makeRoundedBox(0.06 * S, 0.075 * S, L.length * 0.46, 0.018 * S, 2, 2.5), matLower);
        strake.position.set(sgn * (hullHalfW - 0.01 * S), L.hullCenterY - 0.04 * S, -0.02 * S);
        fuselagePivot.add(strake);

        for (let vi = 0; vi < 3; vi++) {
            const vz = (0.72 - vi * 0.78) * S;
            const louver = makeMesh(`ballast_louver_${tag}_${vi + 1}`, makeRecessedPanel(0.07 * S, 0.12 * S, 0.46 * S, 0.018 * S, 0.032 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDeck);
            louver.position.set(sgn * (L.casingW * 0.46 + 0.02 * S), L.casingTopY - 0.11 * S, vz);
            fuselagePivot.add(louver);
        }
    }

    // Hero Asymmetry: Starboard (-X) Towed-Array Sonar Conduit running aft along upper flank
    const sonarConduitGeo = makeTaperedTube(
        [
            [-L.casingW * 0.50, L.casingTopY - 0.04 * S, L.sailZ - 0.25 * S],
            [-L.casingW * 0.52, L.casingTopY - 0.06 * S, -L.halfL * 0.35],
            [-0.36 * S, L.hullCenterY + 0.22 * S, -L.halfL * 0.68]
        ],
        [0.055 * S, 0.055 * S, 0.042 * S],
        lodSeg(12, 8), lodSeg(10, 6)
    );
    const sonarConduit = markNamedPart(makeMesh('towed_sonar_conduit_r', sonarConduitGeo, matSteel));
    fuselagePivot.add(sonarConduit);
    sonarConduitGeo.dispose();

    // 3. Conning Tower / Sail (Airfoil Loft + Recessed Bridge + Glazed Windscreen)
    const sailBaseY = L.casingTopY - 0.06 * S;
    const sailTopY = sailBaseY + L.sailH;
    const sailGeo = makeLoftSurface(
        [
            [0, sailBaseY, L.sailZ],
            [0, sailBaseY + L.sailH * 0.52, L.sailZ - 0.03 * S],
            [0, sailTopY, L.sailZ - 0.07 * S]
        ],
        [
            { t: 0, profile: 'airfoil', thickness: L.sailThick, chord: L.sailChord },
            { t: 0.52, profile: 'airfoil', thickness: L.sailThick * 0.94, chord: L.sailChord * 0.92 },
            { t: 1, profile: 'airfoil', thickness: L.sailThick * 0.84, chord: L.sailChord * 0.82 }
        ],
        { tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(16, 10), normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const sailMesh = markNamedPart(makeMesh('conning_sail', sailGeo, matHull));
    fuselagePivot.add(sailMesh);
    sailGeo.dispose();

    // Sail Top Cap Rim + Open-Pillar Recessed Bridge Cockpit + Windscreen
    const bridgeCap = makeMesh('sail_bridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.sailThick * 0.82, 0.065 * S, L.sailChord * 0.72, 0.02 * S, 2, 2.5)), matDeck);
    bridgeCap.position.set(0, sailTopY + 0.015 * S, L.sailZ - 0.07 * S);
    const bridgeRecess = makeMesh('sail_bridge_cockpit', makeRecessedPanel(L.sailThick * 0.58, 0.16 * S, 0.34 * S, 0.03 * S, 0.08 * S, 0.008 * S, { upAxis: '+y' }), matDeck);
    bridgeRecess.position.set(0, sailTopY + 0.025 * S, L.sailZ + 0.06 * S);
    const bridgeGlass = makeMesh('sail_bridge_windscreen', makeRoundedBox(L.sailThick * 0.64, 0.12 * S, 0.22 * S, 0.018 * S, 2, 2.5), matGlass, false);
    bridgeGlass.position.set(0, sailTopY + 0.095 * S, L.sailZ + 0.16 * S);
    bridgeGlass.rotation.x = -0.24;
    const bridgeConsole = makeMesh('sail_bridge_console', makeRoundedBox(L.sailThick * 0.42, 0.045 * S, 0.09 * S, 0.008 * S, 1, 2.6), matGlow, false);
    bridgeConsole.position.set(0, sailTopY + 0.065 * S, L.sailZ + 0.13 * S);
    fuselagePivot.add(bridgeCap, bridgeRecess, bridgeGlass, bridgeConsole);

    // Sail Side Navigation Lights (Port +X Red, Starboard -X Green) + Hull Number Decals
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const navPod = makeMesh(`sail_nav_pod_${tag}`, makeRoundedBox(0.065 * S, 0.065 * S, 0.14 * S, 0.014 * S, 2, 2.5), matDeck);
        navPod.position.set(sgn * (L.sailThick * 0.41), sailTopY - 0.10 * S, L.sailZ + 0.16 * S);
        const navLamp = makeMesh(`sail_nav_lamp_${tag}`, makeRoundedBox(0.038 * S, 0.038 * S, 0.038 * S, 0.010 * S, 1, 2.6), sgn > 0 ? matNavPort : matNavStbd, false);
        navLamp.position.set(sgn * (L.sailThick * 0.425), sailTopY - 0.10 * S, L.sailZ + 0.23 * S);
        fuselagePivot.add(navPod, navLamp);

        mountSurfaceDecal(`sail_hull_number_${tag}`, sailMesh, matSailDecal, [0.46 * S, 0.23 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.008 * S, conformToSurface: 'auto', offsetUV: [0, 0.06 * S], parent: fuselagePivot
        });
    }

    // 4. Articulated Fairwater Sail Diving Planes (L/R)
    const planeGeo = makeLoftSurface(
        [[0, 0, 0], [0.58 * S, 0, -0.08 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.075 * S, chord: 0.36 * S },
            { t: 1, profile: 'airfoil', thickness: 0.048 * S, chord: 0.24 * S }
        ],
        { tubularSeg: 8, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const planeGeoR = makeLoftSurface(
        [[0, 0, 0], [-0.58 * S, 0, -0.08 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.075 * S, chord: 0.36 * S },
            { t: 1, profile: 'airfoil', thickness: 0.048 * S, chord: 0.24 * S }
        ],
        { tubularSeg: 8, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const dpPivot = markNamedPart(mountPivotAtLocal(`dive_plane_${side}_pivot`, fuselagePivot, [sgn * L.sailThick * 0.42, L.divePlaneY, L.sailZ + 0.14 * S], {
            role: 'pitch_plane', axes: ['x'], limitsDeg: { x: [-28, 28] }
        }));
        const dpCollar = makeMesh(`dive_plane_collar_${side}`, makeRoundedBox(0.08 * S, 0.11 * S, 0.38 * S, 0.02 * S, 2, 2.5), matSteel);
        const dpBlade = makeMesh(`dive_plane_blade_${side}`, side === 'l' ? planeGeo : planeGeoR, matHull);
        dpBlade.position.set(sgn * 0.02 * S, 0, 0);
        dpPivot.add(dpCollar, dpBlade);
    }
    planeGeo.dispose();
    planeGeoR.dispose();

    // 5. Retractable Periscope Mast (prismatic_slide) & Asymmetric Rotating Radar Mast
    const periscopePivot = markNamedPart(mountPivotAtLocal('periscope_pivot', fuselagePivot, [0, sailTopY - 0.18 * S, L.sailZ - 0.04 * S], {
        role: 'periscope_slide', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [0, 0.52 * S] }, defaultOpenRatio: openAmount
    }));
    const periscopeOffset = makeOffsetGroup(periscopePivot, 'periscope_offset', { pos: [0, openAmount * 0.52 * S, 0] });
    const scopeShaftGeo = makeLatheProfile([[0, 0], [L.rMast, 0], [L.rMast * 0.85, 0.58 * S], [0, 0.58 * S]], 12);
    const scopeShaft = makeMesh('periscope_shaft', scopeShaftGeo, matSteel);
    const scopeHead = makeMesh('periscope_head', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.19 * S, 0.025 * S, 2, 2.5)), matDeck);
    scopeHead.position.set(0, 0.62 * S, 0.03 * S);
    const scopeLens = makeMesh('periscope_lens', makeRoundedBox(0.065 * S, 0.065 * S, 0.03 * S, 0.012 * S, 1, 2.6), matGlow, false);
    scopeLens.position.set(0, 0.62 * S, 0.125 * S);
    periscopeOffset.add(scopeShaft, scopeHead, scopeLens);
    scopeShaftGeo.dispose();

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_mast_pivot', fuselagePivot, [-0.08 * S, sailTopY + 0.02 * S, L.sailZ - 0.24 * S], {
        role: 'radar_spin', axes: ['y'], limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));
    const radarPostGeo = makeLatheProfile([[0, -0.08 * S], [0.032 * S, -0.08 * S], [0.026 * S, 0.34 * S], [0, 0.34 * S]], 10);
    const radarPost = makeMesh('radar_mast_post', radarPostGeo, matSteel);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.065 * S, 0.085 * S, 0.018 * S, 2, 2.5)), matHull);
    radarBar.position.set(0, 0.36 * S, 0);
    const radarBeacon = makeMesh('radar_beacon_tip', makeRoundedBox(0.048 * S, 0.048 * S, 0.048 * S, 0.012 * S, 1, 2.6), matGlow, false);
    radarBeacon.position.set(0, 0.42 * S, 0);
    radarPivot.add(radarPost, radarBar, radarBeacon);
    radarPostGeo.dispose();

    // Port (+X) Asymmetric Snorkel / Comms Whip Mast
    const snorkelGeo = makeLatheProfile([[0, -0.06 * S], [0.036 * S, -0.06 * S], [0.028 * S, 0.42 * S], [0.052 * S, 0.46 * S], [0, 0.48 * S]], 10);
    const snorkelMast = makeMesh('snorkel_comms_mast_l', snorkelGeo, matDeck);
    snorkelMast.position.set(0.09 * S, sailTopY + 0.02 * S, L.sailZ - 0.32 * S);
    fuselagePivot.add(snorkelMast);
    snorkelGeo.dispose();

    // 6. Ballistic Missile VLS Silos (Dynamic structure knob: 0, 2, 4, or 6 hatches)
    if (L.missileSilos > 0) {
        const pairs = L.missileSilos / 2;
        const siloStartZ = L.sailZ - L.sailChord * 0.62 - 0.18 * S;
        const siloSpacingZ = 0.42 * S;
        const coamingGeo = makeLatheProfile([
            [0, 0], [L.rSilo * 1.18, 0], [L.rSilo * 1.12, 0.075 * S], [L.rSilo * 0.88, 0.075 * S], [L.rSilo * 0.88, 0.02 * S], [0, 0.02 * S]
        ], 14);
        const missileGeo = makeLatheProfile([
            [0, 0], [L.rSilo * 0.72, 0], [L.rSilo * 0.72, 0.16 * S], [L.rSilo * 0.56, 0.25 * S], [0, 0.34 * S]
        ], 14);
        const lidGeo = makeLatheProfile([
            [0, 0], [L.rSilo * 1.06, 0], [L.rSilo * 1.06, 0.032 * S], [L.rSilo * 0.94, 0.052 * S], [0, 0.052 * S]
        ], 14);

        for (let row = 0; row < pairs; row++) {
            const sz = siloStartZ - row * siloSpacingZ;
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const sx = sgn * 0.21 * S;
                const idx = row * 2 + (side === 'l' ? 1 : 2);

                const coaming = makeMesh(`vls_coaming_${idx}`, coamingGeo, matSteel);
                coaming.position.set(sx, L.casingTopY - 0.01 * S, sz);
                fuselagePivot.add(coaming);

                const missile = makeMesh(`vls_missile_${idx}`, missileGeo, matMissile);
                missile.position.set(sx, L.casingTopY - 0.12 * S + openAmount * 0.12 * S, sz);
                fuselagePivot.add(missile);

                const hingeX = sx + sgn * L.rSilo * 1.05;
                const lidPivot = mountPivotAtLocal(`silo_lid_${idx}_pivot`, fuselagePivot, [hingeX, L.casingTopY + 0.062 * S, sz], {
                    role: 'hatch_lid', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-85, 0] : [0, 85] }, defaultOpenRatio: openAmount
                });
                const lidOffset = makeOffsetGroup(lidPivot, `silo_lid_${idx}_offset`, { rot: [0, 0, -sgn * openAmount * 1.38] });
                const lidMesh = makeMesh(`vls_lid_${idx}`, lidGeo, matHull);
                lidMesh.position.set(-sgn * L.rSilo * 1.05, 0, 0);
                lidOffset.add(lidMesh);
            }
        }
        coamingGeo.dispose();
        missileGeo.dispose();
        lidGeo.dispose();
    }

    // 7. Aft Rescue Escape Trunk & High-Vis Marker Buoy (Top-Down & Back-3/4 Polish)
    const rescueZ = -L.halfL * 0.56;
    const trunkGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.20 * S, 0.09 * S], [0, 0.09 * S]], 16);
    const escapeTrunk = markNamedPart(makeMesh('aft_escape_trunk', trunkGeo, matSteel));
    escapeTrunk.position.set(0, L.casingTopY - 0.01 * S, rescueZ);
    fuselagePivot.add(escapeTrunk);
    trunkGeo.dispose();

    mountSurfaceDecal('escape_trunk_decal', escapeTrunk, matHatchDecal, [0.34 * S, 0.34 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: fuselagePivot
    });

    const buoyGeo = makeLatheProfile([[0, 0], [L.rBuoy, 0], [L.rBuoy * 0.9, 0.06 * S], [0, 0.08 * S]], 12);
    const rescueBuoy = makeMesh('aft_rescue_buoy', buoyGeo, matBuoy);
    rescueBuoy.position.set(0, L.casingTopY + 0.005 * S, rescueZ - 0.34 * S);
    fuselagePivot.add(rescueBuoy);
    buoyGeo.dispose();

    // Subtle Reactor Coolant Discharge Vents on Aft Flanks
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(`reactor_vent_${tag}`, makeRecessedPanel(0.06 * S, 0.14 * S, 0.34 * S, 0.018 * S, 0.03 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matSteel);
        vent.position.set(sgn * (L.rHull * 0.72), L.hullCenterY + 0.02 * S, -L.halfL * 0.52);
        const ventCore = makeMesh(`reactor_vent_glow_${tag}`, makeRoundedBox(0.02 * S, 0.07 * S, 0.22 * S, 0.006 * S, 1, 2.5), matGlow, false);
        ventCore.position.set(sgn * (L.rHull * 0.73), L.hullCenterY + 0.02 * S, -L.halfL * 0.52);
        fuselagePivot.add(vent, ventCore);
    }

    // 8. Cruciform Stern Stabilizers, Articulated Rudder, Stern Dive Planes & Endplate Sonar Pods
    const sternZ = -L.halfL * 0.78;
    const vFinTopGeo = makeLoftSurface(
        [[0, L.hullCenterY + 0.18 * S, sternZ + 0.10 * S], [0, L.hullCenterY + 0.82 * S, sternZ - 0.08 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.62 * S },
            { t: 1, profile: 'airfoil', thickness: 0.07 * S, chord: 0.36 * S }
        ],
        { tubularSeg: 8, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const vFinTop = markNamedPart(makeMesh('stern_fin_top', vFinTopGeo, matHull));
    const vFinBotGeo = makeLoftSurface(
        [[0, L.hullCenterY - 0.16 * S, sternZ + 0.08 * S], [0, 0.04 * S, sternZ - 0.04 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.58 * S },
            { t: 1, profile: 'airfoil', thickness: 0.07 * S, chord: 0.38 * S }
        ],
        { tubularSeg: 8, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const vFinBot = makeMesh('stern_fin_bot', vFinBotGeo, matLower);
    fuselagePivot.add(vFinTop, vFinBot);
    vFinTopGeo.dispose();
    vFinBotGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.hullCenterY + 0.48 * S, sternZ - 0.24 * S], {
        role: 'rudder_yaw', axes: ['y'], limitsDeg: { y: [-30, 30] }
    }));
    const rudderBlade = makeMesh('stern_rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.56 * S, 0.20 * S, 0.015 * S, 2, 2.5)), matDeck);
    rudderBlade.position.set(0, 0, -0.09 * S);
    rudderPivot.add(rudderBlade);

    const hFinGeoL = makeLoftSurface(
        [[0.16 * S, L.hullCenterY, sternZ + 0.08 * S], [0.84 * S, L.hullCenterY, sternZ - 0.04 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.56 * S },
            { t: 1, profile: 'airfoil', thickness: 0.065 * S, chord: 0.34 * S }
        ],
        { tubularSeg: 8, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const hFinGeoR = makeLoftSurface(
        [[-0.16 * S, L.hullCenterY, sternZ + 0.08 * S], [-0.84 * S, L.hullCenterY, sternZ - 0.04 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.56 * S },
            { t: 1, profile: 'airfoil', thickness: 0.065 * S, chord: 0.34 * S }
        ],
        { tubularSeg: 8, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const endPodGeo = makeLatheProfile([[0, -0.22 * S], [0.055 * S, -0.14 * S], [0.055 * S, 0.14 * S], [0, 0.22 * S]], 10);
    endPodGeo.rotateX(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hFin = makeMesh(`stern_stab_${side}`, side === 'l' ? hFinGeoL : hFinGeoR, matHull);
        const endPod = makeMesh(`stern_sonar_pod_${side}`, endPodGeo, matDeck);
        endPod.position.set(sgn * 0.85 * S, L.hullCenterY, sternZ - 0.04 * S);
        fuselagePivot.add(hFin, endPod);

        const spPivot = mountPivotAtLocal(`stern_plane_${side}_pivot`, fuselagePivot, [sgn * 0.48 * S, L.hullCenterY, sternZ - 0.22 * S], {
            role: 'pitch_plane', axes: ['x'], limitsDeg: { x: [-25, 25] }
        });
        const spFlap = makeMesh(`stern_plane_flap_${side}`, makeRoundedBox(0.56 * S, 0.048 * S, 0.16 * S, 0.012 * S, 2, 2.5), matDeck);
        spFlap.position.set(0, 0, -0.07 * S);
        spPivot.add(spFlap);
    }
    hFinGeoL.dispose();
    hFinGeoR.dispose();
    endPodGeo.dispose();

    // 9. Pump-Jet Shroud & 7-Blade Skewed Bronze Propeller (Centered at propeller_pivot)
    const propZ = -L.halfL - 0.06 * S;
    const shroudRingGeo = new THREE.TorusGeometry(L.rShroud, 0.045 * S, 10, lodSeg(24, 14));
    const shroudRing = markNamedPart(makeMesh('pumpjet_shroud', shroudRingGeo, matDeck));
    shroudRing.scale.set(1.0, 1.0, 2.2);
    shroudRing.position.set(0, L.hullCenterY, propZ);
    fuselagePivot.add(shroudRing);
    shroudRingGeo.dispose();

    for (let si = 0; si < 4; si++) {
        const ang = (si * Math.PI * 0.5) + Math.PI * 0.25;
        makeStrutBetween(
            `pumpjet_stator_${si + 1}`,
            [Math.cos(ang) * 0.08 * S, L.hullCenterY + Math.sin(ang) * 0.08 * S, propZ + 0.04 * S],
            [Math.cos(ang) * L.rShroud, L.hullCenterY + Math.sin(ang) * L.rShroud, propZ],
            0.026 * S, matSteel, { embed: 0.02 * S, parent: fuselagePivot }
        );
    }

    const propellerPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', fuselagePivot, [0, L.hullCenterY, propZ], {
        role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 48, spinAxis: 'z' }
    }));
    const hubGeo = makeLatheProfile([[0, -0.18 * S], [0.06 * S, -0.10 * S], [0.095 * S, 0.02 * S], [0.085 * S, 0.14 * S], [0, 0.16 * S]], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    const propHub = makeMesh('propeller_hub', hubGeo, matBrass);
    propellerPivot.add(propHub);
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.11 * S, L.rProp * 0.82, 0.028 * S, 0.010 * S, 2, 2.5, 0.72);
    for (let bi = 0; bi < 7; bi++) {
        const bHolder = makeGroup(`prop_blade_holder_${bi + 1}`);
        bHolder.rotation.z = (bi / 7) * Math.PI * 2;
        const blade = makeMesh(`prop_blade_${bi + 1}`, bladeGeo, matBrass);
        blade.position.set(0, L.rProp * 0.46, 0);
        blade.rotation.y = 0.52;
        bHolder.add(blade);
        propellerPivot.add(bHolder);
    }
    bladeGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, [0, sailTopY + 0.04 * S, L.sailZ + 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', propellerPivot, [0, 0, -0.20 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('turret_muzzle', fuselagePivot, [0, L.hullCenterY + 0.08 * S, L.halfL * 0.92], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('top_stack', fuselagePivot, [0, L.casingTopY + 0.09 * S, rescueZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_sub_hull', type: 'box', parentNode: fuselagePivot,
        center: [0, L.hullCenterY, 0], halfExtents: [L.rHull * L.hullScaleX, L.rHull * L.hullScaleY, L.halfL], layer: 'vehicle'
    });
    addCollider({
        name: 'col_sub_sail', type: 'box', parentNode: fuselagePivot,
        center: [0, sailBaseY + L.sailH * 0.5, L.sailZ], halfExtents: [L.sailThick * 0.55, L.sailH * 0.52, L.sailChord * 0.52], layer: 'vehicle'
    });
    addCollider({
        name: 'col_sub_stern', type: 'box', parentNode: fuselagePivot,
        center: [0, L.hullCenterY, sternZ], halfExtents: [0.88 * S, 0.72 * S, 0.42 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            envelopeLength: Number(L.length.toFixed(4)),
            cabinClearance: Number(L.sailH.toFixed(4)),
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.length * 0.65).toFixed(4))
        }
    });
}