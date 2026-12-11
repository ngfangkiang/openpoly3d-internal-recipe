// Asset: stained_glass_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Gothic 2m modular stained glass window wall with lancet mullions, optional rose medallion, and carved sill sconces.

export const meta = {
    id: 'stained_glass_window',
    name: 'Stained Glass Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'stained_glass_aperture', 'tiling_wall'],
    sceneTags: ['cathedral', 'gothic', 'stained_glass', 'window', 'modular', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_royal', options: ['cathedral_royal', 'limestone_amber', 'obsidian_arcane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        mullionCols: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasRoseMedallion: { type: 'boolean', group: 'structure', default: true },
        hasWindowSillBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Royal Window',
            values: { colorway: 'cathedral_royal', accentColor: '', wallHeight: 3.0, mullionCols: 2, hasRoseMedallion: true, hasWindowSillBox: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Single Lancet',
            values: { colorway: 'cathedral_royal', accentColor: '', wallHeight: 2.6, mullionCols: 1, hasRoseMedallion: false, hasWindowSillBox: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Limestone Cathedral',
            values: { colorway: 'limestone_amber', accentColor: '', wallHeight: 3.4, mullionCols: 3, hasRoseMedallion: true, hasWindowSillBox: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Stained Glow',
            values: { colorway: 'cathedral_royal', accentColor: '#FF9E2C', wallHeight: 3.0, mullionCols: 2, hasRoseMedallion: true, hasWindowSillBox: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Obsidian Arcane Bay',
            values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', wallHeight: 3.2, mullionCols: 3, hasRoseMedallion: false, hasWindowSillBox: true, nightMode: false }
        }
    },
    relatedAssets: ['gothic_stone_pillar_wall', 'cathedral_arch_doorway', 'wrought_iron_wall_sconce', 'carved_stone_balustrade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_royal', 'limestone_amber', 'obsidian_arcane'], 'cathedral_royal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const mullionCols = clampInt(options.mullionCols, 1, 3, 2);
    const hasRoseMedallion = options.hasRoseMedallion !== undefined ? Boolean(options.hasRoseMedallion) : true;
    const hasWindowSillBox = options.hasWindowSillBox !== undefined ? Boolean(options.hasWindowSillBox) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, mullionCols, hasRoseMedallion, hasWindowSillBox, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cathedral_royal: {
            stone: '#7A828E',
            trim: '#565E6B',
            iron: '#2E343E',
            brass: '#D4A24C',
            glassTint: '#8FD3F4',
            glassGlow: '#4C9BFF',
            flame: '#FF9E2C',
            jewels: ['#2459C7', '#C93B4B', '#2F9A66', '#E5B43B']
        },
        limestone_amber: {
            stone: '#C6B494',
            trim: '#9A8666',
            iron: '#3A3A3E',
            brass: '#D8A648',
            glassTint: '#F4DFB0',
            glassGlow: '#FFAF45',
            flame: '#FF9E2C',
            jewels: ['#D97A2B', '#B8363B', '#2E7D6F', '#E9C45A']
        },
        obsidian_arcane: {
            stone: '#484E5A',
            trim: '#303642',
            iron: '#22262E',
            brass: '#9CA8BA',
            glassTint: '#7CE4F8',
            glassGlow: '#00E5FF',
            flame: '#00E5FF',
            jewels: ['#00A8CC', '#7B3FE4', '#D93870', '#40E0D0']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_royal;
    const flameHex = resolveHex(accentColor, pal.flame);
    const glassGlowHex = resolveHex(accentColor, pal.glassGlow);

    const winW = 1.16;
    const corniceH = 0.22;
    const sillY = 0.72;
    const winTopY = wallHeight - corniceH - 0.24;
    const winH = winTopY - sillY;
    const archH = Math.min(0.46, winH * 0.30);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.40,
        corniceH,
        sillY,
        winW,
        winHalfW: winW * 0.5,
        winTopY,
        winH,
        winCenterY: sillY + winH * 0.5,
        archH,
        archSpringY: winTopY - archH,
        sidePierW: (2.0 - winW) * 0.5,
        rRose: Math.min(0.22, archH * 0.46),
        rHub: 0.048
    });

    const smoothVal = roleProfile.smoothness || 2.55;
    const matStone = makeMat('mat_sg_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_sg_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_sg_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.32,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_sg_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlassClear = makeMat('mat_sg_glass_clear', 'glass_clear', {
        color: pal.glassTint,
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_sg_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGlassArt = makeCanvasDecal('mat_sg_glass_art', (ctx, w, h) => {
        const j = pal.jewels;
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0.0, j[0]);
        grad.addColorStop(0.45, j[1]);
        grad.addColorStop(0.78, j[2]);
        grad.addColorStop(1.0, j[0]);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        const cols = 8;
        const rows = 12;
        const cw = w / cols;
        const rh = h / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cx = (c + 0.5) * cw;
                const cy = (r + 0.5) * rh;
                ctx.fillStyle = j[(r * 3 + c * 2) % j.length];
                ctx.beginPath();
                ctx.moveTo(cx, cy - rh * 0.48);
                ctx.lineTo(cx + cw * 0.48, cy);
                ctx.lineTo(cx, cy + rh * 0.48);
                ctx.lineTo(cx - cw * 0.48, cy);
                ctx.closePath();
                ctx.fill();
                ctx.strokeStyle = '#181C22';
                ctx.lineWidth = 4;
                ctx.stroke();
            }
        }

        ctx.strokeStyle = j[3];
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#181C22';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeRect(28, 28, w - 56, h - 56);

        const cx = w * 0.5;
        const cy = h * 0.46;
        const rad = w * 0.24;
        ctx.fillStyle = j[3];
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#181C22';
        ctx.lineWidth = 7;
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.fillStyle = j[i % 2 === 0 ? 1 : 0];
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, rad * 0.84, a, a + Math.PI / 4);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF4D2';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.26, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }, {
        width: 512,
        height: 512,
        roughness: 0.16,
        metalness: 0.08,
        transparent: false,
        emissive: glassGlowHex,
        emissiveIntensity: nightMode ? 0.92 : 0.14,
        dayEmissive: glassGlowHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: glassGlowHex,
        nightEmissiveIntensity: 0.92,
        nightUseAccent: true
    });

    const matRoseArt = makeCanvasDecal('mat_sg_rose_art', (ctx, w, h) => {
        const j = pal.jewels;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.47;
        ctx.fillStyle = '#181C22';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        const petals = 12;
        for (let i = 0; i < petals; i++) {
            const a0 = (i / petals) * Math.PI * 2;
            const a1 = ((i + 1) / petals) * Math.PI * 2;
            ctx.fillStyle = j[i % j.length];
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, rMax * 0.92, a0, a1);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#181C22';
            ctx.lineWidth = 5;
            ctx.stroke();
        }
        ctx.fillStyle = j[3];
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#181C22';
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }, {
        width: 256,
        height: 256,
        roughness: 0.14,
        metalness: 0.08,
        clipCircle: true,
        emissive: glassGlowHex,
        emissiveIntensity: nightMode ? 1.05 : 0.16,
        dayEmissive: glassGlowHex,
        dayEmissiveIntensity: 0.16,
        nightEmissive: glassGlowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_royal;
        const fHex = rHex(applied.accentColor, p.flame);
        const gHex = rHex(applied.accentColor, p.glassGlow);
        if (matByName.mat_sg_stone) matByName.mat_sg_stone.color.set(p.stone);
        if (matByName.mat_sg_trim) matByName.mat_sg_trim.color.set(p.trim);
        if (matByName.mat_sg_iron) matByName.mat_sg_iron.color.set(p.iron);
        if (matByName.mat_sg_brass) matByName.mat_sg_brass.color.set(p.brass);
        if (matByName.mat_sg_glass_clear) matByName.mat_sg_glass_clear.color.set(p.glassTint);
        if (matByName.mat_sg_flame) {
            matByName.mat_sg_flame.color.set(fHex);
            setDayEmissive(matByName.mat_sg_flame, fHex, 0.30);
            setNightEmissive(matByName.mat_sg_flame, fHex, 1.55);
        }
        if (matByName.mat_sg_glass_art) {
            setDayEmissive(matByName.mat_sg_glass_art, gHex, 0.14);
            setNightEmissive(matByName.mat_sg_glass_art, gHex, 0.92);
        }
        if (matByName.mat_sg_rose_art) {
            setDayEmissive(matByName.mat_sg_rose_art, gHex, 0.16);
            setNightEmissive(matByName.mat_sg_rose_art, gHex, 1.05);
        }
    });

    // Primary 2.000m grid-locked wall shell (flat X mating faces, zero overlap)
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const pilasterH = L.winH + 0.18;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, pilasterH, L.wallD + 0.056, 0.014, 1, smoothVal));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.10, L.wallD + 0.088, 0.012, 1, smoothVal));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), pierH * 0.5, 0);
        animGroup.add(pier);

        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * (L.winHalfW + 0.072), L.sillY + L.winH * 0.5 + 0.02, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`pilaster_cap_${tag}`, capGeo, matTrim);
        cap.position.set(sgn * (L.winHalfW + 0.072), L.winTopY + 0.10, 0);
        animGroup.add(cap);
    }
    pierGeo.dispose();
    pilasterGeo.dispose();
    capGeo.dispose();

    const apron = markNamedPart(makeMesh('wall_apron', makeRoundedBox(L.winW, L.sillY, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matStone));
    apron.position.set(0, L.sillY * 0.5, 0);
    animGroup.add(apron);

    const headerH = pierH - L.winTopY;
    const header = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.winW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matStone));
    header.position.set(0, L.winTopY + headerH * 0.5, 0);
    animGroup.add(header);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const dado = markNamedPart(makeMesh('wall_dado', makeRoundedBox(L.wallW - 0.016, L.dadoH, L.wallD + 0.044, 0.012, 1, smoothVal), matTrim));
    dado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    // Cornice dentils (both front & back for top-down and back-3/4 richness, strictly inboard of +-1.0m)
    const dentilGeo = makeRoundedBox(0.14, 0.065, L.wallD + 0.11, 0.008, 1, smoothVal);
    for (let i = 0; i < 5; i++) {
        const dx = -0.76 + i * 0.38;
        const dentil = makeMesh(`cornice_dentil_${i + 1}`, dentilGeo, matTrim);
        dentil.position.set(dx, L.wallH - L.corniceH - 0.02, 0);
        animGroup.add(dentil);
    }
    dentilGeo.dispose();

    // Window sill slab & Gothic pointed-arch spandrel cheeks
    const sillSlab = markNamedPart(makeMesh('window_sill_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.26, 0.11, L.wallD + 0.10, 0.014, 1, smoothVal)), matTrim));
    sillSlab.position.set(0, L.sillY, 0);
    animGroup.add(sillSlab);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pts = [];
        const xOuter = sgn * L.winHalfW;
        const xPeak = sgn * 0.035;
        pts.push([xOuter, L.winTopY]);
        pts.push([xPeak, L.winTopY]);
        const steps = 6;
        for (let s = 1; s <= steps; s++) {
            const t = s / steps;
            const ang = t * Math.PI * 0.5;
            const px = xPeak + (xOuter - xPeak) * Math.sin(ang);
            const py = L.archSpringY + L.archH * Math.cos(ang);
            pts.push([px, py]);
        }
        if (sgn < 0) pts.reverse();
        const spandrelGeo = makeBeveledExtrude(pts, L.wallD - 0.036, 0.010, { axis: 'z', cornerRadius: 0.008 });
        const spandrel = markNamedPart(makeMesh(`window_arch_spandrel_${tag}`, spandrelGeo, matTrim));
        animGroup.add(spandrel);
        spandrelGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, L.archH * 1.12, L.wallD + 0.088, 0.010, 1, smoothVal));
        const hood = makeMesh(`window_hoodmold_${tag}`, hoodGeo, matTrim);
        hood.position.set(sgn * (L.winHalfW * 0.56), L.archSpringY + L.archH * 0.58, 0);
        hood.rotation.z = sgn * 0.58;
        animGroup.add(hood);
        hoodGeo.dispose();
    }

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.11, 0.13], [0.11, 0.13], [0.075, -0.13], [-0.075, -0.13]], L.wallD + 0.10, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    const keystone = markNamedPart(makeMesh('window_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.winTopY + 0.04, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // Stained glass backing slab + dual-sided high-res stained glass decals + protective clear glaze
    const glassCore = markNamedPart(makeMesh('glass_core_slab', makeRoundedBox(L.winW - 0.02, L.winH - 0.02, 0.024, 0.004, 1, 2.4), matIron));
    glassCore.position.set(0, L.winCenterY, 0);
    animGroup.add(glassCore);

    mountSurfaceDecal('glass_decal_front', glassCore, matGlassArt, [L.winW - 0.05, L.winH - 0.05], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });
    mountSurfaceDecal('glass_decal_back', glassCore, matGlassArt, [L.winW - 0.05, L.winH - 0.05], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const glazeGeo = makeRoundedBox(L.winW - 0.03, L.winH - 0.03, 0.004, 0.002, 1, 2.2);
    for (const [tag, gz] of [['front', 0.023], ['back', -0.023]]) {
        const glaze = makeMesh(`glass_glaze_${tag}`, glazeGeo, matGlassClear, false);
        glaze.position.set(0, L.winCenterY, gz);
        animGroup.add(glaze);
    }
    glazeGeo.dispose();

    // 3D wrought-iron vertical mullions & stepped horizontal transoms (zero coplanar crossing)
    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.winH - 0.03, 0.076, 0.008, 1, 2.6));
    for (let i = 1; i <= mullionCols; i++) {
        const mx = -L.winHalfW + (L.winW * i) / (mullionCols + 1);
        const mullion = markNamedPart(makeMesh(`window_mullion_${i}`, mullionGeo, matIron));
        mullion.position.set(mx, L.winCenterY, 0);
        animGroup.add(mullion);
    }
    mullionGeo.dispose();

    const transomGeo = makeRoundedBox(L.winW - 0.03, 0.036, 0.060, 0.007, 1, 2.6);
    for (const [ti, frac] of [[1, 0.32], [2, 0.65]]) {
        const transom = makeMesh(`window_transom_${ti}`, transomGeo, matIron);
        transom.position.set(0, L.sillY + L.winH * frac, 0);
        animGroup.add(transom);
    }
    transomGeo.dispose();

    // Optional Gothic Rose Medallion tracery
    if (hasRoseMedallion) {
        const roseY = L.winTopY - L.archH * 0.56;
        const roseRingGeo = new THREE.TorusGeometry(L.rRose, 0.036, 8, 24);
        const roseRing = markNamedPart(makeMesh('rose_outer_ring', roseRingGeo, matIron));
        roseRing.position.set(0, roseY, 0);
        animGroup.add(roseRing);
        roseRingGeo.dispose();

        const roseDiscGeo = new THREE.CylinderGeometry(L.rRose * 0.90, L.rRose * 0.90, 0.056, 20);
        roseDiscGeo.rotateX(Math.PI * 0.5);
        const roseDisc = makeMesh('rose_medallion_disc', roseDiscGeo, matIron);
        roseDisc.position.set(0, roseY, 0);
        animGroup.add(roseDisc);
        roseDiscGeo.dispose();

        const dRose = L.rRose * 1.62;
        mountSurfaceDecal('rose_decal_front', roseDisc, matRoseArt, [dRose, dRose], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });
        mountSurfaceDecal('rose_decal_back', roseDisc, matRoseArt, [dRose, dRose], {
            face: '-z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });

        const spokeGeo = makeRoundedBox(0.022, L.rRose * 1.88, 0.072, 0.004, 1, 2.4);
        for (let s = 0; s < 3; s++) {
            const spoke = makeMesh(`rose_spoke_${s + 1}`, spokeGeo, matBrass);
            spoke.position.set(0, roseY, 0);
            spoke.rotation.z = (s * Math.PI) / 3;
            animGroup.add(spoke);
        }
        spokeGeo.dispose();

        const hubGeo = new THREE.CylinderGeometry(L.rHub, L.rHub, 0.086, 12);
        hubGeo.rotateX(Math.PI * 0.5);
        const roseHub = makeMesh('rose_center_hub', hubGeo, matBrass);
        roseHub.position.set(0, roseY, 0);
        animGroup.add(roseHub);
        hubGeo.dispose();
    }

    // Optional carved sill corbels, iron sill rail & twin brass candle sconces
    if (hasWindowSillBox) {
        const ledgeZ = L.wallD * 0.5 + 0.08;
        const sillExt = markNamedPart(makeMesh('sill_ledge_ext', bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.14, 0.072, 0.14, 0.012, 1, smoothVal)), matTrim));
        sillExt.position.set(0, L.sillY - 0.016, ledgeZ);
        animGroup.add(sillExt);

        const railBar = makeMesh('sill_railing_bar', makeRoundedBox(L.winW + 0.04, 0.024, 0.024, 0.005, 1, 2.6), matIron);
        railBar.position.set(0, L.sillY + 0.125, ledgeZ + 0.032);
        animGroup.add(railBar);

        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.06, 0.08], [0.06, 0.08], [0.04, -0.10], [-0.04, -0.10]], 0.13, 0.010, { axis: 'z', cornerRadius: 0.008 }));
        const postGeo = makeRoundedBox(0.024, 0.14, 0.024, 0.005, 1, 2.5);
        const candleHolderGeo = new THREE.CylinderGeometry(0.042, 0.052, 0.042, 10);
        const candleWaxGeo = new THREE.CylinderGeometry(0.022, 0.024, 0.09, 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const corbel = makeMesh(`sill_corbel_${tag}`, corbelGeo, matTrim);
            corbel.position.set(sgn * 0.46, L.sillY - 0.12, ledgeZ - 0.01);
            animGroup.add(corbel);

            const post = makeMesh(`sill_rail_post_${tag}`, postGeo, matIron);
            post.position.set(sgn * (L.winHalfW - 0.02), L.sillY + 0.06, ledgeZ + 0.032);
            animGroup.add(post);

            const holder = makeMesh(`sill_candle_holder_${tag}`, candleHolderGeo, matBrass);
            holder.position.set(sgn * 0.44, L.sillY + 0.035, ledgeZ);
            animGroup.add(holder);

            const wax = makeMesh(`sill_candle_wax_${tag}`, candleWaxGeo, matStone);
            wax.position.set(sgn * 0.44, L.sillY + 0.092, ledgeZ);
            animGroup.add(wax);

            const flame = makeMesh(`sill_candle_flame_${tag}`, flameGeo, matFlame, false);
            flame.position.set(sgn * 0.44, L.sillY + 0.16, ledgeZ);
            animGroup.add(flame);
        }
        corbelGeo.dispose();
        postGeo.dispose();
        candleHolderGeo.dispose();
        candleWaxGeo.dispose();
        flameGeo.dispose();
    }

    // Subtle protruding ashlar stones on both +Z and -Z faces (inboard of x = +-0.85m)
    const ashlarOffsets = [
        [-0.80, 1.12, 0.175],
        [0.78, 1.62, 0.175],
        [-0.79, 2.08, -0.175],
        [0.80, 0.94, -0.175]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.024, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarOffsets.length; i++) {
        const a = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        a.position.set(ashlarOffsets[i][0], ashlarOffsets[i][1], ashlarOffsets[i][2]);
        animGroup.add(a);
    }
    ashlarGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + 0.055, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_stained_glass_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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