// Asset: mobile_floodlight_tower | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mobile_floodlight_tower',
    name: 'Mobile Floodlight Tower',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'floodlight_tower', 'worksite_lighting', 'pipe_ports'],
    sceneTags: ['floodlight', 'tower', 'construction', 'generator', 'trailer', 'machinery', 'lighting', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'rescue_red', 'tactical_olive', 'industrial_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastExtension: { type: 'number', group: 'proportion', default: 0.55, min: 0.0, max: 1.0, step: 0.05 },
        lampCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasOutriggers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Worksite Standard 4-Lamp',
            values: { colorway: 'hazard_yellow', accentColor: '', mastExtension: 0.55, lampCount: 4, hasOutriggers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stowed Tow-Ready Rig',
            values: { colorway: 'industrial_orange', accentColor: '', mastExtension: 0.0, lampCount: 2, hasOutriggers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Full-Mast 6-Lamp Array',
            values: { colorway: 'hazard_yellow', accentColor: '', mastExtension: 1.0, lampCount: 6, hasOutriggers: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Floodlight',
            values: { colorway: 'rescue_red', accentColor: '#FFF0C2', mastExtension: 0.70, lampCount: 4, hasOutriggers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Field Ops 6-Lamp Compact',
            values: { colorway: 'tactical_olive', accentColor: '#00E5FF', mastExtension: 0.35, lampCount: 6, hasOutriggers: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['diesel_site_generator', 'portable_air_compressor', 'hydraulic_scissor_lift', 'traffic_signal_trailer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, buildVehicleWheel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'rescue_red', 'tactical_olive', 'industrial_orange'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastExtension = clamp(options.mastExtension, 0.0, 1.0, 0.55);
    const lampCount = clampInt(options.lampCount, 2, 6, 4);
    const hasOutriggers = options.hasOutriggers !== undefined ? Boolean(options.hasOutriggers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mastExtension, lampCount, hasOutriggers, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_yellow: { body: '#E6A817', frame: '#2C313A', steel: '#B8C4D0', brass: '#D4A24C', lampGlow: '#FFF4D6', beacon: '#FF8C1A' },
        rescue_red: { body: '#C9363E', frame: '#292E36', steel: '#C2CDD8', brass: '#D4A24C', lampGlow: '#FFF2CC', beacon: '#FF5A1F' },
        tactical_olive: { body: '#4B5E42', frame: '#272C29', steel: '#9AA6B2', brass: '#B8974A', lampGlow: '#E6F7FF', beacon: '#FF9E2C' },
        industrial_orange: { body: '#DF6420', frame: '#2B3038', steel: '#B8C4D0', brass: '#D4A24C', lampGlow: '#FFF4D6', beacon: '#FFB020' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const lampHex = resolveHex(accentColor, pal.lampGlow);

    const barWidthFactor = lampCount <= 2 ? 0.78 : (lampCount <= 4 ? 1.26 : 1.72);
    const L = strictLayout({
        S,
        mastExtension,
        lampCount,
        hasOutriggers,
        rWheel: 0.28 * S,
        tireW: 0.17 * S,
        axleY: 0.28 * S,
        axleZ: -0.10 * S,
        wheelX: 0.64 * S,
        chassisW: 1.02 * S,
        chassisH: 0.12 * S,
        chassisD: 1.54 * S,
        chassisY: 0.34 * S,
        chassisZ: -0.08 * S,
        bodyW: 0.94 * S,
        bodyH: 0.76 * S,
        bodyD: 1.36 * S,
        bodyY: 0.78 * S,
        bodyZ: -0.08 * S,
        roofY: 1.16 * S,
        mastZ: -0.36 * S,
        mastBaseH: 1.76 * S,
        mastTopY: 2.16 * S,
        maxStrokeY: 1.25 * S,
        barW: barWidthFactor * S,
        rWinchGear: 0.085 * S,
        rBeacon: 0.055 * S,
        rExhaust: 0.036 * S
    });

    const matBody = makeMat('mat_fl_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.24, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_fl_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.58, microKind: 'metal'
    });
    const matSteel = makeMat('mat_fl_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_fl_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matTire = makeMat('mat_fl_tire', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.03, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_fl_rim', 'metal_hardware', {
        color: '#8E99A6', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCable = makeMat('mat_fl_cable', 'secondary_trim', {
        color: '#1E2228', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_fl_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matLampGlow = makeMat('mat_fl_lamp_glow', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.06,
        emissive: lampHex, emissiveIntensity: nightMode ? 2.10 : 0.28,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lampHex, nightEmissiveIntensity: 2.10,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_fl_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.75 : 0.32,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.75
    });
    const matTailRed = makeMat('mat_fl_tail_red', 'emissive_core', {
        color: '#D93838', roughness: 0.16, metalness: 0.08,
        emissive: '#FF2E2E', emissiveIntensity: nightMode ? 1.10 : 0.18,
        dayEmissive: '#FF2E2E', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF2E2E', nightEmissiveIntensity: 1.10
    });

    const matStencil = makeCanvasDecal('mat_fl_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B1F26';
        ctx2d.fillRect(0, h * 0.14, w, h * 0.72);
        ctx2d.fillStyle = '#F2C12E';
        ctx2d.fillRect(0, h * 0.14, w, h * 0.10);
        ctx2d.fillRect(0, h * 0.76, w, h * 0.10);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LT-4000 TOWER', w * 0.5, h * 0.51, w * 0.88);
    }, { width: 512, height: 128, roughness: 0.50 });

    const matHazard = makeCanvasDecal('mat_fl_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2B818';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B1E24';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h);
            ctx2d.lineTo(i + 32, h);
            ctx2d.lineTo(i + 32 + h * 0.7, 0);
            ctx2d.lineTo(i + h * 0.7, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 96, transparent: false, roughness: 0.48 });

    const matCtrlScreen = makeCanvasDecal('mat_fl_ctrl_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#38BDF8';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#38BDF8';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('240V / 60Hz', 24, 58, w - 48);
        ctx2d.fillStyle = '#4ADE80';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('GEN: ONLINE', 24, 102, w - 48);
        ctx2d.fillStyle = '#FBBF24';
        ctx2d.fillText('FUEL: 86%', 24, 144, w - 48);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.fillRect(24, 168, (w - 48) * 0.82, 22);
    }, {
        width: 256, height: 224, transparent: false, roughness: 0.22,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.28,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.25
    });

    const matFuelGauge = makeCanvasDecal('mat_fl_fuel_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#4ADE80';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.85, Math.PI * 1.95); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5A1F';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.24,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.lampGlow);
        if (matByName.mat_fl_body) matByName.mat_fl_body.color.set(p.body);
        if (matByName.mat_fl_frame) matByName.mat_fl_frame.color.set(p.frame);
        if (matByName.mat_fl_steel) matByName.mat_fl_steel.color.set(p.steel);
        if (matByName.mat_fl_lamp_glow) {
            matByName.mat_fl_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_fl_lamp_glow, g, 0.28);
            setNightEmissive(matByName.mat_fl_lamp_glow, g, 2.10);
        }
        if (matByName.mat_fl_beacon) {
            matByName.mat_fl_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_fl_beacon, p.beacon, 0.32);
            setNightEmissive(matByName.mat_fl_beacon, p.beacon, 1.75);
        }
    });

    // ---- 1. Trailer Chassis, Axle, Wheels & Tow Hitch ----
    const trailerParts = [];
    const chassisDeck = markNamedPart(makeMesh(
        'fl_chassis_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.022 * S, 2, 2.5)),
        matFrame
    ));
    chassisDeck.position.set(0, L.chassisY, L.chassisZ);
    animGroup.add(chassisDeck);
    trailerParts.push(chassisDeck);

    const axleBeam = makeMesh(
        'fl_axle_beam',
        makeRoundedBox(L.wheelX * 2.02, 0.075 * S, 0.08 * S, 0.016 * S, 1, 2.6),
        matFrame
    );
    axleBeam.position.set(0, L.axleY, L.axleZ);
    animGroup.add(axleBeam);
    trailerParts.push(axleBeam);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, animGroup, [sgn * L.wheelX, L.axleY, L.axleZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`fl_wheel_${side}`, wheelPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matSteel, caliper: matBody, accent: matBrass });

        const fenderTop = makeMesh(
            `fl_fender_top_${side}`,
            makeRoundedBox(L.tireW + 0.06 * S, 0.036 * S, L.rWheel * 1.95, 0.012 * S, 1, 2.5),
            matFrame
        );
        fenderTop.position.set(sgn * (L.wheelX - 0.01 * S), L.axleY + L.rWheel + 0.065 * S, L.axleZ);
        animGroup.add(fenderTop);

        for (const sz of [-1, 1]) {
            const apron = makeMesh(
                `fl_fender_apron_${side}_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(L.tireW + 0.05 * S, 0.22 * S, 0.034 * S, 0.01 * S, 1, 2.5),
                matFrame
            );
            apron.position.set(sgn * (L.wheelX - 0.01 * S), L.axleY + L.rWheel - 0.025 * S, L.axleZ + sz * (L.rWheel * 0.99));
            apron.rotation.x = sz * 0.48;
            animGroup.add(apron);
        }
        makeStrutBetween(`fl_fender_brace_${side}`, [sgn * (L.chassisW * 0.46), L.chassisY, L.axleZ], [sgn * (L.wheelX - 0.02 * S), L.axleY + L.rWheel + 0.055 * S, L.axleZ], 0.022 * S, matFrame, { parent: animGroup });
    }

    // A-Frame Tow Tongue (+Z front) & Jockey Jack Stand
    const hitchZ = L.chassisZ + L.chassisD * 0.5 + 0.64 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `fl_tow_arm_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.34 * S, L.chassisY - 0.01 * S, L.chassisZ + L.chassisD * 0.46],
            [sgn * 0.04 * S, L.chassisY - 0.01 * S, hitchZ - 0.08 * S],
            0.034 * S, matFrame, { parent: animGroup }
        );
    }
    const hitchCoupler = markNamedPart(makeMesh(
        'fl_tow_coupler',
        makeRoundedBox(0.11 * S, 0.09 * S, 0.22 * S, 0.02 * S, 2, 2.4),
        matSteel
    ));
    hitchCoupler.position.set(0, L.chassisY, hitchZ);
    animGroup.add(hitchCoupler);
    trailerParts.push(hitchCoupler);

    const hitchRing = makeMesh('fl_tow_ring', new THREE.TorusGeometry(0.055 * S, 0.016 * S, 8, 16), matSteel);
    hitchRing.rotation.x = Math.PI * 0.5;
    hitchRing.position.set(0, L.chassisY - 0.005 * S, hitchZ + 0.12 * S);
    animGroup.add(hitchRing);

    const jockeyPost = makeMesh(
        'fl_jockey_post',
        makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.42 * S], [0.042 * S, 0.42 * S], [0.042 * S, 0.52 * S], [0, 0.52 * S]], 10),
        matSteel
    );
    jockeyPost.position.set(0, 0.028 * S, hitchZ - 0.26 * S);
    const jockeyPad = makeMesh('fl_jockey_pad', makeRoundedBox(0.16 * S, 0.032 * S, 0.16 * S, 0.008 * S, 1, 2.5), matFrame);
    jockeyPad.position.set(0, 0.016 * S, hitchZ - 0.26 * S);
    const jockeyHandle = makeMesh('fl_jockey_crank', makeRoundedBox(0.16 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
    jockeyHandle.position.set(0.04 * S, 0.555 * S, hitchZ - 0.26 * S);
    animGroup.add(jockeyPost, jockeyPad, jockeyHandle);

    // Rear Bumper & Tail Lights (-Z)
    const rearBumperZ = L.chassisZ - L.chassisD * 0.5 - 0.05 * S;
    const rearBumper = makeMesh('fl_rear_bumper', makeRoundedBox(L.chassisW + 0.14 * S, 0.11 * S, 0.09 * S, 0.016 * S, 1, 2.5), matFrame);
    rearBumper.position.set(0, L.chassisY, rearBumperZ);
    animGroup.add(rearBumper);
    mountSurfaceDecal('fl_rear_hazard_decal', rearBumper, matHazard, [0.74 * S, 0.075 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    for (const sgn of [-1, 1]) {
        const tailLight = makeMesh(`fl_tail_light_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, 0.065 * S, 0.035 * S, 0.01 * S, 1, 2.4), matTailRed, false);
        tailLight.position.set(sgn * (L.chassisW * 0.45), L.chassisY + 0.005 * S, rearBumperZ - 0.045 * S);
        animGroup.add(tailLight);
    }

    // ---- 2. Deployable Stabilizer Outriggers (Structure Toggle) ----
    if (hasOutriggers) {
        const outZPositions = [L.chassisZ + L.chassisD * 0.40, L.chassisZ - L.chassisD * 0.42];
        const outX = 0.86 * S;
        const padGeo = makeRoundedBox(0.18 * S, 0.032 * S, 0.18 * S, 0.010 * S, 1, 2.5);
        const jackTubeGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.40 * S], [0.042 * S, 0.40 * S], [0.042 * S, 0.50 * S], [0, 0.50 * S]], 10);
        const crankGeo = makeRoundedBox(0.14 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5);

        for (const [zi, zPos] of outZPositions.entries()) {
            const zTag = zi === 0 ? 'f' : 'b';
            for (const sgn of [-1, 1]) {
                const sTag = sgn > 0 ? 'l' : 'r';
                const beam = makeMesh(`fl_outrigger_beam_${zTag}_${sTag}`, makeRoundedBox(0.46 * S, 0.068 * S, 0.068 * S, 0.012 * S, 1, 2.5), matSteel);
                beam.position.set(sgn * (L.chassisW * 0.5 + 0.16 * S), L.chassisY, zPos);
                const jack = makeMesh(`fl_outrigger_jack_${zTag}_${sTag}`, jackTubeGeo, matFrame);
                jack.position.set(sgn * outX, 0.026 * S, zPos);
                const pad = makeMesh(`fl_outrigger_pad_${zTag}_${sTag}`, padGeo, matBody);
                pad.position.set(sgn * outX, 0.016 * S, zPos);
                const crank = makeMesh(`fl_outrigger_crank_${zTag}_${sTag}`, crankGeo, matBrass);
                crank.position.set(sgn * outX, 0.535 * S, zPos);
                animGroup.add(beam, jack, pad, crank);
            }
        }
        padGeo.dispose();
        jackTubeGeo.dispose();
        crankGeo.dispose();
    }

    // ---- 3. Generator Canopy Enclosure & Asymmetric Worksite Details ----
    const genCanopy = markNamedPart(makeMesh(
        'fl_generator_canopy',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.048 * S, 2, 2.45)),
        matBody
    ));
    genCanopy.position.set(0, L.bodyY, L.bodyZ);
    animGroup.add(genCanopy);
    trailerParts.push(genCanopy);

    const roofCap = makeMesh(
        'fl_canopy_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.06 * S, 0.055 * S, L.bodyD - 0.06 * S, 0.022 * S, 2, 2.5)),
        matFrame
    );
    roofCap.position.set(0, L.roofY + 0.018 * S, L.bodyZ);
    animGroup.add(roofCap);

    // Side Gull-Wing Service Doors (+X / -X) with Latches & Stencils
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const face = sgn > 0 ? '+x' : '-x';
        const door = makeMesh(
            `fl_service_door_${sTag}`,
            makeRecessedPanel(0.05 * S, 0.48 * S, 0.78 * S, 0.042 * S, 0.018 * S, 0.008 * S, { upAxis: face }),
            matBody
        );
        door.position.set(sgn * (L.bodyW * 0.5 + 0.010 * S), L.bodyY + 0.02 * S, L.bodyZ + 0.06 * S);
        animGroup.add(door);

        const latch = makeMesh(`fl_door_latch_${sTag}`, makeRoundedBox(0.032 * S, 0.08 * S, 0.06 * S, 0.008 * S, 1, 2.5), matSteel);
        latch.position.set(sgn * (L.bodyW * 0.5 + 0.032 * S), L.bodyY - 0.10 * S, L.bodyZ + 0.06 * S);
        animGroup.add(latch);

        mountSurfaceDecal(`fl_side_stencil_${sTag}`, door, matStencil, [0.58 * S, 0.145 * S], {
            face, offsetUV: [0, 0.10 * S], surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // Front Radiator Louver Panel (+Z) & Rear Intake Louvers (-Z)
    const frontGrill = makeMesh(
        'fl_front_radiator_bay',
        makeRecessedPanel(0.64 * S, 0.44 * S, 0.055 * S, 0.04 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    );
    frontGrill.position.set(0, L.bodyY + 0.03 * S, L.bodyZ + L.bodyD * 0.5 + 0.010 * S);
    animGroup.add(frontGrill);

    const louverGeo = makeRoundedBox(0.52 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 5; i++) {
        const louver = makeMesh(`fl_front_louver_${i + 1}`, louverGeo, matSteel);
        louver.position.set(0, L.bodyY - 0.11 * S + i * 0.072 * S, L.bodyZ + L.bodyD * 0.5 + 0.022 * S);
        louver.rotation.x = 0.25;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const rearVent = makeMesh(
        'fl_rear_intake_vent',
        makeRecessedPanel(0.54 * S, 0.36 * S, 0.05 * S, 0.038 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }),
        matFrame
    );
    rearVent.position.set(0, L.bodyY - 0.02 * S, L.bodyZ - L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(rearVent);

    // Right-Front Control Panel Box (+X, Asymmetric Focal Accent)
    const ctrlBox = markNamedPart(makeMesh(
        'fl_control_console',
        makeRoundedBox(0.08 * S, 0.34 * S, 0.32 * S, 0.016 * S, 2, 2.5),
        matFrame
    ));
    ctrlBox.position.set(-L.bodyW * 0.5 - 0.026 * S, L.bodyY + 0.02 * S, L.bodyZ - 0.44 * S);
    animGroup.add(ctrlBox);
    mountSurfaceDecal('fl_ctrl_screen_decal', ctrlBox, matCtrlScreen, [0.22 * S, 0.19 * S], {
        face: '-x', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const eStopBase = makeMesh('fl_estop_collar', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.025 * S], [0, 0.025 * S]], 10), matBrass);
    eStopBase.rotation.z = Math.PI * 0.5;
    eStopBase.position.set(-L.bodyW * 0.5 - 0.062 * S, L.bodyY - 0.095 * S, L.bodyZ - 0.50 * S);
    const eStopCap = makeMesh('fl_estop_button', new THREE.SphereGeometry(0.026 * S, 10, 8), matTailRed);
    eStopCap.position.set(-L.bodyW * 0.5 - 0.088 * S, L.bodyY - 0.095 * S, L.bodyZ - 0.50 * S);
    animGroup.add(eStopBase, eStopCap);

    // Circular Fuel Pressure Dial on Left-Rear (+X)
    const gaugeBody = makeMesh(
        'fl_fuel_gauge_body',
        makeLatheProfile([[0, 0], [0.078 * S, 0], [0.078 * S, 0.045 * S], [0, 0.045 * S]], 14),
        matSteel
    );
    gaugeBody.rotation.z = -Math.PI * 0.5;
    gaugeBody.position.set(L.bodyW * 0.5 + 0.008 * S, L.bodyY + 0.06 * S, L.bodyZ - 0.46 * S);
    animGroup.add(gaugeBody);
    mountSurfaceDecal('fl_fuel_gauge_decal', gaugeBody, matFuelGauge, [0.135 * S, 0.135 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric Diesel Exhaust Muffler Stack (Left-Rear Roof)
    const exhaustBase = makeMesh(
        'fl_exhaust_stack',
        makeLatheProfile([
            [0, 0], [L.rExhaust * 1.45, 0], [L.rExhaust * 1.45, 0.06 * S],
            [L.rExhaust, 0.08 * S], [L.rExhaust, 0.42 * S],
            [L.rExhaust * 1.25, 0.44 * S], [L.rExhaust * 1.25, 0.48 * S], [0, 0.48 * S]
        ], 12),
        matFrame
    );
    exhaustBase.position.set(0.32 * S, L.roofY + 0.02 * S, L.bodyZ - 0.44 * S);
    const rainCap = makeMesh('fl_exhaust_rain_cap', makeRoundedBox(0.095 * S, 0.018 * S, 0.095 * S, 0.005 * S, 1, 2.5), matSteel);
    rainCap.position.set(0.32 * S, L.roofY + 0.515 * S, L.bodyZ - 0.44 * S);
    rainCap.rotation.x = -0.22;
    animGroup.add(exhaustBase, rainCap);

    // Top Amber Warning Strobe Beacon (Front-Right Roof)
    const beaconBase = makeMesh('fl_beacon_base', makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.045 * S], [0.052 * S, 0.065 * S], [0, 0.065 * S]], 12), matFrame);
    beaconBase.position.set(-0.30 * S, L.roofY + 0.03 * S, L.bodyZ + 0.44 * S);
    const beaconDome = markNamedPart(makeMesh('fl_warning_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matBeacon, false));
    beaconDome.position.set(-0.30 * S, L.roofY + 0.125 * S, L.bodyZ + 0.44 * S);
    const beaconGuard = makeMesh('fl_beacon_guard', new THREE.TorusGeometry(L.rBeacon * 1.32, 0.009 * S, 6, 14), matSteel);
    beaconGuard.rotation.x = Math.PI * 0.5;
    beaconGuard.position.set(-0.30 * S, L.roofY + 0.13 * S, L.bodyZ + 0.44 * S);
    animGroup.add(beaconBase, beaconDome, beaconGuard);

    // Central Roof Hoist Lifting Bail & Side Auxiliary Pipe Ports
    const hoistArch = makeMesh('fl_roof_hoist_eye', new THREE.TorusGeometry(0.085 * S, 0.020 * S, 8, 16, Math.PI), matSteel);
    hoistArch.position.set(0, L.roofY + 0.035 * S, L.bodyZ + 0.16 * S);
    animGroup.add(hoistArch);

    const portFlangeGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.028 * S], [0.052 * S, 0.028 * S], [0.052 * S, 0.095 * S], [0, 0.095 * S]], 12);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`fl_aux_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matBrass);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.bodyW * 0.5 - 0.01 * S), L.chassisY + 0.18 * S, L.bodyZ - 0.48 * S);
        animGroup.add(portMesh);
    }
    portFlangeGeo.dispose();

    // ---- 4. Outer Telescoping Mast Base (Stage 1) & Hand-Crank Winch ----
    const mastParts = [];
    const mastCollar = makeMesh('fl_mast_roof_collar', makeRoundedBox(0.24 * S, 0.10 * S, 0.24 * S, 0.02 * S, 2, 2.5), matFrame);
    mastCollar.position.set(0, L.roofY + 0.05 * S, L.mastZ);
    animGroup.add(mastCollar);

    const mastStage1 = markNamedPart(makeMesh(
        'fl_mast_stage1_outer',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.mastBaseH, 0.14 * S, 0.016 * S, 2, 2.55)),
        matSteel
    ));
    mastStage1.position.set(0, L.chassisY + L.mastBaseH * 0.5, L.mastZ);
    animGroup.add(mastStage1);
    mastParts.push(mastStage1);

    const stage1Cap = makeMesh('fl_mast_stage1_cap', makeRoundedBox(0.175 * S, 0.065 * S, 0.175 * S, 0.014 * S, 1, 2.5), matFrame);
    stage1Cap.position.set(0, L.mastTopY - 0.02 * S, L.mastZ);
    animGroup.add(stage1Cap);

    // Hand-Crank Cable Winch (gear_pivot on rear of Stage 1 mast)
    const winchBracket = makeMesh('fl_winch_bracket', makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.014 * S, 1, 2.5), matFrame);
    winchBracket.position.set(0, L.roofY + 0.28 * S, L.mastZ - 0.11 * S);
    animGroup.add(winchBracket);

    const winchPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.roofY + 0.28 * S, L.mastZ - 0.16 * S], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const winchDrumGeo = makeLatheProfile([
        [0, -0.075 * S], [0.062 * S, -0.075 * S], [0.062 * S, -0.055 * S],
        [0.044 * S, -0.055 * S], [0.044 * S, 0.055 * S],
        [0.062 * S, 0.055 * S], [0.062 * S, 0.075 * S], [0, 0.075 * S]
    ], 14);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(makeMesh('fl_winch_drum', winchDrumGeo, matSteel));
    winchDrumGeo.dispose();

    const ratchetGeo = makeBeveledExtrude(makeCogPoints(12, L.rWinchGear, L.rWinchGear * 0.78, 0.45), 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 });
    const ratchetWheel = makeMesh('fl_winch_ratchet', ratchetGeo, matBrass);
    ratchetWheel.position.set(0.088 * S, 0, 0);
    winchPivot.add(ratchetWheel);
    ratchetGeo.dispose();

    const crankArm = makeMesh('fl_winch_crank_arm', makeRoundedBox(0.026 * S, 0.16 * S, 0.032 * S, 0.007 * S, 1, 2.5), matFrame);
    crankArm.position.set(0.115 * S, 0.065 * S, 0);
    const crankGrip = makeMesh('fl_winch_crank_grip', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.095 * S], [0, 0.095 * S]], 10), matBody);
    crankGrip.rotation.z = -Math.PI * 0.5;
    crankGrip.position.set(0.125 * S, 0.135 * S, 0);
    winchPivot.add(crankArm, crankGrip);

    // Coiled Power Cable from Generator Roof to Mast Collar
    const coilPts = [];
    const coilTurns = 5;
    const coilSamples = 36;
    const coilY0 = L.roofY + 0.04 * S;
    const coilY1 = L.mastTopY - 0.05 * S;
    for (let i = 0; i <= coilSamples; i++) {
        const t = i / coilSamples;
        const ang = t * coilTurns * Math.PI * 2;
        const rCoil = 0.042 * S;
        coilPts.push([
            0.135 * S + Math.cos(ang) * rCoil,
            coilY0 + (coilY1 - coilY0) * t,
            L.mastZ + 0.02 * S + Math.sin(ang) * rCoil
        ]);
    }
    const coiledCable = makeMesh('fl_coiled_power_cable', makeTaperedTube(coilPts, 0.013 * S, 36, 6, { capEnds: true }), matCable);
    animGroup.add(coiledCable);

    // ---- 5. Telescoping Inner Mast (prismatic_slide) & Rotating Floodlight Head ----
    const mastExtendPivot = markNamedPart(mountPivotAtLocal('mast_extend_pivot', animGroup, [0, L.mastTopY, L.mastZ], {
        role: 'mast_telescope', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.maxStrokeY] }, defaultOpenRatio: mastExtension
    }));
    const mastExtendOffset = makeOffsetGroup(mastExtendPivot, 'mast_extend_offset', {
        rot: [0, 0, 0],
        pos: [0, mastExtension * L.maxStrokeY, 0]
    });

    // Stage 2 & Stage 3 telescopic tubes extend deeply down into Stage 1 (zero gap at 100% extension)
    const stage2H = 1.68 * S;
    const mastStage2 = markNamedPart(makeMesh(
        'fl_mast_stage2_mid',
        bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, stage2H, 0.104 * S, 0.012 * S, 2, 2.55)),
        matSteel
    ));
    mastStage2.position.set(0, -stage2H * 0.5 + 0.42 * S, 0);
    mastExtendOffset.add(mastStage2);
    mastParts.push(mastStage2);

    const stage2Collar = makeMesh('fl_mast_stage2_collar', makeRoundedBox(0.135 * S, 0.052 * S, 0.135 * S, 0.012 * S, 1, 2.5), matFrame);
    stage2Collar.position.set(0, 0.40 * S, 0);
    mastExtendOffset.add(stage2Collar);

    const mastStage3 = makeMesh(
        'fl_mast_stage3_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.42 * S, 0.076 * S, 0.010 * S, 1, 2.55)),
        matSteel
    );
    mastStage3.position.set(0, 0.58 * S, 0);
    mastExtendOffset.add(mastStage3);
    mastParts.push(mastStage3);

    // 360° Yaw Floodlight Head (turret_yaw_pivot — mandatory rotary_mechanism pivot)
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', mastExtendOffset, [0, 0.79 * S, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewCollar = makeMesh('fl_head_slew_collar', makeLatheProfile([[0, -0.03 * S], [0.078 * S, -0.03 * S], [0.078 * S, 0.045 * S], [0.062 * S, 0.065 * S], [0, 0.065 * S]], 14), matFrame);
    const junctionBox = makeMesh('fl_head_junction_box', makeRoundedBox(0.20 * S, 0.12 * S, 0.14 * S, 0.018 * S, 2, 2.5), matBody);
    junctionBox.position.set(0, 0.065 * S, -0.02 * S);
    const crossbar = markNamedPart(makeMesh(
        'fl_lamp_crossbar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.barW, 0.065 * S, 0.068 * S, 0.014 * S, 2, 2.55)),
        matFrame
    ));
    crossbar.position.set(0, 0.10 * S, 0.02 * S);
    turretYaw.add(slewCollar, junctionBox, crossbar);

    // Pitch-Tilting Floodlight Lamp Bank (lamp_pitch_pivot)
    const lampPitch = markNamedPart(mountPivotAtLocal('lamp_pitch_pivot', turretYaw, [0, 0.14 * S, 0.03 * S], {
        role: 'lamp_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 35] }
    }));
    const lampPitchOffset = makeOffsetGroup(lampPitch, 'lamp_pitch_offset', { rot: [0.22, 0, 0], pos: [0, 0, 0] });

    const lampW = 0.24 * S;
    const lampH = 0.21 * S;
    const lampD = 0.14 * S;
    const spanX = L.barW - lampW * 0.92;

    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(lampW, lampH, lampD, 0.022 * S, 2, 2.45));
    const bezelGeo = makeRecessedPanel(lampW - 0.024 * S, lampH - 0.024 * S, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' });
    const emitterGeo = makeRoundedBox(lampW - 0.068 * S, lampH - 0.068 * S, 0.016 * S, 0.005 * S, 1, 2.5);
    const lensGeo = makeRoundedBox(lampW - 0.056 * S, lampH - 0.056 * S, 0.010 * S, 0.004 * S, 1, 2.5);
    const visorGeo = makeRoundedBox(lampW + 0.01 * S, 0.018 * S, 0.095 * S, 0.005 * S, 1, 2.5);
    const yokeGeo = makeRoundedBox(0.042 * S, 0.11 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    const finGeo = makeRoundedBox(lampW * 0.78, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.6);

    for (let i = 0; i < lampCount; i++) {
        const u = lampCount === 1 ? 0 : (i / (lampCount - 1)) * 2 - 1;
        const lx = u * spanX * 0.5;
        const ly = 0.11 * S;
        const lz = 0.02 * S;

        const yoke = makeMesh(`fl_lamp_yoke_${i + 1}`, yokeGeo, matSteel);
        yoke.position.set(lx, 0.01 * S, 0);
        const pod = makeMesh(`fl_lamp_housing_${i + 1}`, housingGeo, matFrame);
        pod.position.set(lx, ly, lz);
        const bezel = makeMesh(`fl_lamp_bezel_${i + 1}`, bezelGeo, matBody);
        bezel.position.set(lx, ly, lz + lampD * 0.5 + 0.006 * S);
        const emitter = makeMesh(`fl_lamp_emitter_${i + 1}`, emitterGeo, matLampGlow, false);
        emitter.position.set(lx, ly, lz + lampD * 0.5 + 0.012 * S);
        const lens = makeMesh(`fl_lamp_lens_${i + 1}`, lensGeo, matGlass, false);
        lens.position.set(lx, ly, lz + lampD * 0.5 + 0.026 * S);
        const visor = makeMesh(`fl_lamp_visor_${i + 1}`, visorGeo, matFrame);
        visor.position.set(lx, ly + lampH * 0.5 + 0.004 * S, lz + lampD * 0.5 + 0.032 * S);
        visor.rotation.x = 0.14;

        lampPitchOffset.add(yoke, pod, bezel, emitter, lens, visor);

        for (let r = 0; r < 3; r++) {
            const fin = makeMesh(`fl_lamp_fin_${i + 1}_${r + 1}`, finGeo, matSteel);
            fin.position.set(lx, ly - 0.055 * S + r * 0.055 * S, lz - lampD * 0.5 - 0.010 * S);
            lampPitchOffset.add(fin);
        }
    }
    housingGeo.dispose();
    bezelGeo.dispose();
    emitterGeo.dispose();
    lensGeo.dispose();
    visorGeo.dispose();
    yokeGeo.dispose();
    finGeo.dispose();

    // ---- 6. Sockets & Colliders ----
    addSocket('port_a', animGroup, [-L.bodyW * 0.5 - 0.095 * S, L.chassisY + 0.18 * S, L.bodyZ - 0.48 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.bodyW * 0.5 + 0.095 * S, L.chassisY + 0.18 * S, L.bodyZ - 0.48 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', lampPitchOffset, [0, 0.11 * S, 0.12 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(trailerParts, { name: 'col_trailer_generator', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(mastParts, { name: 'col_mast_tower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_floodlight_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}