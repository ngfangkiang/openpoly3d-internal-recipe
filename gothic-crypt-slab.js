// Asset: gothic_crypt_slab | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Pivot: top-center (y = 0)
// 2.0m seamless gothic crypt floor slab with recessed tracery/grate/effigy motifs and diagonal braziers

export const meta = {
    id: 'gothic_crypt_slab',
    name: 'Gothic Crypt Slab',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_floor', 'gothic_crypt', 'walkable_slab'],
    sceneTags: ['dungeon', 'gothic', 'crypt', 'slab', 'floor', 'modular', 'stone', 'tomb'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crypt', options: ['obsidian_crypt', 'cathedral_limestone', 'mossy_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.26, min: 0.18, max: 0.36, step: 0.02 },
        centerMotif: { type: 'select', group: 'structure', default: 'pointed_rosette', options: ['pointed_rosette', 'iron_grate', 'sealed_effigy'] },
        hasCornerBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Obsidian Rosette Crypt', values: { colorway: 'obsidian_crypt', accentColor: '', slabThickness: 0.26, centerMotif: 'pointed_rosette', hasCornerBraziers: true, nightMode: false } },
        compact_min: { label: 'Shallow Sealed Ledger', values: { colorway: 'obsidian_crypt', accentColor: '', slabThickness: 0.18, centerMotif: 'sealed_effigy', hasCornerBraziers: false, nightMode: false } },
        grand_max: { label: 'Deep Cathedral Vault', values: { colorway: 'cathedral_limestone', accentColor: '', slabThickness: 0.36, centerMotif: 'pointed_rosette', hasCornerBraziers: true, nightMode: false } },
        night_or_state: { label: 'Spectral Grate Night', values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', slabThickness: 0.26, centerMotif: 'iron_grate', hasCornerBraziers: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Ossuary Grate', values: { colorway: 'mossy_catacomb', accentColor: '#FF9E2C', slabThickness: 0.30, centerMotif: 'iron_grate', hasCornerBraziers: false, nightMode: false } }
    },
    relatedAssets: ['gothic_crypt_arch_wall', 'gothic_crypt_pillar', 'gothic_iron_portcullis', 'gothic_sarcophagus_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crypt', 'cathedral_limestone', 'mossy_catacomb'], 'obsidian_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.18, 0.36, 0.26);
    const centerMotif = pick(options.centerMotif, ['pointed_rosette', 'iron_grate', 'sealed_effigy'], 'pointed_rosette');
    const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, centerMotif, hasCornerBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crypt: { stone: '#58606E', trim: '#3D4450', recess: '#2A2F38', iron: '#303640', brass: '#C89B48', glow: '#FF9E2C' },
        cathedral_limestone: { stone: '#9B9488', trim: '#766F64', recess: '#4D4840', iron: '#383D46', brass: '#D4A24C', glow: '#FF9E2C' },
        mossy_catacomb: { stone: '#5B6960', trim: '#414D46', recess: '#2A332E', iron: '#2D343A', brass: '#B68F4A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crypt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: slabThickness,
        wellBorder: 0.32,
        wellDepth: 0.048,
        curbH: 0.026,
        curbW: 0.13,
        curbSpan: 1.50,
        curbPos: 0.74,
        cornerPos: 0.80,
        rCornerBoss: 0.145,
        rRing: 0.056,
        ringTube: 0.013,
        rMedallion: 0.22,
        rBrazierBase: 0.115,
        rBrazierBowl: 0.132,
        brazierH: 0.24
    });

    const aoRange = [-L.slabH, 0.28];
    const matStone = makeMat('mat_crypt_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoRange,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_crypt_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: aoRange,
        microTexture: true, microKind: 'stone'
    });
    const matRecess = makeMat('mat_crypt_recess', 'stone_mineral', {
        color: pal.recess, roughness: 0.91, metalness: 0.02, aoYRange: [-L.slabH, 0.0]
    });
    const matIron = makeMat('mat_crypt_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_crypt_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmissive = makeMat('mat_crypt_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crypt_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B313B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#C89B48';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#8F9AA8';
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const p0x = cx + Math.cos(ang) * r * 0.26;
            const p0y = cy + Math.sin(ang) * r * 0.26;
            const p1x = cx + Math.cos(ang) * r * 0.68;
            const p1y = cy + Math.sin(ang) * r * 0.68;
            ctx.strokeStyle = i % 2 === 0 ? '#D4A24C' : '#7C8796';
            ctx.lineWidth = i % 2 === 0 ? w * 0.024 : w * 0.014;
            ctx.beginPath();
            ctx.moveTo(p0x, p0y);
            ctx.lineTo(p1x, p1y);
            ctx.stroke();
        }

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.28);
        ctx.lineTo(cx + r * 0.22, cy);
        ctx.lineTo(cx, cy + r * 0.28);
        ctx.lineTo(cx - r * 0.22, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#2B313B';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, roughness: 0.62, metalness: 0.28, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crypt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crypt_stone) matByName.mat_crypt_stone.color.set(p.stone);
        if (matByName.mat_crypt_trim) matByName.mat_crypt_trim.color.set(p.trim);
        if (matByName.mat_crypt_recess) matByName.mat_crypt_recess.color.set(p.recess);
        if (matByName.mat_crypt_iron) matByName.mat_crypt_iron.color.set(p.iron);
        if (matByName.mat_crypt_brass) matByName.mat_crypt_brass.color.set(p.brass);
        if (matByName.mat_crypt_ember) {
            matByName.mat_crypt_ember.color.set(g);
            setDayEmissive(matByName.mat_crypt_ember, g, 0.32);
            setNightEmissive(matByName.mat_crypt_ember, g, 1.55);
        }
    });

    // Primary 2.000m x 2.000m seamless recessed slab (top rim flush at y = 0)
    const slabBase = markNamedPart(makeMesh(
        'crypt_slab_base',
        makeRecessedPanel(L.tileW, L.slabH, L.tileD, L.wellBorder, L.wellDepth, 0.010, { upAxis: '+y' }),
        matStone
    ));
    slabBase.position.set(0, -L.slabH * 0.5, 0);
    animGroup.add(slabBase);

    // 4 raised gothic curb frames inset cleanly inside x,z in [-0.96, +0.96]
    const curbEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.curbSpan - L.curbW * 2.1, 0.010, 2, 2.4));
    const curbNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbSpan, L.curbH, L.curbW, 0.010, 2, 2.4));
    const curbY = L.curbH * 0.5 - 0.010;
    const curbN = markNamedPart(makeMesh('crypt_curb_n', curbNSGeo, matTrim));
    curbN.position.set(0, curbY, -L.curbPos);
    const curbS = markNamedPart(makeMesh('crypt_curb_s', curbNSGeo, matTrim));
    curbS.position.set(0, curbY, L.curbPos);
    const curbE = markNamedPart(makeMesh('crypt_curb_e', curbEWGeo, matTrim));
    curbE.position.set(L.curbPos, curbY, 0);
    const curbW = markNamedPart(makeMesh('crypt_curb_w', curbEWGeo, matTrim));
    curbW.position.set(-L.curbPos, curbY, 0);
    animGroup.add(curbN, curbS, curbE, curbW);
    curbEWGeo.dispose();
    curbNSGeo.dispose();

    // 4 beveled octagonal corner bosses + forged iron corner clasps
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 + Math.PI / 8;
        octPts.push([Math.cos(ang) * L.rCornerBoss, Math.sin(ang) * L.rCornerBoss]);
    }
    const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.036, 0.008, { axis: 'y', cornerRadius: 0.010 }));
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.016, 0.11, 0.006, 1, 2.5));
    const corners = [
        [1, -L.cornerPos, -L.cornerPos],
        [2, L.cornerPos, -L.cornerPos],
        [3, L.cornerPos, L.cornerPos],
        [4, -L.cornerPos, L.cornerPos]
    ];
    for (const [idx, cx, cz] of corners) {
        const boss = markNamedPart(makeMesh(`crypt_corner_boss_${idx}`, bossGeo, matTrim));
        boss.position.set(cx, 0.006, cz);
        animGroup.add(boss);

        const clasp = makeMesh(`crypt_corner_clasp_${idx}`, claspGeo, matIron);
        clasp.position.set(cx, 0.026, cz);
        clasp.rotation.y = Math.PI * 0.25;
        animGroup.add(clasp);
    }
    bossGeo.dispose();
    claspGeo.dispose();

    // 4 deterministic micro-tilted apron flagstones (inboard of |x|,|z| <= 0.94m for anti-tiling rhythm)
    const flagGeo = makeRoundedBox(0.32, 0.020, 0.14, 0.007, 1, 2.5);
    const flagSpots = [
        [-0.36, -0.88, 0],
        [0.36, 0.88, 0],
        [0.88, -0.36, Math.PI * 0.5],
        [-0.88, 0.36, Math.PI * 0.5]
    ];
    for (let i = 0; i < flagSpots.length; i++) {
        const [fx, fz, fyaw] = flagSpots[i];
        const flag = makeMesh(`crypt_flagstone_${i + 1}`, flagGeo, matTrim);
        flag.position.set(fx, 0.001, fz);
        flag.rotation.set((rand() - 0.5) * 0.035, fyaw + (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.035);
        animGroup.add(flag);
    }
    flagGeo.dispose();

    // 4 forged iron lifting rings & escutcheon anchor plates along inner well curbs
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.018, 0.075, 0.006, 1, 2.5));
    const ringGeo = new THREE.TorusGeometry(L.rRing, L.ringTube, 8, 16);
    const ringSpots = [
        [1, 0, -0.65, 0],
        [2, 0, 0.65, Math.PI],
        [3, 0.65, 0, -Math.PI * 0.5],
        [4, -0.65, 0, Math.PI * 0.5]
    ];
    for (const [idx, rx, rz, ryaw] of ringSpots) {
        const plate = makeMesh(`crypt_ring_plate_${idx}`, plateGeo, matIron);
        plate.position.set(rx, 0.016, rz);
        plate.rotation.y = ryaw;
        animGroup.add(plate);

        const ring = markNamedPart(makeMesh(`crypt_lift_ring_${idx}`, ringGeo, matIron));
        ring.position.set(rx + Math.sin(ryaw) * 0.032, 0.025, rz + Math.cos(ryaw) * 0.032);
        ring.rotation.set(Math.PI * 0.42, ryaw, 0);
        animGroup.add(ring);
    }
    plateGeo.dispose();
    ringGeo.dispose();

    // 2 cardinal brass rune bezels + glowing accent gems (localized <= 2% emissive)
    const bezelGeo = makeLatheProfile([
        [0, 0], [0.056, 0], [0.052, 0.014], [0.038, 0.018], [0, 0.018]
    ], 12);
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.028, 0));
    for (const [idx, gz] of [[1, -0.84], [2, 0.84]]) {
        const bezel = makeMesh(`crypt_rune_bezel_${idx}`, bezelGeo, matBrass);
        bezel.position.set(0, 0.008, gz);
        animGroup.add(bezel);

        const gem = makeMesh(`crypt_rune_gem_${idx}`, gemGeo, matEmissive, false);
        gem.position.set(0, 0.028, gz);
        gem.scale.set(1.0, 0.62, 1.0);
        animGroup.add(gem);
    }
    bezelGeo.dispose();
    gemGeo.dispose();

    // Center medallion disc used as decal host across all motifs
    const medallionGeo = makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.016], [L.rMedallion * 0.88, 0.026], [0, 0.026]
    ], 24);
    let decalHost = null;

    if (centerMotif === 'pointed_rosette') {
        const wellFloor = makeMesh('crypt_well_floor', makeRoundedBox(1.30, 0.022, 1.30, 0.008, 1, 2.4), matRecess);
        wellFloor.position.set(0, -L.wellDepth + 0.004, 0);
        animGroup.add(wellFloor);

        const starPts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i * Math.PI) / 8;
            const rad = i % 2 === 0 ? 0.56 : 0.40;
            starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        const rosetteBase = markNamedPart(makeMesh(
            'crypt_rosette_base',
            bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.030, 0.007, { axis: 'y', cornerRadius: 0.012 })),
            matTrim
        ));
        rosetteBase.position.set(0, -L.wellDepth + 0.024, 0);
        animGroup.add(rosetteBase);

        const ribPts = [[-0.045, 0.16], [0.045, 0.16], [0.062, 0.44], [0, 0.62], [-0.062, 0.44]];
        const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.026, 0.006, { axis: 'y', cornerRadius: 0.008 }));
        for (let i = 0; i < 4; i++) {
            const rib = makeMesh(`crypt_tracery_rib_${i + 1}`, ribGeo, matStone);
            rib.position.set(0, -L.wellDepth + 0.032, 0);
            rib.rotation.y = i * Math.PI * 0.5;
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.014, 0.052, 0.005, 1, 2.6));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const inlay = makeMesh(`crypt_brass_inlay_${i + 1}`, inlayGeo, matBrass);
            inlay.position.set(Math.cos(ang) * 0.42, -L.wellDepth + 0.042, Math.sin(ang) * 0.42);
            inlay.rotation.y = -ang;
            animGroup.add(inlay);
        }
        inlayGeo.dispose();

        decalHost = markNamedPart(makeMesh('crypt_center_medallion', medallionGeo, matBrass));
        decalHost.position.set(0, -L.wellDepth + 0.036, 0);
        animGroup.add(decalHost);
    } else if (centerMotif === 'iron_grate') {
        const pitBed = makeMesh('crypt_grate_pit_bed', makeRoundedBox(1.30, 0.018, 1.30, 0.006, 1, 2.2), matRecess);
        pitBed.position.set(0, -L.wellDepth + 0.002, 0);
        animGroup.add(pitBed);

        const grateFrame = markNamedPart(makeMesh(
            'crypt_grate_frame',
            makeRecessedPanel(1.28, 0.034, 1.28, 0.09, 0.026, 0.006, { upAxis: '+y' }),
            matIron
        ));
        grateFrame.position.set(0, -L.wellDepth + 0.024, 0);
        animGroup.add(grateFrame);

        const barXGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.16, 0.022, 0.034, 0.005, 1, 2.6));
        for (const [bi, bz] of [[1, -0.44], [2, -0.22], [3, 0], [4, 0.22], [5, 0.44]]) {
            const bar = makeMesh(`crypt_grate_bar_x_${bi}`, barXGeo, matIron);
            bar.position.set(0, -L.wellDepth + 0.032, bz);
            animGroup.add(bar);
        }
        barXGeo.dispose();

        // Stepped 0.012m below X-bars to prevent crossing Z-fighting
        const barZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.018, 1.16, 0.005, 1, 2.6));
        for (const [bi, bx] of [[1, -0.34], [2, 0], [3, 0.34]]) {
            const bar = makeMesh(`crypt_grate_bar_z_${bi}`, barZGeo, matIron);
            bar.position.set(bx, -L.wellDepth + 0.016, 0);
            animGroup.add(bar);
        }
        barZGeo.dispose();

        decalHost = markNamedPart(makeMesh('crypt_center_medallion', medallionGeo, matIron));
        decalHost.position.set(0, -L.wellDepth + 0.032, 0);
        animGroup.add(decalHost);
    } else {
        // sealed_effigy: monolithic beveled gothic tomb ledger slab
        const ledgerSlab = markNamedPart(makeMesh(
            'crypt_ledger_slab',
            bakeConvexEdgeHighlight(makeRoundedBox(1.26, 0.056, 1.26, 0.014, 2, 2.4)),
            matStone
        ));
        ledgerSlab.position.set(0, -L.wellDepth + 0.024, 0);
        animGroup.add(ledgerSlab);

        const spine = makeMesh('crypt_effigy_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.022, 1.06, 0.008, 1, 2.5)), matTrim);
        spine.position.set(0, -L.wellDepth + 0.056, 0);
        animGroup.add(spine);

        // Stepped 0.008m lower than spine to prevent coplanar fighting at intersection
        const crossbar = makeMesh('crypt_effigy_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(0.84, 0.016, 0.13, 0.007, 1, 2.5)), matTrim);
        crossbar.position.set(0, -L.wellDepth + 0.052, -0.14);
        animGroup.add(crossbar);

        const sealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.018, 0.072, 0.005, 1, 2.6));
        for (const [idx, sx, sz, syaw] of [
            [1, -0.58, -0.58, Math.PI * 0.25],
            [2, 0.58, -0.58, -Math.PI * 0.25],
            [3, 0.58, 0.58, Math.PI * 0.25],
            [4, -0.58, 0.58, -Math.PI * 0.25]
        ]) {
            const seal = makeMesh(`crypt_seal_clasp_${idx}`, sealGeo, matBrass);
            seal.position.set(sx, 0.012, sz);
            seal.rotation.y = syaw;
            animGroup.add(seal);
        }
        sealGeo.dispose();

        decalHost = markNamedPart(makeMesh('crypt_center_medallion', medallionGeo, matBrass));
        decalHost.position.set(0, -L.wellDepth + 0.058, 0);
        animGroup.add(decalHost);
    }
    medallionGeo.dispose();

    if (decalHost) {
        const dSize = L.rMedallion * 2.0 * 0.84;
        mountSurfaceDecal('crypt_crest_decal', decalHost, matCrestDecal, [dSize, dSize], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // Diagonal asymmetric corner braziers (strictly inboard of |x|,|z| <= 0.93m)
    if (hasCornerBraziers) {
        const pedGeo = makeLatheProfile([
            [0, 0], [L.rBrazierBase, 0], [L.rBrazierBase * 0.92, 0.036],
            [L.rBrazierBase * 0.58, 0.072], [L.rBrazierBase * 0.68, 0.125], [0, 0.125]
        ], 12);
        const bowlGeo = makeLatheProfile([
            [0, 0], [L.rBrazierBowl * 0.55, 0], [L.rBrazierBowl, 0.068],
            [L.rBrazierBowl * 0.94, 0.095], [L.rBrazierBowl * 0.72, 0.088],
            [L.rBrazierBowl * 0.48, 0.042], [0, 0.042]
        ], 12);
        const crownPts = [];
        for (let i = 0; i < 12; i++) {
            const ang = (i * Math.PI) / 6;
            const rad = i % 2 === 0 ? L.rBrazierBowl * 1.02 : L.rBrazierBowl * 0.80;
            crownPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.018, 0.004, { axis: 'y', cornerRadius: 0.005 }));
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 1));

        for (const [tag, bx, bz] of [['l', L.cornerPos, L.cornerPos], ['r', -L.cornerPos, -L.cornerPos]]) {
            const ped = markNamedPart(makeMesh(`crypt_brazier_pedestal_${tag}`, pedGeo, matIron));
            ped.position.set(bx, 0.020, bz);
            animGroup.add(ped);

            const bowl = markNamedPart(makeMesh(`crypt_brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, 0.135, bz);
            animGroup.add(bowl);

            const crown = makeMesh(`crypt_brazier_crown_${tag}`, crownGeo, matBrass);
            crown.position.set(bx, 0.228, bz);
            animGroup.add(crown);

            const ember = markNamedPart(makeMesh(`crypt_brazier_ember_${tag}`, emberGeo, matEmissive, false));
            ember.position.set(bx, 0.222, bz);
            ember.scale.set(1.0, 0.78, 1.0);
            animGroup.add(ember);
        }
        pedGeo.dispose();
        bowlGeo.dispose();
        crownGeo.dispose();
        emberGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0.012, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(slabBase, { name: 'col_crypt_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}