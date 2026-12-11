// Asset: museum_stone_arch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Classical 2.000m modular museum stone archway with radial voussoirs, fluted pilasters, gilded keystone, frieze plaque & sconces.
// AlignMode: locked (2.0m gridSnap, flatAxes:['x'] mating piers & cornice, walkable 3-collider arch opening).

export const meta = {
    id: 'museum_stone_arch',
    name: 'Museum Stone Arch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'archway_passage', 'tiling_wall'],
    sceneTags: ['museum', 'gallery', 'stone', 'arch', 'classical', 'modular', 'architecture', 'royal_curator_gilded'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_gilt', options: ['travertine_gilt', 'carrara_marble', 'sandstone_heritage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        archWidth: { type: 'number', group: 'proportion', default: 1.16, min: 1.00, max: 1.28, step: 0.04 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'dentil_pediment', options: ['dentil_pediment', 'balustrade_crest', 'clean_cornice'] },
        hasWallSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Grand Travertine Arch', values: { colorway: 'travertine_gilt', accentColor: '', wallHeight: 3.2, archWidth: 1.16, topTrimStyle: 'dentil_pediment', hasWallSconces: true, nightMode: false } },
        compact_min: { label: 'Low Minimal Gallery Arch', values: { colorway: 'carrara_marble', accentColor: '', wallHeight: 2.8, archWidth: 1.00, topTrimStyle: 'clean_cornice', hasWallSconces: false, nightMode: false } },
        grand_max: { label: 'Tall Imperial Rotunda Arch', values: { colorway: 'sandstone_heritage', accentColor: '', wallHeight: 3.6, archWidth: 1.28, topTrimStyle: 'balustrade_crest', hasWallSconces: true, nightMode: false } },
        night_or_state: { label: 'Evening Gala Gallery', values: { colorway: 'travertine_gilt', accentColor: '#FFB84D', wallHeight: 3.2, archWidth: 1.20, topTrimStyle: 'dentil_pediment', hasWallSconces: true, nightMode: true } },
        alt_silhouette: { label: 'Carrara Balustrade Arch', values: { colorway: 'carrara_marble', accentColor: '#7FD6FF', wallHeight: 3.4, archWidth: 1.12, topTrimStyle: 'balustrade_crest', hasWallSconces: false, nightMode: false } }
    },
    relatedAssets: ['museum_display_vitrine', 'museum_velvet_stanchion', 'museum_marble_pedestal', 'museum_gallery_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_gilt', 'carrara_marble', 'sandstone_heritage'], 'travertine_gilt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
    const archWidth = clamp(options.archWidth, 1.00, 1.28, 1.16);
    const topTrimStyle = pick(options.topTrimStyle, ['dentil_pediment', 'balustrade_crest', 'clean_cornice'], 'dentil_pediment');
    const hasWallSconces = options.hasWallSconces !== undefined ? Boolean(options.hasWallSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archWidth, topTrimStyle, hasWallSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_gilt: {
            stone: '#D8CEBC', trim: '#B9AC96', marble: '#EDE6D8',
            brass: '#D4A24C', glass: '#CBE8F8', glow: '#FFAD42',
            plaqueBg: '#2B241E', plaqueInk: '#E8C57B'
        },
        carrara_marble: {
            stone: '#E6E9EE', trim: '#C2C9D4', marble: '#F6F8FB',
            brass: '#C9B27C', glass: '#D2EEFA', glow: '#FFE599',
            plaqueBg: '#252C38', plaqueInk: '#E6ECF5'
        },
        sandstone_heritage: {
            stone: '#C9AE86', trim: '#9C805A', marble: '#DEC8A4',
            brass: '#C8923E', glass: '#CBE4F0', glow: '#FF9E2C',
            plaqueBg: '#2F2319', plaqueInk: '#F0CFA0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_gilt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const sidePierW = (2.0 - archWidth) * 0.5;
    const rArch = archWidth * 0.5;
    const corniceH = 0.22;
    const friezeH = 0.26;
    const springY = Math.min(wallHeight - corniceH - friezeH - rArch - 0.14, 1.62);
    const crownY = springY + rArch;
    const pilasterW = Math.min(0.20, sidePierW * 0.54);
    const pilasterX = rArch + sidePierW * 0.5;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.48,
        corniceH,
        friezeH,
        archW: archWidth,
        rArch,
        springY,
        crownY,
        sidePierW,
        pilasterW,
        pilasterX,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matMarble = makeMat('mat_arch_marble', 'secondary_trim', {
        color: pal.marble, roughness: 0.44, metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matGlass = makeMat('mat_arch_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_arch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_arch_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.plaqueInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('GALLERY I', w * 0.5, h * 0.40, w - 64);
        ctx.font = '600 22px Georgia, serif';
        ctx.fillText('CLASSICAL ANTIQUITIES', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_gilt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_marble) matByName.mat_arch_marble.color.set(p.marble);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_glow) {
            matByName.mat_arch_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_glow, g, 0.25);
            setNightEmissive(matByName.mat_arch_glow, g, 1.60);
        }
    });

    // ---- 1. Primary Structural Piers (Flush x = ±1.000 mating) ----
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.020, L.dadoH, L.wallD + 0.048, 0.012, 2, L.smooth);
    const dadoCapGeo = makeRoundedBox(L.sidePierW - 0.014, 0.055, L.wallD + 0.064, 0.010, 2, L.smooth);
    const jambGeo = makeRoundedBox(0.055, L.springY, L.wallD + 0.024, 0.008, 1, L.smooth);
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.016, 0.095, L.wallD + 0.076, 0.012, 2, L.smooth));
    const pilasterH = pierH - L.dadoH - L.friezeH;
    const pilasterGeo = makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.068, 0.012, 2, L.smooth);
    const pilBaseGeo = makeRoundedBox(L.pilasterW + 0.045, 0.09, L.wallD + 0.088, 0.010, 2, L.smooth);
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.055, 0.11, L.wallD + 0.094, 0.012, 2, L.smooth));
    const fluteGeo = makeRoundedBox(0.022, pilasterH - 0.26, 0.016, 0.005, 1, L.smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(px, L.dadoH * 0.5, 0);
        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matMarble);
        dadoCap.position.set(px, L.dadoH + 0.024, 0);
        animGroup.add(dado, dadoCap);

        const jamb = makeMesh(`arch_jamb_${tag}`, jambGeo, matMarble);
        jamb.position.set(sgn * (L.rArch + 0.024), L.springY * 0.5, 0);
        const impost = markNamedPart(makeMesh(`arch_impost_${tag}`, impostGeo, matMarble));
        impost.position.set(px, L.springY + 0.032, 0);
        animGroup.add(jamb, impost);

        const pilY = L.dadoH + pilasterH * 0.5;
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matMarble));
        pilaster.position.set(px, pilY, 0);
        const pilBase = makeMesh(`pilaster_base_${tag}`, pilBaseGeo, matTrim);
        pilBase.position.set(px, L.dadoH + 0.075, 0);
        const pilCap = markNamedPart(makeMesh(`pilaster_cap_${tag}`, pilCapGeo, matTrim));
        pilCap.position.set(px, L.dadoH + pilasterH - 0.055, 0);
        animGroup.add(pilaster, pilBase, pilCap);

        for (const fz of [-1, 1]) {
            const fTag = fz > 0 ? 'f' : 'b';
            for (const fi of [-1, 0, 1]) {
                const flute = makeMesh(`pilaster_flute_${tag}_${fTag}_${fi + 2}`, fluteGeo, matTrim);
                flute.position.set(px + fi * (L.pilasterW * 0.28), pilY, fz * (L.wallD * 0.5 + 0.036));
                animGroup.add(flute);
            }
        }
    }
    pierGeo.dispose(); dadoGeo.dispose(); dadoCapGeo.dispose(); jambGeo.dispose();
    impostGeo.dispose(); pilasterGeo.dispose(); pilBaseGeo.dispose(); pilCapGeo.dispose(); fluteGeo.dispose();

    // ---- 2. Semicircular Arch Spandrel (Stepped 8mm inboard in Z for zero Z-fighting) ----
    const spandrelTopY = pierH;
    const archSegs = lodSeg(18, 12);
    const spandrelPts = [[-L.rArch, spandrelTopY], [L.rArch, spandrelTopY], [L.rArch, L.springY]];
    for (let i = 0; i <= archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        spandrelPts.push([Math.cos(ang) * L.rArch, L.springY + Math.sin(ang) * L.rArch]);
    }
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.016, 0.008, { axis: 'z', bevelSegments: 2 });
    const spandrelMesh = markNamedPart(makeMesh('wall_arch_spandrel', spandrelGeo, matStone));
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    // ---- 3. Radial Voussoir Archivolt, Hero Keystone & Soffit Coffer Ribs ----
    const voussoirCount = 9;
    const voussoirDepth = L.wallD + 0.044;
    const rInnerV = L.rArch - 0.006;
    const rOuterV = L.rArch + 0.135;
    for (let i = 0; i < voussoirCount; i++) {
        if (i === 4) continue;
        const a0 = (i / voussoirCount) * Math.PI + 0.014;
        const a1 = ((i + 1) / voussoirCount) * Math.PI - 0.014;
        const pts = [
            [Math.cos(a0) * rInnerV, L.springY + Math.sin(a0) * rInnerV],
            [Math.cos(a0) * rOuterV, L.springY + Math.sin(a0) * rOuterV],
            [Math.cos(a1) * rOuterV, L.springY + Math.sin(a1) * rOuterV],
            [Math.cos(a1) * rInnerV, L.springY + Math.sin(a1) * rInnerV]
        ];
        const vGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, voussoirDepth, 0.009, { axis: 'z', cornerRadius: 0.006 }));
        const vMesh = makeMesh(`arch_voussoir_${i + 1}`, vGeo, i % 2 === 0 ? matMarble : matTrim);
        animGroup.add(vMesh);
        vGeo.dispose();
    }

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.125, 0.13], [0.125, 0.13], [0.082, -0.11], [-0.082, -0.11]],
        L.wallD + 0.095, 0.012, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matMarble));
    keystone.position.set(0, L.crownY + 0.075, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const emblemGeo = makeLatheProfile([[0, 0], [0.048, 0], [0.044, 0.018], [0.022, 0.024], [0, 0.026]], 12);
    for (const fz of [-1, 1]) {
        const emb = makeMesh(`arch_keystone_emblem_${fz > 0 ? 'f' : 'b'}`, emblemGeo, matBrass);
        emb.rotation.x = fz * Math.PI * 0.5;
        emb.position.set(0, L.crownY + 0.082, fz * (L.wallD * 0.5 + 0.048));
        animGroup.add(emb);
    }
    emblemGeo.dispose();

    const soffitRibGeo = makeRoundedBox(0.036, 0.026, L.wallD - 0.04, 0.006, 1, L.smooth);
    for (let s = 1; s <= 5; s++) {
        const ang = (s / 6) * Math.PI;
        const rib = makeMesh(`arch_soffit_rib_${s}`, soffitRibGeo, matTrim);
        rib.position.set(Math.cos(ang) * (L.rArch + 0.004), L.springY + Math.sin(ang) * (L.rArch + 0.004), 0);
        rib.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(rib);
    }
    soffitRibGeo.dispose();

    // ---- 4. Spandrel Medallions & Classical Frieze Gallery Plaques (Front + Back) ----
    const medGeo = makeLatheProfile([[0, 0], [0.072, 0], [0.068, 0.016], [0.048, 0.024], [0, 0.024]], 14);
    const medY = Math.min(L.crownY - 0.04, L.wallH - L.corniceH - L.friezeH - 0.10);
    const medX = Math.max(L.rArch * 0.72, L.rArch - 0.14);
    for (const sx of [-1, 1]) {
        for (const fz of [-1, 1]) {
            const med = makeMesh(`spandrel_medallion_${sx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, medGeo, matBrass);
            med.rotation.x = fz * Math.PI * 0.5;
            med.position.set(sx * medX, medY, fz * (L.wallD * 0.5 - 0.006));
            animGroup.add(med);
        }
    }
    medGeo.dispose();

    const friezeBandY = pierH - L.friezeH * 0.5;
    const friezeBand = markNamedPart(makeMesh('wall_frieze_band', makeRoundedBox(1.976, L.friezeH, L.wallD + 0.028, 0.008, 1, L.smooth), matTrim));
    friezeBand.position.set(0, friezeBandY, 0);
    animGroup.add(friezeBand);

    const plaqueW = 0.76, plaqueH = 0.19;
    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.026, 0.007, 2, L.smooth));
    for (const fz of [-1, 1]) {
        const fTag = fz > 0 ? 'f' : 'b';
        const plaqueHost = markNamedPart(makeMesh(`frieze_plaque_${fTag}`, plaqueFrameGeo, matBrass));
        plaqueHost.position.set(0, friezeBandY, fz * (L.wallD * 0.5 + 0.024));
        animGroup.add(plaqueHost);
        mountSurfaceDecal(`frieze_plaque_text_${fTag}`, plaqueHost, matPlaqueDecal, [plaqueW - 0.036, plaqueH - 0.032], {
            face: fz > 0 ? '+z' : '-z', surfaceOffset: 0.0045
        });
    }
    plaqueFrameGeo.dispose();

    // ---- 5. Cornice (Flush x = ±1.000) & Structure Knob: topTrimStyle ----
    const corniceCore = markNamedPart(makeMesh('wall_cornice_core', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matMarble));
    corniceCore.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceCore);

    const crownTrim = makeMesh('wall_cornice_brass_strip', makeRoundedBox(1.984, 0.028, L.wallD + 0.104, 0.006, 1, L.smooth), matBrass);
    crownTrim.position.set(0, L.wallH - L.corniceH + 0.018, 0);
    animGroup.add(crownTrim);

    if (topTrimStyle === 'dentil_pediment') {
        const dentilGeo = makeRoundedBox(0.065, 0.052, 0.032, 0.006, 1, L.smooth);
        for (const fz of [-1, 1]) {
            for (let di = -6; di <= 6; di++) {
                const dent = makeMesh(`cornice_dentil_${fz > 0 ? 'f' : 'b'}_${di + 7}`, dentilGeo, matMarble);
                dent.position.set(di * 0.145, L.wallH - L.corniceH - 0.022, fz * (L.wallD * 0.5 + 0.038));
                animGroup.add(dent);
            }
        }
        dentilGeo.dispose();

        const pedH = 0.34;
        const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.84, 0], [0.84, 0], [0, pedH]], L.wallD + 0.04, 0.012, { axis: 'z', cornerRadius: 0.010 }));
        const pediment = markNamedPart(makeMesh('arch_pediment', pedGeo, matMarble));
        pediment.position.set(0, L.wallH - 0.012, 0);
        animGroup.add(pediment);
        pedGeo.dispose();

        const finGeo = makeLatheProfile([[0, 0], [0.055, 0], [0.042, 0.04], [0.028, 0.08], [0.048, 0.14], [0.016, 0.21], [0, 0.23]], 12);
        const finial = markNamedPart(makeMesh('pediment_finial', finGeo, matBrass));
        finial.position.set(0, L.wallH + pedH - 0.02, 0);
        animGroup.add(finial);
        finGeo.dispose();
    } else if (topTrimStyle === 'balustrade_crest') {
        const balH = 0.26;
        const balGeo = makeLatheProfile([[0, 0], [0.034, 0], [0.026, 0.04], [0.042, 0.13], [0.024, 0.21], [0.034, balH], [0, balH]], 10);
        for (let bi = -4; bi <= 4; bi++) {
            const bal = makeMesh(`parapet_baluster_${bi + 5}`, balGeo, matMarble);
            bal.position.set(bi * 0.21, L.wallH - 0.010, 0);
            animGroup.add(bal);
        }
        balGeo.dispose();
        const coping = markNamedPart(makeMesh('parapet_coping_rail', makeRoundedBox(1.92, 0.068, L.wallD + 0.02, 0.012, 2, L.smooth), matTrim));
        coping.position.set(0, L.wallH + balH + 0.020, 0);
        animGroup.add(coping);
    } else {
        const capStep = markNamedPart(makeMesh('cornice_clean_cap', makeRoundedBox(1.94, 0.085, L.wallD + 0.02, 0.014, 2, L.smooth), matTrim));
        capStep.position.set(0, L.wallH + 0.032, 0);
        animGroup.add(capStep);
    }

    // ---- 6. Structure Knob: hasWallSconces (Front + Back Gilded Museum Lanterns) ----
    if (hasWallSconces) {
        const sconceY = Math.min(L.springY + 0.12, L.dadoH + pilasterH * 0.68);
        const bpGeo = makeLatheProfile([[0, 0], [0.062, 0], [0.056, 0.018], [0.032, 0.028], [0, 0.030]], 12);
        const globeGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.068, 0.055], [0.074, 0.115], [0.052, 0.175], [0.032, 0.195], [0, 0.198]], 12);
        const capGeo = makeLatheProfile([[0, 0], [0.044, 0], [0.028, 0.028], [0.010, 0.058], [0, 0.064]], 10);
        const bulbGeo = new THREE.SphereGeometry(0.034, 8, 6);

        for (const sx of [-1, 1]) {
            for (const fz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
                const px = sx * L.pilasterX;
                const zWall = fz * (L.wallD * 0.5 + 0.032);
                const zOut = fz * (L.wallD * 0.5 + 0.155);

                const backplate = markNamedPart(makeMesh(`sconce_plate_${tag}`, bpGeo, matBrass));
                backplate.rotation.x = fz * Math.PI * 0.5;
                backplate.position.set(px, sconceY, zWall);
                animGroup.add(backplate);

                const armPts = [
                    [px, sconceY, zWall - fz * 0.01],
                    [px, sconceY - 0.05, zWall + fz * 0.075],
                    [px, sconceY + 0.02, zOut]
                ];
                const armGeo = makeTaperedTube(armPts, [0.015, 0.013, 0.016], 10, 8);
                const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matBrass);
                animGroup.add(arm);
                armGeo.dispose();

                const bulb = makeMesh(`sconce_bulb_${tag}`, bulbGeo, matGlow, false);
                bulb.position.set(px, sconceY + 0.11, zOut);
                const globe = markNamedPart(makeMesh(`sconce_globe_${tag}`, globeGeo, matGlass, false));
                globe.position.set(px, sconceY + 0.02, zOut);
                const cap = makeMesh(`sconce_cap_${tag}`, capGeo, matBrass);
                cap.position.set(px, sconceY + 0.21, zOut);
                animGroup.add(bulb, globe, cap);
            }
        }
        bpGeo.dispose(); globeGeo.dispose(); capGeo.dispose(); bulbGeo.dispose();
    }

    // ---- 7. Subtle Deterministic Ashlar Quoins (Inboard of x = ±0.92) ----
    const quoinGeo = makeRoundedBox(0.11, 0.16, 0.016, 0.005, 1, L.smooth);
    const quoinHeights = [0.68, 1.04, 1.40, 1.78];
    for (let qi = 0; qi < quoinHeights.length; qi++) {
        const qy = quoinHeights[qi];
        if (qy > pierH - L.friezeH - 0.14) continue;
        const sgn = qi % 2 === 0 ? 1 : -1;
        const qx = sgn * Math.min(0.92, L.rArch + L.sidePierW - 0.08);
        const microZ = (rand() - 0.5) * 0.004;
        const qMesh = makeMesh(`wall_quoin_${qi + 1}`, quoinGeo, matTrim);
        qMesh.position.set(qx, qy, (qi % 2 === 0 ? 1 : -1) * (L.wallD * 0.5 + 0.006) + microZ);
        animGroup.add(qMesh);
    }
    quoinGeo.dispose();

    // ---- 8. Modular Snap Sockets & Walkable 3-Box Architecture Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, friezeBandY, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_arch_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [L.pilasterX, L.wallH * 0.5, 0], halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.04]
    });
    addCollider({
        name: 'col_arch_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-L.pilasterX, L.wallH * 0.5, 0], halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.04]
    });
    const headerColBot = L.springY + L.rArch * 0.65;
    const headerColH = L.wallH - headerColBot;
    addCollider({
        name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, headerColBot + headerColH * 0.5, 0], halfExtents: [L.rArch, headerColH * 0.5, L.wallD * 0.5 + 0.05]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}