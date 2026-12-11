// Asset: rts_ore_cart | Pack: construction | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized RTS 4-wheeled ore hauler with flared timber-iron hopper, articulated tailgate, tow hitch & glowing ore crystals
export const meta = {
    id: 'rts_ore_cart',
    name: 'RTS Ore Cart',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'resource_hauler', 'dumping_hopper', 'customizable_colorway'],
    sceneTags: ['rts', 'ore_cart', 'mining', 'harvester', 'resource', 'vehicle', 'construction', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    socketDescriptions: {
        driver_seat: 'Front operator bench for an RTS worker or cart driver',
        cargo_slot_1: 'Hopper bed center for ore loads, crates, or resource pickups'
    },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_guild', options: ['iron_guild', 'crimson_forge', 'cobalt_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.95, max: 2.85, step: 0.15 },
        hasOreLoad: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Guild Hauler', values: { colorway: 'iron_guild', accentColor: '', bedLength: 2.35, hasOreLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Empty Cart', values: { colorway: 'cobalt_syndicate', accentColor: '', bedLength: 1.95, hasOreLoad: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Forge Dumper', values: { colorway: 'crimson_forge', accentColor: '', bedLength: 2.85, hasOreLoad: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Crystal Shift', values: { colorway: 'cobalt_syndicate', accentColor: '#00E5FF', bedLength: 2.50, hasOreLoad: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Gate Empty Rig', values: { colorway: 'crimson_forge', accentColor: '#FF9E2C', bedLength: 2.20, hasOreLoad: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_ore_refinery', 'rts_mining_excavator', 'rts_resource_depot', 'rts_worker_engineer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_guild', 'crimson_forge', 'cobalt_syndicate'], 'iron_guild');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.95, 2.85, 2.35);
    const hasOreLoad = options.hasOreLoad !== undefined ? Boolean(options.hasOreLoad) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasOreLoad, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_guild:       { wood: '#8E623A', paint: '#D48A2A', iron: '#3A414A', brass: '#D4A24C', rim: '#A8B4C0', ore: '#FF9E2C', rock: '#484E58', badgeBg: '#2A2F38' },
        crimson_forge:    { wood: '#6E462B', paint: '#C93B4B', iron: '#323740', brass: '#E0AE52', rim: '#B8B0A4', ore: '#FF3B6B', rock: '#423D44', badgeBg: '#3B1E24' },
        cobalt_syndicate: { wood: '#7D5C3E', paint: '#2F6FD6', iron: '#2E3642', brass: '#C8A95A', rim: '#B8C6D6', ore: '#00E5FF', rock: '#3B4450', badgeBg: '#1C2B42' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_guild;
    const oreHex = resolveHex(accentColor, pal.ore);

    const bedL = bedLength * S;
    const hopperL = bedLength * 0.74 * S;
    const hopperZ = -0.18 * S;
    const L = strictLayout({
        S,
        bedL,
        bedW: 1.44 * S,
        rWheel: 0.40 * S,
        tireW: 0.24 * S,
        trackHalfW: 0.84 * S,
        railX: 0.44 * S,
        chassisY: 0.54 * S,
        bedFloorY: 0.88 * S,
        bedH: 0.62 * S,
        bedTopY: 1.50 * S,
        hopperL,
        hopperZ,
        hopperFrontZ: hopperZ + hopperL * 0.5,
        hopperRearZ: hopperZ - hopperL * 0.5,
        frontAxleZ: bedLength * 0.31 * S,
        rearAxleZ: -bedLength * 0.31 * S,
        hasOreLoad
    });

    const matWood = makeMat('mat_cart_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03 });
    const matPaint = makeMat('mat_cart_paint', 'primary_surface', { color: pal.paint, roughness: 0.34, metalness: 0.22, hdrClearcoat: 0.48 });
    const matIron = makeMat('mat_cart_iron', 'secondary_trim', { color: pal.iron, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.84, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matRock = makeMat('mat_ore_rock', 'stone_mineral', { color: pal.rock, roughness: 0.88, metalness: 0.04 });
    const matRope = makeMat('mat_cart_rope', 'cloth_accent', { color: '#C4A472', roughness: 0.84, metalness: 0.0, microKind: 'woven_basket' });
    const matTire = makeMat('mat_cart_tire', 'secondary_trim', { color: '#22262E', roughness: 0.86, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_cart_rim', 'metal_hardware', { color: pal.rim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_cart_rotor', 'metal_hardware', { color: '#636B76', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_cart_caliper', 'primary_surface', { color: pal.paint, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x' });
    const matOreCrystal = makeMat('mat_ore_crystal', 'emissive_core', {
        color: oreHex, roughness: 0.14, metalness: 0.18,
        emissive: oreHex, emissiveIntensity: nightMode ? 1.40 : 0.26,
        dayEmissive: oreHex, dayEmissiveIntensity: 0.26,
        nightEmissive: oreHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.12, metalness: 0.06,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.45,
        nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_guild;
        const ox = rHex(applied.accentColor, p.ore);
        if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
        if (matByName.mat_cart_paint) matByName.mat_cart_paint.color.set(p.paint);
        if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
        if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
        if (matByName.mat_cart_rim) matByName.mat_cart_rim.color.set(p.rim);
        if (matByName.mat_cart_caliper) matByName.mat_cart_caliper.color.set(p.paint);
        if (matByName.mat_ore_rock) matByName.mat_ore_rock.color.set(p.rock);
        if (matByName.mat_ore_crystal) {
            matByName.mat_ore_crystal.color.set(ox);
            setDayEmissive(matByName.mat_ore_crystal, ox, 0.26);
            setNightEmissive(matByName.mat_ore_crystal, ox, 1.40);
        }
        if (matByName.mat_lantern_glow) {
            setDayEmissive(matByName.mat_lantern_glow, '#FF9E2C', 0.25);
            setNightEmissive(matByName.mat_lantern_glow, '#FF9E2C', 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Undercarriage Rails, Cross-Members, Bumpers & Suspension
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.14 * S, L.bedL * 1.02, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`chassis_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matIron));
        rail.position.set(sgn * L.railX, L.chassisY, 0);
        chassisPivot.add(rail);
    }
    railGeo.dispose();

    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railX * 2.02, 0.11 * S, 0.13 * S, 0.014 * S, 1, 2.5));
    for (const [tag, cz] of [['f', L.frontAxleZ], ['m', 0], ['r', L.rearAxleZ]]) {
        const cross = makeMesh(`chassis_cross_${tag}`, crossGeo, matIron);
        cross.position.set(0, L.chassisY, cz);
        chassisPivot.add(cross);
    }
    crossGeo.dispose();

    const fBumper = markNamedPart(makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.16 * S, 0.15 * S, 0.022 * S, 2, 2.4)), matIron));
    fBumper.position.set(0, L.chassisY + 0.01 * S, L.bedL * 0.52);
    const rBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(1.14 * S, 0.15 * S, 0.14 * S, 0.020 * S, 2, 2.4)), matIron);
    rBumper.position.set(0, L.chassisY + 0.01 * S, -L.bedL * 0.50);
    chassisPivot.add(fBumper, rBumper);

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.bedFloorY - L.chassisY - 0.04 * S, L.hopperL * 0.94, 0.014 * S, 1, 2.6));
    for (const [bTag, bx] of [['l', L.railX], ['c', 0], ['r', -L.railX]]) {
        const bolster = makeMesh(`bed_bolster_${bTag}`, bolsterGeo, matWood);
        bolster.position.set(bx, (L.chassisY + L.bedFloorY) * 0.5, L.hopperZ);
        chassisPivot.add(bolster);
    }
    bolsterGeo.dispose();

    // 2. Wheels, Axles, Suspension Blocks & Mudguard Fenders
    const suspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.28 * S, 0.016 * S, 1, 2.5));
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.032 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const susp = makeMesh(`suspension_${axleTag}${side}`, suspGeo, matIron);
            susp.position.set(sgn * L.railX, (L.rWheel + L.chassisY) * 0.5, zPos);
            chassisPivot.add(susp);

            const fender = makeMesh(`fender_${axleTag}${side}`, flareGeo, matPaint);
            fender.position.set(sgn * L.trackHalfW, L.rWheel, zPos);
            chassisPivot.add(fender);

            makeStrutBetween(
                `fender_stay_${axleTag}${side}`,
                [sgn * L.railX, L.chassisY + 0.04 * S, zPos],
                [sgn * (L.trackHalfW - 0.04 * S), L.rWheel + L.rWheel + 0.03 * S, zPos],
                0.022 * S, matIron, { parent: chassisPivot, embed: 0.02 * S }
            );

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    suspGeo.dispose();
    flareGeo.dispose();

    // 3. Flared Open-Top Ore Hopper Bed (Floor, Side Walls, Front Bulkhead, Steel Ribs & Rivets)
    const floorDeck = markNamedPart(makeMesh('hopper_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.92, 0.08 * S, L.hopperL, 0.016 * S, 2, 2.5)), matWood));
    floorDeck.position.set(0, L.bedFloorY, L.hopperZ);
    floorDeck.userData.aoOccluder = false;
    chassisPivot.add(floorDeck);

    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.bedH, L.hopperL, 0.016 * S, 2, 2.4));
    const topRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.075 * S, L.hopperL + 0.04 * S, 0.016 * S, 2, 2.4));
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.bedH + 0.04 * S, 0.075 * S, 0.010 * S, 1, 2.6));
    const plateGeo = makeRecessedPanel(0.055 * S, 0.30 * S, 0.62 * S, 0.022 * S, 0.018 * S, 0.008 * S, { upAxis: '+x' });
    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

    const matPlaque = makeCanvasDecal('mat_cart_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.paint;
        ctx2d.fillRect(30, 30, w - 60, 44);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORE-04', w * 0.5, h * 0.56, w - 80);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('GUILD HAULER', w * 0.5, h * 0.82, w - 80);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.22 });

    const sideTilt = 0.17;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.bedW * 0.45 + Math.sin(sideTilt) * L.bedH * 0.5);
        const wallY = L.bedFloorY + L.bedH * 0.48;
        const wall = markNamedPart(makeMesh(`hopper_wall_${tag}`, sideWallGeo, matWood));
        wall.position.set(wallX, wallY, L.hopperZ);
        wall.rotation.z = -sgn * sideTilt;
        wall.userData.aoOccluder = false;
        chassisPivot.add(wall);

        const rim = makeMesh(`hopper_rim_${tag}`, topRimGeo, matIron);
        rim.position.set(sgn * (L.bedW * 0.45 + Math.sin(sideTilt) * L.bedH), L.bedTopY, L.hopperZ);
        rim.rotation.z = -sgn * sideTilt;
        chassisPivot.add(rim);

        for (let ri = 0; ri < 3; ri++) {
            const rz = L.hopperZ + (ri - 1) * (L.hopperL * 0.36);
            const rib = makeMesh(`hopper_rib_${tag}_${ri + 1}`, ribGeo, matIron);
            rib.position.set(wallX + sgn * 0.044 * S, wallY, rz);
            rib.rotation.z = -sgn * sideTilt;
            chassisPivot.add(rib);

            const riv = makeMesh(`hopper_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
            riv.position.set(wallX + sgn * 0.072 * S, wallY + 0.19 * S, rz);
            chassisPivot.add(riv);
        }

        const sidePlate = makeMesh(`hopper_plate_${tag}`, plateGeo, matPaint);
        sidePlate.position.set(wallX + sgn * 0.048 * S, wallY + 0.01 * S, L.hopperZ);
        if (sgn < 0) sidePlate.rotation.y = Math.PI;
        sidePlate.rotation.z = -sgn * sideTilt;
        chassisPivot.add(sidePlate);

        mountSurfaceDecal(`cart_plaque_${tag}`, sidePlate, matPlaque, [0.50 * S, 0.22 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.0045 * S,
            parent: chassisPivot
        });
    }
    sideWallGeo.dispose();
    topRimGeo.dispose();
    ribGeo.dispose();
    plateGeo.dispose();
    rivetGeo.dispose();

    const frontBulkhead = markNamedPart(makeMesh('hopper_front_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 1.06, L.bedH + 0.14 * S, 0.095 * S, 0.018 * S, 2, 2.4, 1.08)), matWood));
    frontBulkhead.position.set(0, L.bedFloorY + (L.bedH + 0.14 * S) * 0.48, L.hopperFrontZ);
    frontBulkhead.userData.aoOccluder = false;
    const frontCap = makeMesh('hopper_front_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 1.12, 0.08 * S, 0.13 * S, 0.016 * S, 2, 2.4)), matIron);
    frontCap.position.set(0, L.bedTopY + 0.13 * S, L.hopperFrontZ);
    chassisPivot.add(frontBulkhead, frontCap);

    // 4. Articulated Rear Dump Tailgate (tailgate_pivot -> tailgate_open_offset)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY + 0.03 * S, L.hopperRearZ], {
        role: 'tailgate_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-82, 0] }, defaultOpenRatio: openAmount
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

    const gatePanel = markNamedPart(makeMesh('tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.96, L.bedH * 0.94, 0.085 * S, 0.016 * S, 2, 2.4, 1.06)), matWood));
    gatePanel.position.set(0, L.bedH * 0.47, 0);
    const gateTopBar = makeMesh('tailgate_top_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 1.04, 0.075 * S, 0.115 * S, 0.014 * S, 2, 2.4)), matIron);
    gateTopBar.position.set(0, L.bedH * 0.94, 0);
    const gateLockBar = makeMesh('tailgate_lock_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.98, 0.055 * S, 0.048 * S, 0.010 * S, 1, 2.6)), matBrass);
    gateLockBar.position.set(0, L.bedH * 0.56, -0.052 * S);
    tailgateOffset.add(gatePanel, gateTopBar, gateLockBar);

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.26 * S, 0.045 * S, 0.010 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const hinge = makeMesh(`tailgate_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matIron);
        hinge.position.set(sgn * 0.42 * S, 0.13 * S, -0.05 * S);
        tailgateOffset.add(hinge);
    }
    hingeGeo.dispose();

    // 5. Front Operator Bench, Brake Lever, Tow Hitch & Headlamp
    const benchZ = L.hopperFrontZ + 0.30 * S;
    const benchSeat = markNamedPart(makeMesh('driver_bench', bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, 0.09 * S, 0.38 * S, 0.018 * S, 2, 2.5)), matWood));
    benchSeat.position.set(0, L.bedFloorY + 0.06 * S, benchZ);
    const footPlate = makeMesh('driver_footplate', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.06 * S, 0.44 * S, 0.014 * S, 2, 2.5)), matIron);
    footPlate.position.set(0, L.chassisY + 0.10 * S, benchZ + 0.18 * S);
    const frontApron = makeMesh('front_apron', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.34 * S, 0.075 * S, 0.016 * S, 2, 2.4)), matPaint);
    frontApron.position.set(0, L.chassisY + 0.28 * S, L.bedL * 0.48);
    chassisPivot.add(benchSeat, footPlate, frontApron);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `bench_leg_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.34 * S, L.chassisY + 0.06 * S, benchZ],
            [sgn * 0.34 * S, L.bedFloorY + 0.04 * S, benchZ],
            0.032 * S, matIron, { parent: chassisPivot, embed: 0.02 * S }
        );
    }

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', chassisPivot, [-0.46 * S, L.bedFloorY + 0.04 * S, benchZ + 0.10 * S], {
        role: 'dump_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [openAmount * 0.52 - 0.18, 0, 0] });
    makeStrutBetween('lever_shaft', [0, 0, 0], [0, 0.42 * S, 0], 0.018 * S, matIron, { parent: leverOffset, embed: 0.015 * S });
    const leverKnob = makeMesh('lever_knob', new THREE.SphereGeometry(0.045 * S, 10, 8), matPaint);
    leverKnob.position.set(0, 0.43 * S, 0);
    leverOffset.add(leverKnob);

    const hitchPivot = markNamedPart(mountPivotAtLocal('tow_hitch_pivot', chassisPivot, [0, L.chassisY + 0.01 * S, L.bedL * 0.54], {
        role: 'tow_hitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 32] }
    }));
    const hitchOffset = makeOffsetGroup(hitchPivot, 'tow_hitch_offset', { rot: [-0.14, 0, 0] });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`hitch_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.24 * S, 0, -0.02 * S], [sgn * 0.05 * S, 0, 0.52 * S], 0.026 * S, matIron, { parent: hitchOffset, embed: 0.02 * S });
    }
    const hitchRing = makeMesh('hitch_pull_ring', new THREE.TorusGeometry(0.075 * S, 0.022 * S, 8, 16), matBrass);
    hitchRing.rotation.x = Math.PI * 0.5;
    hitchRing.position.set(0, 0, 0.56 * S);
    hitchOffset.add(hitchRing);

    const lampHousingGeo = makeLatheProfile([[0, 0], [0.095 * S, 0.01 * S], [0.115 * S, 0.12 * S], [0.095 * S, 0.14 * S], [0, 0.14 * S]], 12);
    lampHousingGeo.rotateX(Math.PI * 0.5);
    const headlamp = markNamedPart(makeMesh('front_headlamp', lampHousingGeo, matBrass));
    headlamp.position.set(0, L.chassisY + 0.34 * S, L.bedL * 0.51);
    const headlampLens = makeMesh('front_headlamp_lens', new THREE.CylinderGeometry(0.088 * S, 0.088 * S, 0.026 * S, 12), matLanternGlow, false);
    headlampLens.rotation.x = Math.PI * 0.5;
    headlampLens.position.set(0, L.chassisY + 0.34 * S, L.bedL * 0.51 + 0.138 * S);
    chassisPivot.add(headlamp, headlampLens);
    lampHousingGeo.dispose();

    // 6. Hero Asymmetry: Left Hanging Mining Lantern (+X) & Right Pickaxe/Rope Rack (-X)
    const lanX = L.bedW * 0.58;
    const lanZ = L.hopperFrontZ - 0.14 * S;
    makeStrutBetween('lantern_bracket_v', [lanX - 0.12 * S, L.bedTopY - 0.02 * S, lanZ], [lanX - 0.12 * S, L.bedTopY + 0.30 * S, lanZ], 0.022 * S, matIron, { parent: chassisPivot, embed: 0.02 * S });
    makeStrutBetween('lantern_bracket_h', [lanX - 0.12 * S, L.bedTopY + 0.29 * S, lanZ], [lanX + 0.10 * S, L.bedTopY + 0.29 * S, lanZ], 0.020 * S, matIron, { parent: chassisPivot, embed: 0.02 * S });
    makeStrutBetween('lantern_chain', [lanX + 0.08 * S, L.bedTopY + 0.29 * S, lanZ], [lanX + 0.08 * S, L.bedTopY + 0.14 * S, lanZ], 0.012 * S, matBrass, { parent: chassisPivot, embed: 0.015 * S });
    const lanCap = makeMesh('side_lantern_cap', makeLatheProfile([[0, 0], [0.09 * S, 0.01 * S], [0.05 * S, 0.07 * S], [0, 0.08 * S]], 8), matBrass);
    lanCap.position.set(lanX + 0.08 * S, L.bedTopY + 0.09 * S, lanZ);
    const lanCore = makeMesh('side_lantern_core', new THREE.CylinderGeometry(0.062 * S, 0.056 * S, 0.13 * S, 8), matLanternGlow, false);
    lanCore.position.set(lanX + 0.08 * S, L.bedTopY + 0.025 * S, lanZ);
    const lanBase = makeMesh('side_lantern_base', new THREE.CylinderGeometry(0.072 * S, 0.080 * S, 0.036 * S, 8), matBrass);
    lanBase.position.set(lanX + 0.08 * S, L.bedTopY - 0.048 * S, lanZ);
    chassisPivot.add(lanCap, lanCore, lanBase);

    const pickX = -L.bedW * 0.56 - 0.05 * S;
    const pickY = L.bedFloorY + L.bedH * 0.56;
    const pickHaft = markNamedPart(makeMesh('side_pickaxe_haft', makeRoundedBox(0.042 * S, 0.048 * S, 0.88 * S, 0.012 * S, 1, 2.4), matWood));
    pickHaft.position.set(pickX, pickY, L.hopperZ + 0.05 * S);
    pickHaft.rotation.x = 0.05;
    const pickHead = makeMesh('side_pickaxe_head', bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.052 * S, 0.48 * S, 6))), matIron);
    pickHead.position.set(pickX - 0.01 * S, pickY + 0.02 * S, L.hopperZ + 0.42 * S);
    pickHead.rotation.x = 0.05;
    chassisPivot.add(pickHaft, pickHead);

    for (const rOff of [-0.20 * S, 0.24 * S]) {
        makeStrutBetween(
            `tool_hook_${rOff > 0 ? 'f' : 'r'}`,
            [pickX + 0.12 * S, pickY - 0.03 * S, L.hopperZ + rOff],
            [pickX - 0.03 * S, pickY - 0.03 * S, L.hopperZ + rOff],
            0.018 * S, matIron, { parent: chassisPivot, embed: 0.02 * S }
        );
    }

    const ropeCoil = makeMesh('rear_rope_coil', new THREE.TorusGeometry(0.12 * S, 0.036 * S, 8, 16), matRope);
    ropeCoil.rotation.y = Math.PI * 0.5;
    ropeCoil.position.set(-L.bedW * 0.56 - 0.03 * S, L.bedFloorY + 0.28 * S, L.hopperRearZ + 0.24 * S);
    chassisPivot.add(ropeCoil);

    // 7. Structure Knob: Overflowing Ore Mound & Faceted Glowing Crystals
    if (L.hasOreLoad) {
        const moundMainGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.56 * S, {
            wSeg: 10, hSeg: 8, amp: 0.11, freq: 2.8, scaleX: 1.12, scaleY: 0.62, scaleZ: L.hopperL / (1.28 * S), seed: 11
        })));
        const moundMain = markNamedPart(makeMesh('ore_mound_main', moundMainGeo, matRock));
        moundMain.position.set(0, L.bedFloorY + 0.36 * S, L.hopperZ);
        chassisPivot.add(moundMain);
        moundMainGeo.dispose();

        const crysGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.012 * S, 0.11 * S, 0.36 * S, 5)));
        const crystalSpots = [
            [0.02, 0.24, 0.14, 0.18, -0.12, 1.25],
            [-0.28, 0.16, 0.26, 0.32, 0.38, 1.05],
            [0.30, 0.18, -0.10, -0.22, -0.34, 1.12],
            [-0.22, 0.14, -0.34, -0.30, 0.26, 0.96],
            [0.18, 0.20, 0.38, 0.28, -0.22, 0.92],
            [-0.04, 0.18, -0.18, -0.16, 0.15, 1.08],
            [0.34, 0.12, 0.22, 0.24, -0.44, 0.85]
        ];
        for (let ci = 0; ci < crystalSpots.length; ci++) {
            const [cx, cy, cz, rx, rz, sc] = crystalSpots[ci];
            const crys = makeMesh(`ore_crystal_${ci + 1}`, crysGeo, matOreCrystal, false);
            crys.position.set(cx * S, L.bedFloorY + 0.44 * S + cy * S, L.hopperZ + cz * S);
            crys.rotation.set(rx + (rand() - 0.5) * 0.12, ci * 0.9, rz + (rand() - 0.5) * 0.12);
            crys.scale.set(sc, sc * (0.9 + (ci % 3) * 0.14), sc);
            chassisPivot.add(crys);
        }
        crysGeo.dispose();

        const nugGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.11 * S, 0)));
        const nugSpots = [[-0.34, 0.10, 0.02], [0.26, 0.12, -0.34], [-0.08, 0.14, 0.40], [0.16, 0.10, 0.06]];
        for (let ni = 0; ni < nugSpots.length; ni++) {
            const [nx, ny, nz] = nugSpots[ni];
            const nug = makeMesh(`ore_nugget_${ni + 1}`, nugGeo, matBrass);
            nug.position.set(nx * S, L.bedFloorY + 0.44 * S + ny * S, L.hopperZ + nz * S);
            nug.rotation.set(ni * 0.6, ni * 1.1, ni * 0.4);
            chassisPivot.add(nug);
        }
        nugGeo.dispose();
    }

    // 8. Sockets & Analytical Physics Collider
    addSocket('driver_seat', chassisPivot, [0, L.bedFloorY + 0.11 * S, benchZ], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_slot_1', chassisPivot, [0, L.bedFloorY + 0.22 * S, L.hopperZ], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addAutoCollider(chassisPivot, { name: 'col_ore_cart_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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