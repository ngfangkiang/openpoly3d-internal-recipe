// Asset: stone_gallery_arch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked classical stone gallery arch with 3-tier dado/pilaster/cornice massing,
// sculpted semicircular voussoir ring, gilded keystone crest, optional parapet/dentils, and brass wall lanterns.

export const meta = {
    id: 'stone_gallery_arch',
    name: 'Stone Gallery Arch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['gallery', 'arch', 'stone', 'modular', 'arcade', 'colonnade', 'classical', 'royal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_ivory', options: ['limestone_ivory', 'slate_cloister', 'sandstone_colonnade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'dentil_cornice', options: ['dentil_cornice', 'balustrade_parapet', 'plain_frieze'] },
        hasWallLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Royal Limestone Gallery', values: { colorway: 'limestone_ivory', accentColor: '', wallHeight: 3.0, topTrimStyle: 'dentil_cornice', hasWallLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Cloister Arch', values: { colorway: 'slate_cloister', accentColor: '', wallHeight: 2.6, topTrimStyle: 'plain_frieze', hasWallLanterns: false, nightMode: false } },
        grand_max: { label: 'Grand Parapet Arcade', values: { colorway: 'limestone_ivory', accentColor: '', wallHeight: 3.4, topTrimStyle: 'balustrade_parapet', hasWallLanterns: true, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Cloister Night', values: { colorway: 'slate_cloister', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'balustrade_parapet', hasWallLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Sandstone Colonnade', values: { colorway: 'sandstone_colonnade', accentColor: '#D4A24C', wallHeight: 3.2, topTrimStyle: 'dentil_cornice', hasWallLanterns: false, nightMode: false } }
    },
    relatedAssets: ['stone_gallery_wall', 'stone_gallery_corner_pillar', 'marble_gallery_plinth', 'brass_gallery_chandelier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_ivory', 'slate_cloister', 'sandstone_colonnade'], 'limestone_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['dentil_cornice', 'balustrade_parapet', 'plain_frieze'], 'dentil_cornice');
    const hasWallLanterns = options.hasWallLanterns !== undefined ? Boolean(options.hasWallLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWallLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_ivory: { stone: '#C9C1B2', trim: '#A59B8A', marble: '#DED7C8', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C' },
        slate_cloister: { stone: '#6E7784', trim: '#505865', marble: '#8D96A3', brass: '#C79B50', iron: '#2F353E', glow: '#FF9E2C' },
        sandstone_colonnade: { stone: '#C9A87C', trim: '#9B7C55', marble: '#DFC59F', brass: '#D4A24C', iron: '#3E3934', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasParapet = topTrimStyle === 'balustrade_parapet';
    const corniceH = hasParapet ? 0.16 : 0.22;
    const parapetH = hasParapet ? 0.26 : 0.0;
    const bodyTopY = wallHeight - corniceH - parapetH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        archHalfW: 0.56,
        pierW: 0.44,
        springY: 1.48,
        dadoH: 0.46,
        dadoCapH: 0.055,
        corniceH,
        crownH: 0.058,
        parapetH,
        bodyTopY,
        spandrelH: bodyTopY - 1.48,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_gallery_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_gallery_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matMarble = makeMat('mat_gallery_marble', 'primary_surface', {
        color: pal.marble, roughness: 0.56, metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_gallery_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_gallery_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_arch_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: false
        });
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gallery_stone) matByName.mat_gallery_stone.color.set(p.stone);
        if (matByName.mat_gallery_trim) matByName.mat_gallery_trim.color.set(p.trim);
        if (matByName.mat_gallery_marble) matByName.mat_gallery_marble.color.set(p.marble);
        if (matByName.mat_gallery_brass) matByName.mat_gallery_brass.color.set(p.brass);
        if (matByName.mat_gallery_iron) matByName.mat_gallery_iron.color.set(p.iron);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.32);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.75);
        }
    });

    const pierGeo = makeRoundedBox(L.pierW, L.bodyTopY, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.012, L.dadoH, L.wallD + 0.06, 0.012, 1, L.smooth);
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.004, L.dadoCapH, L.wallD + 0.088, 0.010, 1, L.smooth));
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.008, 0.10, L.wallD + 0.092, 0.012, 1, L.smooth));
    const pilasterH = L.springY - (L.dadoH + L.dadoCapH) - 0.05;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, pilasterH, 0.056, 0.010, 1, L.smooth));
    const nicheGeo = makeRecessedPanel(0.16, 0.62, 0.036, 0.028, 0.022, 0.006, { upAxis: '+z' });

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const trimX = sgn * (L.wallW * 0.5 - L.pierW * 0.5 - 0.002);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, L.bodyTopY * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = markNamedPart(makeMesh(`pier_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(trimX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`pier_dado_cap_${tag}`, dadoCapGeo, matMarble);
        dadoCap.position.set(trimX, L.dadoH + L.dadoCapH * 0.5, 0);
        animGroup.add(dadoCap);

        const impost = markNamedPart(makeMesh(`arch_impost_${tag}`, impostGeo, matMarble));
        impost.position.set(trimX, L.springY - 0.03, 0);
        animGroup.add(impost);

        for (const faceSgn of [1, -1]) {
            const fTag = faceSgn > 0 ? 'front' : 'back';
            const pilaster = makeMesh(`pier_pilaster_${fTag}_${tag}`, pilasterGeo, matMarble);
            pilaster.position.set(sgn * (L.archHalfW + 0.085), L.dadoH + L.dadoCapH + pilasterH * 0.5, faceSgn * (L.wallD * 0.5 + 0.016));
            animGroup.add(pilaster);

            const niche = makeMesh(`pier_niche_${fTag}_${tag}`, nicheGeo, matTrim);
            niche.position.set(sgn * 0.84, L.dadoH + L.dadoCapH + pilasterH * 0.5, faceSgn * (L.wallD * 0.5 + 0.010));
            if (faceSgn < 0) niche.rotation.y = Math.PI;
            animGroup.add(niche);
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    impostGeo.dispose();
    pilasterGeo.dispose();
    nicheGeo.dispose();

    const spandrelPts = [];
    const archSteps = 16;
    for (let i = 0; i <= archSteps; i++) {
        const ang = Math.PI - (i / archSteps) * Math.PI;
        spandrelPts.push([Math.cos(ang) * L.archHalfW, Math.sin(ang) * L.archHalfW]);
    }
    spandrelPts.push([L.archHalfW, L.spandrelH], [-L.archHalfW, L.spandrelH]);
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.020, 0.006, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 });
    const spandrelMesh = markNamedPart(makeMesh('arch_spandrel', spandrelGeo, matStone));
    spandrelMesh.position.set(0, L.springY, 0);
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    const rInner = L.archHalfW - 0.006;
    const rOuter = L.archHalfW + 0.105;
    const rMid = (rInner + rOuter) * 0.5;
    const voussoirGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.082, 0.056], [0.082, 0.056], [0.068, -0.056], [-0.068, -0.056]],
        L.wallD + 0.056, 0.008, { axis: 'z', cornerRadius: 0.008 }
    ));
    for (let i = 0; i < 9; i++) {
        if (i === 4) continue;
        const ang = Math.PI * (0.08 + (i / 8) * 0.84);
        const vMesh = makeMesh(`arch_voussoir_${i + 1}`, voussoirGeo, i % 2 === 0 ? matMarble : matTrim);
        vMesh.position.set(Math.cos(ang) * rMid, L.springY + Math.sin(ang) * rMid, 0);
        vMesh.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(vMesh);
    }
    voussoirGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.105, 0.135], [0.105, 0.135], [0.068, -0.125], [-0.068, -0.125]],
        L.wallD + 0.092, 0.012, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystoneMesh = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matMarble));
    keystoneMesh.position.set(0, L.springY + L.archHalfW + 0.048, 0);
    animGroup.add(keystoneMesh);
    keystoneGeo.dispose();

    mountSurfaceDecal('arch_crest_decal', keystoneMesh, matCrestDecal, [0.125, 0.125], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const corniceFriezeH = L.corniceH - L.crownH;
    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, corniceFriezeH, L.wallD + 0.072, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.bodyTopY + corniceFriezeH * 0.5, 0);
    animGroup.add(corniceMesh);

    const crownMesh = markNamedPart(makeMesh(
        'wall_cornice_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.crownH, L.wallD + 0.136, 0.012, 1, L.smooth)),
        matMarble
    ));
    crownMesh.position.set(0, L.bodyTopY + corniceFriezeH + L.crownH * 0.5, 0);
    animGroup.add(crownMesh);

    if (topTrimStyle === 'dentil_cornice') {
        const dentilGeo = makeRoundedBox(0.062, 0.048, 0.036, 0.006, 1, 2.4);
        const dentilY = L.bodyTopY + corniceFriezeH * 0.34;
        for (const faceSgn of [1, -1]) {
            const fTag = faceSgn > 0 ? 'f' : 'b';
            for (let i = 0; i < 8; i++) {
                const dx = -0.84 + i * 0.24;
                const dentil = makeMesh(`cornice_dentil_${fTag}_${i + 1}`, dentilGeo, matMarble);
                dentil.position.set(dx, dentilY, faceSgn * (L.wallD * 0.5 + 0.046));
                animGroup.add(dentil);
            }
            const brassRail = makeMesh(`cornice_brass_rail_${fTag}`, makeRoundedBox(L.wallW - 0.016, 0.022, 0.018, 0.004, 1, 2.5), matBrass);
            brassRail.position.set(0, L.bodyTopY + corniceFriezeH * 0.78, faceSgn * (L.wallD * 0.5 + 0.040));
            animGroup.add(brassRail);
        }
        dentilGeo.dispose();
    } else if (topTrimStyle === 'balustrade_parapet') {
        const parapetBaseY = L.bodyTopY + L.corniceH;
        const railH = 0.056;
        const postH = L.parapetH - railH;
        const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, postH, L.wallD - 0.02, 0.010, 1, L.smooth));
        for (const sgn of [-1, 1]) {
            const ped = makeMesh(`parapet_pedestal_${sgn > 0 ? 'l' : 'r'}`, pedGeo, matTrim);
            ped.position.set(sgn * 0.88, parapetBaseY + postH * 0.5, 0);
            animGroup.add(ped);
        }
        pedGeo.dispose();

        const balusterGeo = makeLatheProfile([
            [0, 0], [0.042, 0], [0.042, 0.025], [0.024, 0.052], [0.044, postH * 0.45],
            [0.022, postH * 0.78], [0.038, postH - 0.022], [0.038, postH], [0, postH]
        ], 10);
        for (let i = 0; i < 6; i++) {
            const bx = -0.60 + i * 0.24;
            const bal = makeMesh(`parapet_baluster_${i + 1}`, balusterGeo, matMarble);
            bal.position.set(bx, parapetBaseY, 0);
            animGroup.add(bal);
        }
        balusterGeo.dispose();

        const copingRail = markNamedPart(makeMesh(
            'parapet_coping_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, railH, L.wallD + 0.024, 0.012, 1, L.smooth)),
            matMarble
        ));
        copingRail.position.set(0, L.wallH - railH * 0.5, 0);
        animGroup.add(copingRail);
    }

    const ashlarSpecs = [
        [-0.78, 1.84, 0.184], [0.76, 1.98, 0.184], [-0.74, 2.18, 0.184],
        [0.78, 1.78, -0.184], [-0.76, 2.04, -0.184], [0.74, 2.22, -0.184]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.11, 0.018, 0.006, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az] = ashlarSpecs[i];
        if (ay > L.bodyTopY - 0.12) continue;
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        aMesh.position.set(ax, ay, az);
        animGroup.add(aMesh);
    }
    ashlarGeo.dispose();

    if (hasWallLanterns) {
        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.17, 0.026, 0.008, 1, 2.4));
        const capGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.056, 0.032], [0.022, 0.065], [0.014, 0.085], [0, 0.095]], 8);
        const baseGeo = makeLatheProfile([[0, 0], [0.016, 0.012], [0.052, 0.038], [0.058, 0.052], [0, 0.052]], 8);
        const glassGeo = makeLatheProfile([[0, 0], [0.048, 0], [0.054, 0.135], [0, 0.135]], 8);
        const coreGeo = makeLatheProfile([[0, 0], [0.022, 0.015], [0.026, 0.055], [0.012, 0.088], [0, 0.096]], 8);
        const armGeo = makeTaperedTube([[0, 0, 0], [0, 0.015, 0.075], [0, -0.018, 0.135]], [0.014, 0.012, 0.011], 8, 6);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.archHalfW + 0.085);
            const ly = L.springY + 0.24;
            const lz = L.wallD * 0.5 + 0.008;

            const plate = makeMesh(`lantern_plate_${tag}`, backplateGeo, matIron);
            plate.position.set(lx, ly, lz);

            const arm = makeMesh(`lantern_arm_${tag}`, armGeo, matIron);
            arm.position.set(lx, ly + 0.03, lz + 0.004);

            const cap = makeMesh(`lantern_cap_${tag}`, capGeo, matBrass);
            cap.position.set(lx, ly - 0.002, lz + 0.135);

            const base = makeMesh(`lantern_base_${tag}`, baseGeo, matBrass);
            base.position.set(lx, ly - 0.190, lz + 0.135);

            const glass = makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false);
            glass.position.set(lx, ly - 0.138, lz + 0.135);

            const core = makeMesh(`lantern_core_${tag}`, coreGeo, matGlow, false);
            core.position.set(lx, ly - 0.125, lz + 0.135);

            animGroup.add(plate, arm, cap, base, glass, core);
        }
        backplateGeo.dispose();
        capGeo.dispose();
        baseGeo.dispose();
        glassGeo.dispose();
        coreGeo.dispose();
        armGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spandrelMesh, corniceMesh, crownMesh], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}