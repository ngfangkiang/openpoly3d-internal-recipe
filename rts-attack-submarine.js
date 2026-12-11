// Asset: rts_attack_submarine | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Hero RTS attack submarine with hydro-lofted hull, articulated sail masts, VLS silos, and 5-blade shrouded prop.
// Rig: wheeled_vehicle (fuselage_pivot single-root kinematic hierarchy, zeroed rest pose, +Z forward, +Y up).

export const meta = {
    id: 'rts_attack_submarine',
    name: 'RTS Attack Submarine',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'combat_unit', 'articulatable_periscope', 'torpedo_launcher'],
    sceneTags: ['rts', 'submarine', 'naval', 'military', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'deep_navy', 'arctic_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.2, step: 0.2 },
        hasMissileSilos: { type: 'boolean', group: 'structure', default: true },
        periscopeDeploy: { type: 'number', group: 'state', default: 0.5, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Missile Sub',
            values: { colorway: 'tactical_slate', accentColor: '', hullLength: 5.4, hasMissileSilos: true, periscopeDeploy: 0.5, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Hunter-Killer Compact',
            values: { colorway: 'deep_navy', accentColor: '#FF9E2C', hullLength: 4.8, hasMissileSilos: false, periscopeDeploy: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Ballistic Dreadnought',
            values: { colorway: 'tactical_slate', accentColor: '', hullLength: 6.2, hasMissileSilos: true, periscopeDeploy: 1.0, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Sonar Ops',
            values: { colorway: 'arctic_stealth', accentColor: '#00E5FF', hullLength: 5.4, hasMissileSilos: true, periscopeDeploy: 1.0, nightMode: true, scale: 0.95 }
        },
        alt_silhouette: {
            label: 'Recon Fast-Attack',
            values: { colorway: 'deep_navy', accentColor: '#C93B4B', hullLength: 5.6, hasMissileSilos: false, periscopeDeploy: 0.75, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rts_naval_destroyer', 'rts_naval_shipyard', 'rts_sea_mine', 'rts_torpedo_salvo'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'deep_navy', 'arctic_stealth'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.2, 5.4);
    const hasMissileSilos = options.hasMissileSilos !== undefined ? Boolean(options.hasMissileSilos) : true;
    const periscopeDeploy = clamp(options.periscopeDeploy, 0.0, 1.0, 0.5);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasMissileSilos, periscopeDeploy, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        tactical_slate: {
            hull: '#46505C',
            belly: '#2B3139',
            deck: '#353D47',
            accent: '#E69F2B',
            brass: '#D4A24C',
            steel: '#9AA6B4',
            emissive: '#00E5FF',
            hullNum: 'SSN-07'
        },
        deep_navy: {
            hull: '#2E435B',
            belly: '#1E2A38',
            deck: '#263649',
            accent: '#D9434F',
            brass: '#D4A24C',
            steel: '#A9B6C4',
            emissive: '#FF9E2C',
            hullNum: 'SS-42'
        },
        arctic_stealth: {
            hull: '#C9D3DC',
            belly: '#343D48',
            deck: '#5C6773',
            accent: '#2F6FD6',
            brass: '#C8A45D',
            steel: '#B8C4D0',
            emissive: '#00E5FF',
            hullNum: 'ARC-19'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const accentHex = resolveHex(accentColor, pal.accent);
    const emissiveHex = resolveHex(accentColor, pal.emissive);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        rHull: 0.62 * S,
        hullCenterY: 0.72 * S,
        keelH: 0.14 * S,
        deckTopY: 1.32 * S,
        deckHalfW: 0.42 * S,
        sailZ: hullLength * 0.14 * S,
        sailBaseY: 1.24 * S,
        sailH: 0.86 * S,
        sailChord: 1.38 * S,
        sailHalfW: 0.25 * S,
        rProp: 0.34 * S,
        propZ: -hullLength * 0.5 * S - 0.08 * S,
        periscopeSlideMax: 0.54 * S,
        radarSlideMax: 0.42 * S,
        vlsCenterZ: -hullLength * 0.16 * S,
        vlsLength: 1.22 * S,
        vlsWidth: 0.64 * S,
        hasMissileSilos
    });

    const matHull = makeMat('mat_sub_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.48,
        metalness: 0.16,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matBelly = makeMat('mat_sub_belly', 'secondary_trim', {
        color: pal.belly,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matDeck = makeMat('mat_sub_deck', 'secondary_trim', {
        color: pal.deck,
        roughness: 0.74,
        metalness: 0.08,
        microKind: 'panel_lines'
    });
    const matAccent = makeMat('mat_sub_accent', 'cloth_accent', {
        color: accentHex,
        roughness: 0.36,
        metalness: 0.12
    });
    const matSteel = makeMat('mat_sub_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_sub_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matDarkIron = makeMat('mat_sub_iron', 'metal_hardware', {
        color: '#2B313A',
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_sub_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.58,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matEmissive = makeMat('mat_sub_emissive', 'emissive_core', {
        color: emissiveHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: emissiveHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: emissiveHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: emissiveHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matNavPort = makeMat('mat_sub_nav_port', 'emissive_core', {
        color: '#FF3B4E',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF3B4E',
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF3B4E',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B4E',
        nightEmissiveIntensity: 1.45,
        nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_sub_nav_stbd', 'emissive_core', {
        color: '#2EE676',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#2EE676',
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#2EE676',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE676',
        nightEmissiveIntensity: 1.45,
        nightUseAccent: false
    });

    const decalSailMat = makeCanvasDecal('decal_sail_marking', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.06, h * 0.12, w * 0.88, h * 0.12);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.hullNum, w * 0.5, h * 0.56, w * 0.84);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.14, h * 0.80, w * 0.72, h * 0.07);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.08 });

    const decalDeckMat = makeCanvasDecal('decal_deck_roundel', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 110px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('H', cx, cy + 4, w * 0.46);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.55, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const ax = rHex(applied.accentColor, p.accent);
        const ex = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_sub_hull) matByName.mat_sub_hull.color.set(p.hull);
        if (matByName.mat_sub_belly) matByName.mat_sub_belly.color.set(p.belly);
        if (matByName.mat_sub_deck) matByName.mat_sub_deck.color.set(p.deck);
        if (matByName.mat_sub_accent) matByName.mat_sub_accent.color.set(ax);
        if (matByName.mat_sub_steel) matByName.mat_sub_steel.color.set(p.steel);
        if (matByName.mat_sub_emissive) {
            matByName.mat_sub_emissive.color.set(ex);
            setDayEmissive(matByName.mat_sub_emissive, ex, 0.35);
            setNightEmissive(matByName.mat_sub_emissive, ex, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const hullPts = [
        [0, L.hullCenterY, -L.halfL],
        [0, L.hullCenterY, -L.halfL * 0.72],
        [0, L.hullCenterY, -L.halfL * 0.32],
        [0, L.hullCenterY, 0],
        [0, L.hullCenterY, L.halfL * 0.42],
        [0, L.hullCenterY, L.halfL * 0.78],
        [0, L.hullCenterY, L.halfL * 0.96]
    ];
    const hullStations = [
        { t: 0.00, profile: 'circle', scaleX: L.rHull * 0.24, scaleY: L.rHull * 0.24 },
        { t: 0.16, profile: 'circle', scaleX: L.rHull * 0.62, scaleY: L.rHull * 0.58 },
        { t: 0.36, profile: 'circle', scaleX: L.rHull * 0.96, scaleY: L.rHull * 0.90 },
        { t: 0.54, profile: 'circle', scaleX: L.rHull * 1.04, scaleY: L.rHull * 0.96 },
        { t: 0.76, profile: 'circle', scaleX: L.rHull * 0.98, scaleY: L.rHull * 0.92 },
        { t: 0.92, profile: 'circle', scaleX: L.rHull * 0.68, scaleY: L.rHull * 0.66 },
        { t: 1.00, profile: 'circle', scaleX: L.rHull * 0.26, scaleY: L.rHull * 0.26 }
    ];
    const hullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: lodSeg(28, 16),
        radialSeg: lodSeg(20, 12),
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('hull_main', hullGeo, matHull));
    fuselagePivot.add(hullMesh);
    hullGeo.dispose();

    const deckPts = [
        [0, L.hullCenterY + L.rHull * 0.52, -L.halfL * 0.68],
        [0, L.hullCenterY + L.rHull * 0.78, -L.halfL * 0.30],
        [0, L.hullCenterY + L.rHull * 0.80, L.halfL * 0.36],
        [0, L.hullCenterY + L.rHull * 0.62, L.halfL * 0.74]
    ];
    const deckStations = [
        { t: 0.00, profile: 'd_trim', scaleX: 0.10 * S, scaleY: L.deckHalfW * 0.45 },
        { t: 0.24, profile: 'd_trim', scaleX: 0.22 * S, scaleY: L.deckHalfW * 0.96 },
        { t: 0.76, profile: 'd_trim', scaleX: 0.23 * S, scaleY: L.deckHalfW * 1.00 },
        { t: 1.00, profile: 'd_trim', scaleX: 0.11 * S, scaleY: L.deckHalfW * 0.50 }
    ];
    const deckGeo = makeLoftSurface(deckPts, deckStations, {
        tubularSeg: lodSeg(20, 12),
        radialSeg: lodSeg(14, 10),
        normalHint: [0, 1, 0],
        binormalHint: [1, 0, 0]
    });
    const deckMesh = markNamedPart(makeMesh('hull_dorsal_casing', deckGeo, matDeck));
    fuselagePivot.add(deckMesh);
    deckGeo.dispose();

    const stripeMesh = makeMesh('hull_faction_stripe', makeRoundedBox(L.deckHalfW * 0.62, 0.03 * S, L.length * 0.52, 0.008 * S, 2, 2.5), matAccent);
    stripeMesh.position.set(0, L.deckTopY + 0.03 * S, 0.04 * S);
    fuselagePivot.add(stripeMesh);

    const keelCore = makeMesh('hull_keel_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, L.length * 0.58, 0.03 * S, 2, 2.5)), matBelly);
    keelCore.position.set(0, L.keelH * 0.82, 0);
    fuselagePivot.add(keelCore);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skid = makeMesh(`hull_bilge_skid_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, L.length * 0.48, 0.025 * S, 2, 2.5)), matBelly);
        skid.position.set(sgn * 0.34 * S, 0.12 * S, 0.04 * S);
        skid.rotation.z = sgn * 0.22;
        fuselagePivot.add(skid);
        makeStrutBetween(`skid_brace_f_${tag}`, [sgn * 0.32 * S, 0.14 * S, L.halfL * 0.34], [sgn * 0.24 * S, 0.34 * S, L.halfL * 0.30], 0.035 * S, matDarkIron, { parent: fuselagePivot });
        makeStrutBetween(`skid_brace_r_${tag}`, [sgn * 0.32 * S, 0.14 * S, -L.halfL * 0.28], [sgn * 0.24 * S, 0.34 * S, -L.halfL * 0.24], 0.035 * S, matDarkIron, { parent: fuselagePivot });
    }

    const sonarGeo = makeLatheProfile([
        [0, 0],
        [0.41 * S, 0],
        [0.42 * S, 0.08 * S],
        [0.37 * S, 0.22 * S],
        [0.24 * S, 0.34 * S],
        [0.10 * S, 0.40 * S],
        [0, 0.42 * S]
    ], lodSeg(18, 12));
    sonarGeo.rotateX(Math.PI * 0.5);
    const sonarDome = markNamedPart(makeMesh('bow_sonar_dome', sonarGeo, matBelly));
    sonarDome.position.set(0, L.hullCenterY, L.halfL * 0.84);
    fuselagePivot.add(sonarDome);
    sonarGeo.dispose();

    const sonarRingGeo = new THREE.TorusGeometry(0.41 * S, 0.026 * S, 8, lodSeg(18, 12));
    const sonarRing = makeMesh('bow_sonar_collar', sonarRingGeo, matSteel);
    sonarRing.position.set(0, L.hullCenterY, L.halfL * 0.85);
    fuselagePivot.add(sonarRing);
    sonarRingGeo.dispose();

    const bowLampBezel = makeMesh('bow_lamp_bezel', makeRecessedPanel(0.24 * S, 0.12 * S, 0.08 * S, 0.02 * S, 0.03 * S, 0.008 * S), matDarkIron);
    bowLampBezel.position.set(0, L.hullCenterY + 0.32 * S, L.halfL * 0.80);
    bowLampBezel.rotation.x = -0.34;
    const bowLampLens = makeMesh('bow_lamp_lens', makeRoundedBox(0.17 * S, 0.065 * S, 0.024 * S, 0.008 * S, 1, 2.6), matEmissive, false);
    bowLampLens.position.set(0, L.hullCenterY + 0.33 * S, L.halfL * 0.815);
    bowLampLens.rotation.x = -0.34;
    fuselagePivot.add(bowLampBezel, bowLampLens);

    const torpedoRingGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.14 * S],
        [0.075 * S, 0.14 * S],
        [0.075 * S, 0.04 * S],
        [0, 0.04 * S]
    ], 12);
    torpedoRingGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tube = makeMesh(`torpedo_tube_${tag}`, torpedoRingGeo, matBrass);
        tube.position.set(sgn * 0.25 * S, L.hullCenterY - 0.06 * S, L.halfL * 0.80);
        const cap = makeMesh(`torpedo_cap_${tag}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.03 * S, 0.02 * S, 1, 2.4), matDarkIron);
        cap.position.set(sgn * 0.25 * S, L.hullCenterY - 0.06 * S, L.halfL * 0.84);
        fuselagePivot.add(tube, cap);
    }
    torpedoRingGeo.dispose();

    const ribRingGeo = new THREE.TorusGeometry(L.rHull * 0.99, 0.022 * S, 6, lodSeg(20, 14));
    for (const [idx, zFrac] of [[-0.42], [0.02], [0.46]].entries()) {
        const rib = makeMesh(`hull_rib_band_${idx + 1}`, ribRingGeo, matDarkIron);
        rib.position.set(0, L.hullCenterY, L.halfL * zFrac[0]);
        rib.scale.set(1.02, 0.94, 1.0);
        fuselagePivot.add(rib);
    }
    ribRingGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const upAxis = sgn > 0 ? '+x' : '-x';
        for (const [idx, zPos] of [[L.halfL * 0.28], [-L.halfL * 0.24]].entries()) {
            const vent = makeMesh(`flood_vent_${tag}_${idx + 1}`, makeRecessedPanel(0.06 * S, 0.18 * S, 0.68 * S, 0.025 * S, 0.032 * S, 0.008 * S, { upAxis }), matBelly);
            vent.position.set(sgn * (L.rHull * 0.98), L.hullCenterY + 0.06 * S, zPos[0]);
            fuselagePivot.add(vent);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const dpPivot = markNamedPart(mountPivotAtLocal(`dive_plane_${side}_pivot`, fuselagePivot, [sgn * (L.rHull * 0.84), L.hullCenterY + 0.02 * S, L.halfL * 0.56], {
            role: 'control_surface',
            axes: ['x'],
            limitsDeg: { x: [-28, 28] }
        }));
        const dpPts = [
            [0, 0, 0],
            [sgn * 0.26 * S, 0, -0.04 * S],
            [sgn * 0.52 * S, 0, -0.10 * S]
        ];
        const dpGeo = makeLoftSurface(dpPts, [
            { t: 0, profile: 'airfoil', thickness: 0.075 * S, chord: 0.36 * S },
            { t: 0.6, profile: 'airfoil', thickness: 0.060 * S, chord: 0.30 * S },
            { t: 1, profile: 'airfoil', thickness: 0.038 * S, chord: 0.20 * S }
        ], { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        const dpBlade = makeMesh(`dive_plane_blade_${side}`, dpGeo, matDeck);
        const dpHub = makeMesh(`dive_plane_hub_${side}`, makeRoundedBox(0.10 * S, 0.12 * S, 0.24 * S, 0.025 * S, 2, 2.5), matSteel);
        dpPivot.add(dpBlade, dpHub);
        dpGeo.dispose();
    }

    const sailPts = [
        [0, L.sailBaseY - 0.10 * S, L.sailZ],
        [0, L.sailBaseY + L.sailH * 0.45, L.sailZ - 0.04 * S],
        [0, L.sailBaseY + L.sailH, L.sailZ - 0.09 * S]
    ];
    const sailGeo = makeLoftSurface(sailPts, [
        { t: 0, profile: 'airfoil', thickness: L.sailHalfW * 2.15, chord: L.sailChord * 1.06 },
        { t: 0.5, profile: 'airfoil', thickness: L.sailHalfW * 1.92, chord: L.sailChord * 0.94 },
        { t: 1, profile: 'airfoil', thickness: L.sailHalfW * 1.62, chord: L.sailChord * 0.80 }
    ], { tubularSeg: 10, radialSeg: lodSeg(18, 12), normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    const sailMesh = markNamedPart(makeMesh('conning_sail', sailGeo, matHull));
    fuselagePivot.add(sailMesh);
    sailGeo.dispose();

    const sailTopY = L.sailBaseY + L.sailH;
    const sailCoaming = makeMesh('sail_bridge_coaming', bakeConvexEdgeHighlight(makeRoundedBox(L.sailHalfW * 1.56, 0.12 * S, L.sailChord * 0.72, 0.025 * S, 2, 2.5)), matDeck);
    sailCoaming.position.set(0, sailTopY + 0.01 * S, L.sailZ - 0.09 * S);
    const sailBrow = makeMesh('sail_brow_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.sailHalfW * 1.62, 0.055 * S, 0.26 * S, 0.014 * S, 2, 2.5)), matAccent);
    sailBrow.position.set(0, sailTopY - 0.10 * S, L.sailZ + L.sailChord * 0.28);
    const sailWinFrame = makeMesh('sail_window_frame', makeRecessedPanel(L.sailHalfW * 1.24, 0.18 * S, 0.10 * S, 0.022 * S, 0.04 * S, 0.008 * S), matDarkIron);
    sailWinFrame.position.set(0, sailTopY - 0.22 * S, L.sailZ + L.sailChord * 0.32);
    const sailWinGlass = makeMesh('sail_window_glass', makeRoundedBox(L.sailHalfW * 1.04, 0.11 * S, 0.024 * S, 0.008 * S, 1, 2.6), matGlass, false);
    sailWinGlass.position.set(0, sailTopY - 0.22 * S, L.sailZ + L.sailChord * 0.355);
    const sailWinGlow = makeMesh('sail_bridge_glow', makeRoundedBox(L.sailHalfW * 0.92, 0.08 * S, 0.02 * S, 0.006 * S, 1, 2.6), matEmissive, false);
    sailWinGlow.position.set(0, sailTopY - 0.22 * S, L.sailZ + L.sailChord * 0.33);
    fuselagePivot.add(sailCoaming, sailBrow, sailWinFrame, sailWinGlass, sailWinGlow);

    const hatchGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.15 * S, 0.05 * S],
        [0.12 * S, 0.07 * S],
        [0, 0.07 * S]
    ], 12);
    const sailHatch = makeMesh('sail_access_hatch', hatchGeo, matSteel);
    sailHatch.position.set(0, sailTopY + 0.055 * S, L.sailZ + 0.06 * S);
    const hatchWheelGeo = new THREE.TorusGeometry(0.065 * S, 0.012 * S, 6, 12);
    hatchWheelGeo.rotateX(Math.PI * 0.5);
    const hatchWheel = makeMesh('sail_hatch_wheel', hatchWheelGeo, matBrass);
    hatchWheel.position.set(0, sailTopY + 0.135 * S, L.sailZ + 0.06 * S);
    fuselagePivot.add(sailHatch, hatchWheel);
    hatchGeo.dispose();
    hatchWheelGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const spPts = [
            [sgn * (L.sailHalfW * 0.72), L.sailBaseY + L.sailH * 0.56, L.sailZ + 0.08 * S],
            [sgn * (L.sailHalfW + 0.44 * S), L.sailBaseY + L.sailH * 0.56, L.sailZ + 0.01 * S]
        ];
        const spGeo = makeLoftSurface(spPts, [
            { t: 0, profile: 'airfoil', thickness: 0.065 * S, chord: 0.32 * S },
            { t: 1, profile: 'airfoil', thickness: 0.036 * S, chord: 0.19 * S }
        ], { tubularSeg: 6, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        const spMesh = makeMesh(`sail_fairwater_${side}`, spGeo, matDeck);
        const navBox = makeMesh(`nav_housing_${side}`, makeRoundedBox(0.07 * S, 0.07 * S, 0.11 * S, 0.012 * S, 1, 2.5), matDarkIron);
        navBox.position.set(sgn * (L.sailHalfW * 0.88), sailTopY - 0.14 * S, L.sailZ + 0.16 * S);
        const navBulb = makeMesh(`nav_light_${side}`, makeRoundedBox(0.035 * S, 0.04 * S, 0.045 * S, 0.01 * S, 1, 2.6), side === 'l' ? matNavPort : matNavStbd, false);
        navBulb.position.set(sgn * (L.sailHalfW * 0.94), sailTopY - 0.14 * S, L.sailZ + 0.21 * S);
        fuselagePivot.add(spMesh, navBox, navBulb);
        spGeo.dispose();
    }

    const periscopePivot = markNamedPart(mountPivotAtLocal('periscope_pivot', fuselagePivot, [-0.08 * S, sailTopY - 0.06 * S, L.sailZ - 0.04 * S], {
        role: 'mast_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.periscopeSlideMax] },
        defaultOpenRatio: periscopeDeploy
    }));
    const periscopeOff = makeOffsetGroup(periscopePivot, 'periscope_offset', { pos: [0, periscopeDeploy * L.periscopeSlideMax, 0] });
    const periTubeGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.038 * S, 0.56 * S], [0, 0.56 * S]], 10);
    const periTube = makeMesh('periscope_tube', periTubeGeo, matSteel);
    const periHead = makeMesh('periscope_head', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.18 * S, 0.025 * S, 2, 2.5)), matDarkIron);
    periHead.position.set(0, 0.58 * S, 0.03 * S);
    const periLens = makeMesh('periscope_lens', makeRoundedBox(0.07 * S, 0.07 * S, 0.03 * S, 0.012 * S, 1, 2.6), matEmissive, false);
    periLens.position.set(0, 0.58 * S, 0.12 * S);
    periscopeOff.add(periTube, periHead, periLens);
    periTubeGeo.dispose();

    const radarMastPivot = markNamedPart(mountPivotAtLocal('radar_mast_pivot', fuselagePivot, [0.09 * S, sailTopY - 0.06 * S, L.sailZ - 0.26 * S], {
        role: 'mast_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.radarSlideMax] },
        defaultOpenRatio: periscopeDeploy
    }));
    const radarMastOff = makeOffsetGroup(radarMastPivot, 'radar_mast_offset', { pos: [0, periscopeDeploy * L.radarSlideMax, 0] });
    const radarTubeGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.032 * S, 0.44 * S], [0, 0.44 * S]], 10);
    const radarTube = makeMesh('radar_mast_tube', radarTubeGeo, matDarkIron);
    radarMastOff.add(radarTube);
    radarTubeGeo.dispose();

    const radarDishPivot = markNamedPart(mountPivotAtLocal('radar_dish_pivot', radarMastOff, [0, 0.46 * S, 0], {
        role: 'rotor_spin',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarHub = makeMesh('radar_hub', makeRoundedBox(0.09 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.5), matSteel);
    const radarBar = makeMesh('radar_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.055 * S, 0.08 * S, 0.014 * S, 2, 2.5)), matAccent);
    radarBar.position.set(0, 0.04 * S, 0);
    const radarTipL = makeMesh('radar_tip_l', makeRoundedBox(0.04 * S, 0.08 * S, 0.09 * S, 0.01 * S, 1, 2.4), matDarkIron);
    radarTipL.position.set(0.22 * S, 0.04 * S, 0);
    const radarTipR = makeMesh('radar_tip_r', makeRoundedBox(0.04 * S, 0.08 * S, 0.09 * S, 0.01 * S, 1, 2.4), matDarkIron);
    radarTipR.position.set(-0.22 * S, 0.04 * S, 0);
    radarDishPivot.add(radarHub, radarBar, radarTipL, radarTipR);

    const whipBase = makeMesh('comms_whip_base', makeRoundedBox(0.06 * S, 0.08 * S, 0.06 * S, 0.012 * S, 1, 2.4), matDarkIron);
    whipBase.position.set(L.sailHalfW * 0.70, sailTopY + 0.04 * S, L.sailZ - L.sailChord * 0.34);
    fuselagePivot.add(whipBase);
    makeStrutBetween('comms_whip_rod', [L.sailHalfW * 0.70, sailTopY + 0.06 * S, L.sailZ - L.sailChord * 0.34], [L.sailHalfW * 0.78, sailTopY + 0.74 * S, L.sailZ - L.sailChord * 0.42], [0.014 * S, 0.006 * S], matSteel, { parent: fuselagePivot });

    const buoyGeo = new THREE.TorusGeometry(0.11 * S, 0.032 * S, 8, 14);
    buoyGeo.rotateY(Math.PI * 0.5);
    const rescueBuoy = makeMesh('rescue_buoy_ring', buoyGeo, matAccent);
    rescueBuoy.position.set(-(L.sailHalfW * 0.90), L.sailBaseY + L.sailH * 0.34, L.sailZ - 0.16 * S);
    const buoyClamp = makeMesh('rescue_buoy_clamp', makeRoundedBox(0.05 * S, 0.06 * S, 0.06 * S, 0.01 * S, 1, 2.4), matSteel);
    buoyClamp.position.set(-(L.sailHalfW * 0.82), L.sailBaseY + L.sailH * 0.34, L.sailZ - 0.16 * S);
    fuselagePivot.add(rescueBuoy, buoyClamp);
    buoyGeo.dispose();

    const beaconMesh = makeMesh('sail_aft_beacon', makeRoundedBox(0.065 * S, 0.075 * S, 0.065 * S, 0.016 * S, 1, 2.6), matEmissive, false);
    beaconMesh.position.set(0, sailTopY + 0.09 * S, L.sailZ - L.sailChord * 0.34);
    fuselagePivot.add(beaconMesh);

    if (L.hasMissileSilos) {
        const vlsPlinth = markNamedPart(makeMesh('vls_deck_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.vlsWidth, 0.16 * S, L.vlsLength, 0.035 * S, 2, 2.5)), matHull));
        vlsPlinth.position.set(0, L.deckTopY + 0.03 * S, L.vlsCenterZ);
        fuselagePivot.add(vlsPlinth);

        const lidOpenAngle = periscopeDeploy > 0.65 ? 0.65 : 0.0;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bay = makeMesh(`vls_silo_bay_${side}`, makeRecessedPanel(L.vlsWidth * 0.42, 0.08 * S, L.vlsLength * 0.86, 0.03 * S, 0.05 * S, 0.008 * S, { upAxis: '+y' }), matDarkIron);
            bay.position.set(sgn * L.vlsWidth * 0.23, L.deckTopY + 0.10 * S, L.vlsCenterZ);
            fuselagePivot.add(bay);

            const lidPivot = markNamedPart(mountPivotAtLocal(`vls_lid_${side}_pivot`, fuselagePivot, [sgn * L.vlsWidth * 0.44, L.deckTopY + 0.135 * S, L.vlsCenterZ], {
                role: 'hatch_hinge',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-110, 0] } : { z: [0, 110] }
            }));
            const lidOff = makeOffsetGroup(lidPivot, `vls_lid_${side}_offset`, { rot: [0, 0, -sgn * lidOpenAngle] });
            const lidPlate = makeMesh(`vls_lid_plate_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.vlsWidth * 0.40, 0.042 * S, L.vlsLength * 0.84, 0.012 * S, 2, 2.5)), matDeck);
            lidPlate.position.set(-sgn * L.vlsWidth * 0.21, 0.02 * S, 0);
            const lidTrim = makeMesh(`vls_lid_stripe_${side}`, makeRoundedBox(L.vlsWidth * 0.12, 0.024 * S, L.vlsLength * 0.72, 0.006 * S, 1, 2.5), matAccent);
            lidTrim.position.set(-sgn * L.vlsWidth * 0.21, 0.042 * S, 0);
            lidOff.add(lidPlate, lidTrim);
        }
    } else {
        const escapeGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.20 * S, 0.11 * S], [0.16 * S, 0.14 * S], [0, 0.14 * S]], 14);
        const escapeTrunk = markNamedPart(makeMesh('escape_trunk_hatch', escapeGeo, matSteel));
        escapeTrunk.position.set(0, L.deckTopY + 0.02 * S, L.vlsCenterZ + 0.18 * S);
        const towFairing = makeMesh('tow_array_fairing', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.12 * S, 0.92 * S, 0.03 * S, 2, 2.5)), matDeck);
        towFairing.position.set(0, L.deckTopY + 0.03 * S, L.vlsCenterZ - 0.34 * S);
        const cleatL = makeMesh('deck_cleat_l', makeRoundedBox(0.06 * S, 0.05 * S, 0.16 * S, 0.012 * S, 1, 2.4), matDarkIron);
        cleatL.position.set(0.24 * S, L.deckTopY + 0.04 * S, L.vlsCenterZ + 0.12 * S);
        const cleatR = makeMesh('deck_cleat_r', makeRoundedBox(0.06 * S, 0.05 * S, 0.16 * S, 0.012 * S, 1, 2.4), matDarkIron);
        cleatR.position.set(-0.24 * S, L.deckTopY + 0.04 * S, L.vlsCenterZ + 0.12 * S);
        fuselagePivot.add(escapeTrunk, towFairing, cleatL, cleatR);
        escapeGeo.dispose();
    }

    const finZ = -L.halfL * 0.78;
    const topFinGeo = makeLoftSurface([
        [0, L.hullCenterY + 0.16 * S, finZ],
        [0, L.hullCenterY + 0.72 * S, finZ - 0.14 * S]
    ], [
        { t: 0, profile: 'airfoil', thickness: 0.08 * S, chord: 0.56 * S },
        { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.30 * S }
    ], { tubularSeg: 6, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const topFin = markNamedPart(makeMesh('stern_fin_top', topFinGeo, matDeck));
    const botFinGeo = makeLoftSurface([
        [0, L.hullCenterY - 0.14 * S, finZ],
        [0, L.hullCenterY - 0.56 * S, finZ - 0.10 * S]
    ], [
        { t: 0, profile: 'airfoil', thickness: 0.08 * S, chord: 0.50 * S },
        { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.28 * S }
    ], { tubularSeg: 6, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const botFin = makeMesh('stern_fin_bot', botFinGeo, matBelly);
    fuselagePivot.add(topFin, botFin);
    topFinGeo.dispose();
    botFinGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.hullCenterY + 0.42 * S, finZ - 0.26 * S], {
        role: 'rudder_yaw',
        axes: ['y'],
        limitsDeg: { y: [-28, 28] }
    }));
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.52 * S, 0.22 * S, 0.012 * S, 2, 2.5)), matAccent);
    rudderBlade.position.set(0, 0, -0.09 * S);
    rudderPivot.add(rudderBlade);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPlaneGeo = makeLoftSurface([
            [sgn * 0.14 * S, L.hullCenterY, finZ],
            [sgn * 0.72 * S, L.hullCenterY, finZ - 0.12 * S]
        ], [
            { t: 0, profile: 'airfoil', thickness: 0.075 * S, chord: 0.46 * S },
            { t: 1, profile: 'airfoil', thickness: 0.04 * S, chord: 0.24 * S }
        ], { tubularSeg: 6, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        const stPlane = makeMesh(`stern_plane_${side}`, stPlaneGeo, matDeck);
        fuselagePivot.add(stPlane);
        stPlaneGeo.dispose();
    }

    const shroudGeo = makeLatheProfile([
        [L.rProp * 0.96, -0.11 * S],
        [L.rProp * 1.12, -0.09 * S],
        [L.rProp * 1.15, 0.0],
        [L.rProp * 1.12, 0.09 * S],
        [L.rProp * 0.96, 0.11 * S],
        [L.rProp * 0.96, -0.11 * S]
    ], lodSeg(20, 14));
    shroudGeo.rotateX(Math.PI * 0.5);
    const propShroud = markNamedPart(makeMesh('prop_shroud_ring', shroudGeo, matDarkIron));
    propShroud.position.set(0, L.hullCenterY, L.propZ);
    fuselagePivot.add(propShroud);
    shroudGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const sx = Math.cos(ang) * L.rProp * 1.02;
        const sy = Math.sin(ang) * L.rProp * 1.02;
        makeStrutBetween(
            `prop_stator_${i + 1}`,
            [Math.cos(ang) * 0.12 * S, L.hullCenterY + Math.sin(ang) * 0.12 * S, L.propZ + 0.09 * S],
            [sx, L.hullCenterY + sy, L.propZ + 0.03 * S],
            0.022 * S,
            matSteel,
            { parent: fuselagePivot }
        );
    }

    const propellerPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', fuselagePivot, [0, L.hullCenterY, L.propZ], {
        role: 'rotor_spin',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 120, spinAxis: 'z' }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.16 * S],
        [0.045 * S, -0.12 * S],
        [0.095 * S, -0.02 * S],
        [0.105 * S, 0.09 * S],
        [0, 0.10 * S]
    ], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    const propHub = makeMesh('prop_hub_cone', hubGeo, matBrass);
    propellerPivot.add(propHub);
    hubGeo.dispose();

    const bladeProfile = [
        [0, 0],
        [0.065 * S, 0.07 * S],
        [0.085 * S, 0.21 * S],
        [0.040 * S, L.rProp * 0.88],
        [-0.032 * S, L.rProp * 0.86],
        [-0.062 * S, 0.19 * S],
        [-0.035 * S, 0.06 * S]
    ];
    const bladeGeo = makeBeveledExtrude(bladeProfile, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
    for (let i = 0; i < 5; i++) {
        const bGroup = makeOffsetGroup(propellerPivot, `prop_blade_mount_${i + 1}`, { rot: [0, 0, (i / 5) * Math.PI * 2] });
        const blade = makeMesh(`prop_blade_${i + 1}`, bladeGeo, matBrass);
        blade.rotation.y = 0.48;
        bGroup.add(blade);
    }
    bladeGeo.dispose();

    mountSurfaceDecal('decal_sail_l', sailMesh, decalSailMat, [0.56 * S, 0.28 * S], {
        face: '+x',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        offsetUV: [0, 0.04 * S],
        parent: fuselagePivot
    });
    mountSurfaceDecal('decal_sail_r', sailMesh, decalSailMat, [0.56 * S, 0.28 * S], {
        face: '-x',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        offsetUV: [0, 0.04 * S],
        parent: fuselagePivot
    });
    mountSurfaceDecal('decal_deck_helipad', deckMesh, decalDeckMat, [0.44 * S, 0.44 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        offsetUV: [0, L.halfL * 0.42],
        parent: fuselagePivot
    });

    addSocket('driver_seat', fuselagePivot, [0, L.sailBaseY + L.sailH * 0.45, L.sailZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', fuselagePivot, [0, L.hullCenterY - 0.06 * S, L.halfL * 0.96], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx', propellerPivot, [0, 0, -0.18 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(hullMesh, { name: 'col_sub_hull', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addAutoCollider(sailMesh, { name: 'col_sub_sail', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });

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
            envelopeLength: Number(L.length.toFixed(4)),
            cabinClearance: Number(L.sailH.toFixed(4)),
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.length * 0.62).toFixed(4))
        }
    });
}