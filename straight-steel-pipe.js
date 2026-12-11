// Asset: straight_steel_pipe | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.0m straight industrial steel pipe section with bolted flanges, floor cradles, and optional pressure gauge & lagging.
// Grid-locked x in [-1.000, +1.000] with snap_left / snap_right pipe_port sockets.

export const meta = {
    id: 'straight_steel_pipe',
    name: 'Straight Steel Pipe',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pipe_conduit', 'pressure_gauge', 'support_cradle'],
    sceneTags: ['industrial', 'pipe', 'steel', 'modular', 'warehouse', 'conduit', 'plumbing'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'hazard_steam', 'chemical_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pipeDiameter: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.02 },
        supportHeight: { type: 'number', group: 'proportion', default: 0.56, min: 0.38, max: 0.78, step: 0.04 },
        hasGaugeAssembly: { type: 'boolean', group: 'structure', default: true },
        hasInsulationSleeve: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Galvanized Mainline',
            values: { colorway: 'galvanized_steel', accentColor: '', pipeDiameter: 0.36, supportHeight: 0.56, hasGaugeAssembly: true, hasInsulationSleeve: false, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Conduit',
            values: { colorway: 'galvanized_steel', accentColor: '', pipeDiameter: 0.26, supportHeight: 0.38, hasGaugeAssembly: false, hasInsulationSleeve: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Steam Lagged',
            values: { colorway: 'hazard_steam', accentColor: '', pipeDiameter: 0.48, supportHeight: 0.78, hasGaugeAssembly: true, hasInsulationSleeve: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Telemetry Line',
            values: { colorway: 'galvanized_steel', accentColor: '#00E5FF', pipeDiameter: 0.38, supportHeight: 0.60, hasGaugeAssembly: true, hasInsulationSleeve: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Olive Insulated Pipe',
            values: { colorway: 'chemical_olive', accentColor: '#FF9E2C', pipeDiameter: 0.42, supportHeight: 0.48, hasGaugeAssembly: false, hasInsulationSleeve: true, nightMode: false }
        }
    },
    relatedAssets: ['steel_pipe_elbow_90', 'steel_pipe_t_junction', 'industrial_gate_valve', 'industrial_pipe_rack_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'hazard_steam', 'chemical_olive'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pipeDiameter = clamp(options.pipeDiameter, 0.26, 0.48, 0.36);
    const supportHeight = clamp(options.supportHeight, 0.38, 0.78, 0.56);
    const hasGaugeAssembly = options.hasGaugeAssembly !== undefined ? Boolean(options.hasGaugeAssembly) : true;
    const hasInsulationSleeve = options.hasInsulationSleeve !== undefined ? Boolean(options.hasInsulationSleeve) : false;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pipeDiameter, supportHeight, hasGaugeAssembly, hasInsulationSleeve, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_steel: {
            pipe: '#9AA7B5',
            flange: '#464F5B',
            hardware: '#D4A24C',
            lagging: '#C2C9D1',
            gasket: '#353B44',
            emissive: '#00E5FF',
            stencilBg: '#2A3038',
            stencilFg: '#F2B830',
            labelText: 'HP-STEEL'
        },
        hazard_steam: {
            pipe: '#C8782A',
            flange: '#3D424A',
            hardware: '#D6B05C',
            lagging: '#B8BFC7',
            gasket: '#2D3138',
            emissive: '#FF9E2C',
            stencilBg: '#1F2329',
            stencilFg: '#F5C43D',
            labelText: 'STEAM 14B'
        },
        chemical_olive: {
            pipe: '#5E6E58',
            flange: '#3B423C',
            hardware: '#C9A85B',
            lagging: '#8D9589',
            gasket: '#2B302C',
            emissive: '#3FB950',
            stencilBg: '#232824',
            stencilFg: '#E6D3A3',
            labelText: 'COOLANT'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const emissiveHex = resolveHex(accentColor, pal.emissive);

    const rPipeVal = pipeDiameter * 0.5;
    const rFlangeVal = rPipeVal + 0.068;
    const pipeYVal = Math.max(supportHeight, rFlangeVal + 0.06);

    const L = strictLayout({
        spanX: 2.0,
        halfSpanX: 1.0,
        rPipe: rPipeVal,
        rBore: rPipeVal * 0.74,
        rFlange: rFlangeVal,
        rCollar: rPipeVal + 0.024,
        rSleeve: rPipeVal + 0.036,
        flangeThick: 0.048,
        pipeY: pipeYVal,
        supportX: 0.64,
        baseW: 0.22,
        baseH: 0.034,
        baseD: pipeDiameter + 0.24,
        collarHalfW: 0.095,
        rGauge: 0.072,
        gaugeThick: 0.044,
        topRefY: pipeYVal + rFlangeVal + (hasGaugeAssembly ? 0.24 : 0.04)
    });

    const matPipe = makeMat('mat_pipe_steel', 'primary_surface', {
        color: pal.pipe, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.topRefY],
        weathering: roleProfile.weatheringPreset
    });
    const matFlange = makeMat('mat_pipe_flange', 'secondary_trim', {
        color: pal.flange, roughness: 0.50, metalness: 0.48, hdrMetalness: 0.78,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.topRefY]
    });
    const matHardware = makeMat('mat_pipe_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLagging = makeMat('mat_pipe_lagging', 'cloth_accent', {
        color: pal.lagging, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'cloth_fold', aoYRange: [0, L.topRefY]
    });
    const matGasket = makeMat('mat_pipe_gasket', 'stone_mineral', {
        color: pal.gasket, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matBore = makeMat('mat_pipe_bore', 'secondary_trim', {
        color: '#181C22', roughness: 0.92, metalness: 0.04
    });
    const matGlass = makeMat('mat_pipe_glass', 'glass_clear', {
        color: '#B8E8FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false
    });
    const matEmissive = makeMat('mat_pipe_emissive', 'emissive_core', {
        color: emissiveHex, roughness: 0.14, metalness: 0.06,
        emissive: emissiveHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: emissiveHex, dayEmissiveIntensity: 0.28,
        nightEmissive: emissiveHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_pipe_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stencilBg;
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = pal.stencilFg;
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 20, w - 32, h - 40);
        ctx.fillStyle = pal.stencilFg;
        for (let i = 0; i < 3; i++) {
            const cx = 56 + i * 38;
            ctx.beginPath();
            ctx.moveTo(cx, 44);
            ctx.lineTo(cx + 24, h * 0.5);
            ctx.lineTo(cx, h - 44);
            ctx.lineTo(cx + 16, h - 44);
            ctx.lineTo(cx + 40, h * 0.5);
            ctx.lineTo(cx + 16, 44);
            ctx.closePath();
            ctx.fill();
        }
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.labelText, 198, h * 0.52, w - 228);
    }, { width: 512, height: 160, roughness: 0.62, metalness: 0.12 });

    const matGaugeDial = makeCanvasDecal('mat_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F6F3EA';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B313A';
        ctx.lineWidth = 8;
        ctx.stroke();

        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, -Math.PI * 0.28, Math.PI * 0.20);
        ctx.stroke();

        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
            const inner = i % 2 === 0 ? r * 0.64 : r * 0.72;
            ctx.strokeStyle = i >= 8 ? '#C93B4B' : '#232830';
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
            ctx.lineTo(cx + Math.cos(ang) * (r * 0.86), cy + Math.sin(ang) * (r * 0.86));
            ctx.stroke();
        }

        ctx.fillStyle = '#232830';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAR', cx, cy + r * 0.44, r * 0.9);

        const needleAng = -Math.PI * 0.36;
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx - Math.cos(needleAng) * 18, cy - Math.sin(needleAng) * 18);
        ctx.lineTo(cx + Math.cos(needleAng) * (r * 0.72), cy + Math.sin(needleAng) * (r * 0.72));
        ctx.stroke();
        ctx.fillStyle = '#2B313A';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.04,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#FFF2D6', nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const em = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_pipe_steel) matByName.mat_pipe_steel.color.set(p.pipe);
        if (matByName.mat_pipe_flange) matByName.mat_pipe_flange.color.set(p.flange);
        if (matByName.mat_pipe_hardware) matByName.mat_pipe_hardware.color.set(p.hardware);
        if (matByName.mat_pipe_lagging) matByName.mat_pipe_lagging.color.set(p.lagging);
        if (matByName.mat_pipe_gasket) matByName.mat_pipe_gasket.color.set(p.gasket);
        if (matByName.mat_pipe_emissive) {
            matByName.mat_pipe_emissive.color.set(em);
            setDayEmissive(matByName.mat_pipe_emissive, em, 0.28);
            setNightEmissive(matByName.mat_pipe_emissive, em, 1.55);
        }
    });

    const pipeGroup = makeGroup('pipe_assembly_grp');
    const supportsGroup = makeGroup('supports_assembly_grp');
    animGroup.add(pipeGroup, supportsGroup);

    const radialSeg = lodSeg(24, 14);
    const flangeInnerX = L.halfSpanX - L.flangeThick;

    const barrelProfile = [
        [0, -flangeInnerX - 0.01],
        [L.rPipe, -flangeInnerX - 0.01],
        [L.rPipe, -0.45],
        [L.rPipe + 0.006, -0.43],
        [L.rPipe, -0.41],
        [L.rPipe, 0.41],
        [L.rPipe + 0.006, 0.43],
        [L.rPipe, 0.45],
        [L.rPipe, flangeInnerX + 0.01],
        [0, flangeInnerX + 0.01]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, radialSeg);
    const barrelMesh = markNamedPart(makeMesh('pipe_main_barrel', barrelGeo, matPipe));
    barrelMesh.position.set(0, L.pipeY, 0);
    barrelMesh.rotation.z = -Math.PI * 0.5;
    pipeGroup.add(barrelMesh);
    barrelGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, -0.024],
        [L.rPipe + 0.016, -0.024],
        [L.rPipe + 0.022, -0.004],
        [L.rFlange - 0.006, 0.0],
        [L.rFlange, 0.006],
        [L.rFlange, L.flangeThick],
        [L.rBore, L.flangeThick],
        [L.rBore, L.flangeThick - 0.032],
        [0, L.flangeThick - 0.032]
    ], radialSeg);

    const boreGeo = makeLatheProfile([
        [0, 0.0],
        [L.rBore - 0.003, 0.0],
        [L.rBore - 0.003, 0.026],
        [0, 0.026]
    ], lodSeg(18, 12));

    const rBolt = 0.013;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.030, 6);
    const washerGeo = new THREE.CylinderGeometry(rBolt * 1.45, rBolt * 1.45, 0.007, 8);
    const rBoltCircle = L.rPipe + (L.rFlange - L.rPipe) * 0.58;
    const boltCount = 6;

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const flange = markNamedPart(makeMesh(`pipe_flange_${tag}`, flangeGeo, matFlange));
        flange.position.set(sgn * flangeInnerX, L.pipeY, 0);
        flange.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        pipeGroup.add(flange);

        const bore = makeMesh(`pipe_bore_${tag}`, boreGeo, matBore, false);
        bore.position.set(sgn * (L.halfSpanX - 0.030), L.pipeY, 0);
        bore.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        pipeGroup.add(bore);

        for (let b = 0; b < boltCount; b++) {
            const ang = (b / boltCount) * Math.PI * 2 + Math.PI / boltCount;
            const by = L.pipeY + Math.sin(ang) * rBoltCircle;
            const bz = Math.cos(ang) * rBoltCircle;
            const bolt = makeMesh(`pipe_flange_bolt_${tag}_${b + 1}`, boltGeo, matHardware);
            bolt.position.set(sgn * (flangeInnerX - 0.012), by, bz);
            bolt.rotation.z = Math.PI * 0.5;
            pipeGroup.add(bolt);

            const washer = makeMesh(`pipe_flange_washer_${tag}_${b + 1}`, washerGeo, matGasket);
            washer.position.set(sgn * (flangeInnerX - 0.002), by, bz);
            washer.rotation.z = Math.PI * 0.5;
            pipeGroup.add(washer);
        }
    }
    flangeGeo.dispose();
    boreGeo.dispose();
    boltGeo.dispose();
    washerGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -L.collarHalfW],
        [L.rCollar - 0.008, -L.collarHalfW],
        [L.rCollar, -L.collarHalfW + 0.012],
        [L.rCollar, -0.048],
        [L.rCollar - 0.008, -0.042],
        [L.rCollar - 0.008, -0.028],
        [L.rCollar + 0.005, -0.022],
        [L.rCollar + 0.005, 0.022],
        [L.rCollar - 0.008, 0.028],
        [L.rCollar - 0.008, 0.042],
        [L.rCollar, 0.048],
        [L.rCollar, L.collarHalfW - 0.012],
        [L.rCollar - 0.008, L.collarHalfW],
        [0, L.collarHalfW]
    ], radialSeg);
    const centerCollar = markNamedPart(makeMesh('pipe_center_collar', collarGeo, matFlange));
    centerCollar.position.set(0, L.pipeY, 0);
    centerCollar.rotation.z = -Math.PI * 0.5;
    pipeGroup.add(centerCollar);
    collarGeo.dispose();

    const plugGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.032, 6);
    const backPlug = markNamedPart(makeMesh('pipe_back_plug', plugGeo, matHardware));
    backPlug.position.set(0, L.pipeY, -(L.rCollar + 0.006));
    backPlug.rotation.x = Math.PI * 0.5;
    pipeGroup.add(backPlug);
    plugGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.056, 0.012, 0.004, 1, 2.5));
    const backPlate = makeMesh('pipe_nameplate_back', plateGeo, matHardware);
    backPlate.position.set(0.28, L.pipeY, -(L.rPipe + 0.002));
    pipeGroup.add(backPlate);
    plateGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.008, 1, 2.6));
    const legH = Math.max(0.14, L.pipeY - L.rPipe * 0.35 - L.baseH);
    const legPts = [
        [-0.048, 0], [0.048, 0],
        [0.034, legH], [-0.034, legH]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(legPts, 0.068, 0.007, { axis: 'z', cornerRadius: 0.008 }));
    const braceGeo = makeRoundedBox(0.052, 0.046, L.baseD * 0.58, 0.006, 1, 2.5);
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.042, 0.056, 0.006, 1, 2.6));
    const anchorGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.024, 6);

    const strapPts = [];
    const strapSegs = 12;
    const rStrap = L.rPipe + 0.012;
    for (let i = 0; i <= strapSegs; i++) {
        const ang = (i / strapSegs) * Math.PI;
        strapPts.push([0, Math.sin(ang) * rStrap, Math.cos(ang) * rStrap]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.018, lodSeg(16, 10), 6, {
        profile: 'strap', aspect: 2.2, normalHint: [1, 0, 0], capEnds: true
    });

    const cradlePts = [];
    const rCradle = L.rPipe + 0.014;
    for (let i = 0; i <= strapSegs; i++) {
        const ang = -Math.PI * 0.06 - (i / strapSegs) * Math.PI * 0.88;
        cradlePts.push([0, Math.sin(ang) * rCradle, Math.cos(ang) * rCradle]);
    }
    const cradleGeo = makeTaperedTube(cradlePts, 0.024, lodSeg(16, 10), 6, {
        profile: 'strap', aspect: 2.4, normalHint: [1, 0, 0], capEnds: true
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const sx = sgn * L.supportX;

        const baseplate = markNamedPart(makeMesh(`support_baseplate_${tag}`, baseGeo, matFlange));
        baseplate.position.set(sx, L.baseH * 0.5, 0);
        supportsGroup.add(baseplate);

        for (const [ax, az] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
            const ab = makeMesh(`support_anchor_${tag}_${ax > 0 ? 'p' : 'n'}${az > 0 ? 'f' : 'b'}`, anchorGeo, matHardware);
            ab.position.set(sx + ax * (L.baseW * 0.34), L.baseH + 0.008, az * (L.baseD * 0.38));
            supportsGroup.add(ab);
        }

        const legOffsetZ = L.rPipe * 0.72;
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const leg = makeMesh(`support_leg_${zTag}${tag}`, legGeo, matFlange);
            leg.position.set(sx, L.baseH - 0.008, zSgn * legOffsetZ);
            supportsGroup.add(leg);

            const lug = makeMesh(`support_lug_${zTag}${tag}`, lugGeo, matHardware);
            lug.position.set(sx, L.pipeY, zSgn * (L.rPipe + 0.032));
            supportsGroup.add(lug);
        }

        const brace = makeMesh(`support_crossbrace_${tag}`, braceGeo, matFlange);
        brace.position.set(sx, L.baseH + legH * 0.44, 0);
        supportsGroup.add(brace);

        const saddle = markNamedPart(makeMesh(`support_saddle_${tag}`, cradleGeo, matFlange));
        saddle.position.set(sx, L.pipeY, 0);
        supportsGroup.add(saddle);

        const strap = markNamedPart(makeMesh(`support_strap_${tag}`, strapGeo, matHardware));
        strap.position.set(sx, L.pipeY, 0);
        supportsGroup.add(strap);
    }
    baseGeo.dispose();
    legGeo.dispose();
    braceGeo.dispose();
    lugGeo.dispose();
    anchorGeo.dispose();
    strapGeo.dispose();
    cradleGeo.dispose();

    if (hasInsulationSleeve) {
        const sleeveHalfLen = 0.195;
        const sleeveGeo = makeLatheProfile([
            [0, -sleeveHalfLen],
            [L.rSleeve - 0.010, -sleeveHalfLen],
            [L.rSleeve, -sleeveHalfLen + 0.016],
            [L.rSleeve, sleeveHalfLen - 0.016],
            [L.rSleeve - 0.010, sleeveHalfLen],
            [0, sleeveHalfLen]
        ], radialSeg);
        const bandGeo = makeLatheProfile([
            [0, -0.014],
            [L.rSleeve + 0.007, -0.014],
            [L.rSleeve + 0.007, 0.014],
            [0, 0.014]
        ], radialSeg);
        const latchGeo = makeRoundedBox(0.034, 0.024, 0.024, 0.004, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const cx = sgn * 0.32;
            const sleeve = markNamedPart(makeMesh(`insulation_sleeve_${tag}`, sleeveGeo, matLagging));
            sleeve.position.set(cx, L.pipeY, 0);
            sleeve.rotation.z = -Math.PI * 0.5;
            pipeGroup.add(sleeve);

            for (const [bi, bxOff] of [[-1, -0.105], [1, 0.105]]) {
                const bTag = bi < 0 ? 'a' : 'b';
                const band = makeMesh(`insulation_band_${tag}_${bTag}`, bandGeo, matHardware);
                band.position.set(cx + bxOff, L.pipeY, 0);
                band.rotation.z = -Math.PI * 0.5;
                pipeGroup.add(band);

                const latch = makeMesh(`insulation_latch_${tag}_${bTag}`, latchGeo, matFlange);
                latch.position.set(cx + bxOff, L.pipeY, L.rSleeve + 0.008);
                pipeGroup.add(latch);
            }
        }
        sleeveGeo.dispose();
        bandGeo.dispose();
        latchGeo.dispose();
    }

    if (hasGaugeAssembly) {
        const gaugeBaseY = L.pipeY + L.rCollar - 0.014;
        const bossGeo = new THREE.CylinderGeometry(0.036, 0.042, 0.044, 6);
        const boss = markNamedPart(makeMesh('gauge_boss', bossGeo, matHardware));
        boss.position.set(0, gaugeBaseY + 0.022, 0);
        pipeGroup.add(boss);
        bossGeo.dispose();

        const stemH = 0.072;
        const stemGeo = makeLatheProfile([
            [0, 0],
            [0.018, 0],
            [0.018, stemH * 0.45],
            [0.026, stemH * 0.55],
            [0.026, stemH * 0.72],
            [0.016, stemH * 0.80],
            [0.016, stemH],
            [0, stemH]
        ], lodSeg(14, 10));
        const stem = makeMesh('gauge_stem', stemGeo, matHardware);
        stem.position.set(0, gaugeBaseY + 0.038, 0);
        pipeGroup.add(stem);
        stemGeo.dispose();

        const gaugeY = gaugeBaseY + 0.038 + stemH + L.rGauge * 0.82;
        const housingGeo = makeLatheProfile([
            [0, -L.gaugeThick * 0.5],
            [L.rGauge - 0.008, -L.gaugeThick * 0.5],
            [L.rGauge, -L.gaugeThick * 0.5 + 0.008],
            [L.rGauge, L.gaugeThick * 0.5 - 0.006],
            [L.rGauge - 0.005, L.gaugeThick * 0.5],
            [0, L.gaugeThick * 0.5]
        ], lodSeg(20, 14));
        const housing = markNamedPart(makeMesh('gauge_housing', housingGeo, matHardware));
        housing.position.set(0, gaugeY, 0);
        housing.rotation.x = Math.PI * 0.5;
        pipeGroup.add(housing);
        housingGeo.dispose();

        const dialDiam = (L.rGauge - 0.008) * 1.84;
        mountSurfaceDecal('gauge_dial_decal', housing, matGaugeDial, [dialDiam, dialDiam], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: pipeGroup
        });

        const glassGeo = new THREE.CylinderGeometry(L.rGauge - 0.009, L.rGauge - 0.009, 0.006, lodSeg(18, 12));
        const glass = makeMesh('gauge_glass', glassGeo, matGlass, false);
        glass.position.set(0, gaugeY, L.gaugeThick * 0.5 + 0.009);
        glass.rotation.x = Math.PI * 0.5;
        pipeGroup.add(glass);
        glassGeo.dispose();

        const bleedGeo = new THREE.CylinderGeometry(0.014, 0.012, 0.042, 8);
        const bleed = makeMesh('gauge_bleed_valve', bleedGeo, matFlange);
        bleed.position.set(-0.036, gaugeBaseY + 0.072, 0);
        bleed.rotation.z = Math.PI * 0.5;
        pipeGroup.add(bleed);
        bleedGeo.dispose();

        const ledGeo = makeLatheProfile([
            [0, 0],
            [0.014, 0],
            [0.014, 0.012],
            [0.010, 0.022],
            [0, 0.024]
        ], 10);
        const statusLed = markNamedPart(makeMesh('gauge_status_led', ledGeo, matEmissive, false));
        statusLed.position.set(0, gaugeY + L.rGauge - 0.004, 0);
        pipeGroup.add(statusLed);
        ledGeo.dispose();
    } else {
        const capLedGeo = makeLatheProfile([
            [0, 0],
            [0.018, 0],
            [0.018, 0.014],
            [0.012, 0.024],
            [0, 0.026]
        ], 10);
        const capLed = markNamedPart(makeMesh('pipe_status_beacon', capLedGeo, matEmissive, false));
        capLed.position.set(0, L.pipeY + L.rCollar - 0.004, 0);
        pipeGroup.add(capLed);
        capLedGeo.dispose();
    }

    const decalHost = hasInsulationSleeve ? centerCollar : barrelMesh;
    const decalW = hasInsulationSleeve ? 0.14 : 0.34;
    const decalH = Math.min(L.rPipe * 0.56, 0.11);
    const decalOffsetX = hasInsulationSleeve ? 0 : -0.30;

    mountSurfaceDecal('pipe_flow_decal_front', decalHost, matStencil, [decalW, decalH], {
        face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto',
        offsetUV: [decalOffsetX, 0], parent: pipeGroup
    });
    mountSurfaceDecal('pipe_flow_decal_back', decalHost, matStencil, [decalW, decalH], {
        face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto',
        offsetUV: [decalOffsetX, 0], parent: pipeGroup
    });

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addAutoCollider(pipeGroup, { name: 'col_pipe_barrel', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(supportsGroup, { name: 'col_pipe_supports', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}