// Asset: modular_industrial_pipe_elbow | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Archetype: #12 modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked 90-Deg Industrial Pipe Elbow

export const meta = {
    id: 'modular_industrial_pipe_elbow',
    name: 'Modular Industrial Pipe Elbow',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pipe_routing', 'industrial_manifold', 'rotary_valve'],
    sceneTags: ['industrial', 'pipe', 'elbow', 'modular', 'warehouse', 'factory', 'utility'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_steel', options: ['hazard_steel', 'copper_steam', 'cryo_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pipeRadius: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.03 },
        pipeElevation: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.98, step: 0.06 },
        hasValveManifold: { type: 'boolean', group: 'structure', default: true },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Hazard Pipe Elbow', values: { colorway: 'hazard_steel', accentColor: '', pipeRadius: 0.24, pipeElevation: 0.78, hasValveManifold: true, hasSafetyCage: true, nightMode: false } },
        compact_min: { label: 'Low Bare Pipe Elbow', values: { colorway: 'hazard_steel', accentColor: '', pipeRadius: 0.18, pipeElevation: 0.62, hasValveManifold: false, hasSafetyCage: false, nightMode: false } },
        grand_max: { label: 'Heavy High-Pressure Manifold', values: { colorway: 'copper_steam', accentColor: '', pipeRadius: 0.30, pipeElevation: 0.98, hasValveManifold: true, hasSafetyCage: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Cryo Line', values: { colorway: 'cryo_slate', accentColor: '#00E5FF', pipeRadius: 0.24, pipeElevation: 0.84, hasValveManifold: true, hasSafetyCage: true, nightMode: true } },
        alt_silhouette: { label: 'Open Steam Valve Bend', values: { colorway: 'copper_steam', accentColor: '#FF9E2C', pipeRadius: 0.27, pipeElevation: 0.72, hasValveManifold: true, hasSafetyCage: false, nightMode: false } }
    },
    relatedAssets: ['modular_industrial_pipe_straight', 'modular_industrial_pipe_tee', 'industrial_pressure_tank', 'warehouse_catwalk_platform'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_steel', 'copper_steam', 'cryo_slate'], 'hazard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pipeRadius = clamp(options.pipeRadius, 0.18, 0.30, 0.24);
    const pipeElevation = clamp(options.pipeElevation, 0.62, 0.98, 0.78);
    const hasValveManifold = options.hasValveManifold !== undefined ? Boolean(options.hasValveManifold) : true;
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pipeRadius, pipeElevation, hasValveManifold, hasSafetyCage, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_steel: { pipe: '#5B6B7C', skid: '#383F49', brass: '#D4A24C', accent: '#E5A122', valve: '#C93B4B', rubber: '#282C33', glow: '#FF9E2C' },
        copper_steam: { pipe: '#A86240', skid: '#3E3A38', brass: '#D9AE5B', accent: '#C87838', valve: '#B8323E', rubber: '#2B2827', glow: '#FF9E2C' },
        cryo_slate: { pipe: '#49637A', skid: '#2F3640', brass: '#B8C4D0', accent: '#2F6FD6', valve: '#2F80ED', rubber: '#232830', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        skidW: 2.0,
        skidD: 1.88,
        skidH: 0.14,
        railD: 0.16,
        rPipe: pipeRadius,
        rFlange: pipeRadius + 0.115,
        flangeThick: 0.078,
        flangeStub: 0.12,
        arcR: 0.88,
        pipeY: pipeElevation,
        rManifold: 0.155,
        manifoldX: 0.52,
        manifoldZ: -0.34,
        manifoldTopY: pipeElevation + 0.30,
        rWheel: 0.175,
        rGauge: 0.088,
        cageH: Math.max(0.76, pipeElevation * 0.92),
        totalH: pipeElevation + 0.56
    });

    const matPipe = makeMat('mat_pipe_body', 'primary_surface', {
        color: pal.pipe, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.totalH]
    });
    const matSkid = makeMat('mat_skid_iron', 'secondary_trim', {
        color: pal.skid, roughness: 0.68, metalness: 0.42, hdrMetalness: 0.74,
        microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.totalH]
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matAccent = makeMat('mat_hazard_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.50, metalness: 0.14, aoYRange: [0, L.totalH]
    });
    const matValve = makeMat('mat_valve_paint', 'cloth_accent', {
        color: pal.valve, roughness: 0.38, metalness: 0.18
    });
    const matRubber = makeMat('mat_gasket_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false
    });
    const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_decal_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#242930';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A122';
        for (let x = -h; x < w + h; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 22, h);
            ctx.lineTo(x + 22 + h * 0.65, 0);
            ctx.lineTo(x + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(w * 0.18, h * 0.16, w * 0.64, h * 0.68);
        ctx.strokeStyle = '#E5A122';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.18, h * 0.16, w * 0.64, h * 0.68);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LINE-04  >>>  HIGH PSI', w * 0.5, h * 0.52, w * 0.58);
    }, { width: 512, height: 128, roughness: 0.62, metalness: 0.08 });

    const matGaugeDecal = makeCanvasDecal('mat_decal_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#F6F2E6';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2A3038';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, -0.35, 0.55);
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 8 ? '#C93B4B' : '#242930';
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.68, cy + Math.sin(ang) * rad * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.86, cy + Math.sin(ang) * rad * 0.86);
            ctx.stroke();
        }
        ctx.fillStyle = '#242930';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAR', cx, cy + rad * 0.42, w * 0.42);
        const nAng = -0.78;
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx - Math.cos(nAng) * 16, cy - Math.sin(nAng) * 16);
        ctx.lineTo(cx + Math.cos(nAng) * rad * 0.72, cy + Math.sin(nAng) * rad * 0.72);
        ctx.stroke();
        ctx.fillStyle = '#242930';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.45, metalness: 0.05,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#FFF0D4', nightEmissiveIntensity: 0.42
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pipe_body) matByName.mat_pipe_body.color.set(p.pipe);
        if (matByName.mat_skid_iron) matByName.mat_skid_iron.color.set(p.skid);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_hazard_accent) matByName.mat_hazard_accent.color.set(p.accent);
        if (matByName.mat_valve_paint) matByName.mat_valve_paint.color.set(p.valve);
        if (matByName.mat_gasket_rubber) matByName.mat_gasket_rubber.color.set(p.rubber);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_beacon_glow, g, 0.35);
            setNightEmissive(matByName.mat_beacon_glow, g, 1.65);
        }
    });

    // ---- 1. 2.000m Grid-Locked Industrial Floor Skid ----
    const railGeo = makeRoundedBox(L.skidW, L.skidH, L.railD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const railZ = L.skidD * 0.5 - L.railD * 0.5;
    const skidRailFront = markNamedPart(makeMesh('skid_rail_front', railGeo, matSkid));
    skidRailFront.position.set(0, L.skidH * 0.5, railZ);
    const skidRailRear = markNamedPart(makeMesh('skid_rail_rear', railGeo, matSkid));
    skidRailRear.position.set(0, L.skidH * 0.5, -railZ);
    animGroup.add(skidRailFront, skidRailRear);
    railGeo.dispose();

    const crossGeo = makeRoundedBox(0.12, 0.10, L.skidD - L.railD * 2 + 0.02, 0.010, 1, 2.5);
    for (const [tag, cx] of [['l', -0.84], ['mid', 0.0], ['r', 0.84]]) {
        const cross = makeMesh(`skid_cross_${tag}`, crossGeo, matSkid);
        cross.position.set(cx, 0.07, 0);
        animGroup.add(cross);
    }
    crossGeo.dispose();

    const deckGeo = makeRecessedPanel(L.skidW - 0.024, 0.06, L.skidD - L.railD * 2 - 0.02, 0.08, 0.018, 0.008, { upAxis: '+y' });
    const skidDeck = markNamedPart(makeMesh('skid_deck_plate', deckGeo, matSkid));
    skidDeck.position.set(0, 0.05, 0);
    animGroup.add(skidDeck);
    deckGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.036, 0.14, 0.008, 1, 2.4));
    const gussetCoords = [[-0.90, railZ], [0.90, railZ], [-0.90, -railZ], [0.90, -railZ]];
    for (let i = 0; i < gussetCoords.length; i++) {
        const g = makeMesh(`skid_gusset_${i + 1}`, gussetGeo, matAccent);
        g.position.set(gussetCoords[i][0], L.skidH + 0.012, gussetCoords[i][1]);
        animGroup.add(g);
    }
    gussetGeo.dispose();

    mountSurfaceDecal('decal_hazard_front', skidRailFront, matHazardDecal, [0.56, 0.105], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0.46, 0]
    });
    mountSurfaceDecal('decal_hazard_rear', skidRailRear, matHazardDecal, [0.56, 0.105], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [-0.35, 0]
    });

    // ---- 2. Hero 90-Degree Flanged Industrial Pipe Elbow ----
    const evalArcPt = (theta) => [
        -L.arcR + L.arcR * Math.cos(theta),
        L.pipeY,
        L.arcR + L.arcR * Math.sin(theta)
    ];

    const pipePoints = [[-0.975, L.pipeY, 0.0]];
    const arcSteps = 12;
    for (let i = 0; i <= arcSteps; i++) {
        const theta = -Math.PI * 0.5 + (i / arcSteps) * (Math.PI * 0.5);
        pipePoints.push(evalArcPt(theta));
    }
    pipePoints.push([0.0, L.pipeY, 0.975]);

    const elbowGeo = makeTaperedTube(pipePoints, L.rPipe, 28, 18, { capEnds: true });
    const pipeElbow = markNamedPart(makeMesh('pipe_elbow_body', elbowGeo, matPipe));
    animGroup.add(pipeElbow);
    elbowGeo.dispose();

    const rBore = L.rPipe * 0.76;
    const flangeProfile = [
        [0, 0.032],
        [rBore, 0.032],
        [rBore, 0.0],
        [L.rFlange - 0.012, 0.0],
        [L.rFlange, 0.010],
        [L.rFlange, L.flangeThick - 0.012],
        [L.rFlange - 0.014, L.flangeThick],
        [L.rPipe + 0.032, L.flangeThick],
        [L.rPipe + 0.022, L.flangeThick + 0.028],
        [0, L.flangeThick + 0.028]
    ];
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile(flangeProfile, 24));
    const flangeIn = markNamedPart(makeMesh('pipe_flange_in', flangeGeo, matSkid));
    flangeIn.position.set(-1.0, L.pipeY, 0.0);
    flangeIn.rotation.z = -Math.PI * 0.5;
    const flangeOut = markNamedPart(makeMesh('pipe_flange_out', flangeGeo, matSkid));
    flangeOut.position.set(0.0, L.pipeY, 1.0);
    flangeOut.rotation.x = -Math.PI * 0.5;
    animGroup.add(flangeIn, flangeOut);
    flangeGeo.dispose();

    const gasketGeo = new THREE.TorusGeometry(rBore + 0.024, 0.016, 8, 22);
    const gasketIn = makeMesh('pipe_gasket_in', gasketGeo, matRubber);
    gasketIn.position.set(-0.986, L.pipeY, 0.0);
    gasketIn.rotation.y = Math.PI * 0.5;
    const gasketOut = makeMesh('pipe_gasket_out', gasketGeo, matRubber);
    gasketOut.position.set(0.0, L.pipeY, 0.986);
    animGroup.add(gasketIn, gasketOut);
    gasketGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.034, 6);
    const rBoltCircle = L.rFlange - 0.044;
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bIn = makeMesh(`flange_bolt_in_${i + 1}`, boltGeo, matBrass);
        bIn.position.set(-1.0 + L.flangeThick + 0.010, L.pipeY + Math.sin(ang) * rBoltCircle, Math.cos(ang) * rBoltCircle);
        bIn.rotation.z = Math.PI * 0.5;

        const bOut = makeMesh(`flange_bolt_out_${i + 1}`, boltGeo, matBrass);
        bOut.position.set(Math.cos(ang) * rBoltCircle, L.pipeY + Math.sin(ang) * rBoltCircle, 1.0 - L.flangeThick - 0.010);
        bOut.rotation.x = Math.PI * 0.5;
        animGroup.add(bIn, bOut);
    }
    boltGeo.dispose();

    const ribGeo = new THREE.TorusGeometry(L.rPipe + 0.008, 0.024, 8, 22);
    const ribAngles = [-Math.PI * 0.375, -Math.PI * 0.25, -Math.PI * 0.125];
    for (let i = 0; i < ribAngles.length; i++) {
        const th = ribAngles[i];
        const pt = evalArcPt(th);
        const rib = markNamedPart(makeMesh(`pipe_rib_${i + 1}`, ribGeo, i === 1 ? matAccent : matBrass));
        rib.position.set(pt[0], pt[1], pt[2]);
        rib.rotation.y = -th;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // ---- 3. Twin Heavy Steel Support Cradles ----
    const cradleAngles = [-Math.PI * 0.375, -Math.PI * 0.125];
    const saddleGeo = new THREE.TorusGeometry(L.rPipe + 0.024, 0.022, 8, 20);
    const colTopY = L.pipeY - L.rPipe + 0.025;
    const colBotY = 0.06;
    const colH = Math.max(0.18, colTopY - colBotY);

    for (let i = 0; i < cradleAngles.length; i++) {
        const th = cradleAngles[i];
        const pt = evalArcPt(th);
        const radX = Math.cos(th);
        const radZ = Math.sin(th);

        const pedestal = markNamedPart(makeMesh(`cradle_pedestal_${i + 1}`, makeRoundedBox(0.16, colH, 0.16, 0.012, 1, 2.5), matSkid));
        pedestal.position.set(pt[0], colBotY + colH * 0.5, pt[2]);
        pedestal.rotation.y = -th;

        const basePad = makeMesh(`cradle_base_${i + 1}`, makeRoundedBox(0.32, 0.048, 0.28, 0.010, 1, 2.4), matAccent);
        basePad.position.set(pt[0], 0.088, pt[2]);
        basePad.rotation.y = -th;

        const clampRing = makeMesh(`cradle_saddle_${i + 1}`, saddleGeo, matSkid);
        clampRing.position.set(pt[0], pt[1], pt[2]);
        clampRing.rotation.y = -th;

        animGroup.add(pedestal, basePad, clampRing);

        const strutTopY = colBotY + colH * 0.72;
        for (const [si, sgn] of [[1, -1], [2, 1]]) {
            const pA = [pt[0] + radX * sgn * 0.04, strutTopY, pt[2] + radZ * sgn * 0.04];
            const pB = [pt[0] + radX * sgn * 0.24, 0.08, pt[2] + radZ * sgn * 0.24];
            makeStrutBetween(`cradle_strut_${i + 1}_${si}`, pA, pB, 0.024, matSkid, { embed: 0.02, parent: animGroup });
        }
    }
    saddleGeo.dispose();

    // ---- 4. Optional Pressure-Relief Valve Manifold & Analog Gauge ----
    if (hasValveManifold) {
        const elbowMid = evalArcPt(-Math.PI * 0.25);
        const branchPts = [
            [elbowMid[0] - 0.04, L.pipeY, elbowMid[2] + 0.04],
            [elbowMid[0] + 0.20, L.pipeY, elbowMid[2] - 0.16],
            [L.manifoldX - 0.18, L.pipeY - 0.02, L.manifoldZ + 0.12],
            [L.manifoldX, L.pipeY - 0.02, L.manifoldZ]
        ];
        const branchGeo = makeTaperedTube(branchPts, 0.068, 16, 12, { capEnds: true });
        const branchPipe = markNamedPart(makeMesh('manifold_branch_pipe', branchGeo, matPipe));
        animGroup.add(branchPipe);
        branchGeo.dispose();

        const tankH = L.manifoldTopY - 0.10;
        const tankProfile = [
            [0, 0],
            [L.rManifold + 0.055, 0],
            [L.rManifold + 0.055, 0.048],
            [L.rManifold, 0.068],
            [L.rManifold, tankH - 0.09],
            [L.rManifold * 0.86, tankH - 0.025],
            [L.rManifold * 0.44, tankH],
            [0, tankH]
        ];
        const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile(tankProfile, 22));
        const manifoldTank = markNamedPart(makeMesh('manifold_pressure_tank', tankGeo, matSkid));
        manifoldTank.position.set(L.manifoldX, 0.065, L.manifoldZ);
        animGroup.add(manifoldTank);
        tankGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(L.rManifold + 0.008, 0.016, 8, 22);
        const tankBand = makeMesh('manifold_brass_band', bandGeo, matBrass);
        tankBand.position.set(L.manifoldX, L.pipeY - 0.18, L.manifoldZ);
        tankBand.rotation.x = Math.PI * 0.5;
        animGroup.add(tankBand);
        bandGeo.dispose();

        const valveStem = makeMesh('valve_stem_collar', makeLatheProfile([
            [0, 0], [0.052, 0], [0.052, 0.036], [0.030, 0.055], [0.030, 0.145], [0, 0.145]
        ], 14), matBrass);
        valveStem.position.set(L.manifoldX, L.manifoldTopY - 0.045, L.manifoldZ);
        animGroup.add(valveStem);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [L.manifoldX, L.manifoldTopY + 0.095, L.manifoldZ], {
            role: 'rotary_valve', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));

        const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.024, 10, 24);
        const wheelRim = markNamedPart(makeMesh('valve_handwheel_rim', wheelRimGeo, matValve));
        wheelRim.rotation.x = Math.PI * 0.5;
        valvePivot.add(wheelRim);
        wheelRimGeo.dispose();

        const wheelHub = makeMesh('valve_handwheel_hub', new THREE.CylinderGeometry(0.044, 0.048, 0.052, 12), matBrass);
        valvePivot.add(wheelHub);

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2;
            makeStrutBetween(
                `valve_spoke_${i + 1}`,
                [0, 0, 0],
                [Math.cos(ang) * L.rWheel, 0, Math.sin(ang) * L.rWheel],
                0.015, matValve, { embed: 0.012, parent: valvePivot }
            );
        }

        const gaugeY = L.pipeY + 0.08;
        const gaugeZ = L.manifoldZ + L.rManifold + 0.055;
        makeStrutBetween('gauge_neck', [L.manifoldX, gaugeY, L.manifoldZ + L.rManifold - 0.03], [L.manifoldX, gaugeY, gaugeZ], 0.024, matBrass, { embed: 0.015, parent: animGroup });

        const gaugeBodyGeo = makeLatheProfile([
            [0, -0.036], [L.rGauge, -0.036], [L.rGauge + 0.010, -0.022],
            [L.rGauge + 0.010, 0.028], [L.rGauge * 0.88, 0.034], [0, 0.034]
        ], 22);
        const gaugeBody = markNamedPart(makeMesh('pressure_gauge_housing', gaugeBodyGeo, matBrass));
        gaugeBody.position.set(L.manifoldX, gaugeY, gaugeZ);
        gaugeBody.rotation.x = Math.PI * 0.5;
        animGroup.add(gaugeBody);
        gaugeBodyGeo.dispose();

        mountSurfaceDecal('pressure_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        const gaugeGlassGeo = new THREE.CylinderGeometry(L.rGauge * 0.86, L.rGauge * 0.86, 0.010, 20);
        const gaugeGlass = makeMesh('pressure_gauge_glass', gaugeGlassGeo, matGlass, false);
        gaugeGlass.position.set(L.manifoldX, gaugeY, gaugeZ + 0.044);
        gaugeGlass.rotation.x = Math.PI * 0.5;
        animGroup.add(gaugeGlass);
        gaugeGlassGeo.dispose();

        const beaconX = L.manifoldX + 0.18;
        const beaconY = L.manifoldTopY - 0.08;
        const beaconZ = L.manifoldZ - 0.12;
        makeStrutBetween('beacon_arm', [L.manifoldX + 0.08, beaconY - 0.04, L.manifoldZ - 0.06], [beaconX, beaconY, beaconZ], 0.018, matSkid, { embed: 0.02, parent: animGroup });
        const beaconBase = makeMesh('beacon_base', new THREE.CylinderGeometry(0.046, 0.054, 0.044, 14), matSkid);
        beaconBase.position.set(beaconX, beaconY, beaconZ);
        const beaconLens = markNamedPart(makeMesh('beacon_status_lens', makeLatheProfile([
            [0, 0], [0.038, 0], [0.038, 0.054], [0.026, 0.080], [0, 0.088]
        ], 14), matGlow, false));
        beaconLens.position.set(beaconX, beaconY + 0.018, beaconZ);
        animGroup.add(beaconBase, beaconLens);
    }

    // ---- 5. Optional Protective Safety Bumper Cage & Grating ----
    if (hasSafetyCage) {
        const postCoords = [[-0.90, -0.82], [0.90, -0.82], [0.90, 0.82]];
        const postGeo = new THREE.CylinderGeometry(0.032, 0.036, L.cageH, 10);
        const capGeo = new THREE.SphereGeometry(0.036, 10, 8);
        for (let i = 0; i < postCoords.length; i++) {
            const px = postCoords[i][0];
            const pz = postCoords[i][1];
            const post = markNamedPart(makeMesh(`cage_post_${i + 1}`, postGeo, matAccent));
            post.position.set(px, L.skidH - 0.02 + L.cageH * 0.5, pz);
            const cap = makeMesh(`cage_cap_${i + 1}`, capGeo, matSkid);
            cap.position.set(px, L.skidH - 0.02 + L.cageH, pz);
            animGroup.add(post, cap);
        }
        postGeo.dispose();
        capGeo.dispose();

        for (const [ri, frac] of [[1, 0.48], [2, 0.90]]) {
            const ry = L.skidH - 0.02 + L.cageH * frac;
            makeStrutBetween(`cage_rail_rear_${ri}`, [-0.90, ry, -0.82], [0.90, ry, -0.82], 0.024, matAccent, { embed: 0.015, parent: animGroup });
            makeStrutBetween(`cage_rail_right_${ri}`, [0.90, ry, -0.82], [0.90, ry, 0.82], 0.024, matAccent, { embed: 0.015, parent: animGroup });
        }

        const grateGeo = makeRoundedBox(0.62, 0.024, 0.44, 0.006, 1, 2.4);
        const grate1 = makeMesh('skid_grate_rear', grateGeo, matBrass);
        grate1.position.set(-0.38, 0.088, -0.46);
        const grate2 = makeMesh('skid_grate_front', grateGeo, matBrass);
        grate2.position.set(0.46, 0.088, 0.42);
        animGroup.add(grate1, grate2);
        grateGeo.dispose();
    }

    // ---- 6. Modular Snap & Pipe-Routing Sockets + Analytical Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'pipe_port'] });
    addSocket('entry_port', animGroup, [-1.0, L.pipeY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('exit_port', animGroup, [0, L.pipeY, 1.0], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addAutoCollider(animGroup, { name: 'col_pipe_elbow_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}