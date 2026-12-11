// Asset: quadruped_cargo_walker | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: rotary_mechanism (4-Leg Articulated Cargo Walker)
// Features: 4x buildMechanicalLeg + buildTelescopingPiston, flatbed cargo deck, rear ramp, roof utility turret

export const meta = {
    id: 'quadruped_cargo_walker',
    name: 'Quadruped Cargo Walker',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cargo_walker', 'articulated_walker', 'rotating_turret', 'openable_cargo_bay'],
    sceneTags: ['mech', 'walker', 'quadruped', 'cargo', 'industrial', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'frontier_olive', 'arctic_logistics'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasCargoCrates: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heavy Cargo Mule',
            values: { colorway: 'industrial_amber', accentColor: '', legSpread: 1.0, hasCargoCrates: true, openAmount: 0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Unloaded Scout',
            values: { colorway: 'frontier_olive', accentColor: '', legSpread: 0.85, hasCargoCrates: false, openAmount: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Max-Load Hauler',
            values: { colorway: 'industrial_amber', accentColor: '', legSpread: 1.2, hasCargoCrates: true, openAmount: 0.8, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Convoy',
            values: { colorway: 'arctic_logistics', accentColor: '#00E5FF', legSpread: 1.05, hasCargoCrates: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Flatbed Rig',
            values: { colorway: 'arctic_logistics', accentColor: '#FF9E2C', legSpread: 1.15, hasCargoCrates: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['modular_cargo_container', 'heavy_loader_mech', 'frontier_landing_pad', 'industrial_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildMechanicalLeg, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'frontier_olive', 'arctic_logistics'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const hasCargoCrates = options.hasCargoCrates !== undefined ? Boolean(options.hasCargoCrates) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpread, hasCargoCrates, openAmount, nightMode, scale: S });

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
        industrial_amber: {
            armor: '#D89228',
            trim: '#363D47',
            frame: '#2C313A',
            chrome: '#C4D0DC',
            crateA: '#4E6B7A',
            crateB: '#8E5238',
            rubber: '#262A30',
            glow: '#FF9E2C',
            stripe: '#22262C'
        },
        frontier_olive: {
            armor: '#586E48',
            trim: '#3A4038',
            frame: '#2B3036',
            chrome: '#B8C4D0',
            crateA: '#8B7348',
            crateB: '#4D5A48',
            rubber: '#24282C',
            glow: '#FF9E2C',
            stripe: '#D4A24C'
        },
        arctic_logistics: {
            armor: '#DCE4EC',
            trim: '#3D4856',
            frame: '#313842',
            chrome: '#C8D6E2',
            crateA: '#C94A38',
            crateB: '#3A6B9C',
            rubber: '#282D34',
            glow: '#00E5FF',
            stripe: '#D86A28'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 1.12 * S,
        hullW: 1.24 * S,
        hullH: 0.36 * S,
        hullD: 1.88 * S,
        deckY: 0.18 * S,
        cabW: 0.96 * S,
        cabH: 0.48 * S,
        cabD: 0.66 * S,
        cabZ: 0.72 * S,
        cabCenterY: 0.34 * S,
        cabTopY: 0.58 * S,
        coxaX: 0.62 * S,
        coxaZ: 0.64 * S,
        kneeX: 1.06 * S * legSpread,
        kneeZ: 0.98 * S * legSpread,
        kneeY: 0.24 * S,
        footX: 1.34 * S * legSpread,
        footZ: 1.20 * S * legSpread,
        turretZ: 0.64 * S,
        turretY: 0.68 * S,
        barrelLen: 0.74 * S,
        rampH: 0.44 * S,
        rampW: 0.94 * S,
        rSlew: 0.24 * S,
        rBeacon: 0.055 * S
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const bevelSeg = roleProfile.bevelSegments || 2;

    const matArmor = makeMat('mat_walker_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.26, metalness: 0.24, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_walker_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.18, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_walker_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_walker_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_walker_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCrateA = makeMat('mat_cargo_crate_a', 'primary_surface', {
        color: pal.crateA, roughness: 0.50, metalness: 0.12, microKind: 'panel_lines'
    });
    const matCrateB = makeMat('mat_cargo_crate_b', 'cloth_accent', {
        color: pal.crateB, roughness: 0.58, metalness: 0.08, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_walker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_walker_taillight', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.08,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.35
    });

    const decalSideMat = makeCanvasDecal('decal_walker_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(14, h - 54, w - 28, 36);
        ctx.fillStyle = '#F2C14E';
        for (let i = -2; i < 12; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 48, h - 54);
            ctx.lineTo(i * 48 + 22, h - 54);
            ctx.lineTo(i * 48 + 4, h - 18);
            ctx.lineTo(i * 48 - 18, h - 18);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 58px sans-serif';
        ctx.fillText('MULE-04', 24, 96, w - 48);
        ctx.fillStyle = '#DCE4EC';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('HEAVY CARGO // 12T MAX', 26, 144, w - 52);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.1 });

    const decalFrontMat = makeCanvasDecal('decal_walker_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F5F7FA';
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('04', w * 0.5, 118, w - 48);
        ctx.fillStyle = '#F2C14E';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('LOGISTICS', w * 0.5, 176, w - 48);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_walker_armor) matByName.mat_walker_armor.color.set(p.armor);
        if (matByName.mat_walker_trim) matByName.mat_walker_trim.color.set(p.trim);
        if (matByName.mat_cargo_crate_a) matByName.mat_cargo_crate_a.color.set(p.crateA);
        if (matByName.mat_cargo_crate_b) matByName.mat_cargo_crate_b.color.set(p.crateB);
        if (matByName.mat_walker_glow) {
            matByName.mat_walker_glow.color.set(g);
            setDayEmissive(matByName.mat_walker_glow, g, 0.35);
            setNightEmissive(matByName.mat_walker_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Chassis & Flatbed Deck ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-10, 10], y: [-14, 14], z: [-10, 10] }
    }));

    const mainHull = markNamedPart(makeMesh(
        'walker_chassis_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.055 * S, bevelSeg, smoothVal), 0.12),
        matArmor
    ));
    chassisPivot.add(mainHull);

    const bellySump = makeMesh(
        'chassis_belly_sump',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.72, 0.16 * S, L.hullD * 0.76, 0.03 * S, bevelSeg, smoothVal), 0.10),
        matFrame
    );
    bellySump.position.set(0, -L.hullH * 0.5 - 0.04 * S, -0.04 * S);
    chassisPivot.add(bellySump);

    const deckPlate = makeMesh(
        'cargo_deck_plate',
        makeRecessedPanel(L.hullW * 0.88, 0.07 * S, 1.24 * S, 0.05 * S, 0.025 * S, 0.01 * S, { upAxis: '+y' }),
        matFrame
    );
    deckPlate.position.set(0, L.deckY + 0.02 * S, -0.26 * S);
    chassisPivot.add(deckPlate);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideSkirt = makeMesh(
            `hull_side_skirt_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.24 * S, 1.02 * S, 0.022 * S, bevelSeg, smoothVal), 0.12),
            matTrim
        );
        sideSkirt.position.set(sgn * (L.hullW * 0.5 + 0.03 * S), -0.02 * S, -0.14 * S);
        chassisPivot.add(sideSkirt);

        const railTop = makeMesh(
            `deck_guard_rail_${tag}`,
            makeRoundedBox(0.055 * S, 0.055 * S, 1.18 * S, 0.014 * S, 1, 2.5),
            matTrim
        );
        railTop.position.set(sgn * (L.hullW * 0.44), L.deckY + 0.22 * S, -0.28 * S);
        chassisPivot.add(railTop);

        for (const [pIdx, pZ] of [0.24, -0.28, -0.80].entries()) {
            const post = makeMesh(
                `deck_rail_post_${tag}${pIdx}`,
                makeRoundedBox(0.05 * S, 0.22 * S, 0.05 * S, 0.01 * S, 1, 2.5),
                matFrame
            );
            post.position.set(sgn * (L.hullW * 0.44), L.deckY + 0.11 * S, pZ * S);
            chassisPivot.add(post);
        }

        const rearPillar = makeMesh(
            `rear_bumper_pillar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.12 * S, 0.02 * S, bevelSeg, smoothVal), 0.10),
            matTrim
        );
        rearPillar.position.set(sgn * (L.hullW * 0.44), 0.02 * S, -L.hullD * 0.5 - 0.02 * S);
        chassisPivot.add(rearPillar);

        const tailLight = makeMesh(
            `rear_taillight_${tag}`,
            makeRoundedBox(0.08 * S, 0.14 * S, 0.04 * S, 0.008 * S, 1, 2.4),
            matTailLight,
            false
        );
        tailLight.position.set(sgn * (L.hullW * 0.44), 0.05 * S, -L.hullD * 0.5 - 0.075 * S);
        chassisPivot.add(tailLight);
    }

    mountSurfaceDecal('decal_hull_l', mainHull, decalSideMat, [0.68 * S, 0.30 * S], {
        face: '+x', surfaceOffset: 0.0045, offsetUV: [0.16 * S, 0], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_hull_r', mainHull, decalSideMat, [0.68 * S, 0.30 * S], {
        face: '-x', surfaceOffset: 0.0045, offsetUV: [-0.16 * S, 0], conformToSurface: 'auto'
    });

    // ---- 2. Forward Armored Operator Cab ----
    const cabBody = markNamedPart(makeMesh(
        'walker_front_cab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.05 * S, bevelSeg, smoothVal, 0.88), 0.12),
        matArmor
    ));
    cabBody.position.set(0, L.cabCenterY, L.cabZ);
    chassisPivot.add(cabBody);

    const visorBay = makeMesh(
        'cab_windshield_frame',
        makeRecessedPanel(L.cabW * 0.78, 0.24 * S, 0.12 * S, 0.032 * S, 0.06 * S, 0.012 * S, { upAxis: '+z' }),
        matTrim
    );
    visorBay.position.set(0, L.cabCenterY + 0.05 * S, L.cabZ + L.cabD * 0.5 - 0.02 * S);
    chassisPivot.add(visorBay);

    const cabGlass = makeMesh(
        'cab_windshield_glass',
        makeRoundedBox(L.cabW * 0.68, 0.17 * S, 0.03 * S, 0.008 * S, 1, 2.4),
        matGlass,
        false
    );
    cabGlass.position.set(0, L.cabCenterY + 0.05 * S, L.cabZ + L.cabD * 0.5 + 0.025 * S);
    chassisPivot.add(cabGlass);

    const cabHud = makeMesh(
        'cab_interior_hud',
        makeRoundedBox(L.cabW * 0.46, 0.08 * S, 0.03 * S, 0.006 * S, 1, 2.4),
        matGlow,
        false
    );
    cabHud.position.set(0, L.cabCenterY + 0.03 * S, L.cabZ + L.cabD * 0.5 - 0.025 * S);
    chassisPivot.add(cabHud);

    const frontBumper = makeMesh(
        'cab_front_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 1.04, 0.14 * S, 0.14 * S, 0.025 * S, bevelSeg, smoothVal), 0.10),
        matRubber
    );
    frontBumper.position.set(0, -0.02 * S, L.hullD * 0.5 + 0.05 * S);
    chassisPivot.add(frontBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lampHousing = makeMesh(
            `cab_headlight_housing_${tag}`,
            makeRecessedPanel(0.16 * S, 0.12 * S, 0.09 * S, 0.02 * S, 0.04 * S, 0.008 * S, { upAxis: '+z' }),
            matFrame
        );
        lampHousing.position.set(sgn * 0.34 * S, 0.10 * S, L.hullD * 0.5 + 0.01 * S);
        chassisPivot.add(lampHousing);

        const lampLens = makeMesh(
            `cab_headlight_lens_${tag}`,
            makeRoundedBox(0.11 * S, 0.075 * S, 0.03 * S, 0.008 * S, 1, 2.4),
            matGlow,
            false
        );
        lampLens.position.set(sgn * 0.34 * S, 0.10 * S, L.hullD * 0.5 + 0.045 * S);
        chassisPivot.add(lampLens);
    }

    const nosePlate = makeMesh(
        'cab_nose_badge_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.05 * S, 0.01 * S, 1, 2.5), 0.10),
        matTrim
    );
    nosePlate.position.set(0, 0.12 * S, L.hullD * 0.5 + 0.03 * S);
    chassisPivot.add(nosePlate);
    mountSurfaceDecal('decal_cab_nose', nosePlate, decalFrontMat, [0.22 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 3. Asymmetric Hero Accents (Rear-Left Comms Mast + Right Fuel Rack + Beacon) ----
    const mastBase = makeMesh(
        'comms_mast_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.02 * S, 1, 2.5), 0.10),
        matFrame
    );
    mastBase.position.set(L.hullW * 0.48, L.deckY + 0.08 * S, -0.78 * S);
    chassisPivot.add(mastBase);

    const commsWhip = makeMesh(
        'comms_antenna_whip',
        makeRoundedBox(0.024 * S, 0.62 * S, 0.024 * S, 0.006 * S, 1, 2.5),
        matChrome
    );
    commsWhip.position.set(L.hullW * 0.48, L.deckY + 0.46 * S, -0.78 * S);
    chassisPivot.add(commsWhip);

    const fuelCanGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.10 * S, 0.03 * S], [0.10 * S, 0.34 * S],
        [0.085 * S, 0.38 * S], [0.04 * S, 0.40 * S], [0, 0.40 * S]
    ], 12);
    const fuelCan = makeMesh('side_hydraulic_canister', fuelCanGeo, matCrateB);
    fuelCan.position.set(-L.hullW * 0.5 - 0.06 * S, 0.02 * S, 0.24 * S);
    chassisPivot.add(fuelCan);
    fuelCanGeo.dispose();

    const beaconGeo = makeLatheProfile([
        [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.04 * S],
        [L.rBeacon * 0.82, 0.09 * S], [0, 0.10 * S]
    ], 12);
    const beaconMesh = makeMesh('cab_warning_beacon', beaconGeo, matGlow, false);
    beaconMesh.position.set(0.32 * S, L.cabTopY - 0.01 * S, L.cabZ + 0.16 * S);
    chassisPivot.add(beaconMesh);
    beaconGeo.dispose();

    // ---- 4. Modular Cargo Payload (Structure Knob: hasCargoCrates) ----
    if (hasCargoCrates) {
        const frontCrate = markNamedPart(makeMesh(
            'cargo_container_front',
            bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.34 * S, 0.56 * S, 0.035 * S, bevelSeg, smoothVal), 0.10),
            matCrateA
        ));
        frontCrate.position.set(0, L.deckY + 0.19 * S, 0.04 * S);
        chassisPivot.add(frontCrate);

        for (const sgn of [-1, 1]) {
            const strap = makeMesh(
                `cargo_strap_front_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.06 * S, 0.36 * S, 0.59 * S, 0.008 * S, 1, 2.4),
                matTrim
            );
            strap.position.set(sgn * 0.28 * S, L.deckY + 0.19 * S, 0.04 * S);
            chassisPivot.add(strap);
        }

        const rearCrate = makeMesh(
            'cargo_container_rear',
            bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.28 * S, 0.44 * S, 0.03 * S, bevelSeg, smoothVal), 0.10),
            matCrateB
        );
        rearCrate.position.set(-0.03 * S, L.deckY + 0.16 * S, -0.52 * S);
        chassisPivot.add(rearCrate);

        const rearLid = makeMesh(
            'cargo_container_rear_lid',
            makeRoundedBox(0.86 * S, 0.055 * S, 0.46 * S, 0.012 * S, 1, 2.5),
            matTrim
        );
        rearLid.position.set(-0.03 * S, L.deckY + 0.31 * S, -0.52 * S);
        chassisPivot.add(rearLid);
    } else {
        const winchDrumGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.12 * S, 0.04 * S], [0.08 * S, 0.05 * S],
            [0.08 * S, 0.38 * S], [0.12 * S, 0.39 * S], [0.12 * S, 0.43 * S], [0, 0.43 * S]
        ], 12);
        winchDrumGeo.rotateZ(Math.PI * 0.5);
        const winchDrum = makeMesh('flatbed_winch_drum', winchDrumGeo, matFrame);
        winchDrum.position.set(0.215 * S, L.deckY + 0.14 * S, 0.12 * S);
        chassisPivot.add(winchDrum);
        winchDrumGeo.dispose();
    }

    // ---- 5. Articulated Rear Loading Ramp (State Knob: openAmount) ----
    const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', chassisPivot, [0, -0.04 * S, -L.hullD * 0.5], {
        role: 'cargo_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const rampOffset = makeOffsetGroup(rampPivot, 'ramp_offset', { rot: [-openAmount * 1.35, 0, 0] });
    const rampPlate = makeMesh(
        'rear_loading_ramp',
        makeRecessedPanel(L.rampW, L.rampH, 0.08 * S, 0.045 * S, 0.025 * S, 0.01 * S, { upAxis: '-z' }),
        matTrim
    );
    rampPlate.position.set(0, L.rampH * 0.5, -0.02 * S);
    rampOffset.add(rampPlate);

    for (const sgn of [-1, 1]) {
        const hingeKnuckle = makeMesh(
            `ramp_hinge_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.08 * S, 0.09 * S, 0.10 * S, 0.015 * S, 1, 2.5),
            matFrame
        );
        hingeKnuckle.position.set(sgn * 0.34 * S, 0.02 * S, 0);
        rampOffset.add(hingeKnuckle);
    }

    // ---- 6. Four Articulated Mechanical Quadruped Legs + Knee Pistons ----
    let sampleLegLen = 1.2;
    const legSpecs = [
        ['l', 1, 1, 1],
        ['l', 2, 1, -1],
        ['r', 1, -1, 1],
        ['r', 2, -1, -1]
    ];
    for (const [side, idx, sx, sz] of legSpecs) {
        const leg = buildMechanicalLeg(`leg_${side}${idx}`, chassisPivot, {
            coxaPos: [sx * L.coxaX, -0.04 * S, sz * L.coxaZ],
            kneePos: [sx * L.kneeX, L.kneeY, sz * L.kneeZ],
            footPos: [sx * L.footX, -L.hipY + 0.09 * S, sz * L.footZ]
        });
        sampleLegLen = leg.legLength;

        const coxaHousing = makeMesh(
            `coxa_housing_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.035 * S, bevelSeg, smoothVal), 0.12),
            matFrame
        );
        leg.coxaPivot.add(coxaHousing);

        makeStrutBetween(
            `femur_strut_${side}${idx}`,
            [0, 0, 0],
            leg.femurEndLocal,
            [0.088 * S, 0.072 * S],
            matFrame,
            { parent: leg.femurHost }
        );

        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const femurArmor = makeMesh(
            `femur_armor_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.15 * S, leg.femurLength * 0.72, 0.03 * S, bevelSeg, smoothVal), 0.12),
            matArmor
        );
        femurArmor.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.045 * S, leg.femurEndLocal[2] * 0.5);
        femurArmor.rotation.x = femurPitch;
        leg.femurHost.add(femurArmor);

        const kneeDrum = makeMesh(
            `knee_drum_${side}${idx}`,
            makeRoundedBox(0.22 * S, 0.18 * S, 0.18 * S, 0.035 * S, bevelSeg, smoothVal),
            matFrame
        );
        const kneeArmor = makeMesh(
            `knee_armor_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.18 * S, 0.20 * S, 0.032 * S, bevelSeg, smoothVal), 0.12),
            matArmor
        );
        kneeArmor.position.set(0, 0.045 * S, 0.045 * S);
        leg.kneePivot.add(kneeDrum, kneeArmor);

        makeStrutBetween(
            `tibia_strut_${side}${idx}`,
            [0, 0, 0],
            leg.footEndLocal,
            [0.072 * S, 0.056 * S],
            matFrame,
            { parent: leg.kneePivot }
        );

        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaPlate = makeMesh(
            `tibia_armor_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, leg.tibiaLength * 0.56, 0.16 * S, 0.025 * S, bevelSeg, smoothVal), 0.12),
            matArmor
        );
        tibiaPlate.position.set(leg.footEndLocal[0] * 0.5, leg.footEndLocal[1] * 0.5, leg.footEndLocal[2] * 0.5 + 0.05 * S);
        tibiaPlate.rotation.x = -tibiaTilt;

        const footPad = makeMesh(
            `foot_pad_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.10 * S, 0.34 * S, 0.025 * S, bevelSeg, smoothVal), 0.10),
            matFrame
        );
        footPad.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);

        const footSole = makeMesh(
            `foot_sole_${side}${idx}`,
            makeRoundedBox(0.30 * S, 0.04 * S, 0.36 * S, 0.012 * S, 1, 2.4),
            matRubber
        );
        footSole.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.06 * S, leg.footEndLocal[2]);

        const footToe = makeMesh(
            `foot_toe_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.07 * S, 0.14 * S, 0.018 * S, 1, 2.5), 0.10),
            matTrim
        );
        footToe.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.01 * S, leg.footEndLocal[2] + 0.16 * S);
        leg.kneePivot.add(tibiaPlate, footPad, footSole, footToe);

        buildTelescopingPiston(
            `knee_piston_${side}${idx}`,
            leg.femurHost,
            [0, leg.femurEndLocal[1] * 0.44 - 0.08 * S, leg.femurEndLocal[2] * 0.44],
            leg.kneePivot,
            [0, leg.footEndLocal[1] * 0.36, leg.footEndLocal[2] * 0.36],
            [0.036 * S, 0.020 * S],
            { cylinder: matFrame, rod: matChrome }
        );
    }

    // ---- 7. Roof Rotary Utility Turret (Grapple / Scanner Pod — 360° Clear) ----
    const slewRingGeo = makeLatheProfile([
        [0, 0], [L.rSlew, 0], [L.rSlew, 0.06 * S], [L.rSlew * 0.85, 0.10 * S], [0, 0.10 * S]
    ], 16);
    const slewRing = makeMesh('turret_slew_ring', slewRingGeo, matFrame);
    slewRing.position.set(0, L.cabTopY - 0.015 * S, L.turretZ);
    chassisPivot.add(slewRing);
    slewRingGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const turretHousing = makeMesh(
        'utility_turret_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.22 * S, 0.52 * S, 0.035 * S, bevelSeg, smoothVal), 0.12),
        matTrim
    );
    const turretOptic = makeMesh(
        'utility_turret_optic',
        makeRecessedPanel(0.14 * S, 0.10 * S, 0.12 * S, 0.02 * S, 0.04 * S, 0.008 * S, { upAxis: '+z' }),
        matGlow,
        false
    );
    turretOptic.position.set(0.14 * S, 0.14 * S, 0.12 * S);
    const turretCounterweight = makeMesh(
        'utility_turret_vent',
        makeRecessedPanel(0.32 * S, 0.14 * S, 0.08 * S, 0.02 * S, 0.03 * S, 0.008 * S, { upAxis: '-z' }),
        matFrame
    );
    turretCounterweight.position.set(0, 0.01 * S, -0.26 * S);
    turretYaw.add(turretHousing, turretOptic, turretCounterweight);

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, 0.02 * S, 0.22 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 6] }
    }));
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.18 * S, 0] }
    }));
    const launcherGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.056 * S, L.barrelLen * 0.78],
        [0.072 * S, L.barrelLen * 0.84], [0.072 * S, L.barrelLen], [0, L.barrelLen]
    ], 12);
    launcherGeo.rotateX(Math.PI * 0.5);
    const launcherMesh = makeMesh('utility_grapple_launcher', launcherGeo, matChrome);
    recoilPivot.add(launcherMesh);
    launcherGeo.dispose();

    const shroudMesh = makeMesh(
        'utility_barrel_shroud',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, L.barrelLen * 0.54, 0.022 * S, bevelSeg, smoothVal), 0.12),
        matArmor
    );
    shroudMesh.position.set(0, 0, L.barrelLen * 0.28);
    barrelPitch.add(shroudMesh);

    // ---- 8. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.06 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('driver_seat', chassisPivot, [0, 0.22 * S, L.cabZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.deckY + 0.04 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.deckY + 0.04 * S, -0.52 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(mainHull, { name: 'col_walker_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(cabBody, { name: 'col_walker_cab', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretYaw, { name: 'col_walker_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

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
            legLength: Number(sampleLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            stridePhaseCount: 4
        }
    });
}