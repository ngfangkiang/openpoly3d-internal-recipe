// Asset: soviet_rhino_tank_turret | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot)
// Proportions: Heavy sloped Soviet Rhino tank turret with commander cupola, ERA blocks, searchlight, and 120mm/twin/siege cannon options.

export const meta = {
    id: 'soviet_rhino_tank_turret',
    name: 'Soviet Rhino Tank Turret',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'barrel_elevation', 'recoil_slide', 'pintle_mount'],
    sceneTags: ['tank', 'turret', 'soviet', 'rhino', 'military', 'armor', 'cannon', 'heavy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'soviet_olive', options: ['soviet_olive', 'red_guard', 'winter_front'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelStyle: { type: 'select', group: 'structure', default: 'heavy_120mm', options: ['heavy_120mm', 'twin_heavy', 'siege_short'] },
        hasReactiveArmor: { type: 'boolean', group: 'structure', default: true },
        hasPintleMg: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rhino 120mm Standard',
            values: { colorway: 'soviet_olive', accentColor: '', barrelStyle: 'heavy_120mm', hasReactiveArmor: true, hasPintleMg: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Siege Howitzer',
            values: { colorway: 'soviet_olive', accentColor: '', barrelStyle: 'siege_short', hasReactiveArmor: false, hasPintleMg: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Red Guard Twin Heavy',
            values: { colorway: 'red_guard', accentColor: '#FF9E2C', barrelStyle: 'twin_heavy', hasReactiveArmor: true, hasPintleMg: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Winter Night Ops',
            values: { colorway: 'winter_front', accentColor: '#FF3B4B', barrelStyle: 'heavy_120mm', hasReactiveArmor: true, hasPintleMg: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Twin Cast Turret',
            values: { colorway: 'red_guard', accentColor: '', barrelStyle: 'twin_heavy', hasReactiveArmor: false, hasPintleMg: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'soviet_rhino_tank_hull',
        'soviet_apocalypse_twin_turret',
        'military_radar_array',
        'tactical_ammo_supply_crate'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['soviet_olive', 'red_guard', 'winter_front'], 'soviet_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelStyle = pick(options.barrelStyle, ['heavy_120mm', 'twin_heavy', 'siege_short'], 'heavy_120mm');
    const hasReactiveArmor = options.hasReactiveArmor !== undefined ? Boolean(options.hasReactiveArmor) : true;
    const hasPintleMg = options.hasPintleMg !== undefined ? Boolean(options.hasPintleMg) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelStyle, hasReactiveArmor, hasPintleMg, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        soviet_olive: { armor: '#4B563E', trim: '#2E342B', steel: '#8B959E', base: '#25282C', crimson: '#B92B2B', glow: '#FF9E2C' },
        red_guard: { armor: '#7D2929', trim: '#2C282A', steel: '#9AA4AE', base: '#222428', crimson: '#D4A24C', glow: '#FF3B4B' },
        winter_front: { armor: '#C8CFD4', trim: '#3D444C', steel: '#84909C', base: '#272C32', crimson: '#B82D35', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.soviet_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isTwin = barrelStyle === 'twin_heavy';
    const isSiege = barrelStyle === 'siege_short';

    const L = strictLayout({
        S,
        rBase: 0.96 * S,
        baseH: 0.22 * S,
        rSlew: 0.78 * S,
        slewY: 0.25 * S,
        hullW: 1.54 * S,
        hullH: 0.62 * S,
        hullFrontZ: 0.88 * S,
        hullRearZ: -1.04 * S,
        roofY: 0.64 * S,
        trunnionY: 0.34 * S,
        trunnionZ: 0.82 * S,
        mantletFrontZ: 0.24 * S,
        barrelLen: (isSiege ? 1.48 : isTwin ? 2.02 : 2.18) * S,
        rBarrel: (isSiege ? 0.115 : isTwin ? 0.068 : 0.082) * S,
        rCupola: 0.26 * S,
        rFuelDrum: 0.145 * S,
        recoilStroke: (isSiege ? 0.20 : 0.26) * S
    });

    const matArmor = makeMat('mat_rhino_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.56,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_rhino_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.80,
        microKind: 'metal', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_rhino_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGear = makeMat('mat_rhino_slew_gear', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_rhino_base_pad', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matCrimson = makeMat('mat_rhino_crimson', 'cloth_accent', {
        color: pal.crimson, roughness: 0.68, metalness: 0.05, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_rhino_optic_glass', 'glass_clear', {
        color: '#6BB6D6', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_rhino_searchlight', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.soviet_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rhino_armor) matByName.mat_rhino_armor.color.set(p.armor);
        if (matByName.mat_rhino_trim) matByName.mat_rhino_trim.color.set(p.trim);
        if (matByName.mat_rhino_steel) matByName.mat_rhino_steel.color.set(p.steel);
        if (matByName.mat_rhino_slew_gear) matByName.mat_rhino_slew_gear.color.set(p.steel);
        if (matByName.mat_rhino_base_pad) matByName.mat_rhino_base_pad.color.set(p.base);
        if (matByName.mat_rhino_crimson) matByName.mat_rhino_crimson.color.set(p.crimson);
        if (matByName.mat_rhino_searchlight) {
            matByName.mat_rhino_searchlight.color.set(g);
            setDayEmissive(matByName.mat_rhino_searchlight, g, 0.28);
            setNightEmissive(matByName.mat_rhino_searchlight, g, 1.65);
        }
    });

    // ---- 1. Static Hull Ring Pedestal (strictly below slewY for 360-deg turret sweep clearance) ----
    const baseRingGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.07 * S],
        [L.rBase * 0.92, 0.12 * S],
        [L.rSlew * 1.07, 0.14 * S],
        [L.rSlew * 1.07, L.baseH],
        [L.rSlew * 0.94, L.baseH + 0.025 * S],
        [0, L.baseH + 0.025 * S]
    ], 24);
    const basePedestal = markNamedPart(makeMesh('turret_ring_pedestal', bakeConvexEdgeHighlight(baseRingGeo), matBase));
    animGroup.add(basePedestal);

    const slewCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(28, L.rSlew * 1.03, L.rSlew * 0.95, 0.45), 0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('turret_slew_ring_gear', slewCogGeo, matGear));
    slewGear.position.set(0, L.slewY - 0.015 * S, 0);
    animGroup.add(slewGear);

    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0.020 * S, 0.032 * S], [0, 0.032 * S]], 6);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const bolt = makeMesh(`base_flange_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(Math.cos(ang) * L.rBase * 0.89, 0.115 * S, Math.sin(ang) * L.rBase * 0.89);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const lugGeo = makeRoundedBox(0.16 * S, 0.09 * S, 0.22 * S, 0.018 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const lug = makeMesh(`base_deck_lug_${i + 1}`, lugGeo, matTrim);
        lug.position.set(Math.cos(ang) * (L.rBase * 0.94), 0.048 * S, Math.sin(ang) * (L.rBase * 0.94));
        lug.rotation.y = -ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // ---- 2. Turret Yaw Pivot (360-deg continuous slew) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    // Main sloped Soviet Rhino turret hull side-profile extruded along X (u -> +Z, v -> +Y)
    const hullProfile2D = [
        [-1.02 * S, 0.06 * S],
        [-0.78 * S, 0.00 * S],
        [0.74 * S, 0.00 * S],
        [0.88 * S, 0.18 * S],
        [0.78 * S, 0.56 * S],
        [0.44 * S, 0.63 * S],
        [-0.86 * S, 0.62 * S],
        [-1.06 * S, 0.44 * S]
    ];
    const mainHullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile2D, L.hullW * 0.74, 0.045 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.04 * S }));
    const mainHull = markNamedPart(makeMesh('turret_main_hull', mainHullGeo, matArmor));
    turretYaw.add(mainHull);

    // Tapered sloped armored side cheeks (wide mid-turret, angled front cheeks)
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.52 * S, 1.48 * S, 0.042 * S, 2, 2.35, 0.84));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`turret_side_cheek_${tag}`, cheekGeo, matArmor));
        cheek.position.set(sgn * 0.64 * S, 0.30 * S, -0.06 * S);
        cheek.rotation.y = -sgn * 0.08;
        turretYaw.add(cheek);

        // Angled front cheek glacis wedges flanking the gun mantlet
        const frontWedge = makeMesh(`turret_front_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.46 * S, 0.36 * S, 0.036 * S, 2, 2.4, 0.86)), matArmor);
        frontWedge.position.set(sgn * 0.50 * S, 0.29 * S, 0.68 * S);
        frontWedge.rotation.y = sgn * 0.34;
        turretYaw.add(frontWedge);
    }
    cheekGeo.dispose();

    // Stepped top armored roof deck (inset to prevent Z-fighting)
    const roofDeck = markNamedPart(makeMesh('turret_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.06 * S, 1.46 * S, 0.022 * S, 2, 2.45)), matArmor));
    roofDeck.position.set(0, L.roofY + 0.012 * S, -0.14 * S);
    turretYaw.add(roofDeck);

    // Heavy trunnion mantlet cradle cheeks framing the cannon breech
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.40 * S, 0.34 * S, 0.020 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const cradle = makeMesh(`turret_mantlet_cradle_${sgn > 0 ? 'l' : 'r'}`, cradleGeo, matTrim);
        cradle.position.set(sgn * (isTwin ? 0.36 : 0.28) * S, L.trunnionY, L.trunnionZ - 0.04 * S);
        turretYaw.add(cradle);
    }
    cradleGeo.dispose();

    // Rear bustle armored stowage bin + recessed exhaust/vent louver
    const bustleBin = markNamedPart(makeMesh('turret_rear_bustle_bin', bakeConvexEdgeHighlight(makeRoundedBox(1.14 * S, 0.38 * S, 0.34 * S, 0.032 * S, 2, 2.4)), matTrim));
    bustleBin.position.set(0, 0.34 * S, -1.08 * S);
    turretYaw.add(bustleBin);

    const rearLouver = makeMesh('turret_bustle_louver', makeRecessedPanel(0.54 * S, 0.20 * S, 0.06 * S, 0.035 * S, 0.03 * S, 0.008 * S, { face: '-z' }), matSteel);
    rearLouver.position.set(0, 0.35 * S, -1.24 * S);
    turretYaw.add(rearLouver);

    // External rear spare fuel drum + twin steel cinch straps (back-3/4 silhouette detail)
    const drumGeo = makeLatheProfile([
        [0, -0.34 * S],
        [L.rFuelDrum * 0.92, -0.34 * S],
        [L.rFuelDrum, -0.30 * S],
        [L.rFuelDrum, -0.11 * S],
        [L.rFuelDrum * 1.07, -0.09 * S],
        [L.rFuelDrum, -0.07 * S],
        [L.rFuelDrum, 0.07 * S],
        [L.rFuelDrum * 1.07, 0.09 * S],
        [L.rFuelDrum, 0.11 * S],
        [L.rFuelDrum, 0.30 * S],
        [L.rFuelDrum * 0.92, 0.34 * S],
        [0, 0.34 * S]
    ], 16);
    drumGeo.rotateZ(Math.PI * 0.5);
    const fuelDrum = markNamedPart(makeMesh('turret_rear_fuel_drum', drumGeo, matCrimson));
    fuelDrum.position.set(0, 0.54 * S, -1.16 * S);
    turretYaw.add(fuelDrum);

    const strapGeo = new THREE.TorusGeometry(L.rFuelDrum * 1.03, 0.016 * S, 8, 18);
    strapGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-0.20 * S, 0.20 * S]) {
        const strap = makeMesh(`fuel_drum_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matSteel);
        strap.position.set(sx, 0.54 * S, -1.16 * S);
        turretYaw.add(strap);
    }
    strapGeo.dispose();

    // Side tactical storage locker (right flank asymmetry) + welded steel grab rails
    const sideLocker = makeMesh('turret_side_tool_locker', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.56 * S, 0.022 * S, 2, 2.4)), matTrim);
    sideLocker.position.set(-0.82 * S, 0.30 * S, -0.46 * S);
    turretYaw.add(sideLocker);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`turret_grab_rail_${tag}`, makeTaperedTube([
            [sgn * 0.74 * S, 0.50 * S, -0.56 * S],
            [sgn * 0.85 * S, 0.50 * S, -0.50 * S],
            [sgn * 0.85 * S, 0.50 * S, 0.12 * S],
            [sgn * 0.74 * S, 0.50 * S, 0.18 * S]
        ], 0.018 * S, 16, 8), matSteel);
        turretYaw.add(rail);
    }

    // Smoke grenade discharger clusters (3 tubes per cheek)
    const smokeTubeGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.036 * S, 0.21 * S],
        [0.026 * S, 0.21 * S],
        [0.026 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 10);
    smokeTubeGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rackBase = makeMesh(`smoke_rack_base_${tag}`, makeRoundedBox(0.11 * S, 0.10 * S, 0.20 * S, 0.015 * S, 1, 2.5), matTrim);
        rackBase.position.set(sgn * 0.76 * S, 0.44 * S, 0.36 * S);
        turretYaw.add(rackBase);
        for (let t = 0; t < 3; t++) {
            const tube = makeMesh(`smoke_launcher_${tag}_${t + 1}`, smokeTubeGeo, matSteel);
            tube.position.set(sgn * (0.81 * S), 0.46 * S + t * 0.02 * S, 0.32 * S + t * 0.055 * S);
            tube.rotation.set(-0.32 - t * 0.06, sgn * (0.34 + t * 0.12), 0);
            turretYaw.add(tube);
        }
    }
    smokeTubeGeo.dispose();

    // ---- 3. Commander Cupola (+X asymmetric), Articulated Hatch & Loader Hatch (-X) ----
    const cupolaBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rCupola * 1.12, 0],
        [L.rCupola * 1.06, 0.08 * S],
        [L.rCupola, 0.18 * S],
        [L.rCupola * 0.94, 0.20 * S],
        [0, 0.20 * S]
    ], 18);
    const cupola = markNamedPart(makeMesh('commander_cupola', bakeConvexEdgeHighlight(cupolaBaseGeo), matArmor));
    cupola.position.set(0.30 * S, L.roofY + 0.02 * S, -0.26 * S);
    turretYaw.add(cupola);

    const periscopeGeo = makeRoundedBox(0.085 * S, 0.055 * S, 0.055 * S, 0.010 * S, 1, 2.5);
    const glassBlockGeo = makeRoundedBox(0.062 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    for (let p = 0; p < 4; p++) {
        const ang = (p * Math.PI * 0.5) + Math.PI * 0.18;
        const pHost = makeMesh(`cupola_periscope_${p + 1}`, periscopeGeo, matTrim);
        pHost.position.set(0.30 * S + Math.sin(ang) * (L.rCupola * 0.96), L.roofY + 0.15 * S, -0.26 * S + Math.cos(ang) * (L.rCupola * 0.96));
        pHost.rotation.y = ang;
        turretYaw.add(pHost);

        const pGlass = makeMesh(`cupola_optic_${p + 1}`, glassBlockGeo, matGlass, false);
        pGlass.position.set(0.30 * S + Math.sin(ang) * (L.rCupola * 1.07), L.roofY + 0.15 * S, -0.26 * S + Math.cos(ang) * (L.rCupola * 1.07));
        pGlass.rotation.y = ang;
        turretYaw.add(pGlass);
    }
    periscopeGeo.dispose();
    glassBlockGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretYaw, [0.30 * S, L.roofY + 0.22 * S, -0.26 * S - L.rCupola * 0.88], {
        role: 'commander_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }
    }));
    const hatchLidGeo = makeLatheProfile([
        [0, 0],
        [L.rCupola * 0.90, 0],
        [L.rCupola * 0.86, 0.055 * S],
        [L.rCupola * 0.45, 0.08 * S],
        [0, 0.08 * S]
    ], 16);
    const hatchLid = makeMesh('commander_hatch_lid', bakeConvexEdgeHighlight(hatchLidGeo), matArmor);
    hatchLid.position.set(0, 0, L.rCupola * 0.88);
    hatchPivot.add(hatchLid);

    // Loader's circular hatch (-X right roof)
    const loaderHatchGeo = makeLatheProfile([
        [0, 0],
        [0.21 * S, 0],
        [0.20 * S, 0.05 * S],
        [0.14 * S, 0.075 * S],
        [0, 0.075 * S]
    ], 16);
    const loaderHatch = makeMesh('loader_roof_hatch', bakeConvexEdgeHighlight(loaderHatchGeo), matTrim);
    loaderHatch.position.set(-0.30 * S, L.roofY + 0.035 * S, -0.24 * S);
    turretYaw.add(loaderHatch);

    // ---- 4. Asymmetric Searchlight Pod (-X Front Cheek) & Whip Radio Antenna (+X Rear) ----
    const lightBracket = makeStrutBetween('searchlight_bracket', [-0.46 * S, 0.50 * S, 0.58 * S], [-0.52 * S, 0.62 * S, 0.72 * S], 0.024 * S, matSteel, { embed: 0.02 * S, parent: turretYaw });
    void lightBracket;
    const lightHousingGeo = makeLatheProfile([
        [0, -0.09 * S],
        [0.095 * S, -0.09 * S],
        [0.125 * S, 0.04 * S],
        [0.125 * S, 0.11 * S],
        [0.105 * S, 0.11 * S],
        [0.105 * S, 0.07 * S],
        [0, 0.07 * S]
    ], 14);
    lightHousingGeo.rotateX(Math.PI * 0.5);
    const searchlightHousing = markNamedPart(makeMesh('turret_ir_searchlight', lightHousingGeo, matTrim));
    searchlightHousing.position.set(-0.52 * S, 0.64 * S, 0.73 * S);
    turretYaw.add(searchlightHousing);

    const lightCoreGeo = new THREE.SphereGeometry(0.095 * S, 12, 10);
    lightCoreGeo.scale(1, 1, 0.42);
    const searchlightCore = makeMesh('turret_searchlight_lens', lightCoreGeo, matGlow, false);
    searchlightCore.position.set(-0.52 * S, 0.64 * S, 0.81 * S);
    turretYaw.add(searchlightCore);

    const antBaseGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.045 * S, 0.08 * S], [0.030 * S, 0.16 * S], [0, 0.16 * S]], 10);
    const antBase = makeMesh('radio_antenna_base', antBaseGeo, matTrim);
    antBase.position.set(0.50 * S, L.roofY + 0.03 * S, -0.78 * S);
    turretYaw.add(antBase);

    const antWhip = markNamedPart(makeMesh('radio_antenna_whip', makeTaperedTube([
        [0.50 * S, L.roofY + 0.16 * S, -0.78 * S],
        [0.51 * S, L.roofY + 0.78 * S, -0.86 * S],
        [0.53 * S, L.roofY + 1.38 * S, -1.00 * S]
    ], [0.015 * S, 0.010 * S, 0.005 * S], 14, 8), matSteel));
    turretYaw.add(antWhip);

    // ---- 5. Conditional Explosive Reactive Armor (ERA) Bricks ----
    if (hasReactiveArmor) {
        const eraBrickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.21 * S, 0.25 * S, 0.016 * S, 1, 2.4));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let b = 0; b < 3; b++) {
                const brick = makeMesh(`era_side_brick_${tag}_${b + 1}`, eraBrickGeo, matArmor);
                brick.position.set(sgn * 0.82 * S, 0.30 * S, 0.44 * S - b * 0.30 * S);
                brick.rotation.y = -sgn * 0.08;
                turretYaw.add(brick);
            }
            const frontEra = makeMesh(`era_front_brick_${tag}`, eraBrickGeo, matArmor);
            frontEra.position.set(sgn * 0.56 * S, 0.32 * S, 0.84 * S);
            frontEra.rotation.set(-0.18, sgn * 0.34, 0);
            turretYaw.add(frontEra);
        }
        eraBrickGeo.dispose();
    }

    // ---- 6. Conditional Roof Pintle Heavy Machine Gun (+X Cupola Rail) ----
    if (hasPintleMg) {
        const mgPost = makeStrutBetween('pintle_mg_post', [0.30 * S + L.rCupola * 0.72, L.roofY + 0.16 * S, -0.06 * S], [0.30 * S + L.rCupola * 0.78, L.roofY + 0.40 * S, 0.00 * S], 0.022 * S, matSteel, { embed: 0.02 * S, parent: turretYaw });
        void mgPost;
        const mgReceiver = markNamedPart(makeMesh('pintle_mg_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.105 * S, 0.34 * S, 0.016 * S, 1, 2.5)), matTrim));
        mgReceiver.position.set(0.30 * S + L.rCupola * 0.78, L.roofY + 0.43 * S, 0.06 * S);
        turretYaw.add(mgReceiver);

        const mgBarrelGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.40 * S], [0.030 * S, 0.44 * S], [0.022 * S, 0.48 * S], [0, 0.48 * S]], 10);
        mgBarrelGeo.rotateX(Math.PI * 0.5);
        const mgBarrel = makeMesh('pintle_mg_barrel', mgBarrelGeo, matSteel);
        mgBarrel.position.set(0.30 * S + L.rCupola * 0.78, L.roofY + 0.44 * S, 0.22 * S);
        turretYaw.add(mgBarrel);

        const mgAmmoBox = makeMesh('pintle_mg_ammo_box', makeRoundedBox(0.095 * S, 0.11 * S, 0.14 * S, 0.014 * S, 1, 2.5), matCrimson);
        mgAmmoBox.position.set(0.30 * S + L.rCupola * 0.78 + 0.085 * S, L.roofY + 0.41 * S, 0.08 * S);
        turretYaw.add(mgAmmoBox);
    }

    // ---- 7. Tactical Soviet Red Star & Unit Stencil Decals ----
    const matStarDecal = makeCanvasDecal('mat_rhino_insignia', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.30;
        const cy = h * 0.50;
        const rOuter = h * 0.38;
        const rInner = rOuter * 0.40;
        ctx2d.fillStyle = '#C92A2A';
        ctx2d.strokeStyle = '#F2E5C6';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rr = i % 2 === 0 ? rOuter : rInner;
            const px = cx + Math.cos(ang) * rr;
            const py = cy + Math.sin(ang) * rr;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.stroke();

        ctx2d.fillStyle = '#F2E5C6';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('042', w * 0.54, h * 0.52, w * 0.40);
    }, { width: 512, height: 256, roughness: 0.58, metalness: 0.05 });

    mountSurfaceDecal('turret_insignia_l', mainHull, matStarDecal, [0.46 * S, 0.23 * S], {
        face: '+x', offsetUV: [-0.28 * S, 0.06 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: turretYaw
    });
    mountSurfaceDecal('turret_insignia_r', mainHull, matStarDecal, [0.46 * S, 0.23 * S], {
        face: '-x', offsetUV: [0.28 * S, 0.06 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: turretYaw
    });

    const matRearStencil = makeCanvasDecal('mat_rhino_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2228';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2E5C6';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RHINO-IV', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.55, metalness: 0.08 });
    mountSurfaceDecal('turret_rear_plate_stencil', bustleBin, matRearStencil, [0.34 * S, 0.14 * S], {
        face: '+y', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: turretYaw
    });

    // ---- 8. Barrel Pitch Pivot & Prismatic Recoil Slide ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionY, L.trunnionZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 8] }
    }));

    const mantletW = (isTwin ? 0.62 : 0.46) * S;
    const mantletShield = markNamedPart(makeMesh('gun_mantlet_shield', bakeConvexEdgeHighlight(makeRoundedBox(mantletW, 0.34 * S, 0.30 * S, 0.055 * S, 2, 2.3)), matTrim));
    mantletShield.position.set(0, 0, 0.08 * S);
    barrelPitch.add(mantletShield);

    const coaxGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.24 * S], [0, 0.24 * S]], 8);
    coaxGeo.rotateX(Math.PI * 0.5);
    const coaxMg = makeMesh('coaxial_mg_barrel', coaxGeo, matSteel);
    coaxMg.position.set(-mantletW * 0.34, 0.04 * S, 0.20 * S);
    barrelPitch.add(coaxMg);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, L.mantletFrontZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelOffsetsX = isTwin ? [-0.155 * S, 0.155 * S] : [0];
    const rB = L.rBarrel;
    const bLen = L.barrelLen;
    const barrelLatheGeo = makeLatheProfile([
        [0, -0.06 * S],
        [rB * 1.48, -0.06 * S],
        [rB * 1.48, 0.34 * S],
        [rB * 1.18, 0.38 * S],
        [rB * 1.12, bLen * 0.38],
        [rB * 1.42, bLen * 0.42],
        [rB * 1.42, bLen * 0.58],
        [rB * 1.04, bLen * 0.62],
        [rB * 0.94, bLen - 0.18 * S],
        [rB * 1.18, bLen - 0.16 * S],
        [rB * 1.18, bLen],
        [rB * 0.68, bLen],
        [rB * 0.68, bLen - 0.14 * S],
        [0, bLen - 0.14 * S]
    ], 16);
    barrelLatheGeo.rotateX(Math.PI * 0.5);

    const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(rB * 2.75, rB * 2.55, 0.28 * S, 0.022 * S, 2, 2.35));
    const baffleGeo = makeRoundedBox(rB * 2.95, rB * 2.35, 0.045 * S, 0.008 * S, 1, 2.5);

    for (let idx = 0; idx < barrelOffsetsX.length; idx++) {
        const bx = barrelOffsetsX[idx];
        const suffix = isTwin ? (idx === 0 ? '_r' : '_l') : '';
        const barrelMesh = markNamedPart(makeMesh(`main_cannon_barrel${suffix}`, barrelLatheGeo, matSteel));
        barrelMesh.position.set(bx, 0, 0);
        recoilPivot.add(barrelMesh);

        const muzzleBrake = markNamedPart(makeMesh(`muzzle_brake${suffix}`, brakeGeo, matTrim));
        muzzleBrake.position.set(bx, 0, bLen - 0.10 * S);
        recoilPivot.add(muzzleBrake);

        for (let bf = 0; bf < 2; bf++) {
            const baffle = makeMesh(`muzzle_baffle${suffix}_${bf + 1}`, baffleGeo, matSteel);
            baffle.position.set(bx, 0, bLen - 0.16 * S + bf * 0.11 * S);
            recoilPivot.add(baffle);
        }
    }
    barrelLatheGeo.dispose();
    brakeGeo.dispose();
    baffleGeo.dispose();

    if (isSiege) {
        const recoilCylGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.56 * S], [0.036 * S, 0.60 * S], [0, 0.60 * S]], 12);
        recoilCylGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const cyl = makeMesh(`siege_recoil_cylinder_${sgn > 0 ? 'l' : 'r'}`, recoilCylGeo, matTrim);
            cyl.position.set(sgn * 0.18 * S, -0.06 * S, -0.04 * S);
            recoilPivot.add(cyl);
        }
        recoilCylGeo.dispose();
    }

    // ---- 9. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, bLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretYaw, [0.30 * S + L.rCupola * 0.78, L.roofY + 0.36 * S, 0.00 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    addAutoCollider(basePedestal, { name: 'col_turret_ring', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_turret_hull', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_turret_barrel', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}