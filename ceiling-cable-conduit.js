// Asset: ceiling_cable_conduit | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked modular overhead cable tray, parallel steel conduits, ceiling trapeze hangers & junction box.
// Strict x in [-1.000, +1.000] flat mating faces, shared aoYRange, 4-view industrial detail & localized night LEDs.

export const meta = {
    id: 'ceiling_cable_conduit',
    name: 'Ceiling Cable Conduit',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'ceiling', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'cable_routing', 'ceiling_mount'],
    sceneTags: ['conduit', 'cable', 'ceiling', 'industrial', 'modular', 'utility', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_steel', options: ['industrial_steel', 'hazard_yellow', 'cleanroom_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trayDepth: { type: 'number', group: 'proportion', default: 0.58, min: 0.42, max: 0.78, step: 0.06 },
        hangerDrop: { type: 'number', group: 'proportion', default: 0.36, min: 0.24, max: 0.56, step: 0.08 },
        conduitCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasJunctionBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Standard Industrial Run',
            values: { colorway: 'industrial_steel', accentColor: '', trayDepth: 0.58, hangerDrop: 0.36, conduitCount: 3, hasJunctionBox: true, nightMode: false }
        },
        compact_min: {
            label: 'Slim Bare Tray',
            values: { colorway: 'industrial_steel', accentColor: '', trayDepth: 0.42, hangerDrop: 0.24, conduitCount: 2, hasJunctionBox: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Hazard Bus',
            values: { colorway: 'hazard_yellow', accentColor: '', trayDepth: 0.78, hangerDrop: 0.56, conduitCount: 4, hasJunctionBox: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Telemetry Active',
            values: { colorway: 'industrial_steel', accentColor: '#00E5FF', trayDepth: 0.58, hangerDrop: 0.40, conduitCount: 3, hasJunctionBox: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cleanroom Quad Conduit',
            values: { colorway: 'cleanroom_white', accentColor: '#FF9E2C', trayDepth: 0.66, hangerDrop: 0.32, conduitCount: 4, hasJunctionBox: false, nightMode: false }
        }
    },
    relatedAssets: ['industrial_junction_panel', 'modular_ventilation_duct', 'overhead_crane_rail', 'cleanroom_corridor_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_steel', 'hazard_yellow', 'cleanroom_white'], 'industrial_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trayDepth = clamp(options.trayDepth, 0.42, 0.78, 0.58);
    const hangerDrop = clamp(options.hangerDrop, 0.24, 0.56, 0.36);
    const conduitCount = clampInt(options.conduitCount, 2, 4, 3);
    const hasJunctionBox = options.hasJunctionBox !== undefined ? Boolean(options.hasJunctionBox) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trayDepth, hangerDrop, conduitCount, hasJunctionBox, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_steel: {
            tray: '#586270', trim: '#383F49', pipe: '#A8B5C4', brass: '#CFA049',
            cableA: '#D95338', cableB: '#2E77C7', cableC: '#343A42', led: '#00E5FF', stripe: '#E5A93B'
        },
        hazard_yellow: {
            tray: '#D69A2D', trim: '#2E333B', pipe: '#98A4B3', brass: '#D4A24C',
            cableA: '#C93B4B', cableB: '#2B6CB0', cableC: '#252930', led: '#FF9E2C', stripe: '#22262C'
        },
        cleanroom_white: {
            tray: '#D8E0E8', trim: '#647080', pipe: '#B8C4D0', brass: '#C8A458',
            cableA: '#2F6FD6', cableB: '#3B8C5A', cableC: '#4A525E', led: '#00E5FF', stripe: '#2F6FD6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_steel;
    const ledHex = resolveHex(accentColor, pal.led);

    const trayBaseY = 0.056;
    const railH = 0.132;
    const conduitY = trayBaseY + railH + 0.088;
    const totalH = conduitY + hangerDrop;

    const L = strictLayout({
        spanW: 2.0,
        trayD: trayDepth,
        trayBaseY,
        railH,
        railThick: 0.036,
        conduitY,
        hangerDrop,
        totalH,
        hangerX: 0.68,
        rConduit: 0.035,
        rCoupler: 0.044,
        rRod: 0.012,
        rCableMain: 0.021,
        rCableSub: 0.016,
        jBoxX: 0.14,
        jBoxW: 0.34,
        jBoxH: 0.21,
        jBoxD: 0.11,
        conduitCount,
        hasJunctionBox
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const weather = roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset;

    const matTray = makeMat('mat_conduit_tray', 'primary_surface', {
        color: pal.tray, roughness: 0.56, metalness: 0.26, hdrMetalness: 0.45,
        microTexture: true, microKind: 'panel_lines', weathering: weather, aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_conduit_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.38, hdrMetalness: 0.65,
        weathering: weather, aoYRange: [0, L.totalH]
    });
    const matPipe = makeMat('mat_conduit_pipe', 'metal_hardware', {
        color: pal.pipe, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.totalH]
    });
    const matBrass = makeMat('mat_conduit_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86, aoYRange: [0, L.totalH]
    });
    const matCableA = makeMat('mat_cable_power', 'cloth_accent', {
        color: pal.cableA, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matCableB = makeMat('mat_cable_data', 'cloth_accent', {
        color: pal.cableB, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matCableC = makeMat('mat_cable_aux', 'secondary_trim', {
        color: pal.cableC, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'rubber'
    });
    const matLed = makeMat('mat_status_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_conduit_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#20252C';
        ctx.fillRect(8, 12, w - 16, h - 24);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 5;
        ctx.strokeRect(12, 16, w - 24, h - 32);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(22 + i * 24, h - 20);
            ctx.lineTo(36 + i * 24, 20);
            ctx.lineTo(48 + i * 24, 20);
            ctx.lineTo(34 + i * 24, h - 20);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('BUS-04 // HV-240V', 132, h * 0.5, w - 156);
    }, { width: 512, height: 128, roughness: 0.62, metalness: 0.08 });

    const matJBoxDecal = makeCanvasDecal('mat_jbox_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242A32';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#E5A93B';
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#E5A93B';
        ctx.beginPath();
        ctx.moveTo(74, 34);
        ctx.lineTo(112, 102);
        ctx.lineTo(36, 102);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1E232A';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', 74, 78, 40);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('JUNCTION A-12', 130, 56, w - 154);
        ctx.fillStyle = '#9FB0C4';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('ISOLATE BEFORE SERVICE', 130, 92, w - 154);
    }, { width: 512, height: 160, roughness: 0.58, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
        const glow = rHex(applied.accentColor, p.led);
        if (matByName.mat_conduit_tray) matByName.mat_conduit_tray.color.set(p.tray);
        if (matByName.mat_conduit_trim) matByName.mat_conduit_trim.color.set(p.trim);
        if (matByName.mat_conduit_pipe) matByName.mat_conduit_pipe.color.set(p.pipe);
        if (matByName.mat_conduit_brass) matByName.mat_conduit_brass.color.set(p.brass);
        if (matByName.mat_cable_power) matByName.mat_cable_power.color.set(p.cableA);
        if (matByName.mat_cable_data) matByName.mat_cable_data.color.set(p.cableB);
        if (matByName.mat_cable_aux) matByName.mat_cable_aux.color.set(p.cableC);
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(glow);
            setDayEmissive(matByName.mat_status_led, glow, 0.28);
            setNightEmissive(matByName.mat_status_led, glow, 1.55);
        }
    });

    // 1. Primary 2.000m Cable Tray Spine (strictly flat at x = +-1.000m)
    const railZ = L.trayD * 0.5 - L.railThick * 0.5;
    const railY = L.trayBaseY + L.railH * 0.5;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.railH, L.railThick, 0.008, {
        segments: 1, smoothness: smooth, flatAxes: ['x']
    }));
    const railFront = markNamedPart(makeMesh('tray_rail_front', railGeo, matTray));
    railFront.position.set(0, railY, railZ);
    const railBack = markNamedPart(makeMesh('tray_rail_back', railGeo, matTray));
    railBack.position.set(0, railY, -railZ);
    animGroup.add(railFront, railBack);
    railGeo.dispose();

    const innerZ = L.trayD - L.railThick * 2;
    const bottomPlateGeo = makeRoundedBox(L.spanW, 0.018, innerZ + 0.016, 0.004, {
        segments: 1, smoothness: smooth, flatAxes: ['x']
    });
    const bottomPlate = markNamedPart(makeMesh('tray_bottom_plate', bottomPlateGeo, matTrim));
    bottomPlate.position.set(0, L.trayBaseY + 0.017, 0);
    animGroup.add(bottomPlate);
    bottomPlateGeo.dispose();

    const rungGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.022, innerZ + 0.020, 0.005, 1, smooth));
    const rungXs = [-0.84, -0.50, -0.17, 0.17, 0.50, 0.84];
    for (let i = 0; i < rungXs.length; i++) {
        const rung = makeMesh(`tray_rung_${i + 1}`, rungGeo, matTray);
        rung.position.set(rungXs[i], L.trayBaseY + 0.031, 0);
        animGroup.add(rung);
    }
    rungGeo.dispose();

    // 2. Woven Insulated Cable Bundles inside Tray (mating flush at x = +-1.000m)
    const cableDefs = [
        { name: 'cable_bundle_power', z0: -innerZ * 0.28, ampZ: 0.016, phase: 0.0, r: L.rCableMain, mat: matCableA, y: L.trayBaseY + 0.056 },
        { name: 'cable_bundle_data', z0: 0.0, ampZ: -0.018, phase: 1.4, r: L.rCableMain * 0.92, mat: matCableB, y: L.trayBaseY + 0.055 },
        { name: 'cable_bundle_aux', z0: innerZ * 0.28, ampZ: 0.014, phase: 2.6, r: L.rCableSub, mat: matCableC, y: L.trayBaseY + 0.052 }
    ];
    for (const c of cableDefs) {
        const pts = [];
        const steps = 8;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const x = -1.0 + t * 2.0;
            const env = Math.sin(t * Math.PI);
            const z = c.z0 + Math.sin(t * Math.PI * 2 + c.phase) * c.ampZ * env;
            const y = c.y + Math.sin(t * Math.PI * 3) * 0.004 * env;
            pts.push([x, y, z]);
        }
        const cGeo = makeTaperedTube(pts, c.r, 16, 8, { capEnds: true });
        const cMesh = markNamedPart(makeMesh(c.name, cGeo, c.mat));
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.016, innerZ - 0.012, 0.005, 1, smooth));
    for (const [idx, tx] of [-0.68, 0.0, 0.68].entries()) {
        const tie = makeMesh(`tray_tie_clamp_${idx + 1}`, tieGeo, matTrim);
        tie.position.set(tx, L.trayBaseY + 0.078, 0);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    // 3. Parallel Heavy Steel Conduit Pipes (watertight flat caps at x = +-1.000m)
    const pipeGeo = makeLatheProfile([
        [0, -1.0], [L.rConduit, -1.0], [L.rConduit, 1.0], [0, 1.0]
    ], 14);
    const couplerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.042], [L.rCoupler, -0.042], [L.rCoupler, -0.016], [L.rCoupler * 1.08, -0.012],
        [L.rCoupler * 1.08, 0.012], [L.rCoupler, 0.016], [L.rCoupler, 0.042], [0, 0.042]
    ], 12));

    const pipeSpanZ = Math.max(0.14, L.trayD * 0.64);
    const conduitZs = [];
    for (let i = 0; i < L.conduitCount; i++) {
        const frac = L.conduitCount > 1 ? (i / (L.conduitCount - 1) - 0.5) : 0;
        const pz = frac * pipeSpanZ;
        conduitZs.push(pz);

        const pipe = markNamedPart(makeMesh(`conduit_pipe_${i + 1}`, pipeGeo, matPipe));
        pipe.rotation.z = -Math.PI * 0.5;
        pipe.position.set(0, L.conduitY, pz);
        animGroup.add(pipe);

        for (const [ci, cx] of [-0.82, 0.82].entries()) {
            const coupler = makeMesh(`conduit_coupler_${i + 1}_${ci + 1}`, couplerGeo, matBrass);
            coupler.rotation.z = -Math.PI * 0.5;
            coupler.position.set(cx, L.conduitY, pz);
            animGroup.add(coupler);
        }
    }
    pipeGeo.dispose();
    couplerGeo.dispose();

    // 4. Trapeze Ceiling Suspension Hangers & Conduit Rack Crossbars (strictly inboard at x = +-0.68m)
    const trapezeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.trayBaseY + 0.008, L.trayD + 0.064, 0.008, 1, smooth));
    const upperBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.036, L.trayD + 0.048, 0.007, 1, smooth));
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132, 0.032, L.trayD + 0.088, 0.008, 1, smooth));
    const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.022, 6);
    const rodZ = L.trayD * 0.5 + 0.012;

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const hx = sgn * L.hangerX;

        const trapeze = markNamedPart(makeMesh(`hanger_crossbar_${tag}`, trapezeGeo, matTrim));
        trapeze.position.set(hx, L.trayBaseY * 0.5, 0);
        animGroup.add(trapeze);

        const upperBar = markNamedPart(makeMesh(`conduit_rack_bar_${tag}`, upperBarGeo, matTrim));
        upperBar.position.set(hx, L.conduitY - L.rConduit - 0.012, 0);
        animGroup.add(upperBar);

        const plate = markNamedPart(makeMesh(`ceiling_mount_plate_${tag}`, plateGeo, matTray));
        plate.position.set(hx, L.totalH - 0.016, 0);
        animGroup.add(plate);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            makeStrutBetween(
                `hanger_rod_${zTag}${tag}`,
                [hx, 0.028, zSgn * rodZ],
                [hx, L.totalH - 0.016, zSgn * rodZ],
                L.rRod, matPipe, { embed: 0.014, radialSeg: 8, parent: animGroup }
            );

            const anchorBolt = makeMesh(`ceiling_anchor_bolt_${zTag}${tag}`, boltGeo, matBrass);
            anchorBolt.position.set(hx, L.totalH - 0.036, zSgn * (L.trayD * 0.34));
            animGroup.add(anchorBolt);

            const trapezeBolt = makeMesh(`trapeze_lock_nut_${zTag}${tag}`, boltGeo, matBrass);
            trapezeBolt.position.set(hx, 0.014, zSgn * rodZ);
            animGroup.add(trapezeBolt);
        }
    }
    trapezeGeo.dispose();
    upperBarGeo.dispose();
    plateGeo.dispose();
    boltGeo.dispose();

    // 5. Status LED Strips & Stencil Decals (Front & Back for 4-View Polish)
    const ledGeo = makeRoundedBox(0.46, 0.020, 0.016, 0.005, 1, smooth);
    const ledFront = markNamedPart(makeMesh('status_strip_front', ledGeo, matLed, false));
    ledFront.position.set(-0.34, railY + 0.026, L.trayD * 0.5 + 0.004);
    const ledBack = markNamedPart(makeMesh('status_strip_back', ledGeo, matLed, false));
    ledBack.position.set(0.0, railY + 0.026, -(L.trayD * 0.5 + 0.004));
    animGroup.add(ledFront, ledBack);
    ledGeo.dispose();

    mountSurfaceDecal('tray_stencil_front', railFront, matStencilDecal, [0.42, 0.088], {
        face: '+z', offsetUV: [-0.34, -0.014], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('tray_stencil_back', railBack, matStencilDecal, [0.46, 0.088], {
        face: '-z', offsetUV: [0.0, -0.014], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 6. Optional Service Junction Box (Asymmetric Hero Focal on +Z Side)
    if (L.hasJunctionBox) {
        const jBoxZ = L.trayD * 0.5 + L.jBoxD * 0.5 - 0.014;
        const jBoxY = railY + 0.024;
        const jBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.jBoxW, L.jBoxH, L.jBoxD, 0.024, 0.022, 0.008));
        const jBox = markNamedPart(makeMesh('junction_box_body', jBoxGeo, matTray));
        jBox.position.set(L.jBoxX, jBoxY, jBoxZ);
        animGroup.add(jBox);
        jBoxGeo.dispose();

        const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jBoxW - 0.056, L.jBoxH - 0.056, 0.024, 0.006, 1, smooth));
        const jLid = markNamedPart(makeMesh('junction_box_lid', lidGeo, matTrim));
        jLid.position.set(L.jBoxX, jBoxY, jBoxZ + L.jBoxD * 0.5 - 0.012);
        animGroup.add(jLid);
        lidGeo.dispose();

        mountSurfaceDecal('junction_decal_front', jLid, matJBoxDecal, [L.jBoxW - 0.078, L.jBoxH - 0.078], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const latchGeo = makeRoundedBox(0.024, 0.044, 0.028, 0.005, 1, smooth);
        for (const [li, lx] of [-L.jBoxW * 0.44, L.jBoxW * 0.44].entries()) {
            const latch = makeMesh(`junction_latch_${li + 1}`, latchGeo, matBrass);
            latch.position.set(L.jBoxX + lx, jBoxY, jBoxZ + L.jBoxD * 0.5 - 0.004);
            animGroup.add(latch);
        }
        latchGeo.dispose();

        const frontConduitZ = conduitZs[conduitZs.length - 1];
        for (const [gi, gx] of [-0.085, 0.085].entries()) {
            makeStrutBetween(
                `junction_gland_${gi + 1}`,
                [L.jBoxX + gx, jBoxY + L.jBoxH * 0.46, jBoxZ - 0.012],
                [L.jBoxX + gx, L.conduitY, frontConduitZ],
                0.018, matBrass, { embed: 0.016, radialSeg: 8, parent: animGroup }
            );
        }

        const beaconGeo = makeLatheProfile([[0, 0], [0.020, 0], [0.020, 0.022], [0.014, 0.032], [0, 0.034]], 10);
        const beacon = markNamedPart(makeMesh('junction_status_beacon', beaconGeo, matLed, false));
        beacon.position.set(L.jBoxX + L.jBoxW * 0.34, jBoxY + L.jBoxH * 0.5 - 0.004, jBoxZ + 0.012);
        animGroup.add(beacon);
        beaconGeo.dispose();
    }

    // 7. Standard 2.0m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addAutoCollider(animGroup, { name: 'col_conduit_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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