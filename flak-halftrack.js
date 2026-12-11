// Asset: flak_halftrack | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Armored halftrack anti-aircraft carrier with steerable front wheels, rear caterpillar tracks, and 360-degree elevated flak turret.

export const meta = {
    id: 'flak_halftrack',
    name: 'Flak Halftrack',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'aimable_turret', 'tracked_mobility'],
    sceneTags: ['vehicle', 'military', 'halftrack', 'flak', 'anti_aircraft', 'armored'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'field_grey', options: ['field_grey', 'desert_sand', 'olive_drab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.8, min: 4.4, max: 5.2, step: 0.2 },
        gunConfig: { type: 'select', group: 'structure', default: 'quad_flak', options: ['quad_flak', 'twin_flak'] },
        hasGunShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Field Grey Quad Flak',
            values: { colorway: 'field_grey', accentColor: '', chassisLength: 4.8, gunConfig: 'quad_flak', hasGunShield: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Olive Twin',
            values: { colorway: 'olive_drab', accentColor: '', chassisLength: 4.4, gunConfig: 'twin_flak', hasGunShield: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Desert Heavy Quad',
            values: { colorway: 'desert_sand', accentColor: '', chassisLength: 5.2, gunConfig: 'quad_flak', hasGunShield: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Blackout Watch',
            values: { colorway: 'field_grey', accentColor: '#FF9E2C', chassisLength: 4.8, gunConfig: 'quad_flak', hasGunShield: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Shielded Twin',
            values: { colorway: 'desert_sand', accentColor: '#00E5FF', chassisLength: 5.0, gunConfig: 'twin_flak', hasGunShield: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['armored_recon_car', 'field_howitzer_cannon', 'tracked_ammo_carrier', 'mobile_radar_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleWheel, buildVehicleInterior,
        buildTrackAssembly, buildElevatedTurret,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['field_grey', 'desert_sand', 'olive_drab'], 'field_grey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.4, 5.2, 4.8);
    const gunConfig = pick(options.gunConfig, ['quad_flak', 'twin_flak'], 'quad_flak');
    const hasGunShield = options.hasGunShield !== undefined ? Boolean(options.hasGunShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, gunConfig, hasGunShield, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        field_grey: { armor: '#4E565E', trim: '#2E333A', rim: '#616B74', wood: '#8B623B', light: '#FFBE55', stencil: '#EEF5FB' },
        desert_sand: { armor: '#C5A879', trim: '#4A3F32', rim: '#A98E63', wood: '#7D5836', light: '#FFE08A', stencil: '#2B241C' },
        olive_drab: { armor: '#4D5C43', trim: '#2A3126', rim: '#5E6E52', wood: '#8C633C', light: '#FFD470', stencil: '#F2EBD9' }
    };
    const pal = PALETTES[colorway] || PALETTES.field_grey;
    const lightHex = resolveHex(accentColor, pal.light);
    const isQuad = gunConfig === 'quad_flak';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: chassisLength * 0.5 * S,
        hullW: 1.44 * S,
        bedW: 2.16 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.04 * S,
        bedDeckY: 1.06 * S,
        windshieldTopY: 1.66 * S,
        rWheel: 0.42 * S,
        tireW: 0.30 * S,
        rTrackWheel: 0.31 * S,
        trackW: 0.34 * S,
        trackThick: 0.055 * S,
        trackCenterX: 0.90 * S,
        frontTrackHalfW: 0.90 * S,
        frontAxleZ: (chassisLength * 0.5 - 0.72) * S,
        trackFrontZ: 0.18 * S,
        trackRearZ: -(chassisLength * 0.5 - 0.54) * S,
        cabFrontZ: (chassisLength * 0.5 - 1.50) * S,
        cabRearZ: 0.14 * S,
        cabSeatZ: (chassisLength * 0.5 - 1.92) * S,
        driverHeadrestY: 1.44 * S,
        turretZ: -(chassisLength * 0.5 - 1.24) * S,
        isQuad: isQuad ? 1 : 0,
        hasGunShield: hasGunShield ? 1 : 0
    });

    const matArmor = makeMat('mat_flak_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.62, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_flak_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'leather'
    });
    const matTire = makeMat('mat_flak_tire', 'secondary_trim', {
        color: '#20242A', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matTrackBelt = makeMat('mat_flak_track_belt', 'metal_hardware', {
        color: '#343A42', roughness: 0.48, metalness: 0.48, hdrMetalness: 0.80
    });
    const matTrackPad = makeMat('mat_flak_track_pad', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matRim = makeMat('mat_flak_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matGunMetal = makeMat('mat_flak_gunmetal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_flak_steel', 'metal_hardware', {
        color: '#8D98A4', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_flak_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_flak_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matGlass = makeMat('mat_flak_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_flak_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_flak_taillight', 'emissive_core', {
        color: '#FF303E', roughness: 0.14, metalness: 0.06,
        emissive: '#FF303E', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF303E', dayEmissiveIntensity: 0.22, nightEmissive: '#FF303E', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matOptic = makeMat('mat_flak_optic', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.08,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.4 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_flak_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 34, 96, 96);
        ctx.beginPath();
        ctx.moveTo(42, 82); ctx.lineTo(102, 82);
        ctx.moveTo(72, 52); ctx.lineTo(72, 112);
        ctx.stroke();
        ctx.font = 'bold 62px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('FLAK-04', 146, 84, w - 166);
        ctx.fillRect(24, 152, w - 48, 12);
    }, { width: 512, height: 192, roughness: 0.72, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.field_grey;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_flak_armor) matByName.mat_flak_armor.color.set(p.armor);
        if (matByName.mat_flak_trim) matByName.mat_flak_trim.color.set(p.trim);
        if (matByName.mat_flak_rim) matByName.mat_flak_rim.color.set(p.rim);
        if (matByName.mat_flak_wood) matByName.mat_flak_wood.color.set(p.wood);
        if (matByName.mat_flak_headlight) {
            matByName.mat_flak_headlight.color.set(lx);
            setDayEmissive(matByName.mat_flak_headlight, lx, 0.25);
            setNightEmissive(matByName.mat_flak_headlight, lx, 1.55);
        }
        if (matByName.mat_flak_optic) {
            matByName.mat_flak_optic.color.set(lx);
            setDayEmissive(matByName.mat_flak_optic, lx, 0.35);
            setNightEmissive(matByName.mat_flak_optic, lx, 1.4);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Primary lower armored hull with front wheel well cutout & open cab tub
    const hullGeo = makeWheelWellChassis({
        length: L.length - 0.16 * S,
        width: L.hullW,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.10 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: L.halfL - L.cabFrontZ,
        trunkLength: 0.4 * S,
        cockpitCutout: { zRear: L.cabRearZ, zFront: L.cabFrontZ, floorY: L.groundClearance + 0.14 * S },
        axles: [{ z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.065 * S, tireWidth: L.tireW }]
    });
    const hullMesh = markNamedPart(makeMesh('halftrack_lower_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Armored nose radiator grille, louvers, front bumper & winch
    const noseZ = L.halfL - 0.08 * S;
    const radGrille = makeMesh('armored_radiator_grille', makeRecessedPanel(L.hullW * 0.68, 0.50 * S, 0.10 * S, 0.04 * S, 0.05 * S, 0.012 * S), matTrim);
    radGrille.position.set(0, L.groundClearance + 0.44 * S, noseZ);
    chassisPivot.add(radGrille);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`radiator_slat_${i}`, makeRoundedBox(L.hullW * 0.58, 0.032 * S, 0.045 * S, 0.008 * S, 1, 2.4), matArmor);
        slat.position.set(0, L.groundClearance + (0.29 + i * 0.095) * S, noseZ + 0.025 * S);
        slat.rotation.x = 0.22;
        chassisPivot.add(slat);
    }

    const frontBumper = markNamedPart(makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.94, 0.18 * S, 0.22 * S, 0.024 * S, 2, 2.5)), matTrim));
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.halfL + 0.04 * S);
    chassisPivot.add(frontBumper);

    const winchDrum = makeMesh('front_winch_drum', makeLatheProfile([[0, -0.22 * S], [0.095 * S, -0.22 * S], [0.095 * S, -0.18 * S], [0.072 * S, -0.18 * S], [0.072 * S, 0.18 * S], [0.095 * S, 0.18 * S], [0.095 * S, 0.22 * S], [0, 0.22 * S]], 12), matSteel);
    winchDrum.rotation.z = Math.PI * 0.5;
    winchDrum.position.set(0, L.groundClearance + 0.15 * S, L.halfL + 0.14 * S);
    chassisPivot.add(winchDrum);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.06 * S, 0.12 * S, 0.12 * S, 0.015 * S, 1, 2.4), matSteel);
        shackle.position.set(sgn * 0.54 * S, L.groundClearance + 0.14 * S, L.halfL + 0.14 * S);
        chassisPivot.add(shackle);

        // Hood side louvered intake panels (using upAxis '+x'/'-x' directly)
        const sideLouver = makeMesh(`hood_louver_${tag}`, makeRecessedPanel(0.06 * S, 0.26 * S, 0.72 * S, 0.025 * S, 0.03 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideLouver.position.set(sgn * (L.hullW * 0.5 + 0.004 * S), L.beltlineY - 0.24 * S, L.frontAxleZ - 0.06 * S);
        chassisPivot.add(sideLouver);

        // Front armored wheel fenders (arching clear above rWheel)
        const fenderPts = [
            [-0.44 * S, -0.02 * S], [-0.40 * S, 0.22 * S], [-0.22 * S, 0.34 * S],
            [0.24 * S, 0.34 * S], [0.46 * S, 0.20 * S], [0.48 * S, 0.08 * S],
            [0.36 * S, 0.06 * S], [0.22 * S, 0.26 * S], [-0.20 * S, 0.26 * S], [-0.34 * S, 0.0 * S]
        ];
        const fenderGeo = makeBeveledExtrude(fenderPts, L.tireW + 0.10 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 });
        const fender = makeMesh(`front_fender_${tag}`, bakeConvexEdgeHighlight(fenderGeo), matArmor);
        fender.position.set(sgn * (L.frontTrackHalfW - 0.01 * S), L.rWheel + 0.20 * S, L.frontAxleZ);
        chassisPivot.add(fender);

        // Hooded blackout headlights mounted on front fender pedestals
        const hlStalk = makeMesh(`headlight_stalk_${tag}`, makeRoundedBox(0.055 * S, 0.10 * S, 0.055 * S, 0.01 * S, 1, 2.4), matTrim);
        hlStalk.position.set(sgn * 0.80 * S, L.rWheel + 0.56 * S, L.frontAxleZ + 0.24 * S);
        const hlPod = makeMesh(`headlight_pod_${tag}`, makeLatheProfile([[0, -0.08 * S], [0.075 * S, -0.07 * S], [0.095 * S, 0.04 * S], [0.088 * S, 0.08 * S], [0, 0.08 * S]], 12), matTrim);
        hlPod.rotation.x = Math.PI * 0.5;
        hlPod.position.set(sgn * 0.80 * S, L.rWheel + 0.64 * S, L.frontAxleZ + 0.26 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeLatheProfile([[0, 0], [0.068 * S, 0], [0.064 * S, 0.025 * S], [0, 0.028 * S]], 12), matHeadlight, false);
        hlLens.rotation.x = Math.PI * 0.5;
        hlLens.position.set(sgn * 0.80 * S, L.rWheel + 0.64 * S, L.frontAxleZ + 0.34 * S);
        chassisPivot.add(hlStalk, hlPod, hlLens);
    }

    // Armored cab windshield frame, vision slits, brow visor & side cab armor walls
    const wsFrame = markNamedPart(makeMesh('cab_windshield_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW + 0.06 * S, 0.56 * S, 0.09 * S, 0.018 * S, 2, 2.5)), matArmor));
    wsFrame.position.set(0, L.beltlineY + 0.26 * S, L.cabFrontZ - 0.04 * S);
    wsFrame.rotation.x = -0.18;
    chassisPivot.add(wsFrame);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const portFrame = makeMesh(`vision_port_frame_${tag}`, makeRecessedPanel(0.50 * S, 0.26 * S, 0.07 * S, 0.028 * S, 0.032 * S, 0.008 * S), matTrim);
        portFrame.position.set(sgn * 0.34 * S, L.beltlineY + 0.30 * S, L.cabFrontZ + 0.005 * S);
        portFrame.rotation.x = -0.18;
        const portGlass = makeMesh(`vision_port_glass_${tag}`, makeRoundedBox(0.42 * S, 0.18 * S, 0.022 * S, 0.006 * S, 1, 2.4), matGlass, false);
        portGlass.position.set(sgn * 0.34 * S, L.beltlineY + 0.30 * S, L.cabFrontZ + 0.012 * S);
        portGlass.rotation.x = -0.18;

        // Open-top armored cab side wing & grab rail
        const cabSide = makeMesh(`cab_side_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.42 * S, L.cabFrontZ - L.cabRearZ + 0.08 * S, 0.016 * S, 2, 2.5)), matArmor);
        cabSide.position.set(sgn * (L.hullW * 0.5 - 0.02 * S), L.beltlineY + 0.12 * S, (L.cabFrontZ + L.cabRearZ) * 0.5);
        const grabBar = makeStrutBetween(`cab_grab_bar_${tag}`, [sgn * (L.hullW * 0.5 + 0.04 * S), L.beltlineY + 0.30 * S, L.cabFrontZ - 0.14 * S], [sgn * (L.hullW * 0.5 + 0.04 * S), L.beltlineY + 0.30 * S, L.cabRearZ + 0.14 * S], 0.016 * S, matSteel, { parent: chassisPivot });
        chassisPivot.add(portFrame, portGlass, cabSide, grabBar);
    }

    const wsVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW + 0.08 * S, 0.05 * S, 0.24 * S, 0.012 * S, 2, 2.5)), matTrim);
    wsVisor.position.set(0, L.windshieldTopY - 0.08 * S, L.cabFrontZ + 0.04 * S);
    wsVisor.rotation.x = 0.18;
    chassisPivot.add(wsVisor);

    // LHD cab interior (steering wheel, seats, dashboard)
    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.hullW, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.cabFrontZ, seatOffsetX: 0.32 * S, seatZ: L.cabSeatZ, hudColor: lightHex
    }, { trim: matTrim, interior: matTrim, body: matArmor, hardware: matGunMetal });

    // Front steerable wheels + solid axle bridge
    makeStrutBetween('front_axle_beam', [-L.frontTrackHalfW, L.rWheel, L.frontAxleZ], [L.frontTrackHalfW, L.rWheel, L.frontAxleZ], 0.055 * S, matTrim, { parent: chassisPivot });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const steerPivot = mountPivotAtLocal(`steer_f${side}_pivot`, chassisPivot, [sgn * L.frontTrackHalfW, L.rWheel, L.frontAxleZ], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
        });
        const wheelPivot = mountPivotAtLocal(`wheel_f${side}_pivot`, steerPivot, [0, 0, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        buildVehicleWheel(`wheel_f${side}`, wheelPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
        }, { tire: matTire, rim: matRim, rotor: matGunMetal, caliper: matTrim });
    }

    // Rear caterpillar halftrack assemblies + interleaved road wheels & suspension arms
    const roadWheelGeo = makeLatheProfile([
        [0, -0.11 * S], [L.rTrackWheel * 0.88, -0.11 * S], [L.rTrackWheel * 0.94, -0.08 * S],
        [L.rTrackWheel * 0.94, 0.08 * S], [L.rTrackWheel * 0.88, 0.11 * S], [0, 0.11 * S]
    ], 14);
    roadWheelGeo.rotateZ(Math.PI * 0.5);
    const roadHubGeo = makeLatheProfile([[0, -0.13 * S], [0.09 * S, -0.13 * S], [0.09 * S, 0.13 * S], [0, 0.13 * S]], 10);
    roadHubGeo.rotateZ(Math.PI * 0.5);

    const trackSpan = L.trackFrontZ - L.trackRearZ;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackAsm = buildTrackAssembly(
            `halftrack_belt_${side}`, chassisPivot,
            L.trackFrontZ, L.trackRearZ, L.rTrackWheel + L.trackThick,
            L.rTrackWheel, L.trackW, L.trackThick, 12, matTrackBelt, matTrackPad
        );
        trackAsm.position.x = sgn * L.trackCenterX;

        // 5 interleaved road wheels + drive sprocket & suspension struts embedding into hull
        const wheelCount = 5;
        for (let i = 0; i < wheelCount; i++) {
            const u = i / (wheelCount - 1);
            const wz = L.trackRearZ + u * trackSpan;
            const wy = L.rTrackWheel + L.trackThick + (i === 0 || i === wheelCount - 1 ? 0.03 * S : 0);
            const rw = makeMesh(`track_roadwheel_${side}_${i}`, roadWheelGeo, matRim);
            rw.position.set(sgn * L.trackCenterX, wy, wz);
            const rh = makeMesh(`track_hub_${side}_${i}`, roadHubGeo, matTrim);
            rh.position.set(sgn * L.trackCenterX, wy, wz);
            chassisPivot.add(rw, rh);
            makeStrutBetween(`track_arm_${side}_${i}`, [sgn * (L.hullW * 0.45), wy + 0.05 * S, wz], [sgn * L.trackCenterX, wy, wz], 0.042 * S, matTrim, { parent: chassisPivot });
        }

        // Upper track armored mudguard & side tool stowage locker
        const mudguard = makeMesh(`track_mudguard_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackW + 0.10 * S, 0.07 * S, trackSpan + 0.72 * S, 0.016 * S, 2, 2.5)), matArmor);
        mudguard.position.set(sgn * L.trackCenterX, L.rTrackWheel * 2 + L.trackThick * 2 + 0.10 * S, (L.trackFrontZ + L.trackRearZ) * 0.5);
        const locker = makeMesh(`sponson_locker_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.76 * S, 0.018 * S, 2, 2.5)), matTrim);
        locker.position.set(sgn * (L.trackCenterX + 0.02 * S), L.bedDeckY - 0.14 * S, L.cabRearZ - 0.42 * S);
        chassisPivot.add(mudguard, locker);
    }
    roadWheelGeo.dispose();
    roadHubGeo.dispose();

    // Rear flatbed fighting deck + fold-down armored side rails & rear tailgate
    const bedLen = L.cabRearZ - (-L.halfL + 0.08 * S);
    const bedCenterZ = (L.cabRearZ + (-L.halfL + 0.08 * S)) * 0.5;
    const flatBed = markNamedPart(makeMesh('fighting_flatbed_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.12 * S, bedLen, 0.02 * S, 2, 2.5)), matArmor));
    flatBed.position.set(0, L.bedDeckY - 0.06 * S, bedCenterZ);
    chassisPivot.add(flatBed);

    const sideRailH = hasGunShield ? 0.34 * S : 0.18 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(`bed_side_panel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, sideRailH, bedLen - 0.06 * S, 0.014 * S, 2, 2.5)), hasGunShield ? matArmor : matTrim);
        sideWall.position.set(sgn * (L.bedW * 0.5 - 0.04 * S), L.bedDeckY + sideRailH * 0.5 - 0.01 * S, bedCenterZ);
        chassisPivot.add(sideWall);
    }
    const tailgate = makeMesh('bed_rear_tailgate', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.10 * S, sideRailH, 0.065 * S, 0.014 * S, 2, 2.5)), hasGunShield ? matArmor : matTrim);
    tailgate.position.set(0, L.bedDeckY + sideRailH * 0.5 - 0.01 * S, -L.halfL + 0.12 * S);
    chassisPivot.add(tailgate);

    // Ammo crates on forward flatbed corners (clear of turret sweep)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const crate = makeMesh(`ammo_crate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.32 * S, 0.016 * S, 2, 2.4)), matWood);
        crate.position.set(sgn * 0.72 * S, L.bedDeckY + 0.11 * S, L.cabRearZ - 0.22 * S);
        const crateBand = makeMesh(`ammo_crate_band_${tag}`, makeRoundedBox(0.48 * S, 0.04 * S, 0.34 * S, 0.008 * S, 1, 2.4), matGunMetal);
        crateBand.position.set(sgn * 0.72 * S, L.bedDeckY + 0.19 * S, L.cabRearZ - 0.22 * S);
        chassisPivot.add(crate, crateBand);
    }

    // Rear bumper, spare road wheel, tow pintle & convoy taillights
    const rearBumper = makeMesh('rear_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW + 0.24 * S, 0.16 * S, 0.18 * S, 0.02 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.18 * S, -L.halfL + 0.02 * S);
    const towPintle = makeMesh('rear_tow_pintle', makeRoundedBox(0.12 * S, 0.12 * S, 0.16 * S, 0.02 * S, 1, 2.4), matSteel);
    towPintle.position.set(0, L.groundClearance + 0.18 * S, -L.halfL - 0.10 * S);
    chassisPivot.add(rearBumper, towPintle);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlPod = makeMesh(`taillight_pod_${tag}`, makeRoundedBox(0.14 * S, 0.10 * S, 0.08 * S, 0.016 * S, 1, 2.4), matTrim);
        tlPod.position.set(sgn * 0.64 * S, L.bedDeckY - 0.16 * S, -L.halfL + 0.05 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.10 * S, 0.06 * S, 0.026 * S, 0.008 * S, 1, 2.4), matTailLight, false);
        tlLens.position.set(sgn * 0.64 * S, L.bedDeckY - 0.16 * S, -L.halfL + 0.005 * S);
        chassisPivot.add(tlPod, tlLens);
    }

    // Hero Asymmetry: Left cowl whip radio antenna (+X) & Right fender jerrycan + entrenching shovel (-X)
    const antBase = makeMesh('radio_antenna_base', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 0.12 * S], [0, 0.12 * S]], 10), matTrim);
    antBase.position.set(L.hullW * 0.5 + 0.04 * S, L.beltlineY - 0.02 * S, L.cabFrontZ + 0.14 * S);
    const antWhip = makeMesh('radio_antenna_whip', makeTaperedTube([[0, 0, 0], [0.03 * S, 0.65 * S, -0.06 * S], [0.05 * S, 1.32 * S, -0.18 * S]], [0.014 * S, 0.010 * S, 0.005 * S], 8, 6), matGunMetal);
    antWhip.position.set(L.hullW * 0.5 + 0.04 * S, L.beltlineY + 0.09 * S, L.cabFrontZ + 0.14 * S);
    chassisPivot.add(antBase, antWhip);

    const jerryCan = markNamedPart(makeMesh('side_jerrycan', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.36 * S, 0.28 * S, 0.024 * S, 2, 2.4)), matTrim));
    jerryCan.position.set(-(L.hullW * 0.5 + 0.10 * S), L.beltlineY - 0.14 * S, L.cabFrontZ + 0.22 * S);
    const shovelHandle = makeStrutBetween('side_shovel_handle', [-(L.hullW * 0.5 + 0.06 * S), L.beltlineY - 0.04 * S, L.cabFrontZ - 0.05 * S], [-(L.hullW * 0.5 + 0.06 * S), L.beltlineY - 0.12 * S, L.cabRearZ - 0.04 * S], 0.018 * S, matWood, { parent: chassisPivot });
    const shovelBlade = makeMesh('side_shovel_blade', makeRoundedBox(0.03 * S, 0.14 * S, 0.20 * S, 0.008 * S, 1, 2.4), matGunMetal);
    shovelBlade.position.set(-(L.hullW * 0.5 + 0.06 * S), L.beltlineY - 0.12 * S, L.cabRearZ - 0.12 * S);
    chassisPivot.add(jerryCan, shovelHandle, shovelBlade);

    // Tactical unit stencils on flatbed rear tailgate and armored hood
    mountSurfaceDecal('stencil_rear_tailgate', tailgate, matStencil, [0.82 * S, 0.26 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    mountSurfaceDecal('stencil_hull_side_l', hullMesh, matStencil, [0.76 * S, 0.24 * S], { face: '+x', offsetUV: [L.frontAxleZ - 0.05 * S, 0.12 * S], surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // Elevated 360-degree Anti-Aircraft Flak Turret (self-shot safe above open cab)
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.bedDeckY,
        turretZ: L.turretZ,
        driverSeatTopY: L.driverHeadrestY,
        seatHeadrestTopY: L.driverHeadrestY,
        cockpitRoofY: L.windshieldTopY,
        driverSeatZ: L.cabSeatZ,
        openSeatRider: true,
        barrelOffsetZ: 0.14 * S,
        trunnionHeight: 0.36 * S,
        cradleHalfW: 0.26 * S,
        recoilStroke: 0.16 * S
    }, { frame: matGunMetal, trim: matTrim, armor: matArmor });

    // Turret turntable platform, gunner seat, elevation handwheels & rear ammo rack
    const turnDeck = markNamedPart(makeMesh('flak_turntable_deck', makeLatheProfile([[0, 0], [0.74 * S, 0], [0.76 * S, 0.05 * S], [0.72 * S, 0.08 * S], [0, 0.08 * S]], 16), matTrim));
    turnDeck.position.set(0, -0.02 * S, 0);
    turret.turretYaw.add(turnDeck);

    const gunnerSeatPost = makeMesh('gunner_seat_post', makeRoundedBox(0.08 * S, 0.28 * S, 0.08 * S, 0.014 * S, 1, 2.4), matGunMetal);
    gunnerSeatPost.position.set(0.38 * S, 0.16 * S, -0.42 * S);
    const gunnerSeatPan = makeMesh('gunner_seat_pan', makeRoundedBox(0.32 * S, 0.07 * S, 0.30 * S, 0.018 * S, 2, 2.4), matTrim);
    gunnerSeatPan.position.set(0.38 * S, 0.32 * S, -0.42 * S);
    const gunnerSeatBack = makeMesh('gunner_seat_back', makeRoundedBox(0.30 * S, 0.26 * S, 0.06 * S, 0.016 * S, 2, 2.4), matTrim);
    gunnerSeatBack.position.set(0.38 * S, 0.46 * S, -0.56 * S);
    turret.turretYaw.add(gunnerSeatPost, gunnerSeatPan, gunnerSeatBack);

    const handWheelGeo = new THREE.TorusGeometry(0.11 * S, 0.018 * S, 6, 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hw = makeMesh(`turret_handwheel_${tag}`, handWheelGeo, matSteel);
        hw.rotation.y = Math.PI * 0.5;
        hw.position.set(sgn * (turret.cradleInnerHalfW + 0.14 * S), 0.28 * S, -0.14 * S);
        turret.turretYaw.add(hw);
    }
    handWheelGeo.dispose();

    const rearBasket = makeMesh('turret_ammo_basket', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.24 * S, 0.28 * S, 0.018 * S, 2, 2.4)), matGunMetal);
    rearBasket.position.set(-0.18 * S, 0.18 * S, -0.58 * S);
    turret.turretYaw.add(rearBasket);

    // Optional angled armored flak gun shield flanking the barrel bay
    if (hasGunShield) {
        const shieldGroup = makeGroup('flak_gun_shield_group');
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wingPlate = makeMesh(`gun_shield_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.78 * S, 0.05 * S, 0.012 * S, 2, 2.5)), matArmor);
            wingPlate.position.set(sgn * 0.44 * S, 0.42 * S, 0.28 * S);
            wingPlate.rotation.y = -sgn * 0.32;
            wingPlate.rotation.x = -0.16;
            const sideFlap = makeMesh(`gun_shield_flap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.64 * S, 0.34 * S, 0.012 * S, 2, 2.5)), matArmor);
            sideFlap.position.set(sgn * 0.64 * S, 0.38 * S, 0.08 * S);
            shieldGroup.add(wingPlate, sideFlap);
        }
        const lowerApron = makeMesh('gun_shield_apron', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.05 * S, 0.012 * S, 2, 2.5)), matArmor);
        lowerApron.position.set(0, 0.14 * S, 0.34 * S);
        lowerApron.rotation.x = -0.18;
        shieldGroup.add(lowerApron);
        turret.turretYaw.add(shieldGroup);
    }

    // Gun breech/receiver inside cradle + side drum magazines + anti-aircraft reflex sight
    const receiverW = Math.min(turret.cradleInnerHalfW * 1.82, 0.44 * S);
    const receiver = markNamedPart(makeMesh('flak_cannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, isQuad ? 0.34 * S : 0.28 * S, 0.68 * S, 0.022 * S, 2, 2.5)), matGunMetal));
    receiver.position.set(0, 0.02 * S, -0.04 * S);
    turret.barrelPitch.add(receiver);

    // Watertight closed side ammo magazines (lathe closed with [0, y0]/[0, y1])
    const drumGeo = makeLatheProfile([[0, 0], [0.15 * S, 0], [0.16 * S, 0.02 * S], [0.16 * S, 0.14 * S], [0.14 * S, 0.16 * S], [0, 0.16 * S]], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = makeMesh(`flak_ammo_drum_${tag}`, drumGeo, matTrim);
        drum.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        drum.position.set(sgn * (receiverW * 0.5 - 0.01 * S), 0.04 * S, -0.02 * S);
        const clip = makeMesh(`flak_brass_clip_${tag}`, makeRoundedBox(0.06 * S, 0.08 * S, 0.18 * S, 0.01 * S, 1, 2.4), matBrass);
        clip.position.set(sgn * (receiverW * 0.36), 0.19 * S, -0.04 * S);
        turret.barrelPitch.add(drum, clip);
    }
    drumGeo.dispose();

    // Gunner anti-aircraft optic sight & illuminated reticle ring
    const sightArm = makeStrutBetween('flak_sight_arm', [receiverW * 0.45, 0.14 * S, 0.06 * S], [receiverW * 0.72, 0.30 * S, 0.06 * S], 0.018 * S, matSteel, { parent: turret.barrelPitch });
    const sightRing = makeMesh('flak_sight_ring', new THREE.TorusGeometry(0.075 * S, 0.012 * S, 6, 14), matOptic, false);
    sightRing.position.set(receiverW * 0.72, 0.32 * S, 0.06 * S);
    turret.barrelPitch.add(sightArm, sightRing);

    // Recoiling autocannon barrels (Quad 20mm Flakvierling vs Twin 37mm Heavy Flak)
    const recoilOffset = makeOffsetGroup(turret.recoilPivot, 'flak_recoil_offset', [0, 0, 0], [0, 0, 0]);
    const barrelLen = isQuad ? 1.56 * S : 1.84 * S;
    const rBarrelBase = isQuad ? 0.040 * S : 0.056 * S;
    const rBarrelTip = isQuad ? 0.024 * S : 0.036 * S;

    const barrelGeo = makeLatheProfile([
        [0, 0], [rBarrelBase * 1.18, 0], [rBarrelBase * 1.18, 0.28 * S],
        [rBarrelBase, 0.30 * S], [rBarrelTip, barrelLen - 0.14 * S],
        [rBarrelTip * 1.55, barrelLen - 0.02 * S], [rBarrelTip * 1.35, barrelLen], [0, barrelLen]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);

    const barrelOffsets = isQuad
        ? [[-0.14 * S, 0.10 * S], [0.14 * S, 0.10 * S], [-0.14 * S, -0.08 * S], [0.14 * S, -0.08 * S]]
        : [[-0.13 * S, 0.03 * S], [0.13 * S, 0.03 * S]];

    for (const [idx, [bx, by]] of barrelOffsets.entries()) {
        const bMesh = makeMesh(`flak_barrel_${idx}`, barrelGeo, matGunMetal);
        bMesh.position.set(bx, by, 0.12 * S);
        recoilOffset.add(bMesh);
        if (!isQuad) {
            const recup = makeMesh(`flak_recuperator_${idx}`, makeRoundedBox(0.085 * S, 0.085 * S, 0.68 * S, 0.02 * S, 1, 2.4), matSteel);
            recup.position.set(bx, by - 0.08 * S, 0.44 * S);
            recoilOffset.add(recup);
        }
    }
    barrelGeo.dispose();

    // Standard hardware sockets & analytical physics colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.32 * S, L.groundClearance + 0.38 * S, L.cabSeatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0.02 * S, 0.12 * S + barrelLen], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', chassisPivot, [0, L.groundClearance + 0.18 * S, -L.halfL - 0.16 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_halftrack_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turret.turretYaw, { name: 'col_flak_turret', type: 'box', parentNode: turret.turretYaw, layer: 'vehicle' });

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
            wheelbase: Number((L.frontAxleZ - (L.trackFrontZ + L.trackRearZ) * 0.5).toFixed(4))
        }
    });
}