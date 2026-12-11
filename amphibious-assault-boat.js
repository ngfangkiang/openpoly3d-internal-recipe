// Asset: amphibious_assault_boat | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Articulated Bow Ramp + Elevated Turret + Twin Waterjets

export const meta = {
    id: 'amphibious_assault_boat',
    name: 'Amphibious Assault Boat',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'amphibious_craft', 'openable_ramp', 'mounted_turret'],
    sceneTags: ['vehicle', 'military', 'amphibious', 'boat', 'landing_craft', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_olive', options: ['naval_olive', 'arctic_grey', 'desert_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.4, min: 3.9, max: 4.9, step: 0.2 },
        hasDeckTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Naval Assault', values: { colorway: 'naval_olive', accentColor: '', hullLength: 4.4, hasDeckTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon Craft', values: { colorway: 'desert_sand', accentColor: '', hullLength: 3.9, hasDeckTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Beachhead Open', values: { colorway: 'naval_olive', accentColor: '', hullLength: 4.9, hasDeckTurret: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Arctic Raid', values: { colorway: 'arctic_grey', accentColor: '#00E5FF', hullLength: 4.5, hasDeckTurret: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unarmed Transport Open', values: { colorway: 'arctic_grey', accentColor: '#FF9E2C', hullLength: 4.3, hasDeckTurret: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['amphibious_beach_barrier', 'tactical_radar_trailer', 'naval_supply_crate_stack', 'coastal_bunker_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeWheelWellChassis, buildVehicleWheel, buildTelescopingPiston, buildElevatedTurret,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_olive', 'arctic_grey', 'desert_sand'], 'naval_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.9, 4.9, 4.4);
    const hasDeckTurret = options.hasDeckTurret !== undefined ? Boolean(options.hasDeckTurret) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasDeckTurret, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        naval_olive: { hull: '#4B5B4A', trim: '#2B3138', steel: '#7D8894', accent: '#D4A24C', buoy: '#E85D3F', light: '#FFE7A8' },
        arctic_grey: { hull: '#6E7B88', trim: '#262C34', steel: '#A8B4C0', accent: '#00E5FF', buoy: '#E85D3F', light: '#B8F2FF' },
        desert_sand: { hull: '#B89F72', trim: '#3B342B', steel: '#7A746B', accent: '#D47B2C', buoy: '#D94E34', light: '#FFD480' }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_olive;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        chassisLen: hullLength * 0.88 * S,
        width: 2.16 * S,
        halfW: 1.08 * S,
        groundClearance: 0.26 * S,
        deckY: 0.54 * S,
        gunwaleY: 1.12 * S,
        bridgeRoofY: 1.88 * S,
        rWheel: 0.40 * S,
        tireW: 0.32 * S,
        frontAxleZ: hullLength * 0.22 * S,
        rearAxleZ: -hullLength * 0.25 * S,
        trackHalfW: 0.94 * S,
        rampHingeZ: hullLength * 0.40 * S,
        rampW: 1.38 * S,
        rampH: 0.68 * S,
        bridgeFrontZ: -0.08 * S,
        bridgeRearZ: -1.04 * S,
        bridgeHalfW: 0.68 * S,
        rDuct: 0.20 * S,
        rRing: 0.20 * S,
        rMast: 0.042 * S
    });

    const matHull = makeMat('mat_boat_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.52, metalness: 0.16,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_boat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'rubber'
    });
    const matDeck = makeMat('mat_boat_deck', 'secondary_trim', {
        color: '#343A42', roughness: 0.82, metalness: 0.10, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_boat_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_boat_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTire = makeMat('mat_boat_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_boat_rim', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_boat_rotor', 'metal_hardware', {
        color: '#646C76', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_boat_caliper', 'primary_surface', {
        color: pal.accent, roughness: 0.30, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matBuoy = makeMat('mat_boat_buoy', 'cloth_accent', {
        color: pal.buoy, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_boat_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#2EE66B', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('decal_hull_number', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 24, 28, 0.72)';
        ctx.fillRect(24, 38, w - 48, h - 76);
        ctx.strokeStyle = '#E6C25A';
        ctx.lineWidth = 8;
        ctx.strokeRect(30, 44, w - 60, h - 88);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AAB-07', w * 0.5, h * 0.48, w - 96);
        ctx.fillStyle = '#E6C25A';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('AMPHIBIOUS ASSAULT', w * 0.5, h * 0.74, w - 96);
    }, { width: 512, height: 256, roughness: 0.45, alphaTest: 0.15 });

    const matRampDecal = makeCanvasDecal('decal_ramp_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E6B83A';
        ctx.fillRect(0, 0, w, 58);
        ctx.fillStyle = '#1E2228';
        for (let x = -64; x < w + 64; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + 30, 0);
            ctx.lineTo(x + 6, 58);
            ctx.lineTo(x - 24, 58);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF3F7';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.62, w - 64);
    }, { width: 512, height: 256, roughness: 0.50, alphaTest: 0.15 });

    const matSonarDecal = makeCanvasDecal('decal_sonar_hud', (ctx, w, h) => {
        ctx.fillStyle = '#08181E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        for (const r of [56, 108, 160]) {
            ctx.beginPath();
            ctx.arc(w * 0.34, h * 0.5, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(0, 229, 255, 0.25)';
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.5);
        ctx.arc(w * 0.34, h * 0.5, 160, -0.7, -0.1);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#38F28A';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('HDG 042', w * 0.66, h * 0.32, w * 0.3);
        ctx.fillText('SPD 18KT', w * 0.66, h * 0.52, w * 0.3);
        ctx.fillText('DEP 12M', w * 0.66, h * 0.72, w * 0.3);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.1 : 0.45,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.1, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_olive;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_trim) matByName.mat_boat_trim.color.set(p.trim);
        if (matByName.mat_boat_steel) matByName.mat_boat_steel.color.set(p.steel);
        if (matByName.mat_boat_rim) matByName.mat_boat_rim.color.set(p.steel);
        if (matByName.mat_boat_caliper) matByName.mat_boat_caliper.color.set(p.accent);
        if (matByName.mat_boat_light) {
            matByName.mat_boat_light.color.set(lx);
            setDayEmissive(matByName.mat_boat_light, lx, 0.28);
            setNightEmissive(matByName.mat_boat_light, lx, 1.55);
        }
    });

    // Single-Root Kinematic Hierarchy
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    // 1. Armored Boat Lower Hull with Open Troop-Well Cavity & Wheel Arches
    const hullGeo = makeWheelWellChassis({
        length: L.chassisLen,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.gunwaleY,
        hoodSlopeDrop: 0.04 * S,
        trunkSlopeDrop: 0.06 * S,
        hoodLength: 0.50 * S,
        trunkLength: 0.48 * S,
        cockpitCutout: { zRear: -L.chassisLen * 0.44, zFront: L.chassisLen * 0.45, floorY: L.deckY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }
        ]
    });
    const hullMesh = markNamedPart(makeMesh('boat_lower_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Sculpted Flared Bow Cheek Sponsons (Port +X & Starboard -X, framing the bow ramp)
    const bowStartZ = L.frontAxleZ + L.rWheel + 0.14 * S;
    const bowTipZ = L.halfL;
    const cheekPts = [
        [bowStartZ, L.groundClearance + 0.08 * S],
        [bowTipZ - 0.14 * S, L.groundClearance + 0.24 * S],
        [bowTipZ, L.gunwaleY + 0.06 * S],
        [bowStartZ, L.gunwaleY + 0.02 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.28 * S, 0.028 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`bow_cheek_${tag}`, cheekGeo, matHull);
        cheek.position.set(sgn * (L.halfW - 0.18 * S), 0, 0);
        chassisPivot.add(cheek);

        // Heavy Rubber Rubbing Strake / Flotation Bumper along Gunwale
        const strake = makeMesh(`rubbing_strake_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, L.length * 0.88, 0.032 * S, 2, 2.4)), matTrim);
        strake.position.set(sgn * (L.halfW + 0.025 * S), L.gunwaleY - 0.06 * S, -0.04 * S);
        chassisPivot.add(strake);

        // Armored Gunwale Top Coaming Rail
        const rail = makeMesh(`gunwale_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.06 * S, L.length * 0.82, 0.016 * S, 2, 2.5)), matSteel);
        rail.position.set(sgn * (L.halfW - 0.12 * S), L.gunwaleY + 0.025 * S, -0.06 * S);
        chassisPivot.add(rail);

        // Hull Side Tactical Number Decal
        mountSurfaceDecal(`hull_decal_${tag}`, hullMesh, matHullDecal, [0.82 * S, 0.36 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.005 * S,
            offsetUV: [0.05 * S, 0.18 * S],
            conformToSurface: 'auto',
            parent: chassisPivot
        });
    }
    cheekGeo.dispose();

    // 2. Articulated Bow Assault Ramp + Twin Hydraulic Telescoping Pistons
    const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', chassisPivot, [0, L.deckY + 0.02 * S, L.rampHingeZ], {
        role: 'bow_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 102] }, defaultOpenRatio: openAmount
    }));
    const rampHost = makeOffsetGroup(rampPivot, 'ramp_offset', { rot: [openAmount * (96 * Math.PI / 180), 0, 0] });

    const rampPlate = markNamedPart(makeMesh('bow_ramp_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, L.rampH, 0.10 * S, 0.018 * S, 2, 2.6)), matHull));
    rampPlate.position.set(0, L.rampH * 0.5, 0.02 * S);
    const rampTread = makeMesh('bow_ramp_tread', makeRecessedPanel(L.rampW * 0.86, L.rampH * 0.84, 0.035 * S, 0.03 * S, 0.018 * S, 0.006 * S), matDeck);
    rampTread.rotation.y = Math.PI;
    rampTread.position.set(0, L.rampH * 0.5, -0.035 * S);
    const rampHingeBar = makeMesh('bow_ramp_hinge', makeRoundedBox(L.rampW * 0.94, 0.075 * S, 0.08 * S, 0.022 * S, 2, 2.4), matSteel);
    rampHingeBar.position.set(0, 0.01 * S, 0);
    rampHost.add(rampPlate, rampTread, rampHingeBar);

    mountSurfaceDecal('ramp_hazard_decal', rampPlate, matRampDecal, [L.rampW * 0.84, L.rampH * 0.72], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: rampHost
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `ramp_piston_${tag}`,
            chassisPivot, [sgn * (L.rampW * 0.5 + 0.07 * S), L.gunwaleY - 0.10 * S, L.rampHingeZ - 0.42 * S],
            rampHost, [sgn * (L.rampW * 0.5 + 0.05 * S), L.rampH * 0.66, -0.01 * S],
            [0.032 * S, 0.019 * S],
            { cylinder: matTrim, rod: matSteel },
            { embed: 0.02 * S, maxStrokeRatio: 2.3 }
        );
    }

    // 3. Recessed Troop Well Deck, Benches, Cargo & Mooring Cleats
    const deckFloor = makeMesh('well_deck_floor', makeRoundedBox(L.width * 0.72, 0.05 * S, L.chassisLen * 0.82, 0.01 * S, 1, 2.6), matDeck);
    deckFloor.position.set(0, L.deckY, -0.02 * S);
    chassisPivot.add(deckFloor);

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.055 * S, 0.16 * S, 0.014 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const benchSeat = makeMesh(`troop_bench_${tag}`, makeRoundedBox(0.28 * S, 0.055 * S, 1.48 * S, 0.014 * S, 2, 2.4), matTrim);
        benchSeat.position.set(sgn * (L.width * 0.31), L.deckY + 0.24 * S, 0.74 * S);
        const benchBack = makeMesh(`troop_bench_back_${tag}`, makeRoundedBox(0.055 * S, 0.26 * S, 1.44 * S, 0.014 * S, 2, 2.4), matTrim);
        benchBack.position.set(sgn * (L.width * 0.41), L.deckY + 0.42 * S, 0.74 * S);
        chassisPivot.add(benchSeat, benchBack);

        for (const [ci, cz] of [L.halfL * 0.68, -L.halfL * 0.78].entries()) {
            const cleat = makeMesh(`mooring_cleat_${tag}_${ci}`, cleatGeo, matSteel);
            cleat.position.set(sgn * (L.halfW - 0.12 * S), L.gunwaleY + 0.075 * S, cz);
            chassisPivot.add(cleat);
        }
    }
    cleatGeo.dispose();

    const ammoCrate = makeMesh('deck_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.26 * S, 0.34 * S, 0.018 * S, 2, 2.5)), matHull);
    ammoCrate.position.set(0.24 * S, L.deckY + 0.15 * S, 0.44 * S);
    ammoCrate.rotation.y = 0.08;
    const radioCase = makeMesh('deck_radio_case', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.20 * S, 0.28 * S, 0.016 * S, 2, 2.5)), matTrim);
    radioCase.position.set(-0.26 * S, L.deckY + 0.12 * S, 0.36 * S);
    radioCase.rotation.y = -0.12;
    chassisPivot.add(ammoCrate, radioCase);

    // 4. Armored Open-Pillar Naval Wheelhouse / Bridge + Helm Interior
    const bridgeBase = markNamedPart(makeMesh('bridge_lower_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeHalfW * 2, 0.64 * S, 0.96 * S, 0.025 * S, 2, 2.5)), matHull));
    bridgeBase.position.set(0, L.deckY + 0.32 * S, -0.56 * S);
    const bridgeRoof = markNamedPart(makeMesh('bridge_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeHalfW * 1.94, 0.09 * S, 0.94 * S, 0.022 * S, 2, 2.5)), matHull));
    bridgeRoof.position.set(0, L.bridgeRoofY, -0.58 * S);
    const bridgeBrow = makeMesh('bridge_brow_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeHalfW * 2.02, 0.06 * S, 0.20 * S, 0.016 * S, 2, 2.5)), matTrim);
    bridgeBrow.position.set(0, L.bridgeRoofY - 0.01 * S, L.bridgeFrontZ + 0.04 * S);
    bridgeBrow.rotation.x = 0.22;
    chassisPivot.add(bridgeBase, bridgeRoof, bridgeBrow);

    const pillarTopY = L.bridgeRoofY - 0.02 * S;
    const pillarBotY = L.deckY + 0.60 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bridge_pillar_f_${tag}`, [sgn * (L.bridgeHalfW - 0.06 * S), pillarBotY, L.bridgeFrontZ + 0.04 * S], [sgn * (L.bridgeHalfW - 0.09 * S), pillarTopY, L.bridgeFrontZ - 0.06 * S], 0.036 * S, matTrim, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`bridge_pillar_r_${tag}`, [sgn * (L.bridgeHalfW - 0.06 * S), pillarBotY, L.bridgeRearZ + 0.02 * S], [sgn * (L.bridgeHalfW - 0.09 * S), pillarTopY, L.bridgeRearZ + 0.02 * S], 0.038 * S, matTrim, { embed: 0.02 * S, parent: chassisPivot });

        const sideGlass = makeMesh(`bridge_glass_${tag}`, makeRoundedBox(0.024 * S, 0.62 * S, 0.78 * S, 0.008 * S, 1, 2.6), matGlass, false);
        sideGlass.position.set(sgn * (L.bridgeHalfW - 0.075 * S), (pillarBotY + pillarTopY) * 0.5, -0.58 * S);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);
    }
    const frontGlass = makeMesh('bridge_glass_front', makeRoundedBox(L.bridgeHalfW * 1.72, 0.64 * S, 0.026 * S, 0.008 * S, 1, 2.6), matGlass, false);
    frontGlass.position.set(0, (pillarBotY + pillarTopY) * 0.5, L.bridgeFrontZ - 0.01 * S);
    frontGlass.rotation.x = -0.15;
    frontGlass.userData.aoOccluder = false;
    chassisPivot.add(frontGlass);

    // Helm Console, 512px Tactical Sonar Screen, Steering Wheel & Captain's Seat
    const helmConsole = makeMesh('helm_console', makeRoundedBox(L.bridgeHalfW * 1.48, 0.34 * S, 0.28 * S, 0.02 * S, 2, 2.5), matTrim);
    helmConsole.position.set(0, L.deckY + 0.52 * S, L.bridgeFrontZ - 0.18 * S);
    const helmWheel = makeMesh('helm_wheel', new THREE.TorusGeometry(0.14 * S, 0.02 * S, 8, 16), matSteel);
    helmWheel.position.set(0, L.deckY + 0.72 * S, L.bridgeFrontZ - 0.34 * S);
    helmWheel.rotation.x = 0.45;
    const helmSeat = makeMesh('helm_seat', makeRoundedBox(0.42 * S, 0.48 * S, 0.38 * S, 0.024 * S, 2, 2.4), matTrim);
    helmSeat.position.set(0, L.deckY + 0.44 * S, -0.68 * S);
    chassisPivot.add(helmConsole, helmWheel, helmSeat);

    mountSurfaceDecal('helm_sonar_screen', helmConsole, matSonarDecal, [0.44 * S, 0.20 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    // 5. Elevated Remote Weapon Station / Deck Turret (Structure Knob)
    let turret = null;
    if (hasDeckTurret) {
        turret = buildElevatedTurret(chassisPivot, {
            scale: S,
            baseY: L.bridgeRoofY + 0.04 * S,
            turretZ: -0.58 * S,
            cockpitRoofY: L.bridgeRoofY + 0.04 * S,
            frontDeckY: L.gunwaleY,
            barrelOffsetZ: 0.14 * S,
            trunnionHeight: 0.20 * S,
            cradleHalfW: 0.14 * S,
            recoilStroke: 0.10 * S
        }, { frame: matTrim, trim: matSteel, armor: matHull });

        const receiverW = Math.min(0.24 * S, turret.cradleInnerHalfW * 1.85);
        const receiver = markNamedPart(makeMesh('turret_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.19 * S, 0.44 * S, 0.02 * S, 2, 2.5)), matHull));
        receiver.position.set(0, 0.03 * S, 0.02 * S);
        turret.barrelPitch.add(receiver);

        const opticPod = makeMesh('turret_optic_pod', makeRoundedBox(0.11 * S, 0.10 * S, 0.16 * S, 0.015 * S, 2, 2.5), matTrim);
        opticPod.position.set(-0.04 * S, 0.16 * S, 0.06 * S);
        const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.065 * S, 0.055 * S, 0.022 * S, 0.008 * S, 1, 2.6), matLight, false);
        opticLens.position.set(-0.04 * S, 0.16 * S, 0.145 * S);
        turret.barrelPitch.add(opticPod, opticLens);

        // Closed Watertight Side Ammo Drum (+X side)
        const drumGeo = makeLatheProfile([
            [0, 0], [0.105 * S, 0], [0.11 * S, 0.015 * S], [0.11 * S, 0.13 * S], [0.105 * S, 0.145 * S], [0, 0.145 * S]
        ], 12);
        drumGeo.rotateZ(-Math.PI * 0.5);
        const ammoDrum = makeMesh('turret_ammo_drum', drumGeo, matBrass);
        ammoDrum.position.set(receiverW * 0.5 - 0.01 * S, 0.02 * S, 0.0);
        turret.barrelPitch.add(ammoDrum);
        drumGeo.dispose();

        // Twin-Linked Autocannon Barrels on recoilPivot
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.028 * S, 0.42 * S], [0.022 * S, 0.44 * S], [0.022 * S, 0.78 * S],
            [0.032 * S, 0.80 * S], [0.032 * S, 0.88 * S], [0.018 * S, 0.88 * S], [0, 0.87 * S]
        ], 10);
        barrelGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const barrel = makeMesh(`autocannon_barrel_${sgn > 0 ? 'l' : 'r'}`, barrelGeo, matSteel);
            barrel.position.set(sgn * 0.046 * S, 0.04 * S, 0.14 * S);
            turret.recoilPivot.add(barrel);
        }
        barrelGeo.dispose();

        addSocket('turret_muzzle', turret.recoilPivot, [0, 0.04 * S, 1.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    }

    // 6. Stern Transom, Twin Shrouded Waterjet Propellers & Rudders (Back-3/4 Polish)
    const transom = makeMesh('stern_transom', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.90, 0.72 * S, 0.14 * S, 0.022 * S, 2, 2.5)), matHull);
    transom.position.set(0, L.groundClearance + 0.46 * S, -L.chassisLen * 0.5 + 0.02 * S);
    const sternStep = makeMesh('stern_boarding_step', makeRoundedBox(L.width * 0.54, 0.06 * S, 0.22 * S, 0.014 * S, 2, 2.5), matTrim);
    sternStep.position.set(0, L.groundClearance + 0.62 * S, -L.chassisLen * 0.5 - 0.12 * S);
    chassisPivot.add(transom, sternStep);

    const ductGeo = makeLatheProfile([
        [L.rDuct * 0.84, 0], [L.rDuct, 0], [L.rDuct * 1.04, 0.14 * S], [L.rDuct * 0.96, 0.30 * S],
        [L.rDuct * 0.82, 0.30 * S], [L.rDuct * 0.82, 0.02 * S], [L.rDuct * 0.84, 0]
    ], 14);
    ductGeo.rotateX(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.048 * S, 0.16 * S], [0, 0.22 * S]], 10);
    hubGeo.rotateX(-Math.PI * 0.5);
    const bladeGeo = makeRoundedBox(0.016 * S, L.rDuct * 0.72, 0.055 * S, 0.005 * S, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * 0.46 * S;
        const py = L.groundClearance + 0.24 * S;
        const pz = -L.chassisLen * 0.5 - 0.14 * S;

        const duct = makeMesh(`waterjet_duct_${tag}`, ductGeo, matTrim);
        duct.position.set(px, py, pz - 0.08 * S);
        chassisPivot.add(duct);

        const propPivot = markNamedPart(mountPivotAtLocal(`prop_${tag}_pivot`, chassisPivot, [px, py, pz + 0.02 * S], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${tag}`, hubGeo, matBrass));
        for (let b = 0; b < 3; b++) {
            const ang = (b * Math.PI * 2) / 3;
            const blade = makeMesh(`prop_blade_${tag}_${b}`, bladeGeo, matBrass);
            blade.position.set(Math.cos(ang) * L.rDuct * 0.36, Math.sin(ang) * L.rDuct * 0.36, -0.02 * S);
            blade.rotation.set(0.35, 0, ang - Math.PI * 0.5);
            propPivot.add(blade);
        }

        const rudder = makeMesh(`stern_rudder_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.32 * S, 0.18 * S, 0.008 * S, 2, 2.5)), matSteel);
        rudder.position.set(px, py - 0.02 * S, pz - 0.18 * S);
        chassisPivot.add(rudder);

        addSocket(`thruster_fx_${sgn > 0 ? 1 : 2}`, chassisPivot, [px, py, pz - 0.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    ductGeo.dispose();
    hubGeo.dispose();
    bladeGeo.dispose();

    // 7. Hero Asymmetry: Starboard Radar Mast + Port Rescue Life-Ring & Fuel Can
    const mastZ = -L.chassisLen * 0.38;
    const mastX = -0.66 * S;
    makeStrutBetween('radar_mast_post', [mastX, L.gunwaleY - 0.04 * S, mastZ], [mastX, L.bridgeRoofY + 0.54 * S, mastZ - 0.06 * S], [L.rMast, L.rMast * 0.72], matSteel, { embed: 0.03 * S, parent: chassisPivot });
    const mastCross = makeMesh('radar_crossbar', makeRoundedBox(0.38 * S, 0.042 * S, 0.05 * S, 0.01 * S, 1, 2.5), matSteel);
    mastCross.position.set(mastX, L.bridgeRoofY + 0.34 * S, mastZ - 0.05 * S);
    chassisPivot.add(mastCross);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [mastX, L.bridgeRoofY + 0.58 * S, mastZ - 0.06 * S], {
        role: 'radar_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.075 * S, 0.095 * S, 0.018 * S, 2, 2.5)), matTrim);
    radarBar.position.set(0, 0.02 * S, 0);
    radarPivot.add(radarBar);

    makeStrutBetween('comms_whip_antenna', [mastX - 0.14 * S, L.bridgeRoofY + 0.34 * S, mastZ - 0.05 * S], [mastX - 0.18 * S, L.bridgeRoofY + 1.02 * S, mastZ - 0.16 * S], [0.012 * S, 0.006 * S], matTrim, { embed: 0.02 * S, parent: chassisPivot });

    const lifeRing = makeMesh('rescue_life_ring', new THREE.TorusGeometry(L.rRing, 0.058 * S, 8, 18), matBuoy);
    lifeRing.rotation.y = Math.PI * 0.5;
    lifeRing.position.set(L.halfW + 0.06 * S, L.gunwaleY - 0.18 * S, -L.chassisLen * 0.34);
    const jerrycan = makeMesh('port_fuel_can', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.34 * S, 0.26 * S, 0.022 * S, 2, 2.5)), matBrass);
    jerrycan.position.set(L.halfW - 0.28 * S, L.deckY + 0.19 * S, -L.chassisLen * 0.38);
    chassisPivot.add(lifeRing, jerrycan);

    // 8. Tactical Marine Lighting (Searchlights + Port/Starboard Nav Lights + Stern Light)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const slBezel = makeMesh(`searchlight_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.13 * S, 0.10 * S, 0.018 * S, 0.032 * S, 0.006 * S), matTrim);
        slBezel.position.set(sgn * (L.bridgeHalfW - 0.16 * S), L.bridgeRoofY + 0.085 * S, L.bridgeFrontZ - 0.06 * S);
        const slLens = makeMesh(`searchlight_lens_${tag}`, makeRoundedBox(0.11 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matLight, false);
        slLens.position.set(sgn * (L.bridgeHalfW - 0.16 * S), L.bridgeRoofY + 0.085 * S, L.bridgeFrontZ - 0.006 * S);
        const navLight = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.065 * S, 0.065 * S, 0.08 * S, 0.014 * S, 1, 2.6), sgn > 0 ? matNavPort : matNavStbd, false);
        navLight.position.set(sgn * (L.bridgeHalfW + 0.02 * S), L.bridgeRoofY - 0.02 * S, L.bridgeFrontZ - 0.10 * S);
        chassisPivot.add(slBezel, slLens, navLight);
    }
    const sternLight = makeMesh('stern_wake_light', makeRoundedBox(0.14 * S, 0.065 * S, 0.05 * S, 0.012 * S, 1, 2.6), matLight, false);
    sternLight.position.set(0, L.gunwaleY - 0.12 * S, -L.chassisLen * 0.5 - 0.05 * S);
    chassisPivot.add(sternLight);

    // 9. Amphibious 4x4 Flotation Wheels (Steerable Front + Driven Rear, Zero Arch Clip)
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.01 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // 10. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.34 * S, -0.62 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_boat_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(rampHost, { name: 'col_bow_ramp', type: 'box', parentNode: rampHost, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}