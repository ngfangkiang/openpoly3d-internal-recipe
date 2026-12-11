// Asset: modular_gothic_crypt_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked Gothic pointed-arch crypt passage with twin articulated wrought-iron gates & wall braziers.
// Continuous world-height AO, 4-view architectural relief, hollow walk-through colliders, zero inter-tile Z-fighting.

export const meta = {
    id: 'modular_gothic_crypt_arch',
    name: 'Modular Gothic Crypt Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['dungeon', 'gothic', 'crypt', 'arch', 'modular', 'gate', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'catacomb_slate', options: ['catacomb_slate', 'weathered_limestone', 'obsidian_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archSpan: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.24, step: 0.04 },
        hasWallBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Catacomb Crypt Arch',
            values: { colorway: 'catacomb_slate', accentColor: '', wallHeight: 3.0, archSpan: 1.12, hasWallBraziers: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Passage',
            values: { colorway: 'catacomb_slate', accentColor: '', wallHeight: 2.6, archSpan: 0.96, hasWallBraziers: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Limestone Vault',
            values: { colorway: 'weathered_limestone', accentColor: '', wallHeight: 3.4, archSpan: 1.24, hasWallBraziers: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Vigil Lit Crypt',
            values: { colorway: 'catacomb_slate', accentColor: '#FF9E2C', wallHeight: 3.0, archSpan: 1.08, hasWallBraziers: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Obsidian Sanctum Arch',
            values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', wallHeight: 3.2, archSpan: 1.16, hasWallBraziers: false, openAmount: 0.4, nightMode: false }
        }
    },
    relatedAssets: ['modular_gothic_crypt_wall', 'modular_gothic_crypt_pillar', 'crypt_stone_sarcophagus', 'wrought_iron_crypt_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['catacomb_slate', 'weathered_limestone', 'obsidian_crypt'], 'catacomb_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archSpan = clamp(options.archSpan, 0.96, 1.24, 1.12);
    const hasWallBraziers = options.hasWallBraziers !== undefined ? Boolean(options.hasWallBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archSpan, hasWallBraziers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        catacomb_slate: { stone: '#68717E', trim: '#4A515E', darkStone: '#3B414C', iron: '#2F353F', brass: '#C89B4B', flame: '#FF9E2C' },
        weathered_limestone: { stone: '#A99C86', trim: '#7D7260', darkStone: '#5B5346', iron: '#363A42', brass: '#D4A24C', flame: '#FF9E2C' },
        obsidian_crypt: { stone: '#454B57', trim: '#2E333D', darkStone: '#232730', iron: '#3A414A', brass: '#9AA8B8', flame: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.catacomb_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const springY = +(wallHeight * 0.52).toFixed(3);
    const archRise = +(archSpan * 0.54).toFixed(3);
    const corniceH = 0.24;
    const apexY = Math.min(wallHeight - corniceH - 0.24, +(springY + archRise).toFixed(3));

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.46,
        corniceH,
        archW: archSpan,
        archHalfW: archSpan * 0.5,
        springY,
        apexY,
        sidePierW: (2.0 - archSpan) * 0.5,
        bodyTopY: wallHeight - corniceH,
        moldW: 0.115,
        hasWallBraziers
    });

    const matStone = makeMat('mat_crypt_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_crypt_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matDarkStone = makeMat('mat_crypt_recess', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.91,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_crypt_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_crypt_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matFlame = makeMat('mat_crypt_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crypt_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#2B303A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#C89B4B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E6C27A';
        ctx.lineWidth = w * 0.03;
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rOuter * 0.36, cy + Math.sin(a) * rOuter * 0.36, rOuter * 0.24, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = '#C89B4B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.28);
        ctx.lineTo(cx + rOuter * 0.18, cy);
        ctx.lineTo(cx, cy + rOuter * 0.28);
        ctx.lineTo(cx - rOuter * 0.18, cy);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.catacomb_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_crypt_stone) matByName.mat_crypt_stone.color.set(p.stone);
        if (matByName.mat_crypt_trim) matByName.mat_crypt_trim.color.set(p.trim);
        if (matByName.mat_crypt_recess) matByName.mat_crypt_recess.color.set(p.darkStone);
        if (matByName.mat_crypt_iron) matByName.mat_crypt_iron.color.set(p.iron);
        if (matByName.mat_crypt_brass) matByName.mat_crypt_brass.color.set(p.brass);
        if (matByName.mat_crypt_flame) {
            matByName.mat_crypt_flame.color.set(f);
            setDayEmissive(matByName.mat_crypt_flame, f, 0.32);
            setNightEmissive(matByName.mat_crypt_flame, f, 1.65);
        }
    });

    // Helper: evaluate Gothic pointed-arch curve at x in [-halfW, +halfW]
    const evalArchY = (xAbs, halfW, sY, aY) => {
        const u = Math.min(1, Math.max(0, xAbs / halfW));
        const rise = aY - sY;
        return sY + rise * Math.pow(1 - Math.pow(u, 1.55), 0.72);
    };

    // 1. Primary Monolith: Continuous 2.000m wall with hollow Gothic pointed-arch passage
    const archSteps = 10;
    const wallPts = [
        [-1.0, 0],
        [-L.archHalfW, 0],
        [-L.archHalfW, L.springY]
    ];
    for (let i = 1; i < archSteps; i++) {
        const t = i / archSteps;
        const x = -L.archHalfW * (1 - t);
        wallPts.push([x, evalArchY(Math.abs(x), L.archHalfW, L.springY, L.apexY)]);
    }
    wallPts.push([0, L.apexY]);
    for (let i = 1; i < archSteps; i++) {
        const t = i / archSteps;
        const x = L.archHalfW * t;
        wallPts.push([x, evalArchY(Math.abs(x), L.archHalfW, L.springY, L.apexY)]);
    }
    wallPts.push(
        [L.archHalfW, L.springY],
        [L.archHalfW, 0],
        [1.0, 0],
        [1.0, L.bodyTopY],
        [-1.0, L.bodyTopY]
    );

    const wallGeo = makeBeveledExtrude(wallPts, L.wallD, 0, { axis: 'z', bevelDepth: 0 });
    const wallMesh = markNamedPart(makeMesh('crypt_arch_wall', wallGeo, matStone));
    wallMesh.position.set(0, 0, 0);
    animGroup.add(wallMesh);
    wallGeo.dispose();

    // 2. Gothic Pointed Archivolt Molding (protrudes cleanly front & back)
    const moldPts = [];
    const outerHalfW = L.archHalfW + L.moldW;
    const outerApexY = L.apexY + L.moldW * 1.18;
    for (let i = 0; i <= archSteps; i++) {
        const t = i / archSteps;
        const x = -outerHalfW * (1 - t);
        moldPts.push([x, evalArchY(Math.abs(x), outerHalfW, L.springY, outerApexY)]);
    }
    for (let i = 1; i <= archSteps; i++) {
        const t = i / archSteps;
        const x = outerHalfW * t;
        moldPts.push([x, evalArchY(Math.abs(x), outerHalfW, L.springY, outerApexY)]);
    }
    for (let i = archSteps; i >= 0; i--) {
        const t = i / archSteps;
        const x = L.archHalfW * t;
        moldPts.push([x, evalArchY(Math.abs(x), L.archHalfW, L.springY, L.apexY)]);
    }
    for (let i = 1; i <= archSteps; i++) {
        const t = i / archSteps;
        const x = -L.archHalfW * t;
        moldPts.push([x, evalArchY(Math.abs(x), L.archHalfW, L.springY, L.apexY)]);
    }

    const archivoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(moldPts, L.wallD + 0.056, 0.012, { axis: 'z', bevelSegments: 2 }));
    const archivolt = markNamedPart(makeMesh('arch_archivolt_molding', archivoltGeo, matTrim));
    animGroup.add(archivolt);
    archivoltGeo.dispose();

    // Sculpted Gothic Keystone + Crest Medallion
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.105, 0.145], [0.105, 0.145], [0.068, -0.115], [0, -0.155], [-0.068, -0.115]],
        L.wallD + 0.092, 0.012, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.apexY + 0.095, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_crest_front', keystone, matCrestDecal, [0.135, 0.135], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.015]
    });
    mountSurfaceDecal('keystone_crest_back', keystone, matCrestDecal, [0.135, 0.135], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.015]
    });

    // 3. 3-Tier Dado Base, Engaged Gothic Colonnettes & Blind Lancet Niches (strictly |x| <= 0.992m)
    const dadoW = L.sidePierW - 0.018;
    const dadoGeo = makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.048, 0.012, 2, 2.5);
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(dadoW + 0.006, 0.062, L.wallD + 0.072, 0.012, 2, 2.5));

    const colShaftH = L.springY - L.dadoH - 0.18;
    const colBaseGeo = makeLatheProfile([
        [0, 0], [0.072, 0], [0.072, 0.036], [0.058, 0.062], [0.046, 0.085], [0, 0.085]
    ], 12);
    const colShaftGeo = makeLatheProfile([
        [0, 0], [0.044, 0], [0.042, colShaftH * 0.5], [0.040, colShaftH], [0, colShaftH]
    ], 12);
    const colCapGeo = makeLatheProfile([
        [0, 0], [0.042, 0], [0.056, 0.042], [0.076, 0.078], [0.082, 0.105], [0, 0.105]
    ], 12);

    const nicheW = Math.min(0.22, L.sidePierW - 0.16);
    const nicheH = Math.min(0.76, L.springY - L.dadoH - 0.24);
    const nicheGeo = makeRecessedPanel(nicheW, nicheH, 0.048, 0.036, 0.032, 0.008);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierCx = sgn * (L.archHalfW + dadoW * 0.5 + 0.004);

        const dado = markNamedPart(makeMesh(`pier_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(pierCx, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`pier_dado_cap_${tag}`, dadoCapGeo, matTrim);
        dadoCap.position.set(pierCx, L.dadoH + 0.028, 0);
        animGroup.add(dadoCap);

        // Front & Back engaged gothic colonnettes flanking the archway
        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const colX = sgn * (L.archHalfW + 0.056);
            const colZ = zSgn * (L.wallD * 0.5 + 0.012);

            const cBase = makeMesh(`colonnette_base_${tag}_${zTag}`, colBaseGeo, matTrim);
            cBase.position.set(colX, L.dadoH + 0.045, colZ);
            const cShaft = makeMesh(`colonnette_shaft_${tag}_${zTag}`, colShaftGeo, matStone);
            cShaft.position.set(colX, L.dadoH + 0.125, colZ);
            const cCap = makeMesh(`colonnette_cap_${tag}_${zTag}`, colCapGeo, matTrim);
            cCap.position.set(colX, L.springY - 0.095, colZ);
            animGroup.add(cBase, cShaft, cCap);

            // Recessed blind gothic niche on pier face (front & back)
            if (nicheW >= 0.14 && nicheH >= 0.36) {
                const nicheX = sgn * Math.min(0.84, L.archHalfW + L.sidePierW * 0.56);
                const niche = makeMesh(`pier_niche_${tag}_${zTag}`, nicheGeo, matDarkStone);
                niche.position.set(nicheX, L.dadoH + 0.14 + nicheH * 0.5, zSgn * (L.wallD * 0.5 + 0.014));
                if (zSgn < 0) niche.rotation.y = Math.PI;
                animGroup.add(niche);
            }
        }
    }
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    colBaseGeo.dispose();
    colShaftGeo.dispose();
    colCapGeo.dispose();
    nicheGeo.dispose();

    // 4. Cornice, Dentil Course & Top-Down Gothic Iron Cresting (flush mating at x = ±1.000m)
    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Top-down coping cap (inset to |x| <= 0.992m)
    const coping = makeMesh(
        'wall_top_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(1.984, 0.048, L.wallD + 0.024, 0.012, 2, 2.5)),
        matStone
    );
    coping.position.set(0, L.wallH + 0.018, 0);
    animGroup.add(coping);

    // Dentil blocks under cornice (front & back, strictly inside |x| <= 0.90m)
    const dentilGeo = makeRoundedBox(0.085, 0.072, 0.044, 0.008, 1, 2.5);
    for (let i = 0; i < 7; i++) {
        const dx = -0.84 + i * 0.28;
        for (const zSgn of [1, -1]) {
            const dentil = makeMesh(`cornice_dentil_${i + 1}_${zSgn > 0 ? 'f' : 'b'}`, dentilGeo, matTrim);
            dentil.position.set(dx, L.bodyTopY - 0.048, zSgn * (L.wallD * 0.5 + 0.016));
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    // Top-down wrought-iron gothic cresting rail & 5 finials
    const crestBar = makeMesh('top_cresting_bar', makeRoundedBox(1.84, 0.024, 0.024, 0.006, 1, 2.5), matIron);
    crestBar.position.set(0, L.wallH + 0.052, 0);
    animGroup.add(crestBar);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.026, 0], [0.018, 0.035], [0.028, 0.068], [0.008, 0.125], [0, 0.145]
    ], 8);
    for (let i = 0; i < 5; i++) {
        const fx = -0.80 + i * 0.40;
        const finial = makeMesh(`top_crest_finial_${i + 1}`, finialGeo, matIron);
        finial.position.set(fx, L.wallH + 0.040, 0);
        animGroup.add(finial);
    }
    finialGeo.dispose();

    // 5. Anti-Tiling Chiseled Ashlar Relief & Iron Spandrel Star Anchors
    const ashlarSpecs = [
        [-0.82, L.dadoH + 0.22, 1], [0.80, L.springY - 0.24, 1],
        [-0.78, L.bodyTopY - 0.26, 1], [0.76, L.bodyTopY - 0.30, -1],
        [-0.80, L.springY - 0.18, -1], [0.82, L.dadoH + 0.28, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.21, 0.12, 0.024, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ax, ay, az * (L.wallD * 0.5 + 0.006));
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    const tiePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0.068], [0.022, 0.022], [0.068, 0], [0.022, -0.022], [0, -0.068], [-0.022, -0.022], [-0.068, 0], [-0.022, 0.022]],
        0.024, 0.004, { axis: 'z' }
    ));
    for (const sgn of [-1, 1]) {
        const spandrelX = sgn * Math.min(0.84, L.archHalfW + 0.20);
        const spandrelY = Math.min(L.bodyTopY - 0.22, L.apexY - 0.06);
        for (const zSgn of [1, -1]) {
            const star = makeMesh(`spandrel_tie_${sgn > 0 ? 'l' : 'r'}_${zSgn > 0 ? 'f' : 'b'}`, tiePlateGeo, matIron);
            star.position.set(spandrelX, spandrelY, zSgn * (L.wallD * 0.5 + 0.006));
            animGroup.add(star);
        }
    }
    tiePlateGeo.dispose();

    // 6. Twin Articulated Wrought-Iron Gothic Gates (hinge_mechanism)
    const leafW = L.archHalfW - 0.042;
    const picketSpearGeo = makeLatheProfile([
        [0, 0], [0.016, 0], [0.010, 0.024], [0.022, 0.052], [0.006, 0.115], [0, 0.135]
    ], 8);
    const ringGeo = new THREE.TorusGeometry(0.052, 0.010, 6, 14);
    const dropPullGeo = new THREE.TorusGeometry(0.042, 0.009, 6, 12);

    const buildGateLeaf = (side) => {
        const isLeft = side === 'l';
        const hingeX = isLeft ? (-L.archHalfW + 0.032) : (L.archHalfW - 0.032);
        const dir = isLeft ? 1 : -1;
        const limits = isLeft ? { y: [-105, 0] } : { y: [0, 105] };
        const openRad = isLeft ? (-openAmount * 1.48) : (openAmount * 1.48);

        const pivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, 0, 0], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: limits,
            defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `door_${side}_open_offset`, { rot: [0, openRad, 0] });

        const outerStileH = L.springY - 0.04;
        const innerStileH = L.apexY - 0.14;
        const botClearY = 0.04;

        // Hinge stile & meeting stile
        const stileOuter = markNamedPart(makeMesh(`gate_stile_outer_${side}`, makeRoundedBox(0.036, outerStileH - botClearY, 0.038, 0.006, 1, 2.6), matIron));
        stileOuter.position.set(dir * 0.018, botClearY + (outerStileH - botClearY) * 0.5, 0);
        off.add(stileOuter);

        const stileInner = makeMesh(`gate_stile_inner_${side}`, makeRoundedBox(0.034, innerStileH - botClearY, 0.038, 0.006, 1, 2.6), matIron);
        stileInner.position.set(dir * (leafW - 0.017), botClearY + (innerStileH - botClearY) * 0.5, 0);
        off.add(stileInner);

        // 3 Horizontal rails (slightly thicker in Z than pickets for zero crossing Z-fighting)
        const railYs = [0.14, 0.88, L.springY - 0.14];
        for (let ri = 0; ri < railYs.length; ri++) {
            const rail = makeMesh(`gate_rail_${side}_${ri + 1}`, makeRoundedBox(leafW - 0.024, 0.036, 0.044, 0.006, 1, 2.6), matIron);
            rail.position.set(dir * (leafW * 0.5), railYs[ri], 0);
            off.add(rail);
        }

        // Bottom solid iron kick panel
        const kickPanel = makeMesh(`gate_kick_${side}`, makeRoundedBox(leafW - 0.056, 0.24, 0.018, 0.004, 1, 2.5), matIron);
        kickPanel.position.set(dir * (leafW * 0.5), 0.26, 0);
        off.add(kickPanel);

        // 4 Forged iron pickets + gothic spear tips contoured under the pointed arch
        const picketCount = 4;
        for (let pi = 0; pi < picketCount; pi++) {
            const frac = (pi + 1) / (picketCount + 1);
            const pxLocal = dir * (leafW * frac);
            const worldAbsX = Math.abs(hingeX + pxLocal);
            const archCeilingY = evalArchY(worldAbsX, L.archHalfW, L.springY, L.apexY);
            const topY = Math.max(L.springY - 0.06, archCeilingY - 0.18);
            const pLen = topY - 0.14;

            const picket = makeMesh(`gate_picket_${side}_${pi + 1}`, makeRoundedBox(0.018, pLen, 0.018, 0.004, 1, 2.5), matIron);
            picket.position.set(pxLocal, 0.14 + pLen * 0.5, 0);
            off.add(picket);

            const spear = makeMesh(`gate_spear_${side}_${pi + 1}`, picketSpearGeo, matBrass);
            spear.position.set(pxLocal, topY - 0.01, 0);
            off.add(spear);
        }

        // Gothic iron scrollwork rings between upper rails
        for (let si = 0; si < 2; si++) {
            const rx = dir * (leafW * (0.32 + si * 0.36));
            const ring = makeMesh(`gate_scroll_${side}_${si + 1}`, ringGeo, matIron);
            ring.position.set(rx, L.springY - 0.24, 0);
            off.add(ring);
        }

        // Brass lock escutcheon + drop-ring handle on meeting stile (front & back)
        const lockPlate = makeMesh(`gate_lockplate_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.14, 0.052, 0.006, 1, 2.6)), matBrass);
        lockPlate.position.set(dir * (leafW - 0.044), 0.96, 0);
        off.add(lockPlate);

        for (const zSgn of [1, -1]) {
            const pull = makeMesh(`gate_ring_${side}_${zSgn > 0 ? 'f' : 'b'}`, dropPullGeo, matBrass);
            pull.position.set(dir * (leafW - 0.048), 0.92, zSgn * 0.034);
            off.add(pull);
        }

        // Hinge knuckle straps bridging stile to stone jamb
        for (const [hi, hy] of [[1, 0.34], [2, L.springY - 0.22]]) {
            const knuckle = makeMesh(`gate_hinge_${side}_${hi}`, makeRoundedBox(0.068, 0.056, 0.054, 0.008, 1, 2.5), matBrass);
            knuckle.position.set(0, hy, 0);
            off.add(knuckle);
        }
    };

    buildGateLeaf('l');
    buildGateLeaf('r');
    picketSpearGeo.dispose();
    ringGeo.dispose();
    dropPullGeo.dispose();

    // 7. Optional Gothic Wrought-Iron Wall Braziers (front & back)
    if (L.hasWallBraziers) {
        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.20, 0.026, 0.008, 1, 2.5));
        const cupGeo = makeLatheProfile([
            [0, 0], [0.022, 0], [0.036, 0.032], [0.076, 0.088], [0.088, 0.118],
            [0.064, 0.118], [0.048, 0.072], [0, 0.065]
        ], 10);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * Math.min(0.84, L.archHalfW + L.sidePierW * 0.52);
            const by = L.springY + 0.10;

            for (const zSgn of [1, -1]) {
                const zTag = zSgn > 0 ? 'f' : 'b';
                const zBase = zSgn * (L.wallD * 0.5);

                const plate = markNamedPart(makeMesh(`brazier_plate_${tag}_${zTag}`, backplateGeo, matIron));
                plate.position.set(bx, by, zBase + zSgn * 0.006);
                animGroup.add(plate);

                const armGeo = makeTaperedTube([
                    [bx, by - 0.05, zBase],
                    [bx, by - 0.03, zBase + zSgn * 0.09],
                    [bx, by + 0.04, zBase + zSgn * 0.145]
                ], [0.016, 0.014, 0.012], 8, 6);
                const arm = makeMesh(`brazier_arm_${tag}_${zTag}`, armGeo, matIron);
                animGroup.add(arm);
                armGeo.dispose();

                const cup = makeMesh(`brazier_cup_${tag}_${zTag}`, cupGeo, matIron);
                cup.position.set(bx, by + 0.032, zBase + zSgn * 0.145);
                animGroup.add(cup);

                const flame = makeMesh(`brazier_flame_${tag}_${zTag}`, flameGeo, matFlame, false);
                flame.position.set(bx, by + 0.165, zBase + zSgn * 0.145);
                flame.scale.set(0.85, 1.35, 0.85);
                animGroup.add(flame);
            }
        }
        backplateGeo.dispose();
        cupGeo.dispose();
        flameGeo.dispose();
    }

    // 8. Standard Modular Sockets & Hollow Walk-Through Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l',
        type: 'box',
        parentNode: animGroup,
        center: [L.archHalfW + L.sidePierW * 0.5, L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.55],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r',
        type: 'box',
        parentNode: animGroup,
        center: [-(L.archHalfW + L.sidePierW * 0.5), L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.55],
        layer: 'architecture'
    });
    const headerColH = Math.max(0.24, L.wallH - L.apexY);
    addCollider({
        name: 'col_arch_header',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.apexY + headerColH * 0.5, 0],
        halfExtents: [L.archHalfW, headerColH * 0.5, L.wallD * 0.55],
        layer: 'architecture'
    });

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