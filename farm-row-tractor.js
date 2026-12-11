// Asset: farm_row_tractor | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Row-Crop Agricultural Tractor
export const meta = {
    id: 'farm_row_tractor',
    name: 'Farm Row Tractor',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_hitch'],
    sceneTags: ['vehicle', 'tractor', 'farm', 'agriculture', 'row_crop', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_green', options: ['meadow_green', 'harvest_red', 'cobalt_blue', 'sunburst_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.8, min: 3.4, max: 4.2, step: 0.2 },
        equipmentKit: { type: 'select', group: 'structure', default: 'full_row_crop', options: ['full_row_crop', 'light_utility', 'heavy_ballast'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Row-Crop', values: { colorway: 'meadow_green', accentColor: '', chassisLength: 3.8, equipmentKit: 'full_row_crop', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Utility', values: { colorway: 'harvest_red', accentColor: '', chassisLength: 3.4, equipmentKit: 'light_utility', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Ballast Open', values: { colorway: 'sunburst_yellow', accentColor: '', chassisLength: 4.2, equipmentKit: 'heavy_ballast', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Harvest Shift', values: { colorway: 'cobalt_blue', accentColor: '#00E5FF', chassisLength: 3.8, equipmentKit: 'heavy_ballast', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Red Orchard Open', values: { colorway: 'harvest_red', accentColor: '#FF9E2C', chassisLength: 4.0, equipmentKit: 'light_utility', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['farm_grain_trailer', 'farm_disc_harrow', 'farm_red_barn', 'farm_hay_bale_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildTelescopingPiston, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_green', 'harvest_red', 'cobalt_blue', 'sunburst_yellow'], 'meadow_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.4, 4.2, 3.8);
    const equipmentKit = pick(options.equipmentKit, ['full_row_crop', 'light_utility', 'heavy_ballast'], 'full_row_crop');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, equipmentKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_green: { body: '#2E7D32', stripe: '#EAB308', rim: '#EAB308', trim: '#282E36', frame: '#333A44', seat: '#3A342E', light: '#FF9E2C' },
        harvest_red: { body: '#C62828', stripe: '#F1F5F9', rim: '#DCE3EC', trim: '#252A32', frame: '#2E343D', seat: '#38332E', light: '#FF9E2C' },
        cobalt_blue: { body: '#1D5BB8', stripe: '#F8FAFC', rim: '#EDF2F7', trim: '#262C36', frame: '#2F3742', seat: '#32363E', light: '#00E5FF' },
        sunburst_yellow: { body: '#D99B16', stripe: '#222730', rim: '#3E4652', trim: '#23272F', frame: '#2D333C', seat: '#3A342E', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_green;
    const lightHex = resolveHex(accentColor, pal.light);
    const hasWeights = equipmentKit !== 'light_utility';
    const isHeavyBallast = equipmentKit === 'heavy_ballast';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        rWheelRear: 0.68 * S,
        tireWRear: 0.44 * S,
        trackHalfWRear: 1.06 * S,
        rWheelFront: 0.42 * S,
        tireWFront: 0.28 * S,
        trackHalfWFront: 0.88 * S,
        rearAxleZ: -chassisLength * 0.29 * S,
        frontAxleZ: chassisLength * 0.35 * S,
        frameW: 0.68 * S,
        frameBotY: 0.56 * S,
        frameTopY: 0.90 * S,
        cabHalfW: 0.66 * S,
        cabRoofHalfW: 0.58 * S,
        cabFloorY: 1.04 * S,
        cabBeltY: 1.48 * S,
        roofY: 2.38 * S,
        cabFrontZ: 0.30 * S,
        cabRearZ: -0.92 * S,
        doorFrontZ: 0.26 * S,
        doorRearZ: -0.26 * S,
        hoodW: 0.86 * S,
        hoodBotY: 0.88 * S,
        hoodTopY: 1.66 * S,
        hoodFrontZ: chassisLength * 0.35 * S + 0.34 * S,
        hasWeights,
        isHeavyBallast
    });

    const matBody = makeMat('mat_tractor_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.26, metalness: 0.14, hdrClearcoat: 0.72
    });
    const matTrim = makeMat('mat_tractor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_tractor_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.48, metalness: 0.48, hdrMetalness: 0.76, microKind: 'metal'
    });
    const matSteel = makeMat('mat_tractor_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_tractor_iron', 'metal_hardware', {
        color: '#2B313A', roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matSeat = makeMat('mat_tractor_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matTire = makeMat('mat_tractor_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_tractor_rim', 'primary_surface', {
        color: pal.rim, roughness: 0.30, metalness: 0.28, hdrMetalness: 0.52, aoAxis: 'radial_x'
    });
    const matHub = makeMat('mat_tractor_hub', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_tractor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tractor_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.06,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_tractor_beacon', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tractor_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalHoodSide = makeCanvasDecal('decal_hood_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(14, h * 0.36, w - 28, h * 0.26);
        ctx.fillStyle = '#181C22';
        ctx.fillRect(14, h * 0.62, w - 28, h * 0.10);
        ctx.fillStyle = '#14181E';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('AG-840 ROW', 34, h * 0.49, w - 120);
        ctx.fillStyle = pal.body;
        ctx.fillRect(w - 92, h * 0.39, 56, h * 0.20);
    }, { width: 512, height: 128, roughness: 0.35, metalness: 0.1 });

    const decalFrontBadge = makeCanvasDecal('decal_front_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.roundRect(16, 16, w - 32, h - 32, 22);
        ctx.fill();
        ctx.strokeStyle = '#1A1E24';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#1A1E24';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('840', w * 0.5, h * 0.52, w - 64);
    }, { width: 256, height: 160, roughness: 0.32, metalness: 0.18 });

    const decalSmv = makeCanvasDecal('decal_smv_triangle', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 18);
        ctx.lineTo(w - 22, h - 20);
        ctx.lineTo(22, h - 20);
        ctx.closePath();
        ctx.fillStyle = '#D92626';
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 58);
        ctx.lineTo(w - 58, h - 42);
        ctx.lineTo(58, h - 42);
        ctx.closePath();
        ctx.fillStyle = '#FF7A00';
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.25, metalness: 0.05 });

    const decalDash = makeCanvasDecal('decal_tractor_dash', (ctx, w, h) => {
        ctx.fillStyle = '#141921';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        for (const [cx, lbl, val] of [[110, 'RPM', '2100'], [256, 'KM/H', '18.4'], [402, 'PTO', '540']]) {
            ctx.beginPath();
            ctx.arc(cx, h * 0.52, 54, 0, Math.PI * 2);
            ctx.fillStyle = '#0B0F15';
            ctx.fill();
            ctx.strokeStyle = lightHex;
            ctx.lineWidth = 5;
            ctx.stroke();
            ctx.fillStyle = '#F8FAFC';
            ctx.font = 'bold 26px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(val, cx, h * 0.50, 86);
            ctx.fillStyle = '#94A3B8';
            ctx.font = 'bold 16px sans-serif';
            ctx.fillText(lbl, cx, h * 0.72, 80);
        }
    }, { width: 512, height: 192, transparent: false, roughness: 0.22, metalness: 0.05, emissive: '#1E293B', emissiveIntensity: nightMode ? 0.9 : 0.25, dayEmissive: '#1E293B', dayEmissiveIntensity: 0.25, nightEmissive: lightHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_green;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tractor_body) matByName.mat_tractor_body.color.set(p.body);
        if (matByName.mat_tractor_rim) matByName.mat_tractor_rim.color.set(p.rim);
        if (matByName.mat_tractor_trim) matByName.mat_tractor_trim.color.set(p.trim);
        if (matByName.mat_tractor_frame) matByName.mat_tractor_frame.color.set(p.frame);
        if (matByName.mat_tractor_seat) matByName.mat_tractor_seat.color.set(p.seat);
        if (matByName.mat_tractor_beacon) {
            matByName.mat_tractor_beacon.color.set(lx);
            setDayEmissive(matByName.mat_tractor_beacon, lx, 0.35);
            setNightEmissive(matByName.mat_tractor_beacon, lx, 1.6);
        }
        if (matByName.decal_tractor_dash) {
            setNightEmissive(matByName.decal_tractor_dash, lx, 0.85);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Heavy Cast-Iron Main Chassis Frame & Transmission Housing
    const frameStartZ = L.rearAxleZ - 0.36 * S;
    const frameEndZ = L.hoodFrontZ + 0.06 * S;
    const frameLen = frameEndZ - frameStartZ;
    const frameMidZ = (frameStartZ + frameEndZ) * 0.5;
    const mainFrame = markNamedPart(makeMesh('tractor_main_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.frameTopY - L.frameBotY, frameLen, 0.03 * S, 2, 2.4)), matFrame));
    mainFrame.position.set(0, (L.frameBotY + L.frameTopY) * 0.5, frameMidZ);
    chassisPivot.add(mainFrame);

    const diffCase = makeMesh('rear_differential_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.52 * S, 0.58 * S, 0.04 * S, 2, 2.4)), matFrame);
    diffCase.position.set(0, L.rWheelRear, L.rearAxleZ);
    chassisPivot.add(diffCase);

    const cabSubframe = makeMesh('cab_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 2.02, 0.14 * S, L.cabFrontZ - L.cabRearZ + 0.06 * S, 0.025 * S, 2, 2.5)), matTrim);
    cabSubframe.position.set(0, L.cabFloorY - 0.05 * S, (L.cabFrontZ + L.cabRearZ) * 0.5);
    chassisPivot.add(cabSubframe);

    // 2. Sculpted Sloping Row-Crop Engine Hood & Side Louvers
    const hoodStartZ = L.cabFrontZ - 0.06 * S;
    const hoodLen = L.hoodFrontZ - hoodStartZ;
    const hoodMidZ = (hoodStartZ + L.hoodFrontZ) * 0.5;
    const hoodPts = [
        [hoodStartZ, L.hoodBotY],
        [L.hoodFrontZ, L.hoodBotY + 0.02 * S],
        [L.hoodFrontZ, L.hoodTopY - 0.16 * S],
        [L.hoodFrontZ - 0.16 * S, L.hoodTopY - 0.10 * S],
        [hoodStartZ, L.hoodTopY]
    ];
    const hoodGeo = makeBeveledExtrude(hoodPts, L.hoodW, 0.045 * S, { axis: 'x', cornerRadius: 0.06 * S, bevelSegments: 2 });
    const hoodMesh = markNamedPart(makeMesh('tractor_engine_hood', bakeConvexEdgeHighlight(hoodGeo), matBody));
    chassisPivot.add(hoodMesh);
    hoodGeo.dispose();

    const hoodCrown = makeMesh('hood_top_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.54, 0.07 * S, hoodLen * 0.88, 0.02 * S, 2, 2.5)), matBody);
    hoodCrown.position.set(0, L.hoodTopY - 0.04 * S, hoodMidZ - 0.04 * S);
    hoodCrown.rotation.x = 0.065;
    chassisPivot.add(hoodCrown);

    const grillePanel = makeMesh('front_radiator_grille', makeRecessedPanel(L.hoodW * 0.72, 0.44 * S, 0.08 * S, 0.03 * S, 0.042 * S, 0.008 * S, { upAxis: '+z' }), matTrim);
    grillePanel.position.set(0, L.hoodBotY + 0.30 * S, L.hoodFrontZ + 0.01 * S);
    chassisPivot.add(grillePanel);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.hoodW * 0.62, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.5), matSteel);
        slat.position.set(0, L.hoodBotY + (0.16 + i * 0.095) * S, L.hoodFrontZ + 0.03 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`hood_side_louver_${tag}`, makeRecessedPanel(0.06 * S, 0.28 * S, hoodLen * 0.44, 0.022 * S, 0.028 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        louver.position.set(sgn * (L.hoodW * 0.5 + 0.008 * S), L.hoodBotY + 0.26 * S, hoodMidZ + 0.14 * S);
        chassisPivot.add(louver);

        mountSurfaceDecal(`decal_hood_${tag}`, hoodMesh, decalHoodSide, [hoodLen * 0.66, 0.16 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, offsetUV: [0, 0.18 * S], parent: chassisPivot
        });

        const hlHousing = makeMesh(`headlight_pod_${tag}`, makeRoundedBox(0.20 * S, 0.13 * S, 0.11 * S, 0.022 * S, 2, 2.5), matTrim);
        hlHousing.position.set(sgn * 0.26 * S, L.hoodBotY + 0.56 * S, L.hoodFrontZ - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.15 * S, 0.08 * S, 0.03 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.26 * S, L.hoodBotY + 0.56 * S, L.hoodFrontZ + 0.042 * S);
        chassisPivot.add(hlHousing, hlLens);
    }

    mountSurfaceDecal('decal_front_badge', grillePanel, decalFrontBadge, [0.22 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.005, offsetUV: [0, 0.15 * S], parent: chassisPivot
    });

    // 3. Front Ballast Weight Stack / Heavy Bumper (Structure Knob)
    const frontCarrier = makeMesh('front_weight_carrier', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.20 * S, 0.26 * S, 0.022 * S, 2, 2.5)), matDarkIron);
    frontCarrier.position.set(0, L.frameBotY + 0.12 * S, L.hoodFrontZ + 0.12 * S);
    chassisPivot.add(frontCarrier);

    if (L.hasWeights) {
        const slabCount = L.isHeavyBallast ? 10 : 8;
        const slabW = 0.068 * S;
        const gap = 0.008 * S;
        const totalW = slabCount * slabW + (slabCount - 1) * gap;
        for (let i = 0; i < slabCount; i++) {
            const x = -totalW * 0.5 + slabW * 0.5 + i * (slabW + gap);
            const slab = makeMesh(`front_ballast_slab_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(slabW, 0.34 * S, 0.24 * S, 0.012 * S, 1, 2.4)), matDarkIron);
            slab.position.set(x, L.frameBotY + 0.10 * S, L.hoodFrontZ + 0.25 * S);
            chassisPivot.add(slab);
        }
        const weightRod = makeMesh('front_ballast_pin', makeRoundedBox(totalW + 0.06 * S, 0.04 * S, 0.04 * S, 0.008 * S, 1, 2.4), matSteel);
        weightRod.position.set(0, L.frameBotY + 0.12 * S, L.hoodFrontZ + 0.25 * S);
        chassisPivot.add(weightRod);
    }
    if (L.isHeavyBallast) {
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`brush_guard_upright_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.38 * S, L.frameBotY + 0.20 * S, L.hoodFrontZ + 0.18 * S], [sgn * 0.36 * S, L.hoodTopY - 0.12 * S, L.hoodFrontZ + 0.16 * S], 0.024 * S, matDarkIron, { parent: chassisPivot });
        }
        makeStrutBetween('brush_guard_top_bar', [-0.37 * S, L.hoodTopY - 0.14 * S, L.hoodFrontZ + 0.16 * S], [0.37 * S, L.hoodTopY - 0.14 * S, L.hoodFrontZ + 0.16 * S], 0.022 * S, matDarkIron, { parent: chassisPivot });
        makeStrutBetween('brush_guard_mid_bar', [-0.37 * S, L.hoodBotY + 0.32 * S, L.hoodFrontZ + 0.17 * S], [0.37 * S, L.hoodBotY + 0.32 * S, L.hoodFrontZ + 0.17 * S], 0.020 * S, matDarkIron, { parent: chassisPivot });
    }

    // 4. Saddle Fuel Tank, Toolbox & Boarding Steps (Left/Right Asymmetry)
    const fuelTank = makeMesh('saddle_fuel_tank_l', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.42 * S, 0.72 * S, 0.04 * S, 2, 2.5)), matTrim);
    fuelTank.position.set(0.50 * S, L.frameBotY + 0.22 * S, 0.02 * S);
    const hydTank = makeMesh('hydraulic_reservoir_r', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.38 * S, 0.64 * S, 0.036 * S, 2, 2.5)), matTrim);
    hydTank.position.set(-0.49 * S, L.frameBotY + 0.20 * S, 0.02 * S);
    const toolbox = makeMesh('side_toolbox_l', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.18 * S, 0.36 * S, 0.02 * S, 2, 2.5)), matBody);
    toolbox.position.set(0.54 * S, L.frameTopY + 0.06 * S, 0.56 * S);
    chassisPivot.add(fuelTank, hydTank, toolbox);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, sy] of [0.54 * S, 0.78 * S].entries()) {
            const tread = makeMesh(`boarding_step_${tag}_${idx}`, makeRoundedBox(0.18 * S, 0.034 * S, 0.42 * S, 0.008 * S, 1, 2.5), matSteel);
            tread.position.set(sgn * 0.68 * S, sy, 0.02 * S);
            chassisPivot.add(tread);
        }
        makeStrutBetween(`step_rail_f_${tag}`, [sgn * 0.64 * S, 0.52 * S, 0.20 * S], [sgn * 0.60 * S, L.cabFloorY, 0.20 * S], 0.016 * S, matDarkIron, { parent: chassisPivot });
        makeStrutBetween(`step_rail_r_${tag}`, [sgn * 0.64 * S, 0.52 * S, -0.16 * S], [sgn * 0.60 * S, L.cabFloorY, -0.16 * S], 0.016 * S, matDarkIron, { parent: chassisPivot });
    }

    // 5. Hero Asymmetric Vertical Diesel Exhaust Stack (Right A-Pillar) & Air Intake Snorkel (Left)
    const exhaustBase = makeMesh('exhaust_muffler_can', makeLatheProfile([[0, 0], [0.085 * S, 0.02 * S], [0.095 * S, 0.10 * S], [0.095 * S, 0.56 * S], [0.065 * S, 0.62 * S], [0, 0.62 * S]], 12), matDarkIron);
    exhaustBase.position.set(-0.56 * S, L.frameTopY + 0.06 * S, L.cabFrontZ + 0.08 * S);
    chassisPivot.add(exhaustBase);
    makeStrutBetween('exhaust_manifold_bridge', [-0.36 * S, L.hoodBotY + 0.22 * S, L.cabFrontZ + 0.10 * S], [-0.56 * S, L.frameTopY + 0.26 * S, L.cabFrontZ + 0.08 * S], 0.042 * S, matDarkIron, { parent: chassisPivot });

    const stackPts = [
        [-0.56 * S, L.frameTopY + 0.64 * S, L.cabFrontZ + 0.08 * S],
        [-0.56 * S, L.roofY - 0.18 * S, L.cabFrontZ + 0.08 * S],
        [-0.58 * S, L.roofY + 0.12 * S, L.cabFrontZ + 0.06 * S],
        [-0.68 * S, L.roofY + 0.22 * S, L.cabFrontZ + 0.02 * S]
    ];
    const exhaustStack = markNamedPart(makeMesh('vertical_exhaust_stack', makeTaperedTube(stackPts, [0.048 * S, 0.046 * S, 0.044 * S, 0.042 * S], 14, 10), matSteel));
    chassisPivot.add(exhaustStack);
    makeStrutBetween('exhaust_pillar_clamp', [-0.56 * S, L.cabBeltY + 0.20 * S, L.cabFrontZ + 0.08 * S], [-L.cabHalfW + 0.06 * S, L.cabBeltY + 0.20 * S, L.cabFrontZ - 0.02 * S], 0.016 * S, matDarkIron, { parent: chassisPivot });

    const intakePts = [
        [0.44 * S, L.hoodBotY + 0.36 * S, L.cabFrontZ + 0.06 * S],
        [0.54 * S, L.cabBeltY + 0.12 * S, L.cabFrontZ + 0.04 * S],
        [0.54 * S, L.roofY - 0.28 * S, L.cabFrontZ + 0.02 * S]
    ];
    const intakeTube = makeMesh('air_intake_snorkel', makeTaperedTube(intakePts, 0.036 * S, 10, 8), matTrim);
    const intakeCap = makeMesh('air_intake_precleaner', makeLatheProfile([[0, 0], [0.075 * S, 0.01 * S], [0.082 * S, 0.09 * S], [0.060 * S, 0.11 * S], [0, 0.11 * S]], 12), matTrim);
    intakeCap.position.set(0.54 * S, L.roofY - 0.29 * S, L.cabFrontZ + 0.02 * S);
    chassisPivot.add(intakeTube, intakeCap);

    // 6. High-Visibility ROPS Cab Greenhouse, Openable Doors, Mirrors & Operator Interior
    const gh = buildVehicleGreenhouse('tractor_cab_gh', chassisPivot, {
        scale: S, beltlineY: L.cabBeltY, roofY: L.roofY,
        cabinHalfW: L.cabHalfW, roofHalfW: L.cabRoofHalfW,
        frontBotZ: L.cabFrontZ, frontTopZ: L.cabFrontZ - 0.14 * S,
        rearBotZ: L.cabRearZ, rearTopZ: L.cabRearZ + 0.10 * S,
        roofThick: 0.11 * S, pillarRadius: 0.036 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    const cabLowerWallR = makeMesh('cab_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.96, L.cabBeltY - L.cabFloorY + 0.04 * S, 0.14 * S, 0.024 * S, 2, 2.5)), matTrim);
    cabLowerWallR.position.set(0, (L.cabBeltY + L.cabFloorY) * 0.5, L.cabRearZ + 0.05 * S);
    const cabLowerWallF = makeMesh('cab_front_firewall', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.92, L.cabBeltY - L.cabFloorY + 0.04 * S, 0.12 * S, 0.022 * S, 2, 2.5)), matTrim);
    cabLowerWallF.position.set(0, (L.cabBeltY + L.cabFloorY) * 0.5, L.cabFrontZ - 0.05 * S);
    chassisPivot.add(cabLowerWallR, cabLowerWallF);

    mountSurfaceDecal('decal_smv_rear', cabLowerWallR, decalSmv, [0.34 * S, 0.30 * S], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0.02 * S], parent: chassisPivot
    });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.cabFloorY, beltlineY: L.cabBeltY, bodyHalfW: L.cabHalfW,
            openAmount, maxOpenDeg: 68
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    // Centerline Operator Station (Single Air-Suspension Seat + Steering Column + Console)
    const seatBase = makeMesh('operator_seat_pedestal', makeRoundedBox(0.32 * S, 0.24 * S, 0.34 * S, 0.02 * S, 1, 2.5), matDarkIron);
    seatBase.position.set(0, L.cabFloorY + 0.14 * S, -0.34 * S);
    const seatCushion = makeMesh('operator_seat_cushion', makeRoundedBox(0.46 * S, 0.12 * S, 0.44 * S, 0.035 * S, 2, 2.4), matSeat);
    seatCushion.position.set(0, L.cabFloorY + 0.30 * S, -0.34 * S);
    const seatBack = makeMesh('operator_seat_back', makeRoundedBox(0.44 * S, 0.52 * S, 0.11 * S, 0.032 * S, 2, 2.4), matSeat);
    seatBack.position.set(0, L.cabFloorY + 0.58 * S, -0.52 * S);
    seatBack.rotation.x = -0.14;
    const seatHeadrest = makeMesh('operator_seat_headrest', makeRoundedBox(0.24 * S, 0.15 * S, 0.09 * S, 0.025 * S, 2, 2.4), matSeat);
    seatHeadrest.position.set(0, L.cabFloorY + 0.90 * S, -0.56 * S);
    const consoleArm = makeMesh('operator_control_console', makeRoundedBox(0.18 * S, 0.24 * S, 0.48 * S, 0.02 * S, 2, 2.5), matTrim);
    consoleArm.position.set(-0.34 * S, L.cabFloorY + 0.42 * S, -0.26 * S);
    chassisPivot.add(seatBase, seatCushion, seatBack, seatHeadrest, consoleArm);

    for (let i = 0; i < 3; i++) {
        const lever = makeMesh(`hydraulic_lever_${i}`, makeRoundedBox(0.024 * S, 0.14 * S, 0.024 * S, 0.006 * S, 1, 2.4), i === 0 ? matBeacon : matSteel);
        lever.position.set(-0.34 * S, L.cabFloorY + 0.58 * S, (-0.14 - i * 0.09) * S);
        lever.rotation.x = 0.22;
        chassisPivot.add(lever);
    }

    const dashPod = makeMesh('cab_dashboard_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.30 * S, 0.26 * S, 0.026 * S, 2, 2.5)), matTrim);
    dashPod.position.set(0, L.cabFloorY + 0.46 * S, L.cabFrontZ - 0.18 * S);
    chassisPivot.add(dashPod);
    mountSurfaceDecal('decal_dash_cluster', dashPod, decalDash, [0.42 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.04 * S], parent: chassisPivot
    });

    makeStrutBetween('steering_column', [0, L.cabFloorY + 0.34 * S, L.cabFrontZ - 0.14 * S], [0, L.cabFloorY + 0.66 * S, L.cabFrontZ - 0.34 * S], 0.032 * S, matDarkIron, { parent: chassisPivot });
    const steerRimGeo = new THREE.TorusGeometry(0.17 * S, 0.020 * S, 8, 18);
    const steerRim = makeMesh('steering_wheel_rim', steerRimGeo, matTrim);
    steerRim.position.set(0, L.cabFloorY + 0.67 * S, L.cabFrontZ - 0.35 * S);
    steerRim.rotation.x = -0.92;
    chassisPivot.add(steerRim);
    steerRimGeo.dispose();

    // 7. Roof Overhang Cap, Worklight Rack, Rotary Warning Beacon & Whip Antenna
    const roofCap = makeMesh('cab_roof_canopy_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.cabRoofHalfW * 2.18, 0.10 * S, (L.cabFrontZ - L.cabRearZ) * 0.96, 0.035 * S, 2, 2.5)), matBody);
    roofCap.position.set(0, L.roofY + 0.035 * S, (L.cabFrontZ + L.cabRearZ) * 0.5 - 0.02 * S);
    chassisPivot.add(roofCap);

    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_pivot', chassisPivot, [0.42 * S, L.roofY + 0.08 * S, L.cabRearZ + 0.24 * S], {
        role: 'rotary_beacon', axes: ['y'], idleMotion: { spinRpm: 45, spinAxis: 'y' }
    }));
    const beaconBase = makeMesh('beacon_stem', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.042 * S, 0.06 * S], [0, 0.06 * S]], 10), matDarkIron);
    const beaconDome = makeMesh('beacon_amber_dome', makeLatheProfile([[0, 0.055 * S], [0.052 * S, 0.06 * S], [0.050 * S, 0.16 * S], [0.032 * S, 0.19 * S], [0, 0.195 * S]], 12), matBeacon, false);
    beaconPivot.add(beaconBase, beaconDome);

    makeStrutBetween('roof_whip_antenna', [-0.46 * S, L.roofY + 0.07 * S, L.cabRearZ + 0.20 * S], [-0.48 * S, L.roofY + 0.56 * S, L.cabRearZ + 0.10 * S], [0.012 * S, 0.005 * S], matDarkIron, { parent: chassisPivot });

    if (L.hasWeights) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fPod = makeMesh(`roof_worklight_f_${tag}`, makeRoundedBox(0.14 * S, 0.08 * S, 0.07 * S, 0.014 * S, 1, 2.5), matTrim);
            fPod.position.set(sgn * 0.38 * S, L.roofY + 0.03 * S, L.cabFrontZ - 0.06 * S);
            const fLens = makeMesh(`roof_worklight_f_lens_${tag}`, makeRoundedBox(0.10 * S, 0.05 * S, 0.02 * S, 0.006 * S, 1, 2.5), matHeadlight, false);
            fLens.position.set(sgn * 0.38 * S, L.roofY + 0.03 * S, L.cabFrontZ - 0.02 * S);
            const rPod = makeMesh(`roof_worklight_r_${tag}`, makeRoundedBox(0.14 * S, 0.08 * S, 0.07 * S, 0.014 * S, 1, 2.5), matTrim);
            rPod.position.set(sgn * 0.34 * S, L.roofY + 0.03 * S, L.cabRearZ + 0.04 * S);
            const rLens = makeMesh(`roof_worklight_r_lens_${tag}`, makeRoundedBox(0.10 * S, 0.05 * S, 0.02 * S, 0.006 * S, 1, 2.5), matHeadlight, false);
            rLens.position.set(sgn * 0.34 * S, L.roofY + 0.03 * S, L.cabRearZ + 0.00 * S);
            chassisPivot.add(fPod, fLens, rPod, rLens);
        }
    }

    // 8. Curved Rear Mudguard Fenders & Tail Lamps
    const fenderArcPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = -0.35 + (i / 10) * 2.18;
        const rad = L.rWheelRear + 0.095 * S;
        fenderArcPts.push([L.rearAxleZ + Math.cos(ang) * rad, L.rWheelRear + Math.sin(ang) * rad]);
    }
    const fenderRing = [...fenderArcPts];
    for (let i = fenderArcPts.length - 1; i >= 0; i--) {
        const [pz, py] = fenderArcPts[i];
        const dz = pz - L.rearAxleZ;
        const dy = py - L.rWheelRear;
        const mag = Math.hypot(dz, dy) || 1;
        fenderRing.push([pz + (dz / mag) * 0.042 * S, py + (dy / mag) * 0.042 * S]);
    }
    const fenderGeo = makeBeveledExtrude(fenderRing, L.tireWRear + 0.08 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fender = makeMesh(`rear_fender_${tag}`, fenderGeo, matBody);
        fender.position.set(sgn * L.trackHalfWRear, 0, 0);
        chassisPivot.add(fender);

        makeStrutBetween(`fender_stay_f_${tag}`, [sgn * (L.cabHalfW - 0.02 * S), L.cabFloorY + 0.06 * S, L.rearAxleZ + 0.36 * S], [sgn * (L.trackHalfWRear - 0.14 * S), L.rWheelRear + 0.62 * S, L.rearAxleZ + 0.36 * S], 0.024 * S, matDarkIron, { parent: chassisPivot });
        makeStrutBetween(`fender_stay_r_${tag}`, [sgn * (L.cabHalfW - 0.02 * S), L.cabFloorY + 0.10 * S, L.rearAxleZ - 0.24 * S], [sgn * (L.trackHalfWRear - 0.14 * S), L.rWheelRear + 0.66 * S, L.rearAxleZ - 0.24 * S], 0.024 * S, matDarkIron, { parent: chassisPivot });

        const tlPod = makeMesh(`taillight_pod_${tag}`, makeRoundedBox(0.18 * S, 0.11 * S, 0.08 * S, 0.016 * S, 1, 2.5), matTrim);
        tlPod.position.set(sgn * (L.trackHalfWRear - 0.04 * S), L.rWheelRear + 0.56 * S, L.rearAxleZ - 0.62 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.13 * S, 0.065 * S, 0.026 * S, 0.008 * S, 1, 2.5), matTailLight, false);
        tlLens.position.set(sgn * (L.trackHalfWRear - 0.04 * S), L.rWheelRear + 0.56 * S, L.rearAxleZ - 0.655 * S);
        chassisPivot.add(tlPod, tlLens);
    }
    fenderGeo.dispose();

    // 9. Articulated Rear 3-Point Hydraulic Hitch & Telescoping Lift Cylinders
    const ptoHousing = makeMesh('rear_pto_housing', makeRoundedBox(0.28 * S, 0.24 * S, 0.16 * S, 0.022 * S, 2, 2.5), matDarkIron);
    ptoHousing.position.set(0, L.rWheelRear - 0.06 * S, L.rearAxleZ - 0.32 * S);
    const rockshaftBar = makeMesh('hitch_rockshaft_housing', makeRoundedBox(0.76 * S, 0.16 * S, 0.18 * S, 0.024 * S, 2, 2.5), matFrame);
    rockshaftBar.position.set(0, L.rWheelRear + 0.30 * S, L.rearAxleZ - 0.28 * S);
    chassisPivot.add(ptoHousing, rockshaftBar);

    const hitchPivot = markNamedPart(mountPivotAtLocal('hitch_pivot', chassisPivot, [0, L.rWheelRear - 0.18 * S, L.rearAxleZ - 0.32 * S], {
        role: 'rear_hitch', axes: ['x'], limitsDeg: { x: [-28, 22] }
    }));
    const hitchOffset = makeOffsetGroup(hitchPivot, 'hitch_offset', { rot: [openAmount * 0.32, 0, 0] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`hitch_lower_arm_${tag}`, [sgn * 0.30 * S, 0, 0.04 * S], [sgn * 0.36 * S, -0.06 * S, -0.56 * S], 0.036 * S, matDarkIron, { parent: hitchOffset });
        const ballEnd = makeMesh(`hitch_ball_end_${tag}`, makeRoundedBox(0.09 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.5), matSteel);
        ballEnd.position.set(sgn * 0.36 * S, -0.06 * S, -0.56 * S);
        hitchOffset.add(ballEnd);
        buildTelescopingPiston(
            `hitch_lift_piston_${tag}`,
            chassisPivot, [sgn * 0.32 * S, L.rWheelRear + 0.28 * S, L.rearAxleZ - 0.32 * S],
            hitchOffset, [sgn * 0.34 * S, -0.02 * S, -0.32 * S],
            [0.030 * S, 0.018 * S],
            { cylinder: matBody, rod: matSteel },
            { maxStrokeRatio: 1.8 }
        );
    }
    const drawbar = makeMesh('hitch_cross_drawbar', makeRoundedBox(0.76 * S, 0.06 * S, 0.08 * S, 0.012 * S, 1, 2.5), matDarkIron);
    drawbar.position.set(0, -0.06 * S, -0.54 * S);
    hitchOffset.add(drawbar);
    makeStrutBetween('hitch_top_link', [0, L.rWheelRear + 0.24 * S, L.rearAxleZ - 0.30 * S], [0, L.rWheelRear + 0.14 * S, L.rearAxleZ - 0.78 * S], 0.024 * S, matSteel, { parent: chassisPivot });

    // 10. Heavy Axles & Agricultural Chevron-Lug Wheels (Zero-Clip, Radial AO)
    makeStrutBetween('rear_axle_trumpet', [-L.trackHalfWRear, L.rWheelRear, L.rearAxleZ], [L.trackHalfWRear, L.rWheelRear, L.rearAxleZ], 0.095 * S, matFrame, { parent: chassisPivot });

    const frontBolster = makeMesh('front_axle_bolster', makeRoundedBox(0.36 * S, 0.24 * S, 0.30 * S, 0.025 * S, 2, 2.5), matFrame);
    frontBolster.position.set(0, L.rWheelFront + 0.14 * S, L.frontAxleZ);
    chassisPivot.add(frontBolster);
    makeStrutBetween('front_axle_beam', [-L.trackHalfWFront, L.rWheelFront, L.frontAxleZ], [L.trackHalfWFront, L.rWheelFront, L.frontAxleZ], 0.058 * S, matFrame, { parent: chassisPivot });
    makeStrutBetween('front_tie_rod', [-L.trackHalfWFront + 0.06 * S, L.rWheelFront - 0.04 * S, L.frontAxleZ - 0.09 * S], [L.trackHalfWFront - 0.06 * S, L.rWheelFront - 0.04 * S, L.frontAxleZ - 0.09 * S], 0.018 * S, matSteel, { parent: chassisPivot });

    function buildAgWheel(namePrefix, parentPivot, rWheel, tireW, lugCount, side, addIronWeight) {
        const sgn = side === 'l' ? 1 : -1;
        const rRim = rWheel * 0.56;
        const halfW = tireW * 0.5;
        const tirePts = [
            [0, -halfW * 0.65], [rRim * 0.96, -halfW * 0.65], [rRim * 0.96, -halfW * 0.88],
            [rWheel * 0.92, -halfW], [rWheel * 0.97, -halfW * 0.82],
            [rWheel * 0.97, halfW * 0.82], [rWheel * 0.92, halfW],
            [rRim * 0.96, halfW * 0.88], [rRim * 0.96, halfW * 0.65], [0, halfW * 0.65]
        ];
        const tireGeo = makeLatheProfile(tirePts, 20);
        tireGeo.rotateZ(-Math.PI * 0.5);
        parentPivot.add(makeMesh(`${namePrefix}_tire`, tireGeo, matTire));
        tireGeo.dispose();

        const rimPts = [
            [0, -halfW * 0.58], [rRim * 0.70, -halfW * 0.58], [rRim * 1.02, -halfW * 0.72],
            [rRim * 1.02, halfW * 0.72], [rRim * 0.68, halfW * 0.44],
            [rRim * 0.42, halfW * 0.56], [0, halfW * 0.56]
        ];
        const rimGeo = makeLatheProfile(rimPts, 16);
        rimGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        parentPivot.add(makeMesh(`${namePrefix}_rim`, rimGeo, matRim));
        rimGeo.dispose();

        const hubPts = [[0, -halfW * 0.48], [rRim * 0.34, -halfW * 0.48], [rRim * 0.32, halfW * 0.74], [rRim * 0.20, halfW * 0.80], [0, halfW * 0.80]];
        const hubGeo = makeLatheProfile(hubPts, 12);
        hubGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        parentPivot.add(makeMesh(`${namePrefix}_hub`, hubGeo, matHub));
        hubGeo.dispose();

        if (addIronWeight) {
            const wtGeo = makeLatheProfile([[0, halfW * 0.36], [rRim * 0.74, halfW * 0.36], [rRim * 0.72, halfW * 0.68], [0, halfW * 0.68]], 14);
            wtGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
            parentPivot.add(makeMesh(`${namePrefix}_cast_weight`, wtGeo, matDarkIron));
            wtGeo.dispose();
        }

        const lugLen = tireW * 0.46;
        const lugGeo = makeRoundedBox(lugLen, 0.044 * S, 0.056 * S, 0.01 * S, 1, 2.4);
        for (let i = 0; i < lugCount; i++) {
            const ang = (i / lugCount) * Math.PI * 2;
            const sideSign = i % 2 === 0 ? 1 : -1;
            const lug = makeMesh(`${namePrefix}_lug_${i}`, lugGeo, matTire, false);
            const rPos = rWheel - 0.018 * S;
            lug.position.set(sideSign * tireW * 0.21, Math.cos(ang) * rPos, Math.sin(ang) * rPos);
            lug.rotation.set(ang, sideSign * 0.42, 0);
            parentPivot.add(lug);
        }
        lugGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const steerPivot = markNamedPart(mountPivotAtLocal(`steer_f${side}_pivot`, chassisPivot, [sgn * L.trackHalfWFront, L.rWheelFront, L.frontAxleZ], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const wfPivot = markNamedPart(mountPivotAtLocal(`wheel_f${side}_pivot`, steerPivot, [0, 0, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildAgWheel(`wheel_f${side}`, wfPivot, L.rWheelFront, L.tireWFront, 10, side, false);

        const wrPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackHalfWRear, L.rWheelRear, L.rearAxleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildAgWheel(`wheel_r${side}`, wrPivot, L.rWheelRear, L.tireWRear, 14, side, L.isHeavyBallast);
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.cabFloorY + 0.36 * S, -0.34 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('hitch_point', hitchOffset, [0, -0.06 * S, -0.58 * S], [0, Math.PI, 0], { accepts: ['tool', 'prop_small'] });
    addSocket('exhaust_fx', chassisPivot, [-0.68 * S, L.roofY + 0.22 * S, L.cabFrontZ + 0.02 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_tractor_chassis', type: 'box', parentNode: chassisPivot,
        center: [0, 0.84 * S, 0.14 * S],
        halfExtents: [L.trackHalfWRear + L.tireWRear * 0.5, 0.84 * S, L.length * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_tractor_cab', type: 'box', parentNode: chassisPivot,
        center: [0, (L.cabFloorY + L.roofY) * 0.5, (L.cabFrontZ + L.cabRearZ) * 0.5],
        halfExtents: [L.cabHalfW + 0.04 * S, (L.roofY - L.cabFloorY) * 0.5 + 0.05 * S, (L.cabFrontZ - L.cabRearZ) * 0.5 + 0.04 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_tractor_hitch', type: 'box', parentNode: hitchOffset,
        center: [0, -0.04 * S, -0.30 * S],
        halfExtents: [0.40 * S, 0.14 * S, 0.32 * S],
        layer: 'vehicle'
    });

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
            wheelRadius: Number(L.rWheelRear.toFixed(4)),
            frontWheelRadius: Number(L.rWheelFront.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}