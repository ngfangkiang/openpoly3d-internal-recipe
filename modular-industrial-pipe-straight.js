// Asset: modular_industrial_pipe_straight | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Industrial Straight Pipe Module with Bolted Flanges, Floor Stanchions, Valve & Pressure Gauge

export const meta = {
    id: 'modular_industrial_pipe_straight',
    name: 'Modular Industrial Straight Pipe',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pipe_conduit', 'interactive_valve'],
    sceneTags: ['industrial', 'pipe', 'modular', 'warehouse', 'factory', 'conduit', 'valve'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_ochre', options: ['factory_ochre', 'steam_copper', 'coolant_slate', 'hazard_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pipeRadius: { type: 'number', group: 'proportion', default: 0.23, min: 0.18, max: 0.28, step: 0.025 },
        supportStyle: { type: 'select', group: 'structure', default: 'saddle_cradle', options: ['saddle_cradle', 'h_frame_skid', 'suspended_collar'] },
        hasValveAndGauge: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ochre Saddle Pipe', values: { colorway: 'factory_ochre', accentColor: '', pipeRadius: 0.23, supportStyle: 'saddle_cradle', hasValveAndGauge: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Slim Suspended Conduit', values: { colorway: 'coolant_slate', accentColor: '', pipeRadius: 0.18, supportStyle: 'suspended_collar', hasValveAndGauge: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Heavy Copper Skid Pipe', values: { colorway: 'steam_copper', accentColor: '', pipeRadius: 0.28, supportStyle: 'h_frame_skid', hasValveAndGauge: true, openAmount: 0.75, nightMode: false } },
        night_or_state: { label: 'Night Active Line', values: { colorway: 'factory_ochre', accentColor: '#FF9E2C', pipeRadius: 0.23, supportStyle: 'h_frame_skid', hasValveAndGauge: true, openAmount: 0.5, nightMode: true } },
        alt_silhouette: { label: 'Crimson Fire Main', values: { colorway: 'hazard_crimson', accentColor: '#00E5FF', pipeRadius: 0.255, supportStyle: 'suspended_collar', hasValveAndGauge: true, openAmount: 1.0, nightMode: false } }
    },
    relatedAssets: ['modular_industrial_pipe_elbow', 'modular_industrial_pipe_tee', 'modular_industrial_catwalk_2m', 'industrial_pressure_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_ochre', 'steam_copper', 'coolant_slate', 'hazard_crimson'], 'factory_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pipeRadius = clamp(options.pipeRadius, 0.18, 0.28, 0.23);
    const supportStyle = pick(options.supportStyle, ['saddle_cradle', 'h_frame_skid', 'suspended_collar'], 'saddle_cradle');
    const hasValveAndGauge = options.hasValveAndGauge !== undefined ? Boolean(options.hasValveAndGauge) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pipeRadius, supportStyle, hasValveAndGauge, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        factory_ochre: { pipe: '#D69A3A', steel: '#3A414A', brass: '#D4A24C', valve: '#C93B4B', base: '#6E7580', pilot: '#FF9E2C', label: 'STEAM 180 PSI' },
        steam_copper: { pipe: '#B86B43', steel: '#363C44', brass: '#DFB15B', valve: '#2F6FD6', base: '#696F78', pilot: '#FF9E2C', label: 'THERMAL LOOP' },
        coolant_slate: { pipe: '#5A6D7E', steel: '#333A42', brass: '#C8A45D', valve: '#E08E2B', base: '#646B74', pilot: '#00E5FF', label: 'COOLANT LINE' },
        hazard_crimson: { pipe: '#B93842', steel: '#343A42', brass: '#D4A24C', valve: '#F2C14E', base: '#6A7078', pilot: '#00E5FF', label: 'FIRE MAIN 04' }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_ochre;
    const pilotHex = resolveHex(accentColor, pal.pilot);

    const L = strictLayout({
        spanX: 2.0,
        halfSpanX: 1.0,
        rPipe: pipeRadius,
        rFlange: pipeRadius + 0.072,
        rInner: pipeRadius * 0.72,
        flangeThick: 0.068,
        pipeY: 0.76,
        supportX: 0.62,
        baseH: 0.07,
        rWheel: 0.145,
        rGauge: 0.072,
        rBypass: 0.032,
        topMaxY: 0.76 + pipeRadius + 0.36
    });

    const matPipe = makeMat('mat_pipe_body', 'primary_surface', {
        color: pal.pipe, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.54,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.topMaxY], weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_pipe_steel', 'secondary_trim', {
        color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.topMaxY], weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_pipe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
        aoYRange: [0, L.topMaxY]
    });
    const matValve = makeMat('mat_pipe_valve', 'secondary_trim', {
        color: pal.valve, roughness: 0.38, metalness: 0.18, hdrMetalness: 0.35
    });
    const matBase = makeMat('mat_pipe_plinth', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.topMaxY]
    });
    const matBore = makeMat('mat_pipe_bore', 'secondary_trim', {
        color: '#161A20', roughness: 0.92, metalness: 0.04
    });
    const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
        color: '#9EDAF6', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matPilot = makeMat('mat_pipe_pilot', 'emissive_core', {
        color: pilotHex, roughness: 0.14, metalness: 0.05,
        emissive: pilotHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pilotHex, dayEmissiveIntensity: 0.35,
        nightEmissive: pilotHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_pipe_stencil', (ctx, w, h) => {
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5B23A';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E5B23A';
        for (let i = 0; i < 6; i++) {
            const x0 = 24 + i * 32;
            ctx.beginPath();
            ctx.moveTo(x0, 22);
            ctx.lineTo(x0 + 16, 22);
            ctx.lineTo(x0 + 4, 44);
            ctx.lineTo(x0 - 12, 44);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.5, h * 0.56, w - 44);
        ctx.fillStyle = '#E5B23A';
        ctx.beginPath();
        ctx.moveTo(w * 0.25, h * 0.80);
        ctx.lineTo(w * 0.68, h * 0.80);
        ctx.lineTo(w * 0.68, h * 0.72);
        ctx.lineTo(w * 0.82, h * 0.83);
        ctx.lineTo(w * 0.68, h * 0.94);
        ctx.lineTo(w * 0.68, h * 0.86);
        ctx.lineTo(w * 0.25, h * 0.86);
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.14, transparent: false });

    const matGaugeDial = makeCanvasDecal('mat_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F6F2E8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B313A';
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.lineWidth = 10;
        ctx.strokeStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 0.75, Math.PI * 1.55);
        ctx.stroke();
        ctx.strokeStyle = '#E08E2B';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 1.55, Math.PI * 1.95);
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 1.95, Math.PI * 2.25);
        ctx.stroke();

        ctx.strokeStyle = '#242930';
        ctx.lineWidth = 4;
        for (let i = 0; i <= 10; i++) {
            const a = Math.PI * (0.75 + i * 0.15);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.64, cy + Math.sin(a) * r * 0.64);
            ctx.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
            ctx.stroke();
        }
        ctx.fillStyle = '#242930';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PSI', cx, cy + r * 0.42, r * 0.9);

        const needleA = Math.PI * (1.25 + openAmount * 0.65);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx - Math.cos(needleA) * r * 0.18, cy - Math.sin(needleA) * r * 0.18);
        ctx.lineTo(cx + Math.cos(needleA) * r * 0.68, cy + Math.sin(needleA) * r * 0.68);
        ctx.stroke();
        ctx.fillStyle = '#2B313A';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, roughness: 0.36, metalness: 0.04, clipCircle: true,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_ochre;
        const glow = rHex(applied.accentColor, p.pilot);
        if (matByName.mat_pipe_body) matByName.mat_pipe_body.color.set(p.pipe);
        if (matByName.mat_pipe_steel) matByName.mat_pipe_steel.color.set(p.steel);
        if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.brass);
        if (matByName.mat_pipe_valve) matByName.mat_pipe_valve.color.set(p.valve);
        if (matByName.mat_pipe_plinth) matByName.mat_pipe_plinth.color.set(p.base);
        if (matByName.mat_pipe_pilot) {
            matByName.mat_pipe_pilot.color.set(glow);
            setDayEmissive(matByName.mat_pipe_pilot, glow, 0.35);
            setNightEmissive(matByName.mat_pipe_pilot, glow, 1.55);
        }
    });

    // 1. Primary Pipe Barrel (watertight Lathe along X via -90 deg Z rotation)
    const radSeg = lodSeg(24, 14);
    const barrelPts = [
        [0, -0.942],
        [L.rPipe * 0.99, -0.942],
        [L.rPipe, -0.934],
        [L.rPipe, -0.44],
        [L.rPipe + 0.014, -0.43],
        [L.rPipe + 0.014, -0.39],
        [L.rPipe, -0.38],
        [L.rPipe, 0.38],
        [L.rPipe + 0.014, 0.39],
        [L.rPipe + 0.014, 0.43],
        [L.rPipe, 0.44],
        [L.rPipe, 0.934],
        [L.rPipe * 0.99, 0.942],
        [0, 0.942]
    ];
    const barrelGeo = makeLatheProfile(barrelPts, radSeg);
    const barrelMesh = markNamedPart(makeMesh('pipe_main_barrel', barrelGeo, matPipe));
    barrelMesh.position.set(0, L.pipeY, 0);
    barrelMesh.rotation.z = -Math.PI * 0.5;
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // 2. End Mating Flanges (strictly locked to x = +-1.000m, flat outer mating face, recessed bore)
    const flangePts = [
        [0, -0.028],
        [L.rInner, -0.028],
        [L.rInner, 0.0],
        [L.rFlange, 0.0],
        [L.rFlange, L.flangeThick - 0.012],
        [L.rFlange - 0.012, L.flangeThick],
        [L.rPipe + 0.016, L.flangeThick],
        [L.rPipe + 0.016, L.flangeThick + 0.026],
        [L.rPipe - 0.008, L.flangeThick + 0.036],
        [0, L.flangeThick + 0.036]
    ];
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile(flangePts, radSeg));
    const boreGeo = new THREE.CylinderGeometry(L.rInner * 0.985, L.rInner * 0.985, 0.010, lodSeg(16, 10));
    const boltGeo = new THREE.CylinderGeometry(0.017, 0.017, 0.036, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const flange = markNamedPart(makeMesh(`pipe_flange_${tag}`, flangeGeo, matSteel));
        flange.position.set(sgn * L.halfSpanX, L.pipeY, 0);
        flange.rotation.z = sgn < 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(flange);

        const boreCap = makeMesh(`pipe_bore_${tag}`, boreGeo, matBore, false);
        boreCap.position.set(sgn * (L.halfSpanX - 0.032), L.pipeY, 0);
        boreCap.rotation.z = Math.PI * 0.5;
        animGroup.add(boreCap);

        const rBoltRing = L.rPipe + 0.044;
        for (let bi = 0; bi < 6; bi++) {
            const ang = (bi / 6) * Math.PI * 2 + Math.PI / 6;
            const bolt = makeMesh(`flange_bolt_${tag}_${bi + 1}`, boltGeo, matBrass);
            bolt.position.set(
                sgn * (L.halfSpanX - L.flangeThick - 0.010),
                L.pipeY + Math.cos(ang) * rBoltRing,
                Math.sin(ang) * rBoltRing
            );
            bolt.rotation.z = Math.PI * 0.5;
            animGroup.add(bolt);
        }
    }
    flangeGeo.dispose();
    boreGeo.dispose();
    boltGeo.dispose();

    // 3. Structural Floor Stanchion Supports (supportStyle structure knob)
    const cradleY = L.pipeY - L.rPipe;
    const legH = Math.max(0.18, cradleY - L.baseH + 0.04);
    const clampBandGeo = new THREE.TorusGeometry(L.rPipe + 0.015, 0.018, 6, lodSeg(20, 12));
    const clampLugGeo = makeRoundedBox(0.052, 0.048, 0.072, 0.008, 1, 2.5);
    const anchorBoltGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.028, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const sx = sgn * L.supportX;

        const footW = supportStyle === 'h_frame_skid' ? 0.24 : 0.22;
        const footD = supportStyle === 'suspended_collar' ? L.rPipe * 2.1 : L.rPipe * 2.55;
        const footMesh = markNamedPart(makeMesh(`support_foot_${tag}`, makeRoundedBox(footW, L.baseH, footD, 0.012, 1, 2.5), matBase));
        footMesh.position.set(sx, L.baseH * 0.5, 0);
        animGroup.add(footMesh);

        for (const zSgn of [-1, 1]) {
            const ab = makeMesh(`foot_anchor_${tag}_${zSgn > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
            ab.position.set(sx, L.baseH + 0.008, zSgn * (footD * 0.36));
            animGroup.add(ab);
        }

        if (supportStyle === 'saddle_cradle' || supportStyle === 'h_frame_skid') {
            const colW = 0.13;
            const colD = L.rPipe * 1.45;
            const col = markNamedPart(makeMesh(`support_column_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(colW, legH, colD, 0.014, 1, 2.5)), matSteel));
            col.position.set(sx, L.baseH + legH * 0.5 - 0.01, 0);
            animGroup.add(col);

            const gussetPts = [[-0.08, 0], [0.08, 0], [0.02, legH * 0.65], [-0.02, legH * 0.65]];
            const gussetGeo = makeBeveledExtrude(gussetPts, 0.036, 0.006, { axis: 'z', cornerRadius: 0.006 });
            for (const zSgn of [-1, 1]) {
                const g = makeMesh(`support_gusset_${tag}_${zSgn > 0 ? 'f' : 'b'}`, gussetGeo, matSteel);
                g.position.set(sx, L.baseH - 0.005, zSgn * (colD * 0.5 + 0.04));
                g.rotation.y = Math.PI * 0.5;
                animGroup.add(g);
            }
            gussetGeo.dispose();
        } else {
            const lowPed = markNamedPart(makeMesh(`support_pedestal_${tag}`, makeRoundedBox(0.11, legH, L.rPipe * 1.15, 0.014, 1, 2.5), matSteel));
            lowPed.position.set(sx, L.baseH + legH * 0.5 - 0.01, 0);
            animGroup.add(lowPed);

            const hangerLugPts = [[-0.055, 0], [0.055, 0], [0.038, 0.14], [-0.038, 0.14]];
            const hangerLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hangerLugPts, 0.038, 0.006, { axis: 'z', cornerRadius: 0.008 }));
            const hanger = markNamedPart(makeMesh(`hanger_clevis_${tag}`, hangerLugGeo, matSteel));
            hanger.position.set(sx, L.pipeY + L.rPipe - 0.015, 0);
            animGroup.add(hanger);
            hangerLugGeo.dispose();

            const pin = makeMesh(`hanger_pin_${tag}`, new THREE.CylinderGeometry(0.015, 0.015, 0.072, 8), matBrass);
            pin.position.set(sx, L.pipeY + L.rPipe + 0.088, 0);
            pin.rotation.x = Math.PI * 0.5;
            animGroup.add(pin);
        }

        const clampBand = markNamedPart(makeMesh(`pipe_clamp_band_${tag}`, clampBandGeo, matSteel));
        clampBand.position.set(sx, L.pipeY, 0);
        clampBand.rotation.y = Math.PI * 0.5;
        animGroup.add(clampBand);

        for (const zSgn of [-1, 1]) {
            const lug = makeMesh(`clamp_lug_${tag}_${zSgn > 0 ? 'f' : 'b'}`, clampLugGeo, matBrass);
            lug.position.set(sx, L.pipeY, zSgn * (L.rPipe + 0.032));
            animGroup.add(lug);
        }
    }
    clampBandGeo.dispose();
    clampLugGeo.dispose();
    anchorBoltGeo.dispose();

    if (supportStyle === 'h_frame_skid') {
        const railLen = L.supportX * 2 + 0.44;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, 0.058, 0.064, 0.008, 1, 2.5));
        for (const zSgn of [-1, 1]) {
            const rail = markNamedPart(makeMesh(`skid_rail_${zSgn > 0 ? 'f' : 'b'}`, railGeo, matSteel));
            rail.position.set(0, L.baseH * 0.5 + 0.006, zSgn * (L.rPipe * 0.96));
            animGroup.add(rail);
        }
        railGeo.dispose();

        const crossTie = markNamedPart(makeMesh('skid_cross_tie', makeRoundedBox(0.32, 0.044, L.rPipe * 1.92, 0.008, 1, 2.5), matSteel));
        crossTie.position.set(0, L.baseH * 0.5 + 0.012, 0);
        animGroup.add(crossTie);
    }

    // 4. Front & Back Welded Identification Plaques + Flow Direction Decals
    const plaqueW = 0.34;
    const plaqueH = 0.16;
    const plaqueGeo = makeRoundedBox(plaqueW, plaqueH, 0.036, 0.008, 1, 2.6);
    for (const zSgn of [1, -1]) {
        const tag = zSgn > 0 ? 'f' : 'b';
        const plaque = markNamedPart(makeMesh(`pipe_spec_plate_${tag}`, plaqueGeo, matSteel));
        plaque.position.set(0.22, L.pipeY, zSgn * (L.rPipe - 0.004));
        animGroup.add(plaque);
        mountSurfaceDecal(`pipe_stencil_decal_${tag}`, plaque, matStencil, [plaqueW * 0.90, plaqueH * 0.86], {
            face: zSgn > 0 ? '+z' : '-z',
            surfaceOffset: 0.0045
        });
    }
    plaqueGeo.dispose();

    // 5. Rear Auxiliary Condensate Bypass Line (Back-3/4 & Top-Down Detail)
    const bypassZ = -(L.rPipe + 0.088);
    const bypassY = L.pipeY - L.rPipe * 0.28;
    const bypassPts = [
        [-0.44, bypassY, -(L.rPipe - 0.02)],
        [-0.44, bypassY, bypassZ],
        [-0.36, bypassY, bypassZ],
        [0.36, bypassY, bypassZ],
        [0.44, bypassY, bypassZ],
        [0.44, bypassY, -(L.rPipe - 0.02)]
    ];
    const bypassGeo = makeTaperedTube(bypassPts, L.rBypass, lodSeg(22, 12), lodSeg(10, 6), { capEnds: true });
    const bypassMesh = markNamedPart(makeMesh('rear_bypass_conduit', bypassGeo, matBrass));
    animGroup.add(bypassMesh);
    bypassGeo.dispose();

    const unionGeo = makeLatheProfile([[0, -0.024], [L.rBypass * 1.48, -0.024], [L.rBypass * 1.48, 0.024], [0, 0.024]], 8);
    for (const sgn of [-1, 1]) {
        const union = makeMesh(`rear_bypass_union_${sgn < 0 ? 'l' : 'r'}`, unionGeo, matSteel);
        union.position.set(sgn * 0.24, bypassY, bypassZ);
        union.rotation.z = Math.PI * 0.5;
        animGroup.add(union);
    }
    unionGeo.dispose();

    // 6. Optional Interactive Valve Handwheel + Pressure Gauge Manifold
    if (hasValveAndGauge) {
        const bonnetBaseY = L.pipeY + L.rPipe - 0.025;
        const bonnetPts = [
            [0, 0],
            [0.105, 0],
            [0.105, 0.045],
            [0.082, 0.068],
            [0.072, 0.155],
            [0.092, 0.168],
            [0.092, 0.205],
            [0.052, 0.215],
            [0.044, 0.265],
            [0, 0.265]
        ];
        const bonnetGeo = bakeConvexEdgeHighlight(makeLatheProfile(bonnetPts, lodSeg(16, 10)));
        const bonnetMesh = markNamedPart(makeMesh('valve_bonnet_housing', bonnetGeo, matSteel));
        bonnetMesh.position.set(0, bonnetBaseY, 0);
        animGroup.add(bonnetMesh);
        bonnetGeo.dispose();

        const stemMesh = makeMesh('valve_brass_stem', new THREE.CylinderGeometry(0.020, 0.020, 0.12, 10), matBrass);
        stemMesh.position.set(0, bonnetBaseY + 0.285, 0);
        animGroup.add(stemMesh);

        const valveWheelY = bonnetBaseY + 0.345;
        const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [0, valveWheelY, 0], {
            role: 'valve_wheel',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            defaultOpenRatio: openAmount
        }));
        const valveOff = makeOffsetGroup(valvePivot, 'valve_wheel_offset', { rot: [0, openAmount * Math.PI * 1.5, 0] });

        const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.019, 8, lodSeg(24, 14));
        const rimMesh = markNamedPart(makeMesh('valve_wheel_rim', rimGeo, matValve));
        rimMesh.rotation.x = Math.PI * 0.5;
        valveOff.add(rimMesh);
        rimGeo.dispose();

        const hubGeo = makeLatheProfile([[0, -0.024], [0.036, -0.024], [0.038, 0.018], [0.024, 0.032], [0, 0.032]], 10);
        const hubMesh = makeMesh('valve_wheel_hub', hubGeo, matBrass);
        valveOff.add(hubMesh);
        hubGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rWheel - 0.018, 0.020, 0.022, 0.005, 1, 2.4);
        for (let si = 0; si < 5; si++) {
            const ang = (si / 5) * Math.PI * 2;
            const spoke = makeMesh(`valve_spoke_${si + 1}`, spokeGeo, matValve);
            spoke.position.set(Math.cos(ang) * (L.rWheel * 0.5), 0, Math.sin(ang) * (L.rWheel * 0.5));
            spoke.rotation.y = -ang;
            valveOff.add(spoke);
        }
        spokeGeo.dispose();

        // Front-Left Pressure Gauge Manifold + Circular Dial Decal + Pilot Lamp
        const gX = -0.32;
        const gZ = L.rPipe + 0.075;
        const gY = L.pipeY + L.rPipe * 0.72;
        const gaugeStemGeo = makeTaperedTube([
            [gX, L.pipeY + L.rPipe * 0.36, L.rPipe * 0.65],
            [gX, L.pipeY + L.rPipe * 0.42, gZ],
            [gX, gY - L.rGauge * 0.75, gZ]
        ], 0.018, 12, 8, { capEnds: true });
        const gaugeStem = makeMesh('pressure_gauge_stem', gaugeStemGeo, matBrass);
        animGroup.add(gaugeStem);
        gaugeStemGeo.dispose();

        const bezelPts = [
            [0, -0.032],
            [L.rGauge, -0.032],
            [L.rGauge + 0.008, -0.022],
            [L.rGauge + 0.008, 0.022],
            [L.rGauge, 0.030],
            [0, 0.030]
        ];
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile(bezelPts, lodSeg(18, 12)));
        const gaugeBody = markNamedPart(makeMesh('pressure_gauge_body', bezelGeo, matSteel));
        gaugeBody.position.set(gX, gY, gZ);
        gaugeBody.rotation.x = Math.PI * 0.5;
        animGroup.add(gaugeBody);
        bezelGeo.dispose();

        mountSurfaceDecal('pressure_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.68, L.rGauge * 1.68], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045
        });

        const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.88, L.rGauge * 0.88, 0.008, lodSeg(16, 10));
        const lensMesh = makeMesh('pressure_gauge_glass', lensGeo, matGlass, false);
        lensMesh.position.set(gX, gY, gZ + 0.038);
        lensMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(lensMesh);
        lensGeo.dispose();

        const pilotBase = makeMesh('pilot_lamp_collar', new THREE.CylinderGeometry(0.022, 0.026, 0.022, 8), matBrass);
        pilotBase.position.set(gX - L.rGauge - 0.012, gY, gZ);
        pilotBase.rotation.z = Math.PI * 0.5;
        animGroup.add(pilotBase);

        const pilotLens = markNamedPart(makeMesh('pilot_status_lamp', new THREE.SphereGeometry(0.018, 10, 8), matPilot, false));
        pilotLens.position.set(gX - L.rGauge - 0.026, gY, gZ);
        animGroup.add(pilotLens);
    }

    // 7. Standardized 2m Snap & Pipe Port Sockets + Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('entry_port', animGroup, [-1.0, L.pipeY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('exit_port', animGroup, [1.0, L.pipeY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addAutoCollider(barrelMesh, { name: 'col_pipe_barrel', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_pipe_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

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