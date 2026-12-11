// Asset: railway_artillery_car | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Armored heavy railway artillery car with dual 2-axle flanged bogies, elevated trunnion turret, telescoping elevation rams, prismatic recoil barrel, and rear munitions casemate.
// Rig: wheeled_vehicle (chassis_pivot -> bogie_f/r_pivot -> wheel_*_pivot, turret_pivot -> barrel_pitch_pivot -> recoil_pivot, hatch_pivot).

export const meta = {
    id: 'railway_artillery_car',
    name: 'Railway Artillery Car',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_artillery', 'rail_mounted'],
    sceneTags: ['military', 'railway', 'artillery', 'armored_train', 'heavy_ordnance', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_olive', options: ['iron_olive', 'steel_gray', 'desert_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.2, step: 0.4 },
        hasArmorSkirts: { type: 'boolean', group: 'structure', default: true },
        elevationRatio: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Siege Ready', values: { colorway: 'iron_olive', accentColor: '', carLength: 6.4, hasArmorSkirts: true, elevationRatio: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Railgun', values: { colorway: 'steel_gray', accentColor: '', carLength: 5.6, hasArmorSkirts: false, elevationRatio: 0.1, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Siege Battery', values: { colorway: 'iron_olive', accentColor: '#FF9E2C', carLength: 7.2, hasArmorSkirts: true, elevationRatio: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Bombardment', values: { colorway: 'steel_gray', accentColor: '#00E5FF', carLength: 6.4, hasArmorSkirts: true, elevationRatio: 0.65, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Stripped Car', values: { colorway: 'desert_ochre', accentColor: '#FF9E2C', carLength: 6.8, hasArmorSkirts: false, elevationRatio: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_rail_track_segment', 'armored_locomotive_engine', 'munitions_supply_wagon', 'railway_signal_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        buildElevatedTurret, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_olive', 'steel_gray', 'desert_ochre'], 'iron_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 5.6, 7.2, 6.4);
    const hasArmorSkirts = options.hasArmorSkirts !== undefined ? Boolean(options.hasArmorSkirts) : true;
    const elevationRatio = clamp(options.elevationRatio, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasArmorSkirts, elevationRatio, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_olive: { armor: '#4E5B45', trim: '#2E3430', frame: '#343A40', accent: '#FF9E2C', stripe: '#D4A24C' },
        steel_gray: { armor: '#535D6B', trim: '#292F38', frame: '#323842', accent: '#00E5FF', stripe: '#E0A83E' },
        desert_ochre: { armor: '#B69566', trim: '#4B3E2E', frame: '#3A352F', accent: '#FF9E2C', stripe: '#C93B4B' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_olive;
    const glowHex = resolveHex(accentColor, pal.accent);

    const rWheel = 0.36 * S;
    const length = carLength * S;
    const halfL = length * 0.5;
    const width = 2.32 * S;
    const halfW = width * 0.5;
    const deckBottomY = rWheel * 2 + 0.14 * S;
    const deckH = 0.36 * S;
    const deckTopY = deckBottomY + deckH;
    const bogieOffsetZ = length * 0.315;
    const bogieAxleHalfSpan = 0.58 * S;
    const casemateH = 0.54 * S;
    const casemateTopY = deckTopY + casemateH;
    const casemateZ = -halfL + 1.18 * S;
    const turretZ = 0.38 * S;

    const L = strictLayout({
        S, length, halfL, width, halfW,
        rWheel, rFlange: rWheel + 0.055 * S, wheelTreadW: 0.13 * S,
        trackGaugeHalfW: 0.74 * S,
        bogieOffsetZ, bogieAxleHalfSpan,
        bogieFrameY: rWheel + 0.06 * S,
        deckBottomY, deckH, deckTopY,
        casemateW: width * 0.80, casemateD: 1.56 * S, casemateH, casemateTopY, casemateZ,
        turretZ, turretBaseY: deckTopY + 0.58 * S,
        barrelLen: (2.85 + (carLength - 5.6) * 0.55) * S,
        rBarrelBase: 0.19 * S, rBarrelTip: 0.115 * S,
        elevRad: (4 + elevationRatio * 34) * (Math.PI / 180),
        recoilStroke: 0.40 * S,
        hasArmorSkirts
    });

    const matArmor = makeMat('mat_rail_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.42,
        hdrClearcoat: 0.24, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_rail_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.18, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_rail_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.52, metalness: 0.44, hdrMetalness: 0.74
    });
    const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWheelSteel = makeMat('mat_rail_wheel', 'metal_hardware', {
        color: '#7B848F', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_rail_hub', 'secondary_trim', {
        color: '#343A42', roughness: 0.56, metalness: 0.36, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_rail_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_rail_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_rail_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_rail_headlight', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_rail_taillight', 'emissive_core', {
        color: '#FF3242', roughness: 0.14, metalness: 0.06,
        emissive: '#FF3242', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF3242', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF3242', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalSideStencil = makeCanvasDecal('decal_rail_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(20 + i * 28, h * 0.22);
            ctx.lineTo(36 + i * 28, h * 0.22);
            ctx.lineTo(24 + i * 28, h * 0.78);
            ctx.lineTo(8 + i * 28, h * 0.78);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RAIL-07', 150, h * 0.42, 330);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('HEAVY ORDNANCE DIV.', 152, h * 0.72, 330);
    }, { width: 512, height: 192, roughness: 0.52 });

    const decalTurretEmblem = makeCanvasDecal('decal_turret_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 48);
        ctx.lineTo(w * 0.68, h * 0.52);
        ctx.lineTo(w * 0.5, h * 0.80);
        ctx.lineTo(w * 0.32, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1E232A';
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.52, w * 0.30);
    }, { width: 256, height: 256, roughness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_olive;
        const lx = rHex(applied.accentColor, p.accent);
        if (matByName.mat_rail_armor) matByName.mat_rail_armor.color.set(p.armor);
        if (matByName.mat_rail_trim) matByName.mat_rail_trim.color.set(p.trim);
        if (matByName.mat_rail_frame) matByName.mat_rail_frame.color.set(p.frame);
        if (matByName.mat_rail_headlight) {
            matByName.mat_rail_headlight.color.set(lx);
            setDayEmissive(matByName.mat_rail_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_rail_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Armored Flatbed Chassis & Girder Hull
    const mainHull = markNamedPart(makeMesh(
        'railcar_main_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width, L.deckH, L.length, 0.045 * S, 2, 2.35)),
        matArmor
    ));
    mainHull.position.set(0, L.deckBottomY + L.deckH * 0.5, 0);
    chassisPivot.add(mainHull);

    const underSpine = makeMesh(
        'chassis_under_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.16 * S, L.length * 0.90, 0.025 * S, 2, 2.5)),
        matFrame
    );
    underSpine.position.set(0, L.deckBottomY - 0.05 * S, 0);
    chassisPivot.add(underSpine);

    const upperDeckPlate = makeMesh(
        'chassis_upper_deck_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.12 * S, 0.06 * S, L.length - 0.14 * S, 0.018 * S, 2, 2.5)),
        matTrim
    );
    upperDeckPlate.position.set(0, L.deckTopY + 0.022 * S, 0);
    chassisPivot.add(upperDeckPlate);

    // Side recessed maintenance hatches & deck catwalk rails
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, zPos] of [-0.65 * S, 0.95 * S].entries()) {
            const hatch = makeMesh(
                `side_service_hatch_${tag}_${idx}`,
                makeRecessedPanel(0.06 * S, 0.22 * S, 0.72 * S, 0.025 * S, 0.026 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
                matTrim
            );
            hatch.position.set(sgn * (L.halfW - 0.01 * S), L.deckBottomY + L.deckH * 0.5, zPos);
            chassisPivot.add(hatch);
        }
        const toeRail = makeMesh(
            `deck_toe_rail_${tag}`,
            makeRoundedBox(0.055 * S, 0.075 * S, L.length * 0.84, 0.012 * S, 2, 2.6),
            matFrame
        );
        toeRail.position.set(sgn * (L.halfW - 0.09 * S), L.deckTopY + 0.065 * S, 0);
        chassisPivot.add(toeRail);

        mountSurfaceDecal(`rail_stencil_${tag}`, mainHull, decalSideStencil, [1.35 * S, 0.28 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0.18 * S, 0], conformToSurface: 'auto'
        });
    }

    // 2. Front & Rear Buffer Beams, Spring Buffers, Knuckle Couplers & Signal Lamps
    const bufferGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.05 * S], [0.062 * S, 0.06 * S],
        [0.062 * S, 0.22 * S], [0.145 * S, 0.24 * S], [0.145 * S, 0.28 * S], [0, 0.29 * S]
    ], 14);
    bufferGeo.rotateX(Math.PI * 0.5);

    for (const endSgn of [-1, 1]) {
        const endTag = endSgn > 0 ? 'front' : 'rear';
        const beam = makeMesh(
            `buffer_beam_${endTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.30 * S, 0.16 * S, 0.024 * S, 2, 2.4)),
            matFrame
        );
        beam.position.set(0, L.deckBottomY + 0.14 * S, endSgn * (L.halfL + 0.04 * S));
        chassisPivot.add(beam);

        const coupler = makeMesh(
            `rail_coupler_${endTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.32 * S, 0.028 * S, 2, 2.3)),
            matSteel
        );
        coupler.position.set(0, L.deckBottomY + 0.10 * S, endSgn * (L.halfL + 0.22 * S));
        chassisPivot.add(coupler);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const buf = makeMesh(`buffer_${endTag}_${sideTag}`, bufferGeo, matSteel);
            buf.position.set(sgn * 0.72 * S, L.deckBottomY + 0.14 * S, endSgn * (L.halfL + 0.08 * S));
            if (endSgn < 0) buf.rotation.y = Math.PI;
            chassisPivot.add(buf);

            const lampBezel = makeMesh(
                `lamp_bezel_${endTag}_${sideTag}`,
                makeRecessedPanel(0.20 * S, 0.16 * S, 0.08 * S, 0.024 * S, 0.032 * S, 0.008 * S),
                matTrim
            );
            lampBezel.position.set(sgn * 0.88 * S, L.deckTopY - 0.09 * S, endSgn * (L.halfL + 0.02 * S));
            if (endSgn < 0) lampBezel.rotation.y = Math.PI;
            const lampLens = makeMesh(
                `lamp_lens_${endTag}_${sideTag}`,
                makeRoundedBox(0.13 * S, 0.09 * S, 0.028 * S, 0.012 * S, 1, 2.6),
                endSgn > 0 ? matHeadlight : matTailLight,
                false
            );
            lampLens.position.set(sgn * 0.88 * S, L.deckTopY - 0.09 * S, endSgn * (L.halfL + 0.05 * S));
            chassisPivot.add(lampBezel, lampLens);
        }
    }
    bufferGeo.dispose();

    // Front armored plow apron
    const plowPts = [[-L.halfW * 0.84, 0], [L.halfW * 0.84, 0], [L.halfW * 0.64, -0.34 * S], [-L.halfW * 0.64, -0.34 * S]];
    const frontPlow = makeMesh(
        'front_rail_plow',
        bakeConvexEdgeHighlight(makeBeveledExtrude(plowPts, 0.12 * S, 0.018 * S, { axis: 'z', bevelSegments: 2 })),
        matTrim
    );
    frontPlow.rotation.x = -0.32;
    frontPlow.position.set(0, L.deckBottomY - 0.04 * S, L.halfL - 0.08 * S);
    chassisPivot.add(frontPlow);

    // 3. Dual 2-Axle Heavy Flanged Railway Bogies (8 Wheels Total)
    const wheelGeo = makeLatheProfile([
        [0, -L.wheelTreadW * 0.55],
        [L.rFlange, -L.wheelTreadW * 0.55],
        [L.rFlange, -L.wheelTreadW * 0.34],
        [L.rWheel, -L.wheelTreadW * 0.30],
        [L.rWheel, L.wheelTreadW * 0.50],
        [L.rWheel * 0.82, L.wheelTreadW * 0.50],
        [L.rWheel * 0.78, L.wheelTreadW * 0.24],
        [L.rWheel * 0.36, L.wheelTreadW * 0.24],
        [L.rWheel * 0.34, L.wheelTreadW * 0.55],
        [0, L.wheelTreadW * 0.55]
    ], 18);
    wheelGeo.rotateZ(-Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.055 * S], [0.08 * S, 0.08 * S], [0, 0.08 * S]
    ], 10);
    hubCapGeo.rotateZ(-Math.PI * 0.5);

    const springGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.085 * S, 0.03 * S], [0.065 * S, 0.05 * S],
        [0.085 * S, 0.075 * S], [0.065 * S, 0.10 * S], [0.085 * S, 0.125 * S],
        [0.065 * S, 0.15 * S], [0.085 * S, 0.18 * S], [0, 0.18 * S]
    ], 10);

    for (const [bogieTag, bogieZ] of [['f', L.bogieOffsetZ], ['r', -L.bogieOffsetZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bogieTag}_pivot`, chassisPivot, [0, L.rWheel, bogieZ], {
            role: 'rail_bogie', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-14, 14] }
        }));

        const kingpin = makeMesh(
            `bogie_kingpin_${bogieTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.32 * S, 0.62 * S, 0.03 * S, 2, 2.4)),
            matFrame
        );
        kingpin.position.set(0, L.deckBottomY - L.rWheel - 0.04 * S, 0);
        bogiePivot.add(kingpin);

        const bolster = makeMesh(
            `bogie_bolster_${bogieTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trackGaugeHalfW * 2.32, 0.20 * S, 0.44 * S, 0.025 * S, 2, 2.5)),
            matTrim
        );
        bolster.position.set(0, 0.12 * S, 0);
        bogiePivot.add(bolster);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const sideBeam = makeMesh(
                `bogie_sideframe_${bogieTag}${sideTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, L.bogieAxleHalfSpan * 2.55, 0.026 * S, 2, 2.4)),
                matFrame
            );
            sideBeam.position.set(sgn * (L.trackGaugeHalfW + 0.17 * S), 0.08 * S, 0);
            bogiePivot.add(sideBeam);

            const coilSpring = makeMesh(`bogie_spring_${bogieTag}${sideTag}`, springGeo, matSteel);
            coilSpring.position.set(sgn * (L.trackGaugeHalfW + 0.17 * S), 0.16 * S, 0);
            bogiePivot.add(coilSpring);
        }

        for (const [axIdx, axLocalZ] of [L.bogieAxleHalfSpan, -L.bogieAxleHalfSpan].entries()) {
            const axNum = axIdx + 1;
            makeStrutBetween(
                `rail_axle_${bogieTag}${axNum}`,
                [-L.trackGaugeHalfW - 0.16 * S, 0, axLocalZ],
                [L.trackGaugeHalfW + 0.16 * S, 0, axLocalZ],
                0.055 * S, matFrame, { parent: bogiePivot }
            );
            for (const sgn of [-1, 1]) {
                const sideTag = sgn > 0 ? 'l' : 'r';
                const wPivot = mountPivotAtLocal(
                    `wheel_${bogieTag}${axNum}${sideTag}_pivot`,
                    bogiePivot,
                    [sgn * L.trackGaugeHalfW, 0, axLocalZ],
                    { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
                );
                const wMesh = makeMesh(`rail_wheel_${bogieTag}${axNum}${sideTag}`, wheelGeo, matWheelSteel);
                if (sgn < 0) wMesh.rotation.y = Math.PI;
                const hMesh = makeMesh(`rail_hub_${bogieTag}${axNum}${sideTag}`, hubCapGeo, matWheelHub);
                hMesh.position.set(sgn * 0.04 * S, 0, 0);
                if (sgn < 0) hMesh.rotation.y = Math.PI;
                wPivot.add(wMesh, hMesh);
            }
        }
    }
    wheelGeo.dispose();
    hubCapGeo.dispose();
    springGeo.dispose();

    // 4. Optional Heavy Side Armor Skirts & Deployable Stabilizer Outriggers (Structure Knob)
    if (L.hasArmorSkirts) {
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            for (const [bogieTag, bogieZ] of [['f', L.bogieOffsetZ], ['r', -L.bogieOffsetZ]]) {
                const skirt = makeMesh(
                    `bogie_armor_skirt_${bogieTag}${sideTag}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.44 * S, L.bogieAxleHalfSpan * 2.85, 0.018 * S, 2, 2.3)),
                    matArmor
                );
                skirt.position.set(sgn * (L.halfW + 0.015 * S), L.deckBottomY - 0.12 * S, bogieZ);
                chassisPivot.add(skirt);
            }
            for (const [oIdx, oZ] of [0.85 * S, -0.55 * S].entries()) {
                const outArm = makeMesh(
                    `outrigger_beam_${sideTag}_${oIdx}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.22 * S, 0.02 * S, 2, 2.4)),
                    matTrim
                );
                outArm.position.set(sgn * (L.halfW + 0.12 * S), L.deckBottomY + 0.06 * S, oZ);
                const jackLeg = makeMesh(
                    `outrigger_jack_${sideTag}_${oIdx}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.16 * S, 0.018 * S, 2, 2.4)),
                    matSteel
                );
                jackLeg.position.set(sgn * (L.halfW + 0.24 * S), L.deckBottomY - 0.12 * S, oZ);
                const footPad = makeMesh(
                    `outrigger_pad_${sideTag}_${oIdx}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.014 * S, 2, 2.5)),
                    matRubber
                );
                footPad.position.set(sgn * (L.halfW + 0.24 * S), L.deckBottomY - 0.29 * S, oZ);
                chassisPivot.add(outArm, jackLeg, footPad);
            }
        }
    }

    // 5. Rear Armored Fire-Control / Munitions Casemate & Asymmetric Deck Gear
    const casemateBody = markNamedPart(makeMesh(
        'rear_munitions_casemate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.casemateW, L.casemateH, L.casemateD, 0.05 * S, 2, 2.3, 0.90)),
        matArmor
    ));
    casemateBody.position.set(0, L.deckTopY + L.casemateH * 0.5 - 0.02 * S, L.casemateZ);
    chassisPivot.add(casemateBody);

    const viewSlitBezel = makeMesh(
        'casemate_viewport_bezel',
        makeRecessedPanel(0.76 * S, 0.16 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.008 * S),
        matTrim
    );
    viewSlitBezel.rotation.y = Math.PI;
    viewSlitBezel.position.set(0, L.casemateTopY - 0.18 * S, L.casemateZ - L.casemateD * 0.5 + 0.02 * S);
    const viewSlitGlass = makeMesh(
        'casemate_viewport_glass',
        makeRoundedBox(0.64 * S, 0.09 * S, 0.024 * S, 0.008 * S, 1, 2.6),
        matGlass, false
    );
    viewSlitGlass.position.set(0, L.casemateTopY - 0.18 * S, L.casemateZ - L.casemateD * 0.5 + 0.01 * S);
    chassisPivot.add(viewSlitBezel, viewSlitGlass);

    // Hinged rear munitions hatch
    const hatchPivot = markNamedPart(mountPivotAtLocal(
        'hatch_pivot', chassisPivot,
        [-0.22 * S, L.casemateTopY - 0.01 * S, L.casemateZ - 0.24 * S],
        { role: 'hatch_lid', axes: ['x'], limitsDeg: { x: [-95, 0] } }
    ));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-elevationRatio * 0.55, 0, 0] });
    const hatchLid = makeMesh(
        'casemate_hatch_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.075 * S, 0.52 * S, 0.018 * S, 2, 2.4)),
        matTrim
    );
    hatchLid.position.set(0, 0.03 * S, 0.24 * S);
    hatchOffset.add(hatchLid);

    // Asymmetric Accent #1 (+X Rear): Munitions Shell-Hoist Davit Crane & Brass Artillery Shells
    const davitBase = makeMesh(
        'ammo_davit_base',
        makeLatheProfile([[0, 0], [0.11 * S, 0], [0.09 * S, 0.14 * S], [0, 0.14 * S]], 10),
        matFrame
    );
    davitBase.position.set(L.halfW - 0.24 * S, L.deckTopY - 0.01 * S, L.casemateZ + 0.42 * S);
    const davitArm = makeMesh(
        'ammo_davit_arm',
        makeTaperedTube([
            [L.halfW - 0.24 * S, L.deckTopY + 0.06 * S, L.casemateZ + 0.42 * S],
            [L.halfW - 0.24 * S, L.casemateTopY + 0.36 * S, L.casemateZ + 0.42 * S],
            [L.halfW - 0.58 * S, L.casemateTopY + 0.52 * S, L.casemateZ + 0.68 * S]
        ], [0.055 * S, 0.048 * S, 0.038 * S], 12, 8),
        matSteel
    );
    chassisPivot.add(davitBase, davitArm);

    const shellGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.28 * S], [0.052 * S, 0.42 * S], [0.018 * S, 0.50 * S], [0, 0.52 * S]
    ], 10);
    for (let i = 0; i < 3; i++) {
        const shell = makeMesh(`brass_artillery_shell_${i}`, shellGeo, matBrass);
        shell.position.set(L.casemateW * 0.34, L.casemateTopY - 0.02 * S, L.casemateZ - 0.18 * S + i * 0.18 * S);
        chassisPivot.add(shell);
    }
    shellGeo.dispose();

    // Asymmetric Accent #2 (-X Rear): Armored Generator Exhaust Stacks & Comms Whip Antenna
    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.075 * S, 0.52 * S], [0.095 * S, 0.56 * S], [0.062 * S, 0.58 * S], [0, 0.58 * S]
    ], 10);
    for (let i = 0; i < 2; i++) {
        const stack = makeMesh(`generator_exhaust_${i}`, exhaustGeo, matTrim);
        stack.position.set(-L.casemateW * 0.52, L.deckTopY + 0.04 * S, L.casemateZ - 0.22 * S + i * 0.24 * S);
        chassisPivot.add(stack);
    }
    exhaustGeo.dispose();

    const whipAntenna = makeMesh(
        'comms_whip_antenna',
        makeTaperedTube([
            [-L.casemateW * 0.42, L.casemateTopY - 0.02 * S, L.casemateZ - 0.48 * S],
            [-L.casemateW * 0.46, L.casemateTopY + 0.55 * S, L.casemateZ - 0.56 * S],
            [-L.casemateW * 0.50, L.casemateTopY + 1.05 * S, L.casemateZ - 0.66 * S]
        ], [0.026 * S, 0.014 * S, 0.008 * S], 10, 6),
        matSteel
    );
    chassisPivot.add(whipAntenna);

    // 6. Armored Barbette & Elevated Heavy Artillery Turret (Zero Self-Shot & Zero Sweep Clip)
    const barbette = makeMesh(
        'turret_armored_barbette',
        makeLatheProfile([
            [0, 0], [0.96 * S, 0], [0.92 * S, 0.46 * S], [0.84 * S, 0.58 * S], [0, 0.58 * S]
        ], 20),
        matArmor
    );
    barbette.position.set(0, L.deckTopY - 0.02 * S, L.turretZ);
    chassisPivot.add(barbette);

    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.turretBaseY - 0.02 * S,
        turretZ: L.turretZ,
        frontDeckY: L.deckTopY + 0.10 * S,
        driverSeatTopY: L.casemateTopY,
        cockpitRoofY: L.casemateTopY,
        driverSeatZ: L.casemateZ,
        trunnionHeight: 0.56 * S,
        cradleHalfW: 0.36 * S,
        barrelOffsetZ: 0.16 * S,
        recoilStroke: L.recoilStroke,
        maxDepressDeg: 6
    }, { frame: matFrame, trim: matTrim, armor: matArmor });

    const turretYaw = markNamedPart(turret.turretYaw);
    const barrelPitch = markNamedPart(turret.barrelPitch);
    const recoilPivot = markNamedPart(turret.recoilPivot);

    // Sculpted Armored Turret Gunhouse Cheeks, Rear Counterweight Bustle & Optics
    const gunhouseRear = markNamedPart(makeMesh(
        'turret_rear_bustle',
        bakeConvexEdgeHighlight(makeRoundedBox(1.54 * S, 0.78 * S, 1.12 * S, 0.06 * S, 2, 2.3, 0.92)),
        matArmor
    ));
    gunhouseRear.position.set(0, 0.46 * S, -0.58 * S);
    turretYaw.add(gunhouseRear);

    const gunhouseRoof = makeMesh(
        'turret_roof_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.10 * S, 1.24 * S, 0.025 * S, 2, 2.4)),
        matTrim
    );
    gunhouseRoof.position.set(0, 0.86 * S, -0.44 * S);
    turretYaw.add(gunhouseRoof);

    const cheekPts = [[-0.12 * S, 0], [0.88 * S, 0], [0.64 * S, 0.76 * S], [-0.12 * S, 0.78 * S]];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(
            `turret_armor_cheek_${tag}`,
            bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.22 * S, 0.024 * S, { axis: 'x', bevelSegments: 2 })),
            matArmor
        );
        cheek.position.set(sgn * 0.58 * S, 0.08 * S, -0.04 * S);
        turretYaw.add(cheek);

        mountSurfaceDecal(`turret_emblem_${tag}`, gunhouseRear, decalTurretEmblem, [0.46 * S, 0.46 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
        });
    }

    // Commander Cupola & Optical Rangefinder Pod on Turret Roof
    const cupola = makeMesh(
        'turret_commander_cupola',
        makeLatheProfile([[0, 0], [0.30 * S, 0], [0.28 * S, 0.22 * S], [0.24 * S, 0.26 * S], [0, 0.26 * S]], 14),
        matTrim
    );
    cupola.position.set(0.30 * S, 0.90 * S, -0.52 * S);
    const rangefinder = makeMesh(
        'turret_rangefinder_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.34 * S, 0.028 * S, 2, 2.4)),
        matFrame
    );
    rangefinder.position.set(-0.34 * S, 1.00 * S, -0.26 * S);
    const rangeLens = makeMesh(
        'turret_rangefinder_lens',
        makeRoundedBox(0.18 * S, 0.08 * S, 0.03 * S, 0.01 * S, 1, 2.6),
        matHeadlight, false
    );
    rangeLens.position.set(-0.34 * S, 1.00 * S, -0.08 * S);
    turretYaw.add(cupola, rangefinder, rangeLens);

    // 7. Elevating Gun Cradle, Hydraulic Elevation Pistons & Multi-Stage Recoil Barrel
    const barrelPitchOffset = makeOffsetGroup(barrelPitch, 'barrel_pitch_offset', { rot: [-L.elevRad, 0, 0] });
    barrelPitchOffset.add(recoilPivot);

    const cradleSled = markNamedPart(makeMesh(
        'gun_cradle_sled',
        bakeConvexEdgeHighlight(makeRoundedBox(turret.cradleInnerHalfW * 1.82, 0.44 * S, 1.18 * S, 0.04 * S, 2, 2.35)),
        matFrame
    ));
    cradleSled.position.set(0, 0, 0.24 * S);
    barrelPitchOffset.add(cradleSled);

    // Twin hydraulic recuperator cylinders above cradle
    const recupGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.085 * S, 1.32 * S], [0.065 * S, 1.36 * S], [0, 1.36 * S]
    ], 12);
    recupGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const recup = makeMesh(`recoil_recuperator_${tag}`, recupGeo, matSteel);
        recup.position.set(sgn * 0.18 * S, 0.24 * S, -0.08 * S);
        barrelPitchOffset.add(recup);

        buildTelescopingPiston(
            `elev_piston_${tag}`,
            turretYaw, [sgn * 0.24 * S, 0.14 * S, 0.52 * S],
            barrelPitchOffset, [sgn * 0.24 * S, -0.18 * S, 0.58 * S],
            [0.048 * S, 0.030 * S],
            { cylinder: matTrim, rod: matSteel },
            { maxStrokeRatio: 1.9 }
        );
    }
    recupGeo.dispose();

    // Heavy Breech Block + Stepped Artillery Barrel + Multi-Baffle Muzzle Brake (all on recoilPivot)
    const breechBlock = makeMesh(
        'artillery_breech_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.48 * S, 0.64 * S, 0.04 * S, 2, 2.3)),
        matTrim
    );
    breechBlock.position.set(0, 0, -0.44 * S);
    recoilPivot.add(breechBlock);

    const bLen = L.barrelLen;
    const barrelGeo = makeLatheProfile([
        [0, -0.14 * S],
        [L.rBarrelBase, -0.14 * S],
        [L.rBarrelBase, bLen * 0.26],
        [L.rBarrelBase * 0.84, bLen * 0.28],
        [L.rBarrelBase * 0.80, bLen * 0.46],
        [L.rBarrelBase * 0.96, bLen * 0.49],
        [L.rBarrelBase * 0.96, bLen * 0.62],
        [L.rBarrelBase * 0.74, bLen * 0.65],
        [L.rBarrelTip, bLen * 0.98],
        [L.rBarrelTip * 0.72, bLen * 0.98],
        [L.rBarrelTip * 0.72, bLen * 0.90],
        [0, bLen * 0.90]
    ], 18);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('artillery_main_barrel', barrelGeo, matSteel));
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    // Slotted heavy muzzle brake at barrel tip
    const brakeGroup = makeGroup('muzzle_brake_assembly');
    brakeGroup.position.set(0, 0, bLen);
    const brakeCore = makeMesh(
        'muzzle_brake_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.48 * S, 0.032 * S, 2, 2.3)),
        matTrim
    );
    brakeCore.position.set(0, 0, 0.20 * S);
    brakeGroup.add(brakeCore);
    for (const sgn of [-1, 1]) {
        const baffle = makeMesh(
            `muzzle_brake_port_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.05 * S, 0.16 * S, 0.34 * S, 0.025 * S, 0.028 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        baffle.position.set(sgn * 0.15 * S, 0, 0.20 * S);
        brakeGroup.add(baffle);
    }
    const muzzleCollar = makeMesh(
        'muzzle_brake_collar',
        makeLatheProfile([[0, 0], [0.145 * S, 0], [0.145 * S, 0.08 * S], [0.105 * S, 0.08 * S], [0, 0.08 * S]], 14),
        matBrass
    );
    muzzleCollar.rotation.x = Math.PI * 0.5;
    muzzleCollar.position.set(0, 0, -0.02 * S);
    brakeGroup.add(muzzleCollar);
    recoilPivot.add(brakeGroup);

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.casemateTopY + 0.06 * S, L.casemateZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, bLen + 0.46 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretYaw, [0.30 * S, 1.16 * S, -0.52 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_railcar_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretYaw, { name: 'col_artillery_turret', type: 'box', parentNode: turretYaw, layer: 'vehicle' });
    addAutoCollider(recoilPivot, { name: 'col_artillery_barrel', type: 'box', parentNode: recoilPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.bogieOffsetZ * 2).toFixed(4))
        }
    });
}