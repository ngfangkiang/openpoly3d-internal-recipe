// Asset: boomer_missile_sub | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized-hero SSBN ballistic missile submarine (+Z bow, -Z pump-jet stern, +Y sail & missile deck)
// Rig: fuselage_pivot -> propeller_pivot, rudder_pivot, dive_plane_l/r_pivot, stern_plane_pivot, periscope_pivot, silo_hatch_1..2_pivot

export const meta = {
    id: 'boomer_missile_sub',
    name: 'Boomer Missile Sub',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'ballistic_launch_bay', 'retractable_periscope'],
    sceneTags: ['submarine', 'ssbn', 'boomer', 'naval', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_slate', options: ['abyssal_slate', 'arctic_typhoon', 'crimson_deterrent'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.3 },
        siloPairs: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Deep Patrol SSBN', values: { colorway: 'abyssal_slate', accentColor: '', hullLength: 6.4, siloPairs: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Coastal Boomer', values: { colorway: 'arctic_typhoon', accentColor: '', hullLength: 5.6, siloPairs: 2, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Dreadnought Open', values: { colorway: 'crimson_deterrent', accentColor: '', hullLength: 7.4, siloPairs: 4, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Launch Ready', values: { colorway: 'abyssal_slate', accentColor: '#00E5FF', hullLength: 6.4, siloPairs: 3, openAmount: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Arctic Salvo', values: { colorway: 'arctic_typhoon', accentColor: '#FF9E2C', hullLength: 6.8, siloPairs: 4, openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['slbm_ballistic_missile', 'naval_drydock_cradle', 'torpedo_launch_buoy', 'coastal_sonar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeLoftSurface, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_slate', 'arctic_typhoon', 'crimson_deterrent'], 'abyssal_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.6, 7.4, 6.4);
    const siloPairs = clampInt(options.siloPairs, 2, 4, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, siloPairs, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_slate: { hull: '#2B313B', keel: '#8C322B', deck: '#1F242C', steel: '#8B97A6', brass: '#D4A24C', missile: '#E6ECEF', band: '#C93B4B', light: '#00E5FF', code: 'SSBN-742' },
        arctic_typhoon: { hull: '#384654', keel: '#9B3A32', deck: '#242D38', steel: '#A8B5C4', brass: '#CFA052', missile: '#EEF5FB', band: '#FF9E2C', light: '#FF9E2C', code: 'TK-208' },
        crimson_deterrent: { hull: '#262930', keel: '#A82E2E', deck: '#1A1D22', steel: '#7D8794', brass: '#C99642', missile: '#DCE2E8', band: '#E63946', light: '#FF9E2C', code: 'K-551' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_slate;
    const lightHex = resolveHex(accentColor, pal.light);
    const roughArmor = Math.max(0.68, roleProfile.roughnessLadder.armorOrPaint + 0.34);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        rHull: 0.68 * S,
        hullBeamHalf: 0.68 * 1.04 * S,
        hullDraftHalf: 0.68 * 0.94 * S,
        hullY: 0.68 * 0.94 * S + 0.06 * S,
        keelShoeH: 0.12 * S,
        deckW: 0.84 * S,
        deckH: 0.28 * S,
        deckTopY: 0.68 * 0.94 * S + 0.06 * S + 0.68 * 0.94 * S + 0.18 * S,
        siloPairs,
        siloSpacing: 0.44 * S,
        siloX: 0.21 * S,
        rSilo: 0.145 * S,
        rHatch: 0.155 * S,
        sailZ: hullLength * 0.20 * S,
        sailChord: 1.38 * S,
        sailThick: 0.44 * S,
        sailBaseY: 0.68 * 0.94 * S + 0.06 * S + 0.68 * 0.94 * S - 0.14 * S,
        sailTopY: 0.68 * 0.94 * S + 0.06 * S + 0.68 * 0.94 * S + 0.90 * S,
        divePlaneY: 0.68 * 0.94 * S + 0.06 * S + 0.68 * 0.94 * S + 0.54 * S,
        divePlaneSpan: 0.62 * S,
        sternFinZ: -hullLength * 0.40 * S,
        rudderZ: -hullLength * 0.445 * S,
        sternPlaneZ: -hullLength * 0.41 * S,
        propZ: -hullLength * 0.50 * S - 0.06 * S,
        rProp: 0.31 * S,
        rShroud: 0.36 * S
    });

    const deckLen = (L.siloPairs * L.siloSpacing) + 0.46 * S;
    const deckFrontZ = L.sailZ - L.sailChord * 0.44;
    const deckCenterZ = deckFrontZ - deckLen * 0.5;
    const deckRearZ = deckFrontZ - deckLen;

    const matHull = makeMat('mat_sub_hull', 'primary_surface', {
        color: pal.hull, roughness: roughArmor, metalness: 0.08,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matKeel = makeMat('mat_sub_keel', 'secondary_trim', {
        color: pal.keel, roughness: 0.70, metalness: 0.05,
        microKind: 'rubber', weathering: 'subtle'
    });
    const matDeck = makeMat('mat_sub_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.86, metalness: 0.04,
        microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_sub_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_sub_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matMissile = makeMat('mat_sub_missile', 'primary_surface', {
        color: pal.missile, roughness: 0.42, metalness: 0.08
    });
    const matMissileBand = makeMat('mat_sub_missile_band', 'cloth_accent', {
        color: pal.band, roughness: 0.36, metalness: 0.12
    });
    const matGlass = makeMat('mat_sub_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matNavPort = makeMat('mat_sub_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_sub_nav_stbd', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matAccentGlow = makeMat('mat_sub_accent_glow', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const sailDecalMat = makeCanvasDecal('decal_sail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(238, 245, 251, 0.92)';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.44, w * 0.86);
        ctx.fillStyle = pal.band;
        ctx.fillRect(w * 0.14, h * 0.74, w * 0.72, h * 0.10);
    }, { width: 512, height: 192, roughness: 0.55, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_slate;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_sub_hull) matByName.mat_sub_hull.color.set(p.hull);
        if (matByName.mat_sub_keel) matByName.mat_sub_keel.color.set(p.keel);
        if (matByName.mat_sub_deck) matByName.mat_sub_deck.color.set(p.deck);
        if (matByName.mat_sub_steel) matByName.mat_sub_steel.color.set(p.steel);
        if (matByName.mat_sub_brass) matByName.mat_sub_brass.color.set(p.brass);
        if (matByName.mat_sub_missile) matByName.mat_sub_missile.color.set(p.missile);
        if (matByName.mat_sub_missile_band) matByName.mat_sub_missile_band.color.set(p.band);
        if (matByName.mat_sub_accent_glow) {
            matByName.mat_sub_accent_glow.color.set(lx);
            setDayEmissive(matByName.mat_sub_accent_glow, lx, 0.28);
            setNightEmissive(matByName.mat_sub_accent_glow, lx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-10, 10] }
    }));

    // 1. Primary Pressure Hull (Teardrop SSBN Lathe, closed watertight, +Y rotated to +Z bow)
    const hullProfile = [
        [0, -L.halfL],
        [L.rHull * 0.16, -L.halfL + 0.06 * S],
        [L.rHull * 0.34, -L.halfL * 0.84],
        [L.rHull * 0.64, -L.halfL * 0.66],
        [L.rHull * 0.90, -L.halfL * 0.44],
        [L.rHull * 1.00, -L.halfL * 0.24],
        [L.rHull * 1.00, L.halfL * 0.54],
        [L.rHull * 0.95, L.halfL * 0.72],
        [L.rHull * 0.80, L.halfL * 0.85],
        [L.rHull * 0.56, L.halfL * 0.94],
        [L.rHull * 0.28, L.halfL * 0.985],
        [0, L.halfL]
    ];
    const hullGeo = makeLatheProfile(hullProfile, lodSeg(26, 16), [1.04, 1.0, 0.94]);
    hullGeo.rotateX(Math.PI * 0.5);
    const hullMesh = markNamedPart(makeMesh('sub_main_hull', hullGeo, matHull));
    hullMesh.position.set(0, L.hullY, 0);
    fuselagePivot.add(hullMesh);
    hullGeo.dispose();

    // Anti-fouling lower keel boot & grounding skeg
    const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullBeamHalf * 0.68, L.keelShoeH, L.length * 0.66, 0.032 * S, 2, 2.4));
    const keelMesh = markNamedPart(makeMesh('sub_keel_boot', keelGeo, matKeel));
    keelMesh.position.set(0, L.keelShoeH * 0.5, L.length * 0.04);
    fuselagePivot.add(keelMesh);
    keelGeo.dispose();

    const waterlineBeltGeo = makeRoundedBox(L.hullBeamHalf * 2.02, 0.075 * S, L.length * 0.62, 0.022 * S, 2, 2.5);
    const waterlineBelt = makeMesh('sub_waterline_strake', waterlineBeltGeo, matKeel);
    waterlineBelt.position.set(0, L.hullY - L.hullDraftHalf * 0.42, L.length * 0.05);
    fuselagePivot.add(waterlineBelt);
    waterlineBeltGeo.dispose();

    // Bow sonar dome ring, torpedo shutters, bow escape hatch & cleats
    const sonarCollarGeo = new THREE.TorusGeometry(L.rHull * 0.52, 0.026 * S, 8, lodSeg(20, 12));
    const sonarCollar = makeMesh('bow_sonar_collar', sonarCollarGeo, matSteel);
    sonarCollar.position.set(0, L.hullY, L.halfL * 0.91);
    fuselagePivot.add(sonarCollar);
    sonarCollarGeo.dispose();

    const torpGeo = makeRecessedPanel(0.16 * S, 0.14 * S, 0.07 * S, 0.018 * S, 0.032 * S, 0.008 * S);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        for (const [rowIdx, yOff] of [[0, 0.11 * S], [1, -0.10 * S]]) {
            const shutter = makeMesh(`bow_torpedo_shutter_${sideTag}${rowIdx + 1}`, torpGeo, matSteel);
            shutter.position.set(sgn * 0.34 * S, L.hullY + yOff, L.halfL * 0.87);
            shutter.rotation.y = sgn * 0.48;
            fuselagePivot.add(shutter);
        }
        // Flank acoustic sonar array plates & flood louvers
        const flankSonar = makeMesh(`flank_sonar_array_${sideTag}`, makeRoundedBox(0.06 * S, 0.18 * S, L.length * 0.24, 0.014 * S, 2, 2.5), matDeck);
        flankSonar.position.set(sgn * (L.hullBeamHalf - 0.008 * S), L.hullY + 0.02 * S, L.halfL * 0.22);
        fuselagePivot.add(flankSonar);

        const ventGeo = makeRecessedPanel(0.065 * S, 0.14 * S, 0.42 * S, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        for (const [vIdx, vZ] of [[0, deckFrontZ - 0.36 * S], [1, deckRearZ + 0.36 * S]]) {
            const vent = makeMesh(`ballast_vent_${sideTag}${vIdx + 1}`, ventGeo, matDeck);
            vent.position.set(sgn * (L.hullBeamHalf - 0.025 * S), L.hullY + 0.24 * S, vZ);
            fuselagePivot.add(vent);
        }
        ventGeo.dispose();
    }
    torpGeo.dispose();

    const bowHatchGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S], [0.13 * S, 0.065 * S], [0, 0.065 * S]], lodSeg(14, 10));
    const bowHatch = makeMesh('bow_escape_hatch', bowHatchGeo, matSteel);
    bowHatch.position.set(0, L.hullY + L.hullDraftHalf - 0.03 * S, L.halfL * 0.64);
    const aftHatch = makeMesh('aft_escape_hatch', bowHatchGeo, matSteel);
    aftHatch.position.set(0, L.hullY + L.hullDraftHalf * 0.88, deckRearZ - 0.34 * S);
    fuselagePivot.add(bowHatch, aftHatch);
    bowHatchGeo.dispose();

    const cleatGeo = makeRoundedBox(0.05 * S, 0.07 * S, 0.12 * S, 0.012 * S, 1, 2.4);
    for (const [cName, cPos] of [
        ['bow_cleat_l', [0.16 * S, L.hullY + L.hullDraftHalf - 0.02 * S, L.halfL * 0.76]],
        ['bow_cleat_r', [-0.16 * S, L.hullY + L.hullDraftHalf - 0.02 * S, L.halfL * 0.76]],
        ['stern_cleat_l', [0.14 * S, L.hullY + L.hullDraftHalf * 0.72, deckRearZ - 0.58 * S]],
        ['stern_cleat_r', [-0.14 * S, L.hullY + L.hullDraftHalf * 0.72, deckRearZ - 0.58 * S]]
    ]) {
        const cleat = makeMesh(cName, cleatGeo, matSteel);
        cleat.position.set(cPos[0], cPos[1], cPos[2]);
        fuselagePivot.add(cleat);
    }
    cleatGeo.dispose();

    // 2. Iconic "Boomer" Dorsal Missile Turtleback Deck
    const turtleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, deckLen, 0.048 * S, { segments: 2, smoothness: 2.35, taper: 0.90 }));
    const turtleMesh = markNamedPart(makeMesh('sub_missile_deck', turtleGeo, matDeck));
    turtleMesh.position.set(0, L.deckTopY - L.deckH * 0.5, deckCenterZ);
    fuselagePivot.add(turtleMesh);
    turtleGeo.dispose();

    const aftFairingGeo = makeLoftSurface(
        [[0, L.deckTopY - L.deckH * 0.45, deckRearZ + 0.06 * S], [0, L.hullY + L.hullDraftHalf * 0.58, deckRearZ - 0.62 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: L.deckH * 0.52, scaleY: L.deckW * 0.48 },
            { t: 1, profile: 'd_trim', scaleX: 0.08 * S, scaleY: 0.22 * S }
        ],
        { tubularSeg: 8, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const aftFairing = makeMesh('missile_deck_aft_fairing', aftFairingGeo, matHull);
    fuselagePivot.add(aftFairing);
    aftFairingGeo.dispose();

    const walkStripGeo = makeRoundedBox(0.075 * S, 0.018 * S, deckLen * 0.92, 0.005 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const strip = makeMesh(`deck_walkway_${sgn > 0 ? 'l' : 'r'}`, walkStripGeo, matSteel);
        strip.position.set(sgn * (L.deckW * 0.42), L.deckTopY + 0.005 * S, deckCenterZ);
        fuselagePivot.add(strip);
    }
    walkStripGeo.dispose();

    // Ballistic Missile Silos (2..4 pairs = 4..8 tubes, forward pair articulated via openAmount)
    const siloCollarGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rSilo * 1.12, -0.04 * S], [L.rSilo * 1.12, 0.032 * S],
        [L.rSilo * 0.94, 0.032 * S], [L.rSilo * 0.94, -0.01 * S], [0, -0.01 * S]
    ], lodSeg(16, 10));
    const siloWellGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rSilo * 0.88, -0.18 * S], [L.rSilo * 0.88, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(14, 10));
    const hatchGeo = makeLatheProfile([
        [0, 0], [L.rHatch, 0], [L.rHatch, 0.034 * S], [L.rHatch * 0.86, 0.052 * S], [0, 0.052 * S]
    ], lodSeg(16, 10));
    const hingeKnuckleGeo = makeRoundedBox(0.055 * S, 0.05 * S, 0.09 * S, 0.01 * S, 1, 2.4);
    const slbmConeGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rSilo * 0.68, -0.14 * S], [L.rSilo * 0.68, 0.04 * S],
        [L.rSilo * 0.56, 0.14 * S], [L.rSilo * 0.28, 0.22 * S], [0, 0.26 * S]
    ], lodSeg(14, 10));
    const slbmRingGeo = new THREE.TorusGeometry(L.rSilo * 0.67, 0.014 * S, 6, lodSeg(14, 10));
    slbmRingGeo.rotateX(Math.PI * 0.5);
    const glowRingGeo = new THREE.TorusGeometry(L.rSilo * 0.86, 0.012 * S, 6, lodSeg(14, 10));
    glowRingGeo.rotateX(Math.PI * 0.5);

    const firstSiloZ = deckFrontZ - 0.34 * S;
    let siloNum = 0;
    for (let row = 0; row < L.siloPairs; row++) {
        const zPos = firstSiloZ - row * L.siloSpacing;
        for (const sgn of [1, -1]) {
            siloNum += 1;
            const label = String(siloNum).padStart(2, '0');
            const xPos = sgn * L.siloX;
            const collar = makeMesh(`silo_collar_${label}`, siloCollarGeo, matSteel);
            collar.position.set(xPos, L.deckTopY, zPos);
            fuselagePivot.add(collar);

            const hatchDecalMat = makeCanvasDecal(`decal_silo_${label}`, (ctx, w, h) => {
                ctx.clearRect(0, 0, w, h);
                ctx.strokeStyle = 'rgba(212, 162, 76, 0.85)';
                ctx.lineWidth = 14;
                ctx.beginPath();
                ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
                ctx.stroke();
                ctx.fillStyle = 'rgba(238, 245, 251, 0.92)';
                ctx.font = 'bold 104px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(label, w * 0.5, h * 0.53, w * 0.66);
            }, { width: 256, height: 256, clipCircle: true, roughness: 0.55 });

            const isArticulated = row === 0;
            if (isArticulated) {
                const well = makeMesh(`silo_well_${label}`, siloWellGeo, matDeck);
                well.position.set(xPos, L.deckTopY, zPos);
                const statusRing = makeMesh(`silo_status_ring_${label}`, glowRingGeo, matAccentGlow, false);
                statusRing.position.set(xPos, L.deckTopY + 0.022 * S, zPos);
                const missile = makeMesh(`slbm_nosecone_${label}`, slbmConeGeo, matMissile);
                const missileLift = openAmount * 0.14 * S;
                missile.position.set(xPos, L.deckTopY - 0.08 * S + missileLift, zPos);
                const missileBand = makeMesh(`slbm_band_${label}`, slbmRingGeo, matMissileBand);
                missileBand.position.set(xPos, L.deckTopY - 0.04 * S + missileLift, zPos);
                fuselagePivot.add(well, statusRing, missile, missileBand);

                const hingeX = xPos + sgn * L.rHatch;
                const knuckle = makeMesh(`silo_hinge_${label}`, hingeKnuckleGeo, matSteel);
                knuckle.position.set(hingeX, L.deckTopY + 0.025 * S, zPos);
                fuselagePivot.add(knuckle);

                const hatchIdx = sgn > 0 ? 1 : 2;
                const openRad = openAmount * (Math.PI * 0.56);
                const hatchPivot = markNamedPart(mountPivotAtLocal(`silo_hatch_${hatchIdx}_pivot`, fuselagePivot, [hingeX, L.deckTopY + 0.032 * S, zPos], {
                    role: 'hatch_hinge', axes: ['z'],
                    limitsDeg: { z: sgn > 0 ? [-108, 0] : [0, 108] },
                    defaultOpenRatio: openAmount
                }));
                const hatchOffset = makeOffsetGroup(hatchPivot, `silo_hatch_${hatchIdx}_offset`, {
                    rot: [0, 0, sgn > 0 ? -openRad : openRad]
                });
                const lid = makeMesh(`silo_lid_${label}`, hatchGeo, matHull);
                lid.position.set(-sgn * L.rHatch, 0, 0);
                hatchOffset.add(lid);
                mountSurfaceDecal(`silo_num_${label}`, lid, hatchDecalMat, [L.rHatch * 1.55, L.rHatch * 1.55], {
                    face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: hatchOffset
                });
            } else {
                const lid = makeMesh(`silo_lid_${label}`, hatchGeo, matHull);
                lid.position.set(xPos, L.deckTopY + 0.026 * S, zPos);
                fuselagePivot.add(lid);
                mountSurfaceDecal(`silo_num_${label}`, lid, hatchDecalMat, [L.rHatch * 1.55, L.rHatch * 1.55], {
                    face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: fuselagePivot
                });
            }
        }
    }
    siloCollarGeo.dispose();
    siloWellGeo.dispose();
    hatchGeo.dispose();
    hingeKnuckleGeo.dispose();
    slbmConeGeo.dispose();
    slbmRingGeo.dispose();
    glowRingGeo.dispose();

    // 3. Conning Tower / Sail, Bridge Alcove, Dive Planes & Asymmetric Masts
    const sailGeo = makeLoftSurface(
        [[0, L.sailBaseY, L.sailZ], [0, L.sailTopY, L.sailZ - 0.07 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: L.sailThick, chord: L.sailChord },
            { t: 0.78, profile: 'airfoil', thickness: L.sailThick * 0.92, chord: L.sailChord * 0.90 },
            { t: 1, profile: 'airfoil', thickness: L.sailThick * 0.80, chord: L.sailChord * 0.82 }
        ],
        { tubularSeg: 10, radialSeg: lodSeg(20, 12), normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const sailMesh = markNamedPart(makeMesh('sub_sail_tower', sailGeo, matHull));
    fuselagePivot.add(sailMesh);
    sailGeo.dispose();

    // Sail hull number decals on port & starboard flanks
    mountSurfaceDecal('sail_livery_l', sailMesh, sailDecalMat, [0.64 * S, 0.24 * S], {
        face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.05 * S], parent: fuselagePivot
    });
    mountSurfaceDecal('sail_livery_r', sailMesh, sailDecalMat, [0.64 * S, 0.24 * S], {
        face: '-x', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.05 * S], parent: fuselagePivot
    });

    // Recessed bridge cockpit alcove + glazed spray shield + navigation lights
    const bridgeFrame = makeMesh('sail_bridge_frame', makeRecessedPanel(0.28 * S, 0.16 * S, 0.22 * S, 0.026 * S, 0.09 * S, 0.008 * S), matDeck);
    bridgeFrame.position.set(0, L.sailTopY - 0.04 * S, L.sailZ + L.sailChord * 0.18);
    const bridgeGlass = makeMesh('sail_bridge_glass', makeRoundedBox(0.24 * S, 0.12 * S, 0.03 * S, 0.008 * S, 1, 2.6), matGlass, false);
    bridgeGlass.position.set(0, L.sailTopY - 0.02 * S, L.sailZ + L.sailChord * 0.28);
    const bridgeBeacon = makeMesh('sail_beacon_lens', makeRoundedBox(0.08 * S, 0.045 * S, 0.04 * S, 0.01 * S, 1, 2.5), matAccentGlow, false);
    bridgeBeacon.position.set(0, L.sailTopY + 0.035 * S, L.sailZ + L.sailChord * 0.25);
    fuselagePivot.add(bridgeFrame, bridgeGlass, bridgeBeacon);

    const navPodGeo = makeRoundedBox(0.07 * S, 0.055 * S, 0.12 * S, 0.014 * S, 1, 2.4);
    const navLensGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.04 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pod = makeMesh(`sail_nav_pod_${tag}`, navPodGeo, matDeck);
        pod.position.set(sgn * (L.sailThick * 0.44), L.sailTopY - 0.08 * S, L.sailZ + L.sailChord * 0.14);
        const lens = makeMesh(`sail_nav_lens_${tag}`, navLensGeo, sgn > 0 ? matNavPort : matNavStbd, false);
        lens.position.set(sgn * (L.sailThick * 0.47), L.sailTopY - 0.08 * S, L.sailZ + L.sailChord * 0.19);
        fuselagePivot.add(pod, lens);
    }
    navPodGeo.dispose();
    navLensGeo.dispose();

    // Fairwater / Sail Diving Planes (articulated X pitch)
    const planeCollarGeo = makeLatheProfile([[0, -0.04 * S], [0.075 * S, -0.04 * S], [0.075 * S, 0.04 * S], [0, 0.04 * S]], 10);
    planeCollarGeo.rotateZ(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootX = sgn * (L.sailThick * 0.44);
        const collar = makeMesh(`dive_plane_collar_${side}`, planeCollarGeo, matSteel);
        collar.position.set(rootX, L.divePlaneY, L.sailZ + 0.14 * S);
        fuselagePivot.add(collar);

        const dpPivot = markNamedPart(mountPivotAtLocal(`dive_plane_${side}_pivot`, fuselagePivot, [rootX, L.divePlaneY, L.sailZ + 0.14 * S], {
            role: 'control_surface', axes: ['x'], limitsDeg: { x: [-28, 28] }
        }));
        const dpGeo = makeLoftSurface(
            [[-sgn * 0.05 * S, 0, 0], [sgn * L.divePlaneSpan, 0, -0.10 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.072 * S, chord: 0.34 * S },
                { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.20 * S }
            ],
            { tubularSeg: 6, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        dpPivot.add(makeMesh(`dive_plane_blade_${side}`, dpGeo, matHull));
        dpGeo.dispose();
    }
    planeCollarGeo.dispose();

    // Retractable Periscope (prismatic_slide Y) + Hero Asymmetric ESM & Snorkel Masts
    const periPivot = markNamedPart(mountPivotAtLocal('periscope_pivot', fuselagePivot, [0, L.sailTopY, L.sailZ + 0.04 * S], {
        role: 'periscope_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 0.38 * S] }, defaultOpenRatio: openAmount
    }));
    const periOffset = makeOffsetGroup(periPivot, 'periscope_offset', { pos: [0, openAmount * 0.38 * S, 0] });
    const periMastGeo = makeLatheProfile([[0, -0.22 * S], [0.034 * S, -0.22 * S], [0.030 * S, 0.36 * S], [0.024 * S, 0.42 * S], [0, 0.42 * S]], 10);
    const periMast = makeMesh('periscope_mast', periMastGeo, matSteel);
    const periHead = makeMesh('periscope_head', makeRoundedBox(0.068 * S, 0.085 * S, 0.13 * S, 0.016 * S, 1, 2.4), matDeck);
    periHead.position.set(0, 0.42 * S, 0.02 * S);
    const periLens = makeMesh('periscope_lens', makeRoundedBox(0.042 * S, 0.046 * S, 0.024 * S, 0.008 * S, 1, 2.5), matGlass, false);
    periLens.position.set(0, 0.42 * S, 0.082 * S);
    periOffset.add(periMast, periHead, periLens);
    periMastGeo.dispose();

    // Asymmetric Port ESM Radar Mast & Starboard Comms Snorkel
    const esmMastGeo = makeLatheProfile([[0, -0.10 * S], [0.028 * S, -0.10 * S], [0.022 * S, 0.48 * S], [0, 0.48 * S]], 8);
    const esmMast = makeMesh('esm_radar_mast_l', esmMastGeo, matSteel);
    esmMast.position.set(0.075 * S, L.sailTopY - 0.02 * S, L.sailZ - 0.14 * S);
    const esmRadome = makeMesh('esm_radome_cap_l', makeRoundedBox(0.085 * S, 0.11 * S, 0.10 * S, 0.022 * S, 2, 2.4), matDeck);
    esmRadome.position.set(0.075 * S, L.sailTopY + 0.46 * S, L.sailZ - 0.14 * S);
    fuselagePivot.add(esmMast, esmRadome);
    esmMastGeo.dispose();

    const snorkelGeo = makeLatheProfile([[0, -0.10 * S], [0.022 * S, -0.10 * S], [0.018 * S, 0.34 * S], [0, 0.34 * S]], 8);
    const snorkelMast = makeMesh('comms_snorkel_r', snorkelGeo, matSteel);
    snorkelMast.position.set(-0.07 * S, L.sailTopY - 0.02 * S, L.sailZ - 0.26 * S);
    fuselagePivot.add(snorkelMast);
    snorkelGeo.dispose();

    // 4. Cruciform Stern Stabilizers, Asymmetric Towed-Sonar Pod, Rudder & Pump-Jet Propeller
    const dorsalFinGeo = makeLoftSurface(
        [[0, L.hullY + 0.14 * S, L.sternFinZ], [0, L.hullY + 0.88 * S, L.sternFinZ - 0.14 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.12 * S, chord: 0.62 * S },
            { t: 1, profile: 'airfoil', thickness: 0.068 * S, chord: 0.36 * S }
        ],
        { tubularSeg: 6, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const dorsalFin = markNamedPart(makeMesh('stern_dorsal_fin', dorsalFinGeo, matHull));
    fuselagePivot.add(dorsalFin);
    dorsalFinGeo.dispose();

    // Ventral fin aligns cleanly with keel bottom (y >= 0.04 * S)
    const ventralFinGeo = makeLoftSurface(
        [[0, L.hullY - 0.14 * S, L.sternFinZ], [0, 0.04 * S, L.sternFinZ - 0.12 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.56 * S },
            { t: 1, profile: 'airfoil', thickness: 0.064 * S, chord: 0.34 * S }
        ],
        { tubularSeg: 6, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const ventralFin = makeMesh('stern_ventral_fin', ventralFinGeo, matKeel);
    fuselagePivot.add(ventralFin);
    ventralFinGeo.dispose();

    // Hero Asymmetric Towed-Array Sonar Dispenser Pod on upper dorsal fin tip
    const sonarPodGeo = makeLatheProfile([
        [0, -0.34 * S], [0.055 * S, -0.30 * S], [0.072 * S, -0.18 * S],
        [0.072 * S, 0.24 * S], [0.048 * S, 0.34 * S], [0, 0.38 * S]
    ], 12);
    sonarPodGeo.rotateX(Math.PI * 0.5);
    const sonarPod = makeMesh('towed_sonar_pod', sonarPodGeo, matDeck);
    sonarPod.position.set(0, L.hullY + 0.90 * S, L.sternFinZ - 0.16 * S);
    const sternLight = makeMesh('stern_nav_light', makeRoundedBox(0.042 * S, 0.042 * S, 0.05 * S, 0.01 * S, 1, 2.5), matAccentGlow, false);
    sternLight.position.set(0, L.hullY + 0.90 * S, L.sternFinZ - 0.50 * S);
    fuselagePivot.add(sonarPod, sternLight);
    sonarPodGeo.dispose();

    // Articulated Rudder (Y yaw)
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.hullY, L.rudderZ], {
        role: 'rudder_yaw', axes: ['y'], limitsDeg: { y: [-32, 32] }
    }));
    const rudderUpperGeo = makeRoundedBox(0.058 * S, 0.64 * S, 0.20 * S, 0.014 * S, 1, 2.4);
    const rudderUpper = makeMesh('rudder_blade_upper', rudderUpperGeo, matDeck);
    rudderUpper.position.set(0, 0.46 * S, -0.09 * S);
    const rudderLowerGeo = makeRoundedBox(0.054 * S, 0.44 * S, 0.18 * S, 0.014 * S, 1, 2.4);
    const rudderLower = makeMesh('rudder_blade_lower', rudderLowerGeo, matKeel);
    rudderLower.position.set(0, -0.36 * S, -0.08 * S);
    rudderPivot.add(rudderUpper, rudderLower);
    rudderUpperGeo.dispose();
    rudderLowerGeo.dispose();

    // Horizontal Stern Stabilizers (X pitch) + Endplates
    const sternPlanePivot = markNamedPart(mountPivotAtLocal('stern_plane_pivot', fuselagePivot, [0, L.hullY, L.sternPlaneZ], {
        role: 'control_surface', axes: ['x'], limitsDeg: { x: [-24, 24] }
    }));
    const endplateGeo = makeRoundedBox(0.045 * S, 0.28 * S, 0.34 * S, 0.012 * S, 1, 2.4);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const spGeo = makeLoftSurface(
            [[sgn * 0.14 * S, 0, 0], [sgn * 0.82 * S, 0, -0.10 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.095 * S, chord: 0.50 * S },
                { t: 1, profile: 'airfoil', thickness: 0.055 * S, chord: 0.28 * S }
            ],
            { tubularSeg: 6, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        sternPlanePivot.add(makeMesh(`stern_plane_${side}`, spGeo, matHull));
        spGeo.dispose();
        const endplate = makeMesh(`stern_endplate_${side}`, endplateGeo, matDeck);
        endplate.position.set(sgn * 0.83 * S, 0, -0.10 * S);
        sternPlanePivot.add(endplate);
    }
    endplateGeo.dispose();

    // Stealth Pump-Jet Shroud Ring + 4 Stator Struts
    const shroudGeo = makeLatheProfile([
        [L.rShroud - 0.032 * S, -0.16 * S],
        [L.rShroud + 0.022 * S, -0.14 * S],
        [L.rShroud + 0.032 * S, 0.02 * S],
        [L.rShroud + 0.012 * S, 0.18 * S],
        [L.rShroud - 0.028 * S, 0.16 * S],
        [L.rShroud - 0.042 * S, 0.0],
        [L.rShroud - 0.032 * S, -0.16 * S]
    ], lodSeg(24, 16));
    shroudGeo.rotateX(Math.PI * 0.5);
    const shroudMesh = markNamedPart(makeMesh('pump_jet_shroud', shroudGeo, matDeck));
    shroudMesh.position.set(0, L.hullY, L.propZ);
    fuselagePivot.add(shroudMesh);
    shroudGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const c = Math.cos(ang);
        const sn = Math.sin(ang);
        makeStrutBetween(
            `shroud_stator_${i + 1}`,
            [c * 0.11 * S, L.hullY + sn * 0.11 * S, L.propZ + 0.10 * S],
            [c * L.rShroud, L.hullY + sn * L.rShroud, L.propZ + 0.08 * S],
            0.024 * S, matSteel, { embed: 0.02 * S, parent: fuselagePivot }
        );
    }

    // 7-Blade Skewed Brass Propeller (centered at local [0, 0, 0] on propeller_pivot)
    const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', fuselagePivot, [0, L.hullY, L.propZ], {
        role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z' }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.16 * S], [0.055 * S, -0.12 * S], [0.095 * S, -0.02 * S],
        [0.105 * S, 0.10 * S], [0.085 * S, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(14, 10));
    hubGeo.rotateX(Math.PI * 0.5);
    propPivot.add(makeMesh('propeller_hub', hubGeo, matBrass));
    hubGeo.dispose();

    const bladePts = [
        [0, 0.05 * S], [0.06 * S, 0.12 * S], [0.095 * S, 0.22 * S],
        [0.055 * S, L.rProp], [-0.03 * S, L.rProp * 0.94], [-0.055 * S, 0.16 * S], [-0.025 * S, 0.05 * S]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.022 * S, 0.005 * S, { cornerRadius: 0.012 * S });
    for (let b = 0; b < 7; b++) {
        const ang = (b / 7) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`propeller_blade_${b + 1}`, bladeGeo, matBrass);
        blade.rotation.y = 0.52;
        bladeHolder.add(blade);
        propPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // 5. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, [0, L.sailTopY - 0.12 * S, L.sailZ + L.sailChord * 0.12], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', fuselagePivot, [L.siloX, L.deckTopY + 0.08 * S, firstSiloZ], [-Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('thruster_fx', propPivot, [0, 0, -0.18 * S], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });

    addAutoCollider(hullMesh, { name: 'col_sub_hull', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addAutoCollider(sailMesh, { name: 'col_sub_sail', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_sub_stern', type: 'box', parentNode: fuselagePivot,
        center: [0, L.hullY, L.sternFinZ - 0.06 * S],
        halfExtents: [0.86 * S, 0.72 * S, 0.42 * S],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            envelopeLength: Number(L.length.toFixed(4)),
            beamWidth: Number((L.hullBeamHalf * 2).toFixed(4)),
            propRadius: Number(L.rProp.toFixed(4))
        }
    });
}