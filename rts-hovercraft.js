// Asset: rts_hovercraft | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Amphibious RTS assault hovercraft with segmented air-cushion skirt, openable cockpit canopy, elevated combat turret, and twin ducted propulsion fans.
// Rig: wheeled_vehicle (single-root chassis_pivot -> canopy_pivot + piston, turret_pivot -> barrel_pitch_pivot -> recoil_pivot, rotor_l/r_pivot, rudder_l/r_pivot).

export const meta = {
    id: 'rts_hovercraft',
    name: 'RTS Assault Hovercraft',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_aim', 'openable_canopy', 'hover_propulsion'],
    sceneTags: ['vehicle', 'hovercraft', 'rts', 'military', 'amphibious', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_olive', options: ['allied_olive', 'desert_vanguard', 'arctic_recon', 'crimson_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.4, min: 3.9, max: 5.0, step: 0.15 },
        weaponMount: { type: 'select', group: 'structure', default: 'twin_autocannon', options: ['twin_autocannon', 'missile_pod', 'sensor_scout'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Assault', values: { colorway: 'allied_olive', accentColor: '', hullLength: 4.4, weaponMount: 'twin_autocannon', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Recon Skimmer', values: { colorway: 'arctic_recon', accentColor: '', hullLength: 3.9, weaponMount: 'sensor_scout', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Desert Rocket Barge', values: { colorway: 'desert_vanguard', accentColor: '', hullLength: 5.0, weaponMount: 'missile_pod', openAmount: 0.7, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Strike Hovercraft', values: { colorway: 'crimson_syndicate', accentColor: '#FF3B6B', hullLength: 4.55, weaponMount: 'twin_autocannon', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Canopy Rocket', values: { colorway: 'allied_olive', accentColor: '#FF9E2C', hullLength: 4.25, weaponMount: 'missile_pod', openAmount: 0.85, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_bunker', 'rts_siege_tank', 'rts_radar_truck', 'rts_supply_harvester'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeFuselageCockpitSection, buildAircraftCockpit,
        buildVehicleCanopy, buildTelescopingPiston, buildElevatedTurret,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_olive', 'desert_vanguard', 'arctic_recon', 'crimson_syndicate'], 'allied_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.9, 5.0, 4.4);
    const weaponMount = pick(options.weaponMount, ['twin_autocannon', 'missile_pod', 'sensor_scout'], 'twin_autocannon');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, weaponMount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_olive: { hull: '#5A6B4F', armor: '#43503C', trim: '#2A3038', team: '#2F6FD6', glow: '#00E5FF', code: 'HOV-04' },
        desert_vanguard: { hull: '#C8A97E', armor: '#9E7F56', trim: '#332F2B', team: '#D97724', glow: '#FF9E2C', code: 'SND-11' },
        arctic_recon: { hull: '#DCE5EE', armor: '#8B9AA8', trim: '#28313B', team: '#00A8E8', glow: '#00E5FF', code: 'ARC-07' },
        crimson_syndicate: { hull: '#3B4048', armor: '#8E2A36', trim: '#1E2229', team: '#D62839', glow: '#FF3B6B', code: 'SYN-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_olive;
    const teamHex = resolveHex(accentColor, pal.team);
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfL = hullLength * 0.5 * S;
    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL,
        width: 2.52 * S,
        halfW: 1.26 * S,
        hullHalfW: 1.04 * S,
        skirtH: 0.44 * S,
        deckBotY: 0.36 * S,
        beltlineY: 0.94 * S,
        cockpitFrontZ: halfL * 0.62,
        cockpitRearZ: halfL * 0.06,
        cockpitW: 0.96 * S,
        turretZ: -halfL * 0.28,
        fanX: 0.74 * S,
        fanY: 1.38 * S,
        fanZ: -halfL + 0.48 * S,
        rShroud: 0.46 * S,
        rFan: 0.39 * S,
        shroudDepth: 0.36 * S
    });

    const matHull = makeMat('mat_hover_hull', 'primary_surface', {
        color: pal.hull, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.44, metalness: 0.16,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_hover_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.48, metalness: 0.20, microKind: 'panel_lines'
    });
    const matTeam = makeMat('mat_hover_team', 'cloth_accent', {
        color: teamHex, roughness: 0.36, metalness: 0.12
    });
    const matSkirt = makeMat('mat_hover_skirt', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_hover_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_hover_metal', 'metal_hardware', {
        color: '#6C7582', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matFanBlade = makeMat('mat_hover_fan_blade', 'metal_hardware', {
        color: '#464E59', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_hover_chrome', 'metal_hardware', {
        color: '#D2DBE4', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_hover_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_hover_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_hover_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_hover_beacon', 'emissive_core', {
        color: '#FF3B30', roughness: 0.16, metalness: 0.05,
        emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.26,
        nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalSideMat = makeCanvasDecal('mat_decal_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = teamHex;
        ctx.fillRect(16, h * 0.18, w - 32, h * 0.16);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, 24, h * 0.64, w * 0.58);
        ctx.fillStyle = '#EAB308';
        for (let i = 0; i < 4; i++) {
            const x0 = w * 0.66 + i * 36;
            ctx.beginPath();
            ctx.moveTo(x0, h * 0.44);
            ctx.lineTo(x0 + 20, h * 0.44);
            ctx.lineTo(x0 + 6, h * 0.84);
            ctx.lineTo(x0 - 14, h * 0.84);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 192, roughness: 0.46, metalness: 0.06, transparent: true });

    const decalBowMat = makeCanvasDecal('mat_decal_bow_chevron', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = teamHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.12);
        ctx.lineTo(w * 0.86, h * 0.66);
        ctx.lineTo(w * 0.72, h * 0.66);
        ctx.lineTo(w * 0.5, h * 0.34);
        ctx.lineTo(w * 0.28, h * 0.66);
        ctx.lineTo(w * 0.14, h * 0.66);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 62px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.82, w * 0.72);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_olive;
        const tx = rHex(applied.accentColor, p.team);
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hover_hull) matByName.mat_hover_hull.color.set(p.hull);
        if (matByName.mat_hover_armor) matByName.mat_hover_armor.color.set(p.armor);
        if (matByName.mat_hover_trim) matByName.mat_hover_trim.color.set(p.trim);
        if (matByName.mat_hover_team) matByName.mat_hover_team.color.set(tx);
        if (matByName.mat_hover_glow) {
            matByName.mat_hover_glow.color.set(gx);
            setDayEmissive(matByName.mat_hover_glow, gx, 0.32);
            setNightEmissive(matByName.mat_hover_glow, gx, 1.55);
        }
    });

    // ---- 1. Single-Root Vehicle Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    // ---- 2. Inflatable Segmented Air-Cushion Skirt (Grounded at y = 0) ----
    const skirtBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width, L.skirtH, L.length, 0.22 * S, 3, 2.3, 0.92));
    const skirtBase = markNamedPart(makeMesh('hover_skirt_cushion', skirtBaseGeo, matSkirt));
    skirtBase.position.set(0, L.skirtH * 0.5, 0);
    chassisPivot.add(skirtBase);

    const skirtCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.11 * S, L.length * 0.96, 0.04 * S, 2, 2.6));
    const skirtCollar = makeMesh('hover_skirt_collar', skirtCollarGeo, matTrim);
    skirtCollar.position.set(0, L.skirtH - 0.02 * S, 0);
    chassisPivot.add(skirtCollar);

    const baffleGeo = makeRoundedBox(0.16 * S, L.skirtH * 0.86, 0.34 * S, 0.055 * S, 2, 2.4);
    const sideBaffleCount = 7;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < sideBaffleCount; i++) {
            const u = sideBaffleCount > 1 ? i / (sideBaffleCount - 1) : 0.5;
            const bz = -L.halfL * 0.72 + u * (L.length * 0.72);
            const bMesh = makeMesh(`skirt_baffle_${tag}_${i}`, baffleGeo, matSkirt);
            bMesh.position.set(sgn * (L.halfW - 0.02 * S), L.skirtH * 0.44, bz);
            chassisPivot.add(bMesh);
        }
    }
    baffleGeo.dispose();

    const bowBaffleGeo = makeRoundedBox(0.32 * S, L.skirtH * 0.84, 0.16 * S, 0.05 * S, 2, 2.4);
    for (let i = -2; i <= 2; i++) {
        const bowB = makeMesh(`skirt_bow_baffle_${i + 2}`, bowBaffleGeo, matSkirt);
        bowB.position.set(i * 0.38 * S, L.skirtH * 0.43, L.halfL - 0.03 * S);
        chassisPivot.add(bowB);
    }
    bowBaffleGeo.dispose();

    // Localized hover lift glow vents along lower skirt bow & stern
    for (const [tag, zPos] of [['fwd', L.halfL - 0.01 * S], ['aft', -L.halfL + 0.01 * S]]) {
        const ventGlow = makeMesh(`hover_vent_glow_${tag}`, makeRoundedBox(L.width * 0.46, 0.045 * S, 0.04 * S, 0.01 * S, 1, 2.8), matGlow, false);
        ventGlow.position.set(0, 0.09 * S, zPos);
        chassisPivot.add(ventGlow);
    }

    // ---- 3. Open-Bay Sculpted Armored Hull (makeFuselageCockpitSection + makeLoftSurface) ----
    const cpHalfW = L.cockpitW * 0.5;
    const cpFloorY = L.beltlineY - 0.30 * S;
    const hullPts = [
        [0, 0, -L.halfL + 0.10 * S],
        [0, 0, -L.halfL + 0.55 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, L.halfL - 0.48 * S],
        [0, 0, L.halfL - 0.06 * S]
    ];
    const hullStations = [
        { t: 0.00, profile: makeFuselageCockpitSection(L.hullHalfW * 0.90, L.beltlineY - 0.04 * S, null, L.deckBotY, cpHalfW, { closed: true, crownY: L.beltlineY + 0.02 * S }) },
        { t: 0.14, profile: makeFuselageCockpitSection(L.hullHalfW, L.beltlineY, null, L.deckBotY, cpHalfW, { closed: true, crownY: L.beltlineY + 0.05 * S }) },
        { t: 0.48, profile: makeFuselageCockpitSection(L.hullHalfW, L.beltlineY, null, L.deckBotY, cpHalfW, { closed: true, crownY: L.beltlineY + 0.04 * S }) },
        { t: 0.52, profile: makeFuselageCockpitSection(L.hullHalfW, L.beltlineY, cpFloorY, L.deckBotY, cpHalfW, { sillWidth: 0.12 * S }) },
        { t: 0.78, profile: makeFuselageCockpitSection(L.hullHalfW * 0.95, L.beltlineY, cpFloorY, L.deckBotY, cpHalfW, { sillWidth: 0.12 * S }) },
        { t: 0.81, profile: makeFuselageCockpitSection(L.hullHalfW * 0.92, L.beltlineY - 0.02 * S, null, L.deckBotY, cpHalfW, { closed: true, crownY: L.beltlineY + 0.02 * S }) },
        { t: 0.92, profile: makeFuselageCockpitSection(L.hullHalfW * 0.82, L.beltlineY - 0.14 * S, null, L.deckBotY, cpHalfW, { closed: true, crownY: L.beltlineY - 0.11 * S }) },
        { t: 1.00, profile: makeFuselageCockpitSection(L.hullHalfW * 0.66, L.deckBotY + 0.24 * S, null, L.deckBotY, cpHalfW, { closed: true, crownY: L.deckBotY + 0.26 * S }) }
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPts, hullStations, {
        tubularSeg: lodSeg(24, 14), radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }));
    const mainHull = markNamedPart(makeMesh('hover_main_hull', hullGeo, matHull));
    chassisPivot.add(mainHull);

    // Armored bow ram-plate, tow shackles & recessed twin tactical headlights
    const bowPlate = makeMesh('bow_glacis_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.hullHalfW * 1.32, 0.10 * S, 0.62 * S, 0.02 * S, 2, 2.5)), matArmor);
    bowPlate.position.set(0, L.beltlineY - 0.16 * S, L.halfL - 0.44 * S);
    bowPlate.rotation.x = 0.28;
    chassisPivot.add(bowPlate);
    mountSurfaceDecal('decal_bow_chevron', bowPlate, decalBowMat, [0.72 * S, 0.36 * S], { face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot });

    const bowBumper = makeMesh('bow_ram_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.hullHalfW * 1.48, 0.16 * S, 0.20 * S, 0.025 * S, 2, 2.6)), matTrim);
    bowBumper.position.set(0, L.deckBotY + 0.18 * S, L.halfL - 0.06 * S);
    chassisPivot.add(bowBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.13 * S, 0.08 * S, 0.02 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.56 * S, L.deckBotY + 0.28 * S, L.halfL - 0.10 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.072 * S, 0.024 * S, 0.008 * S, 1, 2.8), matGlow, false);
        hlLens.position.set(sgn * 0.56 * S, L.deckBotY + 0.28 * S, L.halfL - 0.068 * S);
        const shackle = makeMesh(`bow_tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.11 * S, 0.015 * S, 1, 2.6), matMetal);
        shackle.position.set(sgn * 0.36 * S, L.deckBotY + 0.17 * S, L.halfL + 0.04 * S);
        chassisPivot.add(hlBezel, hlLens, shackle);
    }

    // ---- 4. Armored Side Sponsons, Lateral Intakes & 512px Livery ----
    const sponsonLen = L.length * 0.68;
    const sponsonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.42 * S, sponsonLen, 0.04 * S, 2, 2.4, 0.88));
    const stripeGeo = makeRoundedBox(0.18 * S, 0.03 * S, sponsonLen * 0.74, 0.008 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = markNamedPart(makeMesh(`armor_sponson_${tag}`, sponsonGeo, matArmor));
        sponson.position.set(sgn * (L.hullHalfW + 0.05 * S), L.deckBotY + 0.30 * S, -0.08 * S);
        chassisPivot.add(sponson);

        const stripe = makeMesh(`team_stripe_${tag}`, stripeGeo, matTeam);
        stripe.position.set(sgn * (L.hullHalfW + 0.05 * S), L.deckBotY + 0.52 * S, -0.08 * S);
        chassisPivot.add(stripe);

        const intake = makeMesh(`side_intake_${tag}`, makeRecessedPanel(0.08 * S, 0.22 * S, 0.62 * S, 0.025 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        intake.position.set(sgn * (L.hullHalfW + 0.20 * S), L.deckBotY + 0.30 * S, -0.66 * S);
        chassisPivot.add(intake);

        mountSurfaceDecal(`decal_sponson_${tag}`, sponson, decalSideMat, [0.92 * S, 0.32 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, offsetUV: [0.34 * S, 0], conformToSurface: 'auto', parent: chassisPivot
        });
    }
    sponsonGeo.dispose();
    stripeGeo.dispose();

    // Rear engine deck cooling louver bay & stern navigation beacons (back_34 + top_down detail)
    const engineDeck = makeMesh('rear_engine_deck', makeRecessedPanel(1.16 * S, 0.09 * S, 0.72 * S, 0.04 * S, 0.045 * S, 0.01 * S, { upAxis: '+y' }), matTrim);
    engineDeck.position.set(0, L.beltlineY + 0.025 * S, -L.halfL + 0.62 * S);
    chassisPivot.add(engineDeck);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`engine_louver_${i}`, makeRoundedBox(0.96 * S, 0.03 * S, 0.07 * S, 0.008 * S, 1, 2.6), matMetal);
        louver.position.set(0, L.beltlineY + 0.035 * S, -L.halfL + 0.40 * S + i * 0.145 * S);
        louver.rotation.x = 0.24;
        chassisPivot.add(louver);
    }

    // ---- 5. Single-Seat Tactical Cockpit, Hinged Canopy & Telescoping Actuator ----
    const cockpit = buildAircraftCockpit('hover_cockpit', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW, tubDepth: 0.30 * S, hudColor: glowHex
    }, { trim: matTrim, seat: matArmor, accent: matTeam, glass: matGlass });

    const canopy = buildVehicleCanopy('hover_canopy', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW,
        driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, maxOpenDeg: 52, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matArmor, body: matHull });

    buildTelescopingPiston(
        'canopy_actuator',
        chassisPivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.10 * S, L.cockpitRearZ + 0.24 * S],
        canopy.canopyHost,
        canopy.pistonAnchorLocal,
        [0.020 * S, 0.012 * S],
        { cylinder: matMetal, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    // ---- 6. Elevated Self-Shot-Safe RTS Combat Turret ----
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.beltlineY - 0.02 * S,
        turretZ: L.turretZ,
        driverSeatTopY: cockpit.driverSeatPos[1] + 0.36 * S,
        seatHeadrestTopY: cockpit.seatHeadrestTopY,
        cockpitRoofY: L.beltlineY + canopy.canopyH,
        driverSeatZ: (L.cockpitFrontZ + L.cockpitRearZ) * 0.5,
        barrelOffsetZ: 0.14 * S,
        pivotName: 'turret_pivot',
        recoilStroke: 0.14 * S
    }, { frame: matMetal, trim: matTrim, armor: matHull });

    markNamedPart(turret.turretYaw);
    markNamedPart(turret.barrelPitch);
    markNamedPart(turret.recoilPivot);

    const cradleW = turret.cradleInnerHalfW * 1.82;
    let muzzlePosLocal = [0, 0, 1.05 * S];

    if (weaponMount === 'twin_autocannon') {
        const breech = makeMesh('turret_autocannon_breech', bakeConvexEdgeHighlight(makeRoundedBox(cradleW, 0.24 * S, 0.54 * S, 0.03 * S, 2, 2.5)), matArmor);
        breech.position.set(0, 0.02 * S, -0.04 * S);
        const opticPod = makeMesh('turret_optic_pod', makeRoundedBox(0.14 * S, 0.11 * S, 0.18 * S, 0.02 * S, 2, 2.6), matTrim);
        opticPod.position.set(0, 0.18 * S, 0.04 * S);
        const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.08 * S, 0.055 * S, 0.02 * S, 0.008 * S, 1, 2.8), matGlow, false);
        opticLens.position.set(0, 0.18 * S, 0.135 * S);
        turret.barrelPitch.add(breech, opticPod, opticLens);

        // Closed watertight side ammo drum on +X side (rotation.z = -PI/2 maps +Y -> +X outward)
        const drumGeo = makeLatheProfile([[0, 0], [0.13 * S, 0.01 * S], [0.13 * S, 0.16 * S], [0, 0.17 * S]], lodSeg(12, 8));
        drumGeo.rotateZ(-Math.PI * 0.5);
        const ammoDrum = makeMesh('turret_ammo_drum', drumGeo, matBrass);
        ammoDrum.position.set(cradleW * 0.5 + 0.02 * S, 0.01 * S, -0.04 * S);
        turret.barrelPitch.add(ammoDrum);
        drumGeo.dispose();

        const barrelGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.044 * S, 0.34 * S], [0.032 * S, 0.36 * S],
            [0.030 * S, 0.86 * S], [0.046 * S, 0.88 * S], [0.046 * S, 1.00 * S], [0, 1.00 * S]
        ], lodSeg(10, 8));
        barrelGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const bMesh = makeMesh(`autocannon_barrel_${sgn > 0 ? 'l' : 'r'}`, barrelGeo, matMetal);
            bMesh.position.set(sgn * cradleW * 0.26, 0.02 * S, 0.14 * S);
            turret.recoilPivot.add(bMesh);
        }
        barrelGeo.dispose();
        muzzlePosLocal = [0, 0.02 * S, 1.14 * S];
    } else if (weaponMount === 'missile_pod') {
        const podW = Math.max(cradleW, 0.44 * S);
        const podBox = makeMesh('missile_pod_housing', bakeConvexEdgeHighlight(makeRoundedBox(podW, 0.34 * S, 0.62 * S, 0.035 * S, 2, 2.5)), matArmor);
        podBox.position.set(0, 0.06 * S, 0.02 * S);
        const podFace = makeMesh('missile_pod_face', makeRecessedPanel(podW * 0.88, 0.26 * S, 0.08 * S, 0.02 * S, 0.04 * S, 0.008 * S), matTrim);
        podFace.position.set(0, 0.06 * S, 0.31 * S);
        const laserBox = makeMesh('missile_laser_designator', makeRoundedBox(0.11 * S, 0.10 * S, 0.22 * S, 0.018 * S, 2, 2.6), matTrim);
        laserBox.position.set(-podW * 0.5 - 0.05 * S, 0.07 * S, 0.06 * S);
        const laserLens = makeMesh('missile_laser_lens', makeRoundedBox(0.06 * S, 0.05 * S, 0.02 * S, 0.006 * S, 1, 2.8), matGlow, false);
        laserLens.position.set(-podW * 0.5 - 0.05 * S, 0.07 * S, 0.175 * S);
        turret.barrelPitch.add(podBox, podFace, laserBox, laserLens);

        const tipGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.038 * S, 0.07 * S], [0, 0.13 * S]], 8);
        tipGeo.rotateX(Math.PI * 0.5);
        for (let row = 0; row < 2; row++) {
            for (let col = -1; col <= 1; col++) {
                const warhead = makeMesh(`missile_warhead_${row}_${col + 1}`, tipGeo, matTeam);
                warhead.position.set(col * 0.115 * S, 0.005 * S + row * 0.11 * S, 0.28 * S);
                turret.recoilPivot.add(warhead);
            }
        }
        tipGeo.dispose();
        muzzlePosLocal = [0, 0.06 * S, 0.42 * S];
    } else {
        const sensorCore = makeMesh('scout_sensor_housing', bakeConvexEdgeHighlight(makeRoundedBox(cradleW, 0.22 * S, 0.42 * S, 0.03 * S, 2, 2.5)), matArmor);
        sensorCore.position.set(0, 0.02 * S, -0.02 * S);
        const dishGeo = makeLatheProfile([[0, 0], [0.08 * S, 0.01 * S], [0.22 * S, 0.06 * S], [0.24 * S, 0.08 * S], [0.21 * S, 0.09 * S], [0, 0.03 * S]], lodSeg(14, 10));
        dishGeo.rotateX(Math.PI * 0.5);
        const dish = makeMesh('scout_radar_dish', dishGeo, matChrome);
        dish.position.set(0, 0.24 * S, 0.02 * S);
        dish.rotation.x = -0.22;
        const dishFeed = makeMesh('scout_radar_feed', makeRoundedBox(0.05 * S, 0.05 * S, 0.12 * S, 0.01 * S, 1, 2.6), matGlow, false);
        dishFeed.position.set(0, 0.26 * S, 0.12 * S);
        turret.barrelPitch.add(sensorCore, dish, dishFeed);
        dishGeo.dispose();

        const mgGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.022 * S, 0.56 * S], [0.032 * S, 0.58 * S], [0, 0.62 * S]], 8);
        mgGeo.rotateX(Math.PI * 0.5);
        const coaxMg = makeMesh('scout_coax_mg', mgGeo, matMetal);
        coaxMg.position.set(0, 0.02 * S, 0.16 * S);
        turret.recoilPivot.add(coaxMg);
        mgGeo.dispose();
        muzzlePosLocal = [0, 0.02 * S, 0.78 * S];
    }

    // ---- 7. Twin Rear Ducted Propulsion Fans & Articulated Steering Rudders ----
    const rOuter = L.rShroud;
    const rInner = L.rShroud - 0.068 * S;
    const dHalf = L.shroudDepth * 0.5;
    const shroudGeo = makeLatheProfile([
        [rInner, -dHalf],
        [rOuter, -dHalf * 0.90],
        [rOuter * 1.04, 0],
        [rOuter, dHalf * 0.90],
        [rInner, dHalf],
        [rInner * 0.97, 0],
        [rInner, -dHalf]
    ], lodSeg(20, 14));
    shroudGeo.rotateX(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -0.15 * S], [0.11 * S, -0.13 * S], [0.11 * S, 0.08 * S], [0.06 * S, 0.18 * S], [0, 0.21 * S]
    ], lodSeg(12, 8));
    hubGeo.rotateX(Math.PI * 0.5);

    const glowRingGeo = new THREE.TorusGeometry(rInner - 0.012 * S, 0.018 * S, 6, lodSeg(16, 10));
    const bladeGeo = makeRoundedBox(0.085 * S, L.rFan - 0.07 * S, 0.022 * S, 0.008 * S, 1, 2.5);
    const rudderVaneGeo = makeLoftSurface(
        [[0, -rInner * 0.82, 0], [0, rInner * 0.82, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.26 * S },
            { t: 1, profile: 'airfoil', thickness: 0.036 * S, chord: 0.22 * S }
        ],
        { tubularSeg: 4, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fx = sgn * L.fanX;

        const pylonBase = makeMesh(`fan_pylon_base_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, 0.34 * S, 0.025 * S, 2, 2.5)), matArmor);
        pylonBase.position.set(fx, L.beltlineY + 0.06 * S, L.fanZ);
        chassisPivot.add(pylonBase);
        makeStrutBetween(`fan_pylon_strut_${side}`, [fx, L.beltlineY + 0.04 * S, L.fanZ], [fx, L.fanY - rInner * 0.94, L.fanZ], 0.075 * S, matTrim, { embed: 0.03 * S, parent: chassisPivot });

        const shroud = markNamedPart(makeMesh(`thruster_shroud_${side}`, shroudGeo, matHull));
        shroud.position.set(fx, L.fanY, L.fanZ);
        chassisPivot.add(shroud);

        const glowRing = makeMesh(`thruster_glow_ring_${side}`, glowRingGeo, matGlow, false);
        glowRing.position.set(fx, L.fanY, L.fanZ - dHalf * 0.56);
        chassisPivot.add(glowRing);

        // 3 radial stator struts anchoring hub to duct wall
        for (let k = 0; k < 3; k++) {
            const ang = (k * Math.PI * 2) / 3 + Math.PI / 6;
            makeStrutBetween(
                `fan_stator_${side}_${k}`,
                [fx, L.fanY, L.fanZ - 0.06 * S],
                [fx + Math.cos(ang) * (rInner + 0.01 * S), L.fanY + Math.sin(ang) * (rInner + 0.01 * S), L.fanZ - 0.06 * S],
                0.024 * S, matMetal, { embed: 0.02 * S, parent: chassisPivot }
            );
        }

        // Spinning propulsion rotor pivot (centered at [0,0,0])
        const rotorPivot = markNamedPart(mountPivotAtLocal(`rotor_${side}_pivot`, chassisPivot, [fx, L.fanY, L.fanZ + 0.03 * S], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 240, spinAxis: 'z' }
        }));
        rotorPivot.add(makeMesh(`fan_hub_${side}`, hubGeo, matMetal));
        for (let b = 0; b < 5; b++) {
            const bAngle = (b * Math.PI * 2) / 5;
            const bHolder = makeOffsetGroup(rotorPivot, `fan_blade_holder_${side}_${b}`, { rot: [0, 0, bAngle] });
            const blade = makeMesh(`fan_blade_${side}_${b}`, bladeGeo, matFanBlade);
            blade.position.set(0, 0.08 * S + (L.rFan - 0.07 * S) * 0.5, 0);
            blade.rotation.y = sgn * 0.42;
            bHolder.add(blade);
        }

        // Articulated rear steering rudder vane
        const rudderZ = L.fanZ - dHalf - 0.14 * S;
        for (const ySgn of [-1, 1]) {
            makeStrutBetween(
                `rudder_bracket_${side}_${ySgn > 0 ? 'top' : 'bot'}`,
                [fx, L.fanY + ySgn * (rInner + 0.02 * S), L.fanZ - dHalf * 0.72],
                [fx, L.fanY + ySgn * (rInner * 0.84), rudderZ],
                0.022 * S, matMetal, { embed: 0.02 * S, parent: chassisPivot }
            );
        }
        const rudderPivot = markNamedPart(mountPivotAtLocal(`rudder_${side}_pivot`, chassisPivot, [fx, L.fanY, rudderZ], {
            role: 'rudder_yaw', axes: ['y'], limitsDeg: { y: [-28, 28] }
        }));
        const rudderVane = makeMesh(`rudder_vane_${side}`, rudderVaneGeo, matTeam);
        rudderVane.position.set(0, 0, -0.06 * S);
        rudderPivot.add(rudderVane);

        // Stern navigation beacon atop each shroud
        const beacon = makeMesh(`stern_beacon_${side}`, makeRoundedBox(0.065 * S, 0.055 * S, 0.08 * S, 0.015 * S, 1, 2.6), matBeacon, false);
        beacon.position.set(fx, L.fanY + rOuter + 0.018 * S, L.fanZ);
        chassisPivot.add(beacon);

        addSocket(`thruster_fx_${side === 'l' ? 1 : 2}`, chassisPivot, [fx, L.fanY, L.fanZ - dHalf - 0.04 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    shroudGeo.dispose();
    hubGeo.dispose();
    glowRingGeo.dispose();
    bladeGeo.dispose();
    rudderVaneGeo.dispose();

    // ---- 8. Hero Asymmetry: Left Comms Whip Antenna & Right Spare Fuel Canister ----
    const antBase = makeMesh('comms_antenna_base', makeRoundedBox(0.11 * S, 0.12 * S, 0.11 * S, 0.02 * S, 1, 2.6), matTrim);
    antBase.position.set(L.hullHalfW + 0.06 * S, L.deckBotY + 0.56 * S, -L.halfL + 0.58 * S);
    chassisPivot.add(antBase);
    makeStrutBetween(
        'comms_whip_mast',
        [L.hullHalfW + 0.06 * S, L.deckBotY + 0.60 * S, -L.halfL + 0.58 * S],
        [L.hullHalfW + 0.08 * S, L.deckBotY + 1.62 * S, -L.halfL + 0.44 * S],
        [0.018 * S, 0.007 * S], matMetal, { embed: 0.02 * S, parent: chassisPivot }
    );
    const antTip = makeMesh('comms_antenna_beacon', makeRoundedBox(0.042 * S, 0.055 * S, 0.042 * S, 0.012 * S, 1, 2.6), matBeacon, false);
    antTip.position.set(L.hullHalfW + 0.08 * S, L.deckBotY + 1.63 * S, -L.halfL + 0.44 * S);
    chassisPivot.add(antTip);

    const canGeo = makeLatheProfile([[0, 0], [0.105 * S, 0.01 * S], [0.105 * S, 0.36 * S], [0.06 * S, 0.40 * S], [0, 0.41 * S]], 10);
    canGeo.rotateX(Math.PI * 0.5);
    const fuelCan = makeMesh('aux_fuel_canister', canGeo, matBrass);
    fuelCan.position.set(-(L.hullHalfW + 0.05 * S), L.deckBotY + 0.61 * S, -0.34 * S);
    chassisPivot.add(fuelCan);
    canGeo.dispose();

    const strapGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.04 * S, 0.008 * S, 1, 2.6);
    for (const dz of [-0.08 * S, 0.14 * S]) {
        const strap = makeMesh(`fuel_can_strap_${dz > 0 ? 'f' : 'r'}`, strapGeo, matTrim);
        strap.position.set(-(L.hullHalfW + 0.05 * S), L.deckBotY + 0.58 * S, -0.34 * S + dz);
        chassisPivot.add(strap);
    }
    strapGeo.dispose();

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, muzzlePosLocal, [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(chassisPivot, { name: 'col_hover_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turret.turretYaw, { name: 'col_hover_turret', type: 'box', parentNode: turret.turretYaw, layer: 'vehicle' });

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
            cabinClearance: Number(L.skirtH.toFixed(4)),
            fanRadius: Number(L.rFan.toFixed(4))
        }
    });
}