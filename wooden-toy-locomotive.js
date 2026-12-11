// Asset: wooden_toy_locomotive | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Artisan beechwood & painted lacquer toy steam locomotive with rolling wheels, brass hardware, and optional railway display plinth.

export const meta = {
    id: 'wooden_toy_locomotive',
    name: 'Artisan Wooden Toy Locomotive',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'artisan_toy', 'rolling_wheels'],
    sceneTags: ['wooden', 'toy', 'locomotive', 'train', 'artisan', 'product', 'nursery', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'nordic_blue', 'forest_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boilerLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.50, max: 0.78, step: 0.06 },
        hasDisplayBase: { type: 'boolean', group: 'structure', default: true },
        hasSteamPuff: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Red Express', values: { colorway: 'classic_red', accentColor: '', boilerLength: 0.62, hasDisplayBase: true, hasSteamPuff: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Play Engine', values: { colorway: 'nordic_blue', accentColor: '', boilerLength: 0.50, hasDisplayBase: false, hasSteamPuff: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Collector Edition', values: { colorway: 'forest_sage', accentColor: '', boilerLength: 0.78, hasDisplayBase: true, hasSteamPuff: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Warm Lantern Night Mode', values: { colorway: 'classic_red', accentColor: '#FF9E2C', boilerLength: 0.62, hasDisplayBase: true, hasSteamPuff: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tabletop Nordic Steam', values: { colorway: 'nordic_blue', accentColor: '#D4A24C', boilerLength: 0.68, hasDisplayBase: false, hasSteamPuff: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_coal_tender_car', 'wooden_passenger_coach', 'wooden_curved_rail_track', 'wooden_station_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red', 'nordic_blue', 'forest_sage'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boilerLength = clamp(options.boilerLength, 0.50, 0.78, 0.62);
    const hasDisplayBase = options.hasDisplayBase !== undefined ? Boolean(options.hasDisplayBase) : true;
    const hasSteamPuff = options.hasSteamPuff !== undefined ? Boolean(options.hasSteamPuff) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, boilerLength, hasDisplayBase, hasSteamPuff, nightMode, scale: S });

    const PALETTES = {
        classic_red: { primary: '#C93B4B', beech: '#D8A874', walnut: '#623D24', cream: '#F5E9D3', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C' },
        nordic_blue: { primary: '#2F6FD6', beech: '#DFB686', walnut: '#5A3A24', cream: '#F3EFE6', brass: '#D8AD5C', iron: '#363D47', glow: '#FFB74D' },
        forest_sage: { primary: '#3B8C5A', beech: '#D4A36E', walnut: '#563620', cream: '#F4ECDA', brass: '#D4A24C', iron: '#383E46', glow: '#FFA726' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const bLen = boilerLength * S;
    const plinthH = 0.095 * S;
    const sleeperH = 0.018 * S;
    const railH = 0.020 * S;
    const trackTopY = hasDisplayBase ? (plinthH + sleeperH + railH) : 0;
    const rWheelRear = 0.125 * S;
    const rWheelFront = 0.095 * S;
    const wheelThick = 0.044 * S;
    const wheelTrackHalfX = 0.195 * S;
    const chassisRearZ = -0.44 * S;
    const boilerRearZ = -0.06 * S;
    const boilerFrontZ = boilerRearZ + bLen;
    const chassisFrontZ = boilerFrontZ + 0.11 * S;
    const chassisBotY = trackTopY + rWheelRear * 0.94;
    const chassisH = 0.082 * S;
    const chassisTopY = chassisBotY + chassisH;
    const rBoiler = 0.142 * S;
    const boilerCenterY = chassisTopY + rBoiler * 0.88;
    const cabW = 0.36 * S;
    const cabH = 0.34 * S;
    const cabD = 0.32 * S;
    const cabRearZ = -0.38 * S;
    const cabCenterZ = cabRearZ + cabD * 0.5;

    const L = strictLayout({
        S,
        bLen,
        plinthW: 0.66 * S,
        plinthH,
        plinthD: (chassisFrontZ - chassisRearZ) + 0.34 * S,
        plinthCenterZ: (chassisFrontZ + chassisRearZ) * 0.5,
        sleeperH,
        railH,
        railW: 0.024 * S,
        trackTopY,
        rWheelRear,
        rWheelFront,
        wheelThick,
        wheelTrackHalfX,
        rAxle: 0.022 * S,
        rearAxleY: trackTopY + rWheelRear,
        rearAxleZ: -0.23 * S,
        frontAxleY: trackTopY + rWheelFront,
        frontAxleZ: boilerRearZ + bLen * 0.68,
        chassisW: 0.32 * S,
        chassisH,
        chassisBotY,
        chassisTopY,
        chassisRearZ,
        chassisFrontZ,
        chassisLen: chassisFrontZ - chassisRearZ,
        chassisCenterZ: (chassisFrontZ + chassisRearZ) * 0.5,
        rBoiler,
        boilerRearZ,
        boilerFrontZ,
        boilerCenterY,
        cabW,
        cabH,
        cabD,
        cabRearZ,
        cabCenterZ,
        roofY: chassisTopY + cabH,
        stackZ: boilerFrontZ - 0.12 * S,
        domeZ: boilerRearZ + bLen * 0.42
    });

    const matPrimary = makeMat('mat_loco_lacquer', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.58, hdrClearcoatRoughness: 0.18
    });
    const matBeech = makeMat('mat_loco_beech', 'wood_natural', {
        color: pal.beech, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood', aoMode: 'warm'
    });
    const matWalnut = makeMat('mat_loco_walnut', 'secondary_trim', {
        color: pal.walnut, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'wood', aoMode: 'warm'
    });
    const matCream = makeMat('mat_loco_cream', 'cloth_accent', {
        color: pal.cream, roughness: 0.46, metalness: 0.02
    });
    const matBrass = makeMat('mat_loco_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_loco_iron', 'stone_mineral', {
        color: pal.iron, roughness: 0.84, metalness: 0.08
    });
    const matGlass = makeMat('mat_loco_glass', 'glass_clear', {
        color: '#EBF8FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_loco_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_loco_lacquer) matByName.mat_loco_lacquer.color.set(p.primary);
        if (matByName.mat_loco_beech) matByName.mat_loco_beech.color.set(p.beech);
        if (matByName.mat_loco_walnut) matByName.mat_loco_walnut.color.set(p.walnut);
        if (matByName.mat_loco_cream) matByName.mat_loco_cream.color.set(p.cream);
        if (matByName.mat_loco_brass) matByName.mat_loco_brass.color.set(p.brass);
        if (matByName.mat_loco_iron) matByName.mat_loco_iron.color.set(p.iron);
        if (matByName.mat_loco_glow) {
            matByName.mat_loco_glow.color.set(g);
            setDayEmissive(matByName.mat_loco_glow, g, 0.35);
            setNightEmissive(matByName.mat_loco_glow, g, 1.55);
        }
    });

    const smooth = roleProfile.smoothness || 2.35;
    let plinthGroup = null;

    if (hasDisplayBase) {
        plinthGroup = makeGroup('display_plinth_group');
        animGroup.add(plinthGroup);

        const plinthMesh = markNamedPart(makeMesh(
            'railway_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 3, smooth),
            matWalnut
        ));
        plinthMesh.position.set(0, L.plinthH * 0.5, L.plinthCenterZ);
        plinthGroup.add(plinthMesh);

        const footGeo = makeRoundedBox(0.095 * S, 0.018 * S, 0.095 * S, 0.008 * S, 2, smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.40), 0.009 * S, L.plinthCenterZ + sz * (L.plinthD * 0.42));
                plinthGroup.add(foot);
            }
        }
        footGeo.dispose();

        const sleeperCount = 8;
        const sleeperSpan = L.plinthD - 0.16 * S;
        const sleeperGeo = makeRoundedBox(L.wheelTrackHalfX * 2 + 0.14 * S, L.sleeperH + 0.006 * S, 0.056 * S, 0.007 * S, 2, smooth);
        for (let i = 0; i < sleeperCount; i++) {
            const t = i / (sleeperCount - 1);
            const zPos = (L.plinthCenterZ - sleeperSpan * 0.5) + t * sleeperSpan;
            const sleeper = makeMesh(`railway_sleeper_${i + 1}`, sleeperGeo, matBeech);
            sleeper.position.set(0, L.plinthH + L.sleeperH * 0.5 - 0.003 * S, zPos);
            plinthGroup.add(sleeper);
        }
        sleeperGeo.dispose();

        const railGeo = makeRoundedBox(L.railW, L.railH + 0.005 * S, L.plinthD - 0.09 * S, 0.005 * S, 2, smooth);
        for (const sx of [-1, 1]) {
            const rail = makeMesh(`railway_brass_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matBrass);
            rail.position.set(sx * L.wheelTrackHalfX, L.plinthH + L.sleeperH + L.railH * 0.5 - 0.0025 * S, L.plinthCenterZ);
            plinthGroup.add(rail);
        }
        railGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'plinth_spec_plaque_bezel',
            makeRoundedBox(0.30 * S, 0.062 * S, 0.032 * S, 0.008 * S, 2, smooth),
            matBrass
        ));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], plinthGroup);

        const matPlaqueDecal = makeCanvasDecal('mat_loco_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E1814';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F5E9D3';
            ctx2d.font = 'bold 42px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('BEECHWOOD NO. 04', w * 0.5, h * 0.44, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 22px sans-serif';
            ctx2d.fillText('ARTISAN HANDCRAFTED SERIES', w * 0.5, h * 0.76, w - 64);
        }, {
            width: 512, height: 140, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
        });
        mountSurfaceDecal('plinth_spec_plaque_face', plaqueHousing, matPlaqueDecal, [0.26 * S, 0.044 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: plinthGroup
        });
    }

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_root', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-5, 5], y: [-180, 180], z: [-5, 5] }
    }));

    const chassisDeck = markNamedPart(makeMesh(
        'loco_chassis_deck',
        makeRoundedBox(L.chassisW, L.chassisH, L.chassisLen, 0.018 * S, 3, smooth),
        matWalnut
    ));
    chassisDeck.position.set(0, L.chassisBotY + L.chassisH * 0.5, L.chassisCenterZ);
    chassisPivot.add(chassisDeck);

    const runningBoardGeo = makeRoundedBox(L.chassisW + 0.056 * S, 0.022 * S, L.chassisLen - 0.04 * S, 0.007 * S, 2, smooth);
    const runningBoard = makeMesh('loco_running_board', runningBoardGeo, matBeech);
    runningBoard.position.set(0, L.chassisTopY + 0.004 * S, L.chassisCenterZ);
    chassisPivot.add(runningBoard);

    const bufferBeamGeo = makeRoundedBox(L.chassisW + 0.08 * S, L.chassisH * 0.88, 0.052 * S, 0.012 * S, 2, smooth);
    const frontBeam = markNamedPart(makeMesh('loco_front_buffer_beam', bufferBeamGeo, matPrimary));
    frontBeam.position.set(0, L.chassisBotY + L.chassisH * 0.48, L.chassisFrontZ + 0.016 * S);
    const rearBeam = markNamedPart(makeMesh('loco_rear_buffer_beam', bufferBeamGeo, matPrimary));
    rearBeam.position.set(0, L.chassisBotY + L.chassisH * 0.48, L.chassisRearZ - 0.016 * S);
    chassisPivot.add(frontBeam, rearBeam);
    bufferBeamGeo.dispose();

    const bufferPadGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.026 * S], [0.026 * S, 0.030 * S],
        [0.028 * S, 0.042 * S], [0.022 * S, 0.048 * S], [0, 0.048 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const fBuf = makeMesh(`loco_front_buffer_${sx > 0 ? 'l' : 'r'}`, bufferPadGeo, matIron);
        fBuf.rotation.x = Math.PI * 0.5;
        fBuf.position.set(sx * 0.125 * S, L.chassisBotY + L.chassisH * 0.50, L.chassisFrontZ + 0.032 * S);
        chassisPivot.add(fBuf);
    }
    bufferPadGeo.dispose();

    const cowcatcherShape = [
        [0, 0], [0.16 * S, 0], [0.095 * S, 0.095 * S], [0, 0.095 * S]
    ];
    const cowcatcherGeo = makeBeveledExtrude(cowcatcherShape, L.chassisW * 0.88, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 });
    const cowcatcher = markNamedPart(makeMesh('loco_cowcatcher', cowcatcherGeo, matBeech));
    cowcatcher.position.set(0, L.chassisBotY - 0.068 * S, L.chassisFrontZ + 0.012 * S);
    chassisPivot.add(cowcatcher);

    for (let i = -2; i <= 2; i++) {
        const barX = i * 0.052 * S;
        makeStrutBetween(
            `loco_cowcatcher_bar_${i + 3}`,
            [barX, L.chassisBotY + 0.020 * S, L.chassisFrontZ + 0.088 * S],
            [barX * 1.04, L.chassisBotY - 0.060 * S, L.chassisFrontZ + 0.160 * S],
            [0.008 * S, 0.008 * S],
            matBrass,
            { embed: 0.008 * S, radialSeg: 8, parent: chassisPivot }
        );
    }

    const couplerStem = makeMesh(
        'loco_rear_coupler_magnet',
        makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.016 * S, 0.042 * S],
            [0.034 * S, 0.046 * S], [0.038 * S, 0.064 * S], [0.028 * S, 0.074 * S], [0, 0.074 * S]
        ], 16),
        matBrass
    );
    couplerStem.rotation.x = -Math.PI * 0.5;
    couplerStem.position.set(0, L.chassisBotY + L.chassisH * 0.48, L.chassisRearZ - 0.026 * S);
    chassisPivot.add(couplerStem);

    const axleSpecs = [
        { tag: 'r', z: L.rearAxleZ, y: L.rearAxleY, rWheel: L.rWheelRear },
        { tag: 'f', z: L.frontAxleZ, y: L.frontAxleY, rWheel: L.rWheelFront }
    ];

    for (const ax of axleSpecs) {
        const blockH = Math.max(0.05 * S, (L.chassisBotY + 0.02 * S) - (ax.y - L.rAxle * 1.4));
        const axleBlock = makeMesh(
            `loco_axle_block_${ax.tag}`,
            makeRoundedBox(L.chassisW * 0.92, blockH, 0.095 * S, 0.014 * S, 2, smooth),
            matWalnut
        );
        axleBlock.position.set(0, L.chassisBotY + 0.02 * S - blockH * 0.5, ax.z);
        chassisPivot.add(axleBlock);

        makeStrutBetween(
            `loco_dowel_axle_${ax.tag}`,
            [-L.wheelTrackHalfX - L.wheelThick * 0.52, ax.y, ax.z],
            [L.wheelTrackHalfX + L.wheelThick * 0.52, ax.y, ax.z],
            [L.rAxle, L.rAxle],
            matBeech,
            { embed: 0.006 * S, radialSeg: 12, parent: chassisPivot }
        );

        const wheelProfile = [
            [0, -L.wheelThick * 0.5],
            [ax.rWheel * 0.88, -L.wheelThick * 0.5],
            [ax.rWheel * 0.96, -L.wheelThick * 0.36],
            [ax.rWheel, -L.wheelThick * 0.24],
            [ax.rWheel, L.wheelThick * 0.24],
            [ax.rWheel * 0.96, L.wheelThick * 0.36],
            [ax.rWheel * 0.88, L.wheelThick * 0.5],
            [0, L.wheelThick * 0.5]
        ];
        const wheelGeo = makeLatheProfile(wheelProfile, 22);
        const hubCapGeo = makeLatheProfile([
            [0, 0], [ax.rWheel * 0.40, 0], [ax.rWheel * 0.36, 0.018 * S], [ax.rWheel * 0.24, 0.024 * S], [0, 0.024 * S]
        ], 14);
        const spokeGeo = makeRoundedBox(0.014 * S, ax.rWheel * 0.68, 0.016 * S, 0.004 * S, 2, smooth);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const pivotName = `wheel_${ax.tag}${sideTag}_pivot`;
            const wheelPivot = markNamedPart(mountPivotAtLocal(pivotName, chassisPivot, [sx * L.wheelTrackHalfX, ax.y, ax.z], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
                idleMotion: { spinRpm: ax.tag === 'r' ? 12 : 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
            }));

            const wheelMesh = makeMesh(`loco_wheel_${ax.tag}${sideTag}`, wheelGeo, matPrimary);
            wheelMesh.rotation.z = Math.PI * 0.5;
            wheelPivot.add(wheelMesh);

            const hubCap = makeMesh(`loco_hubcap_${ax.tag}${sideTag}`, hubCapGeo, matBrass);
            hubCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            hubCap.position.set(sx * (L.wheelThick * 0.44), 0, 0);
            wheelPivot.add(hubCap);

            for (let k = 0; k < 4; k++) {
                const ang = (k / 4) * Math.PI;
                const spoke = makeMesh(`loco_spoke_${ax.tag}${sideTag}_${k + 1}`, spokeGeo, matCream);
                spoke.position.set(sx * (L.wheelThick * 0.46), 0, 0);
                spoke.rotation.x = ang;
                wheelPivot.add(spoke);
            }
        }
        wheelGeo.dispose();
        hubCapGeo.dispose();
        spokeGeo.dispose();
    }

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const rodX = sx * (L.wheelTrackHalfX + L.wheelThick * 0.66);
        makeStrutBetween(
            `loco_side_rod_${sideTag}`,
            [rodX, L.rearAxleY - 0.022 * S, L.rearAxleZ],
            [rodX, L.frontAxleY - 0.018 * S, L.frontAxleZ],
            [0.012 * S, 0.012 * S],
            matBrass,
            { embed: 0.014 * S, radialSeg: 10, parent: chassisPivot }
        );
    }

    const saddleGeo = makeRoundedBox(L.rBoiler * 1.48, 0.095 * S, L.bLen * 0.78, 0.016 * S, 2, smooth);
    const boilerSaddle = makeMesh('loco_boiler_saddle', saddleGeo, matWalnut);
    boilerSaddle.position.set(0, L.chassisTopY + 0.036 * S, L.boilerRearZ + L.bLen * 0.48);
    chassisPivot.add(boilerSaddle);

    const boilerBodyLen = L.bLen * 0.76;
    const smokeboxLen = L.bLen * 0.24;
    const boilerGeo = makeLatheProfile([
        [0, 0],
        [L.rBoiler * 0.96, 0],
        [L.rBoiler, 0.016 * S],
        [L.rBoiler, boilerBodyLen - 0.012 * S],
        [L.rBoiler * 0.96, boilerBodyLen],
        [0, boilerBodyLen]
    ], 24);
    const boilerMesh = markNamedPart(makeMesh('loco_boiler_barrel', boilerGeo, matBeech));
    boilerMesh.rotation.x = Math.PI * 0.5;
    boilerMesh.position.set(0, L.boilerCenterY, L.boilerRearZ - 0.02 * S);
    chassisPivot.add(boilerMesh);

    const smokeboxGeo = makeLatheProfile([
        [0, 0],
        [L.rBoiler * 1.03, 0],
        [L.rBoiler * 1.05, 0.015 * S],
        [L.rBoiler * 1.05, smokeboxLen - 0.020 * S],
        [L.rBoiler * 0.98, smokeboxLen],
        [L.rBoiler * 0.78, smokeboxLen + 0.018 * S],
        [0, smokeboxLen + 0.022 * S]
    ], 24);
    const smokeboxMesh = markNamedPart(makeMesh('loco_smokebox_front', smokeboxGeo, matIron));
    smokeboxMesh.rotation.x = Math.PI * 0.5;
    smokeboxMesh.position.set(0, L.boilerCenterY, L.boilerRearZ + boilerBodyLen - 0.035 * S);
    chassisPivot.add(smokeboxMesh);

    const matMedallion = makeCanvasDecal('mat_loco_medallion_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B241E';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F5E9D3';
        ctx2d.font = 'bold 92px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('04', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.42 });

    const rMedallion = L.rBoiler * 0.64;
    mountSurfaceDecal('loco_smokebox_medallion', smokeboxMesh, matMedallion, [rMedallion * 1.8, rMedallion * 1.8], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    const bandGeo = new THREE.TorusGeometry(L.rBoiler + 0.004 * S, 0.011 * S, 10, 24);
    for (const frac of [0.24, 0.56]) {
        const band = makeMesh(`loco_boiler_band_${frac > 0.4 ? 'f' : 'r'}`, bandGeo, matBrass);
        band.position.set(0, L.boilerCenterY, L.boilerRearZ + L.bLen * frac);
        chassisPivot.add(band);
    }
    bandGeo.dispose();

    const stackH = 0.21 * S;
    const stackGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.062 * S, 0.025 * S],
        [0.046 * S, 0.042 * S],
        [0.050 * S, stackH * 0.62],
        [0.082 * S, stackH * 0.86],
        [0.086 * S, stackH * 0.94],
        [0.072 * S, stackH],
        [0.048 * S, stackH],
        [0.044 * S, stackH - 0.032 * S],
        [0, stackH - 0.032 * S]
    ], 20);
    const stackMesh = markNamedPart(makeMesh('loco_smokestack', stackGeo, matIron));
    const stackBaseY = L.boilerCenterY + L.rBoiler * 0.84;
    stackMesh.position.set(0, stackBaseY, L.stackZ);
    chassisPivot.add(stackMesh);

    const stackCollar = makeMesh('loco_smokestack_brass_lip', new THREE.TorusGeometry(0.083 * S, 0.010 * S, 8, 20), matBrass);
    stackCollar.rotation.x = Math.PI * 0.5;
    stackCollar.position.set(0, stackBaseY + stackH * 0.92, L.stackZ);
    chassisPivot.add(stackCollar);

    const domeGeo = makeLatheProfile([
        [0, 0],
        [0.074 * S, 0],
        [0.068 * S, 0.022 * S],
        [0.056 * S, 0.036 * S],
        [0.054 * S, 0.082 * S],
        [0.042 * S, 0.112 * S],
        [0.020 * S, 0.126 * S],
        [0, 0.130 * S]
    ], 18);
    const steamDome = markNamedPart(makeMesh('loco_steam_dome', domeGeo, matBrass));
    steamDome.position.set(0, L.boilerCenterY + L.rBoiler * 0.86, L.domeZ);
    chassisPivot.add(steamDome);

    const sidePipeGeo = makeTaperedTube([
        [L.rBoiler * 0.96, L.boilerCenterY + 0.04 * S, L.boilerRearZ + 0.01 * S],
        [L.rBoiler * 1.10, L.boilerCenterY + 0.04 * S, L.boilerRearZ + L.bLen * 0.25],
        [L.rBoiler * 1.10, L.boilerCenterY + 0.05 * S, L.domeZ],
        [L.rBoiler * 0.72, L.boilerCenterY + L.rBoiler * 0.86, L.domeZ]
    ], 0.014 * S, 14, 10, { capEnds: true });
    const sidePipe = makeMesh('loco_asymmetric_steam_pipe_l', sidePipeGeo, matBrass);
    chassisPivot.add(sidePipe);

    const lanternY = L.boilerCenterY + L.rBoiler * 0.88;
    const lanternZ = L.boilerFrontZ - 0.015 * S;
    const lanternBracket = makeMesh('loco_headlamp_bracket', makeRoundedBox(0.055 * S, 0.048 * S, 0.055 * S, 0.008 * S, 2, smooth), matBrass);
    lanternBracket.position.set(0, lanternY - 0.012 * S, lanternZ - 0.01 * S);
    chassisPivot.add(lanternBracket);

    const lanternBody = markNamedPart(makeMesh(
        'loco_headlamp_housing',
        makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.054 * S, 0.016 * S], [0.054 * S, 0.072 * S], [0.048 * S, 0.082 * S], [0, 0.082 * S]
        ], 16),
        matBrass
    ));
    lanternBody.rotation.x = Math.PI * 0.5;
    lanternBody.position.set(0, lanternY + 0.036 * S, lanternZ - 0.032 * S);
    chassisPivot.add(lanternBody);

    const lanternCore = makeMesh('loco_headlamp_bulb', new THREE.SphereGeometry(0.034 * S, 12, 10), matGlow, false);
    lanternCore.position.set(0, lanternY + 0.036 * S, lanternZ + 0.032 * S);
    const lanternLens = makeMesh('loco_headlamp_lens', new THREE.SphereGeometry(0.044 * S, 14, 10), matGlass, false);
    lanternLens.scale.set(1, 1, 0.45);
    lanternLens.position.set(0, lanternY + 0.036 * S, lanternZ + 0.046 * S);
    chassisPivot.add(lanternCore, lanternLens);

    const cabFrontWall = makeMesh(
        'loco_cab_front_wall',
        makeRoundedBox(L.cabW, L.cabH, 0.056 * S, 0.012 * S, 2, smooth),
        matPrimary
    );
    cabFrontWall.position.set(0, L.chassisTopY + L.cabH * 0.5, L.cabRearZ + L.cabD - 0.028 * S);
    chassisPivot.add(cabFrontWall);

    const cabRearWall = markNamedPart(makeMesh(
        'loco_cab_rear_wall',
        makeRoundedBox(L.cabW, L.cabH, 0.056 * S, 0.012 * S, 2, smooth),
        matPrimary
    ));
    cabRearWall.position.set(0, L.chassisTopY + L.cabH * 0.5, L.cabRearZ + 0.028 * S);
    chassisPivot.add(cabRearWall);

    const rearWindowRecess = makeMesh(
        'loco_cab_rear_window_recess',
        makeRecessedPanel(L.cabW * 0.56, L.cabH * 0.44, 0.036 * S, 0.026 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' }),
        matWalnut
    );
    rearWindowRecess.position.set(0, L.chassisTopY + L.cabH * 0.64, L.cabRearZ + 0.010 * S);
    chassisPivot.add(rearWindowRecess);

    const rearWindowGlass = makeMesh(
        'loco_cab_rear_window_glass',
        makeRoundedBox(L.cabW * 0.44, L.cabH * 0.32, 0.012 * S, 0.004 * S, 2, smooth),
        matGlass,
        false
    );
    rearWindowGlass.position.set(0, L.chassisTopY + L.cabH * 0.64, L.cabRearZ + 0.006 * S);
    chassisPivot.add(rearWindowGlass);

    const waistH = L.cabH * 0.46;
    const matSideBadge = makeCanvasDecal('mat_loco_side_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B1F19';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F5E9D3';
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NO. 04', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 128, transparent: false, roughness: 0.32, metalness: 0.25 });

    const pillarGeo = makeRoundedBox(0.044 * S, L.cabH * 0.56, 0.044 * S, 0.009 * S, 2, smooth);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const sideWaist = markNamedPart(makeMesh(
            `loco_cab_side_waist_${sideTag}`,
            makeRoundedBox(0.046 * S, waistH, L.cabD - 0.04 * S, 0.010 * S, 2, smooth),
            matPrimary
        ));
        sideWaist.position.set(sx * (L.cabW * 0.5 - 0.023 * S), L.chassisTopY + waistH * 0.5, L.cabCenterZ);
        chassisPivot.add(sideWaist);

        mountSurfaceDecal(`loco_cab_number_plate_${sideTag}`, sideWaist, matSideBadge, [0.16 * S, 0.075 * S], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: chassisPivot
        });

        const sill = makeMesh(
            `loco_cab_window_sill_${sideTag}`,
            makeRoundedBox(0.056 * S, 0.022 * S, L.cabD - 0.06 * S, 0.006 * S, 2, smooth),
            matBeech
        );
        sill.position.set(sx * (L.cabW * 0.5 - 0.020 * S), L.chassisTopY + waistH + 0.006 * S, L.cabCenterZ);
        chassisPivot.add(sill);

        for (const sz of [-1, 1]) {
            const pillar = makeMesh(`loco_cab_pillar_${sideTag}_${sz > 0 ? 'f' : 'r'}`, pillarGeo, matCream);
            pillar.position.set(
                sx * (L.cabW * 0.5 - 0.026 * S),
                L.chassisTopY + waistH + L.cabH * 0.26,
                L.cabCenterZ + sz * (L.cabD * 0.5 - 0.036 * S)
            );
            chassisPivot.add(pillar);
        }
    }
    pillarGeo.dispose();

    const firebox = makeMesh('loco_cab_interior_firebox', makeRoundedBox(0.14 * S, 0.13 * S, 0.075 * S, 0.014 * S, 2, smooth), matIron);
    firebox.position.set(0, L.chassisTopY + 0.075 * S, L.cabRearZ + L.cabD - 0.08 * S);
    const fireboxGlow = makeMesh('loco_cab_firebox_glow', makeRoundedBox(0.075 * S, 0.048 * S, 0.016 * S, 0.006 * S, 2, smooth), matGlow, false);
    fireboxGlow.position.set(0, L.chassisTopY + 0.072 * S, L.cabRearZ + L.cabD - 0.118 * S);
    const throttleLever = makeMesh('loco_cab_throttle_lever', makeRoundedBox(0.016 * S, 0.09 * S, 0.016 * S, 0.005 * S, 2, smooth), matBrass);
    throttleLever.position.set(-0.075 * S, L.chassisTopY + 0.16 * S, L.cabRearZ + L.cabD - 0.095 * S);
    throttleLever.rotation.x = -0.35;
    chassisPivot.add(firebox, fireboxGlow, throttleLever);

    const roofW = L.cabW + 0.095 * S;
    const roofD = L.cabD + 0.11 * S;
    const roofProfile = [
        [-roofW * 0.5, 0],
        [-roofW * 0.46, 0.036 * S],
        [-roofW * 0.22, 0.068 * S],
        [0, 0.078 * S],
        [roofW * 0.22, 0.068 * S],
        [roofW * 0.46, 0.036 * S],
        [roofW * 0.5, 0]
    ];
    const roofGeo = makeBeveledExtrude(roofProfile, roofD, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 });
    const cabRoof = markNamedPart(makeMesh('loco_cab_roof', roofGeo, matBeech));
    cabRoof.position.set(0, L.roofY - 0.010 * S, L.cabCenterZ);
    chassisPivot.add(cabRoof);

    const roofFinial = makeMesh('loco_cab_roof_vent', makeRoundedBox(0.12 * S, 0.032 * S, 0.12 * S, 0.010 * S, 2, smooth), matWalnut);
    roofFinial.position.set(0, L.roofY + 0.072 * S, L.cabCenterZ);
    chassisPivot.add(roofFinial);

    const stackTopY = stackBaseY + stackH;

    if (hasSteamPuff) {
        const bellYoke = makeMesh('loco_bell_yoke', makeRoundedBox(0.088 * S, 0.064 * S, 0.026 * S, 0.006 * S, 2, smooth), matWalnut);
        const bellZ = L.boilerRearZ + L.bLen * 0.16;
        const bellBaseY = L.boilerCenterY + L.rBoiler * 0.94;
        bellYoke.position.set(0, bellBaseY + 0.024 * S, bellZ);
        chassisPivot.add(bellYoke);

        const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', chassisPivot, [0, bellBaseY + 0.050 * S, bellZ], {
            role: 'hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-28, 28] },
            idleMotion: { swayAmpDeg: 9, swayHz: 1.2 }
        }));
        const bellGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.022 * S, -0.018 * S], [0.032 * S, -0.048 * S],
            [0.044 * S, -0.064 * S], [0.036 * S, -0.068 * S], [0, -0.056 * S]
        ], 16);
        bellPivot.add(makeMesh('loco_brass_bell', bellGeo, matBrass));

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, stackTopY + 0.01 * S, L.stackZ], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
        }));
        const puffStem = makeMesh('loco_steam_puff_dowel', makeRoundedBox(0.024 * S, 0.085 * S, 0.024 * S, 0.006 * S, 2, smooth), matBeech);
        puffStem.position.set(0, 0.020 * S, 0);
        const puffMain = makeMesh('loco_steam_puff_main', makeSmoothBlob(0.072 * S, { wSeg: 14, hSeg: 12, amp: 0.08, freq: 2.2, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.15, seed: 19 }), matCream);
        puffMain.position.set(0, 0.095 * S, -0.01 * S);
        const puffTrail = makeMesh('loco_steam_puff_trail', makeSmoothBlob(0.052 * S, { wSeg: 12, hSeg: 10, amp: 0.08, freq: 2.4, scaleX: 0.95, scaleY: 0.90, scaleZ: 1.10, seed: 37 }), matCream);
        puffTrail.position.set(0.018 * S, 0.148 * S, -0.078 * S);
        corePivot.add(puffStem, puffMain, puffTrail);
    }

    addSocket('label_anchor', animGroup, [0, L.roofY + 0.24 * S, L.chassisCenterZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('coupler_rear', chassisPivot, [0, L.chassisBotY + L.chassisH * 0.48, L.chassisRearZ - 0.10 * S], [0, Math.PI, 0], { accepts: ['prop_small'], provides: 'prop_small' });
    addSocket('vfx_exhaust', chassisPivot, [0, stackTopY + 0.015 * S, L.stackZ], [0, 0, 0], { accepts: ['vfx_trail'] });

    addAutoCollider(chassisPivot, { name: 'col_locomotive_body', type: 'box', parentNode: chassisPivot, layer: 'prop' });
    if (plinthGroup) {
        addAutoCollider(plinthGroup, { name: 'col_display_plinth', type: 'box', parentNode: plinthGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}