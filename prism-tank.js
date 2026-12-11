// Asset: prism_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tracked sci-fi prism tank with articulated elevated turret, spinning focusing crystal core, and recessed commander hatch.
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-root kinematic tree under chassis_pivot.

export const meta = {
    id: 'prism_tank',
    name: 'Prism Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'energy_weapon'],
    sceneTags: ['vehicle', 'tank', 'prism', 'military', 'scifi', 'tracked', 'heavy_tactical_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_cobalt', options: ['allied_cobalt', 'desert_prism', 'obsidian_ion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.10, min: 3.70, max: 4.50, step: 0.20 },
        hasSideSkirts: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Prism', values: { colorway: 'allied_cobalt', accentColor: '', hullLength: 4.10, hasSideSkirts: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon', values: { colorway: 'desert_prism', accentColor: '', hullLength: 3.70, hasSideSkirts: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Siege Open', values: { colorway: 'allied_cobalt', accentColor: '', hullLength: 4.50, hasSideSkirts: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Obsidian Overcharge', values: { colorway: 'obsidian_ion', accentColor: '#00E5FF', hullLength: 4.10, hasSideSkirts: true, openAmount: 0.4, nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: 'Stripped Dune', values: { colorway: 'desert_prism', accentColor: '#FF9E2C', hullLength: 4.30, hasSideSkirts: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tesla_coil_turret', 'armored_apc_carrier', 'mobile_radar_truck', 'field_command_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildTrackAssembly, buildElevatedTurret,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_cobalt', 'desert_prism', 'obsidian_ion'], 'allied_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.70, 4.50, 4.10);
    const hasSideSkirts = options.hasSideSkirts !== undefined ? Boolean(options.hasSideSkirts) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasSideSkirts, openAmount, nightMode, scale: S });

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
        allied_cobalt: { body: '#2F6FD6', secondary: '#E5EDF5', trim: '#252B36', brass: '#D4A24C', core: '#00E5FF', decalBg: '#1D4A94' },
        desert_prism: { body: '#C4A472', secondary: '#6D5C46', trim: '#2E2A25', brass: '#C89B45', core: '#FF9E2C', decalBg: '#7A6340' },
        obsidian_ion: { body: '#2D3440', secondary: '#556070', trim: '#191D24', brass: '#9AA8B8', core: '#00E5FF', decalBg: '#1E242E' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_cobalt;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        hullHalfL: hullLength * 0.5 * S,
        hullW: 1.56 * S,
        hullBotY: 0.34 * S,
        hullTopY: 1.06 * S,
        rTrackWheel: 0.32 * S,
        rRoadWheel: 0.27 * S,
        beltW: 0.48 * S,
        beltThick: 0.055 * S,
        trackCenterY: 0.375 * S,
        trackX: 1.02 * S,
        zTrackFront: (hullLength * 0.5 - 0.38) * S,
        zTrackRear: (-hullLength * 0.5 + 0.38) * S,
        turretZ: -0.14 * S,
        rPrism: 0.16 * S,
        rRing: 0.21 * S,
        hasSideSkirts
    });

    const matBody = makeMat('mat_tank_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.38, metalness: 0.16,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSecondary = makeMat('mat_tank_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.46, metalness: 0.12,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: '#B4C0CC', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrackBelt = makeMat('mat_track_belt', 'secondary_trim', {
        color: '#1E222A', roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_track_pad', 'metal_hardware', {
        color: '#3F4754', roughness: 0.46, metalness: 0.50, hdrMetalness: 0.80
    });
    const matWheelHub = makeMat('mat_wheel_hub', 'metal_hardware', {
        color: '#5A6370', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matWheelRubber = makeMat('mat_wheel_rubber', 'secondary_trim', {
        color: '#20242C', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matPrismGlass = makeMat('mat_prism_glass', 'glass_clear', {
        color: '#9AE2FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matPrismCore = makeMat('mat_prism_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.06,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.36,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.40 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });

    const matDecalTurret = makeCanvasDecal('mat_decal_prism_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(86, 48);
        ctx.lineTo(132, h - 54);
        ctx.lineTo(40, h - 54);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRISM-07', 158, h * 0.42, w - 188);
        ctx.fillStyle = '#D4E4F7';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('OPTICAL DIVISION', 160, h * 0.72, w - 190);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.05, alphaTest: 0.2 });

    const matDecalGlacis = makeCanvasDecal('mat_decal_prism_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.decalBg;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - w * 0.26);
        ctx.lineTo(cx + w * 0.24, cy + w * 0.18);
        ctx.lineTo(cx - w * 0.24, cy + w * 0.18);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', cx, cy + w * 0.06, w * 0.34);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.05, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_cobalt;
        const cx = rHex(applied.accentColor, p.core);
        if (matByName.mat_tank_body) matByName.mat_tank_body.color.set(p.body);
        if (matByName.mat_tank_secondary) matByName.mat_tank_secondary.color.set(p.secondary);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
        if (matByName.mat_prism_core) {
            matByName.mat_prism_core.color.set(cx);
            setDayEmissive(matByName.mat_prism_core, cx, 0.36);
            setNightEmissive(matByName.mat_prism_core, cx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Primary sloped armored tank hull (axis: 'x' maps 2D u -> +Z, v -> +Y)
    const hullProfile2D = [
        [-L.hullHalfL + 0.18 * S, L.hullBotY],
        [L.hullHalfL - 0.36 * S, L.hullBotY],
        [L.hullHalfL, L.hullBotY + 0.28 * S],
        [L.hullHalfL - 0.56 * S, L.hullTopY],
        [-L.hullHalfL + 0.22 * S, L.hullTopY],
        [-L.hullHalfL, L.hullTopY - 0.22 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile2D, L.hullW, 0.045 * S, {
        axis: 'x', cornerRadius: 0.05 * S, bevelSegments: 2
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matBody));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Upper glacis armor plate & recessed driver armored viewport
    const glacisPlate = makeMesh('front_glacis_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.78, 0.07 * S, 0.62 * S, 0.015 * S, 2, 2.4)), matSecondary);
    glacisPlate.position.set(0, L.hullTopY - 0.16 * S, L.hullHalfL - 0.34 * S);
    glacisPlate.rotation.x = 0.54;
    chassisPivot.add(glacisPlate);

    mountSurfaceDecal('glacis_unit_emblem', glacisPlate, matDecalGlacis, [0.34 * S, 0.34 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: glacisPlate
    });

    const driverVisor = makeMesh('driver_viewport_hood', makeRecessedPanel(0.46 * S, 0.16 * S, 0.14 * S, 0.028 * S, 0.05 * S, 0.008 * S), matTrim);
    driverVisor.position.set(0, L.hullTopY + 0.05 * S, L.hullHalfL - 0.76 * S);
    const driverSlit = makeMesh('driver_viewport_glass', makeRoundedBox(0.36 * S, 0.06 * S, 0.03 * S, 0.008 * S, 1, 2.4), matPrismCore, false);
    driverSlit.position.set(0, L.hullTopY + 0.05 * S, L.hullHalfL - 0.71 * S);
    chassisPivot.add(driverVisor, driverSlit);

    // Front headlights, tow shackles, and rear engine deck grilles + taillights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlPod = makeMesh(`headlight_pod_${tag}`, makeRecessedPanel(0.24 * S, 0.14 * S, 0.14 * S, 0.022 * S, 0.04 * S, 0.008 * S), matTrim);
        hlPod.position.set(sgn * (L.hullW * 0.42), L.hullTopY - 0.18 * S, L.hullHalfL - 0.14 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.075 * S, 0.03 * S, 0.008 * S, 1, 2.4), matPrismCore, false);
        hlLens.position.set(sgn * (L.hullW * 0.42), L.hullTopY - 0.18 * S, L.hullHalfL - 0.08 * S);

        const towHook = makeMesh(`front_tow_hook_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.18 * S, 0.02 * S, 2, 2.3)), matSteel);
        towHook.position.set(sgn * (L.hullW * 0.34), L.hullBotY + 0.18 * S, L.hullHalfL - 0.06 * S);

        const rearVent = makeMesh(`rear_engine_grille_${tag}`, makeRecessedPanel(0.48 * S, 0.08 * S, 0.68 * S, 0.03 * S, 0.045 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        rearVent.position.set(sgn * 0.38 * S, L.hullTopY + 0.022 * S, -L.hullHalfL + 0.66 * S);

        const exhaustHood = makeMesh(`rear_exhaust_hood_${tag}`, makeRecessedPanel(0.32 * S, 0.22 * S, 0.12 * S, 0.025 * S, 0.045 * S, 0.008 * S), matTrim);
        exhaustHood.rotation.y = Math.PI;
        exhaustHood.position.set(sgn * 0.44 * S, L.hullTopY - 0.28 * S, -L.hullHalfL + 0.02 * S);

        const tailLight = makeMesh(`rear_taillight_${tag}`, makeRoundedBox(0.18 * S, 0.065 * S, 0.035 * S, 0.008 * S, 1, 2.5), matTailLight, false);
        tailLight.position.set(sgn * (L.hullW * 0.42), L.hullTopY - 0.12 * S, -L.hullHalfL + 0.04 * S);

        chassisPivot.add(hlPod, hlLens, towHook, rearVent, exhaustHood, tailLight);
    }

    // Asymmetric low-profile rear-left spare power cell rack (strictly below turret bustle overhang)
    const spareCellGeo = makeLatheProfile([
        [0, -0.22 * S], [0.075 * S, -0.22 * S], [0.09 * S, -0.18 * S],
        [0.09 * S, 0.18 * S], [0.075 * S, 0.22 * S], [0, 0.22 * S]
    ], 12);
    spareCellGeo.rotateX(Math.PI * 0.5);
    const spareCell = makeMesh('rear_spare_capacitor_l', spareCellGeo, matBrass);
    spareCell.position.set(0.62 * S, L.hullTopY - 0.10 * S, -L.hullHalfL - 0.02 * S);
    const spareClamp = makeMesh('rear_spare_clamp_l', makeRoundedBox(0.24 * S, 0.14 * S, 0.14 * S, 0.015 * S, 2, 2.4), matTrim);
    spareClamp.position.set(0.62 * S, L.hullTopY - 0.10 * S, -L.hullHalfL + 0.08 * S);
    chassisPivot.add(spareCell, spareClamp);
    spareCellGeo.dispose();

    // Twin heavy armored track assemblies, road wheels, axles, mudguards, and optional side skirts
    const roadWheelGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rRoadWheel * 0.72, -0.18 * S], [L.rRoadWheel, -0.14 * S],
        [L.rRoadWheel, 0.14 * S], [L.rRoadWheel * 0.72, 0.18 * S], [0, 0.18 * S]
    ], 14);
    roadWheelGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, -0.21 * S], [L.rRoadWheel * 0.42, -0.21 * S], [L.rRoadWheel * 0.48, -0.16 * S],
        [L.rRoadWheel * 0.48, 0.16 * S], [L.rRoadWheel * 0.42, 0.21 * S], [0, 0.21 * S]
    ], 10);
    hubCapGeo.rotateZ(Math.PI * 0.5);

    const wheelStations = [
        ['f', L.zTrackFront],
        ['m1', L.zTrackFront * 0.34],
        ['m2', L.zTrackRear * 0.34],
        ['r', L.zTrackRear]
    ];

    for (const [wTag, zPos] of wheelStations) {
        makeStrutBetween(`tank_axle_${wTag}`, [-L.trackX, L.trackCenterY, zPos], [L.trackX, L.trackCenterY, zPos], 0.065 * S, matTrim, { parent: chassisPivot });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackAsm = buildTrackAssembly(
            `track_assembly_${side}`, chassisPivot,
            L.zTrackFront, L.zTrackRear, L.trackCenterY, L.rTrackWheel,
            L.beltW, L.beltThick, 12, matTrackBelt, matTrackPad
        );
        trackAsm.position.x = sgn * L.trackX;

        for (const [wTag, zPos] of wheelStations) {
            const wPivot = mountPivotAtLocal(`wheel_${wTag}${side}_pivot`, chassisPivot, [sgn * L.trackX, L.trackCenterY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            wPivot.add(
                makeMesh(`road_wheel_tire_${wTag}${side}`, roadWheelGeo, matWheelRubber),
                makeMesh(`road_wheel_hub_${wTag}${side}`, hubCapGeo, matWheelHub)
            );
        }

        // Upper track sponson fender
        const fender = makeMesh(`track_fender_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.beltW + 0.10 * S, 0.12 * S, L.hullLen - 0.12 * S, 0.025 * S, 2, 2.4)), matBody);
        fender.position.set(sgn * L.trackX, L.trackCenterY + L.rTrackWheel + L.beltThick + 0.04 * S, 0);
        chassisPivot.add(fender);

        // Front & rear angled mudflaps
        const flapF = makeMesh(`mudflap_front_${side}`, makeRoundedBox(L.beltW + 0.08 * S, 0.24 * S, 0.06 * S, 0.012 * S, 2, 2.4), matTrim);
        flapF.position.set(sgn * L.trackX, L.trackCenterY + 0.22 * S, L.hullHalfL - 0.04 * S);
        flapF.rotation.x = -0.42;
        const flapR = makeMesh(`mudflap_rear_${side}`, makeRoundedBox(L.beltW + 0.08 * S, 0.24 * S, 0.06 * S, 0.012 * S, 2, 2.4), matTrim);
        flapR.position.set(sgn * L.trackX, L.trackCenterY + 0.22 * S, -L.hullHalfL + 0.04 * S);
        flapR.rotation.x = 0.38;
        chassisPivot.add(flapF, flapR);

        // Structure knob: heavy sloped reactive side armor skirts
        if (hasSideSkirts) {
            const skirt = makeMesh(`side_armor_skirt_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.42 * S, L.hullLen - 0.36 * S, 0.02 * S, 2, 2.4)), matSecondary);
            skirt.position.set(sgn * (L.trackX + L.beltW * 0.5 + 0.045 * S), L.trackCenterY + 0.16 * S, 0);
            skirt.rotation.z = sgn * -0.10;
            chassisPivot.add(skirt);

            for (const [bIdx, bZ] of [-1.15 * S, 0, 1.15 * S].entries()) {
                const bracket = makeMesh(`skirt_bracket_${side}_${bIdx}`, makeRoundedBox(0.14 * S, 0.10 * S, 0.16 * S, 0.015 * S, 2, 2.3), matSteel);
                bracket.position.set(sgn * (L.trackX + L.beltW * 0.5 + 0.01 * S), L.trackCenterY + 0.34 * S, bZ);
                chassisPivot.add(bracket);
            }
        }
    }
    roadWheelGeo.dispose();
    hubCapGeo.dispose();

    // Elevated Turret Pedestal + Twin Trunnion Cradle (turret_pivot -> barrel_pitch_pivot -> recoil_pivot)
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.hullTopY,
        turretZ: L.turretZ,
        driverSeatTopY: L.hullTopY,
        cockpitRoofY: L.hullTopY,
        driverSeatZ: L.hullHalfL * 0.45,
        barrelOffsetZ: 0.24 * S,
        trunnionHeight: 0.34 * S,
        cradleHalfW: 0.34 * S,
        recoilStroke: 0.18 * S,
        maxDepressDeg: 10
    }, { frame: matTrim, trim: matSteel, armor: matBody });

    const turretYaw = markNamedPart(turret.turretYaw);
    const barrelPitch = markNamedPart(turret.barrelPitch);
    const recoilPivot = markNamedPart(turret.recoilPivot);

    // Sculpted Armored Turret Hull & Rear Power Bustle on turretYaw
    const turretShell = markNamedPart(makeMesh('turret_armor_shell', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.52 * S, 1.56 * S, 0.09 * S, 2, 2.4, 0.88)), matBody));
    turretShell.position.set(0, 0.24 * S, -0.34 * S);
    turretYaw.add(turretShell);

    // Side turret cheek armor plates with 512px tactical decals
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.36 * S, 1.12 * S, 0.025 * S, 2, 2.4)), matSecondary);
        cheek.position.set(sgn * 0.69 * S, 0.22 * S, -0.32 * S);
        turretYaw.add(cheek);

        mountSurfaceDecal(`turret_unit_decal_${tag}`, cheek, matDecalTurret, [0.76 * S, 0.28 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: cheek
        });
    }

    // Twin Rear High-Voltage Prism Capacitor Banks on turret bustle
    const capGeo = makeLatheProfile([
        [0, -0.34 * S], [0.14 * S, -0.34 * S], [0.16 * S, -0.28 * S],
        [0.16 * S, 0.28 * S], [0.14 * S, 0.34 * S], [0, 0.34 * S]
    ], 14);
    capGeo.rotateX(Math.PI * 0.5);
    const capRingGeo = new THREE.TorusGeometry(0.168 * S, 0.022 * S, 8, 16);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const capTank = makeMesh(`turret_capacitor_${tag}`, capGeo, matBrass);
        capTank.position.set(sgn * 0.42 * S, 0.28 * S, -1.24 * S);
        const capCoil = makeMesh(`turret_capacitor_coil_${tag}`, capRingGeo, matPrismCore, false);
        capCoil.position.set(sgn * 0.42 * S, 0.28 * S, -1.24 * S);
        turretYaw.add(capTank, capCoil);
        makeStrutBetween(`capacitor_conduit_${tag}`, [sgn * 0.42 * S, 0.28 * S, -0.96 * S], [sgn * 0.36 * S, 0.28 * S, -0.58 * S], 0.036 * S, matSteel, { parent: turretYaw });
    }
    capGeo.dispose();
    capRingGeo.dispose();

    // Asymmetric Turret Details: Right-side comms whip mast & Left-side optical rangefinder pod
    const mastBase = makeMesh('turret_antenna_base_r', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.02 * S, 2, 2.4)), matTrim);
    mastBase.position.set(-0.52 * S, 0.54 * S, -0.82 * S);
    turretYaw.add(mastBase);
    makeStrutBetween('turret_comms_mast_r', [-0.52 * S, 0.58 * S, -0.82 * S], [-0.55 * S, 1.54 * S, -0.92 * S], [0.022 * S, 0.008 * S], matSteel, { parent: turretYaw });
    const mastTip = makeMesh('turret_comms_beacon_r', makeRoundedBox(0.045 * S, 0.06 * S, 0.045 * S, 0.015 * S, 1, 2.4), matPrismCore, false);
    mastTip.position.set(-0.55 * S, 1.54 * S, -0.92 * S);
    turretYaw.add(mastTip);

    const opticPod = makeMesh('turret_rangefinder_l', makeRecessedPanel(0.24 * S, 0.20 * S, 0.30 * S, 0.028 * S, 0.05 * S, 0.008 * S), matTrim);
    opticPod.position.set(0.46 * S, 0.56 * S, -0.02 * S);
    const opticLens = makeMesh('turret_rangefinder_lens_l', makeRoundedBox(0.14 * S, 0.10 * S, 0.03 * S, 0.01 * S, 1, 2.4), matPrismCore, false);
    opticLens.position.set(0.46 * S, 0.56 * S, 0.11 * S);
    turretYaw.add(opticPod, opticLens);

    // Recessed Commander Hatch on turret roof (articulated via openAmount -> hatch_offset)
    const hatchFrame = makeMesh('turret_hatch_recess', makeRecessedPanel(0.56 * S, 0.12 * S, 0.56 * S, 0.05 * S, 0.075 * S, 0.01 * S, { upAxis: '+y' }), matTrim);
    hatchFrame.position.set(0.08 * S, 0.51 * S, -0.58 * S);
    turretYaw.add(hatchFrame);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretYaw, [0.08 * S, 0.56 * S, -0.84 * S], {
        role: 'hatch_lid', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', [-openAmount * 1.35, 0, 0]);
    const hatchLid = makeMesh('turret_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.065 * S, 0.48 * S, 0.02 * S, 2, 2.4)), matSecondary);
    hatchLid.position.set(0, 0.025 * S, 0.26 * S);
    const hatchHandle = makeMesh('turret_hatch_handle', makeRoundedBox(0.18 * S, 0.04 * S, 0.04 * S, 0.01 * S, 1, 2.4), matSteel);
    hatchHandle.position.set(0, 0.072 * S, 0.40 * S);
    hatchOffset.add(hatchLid, hatchHandle);

    // Prism Cannon Breech (fits cleanly inside buildElevatedTurret twin trunnion cheeks)
    const breechW = Math.min(0.56 * S, turret.cradleInnerHalfW * 1.82);
    const breechMesh = markNamedPart(makeMesh('prism_breech_block', bakeConvexEdgeHighlight(makeRoundedBox(breechW, 0.34 * S, 0.62 * S, 0.04 * S, 2, 2.4)), matTrim));
    breechMesh.position.set(0, 0, 0.06 * S);
    barrelPitch.add(breechMesh);

    // Recoil & Optical Collimator Assembly (prismatic_slide offset via makeOffsetGroup)
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', [0, 0, 0], [0, 0, -openAmount * 0.12 * S]);

    const emitterBaseGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.24 * S, 0.08 * S], [0.20 * S, 0.24 * S], [0, 0.24 * S]
    ], 14);
    emitterBaseGeo.rotateX(Math.PI * 0.5);
    const emitterBase = makeMesh('prism_emitter_collar', emitterBaseGeo, matSteel);
    emitterBase.position.set(0, 0, 0.24 * S);
    recoilOffset.add(emitterBase);
    emitterBaseGeo.dispose();

    // Four structural optical rails framing the exposed crystal prism chamber
    for (const [rIdx, [rx, ry]] of [[0, 0.19 * S], [0, -0.19 * S], [0.19 * S, 0], [-0.19 * S, 0]].entries()) {
        makeStrutBetween(`prism_rail_${rIdx}`, [rx, ry, 0.34 * S], [rx * 0.88, ry * 0.88, 1.72 * S], 0.028 * S, matSteel, { parent: recoilOffset });
    }

    // Core Pivot: Spinning Faceted Optical Focusing Prism Crystal
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', recoilOffset, [0, 0, 0.78 * S], {
        role: 'energy_core', axes: ['z'], idleMotion: { spinRpm: 22, spinAxis: 'z' }
    }));
    const prismOuterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rPrism, 0)));
    prismOuterGeo.scale(1.0, 1.0, 2.15);
    const prismOuter = markNamedPart(makeMesh('prism_crystal_shell', prismOuterGeo, matPrismGlass, false));

    const prismInnerGeo = makeFaceted(new THREE.OctahedronGeometry(L.rPrism * 0.62, 0));
    prismInnerGeo.scale(1.0, 1.0, 1.95);
    const prismInner = markNamedPart(makeMesh('prism_crystal_core', prismInnerGeo, matPrismCore, false));
    corePivot.add(prismOuter, prismInner);
    prismOuterGeo.dispose();
    prismInnerGeo.dispose();

    // Three Concentric Magnetic Focusing Rings along the Emitter Barrel
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.026 * S, 8, 18);
    const glowRingGeo = new THREE.TorusGeometry(L.rRing * 0.86, 0.012 * S, 6, 16);
    for (const [idx, zOff] of [0.48 * S, 1.08 * S, 1.48 * S].entries()) {
        const ringScale = 1.0 - idx * 0.08;
        const ring = makeMesh(`collimator_ring_${idx}`, ringGeo, matBrass);
        ring.position.set(0, 0, zOff);
        ring.scale.set(ringScale, ringScale, 1);
        const glowRing = makeMesh(`collimator_glow_${idx}`, glowRingGeo, matPrismCore, false);
        glowRing.position.set(0, 0, zOff);
        glowRing.scale.set(ringScale, ringScale, 1);
        recoilOffset.add(ring, glowRing);
    }
    ringGeo.dispose();
    glowRingGeo.dispose();

    // Front Optical Muzzle Shroud & Focusing Lens
    const muzzleGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.19 * S, 0.10 * S], [0.22 * S, 0.24 * S],
        [0.16 * S, 0.24 * S], [0.12 * S, 0.06 * S], [0, 0.06 * S]
    ], 12);
    muzzleGeo.rotateX(Math.PI * 0.5);
    const muzzleShroud = markNamedPart(makeMesh('prism_muzzle_shroud', muzzleGeo, matBody));
    muzzleShroud.position.set(0, 0, 1.66 * S);
    const muzzleLens = makeMesh('prism_muzzle_lens', makeRoundedBox(0.18 * S, 0.18 * S, 0.05 * S, 0.06 * S, 2, 2.6), matPrismCore, false);
    muzzleLens.position.set(0, 0, 1.76 * S);
    recoilOffset.add(muzzleShroud, muzzleLens);
    muzzleGeo.dispose();

    // Standard Hardware Interface Sockets
    addSocket('driver_seat', chassisPivot, [0, L.hullBotY + 0.34 * S, L.hullHalfL * 0.35], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilOffset, [0, 0, 1.92 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretYaw, [0.46 * S, 0.68 * S, -0.02 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    // Analytical Physics Colliders
    addAutoCollider(chassisPivot, { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretYaw, { name: 'col_tank_turret', type: 'box', parentNode: turretYaw, layer: 'vehicle' });
    addAutoCollider(barrelPitch, { name: 'col_prism_barrel', type: 'box', parentNode: barrelPitch, layer: 'vehicle' });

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
            wheelRadius: Number(L.rTrackWheel.toFixed(4)),
            wheelbase: Number((L.zTrackFront - L.zTrackRear).toFixed(4))
        }
    });
}