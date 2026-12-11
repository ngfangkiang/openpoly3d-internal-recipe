// Asset: arched_stained_glass_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'arched_stained_glass_window',
    name: 'Arched Stained Glass Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'stained_glass_window', 'tiling_wall'],
    sceneTags: ['cathedral', 'gothic', 'window', 'stained_glass', 'arch', 'modular', 'wall', 'royal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'obsidian_abbey', 'sunlit_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        traceryStyle: { type: 'select', group: 'structure', default: 'rose_lancet', options: ['rose_lancet', 'simple_lancet', 'ornate_trefoil'] },
        hasSillBracketsAndSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Rose Lancet',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 3.2, traceryStyle: 'rose_lancet', hasSillBracketsAndSconces: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Simple Lancet',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 2.8, traceryStyle: 'simple_lancet', hasSillBracketsAndSconces: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Sandstone Trefoil',
            values: { colorway: 'sunlit_sandstone', accentColor: '#FF9E2C', wallHeight: 3.6, traceryStyle: 'ornate_trefoil', hasSillBracketsAndSconces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Abbey Glow',
            values: { colorway: 'obsidian_abbey', accentColor: '#00E5FF', wallHeight: 3.4, traceryStyle: 'rose_lancet', hasSillBracketsAndSconces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Abbey Trefoil Bare',
            values: { colorway: 'obsidian_abbey', accentColor: '#FF3B6B', wallHeight: 3.0, traceryStyle: 'ornate_trefoil', hasSillBracketsAndSconces: false, nightMode: false }
        }
    },
    relatedAssets: ['gothic_buttress_pillar', 'cathedral_arched_doorway', 'wrought_iron_wall_sconce', 'stone_gargoyle_corbel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, registerStyleUpdater, markNamedPart,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'obsidian_abbey', 'sunlit_sandstone'], 'cathedral_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
    const traceryStyle = pick(options.traceryStyle, ['rose_lancet', 'simple_lancet', 'ornate_trefoil'], 'rose_lancet');
    const hasSillBracketsAndSconces = options.hasSillBracketsAndSconces !== undefined ? Boolean(options.hasSillBracketsAndSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, traceryStyle, hasSillBracketsAndSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_limestone: {
            stone: '#9BA0A8', trim: '#757B85', tracery: '#616771', iron: '#353B45', brass: '#D4A24C',
            glassA: '#2458A6', glassB: '#B92F45', glassC: '#2D8C5B', glassGold: '#E8A838', glow: '#FFB84D'
        },
        obsidian_abbey: {
            stone: '#525866', trim: '#3D434F', tracery: '#2F343E', iron: '#2A2F38', brass: '#C49A48',
            glassA: '#3B2F8F', glassB: '#9E2A5C', glassC: '#1F7A8C', glassGold: '#D99B38', glow: '#66E0FF'
        },
        sunlit_sandstone: {
            stone: '#C6AC84', trim: '#9B805B', tracery: '#7D6648', iron: '#3A3D42', brass: '#D9A84E',
            glassA: '#1E6B9B', glassB: '#C43B3B', glassC: '#3B8F52', glassGold: '#F2B844', glow: '#FFA73B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.78,
        corniceH: 0.24,
        outerPierW: 0.30,
        winW: 1.12,
        archRise: 0.68,
        springY: wallHeight - 0.24 - 0.86,
        winTopY: wallHeight - 0.24 - 0.18,
        sillH: 0.09,
        sillD: 0.48,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_win_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_win_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matTracery = makeMat('mat_win_tracery', 'stone_mineral', {
        color: pal.tracery, roughness: 0.78, metalness: 0.05, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_win_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_win_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLanternGlow = makeMat('mat_win_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStainedGlass = makeCanvasDecal('mat_win_stained_glass', (ctx, w, h) => {
        const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
        bgGrad.addColorStop(0, pal.glassA);
        bgGrad.addColorStop(0.55, pal.glassB);
        bgGrad.addColorStop(1, pal.glassC);
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        const cols = 10;
        const rows = 14;
        const cw = w / cols;
        const ch = h / rows;
        const mosaicColors = [pal.glassA, pal.glassB, pal.glassC, pal.glassGold, '#6E3EA8'];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cx = (c + 0.5) * cw;
                const cy = (r + 0.5) * ch;
                const distX = Math.abs(c - (cols - 1) * 0.5);
                const colIdx = Math.floor(distX + r * 0.7) % mosaicColors.length;
                ctx.fillStyle = mosaicColors[colIdx];
                ctx.beginPath();
                ctx.moveTo(cx, cy - ch * 0.5);
                ctx.lineTo(cx + cw * 0.5, cy);
                ctx.lineTo(cx, cy + ch * 0.5);
                ctx.lineTo(cx - cw * 0.5, cy);
                ctx.closePath();
                ctx.fill();
                ctx.strokeStyle = '#1E222A';
                ctx.lineWidth = 4;
                ctx.stroke();
            }
        }

        const roseCx = w * 0.5;
        const roseCy = h * 0.22;
        const rRose = w * 0.28;
        ctx.fillStyle = '#1E222A';
        ctx.beginPath();
        ctx.arc(roseCx, roseCy, rRose + 8, 0, Math.PI * 2);
        ctx.fill();

        const petalCount = 12;
        for (let i = 0; i < petalCount; i++) {
            const a0 = (i / petalCount) * Math.PI * 2;
            const a1 = ((i + 1) / petalCount) * Math.PI * 2;
            ctx.fillStyle = i % 2 === 0 ? pal.glassGold : pal.glassB;
            ctx.beginPath();
            ctx.moveTo(roseCx, roseCy);
            ctx.arc(roseCx, roseCy, rRose, a0, a1);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#1E222A';
            ctx.lineWidth = 5;
            ctx.stroke();
        }

        ctx.fillStyle = pal.glassA;
        ctx.beginPath();
        ctx.arc(roseCx, roseCy, rRose * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1E222A';
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.fillStyle = pal.glassGold;
        ctx.beginPath();
        ctx.arc(roseCx, roseCy, rRose * 0.18, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#1A1E26';
        ctx.lineWidth = 8;
        for (let i = 1; i <= 2; i++) {
            const lx = (w / 3) * i;
            ctx.beginPath();
            ctx.moveTo(lx, h * 0.42);
            ctx.lineTo(lx, h);
            ctx.stroke();
        }
        ctx.strokeRect(6, 6, w - 12, h - 12);
    }, {
        width: 512, height: 512, transparent: false, doubleSide: true,
        roughness: 0.12, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.14,
        dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_win_stone) matByName.mat_win_stone.color.set(p.stone);
        if (matByName.mat_win_trim) matByName.mat_win_trim.color.set(p.trim);
        if (matByName.mat_win_tracery) matByName.mat_win_tracery.color.set(p.tracery);
        if (matByName.mat_win_iron) matByName.mat_win_iron.color.set(p.iron);
        if (matByName.mat_win_brass) matByName.mat_win_brass.color.set(p.brass);
        if (matByName.mat_win_lantern_glow) {
            matByName.mat_win_lantern_glow.color.set(gHex);
            setDayEmissive(matByName.mat_win_lantern_glow, gHex, 0.28);
            setNightEmissive(matByName.mat_win_lantern_glow, gHex, 1.55);
        }
        if (matByName.mat_win_stained_glass) {
            setDayEmissive(matByName.mat_win_stained_glass, '#FFE8B8', 0.14);
            setNightEmissive(matByName.mat_win_stained_glass, gHex, 1.10);
        }
    });

    const evalOgiveHalfX = (s, halfW) => halfW * Math.pow(Math.cos(s * Math.PI * 0.5), 0.88);
    const evalOgiveY = (s, rise) => rise * Math.sin(s * Math.PI * 0.5);

    const dadoMain = markNamedPart(makeMesh(
        'wall_dado_main',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    dadoMain.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMain);

    const plinthH = 0.14;
    const plinth = markNamedPart(makeMesh(
        'wall_base_plinth',
        makeRoundedBox(L.wallW - 0.008, plinthH, L.wallD + 0.05, 0.012, 1, L.smooth),
        matTrim
    ));
    plinth.position.set(0, plinthH * 0.5, 0);
    animGroup.add(plinth);

    for (const faceSgn of [1, -1]) {
        const fTag = faceSgn > 0 ? 'front' : 'back';
        const dadoRecess = makeMesh(
            `dado_blind_panel_${fTag}`,
            makeRecessedPanel(L.winW + 0.06, L.dadoH - plinthH - 0.18, 0.05, 0.055, 0.032, 0.008, {
                upAxis: faceSgn > 0 ? '+z' : '-z'
            }),
            matTrim
        );
        dadoRecess.position.set(0, plinthH + (L.dadoH - plinthH - 0.10) * 0.5, faceSgn * (L.wallD * 0.5 + 0.018));
        animGroup.add(dadoRecess);
    }

    const pierH = L.wallH - L.corniceH - L.dadoH;
    const outerPierGeo = makeRoundedBox(L.outerPierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const jambW = (L.wallW - L.winW) * 0.5 - L.outerPierW;
    const jambH = L.springY - L.dadoH;
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(jambW + 0.012, jambH, L.wallD + 0.036, 0.014, 1, L.smooth));
    const colGeo = makeRoundedBox(0.088, jambH - 0.16, 0.088, 0.022, 2, 2.3);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135, 0.09, 0.135, 0.012, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const outerPier = markNamedPart(makeMesh(`wall_outer_pier_${tag}`, outerPierGeo, matStone));
        outerPier.position.set(sgn * (L.wallW * 0.5 - L.outerPierW * 0.5), L.dadoH + pierH * 0.5, 0);
        animGroup.add(outerPier);

        const jamb = markNamedPart(makeMesh(`window_jamb_${tag}`, jambGeo, matTrim));
        jamb.position.set(sgn * (L.winW * 0.5 + jambW * 0.5), L.dadoH + jambH * 0.5, 0);
        animGroup.add(jamb);

        for (const fSgn of [1, -1]) {
            const fTag = fSgn > 0 ? 'f' : 'b';
            const shaft = makeMesh(`jamb_colonnette_${tag}_${fTag}`, colGeo, matTracery);
            shaft.position.set(sgn * (L.winW * 0.5 + 0.055), L.dadoH + jambH * 0.5, fSgn * (L.wallD * 0.5 + 0.024));
            animGroup.add(shaft);

            const capTop = makeMesh(`jamb_capital_${tag}_${fTag}`, capGeo, matTrim);
            capTop.position.set(sgn * (L.winW * 0.5 + 0.055), L.springY - 0.035, fSgn * (L.wallD * 0.5 + 0.026));
            animGroup.add(capTop);

            const capBot = makeMesh(`jamb_base_${tag}_${fTag}`, capGeo, matTrim);
            capBot.position.set(sgn * (L.winW * 0.5 + 0.055), L.dadoH + 0.045, fSgn * (L.wallD * 0.5 + 0.026));
            animGroup.add(capBot);
        }
    }
    outerPierGeo.dispose();
    jambGeo.dispose();
    colGeo.dispose();
    capGeo.dispose();

    const spandrelHalfW = L.wallW * 0.5 - L.outerPierW + 0.004;
    const spandrelH = L.wallH - L.corniceH - L.springY;
    const archSteps = 10;
    const spandrelPts = [
        [-spandrelHalfW, spandrelH],
        [spandrelHalfW, spandrelH],
        [spandrelHalfW, 0]
    ];
    for (let i = 0; i <= archSteps; i++) {
        const s = i / archSteps;
        spandrelPts.push([evalOgiveHalfX(s, L.winW * 0.5), evalOgiveY(s, L.archRise)]);
    }
    for (let i = archSteps - 1; i >= 0; i--) {
        const s = i / archSteps;
        spandrelPts.push([-evalOgiveHalfX(s, L.winW * 0.5), evalOgiveY(s, L.archRise)]);
    }
    spandrelPts.push([-spandrelHalfW, 0]);
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.018, 0.008, { axis: 'z', bevelSegments: 1 });
    const spandrelMesh = markNamedPart(makeMesh('wall_arch_spandrel', spandrelGeo, matStone));
    spandrelMesh.position.set(0, L.springY, 0);
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.07, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const copingCap = makeMesh(
        'wall_top_coping',
        makeRoundedBox(L.wallW - 0.012, 0.055, L.wallD - 0.04, 0.012, 1, 2.5),
        matStone
    );
    copingCap.position.set(0, L.wallH + 0.022, 0);
    animGroup.add(copingCap);

    const dentilGeo = makeRoundedBox(0.11, 0.075, 0.055, 0.008, 1, 2.6);
    for (const fSgn of [1, -1]) {
        const fTag = fSgn > 0 ? 'f' : 'b';
        for (let i = 0; i < 7; i++) {
            const dx = -0.84 + i * 0.28;
            const dentil = makeMesh(`cornice_dentil_${fTag}_${i + 1}`, dentilGeo, matTracery);
            dentil.position.set(dx, L.wallH - L.corniceH - 0.032, fSgn * (L.wallD * 0.5 + 0.016));
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    const sill = markNamedPart(makeMesh(
        'window_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.34, L.sillH, L.sillD, 0.014, 2, L.smooth)),
        matTrim
    ));
    sill.position.set(0, L.dadoH - L.sillH * 0.25, 0);
    animGroup.add(sill);

    const archCurvePts = [];
    for (let i = 0; i <= archSteps; i++) {
        const s = i / archSteps;
        archCurvePts.push([-evalOgiveHalfX(s, L.winW * 0.5 + 0.025), L.springY + evalOgiveY(s, L.archRise + 0.025), 0]);
    }
    for (let i = archSteps - 1; i >= 0; i--) {
        const s = i / archSteps;
        archCurvePts.push([evalOgiveHalfX(s, L.winW * 0.5 + 0.025), L.springY + evalOgiveY(s, L.archRise + 0.025), 0]);
    }
    for (const fSgn of [1, -1]) {
        const fTag = fSgn > 0 ? 'front' : 'back';
        const moldedPts = archCurvePts.map(p => [p[0], p[1], fSgn * (L.wallD * 0.5 + 0.012)]);
        const archivoltGeo = makeTaperedTube(moldedPts, 0.044, 28, 8, { profile: 'd_trim', normalHint: [0, 0, fSgn] });
        const archivolt = markNamedPart(makeMesh(`arch_molding_${fTag}`, archivoltGeo, matTrim));
        animGroup.add(archivolt);
        archivoltGeo.dispose();
    }

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.085, 0.13], [0.085, 0.13], [0.055, -0.10], [-0.055, -0.10]],
        L.wallD + 0.08, 0.012, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.winTopY + 0.035, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const glassHalfW = L.winW * 0.5 + 0.012;
    const glassBaseH = L.springY - L.dadoH;
    const glassPts = [[-glassHalfW, 0], [glassHalfW, 0]];
    for (let i = 0; i <= archSteps; i++) {
        const s = i / archSteps;
        glassPts.push([evalOgiveHalfX(s, glassHalfW), glassBaseH + evalOgiveY(s, L.archRise + 0.012)]);
    }
    for (let i = archSteps - 1; i >= 0; i--) {
        const s = i / archSteps;
        glassPts.push([-evalOgiveHalfX(s, glassHalfW), glassBaseH + evalOgiveY(s, L.archRise + 0.012)]);
    }
    const glassGeo = makeBeveledExtrude(glassPts, 0.022, 0.001, { axis: 'z', preserveNativeUV: true });
    const gPos = glassGeo.attributes.position;
    const gUv = glassGeo.attributes.uv;
    const totalGlassH = glassBaseH + L.archRise + 0.012;
    if (gPos && gUv) {
        for (let i = 0; i < gPos.count; i++) {
            const u = (gPos.getX(i) + glassHalfW) / (2 * glassHalfW);
            const v = gPos.getY(i) / totalGlassH;
            gUv.setXY(i, u, v);
        }
        gUv.needsUpdate = true;
    }
    const stainedGlassMesh = markNamedPart(makeMesh('stained_glass_pane', glassGeo, matStainedGlass, false));
    stainedGlassMesh.position.set(0, L.dadoH, 0);
    animGroup.add(stainedGlassMesh);
    glassGeo.dispose();

    const mullionH = L.springY - L.dadoH + 0.04;
    const mullionGeo = makeRoundedBox(0.046, mullionH, 0.068, 0.010, 1, 2.5);
    const mullionXs = traceryStyle === 'simple_lancet' ? [0] : [-0.20, 0.20];
    for (let i = 0; i < mullionXs.length; i++) {
        const m = markNamedPart(makeMesh(`tracery_mullion_${i + 1}`, mullionGeo, matTracery));
        m.position.set(mullionXs[i], L.dadoH + mullionH * 0.5, 0);
        animGroup.add(m);
    }
    mullionGeo.dispose();

    const transomY1 = L.dadoH + (L.springY - L.dadoH) * 0.48;
    const transomGeo = makeRoundedBox(L.winW + 0.02, 0.032, 0.048, 0.006, 1, 2.5);
    const transom1 = markNamedPart(makeMesh('tracery_transom_mid', transomGeo, matIron));
    transom1.position.set(0, transomY1, 0);
    animGroup.add(transom1);

    const transomSpring = makeMesh('tracery_transom_spring', makeRoundedBox(L.winW + 0.02, 0.042, 0.074, 0.008, 1, 2.5), matTracery);
    transomSpring.position.set(0, L.springY, 0);
    animGroup.add(transomSpring);
    transomGeo.dispose();

    if (traceryStyle === 'rose_lancet') {
        const roseY = L.springY + L.archRise * 0.44;
        const rRoseOuter = 0.23;
        const roseRingGeo = new THREE.TorusGeometry(rRoseOuter, 0.026, 8, 24);
        const roseRing = markNamedPart(makeMesh('tracery_rose_ring', roseRingGeo, matTracery));
        roseRing.position.set(0, roseY, 0);
        animGroup.add(roseRing);
        roseRingGeo.dispose();

        const roseHubGeo = new THREE.TorusGeometry(0.068, 0.018, 8, 16);
        const roseHub = makeMesh('tracery_rose_hub', roseHubGeo, matBrass);
        roseHub.position.set(0, roseY, 0);
        animGroup.add(roseHub);
        roseHubGeo.dispose();

        const spokeGeo = makeRoundedBox(0.018, rRoseOuter * 2 - 0.02, 0.042, 0.004, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const spoke = makeMesh(`tracery_rose_spoke_${i + 1}`, spokeGeo, matIron);
            spoke.position.set(0, roseY, 0);
            spoke.rotation.z = (i * Math.PI) / 4;
            animGroup.add(spoke);
        }
        spokeGeo.dispose();
    } else if (traceryStyle === 'ornate_trefoil') {
        const trefoilCenters = [
            [0, L.springY + L.archRise * 0.58, 0.145],
            [-0.17, L.springY + L.archRise * 0.26, 0.135],
            [0.17, L.springY + L.archRise * 0.26, 0.135]
        ];
        for (let i = 0; i < trefoilCenters.length; i++) {
            const tc = trefoilCenters[i];
            const rGeo = new THREE.TorusGeometry(tc[2], 0.024, 8, 20);
            const ring = markNamedPart(makeMesh(`tracery_trefoil_ring_${i + 1}`, rGeo, matTracery));
            ring.position.set(tc[0], tc[1], 0);
            animGroup.add(ring);
            rGeo.dispose();
        }

        const hoodPts = [];
        for (let i = 0; i <= archSteps; i++) {
            const s = i / archSteps;
            hoodPts.push([-evalOgiveHalfX(s, L.winW * 0.5 + 0.115), L.springY + evalOgiveY(s, L.archRise + 0.115), L.wallD * 0.5 + 0.032]);
        }
        for (let i = archSteps - 1; i >= 0; i--) {
            const s = i / archSteps;
            hoodPts.push([evalOgiveHalfX(s, L.winW * 0.5 + 0.115), L.springY + evalOgiveY(s, L.archRise + 0.115), L.wallD * 0.5 + 0.032]);
        }
        const hoodGeo = makeTaperedTube(hoodPts, 0.028, 26, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
        const hoodMesh = markNamedPart(makeMesh('arch_hood_mold', hoodGeo, matTrim));
        animGroup.add(hoodMesh);
        hoodGeo.dispose();

        const stopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.08, 0.07, 0.014, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const stop = makeMesh(`hood_label_stop_${sgn > 0 ? 'l' : 'r'}`, stopGeo, matBrass);
            stop.position.set(sgn * (L.winW * 0.5 + 0.115), L.springY - 0.01, L.wallD * 0.5 + 0.038);
            animGroup.add(stop);
        }
        stopGeo.dispose();
    }

    const ashlarSpecs = [
        [-0.85, L.dadoH + 0.35, 1], [0.84, L.dadoH + 0.72, 1],
        [-0.84, L.dadoH + 1.24, 1], [0.85, L.dadoH + 1.52, 1],
        [-0.85, L.dadoH + 0.55, -1], [0.84, L.dadoH + 1.15, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.20, 0.14, 0.022, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const sp = ashlarSpecs[i];
        const ay = Math.min(sp[1], L.wallH - L.corniceH - 0.14);
        const aBlock = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        aBlock.position.set(sp[0], ay, sp[2] * (L.wallD * 0.5 + 0.007 + rand() * 0.004));
        animGroup.add(aBlock);
    }
    ashlarGeo.dispose();

    if (hasSillBracketsAndSconces) {
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0], [0.13, 0], [0.13, -0.08], [0.06, -0.22], [0, -0.24]],
            0.10, 0.008, { axis: 'x', cornerRadius: 0.008 }
        ));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const corbel = markNamedPart(makeMesh(`sill_corbel_${tag}`, corbelGeo, matTrim));
            corbel.position.set(sgn * 0.50, L.dadoH - L.sillH * 0.65, L.wallD * 0.5 - 0.02);
            animGroup.add(corbel);

            const sconceX = sgn * 0.84;
            const sconceY = Math.min(L.springY - 0.12, L.wallH - 1.25);
            const sconceZ = L.wallD * 0.5 + 0.015;
            const backplate = makeMesh(`sconce_plate_${tag}`, makeRoundedBox(0.085, 0.22, 0.026, 0.010, 1, 2.5), matIron);
            backplate.position.set(sconceX, sconceY, sconceZ);
            const arm = makeMesh(`sconce_arm_${tag}`, makeRoundedBox(0.032, 0.032, 0.14, 0.006, 1, 2.5), matIron);
            arm.position.set(sconceX, sconceY - 0.02, sconceZ + 0.07);
            const cageCap = makeMesh(`sconce_cap_${tag}`, makeRoundedBox(0.11, 0.032, 0.11, 0.008, 1, 2.5), matBrass);
            cageCap.position.set(sconceX, sconceY + 0.11, sconceZ + 0.12);
            const cageBase = makeMesh(`sconce_base_${tag}`, makeRoundedBox(0.095, 0.028, 0.095, 0.008, 1, 2.5), matBrass);
            cageBase.position.set(sconceX, sconceY - 0.04, sconceZ + 0.12);
            const lanternCore = markNamedPart(makeMesh(
                `sconce_lantern_${tag}`,
                makeFaceted(new THREE.OctahedronGeometry(0.056, 0)),
                matLanternGlow,
                false
            ));
            lanternCore.position.set(sconceX, sconceY + 0.035, sconceZ + 0.12);
            animGroup.add(backplate, arm, cageCap, cageBase, lanternCore);
        }
        corbelGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.dadoH + 0.022, L.sillD * 0.5 - 0.04], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_window_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}