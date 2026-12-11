// Asset: cable_tray_conduit | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.0m industrial galvanized ladder cable tray & dual-tier EMT conduit run.
// Features stanchion cradles, color-coded cable bundles, NEMA junction box, and snap ports.

export const meta = {
    id: 'cable_tray_conduit',
    name: 'Cable Tray Conduit',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'cable_routing', 'industrial_utility'],
    sceneTags: ['warehouse', 'industrial', 'cable_tray', 'conduit', 'modular', 'utility', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_industrial', options: ['galvanized_industrial', 'safety_yellow', 'cleanroom_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trayWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        conduitRows: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasJunctionBox: { type: 'boolean', group: 'structure', default: true },
        hasUpperConduitTier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Dual-Tier Industrial Run',
            values: { colorway: 'galvanized_industrial', accentColor: '', trayWidth: 0.56, conduitRows: 3, hasJunctionBox: true, hasUpperConduitTier: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Single Tray',
            values: { colorway: 'galvanized_industrial', accentColor: '', trayWidth: 0.42, conduitRows: 2, hasJunctionBox: false, hasUpperConduitTier: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy 4-Cable Hazard Bay',
            values: { colorway: 'safety_yellow', accentColor: '', trayWidth: 0.72, conduitRows: 4, hasJunctionBox: true, hasUpperConduitTier: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cleanroom Telemetry Night',
            values: { colorway: 'cleanroom_slate', accentColor: '#00E5FF', trayWidth: 0.56, conduitRows: 4, hasJunctionBox: true, hasUpperConduitTier: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'High-Vis Overhead Conduit',
            values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', trayWidth: 0.64, conduitRows: 3, hasJunctionBox: false, hasUpperConduitTier: true, nightMode: false }
        }
    },
    relatedAssets: ['industrial_pallet_rack', 'factory_junction_cabinet', 'modular_catwalk_grate', 'overhead_crane_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_industrial', 'safety_yellow', 'cleanroom_slate'], 'galvanized_industrial');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trayWidth = clamp(options.trayWidth, 0.42, 0.72, 0.56);
    const conduitRows = clampInt(options.conduitRows, 2, 4, 3);
    const hasJunctionBox = options.hasJunctionBox !== undefined ? Boolean(options.hasJunctionBox) : true;
    const hasUpperConduitTier = options.hasUpperConduitTier !== undefined ? Boolean(options.hasUpperConduitTier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trayWidth, conduitRows, hasJunctionBox, hasUpperConduitTier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        galvanized_industrial: {
            steel: '#AEB9C5',
            frame: '#3D444E',
            rubber: '#2A2E34',
            brass: '#D4A24C',
            hazard: '#E0A426',
            cableA: '#D96B27',
            cableB: '#2F6FD6',
            cableC: '#3B424D',
            led: '#00E5FF'
        },
        safety_yellow: {
            steel: '#C4B89B',
            frame: '#353A42',
            rubber: '#26292E',
            brass: '#D8A84E',
            hazard: '#F2B824',
            cableA: '#C93B4B',
            cableB: '#2F6FD6',
            cableC: '#3B424D',
            led: '#FF9E2C'
        },
        cleanroom_slate: {
            steel: '#CBD4DE',
            frame: '#4F5A68',
            rubber: '#30363F',
            brass: '#C6B088',
            hazard: '#58697E',
            cableA: '#2F6FD6',
            cableB: '#28A99E',
            cableC: '#444E5C',
            led: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_industrial;
    const ledHex = resolveHex(accentColor, pal.led);

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

    const L = strictLayout({
        spanX: 2.0,
        trayW: trayWidth,
        railH: 0.14,
        railThick: 0.036,
        flangeH: 0.022,
        flangeExtraD: 0.020,
        padH: 0.024,
        footH: 0.030,
        trayBaseY: 0.44,
        rungH: 0.024,
        rungW: 0.044,
        stanchionX: 0.64,
        upperTierY: 0.90,
        totalH: hasUpperConduitTier ? 1.04 : 0.66,
        rCableMain: 0.026,
        rCableSub: 0.020,
        rUpperPipe: 0.034,
        rBolt: 0.011,
        rGland: 0.018,
        rLed: 0.014,
        jboxX: 0.16,
        jboxW: 0.30,
        jboxH: 0.24,
        jboxD: 0.15
    });

    const matSteel = makeMat('mat_tray_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matFrame = makeMat('mat_frame_dark', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.62,
        metalness: 0.36,
        hdrMetalness: 0.68,
        weathering: 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_hazard_paint', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.44,
        metalness: 0.14,
        hdrMetalness: 0.30,
        aoYRange: [0, L.totalH]
    });
    const matCableA = makeMat('mat_cable_power', 'cloth_accent', {
        color: pal.cableA,
        roughness: 0.46,
        metalness: 0.04,
        microTexture: true,
        microKind: 'rubber'
    });
    const matCableB = makeMat('mat_cable_data', 'cloth_accent', {
        color: pal.cableB,
        roughness: 0.42,
        metalness: 0.06,
        microTexture: true,
        microKind: 'rubber'
    });
    const matCableC = makeMat('mat_cable_shield', 'secondary_trim', {
        color: pal.cableC,
        roughness: 0.52,
        metalness: 0.12,
        microTexture: true,
        microKind: 'rubber'
    });
    const matLed = makeMat('mat_status_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: '#A9E2F8',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.55,
        depthWrite: false
    });

    const matRailDecal = makeCanvasDecal('mat_decal_rail_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#F2B824';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 22, 0);
            ctx.lineTo(sx + 22 - h * 0.45, h);
            ctx.lineTo(sx - h * 0.45, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(w * 0.14, h * 0.16, w * 0.72, h * 0.68);
        ctx.strokeStyle = '#F2B824';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.14, h * 0.16, w * 0.72, h * 0.68);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HV CONDUIT 480V', w * 0.5, h * 0.52, w * 0.66);
    }, { width: 512, height: 128, roughness: 0.46, metalness: 0.08, transparent: true, alphaTest: 0.25 });

    const matJboxDecal = makeCanvasDecal('mat_decal_jbox_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1D2229';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#E0A426';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#E0A426';
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.26);
        ctx.lineTo(w * 0.38, h * 0.72);
        ctx.lineTo(w * 0.14, h * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1D2229';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', w * 0.26, h * 0.58, w * 0.18);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('BAY 04', w * 0.44, h * 0.40, w * 0.46);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('NEMA 4X', w * 0.44, h * 0.66, w * 0.46);
    }, { width: 384, height: 256, roughness: 0.42, metalness: 0.10, transparent: true, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_industrial;
        const lh = rHex(applied.accentColor, p.led);
        if (matByName.mat_tray_steel) matByName.mat_tray_steel.color.set(p.steel);
        if (matByName.mat_frame_dark) matByName.mat_frame_dark.color.set(p.frame);
        if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_hazard_paint) matByName.mat_hazard_paint.color.set(p.hazard);
        if (matByName.mat_cable_power) matByName.mat_cable_power.color.set(p.cableA);
        if (matByName.mat_cable_data) matByName.mat_cable_data.color.set(p.cableB);
        if (matByName.mat_cable_shield) matByName.mat_cable_shield.color.set(p.cableC);
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(lh);
            setDayEmissive(matByName.mat_status_led, lh, 0.35);
            setNightEmissive(matByName.mat_status_led, lh, 1.65);
        }
    });

    const railCenterY = L.trayBaseY + L.railH * 0.5;
    const railZ = L.trayW * 0.5 - L.railThick * 0.5;
    const railGeo = makeRoundedBox(L.spanX, L.railH, L.railThick, 0.008, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });
    const flangeGeo = makeRoundedBox(L.spanX, L.flangeH, L.railThick + L.flangeExtraD, 0.006, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });

    let frontRailMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const rail = markNamedPart(makeMesh(`tray_rail_${tag}`, railGeo, matSteel));
        rail.position.set(0, railCenterY, sgn * railZ);
        animGroup.add(rail);
        if (sgn > 0) frontRailMesh = rail;

        const topFlange = makeMesh(`tray_flange_${tag}_top`, flangeGeo, matSteel);
        topFlange.position.set(0, L.trayBaseY + L.railH + L.flangeH * 0.5 - 0.003, sgn * railZ);
        const botFlange = makeMesh(`tray_flange_${tag}_bot`, flangeGeo, matSteel);
        botFlange.position.set(0, L.trayBaseY - L.flangeH * 0.5 + 0.003, sgn * railZ);
        animGroup.add(topFlange, botFlange);
    }
    railGeo.dispose();
    flangeGeo.dispose();

    const innerSpanZ = L.trayW - L.railThick * 2 + 0.024;
    const rungY = L.trayBaseY + 0.028;
    const rungGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rungW, L.rungH, innerSpanZ, 0.006, 1, smoothVal));
    const rungXs = [-0.84, -0.56, -0.28, 0.0, 0.28, 0.56, 0.84];
    for (let i = 0; i < rungXs.length; i++) {
        const rung = makeMesh(`tray_rung_${i + 1}`, rungGeo, matSteel);
        rung.position.set(rungXs[i], rungY, 0);
        animGroup.add(rung);
    }
    rungGeo.dispose();

    const spliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.railH - 0.024, 0.016, 0.004, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.026, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-0.84, 0.84]) {
        const xTag = sx < 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const plate = makeMesh(`splice_plate_${zTag}_${xTag}`, spliceGeo, matHazard);
            plate.position.set(sx, railCenterY, sz * (L.trayW * 0.5 + 0.012));
            animGroup.add(plate);

            for (const bx of [-0.044, 0.044]) {
                const bolt = makeMesh(`splice_bolt_${zTag}_${xTag}_${bx < 0 ? 1 : 2}`, boltGeo, matBrass);
                bolt.position.set(sx + bx, railCenterY, sz * (L.trayW * 0.5 + 0.022));
                animGroup.add(bolt);
            }
        }
    }
    spliceGeo.dispose();
    boltGeo.dispose();

    const padW = 0.20;
    const padD = L.trayW + 0.12;
    const padGeo = makeRoundedBox(padW, L.padH, padD, 0.008, 1, 2.4);
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW - 0.022, L.footH, padD - 0.022, 0.008, 1, 2.5));
    const legH = L.trayBaseY - (L.padH + L.footH) + 0.016;
    const legGeo = makeRoundedBox(0.056, legH, 0.056, 0.010, 1, 2.5);
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074, 0.046, L.trayW + 0.06, 0.010, 1, 2.5));
    const anchorGeo = new THREE.CylinderGeometry(L.rBolt * 1.15, L.rBolt * 1.15, 0.024, 6);

    for (const sgnX of [-1, 1]) {
        const xTag = sgnX < 0 ? 'l' : 'r';
        const sx = sgnX * L.stanchionX;

        const pad = markNamedPart(makeMesh(`stanchion_pad_${xTag}`, padGeo, matRubber));
        pad.position.set(sx, L.padH * 0.5, 0);
        const foot = markNamedPart(makeMesh(`stanchion_foot_${xTag}`, footGeo, matFrame));
        foot.position.set(sx, L.padH + L.footH * 0.5, 0);
        const cradle = markNamedPart(makeMesh(`stanchion_cradle_${xTag}`, cradleGeo, matFrame));
        cradle.position.set(sx, L.trayBaseY - 0.024, 0);
        animGroup.add(pad, foot, cradle);

        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'f' : 'b';
            const legZ = sgnZ * (L.trayW * 0.5 - 0.046);
            const leg = makeMesh(`stanchion_leg_${zTag}_${xTag}`, legGeo, matFrame);
            leg.position.set(sx, L.padH + L.footH + legH * 0.5 - 0.008, legZ);
            animGroup.add(leg);

            const gusset = makeStrutBetween(
                `stanchion_gusset_${zTag}_${xTag}`,
                [sx, L.padH + L.footH + 0.06, legZ],
                [sx, L.trayBaseY - 0.024, sgnZ * (L.trayW * 0.22)],
                0.014,
                matFrame,
                { embed: 0.018, radialSeg: 8, parent: animGroup }
            );
            void gusset;

            const anchor = makeMesh(`anchor_bolt_${zTag}_${xTag}`, anchorGeo, matBrass);
            anchor.position.set(sx, L.padH + L.footH + 0.010, sgnZ * (padD * 0.5 - 0.042));
            animGroup.add(anchor);
        }
    }
    padGeo.dispose();
    footGeo.dispose();
    legGeo.dispose();
    cradleGeo.dispose();
    anchorGeo.dispose();

    const busbarGeo = makeRoundedBox(L.spanX, 0.016, 0.012, 0.003, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const busbar = markNamedPart(makeMesh('ground_busbar', busbarGeo, matBrass));
    busbar.position.set(0, railCenterY - 0.018, -(L.trayW * 0.5 - L.railThick - 0.010));
    animGroup.add(busbar);
    busbarGeo.dispose();

    const lugGeo = makeRoundedBox(0.036, 0.032, 0.028, 0.006, 1, 2.4);
    for (const lx of [-0.64, 0.64]) {
        const lug = makeMesh(`ground_lug_${lx < 0 ? 'l' : 'r'}`, lugGeo, matBrass);
        lug.position.set(lx, railCenterY - 0.018, -(L.trayW * 0.5 - L.railThick - 0.012));
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const cableMats = [matCableA, matCableB, matCableC, matCableA];
    const usableZ = L.trayW - L.railThick * 2 - 0.10;
    const clampXs = [-0.56, 0.0, 0.56];
    const rungTopY = rungY + L.rungH * 0.5;

    for (let ci = 0; ci < conduitRows; ci++) {
        const t = conduitRows === 1 ? 0.5 : ci / (conduitRows - 1);
        const cz = (t - 0.5) * usableZ;
        const rCab = ci % 2 === 0 ? L.rCableMain : L.rCableSub;
        const cy = rungTopY + rCab - 0.005;
        const wave = (ci % 2 === 0 ? 1 : -1) * 0.008;
        const pts = [
            [-L.spanX * 0.5, cy, cz],
            [-0.48, cy, cz + wave],
            [0.48, cy, cz - wave],
            [L.spanX * 0.5, cy, cz]
        ];
        const cableGeo = makeTaperedTube(pts, rCab, 20, 10, { capEnds: true });
        const cable = markNamedPart(makeMesh(`cable_run_${ci + 1}`, cableGeo, cableMats[ci % cableMats.length]));
        animGroup.add(cable);
        cableGeo.dispose();

        const saddleGeo = makeRoundedBox(0.032, rCab * 2.15, rCab * 2.55, 0.006, 1, 2.4);
        for (let ki = 0; ki < clampXs.length; ki++) {
            const saddle = makeMesh(`cable_clamp_${ci + 1}_${ki + 1}`, saddleGeo, matBrass);
            saddle.position.set(clampXs[ki], rungTopY + rCab * 0.92, cz);
            animGroup.add(saddle);
        }
        saddleGeo.dispose();
    }

    if (hasUpperConduitTier) {
        const riserBotY = L.trayBaseY + L.railH * 0.5;
        const riserTopY = L.upperTierY + 0.05;
        const riserH = riserTopY - riserBotY;
        const riserGeo = makeRoundedBox(0.044, riserH, 0.044, 0.008, 1, 2.5);
        const topBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.044, L.trayW + 0.04, 0.008, 1, 2.5));

        for (const sgnX of [-1, 1]) {
            const xTag = sgnX < 0 ? 'l' : 'r';
            const sx = sgnX * L.stanchionX;
            const topBeam = markNamedPart(makeMesh(`trapeze_beam_${xTag}`, topBeamGeo, matFrame));
            topBeam.position.set(sx, L.upperTierY - 0.022, 0);
            animGroup.add(topBeam);

            for (const sgnZ of [-1, 1]) {
                const zTag = sgnZ > 0 ? 'f' : 'b';
                const riser = makeMesh(`trapeze_post_${zTag}_${xTag}`, riserGeo, matFrame);
                riser.position.set(sx, riserBotY + riserH * 0.5, sgnZ * railZ);
                animGroup.add(riser);
            }
        }
        riserGeo.dispose();
        topBeamGeo.dispose();

        const upperPipeY = L.upperTierY + L.rUpperPipe - 0.006;
        const pipeZs = [-L.trayW * 0.22, L.trayW * 0.22];
        const pipeGeo = new THREE.CylinderGeometry(L.rUpperPipe, L.rUpperPipe, L.spanX, 14);
        pipeGeo.rotateZ(Math.PI * 0.5);

        const couplerProfile = [
            [L.rUpperPipe, -0.055],
            [L.rUpperPipe + 0.011, -0.048],
            [L.rUpperPipe + 0.011, -0.014],
            [L.rUpperPipe + 0.006, 0.0],
            [L.rUpperPipe + 0.011, 0.014],
            [L.rUpperPipe + 0.011, 0.048],
            [L.rUpperPipe, 0.055]
        ];
        const couplerGeo = makeLatheProfile(couplerProfile, 14);
        couplerGeo.rotateZ(Math.PI * 0.5);

        const clampRingGeo = makeRoundedBox(0.038, L.rUpperPipe * 2.25, L.rUpperPipe * 2.45, 0.008, 1, 2.4);

        for (let pi = 0; pi < pipeZs.length; pi++) {
            const pTag = pi === 0 ? 'back' : 'front';
            const pz = pipeZs[pi];
            const pipe = markNamedPart(makeMesh(`upper_conduit_${pTag}`, pipeGeo, matSteel));
            pipe.position.set(0, upperPipeY, pz);
            animGroup.add(pipe);

            const coupler = makeMesh(`conduit_coupler_${pTag}`, couplerGeo, matBrass);
            coupler.position.set(pi === 0 ? -0.18 : 0.22, upperPipeY, pz);
            animGroup.add(coupler);

            for (const sgnX of [-1, 1]) {
                const clampRing = makeMesh(`pipe_clamp_${pTag}_${sgnX < 0 ? 'l' : 'r'}`, clampRingGeo, matBrass);
                clampRing.position.set(sgnX * L.stanchionX, upperPipeY, pz);
                animGroup.add(clampRing);
            }
        }
        pipeGeo.dispose();
        couplerGeo.dispose();
        clampRingGeo.dispose();
    }

    if (hasJunctionBox) {
        const jboxCenterZ = L.trayW * 0.5 + L.jboxD * 0.5 + 0.034;
        const jboxCenterY = railCenterY + 0.01;
        const jboxGeo = makeRecessedPanel(L.jboxW, L.jboxH, L.jboxD, 0.026, 0.018, 0.008, { face: '+z' });
        const jbox = markNamedPart(makeMesh('junction_box_body', jboxGeo, matHazard));
        jbox.position.set(L.jboxX, jboxCenterY, jboxCenterZ);
        animGroup.add(jbox);
        jboxGeo.dispose();

        for (const bx of [-0.10, 0.10]) {
            const brk = makeStrutBetween(
                `jbox_bracket_${bx < 0 ? 'l' : 'r'}`,
                [L.jboxX + bx, railCenterY, L.trayW * 0.5 - 0.01],
                [L.jboxX + bx, jboxCenterY, jboxCenterZ - L.jboxD * 0.5 + 0.015],
                0.016,
                matFrame,
                { embed: 0.016, radialSeg: 8, parent: animGroup }
            );
            void brk;
        }

        const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.044, 0.028, 0.005, 1, 2.4));
        for (const ly of [-0.055, 0.055]) {
            const latch = makeMesh(`jbox_latch_${ly < 0 ? 'bot' : 'top'}`, latchGeo, matSteel);
            latch.position.set(L.jboxX + L.jboxW * 0.5 + 0.008, jboxCenterY + ly, jboxCenterZ + 0.025);
            animGroup.add(latch);
        }
        latchGeo.dispose();

        const switchBaseGeo = new THREE.CylinderGeometry(0.026, 0.030, 0.022, 10);
        switchBaseGeo.rotateX(Math.PI * 0.5);
        const switchBase = makeMesh('jbox_switch_base', switchBaseGeo, matFrame);
        switchBase.position.set(L.jboxX + 0.075, jboxCenterY - 0.032, jboxCenterZ + L.jboxD * 0.5 - 0.012);
        const switchHandle = makeMesh('jbox_switch_handle', makeRoundedBox(0.056, 0.018, 0.024, 0.005, 1, 2.4), matCableA);
        switchHandle.position.set(L.jboxX + 0.075, jboxCenterY - 0.032, jboxCenterZ + L.jboxD * 0.5 + 0.004);
        switchHandle.rotation.z = 0.35;
        animGroup.add(switchBase, switchHandle);
        switchBaseGeo.dispose();

        const ledBaseGeo = new THREE.CylinderGeometry(L.rLed * 1.35, L.rLed * 1.5, 0.018, 10);
        ledBaseGeo.rotateX(Math.PI * 0.5);
        const ledBase = makeMesh('jbox_led_bezel', ledBaseGeo, matBrass);
        ledBase.position.set(L.jboxX + 0.075, jboxCenterY + 0.055, jboxCenterZ + L.jboxD * 0.5 - 0.012);
        const ledCore = makeMesh('jbox_status_led', new THREE.SphereGeometry(L.rLed, 10, 8), matLed, false);
        ledCore.position.set(L.jboxX + 0.075, jboxCenterY + 0.055, jboxCenterZ + L.jboxD * 0.5 - 0.002);
        const ledLens = makeMesh('jbox_status_lens', new THREE.SphereGeometry(L.rLed * 1.28, 10, 8), matGlass, false);
        ledLens.position.set(L.jboxX + 0.075, jboxCenterY + 0.055, jboxCenterZ + L.jboxD * 0.5 - 0.001);
        animGroup.add(ledBase, ledCore, ledLens);
        ledBaseGeo.dispose();

        const glandGeo = new THREE.CylinderGeometry(L.rGland, L.rGland * 1.15, 0.036, 8);
        for (const gx of [-0.055, 0.055]) {
            const gland = makeMesh(`jbox_gland_${gx < 0 ? 'l' : 'r'}`, glandGeo, matBrass);
            gland.position.set(L.jboxX + gx, jboxCenterY + L.jboxH * 0.5 + 0.012, jboxCenterZ - 0.012);
            animGroup.add(gland);
        }
        glandGeo.dispose();

        const feederPts = [
            [L.jboxX - 0.055, jboxCenterY + L.jboxH * 0.5 + 0.018, jboxCenterZ - 0.012],
            [L.jboxX - 0.055, jboxCenterY + L.jboxH * 0.5 + 0.095, jboxCenterZ - 0.045],
            [L.jboxX - 0.055, railCenterY + L.railH * 0.5 + 0.045, L.trayW * 0.5 - 0.08],
            [L.jboxX - 0.055, rungTopY + 0.015, L.trayW * 0.25]
        ];
        const feederGeo = makeTaperedTube(feederPts, 0.015, 16, 8, { capEnds: true });
        const feeder = markNamedPart(makeMesh('jbox_feeder_conduit', feederGeo, matCableC));
        animGroup.add(feeder);
        feederGeo.dispose();

        mountSurfaceDecal('decal_jbox_badge', jbox, matJboxDecal, [0.115, 0.082], {
            face: '+z',
            surfaceOffset: 0.0045,
            insideRecess: true,
            recessDepth: 0.018,
            offsetUV: [-0.048, 0.006],
            conformToSurface: 'auto'
        });
    }

    if (frontRailMesh) {
        mountSurfaceDecal('decal_rail_hazard', frontRailMesh, matRailDecal, [0.42, 0.095], {
            face: '+z',
            surfaceOffset: 0.005,
            offsetUV: [-0.34, 0.0],
            conformToSurface: 'auto'
        });
    }

    const beaconStrip = makeMesh('telemetry_tracer_strip', makeRoundedBox(0.28, 0.014, 0.010, 0.003, 1, 2.4), matLed, false);
    beaconStrip.position.set(-0.34, railCenterY + L.railH * 0.5 + 0.014, railZ + 0.016);
    animGroup.add(beaconStrip);

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_cable_tray_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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