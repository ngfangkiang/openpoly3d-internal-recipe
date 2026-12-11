// Asset: space_base_rover_garage | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'space_base_rover_garage',
    name: 'Space Base Rover Garage',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_doors', 'night_windows', 'equippable_sockets'],
    sceneTags: ['scifi', 'space_base', 'rover_garage', 'hangar', 'building', 'rts_base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'mars_ochre', 'orbital_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayWidth: { type: 'number', group: 'proportion', default: 6.4, min: 5.4, max: 7.4, step: 0.5 },
        hasCommsAndSolar: { type: 'boolean', group: 'structure', default: true },
        doorOpenRatio: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Lunar Rover Bay',
            values: { colorway: 'lunar_white', accentColor: '', bayWidth: 6.4, hasCommsAndSolar: true, doorOpenRatio: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost Shed',
            values: { colorway: 'lunar_white', accentColor: '', bayWidth: 5.4, hasCommsAndSolar: false, doorOpenRatio: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Mars Hangar',
            values: { colorway: 'mars_ochre', accentColor: '', bayWidth: 7.4, hasCommsAndSolar: true, doorOpenRatio: 0.85, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Orbital Bay',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', bayWidth: 6.4, hasCommsAndSolar: true, doorOpenRatio: 0.65, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Wide Depot',
            values: { colorway: 'mars_ochre', accentColor: '#FF9E2C', bayWidth: 6.9, hasCommsAndSolar: false, doorOpenRatio: 1.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['space_base_lunar_rover', 'space_base_comm_relay_tower', 'space_base_solar_array', 'space_base_habitat_dome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'mars_ochre', 'orbital_slate'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayWidth = clamp(options.bayWidth, 5.4, 7.4, 6.4);
    const hasCommsAndSolar = options.hasCommsAndSolar !== undefined ? Boolean(options.hasCommsAndSolar) : true;
    const doorOpenRatio = clamp(options.doorOpenRatio, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bayWidth, hasCommsAndSolar, doorOpenRatio, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lunar_white: { hull: '#E8EDF2', armor: '#434C59', concrete: '#777F8B', metal: '#B8C4D0', hazard: '#E89B2D', solar: '#285A8A', glow: '#00E5FF' },
        mars_ochre: { hull: '#E3B488', armor: '#4A3D39', concrete: '#8E6B58', metal: '#B5B8BE', hazard: '#D95338', solar: '#244F7A', glow: '#FF9E2C' },
        orbital_slate: { hull: '#586475', armor: '#2E343F', concrete: '#5E6570', metal: '#A9B6C4', hazard: '#E6A82E', solar: '#1F4B78', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hullW = bayWidth * S;
    const hullH = 3.25 * S;
    const hullD = 5.4 * S;
    const portalW = bayWidth * 0.68 * S;
    const portalH = 2.48 * S;
    const portalD = 1.65 * S;
    const doorW = (portalW - 0.56 * S) * 0.5;
    const doorSlideMax = doorW * 0.84;

    const L = strictLayout({
        S,
        plinthW: (bayWidth + 2.0) * S,
        plinthH: 0.28 * S,
        plinthD: 7.4 * S,
        hullW,
        hullH,
        hullD,
        wallBaseY: 0.26 * S,
        portalW,
        portalH,
        portalD,
        doorW,
        doorH: portalH - 0.52 * S,
        doorThick: 0.16 * S,
        doorSlideMax,
        roofSpineW: hullW * 0.62,
        roofSpineH: 0.44 * S,
        roofSpineD: hullD * 0.86,
        rTank: 0.42 * S,
        tankLen: 2.1 * S,
        rDish: 0.62 * S,
        hasCommsAndSolar
    });

    const matHull = makeMat('mat_garage_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_garage_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.68, metalness: 0.14, microKind: 'panel_lines'
    });
    const matConcrete = makeMat('mat_garage_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02
    });
    const matMetal = makeMat('mat_garage_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_garage_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.08
    });
    const matSolar = makeMat('mat_garage_solar', 'glass_clear', {
        color: pal.solar, roughness: 0.12, metalness: 0.36, hdrMetalness: 0.65
    });
    const matGlow = makeMat('mat_garage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_garage_hull) matByName.mat_garage_hull.color.set(p.hull);
        if (matByName.mat_garage_armor) matByName.mat_garage_armor.color.set(p.armor);
        if (matByName.mat_garage_concrete) matByName.mat_garage_concrete.color.set(p.concrete);
        if (matByName.mat_garage_metal) matByName.mat_garage_metal.color.set(p.metal);
        if (matByName.mat_garage_hazard) matByName.mat_garage_hazard.color.set(p.hazard);
        if (matByName.mat_garage_solar) matByName.mat_garage_solar.color.set(p.solar);
        if (matByName.mat_garage_glow) {
            matByName.mat_garage_glow.color.set(g);
            setDayEmissive(matByName.mat_garage_glow, g, 0.28);
            setNightEmissive(matByName.mat_garage_glow, g, 1.55);
        }
    });

    // 1. Grounded Foundation Pad, Entry Ramp & Clamped Perimeter Bollards
    const plinth = markNamedPart(makeMesh(
        'garage_foundation_pad',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const rampLen = 1.05 * S;
    const rampProfile = [
        [0, 0],
        [rampLen, 0],
        [rampLen, 0.04 * S],
        [0.06 * S, L.plinthH - 0.015 * S],
        [0, L.plinthH - 0.015 * S]
    ];
    const rampGeo = makeBeveledExtrude(rampProfile, L.portalW + 0.32 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const ramp = markNamedPart(makeMesh('garage_rover_ramp', rampGeo, matConcrete));
    ramp.position.set(0, 0.015 * S, L.plinthD * 0.5 - 0.08 * S);
    animGroup.add(ramp);
    rampGeo.dispose();

    const curbGeo = makeRoundedBox(0.24 * S, 0.22 * S, 1.45 * S, 0.04 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`garage_ramp_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matHazard);
        curb.position.set(sgn * (L.portalW * 0.5 + 0.24 * S), L.plinthH + 0.08 * S, L.hullD * 0.5 + 0.52 * S);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const bolGeo = makeRoundedBox(0.22 * S, 0.52 * S, 0.22 * S, 0.04 * S, 1, 2.5);
    const lensGeo = new THREE.SphereGeometry(0.085 * S, 8, 6);
    const bolX = L.plinthW * 0.5 - 0.34 * S;
    const bolZ = L.plinthD * 0.5 - 0.34 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bol = makeMesh(`garage_bollard_${tag}`, bolGeo, matArmor);
            bol.position.set(sx * bolX, L.plinthH + 0.22 * S, sz * bolZ);
            const lens = makeMesh(`garage_bollard_light_${tag}`, lensGeo, matGlow, false);
            lens.position.set(sx * bolX, L.plinthH + 0.50 * S, sz * bolZ);
            animGroup.add(bol, lens);
        }
    }
    bolGeo.dispose();
    lensGeo.dispose();

    // 2. Primary Pressurized Hangar Hull & Exoskeleton Arch Ribs
    const hullMesh = markNamedPart(makeMesh(
        'garage_main_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.24 * S, 2, 2.35, 0.92)),
        matHull
    ));
    hullMesh.position.set(0, L.wallBaseY + L.hullH * 0.5, -0.18 * S);
    animGroup.add(hullMesh);

    const skirtCollar = makeMesh(
        'garage_base_skirt',
        makeRoundedBox(L.hullW + 0.18 * S, 0.44 * S, L.hullD + 0.18 * S, 0.08 * S, 2, 2.45),
        matArmor
    );
    skirtCollar.position.set(0, L.wallBaseY + 0.22 * S, -0.18 * S);
    animGroup.add(skirtCollar);

    const ribW = L.hullW + 0.24 * S;
    const ribH = L.hullH + 0.14 * S;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, ribH, 0.34 * S, 0.16 * S, 2, 2.4, 0.92));
    for (let i = 0; i < 4; i++) {
        const rz = -0.18 * S + (-0.36 + i * 0.24) * L.hullD;
        const rib = makeMesh(`garage_exo_rib_${i + 1}`, ribGeo, matArmor);
        rib.position.set(0, L.wallBaseY + ribH * 0.5 - 0.02 * S, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 3. Recessed Front Rover Bay Portal & Articulated Prismatic Blast Doors
    const portalZ = -0.18 * S + L.hullD * 0.5 - L.portalD * 0.5 + 0.52 * S;
    const portalFrame = markNamedPart(makeMesh(
        'garage_bay_portal',
        makeRecessedPanel(L.portalW, L.portalH, L.portalD, 0.26 * S, L.portalD - 0.18 * S, 0.05 * S, { face: '+z' }),
        matArmor
    ));
    portalFrame.position.set(0, L.wallBaseY + L.portalH * 0.5, portalZ);
    animGroup.add(portalFrame);

    const craneRail = makeMesh(
        'garage_bay_crane_rail',
        makeRoundedBox(L.portalW - 0.62 * S, 0.14 * S, 0.22 * S, 0.02 * S, 1, 2.5),
        matHazard
    );
    craneRail.position.set(0, L.wallBaseY + L.portalH - 0.38 * S, portalZ + 0.18 * S);
    animGroup.add(craneRail);

    const bayBackLight = makeMesh(
        'garage_bay_interior_light',
        makeRoundedBox(L.portalW - 0.85 * S, 0.12 * S, 0.06 * S, 0.02 * S, 1, 2.5),
        matGlow,
        false
    );
    bayBackLight.position.set(0, L.wallBaseY + L.portalH * 0.68, portalZ - L.portalD * 0.5 + 0.26 * S);
    animGroup.add(bayBackLight);

    const doorCenterY = L.wallBaseY + 0.24 * S + L.doorH * 0.5;
    const doorPlaneZ = portalZ + L.portalD * 0.5 - 0.20 * S;
    const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.03 * S, 2, 2.5));
    const doorRibGeo = makeRoundedBox(L.doorW * 0.78, 0.16 * S, 0.05 * S, 0.02 * S, 1, 2.5);
    const doorStripeGeo = makeRoundedBox(L.doorW * 0.86, 0.14 * S, 0.045 * S, 0.015 * S, 1, 2.5);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const closedX = sgn * (L.doorW * 0.5 + 0.015 * S);
        const doorPivot = mountPivotAtLocal(
            `door_${side}_pivot`,
            animGroup,
            [closedX, doorCenterY, doorPlaneZ],
            {
                role: 'blast_door_slide',
                kind: 'prismatic_slide',
                axes: ['x'],
                limitsMeters: { x: sgn > 0 ? [0, L.doorSlideMax] : [-L.doorSlideMax, 0] },
                defaultOpenRatio: doorOpenRatio
            }
        );
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, [0, 0, 0], [sgn * L.doorSlideMax * doorOpenRatio, 0, 0]);
        const leaf = markNamedPart(makeMesh(`garage_blast_door_${side}`, doorLeafGeo, matHull));
        doorHost.add(leaf);

        for (const [ri, ry] of [[1, 0.42 * S], [2, -0.42 * S]]) {
            const dRib = makeMesh(`garage_door_rib_${side}_${ri}`, doorRibGeo, matMetal);
            dRib.position.set(0, ry, L.doorThick * 0.5 + 0.015 * S);
            doorHost.add(dRib);
        }
        const stripe = makeMesh(`garage_door_hazard_${side}`, doorStripeGeo, matHazard);
        stripe.position.set(0, -L.doorH * 0.34, L.doorThick * 0.5 + 0.02 * S);
        doorHost.add(stripe);
    }
    doorLeafGeo.dispose();
    doorRibGeo.dispose();
    doorStripeGeo.dispose();

    // 4. Stepped Roof Spine, Skylight Blister & Thermal Radiator Vents (Top-Down Polish)
    const roofTopY = L.wallBaseY + L.hullH;
    const roofSpine = markNamedPart(makeMesh(
        'garage_roof_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofSpineW, L.roofSpineH, L.roofSpineD, 0.12 * S, 2, 2.4, 0.90)),
        matArmor
    ));
    roofSpine.position.set(0, roofTopY + L.roofSpineH * 0.5 - 0.04 * S, -0.18 * S);
    animGroup.add(roofSpine);

    const roofCollar = makeMesh(
        'garage_roof_trim_collar',
        makeRoundedBox(L.roofSpineW + 0.24 * S, 0.12 * S, L.roofSpineD + 0.24 * S, 0.04 * S, 1, 2.45),
        matMetal
    );
    roofCollar.position.set(0, roofTopY + 0.04 * S, -0.18 * S);
    animGroup.add(roofCollar);

    const skylight = markNamedPart(makeMesh(
        'garage_roof_skylight',
        makeRoundedBox(L.roofSpineW * 0.56, 0.18 * S, 1.45 * S, 0.06 * S, 2, 2.3),
        matSolar
    ));
    skylight.position.set(0, roofTopY + L.roofSpineH + 0.03 * S, 0.72 * S);
    animGroup.add(skylight);

    const ventGeo = makeRecessedPanel(1.15 * S, 0.22 * S, 0.95 * S, 0.12 * S, 0.12 * S, 0.025 * S, { face: '+y' });
    for (const [vi, vx] of [[1, -L.roofSpineW * 0.24], [2, L.roofSpineW * 0.24]]) {
        const vent = makeMesh(`garage_roof_vent_${vi}`, ventGeo, matMetal);
        vent.position.set(vx, roofTopY + L.roofSpineH + 0.04 * S, -1.18 * S);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // 5. Rear Airlock Bulkhead & Pressurized Propellant Tanks (Back-3/4 Polish)
    const rearWallZ = -0.18 * S - L.hullD * 0.5;
    const airlock = markNamedPart(makeMesh(
        'garage_rear_airlock',
        makeRecessedPanel(1.32 * S, 1.92 * S, 0.36 * S, 0.14 * S, 0.22 * S, 0.03 * S, { face: '-z' }),
        matArmor
    ));
    airlock.position.set(-L.hullW * 0.22, L.wallBaseY + 1.02 * S, rearWallZ - 0.06 * S);
    animGroup.add(airlock);

    const airlockLight = makeMesh(
        'garage_airlock_beacon',
        makeRoundedBox(0.54 * S, 0.10 * S, 0.08 * S, 0.02 * S, 1, 2.5),
        matGlow,
        false
    );
    airlockLight.position.set(-L.hullW * 0.22, L.wallBaseY + 2.10 * S, rearWallZ - 0.14 * S);
    animGroup.add(airlockLight);

    const tankProfile = [
        [0, -L.tankLen * 0.5],
        [L.rTank * 0.58, -L.tankLen * 0.46],
        [L.rTank, -L.tankLen * 0.34],
        [L.rTank, L.tankLen * 0.34],
        [L.rTank * 0.58, L.tankLen * 0.46],
        [0, L.tankLen * 0.5]
    ];
    const tankGeo = makeLatheProfile(tankProfile, 14);
    tankGeo.rotateZ(Math.PI * 0.5);
    const cradleGeo = makeRoundedBox(0.22 * S, 0.42 * S, 0.72 * S, 0.04 * S, 1, 2.5);
    const tankCenterX = L.hullW * 0.20;
    const tankZ = rearWallZ - L.rTank - 0.22 * S;
    for (const [ti, ty] of [[1, L.wallBaseY + 0.58 * S], [2, L.wallBaseY + 1.50 * S]]) {
        const tank = markNamedPart(makeMesh(`garage_propellant_tank_${ti}`, tankGeo, matMetal));
        tank.position.set(tankCenterX, ty, tankZ);
        animGroup.add(tank);
        for (const sx of [-1, 1]) {
            const cradle = makeMesh(`garage_tank_cradle_${ti}_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matArmor);
            cradle.position.set(tankCenterX + sx * 0.58 * S, ty - L.rTank * 0.65, tankZ + 0.12 * S);
            animGroup.add(cradle);
        }
        makeStrutBetween(
            `garage_coolant_pipe_${ti}`,
            [tankCenterX - L.tankLen * 0.36, ty, tankZ],
            [tankCenterX - L.tankLen * 0.36, ty, rearWallZ + 0.10 * S],
            0.075 * S,
            matHazard,
            { parent: animGroup, embed: 0.03 * S }
        );
    }
    tankGeo.dispose();
    cradleGeo.dispose();

    // 6. Right-Side (-X) Observation Window & Armored Conduit
    const sideWallX = L.hullW * 0.5 * 0.96;
    const obsFrame = markNamedPart(makeMesh(
        'garage_side_obs_window',
        makeRecessedPanel(0.32 * S, 1.05 * S, 2.15 * S, 0.12 * S, 0.18 * S, 0.03 * S, { face: '-x' }),
        matArmor
    ));
    obsFrame.position.set(-sideWallX - 0.04 * S, L.wallBaseY + 1.72 * S, -0.18 * S);
    animGroup.add(obsFrame);

    const obsGlass = makeMesh(
        'garage_side_obs_glass',
        makeRoundedBox(0.06 * S, 0.78 * S, 1.88 * S, 0.015 * S, 1, 2.5),
        matSolar
    );
    obsGlass.position.set(-sideWallX - 0.06 * S, L.wallBaseY + 1.72 * S, -0.18 * S);
    animGroup.add(obsGlass);

    const sideConduit = makeMesh(
        'garage_side_conduit_rail',
        makeRoundedBox(0.18 * S, 0.22 * S, L.hullD * 0.76, 0.04 * S, 1, 2.5),
        matMetal
    );
    sideConduit.position.set(-sideWallX - 0.05 * S, L.wallBaseY + 0.88 * S, -0.18 * S);
    animGroup.add(sideConduit);

    // 7. Crisp 512px Canvas Decals (Header Sign + Side Stencil)
    const matHeaderDecal = makeCanvasDecal('mat_garage_header_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let sx = -h; sx < w + h; sx += 52) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 24, 0);
            ctx2d.lineTo(sx + 24 - 32, h);
            ctx2d.lineTo(sx - 32, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(56, 18, w - 112, h - 36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(60, 22, w - 120, h - 44);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ROVER BAY 01', w * 0.5, h * 0.52, w - 150);
    }, {
        width: 512, height: 144, roughness: 0.34, metalness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05
    });
    mountSurfaceDecal('garage_header_sign_decal', hullMesh, matHeaderDecal, [L.portalW * 0.82, 0.44 * S], {
        face: '+z', offsetUV: [0, L.hullH * 0.38], surfaceOffset: 0.016 * S, parent: animGroup
    });

    const matStencilDecal = makeCanvasDecal('mat_garage_side_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262C36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, 0, 28, h);
        ctx2d.fillStyle = '#EBF2F8';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BASE-04 // ROVER GARAGE', 48, h * 0.52, w - 72);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.10 });
    mountSurfaceDecal('garage_side_stencil_decal', hullMesh, matStencilDecal, [2.25 * S, 0.52 * S], {
        face: '+x', offsetUV: [0, 0.28 * S], surfaceOffset: 0.016 * S, parent: animGroup
    });

    // 8. Hero Asymmetric Toggle: Rooftop Comms Dish, Side Solar Wing & Rover Charging Pylon
    if (L.hasCommsAndSolar) {
        const mastX = L.roofSpineW * 0.34;
        const mastZ = -L.roofSpineD * 0.34;
        const mastBaseY = roofTopY + L.roofSpineH - 0.04 * S;
        const mastH = 2.05 * S;

        const commsMast = markNamedPart(makeMesh(
            'garage_comms_mast',
            makeRoundedBox(0.24 * S, mastH, 0.24 * S, 0.04 * S, 1, 2.5, 0.78),
            matMetal
        ));
        commsMast.position.set(mastX, mastBaseY + mastH * 0.5, mastZ);
        animGroup.add(commsMast);

        for (const [bi, bx, bz] of [[1, -0.52 * S, 0.28 * S], [2, 0.28 * S, 0.52 * S]]) {
            makeStrutBetween(
                `garage_mast_brace_${bi}`,
                [mastX + bx, mastBaseY - 0.02 * S, mastZ + bz],
                [mastX, mastBaseY + mastH * 0.52, mastZ],
                0.04 * S,
                matArmor,
                { parent: animGroup, embed: 0.03 * S }
            );
        }

        const dishProfile = [
            [0, 0],
            [L.rDish * 0.32, 0.03 * S],
            [L.rDish * 0.72, 0.13 * S],
            [L.rDish, 0.28 * S],
            [L.rDish * 0.94, 0.31 * S],
            [L.rDish * 0.65, 0.18 * S],
            [0, 0.08 * S]
        ];
        const dishGeo = makeLatheProfile(dishProfile, 16);
        const dish = markNamedPart(makeMesh('garage_comms_dish', dishGeo, matHull));
        dish.position.set(mastX + 0.12 * S, mastBaseY + mastH * 0.78, mastZ + 0.14 * S);
        dish.rotation.set(0.68, 0.42, 0);
        animGroup.add(dish);
        dishGeo.dispose();

        const feedHorn = makeMesh('garage_dish_feed_horn', makeRoundedBox(0.12 * S, 0.36 * S, 0.12 * S, 0.03 * S, 1, 2.5), matArmor);
        feedHorn.position.set(mastX + 0.24 * S, mastBaseY + mastH * 0.78 + 0.22 * S, mastZ + 0.34 * S);
        feedHorn.rotation.set(0.68, 0.42, 0);
        animGroup.add(feedHorn);

        const beaconMesh = makeMesh('garage_aviation_beacon', new THREE.SphereGeometry(0.14 * S, 10, 8), matGlow, false);
        beaconMesh.position.set(mastX, mastBaseY + mastH + 0.12 * S, mastZ);
        animGroup.add(beaconMesh);

        // Side Cantilevered Solar Wing Array (+X wall)
        const solarY = L.wallBaseY + 2.38 * S;
        makeStrutBetween(
            'garage_solar_support_arm',
            [sideWallX - 0.08 * S, solarY, -0.35 * S],
            [sideWallX + 0.88 * S, solarY + 0.18 * S, -0.35 * S],
            0.075 * S,
            matMetal,
            { parent: animGroup, embed: 0.04 * S }
        );
        const solarFrameGeo = makeRoundedBox(1.18 * S, 0.09 * S, 1.38 * S, 0.025 * S, 1, 2.5);
        const solarCellGeo = makeRoundedBox(1.04 * S, 0.04 * S, 1.24 * S, 0.015 * S, 1, 2.5);
        for (const [si, sz] of [[1, -1.08 * S], [2, 0.38 * S]]) {
            const sFrame = markNamedPart(makeMesh(`garage_solar_frame_${si}`, solarFrameGeo, matArmor));
            sFrame.position.set(sideWallX + 0.68 * S, solarY + 0.20 * S, sz);
            sFrame.rotation.z = -0.36;
            const sCell = makeMesh(`garage_solar_cells_${si}`, solarCellGeo, matSolar);
            sCell.position.set(sideWallX + 0.68 * S + 0.02 * S, solarY + 0.25 * S, sz);
            sCell.rotation.z = -0.36;
            animGroup.add(sFrame, sCell);
        }
        solarFrameGeo.dispose();
        solarCellGeo.dispose();

        // Exterior Rover Charging Pylon (Clamped inside front-right plinth apron)
        const pylonX = -(L.plinthW * 0.5 - 0.62 * S);
        const pylonZ = L.plinthD * 0.5 - 1.15 * S;
        const pylon = markNamedPart(makeMesh(
            'garage_charging_pylon',
            makeRoundedBox(0.46 * S, 1.38 * S, 0.42 * S, 0.06 * S, 2, 2.45, 0.90),
            matArmor
        ));
        pylon.position.set(pylonX, L.plinthH + 0.66 * S, pylonZ);
        animGroup.add(pylon);

        const pylonScreen = makeMesh(
            'garage_pylon_status_bar',
            makeRoundedBox(0.28 * S, 0.36 * S, 0.05 * S, 0.015 * S, 1, 2.5),
            matGlow,
            false
        );
        pylonScreen.position.set(pylonX, L.plinthH + 0.96 * S, pylonZ + 0.20 * S);
        animGroup.add(pylonScreen);

        const cablePts = [
            [pylonX + 0.20 * S, L.plinthH + 0.88 * S, pylonZ],
            [pylonX + 0.44 * S, L.plinthH + 0.52 * S, pylonZ + 0.14 * S],
            [pylonX + 0.36 * S, L.plinthH + 0.28 * S, pylonZ + 0.22 * S],
            [pylonX + 0.18 * S, L.plinthH + 0.42 * S, pylonZ + 0.08 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.036 * S, 0.034 * S, 0.034 * S, 0.042 * S], 12, 8);
        animGroup.add(makeMesh('garage_charging_cable', cableGeo, matHazard));
        cableGeo.dispose();
    }

    // 9. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], {
        accepts: ['character_driver', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, roofTopY + L.roofSpineH + 0.16 * S, -0.18 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [sideWallX + 0.06 * S, L.wallBaseY + 1.45 * S, 0.85 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'tool']
    });
    addSocket('interior_socket', animGroup, [0, L.wallBaseY + 0.04 * S, portalZ - 0.18 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider([plinth, hullMesh], { name: 'col_garage_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofSpine, { name: 'col_garage_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}