// Asset: lab_glass_board | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Rolling double-sided laboratory tempered glass dry-erase board with tilting trunnion,
// ergonomic instrument shelf, sliding supply drawer, LED edge-light bar, and optional side caddy.

export const meta = {
    id: 'lab_glass_board',
    name: 'Laboratory Glass Board',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['writing_board', 'tiltable_glass_panel', 'openable_drawer', 'surface_placement'],
    sceneTags: ['laboratory', 'glass_board', 'whiteboard', 'science', 'research', 'campus', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_ice', options: ['clinical_ice', 'obsidian_glass', 'bio_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.80, step: 0.15 },
        hasSideRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Ice Lab Board', values: { colorway: 'clinical_ice', accentColor: '', widthSpan: 1.50, hasSideRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bio-Sage Board', values: { colorway: 'bio_sage', accentColor: '', widthSpan: 1.20, hasSideRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Obsidian Research', values: { colorway: 'obsidian_glass', accentColor: '#00E5FF', widthSpan: 1.80, hasSideRack: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Edge-Lit', values: { colorway: 'obsidian_glass', accentColor: '#00E5FF', widthSpan: 1.50, hasSideRack: true, openAmount: 0.50, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Mobile Glass', values: { colorway: 'clinical_ice', accentColor: '#FF9E2C', widthSpan: 1.65, hasSideRack: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lab_fume_hood_bench', 'microscope_workstation', 'reagent_storage_cabinet', 'campus_lecture_podium'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_ice', 'obsidian_glass', 'bio_sage'], 'clinical_ice');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
    const hasSideRack = options.hasSideRack !== undefined ? Boolean(options.hasSideRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSideRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_ice: {
            frame: '#E6ECF2', trim: '#B8C4D0', darkMetal: '#3A414A',
            glass: '#D6EEF4', glassTint: '#8FD3F4', accent: '#2F6FD6',
            rubber: '#2B3038', glow: '#00E5FF', inkMain: '#1E3A5F', inkAlt: '#C93B4B', inkGrid: 'rgba(30, 58, 95, 0.14)'
        },
        obsidian_glass: {
            frame: '#363D47', trim: '#C2CDD8', darkMetal: '#22262E',
            glass: '#223042', glassTint: '#5CA9D6', accent: '#00B8D4',
            rubber: '#1E2229', glow: '#00E5FF', inkMain: '#E8F7FF', inkAlt: '#FF9E2C', inkGrid: 'rgba(232, 247, 255, 0.12)'
        },
        bio_sage: {
            frame: '#DDE7E2', trim: '#B2C0BA', darkMetal: '#364440',
            glass: '#DCEEE8', glassTint: '#7BC9B8', accent: '#3B8C5A',
            rubber: '#28322E', glow: '#56E39F', inkMain: '#1F4A38', inkAlt: '#D97724', inkGrid: 'rgba(31, 74, 56, 0.14)'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_ice;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        smooth: roleProfile ? roleProfile.smoothness : 2.5,
        boardW: widthSpan * S,
        boardH: 0.96 * S,
        boardD: 0.044 * S,
        glassD: 0.018 * S,
        railThick: 0.036 * S,
        boardCenterY: 1.34 * S,
        frameHalfX: (widthSpan * 0.5 + 0.072) * S,
        postW: 0.054 * S,
        postD: 0.068 * S,
        runnerD: 0.64 * S,
        runnerH: 0.046 * S,
        rWheel: 0.036 * S,
        casterForkH: 0.056 * S,
        runnerY: 0.094 * S,
        lowerShelfY: 0.25 * S,
        shelfY: 0.74 * S,
        shelfD: 0.24 * S,
        drawerW: Math.min(0.62, widthSpan * 0.44) * S,
        drawerH: 0.086 * S,
        drawerD: 0.21 * S,
        drawerY: 0.675 * S,
        drawerStroke: 0.18 * S,
        rKnob: 0.032 * S,
        rAxle: 0.015 * S,
        rMarker: 0.011 * S,
        rVial: 0.018 * S
    });

    const matFrame = makeMat('mat_lab_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_lab_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_lab_dark_metal', 'secondary_trim', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80
    });
    const matRubber = makeMat('mat_lab_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlassBoard = makeMat('mat_lab_glass_board', 'primary_surface', {
        color: pal.glass, roughness: 0.14, metalness: 0.12,
        clearcoat: 0.85, clearcoatRoughness: 0.08, surfaceFinish: 'glossy'
    });
    const matGlassClear = makeMat('mat_lab_glass_clear', 'glass_clear', {
        color: pal.glassTint, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matAccent = makeMat('mat_lab_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.42, metalness: 0.06
    });
    const matPlastic = makeMat('mat_lab_plastic', 'cloth_accent', {
        color: '#F4F7FA', roughness: 0.58, metalness: 0.02
    });
    const matMarkerRed = makeMat('mat_lab_marker_red', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.46, metalness: 0.04
    });
    const matMarkerBlue = makeMat('mat_lab_marker_blue', 'cloth_accent', {
        color: '#2F6FD6', roughness: 0.46, metalness: 0.04
    });
    const matMarkerGreen = makeMat('mat_lab_marker_green', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.46, metalness: 0.04
    });
    const matGlow = makeMat('mat_lab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    const decalFrontMat = makeCanvasDecal('decal_lab_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.inkGrid;
        ctx.lineWidth = 1.5;
        for (let gx = 32; gx < w; gx += 32) {
            ctx.beginPath(); ctx.moveTo(gx, 16); ctx.lineTo(gx, h - 16); ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 32) {
            ctx.beginPath(); ctx.moveTo(16, gy); ctx.lineTo(w - 16, gy); ctx.stroke();
        }
        ctx.fillStyle = pal.inkMain;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('SYNTHESIS PROTOCOL // LAB-04', 28, 48, w - 56);
        ctx.strokeStyle = pal.inkMain;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(28, 60); ctx.lineTo(w - 28, 60); ctx.stroke();

        const cx = 132, cy = 190, rHex = 56;
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let i = 0; i <= 6; i++) {
            const ang = (i * Math.PI) / 3 - Math.PI / 6;
            const px = cx + Math.cos(ang) * rHex;
            const py = cy + Math.sin(ang) * rHex;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, rHex * 0.56, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx + rHex * 0.86, cy - rHex * 0.5); ctx.lineTo(cx + rHex * 1.45, cy - rHex * 0.82);
        ctx.moveTo(cx - rHex * 0.86, cy + rHex * 0.5); ctx.lineTo(cx - rHex * 1.42, cy + rHex * 0.82);
        ctx.stroke();
        ctx.fillStyle = pal.inkAlt;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('OH', cx + rHex * 1.5, cy - rHex * 0.75, 64);
        ctx.fillText('NH2', cx - rHex * 1.9, cy + rHex * 0.92, 64);

        const gx0 = 265, gy0 = 260, gw = 210, gh = 150;
        ctx.strokeStyle = pal.inkMain;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(gx0, gy0 - gh); ctx.lineTo(gx0, gy0); ctx.lineTo(gx0 + gw, gy0);
        ctx.stroke();
        ctx.strokeStyle = pal.inkAlt;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(gx0 + 10, gy0 - 18);
        ctx.bezierCurveTo(gx0 + 75, gy0 - 22, gx0 + 95, gy0 - 130, gx0 + gw - 12, gy0 - 134);
        ctx.stroke();
        ctx.fillStyle = pal.inkMain;
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('pH TITRATION CURVE', gx0 + 10, gy0 - gh + 18, gw - 16);

        ctx.font = '18px monospace';
        ctx.fillText('k = A * exp(-Ea / RT)', 28, 340, 240);
        ctx.fillText('T = 298.15 K  |  pH 7.42', 28, 376, 260);
        ctx.fillStyle = pal.inkAlt;
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('TEMP CHECK: PASS', 28, 424, 220);

        ctx.strokeStyle = pal.inkMain;
        ctx.lineWidth = 2.5;
        ctx.strokeRect(295, 315, 180, 118);
        ctx.fillStyle = pal.inkMain;
        ctx.font = 'bold 17px sans-serif';
        ctx.fillText('BATCH #19-B', 310, 344, 150);
        ctx.font = '16px monospace';
        ctx.fillText('M1: 0.45 mol/L', 310, 374, 150);
        ctx.fillText('YIELD: 94.2%', 310, 404, 150);
    }, { width: 512, height: 512, transparent: true, roughness: 0.22, metalness: 0.04 });

    const decalBackMat = makeCanvasDecal('decal_lab_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.inkGrid;
        ctx.lineWidth = 1.5;
        for (let gx = 40; gx < w; gx += 40) {
            ctx.beginPath(); ctx.moveTo(gx, 20); ctx.lineTo(gx, h - 20); ctx.stroke();
        }
        ctx.fillStyle = pal.inkMain;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('LAB SCHEDULE & SAFETY', 28, 50, w - 56);
        ctx.strokeStyle = pal.inkMain;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(28, 64); ctx.lineTo(w - 28, 64); ctx.stroke();

        const rows = [
            ['09:00', 'SPECTROMETRY CALIBRATION'],
            ['11:30', 'POLYMER TENSILE ASSAY'],
            ['14:00', 'CENTRIFUGE CYCLE #3'],
            ['16:15', 'CLEANROOM LOG REVIEW']
        ];
        ctx.font = 'bold 18px monospace';
        rows.forEach(([tm, task], idx) => {
            const ry = 120 + idx * 62;
            ctx.fillStyle = pal.inkAlt;
            ctx.fillText(tm, 32, ry, 80);
            ctx.fillStyle = pal.inkMain;
            ctx.fillText(task, 122, ry, w - 154);
            ctx.strokeStyle = pal.inkGrid;
            ctx.beginPath(); ctx.moveTo(32, ry + 18); ctx.lineTo(w - 32, ry + 18); ctx.stroke();
        });

        ctx.strokeStyle = pal.inkAlt;
        ctx.lineWidth = 3;
        ctx.strokeRect(32, 376, w - 64, 84);
        ctx.fillStyle = pal.inkAlt;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('PPE REQUIRED: GOGGLES + GLOVES', 50, 426, w - 100);
    }, { width: 512, height: 512, transparent: true, roughness: 0.22, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_ice;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_lab_frame) matByName.mat_lab_frame.color.set(p.frame);
        if (matByName.mat_lab_trim) matByName.mat_lab_trim.color.set(p.trim);
        if (matByName.mat_lab_dark_metal) matByName.mat_lab_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_lab_glass_board) matByName.mat_lab_glass_board.color.set(p.glass);
        if (matByName.mat_lab_glass_clear) matByName.mat_lab_glass_clear.color.set(p.glassTint);
        if (matByName.mat_lab_accent) matByName.mat_lab_accent.color.set(a);
        if (matByName.mat_lab_glow) {
            matByName.mat_lab_glow.color.set(g);
            setDayEmissive(matByName.mat_lab_glow, g, 0.24);
            setNightEmissive(matByName.mat_lab_glow, g, 1.48);
        }
    });

    // ---- 1. Rolling H-Frame Base, Runners & 4 Locking Swivel Casters ----
    const wheelGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rWheel * 0.88, -0.015 * S], [L.rWheel, -0.010 * S],
        [L.rWheel, 0.010 * S], [L.rWheel * 0.88, 0.015 * S], [0, 0.015 * S]
    ], 14);
    const hubGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rWheel * 0.44, -0.018 * S], [L.rWheel * 0.44, 0.018 * S], [0, 0.018 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.frameHalfX;

        const runner = markNamedPart(makeMesh(
            `lab_runner_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.24, L.runnerH, L.runnerD, 0.014 * S, 2, L.smooth)),
            matFrame
        ));
        runner.position.set(px, L.runnerY, 0);
        animGroup.add(runner);

        const gusset = makeMesh(
            `lab_column_gusset_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.38, 0.10 * S, L.postD * 1.85, 0.014 * S, 2, L.smooth, 0.84)),
            matDarkMetal
        );
        gusset.position.set(px, L.runnerY + L.runnerH * 0.5 + 0.036 * S, 0);
        animGroup.add(gusset);

        const colH = (L.boardCenterY + 0.075 * S) - L.runnerY;
        const column = markNamedPart(makeMesh(
            `lab_column_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW, colH, L.postD, 0.012 * S, 2, L.smooth)),
            matFrame
        ));
        column.position.set(px, L.runnerY + colH * 0.5, 0);
        animGroup.add(column);

        const capTop = makeMesh(
            `lab_column_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.12, 0.032 * S, L.postD * 1.12, 0.010 * S, 2, L.smooth)),
            matDarkMetal
        );
        capTop.position.set(px, L.boardCenterY + 0.082 * S, 0);
        animGroup.add(capTop);

        const knobGeo = makeLatheProfile([
            [0, 0], [L.rKnob * 0.55, 0], [L.rKnob * 0.55, 0.022 * S],
            [L.rKnob, 0.026 * S], [L.rKnob, 0.052 * S], [L.rKnob * 0.78, 0.062 * S], [0, 0.062 * S]
        ], 12);
        const knob = makeMesh(`lab_trunnion_knob_${tag}`, knobGeo, matDarkMetal);
        knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        knob.position.set(px + sgn * (L.postW * 0.5 - 0.008 * S), L.boardCenterY, 0);
        animGroup.add(knob);
        knobGeo.dispose();

        const axleGeo = makeLatheProfile([
            [0, 0], [L.rAxle, 0], [L.rAxle, 0.095 * S], [0, 0.095 * S]
        ], 10);
        const axle = makeMesh(`lab_trunnion_axle_${tag}`, axleGeo, matTrim);
        axle.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        axle.position.set(px - sgn * (L.postW * 0.25), L.boardCenterY, 0);
        animGroup.add(axle);
        axleGeo.dispose();

        for (const sz of [-1, 1]) {
            const cTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const cz = sz * (L.runnerD * 0.5 - 0.072 * S);

            const fork = makeMesh(
                `lab_caster_fork_${cTag}`,
                makeRoundedBox(0.044 * S, L.casterForkH, 0.046 * S, 0.008 * S, 1, 2.5),
                matDarkMetal
            );
            fork.position.set(px, L.rWheel + L.casterForkH * 0.42, cz);
            animGroup.add(fork);

            const wheel = makeMesh(`lab_caster_wheel_${cTag}`, wheelGeo, matRubber);
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(px, L.rWheel, cz);
            const hub = makeMesh(`lab_caster_hub_${cTag}`, hubGeo, matTrim);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(px, L.rWheel, cz);
            animGroup.add(wheel, hub);

            const lockTab = makeMesh(
                `lab_caster_lock_${cTag}`,
                makeRoundedBox(0.022 * S, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.5),
                matAccent
            );
            lockTab.position.set(px, L.rWheel + 0.026 * S, cz + sz * 0.028 * S);
            lockTab.rotation.x = sz * 0.28;
            animGroup.add(lockTab);
        }
    }
    wheelGeo.dispose();
    hubGeo.dispose();

    // ---- 2. Lower Cross-Beam, Recessed Storage Tray & Ergonomic Console Shelf ----
    const spanX = L.frameHalfX * 2.0 - L.postW * 0.5;
    const lowerBeam = markNamedPart(makeMesh(
        'lab_lower_stretcher',
        bakeConvexEdgeHighlight(makeRoundedBox(spanX, 0.042 * S, 0.056 * S, 0.010 * S, 2, L.smooth)),
        matDarkMetal
    ));
    lowerBeam.position.set(0, L.lowerShelfY, 0);
    animGroup.add(lowerBeam);

    const lowerTray = makeMesh(
        'lab_lower_storage_tray',
        makeRecessedPanel(spanX * 0.72, 0.052 * S, 0.22 * S, 0.018 * S, 0.036 * S, 0.006 * S, { upAxis: '+y' }),
        matFrame
    );
    lowerTray.position.set(0, L.lowerShelfY + 0.028 * S, 0);
    animGroup.add(lowerTray);

    const binderColors = [matAccent, matDarkMetal, matMarkerBlue];
    for (let i = 0; i < 3; i++) {
        const bx = -spanX * 0.22 + i * 0.072 * S;
        const binder = makeMesh(
            `lab_lower_binder_${i + 1}`,
            makeRoundedBox(0.054 * S, 0.24 * S, 0.17 * S, 0.008 * S, 1, 2.5),
            binderColors[i]
        );
        binder.position.set(bx, L.lowerShelfY + 0.135 * S, 0);
        binder.rotation.z = (i === 2 ? -0.14 : (rand() - 0.5) * 0.05);
        animGroup.add(binder);
    }

    const shelfBeam = markNamedPart(makeMesh(
        'lab_console_shelf',
        makeRecessedPanel(spanX, 0.036 * S, L.shelfD, 0.020 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }),
        matFrame
    ));
    shelfBeam.position.set(0, L.shelfY, 0.04 * S);
    animGroup.add(shelfBeam);

    const shelfRailFront = makeMesh(
        'lab_console_front_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(spanX - 0.04 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.5)),
        matTrim
    );
    shelfRailFront.position.set(0, L.shelfY + 0.012 * S, 0.04 * S + L.shelfD * 0.5 - 0.010 * S);
    animGroup.add(shelfRailFront);

    // Markers, magnetic eraser & cleaner spray bottle on console shelf
    const markerMats = [matMarkerBlue, matMarkerRed, matMarkerGreen, matDarkMetal];
    const markerBodyGeo = makeLatheProfile([
        [0, 0], [L.rMarker, 0], [L.rMarker, 0.105 * S], [0, 0.105 * S]
    ], 10);
    const markerCapGeo = makeLatheProfile([
        [0, 0], [L.rMarker * 1.12, 0], [L.rMarker * 1.12, 0.036 * S], [L.rMarker * 0.85, 0.042 * S], [0, 0.042 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const mx = -L.boardW * 0.30 + i * 0.135 * S;
        const mz = 0.08 * S + (rand() - 0.5) * 0.022 * S;
        const yaw = Math.PI * 0.5 + (rand() - 0.5) * 0.18;
        const mBody = makeMesh(`lab_marker_body_${i + 1}`, markerBodyGeo, matPlastic);
        mBody.position.set(mx, L.shelfY + 0.014 * S, mz);
        mBody.rotation.set(0, yaw, Math.PI * 0.5);
        const mCap = makeMesh(`lab_marker_cap_${i + 1}`, markerCapGeo, markerMats[i]);
        mCap.position.set(mx + Math.sin(yaw) * 0.095 * S, L.shelfY + 0.014 * S, mz + Math.cos(yaw) * 0.095 * S);
        mCap.rotation.set(0, yaw, Math.PI * 0.5);
        animGroup.add(mBody, mCap);
    }
    markerBodyGeo.dispose();
    markerCapGeo.dispose();

    const eraserBody = makeMesh(
        'lab_eraser_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.034 * S, 0.056 * S, 0.010 * S, 2, 2.3)),
        matDarkMetal
    );
    eraserBody.position.set(L.boardW * 0.22, L.shelfY + 0.028 * S, 0.085 * S);
    eraserBody.rotation.y = -0.08;
    const eraserPad = makeMesh(
        'lab_eraser_felt',
        makeRoundedBox(0.132 * S, 0.014 * S, 0.050 * S, 0.004 * S, 1, 2.5),
        matAccent
    );
    eraserPad.position.set(L.boardW * 0.22, L.shelfY + 0.009 * S, 0.085 * S);
    eraserPad.rotation.y = -0.08;
    animGroup.add(eraserBody, eraserPad);

    const sprayGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.015 * S], [0.028 * S, 0.115 * S],
        [0.014 * S, 0.140 * S], [0.014 * S, 0.165 * S], [0, 0.165 * S]
    ], 12);
    const sprayBottle = makeMesh('lab_cleaner_bottle', sprayGeo, matGlassClear);
    sprayBottle.position.set(L.boardW * 0.36, L.shelfY + 0.005 * S, 0.04 * S);
    const sprayHead = makeMesh(
        'lab_cleaner_nozzle',
        makeRoundedBox(0.028 * S, 0.026 * S, 0.052 * S, 0.006 * S, 1, 2.5),
        matAccent
    );
    sprayHead.position.set(L.boardW * 0.36, L.shelfY + 0.175 * S, 0.050 * S);
    animGroup.add(sprayBottle, sprayHead);
    sprayGeo.dispose();

    // ---- 3. Prismatic Sliding Supply Drawer (Under Console Shelf) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.drawerY, 0.04 * S + L.shelfD * 0.5 - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'lab_supply_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
        matFrame
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'lab_supply_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.007 * S, 2, L.smooth)),
        matDarkMetal
    );
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh(
        'lab_supply_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
        matTrim
    );
    drawerPull.position.set(0, 0, 0.022 * S);
    const drawerInsert = makeMesh(
        'lab_drawer_spare_pack',
        makeRoundedBox(L.drawerW * 0.45, 0.026 * S, L.drawerD * 0.55, 0.006 * S, 1, 2.5),
        matAccent
    );
    drawerInsert.position.set(-L.drawerW * 0.16, -0.018 * S, -L.drawerD * 0.48);
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerInsert);

    // ---- 4. Articulated Tiltable Tempered Glass Board (`board_pivot`) ----
    const tiltRad = openAmount * 0.28;
    const boardPivot = markNamedPart(mountPivotAtLocal('board_pivot', animGroup, [0, L.boardCenterY, 0], {
        role: 'hinge_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-30, 30] }, defaultOpenRatio: openAmount
    }));
    const boardOff = makeOffsetGroup(boardPivot, 'board_tilt_offset', { rot: [tiltRad, 0, 0] });

    const innerW = L.boardW - L.railThick * 2.0;
    const innerH = L.boardH - L.railThick * 2.0;

    const glassSlab = markNamedPart(makeMesh(
        'lab_glass_panel',
        makeRoundedBox(innerW + 0.014 * S, innerH + 0.014 * S, L.glassD, 0.006 * S, 2, 2.6),
        matGlassBoard
    ));
    boardOff.add(glassSlab);

    mountSurfaceDecal('decal_board_front_notes', glassSlab, decalFrontMat, [innerW * 0.90, innerH * 0.88], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: boardOff
    });
    mountSurfaceDecal('decal_board_back_notes', glassSlab, decalBackMat, [innerW * 0.90, innerH * 0.88], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: boardOff
    });

    // Perimeter 4-rail anodized frame + corner bumpers + glass edge-diffuser halo
    const railTop = markNamedPart(makeMesh(
        'lab_frame_rail_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.railThick, L.boardD, 0.010 * S, 2, L.smooth)),
        matTrim
    ));
    railTop.position.set(0, L.boardH * 0.5 - L.railThick * 0.5, 0);
    const railBot = makeMesh(
        'lab_frame_rail_bot',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.railThick, L.boardD, 0.010 * S, 2, L.smooth)),
        matTrim
    );
    railBot.position.set(0, -L.boardH * 0.5 + L.railThick * 0.5, 0);
    boardOff.add(railTop, railBot);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideRail = makeMesh(
            `lab_frame_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, innerH + 0.012 * S, L.boardD, 0.010 * S, 2, L.smooth)),
            matTrim
        );
        sideRail.position.set(sgn * (L.boardW * 0.5 - L.railThick * 0.5), 0, 0);
        boardOff.add(sideRail);
    }

    const boltGeo = makeLatheProfile([
        [0, -0.016 * S], [0.014 * S, -0.016 * S], [0.014 * S, 0.016 * S], [0, 0.016 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
            const corner = makeMesh(
                `lab_frame_corner_${cTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, L.boardD + 0.010 * S, 0.012 * S, 2, L.smooth)),
                matDarkMetal
            );
            corner.position.set(sx * (L.boardW * 0.5 - 0.020 * S), sy * (L.boardH * 0.5 - 0.020 * S), 0);
            boardOff.add(corner);

            const standoff = makeMesh(`lab_glass_standoff_${cTag}`, boltGeo, matTrim);
            standoff.rotation.x = Math.PI * 0.5;
            standoff.position.set(sx * (innerW * 0.5 - 0.036 * S), sy * (innerH * 0.5 - 0.036 * S), 0);
            boardOff.add(standoff);
        }
    }
    boltGeo.dispose();

    // Top LED Edge-Light Hood & Illuminated Diffuser Strip
    const lightHood = markNamedPart(makeMesh(
        'lab_led_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.76, 0.028 * S, 0.068 * S, 0.008 * S, 2, L.smooth)),
        matDarkMetal
    ));
    lightHood.position.set(0, L.boardH * 0.5 + 0.018 * S, 0.006 * S);
    const lightStrip = makeMesh(
        'lab_led_diffuser',
        makeRoundedBox(L.boardW * 0.70, 0.014 * S, 0.034 * S, 0.005 * S, 1, 2.5),
        matGlow,
        false
    );
    lightStrip.position.set(0, L.boardH * 0.5 + 0.003 * S, 0.018 * S);
    const statusLed = makeMesh(
        'lab_status_led',
        makeRoundedBox(0.028 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5),
        matGlow,
        false
    );
    statusLed.position.set(L.boardW * 0.34, L.boardH * 0.5 + 0.018 * S, 0.038 * S);
    boardOff.add(lightHood, lightStrip, statusLed);

    // Clear glass edge-light refraction lip along bottom inner edge
    const glassEdgeLip = makeMesh(
        'lab_glass_edge_bevel',
        makeRoundedBox(innerW * 0.94, 0.016 * S, 0.036 * S, 0.005 * S, 1, 2.5),
        matGlassClear,
        false
    );
    glassEdgeLip.position.set(0, -L.boardH * 0.5 + L.railThick + 0.006 * S, 0);
    boardOff.add(glassEdgeLip);

    // ---- 5. Optional Side Laboratory Reagent & Protocol Caddy (`hasSideRack`) ----
    if (hasSideRack) {
        const rx = -L.frameHalfX - L.postW * 0.5 - 0.068 * S;
        const ry = L.shelfY + 0.24 * S;

        makeStrutBetween('lab_side_rack_arm_top', [-L.frameHalfX, ry + 0.06 * S, 0], [rx + 0.04 * S, ry + 0.06 * S, 0], 0.011 * S, matTrim, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween('lab_side_rack_arm_bot', [-L.frameHalfX, ry - 0.06 * S, 0], [rx + 0.04 * S, ry - 0.06 * S, 0], 0.011 * S, matTrim, { parent: animGroup, embed: 0.015 * S });

        const caddyBase = markNamedPart(makeMesh(
            'lab_side_caddy_tray',
            makeRecessedPanel(0.115 * S, 0.046 * S, 0.22 * S, 0.014 * S, 0.030 * S, 0.005 * S, { upAxis: '+y' }),
            matDarkMetal
        ));
        caddyBase.position.set(rx, ry - 0.06 * S, 0);
        const caddyRail = makeMesh(
            'lab_side_caddy_collar',
            makeRoundedBox(0.105 * S, 0.016 * S, 0.20 * S, 0.005 * S, 1, 2.5),
            matTrim
        );
        caddyRail.position.set(rx, ry + 0.04 * S, 0);
        animGroup.add(caddyBase, caddyRail);

        const vialGeo = makeLatheProfile([
            [0, 0], [L.rVial, 0], [L.rVial, 0.135 * S], [L.rVial * 0.72, 0.145 * S], [0, 0.145 * S]
        ], 10);
        const liquidGeo = makeLatheProfile([
            [0, 0.008 * S], [L.rVial * 0.78, 0.008 * S], [L.rVial * 0.78, 0.088 * S], [0, 0.088 * S]
        ], 10);
        const vialMats = [matMarkerBlue, matMarkerGreen, matAccent];
        for (let i = 0; i < 3; i++) {
            const vz = (-0.062 + i * 0.062) * S;
            const liq = makeMesh(`lab_vial_liquid_${i + 1}`, liquidGeo, vialMats[i]);
            liq.position.set(rx, ry - 0.056 * S, vz);
            const vial = makeMesh(`lab_vial_glass_${i + 1}`, vialGeo, matGlassClear);
            vial.position.set(rx, ry - 0.056 * S, vz);
            animGroup.add(liq, vial);
        }
        vialGeo.dispose();
        liquidGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.shelfY + 0.014 * S, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.boardW * 0.28, L.shelfY + 0.014 * S, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('top_stack', boardOff, [0, L.boardH * 0.5 + 0.036 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_lab_board_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(boardOff, { name: 'col_lab_glass_panel', type: 'box', parentNode: boardOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}