// Asset: museum_archway | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Seamless 2.000m Classical Museum Gallery Archway with 3-tier marble facade, fluted pilasters, coffered reveals & brass sconces.
export const meta = {
    id: 'museum_archway',
    name: 'Museum Archway',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'gallery_portal', 'tiling_wall'],
    sceneTags: ['museum', 'gallery', 'archway', 'classical', 'marble', 'gilded', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_marble', options: ['carrara_marble', 'travertine_bronze', 'obsidian_gallery'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archSpan: { type: 'number', group: 'proportion', default: 1.16, min: 0.96, max: 1.28, step: 0.08 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'dentil_cornice', options: ['dentil_cornice', 'pediment_crest', 'clean_molding'] },
        hasWallSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Carrara Gallery Arch',
            values: { colorway: 'carrara_marble', accentColor: '', wallHeight: 3.0, archSpan: 1.16, topTrimStyle: 'dentil_cornice', hasWallSconces: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Clean Portal',
            values: { colorway: 'carrara_marble', accentColor: '', wallHeight: 2.6, archSpan: 0.96, topTrimStyle: 'clean_molding', hasWallSconces: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Pediment Arch',
            values: { colorway: 'travertine_bronze', accentColor: '', wallHeight: 3.4, archSpan: 1.28, topTrimStyle: 'pediment_crest', hasWallSconces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Night Gala',
            values: { colorway: 'obsidian_gallery', accentColor: '#FF9E2C', wallHeight: 3.0, archSpan: 1.16, topTrimStyle: 'pediment_crest', hasWallSconces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Travertine Wing Arch',
            values: { colorway: 'travertine_bronze', accentColor: '#D4A24C', wallHeight: 3.2, archSpan: 1.04, topTrimStyle: 'dentil_cornice', hasWallSconces: false, nightMode: false }
        }
    },
    relatedAssets: ['museum_display_pedestal', 'velvet_rope_stanchion', 'gallery_bench_marble', 'museum_corner_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_marble', 'travertine_bronze', 'obsidian_gallery'], 'carrara_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archSpan = clamp(options.archSpan, 0.96, 1.28, 1.16);
    const topTrimStyle = pick(options.topTrimStyle, ['dentil_cornice', 'pediment_crest', 'clean_molding'], 'dentil_cornice');
    const hasWallSconces = options.hasWallSconces !== undefined ? Boolean(options.hasWallSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archSpan, topTrimStyle, hasWallSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_marble: {
            marble: '#E9E5DC', trim: '#D1C8B8', plaqueBg: '#1F3A36',
            brass: '#D4A24C', glass: '#FFF6E5', glow: '#FFAE42'
        },
        travertine_bronze: {
            marble: '#D8C3A5', trim: '#B39875', plaqueBg: '#3D271E',
            brass: '#B88446', glass: '#FFF2DC', glow: '#FF9E2C'
        },
        obsidian_gallery: {
            marble: '#3A404A', trim: '#282D35', plaqueBg: '#18202B',
            brass: '#E0B45A', glass: '#E5F2FF', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rArchVal = archSpan * 0.5;
    const corniceHVal = 0.22;
    const springYVal = Math.max(1.56, Math.min(wallHeight - corniceHVal - rArchVal - 0.24, 1.92));
    const sidePierWVal = (2.0 - archSpan) * 0.5;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        plinthH: 0.14,
        dadoH: 0.54,
        corniceH: corniceHVal,
        archW: archSpan,
        rArch: rArchVal,
        springY: springYVal,
        archTopY: springYVal + rArchVal,
        sidePierW: sidePierWVal,
        maxTrimX: 0.994,
        sconceY: Math.min(springYVal - 0.16, 1.62)
    });

    const matMarble = makeMat('mat_arch_marble', 'stone_mineral', {
        color: pal.marble,
        roughness: Math.max(0.84, roleProfile.roughnessLadder.primary || 0.86),
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_arch_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.62,
        metalness: 0.04,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matPlaqueBg = makeMat('mat_arch_plaque_bg', 'primary_surface', {
        color: pal.plaqueBg,
        roughness: 0.46,
        metalness: 0.06
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_arch_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.10,
        transparent: true,
        opacity: 0.44,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matBulb = makeMat('mat_arch_bulb', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalFrontMat = makeCanvasDecal('mat_decal_gallery_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6C275';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F6E2B3';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GALLERY IV', w * 0.5, h * 0.40, w - 72);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 22px Georgia, serif';
        ctx.fillText('CLASSICAL ANTIQUITIES', w * 0.5, h * 0.72, w - 84);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.25, transparent: true });

    const decalBackMat = makeCanvasDecal('mat_decal_gallery_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6C275';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F6E2B3';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WEST WING', w * 0.5, h * 0.42, w - 72);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 20px Georgia, serif';
        ctx.fillText('HALL OF SCULPTURE', w * 0.5, h * 0.72, w - 84);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_marble) matByName.mat_arch_marble.color.set(p.marble);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_plaque_bg) matByName.mat_arch_plaque_bg.color.set(p.plaqueBg);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_glass) matByName.mat_arch_glass.color.set(p.glass);
        if (matByName.mat_arch_bulb) {
            matByName.mat_arch_bulb.color.set(g);
            setDayEmissive(matByName.mat_arch_bulb, g, 0.25);
            setNightEmissive(matByName.mat_arch_bulb, g, 1.65);
        }
    });

    // ---- 1. Structural Piers (Flush x = ±1.000m Mating Faces) ----
    const pierGeo = makeRoundedBox(L.sidePierW, L.springY, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const plinthW = Math.min(L.sidePierW - 0.008, L.maxTrimX - L.rArch);
    const plinthGeo = makeRoundedBox(plinthW, L.plinthH, L.wallD + 0.060, 0.010, 1, 2.5);
    const dadoBodyH = L.dadoH - L.plinthH - 0.044;
    const dadoGeo = makeRoundedBox(plinthW - 0.008, dadoBodyH, L.wallD + 0.032, 0.008, 1, 2.5);
    const dadoCapGeo = makeRoundedBox(plinthW + 0.004, 0.044, L.wallD + 0.056, 0.008, 1, 2.5);
    const kickGeo = makeRoundedBox(0.014, L.plinthH - 0.016, L.wallD - 0.024, 0.003, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierCenterX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const trimCenterX = sgn * (L.rArch + plinthW * 0.5 + 0.002);

        const pier = markNamedPart(makeMesh(`arch_pier_${tag}`, pierGeo, matMarble));
        pier.position.set(pierCenterX, L.springY * 0.5, 0);
        animGroup.add(pier);

        const plinth = markNamedPart(makeMesh(`arch_plinth_${tag}`, plinthGeo, matTrim));
        plinth.position.set(trimCenterX, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const dado = makeMesh(`arch_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(trimCenterX, L.plinthH + dadoBodyH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`arch_dado_cap_${tag}`, dadoCapGeo, matTrim);
        dadoCap.position.set(trimCenterX, L.dadoH - 0.022, 0);
        animGroup.add(dadoCap);

        const kick = makeMesh(`arch_jamb_kickplate_${tag}`, kickGeo, matBrass);
        kick.position.set(sgn * (L.rArch + 0.004), (L.plinthH - 0.016) * 0.5 + 0.004, 0);
        animGroup.add(kick);

        // Coffered inner reveal panel facing into the archway opening
        const revealH = L.springY - L.dadoH - 0.14;
        const revealGeo = makeRecessedPanel(0.036, revealH, L.wallD - 0.08, 0.042, 0.016, 0.006, {
            upAxis: sgn > 0 ? '-x' : '+x'
        });
        const reveal = markNamedPart(makeMesh(`arch_jamb_coffer_${tag}`, revealGeo, matTrim));
        reveal.position.set(sgn * (L.rArch + 0.006), L.dadoH + 0.07 + revealH * 0.5, 0);
        animGroup.add(reveal);
        revealGeo.dispose();
    }
    pierGeo.dispose();
    plinthGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    kickGeo.dispose();

    // ---- 2. True Semicircular Arch Spandrel (Flush x = ±1.000m) ----
    const archSegs = lodSeg(18, 12);
    const spandrelTopY = L.wallH - L.corniceH;
    const spandrelPts = [
        [-1.0, spandrelTopY],
        [1.0, spandrelTopY],
        [1.0, L.springY]
    ];
    for (let i = 0; i <= archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        spandrelPts.push([Math.cos(ang) * L.rArch, L.springY + Math.sin(ang) * L.rArch]);
    }
    spandrelPts.push([-1.0, L.springY]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD, 0.0, { axis: 'z', creaseDeg: 38 });
    const spandrel = markNamedPart(makeMesh('arch_spandrel_header', spandrelGeo, matMarble));
    spandrel.position.set(0, 0, 0);
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    // ---- 3. Front & Back Molded Archivolts + Gilded Keystone ----
    const rOuterArch = Math.min(L.rArch + 0.095, L.maxTrimX - 0.015);
    const archivoltPts = [];
    for (let i = 0; i <= archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        archivoltPts.push([Math.cos(ang) * rOuterArch, L.springY + Math.sin(ang) * rOuterArch]);
    }
    for (let i = archSegs; i >= 0; i--) {
        const ang = (i / archSegs) * Math.PI;
        archivoltPts.push([Math.cos(ang) * (L.rArch - 0.006), L.springY + Math.sin(ang) * (L.rArch - 0.006)]);
    }
    const archivoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archivoltPts, 0.036, 0.006, { axis: 'z', creaseDeg: 35 }));
    for (const zSgn of [1, -1]) {
        const tag = zSgn > 0 ? 'front' : 'back';
        const archivolt = markNamedPart(makeMesh(`arch_archivolt_${tag}`, archivoltGeo, matTrim));
        archivolt.position.set(0, 0, zSgn * (L.wallD * 0.5 + 0.012));
        animGroup.add(archivolt);
    }
    archivoltGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.095, 0.115], [0.095, 0.115], [0.068, -0.095], [-0.068, -0.095]
    ], L.wallD + 0.092, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archTopY + 0.038, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const bossGeo = makeLatheProfile([[0, -0.006], [0.044, -0.006], [0.048, 0.008], [0.032, 0.020], [0, 0.024]], lodSeg(14, 10));
    for (const zSgn of [1, -1]) {
        const tag = zSgn > 0 ? 'front' : 'back';
        const boss = makeMesh(`arch_keystone_boss_${tag}`, bossGeo, matBrass);
        boss.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        boss.position.set(0, L.archTopY + 0.042, zSgn * (L.wallD * 0.5 + 0.048));
        animGroup.add(boss);
    }
    bossGeo.dispose();

    // ---- 4. Classical Fluted Pilasters (Front +Z and Back -Z) ----
    const pilasterW = Math.min(0.145, L.sidePierW * 0.44);
    const pilasterH = L.springY - L.dadoH - 0.11;
    const pilasterShaftGeo = makeRoundedBox(pilasterW, pilasterH, 0.042, 0.008, 1, 2.5);
    const pilasterBaseGeo = makeRoundedBox(pilasterW + 0.030, 0.064, 0.058, 0.008, 1, 2.5);
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilasterW + 0.044, 0.082, 0.068, 0.010, 1, 2.5, 1.14));
    const fluteGeo = makeRoundedBox(0.016, pilasterH - 0.05, 0.014, 0.004, 1, 2.2);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.rArch + pilasterW * 0.5 + 0.026);
        for (const zSgn of [1, -1]) {
            const faceTag = zSgn > 0 ? 'f' : 'b';
            const pz = zSgn * (L.wallD * 0.5 + 0.016);

            const shaft = markNamedPart(makeMesh(`pilaster_shaft_${sideTag}_${faceTag}`, pilasterShaftGeo, matMarble));
            shaft.position.set(px, L.dadoH + 0.055 + pilasterH * 0.5, pz);
            animGroup.add(shaft);

            const base = makeMesh(`pilaster_base_${sideTag}_${faceTag}`, pilasterBaseGeo, matTrim);
            base.position.set(px, L.dadoH + 0.032, zSgn * (L.wallD * 0.5 + 0.022));
            animGroup.add(base);

            const cap = markNamedPart(makeMesh(`pilaster_capital_${sideTag}_${faceTag}`, pilasterCapGeo, matTrim));
            cap.position.set(px, L.springY - 0.016, zSgn * (L.wallD * 0.5 + 0.026));
            animGroup.add(cap);

            for (const [fi, fxOff] of [-0.032, 0.032].entries()) {
                const flute = makeMesh(`pilaster_flute_${sideTag}_${faceTag}_${fi + 1}`, fluteGeo, matTrim);
                flute.position.set(px + fxOff, L.dadoH + 0.055 + pilasterH * 0.5, zSgn * (L.wallD * 0.5 + 0.036));
                animGroup.add(flute);
            }
        }
    }
    pilasterShaftGeo.dispose();
    pilasterBaseGeo.dispose();
    pilasterCapGeo.dispose();
    fluteGeo.dispose();

    // ---- 5. Gallery Header Plaques & Surface Decals (Front & Back) ----
    const plaqueAvailableH = spandrelTopY - (L.archTopY + 0.145);
    const plaqueH = Math.min(0.22, Math.max(0.14, plaqueAvailableH * 0.72));
    const plaqueW = Math.min(0.76, L.archW * 0.68);
    const plaqueY = Math.min(spandrelTopY - plaqueH * 0.5 - 0.04, L.archTopY + 0.145 + plaqueH * 0.5 + 0.02);
    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW + 0.036, plaqueH + 0.032, 0.024, 0.006, 1, 2.5));
    const plaquePlateGeo = makeRoundedBox(plaqueW, plaqueH, 0.020, 0.004, 1, 2.5);

    for (const zSgn of [1, -1]) {
        const tag = zSgn > 0 ? 'front' : 'back';
        const frame = makeMesh(`gallery_plaque_frame_${tag}`, plaqueFrameGeo, matBrass);
        frame.position.set(0, plaqueY, zSgn * (L.wallD * 0.5 + 0.008));
        animGroup.add(frame);

        const plate = markNamedPart(makeMesh(`gallery_plaque_plate_${tag}`, plaquePlateGeo, matPlaqueBg));
        plate.position.set(0, plaqueY, zSgn * (L.wallD * 0.5 + 0.016));
        animGroup.add(plate);

        mountSurfaceDecal(
            `gallery_plaque_decal_${tag}`,
            plate,
            zSgn > 0 ? decalFrontMat : decalBackMat,
            [plaqueW * 0.94, plaqueH * 0.90],
            { face: zSgn > 0 ? '+z' : '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup }
        );
    }
    plaqueFrameGeo.dispose();
    plaquePlateGeo.dispose();

    // ---- 6. Crown Cornice & Structural topTrimStyle Variations ----
    const cornice = markNamedPart(makeMesh(
        'arch_cornice_main',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.11, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const frieze = makeMesh(
        'arch_frieze_band',
        makeRoundedBox(L.maxTrimX * 2, 0.056, L.wallD + 0.054, 0.008, 1, 2.5),
        matMarble
    );
    frieze.position.set(0, L.wallH - L.corniceH - 0.028, 0);
    animGroup.add(frieze);

    if (topTrimStyle === 'dentil_cornice') {
        const dentilGeo = makeRoundedBox(0.068, 0.052, 0.048, 0.006, 1, 2.4);
        const dentilCount = 9;
        for (let i = 0; i < dentilCount; i++) {
            const dx = -0.84 + (i / (dentilCount - 1)) * 1.68;
            for (const zSgn of [1, -1]) {
                const dMesh = makeMesh(`cornice_dentil_${zSgn > 0 ? 'f' : 'b'}_${i + 1}`, dentilGeo, matMarble);
                dMesh.position.set(dx, L.wallH - L.corniceH - 0.022, zSgn * (L.wallD * 0.5 + 0.036));
                animGroup.add(dMesh);
            }
        }
        dentilGeo.dispose();

        const crownBeadGeo = makeRoundedBox(L.maxTrimX * 2 - 0.012, 0.024, L.wallD + 0.124, 0.006, 1, 2.5);
        const crownBead = makeMesh('cornice_brass_bead', crownBeadGeo, matBrass);
        crownBead.position.set(0, L.wallH - 0.032, 0);
        animGroup.add(crownBead);
        crownBeadGeo.dispose();
    } else if (topTrimStyle === 'pediment_crest') {
        const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.84, 0], [0.84, 0], [0, 0.34]
        ], L.wallD + 0.04, 0.012, { axis: 'z', cornerRadius: 0.010 }));
        const ped = markNamedPart(makeMesh('arch_pediment_gable', pedGeo, matTrim));
        ped.position.set(0, L.wallH - 0.012, 0);
        animGroup.add(ped);
        pedGeo.dispose();

        const crestGeo = makeLatheProfile([[0, 0], [0.064, 0], [0.072, 0.036], [0.036, 0.088], [0.056, 0.132], [0.024, 0.176], [0, 0.195]], lodSeg(14, 10));
        const crestCenter = markNamedPart(makeMesh('arch_pediment_finial_center', crestGeo, matBrass));
        crestCenter.position.set(0, L.wallH + 0.31, 0);
        animGroup.add(crestCenter);

        const urnGeo = makeLatheProfile([[0, 0], [0.056, 0], [0.044, 0.032], [0.072, 0.095], [0.058, 0.155], [0.036, 0.185], [0.054, 0.215], [0, 0.232]], lodSeg(14, 10));
        for (const sgn of [-1, 1]) {
            const urn = makeMesh(`arch_pediment_urn_${sgn > 0 ? 'l' : 'r'}`, urnGeo, matMarble);
            urn.position.set(sgn * 0.86, L.wallH - 0.010, 0);
            animGroup.add(urn);
        }
        crestGeo.dispose();
        urnGeo.dispose();
    } else {
        const stripGeo = makeRoundedBox(L.maxTrimX * 2 - 0.012, 0.022, L.wallD + 0.118, 0.004, 1, 2.4);
        for (const [si, sy] of [L.wallH - L.corniceH + 0.024, L.wallH - 0.026].entries()) {
            const strip = makeMesh(`cornice_clean_strip_${si + 1}`, stripGeo, matBrass);
            strip.position.set(0, sy, 0);
            animGroup.add(strip);
        }
        stripGeo.dispose();
    }

    // ---- 7. Twin Classical Brass Gallery Sconces (Optional Structure Knob) ----
    if (hasWallSconces) {
        const rGlobe = 0.064;
        const rBulb = 0.030;
        const backplateGeo = makeLatheProfile([[0, -0.004], [0.046, -0.004], [0.050, 0.012], [0.034, 0.022], [0, 0.024]], lodSeg(14, 10));
        const cupGeo = makeLatheProfile([[0, 0], [0.024, 0], [0.044, 0.026], [0.048, 0.042], [0, 0.042]], lodSeg(12, 8));
        const globeGeo = new THREE.SphereGeometry(rGlobe, lodSeg(14, 10), lodSeg(10, 8));
        const bulbGeo = new THREE.SphereGeometry(rBulb, lodSeg(10, 8), lodSeg(8, 6));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * Math.min(L.maxTrimX - 0.11, L.rArch + L.sidePierW * 0.68);
            const sz = L.wallD * 0.5;

            const bp = markNamedPart(makeMesh(`sconce_backplate_${tag}`, backplateGeo, matBrass));
            bp.rotation.x = Math.PI * 0.5;
            bp.position.set(sx, L.sconceY, sz + 0.002);
            animGroup.add(bp);

            const armGeo = makeTaperedTube([
                [sx, L.sconceY, sz + 0.014],
                [sx, L.sconceY - 0.036, sz + 0.074],
                [sx, L.sconceY + 0.018, sz + 0.118],
                [sx, L.sconceY + 0.072, sz + 0.122]
            ], [0.013, 0.011, 0.010, 0.012], lodSeg(12, 8), lodSeg(8, 6));
            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matBrass);
            animGroup.add(arm);
            armGeo.dispose();

            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass);
            cup.position.set(sx, L.sconceY + 0.064, sz + 0.122);
            animGroup.add(cup);

            const bulb = makeMesh(`sconce_bulb_${tag}`, bulbGeo, matBulb, false);
            bulb.position.set(sx, L.sconceY + 0.136, sz + 0.122);
            animGroup.add(bulb);

            const globe = markNamedPart(makeMesh(`sconce_globe_${tag}`, globeGeo, matGlass, false));
            globe.position.set(sx, L.sconceY + 0.144, sz + 0.122);
            animGroup.add(globe);
        }
        backplateGeo.dispose();
        cupGeo.dispose();
        globeGeo.dispose();
        bulbGeo.dispose();
    }

    // ---- 8. Modular Snap Sockets & Walk-Through Architecture Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    const pierCenterOffset = L.wallW * 0.5 - L.sidePierW * 0.5;
    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [pierCenterOffset, L.springY * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.springY * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [-pierCenterOffset, L.springY * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.springY * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    const headerColH = L.wallH - L.springY;
    addCollider({
        name: 'col_arch_header', type: 'box', parentNode: animGroup,
        center: [0, L.springY + headerColH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, headerColH * 0.5, (L.wallD + 0.08) * 0.5],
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