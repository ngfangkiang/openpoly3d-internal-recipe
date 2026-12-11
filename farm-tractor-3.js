// Asset: farm_tractor | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: #16A Hero Vehicle (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Features: Asymmetric tractor wheels, glazed ROPS cab with openable doors, side exhaust stack, 3-point hitch & articulated front loader.

export const meta = {
    id: 'farm_tractor',
    name: 'Farm Tractor',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_loader'],
    sceneTags: ['vehicle', 'tractor', 'farm', 'agriculture', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harvest_green', options: ['harvest_green', 'crimson_classic', 'sunset_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbaseLength: { type: 'number', group: 'proportion', default: 2.30, min: 2.05, max: 2.55, step: 0.10 },
        hasFrontLoader: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harvest Loader', values: { colorway: 'harvest_green', accentColor: '', wheelbaseLength: 2.30, hasFrontLoader: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Classic', values: { colorway: 'crimson_classic', accentColor: '', wheelbaseLength: 2.05, hasFrontLoader: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Field Open', values: { colorway: 'harvest_green', accentColor: '', wheelbaseLength: 2.55, hasFrontLoader: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Harvest', values: { colorway: 'sunset_amber', accentColor: '#FF9E2C', wheelbaseLength: 2.30, hasFrontLoader: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Loader Active', values: { colorway: 'crimson_classic', accentColor: '#FF9E2C', wheelbaseLength: 2.40, hasFrontLoader: true, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harvest_grain_trailer', 'farm_barn_silo', 'farmer_overalls_worker', 'hay_bale_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harvest_green', 'crimson_classic', 'sunset_amber'], 'harvest_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseLength = clamp(options.wheelbaseLength, 2.05, 2.55, 2.30);
    const hasFrontLoader = options.hasFrontLoader !== undefined ? Boolean(options.hasFrontLoader) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbaseLength, hasFrontLoader, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harvest_green: { body: '#2E7D32', stripe: '#F4C430', rim: '#F2C12E', trim: '#2B3038', loader: '#26692A', beacon: '#FF9E2C' },
        crimson_classic: { body: '#C62828', stripe: '#FFF4DC', rim: '#E8DFC8', trim: '#252930', loader: '#A82020', beacon: '#FF9E2C' },
        sunset_amber: { body: '#D97719', stripe: '#22262E', rim: '#D8DEE6', trim: '#252A32', loader: '#B86212', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.harvest_green;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const rearAxleZ = -0.68 * S;
    const frontAxleZ = rearAxleZ + wheelbaseLength * S;
    const L = strictLayout({
        S,
        rRearWheel: 0.72 * S,
        rearTireW: 0.44 * S,
        rFrontWheel: 0.44 * S,
        frontTireW: 0.28 * S,
        rearAxleZ,
        frontAxleZ,
        rearTrackHalfW: 0.88 * S,
        frontTrackHalfW: 0.78 * S,
        frameY: 0.56 * S,
        frameH: 0.34 * S,
        frameW: 0.66 * S,
        hoodW: 0.86 * S,
        hoodTopY: 1.48 * S,
        hoodBotY: 0.82 * S,
        hoodRearZ: 0.62 * S,
        hoodFrontZ: frontAxleZ + 0.36 * S,
        cabFloorY: 1.00 * S,
        beltlineY: 1.38 * S,
        roofY: 2.34 * S,
        cabHalfW: 0.60 * S,
        roofHalfW: 0.54 * S,
        cabFrontZ: 0.62 * S,
        cabRearZ: -0.78 * S,
        doorFrontZ: 0.58 * S,
        doorRearZ: 0.04 * S,
        loaderX: 0.58 * S,
        loaderTowerZ: 0.84 * S,
        boomPivotY: 1.50 * S,
        boomPivotZ: 0.82 * S,
        hasFrontLoader
    });

    const matBody = makeMat('mat_tractor_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.26, metalness: 0.16, hdrClearcoat: 0.76
    });
    const matLoader = makeMat('mat_tractor_loader', 'primary_surface', {
        color: pal.loader, roughness: 0.34, metalness: 0.20, hdrClearcoat: 0.45
    });
    const matTrim = makeMat('mat_tractor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTire = makeMat('mat_tractor_tire', 'secondary_trim', {
        color: '#20242A', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_tractor_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.30, metalness: 0.38, hdrMetalness: 0.76, aoAxis: 'radial_x'
    });
    const matHub = makeMat('mat_tractor_hub', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_tractor_steel', 'metal_hardware', {
        color: '#C2CCD6', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSeat = makeMat('mat_tractor_seat', 'cloth_accent', {
        color: '#2B2F36', roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_tractor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tractor_headlight', 'emissive_core', {
        color: '#FFF4D6', roughness: 0.12, metalness: 0.06,
        emissive: '#FFF4D6', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF4D6', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_tractor_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tractor_taillight', 'emissive_core', {
        color: '#FF3038', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3038', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF3038', dayEmissiveIntensity: 0.25, nightEmissive: '#FF3038', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matLivery = makeCanvasDecal('mat_tractor_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.16, w, h * 0.68);
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(0, h * 0.22, w, h * 0.08);
        ctx.fillRect(0, h * 0.70, w, h * 0.08);
        ctx.fillStyle = '#1B1F26';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AG-750 TURBO', w * 0.5, h * 0.50, w * 0.86);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.08 });

    const matDash = makeCanvasDecal('mat_tractor_dash', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        const centers = [w * 0.28, w * 0.72];
        for (const cx of centers) {
            ctx.beginPath();
            ctx.arc(cx, h * 0.52, h * 0.34, 0, Math.PI * 2);
            ctx.fillStyle = '#0D1015';
            ctx.fill();
            ctx.lineWidth = 4;
            ctx.strokeStyle = '#9BA6B2';
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cx, h * 0.52);
            ctx.lineTo(cx + h * 0.22, h * 0.34);
            ctx.strokeStyle = '#FF5252';
            ctx.lineWidth = 5;
            ctx.stroke();
        }
        ctx.fillStyle = '#4ADE80';
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('2100 RPM', w * 0.5, h * 0.18, w * 0.42);
    }, { width: 256, height: 128, transparent: false, roughness: 0.22, dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.15, nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.9 });

    const matSmv = makeCanvasDecal('mat_tractor_smv', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.08);
        ctx.lineTo(w * 0.92, h * 0.88);
        ctx.lineTo(w * 0.08, h * 0.88);
        ctx.closePath();
        ctx.fillStyle = '#D92D20';
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.26);
        ctx.lineTo(w * 0.78, h * 0.78);
        ctx.lineTo(w * 0.22, h * 0.78);
        ctx.closePath();
        ctx.fillStyle = '#FF7A00';
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harvest_green;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_tractor_body) matByName.mat_tractor_body.color.set(p.body);
        if (matByName.mat_tractor_loader) matByName.mat_tractor_loader.color.set(p.loader);
        if (matByName.mat_tractor_rim) matByName.mat_tractor_rim.color.set(p.rim);
        if (matByName.mat_tractor_beacon) {
            matByName.mat_tractor_beacon.color.set(bx);
            setDayEmissive(matByName.mat_tractor_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_tractor_beacon, bx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const frameLen = L.hoodFrontZ - L.cabRearZ + 0.16 * S;
    const frameCenterZ = (L.hoodFrontZ + L.cabRearZ) * 0.5;
    const mainFrame = markNamedPart(makeMesh(
        'tractor_chassis_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.frameH, frameLen, 0.045 * S, 2, 2.4)),
        matTrim
    ));
    mainFrame.position.set(0, L.frameY + L.frameH * 0.5, frameCenterZ);
    chassisPivot.add(mainFrame);

    const diffHousing = makeMesh(
        'rear_diff_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.48 * S, 0.62 * S, 0.06 * S, 2, 2.4)),
        matTrim
    );
    diffHousing.position.set(0, L.rRearWheel, L.rearAxleZ);
    chassisPivot.add(diffHousing);

    const cabFloorTub = makeMesh(
        'cab_floor_tub',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.96, 0.38 * S, L.cabFrontZ - L.cabRearZ, 0.04 * S, 2, 2.5)),
        matTrim
    );
    cabFloorTub.position.set(0, L.cabFloorY + 0.19 * S, (L.cabFrontZ + L.cabRearZ) * 0.5);
    chassisPivot.add(cabFloorTub);

    const hoodLen = L.hoodFrontZ - L.hoodRearZ;
    const hoodH = L.hoodTopY - L.hoodBotY;
    const hoodMain = markNamedPart(makeMesh(
        'engine_hood_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, hoodH, hoodLen, 0.11 * S, { segments: 3, smoothness: 2.4, taper: 0.90, taperAnchor: 'bottom' })),
        matBody
    ));
    hoodMain.position.set(0, L.hoodBotY + hoodH * 0.5, (L.hoodFrontZ + L.hoodRearZ) * 0.5);
    chassisPivot.add(hoodMain);

    const engineBlock = makeMesh(
        'engine_block_lower',
        makeRoundedBox(L.hoodW * 0.78, 0.34 * S, hoodLen * 0.82, 0.03 * S, 2, 2.4),
        matTrim
    );
    engineBlock.position.set(0, L.hoodBotY - 0.04 * S, (L.hoodFrontZ + L.hoodRearZ) * 0.5);
    chassisPivot.add(engineBlock);

    const frontGrille = makeMesh(
        'front_radiator_grille',
        makeRecessedPanel(L.hoodW * 0.74, hoodH * 0.66, 0.08 * S, 0.032 * S, 0.04 * S, 0.008 * S),
        matTrim
    );
    frontGrille.position.set(0, L.hoodBotY + hoodH * 0.48, L.hoodFrontZ - 0.015 * S);
    chassisPivot.add(frontGrille);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.hoodW * 0.64, 0.022 * S, 0.025 * S, 0.006 * S, 1, 2.6), matSteel);
        slat.position.set(0, L.hoodBotY + hoodH * (0.28 + i * 0.13), L.hoodFrontZ + 0.015 * S);
        chassisPivot.add(slat);
    }

    const frontBumper = makeMesh(
        'front_ballast_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.92, 0.24 * S, 0.26 * S, 0.03 * S, 2, 2.4)),
        matTrim
    );
    frontBumper.position.set(0, L.frameY + 0.14 * S, L.hoodFrontZ + 0.10 * S);
    chassisPivot.add(frontBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(
            `hood_side_louver_${tag}`,
            makeRecessedPanel(0.045 * S, 0.22 * S, hoodLen * 0.56, 0.022 * S, 0.022 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        louver.position.set(sgn * (L.hoodW * 0.47), L.hoodBotY + hoodH * 0.34, (L.hoodFrontZ + L.hoodRearZ) * 0.5 + 0.04 * S);
        chassisPivot.add(louver);

        mountSurfaceDecal(`decal_hood_${tag}`, hoodMain, matLivery, [hoodLen * 0.64, 0.14 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.0045 * S,
            offsetUV: [0, 0.13 * S],
            conformToSurface: 'auto',
            parent: chassisPivot
        });

        const hlHousing = makeMesh(`headlight_pod_${tag}`, makeRoundedBox(0.16 * S, 0.12 * S, 0.12 * S, 0.022 * S, 2, 2.5), matTrim);
        hlHousing.position.set(sgn * (L.hoodW * 0.36), L.hoodBotY + hoodH * 0.22, L.hoodFrontZ + 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.08 * S, 0.03 * S, 0.012 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * (L.hoodW * 0.36), L.hoodBotY + hoodH * 0.22, L.hoodFrontZ + 0.064 * S);
        chassisPivot.add(hlHousing, hlLens);
    }

    const exhaustPath = [
        [-L.hoodW * 0.42, L.hoodBotY + 0.28 * S, L.hoodRearZ + 0.22 * S],
        [-L.hoodW * 0.58, L.hoodBotY + 0.40 * S, L.hoodRearZ + 0.16 * S],
        [-L.cabHalfW - 0.09 * S, L.beltlineY + 0.12 * S, L.cabFrontZ + 0.08 * S],
        [-L.cabHalfW - 0.09 * S, L.roofY + 0.18 * S, L.cabFrontZ + 0.08 * S],
        [-L.cabHalfW - 0.16 * S, L.roofY + 0.30 * S, L.cabFrontZ + 0.02 * S]
    ];
    const exhaustPipe = markNamedPart(makeMesh(
        'diesel_exhaust_stack',
        makeTaperedTube(exhaustPath, [0.042 * S, 0.046 * S, 0.044 * S, 0.040 * S, 0.036 * S], lodSeg(14, 10), lodSeg(10, 8)),
        matSteel
    ));
    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0.02 * S], [0.076 * S, 0.08 * S], [0.076 * S, 0.44 * S], [0.068 * S, 0.50 * S], [0, 0.52 * S]
    ], lodSeg(12, 8));
    const mufflerMesh = makeMesh('exhaust_muffler_can', mufflerGeo, matTrim);
    mufflerMesh.position.set(-L.cabHalfW - 0.09 * S, L.beltlineY + 0.04 * S, L.cabFrontZ + 0.08 * S);
    mufflerGeo.dispose();
    chassisPivot.add(exhaustPipe, mufflerMesh);

    const fuelTank = markNamedPart(makeMesh(
        'saddle_fuel_tank_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.64 * S, 0.045 * S, 2, 2.4)),
        matTrim
    ));
    fuelTank.position.set(L.cabHalfW - 0.04 * S, L.frameY + 0.24 * S, L.doorRearZ + 0.26 * S);
    const fuelCapGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.04 * S], [0.038 * S, 0.05 * S], [0, 0.05 * S]], 10);
    const fuelCap = makeMesh('fuel_tank_cap', fuelCapGeo, matSteel);
    fuelCap.position.set(L.cabHalfW + 0.02 * S, L.frameY + 0.41 * S, L.doorRearZ + 0.44 * S);
    fuelCapGeo.dispose();
    chassisPivot.add(fuelTank, fuelCap);

    for (let st = 0; st < 2; st++) {
        const stepY = L.frameY + (0.04 + st * 0.22) * S;
        const stepPlate = makeMesh(`boarding_step_${st}`, makeRoundedBox(0.18 * S, 0.032 * S, 0.40 * S, 0.008 * S, 1, 2.5), matSteel);
        stepPlate.position.set(L.cabHalfW + 0.14 * S, stepY, L.doorRearZ + 0.28 * S);
        chassisPivot.add(stepPlate);
    }
    for (const dz of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(
            `step_hanger_${dz > 0 ? 'f' : 'r'}`,
            [L.cabHalfW + 0.06 * S, L.cabFloorY + 0.02 * S, L.doorRearZ + 0.28 * S + dz],
            [L.cabHalfW + 0.18 * S, L.frameY + 0.04 * S, L.doorRearZ + 0.28 * S + dz],
            0.018 * S, matTrim, { parent: chassisPivot }
        );
    }

    const gh = buildVehicleGreenhouse('tractor_cab_gh', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.cabHalfW,
        roofHalfW: L.roofHalfW,
        frontBotZ: L.cabFrontZ,
        frontTopZ: L.cabFrontZ - 0.12 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.08 * S,
        roofThick: 0.11 * S,
        pillarRadius: 0.040 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    const roofCanopyCap = markNamedPart(makeMesh(
        'cab_roof_overhang',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofHalfW * 2.18, 0.10 * S, (L.cabFrontZ - L.cabRearZ) + 0.18 * S, 0.038 * S, 2, 2.4)),
        matBody
    ));
    roofCanopyCap.position.set(0, L.roofY + 0.055 * S, (L.cabFrontZ + L.cabRearZ) * 0.5);
    chassisPivot.add(roofCanopyCap);

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.055 * S, 0.045 * S], [0, 0.045 * S]], 10);
    const beaconBase = makeMesh('roof_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(L.roofHalfW * 0.72, L.roofY + 0.10 * S, L.cabRearZ + 0.22 * S);
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.050 * S, 0], [0.048 * S, 0.085 * S], [0.032 * S, 0.115 * S], [0, 0.122 * S]], 12);
    const beaconDome = makeMesh('roof_beacon_dome', beaconDomeGeo, matBeacon, false);
    beaconDome.position.set(L.roofHalfW * 0.72, L.roofY + 0.14 * S, L.cabRearZ + 0.22 * S);
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();
    chassisPivot.add(beaconBase, beaconDome);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wlFront = makeMesh(`roof_worklight_f_${tag}`, makeRoundedBox(0.13 * S, 0.075 * S, 0.06 * S, 0.014 * S, 1, 2.5), matTrim);
        wlFront.position.set(sgn * (L.roofHalfW * 0.72), L.roofY + 0.055 * S, L.cabFrontZ + 0.08 * S);
        const wlFrontLens = makeMesh(`roof_worklight_flens_${tag}`, makeRoundedBox(0.10 * S, 0.05 * S, 0.02 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        wlFrontLens.position.set(sgn * (L.roofHalfW * 0.72), L.roofY + 0.055 * S, L.cabFrontZ + 0.11 * S);
        const wlRear = makeMesh(`roof_worklight_r_${tag}`, makeRoundedBox(0.12 * S, 0.07 * S, 0.055 * S, 0.012 * S, 1, 2.5), matTrim);
        wlRear.position.set(sgn * (L.roofHalfW * 0.70), L.roofY + 0.055 * S, L.cabRearZ - 0.08 * S);
        const wlRearLens = makeMesh(`roof_worklight_rlens_${tag}`, makeRoundedBox(0.095 * S, 0.045 * S, 0.02 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        wlRearLens.position.set(sgn * (L.roofHalfW * 0.70), L.roofY + 0.055 * S, L.cabRearZ - 0.108 * S);
        chassisPivot.add(wlFront, wlFrontLens, wlRear, wlRearLens);
    }

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.cabFloorY + 0.04 * S,
            beltlineY: L.beltlineY,
            bodyHalfW: L.cabHalfW + 0.02 * S,
            openAmount,
            maxOpenDeg: 58
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matTrim, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const seatPedestal = makeMesh('driver_seat_pedestal', makeRoundedBox(0.28 * S, 0.24 * S, 0.28 * S, 0.025 * S, 2, 2.4), matTrim);
    seatPedestal.position.set(0, L.cabFloorY + 0.14 * S, -0.26 * S);
    const seatCushion = makeMesh('driver_seat_cushion', makeRoundedBox(0.46 * S, 0.12 * S, 0.44 * S, 0.038 * S, 2, 2.4), matSeat);
    seatCushion.position.set(0, L.cabFloorY + 0.28 * S, -0.24 * S);
    const seatBack = makeMesh('driver_seat_back', makeRoundedBox(0.44 * S, 0.52 * S, 0.12 * S, 0.038 * S, 2, 2.4), matSeat);
    seatBack.position.set(0, L.cabFloorY + 0.56 * S, -0.42 * S);
    seatBack.rotation.x = -0.14;
    const dashConsole = makeMesh('cab_dash_console', makeRoundedBox(0.68 * S, 0.34 * S, 0.26 * S, 0.032 * S, 2, 2.4), matTrim);
    dashConsole.position.set(0, L.cabFloorY + 0.36 * S, L.cabFrontZ - 0.18 * S);
    chassisPivot.add(seatPedestal, seatCushion, seatBack, dashConsole);

    mountSurfaceDecal('decal_tractor_dash', dashConsole, matDash, [0.42 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.04 * S], parent: chassisPivot
    });

    makeStrutBetween('steering_column', [0, L.cabFloorY + 0.34 * S, L.cabFrontZ - 0.16 * S], [0, L.cabFloorY + 0.60 * S, L.cabFrontZ - 0.36 * S], 0.028 * S, matTrim, { parent: chassisPivot });
    const steerWheel = makeMesh('steering_wheel_rim', new THREE.TorusGeometry(0.17 * S, 0.020 * S, 8, 16), matSeat);
    steerWheel.position.set(0, L.cabFloorY + 0.62 * S, L.cabFrontZ - 0.37 * S);
    steerWheel.rotation.x = 0.85;
    const controlStick = makeMesh('hydraulic_control_lever', makeRoundedBox(0.032 * S, 0.26 * S, 0.032 * S, 0.010 * S, 1, 2.5), matSteel);
    controlStick.position.set(-0.34 * S, L.cabFloorY + 0.44 * S, -0.02 * S);
    controlStick.rotation.x = 0.18;
    chassisPivot.add(steerWheel, controlStick);

    const rearBulkhead = makeMesh('cab_rear_bulkhead', makeRoundedBox(L.cabHalfW * 1.72, 0.34 * S, 0.08 * S, 0.022 * S, 2, 2.4), matBody);
    rearBulkhead.position.set(0, L.cabFloorY + 0.20 * S, L.cabRearZ - 0.02 * S);
    chassisPivot.add(rearBulkhead);
    mountSurfaceDecal('decal_smv_triangle', rearBulkhead, matSmv, [0.28 * S, 0.26 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    const rearFenderGeo = new THREE.TorusGeometry(L.rRearWheel + 0.095 * S, 0.062 * S, 8, 16, Math.PI * 0.92);
    rearFenderGeo.rotateY(Math.PI * 0.5);
    rearFenderGeo.scale(2.8, 1.0, 1.0);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fender = markNamedPart(makeMesh(`rear_fender_${tag}`, rearFenderGeo, matBody));
        fender.position.set(sgn * (L.rearTrackHalfW - 0.04 * S), L.rRearWheel, L.rearAxleZ);
        fender.rotation.x = 0.12;
        chassisPivot.add(fender);

        const tlPod = makeMesh(`taillight_pod_${tag}`, makeRoundedBox(0.18 * S, 0.10 * S, 0.08 * S, 0.016 * S, 1, 2.5), matTrim);
        tlPod.position.set(sgn * (L.rearTrackHalfW - 0.08 * S), L.rRearWheel + 0.46 * S, L.rearAxleZ - 0.66 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * (L.rearTrackHalfW - 0.08 * S), L.rRearWheel + 0.46 * S, L.rearAxleZ - 0.702 * S);
        chassisPivot.add(tlPod, tlLens);
    }
    rearFenderGeo.dispose();

    const hitchBase = makeMesh('rear_hitch_bracket', makeRoundedBox(0.56 * S, 0.36 * S, 0.18 * S, 0.024 * S, 2, 2.4), matTrim);
    hitchBase.position.set(0, L.rRearWheel - 0.08 * S, L.rearAxleZ - 0.34 * S);
    const ptoGuard = makeMesh('rear_pto_guard', makeRoundedBox(0.18 * S, 0.14 * S, 0.16 * S, 0.022 * S, 2, 2.4), matRim);
    ptoGuard.position.set(0, L.rRearWheel - 0.14 * S, L.rearAxleZ - 0.46 * S);
    chassisPivot.add(hitchBase, ptoGuard);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`hitch_draft_arm_${tag}`, [sgn * 0.22 * S, L.rRearWheel - 0.20 * S, L.rearAxleZ - 0.34 * S], [sgn * 0.34 * S, L.rRearWheel - 0.26 * S, L.rearAxleZ - 0.86 * S], 0.028 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`hitch_lift_link_${tag}`, [sgn * 0.24 * S, L.rRearWheel + 0.14 * S, L.rearAxleZ - 0.32 * S], [sgn * 0.30 * S, L.rRearWheel - 0.23 * S, L.rearAxleZ - 0.64 * S], 0.022 * S, matSteel, { parent: chassisPivot });
    }
    makeStrutBetween('hitch_top_link', [0, L.rRearWheel + 0.14 * S, L.rearAxleZ - 0.34 * S], [0, L.rRearWheel + 0.06 * S, L.rearAxleZ - 0.84 * S], 0.024 * S, matSteel, { parent: chassisPivot });

    makeStrutBetween('axle_beam_front', [-L.frontTrackHalfW, L.rFrontWheel, L.frontAxleZ], [L.frontTrackHalfW, L.rFrontWheel, L.frontAxleZ], 0.058 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('axle_tie_rod_front', [-L.frontTrackHalfW * 0.86, L.rFrontWheel - 0.06 * S, L.frontAxleZ - 0.09 * S], [L.frontTrackHalfW * 0.86, L.rFrontWheel - 0.06 * S, L.frontAxleZ - 0.09 * S], 0.022 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('axle_trumpet_rear', [-L.rearTrackHalfW, L.rRearWheel, L.rearAxleZ], [L.rearTrackHalfW, L.rRearWheel, L.rearAxleZ], 0.088 * S, matTrim, { parent: chassisPivot });

    const rearLugGeo = makeRoundedBox(L.rearTireW * 0.96, 0.055 * S, 0.11 * S, 0.012 * S, 1, 2.5);
    const frontLugGeo = makeRoundedBox(L.frontTireW * 0.94, 0.038 * S, 0.075 * S, 0.008 * S, 1, 2.5);

    const wheelSpecs = [
        { tag: 'f', z: L.frontAxleZ, r: L.rFrontWheel, w: L.frontTireW, trackX: L.frontTrackHalfW, canSteer: true, lugs: 12, lugGeo: frontLugGeo },
        { tag: 'r', z: L.rearAxleZ, r: L.rRearWheel, w: L.rearTireW, trackX: L.rearTrackHalfW, canSteer: false, lugs: 16, lugGeo: rearLugGeo }
    ];

    for (const ws of wheelSpecs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = ws.canSteer
                ? mountPivotAtLocal(`steer_${ws.tag}${side}_pivot`, chassisPivot, [sgn * ws.trackX, ws.r, ws.z], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${ws.tag}${side}_pivot`, host, ws.canSteer ? [0, 0, 0] : [sgn * ws.trackX, ws.r, ws.z], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${ws.tag}${side}`, wPivot, {
                scale: S, wheelR: ws.r * 0.955, tireW: ws.w, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matHub, caliper: matHub });

            for (let k = 0; k < ws.lugs; k++) {
                const ang = (k / ws.lugs) * Math.PI * 2;
                const lug = makeMesh(`tire_lug_${ws.tag}${side}_${k}`, ws.lugGeo, matTire);
                const rLug = ws.r - 0.022 * S;
                lug.position.set(0, Math.cos(ang) * rLug, Math.sin(ang) * rLug);
                lug.rotation.x = ang;
                wPivot.add(lug);
            }
        }
    }
    rearLugGeo.dispose();
    frontLugGeo.dispose();

    let clawHost = chassisPivot;
    let clawLocalPos = [0, L.frameY + 0.14 * S, L.hoodFrontZ + 0.24 * S];

    if (hasFrontLoader) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tower = makeMesh(`loader_mount_tower_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.78 * S, 0.28 * S, 0.024 * S, 2, 2.4)), matTrim);
            tower.position.set(sgn * L.loaderX, L.frameY + 0.58 * S, L.loaderTowerZ);
            chassisPivot.add(tower);
            makeStrutBetween(`loader_subframe_${tag}`, [sgn * L.frameW * 0.44, L.frameY + 0.20 * S, L.loaderTowerZ], [sgn * L.loaderX, L.frameY + 0.34 * S, L.loaderTowerZ], 0.042 * S, matTrim, { parent: chassisPivot });
        }

        const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.boomPivotY, L.boomPivotZ], {
            role: 'boom_lift', axes: ['x'], limitsDeg: { x: [-48, 12] }
        }));
        const boomLiftRad = -openAmount * 0.42;
        const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [boomLiftRad, 0, 0] });

        const armPts2D = [
            [-0.08 * S, -0.09 * S],
            [0.86 * S, 0.12 * S],
            [1.64 * S, -0.78 * S],
            [1.50 * S, -0.86 * S],
            [0.80 * S, -0.06 * S],
            [-0.08 * S, -0.22 * S]
        ];
        const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts2D, 0.09 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.025 * S }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const arm = makeMesh(`loader_boom_arm_${tag}`, armGeo, matLoader);
            arm.position.set(sgn * L.loaderX, 0, 0);
            boomOffset.add(arm);

            buildTelescopingPiston(
                `loader_lift_piston_${tag}`,
                chassisPivot, [sgn * L.loaderX, L.frameY + 0.48 * S, L.loaderTowerZ + 0.10 * S],
                boomOffset, [sgn * L.loaderX, -0.06 * S, 0.78 * S],
                [0.042 * S, 0.026 * S],
                { cylinder: matTrim, rod: matSteel },
                { maxStrokeRatio: 1.9 }
            );
        }
        armGeo.dispose();

        makeStrutBetween('loader_torque_tube', [-L.loaderX, -0.26 * S, 1.16 * S], [L.loaderX, -0.26 * S, 1.16 * S], 0.046 * S, matTrim, { parent: boomOffset });

        const bucketPivot = markNamedPart(mountPivotAtLocal('bucket_pivot', boomOffset, [0, -0.82 * S, 1.56 * S], {
            role: 'bucket_curl', axes: ['x'], limitsDeg: { x: [-40, 55] }
        }));
        const bucketOffset = makeOffsetGroup(bucketPivot, 'bucket_offset', { rot: [openAmount * 0.28, 0, 0] });

        const bucketW = 1.62 * S;
        const bucketBack = makeMesh('loader_bucket_back', bakeConvexEdgeHighlight(makeRoundedBox(bucketW, 0.54 * S, 0.065 * S, 0.016 * S, 2, 2.4)), matTrim);
        bucketBack.position.set(0, 0.08 * S, 0.06 * S);
        bucketBack.rotation.x = -0.18;
        const bucketFloor = makeMesh('loader_bucket_floor', bakeConvexEdgeHighlight(makeRoundedBox(bucketW, 0.065 * S, 0.62 * S, 0.016 * S, 2, 2.4)), matTrim);
        bucketFloor.position.set(0, -0.18 * S, 0.34 * S);
        const bucketTopLip = makeMesh('loader_bucket_toplip', makeRoundedBox(bucketW, 0.06 * S, 0.22 * S, 0.014 * S, 1, 2.5), matLoader);
        bucketTopLip.position.set(0, 0.34 * S, 0.16 * S);
        bucketOffset.add(bucketBack, bucketFloor, bucketTopLip);

        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.02 * S, -0.20 * S], [0.64 * S, -0.20 * S], [0.56 * S, -0.04 * S], [0.26 * S, 0.36 * S], [0.02 * S, 0.34 * S]
        ], 0.055 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.018 * S }));
        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(`loader_bucket_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
            cheek.position.set(sgn * (bucketW * 0.5 - 0.02 * S), 0, 0);
            bucketOffset.add(cheek);
        }
        cheekGeo.dispose();

        const toothGeo = makeRoundedBox(0.06 * S, 0.036 * S, 0.14 * S, 0.008 * S, 1, 2.5);
        for (let t = -2; t <= 2; t++) {
            const tooth = makeMesh(`loader_bucket_tooth_${t + 2}`, toothGeo, matSteel);
            tooth.position.set(t * 0.34 * S, -0.19 * S, 0.68 * S);
            bucketOffset.add(tooth);
        }
        toothGeo.dispose();

        clawHost = bucketOffset;
        clawLocalPos = [0, -0.10 * S, 0.44 * S];
        addAutoCollider(boomOffset, { name: 'col_loader_boom', type: 'box', parentNode: boomOffset, layer: 'vehicle' });
    }

    addSocket('driver_seat', chassisPivot, [0, L.cabFloorY + 0.34 * S, -0.24 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', clawHost, clawLocalPos, [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('pintle_mount', chassisPivot, [0, L.rRearWheel - 0.24 * S, L.rearAxleZ - 0.86 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_tractor_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rRearWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}