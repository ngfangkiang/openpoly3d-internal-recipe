// Asset: gothic_window_frame | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2m gothic pointed-arch window bay with stone tracery, leaded stained glass, and twin hinged shutters.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Grid: 2.0m locked | AO: shared world-height gradient.

export const meta = {
    id: 'gothic_window_frame',
    name: 'Gothic Window Frame',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutters', 'stained_glass_window', 'tiling_wall'],
    sceneTags: ['gothic', 'window', 'frame', 'arch', 'cathedral', 'modular', 'medieval', 'stained_glass'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'obsidian_abbey', 'weathered_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        traceryStyle: { type: 'select', group: 'structure', default: 'rose_lancet', options: ['rose_lancet', 'trefoil_simple', 'iron_grille'] },
        hasWallLanterns: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Rose Window',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 3.0, traceryStyle: 'rose_lancet', hasWallLanterns: true, openAmount: 0.75, nightMode: false }
        },
        compact_min: {
            label: 'Low Parish Lancet',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 2.6, traceryStyle: 'trefoil_simple', hasWallLanterns: false, openAmount: 1.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Abbey Rose Bay',
            values: { colorway: 'obsidian_abbey', accentColor: '', wallHeight: 3.4, traceryStyle: 'rose_lancet', hasWallLanterns: true, openAmount: 0.5, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Abbey Night',
            values: { colorway: 'obsidian_abbey', accentColor: '#FF9E2C', wallHeight: 3.0, traceryStyle: 'trefoil_simple', hasWallLanterns: true, openAmount: 0.75, nightMode: true }
        },
        alt_silhouette: {
            label: 'Fortified Keep Grille',
            values: { colorway: 'weathered_sandstone', accentColor: '#3B82F6', wallHeight: 3.2, traceryStyle: 'iron_grille', hasWallLanterns: false, openAmount: 0.25, nightMode: false }
        }
    },
    relatedAssets: ['gothic_arched_doorway', 'gothic_buttress_pillar', 'gothic_stone_balustrade', 'gothic_iron_wall_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'obsidian_abbey', 'weathered_sandstone'], 'cathedral_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const traceryStyle = pick(options.traceryStyle, ['rose_lancet', 'trefoil_simple', 'iron_grille'], 'rose_lancet');
    const hasWallLanterns = options.hasWallLanterns !== undefined ? Boolean(options.hasWallLanterns) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, traceryStyle, hasWallLanterns, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cathedral_limestone: {
            stone: '#9A968D',
            trim: '#6E6B64',
            wood: '#5E3D24',
            iron: '#343A44',
            brass: '#D4A24C',
            glass: '#6FA9D8',
            accent: '#E08A3C'
        },
        obsidian_abbey: {
            stone: '#4D5460',
            trim: '#353B45',
            wood: '#462D1D',
            iron: '#262B33',
            brass: '#C99642',
            glass: '#7B6AD6',
            accent: '#FF9E2C'
        },
        weathered_sandstone: {
            stone: '#B89E78',
            trim: '#877153',
            wood: '#6B4628',
            iron: '#3A3E46',
            brass: '#D1A04B',
            glass: '#5FA8B8',
            accent: '#3B82F6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.20,
        winW: 1.12,
        sillY: 0.86,
        springY: wallHeight - 0.96,
        archPeakY: wallHeight - 0.36,
        sillH: 0.10,
        shutterThick: 0.044,
        maxOpenRad: 2.18
    });

    const sidePierW = (L.wallW - L.winW) * 0.5;
    const corniceBotY = L.wallH - L.corniceH;
    const archRise = L.archPeakY - L.springY;
    const winHalfW = L.winW * 0.5;
    const smoothVal = roleProfile.smoothness || 2.4;

    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_gothic_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_gothic_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03
    });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_gothic_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.56,
        depthWrite: false
    });
    const matStainedCore = makeMat('mat_stained_core', 'emissive_core', {
        color: accentHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: accentHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_apron_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.brass,
            accentColor: accentHex,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.72, metalness: 0.12, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
        const acc = rHex(applied.accentColor, p.accent);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
        if (matByName.mat_gothic_wood) matByName.mat_gothic_wood.color.set(p.wood);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_gothic_glass) matByName.mat_gothic_glass.color.set(p.glass);
        if (matByName.mat_stained_core) {
            matByName.mat_stained_core.color.set(acc);
            setDayEmissive(matByName.mat_stained_core, acc, 0.14);
            setNightEmissive(matByName.mat_stained_core, acc, 1.35);
        }
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(acc);
            setDayEmissive(matByName.mat_lantern_glow, acc, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, acc, 1.65);
        }
    });

    const evalPointedArchY = (xAbs, halfW, rise) => {
        const t = Math.max(0, Math.min(1, xAbs / halfW));
        return Math.pow(1 - t * t, 0.72) * rise;
    };

    const pierGeo = makeRoundedBox(sidePierW, corniceBotY, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, corniceBotY * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, makeRoundedBox(sidePierW - 0.010, L.dadoH, L.wallD + 0.042, 0.012, 1, 2.5), matTrim);
        dado.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5 - 0.004), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const buttress = makeMesh(`wall_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11, corniceBotY - L.dadoH - 0.04, L.wallD + 0.048, 0.012, 1, 2.5)), matTrim);
        buttress.position.set(sgn * (winHalfW + 0.065), L.dadoH + (corniceBotY - L.dadoH - 0.04) * 0.5, 0);
        animGroup.add(buttress);
    }
    pierGeo.dispose();

    const apron = markNamedPart(makeMesh('wall_apron', makeRoundedBox(L.winW, L.sillY, L.wallD - 0.012, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matStone));
    apron.position.set(0, L.sillY * 0.5, 0);
    animGroup.add(apron);

    const apronDado = makeMesh('wall_dado_center', makeRoundedBox(L.winW - 0.016, L.dadoH - 0.012, L.wallD + 0.028, 0.010, 1, 2.5), matTrim);
    apronDado.position.set(0, (L.dadoH - 0.012) * 0.5, 0);
    animGroup.add(apronDado);

    const apronPanelFront = makeMesh('apron_recess_front', makeRecessedPanel(L.winW - 0.24, 0.28, 0.036, 0.045, 0.022, 0.008), matTrim);
    apronPanelFront.position.set(0, L.dadoH + 0.17, L.wallD * 0.5 + 0.012);
    animGroup.add(apronPanelFront);

    mountSurfaceDecal('apron_heraldry_decal', apronPanelFront, matCrestDecal, [0.22, 0.22], {
        face: '+z',
        surfaceOffset: 0.0045,
        insideRecess: true,
        recessDepth: 0.022
    });

    const apronPanelBack = makeMesh('apron_recess_back', makeRecessedPanel(L.winW - 0.24, 0.28, 0.036, 0.045, 0.022, 0.008, { upAxis: '-z' }), matTrim);
    apronPanelBack.position.set(0, L.dadoH + 0.17, -(L.wallD * 0.5 + 0.012));
    animGroup.add(apronPanelBack);

    const spandrelPts = [
        [-winHalfW, L.springY],
        [-winHalfW, corniceBotY],
        [winHalfW, corniceBotY],
        [winHalfW, L.springY]
    ];
    const archSamples = 12;
    for (let i = 1; i < archSamples; i++) {
        const u = i / archSamples;
        const xVal = winHalfW * (1 - 2 * u);
        spandrelPts.push([xVal, L.springY + evalPointedArchY(Math.abs(xVal), winHalfW, archRise)]);
    }
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.012, 0.008, { axis: 'z', bevelSegments: 1 });
    const spandrel = markNamedPart(makeMesh('wall_arch_spandrel', spandrelGeo, matStone));
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.072, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const copingCap = makeMesh('wall_coping_cap', makeRoundedBox(L.wallW - 0.012, 0.042, L.wallD + 0.096, 0.010, 1, 2.5), matStone);
    copingCap.position.set(0, L.wallH - 0.021, 0);
    animGroup.add(copingCap);

    const sillMesh = markNamedPart(makeMesh('window_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.24, L.sillH, L.wallD + 0.14, 0.014, 2, 2.5)), matTrim));
    sillMesh.position.set(0, L.sillY - L.sillH * 0.35, 0);
    animGroup.add(sillMesh);

    const corbelGeo = makeBeveledExtrude([[-0.05, 0.06], [0.05, 0.06], [0.032, -0.08], [-0.032, -0.08]], 0.09, 0.008, { axis: 'z', cornerRadius: 0.008 });
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const corbel = makeMesh(`sill_corbel_${zTag}_${xTag}`, corbelGeo, matTrim);
            corbel.position.set(xSgn * (winHalfW - 0.04), L.sillY - L.sillH - 0.02, zSgn * (L.wallD * 0.5 + 0.035));
            animGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    const rCol = 0.036;
    const colH = L.springY - L.sillY;
    const colProfile = [
        [0, 0],
        [rCol * 1.45, 0],
        [rCol * 1.45, 0.05],
        [rCol * 1.15, 0.09],
        [rCol, 0.12],
        [rCol * 0.94, colH - 0.12],
        [rCol * 1.38, colH - 0.05],
        [rCol * 1.52, colH],
        [0, colH]
    ];
    const colGeo = makeLatheProfile(colProfile, 12);
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const col = makeMesh(`jamb_colonnette_${zTag}_${xTag}`, colGeo, matTrim);
            col.position.set(xSgn * (winHalfW - 0.015), L.sillY, zSgn * (L.wallD * 0.5 - 0.015));
            animGroup.add(col);
        }
    }
    colGeo.dispose();

    const hoodPtsL = [];
    const hoodPtsR = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const xAbs = (winHalfW + 0.035) * (1 - t);
        const yVal = L.springY + evalPointedArchY(xAbs, winHalfW + 0.035, archRise + 0.055);
        hoodPtsL.push([-xAbs, yVal, 0]);
        hoodPtsR.push([xAbs, yVal, 0]);
    }
    const hoodGeoL = makeTaperedTube(hoodPtsL, 0.036, 14, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
    const hoodGeoR = makeTaperedTube(hoodPtsR, 0.036, 14, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0.14], [0.068, 0.03], [0.042, -0.07], [-0.042, -0.07], [-0.068, 0.03]], 0.075, 0.010, { axis: 'z', cornerRadius: 0.008 }));
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'back';
        const zPos = zSgn * (L.wallD * 0.5 + 0.012);
        const mL = markNamedPart(makeMesh(`gothic_hood_${zTag}_l`, hoodGeoL, matTrim));
        const mR = markNamedPart(makeMesh(`gothic_hood_${zTag}_r`, hoodGeoR, matTrim));
        mL.position.z = zPos;
        mR.position.z = zPos;
        const finial = markNamedPart(makeMesh(`gothic_finial_${zTag}`, finialGeo, matTrim));
        finial.position.set(0, L.archPeakY + 0.065, zSgn * (L.wallD * 0.5 + 0.018));
        animGroup.add(mL, mR, finial);
    }
    hoodGeoL.dispose();
    hoodGeoR.dispose();
    finialGeo.dispose();

    const glassPts = [
        [-(winHalfW - 0.02), L.sillY + 0.01],
        [winHalfW - 0.02, L.sillY + 0.01],
        [winHalfW - 0.02, L.springY]
    ];
    for (let i = 1; i < archSamples; i++) {
        const u = i / archSamples;
        const xVal = (winHalfW - 0.02) * (1 - 2 * u);
        glassPts.push([xVal, L.springY + evalPointedArchY(Math.abs(xVal), winHalfW - 0.02, archRise - 0.02)]);
    }
    glassPts.push([-(winHalfW - 0.02), L.springY]);
    const glassGeo = makeBeveledExtrude(glassPts, 0.016, 0.002, { axis: 'z', bevelSegments: 1 });
    const glassPane = markNamedPart(makeMesh('stained_glass_pane', glassGeo, matGlass, false));
    animGroup.add(glassPane);
    glassGeo.dispose();

    const rMullion = 0.024;
    if (traceryStyle === 'rose_lancet') {
        const mullionH = L.springY - L.sillY + 0.02;
        const centerMullion = markNamedPart(makeMesh('tracery_mullion_center', makeRoundedBox(rMullion * 2, mullionH, 0.072, 0.008, 1, 2.5), matTrim));
        centerMullion.position.set(0, L.sillY + mullionH * 0.5, 0);
        animGroup.add(centerMullion);

        const transom = makeMesh('tracery_transom', makeRoundedBox(L.winW - 0.03, 0.044, 0.062, 0.008, 1, 2.5), matTrim);
        transom.position.set(0, L.sillY + (L.springY - L.sillY) * 0.52, 0);
        animGroup.add(transom);

        const rRose = 0.175;
        const roseCenterY = L.springY + archRise * 0.44;
        const roseRing = markNamedPart(makeMesh('tracery_rose_ring', new THREE.TorusGeometry(rRose, 0.024, 8, 20), matTrim));
        roseRing.position.set(0, roseCenterY, 0);
        animGroup.add(roseRing);

        const roseCore = markNamedPart(makeMesh('tracery_rose_core', makeFaceted(new THREE.CylinderGeometry(rRose - 0.028, rRose - 0.028, 0.026, 12)), matStainedCore, false));
        roseCore.rotation.x = Math.PI * 0.5;
        roseCore.position.set(0, roseCenterY, 0);
        animGroup.add(roseCore);

        const spokeGeo = makeRoundedBox(0.022, rRose * 1.92, 0.044, 0.005, 1, 2.5);
        for (let i = 0; i < 3; i++) {
            const spoke = makeMesh(`tracery_rose_spoke_${i + 1}`, spokeGeo, matTrim);
            spoke.position.set(0, roseCenterY, 0);
            spoke.rotation.z = (i * Math.PI) / 3;
            animGroup.add(spoke);
        }
        spokeGeo.dispose();

        const bossGeo = new THREE.SphereGeometry(0.042, 10, 8);
        const roseBoss = makeMesh('tracery_rose_boss', bossGeo, matBrass);
        roseBoss.scale.set(1, 1, 0.65);
        roseBoss.position.set(0, roseCenterY, 0);
        animGroup.add(roseBoss);
        bossGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const subPts = [];
            for (let i = 0; i <= 8; i++) {
                const t = i / 8;
                const xLocal = -0.26 + t * 0.52;
                const yLocal = evalPointedArchY(Math.abs(xLocal), 0.26, 0.19);
                subPts.push([sgn * 0.27 + xLocal, L.springY - 0.06 + yLocal, 0]);
            }
            const subArch = makeMesh(`tracery_subarch_${tag}`, makeTaperedTube(subPts, 0.020, 10, 6), matTrim);
            animGroup.add(subArch);
        }
    } else if (traceryStyle === 'trefoil_simple') {
        const mullionH = L.archPeakY - L.sillY - 0.04;
        const centerMullion = markNamedPart(makeMesh('tracery_mullion_center', makeRoundedBox(rMullion * 2, mullionH, 0.068, 0.008, 1, 2.5), matTrim));
        centerMullion.position.set(0, L.sillY + mullionH * 0.5, 0);
        animGroup.add(centerMullion);

        const transom = makeMesh('tracery_transom', makeRoundedBox(L.winW - 0.03, 0.044, 0.060, 0.008, 1, 2.5), matTrim);
        transom.position.set(0, L.springY, 0);
        animGroup.add(transom);

        const foilCoords = [
            [0, L.springY + archRise * 0.58],
            [-0.14, L.springY + archRise * 0.28],
            [0.14, L.springY + archRise * 0.28]
        ];
        const foilGeo = new THREE.TorusGeometry(0.092, 0.018, 8, 14);
        const foilCoreGeo = makeFaceted(new THREE.CylinderGeometry(0.072, 0.072, 0.024, 10));
        for (let i = 0; i < foilCoords.length; i++) {
            const ring = makeMesh(`tracery_trefoil_ring_${i + 1}`, foilGeo, matTrim);
            ring.position.set(foilCoords[i][0], foilCoords[i][1], 0);
            const core = makeMesh(`tracery_trefoil_core_${i + 1}`, foilCoreGeo, matStainedCore, false);
            core.rotation.x = Math.PI * 0.5;
            core.position.set(foilCoords[i][0], foilCoords[i][1], 0);
            animGroup.add(ring, core);
        }
        foilGeo.dispose();
        foilCoreGeo.dispose();
    } else {
        const barXs = [-0.36, -0.18, 0, 0.18, 0.36];
        for (let i = 0; i < barXs.length; i++) {
            const bx = barXs[i];
            const topY = L.springY + evalPointedArchY(Math.abs(bx), winHalfW - 0.03, archRise - 0.03);
            const barH = topY - L.sillY;
            const bar = makeMesh(`grille_vbar_${i + 1}`, makeRoundedBox(0.024, barH, 0.024, 0.006, 1, 2.5), matIron);
            bar.position.set(bx, L.sillY + barH * 0.5, 0);
            animGroup.add(bar);
        }
        const hBarYs = [L.sillY + (L.springY - L.sillY) * 0.33, L.sillY + (L.springY - L.sillY) * 0.67, L.springY];
        for (let i = 0; i < hBarYs.length; i++) {
            const hBar = makeMesh(`grille_hbar_${i + 1}`, makeRoundedBox(L.winW - 0.03, 0.028, 0.034, 0.006, 1, 2.5), matIron);
            hBar.position.set(0, hBarYs[i], 0);
            animGroup.add(hBar);
        }
        const crestCore = markNamedPart(makeMesh('grille_stained_crest', makeFaceted(new THREE.OctahedronGeometry(0.11, 0)), matStainedCore, false));
        crestCore.scale.set(1.0, 1.35, 0.24);
        crestCore.position.set(0, L.springY + archRise * 0.42, 0);
        animGroup.add(crestCore);
    }

    const ashlarSpecs = [
        [-0.78, 1.18, L.wallD * 0.5 + 0.008, 0.22, 0.13],
        [0.77, 1.56, L.wallD * 0.5 + 0.008, 0.20, 0.12],
        [-0.76, 2.08, L.wallD * 0.5 + 0.008, 0.21, 0.13],
        [0.78, 1.06, -(L.wallD * 0.5 + 0.008), 0.22, 0.13],
        [-0.77, 1.72, -(L.wallD * 0.5 + 0.008), 0.20, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const stone = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.022, 0.007, 1, 2.5), matTrim);
        stone.position.set(ax, ay, az);
        animGroup.add(stone);
    }

    const shutterW = winHalfW - 0.014;
    const shutterH = L.springY - L.sillY - 0.035;
    const shutterZ = L.wallD * 0.5 + 0.028;
    const hingeKnuckleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.065, 8);
    const rivetGeo = new THREE.SphereGeometry(0.011, 6, 6);
    const handleRingGeo = new THREE.TorusGeometry(0.038, 0.009, 6, 12);

    for (const sgn of [-1, 1]) {
        const isLeft = sgn < 0;
        const tag = isLeft ? 'l' : 'r';
        const pivotX = sgn * (winHalfW + 0.012);
        const dirToCenter = -sgn;
        const limits = isLeft ? { y: [-125, 0] } : { y: [0, 125] };
        const openRotY = isLeft ? -openAmount * L.maxOpenRad : openAmount * L.maxOpenRad;

        const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [pivotX, L.sillY + 0.025, shutterZ], {
            role: 'shutter_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: limits,
            defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `shutter_${tag}_open_offset`, { rot: [0, openRotY, 0] });

        const leafBody = markNamedPart(makeMesh(`shutter_leaf_${tag}`, makeRecessedPanel(shutterW, shutterH, L.shutterThick, 0.068, 0.014, 0.008), matWood));
        leafBody.position.set(dirToCenter * (shutterW * 0.5 + 0.008), shutterH * 0.5, 0);
        off.add(leafBody);

        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(shutterW * 0.84, 0.056, L.shutterThick + 0.018, 0.007, 1, 2.6));
        const strapYs = [shutterH * 0.22, shutterH * 0.78];
        for (let si = 0; si < strapYs.length; si++) {
            const sy = strapYs[si];
            const strap = makeMesh(`shutter_strap_${tag}_${si + 1}`, strapGeo, matIron);
            strap.position.set(dirToCenter * (shutterW * 0.44 + 0.008), sy, 0);
            off.add(strap);

            const knuckle = makeMesh(`shutter_knuckle_${tag}_${si + 1}`, hingeKnuckleGeo, matIron);
            knuckle.position.set(0, sy, -0.010);
            off.add(knuckle);

            const rivet = makeMesh(`shutter_rivet_${tag}_${si + 1}`, rivetGeo, matBrass);
            rivet.position.set(dirToCenter * (shutterW * 0.76), sy, L.shutterThick * 0.5 + 0.010);
            off.add(rivet);
        }
        strapGeo.dispose();

        const ring = makeMesh(`shutter_ring_${tag}`, handleRingGeo, matBrass);
        ring.position.set(dirToCenter * (shutterW - 0.065), shutterH * 0.5, L.shutterThick * 0.5 + 0.012);
        off.add(ring);
    }
    hingeKnuckleGeo.dispose();
    rivetGeo.dispose();
    handleRingGeo.dispose();

    if (hasWallLanterns) {
        const lanternY = L.springY + 0.16;
        const lanternXAbs = 0.78;
        const lanternZ = L.wallD * 0.5 + 0.11;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const backplate = makeMesh(`lantern_plate_${tag}`, makeRoundedBox(0.085, 0.22, 0.032, 0.010, 1, 2.5), matIron);
            backplate.position.set(sgn * lanternXAbs, lanternY + 0.04, L.wallD * 0.5 + 0.010);

            const arm = makeMesh(`lantern_arm_${tag}`, makeRoundedBox(0.032, 0.032, 0.13, 0.008, 1, 2.5), matIron);
            arm.position.set(sgn * lanternXAbs, lanternY + 0.11, L.wallD * 0.5 + 0.065);

            const cap = makeMesh(`lantern_cap_${tag}`, makeFaceted(new THREE.ConeGeometry(0.082, 0.085, 6)), matIron);
            cap.position.set(sgn * lanternXAbs, lanternY + 0.065, lanternZ);

            const glow = markNamedPart(makeMesh(`lantern_glow_${tag}`, makeFaceted(new THREE.CylinderGeometry(0.052, 0.040, 0.135, 6)), matLanternGlow, false));
            glow.position.set(sgn * lanternXAbs, lanternY - 0.038, lanternZ);

            const base = makeMesh(`lantern_base_${tag}`, makeFaceted(new THREE.ConeGeometry(0.058, 0.055, 6)), matIron);
            base.rotation.x = Math.PI;
            base.position.set(sgn * lanternXAbs, lanternY - 0.125, lanternZ);

            animGroup.add(backplate, arm, cap, glow, base);
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + 0.025, L.wallD * 0.5 + 0.045], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([apron, sillMesh], { name: 'col_apron_sill', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spandrel, cornice], { name: 'col_arch_cornice', type: 'box', parentNode: animGroup, layer: 'architecture' });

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