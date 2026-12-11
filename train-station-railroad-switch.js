// Asset: train_station_railroad_switch | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// 6.0m grid-locked modular train station railroad turnout switch with harp lever stand, signal lantern, and relay box.
// Zeroed pivots for throw lever, target vane, and tie bar; full day/night emissive support.

export const meta = {
    id: 'train_station_railroad_switch',
    name: 'Train Station Railroad Switch',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_rail_6m', 'tiling_surface', 'switch_turnout'],
    sceneTags: ['railway', 'train_station', 'railroad_switch', 'turnout', 'track', 'metro', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_station', options: ['heritage_station', 'metro_concrete', 'industrial_yard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballastHeight: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        sleeperCount: { type: 'number', group: 'structure', default: 10, min: 8, max: 12, step: 2 },
        hasSignalLamp: { type: 'boolean', group: 'structure', default: true },
        switchThrown: { type: 'boolean', group: 'state', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Heritage Station Turnout',
            values: { colorway: 'heritage_station', accentColor: '', ballastHeight: 0.22, sleeperCount: 10, hasSignalLamp: true, switchThrown: false, nightMode: false }
        },
        compact_min: {
            label: 'Low-Ballast Metro Switch',
            values: { colorway: 'metro_concrete', accentColor: '', ballastHeight: 0.16, sleeperCount: 8, hasSignalLamp: false, switchThrown: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Mainline Turnout',
            values: { colorway: 'heritage_station', accentColor: '', ballastHeight: 0.30, sleeperCount: 12, hasSignalLamp: true, switchThrown: false, nightMode: false }
        },
        night_or_state: {
            label: 'Night Diverting Signal',
            values: { colorway: 'heritage_station', accentColor: '#FF9E2C', ballastHeight: 0.24, sleeperCount: 10, hasSignalLamp: true, switchThrown: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Industrial Yard Dwarf Switch',
            values: { colorway: 'industrial_yard', accentColor: '#FF9E2C', ballastHeight: 0.26, sleeperCount: 8, hasSignalLamp: false, switchThrown: true, nightMode: false }
        }
    },
    relatedAssets: [
        'train_station_platform_canopy',
        'railway_semaphore_signal_gantry',
        'railway_straight_track_6m',
        'railway_buffer_stop_bumper'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_station', 'metro_concrete', 'industrial_yard'], 'heritage_station');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballastHeight = clamp(options.ballastHeight, 0.16, 0.30, 0.22);
    const sleeperCount = clampInt(options.sleeperCount, 8, 12, 10);
    const hasSignalLamp = options.hasSignalLamp !== undefined ? Boolean(options.hasSignalLamp) : true;
    const switchThrown = Boolean(options.switchThrown);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ballastHeight, sleeperCount, hasSignalLamp, switchThrown, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        heritage_station: {
            ballast: '#767C86',
            sleeper: '#6E4726',
            rail: '#C2CDD8',
            iron: '#3A414A',
            signalRed: '#C93B4B',
            signalCream: '#F4EFE4',
            brass: '#D4A24C',
            box: '#505B66',
            glow: '#FF9E2C',
            glowDivert: '#FF4B4B'
        },
        metro_concrete: {
            ballast: '#69707A',
            sleeper: '#9CA3AD',
            rail: '#C8D2DC',
            iron: '#343B44',
            signalRed: '#D9434E',
            signalCream: '#EEF3F7',
            brass: '#B8C4D0',
            box: '#5E6873',
            glow: '#00E5FF',
            glowDivert: '#FF9E2C'
        },
        industrial_yard: {
            ballast: '#615C56',
            sleeper: '#5A3A22',
            rail: '#B2BDC7',
            iron: '#2F343B',
            signalRed: '#E07A28',
            signalCream: '#EFE2C6',
            brass: '#C9963E',
            box: '#474E4A',
            glow: '#FF9E2C',
            glowDivert: '#FF5252'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_station;
    const activeGlow = resolveHex(accentColor, switchThrown ? pal.glowDivert : pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        ballastH: ballastHeight,
        ballastBotW: 4.76,
        ballastTopW: 4.18,
        sleeperH: 0.13,
        sleeperD: 0.22,
        sleeperEmbed: 0.025,
        gauge: 1.435,
        halfGauge: 0.7175,
        railBaseW: 0.13,
        railBaseH: 0.032,
        railWebW: 0.044,
        railWebH: 0.072,
        railHeadW: 0.078,
        railHeadH: 0.046,
        railTotalH: 0.145,
        switchStartZ: -1.55,
        branchEndX: 1.15,
        standX: -1.68,
        standZ: -1.55,
        relayX: 1.92,
        relayZ: -2.18,
        rWeight: 0.095,
        rMast: 0.032,
        rLamp: 0.088,
        rBolt: 0.024,
        sleeperCount,
        hasSignalLamp,
        switchThrown
    });

    const sleeperTopY = L.ballastH + L.sleeperH - L.sleeperEmbed;
    const railBaseY = sleeperTopY;
    const railTopY = railBaseY + L.railTotalH;

    const sleeperSlot = colorway === 'metro_concrete' ? 'stone_mineral' : 'wood_natural';
    const sleeperMicro = colorway === 'metro_concrete' ? 'stone' : 'wood';

    const matBallast = makeMat('mat_ballast_bed', 'stone_mineral', {
        color: pal.ballast,
        roughness: 0.90,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matSleeper = makeMat('mat_track_sleeper', sleeperSlot, {
        color: pal.sleeper,
        roughness: colorway === 'metro_concrete' ? 0.84 : 0.76,
        metalness: 0.03,
        microTexture: true,
        microKind: sleeperMicro,
        weathering: roleProfile.weatheringPreset
    });
    const matRail = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.rail,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_cast_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matSignalRed = makeMat('mat_signal_enamel', 'primary_surface', {
        color: pal.signalRed,
        roughness: 0.42,
        metalness: 0.08
    });
    const matSignalCream = makeMat('mat_signal_cream', 'secondary_trim', {
        color: pal.signalCream,
        roughness: 0.46,
        metalness: 0.04
    });
    const matRelayBox = makeMat('mat_relay_housing', 'secondary_trim', {
        color: pal.box,
        roughness: 0.54,
        metalness: 0.24,
        microTexture: true,
        microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFEFFF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matGlow = makeMat('mat_signal_glow', 'emissive_core', {
        color: activeGlow,
        roughness: 0.14,
        metalness: 0.08,
        emissive: activeGlow,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: activeGlow,
        dayEmissiveIntensity: 0.28,
        nightEmissive: activeGlow,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_station_switch_sign', (ctx, w, h) => {
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F4EFE4';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(28, 28, w - 56, h * 0.34);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TRACK 01', w * 0.5, h * 0.21, w - 84);
        ctx.fillStyle = '#F4EFE4';
        ctx.font = 'bold 64px sans-serif';
        ctx.fillText('SW-4', w * 0.5, h * 0.68, w - 84);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.06, transparent: false });

    const matTargetDiscDecal = makeCanvasDecal('mat_target_disc_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#F4EFE4';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2B8A4E';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F4EFE4';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.38, metalness: 0.06, clipCircle: true });

    const matHazardDecal = makeCanvasDecal('mat_relay_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E242B';
        for (let i = -h; i < w + h; i += 52) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 24, 0);
            ctx.lineTo(i - 20, h);
            ctx.lineTo(i - 44, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(36, 48, w - 72, h - 96);
        ctx.strokeStyle = '#F2C94C';
        ctx.lineWidth = 8;
        ctx.strokeRect(42, 54, w - 84, h - 108);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POINT', w * 0.5, h * 0.38, w - 104);
        ctx.fillText('RELAY', w * 0.5, h * 0.64, w - 104);
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_station;
        const thrown = Boolean(applied.switchThrown);
        const g = rHex(applied.accentColor, thrown ? p.glowDivert : p.glow);
        if (matByName.mat_ballast_bed) matByName.mat_ballast_bed.color.set(p.ballast);
        if (matByName.mat_track_sleeper) matByName.mat_track_sleeper.color.set(p.sleeper);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.rail);
        if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.iron);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_signal_enamel) matByName.mat_signal_enamel.color.set(p.signalRed);
        if (matByName.mat_signal_cream) matByName.mat_signal_cream.color.set(p.signalCream);
        if (matByName.mat_relay_housing) matByName.mat_relay_housing.color.set(p.box);
        if (matByName.mat_signal_glow) {
            matByName.mat_signal_glow.color.set(g);
            setDayEmissive(matByName.mat_signal_glow, g, 0.28);
            setNightEmissive(matByName.mat_signal_glow, g, 1.55);
        }
    });

    // 1. Trapezoidal Gravel Ballast Bed (exact 6.0m flush Z seams)
    const ballastPts = [
        [-L.ballastBotW * 0.5, 0],
        [L.ballastBotW * 0.5, 0],
        [L.ballastTopW * 0.5, L.ballastH],
        [-L.ballastTopW * 0.5, L.ballastH]
    ];
    const ballastGeo = makeBeveledExtrude(ballastPts, L.snap, 0, { axis: 'z', cornerRadius: 0.04, cornerSegments: 2 });
    const ballastBed = markNamedPart(makeMesh('railway_ballast_bed', ballastGeo, matBallast));
    ballastBed.position.set(0, 0, 0);
    animGroup.add(ballastBed);

    // Concrete shoulder curb strip on +X station edge (flush Z)
    const curbGeo = makeRoundedBox(0.24, L.ballastH + 0.04, L.snap, 0.015, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const stationCurb = markNamedPart(makeMesh('station_shoulder_curb', curbGeo, matRelayBox));
    stationCurb.position.set(L.ballastBotW * 0.5 - 0.14, (L.ballastH + 0.04) * 0.5, 0);
    animGroup.add(stationCurb);

    // Recessed drainage culvert on +X ballast shoulder
    const drainGeo = makeRecessedPanel(0.42, 0.06, 0.58, 0.045, 0.04, 0.006, { upAxis: '+y' });
    const drainGrate = markNamedPart(makeMesh('ballast_drain_culvert', drainGeo, matIron));
    drainGrate.position.set(1.62, L.ballastH - 0.018, -1.35);
    animGroup.add(drainGrate);

    // 2. Sleepers & Bolted Tie-Plates (progressive turnout widening + headblock timbers)
    const evalBranchCenterX = (z) => {
        if (z <= L.switchStartZ) return 0;
        const u = (z - L.switchStartZ) / (L.halfSnap - L.switchStartZ);
        return L.branchEndX * u * u;
    };

    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.022, 0.24, 0.004, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt * 0.72, L.rBolt * 0.72, 0.028, 6);

    for (let i = 0; i < L.sleeperCount; i++) {
        const tz = -2.68 + (i + 0.5) * (5.36 / L.sleeperCount);
        const branchX = evalBranchCenterX(tz);
        const isHeadblock = Math.abs(tz - L.standZ) < 0.34;
        const leftExtent = isHeadblock ? -2.06 : -1.18;
        const rightExtent = Math.max(1.18, branchX + L.halfGauge + 0.44);
        const sW = rightExtent - leftExtent;
        const sCenterX = (leftExtent + rightExtent) * 0.5;

        const sleeperGeo = makeRoundedBox(sW, L.sleeperH, L.sleeperD, 0.014, 1, 2.5);
        const sleeper = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sleeper.position.set(sCenterX, L.ballastH + L.sleeperH * 0.5 - L.sleeperEmbed, tz);
        sleeper.rotation.y = (rand() - 0.5) * 0.016;
        animGroup.add(sleeper);

        // Tie plates on straight main rails
        for (const sgn of [-1, 1]) {
            const tp = makeMesh(`tie_plate_main_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, tiePlateGeo, matIron);
            tp.position.set(sgn * L.halfGauge, sleeperTopY + 0.008, tz);
            animGroup.add(tp);
        }

        // Extra tie plates for diverging rails once separated
        if (branchX > 0.16) {
            for (const sgn of [-1, 1]) {
                const rx = branchX + sgn * L.halfGauge;
                if (Math.abs(rx - L.halfGauge) > 0.14 && Math.abs(rx + L.halfGauge) > 0.14) {
                    const tpB = makeMesh(`tie_plate_branch_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, tiePlateGeo, matIron);
                    tpB.position.set(rx, sleeperTopY + 0.008, tz);
                    animGroup.add(tpB);
                }
            }
        }
    }
    tiePlateGeo.dispose();

    // Dedicated twin headblock timbers directly under harp switch stand
    const hbGeo = makeRoundedBox(1.12, L.sleeperH, 0.24, 0.014, 1, 2.5);
    for (const [idx, dz] of [-0.18, 0.18].entries()) {
        const hb = makeMesh(`headblock_timber_${idx + 1}`, hbGeo, matSleeper);
        hb.position.set(-1.54, L.ballastH + L.sleeperH * 0.5 - L.sleeperEmbed, L.standZ + dz);
        animGroup.add(hb);
    }
    hbGeo.dispose();

    // 3. Straight Main Stock Rails (flush 6.0m Z-mating I-beam profile)
    const railBaseGeo = makeRoundedBox(L.railBaseW, L.railBaseH, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railWebGeo = makeRoundedBox(L.railWebW, L.railWebH, L.snap, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railHeadW, L.railHeadH, L.snap, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const rx = sgn * L.halfGauge;
        const rBase = makeMesh(`main_rail_base_${tag}`, railBaseGeo, matIron);
        rBase.position.set(rx, railBaseY + L.railBaseH * 0.5, 0);
        animGroup.add(rBase);

        const rWeb = makeMesh(`main_rail_web_${tag}`, railWebGeo, matIron);
        rWeb.position.set(rx, railBaseY + L.railBaseH + L.railWebH * 0.5 - 0.005, 0);
        animGroup.add(rWeb);

        const rHead = markNamedPart(makeMesh(`main_rail_head_${tag}`, railHeadGeo, matRail));
        rHead.position.set(rx, railBaseY + L.railTotalH - L.railHeadH * 0.5, 0);
        animGroup.add(rHead);
    }
    railBaseGeo.dispose();
    railWebGeo.dispose();
    railHeadGeo.dispose();

    // 4. Diverging Turnout Curved Rails (clamped strictly to z <= +3.0)
    const curveSegs = lodSeg(14, 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'outer' : 'inner';
        const ptsHead = [];
        const ptsBase = [];
        const zStart = L.switchStartZ + 0.12;
        const zEnd = L.halfSnap - 0.005;
        for (let k = 0; k <= 8; k++) {
            const u = k / 8;
            const z = zStart + (zEnd - zStart) * u;
            const bx = evalBranchCenterX(z);
            const x = bx + sgn * L.halfGauge;
            ptsHead.push([x, railBaseY + L.railTotalH - L.railHeadH * 0.5, z]);
            ptsBase.push([x, railBaseY + L.railBaseH * 0.5, z]);
        }
        const divBaseGeo = makeTaperedTube(ptsBase, L.railBaseW * 0.52, curveSegs, 6, {
            profile: 'rect', aspect: 0.42, normalHint: [0, 1, 0], capEnds: true
        });
        const divHeadGeo = makeTaperedTube(ptsHead, L.railHeadW * 0.52, curveSegs, 6, {
            profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true
        });
        animGroup.add(makeMesh(`turnout_rail_base_${tag}`, divBaseGeo, matIron));
        animGroup.add(markNamedPart(makeMesh(`turnout_rail_head_${tag}`, divHeadGeo, matRail)));
    }

    // 5. Cast-Manganese Diamond Frog & Guard Rails
    const frogZ = 1.62;
    const frogX = L.halfGauge;
    const frogPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.045, 0.88, 0.008, 1, 2.5));
    const frogPlate = markNamedPart(makeMesh('turnout_crossing_frog', frogPlateGeo, matIron));
    frogPlate.position.set(frogX, railBaseY + 0.022, frogZ);
    animGroup.add(frogPlate);

    const frogVeeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.095, 0.48, 0.006, 1, 2.4));
    const frogVee = makeMesh('turnout_frog_point', frogVeeGeo, matRail);
    frogVee.position.set(frogX, railBaseY + 0.088, frogZ + 0.12);
    animGroup.add(frogVee);

    // Guard rail opposite the frog along the -X main rail
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.092, 1.38, 0.006, 1, 2.5));
    const guardMain = markNamedPart(makeMesh('turnout_guard_rail_l', guardGeo, matRail));
    guardMain.position.set(-L.halfGauge + 0.11, railBaseY + 0.082, frogZ);
    animGroup.add(guardMain);

    const guardBraceGeo = makeRoundedBox(0.12, 0.042, 0.08, 0.004, 1, 2.6);
    for (const gz of [frogZ - 0.48, frogZ, frogZ + 0.48]) {
        const gb = makeMesh(`guard_brace_${gz.toFixed(2)}`, guardBraceGeo, matIron);
        gb.position.set(-L.halfGauge + 0.055, railBaseY + 0.042, gz);
        animGroup.add(gb);
    }
    guardBraceGeo.dispose();

    // 6. Sliding Tie Bar & Switch Point Blades (prismatic_slide pivot)
    const tieBarPivot = mountPivotAtLocal('tie_bar_pivot', animGroup, [0, railBaseY + 0.042, L.standZ], {
        role: 'switch_tie_bar',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [-0.06, 0.06] },
        defaultOpenRatio: switchThrown ? 1 : 0
    });
    const slideShiftX = switchThrown ? 0.055 : -0.025;
    const tieBarOffset = makeOffsetGroup(tieBarPivot, 'tie_bar_offset', { rot: [0, 0, 0], pos: [slideShiftX, 0, 0] });

    const throwRod = markNamedPart(makeMesh(
        'switch_throw_rod',
        makeRoundedBox(2.58, 0.036, 0.052, 0.006, 1, 2.5),
        matIron
    ));
    throwRod.position.set(-0.42, 0, 0);
    tieBarOffset.add(throwRod);

    const pointBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.088, 1.24, 0.005, 1, 2.5));
    for (const [idx, bx] of [-L.halfGauge + 0.085, L.halfGauge - 0.085].entries()) {
        const blade = makeMesh(`switch_point_blade_${idx + 1}`, pointBladeGeo, matRail);
        blade.position.set(bx, 0.048, 0.60);
        blade.rotation.y = idx === 0 ? 0.035 : 0.045;
        tieBarOffset.add(blade);
    }
    pointBladeGeo.dispose();

    // 7. Cast-Iron Harp Switch Stand (on -X headblock timbers)
    const standBaseY = sleeperTopY;
    const basePlate = markNamedPart(makeMesh(
        'harp_stand_base_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.055, 0.66, 0.010, 1, 2.4)),
        matIron
    ));
    basePlate.position.set(L.standX, standBaseY + 0.022, L.standZ);
    animGroup.add(basePlate);

    // 4 chunky anchor bolts on base plate
    for (const [bx, bz] of [[-0.22, -0.26], [0.22, -0.26], [-0.22, 0.26], [0.22, 0.26]]) {
        const b = makeMesh(`stand_bolt_${bx}_${bz}`, boltGeo, matBrass);
        b.position.set(L.standX + bx, standBaseY + 0.056, L.standZ + bz);
        animGroup.add(b);
    }

    // Twin arched harp frame cheeks
    const harpPts = [
        [-0.22, 0],
        [0.22, 0],
        [0.16, 0.46],
        [0.08, 0.56],
        [-0.08, 0.56],
        [-0.16, 0.46]
    ];
    const harpGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(harpPts, 0.055, 0.008, { axis: 'z', cornerRadius: 0.025, cornerSegments: 2 }));
    for (const [idx, dz] of [-0.15, 0.15].entries()) {
        const cheek = makeMesh(`harp_frame_cheek_${idx + 1}`, harpGeo, matIron);
        cheek.position.set(L.standX, standBaseY + 0.042, L.standZ + dz);
        animGroup.add(cheek);
    }
    harpGeo.dispose();

    // Curved top locking quadrant bridge
    const quadBridge = markNamedPart(makeMesh(
        'harp_locking_quadrant',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.068, 0.38, 0.012, 1, 2.4)),
        matIron
    ));
    quadBridge.position.set(L.standX, standBaseY + 0.57, L.standZ);
    animGroup.add(quadBridge);

    // Crank housing connecting throw rod to vertical spindle
    const crankBox = makeMesh(
        'harp_crank_housing',
        makeRoundedBox(0.24, 0.18, 0.24, 0.014, 1, 2.4),
        matIron
    );
    crankBox.position.set(L.standX, standBaseY + 0.13, L.standZ);
    animGroup.add(crankBox);

    // Articulated Throw Lever (Zeroed Rest Pose + Offset Group)
    const leverPivot = mountPivotAtLocal('lever_pivot', animGroup, [L.standX, standBaseY + 0.24, L.standZ], {
        role: 'switch_lever',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-48, 48] },
        defaultOpenRatio: switchThrown ? 1 : 0
    });
    const leverAngle = switchThrown ? -0.64 : 0.64;
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, leverAngle], pos: [0, 0, 0] });

    const leverBar = markNamedPart(makeMesh(
        'switch_throw_lever_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.72, 0.052, 0.008, 1, 2.5)),
        matIron
    ));
    leverBar.position.set(0, 0.34, 0);
    leverOffset.add(leverBar);

    // Weighted cast-iron signal counterweight ball
    const weightLathePts = [
        [0, -L.rWeight],
        [L.rWeight * 0.65, -L.rWeight * 0.85],
        [L.rWeight, -L.rWeight * 0.2],
        [L.rWeight, L.rWeight * 0.2],
        [L.rWeight * 0.65, L.rWeight * 0.85],
        [0, L.rWeight]
    ];
    const weightGeo = makeLatheProfile(weightLathePts, lodSeg(12, 8));
    const counterweight = markNamedPart(makeMesh('switch_counterweight_ball', weightGeo, matSignalRed));
    counterweight.position.set(0, 0.56, 0);
    leverOffset.add(counterweight);

    const leverGrip = makeMesh(
        'switch_lever_grip',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.16, 0.062, 0.014, 1, 2.4)),
        matBrass
    );
    leverGrip.position.set(0, 0.72, 0);
    leverOffset.add(leverGrip);

    // 8. Vertical Target Spindle & Signal Lantern / Dwarf Target (target_vane_pivot)
    const targetVanePivot = mountPivotAtLocal('target_vane_pivot', animGroup, [L.standX, standBaseY + 0.58, L.standZ], {
        role: 'signal_target_vane',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [0, 90] },
        defaultOpenRatio: switchThrown ? 1 : 0
    });
    const vaneYaw = switchThrown ? Math.PI * 0.5 : 0;
    const vaneOffset = makeOffsetGroup(targetVanePivot, 'target_vane_offset', { rot: [0, vaneYaw, 0], pos: [0, 0, 0] });

    if (L.hasSignalLamp) {
        const mastH = 1.24;
        const mastGeo = new THREE.CylinderGeometry(L.rMast, L.rMast * 1.15, mastH, lodSeg(10, 8));
        const mast = markNamedPart(makeMesh('signal_target_mast', mastGeo, matIron));
        mast.position.set(0, mastH * 0.5 - 0.04, 0);
        vaneOffset.add(mast);

        // Red diamond arrow vane (faces +/-Z when straight, +/-X when thrown)
        const redVane = markNamedPart(makeMesh(
            'signal_target_vane_red',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.24, 0.024, 0.006, 1, 2.5)),
            matSignalRed
        ));
        redVane.position.set(0, 0.66, 0);
        vaneOffset.add(redVane);

        // Cream/Green circular target disc perpendicular to red vane
        const discGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.024, lodSeg(14, 10));
        discGeo.rotateZ(Math.PI * 0.5);
        const greenDisc = markNamedPart(makeMesh('signal_target_disc_green', discGeo, matSignalCream));
        greenDisc.position.set(0, 0.66, 0);
        vaneOffset.add(greenDisc);

        mountSurfaceDecal('decal_target_disc_pos', greenDisc, matTargetDiscDecal, [0.27, 0.27], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('decal_target_disc_neg', greenDisc, matTargetDiscDecal, [0.27, 0.27], {
            face: '-x', shape: 'circle', surfaceOffset: 0.0045
        });

        // Brass & Glass Station Switch Lantern at top of mast
        const lampY = mastH - 0.04;
        const lampBase = makeMesh(
            'signal_lantern_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.06, 0.22, 0.012, 1, 2.4)),
            matBrass
        );
        lampBase.position.set(0, lampY + 0.03, 0);
        vaneOffset.add(lampBase);

        const lampGlassGeo = new THREE.CylinderGeometry(L.rLamp, L.rLamp, 0.20, lodSeg(12, 8));
        const lampGlass = markNamedPart(makeMesh('signal_lantern_glass', lampGlassGeo, matGlass, false));
        lampGlass.position.set(0, lampY + 0.15, 0);
        vaneOffset.add(lampGlass);

        const lampCoreGeo = new THREE.CylinderGeometry(L.rLamp * 0.56, L.rLamp * 0.56, 0.15, lodSeg(10, 6));
        const lampCore = markNamedPart(makeMesh('signal_lantern_core', lampCoreGeo, matGlow, false));
        lampCore.position.set(0, lampY + 0.15, 0);
        vaneOffset.add(lampCore);

        // 4 brass corner guard struts around lantern glass
        for (const [cx, cz] of [[-0.088, -0.088], [0.088, -0.088], [-0.088, 0.088], [0.088, 0.088]]) {
            const strut = makeStrutBetween(
                `lantern_guard_${cx > 0 ? 'p' : 'n'}${cz > 0 ? 'p' : 'n'}`,
                [cx, lampY + 0.04, cz],
                [cx, lampY + 0.27, cz],
                0.010,
                matBrass,
                { embed: 0.015, radialSeg: 6, parent: vaneOffset }
            );
            strut.castShadow = true;
        }

        // Stepped brass lantern cupola cap
        const capPts = [
            [0, 0],
            [0.14, 0],
            [0.13, 0.04],
            [0.08, 0.11],
            [0.045, 0.15],
            [0.045, 0.19],
            [0, 0.21]
        ];
        const capGeo = makeLatheProfile(capPts, lodSeg(12, 8));
        const lampCap = markNamedPart(makeMesh('signal_lantern_cap', capGeo, matBrass));
        lampCap.position.set(0, lampY + 0.25, 0);
        vaneOffset.add(lampCap);

        // Station Track Switch Signboard mounted on stationary stand collar
        const signBracket = makeMesh(
            'station_sign_bracket',
            makeRoundedBox(0.36, 0.22, 0.036, 0.008, 1, 2.5),
            matIron
        );
        signBracket.position.set(L.standX - 0.16, standBaseY + 0.92, L.standZ + 0.14);
        animGroup.add(signBracket);
        makeStrutBetween('station_sign_arm', [L.standX, standBaseY + 0.92, L.standZ + 0.02], [L.standX - 0.12, standBaseY + 0.92, L.standZ + 0.14], 0.016, matIron, {
            embed: 0.02, radialSeg: 6, parent: animGroup
        });
        mountSurfaceDecal('decal_station_sign', signBracket, matSignDecal, [0.31, 0.17], {
            face: '+z', surfaceOffset: 0.0045
        });
    } else {
        // Compact Dwarf Ground Target for low-clearance metro / yard variants
        const dwarfStem = makeMesh(
            'dwarf_target_stem',
            new THREE.CylinderGeometry(L.rMast * 1.1, L.rMast * 1.25, 0.22, 8),
            matIron
        );
        dwarfStem.position.set(0, 0.08, 0);
        vaneOffset.add(dwarfStem);

        const dwarfHead = markNamedPart(makeMesh(
            'dwarf_target_head',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.20, 0.14, 0.018, 1, 2.4)),
            matSignalRed
        ));
        dwarfHead.position.set(0, 0.26, 0);
        vaneOffset.add(dwarfHead);

        const dwarfLensGeo = new THREE.CylinderGeometry(0.056, 0.056, 0.03, 10);
        dwarfLensGeo.rotateX(Math.PI * 0.5);
        const dwarfLensF = markNamedPart(makeMesh('dwarf_lens_front', dwarfLensGeo, matGlow, false));
        dwarfLensF.position.set(0, 0.26, 0.068);
        vaneOffset.add(dwarfLensF);

        const dwarfLensB = makeMesh('dwarf_lens_back', dwarfLensGeo, matGlow, false);
        dwarfLensB.position.set(0, 0.26, -0.068);
        vaneOffset.add(dwarfLensB);
    }

    // 9. Trackside Junction Relay Box (+X shoulder asymmetric industrial detail)
    const relayBaseY = L.ballastH - 0.02;
    const relayPedestal = makeMesh(
        'relay_box_pedestal',
        makeRoundedBox(0.36, 0.26, 0.30, 0.012, 1, 2.5),
        matIron
    );
    relayPedestal.position.set(L.relayX, relayBaseY + 0.13, L.relayZ);
    animGroup.add(relayPedestal);

    const relayCabinet = markNamedPart(makeMesh(
        'junction_relay_cabinet',
        makeRecessedPanel(0.46, 0.56, 0.36, 0.042, 0.032, 0.010, { upAxis: '+z' }),
        matRelayBox
    ));
    relayCabinet.position.set(L.relayX, relayBaseY + 0.52, L.relayZ);
    animGroup.add(relayCabinet);

    const relayRoof = makeMesh(
        'junction_relay_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(0.52, 0.055, 0.42, 0.010, 1, 2.4)),
        matIron
    );
    relayRoof.position.set(L.relayX, relayBaseY + 0.82, L.relayZ);
    animGroup.add(relayRoof);

    // Status beacon LED on top of relay box
    const relayBeacon = makeMesh(
        'relay_status_beacon',
        new THREE.CylinderGeometry(0.034, 0.038, 0.055, 8),
        matGlow,
        false
    );
    relayBeacon.position.set(L.relayX + 0.14, relayBaseY + 0.87, L.relayZ);
    animGroup.add(relayBeacon);

    mountSurfaceDecal('decal_relay_hazard', relayCabinet, matHazardDecal, [0.24, 0.24], {
        face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.032
    });

    // Armored cable conduit from relay box down into ballast toward switch points
    const conduitPts = [
        [L.relayX - 0.18, relayBaseY + 0.26, L.relayZ + 0.04],
        [L.relayX - 0.42, relayBaseY + 0.16, L.relayZ + 0.18],
        [L.relayX - 0.62, relayBaseY + 0.04, L.relayZ + 0.42],
        [L.halfGauge + 0.12, relayBaseY + 0.02, L.standZ]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.026, 10, 6, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('relay_cable_conduit', conduitGeo, matIron));

    boltGeo.dispose();

    // 10. Modular Track Ports & Analytical Colliders
    const branchExitYaw = Math.atan2(2 * L.branchEndX, L.halfSnap - L.switchStartZ);
    addSocket('entry_port', animGroup, [0, railTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port', 'rail_port'] });
    addSocket('exit_port', animGroup, [0, railTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port', 'rail_port'] });
    addSocket('exit_branch_port', animGroup, [L.branchEndX, railTopY, L.halfSnap], [0, branchExitYaw, 0], { accepts: ['road_port', 'rail_port'] });

    addAutoCollider(ballastBed, { name: 'col_ballast_track_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([basePlate, quadBridge, leverOffset, vaneOffset], { name: 'col_harp_switch_stand', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([relayPedestal, relayCabinet, relayRoof], { name: 'col_junction_relay_box', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}