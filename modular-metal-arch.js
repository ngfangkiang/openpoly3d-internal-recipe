// Asset: modular_metal_arch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, flat X mating faces, continuous world-height AO)
// Rig: static_diorama | 3 pass-through analytical colliders | 2 modular snap sockets + front_entry

export const meta = {
    id: 'modular_metal_arch',
    name: 'Modular Metal Arch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pass_through_arch', 'tiling_wall'],
    sceneTags: ['industrial', 'metal', 'arch', 'modular', 'bulkhead', 'corridor', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_steel', options: ['industrial_steel', 'hazard_foundry', 'cleanroom_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archStyle: { type: 'select', group: 'structure', default: 'chamfered_bulkhead', options: ['chamfered_bulkhead', 'curved_ribbed'] },
        hasOverheadGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Steel Bulkhead Arch', values: { colorway: 'industrial_steel', accentColor: '', wallHeight: 3.0, archStyle: 'chamfered_bulkhead', hasOverheadGantry: true, nightMode: false } },
        compact_min: { label: 'Low Bare Bulkhead', values: { colorway: 'industrial_steel', accentColor: '', wallHeight: 2.6, archStyle: 'chamfered_bulkhead', hasOverheadGantry: false, nightMode: false } },
        grand_max: { label: 'Tall Foundry Gantry', values: { colorway: 'hazard_foundry', accentColor: '#FF9E2C', wallHeight: 3.4, archStyle: 'chamfered_bulkhead', hasOverheadGantry: true, nightMode: false } },
        night_or_state: { label: 'Night Ribbed Corridor', values: { colorway: 'industrial_steel', accentColor: '#00E5FF', wallHeight: 3.0, archStyle: 'curved_ribbed', hasOverheadGantry: true, nightMode: true } },
        alt_silhouette: { label: 'Cleanroom Ribbed Arch', values: { colorway: 'cleanroom_white', accentColor: '#00E5FF', wallHeight: 3.2, archStyle: 'curved_ribbed', hasOverheadGantry: false, nightMode: false } }
    },
    relatedAssets: ['modular_metal_wall', 'modular_blast_door', 'modular_catwalk_floor', 'industrial_cargo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_steel', 'hazard_foundry', 'cleanroom_white'], 'industrial_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archStyle = pick(options.archStyle, ['chamfered_bulkhead', 'curved_ribbed'], 'chamfered_bulkhead');
    const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archStyle, hasOverheadGantry, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_steel: {
            panel: '#6E7A88', steel: '#A8B5C2', dark: '#363D47',
            base: '#4A515C', brass: '#D4A24C', glow: '#00E5FF',
            signBg: '#2B313A', signStripe: '#E5A93B', signText: '#EEF5FB'
        },
        hazard_foundry: {
            panel: '#59616B', steel: '#8B96A3', dark: '#2E333B',
            base: '#40454E', brass: '#D49A3A', glow: '#FF9E2C',
            signBg: '#252930', signStripe: '#F0B429', signText: '#FFF6E5'
        },
        cleanroom_white: {
            panel: '#D6DEE6', steel: '#B8C4D0', dark: '#46505C',
            base: '#6C7580', brass: '#C9A255', glow: '#00E5FF',
            signBg: '#323B46', signStripe: '#2F8FD6', signText: '#F4F8FC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const corniceH = 0.24;
    const pierH = wallHeight - corniceH;
    const headerH = 0.36 + (wallHeight - 2.6) * 0.45;
    const openingH = pierH - headerH;
    const placardAvailH = headerH - 0.14;
    const placardH = Math.min(0.18, placardAvailH * 0.78);
    const placardY = openingH + 0.14 + placardAvailH * 0.5;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        corniceH,
        pierH,
        headerH,
        openingH,
        openingW: 1.24,
        halfOpen: 0.62,
        pierW: 0.38,
        dadoH: 0.36,
        chamferW: 0.24,
        chamferH: 0.28,
        archDrop: 0.34,
        placardH,
        placardY
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const weatherMode = roleProfile.weatheringPreset || 'subtle';

    const matPanel = makeMat('mat_arch_panel', 'primary_surface', {
        color: pal.panel, roughness: 0.56, metalness: 0.24, hdrMetalness: 0.48,
        microTexture: true, microKind: 'panel_lines', weathering: weatherMode,
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_arch_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        weathering: weatherMode, aoYRange: [0, L.wallH]
    });
    const matDark = makeMat('mat_arch_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.72,
        aoYRange: [0, L.wallH]
    });
    const matBase = makeMat('mat_arch_base', 'stone_mineral', {
        color: pal.base, roughness: 0.86, metalness: 0.04,
        weathering: weatherMode, aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_arch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_arch_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.signStripe;
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = pal.signStripe;
        for (let sx = -h; sx < 84; sx += 22) {
            ctx.beginPath();
            ctx.moveTo(sx, h - 10);
            ctx.lineTo(sx + 11, h - 10);
            ctx.lineTo(sx + 25, 10);
            ctx.lineTo(sx + 14, 10);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(82, 10, w - 92, h - 20);
        ctx.fillStyle = pal.signText;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY-04 // ARCH', w * 0.5 + 34, h * 0.44, w - 118);
        ctx.fillStyle = pal.signStripe;
        ctx.font = 'bold 18px monospace';
        ctx.fillText('CLEARANCE 2.0M', w * 0.5 + 34, h * 0.76, w - 118);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_panel) matByName.mat_arch_panel.color.set(p.panel);
        if (matByName.mat_arch_steel) matByName.mat_arch_steel.color.set(p.steel);
        if (matByName.mat_arch_dark) matByName.mat_arch_dark.color.set(p.dark);
        if (matByName.mat_arch_base) matByName.mat_arch_base.color.set(p.base);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_glow) {
            matByName.mat_arch_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_glow, g, 0.25);
            setNightEmissive(matByName.mat_arch_glow, g, 1.55);
        }
    });

    // 1. Primary Structural Piers & Dado Plinths (flush at x = ±1.000m via flatAxes: ['x'])
    const pierGeo = makeRoundedBox(L.pierW, L.pierH, L.wallD, 0.012, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.012, L.dadoH, L.wallD + 0.06, 0.016, 2, smoothVal);
    const pierColNodes = { l: [], r: [] };

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);

        const pier = markNamedPart(makeMesh(`arch_pier_${tag}`, pierGeo, matPanel));
        pier.position.set(pierX, L.pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = markNamedPart(makeMesh(`arch_dado_${tag}`, dadoGeo, matBase));
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        pierColNodes[tag].push(pier, dado);

        // Recessed bulkhead utility bays on both front (+Z) and back (-Z) pier shafts
        const bayH = L.pierH - L.dadoH - 0.42;
        const bayY = L.dadoH + 0.18 + bayH * 0.5;
        for (const zSgn of [1, -1]) {
            const fTag = zSgn > 0 ? 'f' : 'b';
            const panelGeo = makeRecessedPanel(L.pierW - 0.10, bayH, 0.040, 0.036, 0.024, 0.008, { face: zSgn > 0 ? '+z' : '-z' });
            const bay = makeMesh(`pier_recess_${fTag}_${tag}`, panelGeo, matDark);
            bay.position.set(pierX, bayY, zSgn * (L.wallD * 0.5 + 0.012));
            animGroup.add(bay);
            panelGeo.dispose();
        }

        // Inner doorway jamb bumper rail & kickplate
        const jamb = makeMesh(`arch_jamb_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.openingH - 0.04, L.wallD + 0.028, 0.010, 1, smoothVal)), matSteel);
        jamb.position.set(sgn * (L.halfOpen - 0.014), L.openingH * 0.5, 0);
        animGroup.add(jamb);

        // Vertical localized status housing + emissive strip (front +Z)
        const sHouse = makeMesh(`status_housing_${tag}`, makeRoundedBox(0.056, 0.46, 0.036, 0.008, 1, smoothVal), matDark);
        sHouse.position.set(pierX, L.dadoH + 0.46, L.wallD * 0.5 + 0.022);
        const sStrip = makeMesh(`status_strip_${tag}`, makeRoundedBox(0.020, 0.36, 0.016, 0.004, 1, 2.2), matGlow, false);
        sStrip.position.set(pierX, L.dadoH + 0.46, L.wallD * 0.5 + 0.038);
        animGroup.add(sHouse, sStrip);
    }
    pierGeo.dispose();
    dadoGeo.dispose();

    // 2. Floor Threshold Plate & Anti-Slip Tread Bars
    const threshold = markNamedPart(makeMesh('arch_threshold', makeRoundedBox(L.openingW + 0.04, 0.022, L.wallD + 0.02, 0.006, 1, smoothVal), matDark));
    threshold.position.set(0, 0.011, 0);
    animGroup.add(threshold);

    const treadGeo = makeRoundedBox(L.openingW - 0.08, 0.010, 0.034, 0.003, 1, 2.4);
    for (let ti = 0; ti < 3; ti++) {
        const tread = makeMesh(`threshold_tread_${ti + 1}`, treadGeo, matSteel);
        tread.position.set(0, 0.024, (ti - 1) * 0.095);
        animGroup.add(tread);
    }
    treadGeo.dispose();

    // 3. Header Lintel & Top Cornice Beam (flush at x = ±1.000m, zero overlap with piers)
    const headerMesh = markNamedPart(makeMesh('arch_header', makeRoundedBox(L.openingW, L.headerH, L.wallD - 0.02, 0.010, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }), matPanel));
    headerMesh.position.set(0, L.openingH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('arch_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }), matDark));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Top-down detail: inset structural stiffening ribs + maintenance plate on +Y roof
    const roofPlate = makeMesh('cornice_top_plate', makeRoundedBox(1.48, 0.018, L.wallD - 0.04, 0.006, 1, smoothVal), matSteel);
    roofPlate.position.set(0, L.wallH + 0.005, 0);
    animGroup.add(roofPlate);

    const ribGeo = makeRoundedBox(0.068, 0.032, L.wallD + 0.04, 0.008, 1, smoothVal);
    for (const [ri, rx] of [-0.84, 0, 0.84].entries()) {
        const rib = makeMesh(`cornice_top_rib_${ri + 1}`, ribGeo, matSteel);
        rib.position.set(rx, L.wallH - 0.004, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4. Sculpted Metal Arch Spandrel (chamfered_bulkhead vs curved_ribbed)
    if (archStyle === 'chamfered_bulkhead') {
        const archPts = [
            [-L.halfOpen - 0.06, 0.14],
            [-L.halfOpen - 0.06, -L.chamferH - 0.06],
            [-L.halfOpen + 0.04, -L.chamferH - 0.06],
            [-L.halfOpen + L.chamferW, 0.0],
            [L.halfOpen - L.chamferW, 0.0],
            [L.halfOpen - 0.04, -L.chamferH - 0.06],
            [L.halfOpen + 0.06, -L.chamferH - 0.06],
            [L.halfOpen + 0.06, 0.14]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.wallD + 0.04, 0.014, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }));
        const archFrame = markNamedPart(makeMesh('arch_bulkhead_frame', archGeo, matSteel));
        archFrame.position.set(0, L.openingH, 0);
        animGroup.add(archFrame);
        archGeo.dispose();

        // Twin diagonal structural gusset struts bracing the chamfer corners (front & back)
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const zSgn of [1, -1]) {
                const fTag = zSgn > 0 ? 'f' : 'b';
                makeStrutBetween(
                    `arch_gusset_brace_${fTag}_${tag}`,
                    [sgn * (L.halfOpen + 0.02), L.openingH - L.chamferH - 0.02, zSgn * (L.wallD * 0.5 + 0.016)],
                    [sgn * (L.halfOpen - L.chamferW - 0.02), L.openingH + 0.06, zSgn * (L.wallD * 0.5 + 0.016)],
                    0.022, matDark, { embed: 0.016, radialSeg: 8, parent: animGroup }
                );
            }
        }
    } else {
        const archPts = [
            [-L.halfOpen - 0.06, 0.14],
            [-L.halfOpen - 0.06, -L.archDrop]
        ];
        const segs = 12;
        for (let i = 0; i <= segs; i++) {
            const ang = Math.PI - (i / segs) * Math.PI;
            archPts.push([
                Math.cos(ang) * (L.halfOpen - 0.02),
                -L.archDrop + Math.sin(ang) * L.archDrop
            ]);
        }
        archPts.push([L.halfOpen + 0.06, -L.archDrop], [L.halfOpen + 0.06, 0.14]);

        const curvedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.wallD + 0.04, 0.014, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 }));
        const curvedArch = markNamedPart(makeMesh('arch_curved_spandrel', curvedGeo, matSteel));
        curvedArch.position.set(0, L.openingH, 0);
        animGroup.add(curvedArch);
        curvedGeo.dispose();

        // 5 radial stiffening ribs wrapping the curved arch intrados
        const radialGeo = makeRoundedBox(0.052, 0.11, L.wallD + 0.068, 0.008, 1, smoothVal);
        for (let ri = 0; ri < 5; ri++) {
            const ang = Math.PI * (0.18 + ri * 0.16);
            const rx = Math.cos(ang) * (L.halfOpen - 0.01);
            const ry = L.openingH - L.archDrop + Math.sin(ang) * L.archDrop + 0.03;
            const rMesh = makeMesh(`arch_radial_rib_${ri + 1}`, radialGeo, matDark);
            rMesh.position.set(rx, ry, 0);
            rMesh.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(rMesh);
        }
        radialGeo.dispose();
    }

    // 5. Keystone Lock Housings (front & back) + Chunky Hex Rivets
    const keyPts = [[-0.13, 0.09], [0.13, 0.09], [0.09, -0.09], [-0.09, -0.09]];
    const keyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keyPts, 0.042, 0.008, { axis: 'z', cornerRadius: 0.010 }));
    for (const zSgn of [1, -1]) {
        const fTag = zSgn > 0 ? 'f' : 'b';
        const keystone = markNamedPart(makeMesh(`arch_keystone_${fTag}`, keyGeo, matDark));
        keystone.position.set(0, L.openingH + 0.06, zSgn * (L.wallD * 0.5 + 0.024));
        animGroup.add(keystone);
    }
    keyGeo.dispose();

    const rRivet = 0.018;
    const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet * 1.12, 0.022, 6);
    const rivetCoords = [
        [-0.58, L.openingH + 0.06], [0.58, L.openingH + 0.06],
        [-0.30, L.openingH + 0.06], [0.30, L.openingH + 0.06],
        [-0.81, L.dadoH + 0.06], [0.81, L.dadoH + 0.06],
        [-0.81, L.pierH - 0.08], [0.81, L.pierH - 0.08]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const rv = makeMesh(`arch_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.rotation.x = Math.PI * 0.5;
        rv.position.set(rivetCoords[i][0], rivetCoords[i][1], L.wallD * 0.5 + 0.024);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // 6. Header Sector Placard & Canvas Decal (unobstructed front +Z face)
    const placard = markNamedPart(makeMesh('header_placard', makeRoundedBox(0.76, L.placardH, 0.028, 0.006, 1, smoothVal), matDark));
    placard.position.set(0, L.placardY, L.wallD * 0.5 - 0.002);
    animGroup.add(placard);
    mountSurfaceDecal('header_sector_decal', placard, matSignDecal, [0.70, L.placardH * 0.82], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 7. Optional Overhead Utility Gantry (Conduit Pipes, Clamps & Bulkhead Lamps)
    if (hasOverheadGantry) {
        const rPipe = 0.026;
        const pipeLen = 1.88;
        const pipeGeo = new THREE.CylinderGeometry(rPipe, rPipe, pipeLen, 10);
        const clampGeo = makeRoundedBox(0.054, 0.072, 0.072, 0.008, 1, smoothVal);
        const pipeY = L.wallH - L.corniceH - 0.055;

        for (const zSgn of [1, -1]) {
            const fTag = zSgn > 0 ? 'f' : 'b';
            const pipeZ = zSgn * (L.wallD * 0.5 + 0.044);
            const pipe = markNamedPart(makeMesh(`gantry_conduit_${fTag}`, pipeGeo, matBrass));
            pipe.rotation.z = Math.PI * 0.5;
            pipe.position.set(0, pipeY, pipeZ);
            animGroup.add(pipe);

            for (const [ci, cx] of [-0.72, 0.72].entries()) {
                const cl = makeMesh(`gantry_clamp_${fTag}_${ci + 1}`, clampGeo, matDark);
                cl.position.set(cx, pipeY, zSgn * (L.wallD * 0.5 + 0.026));
                animGroup.add(cl);
            }
        }
        pipeGeo.dispose();
        clampGeo.dispose();

        const shroudGeo = makeRoundedBox(0.18, 0.088, 0.078, 0.010, 1, smoothVal);
        const lensGeo = makeRoundedBox(0.13, 0.036, 0.024, 0.006, 1, 2.2);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * 0.66;
            const ly = L.wallH - L.corniceH * 0.5;
            const shroud = markNamedPart(makeMesh(`gantry_lamp_shroud_${tag}`, shroudGeo, matSteel));
            shroud.position.set(lx, ly, L.wallD * 0.5 + 0.048);
            const lens = makeMesh(`gantry_lamp_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(lx, ly - 0.008, L.wallD * 0.5 + 0.082);
            animGroup.add(shroud, lens);
        }
        shroudGeo.dispose();
        lensGeo.dispose();
    }

    // 8. Modular 2m Snap Sockets & Pass-Through Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(pierColNodes.l, { name: 'col_arch_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierColNodes.r, { name: 'col_arch_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}