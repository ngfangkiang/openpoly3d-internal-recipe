// Asset: rts_cruiser_ship | Pack: space_pack | OpenPoly3D V1.0 Recipe
// RTS Heavy Space Cruiser: wedge-prow lofted hull, elevated twin-railgun turret, articulated hangar bay, twin ion nacelles & asymmetric comms mast.
// Single-root wheeled_vehicle rig (fuselage_pivot) with 512px hull registry decals, bridge viewport & 4 stern thruster sockets.

export const meta = {
    id: 'rts_cruiser_ship',
    name: 'RTS Heavy Cruiser Ship',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_aim', 'openable_hangar'],
    sceneTags: ['rts', 'cruiser', 'spaceship', 'battlecruiser', 'scifi', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_fleet', options: ['terran_fleet', 'crimson_armada', 'obsidian_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.4, max: 7.4, step: 0.5 },
        hasBroadsidePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terran Heavy Cruiser', values: { colorway: 'terran_fleet', accentColor: '', hullLength: 6.4, hasBroadsidePods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Escort Frigate', values: { colorway: 'crimson_armada', accentColor: '', hullLength: 5.4, hasBroadsidePods: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Flagship Hangar Open', values: { colorway: 'terran_fleet', accentColor: '#FF9E2C', hullLength: 7.4, hasBroadsidePods: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Obsidian Night Patrol', values: { colorway: 'obsidian_vanguard', accentColor: '#00E5FF', hullLength: 6.4, hasBroadsidePods: true, openAmount: 0.2, nightMode: true, scale: 1.04 } },
        alt_silhouette: { label: 'Crimson Raider Open', values: { colorway: 'crimson_armada', accentColor: '#FF3B6B', hullLength: 5.9, hasBroadsidePods: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_interceptor_fighter', 'rts_orbital_shipyard', 'rts_plasma_turret', 'rts_resource_harvester'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, buildElevatedTurret,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_fleet', 'crimson_armada', 'obsidian_vanguard'], 'terran_fleet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.4, 7.4, 6.4);
    const hasBroadsidePods = options.hasBroadsidePods !== undefined ? Boolean(options.hasBroadsidePods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasBroadsidePods, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terran_fleet: { hull: '#D8E2EC', trim: '#2F6FD6', dark: '#363E4A', metal: '#98A4B2', brass: '#D4A24C', glow: '#00E5FF', stripe: '#2F6FD6' },
        crimson_armada: { hull: '#C93B4B', trim: '#E8ECF2', dark: '#2A2F38', metal: '#A6B0BC', brass: '#D4A24C', glow: '#FF9E2C', stripe: '#FFF6E5' },
        obsidian_vanguard: { hull: '#38404E', trim: '#566275', dark: '#1E232B', metal: '#8894A4', brass: '#C49A45', glow: '#00E5FF', stripe: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_fleet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const L = strictLayout({
        S,
        hullLength: len,
        halfL,
        hullHalfW: 0.92 * S,
        keelY: 0.34 * S,
        bellyY: 0.52 * S,
        deckTopY: 1.24 * S,
        prowTopY: 1.16 * S,
        bridgeBaseY: 1.22 * S,
        bridgeTopY: 2.18 * S,
        bridgeZ: -halfL * 0.42,
        bridgeClearance: 0.72 * S,
        turretZ: halfL * 0.28,
        hangarZ: -halfL * 0.04,
        hangarW: 0.92 * S,
        hangarL: 0.98 * S,
        nacelleX: 1.46 * S,
        nacelleY: 0.92 * S,
        nacelleZ: -halfL * 0.62,
        nacelleLen: 1.96 * S,
        rNacelle: 0.34 * S,
        rNozzle: 0.25 * S,
        rBarrel: 0.042 * S,
        rRadar: 0.26 * S,
        wingSpan: (hasBroadsidePods ? 3.84 : 3.24) * S,
        podX: 1.56 * S,
        podZ: halfL * 0.14
    });

    const sHullHex = [
        [0.0, 1.0], [0.76, 0.88], [1.0, 0.18], [0.84, -0.78],
        [0.0, -1.0], [-0.84, -0.78], [-1.0, 0.18], [-0.76, 0.88]
    ];

    const matHull = makeMat('mat_cruiser_hull', 'primary_surface', { color: pal.hull, roughness: 0.36, metalness: 0.26, hdrMetalness: 0.48, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_cruiser_trim', 'secondary_trim', { color: pal.trim, roughness: 0.48, metalness: 0.22, hdrMetalness: 0.42, microKind: 'panel_lines' });
    const matDark = makeMat('mat_cruiser_dark', 'secondary_trim', { color: pal.dark, roughness: 0.76, metalness: 0.14, microKind: 'carbon_weave' });
    const matMetal = makeMat('mat_cruiser_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_cruiser_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_cruiser_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matGlow = makeMat('mat_cruiser_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNav = makeMat('mat_cruiser_nav', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.25, nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matDecalHull = makeCanvasDecal('mat_cruiser_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(18, 22, w - 36, 22);
        ctx.fillRect(18, h - 44, w - 36, 16);
        ctx.fillStyle = pal.dark;
        ctx.fillRect(26, 62, w - 52, h - 122);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(26, 62, w - 52, h - 122);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SC-07', w * 0.5, h * 0.5 + 2, w - 96);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_fleet;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cruiser_hull) matByName.mat_cruiser_hull.color.set(p.hull);
        if (matByName.mat_cruiser_trim) matByName.mat_cruiser_trim.color.set(p.trim);
        if (matByName.mat_cruiser_dark) matByName.mat_cruiser_dark.color.set(p.dark);
        if (matByName.mat_cruiser_metal) matByName.mat_cruiser_metal.color.set(p.metal);
        if (matByName.mat_cruiser_glow) {
            matByName.mat_cruiser_glow.color.set(gx);
            setDayEmissive(matByName.mat_cruiser_glow, gx, 0.45);
            setNightEmissive(matByName.mat_cruiser_glow, gx, 1.65);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Primary Sculpted Cruiser Hull Loft (+Z Forward)
    const hullPath = [
        [0, 0.88 * S, -L.halfL],
        [0, 0.88 * S, -L.halfL * 0.62],
        [0, 0.88 * S, -L.halfL * 0.12],
        [0, 0.86 * S, L.halfL * 0.36],
        [0, 0.84 * S, L.halfL * 0.72],
        [0, 0.82 * S, L.halfL]
    ];
    const hullStations = [
        { t: 0.00, profile: sHullHex, scaleX: L.hullHalfW * 0.76, scaleY: 0.34 * S },
        { t: 0.22, profile: sHullHex, scaleX: L.hullHalfW * 1.04, scaleY: 0.42 * S },
        { t: 0.50, profile: sHullHex, scaleX: L.hullHalfW * 1.00, scaleY: 0.40 * S },
        { t: 0.72, profile: sHullHex, scaleX: L.hullHalfW * 0.78, scaleY: 0.36 * S },
        { t: 0.88, profile: sHullHex, scaleX: L.hullHalfW * 0.92, scaleY: 0.34 * S },
        { t: 1.00, profile: sHullHex, scaleX: L.hullHalfW * 0.54, scaleY: 0.24 * S }
    ];
    const mainHullGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 16, radialSeg: 8, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }));
    const mainHullMesh = markNamedPart(makeMesh('cruiser_main_hull', mainHullGeo, matHull));
    fuselagePivot.add(mainHullMesh);
    mainHullGeo.dispose();

    // Hammerhead Armored Prow Cap & Dorsal Spine
    const prowPts = [
        [-0.78 * S, -0.34 * S], [0.78 * S, -0.34 * S], [0.96 * S, 0.04 * S],
        [0.64 * S, 0.44 * S], [-0.64 * S, 0.44 * S], [-0.96 * S, 0.04 * S]
    ];
    const prowCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prowPts, 0.46 * S, 0.045 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }));
    const prowCap = markNamedPart(makeMesh('prow_hammerhead_cap', prowCapGeo, matTrim));
    prowCap.position.set(0, 0.82 * S, L.halfL * 0.74);
    fuselagePivot.add(prowCap);
    prowCapGeo.dispose();

    const spineGeo = makeLoftSurface(
        [[0, L.deckTopY - 0.06 * S, L.turretZ + 0.56 * S], [0, L.prowTopY - 0.06 * S, L.halfL * 0.96]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.34 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.09 * S, scaleY: 0.20 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, closed: true, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    fuselagePivot.add(makeMesh('prow_dorsal_spine', spineGeo, matHull));
    spineGeo.dispose();

    // Forward Bow Plasma Lance Recess
    const bowBay = makeMesh('bow_lance_bay', makeRecessedPanel(0.56 * S, 0.26 * S, 0.14 * S, 0.045 * S, 0.08 * S, 0.012 * S), matDark);
    bowBay.position.set(0, 0.82 * S, L.halfL - 0.03 * S);
    const bowCore = makeMesh('bow_lance_emitter', makeRoundedBox(0.36 * S, 0.11 * S, 0.06 * S, 0.02 * S, 2, 2.4), matGlow, false);
    bowCore.position.set(0, 0.82 * S, L.halfL + 0.01 * S);
    fuselagePivot.add(bowBay, bowCore);

    // Layered Dorsal Armor Deck & Side Sponsons (Zero Z-Fighting Step >= 0.018 * S)
    const fwdDeck = markNamedPart(makeMesh('dorsal_deck_fwd', bakeConvexEdgeHighlight(makeRoundedBox(L.hullHalfW * 1.46, 0.14 * S, L.hullLength * 0.34, 0.032 * S, 2, 2.4)), matHull));
    fwdDeck.position.set(0, L.deckTopY - 0.06 * S, L.halfL * 0.30);
    const aftDeck = makeMesh('dorsal_deck_aft', bakeConvexEdgeHighlight(makeRoundedBox(L.hullHalfW * 1.62, 0.16 * S, L.hullLength * 0.38, 0.036 * S, 2, 2.4)), matDark);
    aftDeck.position.set(0, L.deckTopY - 0.08 * S, -L.halfL * 0.40);
    fuselagePivot.add(fwdDeck, aftDeck);

    const sponsonMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sp = makeMesh(`hull_sponson_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.42 * S, L.hullLength * 0.52, 0.045 * S, 2, 2.3)), matTrim);
        sp.position.set(sgn * (L.hullHalfW + 0.04 * S), 0.86 * S, -L.halfL * 0.06);
        fuselagePivot.add(sp);
        sponsonMeshes[side] = sp;

        for (const [ri, zOff] of [-0.55, 0.55].entries()) {
            const rib = makeMesh(`sponson_rib_${side}_${ri}`, makeRoundedBox(0.38 * S, 0.10 * S, 0.32 * S, 0.016 * S, 2, 2.5), matMetal);
            rib.position.set(sgn * (L.hullHalfW + 0.06 * S), 1.02 * S, zOff * S);
            fuselagePivot.add(rib);
        }
    }

    // Ventral Landing Skids (Solid Floor Contact at Y=0 via alignMode: 'bottom-only')
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const skidX = sgn * 0.62 * S;
        const skid = makeMesh(`ventral_skid_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, L.hullLength * 0.54, 0.03 * S, 2, 2.4)), matDark);
        skid.position.set(skidX, 0.07 * S, -L.halfL * 0.04);
        fuselagePivot.add(skid);
        for (const [si, zFrac] of [-0.36, 0.28].entries()) {
            makeStrutBetween(`skid_strut_${side}_${si}`, [skidX, 0.11 * S, L.halfL * zFrac], [sgn * 0.52 * S, L.bellyY + 0.06 * S, L.halfL * zFrac], [0.055 * S, 0.065 * S], matMetal, { embed: 0.03 * S, parent: fuselagePivot });
        }
    }

    // 2. Twin Rear Engine Pylons, Ion Nacelles & Quad Thruster Bells
    const nacelleGeo = makeLatheProfile([
        [0, -L.nacelleLen * 0.5],
        [L.rNacelle * 0.82, -L.nacelleLen * 0.5],
        [L.rNacelle, -L.nacelleLen * 0.34],
        [L.rNacelle * 1.04, L.nacelleLen * 0.24],
        [L.rNacelle * 0.86, L.nacelleLen * 0.44],
        [L.rNacelle * 0.52, L.nacelleLen * 0.5],
        [0, L.nacelleLen * 0.5]
    ], 12);
    nacelleGeo.rotateX(Math.PI * 0.5);

    const bellGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzle * 0.72, 0],
        [L.rNozzle * 1.05, -0.26 * S],
        [L.rNozzle * 0.86, -0.26 * S],
        [L.rNozzle * 0.64, -0.04 * S],
        [0, -0.04 * S]
    ], 12);
    bellGeo.rotateX(-Math.PI * 0.5);

    const coreGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.68, 0], [L.rNozzle * 0.68, 0.05 * S], [0, 0.05 * S]
    ], 12);
    coreGeo.rotateX(Math.PI * 0.5);

    let thrusterIdx = 1;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pylonGeo = makeLoftSurface(
            [[sgn * (L.hullHalfW - 0.14 * S), 0.90 * S, L.nacelleZ + 0.12 * S], [sgn * (L.nacelleX - 0.08 * S), L.nacelleY, L.nacelleZ - 0.06 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.24 * S, chord: 1.18 * S },
                { t: 1, profile: 'airfoil', thickness: 0.18 * S, chord: 0.92 * S }
            ],
            { tubularSeg: 6, radialSeg: 10, closed: true, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        fuselagePivot.add(makeMesh(`engine_pylon_${side}`, pylonGeo, matDark));
        pylonGeo.dispose();

        const nac = markNamedPart(makeMesh(`engine_nacelle_${side}`, nacelleGeo, matHull));
        nac.position.set(sgn * L.nacelleX, L.nacelleY, L.nacelleZ);
        fuselagePivot.add(nac);

        const collar = makeMesh(`nacelle_collar_${side}`, makeRoundedBox(L.rNacelle * 2.16, 0.14 * S, 0.34 * S, 0.025 * S, 2, 2.4), matTrim);
        collar.position.set(sgn * L.nacelleX, L.nacelleY, L.nacelleZ + 0.26 * S);
        const fin = makeMesh(`nacelle_radiator_fin_${side}`, makeRoundedBox(0.08 * S, 0.54 * S, 1.05 * S, 0.018 * S, 2, 2.4), matDark);
        fin.position.set(sgn * (L.nacelleX + L.rNacelle * 0.88), L.nacelleY + 0.06 * S, L.nacelleZ - 0.12 * S);
        fuselagePivot.add(collar, fin);

        // Outboard Nacelle Thruster
        const bellOut = makeMesh(`thruster_bell_out_${side}`, bellGeo, matMetal);
        bellOut.position.set(sgn * L.nacelleX, L.nacelleY, L.nacelleZ - L.nacelleLen * 0.48);
        const coreOut = makeMesh(`thruster_core_out_${side}`, coreGeo, matGlow, false);
        coreOut.position.set(sgn * L.nacelleX, L.nacelleY, L.nacelleZ - L.nacelleLen * 0.5 - 0.14 * S);
        fuselagePivot.add(bellOut, coreOut);
        addSocket(`thruster_fx_${thrusterIdx++}`, fuselagePivot, [sgn * L.nacelleX, L.nacelleY, L.nacelleZ - L.nacelleLen * 0.5 - 0.26 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

        // Inboard Stern Thruster
        const inX = sgn * 0.42 * S;
        const bellIn = makeMesh(`thruster_bell_in_${side}`, bellGeo, matMetal);
        bellIn.position.set(inX, 0.86 * S, -L.halfL + 0.04 * S);
        const coreIn = makeMesh(`thruster_core_in_${side}`, coreGeo, matGlow, false);
        coreIn.position.set(inX, 0.86 * S, -L.halfL - 0.12 * S);
        fuselagePivot.add(bellIn, coreIn);
        addSocket(`thruster_fx_${thrusterIdx++}`, fuselagePivot, [inX, 0.86 * S, -L.halfL - 0.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    nacelleGeo.dispose();
    bellGeo.dispose();
    coreGeo.dispose();

    // Ventral Stern Stabilizer Fin
    const sternFinGeo = makeLoftSurface(
        [[0, 0.56 * S, -L.halfL * 0.72], [0, 0.24 * S, -L.halfL * 0.84]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.12 * S, chord: 0.92 * S },
            { t: 1, profile: 'airfoil', thickness: 0.07 * S, chord: 0.54 * S }
        ],
        { tubularSeg: 4, radialSeg: 8, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    fuselagePivot.add(makeMesh('ventral_stabilizer_fin', sternFinGeo, matDark));
    sternFinGeo.dispose();

    // 3. Aft-Dorsal Command Bridge Tower (3-Sided Glazed Viewport + Tactical Table)
    const bridgeNeck = makeMesh('bridge_neck', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.34 * S, 1.12 * S, 0.04 * S, { segments: 2, smoothness: 2.3, taper: 0.86 })), matDark);
    bridgeNeck.position.set(0, L.bridgeBaseY + 0.15 * S, L.bridgeZ);
    const bridgeLower = markNamedPart(makeMesh('bridge_superstructure', bakeConvexEdgeHighlight(makeRoundedBox(1.22 * S, 0.34 * S, 1.04 * S, 0.04 * S, { segments: 2, smoothness: 2.3, taper: 0.92 })), matHull));
    bridgeLower.position.set(0, L.bridgeBaseY + 0.44 * S, L.bridgeZ - 0.02 * S);
    const bridgeBack = makeMesh('bridge_aft_wall', makeRoundedBox(1.06 * S, 0.32 * S, 0.38 * S, 0.03 * S, 2, 2.4), matHull);
    bridgeBack.position.set(0, L.bridgeBaseY + 0.72 * S, L.bridgeZ - 0.32 * S);
    const bridgeRoof = makeMesh('bridge_roof_brow', bakeConvexEdgeHighlight(makeRoundedBox(1.28 * S, 0.14 * S, 1.12 * S, 0.035 * S, 2, 2.4)), matTrim);
    bridgeRoof.position.set(0, L.bridgeTopY - 0.06 * S, L.bridgeZ + 0.02 * S);
    const holoTable = makeMesh('bridge_holo_table', makeRoundedBox(0.46 * S, 0.12 * S, 0.32 * S, 0.02 * S, 2, 2.5), matGlow, false);
    holoTable.position.set(0, L.bridgeBaseY + 0.64 * S, L.bridgeZ + 0.06 * S);
    fuselagePivot.add(bridgeNeck, bridgeLower, bridgeBack, bridgeRoof, holoTable);

    const glassY = L.bridgeBaseY + 0.74 * S;
    const glassFront = makeMesh('bridge_glass_front', makeRoundedBox(0.98 * S, 0.28 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlass, false);
    glassFront.position.set(0, glassY, L.bridgeZ + 0.45 * S);
    glassFront.userData.aoOccluder = false;
    fuselagePivot.add(glassFront);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gSide = makeMesh(`bridge_glass_${side}`, makeRoundedBox(0.04 * S, 0.28 * S, 0.56 * S, 0.01 * S, 1, 2.6), matGlass, false);
        gSide.position.set(sgn * 0.52 * S, glassY, L.bridgeZ + 0.15 * S);
        gSide.userData.aoOccluder = false;
        const mullionFwd = makeMesh(`bridge_mullion_fwd_${side}`, makeRoundedBox(0.08 * S, 0.32 * S, 0.08 * S, 0.015 * S, 1, 2.5), matDark);
        mullionFwd.position.set(sgn * 0.51 * S, glassY, L.bridgeZ + 0.44 * S);
        const mullionMid = makeMesh(`bridge_mullion_mid_${side}`, makeRoundedBox(0.07 * S, 0.32 * S, 0.07 * S, 0.015 * S, 1, 2.5), matDark);
        mullionMid.position.set(sgn * 0.52 * S, glassY, L.bridgeZ + 0.14 * S);
        fuselagePivot.add(gSide, mullionFwd, mullionMid);
    }

    // Rotating Dorsal Radar Dish on Bridge Roof (Port Side)
    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', fuselagePivot, [0.28 * S, L.bridgeTopY + 0.02 * S, L.bridgeZ - 0.10 * S], {
        role: 'radar_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    }));
    const radarPed = makeMesh('radar_pedestal', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.02 * S, 2, 2.4), matDark);
    radarPed.position.set(0, 0.07 * S, 0);
    const dishGeo = makeLatheProfile([
        [0, 0], [L.rRadar * 0.45, 0.02 * S], [L.rRadar, 0.10 * S],
        [L.rRadar * 0.94, 0.13 * S], [L.rRadar * 0.42, 0.05 * S], [0, 0.03 * S]
    ], 14);
    dishGeo.rotateX(Math.PI * 0.36);
    const radarDish = makeMesh('radar_dish', dishGeo, matMetal);
    radarDish.position.set(0, 0.22 * S, -0.02 * S);
    const radarFeed = makeMesh('radar_feed_horn', makeRoundedBox(0.05 * S, 0.05 * S, 0.16 * S, 0.01 * S, 1, 2.5), matBrass);
    radarFeed.position.set(0, 0.25 * S, 0.10 * S);
    radarPivot.add(radarPed, radarDish, radarFeed);
    dishGeo.dispose();

    // Macro Asymmetric Accents: Starboard Comms Mast, Starboard Sensor Dome & Port Docking Collar
    const mastGeo = makeTaperedTube([[-0.42 * S, L.bridgeTopY - 0.04 * S, L.bridgeZ - 0.28 * S], [-0.46 * S, L.bridgeTopY + 0.72 * S, L.bridgeZ - 0.34 * S]], [0.042 * S, 0.016 * S], 8, 8);
    fuselagePivot.add(markNamedPart(makeMesh('bridge_comms_mast', mastGeo, matMetal)));
    mastGeo.dispose();
    const mastBar1 = makeMesh('comms_crossbar_lo', makeRoundedBox(0.36 * S, 0.028 * S, 0.032 * S, 0.008 * S, 1, 2.5), matBrass);
    mastBar1.position.set(-0.44 * S, L.bridgeTopY + 0.42 * S, L.bridgeZ - 0.31 * S);
    const mastBar2 = makeMesh('comms_crossbar_hi', makeRoundedBox(0.24 * S, 0.024 * S, 0.028 * S, 0.008 * S, 1, 2.5), matBrass);
    mastBar2.position.set(-0.45 * S, L.bridgeTopY + 0.58 * S, L.bridgeZ - 0.33 * S);
    const mastBeacon = makeMesh('comms_nav_beacon', makeRoundedBox(0.06 * S, 0.06 * S, 0.06 * S, 0.02 * S, 1, 2.6), matNav, false);
    mastBeacon.position.set(-0.46 * S, L.bridgeTopY + 0.74 * S, L.bridgeZ - 0.34 * S);
    fuselagePivot.add(mastBar1, mastBar2, mastBeacon);

    const domeGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.21 * S, 0.08 * S], [0.14 * S, 0.16 * S], [0, 0.19 * S]], 12);
    const sensorDome = makeMesh('starboard_sensor_dome', domeGeo, matBrass);
    sensorDome.position.set(-0.48 * S, L.deckTopY - 0.02 * S, L.halfL * 0.56);
    fuselagePivot.add(sensorDome);
    domeGeo.dispose();

    const collarGeo = makeLatheProfile([[0, 0], [0.20 * S, 0], [0.20 * S, 0.16 * S], [0.14 * S, 0.16 * S], [0.14 * S, 0.06 * S], [0, 0.06 * S]], 12);
    collarGeo.rotateZ(-Math.PI * 0.5);
    const dockCollar = makeMesh('port_docking_collar', collarGeo, matMetal);
    dockCollar.position.set(L.hullHalfW + 0.16 * S, 0.86 * S, L.halfL * 0.32);
    fuselagePivot.add(dockCollar);
    collarGeo.dispose();

    // 4. Articulated Dorsal Heavy Railgun Turret (buildElevatedTurret — Self-Shot Safe)
    const turret = buildElevatedTurret(fuselagePivot, {
        scale: S, baseY: L.deckTopY, turretZ: L.turretZ,
        cockpitRoofY: L.prowTopY, pivotName: 'turret_pivot',
        barrelOffsetZ: 0.12 * S, trunnionHeight: 0.22 * S, cradleHalfW: 0.22 * S, recoilStroke: 0.16 * S
    }, { frame: matDark, trim: matMetal, armor: matHull });
    markNamedPart(turret.turretYaw);
    markNamedPart(turret.barrelPitch);
    markNamedPart(turret.recoilPivot);

    const cupola = makeMesh('turret_cupola_armor', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.24 * S, 0.66 * S, 0.04 * S, { segments: 2, smoothness: 2.3, taper: 0.84 })), matHull);
    cupola.position.set(0, 0.14 * S, -0.06 * S);
    turret.turretYaw.add(cupola);

    const receiverW = Math.min(0.38 * S, turret.cradleInnerHalfW * 1.85);
    const receiver = makeMesh('turret_cannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.20 * S, 0.44 * S, 0.03 * S, 2, 2.4)), matTrim);
    receiver.position.set(0, 0.02 * S, 0.06 * S);
    const sightOptic = makeMesh('turret_targeting_optic', makeRoundedBox(0.12 * S, 0.08 * S, 0.14 * S, 0.015 * S, 1, 2.5), matGlow, false);
    sightOptic.position.set(0, 0.15 * S, 0.12 * S);
    turret.barrelPitch.add(receiver, sightOptic);

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.25, 0], [L.rBarrel * 1.15, 0.36 * S],
        [L.rBarrel, 0.40 * S], [L.rBarrel * 0.92, 0.96 * S], [0, 0.96 * S]
    ], 10);
    barrelGeo.rotateX(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bx = sgn * 0.095 * S;
        const barrel = makeMesh(`railgun_barrel_${side}`, barrelGeo, matMetal);
        barrel.position.set(bx, 0.02 * S, 0.16 * S);
        const muzzle = makeMesh(`railgun_muzzle_${side}`, makeRoundedBox(0.095 * S, 0.095 * S, 0.14 * S, 0.016 * S, 1, 2.5), matDark);
        muzzle.position.set(bx, 0.02 * S, 1.06 * S);
        turret.recoilPivot.add(barrel, muzzle);
    }
    barrelGeo.dispose();

    // 5. Recessed Mid-Deck Hangar Bay & Articulated Blast Doors (Zero BLIND_SEALED_DOOR)
    const hangarBay = markNamedPart(makeMesh('dorsal_hangar_bay', makeRecessedPanel(L.hangarW, 0.20 * S, L.hangarL, 0.08 * S, 0.16 * S, 0.016 * S, { upAxis: '+y' }), matDark));
    hangarBay.position.set(0, L.deckTopY - 0.09 * S, L.hangarZ);
    fuselagePivot.add(hangarBay);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const strip = makeMesh(`hangar_guide_strip_${side}`, makeRoundedBox(0.045 * S, 0.022 * S, L.hangarL * 0.72, 0.008 * S, 1, 2.5), matGlow, false);
        strip.position.set(sgn * (L.hangarW * 0.26), L.deckTopY - 0.14 * S, L.hangarZ);
        fuselagePivot.add(strip);

        const doorPivot = markNamedPart(mountPivotAtLocal(`hangar_door_${side}_pivot`, fuselagePivot, [sgn * (L.hangarW * 0.44), L.deckTopY + 0.012 * S, L.hangarZ], {
            role: 'hangar_door', order: 'XYZ', axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-95, 0] } : { z: [0, 95] }, defaultOpenRatio: openAmount
        }));
        const doorOffset = makeOffsetGroup(doorPivot, `hangar_door_${side}_offset`, { rot: [0, 0, sgn * (-openAmount * 1.48)] });
        const leafW = L.hangarW * 0.43;
        const leaf = makeMesh(`hangar_door_leaf_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(leafW, 0.048 * S, L.hangarL * 0.86, 0.012 * S, 2, 2.4)), matHull);
        leaf.position.set(-sgn * (leafW * 0.5), 0.016 * S, 0);
        const leafRib = makeMesh(`hangar_door_rib_${side}`, makeRoundedBox(leafW * 0.74, 0.022 * S, 0.14 * S, 0.008 * S, 1, 2.5), matTrim);
        leafRib.position.set(-sgn * (leafW * 0.5), 0.044 * S, 0);
        doorOffset.add(leaf, leafRib);
    }

    // 6. Conditional Structure Knob: Armored Broadside Missile Pods & Wingtip Winglets
    if (hasBroadsidePods) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const stubGeo = makeLoftSurface(
                [[sgn * (L.hullHalfW - 0.06 * S), 0.86 * S, L.podZ], [sgn * L.podX, 0.86 * S, L.podZ - 0.10 * S]],
                [
                    { t: 0, profile: 'airfoil', thickness: 0.22 * S, chord: 0.96 * S },
                    { t: 1, profile: 'airfoil', thickness: 0.16 * S, chord: 0.78 * S }
                ],
                { tubularSeg: 4, radialSeg: 8, closed: true, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
            );
            fuselagePivot.add(makeMesh(`broadside_wing_stub_${side}`, stubGeo, matDark));
            stubGeo.dispose();

            const pod = markNamedPart(makeMesh(`broadside_pod_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 1.38 * S, 0.042 * S, 2, 2.4)), matHull));
            pod.position.set(sgn * L.podX, 0.88 * S, L.podZ - 0.06 * S);
            const podFace = makeMesh(`broadside_pod_face_${side}`, makeRecessedPanel(0.42 * S, 0.24 * S, 0.08 * S, 0.03 * S, 0.045 * S, 0.008 * S), matDark);
            podFace.position.set(sgn * L.podX, 0.88 * S, L.podZ + 0.62 * S);
            const winglet = makeMesh(`broadside_winglet_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.52 * S, 0.72 * S, 0.018 * S, 2, 2.4)), matTrim);
            winglet.position.set(sgn * (L.podX + 0.30 * S), 0.96 * S, L.podZ - 0.18 * S);
            const navLight = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.05 * S, 0.07 * S, 0.14 * S, 0.012 * S, 1, 2.6), side === 'l' ? matNav : matGlow, false);
            navLight.position.set(sgn * (L.podX + 0.33 * S), 1.16 * S, L.podZ + 0.08 * S);
            fuselagePivot.add(pod, podFace, winglet, navLight);

            for (const [mi, mx] of [-0.10, 0.10].entries()) {
                const cap = makeMesh(`missile_cap_${side}_${mi}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.09 * S, 0.025 * S, 1, 2.5), matBrass);
                cap.position.set(sgn * L.podX + mx * S, 0.88 * S, L.podZ + 0.64 * S);
                fuselagePivot.add(cap);
            }
        }
    }

    // 7. 512px Hull Livery Decals (Mounted on Unobstructed Outer Faces)
    mountSurfaceDecal('decal_hull_registry_top', fwdDeck, matDecalHull, [0.92 * S, 0.44 * S], {
        face: '+y', surfaceOffset: 0.006 * S, offsetUV: [0, -0.34 * S], conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('decal_sponson_l', sponsonMeshes.l, matDecalHull, [0.76 * S, 0.28 * S], {
        face: '+x', surfaceOffset: 0.006 * S, offsetUV: [0.22 * S, 0], conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('decal_sponson_r', sponsonMeshes.r, matDecalHull, [0.76 * S, 0.28 * S], {
        face: '-x', surfaceOffset: 0.006 * S, offsetUV: [-0.22 * S, 0], conformToSurface: 'auto', parent: fuselagePivot
    });

    // 8. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, [0, L.bridgeBaseY + 0.62 * S, L.bridgeZ + 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0.02 * S, 1.14 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(fuselagePivot, { name: 'col_cruiser_hull', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_bridge_tower', type: 'box', parentNode: fuselagePivot,
        center: [0, (L.bridgeBaseY + L.bridgeTopY) * 0.5, L.bridgeZ],
        halfExtents: [0.66 * S, 0.48 * S, 0.58 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_dorsal_turret', type: 'box', parentNode: turret.turretYaw,
        center: [0, 0.16 * S, 0.26 * S],
        halfExtents: [0.32 * S, 0.22 * S, 0.58 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            envelopeLength: Number(L.hullLength.toFixed(4)),
            cabinClearance: Number(L.bridgeClearance.toFixed(4))
        }
    });
}